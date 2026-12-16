import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');

  // 1. Fetch all expenses from Node/MongoDB
  const fetchExpenses = async () => {
    const res = await axios.get('http://localhost:3000/expenses');
    setExpenses(res.data);
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  // 2. Add new expense
  const handleAdd = async (e) => {
    e.preventDefault();
    if (!title || !amount) return;
    await axios.post('http://localhost:3000/expenses', {
      title,
      amount: Number(amount)
    });
    setTitle('');
    setAmount('');
    fetchExpenses();
  };

  // 3. Delete expense
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:3000/expenses/${id}`);
    fetchExpenses();
  };

  // Total calculate panna
  const totalAmount = expenses.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div style={{ maxWidth: '420px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h2>Expense Tracker (MERN)</h2>
      <h3>Total: ₹{totalAmount}</h3>

      <form onSubmit={handleAdd} style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Item (e.g. Coffee)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <ul>
        {expenses.map((item) => (
          <li key={item._id} style={{ marginBottom: '10px' }}>
            {item.title} — ₹{item.amount}{' '}
            <button onClick={() => handleDelete(item._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
