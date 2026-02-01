function squareDigits(num) {
  const numString = num.toString();
  const stringDigits = numString.split("");
  console.log(stringDigits);
  for (let i = 0; i < stringDigits.length; i++) {
    stringDigits[i] = Number(stringDigits[i]) ** 2;
  }
  for (let j = 0; j < stringDigits.length; j++) {
    stringDigits[j] = stringDigits[j].toString();
  }
  const result = Number(stringDigits.join(""));
  return result;
}

console.log(squareDigits(3212), 9414);
console.log(squareDigits(2112), 4114);
