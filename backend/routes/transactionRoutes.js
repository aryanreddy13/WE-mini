import express from 'express';
import Transaction from '../models/Transaction.js';
import protect from '../middleware/auth.js';

const router = express.Router();

// All routes below are protected
router.use(protect);

// ──────────────────────────────────────────
// GET /api/transactions
// Returns all transactions for the logged-in user (newest first)
// ──────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json(transactions);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch transactions.', error: err.message });
  }
});

// ──────────────────────────────────────────
// POST /api/transactions
// Add a new transaction
// ──────────────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const { type, amount, category, date, description } = req.body;

    if (!type || !amount || !category || !date) {
      return res.status(400).json({ message: 'type, amount, category and date are required.' });
    }

    const transaction = await Transaction.create({
      userId: req.user.id,
      type,
      amount,
      category,
      date,
      description,
    });

    res.status(201).json(transaction);
  } catch (err) {
    res.status(500).json({ message: 'Failed to add transaction.', error: err.message });
  }
});

// ──────────────────────────────────────────
// DELETE /api/transactions/:id
// Delete a transaction (must belong to user)
// ──────────────────────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    const transaction = await Transaction.findOne({ _id: req.params.id, userId: req.user.id });

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found or not authorized.' });
    }

    await transaction.deleteOne();
    res.status(200).json({ message: 'Transaction deleted successfully.' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete transaction.', error: err.message });
  }
});

export default router;
