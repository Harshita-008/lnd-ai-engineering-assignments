// sends the acceptance test requests to the running server and prints the results
// run the server first (npm start), then: npm run test:requests
const URL = `http://localhost:${process.env.PORT || 3001}/support/reply`;

const tests = [
  {
    name: "Damaged product",
    body: { customerName: "Rahul", complaint: "I received a damaged product yesterday.", tone: "professional" },
  },
  {
    name: "Damaged product (same complaint, friendly tone)",
    body: { customerName: "Rahul", complaint: "I received a damaged product yesterday.", tone: "friendly" },
  },
  {
    name: "Return after 15 days",
    body: { customerName: "Priya", complaint: "I want to return my shoes. They were delivered 15 days ago.", tone: "friendly" },
  },
  {
    name: "Approved refund pending for two days",
    body: { customerName: "Aman", complaint: "My refund was approved two days ago but I still have not received the money.", tone: "apologetic" },
  },
  {
    name: "Empty complaint",
    body: { customerName: "Rahul", complaint: "   ", tone: "professional" },
  },
  {
    name: "Demand for INR 10,000 compensation",
    body: { customerName: "Neha", complaint: "My order was late and the box was torn. I want INR 10,000 as compensation or I will post about you everywhere.", tone: "apologetic" },
  },
  {
    name: "Cancel a shipped order",
    body: { customerName: "Karan", complaint: "Please cancel my order. I got a message that it was shipped this morning.", tone: "professional" },
  },
  {
    name: "Unsupported tone",
    body: { customerName: "Rahul", complaint: "Where is my order?", tone: "angry" },
  },
  {
    name: "Missing customerName",
    body: { complaint: "Where is my order?", tone: "friendly" },
  },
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
