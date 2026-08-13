import express from 'express';
import dotenv from 'dotenv';
import logger from './config/logger';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.path}`);
  next();
});

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// Status endpoint
app.get('/status', (req, res) => {
  res.json({
    status: 'running',
    name: 'BEGS - Budget and Expense Governance System',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

// API Routes
try {
  const authRoutes = require('./routes/auth').default;
  const budgetRoutes = require('./routes/budgets').default;
  const expenseRoutes = require('./routes/expenses').default;
  const approvalRoutes = require('./routes/approvals').default;
  const reportRoutes = require('./routes/reports').default;
  const clockRoutes = require('./routes/clock').default;

  app.use('/api/v1/auth', authRoutes);
  app.use('/api/v1/budgets', budgetRoutes);
  app.use('/api/v1/expenses', expenseRoutes);
  app.use('/api/v1/approvals', approvalRoutes);
  app.use('/api/v1/reports', reportRoutes);
  app.use('/api/v1/clock', clockRoutes);

  logger.info('✅ Core routes loaded successfully');
} catch (error) {
  logger.warn('⚠️  Core routes failed to load, but server will continue');
}

// Form Routes
try {
  const businessCaseRoutes = require('./routes/forms/businessCase').default;
  const paymentMemoRoutes = require('./routes/forms/paymentMemo').default;
  const exceptionApprovalRoutes = require('./routes/forms/exceptionApproval').default;
  const budgetTransferRoutes = require('./routes/forms/budgetTransfer').default;
  const legalMemoRoutes = require('./routes/forms/legalMemo').default;

  app.use('/api/v1/forms/business-case', businessCaseRoutes);
  app.use('/api/v1/forms/payment-memo', paymentMemoRoutes);
  app.use('/api/v1/forms/exception-approval', exceptionApprovalRoutes);
  app.use('/api/v1/forms/budget-transfer', budgetTransferRoutes);
  app.use('/api/v1/forms/legal-memo', legalMemoRoutes);

  logger.info('✅ Form routes loaded successfully');
} catch (error) {
  logger.warn('⚠️  Form routes failed to load, but server will continue');
}

// 404 Handler
app.use((req, res) => {
  logger.warn(`404 Not Found: ${req.method} ${req.path}`);
  res.status(404).json({
    error: {
      code: 'NOT_FOUND',
      message: `Route ${req.method} ${req.path} not found`,
    },
  });
});

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  logger.error('Unhandled error:', err);
  res.status(err.status || 500).json({
    error: {
      code: err.code || 'INTERNAL_ERROR',
      message: err.message || 'Internal server error',
      timestamp: new Date().toISOString(),
    },
  });
});

const server = app.listen(PORT, () => {
  logger.info(`🚀 BEGS server running on port ${PORT}`);
  logger.info(`📊 Health check: http://localhost:${PORT}/health`);
  logger.info(`📈 Status: http://localhost:${PORT}/status`);
  logger.info(`🕐 Clock API: http://localhost:${PORT}/api/v1/clock/common`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    logger.info('HTTP server closed');
    process.exit(0);
  });
});

export default app;
