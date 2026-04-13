import React, { useState } from "react";
import "./Login.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = ({ setIsLoggedIn }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://127.0.0.1:5000/api/auth/login",
        { username, password }
      );

      console.log("Login success:", res.data);

      localStorage.setItem("userId", res.data.userId);
      localStorage.setItem("username", res.data.username);

      setIsLoggedIn(true);
      navigate("/dashboard");

    } catch (err) {
      console.error(err);
      alert("Invalid credentials");
    }
  };

  return (
    <div className="login-page">

      {/* LEFT SIDE */}
      <div className="login-left">
        <div className="overlay">
          <h1>Digital Addiction Monitor</h1>
          <p>
            Track your digital habits, analyze behavior, and improve your lifestyle using AI insights.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="login-right">
        <div className="login-card">
          <h2>Welcome Back 👋</h2>
          <p className="subtitle">Login to continue</p>

          <input
            type="text"
            value={username}
            placeholder="Username"
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            value={password}
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="button" onClick={handleLogin}>
            Login
          </button>

          <p className="signup-text">
            Don't have an account? <span onClick={() => navigate("/signup")}>Sign up</span>
          </p>
        </div>
      </div>

    </div>
  );
};

export default Login;