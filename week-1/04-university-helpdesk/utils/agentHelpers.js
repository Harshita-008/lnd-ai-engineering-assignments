// helpers to read the messages that come back from agent.invoke()

// last AI message = the final answer
export function getFinalText(messages) {
  const lastAiMessage = messages.filter((msg) => msg.type === "ai").at(-1);
  return lastAiMessage?.text?.trim() ?? "";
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
      const preview = String(msg.content).slice(0, 150).replace(/\s+/g, " ");
      const label = msg.status === "error" ? "failed" : "success";
      console.log(`[tool result] ${msg.name} (${label}): ${preview}`);
    }
  }
}
