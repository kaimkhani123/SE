---
name: task-intelligence-documentation
description: Transform natural-language requests into categorized tasks with prefixes, user stories, and acceptance criteria
---

# Task Intelligence & Documentation

## Purpose

Convert natural-language task requests into well-structured, categorized tasks with standardized prefixes, user stories, and measurable acceptance criteria.

## When to Use

- When creating tasks from verbal requests, emails, or meeting notes.
- When restructuring or improving existing task descriptions.
- When generating acceptance criteria for existing tasks.

## Required Inputs

- Task request or description in natural language
- Project context (name, type, current phase)

## Procedure

1. Parse the natural-language request.
2. Determine the task category and apply the correct prefix:
   - `[DEV]` — Development/technical implementation
   - `[FUNC]` — Functional configuration or business process
   - `[QA]` — Testing, validation, quality assurance
   - `[MGMT]` — Project management, coordination, planning
   - `[SUPPORT]` — Support, maintenance, troubleshooting
3. Generate a clear, specific task title.
4. Write a task description with context.
5. Write a user story: "As a [role], I want [feature] so that [benefit]."
6. Generate practical use cases (1–3).
7. Define measurable acceptance criteria (3–7 items).
8. Identify dependencies and relevant milestones.
9. Assess priority (Normal, Important, Urgent).
10. Validate the complete task for quality.

## Validation Rules

- Title must start with the correct prefix.
- Acceptance criteria must be measurable and testable.
- User story must follow As-a/I-want/So-that format.
- No vague or unmeasurable criteria (avoid "should work well").
- Avoid unnecessary subtask creation.
- Each task must be independently actionable.

## Output Format

```
Title: [PREFIX] Task title
Priority: Normal | Important | Urgent
User Story: As a ..., I want ..., so that ...
Description: ...
Use Cases:
1. ...
Acceptance Criteria:
- [ ] ...
Dependencies: ...
Milestone: ...
```

## Approval Required

No — task drafts can be generated automatically. Creating them in Odoo requires approval.
