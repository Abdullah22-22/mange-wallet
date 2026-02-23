import { useEffect } from "react";
import useMockCard from "../../../hooks/useMockCard";
import "./TransactionsList.css";

/*
  ======================================
  Helper: Format Date & Time
  ======================================
*/
function formatTime(iso) {
  if (!iso) return "-";

  const d = new Date(iso);

  return d.toLocaleString(undefined, {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/*
  ======================================
  TransactionsList Component
  ======================================
*/
function TransactionsList() {
  const { transactions, txLoading, txError, fetchTransactions } = useMockCard();

  useEffect(() => {
    fetchTransactions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (txLoading) return <div>Loading...</div>;
  if (txError) return <div>Error loading transactions</div>;

  return (
    <div className="tx-wrap">
      <div className="tx-title">
        <h1>Transactions List</h1>
      </div>

      <div className="tx-table-wrap">
        <table className="tx-table">
          <thead>
            <tr>
              <th>INFO</th>
              <th>Category</th>
              <th>time</th>
              <th>amount</th>
            </tr>
          </thead>

          <tbody>
            {transactions.length === 0 ? (
              <tr>
                <td colSpan="4">No transactions found</td>
              </tr>
            ) : (
              transactions.map((t) => (
                <tr key={t.id || t.transactionId || t._id || `${t.occurredAt}-${t.amount}-${t.description}`}>
                  <td>{t.description || "-"}</td>
                  <td>{t.category || "-"}</td>
                  <td>{formatTime(t.occurredAt)}</td>
                  <td>
                    {t.currency || ""} {Number(t.amount ?? 0).toFixed(2)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TransactionsList;
