import SpendingComparison from "./dasbord/spendingComparison/SpendingComparison";
import SpendingLevel from "./dasbord/spendinglevel/spendingLevel";
import spending from "../public/data/spending.json";

function App() {
  return (
    <div>
      <SpendingComparison data={spending} />
      <SpendingLevel data={spending} />
    </div>
  );
}

export default App;
