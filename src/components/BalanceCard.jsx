import { useState } from "react";
import AddIncomeModal from "./AddIncomeModal";

export default function BalanceCard({ balance, setBalance }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="card">
      <h2>
        Wallet Balance: <span className="green">₹{balance}</span>
      </h2>

      <button type="button" onClick={() => setOpen(true)}>
        + Add Income
      </button>

      {open && (
        <AddIncomeModal
          setBalance={setBalance}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  );
}
