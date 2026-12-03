# Decisions Log — DeliveryPilot

## Template

```
### DEC-XXX: Title
- **Date:** YYYY-MM-DD
- **Status:** Proposed | Accepted | Superseded
- **Context:** Why this decision was needed
- **Decision:** What was decided
- **Alternatives Considered:** What else was evaluated
- **Consequences:** What this decision implies
```

## Decisions

### DEC-001: General Reusable Project Structure

- **Date:** 2026-12-03
- **Status:** Accepted
- **Context:** Need a standardized development environment reusable across project types.
- **Decision:** Established technology-agnostic project structure with Claude Code configuration, documentation templates, engineering rules, and agent management framework.
- **Alternatives Considered:** Project-specific setup (rejected — premature without defined requirements).
- **Consequences:** Future projects start from this template and adapt it.

### DEC-002: DeliveryPilot Agent Architecture

- **Date:** 2026-12-03
- **Status:** Accepted
- **Context:** Need to define how AI agents coordinate DeliveryPilot development.
- **Decision:** 6-agent architecture: Lead Agent (coordinator), Solution Architect (Opus), Lead Developer (Sonnet), Project Analyst (Haiku/Sonnet), QA Agent (Sonnet), Integration Agent (Sonnet). Documentation responsibility distributed across all agents rather than a separate Documentation Agent.
- **Alternatives Considered:** Single-agent approach (rejected — insufficient specialization for a complex project). 7-agent with dedicated Documentation Agent (rejected — unnecessary overhead, documentation is part of every agent's loop).
- **Consequences:** Each agent has clear scope. Lead Agent coordinates. No overlapping responsibilities.

### DEC-003: Model Selection Strategy

- **Date:** 2026-12-03
- **Status:** Accepted
- **Context:** Need to balance AI capability against cost and speed.
- **Decision:** Sonnet 5.5 as default. Haiku 5.5 for lightweight tasks. Opus 5.5 for complex architecture, security, and difficult debugging. No automatic escalation on failure — diagnose first.
- **Alternatives Considered:** Always use Opus (rejected — too expensive for routine work). Always use Sonnet (rejected — insufficient for complex architecture decisions).
- **Consequences:** Cost-effective AI usage. Clear escalation criteria.

### DEC-004: Read-Only Integration First

- **Date:** 2026-12-03
- **Status:** Accepted
- **Context:** Odoo and Gmail integrations involve external production data.
- **Decision:** Phase 1 integrations are read-only. Write operations enabled only after data mapping verified, duplicate handling tested, and approval workflows implemented.
- **Alternatives Considered:** Full bidirectional sync from start (rejected — too risky without validation).
- **Consequences:** Safer rollout. Write-back deferred to Phase 2 of each integration.

### DEC-005: Technology Stack Selection

- **Date:** 2026-12-03
- **Status:** Proposed — Awaiting PM Approval
- **Context:** Need to select the full technology stack before implementation begins.
- **Decision:** Proposed stack: Next.js 14+ (App Router, TypeScript), PostgreSQL (via Supabase or Neon), NextAuth.js for auth, Vercel for deployment, Claude API for AI features.
- **Alternatives Considered:** See Phase 1 backlog for evaluation.
- **Consequences:** Blocks all Phase 1 implementation until approved.
