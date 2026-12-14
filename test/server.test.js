'use strict';

const test = require('node:test');
const assert = require('node:assert');
const { createServer } = require('../src/server');

let server;
let base;

test.before(async () => {
  server = createServer();
  await new Promise((resolve) => server.listen(0, resolve));
  base = `http://localhost:${server.address().port}`;
});

test.after(() => server.close());

test('home page is served', async () => {
  const res = await fetch(`${base}/`);
  assert.strictEqual(res.status, 200);
  assert.match(res.headers.get('content-type'), /text\/html/);
  assert.match(await res.text(), /Widgets that just work/);
});

test('stylesheet is served as CSS', async () => {
  const res = await fetch(`${base}/styles.css`);
  assert.strictEqual(res.status, 200);
  assert.match(res.headers.get('content-type'), /^text\/css/);
});

test('pricing page is served', async () => {
  const res = await fetch(`${base}/pricing.html`);
  assert.strictEqual(res.status, 200);
});

test('home page links to the pricing page', async () => {
  const html = await (await fetch(`${base}/`)).text();
  assert.match(html, /<a href="\/pricing\.html">Pricing<\/a>/);
});

test('home page has no link to the misspelled /pricng.html', async () => {
  const html = await (await fetch(`${base}/`)).text();
  assert.doesNotMatch(html, /pricng\.html/);
});

test('subscribe accepts a valid email', async () => {
  const res = await fetch(`${base}/api/subscribe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'bob@example.com' }),
  });
  assert.strictEqual(res.status, 200);
  assert.strictEqual((await res.json()).ok, true);
});

test('subscribe rejects broken JSON', async () => {
  const res = await fetch(`${base}/api/subscribe`, { method: 'POST', body: '{nope' });
  assert.strictEqual(res.status, 400);
});
