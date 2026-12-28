# JavaScript Iteration

*Essential notes by Renato Lins*

![Repository Banner](./banner/repo_banner.png)

Iteration means repeating work: visiting every product in a cart, every line of a file, or every page of an API. Almost every program does it, and JavaScript offers many ways to write it: loops, array methods, iterators, generators, and async loops. The syntax is the easy part. The hard part is choosing the right tool and noticing when a harmless-looking loop does far more work than it should. This guide covers both.

## Table of Contents

**Part 1 - Loops**

1. [What Can You Iterate Over?](#1-what-can-you-iterate-over)
2. [The `for` Loop](#2-the-for-loop)
3. [`while` and `do...while`](#3-while-and-dowhile)
4. [`for...of`](#4-forof)
5. [`break`, `continue`, and Labels](#5-break-continue-and-labels)
6. [Looping Over Objects](#6-looping-over-objects)

**Part 2 - Array Methods**

7. [How Array Methods Work](#7-how-array-methods-work)
8. [Transforming: `map`, `flat`, and `flatMap`](#8-transforming-map-flat-and-flatmap)
9. [Searching and Testing](#9-searching-and-testing)
10. [Combining Values with `reduce`](#10-combining-values-with-reduce)
11. [Sorting, Slicing, and Mutation](#11-sorting-slicing-and-mutation)
12. [Pipelines and Grouping](#12-pipelines-and-grouping)

**Part 3 - Beyond Arrays**

13. [Strings, Sets, and Maps](#13-strings-sets-and-maps)
14. [Iterators and the Iterable Protocol](#14-iterators-and-the-iterable-protocol)
15. [Generators and Lazy Iteration](#15-generators-and-lazy-iteration)
16. [Async Iteration](#16-async-iteration)

**Part 4 - Writing Good Loops**

17. [Efficiency in Loops](#17-efficiency-in-loops)
18. [Common Mistakes](#18-common-mistakes)
19. ["Strange" Things in Loops](#19-strange-things-in-loops)
20. [Choosing the Right Tool](#20-choosing-the-right-tool)

**Wrapping Up**

21. [Exercises and Answers](#21-exercises-and-answers)
22. [Running the Examples](#22-running-the-examples)
23. [Conclusion](#23-conclusion)

---

## 1. What Can You Iterate Over?

An **array** is an ordered list of values. It's the structure you'll loop over most often:

```javascript
const fruits = ["apple", "banana", "cherry"];

console.log(fruits.length); // Output: 3
console.log(fruits[0]);     // Output: apple
console.log(fruits.at(-1)); // Output: cherry
```

An array is one kind of **iterable**: a value that knows how to hand out its items one at a time. Strings, `Map`, `Set`, typed arrays, and generators are iterables too. They all have a special method called `Symbol.iterator`, which is what `for...of` and the spread syntax (`...`) use behind the scenes. Plain objects don't have it:

```javascript
const fruits = ["apple", "banana"];
const tags = new Set(["js", "loops", "js"]);
const person = { name: "Ana", age: 30 };

console.log(typeof fruits[Symbol.iterator]); // Output: function
console.log(typeof tags[Symbol.iterator]);   // Output: function
console.log(typeof person[Symbol.iterator]); // Output: undefined
```

So the first question before looping is what kind of value you have:

```mermaid
---
config:
  layout: dagre
  flowchart:
    wrappingWidth: 1000
---
flowchart LR
    accTitle: How to loop over each kind of value
    accDescr: Arrays work with loops and array methods. Other iterables work with for...of and spread. Plain objects need Object.entries first. Array-likes need Array.from first.
    A{"What do<br/>you have?"} --> B["Array"]
    A --> C["String, Set, Map<br/>or generator"]
    A --> D["Plain object"]
    A --> E["Array-like"]
    B --> B1["Any loop or<br/>array method"]
    C --> C1["for...of<br/>or spread"]
    D --> D1["Object.entries()<br/>first"]
    E --> E1["Array.from()<br/>first"]
    classDef key fill:#ffe3d3,stroke:#e8590c,color:#2b1206
    class B1,C1,D1,E1 key
```

An **array-like** has a `length` and numbered items, but none of the array methods. `Array.from()` turns it, or any iterable, into a real array:

```javascript
const arrayLike = { 0: "a", 1: "b", length: 2 };

console.log(Array.from(arrayLike));            // Output: ["a", "b"]
console.log(Array.from(new Set([1, 1, 2])));   // Output: [1, 2]

// The second argument builds each item: useful for creating lists
console.log(Array.from({ length: 4 }, (_, i) => i * 10));
// Output: [0, 10, 20, 30]
```

---

## 2. The `for` Loop

The classic `for` loop gives you full control over the counter. Use it when you need the index, a custom step, or an unusual order.

```javascript
const fruits = ["apple", "banana", "cherry"];

for (let i = 0; i < fruits.length; i++) {
  console.log(i, fruits[i]);
}
// Output:
// 0 apple
// 1 banana
// 2 cherry
```

The three parts in the parentheses run at different moments: the first runs once, the condition is checked before every round, and the update runs after every round.

```mermaid
---
config:
  layout: dagre
  flowchart:
    wrappingWidth: 1000
---
flowchart TD
    accTitle: Order of execution of a for loop
    accDescr: The counter is created once. While the condition is true, the body runs and then the counter is updated. When it is false, the loop ends.
    A["Start once<br/>let i = 0"] --> B{"Condition<br/>i < length?"}
    B -->|"true"| C["Run the body"]
    C --> D["Update<br/>i++"]
    D --> B
    B -->|"false"| E(["Loop ends"])
    classDef key fill:#ffe3d3,stroke:#e8590c,color:#2b1206
    class B key
```

Changing those parts changes the route through the array:

```javascript
const letters = ["a", "b", "c", "d", "e"];

// Every second item
for (let i = 0; i < letters.length; i += 2) {
  console.log(letters[i]);
}
// Output: a, c, e

// Backwards: start at the last index, stop after 0
for (let i = letters.length - 1; i >= 0; i--) {
  console.log(letters[i]);
}
// Output: e, d, c, b, a
```

Loops can be **nested**, for example to read a grid row by row:

```javascript
const grid = [
  [1, 2],
  [3, 4],
];

for (let row = 0; row < grid.length; row++) {
  for (let column = 0; column < grid[row].length; column++) {
    console.log(`(${row}, ${column}) = ${grid[row][column]}`);
  }
}
// Output:
// (0, 0) = 1
// (0, 1) = 2
// (1, 0) = 3
// (1, 1) = 4
```

The inner loop runs completely for every round of the outer loop. That's fine for a grid, but it's also the most common cause of slow code, as [section 17](#17-efficiency-in-loops) shows.

> [!TIP]
> Arrays start at index `0`, so the last index is `length - 1`. Writing `i <= fruits.length` goes one step too far and reads `undefined`. This is called an **off-by-one error**.

---

## 3. `while` and `do...while`

Use `while` when you don't know in advance how many rounds you need. The condition is checked **before** each round:

```javascript
// How many times can 100 be halved until it reaches 1?
let number = 100;
let steps = 0;

while (number > 1) {
  number = Math.floor(number / 2); // 50, 25, 12, 6, 3, 1
  steps++;
}

console.log(steps); // Output: 6
```

`do...while` checks the condition **after** each round, so the body always runs at least once. It fits work that has to happen before you know whether to continue, such as reading a list that comes in pages:

```javascript
const pages = {
  1: { items: ["a", "b"], next: 2 },
  2: { items: ["c"], next: null },
};

const allItems = [];
let page = 1;

do {
  const { items, next } = pages[page];
  allItems.push(...items);
  page = next;
} while (page !== null);

console.log(allItems); // Output: ["a", "b", "c"]
```

The only difference between them is when the condition is checked:

```mermaid
---
config:
  layout: dagre
  flowchart:
    wrappingWidth: 1000
---
flowchart LR
    accTitle: while compared with do...while
    accDescr: A while loop checks the condition before running the body. A do...while loop runs the body first and checks the condition afterwards.
    subgraph WHILE["while"]
        direction TB
        W1{"Condition?"} -->|"true"| W2["Run the body"]
        W2 --> W1
        W1 -->|"false"| W3(["Exit"])
    end
    subgraph DOWHILE["do...while"]
        direction TB
        D1["Run the body"] --> D2{"Condition?"}
        D2 -->|"true"| D1
        D2 -->|"false"| D3(["Exit"])
    end
    WHILE ~~~ DOWHILE
    classDef key fill:#ffe3d3,stroke:#e8590c,color:#2b1206
    class W1,D2 key
```

> [!WARNING]
> Something inside the loop must eventually make the condition `false`. If you forget `steps++` or `page = next`, the loop never ends and the program freezes.

---

## 4. `for...of`

`for...of` hands you each value directly, with no counter to manage. It should be your default loop, and it works with every iterable:

```javascript
const fruits = ["apple", "banana", "cherry"];

for (const fruit of fruits) {
  console.log(fruit);
}
// Output: apple, banana, cherry
```

Need the position as well? Use `entries()`, which produces `[index, value]` pairs:

```javascript
const fruits = ["apple", "banana", "cherry"];

for (const [index, fruit] of fruits.entries()) {
  console.log(`${index + 1}. ${fruit}`);
}
// Output:
// 1. apple
// 2. banana
// 3. cherry
```

**Destructuring** also works in the loop header, which keeps the body short when the items are objects:

```javascript
const users = [
  { name: "Ana", role: "admin" },
  { name: "Leo", role: "editor" },
];

for (const { name, role } of users) {
  console.log(`${name} is an ${role}`);
}
// Output:
// Ana is an admin
// Leo is an editor
```

**Can you change the array from inside the loop?** Reassigning the loop variable only changes that variable. Changing a property of an object changes the original, because the variable points to the same object:

```javascript
const prices = [10, 20];
for (let price of prices) {
  price = price * 2; // Only changes the local variable
}
console.log(prices); // Output: [10, 20]

const products = [{ price: 10 }, { price: 20 }];
for (const product of products) {
  product.price *= 2; // Changes the object inside the array
}
console.log(products[0].price); // Output: 20
```

---

## 5. `break`, `continue`, and Labels

`continue` skips the rest of the current round. `break` ends the whole loop. Both work in `for`, `for...of`, `for...in`, `while`, and `do...while`:

```javascript
const readings = [4, -1, 7, 0, 9];

for (const reading of readings) {
  if (reading < 0) continue; // Invalid reading: skip it
  if (reading === 0) break;  // 0 means "end of data": stop
  console.log(reading);
}
// Output: 4, 7
```

```mermaid
---
config:
  layout: dagre
  flowchart:
    wrappingWidth: 1000
---
flowchart TD
    accTitle: How continue and break change a loop
    accDescr: For each item, continue jumps straight to the next item, break leaves the loop, and otherwise the rest of the body runs.
    A["Next item"] --> B{"What does the<br/>body reach?"}
    B -->|"continue"| A
    B -->|"neither"| C["Rest of the body"]
    C --> A
    B -->|"break"| D(["Loop ends"])
    classDef key fill:#ffe3d3,stroke:#e8590c,color:#2b1206
    class B key
```

In nested loops, `break` and `continue` only affect the innermost loop. A **label** lets you name the outer loop and leave both at once:

```javascript
const grid = [
  [3, 8],
  [5, 1],
  [9, 2],
];

search: for (const [row, values] of grid.entries()) {
  for (const [column, value] of values.entries()) {
    if (value === 5) {
      console.log(`Found at row ${row}, column ${column}`);
      break search; // Leaves both loops
    }
  }
}
// Output: Found at row 1, column 0
```

Labels are rare. Often it's clearer to move the nested loops into a function and use `return`, which also leaves both loops.

---

## 6. Looping Over Objects

Plain objects aren't iterable, so you first turn them into an array of keys, values, or pairs:

```javascript
const stock = { apples: 5, pears: 0, plums: 12 };

console.log(Object.keys(stock));   // Output: ["apples", "pears", "plums"]
console.log(Object.values(stock)); // Output: [5, 0, 12]

for (const [fruit, quantity] of Object.entries(stock)) {
  console.log(`${fruit}: ${quantity}`);
}
// Output:
// apples: 5
// pears: 0
// plums: 12
```

`Object.fromEntries()` goes the other way. Together, they let you use array methods on an object:

```javascript
const stock = { apples: 5, pears: 0, plums: 12 };

const available = Object.fromEntries(
  Object.entries(stock).filter(([fruit, quantity]) => quantity > 0),
);

console.log(available); // Output: { apples: 5, plums: 12 }
```

### What about `for...in`?

`for...in` loops over an object's keys, but it also includes keys **inherited** from its prototype, which is rarely what you want:

```javascript
const defaults = { theme: "dark" };
const settings = Object.create(defaults); // settings inherits from defaults
settings.fontSize = 14;

for (const key in settings) {
  console.log(key);
}
// Output: fontSize, theme

console.log(Object.keys(settings)); // Output: ["fontSize"]
```

Don't use it on arrays. The indexes arrive as strings, and any extra property is included:

```javascript
const letters = ["a", "b"];
letters.note = "extra";

for (const index in letters) {
  console.log(index, typeof index);
}
// Output:
// 0 string
// 1 string
// note string
```

> [!NOTE]
> Object keys have a defined order: integer-like keys come first, from lowest to highest, and then the other keys in the order they were added. `Object.keys({ b: 1, 2: 1, a: 1, 1: 1 })` returns `["1", "2", "b", "a"]`. If the order matters, a `Map` is a safer choice.

---

## 7. How Array Methods Work

Array methods take care of the looping for you. You pass a function, called a **callback**, and the method calls it for each item. The method decides *how to loop*, and your callback decides *what to do*.

Most callbacks can receive three arguments: the value, its index, and the whole array. Declare only the ones you need:

```javascript
const fruits = ["apple", "banana"];

fruits.forEach((fruit, index, array) => {
  console.log(`${index + 1} of ${array.length}: ${fruit}`);
});
// Output:
// 1 of 2: apple
// 2 of 2: banana
```

What makes the methods different is what they give back:

```mermaid
---
config:
  flowchart:
    wrappingWidth: 1000
---
flowchart LR
    accTitle: What each array method returns
    accDescr: From the array 5, 12, 8, map returns a new array of the same length, filter returns only the matches, find returns the first match, some returns true or false, and reduce returns a single value.
    A["[5, 12, 8]"] -->|"map: double"| B["[10, 24, 16]<br/>same length"]
    A -->|"filter: over 6"| C["[12, 8]<br/>only matches"]
    A -->|"find: over 6"| D["12<br/>first match"]
    A -->|"some: over 6"| E["true<br/>yes or no"]
    A -->|"reduce: add"| F["25<br/>one value"]
    classDef key fill:#ffe3d3,stroke:#e8590c,color:#2b1206
    class B,C,D,E,F key
```

### `forEach`: do something with each item

`forEach` returns `undefined`. It exists only for **side effects**: logging, saving, updating the page. It has two limits worth knowing. You can't stop it with `break`, and it doesn't wait for async callbacks. When you need either one, use `for...of`.

### A classic surprise

Because callbacks receive the index too, passing an existing function directly can go wrong:

```javascript
const texts = ["1", "2", "3"];

// parseInt receives (value, index) and treats the index as the number base
console.log(texts.map(parseInt)); // Output: [1, NaN, NaN]

// Number only looks at its first argument, so it's safe
console.log(texts.map(Number));   // Output: [1, 2, 3]
```

---

## 8. Transforming: `map`, `flat`, and `flatMap`

### `map`: turn each item into something else

`map` returns a **new array with the same length**. Each item is replaced by whatever your callback returns:

```javascript
const products = [
  { name: "Keyboard", price: 50 },
  { name: "Mouse", price: 20 },
];

const names = products.map((product) => product.name);
console.log(names); // Output: ["Keyboard", "Mouse"]

// Returning an object? Wrap it in parentheses
const discounted = products.map((product) => ({
  ...product,
  price: product.price * 0.9,
}));
console.log(discounted[0]);     // Output: { name: "Keyboard", price: 45 }
console.log(products[0].price); // Output: 50
```

The `...product` spread copies each object, so the originals stay as they were.

> [!TIP]
> If you ignore the array that `map` returns, you're using the wrong tool. Use `forEach` or `for...of` for side effects.

### `flat` and `flatMap`: remove a level of nesting

`flat` merges nested arrays into their parent. `flatMap` runs `map` and then flattens one level, which is ideal when each item can produce zero, one, or many results:

```javascript
console.log([[1, 2], [3], []].flat()); // Output: [1, 2, 3]

const sentences = ["hello world", "good night"];

console.log(sentences.map((text) => text.split(" ")));
// Output: [["hello", "world"], ["good", "night"]]

console.log(sentences.flatMap((text) => text.split(" ")));
// Output: ["hello", "world", "good", "night"]
```

---

## 9. Searching and Testing

### `filter`: keep the items that match

`filter` returns a new array with every item whose callback returns a truthy value. If nothing matches, you get an empty array:

```javascript
const users = [
  { name: "Ana", active: true },
  { name: "Leo", active: false },
  { name: "Mia", active: true },
];

const active = users.filter((user) => user.active);
console.log(active.map((user) => user.name)); // Output: ["Ana", "Mia"]
```

### `find` and friends: get one item

When you want a single item, don't filter the whole array. `find` stops at the first match:

```javascript
const temperatures = [18, 25, 31, 22, 34];
const isHot = (value) => value > 30;

console.log(temperatures.find(isHot));          // Output: 31
console.log(temperatures.findIndex(isHot));     // Output: 2
console.log(temperatures.findLast(isHot));      // Output: 34
console.log(temperatures.findLastIndex(isHot)); // Output: 4

// No match: find gives undefined, findIndex gives -1
console.log(temperatures.find((value) => value > 50));      // Output: undefined
console.log(temperatures.findIndex((value) => value > 50)); // Output: -1
```

### `includes`, `some`, and `every`: get a yes or no

```javascript
const ages = [15, 22, 37];

console.log(ages.includes(22));              // Output: true
console.log(ages.some((age) => age < 18));   // Output: true
console.log(ages.every((age) => age >= 18)); // Output: false
```

`includes` looks for a value, while `some` and `every` run a test. All of them **stop as soon as the answer is known**. Here you can see how few items `some` visits:

```javascript
const ages = [15, 22, 37];
let visited = 0;

ages.some((age) => {
  visited++;
  return age < 18;
});

console.log(visited); // Output: 1
```

| Method | Returns | No match | Stops early? |
|---|---|---|---|
| `filter` | New array | `[]` | No |
| `find`, `findLast` | The item | `undefined` | Yes |
| `findIndex`, `indexOf` | The position | `-1` | Yes |
| `includes`, `some` | `true` or `false` | `false` | Yes |
| `every` | `true` or `false` | `false` | Yes, at the first failure |

> [!NOTE]
> On an empty array, `some` returns `false` and `every` returns `true`, because there's no item that fails the test. If an empty list should count as invalid, check `length` too.

---

## 10. Combining Values with `reduce`

`reduce` turns an array into a **single value**: a number, a string, an object, or anything else. Your callback receives an **accumulator** (the result so far) and the current item, and returns the next accumulator:

```javascript
const cart = [10, 25, 5];

const total = cart.reduce((sum, price) => sum + price, 0);

console.log(total); // Output: 40
```

The second argument of `reduce` (here, `0`) is the accumulator's starting value. This is how it changes along the way:

```mermaid
---
config:
  layout: dagre
  flowchart:
    wrappingWidth: 1000
---
flowchart TD
    accTitle: The accumulator in reduce
    accDescr: The accumulator starts at 0. Adding 10 gives 10, adding 25 gives 35, and adding 5 gives the final result, 40.
    A["Start<br/>0"] -->|"+ 10"| B["10"]
    B -->|"+ 25"| C["35"]
    C -->|"+ 5"| D["Result<br/>40"]
    classDef key fill:#ffe3d3,stroke:#e8590c,color:#2b1206
    class D key
```

The accumulator can also be an object. Counting how often each value appears is a typical case:

```javascript
const votes = ["yes", "no", "yes", "yes"];

const count = votes.reduce((result, vote) => {
  result[vote] = (result[vote] ?? 0) + 1;
  return result; // Don't forget to return the accumulator
}, {});

console.log(count); // Output: { yes: 3, no: 1 }
```

**Always pass the starting value.** Without it, `reduce` uses the first item instead, and an empty array throws an error:

```javascript
const empty = [];

console.log(empty.reduce((sum, n) => sum + n, 0)); // Output: 0

try {
  empty.reduce((sum, n) => sum + n);
} catch (error) {
  console.log(error.message);
}
// Output: Reduce of empty array with no initial value
```

**When not to use it:** `reduce` can do almost anything, but that doesn't make it easy to read. If the callback needs several lines, a `for...of` loop usually says the same thing more clearly:

```javascript
const votes = ["yes", "no", "yes", "yes"];
const count = {};

for (const vote of votes) {
  count[vote] = (count[vote] ?? 0) + 1;
}

console.log(count); // Output: { yes: 3, no: 1 }
```

---

## 11. Sorting, Slicing, and Mutation

Some array methods **mutate** (change) the original array. Others leave it alone and return a copy. Mixing them up is a common source of bugs, especially when several parts of a program share the same array:

```javascript
const scores = [3, 1, 2];

const copy = scores.toSorted(); // Returns a sorted copy
console.log(scores); // Output: [3, 1, 2]
console.log(copy);   // Output: [1, 2, 3]

scores.sort(); // Changes the original
console.log(scores); // Output: [1, 2, 3]
```

Every mutating method has an alternative that copies:

| Goal | Changes the original | Returns a copy |
|---|---|---|
| Sort | `sort()` | `toSorted()` |
| Reverse | `reverse()` | `toReversed()` |
| Insert or remove in the middle | `splice()` | `toSpliced()` |
| Replace one item | `list[i] = x` | `with(i, x)` |
| Add at the end | `push(x)` | `[...list, x]` |
| Add at the start | `unshift(x)` | `[x, ...list]` |
| Remove the last item | `pop()` | `slice(0, -1)` |
| Remove the first item | `shift()` | `slice(1)` |

Mutating an array you just created inside a function is fine, and it's often faster. Avoid mutating arrays that you received from somewhere else.

### `slice`: take a section

`slice(start, end)` copies from `start` up to, but **not including**, `end`. Negative numbers count from the end:

```javascript
const letters = ["a", "b", "c", "d", "e"];

console.log(letters.slice(1, 3)); // Output: ["b", "c"]
console.log(letters.slice(-2));   // Output: ["d", "e"]
```

### Sorting numbers and text correctly

By default, sorting compares values **as text**, so `10` comes before `9`. Pass a compare function to control the order. It returns a negative number when `a` goes first, a positive number when `b` goes first, and `0` for a tie:

```javascript
const numbers = [10, 9, 1];

console.log(numbers.toSorted());                // Output: [1, 10, 9]
console.log(numbers.toSorted((a, b) => a - b)); // Output: [1, 9, 10]
console.log(numbers.toSorted((a, b) => b - a)); // Output: [10, 9, 1]

// localeCompare puts accented letters where people expect them
const names = ["Zoe", "Ángel", "Bruno"];
console.log(names.toSorted()); // Output: ["Bruno", "Zoe", "Ángel"]
console.log(names.toSorted((a, b) => a.localeCompare(b)));
// Output: ["Ángel", "Bruno", "Zoe"]
```

To sort by more than one rule, use `||` to move on to the next rule when there's a tie:

```javascript
const players = [
  { name: "Leo", points: 8 },
  { name: "Ana", points: 9 },
  { name: "Bia", points: 8 },
];

const ranking = players.toSorted(
  (a, b) => b.points - a.points || a.name.localeCompare(b.name),
);

console.log(ranking.map((player) => player.name));
// Output: ["Ana", "Bia", "Leo"]
```

---

## 12. Pipelines and Grouping

Methods that return arrays can be **chained**. Each step does one small job, and the code reads like a description of the result:

```javascript
const orders = [
  { id: 1, customer: "Ana", total: 120, status: "paid" },
  { id: 2, customer: "Leo", total: 35, status: "pending" },
  { id: 3, customer: "Mia", total: 80, status: "paid" },
  { id: 4, customer: "Ana", total: 60, status: "paid" },
];

// The two biggest paid orders
const biggest = orders
  .filter((order) => order.status === "paid")
  .toSorted((a, b) => b.total - a.total)
  .slice(0, 2)
  .map((order) => `${order.customer}: $${order.total}`);

console.log(biggest); // Output: ["Ana: $120", "Mia: $80"]
```

```mermaid
---
config:
  layout: dagre
  flowchart:
    wrappingWidth: 1000
---
flowchart TD
    accTitle: Orders moving through a pipeline
    accDescr: Four orders are filtered to three paid ones, sorted by total, cut to the first two, and turned into text.
    A["4 orders"] -->|"filter"| B["3 paid<br/>120, 80, 60"]
    B -->|"sort, slice"| C["2 biggest<br/>120, 80"]
    C -->|"map"| D["2 texts<br/>Ana: $120<br/>Mia: $80"]
    classDef key fill:#ffe3d3,stroke:#e8590c,color:#2b1206
    class D key
```

**The order of the steps matters.** Filter early, so that the later steps have fewer items to process.

### Grouping with `Object.groupBy`

`Object.groupBy` splits an array into groups. The callback returns the name of the group each item belongs to:

```javascript
const products = [
  { name: "Apple", type: "fruit" },
  { name: "Carrot", type: "vegetable" },
  { name: "Banana", type: "fruit" },
];

const byType = Object.groupBy(products, (product) => product.type);

console.log(byType.fruit.map((product) => product.name));
// Output: ["Apple", "Banana"]
console.log(byType.vegetable.length); // Output: 1
```

When the group names aren't strings, `Map.groupBy` does the same and returns a `Map`.

---

## 13. Strings, Sets, and Maps

### Strings

Strings are iterable, but they're **immutable**: you can read each character, not replace it. To transform a string, turn it into an array and join it again:

```javascript
const word = "loop";

for (const letter of word) {
  console.log(letter);
}
// Output: l, o, o, p

console.log([...word].reverse().join("")); // Output: pool
```

Prefer `for...of` or spread over indexes. Some characters, such as emojis, take up two positions in a string, and an index can cut them in half:

```javascript
const text = "hi👋";

console.log(text.length);      // Output: 4
console.log([...text].length); // Output: 3
console.log([...text]);        // Output: ["h", "i", "👋"]
```

### `Set`: unique values

A `Set` never stores the same value twice, which makes it the shortest way to remove duplicates. Checking whether it contains a value is very fast, no matter how big it is:

```javascript
const tags = ["js", "loops", "js", "arrays"];
const uniqueTags = new Set(tags);

console.log([...uniqueTags]);       // Output: ["js", "loops", "arrays"]
console.log(uniqueTags.has("js"));  // Output: true
console.log(uniqueTags.size);       // Output: 3

// Comparing two sets
const frontend = new Set(["css", "js"]);
const backend = new Set(["sql", "js"]);

console.log([...frontend.intersection(backend)]); // Output: ["js"]
console.log([...frontend.difference(backend)]);   // Output: ["css"]
console.log([...frontend.union(backend)]);
// Output: ["css", "js", "sql"]
```

### `Map`: key-value pairs

A `Map` is similar to an object, but it's iterable, keeps the insertion order, knows its `size`, and accepts any type of key:

```javascript
const stock = new Map([
  ["keyboard", 12],
  ["mouse", 8],
]);
stock.set("monitor", 3);

for (const [item, quantity] of stock) {
  console.log(`${item}: ${quantity}`);
}
// Output:
// keyboard: 12
// mouse: 8
// monitor: 3

console.log(stock.get("mouse")); // Output: 8
console.log(stock.size);         // Output: 3
```

Sets and Maps don't have `map` or `filter` of their own. Spread them into an array first: `[...stock].filter(([item, quantity]) => quantity > 5)`.

### Typed arrays

Typed arrays, such as `Uint8Array` and `Float64Array`, store numbers of a single type in a compact block of memory. You'll meet them when working with images, audio, or files. They have a fixed length, and you loop over them like any other array:

```javascript
const samples = new Float64Array([0.5, 1.5, 2]);

let total = 0;
for (const sample of samples) {
  total += sample;
}

console.log(total); // Output: 4
```

---

## 14. Iterators and the Iterable Protocol

How does `for...of` work with so many different types? They all follow the same two rules, called the **iterable protocol**:

- An **iterable** has a `[Symbol.iterator]()` method that returns an iterator.
- An **iterator** has a `next()` method that returns `{ value, done }`.

You can do by hand what `for...of` does for you:

```javascript
const iterator = ["a", "b"][Symbol.iterator]();

console.log(iterator.next()); // Output: { value: "a", done: false }
console.log(iterator.next()); // Output: { value: "b", done: false }
console.log(iterator.next()); // Output: { value: undefined, done: true }
```

```mermaid
sequenceDiagram
    accTitle: What for...of does behind the scenes
    accDescr: The loop asks the array for an iterator, then calls next repeatedly. It gets a, then b, and stops when done is true.
    participant A as Array
    participant L as for...of
    participant I as Iterator
    L->>A: Symbol.iterator
    A-->>L: a new iterator
    L->>I: next()
    I-->>L: a, done: false
    Note over L: body runs with a
    L->>I: next()
    I-->>L: b, done: false
    Note over L: body runs with b
    L->>I: next()
    I-->>L: done: true
    Note over L: loop ends
```

Any object that follows the protocol works with `for...of`, spread, and destructuring:

```javascript
const countdown = {
  from: 3,
  [Symbol.iterator]() {
    let current = this.from;
    return {
      next() {
        if (current > 0) {
          return { value: current--, done: false };
        }
        return { value: undefined, done: true };
      },
    };
  },
};

console.log([...countdown]); // Output: [3, 2, 1]

const [first, second] = countdown;
console.log(first, second);  // Output: 3 2
```

Writing iterators this way shows how they work, but it's a lot of code. Generators do the same with much less.

---

## 15. Generators and Lazy Iteration

A **generator function** (`function*`) can pause. Each `yield` hands out one value and freezes the function until somebody asks for the next one:

```javascript
function* range(start, end, step = 1) {
  for (let value = start; value < end; value += step) {
    yield value;
  }
}

for (const number of range(0, 10, 3)) {
  console.log(number);
}
// Output: 0, 3, 6, 9

console.log([...range(1, 4)]); // Output: [1, 2, 3]
```

This is called **lazy** iteration: values are created only when they're needed, and never stored together in memory. That's why a generator can describe an infinite sequence, as long as something stops the loop:

```javascript
function* fibonacci() {
  let [current, next] = [0, 1];
  while (true) {
    yield current;
    [current, next] = [next, current + next];
  }
}

for (const number of fibonacci()) {
  if (number > 50) break; // Without this, the loop never ends
  console.log(number);
}
// Output: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34
```

### Lazy pipelines with iterator helpers

Iterators have their own `map`, `filter`, `take`, and `drop`. They look like the array methods, but work lazily. Call `.values()` to get an iterator from an array, and `.toArray()` to collect the results:

```javascript
const numbers = [1, 2, 3, 4, 5, 6, 7, 8];

const firstTwoEven = numbers
  .values()
  .filter((number) => number % 2 === 0)
  .take(2)
  .toArray();

console.log(firstTwoEven); // Output: [2, 4]
```

An array pipeline finishes each step for **all** the items before starting the next step. A lazy pipeline takes **one item at a time** through all the steps, and stops when it has enough:

```mermaid
---
config:
  layout: dagre
  flowchart:
    wrappingWidth: 1000
---
flowchart LR
    accTitle: Array pipeline compared with a lazy pipeline
    accDescr: The array pipeline checks all 8 numbers, keeps 4, and then takes 2. The lazy pipeline checks numbers one by one and stops after checking 4 numbers, when it has 2 results.
    subgraph EAGER["Array methods"]
        direction TB
        E1["Check all 8"] --> E2["Keep 4 even<br/>2, 4, 6, 8"]
        E2 --> E3["Take 2<br/>2, 4"]
    end
    subgraph LAZY["Iterator helpers"]
        direction TB
        L1["Check one"] --> L2{"Have 2<br/>results?"}
        L2 -->|"no"| L1
        L2 -->|"yes"| L3["Stop after 4<br/>2, 4"]
    end
    EAGER ~~~ LAZY
    classDef key fill:#ffe3d3,stroke:#e8590c,color:#2b1206
    class E3,L3 key
```

> [!WARNING]
> A generator object can only be used **once**. After it finishes, looping over it again gives you nothing. Call the generator function again to start over, or save the values in an array if you need them more than once.

```javascript
function* letters() {
  yield "a";
  yield "b";
}

const once = letters();
console.log([...once]); // Output: ["a", "b"]
console.log([...once]); // Output: []
```

---

## 16. Async Iteration

Loops often start work that takes time, such as requests or file reads. The question is whether that work should run **one at a time** or **at the same time**.

```javascript
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function getUser(id) {
  await wait(100); // Simulates a slow request
  return `user-${id}`;
}

const ids = [1, 2, 3];

// One at a time: about 300 ms
for (const id of ids) {
  console.log(await getUser(id));
}
// Output: user-1, user-2, user-3

// At the same time: about 100 ms
const users = await Promise.all(ids.map((id) => getUser(id)));
console.log(users); // Output: ["user-1", "user-2", "user-3"]
```

```mermaid
---
config:
  layout: dagre
  flowchart:
    wrappingWidth: 1000
---
flowchart LR
    accTitle: Sequential compared with simultaneous requests
    accDescr: With await inside for...of, three requests of 100 ms run one after another and take 300 ms. With Promise.all they start together and take 100 ms.
    subgraph SEQ["for...of + await"]
        direction TB
        S1["Request 1"] --> S2["Request 2"]
        S2 --> S3["Request 3"]
        S3 --> S4(["300 ms"])
    end
    subgraph ALL["Promise.all"]
        direction TB
        P1["Request 1"] --> P4(["100 ms"])
        P2["Request 2"] --> P4
        P3["Request 3"] --> P4
    end
    SEQ ~~~ ALL
    classDef key fill:#ffe3d3,stroke:#e8590c,color:#2b1206
    class S4,P4 key
```

- **Use `for...of` with `await`** when each step depends on the previous one, or when the order of the work matters.
- **Use `Promise.all` with `map`** when the steps are independent. The results keep the original order. If one promise fails, the whole group is rejected. Use `Promise.allSettled` if you want every result anyway.
- **Be careful with long lists.** `Promise.all` over 10,000 items starts 10,000 requests at once. Process them in batches instead.

### `forEach` doesn't wait

```javascript
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

[1, 2].forEach(async (id) => {
  await wait(10);
  console.log(`saved ${id}`);
});
console.log("all saved?");
// Output:
// all saved?
// saved 1
// saved 2
```

`forEach` ignores the promises that the callback returns, so the code after it runs too early. Use one of the two patterns above instead.

### `for await...of`: values that arrive over time

An **async generator** can `await` between values, and `for await...of` waits for each one. It's a good fit for paged APIs and streams, because the paging stays hidden from the code that uses the items:

```javascript
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function* getItems() {
  const pages = [["a", "b"], ["c"]];
  for (const page of pages) {
    await wait(10);  // Simulates loading one page
    yield* page;     // Hands out the page's items one by one
  }
}

for await (const item of getItems()) {
  console.log(item);
}
// Output: a, b, c
```

---

## 17. Efficiency in Loops

What makes a loop slow is rarely the kind of loop. It's **how much work it does in total**, and how that work grows with the data.

### Count the work first

**Big O notation** describes that growth. If a list has `n` items, how many steps does the code need?

| Growth | Typical code | 1,000 items | 1,000,000 items |
|---|---|---|---|
| O(1), constant | `set.has(x)`, `list[i]` | 1 | 1 |
| O(log n), logarithmic | Binary search | 10 | 20 |
| O(n), linear | One loop, `map`, `includes` | 1,000 | 1 million |
| O(n log n) | `sort` | 10,000 | 20 million |
| O(n²), quadratic | A loop inside a loop | 1 million | 1 trillion |

Anything up to O(n log n) is usually fine. O(n²) is the one to look for: it feels instant with test data, and then freezes with real data.

### Look for the hidden loop

`includes`, `indexOf`, `find`, and `filter` are loops too. Calling them inside another loop gives you a nested loop that's easy to miss:

```javascript
const customers = ["ana", "leo", "mia", "bia"];
const subscribers = ["mia", "zoe", "ana"];

// O(n²): for each customer, includes() searches the whole list again
const slow = customers.filter((name) => subscribers.includes(name));

// O(n): build a Set once, then each lookup is immediate
const lookup = new Set(subscribers);
const fast = customers.filter((name) => lookup.has(name));

console.log(slow); // Output: ["ana", "mia"]
console.log(fast); // Output: ["ana", "mia"]
```

```mermaid
---
config:
  layout: dagre
  flowchart:
    wrappingWidth: 1000
---
flowchart LR
    accTitle: Work done by includes compared with a Set
    accDescr: With 10,000 customers and 10,000 subscribers, includes in a loop needs up to 100 million comparisons. Building a Set takes 10,000 steps and the lookups take another 10,000.
    subgraph SLOW["includes in a loop"]
        direction TB
        A1["10,000<br/>customers"] -->|"each one scans"| A2["10,000<br/>subscribers"]
        A2 --> A3(["Up to 100<br/>million steps"])
    end
    subgraph FAST["Set lookup"]
        direction TB
        B1["Build the Set<br/>10,000 steps"] --> B2["Look up<br/>10,000 times"]
        B2 --> B3(["About 20<br/>thousand steps"])
    end
    SLOW ~~~ FAST
    classDef key fill:#ffe3d3,stroke:#e8590c,color:#2b1206
    class A3,B3 key
```

Measured with two lists of the same size (in milliseconds):

| Items in each list | `includes` in a loop | `Set` |
|---|---|---|
| 1,000 | 0.8 | 0.1 |
| 10,000 | 78 | 0.7 |
| 20,000 | 232 | 1.3 |

The same idea works for objects. If you keep calling `users.find((user) => user.id === id)` inside a loop, build a `Map` of users by id once, and use `map.get(id)`.

### Don't copy the accumulator

Spreading the accumulator inside `reduce` looks elegant, but it copies everything collected so far, on every step. That's another hidden loop:

```javascript
const users = [
  { id: "a1", name: "Ana" },
  { id: "b2", name: "Leo" },
];

// O(n²): copies the whole object for each user
const slow = users.reduce((acc, user) => ({ ...acc, [user.id]: user }), {});

// O(n): builds the object once
const fast = Object.fromEntries(users.map((user) => [user.id, user]));

console.log(slow.b2.name, fast.b2.name); // Output: Leo Leo
```

With 2,000 users, the spread version took 356 ms, and updating a single object took 0.15 ms.

### Stop as soon as you can

If you only need the first match, don't visit the rest. Use `find` instead of `filter(...)[0]`, `some` instead of `filter(...).length > 0`, and `break` in loops.

The same applies to pipelines. To get the first 3 results from a list of 1,000,000 numbers, an array pipeline with `filter`, `map`, and `slice` made 1,500,000 callback calls. The lazy version from [section 15](#15-generators-and-lazy-iteration), with `take(3)`, made 8.

### Move repeated work out of the loop

If something gives the same result in every round, do it once, before the loop:

```javascript
const prices = [5, 12.5, 100];

// Creating a formatter is slow, so create it once and reuse it
const formatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const labels = prices.map((price) => formatter.format(price));

console.log(labels); // Output: ["$5.00", "$12.50", "$100.00"]
```

This applies to anything expensive: reading a file, querying the database, sorting, or looking up an element on the page. A database query inside a loop is so common that it has its own name, the **N+1 problem**. Fetch all the rows with a single query instead.

### Avoid `shift()` on long queues

Removing the first item can force the engine to move all the others one place forward. If you're processing a long queue, leave the items where they are and move an index:

```javascript
const queue = ["task 1", "task 2"];

for (let head = 0; head < queue.length; head++) {
  const task = queue[head];
  console.log(task);
  if (task === "task 1") queue.push("task 3"); // New work can still be added
}
// Output: task 1, task 2, task 3
```

With 100,000 items, `shift()` took 377 ms and the index took 0.4 ms.

### Does the type of loop matter?

Much less than people think. This is the time to add up **one million** numbers:

| Loop | Time |
|---|---|
| `for` | 0.5 ms |
| `for` with the length saved in a variable | 0.5 ms |
| `reduce` | 5.4 ms |
| `forEach` | 5.6 ms |
| `for...of` | 6.1 ms |
| `for...in` | 40 ms |

- The classic `for` is the fastest, but the others need only about 5 ms more for a million items. With a few thousand items, you won't notice. Choose the most readable one.
- Saving `length` in a variable, an old recommendation, makes no difference in modern engines.
- `for...in` is the slowest, and it's the wrong tool for arrays anyway.
- A chain like `filter().map()` loops once per step. That's still O(n), so don't merge the steps into one complicated loop unless you've measured a real problem.

> [!NOTE]
> These times come from one computer running Node.js 24. Yours will differ, so look at the proportions rather than the exact values. Run [examples/07-loop-efficiency.js](examples/07-loop-efficiency.js) to get your own.

### Measure before optimizing

```mermaid
---
config:
  layout: dagre
  flowchart:
    wrappingWidth: 1000
---
flowchart TD
    accTitle: What to do about a slow loop
    accDescr: Measure first. If the loop is not slow, keep the readable version. If it is, look for hidden nested loops, then for repeated work, and only then consider a classic for loop.
    A["Measure it"] --> B{"Is it really<br/>too slow?"}
    B -->|"no"| C["Keep the<br/>readable code"]
    B -->|"yes"| D{"Loop inside<br/>a loop?"}
    D -->|"yes"| E["Use a Set<br/>or a Map"]
    D -->|"no"| F{"Repeated or<br/>extra work?"}
    F -->|"yes"| G["Move it out,<br/>or stop early"]
    F -->|"no"| H["Try a plain<br/>for loop"]
    classDef key fill:#ffe3d3,stroke:#e8590c,color:#2b1206
    class C,E,G,H key
```

`console.time` is enough for a first look:

```javascript
const numbers = Array.from({ length: 100_000 }, (_, i) => i);

console.time("sum");
const total = numbers.reduce((sum, number) => sum + number, 0);
console.timeEnd("sum"); // Prints something like "sum: 1.2ms"
```

---

## 18. Common Mistakes

### Removing items while looping over the array

When you remove an item, the ones after it move back one place, and the loop skips the next one:

```javascript
const numbers = [1, 2, 2, 3];

for (const [index, number] of numbers.entries()) {
  if (number === 2) numbers.splice(index, 1);
}
console.log(numbers); // Output: [1, 2, 3]

// Better: create a new array with the items you want to keep
const clean = [1, 2, 2, 3].filter((number) => number !== 2);
console.log(clean); // Output: [1, 3]
```

### A quick checklist

1. **Forgetting `return` in a callback with braces.** `list.map((x) => { x * 2 })` gives you an array of `undefined`. Write `(x) => x * 2`, or add `return`. ([Section 8](#8-transforming-map-flat-and-flatmap))
2. **Going one step too far.** Use `i < list.length`, not `i <= list.length`. ([Section 2](#2-the-for-loop))
3. **Using `for...in` on arrays.** Use `for...of`. ([Section 6](#6-looping-over-objects))
4. **Using `for...of` on a plain object.** It throws `TypeError: ... is not iterable`. Use `Object.entries()`. ([Section 6](#6-looping-over-objects))
5. **Sorting numbers without a compare function.** `[10, 9, 1].sort()` gives you `[1, 10, 9]`. ([Section 11](#11-sorting-slicing-and-mutation))
6. **Forgetting that `sort`, `reverse`, and `splice` change the original.** ([Section 11](#11-sorting-slicing-and-mutation))
7. **Calling `reduce` without a starting value.** It fails on empty arrays. ([Section 10](#10-combining-values-with-reduce))
8. **Expecting `forEach` to wait, or to stop.** Use `for...of` when you need `await` or `break`. ([Section 16](#16-async-iteration))
9. **Reusing a generator that has already finished.** The second loop gets nothing. ([Section 15](#15-generators-and-lazy-iteration))
10. **Calling `includes` or `find` inside a big loop.** Use a `Set` or a `Map`. ([Section 17](#17-efficiency-in-loops))

---

## 19. "Strange" Things in Loops

Some loops give results that look like bugs in JavaScript. They aren't: each one follows a simple rule, and once you know the rule, the result is what you'd expect.

### The loop that only remembers the end

This is a famous interview question. What does it print?

```javascript
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
// Output: 3, 3, 3
```

**Why it makes sense:** a function can use the variables around it, even if it runs much later. This is called a **closure**, and it keeps the *variable*, not a copy of its value. `var`, the old way to declare variables, creates a single `i` for the whole loop. The three callbacks run after the loop has ended, so they all read the same `i`, which is now `3`.

The timer only delays the callbacks. The result is the same without it:

```javascript
const callbacks = [];

for (var i = 0; i < 3; i++) {
  callbacks.push(() => i);
}

console.log(callbacks.map((callback) => callback())); // Output: [3, 3, 3]
```

With `let`, each round gets **its own** `i`, so each callback remembers a different one:

```javascript
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
// Output: 0, 1, 2
```

```mermaid
---
config:
  layout: dagre
  flowchart:
    wrappingWidth: 1000
    nodeSpacing: 40
---
flowchart TD
    accTitle: What each callback remembers with var and with let
    accDescr: With var, the three callbacks point to one shared variable, which is 3 when they run. With let, each callback points to its own variable, with the values 0, 1, and 2.
    subgraph VAR["var: one i for all"]
        direction LR
        V1["Callback 1"] --> V(["i = 3"])
        V2["Callback 2"] --> V
        V3["Callback 3"] --> V
    end
    subgraph LET["let: one i per round"]
        direction LR
        L1["Callback 1"] --> I1(["i = 0"])
        L2["Callback 2"] --> I2(["i = 1"])
        L3["Callback 3"] --> I3(["i = 2"])
    end
    VAR ~~~ LET
    classDef key fill:#ffe3d3,stroke:#e8590c,color:#2b1206
    class V,I1,I2,I3 key
```

> [!NOTE]
> The new variable per round comes from `let` being **in the loop header**. If you write `let i = 0` before a `while` loop, there's only one `i` again, and the callbacks share it.

### A delay of `0` still waits

```javascript
for (let i = 1; i <= 2; i++) {
  setTimeout(() => console.log(`timer ${i}`), 0);
  Promise.resolve().then(() => console.log(`promise ${i}`));
  console.log(`loop ${i}`);
}
// Output: loop 1, loop 2, promise 1, promise 2, timer 1, timer 2
```

**Why it makes sense:** JavaScript runs one piece of code at a time, and never interrupts it. Callbacks wait in line until the current code finishes. Then the promise callbacks run, and after them the timers. The system that manages these lines is called the **event loop**. So `setTimeout(fn, 0)` means "as soon as you're free", not "now".

It's also why a slow loop freezes a web page: clicks and screen updates are waiting in line too.

### `const` works in `for...of`, but not in `for`

```javascript
for (const letter of ["a", "b"]) {
  console.log(letter);
}
// Output: a, b

try {
  for (const i = 0; i < 2; i++) {
    console.log(i);
  }
} catch (error) {
  console.log(error.message);
}
// Output:
// 0
// Assignment to constant variable.
```

**Why it makes sense:** `for...of` creates a new variable in every round, so nothing is reassigned. In a classic `for`, `i++` gives a new value to `i`, and a constant doesn't allow that. The first round still works because `i++` only runs after it.

### The list that grows while you loop

```javascript
const numbers = [1, 2, 3];
numbers.forEach((number) => numbers.push(number * 10));
console.log(numbers); // Output: [1, 2, 3, 10, 20, 30]

const others = [1, 2, 3];
for (const number of others) {
  if (others.length === 8) break; // Without this, the loop never ends
  others.push(number * 10);
}
console.log(others); // Output: [1, 2, 3, 10, 20, 30, 100, 200]
```

**Why it makes sense:** `forEach` checks the length once, before it starts, so it ignores the new items. `for...of` asks "is there another item?" in every round, and here the answer is always yes.

### Arrays with holes

```javascript
const letters = ["a", , "c"]; // Nothing at index 1

letters.forEach((letter) => console.log(letter));
// Output: a, c

for (const letter of letters) {
  console.log(letter);
}
// Output: a, undefined, c
```

**Why it makes sense:** a hole isn't an item with the value `undefined`. It's an index that **doesn't exist**. `forEach`, `map`, and `filter` only visit the indexes that exist. `for...of` counts from `0` to the end, and reading a missing index gives `undefined`.

This explains another surprise. `new Array(3)` has a length of 3 but no items, so `map` has nothing to visit:

```javascript
console.log(new Array(3).map(() => 0));           // Output: [ <3 empty items> ]
console.log(Array.from({ length: 3 }, () => 0));  // Output: [0, 0, 0]
```

### Ten steps of `0.1` don't reach `1`

```javascript
let rounds = 0;
for (let x = 0; x < 1; x += 0.1) {
  rounds++;
}
console.log(rounds); // Output: 11
```

**Why it makes sense:** computers store numbers in binary, where `0.1` has endless digits, just like 1/3 in decimal. The stored value is rounded, and the small errors add up. After ten steps, `x` is `0.9999999999999999`, still less than 1, so there's one more round. With the condition `x !== 1`, the loop would never end.

Count with whole numbers, and calculate the decimal inside the loop:

```javascript
const steps = [];
for (let i = 0; i < 10; i++) {
  steps.push(i / 10);
}
console.log(steps); // Output: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]
```

### `break` finishes a generator

```javascript
function* numbers() {
  yield 1;
  yield 2;
  yield 3;
}

const generator = numbers();
for (const number of generator) {
  console.log(number);
  break;
}
// Output: 1

console.log([...generator]); // Output: []
```

**Why it makes sense:** the generator could be holding something open, such as a file. When you leave a `for...of` loop early, JavaScript tells the generator to finish, so it can clean up. After that, the values `2` and `3` are gone. If you want to stop and continue later, call `generator.next()` yourself.

### The rules behind the surprises

| What looks strange | The rule that explains it |
|---|---|
| `3, 3, 3` instead of `0, 1, 2` | A closure keeps the variable, not its value |
| A delay of `0` still waits | The current code always finishes first |
| `const` fails in a classic `for` | `i++` gives the variable a new value |
| A `for...of` loop that never ends | It looks for another item in every round |
| `map` skips items | A hole is a missing index, not `undefined` |
| 11 rounds instead of 10 | Most decimals are stored rounded |
| A generator is empty after `break` | Leaving the loop early finishes it |
| `index + 1` gives `"01"` in `for...in` | Object keys are text ([Section 6](#6-looping-over-objects)) |
| `["1", "2", "3"].map(parseInt)` gives `NaN` | Callbacks also receive the index ([Section 7](#7-how-array-methods-work)) |

To see all of this in action, run [examples/08-strange-loops.js](examples/08-strange-loops.js).

---

## 20. Choosing the Right Tool

Start from the result you want:

```mermaid
---
config:
  layout: dagre
  flowchart:
    wrappingWidth: 1000
---
flowchart LR
    accTitle: Choosing between a loop and an array method
    accDescr: If you want a new array use map, filter, or flatMap. If you want one item use find. For a yes or no use some, every, or includes. For a single total use reduce. If you only want to do something with each item, use for...of.
    A{"What do<br/>you want?"} --> B["A new array"]
    A --> C["One item"]
    A --> D["A yes or no"]
    A --> E["One total"]
    A --> F["Just do<br/>something"]
    B --> B1["map, filter,<br/>flatMap"]
    C --> C1["find,<br/>findLast"]
    D --> D1["some, every,<br/>includes"]
    E --> E1["reduce"]
    F --> F1["for...of"]
    classDef key fill:#ffe3d3,stroke:#e8590c,color:#2b1206
    class B1,C1,D1,E1,F1 key
```

And these are the options side by side:

| Tool | Best for | `break`? | `await`? |
|---|---|---|---|
| `for` | Index control, custom steps, maximum speed | Yes | Yes |
| `for...of` | Any iterable. The default loop | Yes | Yes |
| `while` | An unknown number of rounds | Yes | Yes |
| `for...in` | Inspecting objects with inherited keys | Yes | Yes |
| `forEach` | Short side effects | No | No |
| `map`, `filter`, `flatMap` | Building new arrays | No | With `Promise.all` |
| `find`, `some`, `every` | Searching and testing | Stops by itself | No |
| `reduce` | Totals and other single values | No | Avoid |
| Generators | Lazy or infinite sequences | Yes | With `async function*` |
| `for await...of` | Streams and paged data | Yes | Yes |

---

## 21. Exercises and Answers

Try each one before opening the answers.

1. **Transform and filter.** Given `[3, 8, 5, 12]`, double every number and keep only the results greater than 10.
2. **Count words.** Count how many times each word appears in `"the cat and the dog and the bird"`.
3. **Flatten.** Turn `[[1, 2], [3, 4], [5]]` into a single array where every number is multiplied by 10.
4. **Countdown.** Write a generator `countdown(from)` that produces the numbers from `from` down to 1.
5. **Lazy IDs.** Write an infinite generator that produces `"task-1"`, `"task-2"`, and so on, and take only the first three.
6. **Group.** Given `[{ name: "Pen", price: 2 }, { name: "Bag", price: 40 }, { name: "Cup", price: 8 }]`, split the products into `cheap` (less than 10) and `expensive`.
7. **Rebuild `map` and `filter`.** Write both as functions that use `reduce`.
8. **Make it fast.** This function is O(n²). Rewrite it so that it visits each item only once:

    ```javascript
    function hasDuplicates(list) {
      return list.some((item, index) => list.indexOf(item) !== index);
    }
    ```

9. **Batches.** Given a list of 5 ids and an async `getUser(id)`, load the users in batches of 2: the requests in a batch run at the same time, and the batches run one after another.

<details>
<summary><strong>Show the answers</strong></summary>

```javascript
// 1. Transform and filter
const doubled = [3, 8, 5, 12].map((n) => n * 2).filter((n) => n > 10);
console.log(doubled); // Output: [16, 24]

// 2. Count words
const words = {};
for (const word of "the cat and the dog and the bird".split(" ")) {
  words[word] = (words[word] ?? 0) + 1;
}
console.log(words); // Output: { the: 3, cat: 1, and: 2, dog: 1, bird: 1 }

// 3. Flatten
const flat = [[1, 2], [3, 4], [5]].flatMap((list) => list.map((n) => n * 10));
console.log(flat); // Output: [10, 20, 30, 40, 50]

// 4. Countdown
function* countdown(from) {
  for (let value = from; value > 0; value--) yield value;
}
console.log([...countdown(3)]); // Output: [3, 2, 1]

// 5. Lazy IDs
function* taskIds() {
  let id = 1;
  while (true) yield `task-${id++}`;
}
console.log(taskIds().take(3).toArray());
// Output: ["task-1", "task-2", "task-3"]

// 6. Group
const products = [
  { name: "Pen", price: 2 },
  { name: "Bag", price: 40 },
  { name: "Cup", price: 8 },
];
const groups = Object.groupBy(products, ({ price }) =>
  price < 10 ? "cheap" : "expensive",
);
console.log(groups.cheap.map((product) => product.name));
// Output: ["Pen", "Cup"]

// 7. Rebuild map and filter (push into one array instead of copying it)
const map = (list, fn) =>
  list.reduce((result, item) => {
    result.push(fn(item));
    return result;
  }, []);

const filter = (list, test) =>
  list.reduce((result, item) => {
    if (test(item)) result.push(item);
    return result;
  }, []);

console.log(map([1, 2, 3], (n) => n * 2));    // Output: [2, 4, 6]
console.log(filter([1, 2, 3], (n) => n > 1)); // Output: [2, 3]

// 8. Make it fast: remember what you've seen, and stop at the first repeat
function hasDuplicates(list) {
  const seen = new Set();
  for (const item of list) {
    if (seen.has(item)) return true;
    seen.add(item);
  }
  return false;
}
console.log(hasDuplicates([1, 2, 3, 2])); // Output: true
console.log(hasDuplicates([1, 2, 3]));    // Output: false

// 9. Batches
const getUser = async (id) => `user-${id}`;
const ids = [1, 2, 3, 4, 5];
const batchSize = 2;
const users = [];

for (let i = 0; i < ids.length; i += batchSize) {
  const batch = ids.slice(i, i + batchSize);
  users.push(...(await Promise.all(batch.map((id) => getUser(id)))));
}
console.log(users);
// Output: ["user-1", "user-2", "user-3", "user-4", "user-5"]
```

</details>

---

## 22. Running the Examples

The [examples](examples) folder has longer versions of the snippets in this guide. You need Node.js 22 or newer, and there's nothing to install:

```bash
node examples/01-arrays-and-loops.js
node examples/02-array-methods.js
node examples/03-collections.js
node examples/04-iterators-generators.js
node examples/05-pipelines.js
node examples/06-async-iteration.js
node examples/07-loop-efficiency.js
node examples/08-strange-loops.js
npm test
```

---

## 23. Conclusion

You don't need to memorize every method. Use `for...of` as your default loop, and reach for `map`, `filter`, `find`, and `reduce` when they describe the result better than a loop does. Bring in generators when the data is big or endless, and `for await...of` when it arrives over time. When something is slow, look for a loop hidden inside another loop before worrying about the syntax. The best way to make these ideas stick is to run the examples, change them, and see what happens.
