const Usage = require("../models/Usage");
const { exec } = require("child_process");
const path = require("path");

const getInsights = async (req, res) => {
  try {
    const userId = req.params.userId;

    const data = await Usage.find({ userId });

    if (!data.length) {
      return res.json({ message: "No data" });
    }

    const scriptPath = path.join(__dirname, "../../ai_engine/insights.py");

    exec(
      `python3 ${scriptPath} '${JSON.stringify(data)}'`,
      (error, stdout, stderr) => {
        if (error) {
          console.error(stderr);
          return res.status(500).json({ error: "ML failed" });
        }

        res.json(JSON.parse(stdout));
      }
    );

  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

module.exports = { getInsights };