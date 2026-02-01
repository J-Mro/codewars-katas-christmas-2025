function sumPairs(ints, s) {
  let originalIndexes = [];
  for (const index in ints) {
    originalIndexes.push(Number(index));
  }
}

console.log(sumPairs([1, 2, 3, 4, 1, 0], 2), " << Expected [1, 1]");
