---
name: daily-standup-and-meeting-management
description: Prepare standup agendas, track progress, capture meeting notes, generate summaries and action items
---

# Daily Standup & Meeting Management

## Purpose

Prepare daily standup agendas, track task progress against commitments, capture meeting notes, and generate structured summaries with action items.

## When to Use

- Before daily standups to prepare the agenda.
- During meetings for structured note capture.
- After meetings to generate summaries and action items.

## Required Inputs

- Meeting type (standup / sprint review / client call / internal)
- Project context
- Previous commitments (for standups)

## Procedure

1. Retrieve yesterday's task progress from Odoo.
2. Identify today's planned activities based on assignments and deadlines.
3. Compare previous commitments with actual progress.
4. Identify blockers, dependencies, and stalled tasks.
5. Prepare the structured meeting agenda.
6. During meeting: capture notes, decisions, and discussion points.
7. After meeting: generate structured summary.
8. Extract action items with owner and due date.
9. Track follow-ups from previous meetings.
10. Update relevant trackers.

## Validation Rules

- Every action item must have an owner and due date.
- Blockers must reference specific tasks or dependencies.
- Progress must be based on actual Odoo data, not assumptions.
- Decisions must be recorded with rationale.

## Output Format

**Standup Agenda:**
- Yesterday: completed tasks, progress
- Today: planned activities
- Blockers: items needing attention

**Meeting Summary:**
- Attendees, date, project
- Key discussion points
- Decisions made
- Action items (table: action | owner | due date)
- Follow-ups from previous meetings

## Approval Required

No — agendas and summaries are informational.
