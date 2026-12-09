'use strict';
const { test } = require('node:test');
const assert = require('node:assert');
const { add, subtract } = require('../src/calc');

test('add', () => assert.strictEqual(add(2, 3), 5));
test('subtract', () => assert.strictEqual(subtract(5, 3), 2));
test('add rejects non-number input', () => {
  assert.throws(() => add('2', 3), { name: 'TypeError', message: /add: argument a must be a number/ });
});
test('subtract rejects non-number input', () => {
  assert.throws(() => subtract(5, null), { name: 'TypeError', message: /subtract: argument b must be a number/ });
});
