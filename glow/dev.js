// Local server for the web build: serves the app and runs /api/* exactly as a serverless host would.
// Usage: STRIPE_SECRET_KEY=sk_test_... STRIPE_PRICE_MONTHLY=price_... STRIPE_PRICE_YEARLY=price_... node dev.js
'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = __dirname;
const TYPES = { '.html': 'text/html; charset=utf-8', '.png': 'image/png', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json' };
const ROUTES = { checkout: require('./api/checkout'), entitlement: require('./api/entitlement'), portal: require('./api/portal') };

function createServer() {
  return http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://local');
    const api = url.pathname.match(/^\/api\/([a-z]+)$/);
    if (api) {
      const fn = ROUTES[api[1]];
      if (!fn) { res.statusCode = 404; return res.end('Not found'); }
      req.query = Object.fromEntries(url.searchParams);
      req.headers['x-forwarded-proto'] = req.headers['x-forwarded-proto'] || 'http'; // a real host sets this; locally it is plain http
      return fn(req, res);
    }
    const rel = url.pathname === '/' ? 'index.html' : decodeURIComponent(url.pathname.slice(1));
    const file = path.join(ROOT, rel);
    if (!file.startsWith(ROOT + path.sep) || rel.startsWith('api/') || rel.startsWith('lib/') || rel.startsWith('test/') || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.statusCode = 404; return res.end('Not found');
    }
    res.setHeader('Content-Type', TYPES[path.extname(file)] || 'application/octet-stream');
    fs.createReadStream(file).pipe(res);
  });
}

if (require.main === module) {
  const port = +process.env.PORT || 8787;
  createServer().listen(port, () => console.log(`Glow running at http://localhost:${port}`));
}
module.exports = { createServer };
