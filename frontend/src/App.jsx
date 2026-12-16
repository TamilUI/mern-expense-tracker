import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [editId, setEditId] = useState(null); // Edit panra item-oda ID store panna

  const API_URL = 'http://localhost:3000/expenses';

  // 1. GET - Ellaa expenses-aiyum fetch panna
  const fetchExpenses = async () => {
    try {
      const res = await axios.get(API_URL);
      setExpenses(res.data);
    } catch (err) {
      console.error('Error fetching expenses:', err);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  // 2. POST or PUT - Add alladhu Update panna
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !amount) return;

    try {
      if (editId) {
        // Edit mode-la irundha PUT request anuppum
        await axios.put(`${API_URL}/${editId}`, {
          title,
          amount: Number(amount),
        });
        setEditId(null); // Edit mode-ah reset pannum
      } else {
        // Normal mode-la irundha POST request anuppum
        await axios.post(API_URL, {
          title,
          amount: Number(amount),
        });
      }
      setTitle('');
      setAmount('');
      fetchExpenses();
    } catch (err) {
      console.error('Error saving expense:', err);
    }
  };

  // 3. Edit button click panna input boxes-la data fill aagum
  const handleEditClick = (item) => {
    setEditId(item._id);
    setTitle(item.title);
    setAmount(item.amount);
  };

  // Edit cancel panna
  const handleCancelEdit = () => {
    setEditId(null);
    setTitle('');
    setAmount('');
  };

  // 4. DELETE - Expense delete panna
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      if (editId === id) handleCancelEdit();
      fetchExpenses();
    } catch (err) {
      console.error('Error deleting expense:', err);
    }
  };

  // Total calculation
  const totalAmount = expenses.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Expense Tracker</h2>

        {/* Total Summary Box */}
        <div style={styles.totalBox}>
          <span style={styles.totalLabel}>Total Spending</span>
          <span style={styles.totalValue}>₹{totalAmount.toLocaleString('en-IN')}</span>
        </div>

        {/* Add / Edit Form */}
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            placeholder="Expense title (e.g. Coffee)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={styles.input}
          />
          <input
            type="number"
            placeholder="Amount (₹)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={{ ...styles.input, maxWidth: '120px' }}
          />
          <button
            type="submit"
            style={{
              ...styles.primaryBtn,
              backgroundColor: editId ? '#f59e0b' : '#2563eb',
            }}
          >
            {editId ? 'Update' : 'Add'}
          </button>
          {editId && (
            <button type="button" onClick={handleCancelEdit} style={styles.cancelBtn}>
              Cancel
            </button>
          )}
        </form>

        {/* Expense List */}
        {expenses.length === 0 ? (
          <p style={styles.emptyText}>No expenses added yet. Start adding above!</p>
        ) : (
          <ul style={styles.list}>
            {expenses.map((item) => (
              <li
                key={item._id}
                style={{
                  ...styles.listItem,
                  borderColor: editId === item._id ? '#f59e0b' : '#e5e7eb',
                }}
              >
                <div>
                  <div style={styles.itemTitle}>{item.title}</div>
                  <div style={styles.itemAmount}>₹{item.amount.toLocaleString('en-IN')}</div>
                </div>

                <div style={styles.actions}>
                  <button onClick={() => handleEditClick(item)} style={styles.editBtn}>
                    Edit
                  </button>
                  <button onClick={() => handleDelete(item._id)} style={styles.deleteBtn}>
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

// Clean Modern CSS-in-JS Styles
const styles = {
  page: {
    minHeight: '100vh',
    backgroundColor: '#f3f4f6',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
    padding: '40px 16px',
    fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  },
  card: {
    width: '100%',
    maxWidth: '480px',
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.08)',
  },
  heading: {
    margin: '0 0 16px 0',
    fontSize: '22px',
    color: '#111827',
    textAlign: 'center',
  },
  totalBox: {
    backgroundColor: '#eff6ff',
    border: '1px solid #bfdbfe',
    borderRadius: '8px',
    padding: '14px 18px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  totalLabel: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#1e40af',
  },
  totalValue: {
    fontSize: '22px',
    fontWeight: '700',
    color: '#1d4ed8',
  },
  form: {
    display: 'flex',
    gap: '8px',
    marginBottom: '20px',
  },
  input: {
    flex: 1,
    padding: '10px 12px',
    borderRadius: '6px',
    border: '1px solid #d1d5db',
    fontSize: '14px',
    outline: 'none',
  },
  primaryBtn: {
    padding: '10px 16px',
    color: '#ffffff',
    border: 'none',
    borderRadius: '6px',
    fontWeight: '600',
    fontSize: '14px',
    cursor: 'pointer',
  },
  cancelBtn: {
    padding: '10px 12px',
    backgroundColor: '#6b7280',
    color: '#ffffff',
    border: 'none',
    borderRadius: '6px',
    fontSize: '13px',
    cursor: 'pointer',
  },
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  listItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 14px',
    borderRadius: '8px',
    border: '1px solid #e5e7eb',
    backgroundColor: '#fafafa',
  },
  itemTitle: {
    fontSize: '15px',
    fontWeight: '600',
    color: '#1f2937',
  },
  itemAmount: {
    fontSize: '14px',
    color: '#4b5563',
    marginTop: '2px',
  },
  actions: {
    display: 'flex',
    gap: '6px',
  },
  editBtn: {
    padding: '6px 12px',
    backgroundColor: '#fef3c7',
    color: '#b45309',
    border: '1px solid #fcd34d',
    borderRadius: '6px',
    fontSize: '13px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  deleteBtn: {
    padding: '6px 12px',
    backgroundColor: '#fee2e2',
    color: '#b91c1c',
    border: '1px solid #fca5a5',
    borderRadius: '6px',
    fontSize: '13px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  emptyText: {
    textAlign: 'center',
    color: '#6b7280',
    fontSize: '14px',
    margin: '20px 0',
  },
};

export default App;
