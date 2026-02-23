import { useEffect, useState } from "react";
import useTrueLayer from "../../../../hooks/useTrueLayer";
import "./Accounts.css";

function Accounts() {
  const { fetchAccounts, selectAccount, loading, error } = useTrueLayer();
  const [accounts, setAccounts] = useState([]);
  const [selected, setSelected] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const list = await fetchAccounts();
        setAccounts(list || []); 
      } catch (err) {
        console.error("Failed to load accounts", err);
      }
    }
    load();
    
  }, []);

  async function handleSelect(accountId) {
    try {
      await selectAccount(accountId);
      setSelected(accountId);
      alert("Account selected ");
    } catch (err) {
      console.error("Select failed", err);
    }
  }

  if (loading) return <div>Loading accounts...</div>;
  if (error) return <div>{String(error?.message || error)}</div>;
  if (accounts.length === 0) return <div>No accounts found</div>;

  return (
    <div className="accounts-wrapper">
      {accounts.map((acc) => {
        const id = acc.account_id || acc.id;
        const name = acc.display_name || acc.name || "Bank Account";
        const currency = acc.currency || "";
        const iban = acc.iban || "----";
        const isActive = selected === id;

        return (
          <div
            key={id}
            className={`account-card ${isActive ? "active" : ""}`}
            onClick={() => handleSelect(id)}
          >
            <div className="account-name">{name}</div>
            <div className="account-iban">{iban}</div>
            <div className="account-currency">{currency}</div>

            {isActive && <div className="account-selected">Selected ✓</div>}
          </div>
        );
      })}
    </div>
  );
}

export default Accounts;