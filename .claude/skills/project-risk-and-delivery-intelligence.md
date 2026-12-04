---
name: project-risk-and-delivery-intelligence
description: Monitor project health, detect risks, overdue items, and delivery concerns
---

# Project Risk & Delivery Intelligence

## Purpose

Monitor project health indicators, detect overdue tasks and delayed milestones, identify delivery risks, and recommend mitigations.

## When to Use

- During project health reviews.
- When generating risk assessments.
- When delivery concerns arise.
- As input to weekly/monthly reports.

## Required Inputs

- Project data (tasks, milestones, deadlines from Odoo)
- Current date for overdue calculations
- Historical delivery data (optional)

## Procedure

1. Retrieve project tasks and milestones from Odoo.
2. Calculate overdue tasks (deadline < today, status != done).
3. Identify delayed milestones based on task completion.
4. Analyze dependency chains for bottlenecks.
5. Identify pending client approvals blocking progress.
6. Score project health: Green (on track), Amber (at risk), Red (delayed).
7. Detect potential delivery risks using pattern analysis.
8. Recommend specific, actionable mitigation steps.
9. Prepare escalation items for management review.
10. Compare planned vs actual progress.

## Validation Rules

- Risk scores must be based on data, not assumptions.
- Overdue calculations must use the current date.
- Mitigations must be actionable and specific.
- Escalations are recommendations — not autonomous decisions.
- Do not fabricate risk scores or invented metrics.

## Output Format

Risk report with:
- Project health score (Green/Amber/Red) with justification
- Overdue tasks (count, details, days overdue)
- Delayed milestones
- Top risks by severity (probability x impact)
- Dependency bottlenecks
- Pending client approvals
- Recommended mitigations
- Escalation items

## Approval Required

No — risk analysis is informational. Escalation actions require PM approval.
