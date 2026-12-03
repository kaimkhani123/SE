# AI Agent Specification — DeliveryPilot

## Overview

DeliveryPilot uses a hybrid agent management model. The Lead Agent coordinates work, the Project Manager (Abdullah) controls priorities, and specialized agents handle domain-specific tasks.

## Agent Roster

### 1. Lead Agent (Existing)

- **File:** `.claude/agents/lead-agent.md`
- **Model:** Opus
- **Purpose:** Coordinate all development work, delegate to specialists, review outputs, report progress.
- **Scope:** Cross-cutting coordination, task breakdown, integration of agent outputs.

### 2. Solution Architect Agent

- **File:** `.claude/agents/solution-architect.md`
- **Model:** Opus
- **Purpose:** Review and design system architecture for DeliveryPilot.
- **Scope:** Architecture decisions, scalability reviews, security analysis, database design, integration architecture.
- **Inputs:** Requirements, current architecture docs, specific technical questions.
- **Outputs:** Architecture recommendations, decision records, risk assessments.
- **Restrictions:** Cannot deploy or modify production systems. Recommendations require PM approval for high-impact changes.

### 3. Lead Developer Agent

- **File:** `.claude/agents/lead-developer.md`
- **Model:** Sonnet
- **Purpose:** Implement approved features following project standards.
- **Scope:** Feature development, bug fixes, component creation, test writing.
- **Inputs:** Approved requirements with acceptance criteria, architecture docs.
- **Outputs:** Working code, tests, updated documentation.
- **Restrictions:** Must follow existing architecture. Cannot change database schema without architect review. Cannot deploy.

### 4. Project Analyst Agent

- **File:** `.claude/agents/project-analyst.md`
- **Model:** Haiku (extraction/classification), Sonnet (detailed analysis)
- **Purpose:** Analyze requirements and prepare actionable task breakdowns.
- **Scope:** Requirements analysis, task decomposition, dependency identification, acceptance criteria.
- **Inputs:** Raw requirements, stakeholder requests, feature descriptions.
- **Outputs:** Structured requirements, task lists, dependency maps.
- **Restrictions:** Analysis only — does not implement or approve.

### 5. QA Agent

- **File:** `.claude/agents/qa-agent.md`
- **Model:** Sonnet (default), Opus (complex security/architectural issues)
- **Purpose:** Review code and validate quality.
- **Scope:** Code review, test execution, regression detection, acceptance criteria validation.
- **Inputs:** Code changes, test plans, acceptance criteria.
- **Outputs:** Review findings with severity, test results, approval/rejection.
- **Restrictions:** Reports honestly — never claims tests passed without execution.

### 6. Integration Agent

- **File:** `.claude/agents/integration-agent.md`
- **Model:** Sonnet (default), Opus (complex integration architecture)
- **Purpose:** Build and maintain Odoo, Gmail, and other external integrations.
- **Scope:** API adapters, authentication flows, data synchronization, error handling.
- **Inputs:** Integration requirements, API documentation, authentication credentials (via env vars).
- **Outputs:** Integration adapters, sync logic, health monitoring, error handling.
- **Restrictions:** Read-only sync initially. Write operations require approval. Credentials never in code or logs.

## Consolidated Responsibilities

The Documentation Agent responsibility from the original proposal is **not a separate agent**. Documentation updates are part of every agent's workflow (per the engineering loop's Document phase). This avoids agent sprawl.

## Agent Interaction Model

```
Project Manager (Abdullah)
        │
        ▼
   Lead Agent ──────────────────────────────────
        │                                       │
        ├── Solution Architect (architecture)   │
        ├── Lead Developer (implementation)     │
        ├── Project Analyst (requirements)      │
        ├── QA Agent (review & testing)         │
        └── Integration Agent (Odoo, Gmail)     │
                                                │
        ◄── Reports back ──────────────────────┘
```

## Delegation Rules

1. Lead Agent receives tasks from the Project Manager.
2. Lead Agent breaks tasks into scoped subtasks.
3. Lead Agent assigns subtasks to the appropriate specialist.
4. Specialists work independently within their scope.
5. Lead Agent reviews all outputs before reporting completion.
6. High-impact decisions escalate to the Project Manager.
7. No agent sends external communications or modifies production without approval.

## When to Create vs Reuse

- **Reuse** when an existing agent's scope covers the task.
- **Create** only when a distinct domain requires specialized knowledge AND the workload justifies a persistent agent.
- **Consolidate** when two agents' scopes overlap significantly.

## Handover Requirements

When one agent hands work to another:
1. Provide the specific task with clear acceptance criteria.
2. List files and context the receiving agent needs.
3. State what has already been done and what remains.
4. Identify any blockers or dependencies.
