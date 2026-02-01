function largestNumber(nums) {
  // nums is an array of numbers
  // arrange them to string the biggest number
  //
  const stringNums = nums.map((num) => {
    return num.toString();
  });
  const firstDigits = stringNums
    .map((num) => {
      return num;
    })
    .sort((a, b) => b - a);

  return firstDigits;
}

console.log(largestNumber([5, 2, 1, 9, 50, 56]), " << expected 95655021");
