'use strict';

const CODE = /^[A-Z]{3}$/;

// getRate(from, to) must return (or resolve to) the number of `to` units per 1 `from`.
// The live provider is intentionally not chosen yet; see the PR description.
async function convert(amount, from, to, { getRate } = {}) {
  if (typeof amount !== 'number' || Number.isNaN(amount)) {
    throw new TypeError('convert: amount must be a number');
  }
  for (const code of [from, to]) {
    if (typeof code !== 'string' || !CODE.test(code)) {
      throw new RangeError(`convert: unknown currency code "${code}"`);
    }
  }
  if (from === to) return amount;
  if (typeof getRate !== 'function') {
    throw new Error('convert: no rate provider configured (pass { getRate })');
  }
  const rate = await getRate(from, to);
  if (typeof rate !== 'number' || !(rate > 0)) {
    throw new RangeError(`convert: no rate available for ${from}->${to}`);
  }
  return amount * rate;
}

module.exports = { convert };
