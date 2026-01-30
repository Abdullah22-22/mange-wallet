import { useState } from "react";


function TopExpenses() {
  const [expenses, setExpenses] = useState([]);
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  function addExpense() {
    if (amount === "" || category === "") {
      return;
    }

    const newExpense = {
      category: category,
      amount: amount,
    };

    const newExpenses = [...expenses, newExpense];
    setExpenses(newExpenses);

    setAmount("");
    setCategory("");
  }

  return(
    <div>
        <h1>Top Expenses</h1>
        <div>
            {expenses.length === 0 && <p>No expenses yet</p>}

            {expenses.map((expense, index) => {
             return (
                <p key={index}>
                    {expense.category} - €{expense.amount}
                </p>
              );
            })}
        </div>
        <input
            type="text"
            placeholder="Expense amount"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
        />
        <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
        >
            <option value="" disabled>Select Category</option>
            <option value="Food">Food</option>
            <option value="Bills">Bills</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Transport">Transport</option>
            <option value="Shopping">Shopping</option>
        </select>
        
        <button onClick={addExpense}>Add Expense</button>
    </div>
  );

  
  function addExpense() {
    if (amount === "" || category === "") return;

    const numberAmount = Number(amount);

    if (Number.isNaN(numberAmount)) return;

    let found = false;

    const updatedExpenses = expenses.map(function (expense) {
        if (expense.category === category) {
        found = true;
        return {
            category: expense.category,
            amount: expense.amount + numberAmount,
        };
        }
        return expense;
    });

    if (found === false) {
        updatedExpenses.push({ category: category, amount: numberAmount });
    }

    updatedExpenses.sort(function (a, b) {
        return b.amount - a.amount;
    });

    setExpenses(updatedExpenses);

    setAmount("");
    setCategory("");
 }

}

export default TopExpenses;
