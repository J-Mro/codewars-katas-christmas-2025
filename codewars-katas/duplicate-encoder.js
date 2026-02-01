function duplicateEncode(word) {
  const wordUpper = word.toUpperCase();
  let letters = [];
  let countLetters = [];
  let finalString = "";
  for (const char of wordUpper) {
    if (!letters.includes(char)) {
      letters.push(char);
    }
  }
  for (const letter of letters) {
    let counter = 0;
    for (const w of wordUpper) {
      if (letter === w) {
        counter++;
      }
    }
    countLetters.push(counter);
  }
  for (const lett of wordUpper) {
    if (countLetters[letters.indexOf(lett)] > 1) {
      finalString += ")";
    } else {
      finalString += "(";
    }
  }

  return finalString;
}
