import "./content.css";
import SpendingComparison from "../../dashboard/spendingComparison/SpendingComparison";
import SpendingLevel from "../../dashboard/spendinglevel/spendingLevel";
import SpendingInsights from "../../dashboard/SpendingInsights/SpendingInsights"
import spending from "../../data/spending.json";
import Savings from "../../dashboard/monthlysavings/Savings"
import TodaysSpending from "../../dashboard/todaysSpending/TodaysSpending";
import TopExpenses from "../../dashboard/TopExpenses/TopExpenses";
import SaveOnBill from "../../dashboard/SaveonBills/SaveonBills";
import InvestingBasics from "../../dashboard/InvestingBasics/InvestingBasics";

function Content() {
  return (
    <div className="content">
      <div className="box large-1"> <TodaysSpending /> </div>
      <div className="box medium-1"><SpendingLevel data={spending} /></div>

      <div className="box large-2"> <TopExpenses /></div>
      <div className="box medium-2"><SpendingComparison data={spending} /></div>

      <div className="box col-1"><Savings data= {spending}/></div>
      <div className="box col-2">< SpendingInsights data= {spending}/></div>
      <div className="box col-3"><SaveOnBill data= {spending}/></div>

      <div className="box col-4"><InvestingBasics data={spending}/></div>
      <div className="box col-5"></div>
      <div className="box col-6"></div>

    </div>
  );
}

export default Content;
