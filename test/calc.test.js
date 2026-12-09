'use strict';
const { test } = require('node:test');
const assert = require('node:assert');
const { add, subtract, power } = require('../src/calc');

test('add', () => assert.strictEqual(add(2, 3), 5));
test('subtract', () => assert.strictEqual(subtract(5, 3), 2));
test('power', () => assert.strictEqual(power(2, 10), 1024));
test('power with zero exponent', () => assert.strictEqual(power(7, 0), 1));
test('power with negative exponent', () => assert.strictEqual(power(2, -1), 0.5));
