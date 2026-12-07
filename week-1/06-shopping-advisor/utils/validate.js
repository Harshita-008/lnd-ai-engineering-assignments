// returns an error message, or null if the prompt is fine
export function validatePrompt(body) {
  const { prompt } = body ?? {};

  if (typeof prompt !== "string" || prompt.trim() === "") {
    return "prompt must be a non-empty string";
  }
  if (prompt.length > 1000) {
    return "prompt is too long (max 1000 characters)";
  }

  return null;
}
