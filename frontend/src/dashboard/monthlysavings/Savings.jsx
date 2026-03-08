import "./Savings.css"
import { useEffect } from "react";
import useGoalPlan from "../../hooks/useGoalPlan";

/*
   ========================
	 Monthly Savings Card
   ======================== 
*/

function MonthlySavings() {


	const { plan, fetchMyPlan } = useGoalPlan();

	useEffect(() => {
		fetchMyPlan();
	}, [fetchMyPlan]);


	// Difference in dollars
	const now = new Date();

	// Difference percentage
	const month = now.toLocaleString("en-US", { month: "long" });
	const target = plan?.targetSavingsMonthly ?? 0;

	return (
		<div className="savings-card">
			<p className="card-title">
				<b>Monthly Savings</b>
			</p>

			<p className="card-text">
				{month} Target

			</p>

			<p className="balance-text">
				${target.toLocaleString()}
			</p>

			<p className="savings-text">
				Your savings goal for this month
			</p>


		</div>
	);
}

export default MonthlySavings;
