# Database Schema - Exception Approval Form

## Exception Approval Tables

```sql
CREATE TABLE exception_approvals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_number VARCHAR(100) UNIQUE NOT NULL,
  
  -- Exception Details
  exception_title VARCHAR(255) NOT NULL,
  exception_description TEXT NOT NULL,
  
  -- Policy Violation
  policy_violated VARCHAR(255),
  violation_details TEXT,
  
  -- Business Justification
  business_justification TEXT NOT NULL,
  strategic_value TEXT,
  
  -- Financial Impact
  financial_impact DECIMAL(15,2),
  risk_level VARCHAR(50),
  
  -- Exception Duration
  exception_start_date DATE NOT NULL,
  exception_end_date DATE NOT NULL,
  temporary BOOLEAN DEFAULT true,
  
  -- Requestor Information
  requested_by UUID NOT NULL REFERENCES users(id),
  department_id UUID NOT NULL REFERENCES departments(id),
  
  -- Approval Levels
  level1_approver_id UUID REFERENCES users(id),
  level1_status VARCHAR(50) DEFAULT 'pending',
  level1_approved_at TIMESTAMP,
  level1_comments TEXT,
  
  level2_approver_id UUID REFERENCES users(id),
  level2_status VARCHAR(50) DEFAULT 'pending',
  level2_approved_at TIMESTAMP,
  level2_comments TEXT,
  
  level3_required BOOLEAN DEFAULT false,
  level3_approver_id UUID REFERENCES users(id),
  level3_status VARCHAR(50) DEFAULT 'pending',
  level3_approved_at TIMESTAMP,
  level3_comments TEXT,
  
  -- Overall Status
  status VARCHAR(50) DEFAULT 'draft',
  
  -- Monitoring & Compliance
  compliance_monitoring TEXT,
  monitoring_frequency VARCHAR(50),
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_exception_approvals_status ON exception_approvals(status);
```
