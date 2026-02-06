import "./Savings.css"
import savingsData from "../../data/monthlysavings.json";

/*
   ========================
     Monthly Savings Card
   ======================== 
*/

function MonthlySavings() {
	
	if(!savingsData) return null;
	const {currentMonth, lastMonth} = savingsData;
	
	// Difference in dollars
	const diff_amount = currentMonth.savings - lastMonth.savings;

	// Difference percentage
	const diff_percent = ((diff_amount / lastMonth.savings)*100).toFixed(1);
	const is_increased = diff_amount >= 0;

	return (
	    <div className="savings-card">
		<p className="card-title">
		  <b>Monthly Savings</b>
		</p>

		<p className="card-text">
		  {currentMonth.month} Savings
		</p>

		<p className="balance-text">
		  ${currentMonth.savings.toLocaleString()}
		</p>

		<p className="savings-text">
		  Savings {is_increased ? "increased" : "decreased"} by
	    	<br />
		<b>
		  {Math.abs(diff_percent)}%
		</b>{" "}
		  (${Math.abs(diff_amount).toLocaleString()})
		  compared to last month
		</p>
		// TODO add a functional meter
	    </div>
	);
}

export default MonthlySavings;
