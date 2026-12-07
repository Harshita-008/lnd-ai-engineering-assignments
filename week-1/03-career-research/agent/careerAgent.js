import { createAgent } from "langchain";
import { llm } from "../config/llm.js";
import { searchTool } from "../tools/searchTool.js";
import { getCareerSystemPrompt } from "../prompts/careerPrompt.js";

// the agent decides when to call tavily, langchain runs the tool for it
export const careerAgent = createAgent({
  model: llm,
  tools: [searchTool],
  systemPrompt: getCareerSystemPrompt(),
});
