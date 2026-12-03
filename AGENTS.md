# Agent Management Framework

## Overview

This project uses a hybrid agent management model. The Lead Agent coordinates work, the Project Manager (human) controls priorities, and specialized agents handle domain-specific tasks.

## Management Model

### Roles

- **Project Manager (Human)** — Sets priorities, approves high-impact changes, makes final decisions.
- **Lead Agent** — Coordinates work, delegates tasks, reviews outputs, reports progress.
- **Specialized Agents** — Handle specific technical domains (created as needed).

### Principles

1. The Lead Agent understands project requirements before delegating.
2. Independent tasks may run in parallel.
3. High-impact changes require explicit Project Manager approval.
4. Existing agents are reused before creating new ones.
5. Each agent has an independent scope of work — no overlapping responsibilities.

## Lead Agent Responsibilities

1. Understand project requirements and constraints.
2. Identify required technical responsibilities for each task.
3. Recommend specialized agents when workload justifies them.
4. Prepare separate scopes of work for each agent.
5. Define deliverables and acceptance criteria.
6. Identify dependencies between tasks.
7. Delegate approved tasks to appropriate agents.
8. Review agent outputs for quality and correctness.
9. Coordinate testing and integration across agent work.
10. Report progress to the Project Manager.

## Agent Definitions

All agent definitions are stored in `.claude/agents/`.

### Required Fields for Each Agent

```yaml
name: agent-name
description: What this agent does
scope: Specific responsibilities and boundaries
inputs: What it needs to start work
outputs: What it delivers
acceptance_criteria: How to verify the work is complete
dependencies: Other agents or resources it depends on
```

### When to Create a New Agent

- A distinct technical domain requires specialized knowledge.
- Workload justifies parallel execution.
- Responsibilities cannot be covered by an existing agent.
- The scope can be clearly defined without overlapping others.

### When NOT to Create a New Agent

- An existing agent already covers the responsibility.
- The task is a one-off that doesn't justify a persistent agent.
- The scope would duplicate or conflict with another agent.

## Current Agents

No specialized agents have been created yet. This is a general environment setup. Agents will be added when project-specific requirements are defined.

## Task Delegation Workflow

1. Lead Agent receives a task or requirement.
2. Lead Agent breaks it into subtasks with clear scope.
3. Lead Agent identifies which agent (or new agent) handles each subtask.
4. Project Manager approves the delegation plan for high-impact work.
5. Agents execute their scoped work independently.
6. Lead Agent reviews all outputs.
7. Lead Agent integrates and validates the combined result.
8. Lead Agent reports completion and any issues to the Project Manager.
