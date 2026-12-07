import { llm } from "../config/llm.js";
import { EVALUATOR_SYSTEM_PROMPT, buildEvaluationInput } from "../prompts/evaluatorPrompt.js";

export async function evaluateAnswer(details) {
  const messages = [
    { role: "system", content: EVALUATOR_SYSTEM_PROMPT },
    { role: "user", content: buildEvaluationInput(details) },
  ];

  // invoke returns an AIMessage, we only need its text
  const aiMessage = await llm.invoke(messages);
  return aiMessage.text?.trim() ?? "";
}
