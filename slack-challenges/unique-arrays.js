function uniteUnique() {
  let uniqueNumbers = [];
  console.log(arguments);
  for (let i = 0; i < arguments.length; i++) {
    let singleArray = arguments[i];
    let singleArrayLength = singleArray.length;
    for (const element of singleArray) {
      if (uniqueNumbers.includes(element) === false) {
        uniqueNumbers.push(element);
      }
    }
  }

  return uniqueNumbers;
}

console.log(
  uniteUnique([1, 3, 2], [5, 2, 1, 4], [2, 1]),
  "→ Expected: [1, 3, 2, 5, 4]"
);
console.log(uniteUnique([1, 2, 3], [5, 2, 1]), "→ Expected: [1, 2, 3, 5]");
console.log(
  uniteUnique([1, 2, 3], [5, 2, 1, 4], [2, 1], [6, 7, 8]),
  "→ Expected: [1, 2, 3, 5, 4, 6, 7, 8]"
);
console.log(
  uniteUnique([1, 3, 2], [5, 4], [5, 6]),
  "→ Expected: [1, 3, 2, 5, 4, 6]"
);
console.log(
  uniteUnique([1, 3, 2, 3], [5, 2, 1, 4], [2, 1]),
  "→ Expected: [1, 3, 2, 5, 4]"
);
