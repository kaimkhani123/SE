---
name: code-review-skill
description: Review code changes for quality, security, and correctness
---

# Code Review

## Purpose

Systematically review code changes for correctness, security, quality, and adherence to project standards.

## When to Use

- Before merging any feature branch.
- When reviewing another agent's output.
- As part of the engineering loop's Review phase.

## Required Inputs

- Code diff or branch to review
- Related requirements and acceptance criteria

## Workflow

1. Read the full diff to understand the scope of changes.
2. **Correctness** — Does the code do what the requirement says? Are there logic errors?
3. **Security** — Are there injection risks, exposed secrets, missing validation, or auth gaps?
4. **Quality** — Does it follow naming conventions, architecture, and coding standards?
5. **Testing** — Are there sufficient tests? Do they cover edge cases?
6. **Performance** — Are there obvious performance issues (N+1 queries, unnecessary loops)?
7. **Maintainability** — Is the code readable? Would a future developer understand it?
8. Report findings with severity: critical, major, minor, suggestion.

## Expected Output

- Review findings with severity levels.
- Specific recommendations for each finding.
- Approval or request for changes.

## Completion Checklist

- [ ] Full diff reviewed
- [ ] Correctness verified
- [ ] Security reviewed
- [ ] Quality standards checked
- [ ] Test coverage evaluated
- [ ] Performance reviewed
- [ ] Findings documented with severity
