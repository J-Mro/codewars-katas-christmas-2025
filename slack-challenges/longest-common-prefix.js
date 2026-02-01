function longestCommonPrefix(strs) {
  const numOfWords = strs.length;
  const firstWord = strs[0];
  let containsLetter = true;
  let commonPrefix = "";
  for (let i = 1; i < numOfWords; i++) {
    for (let j = 0; j < strs[i].length; j++) {
      if (strs[i].startsWith(firstWord[j])) {
        containsLetter = true;
      } else {
        containsLetter = false;
        break;
      }
    }
  }
}
