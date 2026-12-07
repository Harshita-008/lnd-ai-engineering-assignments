import "dotenv/config";
import { ChatGoogle } from "@langchain/google";

if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY is missing in .env");
}

export const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

// created once and reused for every request
export const llm = new ChatGoogle({
  model,
  apiKey: process.env.GEMINI_API_KEY,
  temperature: 0.2,
  maxOutputTokens: 1500,
});
