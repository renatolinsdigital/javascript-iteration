// Loops that look strange, until you know the rule behind them
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

console.log("var: every callback shares the same i");
for (var shared = 0; shared < 3; shared++) {
  setTimeout(() => console.log(shared), 0);
}
await wait(20); // Lets the timers run before the next example

console.log("let: each round has its own i");
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
await wait(20);

console.log("let outside the loop: shared again");
const callbacks = [];
let count = 0;
while (count < 3) {
  callbacks.push(() => count);
  count++;
}
console.log(callbacks.map((callback) => callback()));

console.log("Order: the loop, then promises, then timers");
for (let i = 1; i <= 2; i++) {
  setTimeout(() => console.log(`timer ${i}`), 0);
  Promise.resolve().then(() => console.log(`promise ${i}`));
  console.log(`loop ${i}`);
}
await wait(20);

console.log("A slow loop makes a timer of 0 ms wait");
const start = Date.now();
setTimeout(() => console.log(`fired after ${Date.now() - start} ms`), 0);
while (Date.now() - start < 200) {
  // Keeps JavaScript busy for 200 ms
}
await wait(20);

console.log("const in a classic for: fails after the first round");
try {
  for (const i = 0; i < 2; i++) {
    console.log(i);
  }
} catch (error) {
  console.log(error.message);
}

console.log("forEach ignores the items added while it runs:");
const numbers = [1, 2, 3];
numbers.forEach((number) => numbers.push(number * 10));
console.log(numbers);

console.log("for...of visits them too:");
const others = [1, 2, 3];
for (const number of others) {
  if (others.length === 8) break; // Without this, the loop never ends
  others.push(number * 10);
}
console.log(others);

console.log("Holes: forEach skips them, for...of gives undefined");
const letters = ["a", , "c"];
letters.forEach((letter) => console.log("forEach:", letter));
for (const letter of letters) {
  console.log("for...of:", letter);
}
console.log(new Array(3).map(() => 0));
console.log(Array.from({ length: 3 }, () => 0));

console.log("Steps of 0.1: 11 rounds instead of 10");
let rounds = 0;
for (let x = 0; x < 1; x += 0.1) {
  rounds++;
  console.log(rounds, x);
}

console.log("break finishes a generator:");
function* threeNumbers() {
  try {
    yield 1;
    yield 2;
    yield 3;
  } finally {
    console.log("cleaning up"); // Runs when the loop ends early
  }
}

const stopped = threeNumbers();
for (const number of stopped) {
  console.log(number);
  break;
}
console.log("left after break:", [...stopped]);

console.log("next() pauses it instead:");
const paused = threeNumbers();
console.log(paused.next().value);
console.log("left after next():", [...paused]);
