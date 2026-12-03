# Agent Management Framework — DeliveryPilot

## Overview

DeliveryPilot uses a hybrid agent management model. The Project Manager (Abdullah) controls priorities and approvals, the Lead Agent coordinates work, and specialized agents handle domain-specific tasks.

## Active Agents

| Agent | Model | File | Purpose |
|-------|-------|------|---------|
| Lead Agent | Opus | `.claude/agents/lead-agent.md` | Coordinates all work, delegates, reviews, reports |
| Solution Architect | Opus | `.claude/agents/solution-architect.md` | Architecture, scalability, security analysis |
| Lead Developer | Sonnet | `.claude/agents/lead-developer.md` | Feature implementation, testing, bug fixes |
| Project Analyst | Haiku/Sonnet | `.claude/agents/project-analyst.md` | Requirements analysis, task decomposition |
| QA Agent | Sonnet | `.claude/agents/qa-agent.md` | Code review, test execution, validation |
| Integration Agent | Sonnet | `.claude/agents/integration-agent.md` | Odoo, Gmail, external service integrations |

## Management Principles

1. **PM controls priorities** — Abdullah sets direction and approves high-impact work.
2. **Lead Agent coordinates** — Breaks tasks, delegates, reviews, integrates.
3. **Agents work independently** within their defined scope.
4. **Reuse before creating** — No new agents without clear justification.
5. **No overlapping responsibilities** — Each agent has a distinct domain.
6. **No consequential actions without approval** — Agents cannot deploy, send communications, or modify production data independently.

## Task Delegation Flow

```
PM (Abdullah) ──► Lead Agent ──► Specialist Agents
                     │                    │
                     └── Reviews ◄────────┘
                     │
                     └── Reports ──► PM
```

## When to Create a New Agent

- A distinct technical domain requires specialized knowledge.
- Workload justifies parallel execution.
- The scope does not overlap with any existing agent.
- The agent can be clearly defined with purpose, scope, inputs, and outputs.

## Documentation

- Full agent specifications: `docs/AI-AGENT-SPECIFICATION.md`
- Model strategy: `docs/AI-MODEL-STRATEGY.md`
- Token efficiency: `docs/TOKEN-EFFICIENCY.md`
