import React, { useState } from "react";
import { Links, NavLink, useNavigate } from "react-router-dom";

import {Link} from "react-router-dom";
   
function FormValidation() {
  const [usernameError, setUsernameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const navigate = useNavigate();

  const validateUsername = (value) => {
    if (value === "") {
      setUsernameError("Username required");
    } else if (value.length < 3) {
      setUsernameError("Username must be at least 3 characters");
    } else {
      setUsernameError("");
    }
  };

  const validateEmail = (value) => {
    if (!value.includes("@")) {
      setEmailError("Invalid email");
    } else {
      setEmailError("");
    }
  };

  const validatePassword = (value) => {
    if (value === "") {
      setPasswordError("Password required");
    } else if (value.length < 6) {
      setPasswordError("Password must be at least 6 characters");
    } else {
      setPasswordError("");
    }
  };

  const handleLogin = () => {
    if (usernameError ||  emailError ||  passwordError) {
      alert("Fix validation errors");
    } else {
      alert("Login successful");
      navigate("/dashboard");
    }
  };

  return (
    <div>
      <input
        placeholder="Username"
        onChange={(e) => validateUsername(e.target.value)}
      />
      <span style={{ color: "red" }}>{usernameError}</span>

      <br />

      <input
        placeholder="Email"
        onChange={(e) => validateEmail(e.target.value)}
      />
      <span style={{ color: "red" }}>{emailError}</span>

      <br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => validatePassword(e.target.value)}
      />
      <span style={{ color: "red" }}>{passwordError}</span>

      <br />
      
       <Link to="/Register">Register</Link>

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default FormValidation;