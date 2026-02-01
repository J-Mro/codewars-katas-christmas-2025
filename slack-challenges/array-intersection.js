function intersect(nums1, nums2) {
  let intersection = [];
  let smallestArray = [];
  let largestArray = [];
  let result = [];
  if (nums1.length > nums2.length || nums1.length === nums2.length) {
    smallestArray = nums2;
    largestArray = nums1;
  } else {
    smallestArray = nums1;
    largestArray = nums2;
  }

  for (let i = 0; i < largestArray.length; i++) {
    for (let j = 0; j < smallestArray.length; j++) {
      if (smallestArray[j] === largestArray[i]) {
        intersection.push(smallestArray[j]);
      }
    }
  }
  console.log(intersection);

  for (let k = 0; k < smallestArray.length; k++) {
    if (intersection[k] === smallestArray[k]) {
      result.push(smallestArray[k]);
    }
  }
  return result;
}

console.log(intersect([1, 2, 2, 1], [2, 2]), " << Expected  [2, 2]");
console.log(
  intersect([4, 9, 5], [9, 4, 9, 8, 4]),
  " << Expected [4, 9] or [9,4]"
);
console.log(intersect([1, 1, 1], [1, 1]), " << Expected [1, 1]");
