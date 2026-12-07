import { helpdeskAgent } from "../agent/helpdeskAgent.js";
import { getFinalText, logToolCalls } from "../utils/agentHelpers.js";

export async function askHelpdesk(prompt) {
  console.log(`\n--- Agent run: "${prompt}" ---`);

  const result = await helpdeskAgent.invoke({
    messages: [{ role: "user", content: prompt }],
  });

  logToolCalls(result.messages);
  return getFinalText(result.messages);
}
