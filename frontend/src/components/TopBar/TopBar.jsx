import { FaBell, FaCog } from "react-icons/fa";
import logo from "@/assets/wallet-1.png";
import "./topbar.css";

function Topbar() {
  return (
    <div className="topbar">
      {/* <input className="search" placeholder="Search..." /> */}

      <div className="top-icons">
{/*         /<FaBell />
        <FaCog /> */}
        <img
          src={logo}
          alt="profile"
          className="avatar"
        />
      </div>
    </div>
  );
}

export default Topbar;
