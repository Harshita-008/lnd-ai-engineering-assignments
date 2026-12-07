import { careerAgent } from "../agent/careerAgent.js";
import { buildCareerMessage } from "../prompts/careerPrompt.js";
import { getFinalText, logToolCalls, searchWorked, getSearchUrls, checkSourceLinks } from "../utils/agentHelpers.js";

export async function analyzeCareer(profile) {
  console.log(`\n--- Agent run for "${profile.targetRole}" (${profile.location}) ---`);

  const result = await careerAgent.invoke({
    messages: [{ role: "user", content: buildCareerMessage(profile) }],
  });

  logToolCalls(result.messages);

  const text = getFinalText(result.messages);
  const unknownLinks = checkSourceLinks(text, getSearchUrls(result.messages));
  if (unknownLinks.length) {
    console.log("[source check] links not from search:", unknownLinks);
  }

  return { text, searched: searchWorked(result.messages) };
}
