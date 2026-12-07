function isFilledString(value) {
  return typeof value === "string" && value.trim() !== "";
}

// returns an error message, or null if the body is fine
export function validateCareerRequest(body) {
  const { targetRole, currentSkills, experienceLevel, location, weeksAvailable } = body ?? {};

  if (!isFilledString(targetRole)) return "targetRole must be a non-empty string";
  if (!isFilledString(experienceLevel)) return "experienceLevel must be a non-empty string";
  if (!isFilledString(location)) return "location must be a non-empty string";

  if (targetRole.length > 100 || experienceLevel.length > 100 || location.length > 100) {
    return "targetRole, experienceLevel and location must be under 100 characters";
  }

  // empty array is fine, it just means the student is a beginner
  if (!Array.isArray(currentSkills)) return "currentSkills must be an array of strings";
  if (currentSkills.length > 30) return "currentSkills can have at most 30 items";
  if (!currentSkills.every(isFilledString)) {
    return "every item in currentSkills must be a non-empty string";
  }

  // bonus field, optional
  if (weeksAvailable !== undefined) {
    if (!Number.isInteger(weeksAvailable) || weeksAvailable < 1 || weeksAvailable > 12) {
      return "weeksAvailable must be a whole number between 1 and 12";
    }
  }

  return null;
}
