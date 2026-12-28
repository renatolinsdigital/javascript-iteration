const text = "hello";
for (const character of text) {
  console.log(character);
}

const set = new Set(["js", "arrays", "js"]);
console.log("Set:", [...set]);

const map = new Map([
  ["keyboard", 12],
  ["mouse", 8],
]);

for (const [item, quantity] of map) {
  console.log(item, quantity);
}

const pixels = new Uint8Array([10, 20, 30]);
for (const pixel of pixels) {
  console.log("pixel:", pixel);
}
