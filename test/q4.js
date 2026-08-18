let t = 1;

let testCases = [
  { n: 4, target: 3, arr: [1, 2, 3, 4] },
  { n: 5, target: 2, arr: [1, 2, 3, 4, 5] }
];

for (let test of testCases) {
  let count = test.arr.filter(num => num > test.target).length;
  console.log(count);
}
