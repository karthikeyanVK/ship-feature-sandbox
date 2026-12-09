'use strict';
const { test } = require('node:test');
const assert = require('node:assert');
const { convert } = require('../src/currency');

const fixedRates = async (from, to) => ({ 'USD:INR': 83.5 })[`${from}:${to}`];

test('converts using the provided rate', async () => {
  assert.strictEqual(await convert(100, 'USD', 'INR', { getRate: fixedRates }), 8350);
});
test('same currency needs no provider', async () => {
  assert.strictEqual(await convert(5, 'EUR', 'EUR'), 5);
});
test('malformed currency code throws RangeError', async () => {
  await assert.rejects(convert(1, 'usd', 'INR', { getRate: fixedRates }), { name: 'RangeError' });
});
test('currency with no rate throws RangeError', async () => {
  await assert.rejects(convert(1, 'USD', 'XYZ', { getRate: fixedRates }), { name: 'RangeError', message: /no rate available/ });
});
test('missing provider is a clear error', async () => {
  await assert.rejects(convert(1, 'USD', 'INR'), /no rate provider configured/);
});
