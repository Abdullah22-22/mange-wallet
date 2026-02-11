import Sidebar from "../../components/SideBar/SideBar";
import Topbar from "../../components/TopBar/TopBar";
import Content from "../../components/Content/Content";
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
