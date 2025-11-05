function printRange(start, end) {
  for (let i = start; i <= end; i++) {
    console.log(i);
  }
}

printRange(5, 8);

function getMyName() {
  return "Timurs"; 
}

let name = getMyName();
console.log("Mans vārds ir:", name);

function sum(a, b) {
  return a + b;
}

let resultSum = sum(5, 7);
console.log("5 + 7 =", resultSum);

function findMax(num1, num2) {
  return num1 > num2 ? num1 : num2;
}

console.log("Lielākais no 4 un 9 ir:", findMax(4, 9));
console.log("Lielākais no 10 un 3 ir:", findMax(10, 3));
