// sends the acceptance test requests to the running server and prints the results
// run the server first (npm start), then: npm run test:requests
const URL = `http://localhost:${process.env.PORT || 3006}/shopping/chat`;

const tests = [
  { name: "Price of MacBook Air", body: { prompt: "What is the price of MacBook Air?" } },
  { name: "Laptops under or equal to 60000", body: { prompt: "Which laptops do you have under or equal to INR 60,000?" } },
  { name: "Dell Inspiron availability", body: { prompt: "Is Dell Inspiron available?" } },
  { name: "Available 16GB laptop within 60000", body: { prompt: "Recommend an available 16GB laptop within INR 60,000." } },
  { name: "Compare ASUS Vivobook with online prices", body: { prompt: "Compare the ASUS Vivobook price in your store with online prices." } },
  { name: "Laptop and accessories within 60000", body: { prompt: "I want a laptop and accessories (mouse and keyboard) within INR 60,000 in total. What should I buy?" } },
  { name: "General question", body: { prompt: "What is an operating system?" } },
  { name: "Assignment example (student, 16GB, 60000)", body: { prompt: "I am a software engineering student looking for a laptop within 60000 with at least 16GB RAM. What should I buy from your store?" } },
  { name: "Missing prompt", body: {} },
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
