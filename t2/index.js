const [, , w1, w2] = process.argv;

if (!w1 || !w2) {
  throw "Invalid argument count provided";
}

const grid = Array.from({ length: w1.length + 1 }, () => Array.from({ length: w2.length + 1 }, () => 0));

for (let i = 1; i < w1.length + 1; i++) {
  for (let j = 1; j < w2.length + 1; j++) {
    const z = +(w1[i - 1] !== w2[j - 1]);

    const a = grid[i][j - 1] + 1;
    const b = grid[i - 1][j] + 1;
    const c = grid[i - 1][j - 1] + z;

    grid[i][j] = Math.min(a, b, c);
  }
}

console.log(grid[w1.length][w2.length]);
