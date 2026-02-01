function createPhoneNumber(numbers) {
  let phoneNumber = "(";
  for (let i = 0; i < numbers.length; i++) {
    let numAsStr = numbers[i].toString();
    if (i < 3) {
      phoneNumber += numAsStr;
    } else if (i === 3) {
      phoneNumber += ") " + numAsStr;
    } else if (i >= 4 && i < 6) {
      phoneNumber += numAsStr;
    } else if (i === 6) {
      phoneNumber += "-" + numAsStr;
    } else if (i > 6) {
      phoneNumber += numAsStr;
    }
  }
  return phoneNumber;
}
console.log(createPhoneNumber([1, 2, 3, 4, 5, 6, 7, 8, 9, 0]));
console.log(createPhoneNumber([1, 1, 1, 1, 1, 1, 1, 1, 1, 1]));
console.log(createPhoneNumber([1, 2, 3, 4, 5, 6, 7, 8, 9, 0]));
