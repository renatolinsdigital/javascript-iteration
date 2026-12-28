const numbers = [5, 12, 8, 130, 44];

// Transforming
console.log("map:", numbers.map((n) => n * 2));
console.log("flat:", [[1, 2], [3], []].flat());
console.log("flatMap:", ["hello world", "good night"].flatMap((s) => s.split(" ")));

// Searching and testing
console.log("filter:", numbers.filter((n) => n > 10));
console.log("find:", numbers.find((n) => n > 10));
console.log("findLast:", numbers.findLast((n) => n > 10));
console.log("findIndex:", numbers.findIndex((n) => n > 10));
console.log("includes:", numbers.includes(8));
console.log("some:", numbers.some((n) => n > 100));
console.log("every:", numbers.every((n) => n > 0));

// Combining
console.log("reduce (sum):", numbers.reduce((total, n) => total + n, 0));

const votes = ["yes", "no", "yes", "yes"];
const count = votes.reduce((result, vote) => {
  result[vote] = (result[vote] ?? 0) + 1;
  return result;
}, {});
console.log("reduce (count):", count);

// Sorting: the default order compares values as text
console.log("toSorted():", numbers.toSorted());
console.log("toSorted((a, b) => a - b):", numbers.toSorted((a, b) => a - b));
console.log("original is unchanged:", numbers);
