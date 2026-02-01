function tribonacci(signature, n) {
  let tribonacciArray = [];
  if (n === 0) {
    return tribonacciArray;
  } else if (n <= 3) {
    for (let j = 0; j < n; j++) {
      tribonacciArray.push(signature[j]);
    }
    return tribonacciArray;
  } else {
    tribonacciArray = signature;
    for (let i = 2; i < n - 1; i++) {
      let nextNum =
        tribonacciArray[i] + tribonacciArray[i - 1] + tribonacciArray[i - 2];
      tribonacciArray.push(nextNum);
    }
    return tribonacciArray;
  }
}

console.log(
  tribonacci([1, 1, 1], 10),
  " << expected [1,1,1,3,5,9,17,31,57,105] "
);
