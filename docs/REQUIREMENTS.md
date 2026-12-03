# Requirements — DeliveryPilot

## Functional Requirements by Module

### 1. PMO Dashboard and Project Control Center

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-101 | Display project portfolio with health indicators | Must-have | Not Started |
| FR-102 | KPI cards (active projects, overdue tasks, upcoming deadlines, pending approvals) | Must-have | Not Started |
| FR-103 | Project health status (on-track, at-risk, delayed) | Must-have | Not Started |
| FR-104 | Quick navigation to all modules | Must-have | Not Started |
| FR-105 | Abdullah's Workspace with personalized daily view | Should-have | Not Started |

### 2. Project and Milestone Management

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-201 | Create, edit, archive projects | Must-have | Not Started |
| FR-202 | Define milestones with target dates | Must-have | Not Started |
| FR-203 | Track project progress (percentage, status) | Must-have | Not Started |
| FR-204 | Project timeline / Gantt view | Should-have | Not Started |
| FR-205 | ERP implementation lifecycle tracking | Should-have | Not Started |

### 3. Task Management and Assignment

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-301 | Create, edit, delete tasks | Must-have | Not Started |
| FR-302 | Assign tasks to team members | Must-have | Not Started |
| FR-303 | Task status tracking (todo, in-progress, review, done) | Must-have | Not Started |
| FR-304 | Task dependencies | Should-have | Not Started |
| FR-305 | Due date and priority management | Must-have | Not Started |
| FR-306 | Overdue task detection and alerts | Must-have | Not Started |

### 4. Team and Resource Management

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-401 | Manage team members and roles | Must-have | Not Started |
| FR-402 | View team workload distribution | Should-have | Not Started |
| FR-403 | Team member availability | Nice-to-have | Not Started |

### 5. AI PM Agent

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-501 | Daily PM briefing generation | Must-have | Not Started |
| FR-502 | AI-powered task prioritization suggestions | Should-have | Not Started |
| FR-503 | Risk detection from project data | Should-have | Not Started |
| FR-504 | Natural language project queries | Nice-to-have | Not Started |

### 6. Meeting Intelligence

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-601 | Input meeting notes/transcripts | Must-have | Not Started |
| FR-602 | Extract decisions and action items | Must-have | Not Started |
| FR-603 | Identify owners and deadlines from meeting content | Must-have | Not Started |
| FR-604 | Generate formatted minutes of meeting | Must-have | Not Started |
| FR-605 | Link action items to project tasks | Should-have | Not Started |

### 7. Email and Communication Management

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-701 | Connect Gmail via OAuth 2.0 | Must-have | Not Started |
| FR-702 | Retrieve and search project-related emails | Must-have | Not Started |
| FR-703 | Extract action items from emails | Must-have | Not Started |
| FR-704 | Suggest tasks from email content | Should-have | Not Started |
| FR-705 | Prepare email reply drafts (send requires approval) | Should-have | Not Started |
| FR-706 | Disconnect and revoke access | Must-have | Not Started |

### 8. Risk, Issue, and Dependency Management

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-801 | Create and track risks with probability and impact | Must-have | Not Started |
| FR-802 | Log issues and resolution status | Must-have | Not Started |
| FR-803 | Track dependencies between tasks and projects | Should-have | Not Started |
| FR-804 | AI-assisted risk identification | Should-have | Not Started |

### 9. Reporting

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-901 | Daily status summary | Must-have | Not Started |
| FR-902 | Weekly sponsor report generation | Must-have | Not Started |
| FR-903 | Project progress reports | Must-have | Not Started |
| FR-904 | Customizable report templates | Nice-to-have | Not Started |

### 10. Odoo Integration

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-1001 | Secure Odoo connection configuration | Must-have | Not Started |
| FR-1002 | Project synchronization (read) | Must-have | Not Started |
| FR-1003 | Task synchronization (read) | Must-have | Not Started |
| FR-1004 | Milestone and status mapping | Must-have | Not Started |
| FR-1005 | Sync health monitoring and error logging | Must-have | Not Started |
| FR-1006 | Manual sync trigger | Should-have | Not Started |
| FR-1007 | Controlled write-back (with approval) | Should-have | Not Started |

### 11. Automation and Workflow Engine

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-1101 | Automated daily briefing generation | Must-have | Not Started |
| FR-1102 | Overdue task notifications | Must-have | Not Started |
| FR-1103 | Approval workflow for consequential actions | Must-have | Not Started |
| FR-1104 | Scheduled sync with external systems | Should-have | Not Started |

### 12. Approval and Governance

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-1201 | Approval requests with context | Must-have | Not Started |
| FR-1202 | Approve/reject workflow | Must-have | Not Started |
| FR-1203 | Audit log of all approvals and rejections | Must-have | Not Started |
| FR-1204 | Pending approvals dashboard widget | Should-have | Not Started |

### 13. Notifications and Reminders

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-1301 | In-app notifications | Must-have | Not Started |
| FR-1302 | Deadline reminders | Must-have | Not Started |
| FR-1303 | Approval request notifications | Must-have | Not Started |

### 14. Administration, Users, and Roles

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-1401 | User management (create, edit, deactivate) | Must-have | Not Started |
| FR-1402 | Role-based access control | Must-have | Not Started |
| FR-1403 | Integration settings page | Must-have | Not Started |

### 15. Analytics and Performance Monitoring

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-1501 | Project completion trends | Should-have | Not Started |
| FR-1502 | Task velocity metrics | Should-have | Not Started |
| FR-1503 | Team performance overview | Should-have | Not Started |
| FR-1504 | AI-generated insights | Nice-to-have | Not Started |

## Non-Functional Requirements

| ID | Requirement | Category | Target |
|----|-------------|----------|--------|
| NFR-001 | Page load under 3 seconds | Performance | < 3s |
| NFR-002 | OWASP Top 10 compliance | Security | Full compliance |
| NFR-003 | Responsive desktop and mobile | Usability | All screen sizes |
| NFR-004 | 99.5% uptime on Vercel | Availability | 99.5% |
| NFR-005 | All credentials encrypted at rest | Security | AES-256 or equivalent |
| NFR-006 | Audit log for all consequential actions | Compliance | Complete coverage |
| NFR-007 | Accessible UI (WCAG 2.1 AA) | Accessibility | AA level |

## Constraints

- Vercel deployment (serverless functions, edge limits).
- Claude API rate limits and token costs.
- Odoo API version compatibility.
- Google OAuth scope restrictions.
- Single-user system initially (Abdullah's workspace), expandable to multi-user.

## Assumptions

- Abdullah is the primary user and PM.
- Odoo instance is accessible via API from the deployment environment.
- Google OAuth consent screen is configured for Gmail access.
- Claude API key is available and funded.
