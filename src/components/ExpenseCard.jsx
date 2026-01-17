import { useState } from "react";
import AddExpenseModal from "./AddExpenseModal";

export default function ExpenseCard({
  totalExpenses,
  balance,
  setBalance,
  expenses,
  setExpenses,
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="card">
      <h2>
        Expenses: <span className="red">₹{totalExpenses}</span>
      </h2>

      <button type="button" onClick={() => setOpen(true)}>
        + Add Expense
      </button>

      {open && (
        <AddExpenseModal
          balance={balance}
          setBalance={setBalance}
          expenses={expenses}
          setExpenses={setExpenses}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  );
}
