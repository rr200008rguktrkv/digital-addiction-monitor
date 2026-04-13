const express = require("express");
const router = express.Router();

const { saveUsage } = require("../controllers/usageController");
const Usage = require("../models/Usage");

// ✅ POST (for AI + save)
router.post("/", saveUsage);

// ✅ GET history
router.get("/:userId", async (req, res) => {
  try {
    const history = await Usage.find({ userId: req.params.userId })
      .sort({ createdAt: -1 });

    res.json(history);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch history" });
  }
});
module.exports = router;