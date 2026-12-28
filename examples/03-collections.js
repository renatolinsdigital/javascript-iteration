// Strings: for...of visits whole characters, indexes don't
const text = "hi👋";
console.log("length:", text.length);
console.log("characters:", [...text]);

// Set: unique values, in insertion order
const tags = new Set(["js", "loops", "js"]);
console.log("Set:", [...tags]);

const frontend = new Set(["css", "html", "js"]);
const backend = new Set(["js", "sql"]);
console.log("in both:", [...frontend.intersection(backend)]);
console.log("in either:", [...frontend.union(backend)]);

// Map: key-value pairs, in insertion order
const stock = new Map([
  ["keyboard", 12],
  ["mouse", 8],
]);
for (const [item, quantity] of stock) {
  console.log(item, quantity);
}

// Typed array: numbers in a fixed binary format
const pixels = new Uint8Array([10, 20, 300]);
console.log("pixels:", Array.from(pixels)); // 300 doesn't fit in 8 bits
