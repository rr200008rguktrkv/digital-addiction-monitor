/*import React from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home">
      <div className="overlay">
        <div className="content">
          <h1>Digital Addiction Monitor</h1>

          <p>
            An AI-powered system to detect and analyze digital addiction.
            Take control before your screen controls you.
          </p>

          <div className="actions">
            <button onClick={() => navigate("/login")}>Login</button>
            <button onClick={() => navigate("/signup")}>Sign Up</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
*/
import React from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home">

      {/* NAVBAR */}
      <nav className="home-navbar">
        <h2 className="logo">⚡ Digital Addiction Monitor</h2>
      </nav>

      {/* HERO SECTION */}
      <div className="hero-content">
        <h1>
          Understand & Control <br />
          Your Digital Life
        </h1>

        <p>
          AI-powered insights to track screen time, analyze behavior,
          and reduce digital addiction effectively.
        </p>

        <div className="hero-buttons">
          <button onClick={() => navigate("/login")}>Get Started</button>
          <button
            className="outline"
            onClick={() =>
              document.getElementById("features").scrollIntoView({behaviour:"smooth"})
            }
            >
            Learn More
          </button>
        </div>
      </div>
      <div id="features" className="features">

  <h2>Why Choose Our Platform</h2>

  <div className="features-row">

    <div className="feature">
      <div className="icon">📊</div>
      <h3>Smart Tracking</h3>
      <p>Track your daily screen usage with precision and clarity.</p>
    </div>

    <div className="feature">
      <div className="icon">🤖</div>
      <h3>AI Predictions</h3>
      <p>Understand your addiction level using machine learning.</p>
    </div>

    <div className="feature">
      <div className="icon">📈</div>
      <h3>Behavior Insights</h3>
      <p>Analyze trends and improve your digital lifestyle.</p>
    </div>

  </div>

</div>

    </div>
  );
};

export default Home;