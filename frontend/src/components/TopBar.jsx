import { FaBell, FaCog } from "react-icons/fa";
import "./topbar.css";

function Topbar() {
  return (
    <div className="topbar">
      <input className="search" placeholder="Search..." />

      <div className="top-icons">
        <FaBell />
        <FaCog />
        <img
          src="https://i.pravatar.cc/40"
          alt="profile"
          className="avatar"
        />
      </div>
    </div>
  );
}

export default Topbar;
