import "./login-register.css";
import { useNavigate, Link  } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import logo from "@/assets/wallet-1.png";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/dashboard");
  };

  return (
    <div className="auth-container">

      {/* Logo Section */}
      <div className="auth-left mobile-top">
        <Link to="/Dashboard" className="home-icon">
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

          <input type="text" placeholder="Username or Email" />
          <input type="password" placeholder="Password" />

          <button className="main-login-btn" onClick={handleLogin}>
            Login
          </button>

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
