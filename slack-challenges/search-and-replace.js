function searchReplace(sentence, oldWord, newWord) {
  const capitalsRegex = /[A-Z]/;
  const capitalNewWord = newWord[0].toUpperCase() + newWord.slice(1);
  const lowerNewWord = newWord[0].toLowerCase() + newWord.slice(1);
  const replaceWord = capitalsRegex.test(oldWord)
    ? capitalNewWord
    : lowerNewWord;
  const oldSentenceArray = sentence.split(" ");
  for (let i = 0; i < oldSentenceArray.length; i++) {
    if (oldSentenceArray[i].toUpperCase() === oldWord.toUpperCase()) {
      oldSentenceArray[i] = replaceWord;
    }
  }
  const newSentence = oldSentenceArray.join(" ");
  return newSentence;
}

console.log(
  searchReplace("Let's go to the store", "store", "shop"),
  "→ Expected: 'Let's go to the shop'"
);
console.log(
  searchReplace("He is Sleeping on the sofa", "Sleeping", "sitting"),
  "→ Expected: 'He is Sitting on the sofa'"
);
console.log(
  searchReplace("I think we should look up there", "up", "Down"),
  "→ Expected: 'I think we should look down there'"
);
console.log(
  searchReplace("This has a spellngi error", "spellngi", "spelling"),
  "→ Expected: 'This has a spelling error'"
);
console.log(
  searchReplace("His name is Tom", "Tom", "john"),
  "→ Expected: 'His name is John'"
);
