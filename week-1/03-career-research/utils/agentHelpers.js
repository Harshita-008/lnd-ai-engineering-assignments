// helpers to read the messages that come back from agent.invoke()

// last AI message = the final answer
export function getFinalText(messages) {
  const lastAiMessage = messages.filter((msg) => msg.type === "ai").at(-1);
  return lastAiMessage?.text?.trim() ?? "";
}

// urls that tavily actually returned in this run
export function getSearchUrls(messages) {
  const urls = [];
  for (const msg of messages) {
    if (msg.type !== "tool" || msg.name !== "tavily_search") continue;
    try {
      const data = JSON.parse(msg.content);
      for (const result of data.results ?? []) urls.push(result.url);
    } catch {
      // not json, nothing to read
    }
  }
  return urls;
}

// true if at least one tavily search returned real results
export function searchWorked(messages) {
  return getSearchUrls(messages).length > 0;
}

// print every tool call and result in the terminal (only for us, not sent to client)
export function logToolCalls(messages) {
  for (const msg of messages) {
    if (msg.type === "ai" && msg.tool_calls?.length) {
      for (const call of msg.tool_calls) {
        console.log(`[tool call] ${call.name} ->`, JSON.stringify(call.args));
      }
    }
    if (msg.type === "tool") {
      const urls = getSearchUrls([msg]);
      if (urls.length) {
        console.log(`[tool result] ${msg.name}: ${urls.length} results`);
        urls.forEach((url) => console.log(`   - ${url}`));
      } else {
        // tavily returns {"error": ...} when the search fails
        const failed = msg.status === "error" || String(msg.content).startsWith('{"error"');
        const preview = String(msg.content).slice(0, 150).replace(/\s+/g, " ");
        console.log(`[tool result] ${msg.name} (${failed ? "failed" : "success"}): ${preview}`);
      }
    }
  }
}

// checks that every link in the answer really came from the search results
export function checkSourceLinks(answer, searchUrls) {
  const linksInAnswer = answer.match(/https?:\/\/[^\s)\]>"]+/g) ?? [];
  const unknown = linksInAnswer.filter((link) => !searchUrls.includes(link));
  console.log(`[source check] ${linksInAnswer.length - unknown.length}/${linksInAnswer.length} links in the answer came from search results`);
  return unknown;
}
