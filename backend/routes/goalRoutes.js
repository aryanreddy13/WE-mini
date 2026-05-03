import express from 'express';
import Goal from '../models/Goal.js';
import protect from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

// ──────────────────────────────────────────
// GET /api/goals
// ──────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const goals = await Goal.find({ userId: req.user.id });
    res.status(200).json(goals);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch goals.', error: err.message });
  }
});

// ──────────────────────────────────────────
// POST /api/goals
// ──────────────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const { name, targetAmount, currentAmount, targetDate } = req.body;

    if (!name || !targetAmount) {
      return res.status(400).json({ message: 'name and targetAmount are required.' });
    }

    const goal = await Goal.create({
      userId: req.user.id,
      name,
      targetAmount,
      currentAmount: currentAmount || 0,
      targetDate: targetDate || '',
    });

    res.status(201).json(goal);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create goal.', error: err.message });
  }
});

// ──────────────────────────────────────────
// PUT /api/goals/:id
// Updates name, targetAmount, currentAmount, targetDate
// ──────────────────────────────────────────
router.put('/:id', async (req, res) => {
  try {
    const goal = await Goal.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { ...req.body },
      { new: true, runValidators: true }
    );

    if (!goal) return res.status(404).json({ message: 'Goal not found or not authorized.' });

    res.status(200).json(goal);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update goal.', error: err.message });
  }
});

// ──────────────────────────────────────────
// DELETE /api/goals/:id
// ──────────────────────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    const goal = await Goal.findOneAndDelete({ _id: req.params.id, userId: req.user.id });

    if (!goal) return res.status(404).json({ message: 'Goal not found or not authorized.' });

    res.status(200).json({ message: 'Goal deleted successfully.' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete goal.', error: err.message });
  }
});

export default router;
