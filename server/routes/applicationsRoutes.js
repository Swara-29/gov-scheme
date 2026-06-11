import express from "express";
import {
  addApplication,
  getApplications,
  updateApplicationStatus,
} from "../data/statsStore.js";

const router = express.Router();

router.post("/", (req, res) => {
  const { schemeId, schemeName, userId, userName, userEmail } = req.body;
  if (!schemeId || !schemeName) {
    return res.status(400).json({ error: "schemeId and schemeName are required" });
  }
  const app = addApplication({
    schemeId,
    schemeName,
    userId: userId || "guest",
    userName: userName || "Guest User",
    userEmail: userEmail || "",
  });
  res.status(201).json(app);
});

router.get("/", (req, res) => {
  const { userId } = req.query;
  res.json(getApplications(userId));
});

router.patch("/:id/status", (req, res) => {
  const { status } = req.body;
  if (!["pending", "approved", "rejected"].includes(status)) {
    return res.status(400).json({ error: "Invalid status" });
  }
  const updated = updateApplicationStatus(req.params.id, status);
  if (!updated) return res.status(404).json({ error: "Application not found" });
  res.json(updated);
});

export default router;
