import "./Transactions.css";
import CardDetails from "./CardDetails/CardDetails";
import TransactionsList from "./TransactionsList/TransactionsList";

function Transactions() {
  return (
    <div className="transactions">
      <div className="t-box t-box-top">
        <CardDetails />
      </div>

      <div className="t-box t-box-bottom">
        <TransactionsList />
      </div>
    </div>
  );
}

export default Transactions;
