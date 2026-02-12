import "./login-register.css";
import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import logo from "@/assets/wallet-1.png";


function Register() {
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

          <input type="text" placeholder="First Name" />
          <input type="text" placeholder="Last Name" />
          <input type="email" placeholder="Email" />
          <input type="text" placeholder="Username" />
          <input type="password" placeholder="Password" />
          <input type="password" placeholder="Confirm Password" />

          <button className="main-login-btn" >Register</button>

          <button className="google-btn main-login-btn">Continue with Google</button>
          <p style={{ marginTop: "12px", textAlign: "center" }}>Already have an account? <Link to="/">Login</Link></p>
        </div>
      </div>
    </div>
  );
}

export default Register;
