---
name: odoo-integration-and-data-synchronization
description: Read from and synchronize data with the Odoo ERP instance
---

# Odoo Integration & Data Synchronization

## Purpose

Read from and synchronize data with the authorized Odoo ERP instance. Manage external ID mapping, detect duplicates, and validate sync results.

## When to Use

- When fetching project, task, milestone, or user data from Odoo.
- When checking synchronization status.
- When detecting duplicates or inconsistencies.
- When preparing write operations for approval.

## Required Inputs

- Operation type (read / sync / validate / prepare-write)
- Odoo model (project.project, project.task, etc.)
- Filters or search criteria (optional)

## Procedure

1. Authenticate with Odoo using configured credentials (env vars only).
2. Determine the target model and required fields.
3. Verify field existence before querying — do not assume unsupported fields.
4. Execute search_read with appropriate domain filters and field lists.
5. Map external IDs to internal references where applicable.
6. Check for duplicate records using name + project matching.
7. Validate data completeness (required fields present).
8. For write operations: prepare the payload and present for approval.
9. After approved writes: verify the result by re-reading the record.
10. Log the synchronization outcome.

## Data Sources

- Odoo XML-RPC API via `src/lib/odoo/client.ts`
- Query functions in `src/lib/odoo/queries.ts`

## Validation Rules

- Never expose credentials in logs or output.
- Validate field existence before querying.
- Detect and flag duplicate records.
- Write operations always require PM approval (Level 3).
- Verify results after any write operation.
- Use pagination for large datasets (limit/offset).
- Handle Odoo `false` values for empty relational fields.

## Error Handling

- Authentication failure: report clearly, do not retry with different credentials.
- Field not found: remove the field and retry with supported fields only.
- Timeout: report and suggest smaller batch size.
- Duplicate detected: flag for PM review, do not auto-merge.

## Approval Required

- Read operations: No
- Write/update/delete operations: Yes — always Level 3
