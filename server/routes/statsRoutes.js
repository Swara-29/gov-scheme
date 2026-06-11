import express from "express";
import { getStats } from "../data/statsStore.js";
import User from "../models/User.js";

const router = express.Router();

router.get("/overview", async (_req, res) => {
  const stats = getStats();
  let totalUsers = 1284;
  try {
    totalUsers = await User.countDocuments();
  } catch {
    // Mongo unavailable — use demo count
  }
  res.json({ ...stats, totalUsers });
});

export default router;
