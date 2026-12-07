// sends the acceptance test requests to the running server and prints the results
// run the server first (npm start), then: npm run test:requests
// note: the last test adds an expense, restart the server to reset the data
const URL = `http://localhost:${process.env.PORT || 3005}/expenses/chat`;

const tests = [
  { name: "Total spent", body: { prompt: "How much have I spent?" } },
  { name: "Food spending", body: { prompt: "How much did I spend on food?" } },
  { name: "Highest category", body: { prompt: "Which category is highest?" } },
  { name: "Remaining budget", body: { prompt: "How much budget remains?" } },
  { name: "Can I spend 8000 more", body: { prompt: "Can I spend another INR 8,000?" } },
  { name: "Reduce expenses", body: { prompt: "How can I reduce expenses?" } },
  { name: "Unknown category (rent)", body: { prompt: "How much did I spend on rent?" } },
  { name: "Combined question", body: { prompt: "Where am I spending the most money and how much budget is left?" } },
  { name: "Empty prompt", body: { prompt: "  " } },
  { name: "Bonus - add expense WITHOUT permission", body: { prompt: "Add a food expense of INR 500." } },
  { name: "Bonus - add expense WITH permission", body: { prompt: "Add a food expense of INR 500 and tell me my new total.", allowExpenseChanges: true } },
];

// optional: run only one test, e.g. node scripts/testRequests.js 2
const only = Number(process.argv[2]);
const selected = only ? [tests[only - 1]] : tests;

for (const test of selected) {
  console.log(`\n=== ${test.name} ===`);
  console.log("Request:", JSON.stringify(test.body));
  try {
    const res = await fetch(URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(test.body),
    });
    const data = await res.json();
    console.log("Status:", res.status);
    console.log("Response:", JSON.stringify(data, null, 2));
  } catch (err) {
    console.log("Request failed:", err.message);
  }
}
