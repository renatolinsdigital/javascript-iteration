# JavaScript Iteration - Essential Notes

JavaScript iteration is the process of visiting values in an array, string, collection, or custom iterable. This guide progresses from basic arrays and loops to functional array methods, iterators, and generators.

## Table of Contents

1. [Arrays and Iterables](#1-arrays-and-iterables)
2. [Indexed and `for...of` Loops](#2-indexed-and-forof-loops)
3. [`while` and `do...while` Loops](#3-while-and-dowhile-loops)
4. [Enumerable Properties and `for...in`](#4-enumerable-properties-and-forin)
5. [Strings and Collections](#5-strings-and-collections)
6. [Slicing and Spreading](#6-slicing-and-spreading)
7. [Iterators and the Iterable Protocol](#7-iterators-and-the-iterable-protocol)
8. [Generators](#8-generators)
9. [Array Transformations](#9-array-transformations)
10. [Chained Pipelines](#10-chained-pipelines)
11. [Choosing an Iteration Technique](#11-choosing-an-iteration-technique)
12. [Practice Exercises](#12-practice-exercises)

---

## 1. Arrays and Iterables

An **array** is an ordered, mutable sequence created with square brackets:

```js
const numbers = [1, 2, 3, 4];
numbers.push(5); // [1, 2, 3, 4, 5]
numbers[0] = 10;
```

An **iterable** is an object that implements a `[Symbol.iterator]()` method. JavaScript arrays, strings, `Map`, `Set`, typed arrays, and generator objects are iterable.

```js
const text = "JavaScript";
const unique = new Set(["a", "b", "a"]); // {"a", "b"}
const scores = new Map([["Ana", 9], ["Leo", 8]]);
```

Arrays are one kind of iterable; collections have different behavior and methods.

```mermaid
flowchart TD
    A["JavaScript value"] --> B{"Can it be iterated?"}
    B -->|"Yes"| C["Iterable protocol"]
    B -->|"No"| D["Use direct access or conversion"]
    C --> E["Array"]
    C --> F["String"]
    C --> G["Map"]
    C --> H["Set"]
    C --> I["Typed array"]
    C --> J["Generator"]

    classDef node fill:#eef6ff,stroke:#2f76d1,color:#111,stroke-width:1px;
    class A,B,C,D,E,F,G,H,I,J node;
```

---

## 2. Indexed and `for...of` Loops

Use an indexed `for` loop when the position is needed.

```js
const fruits = ["apple", "banana", "cherry"];

for (let index = 0; index < fruits.length; index += 1) {
  console.log(index, fruits[index]);
}
// 0 apple
// 1 banana
// 2 cherry
```

Use `for...of` to visit values directly:

```js
for (const fruit of fruits) {
  console.log(fruit);
}
```

Use `entries()` when the same loop needs both position and value:

```js
for (const [index, fruit] of fruits.entries()) {
  console.log(`Index ${index}: ${fruit}`);
}
```

Use `Array.prototype.forEach` for a compact side-effect loop:

```js
fruits.forEach((fruit, index) => {
  console.log(index, fruit);
});
```

```mermaid
flowchart LR
    A["Start iteration"] --> B["Need indexes?"]
    B -->|"Yes"| C["for loop or entries"]
    B -->|"No"| D["for...of"]
    D --> E["Need side effects only?"]
    E -->|"Yes"| F["forEach"]
    E -->|"No"| G["Continue directly"]
```

---

## 3. `while` and `do...while` Loops

`while` checks its condition before every iteration.

```js
const values = [1, 2, 3, 4, 5];
let index = 0;

while (index < values.length) {
  console.log(values[index]);
  index += 1;
}
```

`do...while` always executes once before checking the condition.

```js
let attempt = 0;

do {
  attempt += 1;
  console.log(`Attempt ${attempt}`);
} while (attempt < 3);
```

Use a loop label with `break` or `continue` only when nested-loop control is genuinely clearer:

```js
outer: for (let row = 0; row < 3; row += 1) {
  for (let column = 0; column < 3; column += 1) {
    if (row === column) continue outer;
  }
  break outer;
}
```

---

## 4. Enumerable Properties and `for...in`

`for...in` visits enumerable property keys. It is intended for objects, not arrays.

```js
const student = { name: "Ana", grade: 9 };

for (const key in student) {
  console.log(key, student[key]);
}
```

For arrays, prefer `for`, `for...of`, or array methods. `for...in` can include inherited enumerable properties and does not guarantee numeric order in every data structure.

```js
for (const key of Object.keys(student)) {
  console.log(key, student[key]);
}

for (const [key, value] of Object.entries(student)) {
  console.log(key, value);
}
```

---

## 5. Strings and Collections

Strings are iterable, although they are immutable.

```js
for (const character of "hello") {
  console.log(character);
}

console.log("hello".includes("ell")); // true
console.log("hello".split("").reverse().join("")); // olleh
```

Arrays can hold mixed values and are mutable:

```js
const mixed = [1, "two", true];
mixed.push({ id: 3 });
```

Typed arrays store numeric values in a fixed binary format:

```js
const pixels = new Uint8Array([10, 20, 30]);
for (const pixel of pixels) console.log(pixel);
```

`Set` stores unique values. `Map` stores key-value pairs.

```js
const tags = new Set(["js", "arrays", "js"]);
for (const tag of tags) console.log(tag);

const inventory = new Map([
  ["keyboard", 12],
  ["mouse", 8],
]);

for (const [item, quantity] of inventory) {
  console.log(item, quantity);
}
```

---

## 6. Slicing and Spreading

Slicing and spreading are non-mutating alternatives to manual copying.

```js
const original = [1, 2, 3, 4];
const firstTwo = original.slice(0, 2);
const copy = [...original];
const combined = [...original, 5, 6];
```

Arrays support common mutating operations:

```js
const stack = [1, 2];
stack.push(3);    // append
stack.pop();      // remove and return the end
stack.unshift(0); // insert at the beginning
stack.shift();    // remove and return the beginning
```

Prefer immutable operations when they improve clarity and safe state updates.

---

## 7. Iterators and the Iterable Protocol

Every iterable has a `[Symbol.iterator]()` method that returns an iterator. An iterator has `next()`, which returns `{ value, done }`.

```js
const iterator = [10, 20, 30][Symbol.iterator]();

console.log(iterator.next()); // { value: 10, done: false }
console.log(iterator.next()); // { value: 20, done: false }
console.log(iterator.next()); // { value: 30, done: false }
console.log(iterator.next()); // { value: undefined, done: true }
```

A custom range can implement the protocol directly:

```js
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
  console.log(number);
}
// 1 2 3 4 5
```

---

## 8. Generators

A generator function creates values lazily with `yield`.

```js
function* fibonacci(limit) {
  let first = 0;
  let second = 1;

  while (first < limit) {
    yield first;
    [first, second] = [second, first + second];
  }
}

for (const number of fibonacci(50)) {
  console.log(number);
}
```

Generator objects can also be advanced manually:

```js
function* squares() {
  yield 1;
  yield 4;
  yield 9;
}

const squareIterator = squares();
console.log(squareIterator.next().value); // 1
console.log(squareIterator.next().value); // 4
console.log(squareIterator.next().done);  // false
```

An infinite sequence is safe to consume if it is stopped by an external loop:

```js
function* ids(prefix) {
  let id = 1;
  while (true) yield `${prefix}-${id++}`;
}

const generatedIds = ids("task");
console.log(generatedIds.next().value); // task-1
console.log(generatedIds.next().value); // task-2
```

```mermaid
sequenceDiagram
    participant Consumer
    participant Generator
    Consumer->>Generator: next()
    Generator-->>Consumer: value 1, done false
    Consumer->>Generator: next()
    Generator-->>Consumer: value 4, done false
    Consumer->>Generator: next()
    Generator-->>Consumer: value 9, done false
    Consumer->>Generator: next()
    Generator-->>Consumer: undefined, done true
```

---

## 9. Array Transformations

### `map`: transform every value

```js
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map((number) => number * 2);
// [2, 4, 6, 8, 10]
```

### `filter`: keep matching values

```js
const evens = numbers.filter((number) => number % 2 === 0);
// [2, 4]
```

### `reduce`: combine values into one result

```js
const sum = numbers.reduce((total, number) => total + number, 0);
// 15
```

### `find` and `findIndex`

```js
const users = [
  { id: 1, name: "Ana" },
  { id: 2, name: "Leo" },
];

const leo = users.find((user) => user.name === "Leo");
const leoIndex = users.findIndex((user) => user.name === "Leo");
```

### `some` and `every`

```js
const hasEven = numbers.some((number) => number % 2 === 0);
const allPositive = numbers.every((number) => number > 0);
```

### `flatMap`

```js
const words = ["hello world", "good night"];
const allWords = words.flatMap((sentence) => sentence.split(" "));
// ["hello", "world", "good", "night"]
```

---

## 10. Chained Pipelines

Array methods can be composed for readable pipelines:

```js
const people = [
  { name: "Ana", age: 17, active: true },
  { name: "Leo", age: 21, active: false },
  { name: "Mia", age: 30, active: true },
];

const activeAdultNames = people
  .filter((person) => person.active)
  .filter((person) => person.age >= 18)
  .map((person) => person.name)
  .sort();

// ["Mia"]
```

Use `reduce` to build grouped results:

```js
const prices = [12, 25, 8, 40];
const totalsByCategory = prices.reduce((total, price) => {
  const category = price >= 20 ? "large" : "small";
  total[category] += price;
  return total;
}, { small: 0, large: 0 });
```

```mermaid
flowchart LR
    A["Source array"] --> B["filter"]
    B --> C["map"]
    C --> D["sort"]
    D --> E["New array"]

    classDef box fill:#f7f2ff,stroke:#7154a6,color:#111,stroke-width:1px;
    class A,B,C,D,E box;
```

---

## 11. Choosing an Iteration Technique

| Technique | Returns | Mutates source | Best use |
|---|---|---|---|
| `for` | Nothing | Only if you do it manually | Index control, nested loops |
| `for...of` | Nothing | Only if you do it manually | Values from any iterable |
| `for...in` | Nothing | No automatic mutation | Enumerable object keys |
| `forEach` | `undefined` | Only if callback does it | Explicit side effects |
| `map` | New array | No | Transform each item |
| `filter` | New array | No | Select matching items |
| `reduce` | Single value | No | Sum, grouping, aggregation |
| `find` / `findIndex` | Value / index | No | First match |
| `some` / `every` | Boolean | No | Existence or all-match checks |
| Generator | Lazy values | No | One-at-a-time sequences |

```mermaid
flowchart TD
    A["What do you need?"] --> B["Object properties"]
    A --> C["Iterable values"]
    A --> D["Array transformation"]
    A --> E["Aggregate result"]
    B --> F["Object.keys or entries"]
    C --> G["for or for...of"]
    D --> H["map, filter, flatMap, or forEach"]
    E --> I["reduce, sum, or find"]

    classDef node fill:#edf9f0,stroke:#318c46,color:#111,stroke-width:1px;
    class A,B,C,D,E,F,G,H,I node;
```

---

## 12. Practice Exercises

Run all examples with Node.js:

```bash
node examples/01-arrays-and-loops.js
node examples/02-array-methods.js
node examples/03-collections.js
node examples/04-iterators-generators.js
node examples/05-pipelines.js
npm test
```

Try these challenges:

1. Double every number and keep only values greater than 10.
2. Count repeated words in a sentence.
3. Flatten a two-dimensional array with `flatMap`.
4. Build a `range(start, end, step)` iterable.
5. Generate IDs lazily and stop after five values.
6. Group products by category without mutating the source array.
7. Implement `sum`, `map`, and `filter` functions using `reduce`.
8. Compare `for...of`, `forEach`, and `map` for a real side-effect operation.

## Project Structure

```text
javascript-iteration/
├── README.md
├── examples/
│   ├── 01-arrays-and-loops.js
│   ├── 02-array-methods.js
│   ├── 03-collections.js
│   ├── 04-iterators-generators.js
│   └── 05-pipelines.js
├── test/
│   └── iteration.test.js
└── package.json
```
