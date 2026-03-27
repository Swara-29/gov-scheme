import express from "express";
import Scheme from "../models/Scheme.js";
import { checkEligibility  } from "../services/eligibilityService.js";
import { generatePDF } from "../services/pdfService.js";

// import express from "express";
const router = express.Router();

// router.post("/check", checkEligibility);

const schemes = [
  {
    name: "PM Scholarship Scheme",
    minAge: 18,
    maxIncome: 800000,
    category: ["OBC", "SC", "ST"],
    occupation: ["Student"],
    documents: ["Aadhar", "Income Certificate"],
    link: "https://scholarships.gov.in",
    description: "Scholarship for students from reserved categories."
  },
  {
    name: "PM Kisan Yojana",
    minAge: 18,
    maxIncome: 500000,
    category: ["General", "OBC", "SC", "ST"],
    occupation: ["Farmer"],
    documents: ["Aadhar", "Land Record"],
    link: "https://pmkisan.gov.in",
    description: "Financial support for farmers."
  }
];

router.post("/check", (req, res) => {
  const { age, income, category, occupation } = req.body;

  const results = schemes.map((scheme) => {
    let score = 0;
    let reasons = [];

    if (age >= scheme.minAge) {
      score++;
      reasons.push("Age criteria matched");
    } else {
      reasons.push("Age does not meet requirement");
    }

    if (income <= scheme.maxIncome) {
      score++;
      reasons.push("Income criteria matched");
    } else {
      reasons.push("Income exceeds limit");
    }

    if (scheme.category.includes(category)) {
      score++;
      reasons.push("Category eligible");
    } else {
      reasons.push("Category not eligible");
    }

    if (scheme.occupation.includes(occupation)) {
      score++;
      reasons.push("Occupation matched");
    } else {
      reasons.push("Occupation not eligible");
    }

    return {
      ...scheme,
      score: Math.round((score / 4) * 100),
      explanation: reasons
    };
  });

  res.json(results);
});

export default router;
