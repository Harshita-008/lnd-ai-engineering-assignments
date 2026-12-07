import { allowedTones } from "../data/policies.js";

function isFilledString(value) {
  return typeof value === "string" && value.trim() !== "";
}

// returns an error message, or null if the body is fine
export function validateSupportRequest(body) {
  const { customerName, complaint, tone } = body ?? {};

  if (!isFilledString(customerName)) {
    return "customerName must be a non-empty string";
  }
  if (customerName.trim().length > 100) {
    return "customerName is too long (max 100 characters)";
  }
  if (!isFilledString(complaint)) {
    return "complaint must be a non-empty string";
  }
  if (complaint.trim().length > 2000) {
    return "complaint is too long (max 2000 characters)";
  }
  if (typeof tone !== "string" || !allowedTones.includes(tone.trim().toLowerCase())) {
    return `tone must be one of: ${allowedTones.join(", ")}`;
  }

  return null;
}
