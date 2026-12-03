# Database Management

- All schema changes must use migrations — no manual DDL in production.
- Migrations must be reversible (up and down).
- Store migrations in `database/migrations/` with timestamps.
- Seed data goes in `database/seeds/`.
- Use parameterized queries — never concatenate user input into SQL.
- Index columns used in WHERE, JOIN, and ORDER BY clauses.
- Destructive schema changes (drop table, drop column) require explicit approval.
- Document the data model in `docs/ARCHITECTURE.md`.
