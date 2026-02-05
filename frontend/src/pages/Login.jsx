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
      <div className="auth-left">
        <Link to="/Dashboard" className="home-icon">
          <FaHome size={32} />
        </Link>
        <div className="logo-box">
          <h1>Manage Wallet</h1>
          <Link to="/">
            <img src={logo} alt="logo" width="250" style={{ cursor: "pointer" }} />
          </Link>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form">
          <h2>Login</h2>

          <input type="text" placeholder="Username or Email" />
          <input type="password" placeholder="Password" />

          <button className="main-login-btn" onClick={handleLogin}>Login</button>

          <button className="google-btn main-login-btn">Continue with Google</button>
          <p className="signup-text">
            Don't have an account? <Link to="/register">Sign Up</Link>
            </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
