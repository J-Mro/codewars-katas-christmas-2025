function rotateImage(matrix) {
  let rotatedMatrix = [];
  for (let columnNum = 0; columnNum < matrix.length; columnNum++) {
    let rotatedRow = [];
    for (let rowNum = matrix.length - 1; rowNum >= 0; rowNum--) {
      rotatedRow.push(matrix[rowNum][columnNum]);
      //   rotatedRow.push(matrix[rowNum][columnNum]);
    }
    rotatedMatrix.push(rotatedRow);
    // the reason your method to mutating the orignal matrix doesnt work
    // is because in each loop, you're updating the original matrix rows
    // so every time you loop, the rows are changing!
    // matrix[columnNum] = rotatedRow;
  }
  console.log(rotatedMatrix);
  return rotatedMatrix;
  //   console.log(matrix);
  //   return matrix;
}

rotateImage([
  [5, 1, 9, 11],
  [2, 4, 8, 10],
  [13, 3, 6, 7],
  [15, 14, 12, 16],
]);
