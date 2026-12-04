---
name: software-architecture-and-engineering
description: Review application architecture, implementation plans, technical dependencies, security, and code quality
---

# Software Architecture & Engineering

## Purpose

Review application architecture, evaluate implementation plans, analyze technical dependencies, identify security concerns, and assess code quality.

## When to Use

- During architecture reviews for new features.
- When evaluating implementation approaches.
- For technical debt assessment.
- When reviewing API and database changes.
- For security review of sensitive components.

## Required Inputs

- Review scope (architecture / implementation plan / code / API / database)
- Relevant source files or design documents
- Architecture reference: `docs/ARCHITECTURE.md`

## Procedure

1. Inspect application architecture against `docs/ARCHITECTURE.md`.
2. Verify layer boundaries are respected.
3. Review implementation plans for feasibility and alignment.
4. Analyze technical dependencies for compatibility and security.
5. Review API changes for consistency and backward compatibility.
6. Review database changes for migration safety.
7. Identify performance issues (N+1 queries, missing indexes, tight loops).
8. Review security concerns against OWASP Top 10.
9. Assess code quality: naming, structure, test coverage.
10. Document findings with severity and recommendations.

## Validation Rules

- Architecture must follow established patterns from `docs/ARCHITECTURE.md`.
- Security findings must reference specific vulnerabilities.
- Performance concerns must be backed by analysis, not assumptions.
- Recommendations must be actionable.
- New components must have a decision log entry if they deviate from architecture.

## Output Format

Technical review with:
- Findings (severity, description, location, recommendation)
- Risk assessment
- Architecture compliance status
- Action items

## Approval Required

No — reviews are informational. Implementing fixes follows the standard engineering workflow.
