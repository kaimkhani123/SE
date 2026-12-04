---
name: pmo-reporting-and-analytics
description: Generate structured PMO reports — daily, weekly, monthly, sprint, and client-facing
---

# PMO Reporting & Analytics

## Purpose

Generate structured PMO reports for different audiences and frequencies: daily PM briefs, weekly summaries, monthly management reports, sprint reports, and client-facing status updates.

## When to Use

- When generating any type of PMO report.
- When preparing analytics summaries.
- When comparing planned vs actual delivery.

## Required Inputs

- Report type (daily / weekly / monthly / sprint / client / health)
- Date range
- Project scope (single project or portfolio-wide)

## Procedure

1. Determine report type, scope, and audience.
2. Retrieve relevant data from Odoo (tasks, milestones, stages).
3. Calculate key metrics:
   - Task completion rate
   - Overdue item count
   - Sprint velocity (if applicable)
   - Planned vs actual progress
4. Summarize progress and achievements for the period.
5. Identify active risks and blockers.
6. List decisions required from leadership.
7. Format according to report type standards.
8. Flag client-facing reports for PM review.

## Report Types

| Type | Audience | Frequency | Key Sections |
|------|----------|-----------|--------------|
| Daily Brief | PM | Daily | Health overview, overdue tasks, today's priorities |
| Weekly Summary | Leadership | Weekly | Executive summary, completed/in-progress, risks |
| Monthly Report | Management | Monthly | Portfolio overview, KPIs, trends, forecasts |
| Sprint Report | Team/PM | Per sprint | Objectives, completed, velocity, retrospective |
| Client Report | Client | As needed | Progress, milestones, decisions needed |
| Health Report | PM | On demand | Per-project health scores, risk heat map |

## Validation Rules

- Metrics must be calculated from actual Odoo data.
- Client-facing reports require PM review before distribution.
- No fabricated progress or invented metrics.
- Comparisons must use consistent time periods.
- Include data freshness timestamp.

## Approval Required

No for internal reports. Yes for client-facing reports before distribution.
