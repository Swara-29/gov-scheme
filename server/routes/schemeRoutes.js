import express from "express";
import { schemes, checkAllSchemes, filterSchemes } from "../data/schemes.js";
import { incrementSearch, getStats, getPopularScheme } from "../data/statsStore.js";

const router = express.Router();

router.get("/", (req, res) => {
  const { q, state, category, occupation } = req.query;
  const results = filterSchemes({ q, state, category, occupation });
  res.json(results);
});

router.get("/searches", (_req, res) => {
  res.json({ count: getStats().totalSearches });
});

router.get("/popular", (_req, res) => {
  res.json({ name: getPopularScheme() });
});

router.post("/check", (req, res) => {
  const { age, income, category, occupation, state, gender } = req.body;

  const ageNum = Number(age);
  const incomeNum = Number(income);

  const missing = [];
  if (age === undefined || age === null || age === "" || Number.isNaN(ageNum)) {
    missing.push("age");
  }
  if (income === undefined || income === null || income === "" || Number.isNaN(incomeNum)) {
    missing.push("income");
  }
  if (!category) missing.push("category");
  if (!occupation) missing.push("occupation");

  if (missing.length > 0) {
    return res.status(400).json({
      error: "Missing or invalid required fields",
      fields: missing,
    });
  }

  const user = {
    age: ageNum,
    income: incomeNum,
    category,
    occupation,
    state: state || "Maharashtra",
    gender: gender || "All",
  };

  const results = checkAllSchemes(user);
  incrementSearch(results.filter((r) => r.score >= 60).map((r) => r.name));

  res.json(results);
});

router.get("/:id", (req, res) => {
  const scheme = schemes.find((s) => s.id === req.params.id);
  if (!scheme) return res.status(404).json({ error: "Scheme not found" });
  res.json(scheme);
});

export default router;
