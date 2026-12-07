import { createAgent } from "langchain";
import { llm } from "../config/llm.js";
import { storeTools } from "../tools/storeTools.js";
import { searchTool } from "../tools/searchTool.js";
import { SHOPPING_SYSTEM_PROMPT } from "../prompts/shoppingPrompt.js";

// custom store tools + tavily in one agent
export const shoppingAgent = createAgent({
  model: llm,
  tools: [...storeTools, searchTool],
  systemPrompt: SHOPPING_SYSTEM_PROMPT,
});
