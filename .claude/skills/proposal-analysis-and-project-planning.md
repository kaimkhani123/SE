---
name: proposal-analysis-and-project-planning
description: Analyze client proposals/SOWs and generate structured project plans with milestones and tasks
---

# Proposal Analysis & Project Planning

## Purpose

Analyze client proposals to extract requirements, deliverables, assumptions, and generate structured project plans with milestones and task breakdowns.

## When to Use

- When a new client proposal or SOW needs analysis.
- When converting a proposal into a project plan.
- When re-planning due to scope changes.

## Required Inputs

- Proposal document or SOW text
- Client name and project type
- Target start date (optional)

## Procedure

1. Read and understand the full proposal.
2. Extract project objectives and business requirements.
3. Identify in-scope and out-of-scope activities.
4. List deliverables with measurable completion criteria.
5. Document assumptions and constraints.
6. Define milestones with target dates.
7. Break milestones into main tasks.
8. Establish task-to-milestone relationships.
9. Identify dependencies between tasks.
10. Flag risks and open questions.
11. Generate the structured project plan document.
12. Update `docs/TASK-TRACKER.md` with resulting tasks.

## Validation Rules

- Every deliverable must map to at least one milestone.
- Every milestone must have at least one task.
- No orphan tasks without milestone assignment.
- Dependencies must not create circular references.
- Assumptions must be explicitly stated.
- Scope boundaries must be clear.

## Output Format

Structured plan with:
- Executive summary
- Scope (in/out)
- Deliverables and assumptions
- Milestones with target dates
- Tasks grouped by milestone with dependencies
- Risks and open questions

## Approval Required

Yes — project plans must be reviewed before execution begins.
