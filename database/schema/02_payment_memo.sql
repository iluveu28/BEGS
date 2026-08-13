# Database Schema - Payment Memo Form

## Payment Memo Table

```sql
CREATE TABLE vendors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vendor_name VARCHAR(255) NOT NULL UNIQUE,
  email VARCHAR(255),
  phone VARCHAR(20),
  address TEXT,
  tax_id VARCHAR(50),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE payment_memos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_number VARCHAR(100) UNIQUE NOT NULL,
  payment_date DATE NOT NULL,
  
  -- Vendor/Payee Information
  vendor_id UUID REFERENCES vendors(id),
  vendor_name VARCHAR(255) NOT NULL,
  vendor_email VARCHAR(255),
  vendor_phone VARCHAR(20),
  vendor_address TEXT,
  
  -- Payment Details
  invoice_number VARCHAR(100),
  invoice_date DATE,
  amount DECIMAL(15,2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'USD',
  
  -- Budget Reference
  budget_id UUID NOT NULL REFERENCES budgets(id),
  cost_center VARCHAR(100),
  
  -- Description
  description TEXT NOT NULL,
  payment_for TEXT,
  
  -- Payment Terms
  payment_method VARCHAR(50),
  payment_terms VARCHAR(100),
  due_date DATE,
  discount_available DECIMAL(5,2),
  
  -- Supporting Documents
  receipt_url VARCHAR(500),
  invoice_url VARCHAR(500),
  po_number VARCHAR(100),
  
  -- Approval Status
  status VARCHAR(50) DEFAULT 'draft',
  submitted_by UUID NOT NULL REFERENCES users(id),
  submitted_at TIMESTAMP,
  
  -- Approvals
  approved_by UUID REFERENCES users(id),
  approved_at TIMESTAMP,
  approval_comments TEXT,
  
  -- Payment Tracking
  payment_status VARCHAR(50) DEFAULT 'pending',
  payment_date_actual DATE,
  payment_reference VARCHAR(100),
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_payment_memos_status ON payment_memos(status);
```
