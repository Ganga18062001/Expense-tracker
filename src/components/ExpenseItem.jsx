export default function ExpenseItem({
  expense,
  expenses,
  setExpenses,
  balance,
  setBalance,
}) {
  const handleDelete = () => {
    setExpenses(expenses.filter((e) => e.id !== expense.id));
    setBalance(balance + expense.price);
  };

  return (
    <div className="expense-item">
      <span>{expense.title}</span>
      <span>{expense.date}</span>
      <span>₹{expense.price}</span>
      <button onClick={handleDelete}>X</button>
    </div>
  );
}
