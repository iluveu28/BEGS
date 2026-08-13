import { Router } from 'express';
import logger from '../config/logger';

const router = Router();

// GET /api/v1/expenses
router.get('/', (req, res) => {
  try {
    logger.info('Fetching expenses');
    res.json({
      status: 'success',
      data: [],
      message: 'Expenses routes placeholder',
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch expenses' });
  }
});

// POST /api/v1/expenses
router.post('/', (req, res) => {
  try {
    logger.info('Creating expense');
    res.json({
      status: 'success',
      data: { id: 'placeholder-id' },
      message: 'Expenses routes placeholder',
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create expense' });
  }
});

export default router;
