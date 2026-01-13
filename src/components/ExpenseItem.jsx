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
    <div>
      <p>{expense.title}</p>
      <p>{expense.date}</p>
      <p>₹{expense.price}</p>

      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}
