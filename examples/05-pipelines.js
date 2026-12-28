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

console.log({ activeAdultNames });

const prices = [12, 25, 8, 40];
const totals = prices.reduce((result, price) => {
  const category = price >= 20 ? "large" : "small";
  result[category] += price;
  return result;
}, { small: 0, large: 0 });

console.log({ totals });
