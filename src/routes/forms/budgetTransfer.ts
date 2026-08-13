import { Router } from 'express';
import logger from '../../config/logger';

const router = Router();

// POST /api/v1/forms/budget-transfer
router.post('/', (req, res) => {
  try {
    logger.info('Creating budget transfer');
    res.json({
      status: 'success',
      data: { id: 'bt-placeholder-id', reference_number: 'BT-2024-001' },
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create budget transfer' });
  }
});

// GET /api/v1/forms/budget-transfer/:id
router.get('/:id', (req, res) => {
  try {
    logger.info(`Fetching budget transfer ${req.params.id}`);
    res.json({
      status: 'success',
      data: { id: req.params.id },
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch budget transfer' });
  }
});

export default router;
