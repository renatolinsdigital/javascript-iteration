// The iterable protocol, written by hand
const countdown = {
  from: 3,
  [Symbol.iterator]() {
    let current = this.from;
    return {
      next() {
        return current > 0
          ? { value: current--, done: false }
          : { value: undefined, done: true };
      },
    };
  },
};
console.log("countdown:", [...countdown]);

// The same idea as a generator
function* range(start, end, step = 1) {
  for (let value = start; value < end; value += step) {
    yield value;
  }
}
console.log("range:", [...range(0, 10, 3)]);

function* fibonacci() {
  let [current, next] = [0, 1];
  while (true) {
    yield current;
    [current, next] = [next, current + next];
  }
}

// Infinite sequences are safe when something stops them
for (const number of fibonacci()) {
  if (number > 50) break;
  console.log("fibonacci:", number);
}

// Iterator helpers are lazy: only the values you take are produced
const firstEven = fibonacci()
  .filter((number) => number % 2 === 0)
  .take(5)
  .toArray();
console.log("first 5 even:", firstEven);
