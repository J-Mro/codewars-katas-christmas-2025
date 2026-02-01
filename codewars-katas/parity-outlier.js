function findOutlier(integers) {
  for (let i = 2; i < integers.length; i++) {
    if ((integers[i] % 2 === 0) === (integers[i - 1] % 2 === 0)) {
      if ((integers[i] % 2 === 0) === (integers[i - 2] % 2 === 0)) {
        continue;
      } else {
        return integers[i - 2];
      }
    } else {
      if ((integers[i - 1] % 2 === 0) === (integers[i - 2] % 2 === 0)) {
        return integers[i];
      } else {
        return integers[i - 1];
      }
    }
  }
}

// refactor this in the future to make use of .filter array method. Should have shorter code

console.log(findOutlier([0, 1, 2]), " << Expected 1");
console.log(findOutlier([1, 2, 3]), " << Expected 2");
console.log(findOutlier([2, 6, 8, 10, 3]), " << Expected 3");
console.log(findOutlier([0, 0, 3, 0, 0]), " << Expected 3");
console.log(findOutlier([1, 1, 0, 1, 1]), " << Expected 0");
