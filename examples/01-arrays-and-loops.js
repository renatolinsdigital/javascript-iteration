const numbers = [1, 2, 3, 4, 5];

console.log("Classic for:");
for (let index = 0; index < numbers.length; index += 1) {
  console.log(numbers[index]);
}

console.log("for...of:");
for (const number of numbers) {
  console.log(number);
}

console.log("entries:");
for (const [index, number] of numbers.entries()) {
  console.log(index, number);
}

console.log("while:");
let index = 0;
while (index < numbers.length) {
  console.log(numbers[index]);
  index += 1;
}

console.log("do...while:");
let attempt = 0;
do {
  attempt += 1;
  console.log(`Attempt ${attempt}`);
} while (attempt < 3);
