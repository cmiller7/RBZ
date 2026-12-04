// GET /api/portal?id=<glow id>
// Opens the Stripe customer portal so a subscriber can change plan, update payment or cancel.
'use strict';
const { validId, findSubscription, stripe, appBase, redirect, send, query } = require('../lib/stripe');

module.exports = async (req, res) => {
  const { id, path } = query(req);
  if (!validId(id)) return send(res, 400, { error: 'Missing or invalid Glow ID' });
  try {
    const sub = await findSubscription(id);
    if (!sub) return send(res, 404, { error: 'No Glow+ subscription for this Glow ID' });
    const session = await stripe('POST', '/v1/billing_portal/sessions', { customer: sub.customer, return_url: appBase(req, path) + '#me' });
    return redirect(res, session.url);
  } catch (e) {
    return send(res, e.status || 500, { error: e.message });
  }
};
