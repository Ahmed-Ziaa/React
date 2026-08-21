import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  // Check if user is already logged in
  useEffect(() => {
    const user = localStorage.getItem("user");

    if (user) {
      navigate("/");
    }
  }, [navigate]);

  const loginUser = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:4000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      console.log("Login response:", data);

      if (response.ok) {
        // Save token
        localStorage.setItem("token", data.token);

        // Save user
        localStorage.setItem(
          "user",
          JSON.stringify(data.user)
        );

        alert("Login Successfully!");

        setEmail("");
        setPassword("");

        // Go to home
        navigate("/");
      } else {
        alert(data.message || "Login failed");
      }

    } catch (error) {
      console.error("Login Error:", error);
      alert("Server error. Please try again.");
    }
  };

  return (
    <div className="login-wrapper">

      <div className="login-card">

        <h2>Welcome Back 👋</h2>

        <p>Login to continue shopping</p>

        <form onSubmit={loginUser}>

          <input
            type="email"
            placeholder="Email Address"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">
            Login
          </button>

        </form>

        <p className="switch">
          Don’t have account?
          <Link to="/register"> Register</Link>
        </p>

        <Link to="/" className="back">
          ← Back to Home
        </Link>

      </div>

    </div>
  );
}