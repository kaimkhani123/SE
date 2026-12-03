# Project Name

> Replace this with your project name and a one-line description.

## Overview

This is a general-purpose software engineering environment built for reuse across different project types. It includes a standardized project structure, development workflow, coding standards, and an agent management framework for Claude Code.

## Project Structure

```
├── .claude/          — Claude Code configuration (agents, skills, rules)
├── docs/             — Project documentation
├── src/              — Source code
├── tests/            — Test files
├── database/         — Database schemas, migrations, seeds
├── scripts/          — Utility and automation scripts
├── .github/          — GitHub workflows and templates
├── CLAUDE.md         — Claude Code operating instructions
├── AGENTS.md         — Agent management framework
└── .env.example      — Environment variable template
```

## Getting Started

1. Clone this repository.
2. Copy `.env.example` to `.env` and fill in your values.
3. Install dependencies (varies by stack — update this section when chosen).
4. Read `docs/PROJECT-OVERVIEW.md` for project context.
5. Check `docs/TASK-TRACKER.md` for current work status.

## Development Workflow

This project follows the **Loop Engineering Workflow**:

**Understand → Plan → Build → Test → Review → Improve → Document**

See `CLAUDE.md` for full details.

## Documentation

| Document | Purpose |
|----------|---------|
| `docs/PROJECT-OVERVIEW.md` | Project background and goals |
| `docs/REQUIREMENTS.md` | Functional and non-functional requirements |
| `docs/ARCHITECTURE.md` | System architecture and design |
| `docs/DEVELOPMENT-PLAN.md` | Implementation roadmap |
| `docs/TASK-TRACKER.md` | Current task status |
| `docs/DECISIONS-LOG.md` | Technical and architectural decisions |
| `docs/RISK-REGISTER.md` | Identified risks and mitigations |
| `docs/TEST-PLAN.md` | Testing strategy |
| `docs/TEST-RESULTS.md` | Test execution results |
| `docs/DEPLOYMENT-GUIDE.md` | Deployment procedures |
| `docs/PROJECT-LOG.md` | Development history and milestones |

## License

Specify your license here.
