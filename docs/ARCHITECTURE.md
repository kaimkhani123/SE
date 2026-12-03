# Architecture — DeliveryPilot

## Overview

DeliveryPilot is a web-based PMO application with AI-powered automation. The architecture follows a modern full-stack pattern with server-side rendering, API routes, a relational database, and adapter-based external integrations.

> **Note:** Technology stack not yet finalized. This document describes the target architecture. Update when stack decisions are made.

## System Components

### 1. Frontend (Client)

- **PMO Dashboard** — Central project control view with KPIs, health indicators, task lists.
- **Abdullah's Workspace** — Personal workspace with daily briefing, tasks, notifications.
- **Module Pages** — Projects, tasks, teams, meetings, reports, settings, integrations.
- **Responsive** — Desktop-first with mobile support.

### 2. Backend (API)

- **API Routes** — RESTful endpoints for all CRUD operations.
- **Service Layer** — Business logic separated from controllers.
- **AI Service** — Orchestrates calls to Claude API for PM automation features.
- **Integration Service** — Adapter-based connectors for Odoo, Gmail, etc.
- **Auth Middleware** — Authentication and role-based authorization.

### 3. Database

- **Relational database** (PostgreSQL recommended).
- **Core tables:** Projects, Milestones, Tasks, Users, Teams, Meetings, Risks, Issues, Decisions, Approvals, AuditLog.
- **Integration tables:** OdooSync, GmailSync, IntegrationConfig.
- **All schema changes via migrations** in `database/migrations/`.

### 4. AI Layer

- **Claude API** integration for PM automation features.
- **Model routing** per `docs/AI-MODEL-STRATEGY.md`.
- **Features:** Daily briefing, meeting intelligence, email analysis, risk detection, report generation.
- **Prompt templates** stored in `src/ai/prompts/` (or equivalent).

### 5. External Integrations

- **Odoo** — XML-RPC or JSON-RPC adapter for project/task sync.
- **Gmail** — Google OAuth 2.0 for email access and analysis.
- **Adapter pattern** — Each integration behind a consistent interface.
- See `docs/ODOO-INTEGRATION.md` for Odoo details.

## Data Flow

```
User ──► Frontend (Next.js) ──► API Routes ──► Service Layer ──► Database
                                    │                │
                                    │                ├──► AI Service ──► Claude API
                                    │                │
                                    │                └──► Integration Adapters
                                    │                         ├──► Odoo
                                    │                         └──► Gmail
                                    │
                                    └──► Auth Middleware (every request)
```

## Security Architecture

- **Authentication:** OAuth 2.0 / session-based (provider TBD).
- **Authorization:** Role-based access control (Admin, PM, Team Member, Viewer).
- **Credentials:** Environment variables only. Never in code, logs, or frontend.
- **External tokens:** Server-side storage with encryption at rest.
- **API security:** Input validation, rate limiting, CORS configuration.
- **Audit log:** All consequential actions logged with user, timestamp, and action.

## Deployment Architecture

- **Platform:** Vercel
- **Staging:** Vercel Preview deployments with separate staging database.
- **Production:** Manual promotion from staging. Requires PM approval.
- **Database:** Managed PostgreSQL (provider TBD — Supabase, Neon, or Railway).
- **Environment separation:** Distinct env vars per environment.

## Module Architecture

| Module | Key Entities | Integrations |
|--------|-------------|--------------|
| Projects | Project, Milestone, Status | Odoo sync |
| Tasks | Task, Assignment, Dependency | Odoo sync |
| Teams | User, Team, Role | — |
| Meetings | Meeting, Minutes, ActionItem | Gmail, Calendar |
| Reports | DailyBrief, WeeklyReport | AI generation |
| Risks | Risk, Issue, Mitigation | AI detection |
| Approvals | ApprovalRequest, ApprovalLog | Notifications |
| Integrations | OdooConfig, GmailConfig, SyncLog | Odoo, Gmail |
| Analytics | Metric, KPI, Dashboard | AI insights |

## Key Design Decisions

- Adapter-based integration architecture for external services.
- Server-side AI processing — no API keys in frontend.
- Read-only sync with external systems initially; write operations gated by approval.
- All consequential AI-recommended actions require human approval.

See `docs/DECISIONS-LOG.md` for the full decision history.
