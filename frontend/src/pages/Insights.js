import React from "react";
import "./Insights.css";

const Insights = () => {

  const data = JSON.parse(localStorage.getItem("aiData"));
  const user = JSON.parse(localStorage.getItem("lastAssessment"));

  // ✅ If no data
  if (!data || !user) {
    return (
      <h2 className="no-data">
        ⚠️ To view insights, please complete the assessment first.
      </h2>
    );
  }

  // ✅ Safe value handler (fix null issue)
  const safe = (val) => {
    return val === undefined || val === null || val === "" ? 0 : Number(val);
  };

  // ✅ Dynamic status logic (improved realism)
  const getStatus = (value, type) => {
    value = Number(value) || 0;

    if (type === "screen") return value <= 4 ? "good" : value <= 7 ? "warn" : "risk";
    if (type === "social") return value <= 2 ? "good" : value <= 5 ? "warn" : "risk";
    if (type === "gaming") return value <= 1 ? "good" : value <= 4 ? "warn" : "risk";
    if (type === "sleep") return value >= 7 ? "good" : value >= 5 ? "warn" : "risk";
    if (type === "notifications") return value <= 50 ? "good" : value <= 120 ? "warn" : "risk";

    return "good";
  };

  // ✅ Styles
  const styleMap = {
    good: { color: "#00f5d4", fontWeight: "600" },
    warn: { color: "#f9c74f", fontWeight: "600" },
    risk: { color: "#f94144", fontWeight: "600" }
  };

  const iconMap = {
    good: "🟢",
    warn: "🟡",
    risk: "🔴"
  };

  // ✅ Data rows
  const rows = [
    ["Screen", safe(user.daily_screen_time_hours), "2-4 hrs", "screen"],
    ["Social", safe(user.social_media_hours), "<2 hrs", "social"],
    ["Gaming", safe(user.gaming_hours), "<1 hr", "gaming"],
    ["Sleep", safe(user.sleep_hours), "7-8 hrs", "sleep"],
    ["Notifications", safe(user.notifications_per_day), "<50", "notifications"]
  ];

  return (
    <div className="insights-page">

      <h1>🧠 AI Analysis Report</h1>

      <div className="insights-container">

        {/* LEFT PANEL */}
        <div className="left-panel">

          <h3>📊 Your vs Standard</h3>

          <table>
            <thead>
              <tr>
                <th>Factor</th>
                <th>You</th>
                <th>Standard</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {rows.map(([name, val, std, type], i) => {
                const status = getStatus(val, type);

                return (
                  <tr key={i}>
                    <td>{name}</td>
                    <td>{val}</td>
                    <td>{std}</td>
                    <td style={styleMap[status]}>
                      {iconMap[status]} {status.toUpperCase()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

        </div>

        {/* RIGHT PANEL */}
        <div className="right-panel">

          {/* RISK CARD */}
          <div className="card">
            <h2
              style={{
                color:
                  data.level === "High"
                    ? "#f94144"
                    : data.level === "Medium"
                    ? "#f9c74f"
                    : "#00f5d4"
              }}
            >
              {data.level} Risk
            </h2>

            <p>Confidence: {(data.confidence * 100).toFixed(1)}%</p>
            <p>User Type: {data.type}</p>
          </div>

          {/* RECOMMENDATIONS */}
          <div className="card">
            <h3>💡 Recommendations</h3>

            <ul>
              {data.suggestions && data.suggestions.length > 0 ? (
                data.suggestions.map((s, i) => (
                  <li key={i}>✅ {s}</li>
                ))
              ) : (
                <li>👍 Your usage looks balanced. Maintain it!</li>
              )}
            </ul>
          </div>

          {/* INTERPRETATION */}
          <div className="card">
            <h3>📖 Interpretation</h3>

            <p>
              This report analyzes your digital behavior including screen time,
              social media usage, gaming habits, sleep cycle, and notifications.
            </p>

            <p>
              Higher screen exposure, low sleep, and frequent interruptions
              indicate increased digital dependency risk.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Insights;