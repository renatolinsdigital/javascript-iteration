const orders = [
  { id: 1, customer: "Ana", total: 120, status: "paid" },
  { id: 2, customer: "Leo", total: 35, status: "pending" },
  { id: 3, customer: "Mia", total: 80, status: "paid" },
  { id: 4, customer: "Ana", total: 60, status: "paid" },
];

const biggestPaid = orders
  .filter((order) => order.status === "paid")
  .toSorted((a, b) => b.total - a.total)
  .slice(0, 2)
  .map((order) => `${order.customer}: $${order.total}`);
console.log({ biggestPaid });

const byStatus = Object.groupBy(orders, (order) => order.status);
console.log("paid:", byStatus.paid.length, "pending:", byStatus.pending.length);

const totalByCustomer = {};
for (const { customer, total } of orders) {
  totalByCustomer[customer] = (totalByCustomer[customer] ?? 0) + total;
}
console.log({ totalByCustomer });
