// GET /api/checkout?plan=yearly|monthly&id=<glow id>
// Starts a Stripe Checkout session (7-day trial) and redirects the browser to it.
'use strict';
const { validId, createCheckout, appBase, redirect, send, query } = require('../lib/stripe');

module.exports = async (req, res) => {
  const { plan, id, path } = query(req);
  if (!validId(id)) return send(res, 400, { error: 'Missing or invalid Glow ID' });
  if (plan !== 'monthly' && plan !== 'yearly') return send(res, 400, { error: 'Plan must be monthly or yearly' });
  try {
    const session = await createCheckout({ plan, glowId: id, base: appBase(req, path) });
    return redirect(res, session.url);
  } catch (e) {
    return send(res, e.status || 500, { error: e.message });
  }
};
