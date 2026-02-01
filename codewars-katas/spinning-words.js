function spinWords(string) {
  const words = string.split(" ");
  const wordLengthLimit = 5;
  let newString = "";
  for (let i = 0; i < words.length; i++) {
    let word = words[i];
    if (word.length >= wordLengthLimit) {
      for (let j = word.length - 1; j >= 0; j--) {
        newString += word[j];
      }
      newString += i === words.length - 1 ? "" : " ";
    } else {
      newString += words[i];
      newString += i === words.length - 1 ? "" : " ";
    }
  }
  return newString;
}

console.log(spinWords("Welcome"), "emocleW");
console.log(spinWords("Hey fellow warriors"), "Hey wollef sroirraw");
