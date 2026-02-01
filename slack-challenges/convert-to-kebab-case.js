function toKebabCase(str) {
  // for words separated by one space
  const emptySpaceTest = /\s/;
  let newStr = "";
  if (str.split(" ")) {
    // if the string is separated by just " "
    // for (const word of str.split(" ")) {
    //   newStr.push(word.toLowerCase());
    // }
    // return newStr.join("-");
  } else if (!emptySpaceTest.test(str)) {
    // if there are no empty spaces, its likely camel case or pascal case
    for (let i = 0; i < str.length; i++) {
      if (str[i] !== str[i].toUpperCase) {
        newStr += str[i];
      } else if (i == 0 && str[i] === str[i].toUpperCase) {
        newStr += str[i].toLowerCase();
      } else if (str[i] === str[i].toUpperCase()) {
        newStr += str[i].toUpperCase();
      }
    }
  }
}

console.log(toKebabCase("Hello World"), " << Expected 'hello-world'");
console.log(
  toKebabCase("JavaScript is AWESOME"),
  " << Expected 'javascript-is-awesome'"
);
console.log(toKebabCase("I love pizza!"), " << Expected i-love-pizza");
console.log(toKebabCase("camelCaseString"), " << camel-case-string");
