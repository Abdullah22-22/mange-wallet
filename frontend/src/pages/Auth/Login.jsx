import "./login-register.css";
import { useNavigate, Link } from "react-router-dom";
import { FaHome, FaEye, FaEyeSlash } from "react-icons/fa";
import logo from "@/assets/wallet-1.png";
import { useState } from "react";
import useAuth from "../../hooks/useAuth";

function Login() {
  const navigate = useNavigate();
  const { login, loading } = useAuth();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");
    if (!identifier.trim() || !password) {
      setError("Please enter both username/email and password");
      return;
    }

    try {
      await login({ email: identifier.trim(), password });
      navigate("/dashboard");
    } catch (e) {
      setError(e?.response?.data?.message || e.message || "Login failed");
    }
  };

  return (
    <div className="auth-container">
      {/* Logo Section */}
      <div className="auth-left mobile-top">
        <Link to="/" className="home-icon">
          <FaHome size={32} />
        </Link>
        <div className="logo-box">
          <Link to="/">
            <img src={logo} alt="logo" />
          </Link>
          <h1>Manage Wallet</h1>
        </div>
      </div>

      {/* Form Section */}
      <div className="auth-right">
        <div className="auth-form">
          <div className="mobile-logo">
            <img src={logo} alt="logo" width="120" />
          </div>

          <h2>Login</h2>

          {/* Error message */}
          {error && (
            <div className="error-message">{error}</div>
          )}

          <input
            type="text"
            placeholder="Username or Email"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
          />

          <div className="password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {/* Login button */}
          <button
            type="button"
            className="main-login-btn"
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          {/* Google button */}
          <button className="google-btn main-login-btn">
            Continue with Google
          </button>

          <p className="signup-text">
            Don't have an account? <Link to="/register">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;