import express from 'express';
import Budget from '../models/Budget.js';
import protect from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

// ──────────────────────────────────────────
// GET /api/budgets
// ──────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const budgets = await Budget.find({ userId: req.user.id });
    res.status(200).json(budgets);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch budgets.', error: err.message });
  }
});

// ──────────────────────────────────────────
// POST /api/budgets
// ──────────────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const { category, monthlyLimit } = req.body;

    if (!category || monthlyLimit === undefined) {
      return res.status(400).json({ message: 'category and monthlyLimit are required.' });
    }

    const budget = await Budget.create({ userId: req.user.id, category, monthlyLimit });
    res.status(201).json(budget);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create budget.', error: err.message });
  }
});

// ──────────────────────────────────────────
// PUT /api/budgets/:id
// ──────────────────────────────────────────
router.put('/:id', async (req, res) => {
  try {
    const budget = await Budget.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { ...req.body },
      { new: true, runValidators: true }
    );

    if (!budget) return res.status(404).json({ message: 'Budget not found or not authorized.' });

    res.status(200).json(budget);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update budget.', error: err.message });
  }
});

// ──────────────────────────────────────────
// DELETE /api/budgets/:id
// ──────────────────────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    const budget = await Budget.findOneAndDelete({ _id: req.params.id, userId: req.user.id });

    if (!budget) return res.status(404).json({ message: 'Budget not found or not authorized.' });

    res.status(200).json({ message: 'Budget deleted successfully.' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete budget.', error: err.message });
  }
});

export default router;
