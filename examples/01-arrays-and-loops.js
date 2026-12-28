const fruits = ["apple", "banana", "cherry"];

console.log("Classic for:");
for (let i = 0; i < fruits.length; i++) {
  console.log(i, fruits[i]);
}

console.log("Backwards:");
for (let i = fruits.length - 1; i >= 0; i--) {
  console.log(fruits[i]);
}

console.log("for...of:");
for (const fruit of fruits) {
  console.log(fruit);
}

console.log("for...of with entries():");
for (const [index, fruit] of fruits.entries()) {
  console.log(index, fruit);
}

console.log("while: how many times can 100 be halved?");
let number = 100;
let steps = 0;
while (number > 1) {
  number = Math.floor(number / 2);
  steps++;
}
console.log(steps);

console.log("do...while: read every page");
const pages = {
  1: { items: ["a", "b"], next: 2 },
  2: { items: ["c"], next: null },
};
const items = [];
let page = 1;
do {
  const { items: pageItems, next } = pages[page];
  items.push(...pageItems);
  page = next;
} while (page !== null);
console.log(items);

console.log("continue skips a value, break ends the loop:");
for (const value of [4, -1, 7, 0, 9]) {
  if (value < 0) continue;
  if (value === 0) break;
  console.log(value);
}

console.log("Looping over an object:");
const person = { name: "Ana", age: 30 };
for (const [key, value] of Object.entries(person)) {
  console.log(key, value);
}
