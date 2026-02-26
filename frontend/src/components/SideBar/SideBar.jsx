import { FaHome, FaListAlt, FaCog, FaMoneyCheckAlt } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import logo from "../../assets/wallet-1.png";

import "./sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="logo">
        <img src={logo} alt="logo" width="60" />
      </div>

      <NavLink to="/dashboard" end className="menu-item">
        <FaHome className="icon" />
        <span className="text">Dashboard</span>
      </NavLink>

      <NavLink to="./transactions" className="menu-item">
        <FaListAlt className="icon" />
        <span className="text">Transaction</span>
      </NavLink>

      <NavLink to="./Profile" className="menu-item">
        <FaCog className="icon" />
        <span className="text">Profile</span>
      </NavLink>

      <NavLink to="./card" className="menu-item">
        <FaMoneyCheckAlt className="icon" />
        <span className="text">Add Card</span>
      </NavLink>
      <NavLink to="./ConnectBank" className="menu-item">
        <FaMoneyCheckAlt className="icon" />
        <span className="text">Connect Bank</span>
      </NavLink>
      <NavLink to="./USergoals" className="menu-item">
        <FaMoneyCheckAlt className="icon" />
        <span className="text">USer goals</span>
      </NavLink>
      <NavLink to="./ai" className="menu-item">
        <FaMoneyCheckAlt className="icon" />
        <span className="text">Char with AI</span>
      </NavLink>


    </div>
  );
}

export default Sidebar;
