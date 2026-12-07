import { createAgent } from "langchain";
import { llm } from "../config/llm.js";
import { universityInfoTool } from "../tools/universityTool.js";
import { HELPDESK_SYSTEM_PROMPT } from "../prompts/helpdeskPrompt.js";

export const helpdeskAgent = createAgent({
  model: llm,
  tools: [universityInfoTool],
  systemPrompt: HELPDESK_SYSTEM_PROMPT,
});
