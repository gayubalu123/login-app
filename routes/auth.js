const express = require('express');
const router = express.Router();
const User = require('../models/User');

// ✅ REGISTER route
router.post("/register", async (req, res) => {
  try {
    console.log("📩 Incoming data:", req.body);

    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "All fields are required!" });
    }

    // Optional: check if user already exists
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists!" });
    }

    const user = new User({ username, password });
    await user.save();

    res.json({ message: "✅ Registered successfully!" });
  } catch (err) {
    console.error("❌ Error registering user:", err);
    res.status(500).json({ message: "Error registering user", error: err.message });
  }
});

// ✅ LOGIN route
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "Please fill all fields" });
    }

    const user = await User.findOne({ username, password });
    if (!user) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    res.json({ message: "✅ Login successful!" });
  } catch (err) {
    console.error("❌ Error logging in:", err);
    res.status(500).json({ message: "Error logging in", error: err.message });
  }
});

module.exports = router;

