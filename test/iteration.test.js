import test from "node:test";
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { readdirSync } from "node:fs";
import { promisify } from "node:util";

const run = promisify(execFile);
const examplesDir = new URL("../examples/", import.meta.url);

// Every example should run from start to finish without errors
test("examples", { concurrency: true }, async (t) => {
  const files = readdirSync(examplesDir).filter((file) => file.endsWith(".js"));
  await Promise.all(
    files.map((file) =>
      t.test(file, async () => {
        const { stdout } = await run(process.execPath, [file], {
          cwd: examplesDir,
        });
        assert.notEqual(stdout, "");
      }),
    ),
  );
});

test("map, filter, and reduce compose array transformations", () => {
  const result = [1, 2, 3, 4, 5]
    .map((number) => number * 2)
    .filter((number) => number > 5)
    .reduce((total, number) => total + number, 0);

  assert.equal(result, 24);
});

test("sort changes the array, toSorted returns a copy", () => {
  const numbers = [3, 1, 2];

  assert.deepEqual(numbers.toSorted(), [1, 2, 3]);
  assert.deepEqual(numbers, [3, 1, 2]);

  numbers.sort();
  assert.deepEqual(numbers, [1, 2, 3]);
});

test("the default sort order compares values as text", () => {
  assert.deepEqual([10, 9, 1].toSorted(), [1, 10, 9]);
  assert.deepEqual([10, 9, 1].toSorted((a, b) => a - b), [1, 9, 10]);
});

test("reduce needs an initial value for empty arrays", () => {
  const add = (total, number) => total + number;

  assert.throws(() => [].reduce(add), TypeError);
  assert.equal([].reduce(add, 0), 0);
});

test("for...in includes inherited keys, Object.keys does not", () => {
  const settings = Object.create({ theme: "dark" });
  settings.fontSize = 14;

  const visited = [];
  for (const key in settings) visited.push(key);

  assert.deepEqual(visited, ["fontSize", "theme"]);
  assert.deepEqual(Object.keys(settings), ["fontSize"]);
});

test("Set removes duplicates and Map iterates as pairs", () => {
  const pairs = [["keyboard", 12], ["mouse", 8]];

  assert.deepEqual([...new Set(["js", "arrays", "js"])], ["js", "arrays"]);
  assert.deepEqual([...new Map(pairs)], pairs);
});

test("an iterable can be looped again, a generator object cannot", () => {
  function* range(start, end) {
    for (let value = start; value < end; value++) yield value;
  }
  const array = [1, 2, 3];
  const generator = range(1, 4);

  assert.deepEqual([[...array], [...array]], [[1, 2, 3], [1, 2, 3]]);
  assert.deepEqual([[...generator], [...generator]], [[1, 2, 3], []]);
});

test("lazy pipelines only process the values they need", () => {
  let calls = 0;
  const result = Array.from({ length: 1_000 }, (_, i) => i)
    .values()
    .map((number) => {
      calls++;
      return number * 2;
    })
    .take(3)
    .toArray();

  assert.deepEqual(result, [0, 2, 4]);
  assert.equal(calls, 3);
});
