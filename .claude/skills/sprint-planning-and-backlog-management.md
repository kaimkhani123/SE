---
name: sprint-planning-and-backlog-management
description: Analyze backlog, assess capacity, and prepare sprint plans with objectives and task selection
---

# Sprint Planning & Backlog Management

## Purpose

Analyze the project backlog, review priorities and dependencies, assess team capacity, and prepare sprint plans.

## When to Use

- At sprint boundaries (planning new sprints).
- During backlog refinement sessions.
- When sprint adjustments are needed mid-sprint.

## Required Inputs

- Current backlog with priorities and estimates
- Sprint duration and team size
- Previous sprint results (optional, for velocity)

## Procedure

1. Retrieve current backlog from Odoo.
2. Review task priorities, deadlines, and dependencies.
3. Analyze team capacity (advisory — based on available assignment data).
4. Review previous sprint velocity if available.
5. Recommend 2–4 sprint objectives aligned with project milestones.
6. Select tasks for the sprint based on priority, capacity, and dependencies.
7. Identify workload imbalances across team members.
8. Flag dependency risks that could block sprint completion.
9. Note carry-over items from previous sprints.
10. Generate the sprint plan document.

## Validation Rules

- Sprint scope must not exceed estimated capacity.
- High-priority items must be included before lower-priority ones.
- Dependencies must be sequenced correctly within the sprint.
- Carry-over items must be explicitly noted with reasons.
- Sprint objectives must be specific and measurable.

## Output Format

Sprint plan with:
- Sprint number, dates, team
- Sprint objectives (2–4)
- Selected tasks with assignments and estimates
- Capacity analysis summary
- Dependency and risk notes
- Carry-over items from previous sprint

## Approval Required

Yes — sprint scope must be approved before execution.
