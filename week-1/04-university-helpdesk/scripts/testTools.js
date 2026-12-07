// tests the lookup function and the tool directly, no AI and no API key needed
import { getUniversityInformation } from "../services/universityService.js";
import { universityInfoTool } from "../tools/universityTool.js";

console.log("--- 1. Lookup function ---");
console.log("attendance        ->", getUniversityInformation("attendance"));
console.log("'  LIBRARY  '     ->", getUniversityInformation("  LIBRARY  "));
console.log("library timings   ->", getUniversityInformation("library timings"));
console.log("hostel wifi       ->", getUniversityInformation("hostel wifi"));

console.log("\n--- 2. tool.invoke() with a valid topic ---");
console.log(await universityInfoTool.invoke({ topic: "fees" }));

console.log("\n--- 3. tool.invoke() with an unknown topic ---");
console.log(await universityInfoTool.invoke({ topic: "parking" }));

console.log("\n--- 4. tool.invoke() with a wrong type (should fail Zod validation) ---");
try {
  await universityInfoTool.invoke({ topic: 123 });
} catch (err) {
  console.log("Validation error:", err.message.split("\n")[0]);
}
