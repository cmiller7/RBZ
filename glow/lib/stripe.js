// Minimal Stripe helpers for Glow+ billing. No SDK: plain HTTPS calls to the Stripe API.
// Environment:
//   STRIPE_SECRET_KEY      sk_live_... or sk_test_...
//   STRIPE_PRICE_MONTHLY   price_... for $4.99 / month
//   STRIPE_PRICE_YEARLY    price_... for $39.99 / year
//   STRIPE_API (optional)  override of https://api.stripe.com, used by tests
'use strict';

const API = () => process.env.STRIPE_API || 'https://api.stripe.com';
const ID_RE = /^[a-z0-9]{8,40}$/;
const ACTIVE = new Set(['active', 'trialing', 'past_due']);

function form(obj, prefix, out = []) {
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null) continue;
    const key = prefix ? `${prefix}[${k}]` : k;
    if (typeof v === 'object') form(v, key, out);
    else out.push(encodeURIComponent(key) + '=' + encodeURIComponent(String(v)));
  }
  return out.join('&');
}

async function stripe(method, path, body) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw Object.assign(new Error('Billing is not configured'), { status: 503 });
  const res = await fetch(API() + path, {
    method,
    headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body ? form(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error((data.error && data.error.message) || 'Stripe error'), { status: 502 });
  return data;
}

function origin(req) {
  const proto = (req.headers['x-forwarded-proto'] || 'https').split(',')[0].trim();
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  return `${proto}://${host}`;
}

function validId(id) { return typeof id === 'string' && ID_RE.test(id); }

// Where the app lives on this host, so Stripe can send people back to it. Only same-origin paths are accepted.
function appBase(req, path) {
  const p = typeof path === 'string' && /^\/[A-Za-z0-9_\-\/.]*$/.test(path) && !path.startsWith('//') && !path.includes('..') ? path : '/';
  return origin(req) + (p.endsWith('/') ? p : p + '/');
}

async function findSubscription(glowId) {
  const q = `metadata['glow_id']:'${glowId}'`;
  const r = await stripe('GET', '/v1/subscriptions/search?limit=10&query=' + encodeURIComponent(q));
  const subs = (r.data || []).filter(s => ACTIVE.has(s.status));
  subs.sort((a, b) => (b.current_period_end || 0) - (a.current_period_end || 0));
  return subs[0] || null;
}

async function createCheckout({ plan, glowId, base }) {
  const price = plan === 'monthly' ? process.env.STRIPE_PRICE_MONTHLY : process.env.STRIPE_PRICE_YEARLY;
  if (!price) throw Object.assign(new Error('Billing is not configured'), { status: 503 });
  return stripe('POST', '/v1/checkout/sessions', {
    mode: 'subscription',
    client_reference_id: glowId,
    line_items: { 0: { price, quantity: 1 } },
    subscription_data: { trial_period_days: 7, metadata: { glow_id: glowId, plan } },
    allow_promotion_codes: 'true',
    success_url: base + '#paid',
    cancel_url: base + '#me',
  });
}

function entitlementOf(sub) {
  if (!sub) return { active: false };
  const item = sub.items && sub.items.data && sub.items.data[0];
  const interval = item && item.price && item.price.recurring && item.price.recurring.interval;
  return {
    active: true,
    trial: sub.status === 'trialing',
    plan: interval === 'month' ? 'monthly' : 'yearly',
    until: (sub.current_period_end || sub.trial_end || 0) * 1000,
    cancelAtPeriodEnd: !!sub.cancel_at_period_end,
  };
}

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

function redirect(res, url) {
  res.statusCode = 303;
  res.setHeader('Location', url);
  res.setHeader('Cache-Control', 'no-store');
  res.end();
}

function query(req) {
  return req.query || Object.fromEntries(new URL(req.url, 'http://x').searchParams);
}

module.exports = { stripe, form, origin, appBase, validId, findSubscription, createCheckout, entitlementOf, send, redirect, query };
