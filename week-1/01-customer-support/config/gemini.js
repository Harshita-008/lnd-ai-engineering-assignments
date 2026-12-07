import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

// check the key exists, but never print it
if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY is missing in .env");
}

// one client for the whole app, reused in every request
export const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { timeout: 30000 },
});

export const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
