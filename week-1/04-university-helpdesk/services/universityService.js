import { universityInformation } from "../data/universityData.js";

// "  Library   Hours " -> "library hours"
function normalize(text) {
  return text.trim().toLowerCase().replace(/\s+/g, " ");
}

export function getAvailableTopics() {
  return universityInformation.map((item) => item.topic);
}

// plain JS lookup, no AI here
export function getUniversityInformation(topic) {
  const searchTopic = normalize(topic);
  const singular = searchTopic.replace(/s$/, ""); // "exams" -> "exam"

  // exact match first, then allow things like "library timings" or "exams"
  const match =
    universityInformation.find((item) => item.topic === searchTopic) ||
    universityInformation.find(
      (item) => searchTopic.includes(item.topic) || (singular.length >= 3 && item.topic.includes(singular))
    );

  if (!match) {
    return {
      found: false,
      topic: searchTopic,
      message: `No information found for "${searchTopic}". Available topics: ${getAvailableTopics().join(", ")}.`,
    };
  }

  return { found: true, topic: match.topic, information: match.information };
}
