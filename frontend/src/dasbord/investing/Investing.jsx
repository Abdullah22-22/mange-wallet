// Hey, please don’t mind the mess here. I’m still working on it, and ngl,
// I have zero vision for the CSS part at the moment, nor will I use normal CSS.

import React from "react";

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

function investing() {
  return (
    <>
      <title>Investing</title>
      <div className="container">
        <p className="Overviewtitle">
          <strong>overview</strong>
        </p>
        <div className="overviewcards">
          <div className="card">
            <h3>Total Net Worth</h3>
            <p>$10,000</p>

            <div>
              <h3>Earnings</h3>
              <p>$2,000</p>
            </div>
            <div>
              <h3>Losses</h3>
              <p>$500</p>
            </div>
          </div>
        </div>
      </div>
      <div className="Portfolio">
        <p>
          <strong>Portfolio</strong>
        </p>
      </div>
      {/* This will show the client what they are holding and what they have invested in, with charts too */}
    </>
  );
}

export default investing;
