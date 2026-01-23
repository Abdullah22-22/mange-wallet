import SpendingComparison from "./dasbord/spendingComparison/spendingComparison";
import spendingComparisonMock from "./dasbord/spendingComparison/spendingComparison.mock.json";

function App() {
  return (
    <div>
      <SpendingComparison data={spendingComparisonMock} />
    </div>
  );
}

export default App;
