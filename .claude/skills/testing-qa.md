---
name: testing-qa
description: Run tests, validate quality, and record results
---

# Testing and QA

## Purpose

Execute the project's test suite, validate code quality, and record results systematically.

## When to Use

- After implementing a feature or bug fix.
- Before merging a branch.
- As part of a release validation.

## Required Inputs

- Code changes to validate
- Test plan from `docs/TEST-PLAN.md`
- Acceptance criteria for the feature

## Workflow

1. Run the full test suite.
2. Run linting and type checking.
3. Verify acceptance criteria are covered by tests.
4. Check test coverage meets targets (80% minimum, 100% for critical paths).
5. Test edge cases and error scenarios.
6. For UI changes: test in a browser and verify visually.
7. Record results in `docs/TEST-RESULTS.md`.
8. Report any failures with reproduction steps.

## Expected Output

- Test execution results recorded in `docs/TEST-RESULTS.md`.
- List of failures with details (if any).
- Coverage report.

## Completion Checklist

- [ ] All tests passing
- [ ] Linting and type checking clean
- [ ] Coverage targets met
- [ ] Edge cases tested
- [ ] Results recorded in TEST-RESULTS.md
- [ ] No regressions identified
