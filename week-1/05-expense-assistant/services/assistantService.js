import { expenseAgent } from "../agent/expenseAgent.js";
import { getFinalText, logToolCalls } from "../utils/agentHelpers.js";

export async function askExpenseAssistant(prompt, allowExpenseChanges) {
  console.log(`\n--- Agent run: "${prompt}" ---`);

  const result = await expenseAgent.invoke(
    { messages: [{ role: "user", content: prompt }] },
    // permission flag goes to the tools through config, the LLM can't change it
    { configurable: { allowExpenseChanges } }
  );

  logToolCalls(result.messages);
  return getFinalText(result.messages);
}
