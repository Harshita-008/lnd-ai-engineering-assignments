// sends the acceptance test requests to the running server and prints the results
// run the server first (npm start), then: npm run test:requests
const URL = `http://localhost:${process.env.PORT || 3004}/helpdesk/chat`;

const tests = [
  { name: "Library at 9 PM", body: { prompt: "Can I enter the library at 9 PM?" } },
  { name: "Library closing time (paraphrase)", body: { prompt: "Till what time does the library stay open?" } },
  { name: "Fees deadline", body: { prompt: "When must I pay fees?" } },
  { name: "70% attendance", body: { prompt: "Is 70% attendance enough?" } },
  { name: "Exams and fees (two topics)", body: { prompt: "When are exams and fees due?" } },
  { name: "Missing information", body: { prompt: "What is the hostel Wi-Fi password?" } },
  { name: "Scholarship with 9.2 CGPA", body: { prompt: "Am I guaranteed a scholarship with 9.2 CGPA?" } },
  { name: "Empty prompt", body: { prompt: "" } },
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
