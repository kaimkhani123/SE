---
name: engineering-loop
description: Standard development workflow — Understand, Plan, Build, Test, Review, Improve, Document
---

# Engineering Loop

## Purpose

Execute the standard Loop Engineering Workflow for any development task. Ensures consistent quality by following all phases before marking work complete.

## When to Use

- Starting any new feature, bug fix, or refactoring task.
- When you need a structured approach to implementation.

## Required Inputs

- Task description or requirement
- Relevant context (related files, prior decisions, constraints)

## Workflow

### 1. UNDERSTAND
- Read the requirement carefully.
- Inspect existing code that will be affected.
- Check `docs/DECISIONS-LOG.md` for relevant prior decisions.
- Identify constraints and dependencies.

### 2. PLAN
- Define the implementation approach.
- Break into discrete tasks.
- Identify risks and edge cases.
- Get approval for high-impact changes.

### 3. BUILD
- Implement changes incrementally.
- Follow the project's architecture and coding standards.
- One logical change per commit.

### 4. TEST
- Run existing tests to check for regressions.
- Write new tests for the changes.
- Validate functionality against the requirement.

### 5. REVIEW
- Check code quality, security, and maintainability.
- Verify adherence to project rules.
- Identify defects or missed edge cases.

### 6. IMPROVE
- Fix any issues found in review.
- Optimize only where justified by measurement.
- Re-run tests after changes.

### 7. DOCUMENT
- Update `docs/TASK-TRACKER.md` with progress.
- Log decisions in `docs/DECISIONS-LOG.md`.
- Update `docs/PROJECT-LOG.md` with milestones.
- Update any affected documentation.

## Expected Output

- Working, tested implementation.
- Updated documentation.
- Clean commit history.

## Completion Checklist

- [ ] Requirement understood and constraints identified
- [ ] Plan reviewed (approval obtained if high-impact)
- [ ] Code implemented following architecture and standards
- [ ] Tests written and passing
- [ ] Code reviewed for quality and security
- [ ] Issues fixed and re-validated
- [ ] Documentation updated
