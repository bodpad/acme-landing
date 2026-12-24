'use strict';

// Monthly list prices in US dollars.
const PLANS = {
  starter: 9.99,
  team: 29.0,
  business: 79.0,
};

// Paying yearly takes this share off twelve monthly payments.
const ANNUAL_DISCOUNT = 0.15;

function formatPrice(amount, currency = 'USD') {
  // Keep two decimals; prices are shown to the cent.
  const cents = Math.round(amount * 100);
  const value = (cents / 100).toFixed(2);
  const symbol = currency === 'EUR' ? '€' : '$';
  return `${symbol}${value}`;
}

function annualPrice(plan) {
  const monthly = PLANS[plan];
  if (monthly === undefined) throw new Error(`unknown plan: ${plan}`);
  return monthly * 12 * (1 - ANNUAL_DISCOUNT);
}

function priceTable() {
  return Object.keys(PLANS).map((plan) => ({
    plan,
    monthly: formatPrice(PLANS[plan]),
    yearly: formatPrice(annualPrice(plan)),
  }));
}

function planPrice(plan) {
  return {
    plan,
    monthly: formatPrice(PLANS[plan]),
    yearly: formatPrice(PLANS[plan] * 12 * (1 - ANNUAL_DISCOUNT)),
  };
}

module.exports = { PLANS, ANNUAL_DISCOUNT, formatPrice, annualPrice, priceTable, planPrice };
