const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Expense = require('./models/Expense');

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/expenseTracker')
  .then(() => console.log('MongoDB Connected Successfully!'))
  .catch(err => console.log('DB Error:', err));

// 1. GET - Ellaa expenses-aiyum paakka
app.get('/expenses', async (req, res) => {
  const expenses = await Expense.find();
  res.json(expenses);
});

// 2. POST - Puthiya expense add panna
app.post('/expenses', async (req, res) => {
  const newExpense = new Expense({
    title: req.body.title,
    amount: req.body.amount
  });
  const savedExpense = await newExpense.save();
  res.status(201).json(savedExpense);
});

// 3. GET Total - Moththa selavu
app.get('/expenses/total', async (req, res) => {
  const expenses = await Expense.find();
  const total = expenses.reduce((sum, item) => sum + item.amount, 0);
  res.json({ totalExpense: total });
});

// 4. DELETE - Oru expense delete panna
app.delete('/expenses/:id', async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id);
  res.json({ message: 'Expense deleted' });
});

// 5. PUT - Update panna
app.put('/expenses/:id', async (req, res) => {
  const updated = await Expense.findByIdAndUpdate(
    req.params.id,
    { title: req.body.title, amount: req.body.amount },
    { new: true }
  );
  res.json(updated);
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
