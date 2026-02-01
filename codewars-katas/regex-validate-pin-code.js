function validatePIN(pin) {
  const regEx = /^([0-9]{4}|[0-9]{6})$/;
  const isValid = regEx.test(pin) ? true : false;
  return isValid;
}

// note: RegEx anchors
// to find an exact match, like looking for a string that is exactly 'password'
// you can use ^ to denote the start of the RegEx
// and $ to denote the end
console.log(validatePIN("1"), " << expected false");
console.log(validatePIN("12"), " << expected false");
console.log(validatePIN("123"), " << expected false");
console.log(validatePIN("1234"), " << expected true");
console.log(validatePIN("12345"), " << expected false");
console.log(validatePIN("123456"), " << expected true");
console.log(validatePIN("1234567"), " << expected false");
console.log(validatePIN("-1234"), " << expected false");
console.log(validatePIN("-1.234"), " << expected false");
