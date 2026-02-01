function rob(nums) {
  const sortedNums = nums.toSorted((a, b) => b - a);
  const largestNum = sortedNums[0];
  const largestNumIndex = nums.indexOf(largestNum);
  let totalRobbed = 0;
  totalRobbed += largestNum;
  for (let i = 1; i < sortedNums.length; i++) {
    // first go through the sortedNums array (same size?)
    for (let j = 0; j < nums.length; j++) {
      // now go through the nums array
      if (sortedNums[i] === nums[j]) {
        // if the value of nums at position j === value of sortedNums at j, add to total if
        totalRobbed += j - largestNumIndex > 1 ? sortedNums[i] : 0;
      }
    }
  }
  return totalRobbed;
}

console.log(rob([1, 2, 3, 1]), "→ Expected: 4");
// console.log(rob([2, 7, 9, 3, 1]), "→ Expected: 12");
// console.log(rob([5, 1, 1, 5]), "→ Expected: 10");
// console.log(rob([2, 1, 1, 2]), "→ Expected: 4");
// console.log(rob([1]), "→ Expected: 1");
// console.log(rob([2, 3]), "→ Expected: 3");
