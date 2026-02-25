import { useEffect, useState } from "react";
import useTrueLayer from "../../hooks/useTrueLayer";
import useLocalShare from "../../hooks/useLocalShare";
import AccountsSection from "./TransactionsInfo/AccountsSection";
import TransactionsListSection from "./TransactionsInfo/TransactionsListSection";
import "./Transactions.css";

function normalizeTLAccount(a) {
  return {
    id: a?.account_id || a?.accountId || a?.id,
    name: a?.display_name || a?.displayName || "TrueLayer Account",
    currency: a?.currency || "EUR",
    source: "truelayer",
    raw: a,
  };
}

const LOCAL_ACCOUNT = {
  id: "local_main",
  name: "Local Account",
  currency: "EUR",
  source: "local",
};

function Transactions() {
  const { fetchAccounts, selectAccount, fetchTransactions, loading, error } =
    useTrueLayer();

  const localShare = useLocalShare();

  const [tlAccounts, setTlAccounts] = useState([]);
  const [selectedAccount, setSelectedAccount] = useState(LOCAL_ACCOUNT);
  const [transactions, setTransactions] = useState([]);
  const [loadingTx, setLoadingTx] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const accounts = await fetchAccounts();
        setTlAccounts(
          (accounts || []).filter(Boolean).map(normalizeTLAccount)
        );
      } catch {
        setTlAccounts([]);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSelectAccount(acc) {
    if (!acc?.id) return;

    setSelectedAccount(acc);

    try {
      // Local
      if (acc.source === "local") {
        const txs = await localShare.getLocalTransactions();
        setTransactions(Array.isArray(txs) ? txs : []);
        return;
      }

      // TrueLayer
      setLoadingTx(true);
      await selectAccount(acc.id);
      const tx = await fetchTransactions();
      setTransactions(Array.isArray(tx) ? tx : []);
    } catch (err) {
      console.log(err);
      setTransactions([]);
    } finally {
      setLoadingTx(false);
    }
  }

  async function handleLocalTransfer() {
    const txs = await localShare.shareLocalTransactions();
    setSelectedAccount(LOCAL_ACCOUNT);
    setTransactions(Array.isArray(txs) ? txs : []);
  }

  return (
    <div className="transactions">
      <div className="t-box t-box-top">
        <AccountsSection
          localAccount={LOCAL_ACCOUNT}
          tlAccounts={tlAccounts}
          selectedAccount={selectedAccount}
          onSelectAccount={handleSelectAccount}
          onLocalTransfer={handleLocalTransfer}
          error={error}
          loading={loading}
        />
      </div>

      <div className="t-box t-box-bottom">
        <TransactionsListSection
          selectedAccount={selectedAccount}
          transactions={transactions}
          loading={loadingTx || loading}
        />
      </div>
    </div>
  );
}

export default Transactions;