# Risk Register — DeliveryPilot

| ID | Risk | Probability | Impact | Mitigation | Owner | Status |
|----|------|-------------|--------|------------|-------|--------|
| R-001 | Technology stack choice may not fit all requirements | Medium | High | Evaluate requirements thoroughly before committing. POC critical features early. | PM | Open |
| R-002 | Scope creep during development | High | High | Maintain clear requirements and change control. Phased delivery. | PM | Open |
| R-003 | Security vulnerabilities in dependencies | Medium | High | Regular dependency audits. Automated scanning in CI. | QA Agent | Open |
| R-004 | Odoo API version incompatibility | Medium | High | Verify target Odoo version before building adapter. Build version-aware adapter. | Integration Agent | Open |
| R-005 | Google OAuth scope changes or restrictions | Low | High | Use minimum necessary scopes. Monitor Google API changelog. | Integration Agent | Open |
| R-006 | Claude API rate limits or cost overruns | Medium | Medium | Implement rate limiting. Use Haiku for simple tasks. Cache repeated queries. | Lead Developer | Open |
| R-007 | Vercel serverless function limits (timeout, size) | Medium | Medium | Test with realistic data volumes early. Consider alternative for heavy processing. | Solution Architect | Open |
| R-008 | Data sync conflicts between Odoo and DeliveryPilot | Medium | Medium | Read-only sync first. Conflict resolution strategy before enabling write-back. | Integration Agent | Open |
| R-009 | Single-user to multi-user transition complexity | Low | Medium | Design data model with multi-tenancy in mind from the start. | Solution Architect | Open |
| R-010 | OAuth token expiry and refresh failures | Medium | Medium | Implement robust token refresh. Alert on auth failures. Provide re-auth flow. | Integration Agent | Open |

## Risk Matrix

| | Low Impact | Medium Impact | High Impact |
|--|-----------|---------------|-------------|
| **High Probability** | Monitor | Mitigate | Immediate Action |
| **Medium Probability** | Accept | Monitor | Mitigate |
| **Low Probability** | Accept | Accept | Monitor |
