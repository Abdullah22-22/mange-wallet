import AddExpenses from AddExpenses.jsx
import React, { useState } from "react";
import "./AddExpenses.css";

function AddExpenses() {
  const [amounts, setAmounts] = useState(["1200", "4322", "6767"]);
  const [newExpense, setNewExpense] = useState("");

  function handleInputChange(event) {
    setNewExpense(event.target.value);
  }

  function addExpense() {
    if (newExpense.trim() === "") return;
    setAmounts((prev) => [...prev, newExpense.trim()]);
    setNewExpense("");
  }

  function deleteExpense(index) {
    setAmounts((prev) => prev.filter((_, i) => i !== index));
  }
//button
  return (
    <div className="addExpense">
      <h1>Add Expenses</h1>
      <div>
        <input
          type="text"
          placeholder="Enter Amount"
          value={newExpense}
          onChange={handleInputChange}
        />
        <button className="add-button" onClick={addExpense}>
          Add
        </button>
      </div>

      <ol>
        {amounts.map((expense, index) => (
          <li key={index}>
            <span className="text">{expense}</span>
            <button
              className="delete-button"
              onClick={() => deleteExpense(index)}
            >
              Delete
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default AddExpenses;
