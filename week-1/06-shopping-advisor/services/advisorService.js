import { shoppingAgent } from "../agent/shoppingAgent.js";
import { getFinalText, logToolCalls, getSearchUrls, checkSourceLinks } from "../utils/agentHelpers.js";

export async function askShoppingAdvisor(prompt) {
  console.log(`\n--- Agent run: "${prompt}" ---`);

  const result = await shoppingAgent.invoke({
    messages: [{ role: "user", content: prompt }],
  });

  logToolCalls(result.messages);

  const text = getFinalText(result.messages);

  // only check links when a web search actually happened
  const searchUrls = getSearchUrls(result.messages);
  if (searchUrls.length) {
    const unknownLinks = checkSourceLinks(text, searchUrls);
    if (unknownLinks.length) {
      console.log("[source check] links not from search:", unknownLinks);
    }
  }

  return text;
}
