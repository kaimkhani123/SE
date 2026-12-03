# Automation Workflows — DeliveryPilot

## 1. Daily PM Briefing

**Trigger:** Scheduled (morning), or manual request.

**Inputs:**
- All active projects and their status.
- Overdue tasks.
- Upcoming deadlines (next 3 days).
- Pending approvals.
- Open risks and issues.
- Yesterday's completed work.

**Processing:**
1. Query database for active projects, overdue tasks, upcoming deadlines.
2. Query pending approvals and open risks.
3. Send context to Claude API (Sonnet) with briefing prompt template.
4. Generate structured daily briefing.

**Output:**
- Summary of project health across portfolio.
- Overdue task list with owners.
- Today's priorities.
- Pending approvals requiring action.
- Risk alerts.

**Error Handling:** If AI generation fails, show raw data summary as fallback.

**Approval:** None required — read-only analysis.

---

## 2. Team Standup

**Trigger:** Scheduled or manual.

**Inputs:**
- Team members' task updates (since last standup).
- Blocked tasks.
- Tasks with status changes.
- Upcoming deadlines per team member.

**Processing:**
1. Query task changes by team member since last standup.
2. Identify blocked tasks and delays.
3. Generate consolidated standup report (Haiku for extraction, Sonnet for summary).

**Output:**
- Per-person update (what done, what next, blockers).
- Consolidated blocker list.
- Delayed task alerts.

**Approval:** None required — read-only report.

---

## 3. Task Monitoring

**Trigger:** Continuous / periodic check.

**Inputs:**
- All active tasks with status, owner, due date, dependencies.

**Processing:**
1. Identify overdue tasks.
2. Identify tasks approaching deadline (within 2 days).
3. Detect unassigned tasks.
4. Check dependency chains for bottlenecks.

**Output:**
- Overdue task notifications.
- Approaching deadline warnings.
- Unassigned task alerts.
- Dependency bottleneck report.

**Approval:** None for monitoring. Task reassignment requires approval.

---

## 4. Meeting Intelligence

**Trigger:** User submits meeting notes or transcript.

**Inputs:**
- Meeting notes/transcript (text input or pasted content).
- Project context (which project the meeting relates to).
- Attendee list (if available).

**Processing:**
1. Send transcript to Claude API (Sonnet) with meeting intelligence prompt.
2. Extract: decisions made, action items, owners, deadlines, follow-ups.
3. Format structured minutes of meeting.
4. Suggest task creation for action items.

**Output:**
- Formatted minutes of meeting for review.
- List of extracted action items with owners and deadlines.
- Suggested tasks (require approval before creation).

**Approval:** PM reviews and approves minutes before distribution. Task creation requires approval.

---

## 5. Weekly Sponsor Report

**Trigger:** Scheduled (weekly) or manual.

**Inputs:**
- Project progress data for the week.
- Completed milestones and tasks.
- Upcoming milestones.
- Open risks and issues.
- Decisions made and pending.
- Action items status.

**Processing:**
1. Aggregate weekly project data.
2. Send to Claude API (Sonnet) with sponsor report template.
3. Generate executive summary with progress, risks, decisions needed.

**Output:**
- Executive summary.
- Progress against milestones.
- Completed work this week.
- Upcoming work next week.
- Risk and issue summary.
- Decisions required from sponsor.
- Action items.

**Approval:** PM reviews and approves before sharing.

---

## 6. Email-to-Task

**Trigger:** User reviews email in DeliveryPilot, or batch processing of project-related emails.

**Inputs:**
- Email subject, body, sender, date.
- Project context (linked project).

**Processing:**
1. Send email content to Claude API (Haiku for extraction).
2. Identify actionable items, deadlines, commitments.
3. Suggest task creation with title, description, due date, project.

**Output:**
- List of suggested tasks from email content.
- Each with proposed title, description, priority, project assignment.

**Approval:** **Required.** No task is created or assigned without PM approval. No email is sent without PM approval.

---

## 7. UAT and Go-Live Readiness

**Trigger:** Manual — PM requests readiness assessment.

**Inputs:**
- Test results and open defects.
- Outstanding tasks and their status.
- Training completion status.
- Data migration readiness.
- Deployment checklist items.
- Pending approvals.

**Processing:**
1. Aggregate readiness data from all sources.
2. Send to Claude API (Sonnet) for readiness assessment.
3. Generate readiness scorecard with go/no-go recommendation.

**Output:**
- Readiness scorecard by category.
- Go/no-go recommendation with rationale.
- List of blocking items.
- Risk assessment for go-live.

**Approval:** PM and stakeholders make the final go/no-go decision. AI recommendation is advisory only.

---

## Workflow Implementation Status

| Workflow | Status | Priority |
|----------|--------|----------|
| Daily PM Briefing | Not Started | Must-have (Phase 4) |
| Team Standup | Not Started | Should-have (Phase 5) |
| Task Monitoring | Not Started | Must-have (Phase 5) |
| Meeting Intelligence | Not Started | Should-have (Phase 7) |
| Weekly Sponsor Report | Not Started | Must-have (Phase 7) |
| Email-to-Task | Not Started | Should-have (Phase 7) |
| UAT/Go-Live Readiness | Not Started | Nice-to-have (Phase 10) |
