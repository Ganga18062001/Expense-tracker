import ExpenseItem from "./ExpenseItem";

export default function ExpenseList({ expenses, setExpenses, balance, setBalance }) {
  return (
    <div>
      <h2>Recent Transactions</h2>

      {expenses.map((e) => (
        <ExpenseItem
          key={e.id}
          expense={e}
          expenses={expenses}
          setExpenses={setExpenses}
          balance={balance}
          setBalance={setBalance}
        />
      ))}
    </div>
  );
}
