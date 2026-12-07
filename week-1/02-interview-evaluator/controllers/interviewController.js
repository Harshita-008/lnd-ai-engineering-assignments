import { validateEvaluationRequest } from "../utils/validate.js";
import { evaluateAnswer } from "../services/evaluatorService.js";

export async function evaluate(req, res) {
  const error = validateEvaluationRequest(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  const { topic, difficulty, question, candidateAnswer, referenceAnswer } = req.body;

  try {
    const feedback = await evaluateAnswer({
      topic: topic.trim(),
      difficulty: difficulty.trim(),
      question: question.trim(),
      candidateAnswer: candidateAnswer.trim(),
      referenceAnswer: referenceAnswer?.trim(),
    });

    if (!feedback) {
      return res.status(502).json({ error: "AI service returned an empty answer" });
    }

    return res.status(200).json({ response: feedback });
  } catch (err) {
    console.error("LangChain call failed:", err.message);
    return res.status(502).json({ error: "AI service failed" });
  }
}
