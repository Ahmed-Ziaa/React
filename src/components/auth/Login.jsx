import React, { useState } from "react";
// import { Link } from "react-router-dom";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"))

  if (user) {
    return navigate("/home");
  }

  const loginUser = async (e) => {
    e.preventDefault();

    const user = {
      email,
      password,
    };

    const response = await fetch("http://localhost:4000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    });

    const data = await response.json();

    if (response.ok) {
      alert("Login Successfully!");

      setEmail("");
      setPassword("");
      navigate("/Cart");
    }
    console.log(data);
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