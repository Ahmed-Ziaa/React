import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Register.css";

const Register = () => {

const [fullname, setFullname] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const registerUser = async (e) => {
  e.preventDefault();

  const user = {
    fullname,
    email,
    password,
  };

  const response = await fetch("http://localhost:4000/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });

  const data = await response.json();

if (response.ok) {
  alert("Registered Successfully!");

  setFullname("");
  setEmail("");
  setPassword("");
}   

console.log(data);};
  return (
    <div className="register-wrapper">

      <div className="register-card">

        <h2>Create Account 🚀</h2>
        <p>Join and start shopping today</p>

        <form onSubmit={registerUser}>

          <input
            type="text"
            placeholder="Full Name"
            required
            value={fullname}
            onChange={(e) => setFullname(e.target.value)}
            
          />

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

export default Register
