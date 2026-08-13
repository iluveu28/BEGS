# BEGS Application - Startup Guide

## Quick Start

### Prerequisites
- Node.js 18+
- npm 9+
- PostgreSQL 14+ (optional - app will run without it initially)

### Installation & Setup

```bash
# 1. Clone the repository
git clone https://github.com/iluveu28/BEGS.git
cd BEGS

# 2. Install dependencies
npm install

# 3. Create environment file
cp .env.example .env

# 4. Build TypeScript
npm run build

# 5. Start the development server
npm run dev
```

## Expected Output

When the server starts successfully, you should see:

```
🚀 BEGS server running on port 3000
📊 Health check: http://localhost:3000/health
📈 Status: http://localhost:3000/status
✅ Core routes loaded successfully
✅ Form routes loaded successfully
```

## Test the Application

### 1. Check Server Health
```bash
curl http://localhost:3000/health
```

Expected response:
```json
{
  "status": "ok",
  "timestamp": "2026-08-13T09:15:00.000Z",
  "uptime": 1.234
}
```

### 2. Check Server Status
```bash
curl http://localhost:3000/status
```

Expected response:
```json
{
  "status": "running",
  "name": "BEGS - Budget and Expense Governance System",
  "version": "1.0.0",
  "timestamp": "2026-08-13T09:15:00.000Z"
}
```

### 3. Test Auth Endpoints
```bash
curl -X POST http://localhost:3000/api/v1/auth/login
curl -X POST http://localhost:3000/api/v1/auth/register
```

### 4. Test Budget Endpoints
```bash
# Get all budgets
curl http://localhost:3000/api/v1/budgets

# Create a budget
curl -X POST http://localhost:3000/api/v1/budgets \
  -H "Content-Type: application/json" \
  -d '{"name": "Q1 2024", "amount": 50000}'
```

### 5. Test Expense Endpoints
```bash
# Get all expenses
curl http://localhost:3000/api/v1/expenses

# Create an expense
curl -X POST http://localhost:3000/api/v1/expenses \
  -H "Content-Type: application/json" \
  -d '{"description": "Office supplies", "amount": 250}'
```

### 6. Test Form Endpoints

#### Business Case
```bash
curl -X POST http://localhost:3000/api/v1/forms/business-case \
  -H "Content-Type: application/json" \
  -d '{
    "project_name": "Cloud Migration",
    "total_budget": 500000
  }'
```

#### Payment Memo
```bash
curl -X POST http://localhost:3000/api/v1/forms/payment-memo \
  -H "Content-Type: application/json" \
  -d '{
    "vendor_name": "Acme Corp",
    "amount": 25000
  }'
```

#### Exception Approval
```bash
curl -X POST http://localhost:3000/api/v1/forms/exception-approval \
  -H "Content-Type: application/json" \
  -d '{
    "exception_title": "Emergency Purchase",
    "financial_impact": 100000
  }'
```

#### Budget Transfer
```bash
curl -X POST http://localhost:3000/api/v1/forms/budget-transfer \
  -H "Content-Type: application/json" \
  -d '{
    "source_budget_id": "uuid-here",
    "destination_budget_id": "uuid-here",
    "source_amount": 50000
  }'
```

#### Legal Memo
```bash
curl -X POST http://localhost:3000/api/v1/forms/legal-memo \
  -H "Content-Type: application/json" \
  -d '{
    "subject": "Compliance Review",
    "legal_issue_description": "GDPR compliance"
  }'
```

## Available Scripts

```bash
# Development
npm run dev              # Start dev server with hot reload
npm run build            # Build TypeScript to JavaScript

# Production
npm start                # Run production build

# Linting & Formatting
npm run lint             # Run ESLint
npm run lint:fix         # Fix linting issues
npm run format           # Format code with Prettier

# Testing
npm test                 # Run tests once
npm run test:watch       # Run tests in watch mode
npm run test:coverage    # Generate coverage report

# Database
npm run migrate          # Run database migrations
npm run seed             # Seed database with sample data
```

## Troubleshooting

### Port Already in Use
If port 3000 is already in use, change it in `.env`:
```
PORT=3001
```

### Module Not Found
Clear node_modules and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Compilation Error
```bash
npm run build
```
This will show detailed compilation errors.

### Database Connection Issues
The app will start without a database but logging will show warnings. To fix:
1. Ensure PostgreSQL is running
2. Check `.env` database configuration
3. Verify database credentials

## API Documentation

Full API documentation available in:
- `docs/API.md` - Core API endpoints
- `docs/FORMS_API.md` - Form-specific endpoints
- `docs/DATABASE.md` - Database schema

## Deployment

### Using Docker
```bash
docker-compose up
```

### Using npm
```bash
npm run build
npm start
```

## Environment Variables

See `.env.example` for all available configuration options:

```
NODE_ENV=development|production
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=begs_db
DB_USER=postgres
DB_PASSWORD=password
JWT_SECRET=your-secret-key
LOG_LEVEL=info
```

## Support

For issues:
1. Check `DEBUG_REPORT.md`
2. Review logs in `logs/` directory
3. Open an issue on GitHub: https://github.com/iluveu28/BEGS/issues
