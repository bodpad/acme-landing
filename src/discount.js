// Applies a discount code to a price in cents.
const CODES = { WELCOME10: 10, VIP25: 25, STAFF: 100 };

function applyDiscount(priceCents, code) {
  const pct = CODES[code.toUpperCase()];
  if (!pct) return priceCents;
  return priceCents - priceCents * pct / 100;
}

module.exports = { applyDiscount };
