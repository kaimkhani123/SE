---
name: feature-development
description: Implement a feature following the full engineering loop
---

# Feature Development

## Purpose

Implement a single feature from requirement through to tested, documented, committed code.

## When to Use

- When implementing a new feature or user story.
- When making a significant enhancement to existing functionality.

## Required Inputs

- Feature requirement with acceptance criteria
- Relevant architecture context from `docs/ARCHITECTURE.md`

## Workflow

1. **Understand** — Read the requirement and acceptance criteria. Inspect related code.
2. **Plan** — Define the implementation approach. Identify files to create or modify. Note risks.
3. **Branch** — Create a feature branch: `feature/short-description`.
4. **Build** — Implement incrementally. Follow architecture and coding standards.
5. **Test** — Write tests covering the acceptance criteria. Run the full test suite.
6. **Review** — Self-review for quality, security, and maintainability.
7. **Fix** — Address any issues found. Re-run tests.
8. **Commit** — Clean commits with descriptive messages.
9. **Document** — Update task tracker, decisions log, and any user-facing docs.

## Expected Output

- Working feature on a feature branch.
- Tests passing.
- Documentation updated.

## Completion Checklist

- [ ] Feature meets all acceptance criteria
- [ ] Tests written and passing
- [ ] No regressions in existing tests
- [ ] Code follows project standards
- [ ] Security reviewed
- [ ] Documentation updated
- [ ] Clean commit history on feature branch
