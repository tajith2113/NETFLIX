
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter email and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Demo login only: use any valid email and password.
    localStorage.setItem("netflixUser", email);

    alert("Login successful!");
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

        <form className="auth-form" onSubmit={handleLogin}>

          <h1>Sign In</h1>

          {error && <p className="auth-error">{error}</p>}

          <input
            type="email"
            placeholder="Email or mobile number"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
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
            Sign In
          </button>

          <div className="remember-row">
            <label>
              <input type="checkbox" defaultChecked />
              Remember me
            </label>

            <span>Need help?</span>
          </div>

          <p className="auth-footer">
            New to Netflix?
            <Link to="/signup"> Sign up now.</Link>
          </p>

          <p className="auth-note">
            This page is a demo Netflix Clone.
            It does not provide real Netflix account access.
          </p>

        </form>

      </div>

    </div>
  );
}

export default Login;
