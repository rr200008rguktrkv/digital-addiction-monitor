const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const path = require("path");
const { exec } = require("child_process");
const Usage = require("./models/Usage");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

/* ================================
   🔥 POST: SAVE + ML PREDICTION
================================ */
app.post("/api/usage", async (req, res) => {
  console.log("API HIT");
  console.log("Incoming data", req.body);

  const input = JSON.stringify(req.body);

  exec(`python3 ../ai_engine/predict.py '${input}'`, async (error, stdout, stderr) => {
    if (error) {
      console.error("Python Error:", error);
      return res.status(500).send("Prediction Error");
    }

    try {
      const result = JSON.parse(stdout);
      const addiction_level = result.prediction === 1 ? "High" : "Low";

      // ✅ SAVE TO DB
      const newUsage = new Usage({
        ...req.body,
        prediction: result.prediction,
        probability: result.probability,
        addiction_level:addiction_level
      });

      await newUsage.save();

      // ✅ SEND RESPONSE TO FRONTEND
      res.json(result);

    } catch (e) {
      console.error("Parse Error:", stdout);
      res.status(500).send("Invalid response from ML model");
    }
  });
});


/* ================================
   🔥 GET: FETCH HISTORY (FIX)
================================ */
app.get("/api/usage/:userId", async (req, res) => {
  try {
    const data = await Usage.find({ userId: req.params.userId });

    console.log("Fetched history:", data);

    res.json(data);
  } catch (err) {
    console.error("History Fetch Error:", err);
    res.status(500).json({ error: "Failed to fetch history" });
  }
});


/* ================================
   🔥 AUTH ROUTES
================================ */
app.use("/api/auth", authRoutes);


/* ================================
   🚀 SERVER START
================================ */
app.listen(5000, () => {
  console.log("Server running on port 5000");
});