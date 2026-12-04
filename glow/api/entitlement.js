// GET /api/entitlement?id=<glow id>
// Answers whether this Glow ID has an active or trialing Glow+ subscription.
'use strict';
const { validId, findSubscription, entitlementOf, send, query } = require('../lib/stripe');

module.exports = async (req, res) => {
  const { id } = query(req);
  if (!validId(id)) return send(res, 400, { error: 'Missing or invalid Glow ID' });
  try {
    return send(res, 200, entitlementOf(await findSubscription(id)));
  } catch (e) {
    return send(res, e.status || 500, { error: e.message });
  }
};
