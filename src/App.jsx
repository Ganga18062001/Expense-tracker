import { useEffect, useState } from "react";
import BalanceCard from "./components/BalanceCard";
import ExpenseCard from "./components/ExpenseCard";
import ExpenseList from "./components/ExpenseList";
import Charts from "./components/Charts";

export default function App() {
  const [balance, setBalance] = useState(5000);
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    const savedExpenses = JSON.parse(localStorage.getItem("expenses")) || [];
    const savedBalance = JSON.parse(localStorage.getItem("balance")) || 5000;

    setExpenses(savedExpenses);
    setBalance(savedBalance);
  }, []);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
    localStorage.setItem("balance", JSON.stringify(balance));
  }, [expenses, balance]);

  const totalExpenses = expenses.reduce((sum, e) => sum + e.price, 0);

  return (
    <div className="app">
      {/* ONLY ONE h1 */}
      <h1>Expense Tracker</h1>

      <div className="top-section">
        <BalanceCard balance={balance} setBalance={setBalance} />
        <ExpenseCard
          totalExpenses={totalExpenses}
          balance={balance}
          setBalance={setBalance}
          expenses={expenses}
          setExpenses={setExpenses}
        />
        <Charts expenses={expenses} />
      </div>

      <ExpenseList
        expenses={expenses}
        setExpenses={setExpenses}
        balance={balance}
        setBalance={setBalance}
      />
    </div>
  );
}
