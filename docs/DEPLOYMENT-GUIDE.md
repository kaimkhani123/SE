# Deployment Guide — DeliveryPilot

## Environments

| Environment | Platform | Purpose | Branch | Database |
|-------------|----------|---------|--------|----------|
| Development | localhost:3000 | Local development | feature/* | Local PostgreSQL |
| Staging | Vercel Preview | Pre-production testing | develop | Staging DB (separate) |
| Production | Vercel Production | Live system | main | Production DB (separate) |

## Prerequisites

- Node.js 22+
- PostgreSQL instance (local or cloud)
- Vercel account with project connected
- Claude API key
- Odoo instance credentials (for integration)
- Google OAuth credentials (for Gmail integration)

## Environment Variables

See `.env.example` for all required variables. Key variables:

```
# App
APP_NAME=DeliveryPilot
APP_ENV=development|staging|production
NEXTAUTH_URL=
NEXTAUTH_SECRET=

# Database
DATABASE_URL=

# Claude AI
ANTHROPIC_API_KEY=

# Odoo
ODOO_URL=
ODOO_DB=
ODOO_USER=
ODOO_API_KEY=

# Google OAuth (Gmail)
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

**Never commit real values. Never expose in logs or frontend.**

## Local Development

1. Clone the repository.
2. Copy `.env.example` to `.env` and fill in values.
3. Install dependencies: `npm install`
4. Run database migrations: `npm run db:migrate`
5. Start dev server: `npm run dev`
6. Open `http://localhost:3000`

## Staging Deployment

1. Push to `develop` branch.
2. Vercel automatically creates a Preview deployment.
3. Verify Preview deployment uses staging database (separate from production).
4. Test all features in Preview.

## Production Deployment

**Requires explicit PM (Abdullah) approval.**

1. Merge `develop` → `main` after staging validation.
2. Vercel deploys from `main` automatically.
3. Verify production health checks.
4. Monitor for errors in first 30 minutes.

## Rollback Procedure

1. Identify the last known good deployment in Vercel dashboard.
2. Promote the previous deployment to production via Vercel.
3. If database changes were involved, run down migration (if safe).
4. Notify PM of rollback and reason.

## Health Checks

- Application root: `GET /` should return 200.
- API health: `GET /api/health` should return `{ status: "ok" }`.
- Integration health: visible in Integration Settings page.

## Database Migrations

- All schema changes via migration files in `database/migrations/`.
- Run migrations: `npm run db:migrate`
- Rollback: `npm run db:rollback`
- **Never run destructive migrations in production without PM approval.**
