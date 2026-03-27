import mongoose from "mongoose";

const analyticsSchema = new mongoose.Schema({
  schemeId: { type: mongoose.Schema.Types.ObjectId, ref: "Scheme" },
  searchCount: { type: Number, default: 0 },
  eligibleCount: { type: Number, default: 0 },
  state: String
});

export default mongoose.model("Analytics", analyticsSchema);
