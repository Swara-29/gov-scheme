import express from "express";
import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

// REGISTER
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  const userExists = await User.findOne({ email });
  if (userExists) {
    return res.status(400).json({ message: "User already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword
  });

  res.json(user);
});

// LOGIN
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  // const token = jwt.sign(
  //   { id: user._id, role: user.role },
  //   process.env.JWT_SECRET,
  //   { expiresIn: "7d" }
  // );

  res.json({
    token,
    role: user.role
  });
});

router.post("/simulate-aadhaar", (req, res) => {
  const { name, age, state, income, category } = req.body;

  const fakeAadhaar = {
    aadhaarNumber: Math.floor(100000000000 + Math.random() * 900000000000),
    name,
    age,
    state,
    income,
    category,
  };

  res.json(fakeAadhaar);
});


export default router;
