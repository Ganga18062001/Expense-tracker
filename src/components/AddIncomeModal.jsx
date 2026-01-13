import { useState } from "react";

export default function AddIncomeModal({ setBalance, onClose }) {
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setBalance((prev) => prev + Number(amount));
    setAmount("");
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="modal">
      <input
        type="number"
        placeholder="Income Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        required
      />

      <button type="submit">Add Balance</button>
    </form>
  );
}
