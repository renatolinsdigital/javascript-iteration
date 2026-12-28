// Compares common iteration patterns. Takes a few seconds to run.
// Your numbers will differ: look at the ratios, not the exact milliseconds.
import { performance } from "node:perf_hooks";

let lastResult; // Keeps results "used", so the engine can't skip the work

// Runs fn several times and returns the median time in milliseconds
function measure(fn, runs = 9) {
  const times = [];
  for (let run = 0; run < runs; run++) {
    const start = performance.now();
    lastResult = fn();
    times.push(performance.now() - start);
  }
  times.sort((a, b) => a - b);
  return Number(times[Math.floor(runs / 2)].toFixed(2));
}

// 1. Which loop is faster? Adds up one million numbers.
const numbers = Array.from({ length: 1_000_000 }, (_, i) => i % 100);

const loops = {
  "for": () => {
    let total = 0;
    for (let i = 0; i < numbers.length; i++) total += numbers[i];
    return total;
  },
  "for (cached length)": () => {
    let total = 0;
    const { length } = numbers;
    for (let i = 0; i < length; i++) total += numbers[i];
    return total;
  },
  "for...of": () => {
    let total = 0;
    for (const number of numbers) total += number;
    return total;
  },
  "forEach": () => {
    let total = 0;
    numbers.forEach((number) => { total += number; });
    return total;
  },
  "reduce": () => numbers.reduce((total, number) => total + number, 0),
  "for...in": () => {
    let total = 0;
    for (const index in numbers) total += numbers[index];
    return total;
  },
};

console.log("1. Adding up 1,000,000 numbers (ms)");
for (const loop of Object.values(loops)) measure(loop, 3); // Warm up
console.table(
  Object.entries(loops).map(([loop, fn]) => ({ loop, ms: measure(fn) })),
);

// 2. Loop inside a loop vs. Set lookup. Finds the values in both arrays.
console.log("2. Values in common: includes() vs. Set (ms)");
console.table(
  [1_000, 10_000, 20_000].map((size) => {
    const first = Array.from({ length: size }, (_, i) => `user-${i}`);
    const second = first.map((_, i) => `user-${i + size / 2}`);
    return {
      size,
      includes: measure(() => first.filter((id) => second.includes(id)), 3),
      set: measure(() => {
        const lookup = new Set(second);
        return first.filter((id) => lookup.has(id));
      }, 3),
    };
  }),
);

// 3. Copying the accumulator on every step vs. updating it.
console.log("3. Building an object: spread vs. updating (ms)");
console.table(
  [500, 1_000, 2_000].map((size) => {
    const users = Array.from({ length: size }, (_, i) => ({ id: `u${i}` }));
    return {
      size,
      spread: measure(
        () => users.reduce((acc, user) => ({ ...acc, [user.id]: user }), {}),
        3,
      ),
      update: measure(() => {
        const byId = {};
        for (const user of users) byId[user.id] = user;
        return byId;
      }, 3),
    };
  }),
);

// 4. Emptying a queue from the front vs. moving an index.
console.log("4. Reading a queue: shift() vs. index (ms)");
console.table(
  [10_000, 50_000, 100_000].map((size) => {
    const source = Array.from({ length: size }, (_, i) => i);
    return {
      size,
      shift: measure(() => {
        const queue = [...source];
        let total = 0;
        while (queue.length > 0) total += queue.shift();
        return total;
      }, 3),
      index: measure(() => {
        const queue = [...source];
        let total = 0;
        for (let head = 0; head < queue.length; head++) total += queue[head];
        return total;
      }, 3),
    };
  }),
);

// 5. Eager vs. lazy pipelines. Counts callbacks, so the result is exact.
const isEven = (number) => number % 2 === 0;
const double = (number) => number * 2;
let eagerCalls = 0;
let lazyCalls = 0;

numbers
  .filter((number) => { eagerCalls++; return isEven(number); })
  .map((number) => { eagerCalls++; return double(number); })
  .slice(0, 3);

numbers
  .values()
  .filter((number) => { lazyCalls++; return isEven(number); })
  .map((number) => { lazyCalls++; return double(number); })
  .take(3)
  .toArray();

console.log("5. Callbacks needed to get the first 3 results");
console.table({ eager: { calls: eagerCalls }, lazy: { calls: lazyCalls } });
