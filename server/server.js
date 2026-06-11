import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import schemeRoutes from "./routes/schemeRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import aadhaarRoutes from "./routes/aadhaar.routes.js";
import applicationsRoutes from "./routes/applicationsRoutes.js";
import statsRoutes from "./routes/statsRoutes.js";
import usersRoutes from "./routes/usersRoutes.js";

dotenv.config();

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/schemes", schemeRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/stats", statsRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/aadhaar", aadhaarRoutes);
app.use("/api/applications", applicationsRoutes);

app.get("/", (_req, res) => {
  res.json({
    name: "Yojana Setu API",
    version: "2.0",
    status: "running",
  });
});

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Yojana Setu API running on port ${PORT}`);
});
