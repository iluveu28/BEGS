# Database Schema - Business Case Form

## Business Case Table

```sql
CREATE TABLE business_cases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_number VARCHAR(100) UNIQUE NOT NULL,
  project_name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  department_id UUID NOT NULL REFERENCES departments(id),
  initiator_id UUID NOT NULL REFERENCES users(id),
  
  -- Budget Information
  total_budget DECIMAL(15,2) NOT NULL,
  capital_budget DECIMAL(15,2),
  operational_budget DECIMAL(15,2),
  
  -- Timeline
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  
  -- Benefits & ROI
  expected_benefits TEXT,
  expected_roi DECIMAL(5,2),
  payback_period_months INT,
  
  -- Risk Assessment
  risk_level VARCHAR(50), -- 'low', 'medium', 'high'
  risk_description TEXT,
  mitigation_strategy TEXT,
  
  -- Status
  status VARCHAR(50) DEFAULT 'draft',
  submission_date TIMESTAMP,
  approval_date TIMESTAMP,
  
  -- Approvals
  approver_id UUID REFERENCES users(id),
  approval_comments TEXT,
  
  created_by UUID NOT NULL REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_business_cases_status ON business_cases(status);
```
