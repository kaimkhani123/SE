# Claude Code — Project Instructions

## Purpose

This is a general-purpose software engineering environment. It provides a reusable project structure, development workflow, coding standards, and agent management framework that can be adapted to any project type.

## Operating Instructions

- Read this file at the start of every conversation.
- Check `docs/TASK-TRACKER.md` for current work status before starting new tasks.
- Check `docs/DECISIONS-LOG.md` before making architectural choices — a prior decision may already cover it.
- Follow the Loop Engineering Workflow (Understand → Plan → Build → Test → Review → Improve → Document).
- Work incrementally. Do not implement large changes in a single step.
- Ask for approval before high-impact changes (architecture, database schema, deployments, destructive operations).

## Engineering Workflow

1. **Understand** — Read the requirement. Inspect existing code. Identify constraints.
2. **Plan** — Prepare the approach. Define tasks. Identify risks. Get approval if needed.
3. **Build** — Implement approved changes. Follow architecture and conventions.
4. **Test** — Run tests. Validate functionality. Report actual results.
5. **Review** — Check quality, security, maintainability. Identify defects.
6. **Improve** — Fix issues. Optimize where justified. Re-validate.
7. **Document** — Update docs, decisions log, task tracker, and project log.

## Coding Standards

- Use clear, descriptive names for variables, functions, classes, and files.
- Follow the language-specific conventions of the chosen stack.
- Keep functions small and single-purpose.
- Avoid premature abstraction — prefer clarity over cleverness.
- No dead code, no commented-out blocks left in production code.
- Handle errors at system boundaries; trust internal code paths.

## Security Expectations

- Never commit secrets, credentials, API keys, or tokens.
- Use environment variables for all sensitive configuration.
- Validate all external input (user input, API responses, file uploads).
- Follow OWASP Top 10 guidelines.
- Review dependencies for known vulnerabilities before adding them.

## Testing Expectations

- Write tests for new features and bug fixes.
- Tests must be deterministic and independent.
- Maintain a test plan in `docs/TEST-PLAN.md`.
- Record test results in `docs/TEST-RESULTS.md`.
- Do not ship code that fails existing tests.

## Documentation Requirements

- Keep `docs/PROJECT-OVERVIEW.md` current with project scope and goals.
- Log architectural and technical decisions in `docs/DECISIONS-LOG.md`.
- Track all tasks in `docs/TASK-TRACKER.md`.
- Record development milestones in `docs/PROJECT-LOG.md`.
- Update `README.md` when setup steps or usage changes.

## Git Standards

- Write clear, descriptive commit messages.
- One logical change per commit.
- Use feature branches for new work.
- Do not force-push to shared branches.
- Do not commit generated files, build outputs, or dependencies.
- Review `git status` before every commit.

## Project Approval Requirements

The following require explicit human approval before execution:

- Changes to database schema in production
- Deployment to staging or production
- Destructive git operations (force push, hard reset, branch deletion)
- Adding new external service integrations
- Changes to authentication or authorization logic
- Modifications to CI/CD pipelines

## Agent Management

- Agent definitions are stored in `.claude/agents/`.
- The Lead Agent coordinates all delegated work.
- Do not create new agents without justification — reuse existing ones.
- Each agent must have a defined scope, deliverables, and acceptance criteria.
- See `AGENTS.md` for the full agent management framework.

## Rules

Engineering rules are stored in `.claude/rules/` and are loaded automatically. They cover code quality, security, architecture, testing, git practices, and more.

## Skills

Reusable workflow skills are stored in `.claude/skills/`. Use them for standardized processes like feature development, testing, code review, and documentation.
