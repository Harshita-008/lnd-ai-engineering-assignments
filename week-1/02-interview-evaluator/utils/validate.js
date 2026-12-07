const requiredFields = ["topic", "difficulty", "question", "candidateAnswer"];

function isFilledString(value) {
  return typeof value === "string" && value.trim() !== "";
}

// returns an error message, or null if the body is fine
export function validateEvaluationRequest(body) {
  const data = body ?? {};

  for (const field of requiredFields) {
    if (!isFilledString(data[field])) {
      return `${field} must be a non-empty string`;
    }
    if (data[field].length > 3000) {
      return `${field} is too long (max 3000 characters)`;
    }
  }

  // referenceAnswer is optional, but if sent it must be valid text
  if (data.referenceAnswer !== undefined) {
    if (!isFilledString(data.referenceAnswer)) {
      return "referenceAnswer must be a non-empty string when provided";
    }
    if (data.referenceAnswer.length > 3000) {
      return "referenceAnswer is too long (max 3000 characters)";
    }
  }

  return null;
}
