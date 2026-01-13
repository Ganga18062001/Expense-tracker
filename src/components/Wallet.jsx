import { useState } from "react";
import AddIncomeModal from "./AddIncomeModal";
import AddExpenseModal from "./AddExpenseModal";

export default function Wallet({ balance, setBalance, expenses, setExpenses }) {
  const [showIncome, setShowIncome] = useState(false);
  const [showExpense, setShowExpense] = useState(false);

  return (
    <div>
      <h2>Wallet Balance: ₹{balance}</h2>

      <button type="button" onClick={() => setShowIncome(true)}>
        + Add Income
      </button>

      <button type="button" onClick={() => setShowExpense(true)}>
        + Add Expense
      </button>

      {showIncome && (
        <AddIncomeModal
          setBalance={setBalance}
          onClose={() => setShowIncome(false)}
        />
      )}

      {showExpense && (
        <AddExpenseModal
          balance={balance}
          setBalance={setBalance}
          expenses={expenses}
          setExpenses={setExpenses}
          onClose={() => setShowExpense(false)}
        />
      )}
    </div>
  );
}
