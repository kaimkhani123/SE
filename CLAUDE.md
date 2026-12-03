# Claude Code — DeliveryPilot Project Instructions

## Product Identity

- **Product:** DeliveryPilot
- **Dashboard:** PMO Dashboard
- **Workspace:** Abdullah's Workspace
- **Objective:** AI-powered Project Management Automation System for ERP implementations, software projects, AI projects, teams, tasks, meetings, client communication, reporting, risks, and project delivery.

## Operating Instructions

- Read this file at the start of every conversation.
- Check `docs/TASK-TRACKER.md` for current work status before starting new tasks.
- Check `docs/DECISIONS-LOG.md` before making architectural choices.
- Follow the Loop Engineering Workflow (Understand → Plan → Build → Test → Review → Improve → Document).
- Work incrementally. Do not implement large changes in a single step.
- Ask for approval before high-impact changes (architecture, database schema, deployments, destructive operations).

## Model Strategy

See `docs/AI-MODEL-STRATEGY.md` for full details.

- **Default (Sonnet 5.5):** Feature development, integrations, testing, code review.
- **Lightweight (Haiku 5.5):** Classification, extraction, summaries, formatting.
- **Complex (Opus 5.5):** Architecture, security reviews, difficult debugging, major decisions.
- Do not use Opus for routine edits. Do not use Haiku for critical decisions.
- Do not auto-escalate to a more expensive model on failure — diagnose first.

## Agent Strategy

See `docs/AI-AGENT-SPECIFICATION.md` and `AGENTS.md` for details.

- Agent definitions are in `.claude/agents/`.
- The Lead Agent coordinates all delegated work.
- Do not create new agents without justification — reuse existing ones.
- Agents must not perform consequential production actions without approval.

## Token Efficiency

See `docs/TOKEN-EFFICIENCY.md` for the full policy.

- Do not read the entire repository repeatedly — use targeted searches.
- Do not duplicate rules across files — reference them.
- Load only files relevant to the current task.
- End each task with a concise report: work done, files changed, tests run, issues, next step.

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
- Maintain type safety throughout.

## Security

- Never commit secrets, credentials, API keys, or tokens.
- Use environment variables for all sensitive configuration.
- Validate all external input. Follow OWASP Top 10.
- OAuth tokens stored server-side only. Never in frontend bundles or logs.
- See `.claude/rules/03-security.md` for full security rules.

## Approval Requirements

Require explicit human approval before:

- Production deployment
- Sending external emails or messages
- Creating or changing consequential production records
- Reassigning important tasks or changing deadlines/scope
- Deleting records
- Modifying production Odoo data
- Changes to authentication/authorization logic
- Destructive git operations
- CI/CD pipeline modifications

## Git and Deployment

- Production branch: `main`
- Staging: Vercel Preview with separate staging database
- Production deployment: manual approval required
- One logical change per commit. Feature branches for new work.
- See `docs/DEPLOYMENT-GUIDE.md` for deployment procedures.

## Documentation

- Project docs are in `docs/`. Update them as implementation changes.
- Do not create duplicate documentation files.
- Reference detailed docs instead of copying content.
- Engineering rules: `.claude/rules/` (auto-loaded).
- Workflow skills: `.claude/skills/`.
