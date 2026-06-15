import React from "react";
import { Link } from "react-router-dom";
import "./Login.css";

export default function Login() {
  return (
    <div className="login-wrapper">

      <div className="login-card">

        <h2>Welcome Back 👋</h2>
        <p>Login to continue shopping</p>

        <form>

          <input
            type="email"
            placeholder="Email Address"
          />

          <input
            type="password"
            placeholder="Password"
          />

          <button type="button">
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