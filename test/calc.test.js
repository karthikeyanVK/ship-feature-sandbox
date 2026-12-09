'use strict';
const { test } = require('node:test');
const assert = require('node:assert');
const { add, subtract, modulo } = require('../src/calc');

test('add', () => assert.strictEqual(add(2, 3), 5));
test('subtract', () => assert.strictEqual(subtract(5, 3), 2));
test('modulo', () => assert.strictEqual(modulo(7, 3), 1));
test('modulo by zero throws RangeError', () => {
  assert.throws(() => modulo(1, 0), { name: 'RangeError', message: 'Cannot take modulo by zero' });
});
