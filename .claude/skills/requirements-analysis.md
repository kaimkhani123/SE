---
name: requirements-analysis
description: Analyze and document project requirements systematically
---

# Requirements Analysis

## Purpose

Systematically analyze, clarify, and document functional and non-functional requirements for a project or feature.

## When to Use

- At the start of a new project or major feature.
- When requirements are unclear or incomplete.
- When validating existing requirements against implementation.

## Required Inputs

- Raw requirements (user stories, feature requests, specifications)
- Project context from `docs/PROJECT-OVERVIEW.md`

## Workflow

1. Read and understand the raw requirements.
2. Identify ambiguities, gaps, and contradictions.
3. Clarify with the Project Manager as needed.
4. Break requirements into functional and non-functional categories.
5. Define acceptance criteria for each requirement.
6. Identify constraints and dependencies.
7. Prioritize requirements (must-have, should-have, nice-to-have).
8. Document in `docs/REQUIREMENTS.md`.
9. Update `docs/TASK-TRACKER.md` with resulting tasks.
10. Log any requirement decisions in `docs/DECISIONS-LOG.md`.

## Expected Output

- Complete `docs/REQUIREMENTS.md` with prioritized, testable requirements.
- Task entries in `docs/TASK-TRACKER.md`.

## Completion Checklist

- [ ] All requirements documented with clear acceptance criteria
- [ ] Ambiguities resolved or flagged for clarification
- [ ] Requirements prioritized
- [ ] Dependencies identified
- [ ] Task tracker updated
