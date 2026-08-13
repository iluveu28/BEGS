import { Router } from 'express';
import logger from '../../config/logger';

const router = Router();

// POST /api/v1/forms/business-case
router.post('/', (req, res) => {
  try {
    logger.info('Creating business case');
    res.json({
      status: 'success',
      data: { id: 'bc-placeholder-id', reference_number: 'BC-2024-001' },
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create business case' });
  }
});

// GET /api/v1/forms/business-case/:id
router.get('/:id', (req, res) => {
  try {
    logger.info(`Fetching business case ${req.params.id}`);
    res.json({
      status: 'success',
      data: { id: req.params.id },
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch business case' });
  }
});

export default router;
