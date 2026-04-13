import React, { useState, useRef } from "react";
import "./Dashboard.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Dashboard = () => {

  const questions = [
    { key: "daily_screen_time_hours", label: "How many hours do you use your phone daily?" },
    { key: "social_media_hours", label: "How much time do you spend on social media?" },
    { key: "gaming_hours", label: "How many hours do you spend gaming?" },
    { key: "work_study_hours", label: "How many hours do you spend on work/study?" },
    { key: "sleep_hours", label: "How many hours do you sleep daily?" },
    { key: "notifications_per_day", label: "How many notifications do you receive per day?" },
    { key: "app_opens_per_day", label: "How many times do you open apps daily?" },
    { key: "weekend_screen_time", label: "What is your weekend screen time?" },
    { key: "stress_level", label: "Rate your stress level (1-10)" },
    { key: "academic_work_impact", label: "Does phone usage affect your productivity?" }
  ];

  const navigate = useNavigate();
  const aiRef = useRef(null);

  const [formData, setFormData] = useState({
    daily_screen_time_hours: { hours: "", minutes: "" },
    social_media_hours: { hours: "", minutes: "" },
    gaming_hours: { hours: "", minutes: "" },
    work_study_hours: { hours: "", minutes: "" },
    sleep_hours: { hours: "", minutes: "" },
    notifications_per_day: "",
    app_opens_per_day: "",
    weekend_screen_time: { hours: "", minutes: "" },
    academic_work_impact: "",
    stress_level: ""
  });

  const [step, setStep] = useState(0);
  const handleTimeChange = (key, field, value) => {
    if (value === "") {
      setFormData({
        ...formData,
        [key]: { ...formData[key], [field]: "" }
      });
      return;
    }
  
    const num = Number(value);
  
    if (num < 0) return;
    if (field === "minutes" && num > 59) return;
  
    setFormData({
      ...formData,
      [key]: {
        ...formData[key],
        [field]: num
      }
    });
  };
  
  const isStepValid = () => {
    const key = questions[step].key;
  
    if (key === "academic_work_impact") {
      return formData[key] === "Yes" || formData[key] === "No";
    }
  
    // For non-time fields
    if (key === "notifications_per_day" || key === "app_opens_per_day" || key === "stress_level") {
      const value = formData[key];
      return value !== "" && Number(value) >= 0;
    }
  
    const data = formData[key];
    if (!data) return false;
  
    const hours = data.hours;
  
    if (hours === "" || hours === null) return false;
    if (hours < 0) return false;
  
    return true;
  };
  
  const convertToHours = (data) => {
    const result = {};
  
    Object.keys(data).forEach((key) => {
      if (key === "academic_work_impact") {
        result[key] = data[key];
      } else if (
        key === "notifications_per_day" ||
        key === "app_opens_per_day" ||
        key === "stress_level"
      ) {
        result[key] = Number(data[key]) || 0;
      } else {
        const obj = data[key] || {};
  
        const hours = obj.hours !== "" ? Number(obj.hours) : 0;
        const minutes = obj.minutes !== "" ? Number(obj.minutes) : 0;
  
        result[key] = hours + minutes / 60;
      }
    });
  
    return result;
  };

  const [result, setResult] = useState(null);

  const handleSubmit = async () => {
    try {
      const userId = localStorage.getItem("userId");
      const converted=convertToHours(formData);
      console.log("FORM DATA:", formData);
      console.log("CONVERTED:", converted);
      const payload = {
        userId,
        age: 22,
        gender: 1,
      
        daily_screen_time_hours: converted.daily_screen_time_hours,
        social_media_hours: converted.social_media_hours,
        gaming_hours: converted.gaming_hours,
        work_study_hours: converted.work_study_hours,
        sleep_hours: converted.sleep_hours,
      
        notifications_per_day: converted.notifications_per_day,
        app_opens_per_day: converted.app_opens_per_day,
        weekend_screen_time: converted.weekend_screen_time,
      
        academic_work_impact: converted.academic_work_impact === "Yes" ? 1 : 0
      };
  
      // 🔥 ML-like logic
      /*let probability = 0.2;
  
      if (payload.daily_screen_time_hours > 8) probability += 0.3;
      if (payload.social_media_hours > 4) probability += 0.2;
      if (payload.sleep_hours < 6) probability += 0.2;
      if (payload.notifications_per_day > 100) probability += 0.1;
  
      if (probability > 1) probability = 1;
  
      const addiction_level = probability > 0.6 ? "High" : "Low";
  
      payload.probability = probability;
      payload.addiction_level = addiction_level;
      */
      const res = await axios.post("http://127.0.0.1:5000/api/usage", payload);

      // 🔥 REAL ML RESULT
      const mlResult = res.data;

      const addiction_level = mlResult.prediction === 1 ? "High" : "Low";
      const probability = mlResult.probability;

      // STORE ML RESULT
      localStorage.setItem("aiData", JSON.stringify({
        level: addiction_level,
        confidence: probability,
        type:
          payload.social_media_hours === 0
            ? "Minimal User"
            : payload.social_media_hours > payload.gaming_hours
            ? "Social Media User"
            : "Gamer",
        suggestions: generateSuggestions(payload, addiction_level)
      }));
  
      // 🔥 STORE BOTH
      localStorage.setItem("aiData", JSON.stringify({
        level: addiction_level,
        confidence: probability,
        type:
          payload.social_media_hours ===0
            ? "Social Media User"
            :payload.social_media_hours>
            payload.gaming_hours
            ? "Social Media User"
            :"Gamer",
        suggestions: [
          "Reduce screen time",
          "Improve sleep cycle",
          "Limit notifications"
        ]
      }));
  
     // localStorage.setItem("lastAssessment", JSON.stringify(payload)); // ⭐ IMPORTANT
     const cleanData = {
      daily_screen_time_hours: converted.daily_screen_time_hours,
      social_media_hours: converted.social_media_hours,
      gaming_hours: converted.gaming_hours,
      sleep_hours: converted.sleep_hours,
      notifications_per_day: converted.notifications_per_day
    };
    
    localStorage.setItem("lastAssessment", JSON.stringify(cleanData));
    //localStorage.setItem("aiData", JSON.stringify(res.data));
      navigate("/ai-analysis");
  
    } catch (err) {
      console.error(err);
      alert("Error in prediction");
    }
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false
  };
  const generateSuggestions = (data, level) => {
    const tips = [];
  
    if (data.daily_screen_time_hours > 6)
      tips.push("Reduce overall screen time");
  
    if (data.sleep_hours < 7)
      tips.push("Improve sleep cycle");
  
    if (data.notifications_per_day > 80)
      tips.push("Turn off unnecessary notifications");
  
    if (data.social_media_hours > 3)
      tips.push("Limit social media usage");
  
    if (level === "High")
      tips.push("Consider digital detox and scheduled breaks");
  
    return tips;
  };

  return (
    <div className="dashboard">

      <nav className="navbar">
        <div className="logo">📱⚠️ Digital Addiction Monitor</div>

        <div className="nav-links">
          <span onClick={() => navigate("/dashboard")}>Home</span>

          <span onClick={() => aiRef.current.scrollIntoView({ behavior: "smooth" })}>
            Assessment
          </span>

          <span onClick={() => navigate("/history")}>History</span>

          <span onClick={() => navigate("/ai-analysis")}>
            AI Analysis
          </span>

          <button className="logout-btn"
            onClick={() => {
              localStorage.clear();
              navigate("/login");
            }}>
            Logout
          </button>
        </div>
      </nav>

      <section className="hero">
        <h1>Understand Your Digital Behavior</h1>
        <p>AI-powered analysis using Machine Learning</p>
      </section>

      <section className="news">
        <h2>Digital Impact</h2>

        <div className="carousel-wrapper">
          <Slider {...settings}>
            <div className="slide">
              <img src="/images/1.jpg" alt="" />
              <div className="overlay-text">Excessive screen time affecting students

              </div>
              
            </div>
            <div className="slide">
              <img src="/images/2.jpg" alt="" />
              <div className="overlay-text">Sleep disorders linked to phone usage</div>
            </div>
            <div className="slide">
              <img src="/images/3.jpg" alt="" />
              <div className="overlay-text">Excessive screen time affecting students</div>
            </div>
            <div className="slide">
              <img src="/images/4.jpg" alt="" />
              <div className="overlay-text">Sleep disorders linked to phone usage</div>
            </div>
          </Slider>
        </div>
      </section>
      {/* 📊 GLOBAL DIGITAL ADDICTION STATS */}
<section className="stats-section">
  <h2>Global Digital Addiction Insights</h2>

  <div className="stats-grid">

    <div className="stat-card">
      <img src="/images/risk-age.jpg" alt="Risk by age" />
      <p>Risk of internet addiction by age group.<br></br>
      Internet addiction risk is highest among teenagers and young adults due to heavy social media and screen use. Children are also vulnerable through gaming habits, while adults may face overuse from work. Understanding age-wise patterns helps in better control and awareness.</p>
    </div>

    <div className="stat-card">
      <img src="/images/social-time.webp" alt="Social media usage" />
      <p>Daily time spent on social media.<br></br>
      Daily time spent on social media is steadily increasing, especially among young users. Excessive usage can impact productivity, focus, and mental well-being. Managing screen time is key to maintaining a healthy digital lifestyle.
      </p>
    </div>

    <div className="stat-card">
      <img src="/images/global-risk.webp" alt="Global risk" />
      <p>Internet addiction distribution.<br></br>
      Internet addiction rates vary across countries due to differences in digital access and lifestyle habits. Higher usage is often seen in highly connected nations with strong social media presence. Understanding global patterns helps address this growing concern effectively.
      </p>
    </div>

    <div className="stat-card">
      <img src="/images/region.webp" alt="Region stats" />
      <p>Addiction rates across regions.<br></br>
      Addiction rates vary across regions due to differences in internet access, lifestyle, and digital habits. Urban areas generally show higher dependency compared to rural regions. Awareness and digital balance play a key role in reducing the risk.
      </p>
    </div>

    <div className="stat-card">
      <img src="/images/platforms.jpg" alt="Platforms" />
      <p>Most used social media platforms.<br></br>
      Most used social media platforms vary by user preference and region, with apps like Instagram, YouTube, and Whatsapp leading globally. These platforms dominate due to short-form content and high user engagement. Their widespread use significantly contributes to daily screen time and digital dependency.
      </p>
    </div>
    <div className="stat-card">
      <img src="/images/countries.jpg" alt="Platforms" />
      <p>Global smartphone addiction rankings.<br></br>
      Most used social media platforms vary by user preference and region, with apps like Instagram, YouTube, and Whatsapp leading globally. These platforms dominate due to short-form content and high user engagement. Their widespread use significantly contributes to daily screen time and digital dependency.
     </p>
    </div>

  </div>
</section>

{/* 📰 NEWS REFERENCES */}
<section className="news-section">
  <h2>Latest Research & News</h2>

  <div className="news-cards">

    <div className="news-card">
      <h4>📱 Screen Addiction Rising</h4>
      <p >
        Studies show increasing dependency on mobile devices among youth,
        affecting sleep and productivity.
      </p>
      <b><span style={{ color: "rgb(255,255,255)" }}>Source: WHO Report</span></b>
    </div>

    <div className="news-card">
      <h4>😴 Sleep Disorders Linked</h4>
      <p>
        Late-night phone usage is directly linked to reduced sleep quality.
      </p>
      <span><b>Source: Harvard Medical Study</b></span>
    </div>

    <div className="news-card">
      <h4>📊 Social Media Overuse</h4>
      <p>
        Users spending more than 4 hours daily show higher addiction risk.
      </p>
      <span><b>Source: Global Digital Report</b></span>
    </div>

  </div>
</section>

<section className="ai" ref={aiRef}>
        <div className="ai-box">
          <h2>AI Assessment</h2>
          <div className="progress">
           Step {step + 1} of {questions.length}
           </div>
          <div className="question-box">
            <h3>{questions[step].label}</h3>

            {questions[step].key !== "academic_work_impact" ? (
              questions[step].key === "notifications_per_day" ||
              questions[step].key === "app_opens_per_day" ||
              questions[step].key === "stress_level" ? (
                <div classname="input-group">
                   <input
                  type="number"
                  min="0"
                  value={formData[questions[step].key] || ""}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val === "" || Number(val) >= 0) {
                      setFormData({
                        ...formData,
                        [questions[step].key]: val
                      });
                    }
                  }}
                />

                </div>
               
              ) : (
                <div className="input-group">
                  <div className="time-input">
                  <input
                    type="number"
                    placeholder="Hours"
                    min="0"
                    value={formData[questions[step].key]?.hours || ""}
                    onChange={(e) =>
                      handleTimeChange(questions[step].key, "hours", e.target.value)
                    }
                  />
                  <input
                    type="number"
                    placeholder="Minutes"
                    min="0"
                    max="59"
                    value={formData[questions[step].key]?.minutes || ""}
                    onChange={(e) =>
                      handleTimeChange(questions[step].key, "minutes", e.target.value)
                    }
                  />
                </div>

                </div>
                
              )
            ) : (
              <div className="input-group">
                <select
                value={formData.academic_work_impact || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    academic_work_impact: e.target.value
                  })
                }>
                <option value="">Select</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>

              </div>
              
            )}
          </div>

          {!isStepValid() && (
            <p className="error">Please enter valid positive values</p>
          )}

          <div className="step-buttons">
            {step > 0 && <button onClick={() => setStep(step - 1)}>Back</button>}

            {step < questions.length - 1 ? (
              <button onClick={() => setStep(step + 1)} disabled={!isStepValid()}>
                Next
              </button>
            ) : (
              <button onClick={handleSubmit} disabled={!isStepValid()}>
                Analyze
              </button>
            )}
          </div>

        </div>
      </section>

    </div>
  );
};

export default Dashboard;