import { useEffect, useState } from "react";
import Wallet from "./components/Wallet";
import ExpenseList from "./components/ExpenseList";
import ExpenseCharts from "./components/ExpenseCharts";

export default function App() {
  const [balance, setBalance] = useState(5000);
  const [expenses, setExpenses] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const savedExpenses = JSON.parse(localStorage.getItem("expenses")) || [];
    const savedBalance = JSON.parse(localStorage.getItem("balance")) || 5000;

    setExpenses(savedExpenses);
    setBalance(savedBalance);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
    localStorage.setItem("balance", JSON.stringify(balance));
  }, [expenses, balance]);

  return (
    <div className="app">
      {/* ONLY ONE h1 */}
      <h1>Expense Tracker</h1>

      <Wallet
        balance={balance}
        setBalance={setBalance}
        expenses={expenses}
        setExpenses={setExpenses}
      />

      <ExpenseCharts expenses={expenses} />

      <ExpenseList
        expenses={expenses}
        setExpenses={setExpenses}
        balance={balance}
        setBalance={setBalance}
      />
    </div>
  );
}
