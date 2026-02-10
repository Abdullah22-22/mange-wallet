import { FaHome, FaWallet, FaChartBar, FaCog } from "react-icons/fa";
import logo from "@/assets/wallet-1.png";

import "./sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="logo">
        <img src={logo} alt="logo" width="60"/>
      </div>

      <div className="menu-item">
        <FaHome className="icon" />
        <span className="text">Dashboard</span>
      </div>

      <div className="menu-item">
        <FaWallet className="icon" />
        <span className="text">Wallet</span>
      </div>

      <div className="menu-item">
        <FaChartBar className="icon" />
        <span className="text">Analytics</span>
      </div>

      <div className="menu-item">
        <FaCog className="icon" />
        <span className="text">Settings</span>
      </div>
    </div>
  );
}

export default Sidebar;
