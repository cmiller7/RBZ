// A tiny stand-in for the Stripe API, used by the tests. It records requests and answers like Stripe does.
'use strict';
const http = require('node:http');

function mockStripe() {
  const state = { calls: [], subscriptions: [], checkoutUrl: 'https://checkout.stripe.test/session' };
  const server = http.createServer((req, res) => {
    let body = '';
    req.on('data', c => (body += c));
    req.on('end', () => {
      const url = new URL(req.url, 'http://stripe');
      const call = { method: req.method, path: url.pathname, query: Object.fromEntries(url.searchParams), form: Object.fromEntries(new URLSearchParams(body)), auth: req.headers.authorization };
      state.calls.push(call);
      const json = (status, obj) => { res.statusCode = status; res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(obj)); };
      if (req.headers.authorization !== 'Bearer sk_test_glow') return json(401, { error: { message: 'Invalid API key' } });
      if (req.method === 'POST' && url.pathname === '/v1/checkout/sessions') {
        const s = { id: 'cs_test_1', url: state.checkoutUrl };
        // Simulate a completed checkout: the subscription exists as soon as the session is made.
        if (state.autoSubscribe) state.subscriptions.push({ id: 'sub_1', customer: 'cus_1', status: 'trialing', metadata: { glow_id: call.form['subscription_data[metadata][glow_id]'] }, current_period_end: Math.floor(Date.now() / 1000) + 7 * 86400, items: { data: [{ price: { recurring: { interval: call.form['subscription_data[metadata][plan]'] === 'monthly' ? 'month' : 'year' } } }] } });
        return json(200, s);
      }
      if (req.method === 'GET' && url.pathname === '/v1/subscriptions/search') {
        const m = /metadata\['glow_id'\]:'([a-z0-9]+)'/.exec(call.query.query || '');
        return json(200, { data: state.subscriptions.filter(s => m && s.metadata.glow_id === m[1]) });
      }
      if (req.method === 'POST' && url.pathname === '/v1/billing_portal/sessions') return json(200, { url: 'https://billing.stripe.test/portal?c=' + call.form.customer });
      json(404, { error: { message: 'No such route' } });
    });
  });
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve({ state, server, url: `http://127.0.0.1:${server.address().port}` })));
}

module.exports = { mockStripe };
