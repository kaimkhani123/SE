---
name: deliverypilot-quality-assurance
description: Validate project plans, task structures, milestone relationships, acceptance criteria, and sync results
---

# DeliveryPilot Quality Assurance

## Purpose

Validate the quality and correctness of project artifacts: plans, task structures, milestone relationships, acceptance criteria, and integration sync results.

## When to Use

- After project planning to validate the plan.
- After task creation to validate structure and criteria.
- After sprint planning to validate task selection.
- After synchronization to validate data consistency.

## Required Inputs

- Artifact to validate (project plan, task set, sprint plan, sync results)
- Validation criteria or acceptance criteria

## Procedure

1. Identify validation scope and applicable criteria.
2. Check structural integrity:
   - Tasks link to milestones correctly.
   - Dependencies form a valid DAG (no circular refs).
   - Sprint tasks are assigned and estimated.
3. Validate acceptance criteria:
   - Each criterion is measurable and testable.
   - No vague language ("should work well").
   - Covers functional, non-functional, and edge cases.
4. Verify data consistency after sync operations:
   - Record counts match source.
   - Required fields are populated.
   - Relational fields resolve correctly.
5. Test business workflow correctness where applicable.
6. Check for missing or incomplete items.
7. Report defects with severity levels (critical / major / minor).
8. Recommend fixes for identified issues.

## Validation Rules

- Every defect must have a severity level.
- Cannot suppress or hide findings.
- Must distinguish between critical and cosmetic issues.
- Validation must be repeatable with same inputs.
- Use actual data, never fabricated test results.

## Output Format

Validation report with:
- Overall result (Pass / Fail / Pass with warnings)
- Per-criterion results
- Defects found (severity, description, recommendation)
- Summary statistics

## Approval Required

No — QA validation is informational. Fixing defects may require approval.
