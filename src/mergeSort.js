function merge(left, right) {
  const sorted = [];
  let leftIndex = 0;
  let rightIndex = 0;

  while (leftIndex < left.length && rightIndex < right.length) {
    if (left[leftIndex] <= right[rightIndex]) {
      sorted.push(left[leftIndex]);
      leftIndex += 1;
    } else {
      sorted.push(right[rightIndex]);
      rightIndex += 1;
    }
  }

  return sorted.concat(left.slice(leftIndex), right.slice(rightIndex));
}

function mergeSort(array) {
  if (!Array.isArray(array)) {
    throw new TypeError('array must be an array');
  }

  if (array.length <= 1) {
    return array.slice();
  }

  const midpoint = Math.floor(array.length / 2);
  const left = mergeSort(array.slice(0, midpoint));
  const right = mergeSort(array.slice(midpoint));

  return merge(left, right);
}

module.exports = mergeSort;
