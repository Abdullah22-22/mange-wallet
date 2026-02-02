import Sidebar from "../components/SideBar";
import Topbar from "../components/TopBar";
import Content from "../components/Content";
import "./dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">
      <Sidebar />
      <div className="main">
        <Topbar />
        <Content />
      </div>
    </div>
  );
}

export default Dashboard;
