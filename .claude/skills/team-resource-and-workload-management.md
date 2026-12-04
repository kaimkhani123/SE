---
name: team-resource-and-workload-management
description: Analyze task distribution, identify resource conflicts, and recommend workload adjustments
---

# Team Resource & Workload Management

## Purpose

Analyze task distribution across team members, identify resource conflicts, review workload balance, and recommend adjustments.

## When to Use

- During sprint planning to balance workload.
- When resource conflicts arise.
- For capacity reviews before taking on new work.

## Required Inputs

- Team members and their current assignments (from Odoo)
- Task list with assignments and estimates

## Procedure

1. Retrieve team assignments from Odoo user_ids and user_id fields.
2. Calculate task distribution per team member.
3. Identify overloaded members (above average task count with tight deadlines).
4. Identify underloaded members.
5. Detect resource conflicts (same person assigned to multiple projects with overlapping deadlines).
6. Find unassigned tasks that need owners.
7. Recommend task redistribution considering skill match.
8. Identify cross-team dependencies.

## Validation Rules

- Do not infer individual performance from task completion data alone.
- Redistribution is advisory — requires PM approval to execute.
- Consider skill match when recommending reassignment.
- Capacity numbers are estimates, not guarantees.

## Output Format

Workload report with:
- Per-person task count and status breakdown
- Utilization assessment (over/under/balanced)
- Resource conflicts detected
- Unassigned tasks
- Redistribution recommendations
- Cross-team dependencies

## Approval Required

No for analysis. Yes for any reassignment actions.
