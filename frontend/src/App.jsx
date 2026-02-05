
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Investing from "./dasbord/investing/Investing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import SpendingInsights from "./dashboard/SpendingInsights/SpendingInsights";
import SpendingLevel from "./dashboard/spendinglevel/spendingLevel";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/" element={<Home />} />
        <Route path="/investing" element={<Investing />} />
        <Route path="/spending-insights" element={<SpendingInsights />} />
        <Route path="/spending-level" element={<SpendingLevel />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
