# Agent Management Framework — DeliveryPilot

## Overview

DeliveryPilot uses a hybrid agent management model with two distinct layers:

1. **Claude Code Agents** (`.claude/agents/`) — Build and maintain the DeliveryPilot application.
2. **Runtime AI Agents** (`src/lib/ai/agents/`) — Perform PMO workflows for users at runtime.

The Project Manager (Abdullah) controls priorities and approvals. The PMO Orchestrator coordinates all work and enforces the approval framework.

## Architecture

```
PM Lead (Abdullah)
       │
       ▼
PMO Orchestrator ─────────────────────────────────────
       │                                              │
       ├── Project Planning Agent (proposals, plans)  │
       ├── Task Intelligence Agent (task creation)    │
       ├── Odoo Integration Agent (data sync)         │
       ├── Sprint Planning Agent (sprints)            │
       ├── Daily Standup Agent (meetings)             │
       ├── Risk & Delivery Agent (health, risks)      │
       ├── Team & Resource Agent (workload)           │
       ├── Communication Agent (follow-ups)           │
       ├── Reporting Agent (reports, analytics)       │
       ├── QA Agent (validation)                      │
       └── Solution Architect (architecture)          │
                                                      │
       ◄── Validated results ─────────────────────────┘
```

## Claude Code Agents (Build-Time)

| Agent | Model | File | Purpose |
|-------|-------|------|---------|
| Lead Agent (Orchestrator) | Opus | `.claude/agents/lead-agent.md` | Coordinates work, delegates, enforces approvals |
| Solution Architect | Opus | `.claude/agents/solution-architect.md` | Architecture, scalability, security |
| Lead Developer | Sonnet | `.claude/agents/lead-developer.md` | Feature implementation, testing |
| Project Analyst | Sonnet | `.claude/agents/project-analyst.md` | Requirements, planning, task intelligence |
| QA Agent | Sonnet | `.claude/agents/qa-agent.md` | Code review, validation, QA |
| Integration Agent | Sonnet | `.claude/agents/integration-agent.md` | Odoo, Gmail, external services |

## Runtime AI Agents (Application)

Defined in `src/lib/ai/agents/definitions.ts`. Managed via `/agents` page.

| Agent | Model Tier | Skills | Approval Level |
|-------|-----------|--------|---------------|
| PMO Orchestrator | Default | — | Read |
| Project Planning | Default | proposal-analysis-and-project-planning | Prepare |
| Task Intelligence | Default | task-intelligence-documentation | Prepare |
| Odoo Integration | Default | odoo-integration-and-data-synchronization | Read |
| Sprint Planning | Default | sprint-planning-and-backlog-management | Prepare |
| Daily Standup | Lightweight | daily-standup-and-meeting-management | Read |
| Risk & Delivery | Default | project-risk-and-delivery-intelligence | Prepare |
| Team & Resource | Lightweight | team-resource-and-workload-management | Prepare |
| Communication | Default | communication-followup-management | Prepare |
| Reporting | Default | pmo-reporting-and-analytics | Read |
| Quality Assurance | Default | deliverypilot-quality-assurance | Read |

## Reusable Skills

Skills are shared operational capabilities used by agents. Defined in `.claude/skills/` and `src/lib/ai/agents/skill-definitions.ts`.

| Skill | Approval |
|-------|----------|
| proposal-analysis-and-project-planning | Required |
| task-intelligence-documentation | No |
| odoo-integration-and-data-synchronization | Writes only |
| sprint-planning-and-backlog-management | Required |
| daily-standup-and-meeting-management | No |
| project-risk-and-delivery-intelligence | No |
| team-resource-and-workload-management | Actions only |
| communication-followup-management | External only |
| pmo-reporting-and-analytics | Client reports only |
| deliverypilot-quality-assurance | No |
| software-architecture-and-engineering | No |

## Approval Framework

### Level 1: Read & Analyze — Auto-execute
Read records, analyze data, generate recommendations, prepare reports.

### Level 2: Prepare & Recommend — Draft until approved
Prepare tasks, sprint plans, draft emails, project updates.

### Level 3: Execute Consequential — Explicit PM approval
Create/update Odoo records, change ownership, change deadlines, send emails, deploy.

## Management Principles

1. **PM controls priorities** — Abdullah sets direction and approves consequential actions.
2. **Orchestrator coordinates** — Routes requests, selects agents, validates outputs.
3. **Hybrid assignment** — Simple tasks handled directly; complex tasks delegated.
4. **Parallel execution** — Independent agent work runs concurrently.
5. **Reuse before creating** — No new agents without clear justification.
6. **No consequential actions without approval** — Level 3 actions always require PM sign-off.

## API Endpoints

- `GET /api/agents` — List all agents, skills, and stats
- `PATCH /api/agents` — Enable/disable an agent
- `POST /api/agents/orchestrate` — Execute an orchestration request
- `PUT /api/agents/orchestrate` — Preview an execution plan (dry run)
- `GET /api/agents/executions` — List recent executions
- `GET /api/agents/executions?view=pending` — List pending approvals
- `PATCH /api/agents/executions` — Approve or reject an execution

## Documentation

- Agent specifications: `docs/AI-AGENT-SPECIFICATION.md`
- Model strategy: `docs/AI-MODEL-STRATEGY.md`
- Token efficiency: `docs/TOKEN-EFFICIENCY.md`
- Skill files: `.claude/skills/`
- Agent files: `.claude/agents/`

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
