import { checkEligibilityRules } from "../services/eligibility.service.js";
import { getAIExplanation } from "../services/ai.service.js";

export const checkEligibility = async (req, res) => {
  try {
    const userData = req.body;

    const schemes = checkEligibilityRules(userData);

    const explanation = await getAIExplanation(userData, schemes);

    res.json({
      schemes,
      explanation,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
