function incrementString(str) {
  const numCheck = /\d/g;
  let newStr = "";
  if (!numCheck.test(str)) {
    return str + "1";
  } else {
    const numRegEx = /\d+$/;
    const nonZeroRegEx = /[1-9]+$/;
    const strNum = str.match(numRegEx);
    const numbers = strNum[0];
    const tailNumIndex = strNum.index;
    const indexFirstNonZero = numbers.indexOf(numbers.match(nonZeroRegEx));
    const newNum = +numbers + 1;
    const newNumStr = newNum.toString();
    newStr += str.slice(0, tailNumIndex);
    if (
      newNumStr.length > numbers.slice(indexFirstNonZero).length &&
      str[tailNumIndex] === "0"
    ) {
      let i = 0;
      while (i < numbers.length) {
        if (numbers[i + 1] !== "0") {
          break;
        }
        newStr += numbers[i];
        i++;
      }
      newStr += newNumStr;
    } else if (!nonZeroRegEx.test(numbers)) {
      newStr += numbers.slice(0, numbers.length - 1) + newNumStr;
    } else if (
      newNumStr.length === numbers.slice(indexFirstNonZero).length &&
      str[tailNumIndex] === "0"
    ) {
      let j = 0;
      while (j < numbers.length) {
        if (numbers[j] !== "0") {
          break;
        }
        newStr += numbers[j];
        j++;
      }
      newStr += newNumStr;
    } else {
      newStr += newNumStr;
    }
  }

  return newStr;
}
