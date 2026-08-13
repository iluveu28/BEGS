import express from 'express';
import dotenv from 'dotenv';
import logger from './config/logger';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API Routes
app.use('/api/v1/auth', require('./routes/auth'));
app.use('/api/v1/budgets', require('./routes/budgets'));
app.use('/api/v1/expenses', require('./routes/expenses'));
app.use('/api/v1/approvals', require('./routes/approvals'));
app.use('/api/v1/reports', require('./routes/reports'));

// Form Routes
app.use('/api/v1/forms/business-case', require('./routes/forms/businessCase'));
app.use('/api/v1/forms/payment-memo', require('./routes/forms/paymentMemo'));
app.use('/api/v1/forms/exception-approval', require('./routes/forms/exceptionApproval'));
app.use('/api/v1/forms/budget-transfer', require('./routes/forms/budgetTransfer'));
app.use('/api/v1/forms/legal-memo', require('./routes/forms/legalMemo'));

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  logger.error('Unhandled error:', err);
  res.status(err.status || 500).json({
    error: {
      code: err.code || 'INTERNAL_ERROR',
      message: err.message || 'Internal server error',
    },
  });
});

app.listen(PORT, () => {
  logger.info(`BEGS server running on port ${PORT}`);
});

export default app;
