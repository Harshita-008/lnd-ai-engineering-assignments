// quick test to make sure the key and model work before starting the server
import { ai, model } from "../config/gemini.js";

try {
  const result = await ai.models.generateContent({
    model,
    contents: "Say hello in one short sentence.",
  });
  console.log("Model:", model);
  console.log("Reply:", result.text);
} catch (err) {
  console.error("Connection failed:", err.message);
  process.exitCode = 1;
}
