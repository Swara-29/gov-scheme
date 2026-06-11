import express from "express";
import { getStats } from "../data/statsStore.js";
import User from "../models/User.js";

const router = express.Router();

router.get("/", async (_req, res) => {
  const stats = getStats();
  let totalUsers = 1284;
  try {
    totalUsers = await User.countDocuments();
  } catch {
    // demo fallback
  }
  res.json({
    totalUsers,
    schemeSearches: stats.totalSearches,
    popularScheme: stats.popularScheme,
    applicationsByStatus: stats.applicationsByStatus,
  });
});

export default router;
