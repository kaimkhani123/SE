---
name: documentation-management
description: Update and maintain project documentation
---

# Documentation Management

## Purpose

Keep project documentation current, accurate, and useful throughout the development lifecycle.

## When to Use

- After completing a feature or milestone.
- When architecture or requirements change.
- When making technical decisions.
- During the Document phase of the engineering loop.

## Required Inputs

- Changes that need to be documented
- Current state of documentation in `docs/`

## Workflow

1. Identify which documents need updating.
2. Update `docs/TASK-TRACKER.md` with current task status.
3. Log decisions in `docs/DECISIONS-LOG.md` using the standard template.
4. Update `docs/PROJECT-LOG.md` with milestones.
5. Update `docs/ARCHITECTURE.md` if the system design changed.
6. Update `docs/REQUIREMENTS.md` if scope changed.
7. Update `README.md` if setup or usage changed.
8. Update `docs/TEST-PLAN.md` if testing strategy changed.
9. Record test results in `docs/TEST-RESULTS.md`.
10. Remove outdated information — do not leave contradictions.

## Expected Output

- All affected documentation updated and consistent.
- No stale or contradictory information.

## Completion Checklist

- [ ] Task tracker reflects current status
- [ ] Decisions logged with rationale
- [ ] Architecture docs match implementation
- [ ] README is accurate
- [ ] No contradictions between documents
