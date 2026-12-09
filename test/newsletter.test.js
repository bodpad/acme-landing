'use strict';

const test = require('node:test');
const assert = require('node:assert');
const newsletter = require('../src/newsletter');

test.beforeEach(() => newsletter.reset());

test('accepts an ordinary address', () => {
  assert.deepStrictEqual(newsletter.subscribe('ann@example.com'), { ok: true, alreadySubscribed: false });
  assert.strictEqual(newsletter.count(), 1);
});

test('refuses an address without a domain', () => {
  assert.strictEqual(newsletter.subscribe('ann').ok, false);
  assert.strictEqual(newsletter.subscribe('ann@').ok, false);
});

test('the same address twice is one subscriber', () => {
  newsletter.subscribe('ann@example.com');
  assert.strictEqual(newsletter.subscribe('ANN@example.com').alreadySubscribed, true);
  assert.strictEqual(newsletter.count(), 1);
});
