function positivePursuit(input) {
  const lines = input.trim().split("\n");
  const t = Number(lines[0]);
  let lineIndex = 1;

  for (let i = 0; i < t; i++) {
    const n = Number(lines[lineIndex]);
    lineIndex++;

    const arr = lines[lineIndex].trim().split(" ").map(Number);
    lineIndex++;

    let sum = 0;
    for (let j = 0; j < n; j++) {
      if (arr[j] > 0) {
        sum += arr[j];
      }
    }

    console.log(sum);
  }
}

const sampleInput = `3
6
-3 -2 -1 1 2 3
4
-1 -2 -5 -9
3
1 2 3`;

positivePursuit(sampleInput);