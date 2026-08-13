# Budget and Expense Governance System (BEGS)

A comprehensive system for managing budgets, tracking expenses, and enforcing governance policies across organizations.

## Features

- **Budget Management**: Create and manage budgets at department, team, and project levels
- **Expense Tracking**: Log, categorize, and monitor expenses in real-time
- **Approval Workflows**: Multi-level approval hierarchies with customizable rules
- **Compliance & Governance**: Enforce spending limits and policy compliance
- **Reporting & Analytics**: Generate comprehensive reports and dashboards
- **Audit Trail**: Complete audit history of all transactions and approvals
- **Role-Based Access Control**: Fine-grained permissions and role management
- **Forms Management**: Business Case, Payment Memo, Exception Approval, Budget Transfer, Legal Memo

## Core Forms

### 1. Business Case Form
- Project/initiative description
- Budget requirements and justification
- Expected ROI and benefits
- Timeline and milestones
- Risk assessment
- Approval workflows

### 2. Payment Memo Form
- Vendor/payee information
- Invoice details
- Payment terms and conditions
- Amount and currency
- Supporting documentation
- Approval tracking

### 3. Exception Approval Form
- Exception reason and details
- Policy violation description
- Business justification
- Financial impact
- Requested exception period
- Multiple approval levels

### 4. Budget Transfer Form
- Source budget allocation
- Destination budget allocation
- Transfer amount
- Reason for transfer
- Compliance checks
- Approval authorization

### 5. Legal Memo Form
- Legal issue description
- Compliance requirements
- Regulatory references
- Recommended actions
- Risk assessment
- Legal counsel approval

## Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Docker (optional)

### Installation

```bash
# Clone the repository
git clone https://github.com/iluveu28/BEGS.git
cd BEGS

# Install dependencies
npm install

# Setup environment
cp .env.example .env

# Run migrations
npm run migrate

# Start development server
npm run dev
```

## Project Structure

```
BEGS/
├── src/
│   ├── api/
│   │   ├── forms/               # Form-specific endpoints
│   │   │   ├── business-case/
│   │   │   ├── payment-memo/
│   │   │   ├── exception-approval/
│   │   │   ├── budget-transfer/
│   │   │   └── legal-memo/
│   │   ├── budgets/
│   │   ├── expenses/
│   │   └── approvals/
│   ├── models/                  # Database models
│   ├── services/                # Business logic
│   ├── middleware/              # Authentication & authorization
│   ├── utils/                   # Utility functions
│   └── config/                  # Configuration files
├── database/
│   ├── migrations/              # Database migrations
│   └── schema.sql               # Schema definition
├── frontend/                    # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── forms/           # Form components
│   │   │   └── layouts/
│   │   └── pages/
│   └── package.json
├── docs/
├── tests/
└── docker-compose.yml
```

## API Documentation

See [API Documentation](./docs/API.md) for detailed endpoint specifications.

## Forms API Documentation

See [Forms API Documentation](./docs/FORMS_API.md) for detailed form endpoints.

## Database Schema

See [Database Schema](./docs/DATABASE.md) for complete data model.

## Contributing

Please read [CONTRIBUTING.md](./CONTRIBUTING.md) for details on our code of conduct and development process.

## License

MIT License - see [LICENSE](./LICENSE) file for details.

## Support

For issues and questions, please use the [GitHub Issues](https://github.com/iluveu28/BEGS/issues) tracker.
