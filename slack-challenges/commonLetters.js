function substringTest(str1, str2) {
  const upperStr1 = str1.toUpperCase();
  const upperStr2 = str2.toUpperCase();
  let numMatchingLetters = 0;
  for (const letter of upperStr1) {
    for (const element of upperStr2) {
      numMatchingLetters += element === letter ? 1 : 0;
    }
  }
  const isTwoOrMore = numMatchingLetters >= 2 ? true : false;
  return isTwoOrMore;
}

console.log(substringTest("Something", "Fun"), "→ Expected: false");
console.log(substringTest("Something", "Home"), "→ Expected: true");
console.log(substringTest("HELLO", "bell"), "→ Expected: true");
console.log(substringTest("test", "llama"), "→ Expected: false");
console.log(substringTest("Apple", "Pepsi"), "→ Expected: true");
