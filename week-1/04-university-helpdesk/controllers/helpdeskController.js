import { validatePrompt } from "../utils/validate.js";
import { askHelpdesk } from "../services/helpdeskService.js";

export async function chat(req, res) {
  const error = validatePrompt(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  try {
    const answer = await askHelpdesk(req.body.prompt.trim());

    if (!answer) {
      return res.status(502).json({ error: "AI service returned an empty answer" });
    }

    return res.status(200).json({ response: answer });
  } catch (err) {
    console.error("Agent call failed:", err.message);
    return res.status(502).json({ error: "AI service failed" });
  }
}
