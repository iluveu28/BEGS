import { Router } from 'express';
import logger from '../config/logger';

const router = Router();

// GET /api/v1/reports/budget-vs-actual
router.get('/budget-vs-actual', (req, res) => {
  try {
    logger.info('Generating budget vs actual report');
    res.json({
      status: 'success',
      data: [],
      message: 'Reports routes placeholder',
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate report' });
  }
});

export default router;
