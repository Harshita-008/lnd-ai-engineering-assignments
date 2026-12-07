// returns an error message, or null if the body is fine
export function validateExpenseRequest(body) {
  const { prompt, allowExpenseChanges } = body ?? {};

  if (typeof prompt !== "string" || prompt.trim() === "") {
    return "prompt must be a non-empty string";
  }
  if (prompt.length > 1000) {
    return "prompt is too long (max 1000 characters)";
  }
  // optional flag for the bonus add_expense tool
  if (allowExpenseChanges !== undefined && typeof allowExpenseChanges !== "boolean") {
    return "allowExpenseChanges must be true or false";
  }

  return null;
}
