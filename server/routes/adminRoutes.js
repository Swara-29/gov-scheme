// import express from "express";
// import Scheme from "../models/Scheme.js";
// // import { protect, adminOnly } from "../middleware/authMiddleware.js";

// const router = express.Router();

// // Add Scheme
// router.post("/add-scheme", protect, adminOnly, async (req, res) => {
//   const scheme = await Scheme.create(req.body);
//   res.json(scheme);
// });

// // Get All Schemes
// router.get("/all-schemes", protect, adminOnly, async (req, res) => {
//   const schemes = await Scheme.find();
//   res.json(schemes);
// });

// // Delete Scheme
// router.delete("/delete-scheme/:id", protect, adminOnly, async (req, res) => {
//   await Scheme.findByIdAndDelete(req.params.id);
//   res.json({ message: "Scheme deleted" });
// });

// export default router;
