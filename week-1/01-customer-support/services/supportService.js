import { ai, model } from "../config/gemini.js";
import { buildSupportPrompt } from "../prompts/supportPrompt.js";

export async function generateSupportReply(details) {
  const prompt = buildSupportPrompt(details);

  const result = await ai.models.generateContent({
    model,
    contents: prompt,
    config: { temperature: 0.3 },
  });

  // only the text is needed, not the whole SDK object
  return result.text?.trim() ?? "";
}
