'use strict';

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function modulo(a, b) {
  if (b === 0) {
    throw new RangeError('Cannot take modulo by zero');
  }
  return a % b;
}

module.exports = { add, subtract, modulo };
