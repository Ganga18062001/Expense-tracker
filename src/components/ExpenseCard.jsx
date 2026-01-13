export default function ExpenseCard({ totalExpenses }) {
  return (
    <div className="card">
      <h2>
        Expenses: <span className="red">₹{totalExpenses}</span>
      </h2>

      <button type="button">+ Add Expense</button>
    </div>
  );
}
