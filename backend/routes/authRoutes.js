const express = require("express");
const router = express.Router();
const User = require("../models/User");


// 🔹 SIGNUP
router.post("/signup", async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.create({ username, password });

    res.json({
      message: "Signup successful",
      userId: user._id
    });
  } catch (error) {
    res.status(500).json({ error: "Signup failed" });
  }
});


// 🔹 LOGIN
router.post("/login", async (req, res) => {
  console.log("Backend received body:", req.body);
  try {
    let { username, password } = req.body;

    username = username.trim();
    password = password.trim();

    const user = await User.findOne({ username });
    console.log("DB user password:", user ? user.password : "No user found");
    console.log("Password from frontend:", password);

    if (!user || user.password !== password) {
      console.log("Login failed for user:", username);
      return res.status(401).json({ message: "Invalid credentials" });
    }

    res.json({ userId: user._id, username: user.username });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});
module.exports = router;