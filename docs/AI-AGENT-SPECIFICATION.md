# AI Agent Specification — DeliveryPilot

## Overview

DeliveryPilot uses a coordinated AI agent framework with two distinct layers:

- **Claude Code Agents** — Build-time agents that develop and maintain the application.
- **Runtime AI Agents** — Application-level agents that perform PMO workflows for users.

Both layers share the same reusable skills, approval framework, and model strategy.

## Agent Roster

### PMO Orchestrator (Lead Agent)

- **Build-time:** `.claude/agents/lead-agent.md` (Opus)
- **Runtime:** `src/lib/ai/agents/definitions.ts` → `orchestrator`
- **Purpose:** Coordinate all work, route requests, select agents, validate outputs, enforce approvals.
- **Scope:** Request decomposition, agent selection, execution planning, output validation, approval enforcement.
- **Restrictions:** Cannot bypass approval requirements. Must validate all agent outputs.

### Project Planning Agent

- **Build-time:** `.claude/agents/project-analyst.md` (Sonnet)
- **Runtime:** `project-planning`
- **Purpose:** Analyze proposals, extract requirements, generate project plans with milestones.
- **Skills:** `proposal-analysis-and-project-planning`, `task-intelligence-documentation`
- **Approval:** Prepare (Level 2) — plans are drafts until approved.

### Task Intelligence Agent

- **Runtime:** `task-intelligence`
- **Purpose:** Categorize tasks with prefixes, generate user stories, acceptance criteria.
- **Skills:** `task-intelligence-documentation`
- **Approval:** Prepare (Level 2) — task structures are drafts.

### Odoo Integration Agent

- **Build-time:** `.claude/agents/integration-agent.md` (Sonnet)
- **Runtime:** `odoo-integration`
- **Purpose:** Read/sync with Odoo ERP, manage mapping, detect duplicates.
- **Skills:** `odoo-integration-and-data-synchronization`
- **Approval:** Read (Level 1) by default. Write operations require Level 3.
- **Restrictions:** Read-only default. Never expose credentials.

### Sprint Planning Agent

- **Runtime:** `sprint-planning`
- **Purpose:** Analyze backlog, assess capacity, prepare sprint plans.
- **Skills:** `sprint-planning-and-backlog-management`
- **Approval:** Prepare (Level 2) — sprint scope requires PM approval.

### Daily Standup Agent

- **Runtime:** `daily-standup`
- **Purpose:** Prepare standup agendas, track progress, generate meeting summaries.
- **Skills:** `daily-standup-and-meeting-management`
- **Approval:** Read (Level 1) — informational output.

### Risk & Delivery Intelligence Agent

- **Runtime:** `risk-delivery`
- **Purpose:** Monitor health, detect overdue items, identify risks, recommend mitigations.
- **Skills:** `project-risk-and-delivery-intelligence`
- **Approval:** Prepare (Level 2) — recommendations, not autonomous actions.

### Team & Resource Agent

- **Runtime:** `team-resource`
- **Purpose:** Analyze workload, detect conflicts, recommend redistribution.
- **Skills:** `team-resource-and-workload-management`
- **Approval:** Prepare (Level 2). Reassignment requires Level 3.
- **Restrictions:** Do not infer individual performance from incomplete data.

### Communication & Follow-up Agent

- **Runtime:** `communication`
- **Purpose:** Prepare follow-ups, draft client responses, track commitments.
- **Skills:** `communication-followup-management`
- **Approval:** Prepare (Level 2). Client emails require Level 3.
- **Restrictions:** Client messages remain drafts until approved.

### Reporting & Analytics Agent

- **Runtime:** `reporting`
- **Purpose:** Generate daily/weekly/monthly/sprint/client reports.
- **Skills:** `pmo-reporting-and-analytics`
- **Approval:** Read (Level 1). Client-facing reports require review.

### Quality Assurance Agent

- **Build-time:** `.claude/agents/qa-agent.md` (Sonnet)
- **Runtime:** `quality-assurance`
- **Purpose:** Validate plans, task structures, acceptance criteria, sync results.
- **Skills:** `deliverypilot-quality-assurance`
- **Approval:** Read (Level 1) — reports findings, does not suppress them.

### Solution Architect

- **Build-time:** `.claude/agents/solution-architect.md` (Opus)
- **Purpose:** Architecture reviews, scalability analysis, security concerns.
- **Skills:** `software-architecture-and-engineering`

### Lead Developer

- **Build-time:** `.claude/agents/lead-developer.md` (Sonnet)
- **Purpose:** Implement features, write tests, follow architecture standards.

## Approval Framework

### Level 1: Read & Analyze
Auto-execute within authorized permissions.
Examples: read records, analyze data, generate reports, prepare recommendations.

### Level 2: Prepare & Recommend
Generated automatically but remain drafts until approved for consequential changes.
Examples: prepare tasks, sprint plans, draft emails, project updates.

### Level 3: Execute Consequential Actions
Require explicit PM approval. Auditable.
Examples: create/update Odoo records, change ownership, change deadlines, send client emails, deploy.

## Execution Lifecycle

```
Request → Context → Plan → Assign → Execute → Validate → Approve (if needed) → Act → Verify → Log
```

Each execution tracks: ID, agent, skill, input/output, status, timestamps, dependencies, approval status, errors, model used, tokens used.

## Agent Collaboration Workflows

### New Project Planning
1. Project Planning Agent analyzes the proposal.
2. Task Intelligence Agent structures tasks.
3. Odoo Integration Agent checks for existing project.
4. Risk Agent identifies delivery risks.
5. QA Agent validates the plan.
6. Orchestrator consolidates and presents for PM approval.

### Sprint Planning
1. Odoo Integration Agent retrieves backlog.
2. Team & Resource Agent analyzes capacity.
3. Risk Agent identifies dependency concerns.
4. Sprint Planning Agent prepares the sprint.
5. QA Agent validates task selection.
6. Orchestrator presents for PM approval.

## Model Strategy

| Tier | Model | Used By |
|------|-------|---------|
| Lightweight | Claude Haiku 5.5 | Daily Standup, Team & Resource |
| Default | Claude Sonnet 5.5 | Most agents |
| Complex | Claude Opus 5.5 | Orchestrator (escalation), Solution Architect |

See `docs/AI-MODEL-STRATEGY.md` for routing details.

## Agent Quality & Safety

Every agent must:
- Follow its defined scope.
- Use authorized data only.
- Respect approval requirements.
- Distinguish facts from assumptions.
- Avoid fabricated information.
- Return structured, verifiable outputs.
- Report incomplete work honestly.
- Avoid duplicate operations.
