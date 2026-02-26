import "./login-register.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import { useAuthContext } from "../../context/AuthContext";
import logo from "@/assets/wallet-1.png";


function Register() {
  const { register, login, loading } = useAuthContext();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  return (
    <div className="auth-container">
      <div className="auth-left">
        <div className="logo-box">
          <h1>Manage Wallet</h1>
          <Link to="/">
            <img src={logo} alt="logo" width="250" style={{ cursor: "pointer" }} />
          </Link>
        </div>
      </div>

      <div className="auth-right">
        <Link to="/" className="home-icon">
          <FaHome size={32} />
        </Link>
        <div className="auth-form">
          <div className="mobile-logo">
            <img src={logo} alt="logo" width="120" />
          </div>
          <h2>Sign Up</h2>

          <input
            type="text"
            placeholder="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="text"
            placeholder="Username"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <button
            type="button"
            className="main-login-btn"
            disabled={loading}
            onClick={async () => {
              if (!firstName || !lastName || !email || !password) return;
              if (password !== confirmPassword) return;
              const payload = {
                name: `${firstName} ${lastName}`.trim(),
                email: email.trim(),
                password,
              };
              try {
                await register(payload);     
                await login({ email: payload.email, password: payload.password }); 
                navigate("/dashboard");      
              } catch (e) {
                console.log("AUTH ERROR:", e?.response?.data || e.message);
              }
            }}
          >
            Register
          </button>

          <button className="google-btn main-login-btn">Continue with Google</button>
          <p style={{ marginTop: "12px", textAlign: "center" }}>Already have an account? <Link to="/">Login</Link></p>
        </div>
      </div>
    </div>
  );
}

export default Register;
