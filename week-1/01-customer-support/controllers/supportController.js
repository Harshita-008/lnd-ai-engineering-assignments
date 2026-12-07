import { validateSupportRequest } from "../utils/validate.js";
import { generateSupportReply } from "../services/supportService.js";

export async function createReply(req, res) {
  // validate first so a bad request never reaches the model
  const error = validateSupportRequest(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  const customerName = req.body.customerName.trim();
  const complaint = req.body.complaint.trim();
  const tone = req.body.tone.trim().toLowerCase();

  try {
    const reply = await generateSupportReply({ customerName, complaint, tone });

    if (!reply) {
      return res.status(502).json({ error: "AI service returned an empty reply" });
    }

    return res.status(200).json({ response: reply });
  } catch (err) {
    console.error("Gemini call failed:", err.message);
    return res.status(502).json({ error: "AI service failed" });
  }
}
