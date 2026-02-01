function persistence(num) {
  let currentValue = num;
  let persistence = 0;
  if (currentValue <= 9) {
    return persistence;
  } else {
    while (currentValue > 9) {
      const numString = currentValue.toString();
      const stringDigits = numString.split("");
      currentValue = 1;
      for (let i = 0; i < stringDigits.length; i++) {
        currentValue *= Number.parseInt(stringDigits[i]);
      }
      persistence += 1;
    }
  }
  return persistence;
}

console.log(persistence(39), " << expected 3");
console.log(persistence(4), " << expected 0");
console.log(persistence(25), " << expected 2");
console.log(persistence(999), " << expected 4");
