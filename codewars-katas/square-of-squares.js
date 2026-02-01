var isSquare = function (n) {
  const squareRoot = n ** (1 / 2);
  let isValid = true;
  if (Number.isInteger(squareRoot)) {
    isValid = squareRoot * squareRoot === n ? true : false;
  } else {
    isValid = false;
  }
  return isValid;
};
