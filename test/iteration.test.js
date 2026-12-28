import test from "node:test";
import assert from "node:assert/strict";

function* fibonacci(limit) {
  let first = 0;
  let second = 1;
  while (first < limit) {
    yield first;
    [first, second] = [second, first + second];
  }
}

test("map, filter, and reduce compose array transformations", () => {
  const numbers = [1, 2, 3, 4, 5];
  const result = numbers
    .map((number) => number * 2)
    .filter((number) => number > 5)
    .reduce((total, number) => total + number, 0);

  assert.equal(result, 24);
});

test("Set removes duplicate values", () => {
  assert.deepEqual([...new Set(["js", "arrays", "js"])], ["js", "arrays"]);
});

test("Map iterates as key-value pairs", () => {
  const values = new Map([["keyboard", 12], ["mouse", 8]]);
  assert.deepEqual([...values], [["keyboard", 12], ["mouse", 8]]);
});

test("fibonacci generator is lazy and stops at the limit", () => {
  assert.deepEqual([...fibonacci(50)], [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]);
});

test("custom range follows the iterable protocol", () => {
  function range(start, end) {
    return {
      [Symbol.iterator]() {
        let current = start;
        return {
          next() {
            return current <= end
              ? { value: current++, done: false }
              : { value: undefined, done: true };
          },
        };
      },
    };
  }

  assert.deepEqual([...range(1, 5)], [1, 2, 3, 4, 5]);
});
