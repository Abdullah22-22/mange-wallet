import React  from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router";
import Home from "./pages/Home";
import Investing from "./dasbord/investing/Investing";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/investing" element={<Investing />} />
      </Routes>
    </Router>
  );
}

export default App;