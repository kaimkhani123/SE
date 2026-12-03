---
name: project-planning
description: Create or update the project development plan
---

# Project Planning

## Purpose

Create a structured development plan that breaks requirements into phases, tasks, and deliverables with clear dependencies and timelines.

## When to Use

- After requirements analysis is complete.
- When re-planning due to scope or priority changes.
- At the start of a new development phase.

## Required Inputs

- Documented requirements from `docs/REQUIREMENTS.md`
- Architecture from `docs/ARCHITECTURE.md`
- Current project status from `docs/TASK-TRACKER.md`

## Workflow

1. Review requirements and architecture.
2. Break work into phases with clear milestones.
3. Define tasks within each phase.
4. Identify dependencies between tasks.
5. Estimate effort for each task.
6. Identify risks and mitigations (update `docs/RISK-REGISTER.md`).
7. Recommend agent assignments if parallel work is possible.
8. Document the plan in `docs/DEVELOPMENT-PLAN.md`.
9. Create task entries in `docs/TASK-TRACKER.md`.
10. Get Project Manager approval before execution.

## Expected Output

- Complete `docs/DEVELOPMENT-PLAN.md` with phases, tasks, and dependencies.
- Task entries in `docs/TASK-TRACKER.md`.
- Updated `docs/RISK-REGISTER.md`.

## Completion Checklist

- [ ] All requirements mapped to tasks
- [ ] Dependencies identified
- [ ] Effort estimated
- [ ] Risks documented
- [ ] Plan approved by Project Manager
- [ ] Task tracker populated
