function findShort(s) {
  const words = s.split(" ");
  const wordLengths = words.map((element) => element.length);
  return Math.min(...wordLengths);
}

console.log(findShort("bitcoin take over the world maybe who knows perhaps"));
