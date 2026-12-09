'use strict';
const { test } = require('node:test');
const assert = require('node:assert');
const { add, subtract, multiply, divide, average } = require('../src/calc');

test('add', () => assert.strictEqual(add(2, 3), 5));
test('subtract', () => assert.strictEqual(subtract(5, 3), 2));
test('multiply', () => assert.strictEqual(multiply(4, 3), 12));
test('divide', () => assert.strictEqual(divide(12, 4), 3));
test('divide by zero throws RangeError', () => {
  assert.throws(() => divide(1, 0), { name: 'RangeError', message: 'Cannot divide by zero' });
});
test('average', () => assert.strictEqual(average([2, 4, 6]), 4));
test('average of empty list throws RangeError', () => {
  assert.throws(() => average([]), { name: 'RangeError' });
});
