import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import schemeRoutes from "./routes/schemeRoutes.js";
import authRoutes from "./routes/authRoutes.js";
// import adminRoutes from "./routes/adminRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import aadhaarRoutes from "./routes/aadhaar.routes.js";


// app.use("/api/schemes", schemeRoutes);


dotenv.config();

const app = express();

// Connect Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/schemes", schemeRoutes);
app.use("/api/auth", authRoutes);
// app.use("/api/admin", adminRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/aadhaar", aadhaarRoutes);



// Test Route
app.get("/", (req, res) => {
  res.send("AI Government Scheme Finder API Running 🚀");
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// console.log("KEY:", process.env.OPENAI_API_KEY);/
