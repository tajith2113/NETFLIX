
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    // Demo registration only. Do not store real passwords here.
    localStorage.setItem("netflixUser", email);

    alert("Registration successful!");
    navigate("/");
  };

  return (
    <div className="auth-page">

      <div className="auth-header">
        <Link to="/" className="auth-logo">
          NETFLIX
        </Link>
      </div>

      <div className="auth-container">

        <form className="auth-form" onSubmit={handleSignup}>

          <h1>Create Account</h1>

          {error && <p className="auth-error">{error}</p>}

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password (minimum 6 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <button type="submit" className="auth-submit">
            Sign Up
          </button>

          <p className="auth-footer">
            Already have an account?
            <Link to="/login"> Sign In.</Link>
          </p>

          <p className="auth-note">
            This is a demonstration registration page.
            It does not create a real Netflix account.
          </p>

        </form>

      </div>

    </div>
  );
}

export default Signup;
