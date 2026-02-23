import { useEffect, useState } from "react";
import useMockCard from "../../../hooks/useMockCard";
import Accounts from "../BankCard/TrueLayer/Accounts";
import "./CardDetails.css";

function CardDetails() {
  const {
    card,
    loading,
    error,
    fetchAccount,
    seedStatement,
    checkTransactions,
    hasTransactions,
    checkingTx,
  } = useMockCard();

  const [seeding, setSeeding] = useState(false);

  useEffect(() => {
    fetchAccount();
    checkTransactions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function onSeed() {
    try {
      setSeeding(true);
      await seedStatement({ days: 365, currency: "EUR", minDailySpend: 100 });
    } catch (e) {
      console.log("SEED ERROR =>", e);
    } finally {
      setSeeding(false);
    }
  }

  if (loading && !card) return <div>Loading...</div>;
  if (error && !card) return <div>{String(error?.message || error)}</div>;
  if (!card) return <div>No card found</div>;

  const holder = card.fullName || "Card Holder";
  const maskedNumber = card.cardNumberMasked || "**** **** **** ----";

  const showSeedButton = !checkingTx && !hasTransactions;

return (
  <div className="cards-row">
    <div className="card-white">
      <div className="card-name">{holder}</div>
      <div className="card-number">{maskedNumber}</div>

      {showSeedButton && (
        <button onClick={onSeed} disabled={loading || seeding}>
          {seeding ? "Generating..." : "Generate Mock Data"}
        </button>
      )}
    </div>

    <div className="tl-panel">
      <Accounts />
    </div>
  </div>
);
}

export default CardDetails;
