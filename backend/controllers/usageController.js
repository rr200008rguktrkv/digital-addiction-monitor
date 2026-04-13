// backend/controllers/usageController.js

const Usage = require("../models/Usage");
const { exec } = require("child_process");
const path = require("path");

const saveUsage = async (req, res) => {
  try {
    console.log("Usage API HIT");
    console.log("Received data usage:", req.body);

    let data = req.body;

    // ✅ Convert types
    data.age = Number(data.age);
    data.daily_screen_time_hours = Number(data.daily_screen_time_hours);
    data.social_media_hours = Number(data.social_media_hours);
    data.gaming_hours = Number(data.gaming_hours);
    data.work_study_hours = Number(data.work_study_hours);
    data.sleep_hours = Number(data.sleep_hours);
    data.notifications_per_day = Number(data.notifications_per_day);
    data.app_opens_per_day = Number(data.app_opens_per_day);
    data.weekend_screen_time = Number(data.weekend_screen_time);
    //data.stress_level = Number(data.stress_level);

    // ✅ Convert categorical
    data.gender = data.gender === "Male" ? 0 : 1;
    data.academic_work_impact =
      data.academic_work_impact === "Yes" ? 1 : 0;

    // ✅ Python script path
    const scriptPath = path.join(__dirname, "../../ai_engine/predict.py");

    exec(
      `python3 ${scriptPath} '${JSON.stringify(data)}'`,
      (error, stdout, stderr) => {
        if (error) {
          console.error("Python Error:", error);
          console.error("Stderr:", stderr);
          return res.status(500).json({ error: "AI script failed" });
        }

        try {
          const result = JSON.parse(stdout);

          // ✅ Save full data (optional)
          const newUsage = new Usage({
            userId: req.body.userId,
            screen_time: data.daily_screen_time_hours,
            social_media:data.social_media_hours,
            ...data,
            addiction_level: result.prediction === 1 ? "High" : "Low",
            probability: result.probability
          });

          newUsage.save();

          res.json({
            prediction: result.prediction,
            probability: result.probability,
            addiction_level:
              result.prediction === 1 ? "High" : "Low"
          });

        } catch (parseError) {
          console.error("JSON parse error:", parseError);
          res.status(500).json({ error: "Failed to parse AI response" });
        }
      }
    );

  } catch (err) {
    console.error("Server error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

module.exports = { saveUsage };