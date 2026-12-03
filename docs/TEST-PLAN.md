# Test Plan — DeliveryPilot

## Testing Strategy

| Level | Scope | Tools | Responsibility |
|-------|-------|-------|----------------|
| Unit Tests | Individual functions, services, utilities | Jest / Vitest | Lead Developer |
| Integration Tests | API routes, database operations, service interactions | Jest + test DB | Lead Developer + QA |
| E2E Tests | Full user workflows through UI | Playwright / Cypress | QA Agent |
| Security Tests | Auth, RBAC, input validation, credential exposure | Manual + automated | QA Agent + Architect |
| Integration Tests (External) | Odoo sync, Gmail OAuth flow | Mock adapters + staging | Integration Agent |

## Coverage Targets

- Unit tests: minimum 80% line coverage.
- Critical paths (auth, RBAC, approvals, data sync): 100% coverage.
- All API endpoints: tested for success, validation errors, and auth failures.

## Priority Test Areas

1. **Authentication and Authorization** — Login, session, role enforcement.
2. **RBAC** — Each role can only access permitted resources.
3. **Data Integrity** — CRUD operations produce correct database state.
4. **Odoo Sync** — Data maps correctly, duplicates prevented, errors handled.
5. **Gmail OAuth** — Token flow, refresh, revocation, scope enforcement.
6. **AI Features** — Prompt produces expected structure, fallback on API failure.
7. **Approval Workflow** — Consequential actions blocked without approval.
8. **Credential Security** — No secrets in frontend bundles, logs, or responses.

## Test Environment

- Local: SQLite or test PostgreSQL instance.
- CI: GitHub Actions with test database.
- External integrations: Mock adapters for unit/integration tests; real APIs for staging validation.

## Acceptance Criteria Validation

Every feature must pass its defined acceptance criteria (see `docs/REQUIREMENTS.md`) before marking complete. QA Agent validates against criteria, not just test suite results.
