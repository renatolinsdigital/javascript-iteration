function range(start, end) {
  return {
    [Symbol.iterator]() {
      let current = start;
      return {
        next() {
          if (current <= end) {
            return { value: current++, done: false };
          }
          return { value: undefined, done: true };
        },
      };
    },
  };
}

for (const number of range(1, 5)) {
  console.log("range:", number);
}

function* fibonacci(limit) {
  let first = 0;
  let second = 1;

  while (first < limit) {
    yield first;
    [first, second] = [second, first + second];
  }
}

console.log("fibonacci:", [...fibonacci(50)]);
