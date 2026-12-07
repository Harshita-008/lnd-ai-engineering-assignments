// sends the acceptance test requests to the running server and prints the results
// run the server first (npm start), then: npm run test:requests
const URL = `http://localhost:${process.env.PORT || 3003}/career/analyze`;

const tests = [
  {
    name: "Frontend role, React skills",
    body: { targetRole: "Frontend Developer", currentSkills: ["HTML", "CSS", "JavaScript", "React"], experienceLevel: "Fresher", location: "India" },
  },
  {
    name: "Backend role, Node.js skills",
    body: { targetRole: "Backend Developer", currentSkills: ["JavaScript", "Node.js", "Express", "MongoDB"], experienceLevel: "Fresher", location: "India" },
  },
  {
    name: "AI Engineer, no AI skills",
    body: { targetRole: "AI Engineer", currentSkills: [], experienceLevel: "Fresher", location: "India" },
  },
  {
    name: "Different target location",
    body: { targetRole: "Backend Developer", currentSkills: ["Java", "Spring Boot", "MySQL"], experienceLevel: "Junior (1 year)", location: "Berlin, Germany" },
  },
  {
    name: "Bonus - weeksAvailable = 6",
    body: { targetRole: "Full Stack Developer", currentSkills: ["JavaScript", "React"], experienceLevel: "Fresher", location: "Bangalore, India", weeksAvailable: 6 },
  },
  {
    name: "Missing target role",
    body: { currentSkills: ["JavaScript"], experienceLevel: "Fresher", location: "India" },
  },
  {
    name: "currentSkills is not an array",
    body: { targetRole: "Backend Developer", currentSkills: "JavaScript, Node.js", experienceLevel: "Fresher", location: "India" },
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
