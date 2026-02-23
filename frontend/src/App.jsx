import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import Dashboard from "./pages/Dashboard/Dashboard";
import Transactions from "./pages/Transactions/Transactions";
import Profile from "./pages/Profile/Profile";
import Content from "./components/Content/Content";
import AddMockCard from "./pages/AddCard/AddMockCard"
import ConnectBank from "./pages/ConnectBank/ConnectBank";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<Content />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="Profile" element={<Profile />} />
          <Route path="card" element={<AddMockCard />} />
           <Route path="ConnectBank" element={<ConnectBank />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
