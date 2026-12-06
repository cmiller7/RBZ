// End-to-end: the web build in a real browser, with a stand-in for Stripe.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { mockStripe } = require('./mock-stripe');
const { createServer } = require('../dev');
const { chromium } = require('playwright');

let stripe, app, base, browser;
test.before(async () => {
  stripe = await mockStripe();
  Object.assign(process.env, { STRIPE_API: stripe.url, STRIPE_SECRET_KEY: 'sk_test_glow', STRIPE_PRICE_MONTHLY: 'price_month', STRIPE_PRICE_YEARLY: 'price_year' });
  app = createServer();
  await new Promise(r => app.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${app.address().port}`;
  stripe.state.checkoutUrl = base + '/#paid'; // a finished checkout sends people back here
  stripe.state.autoSubscribe = true;
  browser = await chromium.launch();
});
test.after(async () => { await browser.close(); app.close(); stripe.server.close(); });

async function freshPage() {
  const page = await browser.newPage({ viewport: { width: 1200, height: 860 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  await page.goto(base + '/');
  await page.fill('#oName', 'Ava');
  await page.click('#oNext'); await page.click('#oFresh');
  return { page, errors };
}

test('core flow: save a glow, see it in the jar, send a card, open it as the recipient', async () => {
  const { page, errors } = await freshPage();
  await page.fill('#gText', 'The bus driver waited for me');
  await page.click('#v-today [data-act=tag][data-t="A stranger"]');
  await page.click('#saveBtn');
  await page.waitForSelector('text=Saved to your jar');
  await page.click('.dnav a[href="#wall"]');
  await page.waitForSelector('#wlist .item');
  assert.equal(await page.locator('#wlist .item').count(), 1);
  assert.match(await page.locator('#wlist').innerText(), /bus driver/);

  await page.click('.dnav a[href="#send"]');
  await page.waitForSelector('#sTo');
  await page.fill('#sTo', 'Maya');
  await page.fill('#sWhat', 'helped me move');
  await page.click('#draftBtn');
  await page.click('[data-act=useDraft] >> nth=0');
  assert.match(await page.inputValue('#sMsg'), /helped me move/);
  await page.click('[data-act=sendGlow]');
  const link = await page.inputValue('#lnk');
  assert.ok(link.startsWith(base + '/#c='));

  const other = await browser.newPage();
  await other.goto(link);
  await other.waitForSelector('.cardpage');
  assert.match(await other.locator('.cardpage h1').innerText(), /Ava sent you a Glow/);
  assert.match(await other.locator('.cardpage .gcard').innerText(), /Dear Maya/);
  await other.close();
  assert.deepEqual(errors, []);
  await page.close();
});

test('Glow+ checkout: paywall goes to Stripe, the trial unlocks, Manage subscription opens the portal', async () => {
  const { page, errors } = await freshPage();
  await page.click('.dnav a[href="#me"]');
  await page.click('#v-me [data-act=paywall]');
  await page.click('.plans button[data-p=monthly]');
  assert.match(await page.locator('.sheet .note').innerText(), /billed securely by Stripe/);
  await Promise.all([page.waitForURL(/#today$/), page.click('#trial')]);
  await page.waitForSelector('#plusBadge:not([hidden])');
  const call = stripe.state.calls.find(c => c.path === '/v1/checkout/sessions');
  assert.equal(call.form['line_items[0][price]'], 'price_month');
  assert.equal(call.form.success_url, base + '/#paid');

  await page.click('.dnav a[href="#me"]');
  await page.waitForSelector('#v-me.on');
  assert.match(await page.locator('#v-me').innerText(), /Free trial: monthly plan/);
  const manage = page.locator('#v-me a', { hasText: 'Manage subscription' });
  assert.match(await manage.getAttribute('href'), /^\/api\/portal\?id=[a-z0-9]+&path=%2F$/);

  // Restoring on a second device with the same Glow ID unlocks Glow+ there too.
  const id = await page.locator('#v-me p b').first().innerText();
  const second = await freshPage();
  await second.page.click('.dnav a[href="#me"]');
  await second.page.fill('#mRestore', id);
  await second.page.click('[data-act=restore]');
  await second.page.waitForSelector('#plusBadge:not([hidden])');
  assert.deepEqual([...errors, ...second.errors], []);
  await page.close(); await second.page.close();
});

test('static host with no /api (GitHub Pages): Glow+ runs as a preview instead of opening a missing checkout', async () => {
  const http = require('node:http'), fs = require('node:fs'), path = require('node:path');
  const page404 = '<!doctype html><title>404</title>File not found';
  const pages = http.createServer((req, res) => {
    const p = new URL(req.url, 'http://x').pathname;
    if (p === '/RBZ/glow/' || p === '/RBZ/glow/index.html') { res.setHeader('Content-Type', 'text/html'); return fs.createReadStream(path.join(__dirname, '..', 'index.html')).pipe(res); }
    res.statusCode = 404; res.setHeader('Content-Type', 'text/html'); res.end(page404);
  });
  await new Promise(r => pages.listen(0, '127.0.0.1', r));
  const page = await browser.newPage({ viewport: { width: 1200, height: 860 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(`http://127.0.0.1:${pages.address().port}/RBZ/glow/`);
  await page.fill('#oName', 'Ava');
  await page.click('#oNext'); await page.click('#oFresh');
  await page.click('.dnav a[href="#me"]');
  assert.doesNotMatch(await page.locator('#v-me').innerText(), /Glow ID/);
  await page.click('#v-me [data-act=paywall]');
  assert.match(await page.locator('.sheet .note').innerText(), /Preview build/);
  await page.click('#trial');
  await page.waitForSelector('#plusBadge:not([hidden])');
  assert.match(page.url(), /\/RBZ\/glow\//);
  assert.deepEqual(errors, []);
  await page.close(); pages.close();
});

test('"I love you" occasion: its own prompt and sincere suggested messages', async () => {
  const { page, errors } = await freshPage();
  await page.click('.dnav a[href="#send"]');
  await page.fill('#sTo', 'Sam');
  await page.selectOption('#sOcc', 'love');
  assert.match(await page.locator('#sWhatL').innerText(), /Something you love about them/);
  assert.equal(await page.inputValue('#sTo'), 'Sam');
  await page.fill('#sWhat', 'the way you hum when you cook');
  await page.click('#draftBtn');
  const drafts = await page.locator('#drafts button').allInnerTexts();
  assert.equal(drafts.length, 4);
  for (const d of drafts) assert.match(d, /I love you, Sam/);
  assert.match(drafts[0], /I love the way you hum when you cook\./);
  await page.click('[data-act=useDraft] >> nth=1');
  await page.click('[data-act=sendGlow]');
  const other = await browser.newPage();
  await other.goto(await page.inputValue('#lnk'));
  assert.match(await other.locator('.cardpage .gcard').innerText(), /Dear Sam[\s\S]*I love you, Sam[\s\S]*All my love, Ava/);
  await other.close();
  assert.deepEqual(errors, []);
  await page.close();
});

test('welcome is two steps: every holiday on, hemisphere from the time zone', async () => {
  for (const [timezoneId, hemi, canada] of [['America/New_York', 'N', false], ['Australia/Sydney', 'S', false], ['America/Toronto', 'N', true]]) {
    const page = await browser.newPage({ timezoneId });
    await page.goto(base + '/');
    await page.fill('#oName', 'Ava');
    await page.click('#oNext');
    await page.waitForSelector('#oFresh');
    assert.equal(await page.locator('.onb .steps i').count(), 2);
    await page.click('#oFresh');
    const p = await page.evaluate(() => JSON.parse(Object.values(localStorage).find(v => v.includes('"onboarded":true'))).profile);
    assert.equal(p.hemi, hemi, timezoneId);
    assert.equal(p.cel.canada, canada, timezoneId);
    for (const k of ['christian', 'jewish', 'muslim', 'hindu', 'lunar', 'kwanzaa']) assert.equal(p.cel[k], true, k);
    await page.close();
  }
});
