// Simulates a request that takes some time
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function getUser(id) {
  await wait(100);
  return `user-${id}`;
}

const ids = [1, 2, 3];

console.time("one at a time");
for (const id of ids) {
  console.log(await getUser(id));
}
console.timeEnd("one at a time"); // About 300 ms

console.time("at the same time");
console.log(await Promise.all(ids.map((id) => getUser(id))));
console.timeEnd("at the same time"); // About 100 ms

// An async generator hides the paging from the code that uses it
async function* getItems() {
  const pages = [["a", "b"], ["c"]];
  for (const page of pages) {
    await wait(50);
    yield* page;
  }
}

for await (const item of getItems()) {
  console.log("item:", item);
}
