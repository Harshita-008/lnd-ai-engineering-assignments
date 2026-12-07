import { validateCareerRequest } from "../utils/validate.js";
import { analyzeCareer } from "../services/careerService.js";

export async function analyze(req, res) {
  const error = validateCareerRequest(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  const profile = {
    targetRole: req.body.targetRole.trim(),
    currentSkills: req.body.currentSkills.map((skill) => skill.trim()),
    experienceLevel: req.body.experienceLevel.trim(),
    location: req.body.location.trim(),
    weeksAvailable: req.body.weeksAvailable ?? 4,
  };

  try {
    const { text, searched } = await analyzeCareer(profile);

    // no real search results = no evidence, so we don't return made up market claims
    if (!searched) {
      return res.status(502).json({
        error: "Web search failed, so current job requirements could not be researched. Please try again later.",
      });
    }

    if (!text) {
      return res.status(502).json({ error: "AI service returned an empty answer" });
    }

    return res.status(200).json({ response: text });
  } catch (err) {
    console.error("Agent call failed:", err.message);
    return res.status(502).json({ error: "AI service failed" });
  }
}
