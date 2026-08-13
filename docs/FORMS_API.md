# Forms API Documentation

## Business Case Form

### POST /api/v1/forms/business-case
Create a new business case.

**Request:**
```json
{
  "project_name": "Cloud Migration Initiative",
  "description": "Detailed description of the project",
  "department_id": "uuid",
  "total_budget": 500000,
  "capital_budget": 350000,
  "operational_budget": 150000,
  "start_date": "2024-01-15",
  "end_date": "2024-12-31",
  "expected_benefits": "Improved scalability and reduced infrastructure costs",
  "expected_roi": 35.5,
  "payback_period_months": 18,
  "risk_level": "medium",
  "risk_description": "Potential downtime during migration",
  "mitigation_strategy": "Phased migration approach with rollback plan"
}
```

### GET /api/v1/forms/business-case/:id
Retrieve business case details.

### PUT /api/v1/forms/business-case/:id
Update business case.

### POST /api/v1/forms/business-case/:id/submit
Submit for approval.

### POST /api/v1/forms/business-case/:id/approve
Approve business case.

### POST /api/v1/forms/business-case/:id/reject
Reject business case.

---

## Payment Memo Form

### POST /api/v1/forms/payment-memo
Create a new payment memo.

**Request:**
```json
{
  "vendor_name": "ABC Corporation",
  "invoice_number": "INV-2024-001",
  "invoice_date": "2024-01-15",
  "amount": 25000,
  "currency": "USD",
  "budget_id": "uuid",
  "cost_center": "CC-001",
  "description": "Professional Services",
  "payment_method": "wire_transfer",
  "payment_terms": "Net 30",
  "due_date": "2024-02-15"
}
```

### POST /api/v1/forms/payment-memo/:id/mark-paid
Mark payment as processed.

---

## Exception Approval Form

### POST /api/v1/forms/exception-approval
Create a new exception approval request.

**Request:**
```json
{
  "exception_title": "Emergency Budget Increase",
  "exception_description": "Critical infrastructure failure",
  "policy_violated": "Budget spending limit",
  "business_justification": "System downtime costs exceed replacement costs",
  "financial_impact": 150000,
  "risk_level": "high",
  "exception_start_date": "2024-01-20",
  "exception_end_date": "2024-01-22",
  "department_id": "uuid"
}
```

### POST /api/v1/forms/exception-approval/:id/approve/:level
Approve at specific level (1, 2, 3).

### POST /api/v1/forms/exception-approval/:id/reject/:level
Reject at specific level.

---

## Budget Transfer Form

### POST /api/v1/forms/budget-transfer
Create a new budget transfer request.

**Request:**
```json
{
  "source_budget_id": "uuid",
  "source_amount": 100000,
  "destination_budget_id": "uuid",
  "destination_amount": 100000,
  "transfer_date": "2024-01-20",
  "transfer_reason": "Reallocation due to project prioritization",
  "business_case": "Project A completed ahead of schedule",
  "urgency_level": "medium",
  "budget_year": 2024
}
```

### POST /api/v1/forms/budget-transfer/:id/approve/:level
Approve at specific level (source, destination, finance).

### POST /api/v1/forms/budget-transfer/:id/execute
Execute approved budget transfer.

---

## Legal Memo Form

### POST /api/v1/forms/legal-memo
Create a new legal memo.

**Request:**
```json
{
  "subject": "Compliance Assessment - New Data Protection Regulations",
  "legal_issue_description": "Assessment of impact of new GDPR requirements",
  "background_context": "Company operates in EU",
  "applicable_regulations": "GDPR, CCPA, local data protection laws",
  "risk_level": "high",
  "risk_exposure_amount": 5000000,
  "legal_analysis": "Detailed analysis of regulatory requirements",
  "recommended_actions": "Implement privacy by design, update policies",
  "action_priority": "urgent",
  "confidential": true,
  "access_restriction_level": "executive"
}
```

### POST /api/v1/forms/legal-memo/:id/submit-for-review
Submit to legal counsel.

### POST /api/v1/forms/legal-memo/:id/review-complete
Mark legal counsel review as complete.

### POST /api/v1/forms/legal-memo/:id/approve
Executive approval.

---

## List All Forms

```
GET /api/v1/forms/{form-type}?status=approved&department_id=uuid&page=1&limit=20
```
