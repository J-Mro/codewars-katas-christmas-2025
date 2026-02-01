function pigIt(str) {
  const puncRegex = /\p{P}/u;
  const words = str.split(" ");
  let phrase = "";
  for (let i = 0; i < words.length; i++) {
    let word = words[i];
    if (puncRegex.test(word)) {
      phrase += word;
    } else {
      let translated = word.slice(1) + word.slice(0, 1) + "ay";
      phrase += i === words.length - 1 ? translated : translated + " ";
    }
  }
  return phrase;
}

console.log(
  pigIt("Pig latin is cool"),
  " << Expected 'igPay atinlay siay oolcay'"
);
console.log(pigIt("Hello world !"), " << Expected 'elloHay orldway !'");
