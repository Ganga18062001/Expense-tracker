import { useState } from "react";

export default function AddExpenseModal({
  balance,
  setBalance,
  expenses,
  setExpenses,
  onClose,
}) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (price > balance) {
      alert("Insufficient wallet balance");
      return;
    }

    const expense = {
      id: Date.now(),
      title,
      price: Number(price),
      category,
      date,
    };

    setExpenses([...expenses, expense]);
    setBalance(balance - price);

    setTitle("");
    setPrice("");
    setCategory("");
    setDate("");

    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="modal">
      <input name="title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      <input name="price" type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />

      <select name="category" value={category} onChange={(e) => setCategory(e.target.value)} required>
        <option value="">Select Category</option>
        <option value="Food">Food</option>
        <option value="Entertainment">Entertainment</option>
        <option value="Travel">Travel</option>
      </select>

      <input name="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} required />

      <button type="submit">Add Expense</button>
    </form>
  );
}
