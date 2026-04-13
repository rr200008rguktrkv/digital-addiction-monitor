import React, { useEffect, useState } from "react";
import axios from "axios";
import "./History.css";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const History = () => {
  const [data, setData] = useState([]);

  // 🔥 FETCH DATA
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const userId = localStorage.getItem("userId");

        if (!userId) {
          console.error("User not logged in");
          return;
        }

        const res = await axios.get(
          `http://127.0.0.1:5000/api/usage/${userId}`
        );

        // ✅ SORT ASCENDING (OLD → NEW)
        const sortedData = res.data.sort(
          (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
        );

        setData(sortedData);
      } catch (err) {
        console.error("Error fetching history:", err);
      }
    };

    fetchHistory();
  }, []);

  // 🔥 INSIGHTS
  const getInsights = () => {
    if (data.length === 0) return null;

    const latest = data[data.length - 1];
    const previous = data[data.length - 2];

    let trend = "Stable ➖";

    if (previous) {
      if (latest.daily_screen_time_hours > previous.daily_screen_time_hours)
        trend = "Increasing 📈";
      else if (latest.daily_screen_time_hours < previous.daily_screen_time_hours)
        trend = "Decreasing 📉";
    }

    const avgScreen =
      data.reduce((sum, d) => sum + (d.daily_screen_time_hours || 0), 0) /
      data.length;

    const avgProb =
      data.reduce((sum, d) => sum + (d.probability || 0), 0) /
      data.length;

    return {
      trend,
      avgScreen: avgScreen.toFixed(1),
      avgProb: (avgProb * 100).toFixed(1),
    };
  };

  const insights = getInsights();

  // 🔥 GRAPH DATA (START FROM ORIGIN)
  const chartData = [
    { name: "Start", probability: 0 },
    ...data.map((item, index) => ({
      name: `Day ${index + 1}`,
      probability: (item.probability || 0) * 100,
    })),
  ];

  return (
    <div className="history">

      <h2>Digital Behavior Analytics</h2>

      {/* 🔥 INSIGHTS */}
      {insights && (
        <div className="insights-container">
          <div className="insight-card">
            <p>Trend</p>
            <h3>{insights.trend}</h3>
          </div>

          <div className="insight-card">
            <p>Avg Screen Time</p>
            <h3>{insights.avgScreen} hrs</h3>
          </div>

          <div className="insight-card">
            <p>Avg Risk</p>
            <h3>{insights.avgProb}%</h3>
          </div>
        </div>
      )}

      {/* 📊 GRAPH */}
      <div className="chart-box">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Line type="monotone" dataKey="probability" stroke="#00f5d4" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* 🔥 PROFESSIONAL TABLE */}
      <div className="table-container">
        <table className="history-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Screen Time</th>
              <th>Social Media</th>
              <th>Risk</th>
              <th>Probability</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item) => (
              <tr key={item._id}>
                <td>{new Date(item.createdAt).toLocaleDateString()}</td>
                <td>{item.daily_screen_time_hours || 0} hrs</td>
                <td>{item.social_media_hours || 0} hrs</td>
                <td className={item.addiction_level === "High" ? "high" : "low"}>
                  {item.addiction_level}
                </td>
                <td>{((item.probability || 0) * 100).toFixed(1)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default History;