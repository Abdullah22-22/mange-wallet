import SpendingComparison from "./dasbord/spendingComparison/SpendingComparison";
import SpendingLevel from "./dasbord/spendinglevel/spendingLevel";
import SpendingInsights from "./dasbord/SpendingInsights/SpendingInsights"
import spending from "./data/spending.json";

function App() {
  return (
    <div>
      <SpendingComparison data={spending} />
      <SpendingLevel data={spending} />
      < SpendingInsights data= {spending} />
    </div>
  );
}

export default App;
