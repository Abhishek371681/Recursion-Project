function validateLength(length) {
  if (!Number.isInteger(length) || length < 0) {
    throw new TypeError('length must be a non-negative integer');
  }
}

function fibs(length) {
  validateLength(length);

  const sequence = [];

  for (let index = 0; index < length; index += 1) {
    if (index < 2) {
      sequence.push(index);
    } else {
      sequence.push(sequence[index - 1] + sequence[index - 2]);
    }
  }

  return sequence;
}

function fibsRec(length) {
  validateLength(length);

  if (length === 0) {
    return [];
  }

  if (length === 1) {
    return [0];
  }

  if (length === 2) {
    return [0, 1];
  }

  const sequence = fibsRec(length - 1);
  sequence.push(sequence[sequence.length - 1] + sequence[sequence.length - 2]);

  return sequence;
}

module.exports = { fibs, fibsRec };
