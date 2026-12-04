'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { mockStripe } = require('./mock-stripe');
const { form, validId, appBase, entitlementOf } = require('../lib/stripe');

const ID = 'abc123def456';

function call(handler, query, headers = { host: 'glow.example', 'x-forwarded-proto': 'https' }) {
  return new Promise(resolve => {
    const res = { statusCode: 200, headers: {}, setHeader(k, v) { this.headers[k.toLowerCase()] = v; }, end(b) { resolve({ status: this.statusCode, headers: this.headers, body: b ? JSON.parse(b) : null }); } };
    handler({ query, headers }, res);
  });
}

let stripe;
test.before(async () => {
  stripe = await mockStripe();
  Object.assign(process.env, { STRIPE_API: stripe.url, STRIPE_SECRET_KEY: 'sk_test_glow', STRIPE_PRICE_MONTHLY: 'price_month', STRIPE_PRICE_YEARLY: 'price_year' });
});
test.after(() => stripe.server.close());
test.beforeEach(() => { stripe.state.calls.length = 0; stripe.state.subscriptions.length = 0; stripe.state.autoSubscribe = false; });

test('form encodes nested Stripe parameters', () => {
  assert.equal(form({ a: 1, b: { 0: { price: 'p', quantity: 1 } }, c: { d: 'x y' }, skip: null }), 'a=1&b%5B0%5D%5Bprice%5D=p&b%5B0%5D%5Bquantity%5D=1&c%5Bd%5D=x%20y');
});

test('Glow IDs are short lowercase letters and digits only', () => {
  assert.ok(validId(ID));
  for (const bad of ['', 'short', 'UPPERCASE123', "abc'def1234", 'a'.repeat(41), undefined, 42]) assert.equal(validId(bad), false, String(bad));
});

test('return addresses stay on the same site', () => {
  const req = { headers: { host: 'glow.example', 'x-forwarded-proto': 'https' } };
  assert.equal(appBase(req, '/glow/'), 'https://glow.example/glow/');
  assert.equal(appBase(req, '/glow'), 'https://glow.example/glow/');
  for (const evil of ['https://evil.example/', '//evil.example/', '/a/../b/', 'javascript:alert(1)', undefined]) assert.equal(appBase(req, evil), 'https://glow.example/', String(evil));
});

test('checkout starts a 7-day trial on the chosen plan and redirects to Stripe', async () => {
  const r = await call(require('../api/checkout'), { plan: 'monthly', id: ID, path: '/glow/' });
  assert.equal(r.status, 303);
  assert.equal(r.headers.location, stripe.state.checkoutUrl);
  const f = stripe.state.calls[0].form;
  assert.equal(f.mode, 'subscription');
  assert.equal(f['line_items[0][price]'], 'price_month');
  assert.equal(f['subscription_data[trial_period_days]'], '7');
  assert.equal(f['subscription_data[metadata][glow_id]'], ID);
  assert.equal(f.success_url, 'https://glow.example/glow/#paid');
  assert.equal(f.cancel_url, 'https://glow.example/glow/#me');
});

test('checkout uses the yearly price for the yearly plan', async () => {
  await call(require('../api/checkout'), { plan: 'yearly', id: ID });
  assert.equal(stripe.state.calls[0].form['line_items[0][price]'], 'price_year');
});

test('checkout rejects bad input without calling Stripe', async () => {
  assert.equal((await call(require('../api/checkout'), { plan: 'weekly', id: ID })).status, 400);
  assert.equal((await call(require('../api/checkout'), { plan: 'yearly', id: "x' OR '1" })).status, 400);
  assert.equal(stripe.state.calls.length, 0);
});

test('entitlement is inactive with no subscription', async () => {
  const r = await call(require('../api/entitlement'), { id: ID });
  assert.deepEqual(r.body, { active: false });
  assert.match(stripe.state.calls[0].query.query, /metadata\['glow_id'\]:'abc123def456'/);
});

test('entitlement reports a trialing yearly subscription', async () => {
  const end = Math.floor(Date.now() / 1000) + 86400 * 7;
  stripe.state.subscriptions.push({ customer: 'cus_1', status: 'trialing', metadata: { glow_id: ID }, current_period_end: end, items: { data: [{ price: { recurring: { interval: 'year' } } }] } });
  const r = await call(require('../api/entitlement'), { id: ID });
  assert.deepEqual(r.body, { active: true, trial: true, plan: 'yearly', until: end * 1000, cancelAtPeriodEnd: false });
});

test('canceled subscriptions do not unlock Glow+', async () => {
  stripe.state.subscriptions.push({ customer: 'cus_1', status: 'canceled', metadata: { glow_id: ID }, items: { data: [] } });
  assert.equal((await call(require('../api/entitlement'), { id: ID })).body.active, false);
});

test('entitlementOf reads a monthly plan', () => {
  assert.equal(entitlementOf({ status: 'active', current_period_end: 1, items: { data: [{ price: { recurring: { interval: 'month' } } }] } }).plan, 'monthly');
});

test('portal opens for subscribers and 404s for everyone else', async () => {
  assert.equal((await call(require('../api/portal'), { id: ID })).status, 404);
  stripe.state.subscriptions.push({ customer: 'cus_9', status: 'active', metadata: { glow_id: ID }, items: { data: [] } });
  const r = await call(require('../api/portal'), { id: ID, path: '/' });
  assert.equal(r.status, 303);
  assert.equal(r.headers.location, 'https://billing.stripe.test/portal?c=cus_9');
  assert.equal(stripe.state.calls.at(-1).form.return_url, 'https://glow.example/#me');
});

test('missing configuration answers 503 instead of crashing', async () => {
  const key = process.env.STRIPE_SECRET_KEY;
  delete process.env.STRIPE_SECRET_KEY;
  try { assert.equal((await call(require('../api/entitlement'), { id: ID })).status, 503); }
  finally { process.env.STRIPE_SECRET_KEY = key; }
});

test('a Stripe error is passed on as 502', async () => {
  const key = process.env.STRIPE_SECRET_KEY;
  process.env.STRIPE_SECRET_KEY = 'sk_test_wrong';
  try { const r = await call(require('../api/entitlement'), { id: ID }); assert.equal(r.status, 502); assert.equal(r.body.error, 'Invalid API key'); }
  finally { process.env.STRIPE_SECRET_KEY = key; }
});
