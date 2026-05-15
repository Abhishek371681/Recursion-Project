const assert = require('node:assert/strict');
const test = require('node:test');

const { fibs, fibsRec } = require('../src/fibonacci');

test('fibs returns the requested count of Fibonacci numbers iteratively', () => {
  assert.deepEqual(fibs(0), []);
  assert.deepEqual(fibs(1), [0]);
  assert.deepEqual(fibs(2), [0, 1]);
  assert.deepEqual(fibs(8), [0, 1, 1, 2, 3, 5, 8, 13]);
});

test('fibsRec returns the requested count of Fibonacci numbers recursively', () => {
  assert.deepEqual(fibsRec(0), []);
  assert.deepEqual(fibsRec(1), [0]);
  assert.deepEqual(fibsRec(2), [0, 1]);
  assert.deepEqual(fibsRec(8), [0, 1, 1, 2, 3, 5, 8, 13]);
});

test('both implementations match for various lengths', () => {
  for (const length of [3, 4, 5, 10, 12]) {
    assert.deepEqual(fibsRec(length), fibs(length));
  }
});

test('both implementations reject invalid input', () => {
  assert.throws(() => fibs(-1), TypeError);
  assert.throws(() => fibs(2.5), TypeError);
  assert.throws(() => fibsRec(-1), TypeError);
  assert.throws(() => fibsRec(2.5), TypeError);
});
