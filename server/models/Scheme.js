import mongoose from "mongoose";

const schemeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  minAge: Number,
  maxAge: Number,
  incomeLimit: Number,
  category: [String],
  occupation: [String],
  states: [String],
  benefits: String,
  documents: [String],
  officialLink: String,
  embedding: [Number]
},
 { timestamps: true }
);

export default mongoose.model("Scheme", schemeSchema);
