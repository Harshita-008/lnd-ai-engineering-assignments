import { createAgent } from "langchain";
import { llm } from "../config/llm.js";
import { expenseTools } from "../tools/expenseTools.js";
import { EXPENSE_SYSTEM_PROMPT } from "../prompts/expensePrompt.js";

// all tools are registered with one agent
export const expenseAgent = createAgent({
  model: llm,
  tools: expenseTools,
  systemPrompt: EXPENSE_SYSTEM_PROMPT,
});
