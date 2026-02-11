import { FaHome, FaListAlt , FaCog } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import logo from "../../assets/wallet-1.png";

import "./sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="logo">
        <img src={logo} alt="logo" width="60"/>
      </div>

      <NavLink to="/dashboard" end className="menu-item">
        <FaHome className="icon" />
        <span className="text">Dashboard</span>
      </NavLink>

      <NavLink to="./transactions" className="menu-item">
        <FaListAlt  className="icon" />
        <span className="text">Transaction</span>
      </NavLink>

      <NavLink to="./settings" className="menu-item">
        <FaCog className="icon" />
        <span className="text">Settings</span>
      </NavLink>
    </div>
  );
}

export default Sidebar;
