'use strict';

function assertNumbers(fn, a, b) {
  for (const [name, value] of [['a', a], ['b', b]]) {
    if (typeof value !== 'number') {
      throw new TypeError(`${fn}: argument ${name} must be a number, got ${typeof value}`);
    }
  }
}

function add(a, b) {
  assertNumbers('add', a, b);
  return a + b;
}

function subtract(a, b) {
  assertNumbers('subtract', a, b);
  return a - b;
}

module.exports = { add, subtract };
