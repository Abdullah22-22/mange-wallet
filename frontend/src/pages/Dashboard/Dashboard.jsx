import Sidebar from "../../components/SideBar/SideBar";
import Topbar from "../../components/TopBar/TopBar";
import { Outlet } from "react-router-dom";

import "./dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">
      <Sidebar />
      <div className="main">
        <Topbar />
        <div className="content-wrapper">
        <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
