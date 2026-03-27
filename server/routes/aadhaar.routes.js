import express from "express";
import { simulateAadhaar } from "../controllers/aadhaar.controller.js";

const router = express.Router();

router.post("/simulate", simulateAadhaar);

export default router;
