import React from "react";
import { Link } from "react-router-dom";
import "./Register.css";

export default function Register() {
  return (
    <div className="register-wrapper">

      <div className="register-card">

        <h2>Create Account 🚀</h2>
        <p>Join and start shopping today</p>

        <form>

          <input
            type="text"
            placeholder="Full Name"
          />

          <input
            type="email"
            placeholder="Email Address"
          />

          <input
            type="password"
            placeholder="Password"
          />

          <button type="button">
            Register
          </button>

        </form>

        <p className="switch">
          Already have account?
          <Link to="/login"> Login</Link>
        </p>

        <Link to="/" className="back">
          ← Back to Home
        </Link>

      </div>

    </div>
  );
}