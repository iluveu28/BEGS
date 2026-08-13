# Database Schema - Legal Memo Form

## Legal Memo Tables

```sql
CREATE TABLE legal_memos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_number VARCHAR(100) UNIQUE NOT NULL,
  memo_date DATE NOT NULL,
  
  -- Memo Details
  subject VARCHAR(500) NOT NULL,
  legal_issue_description TEXT NOT NULL,
  background_context TEXT,
  
  -- Related Entity
  related_budget_id UUID REFERENCES budgets(id),
  related_contract_id VARCHAR(100),
  related_vendor_id UUID REFERENCES vendors(id),
  related_transaction_id VARCHAR(100),
  
  -- Compliance & Regulatory
  applicable_regulations TEXT,
  regulatory_references JSONB,
  compliance_requirements TEXT,
  potential_violations TEXT,
  
  -- Risk Assessment
  risk_level VARCHAR(50),
  risk_exposure_amount DECIMAL(15,2),
  risk_exposure_description TEXT,
  
  -- Legal Analysis
  legal_analysis TEXT NOT NULL,
  precedents_referenced TEXT,
  case_law_references JSONB,
  
  -- Recommended Actions
  recommended_actions TEXT NOT NULL,
  action_priority VARCHAR(50),
  implementation_timeline TEXT,
  responsible_party TEXT,
  
  -- Mitigation Measures
  mitigation_measures TEXT,
  preventive_steps TEXT,
  
  -- Approval & Sign-off
  prepared_by UUID NOT NULL REFERENCES users(id),
  prepared_date TIMESTAMP,
  
  legal_counsel_id UUID REFERENCES users(id),
  legal_counsel_reviewed BOOLEAN DEFAULT false,
  legal_counsel_review_date TIMESTAMP,
  legal_counsel_opinion TEXT,
  
  -- Executive Approval
  executive_approver_id UUID REFERENCES users(id),
  executive_approval_status VARCHAR(50) DEFAULT 'pending',
  executive_approval_date TIMESTAMP,
  executive_approval_comments TEXT,
  
  -- Status & Follow-up
  status VARCHAR(50) DEFAULT 'draft',
  follow_up_required BOOLEAN DEFAULT false,
  follow_up_date DATE,
  follow_up_notes TEXT,
  
  -- Confidentiality
  confidential BOOLEAN DEFAULT false,
  restricted_access BOOLEAN DEFAULT true,
  access_restriction_level VARCHAR(50),
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_legal_memos_status ON legal_memos(status);
```
