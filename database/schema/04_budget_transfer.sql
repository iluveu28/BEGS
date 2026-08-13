# Database Schema - Budget Transfer Form

## Budget Transfer Tables

```sql
CREATE TABLE budget_transfers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_number VARCHAR(100) UNIQUE NOT NULL,
  
  -- Source Budget
  source_budget_id UUID NOT NULL REFERENCES budgets(id),
  source_amount DECIMAL(15,2) NOT NULL,
  source_available_balance DECIMAL(15,2),
  
  -- Destination Budget
  destination_budget_id UUID NOT NULL REFERENCES budgets(id),
  destination_amount DECIMAL(15,2) NOT NULL,
  
  -- Transfer Details
  transfer_date DATE NOT NULL,
  transfer_reason TEXT NOT NULL,
  description TEXT,
  
  -- Business Justification
  business_case TEXT,
  urgency_level VARCHAR(50),
  
  -- Compliance & Validation
  budget_year INT NOT NULL,
  compliance_check_passed BOOLEAN DEFAULT false,
  compliance_notes TEXT,
  
  -- Approval Status
  status VARCHAR(50) DEFAULT 'draft',
  
  -- Requestor
  requested_by UUID NOT NULL REFERENCES users(id),
  requested_date TIMESTAMP,
  
  -- Level 1 Approval: Source Department Manager
  source_approver_id UUID REFERENCES users(id),
  source_approval_status VARCHAR(50) DEFAULT 'pending',
  source_approval_date TIMESTAMP,
  source_approval_comments TEXT,
  
  -- Level 2 Approval: Destination Department Manager
  destination_approver_id UUID REFERENCES users(id),
  destination_approval_status VARCHAR(50) DEFAULT 'pending',
  destination_approval_date TIMESTAMP,
  destination_approval_comments TEXT,
  
  -- Level 3 Approval: Finance Director
  finance_approver_id UUID REFERENCES users(id),
  finance_approval_status VARCHAR(50) DEFAULT 'pending',
  finance_approval_date TIMESTAMP,
  finance_approval_comments TEXT,
  
  -- Execution
  executed_by UUID REFERENCES users(id),
  executed_date TIMESTAMP,
  execution_reference VARCHAR(100),
  execution_notes TEXT,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_budget_transfers_status ON budget_transfers(status);
```
