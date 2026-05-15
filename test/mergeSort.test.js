const assert = require('node:assert/strict');
const test = require('node:test');

const mergeSort = require('../src/mergeSort');

test('mergeSort returns sorted arrays recursively', () => {
  assert.deepEqual(mergeSort([]), []);
  assert.deepEqual(mergeSort([73]), [73]);
  assert.deepEqual(mergeSort([1, 2, 3, 4, 5]), [1, 2, 3, 4, 5]);
  assert.deepEqual(mergeSort([3, 2, 1, 13, 8, 5, 0, 1]), [
    0, 1, 1, 2, 3, 5, 8, 13,
  ]);
  assert.deepEqual(mergeSort([105, 79, 100, 110]), [79, 100, 105, 110]);
});

test('mergeSort does not mutate the original array', () => {
  const numbers = [3, 1, 2];

  assert.deepEqual(mergeSort(numbers), [1, 2, 3]);
  assert.deepEqual(numbers, [3, 1, 2]);
});

test('mergeSort rejects non-array input', () => {
  assert.throws(() => mergeSort('3, 2, 1'), TypeError);
});
