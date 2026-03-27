import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
  res.json({ message: "Analytics working" });
});

export default router;
