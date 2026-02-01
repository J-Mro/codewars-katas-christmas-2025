function toCamelCase(str) {
  const charArray = str.split("");
  for (let i = 0; i < charArray.length; i++) {
    if (charArray[i] === "-" || charArray[i] === "_") {
      charArray[i] = "";
      charArray[i + 1] = charArray[i + 1].toUpperCase();
    }
  }
  const capitalisedChars = charArray.join("");
  return capitalisedChars;
}

console.log(
  toCamelCase(""),
  "",
  "An empty string was provided but not returned"
);
console.log(
  toCamelCase("the_stealth_warrior"),
  "theStealthWarrior",
  "toCamelCase('the_stealth_warrior') did not return correct value"
);
console.log(
  toCamelCase("The-Stealth-Warrior"),
  "TheStealthWarrior",
  "toCamelCase('The-Stealth-Warrior') did not return correct value"
);
console.log(
  toCamelCase("A-B-C"),
  "ABC",
  "toCamelCase('A-B-C') did not return correct value"
);
