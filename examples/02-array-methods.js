const numbers = [1, 2, 3, 4, 5, 6];

console.log("forEach:", numbers.map(String).join(", "));
numbers.forEach((number, position) => {
  console.log(position, number);
});

const doubled = numbers.map((number) => number * 2);
const even = numbers.filter((number) => number % 2 === 0);
const sum = numbers.reduce((total, number) => total + number, 0);

console.log({ doubled, even, sum });
console.log("some even:", numbers.some((number) => number % 2 === 0));
console.log("every positive:", numbers.every((number) => number > 0));
console.log("first greater than 4:", numbers.find((number) => number > 4));
console.log("index greater than 4:", numbers.findIndex((number) => number > 4));
