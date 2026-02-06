// Hey, please don’t mind the mess here. I’m still working on it, and ngl,
// I have zero vision for the CSS part at the moment, nor will I use normal CSS.

import {useState,useEffect} from "react";


// I need to have an overview of investing here later
// holdings // this will show what the client is holding in their portfolio

// charts
// total net worth  // this will be in the overview section, showing how much the client has in total
// earnings        // this will be in the portfolio section, showing how much the client earned from investments
// losses          // not sure yet
// deposits        // we aren’t sure yet
// withdrawals     // we aren’t sure yet
// goals

// Note: this information is hardcoded for now; later on, it will be fetched from the backend

function Investing() {
const [company, setCompany] = useState(null);
const [deposits, setDeposits] = useState(0);
const [earnings, setEarnings] = useState(0);
const [losses, setLosses] = useState(0);
const [holdings, setHoldings] = useState([]);
const [topCompanies, setTopCompanies] = useState([]);

useEffect(() => {
  fetch("http://localhost:3000/api/investing")
  .then((response) => response.json())
  .then((data) => {
    setCompany(data.company);
    setDeposits(data.deposits);
    setEarnings(data.earnings);
    setLosses(data.losses);
    setHoldings(data.holdings);
    setTopCompanies(data.topCompanies);
    console.log(data)
  })
  .catch((error) => console.error("Error fetching investing data:", error));
}, []);



  return (
    <div className="container">
      <div className="dashboard">

      </div>
      <div className="dashboard-right">

      </div>
      <div className="dashboard-company-list">

      </div>
      <div className="chart">
        <h2>Investing Overview</h2>
        <div className="overview-metrics">
          <div className="metric">
            <h3>Company</h3>
            <p>{company}</p>
          </div>
          <div className="metric">
            <h3>Total Deposits</h3>
            <p>${deposits}</p>
          </div>
          <div className="metric">
            <h3>Total Earnings</h3>
            <p>${earnings}</p>
          </div>
          <div className="metric">
            <h3>Total Losses</h3>
            <p>${losses}</p>
          </div>
          <div className="metric">
            <h3>Holdings</h3>
            <p>{holdings.length}</p>
          </div>
          <div className="metric">
            <h3>Top Companies</h3>
            <p>{topCompanies.length}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Investing;
