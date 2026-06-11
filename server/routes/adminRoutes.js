import express from "express";
import { schemes } from "../data/schemes.js";
import {
  getApplications,
  updateApplicationStatus,
  getPendingUsers,
  removePendingUser,
} from "../data/statsStore.js";

const router = express.Router();

router.get("/schemes", (_req, res) => {
  res.json(schemes);
});

router.post("/schemes", (req, res) => {
  const { name, description } = req.body;
  const scheme = {
    id: `custom-${Date.now()}`,
    name,
    description,
    minAge: 18,
    maxAge: 65,
    maxIncome: 500000,
    category: ["General", "OBC", "SC", "ST"],
    occupation: ["Student", "Farmer", "Worker"],
    states: ["All India"],
    gender: ["All"],
    documents: ["Aadhaar"],
    link: "#",
    benefits: [],
  };
  schemes.push(scheme);
  res.status(201).json(scheme);
});

router.get("/users/pending", (_req, res) => {
  res.json(getPendingUsers());
});

router.put("/users/approve/:id", (req, res) => {
  removePendingUser(req.params.id);
  res.json({ message: "User approved" });
});

router.put("/users/reject/:id", (req, res) => {
  removePendingUser(req.params.id);
  res.json({ message: "User rejected" });
});

router.get("/applications", (_req, res) => {
  res.json(getApplications());
});

router.patch("/applications/:id", (req, res) => {
  const { status } = req.body;
  const updated = updateApplicationStatus(req.params.id, status);
  if (!updated) return res.status(404).json({ error: "Not found" });
  res.json(updated);
});

export default router;
