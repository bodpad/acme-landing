'use strict';

const test = require('node:test');
const assert = require('node:assert');
const { formatPrice, annualPrice, priceTable } = require('../src/pricing');

test('formats whole dollar amounts', () => {
  assert.strictEqual(formatPrice(29), '$29.00');
  assert.strictEqual(formatPrice(79, 'EUR'), '€79.00');
});

test('yearly price takes the discount off twelve months', () => {
  assert.strictEqual(annualPrice('team'), 29 * 12 * 0.85);
});

test('unknown plan is refused', () => {
  assert.throws(() => annualPrice('enterprise'), /unknown plan/);
});

test('price table lists every plan', () => {
  const plans = priceTable().map((row) => row.plan);
  assert.deepStrictEqual(plans, ['starter', 'team', 'business']);
});

test('formatPrice rounds to the nearest cent', () => {
  assert.strictEqual(formatPrice(annualPrice('starter')), '$101.90');
});
