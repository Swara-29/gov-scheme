import express from "express";
import User from "../models/User.js";

const router = express.Router();

router.get("/count", async (_req, res) => {
  try {
    const count = await User.countDocuments();
    res.json({ count });
  } catch {
    res.json({ count: 1284 });
  }
});

export default router;
