import { Routes, Route } from "react-router-dom";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import Dashboard from "./pages/Dashboard/Dashboard";
import Transactions from "./pages/Transactions/Transactions";
import Profile from "./pages/User//Profile/Profile";
import Content from "./components/Content/Content";
import AddMockCard from "./pages/AddCard/AddMockCard"
import ConnectBank from "./pages/ConnectBank/ConnectBank";
import GoalPlan from "./pages/User/GoalPlan/GoalPlan";
import ChatAi from "./pages/AI/ChatAi";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/dashboard" element={<Dashboard />}>
        <Route index element={<Content />} />
        <Route path="transactions" element={<Transactions />} />
        <Route path="Profile" element={<Profile />} />
        <Route path="card" element={<AddMockCard />} />
        <Route path="ConnectBank" element={<ConnectBank />} />
        <Route path="USergoals" element={<GoalPlan />} />
        <Route path="ai" element={<ChatAi />} />
      </Route>
    </Routes>
  );
}

export default App;
