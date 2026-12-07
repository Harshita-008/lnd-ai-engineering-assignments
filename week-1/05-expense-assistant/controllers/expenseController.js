import { validateExpenseRequest } from "../utils/validate.js";
import { askExpenseAssistant } from "../services/assistantService.js";

export async function chat(req, res) {
  const error = validateExpenseRequest(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  const prompt = req.body.prompt.trim();
  const allowExpenseChanges = req.body.allowExpenseChanges === true;

  try {
    const answer = await askExpenseAssistant(prompt, allowExpenseChanges);

    if (!answer) {
      return res.status(502).json({ error: "AI service returned an empty answer" });
    }

    return res.status(200).json({ response: answer });
  } catch (err) {
    console.error("Agent call failed:", err.message);
    return res.status(502).json({ error: "AI service failed" });
  }
}
