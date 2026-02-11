import { FaBell, FaCog } from "react-icons/fa";
import "./topbar.css";

function Topbar() {
  return (
    <div className="topbar">
      {/* <input className="search" placeholder="Search..." /> */}

      <div className="top-icons">
{/*         /<FaBell />
        <FaCog /> */}
        <img
          src="/assets/profile.png"
          alt="profile"
          className="avatar"
        />
      </div>
    </div>
  );
}

export default Topbar;
