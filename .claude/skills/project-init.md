---
name: project-init
description: Initialize a new project with the chosen technology stack
---

# Project Initialization

## Purpose

Set up a new project with the chosen technology stack, installing dependencies, configuring tooling, and adapting the general environment to the specific project needs.

## When to Use

- When starting a new project after the general environment is in place.
- When adding a technology stack to this environment.

## Required Inputs

- Project name and description
- Technology stack choices (language, framework, database, etc.)
- Target platform (web, mobile, CLI, API, etc.)

## Workflow

1. Update `docs/PROJECT-OVERVIEW.md` with project details.
2. Install and configure the chosen framework/language.
3. Set up the build system and dev server.
4. Configure linting and formatting tools.
5. Set up the testing framework.
6. Update `.gitignore` for stack-specific exclusions.
7. Update `.env.example` with required variables.
8. Configure CI/CD in `.github/workflows/` if needed.
9. Update `docs/ARCHITECTURE.md` with technology choices.
10. Log the technology decision in `docs/DECISIONS-LOG.md`.
11. Update `README.md` with setup instructions.

## Expected Output

- Configured project with the chosen stack.
- Dev server or build running successfully.
- Testing framework configured and a sample test passing.
- Updated documentation.

## Completion Checklist

- [ ] Framework/language installed and configured
- [ ] Build/dev server works
- [ ] Linting and formatting configured
- [ ] Test framework set up with passing sample test
- [ ] Documentation updated (ARCHITECTURE, DECISIONS-LOG, README)
- [ ] .gitignore and .env.example updated
