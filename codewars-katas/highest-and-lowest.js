function highAndLow(numbers) {
  const numArray = numbers.split(" ");
  let largestNum = numArray[0];
  let smallestNum = numArray[0];
  for (const num of numArray) {
    let convertedNum = Number(num);
    largestNum = convertedNum > largestNum ? convertedNum : largestNum;
    smallestNum = convertedNum < smallestNum ? convertedNum : smallestNum;
  }
  console.log(largestNum, " << largestNum");
  console.log(smallestNum, " << smallestNum");
  const largestToString = largestNum.toString();
  const smallestToString = smallestNum.toString();
  const answer = largestToString + " " + smallestToString;
  return answer;
}

console.log(highAndLow("8 3 -5 42 -1 0 0 -9 4 7 4 -4"), ' << expected "42 -9"');
console.log(highAndLow("1 2 3"), ' << Expected "3 1"');
console.log(highAndLow("1 2 3 4 5"), ' << Expected "5 1"');
console.log(
  highAndLow(
    "-2854 -585 -1889 -888 -679 -1132 -2758 -2503 -609 -189 -2970 -3238 -2349 -2571 -1374 -2368 -857 -2736 -2807 -2494 -3278"
  ),
  ' << Expected "-189 -3278"'
);
