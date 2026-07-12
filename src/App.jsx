import { useState } from "react";
import "./App.css";

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("Income");
  const [dark, setDark] = useState(true);

  const addTransaction = (e) => {
    e.preventDefault();

    if (!text || !amount) return;

    const newTransaction = {
      id: Date.now(),
      text,
      amount: Number(amount),
      type,
    };

    setTransactions([...transactions, newTransaction]);
    setText("");
    setAmount("");
  };

  const deleteItem = (id) => {
    setTransactions(transactions.filter((item) => item.id !== id));
  };

  const income = transactions
    .filter((t) => t.type === "Income")
    .reduce((acc, item) => acc + item.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "Expense")
    .reduce((acc, item) => acc + item.amount, 0);

  const balance = income - expense;

  return (
    <div className={dark ? "app dark" : "app"}>

      <header>
        <h1>💰 Daily Expense Analytics Dashboard</h1>

        <button onClick={() => setDark(!dark)}>
          {dark ? "☀ Light" : "🌙 Dark"}
        </button>
      </header>

      <div className="cards">

        <div className="card balance">
          <h2>Balance</h2>
          <h1>₹ {balance}</h1>
        </div>

        <div className="card income">
          <h2>Total Income</h2>
          <h1>₹ {income}</h1>
        </div>

        <div className="card expense">
          <h2>Total Expense</h2>
          <h1>₹ {expense}</h1>
        </div>

      </div>

      <form onSubmit={addTransaction} className="form">

        <input
          type="text"
          placeholder="Enter Title"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option>Income</option>
          <option>Expense</option>
        </select>

        <button>Add Transaction</button>

      </form>

      <div className="history">

        <h2>Transaction History</h2>

        {transactions.length === 0 && (
          <p>No Transactions Added</p>
        )}

        {transactions.map((item) => (

          <div className="item" key={item.id}>

            <div>
              <h3>{item.text}</h3>
              <small>{item.type}</small>
            </div>

            <div>

              <span
                className={
                  item.type === "Income"
                    ? "green"
                    : "red"
                }
              >
                ₹ {item.amount}
              </span>

              <button
                className="delete"
                onClick={() => deleteItem(item.id)}
              >
                X
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}