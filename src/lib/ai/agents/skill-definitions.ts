import type { SkillDefinition } from "../agent-types";
import { registerSkill } from "./registry";

const SKILL_DEFINITIONS: SkillDefinition[] = [
  {
    id: "proposal-analysis-and-project-planning",
    name: "Proposal Analysis & Project Planning",
    description:
      "Analyze client proposals to extract requirements, deliverables, and generate structured project plans with milestones.",
    whenToUse:
      "When a new client proposal or SOW needs to be analyzed and converted into a project plan.",
    requiredInputs: [
      "Proposal document or SOW text",
      "Client name and project type",
      "Target start date (optional)",
    ],
    outputFormat:
      "Structured plan with: scope summary, in/out of scope items, deliverables, assumptions, milestones with dates, main tasks grouped by milestone.",
    approvalRequired: true,
    procedure: [
      "Read and understand the full proposal",
      "Extract project objectives and business requirements",
      "Identify in-scope and out-of-scope activities",
      "List deliverables and assumptions",
      "Define milestones with target dates",
      "Break milestones into main tasks",
      "Establish task-to-milestone relationships",
      "Identify dependencies between tasks",
      "Flag risks and open questions",
      "Generate the structured project plan document",
    ],
    validationRules: [
      "Every deliverable must map to at least one milestone",
      "Every milestone must have at least one task",
      "No orphan tasks without milestone assignment",
      "Dependencies must not create circular references",
      "Assumptions must be explicitly stated",
    ],
  },
  {
    id: "task-intelligence-documentation",
    name: "Task Intelligence & Documentation",
    description:
      "Transform natural-language requests into categorized, well-structured tasks with prefixes, user stories, and acceptance criteria.",
    whenToUse:
      "When creating new tasks from verbal requests, emails, or meeting notes.",
    requiredInputs: [
      "Task request or description in natural language",
      "Project context (name, type, current phase)",
    ],
    outputFormat:
      "Task with: prefix ([DEV]/[FUNC]/[QA]/[MGMT]/[SUPPORT]), title, description, user story, use cases, acceptance criteria, priority, dependencies.",
    approvalRequired: false,
    procedure: [
      "Parse the natural-language request",
      "Determine task category and apply prefix",
      "Generate a clear, specific task title",
      "Write a task description with context",
      "Write user story in As-a/I-want/So-that format",
      "Generate practical use cases",
      "Define measurable acceptance criteria",
      "Identify dependencies and relevant milestones",
      "Assess priority based on urgency and impact",
      "Validate the complete task for quality",
    ],
    validationRules: [
      "Title must start with the correct prefix",
      "Acceptance criteria must be measurable and testable",
      "User story must follow the standard format",
      "No vague or unmeasurable criteria",
      "Avoid unnecessary subtask creation",
    ],
  },
  {
    id: "odoo-integration-and-data-synchronization",
    name: "Odoo Integration & Data Synchronization",
    description:
      "Read from and synchronize data with the Odoo ERP instance. Manage mapping, duplicates, and validation.",
    whenToUse:
      "When fetching Odoo data, checking sync status, detecting duplicates, or preparing write operations.",
    requiredInputs: [
      "Operation type (read/sync/validate)",
      "Odoo model (project.project, project.task, etc.)",
      "Filters or search criteria (optional)",
    ],
    outputFormat:
      "Structured data records with external ID mapping, sync status, and validation results.",
    approvalRequired: true,
    procedure: [
      "Authenticate with Odoo using configured credentials",
      "Determine the target model and required fields",
      "Execute search_read with appropriate domain filters",
      "Map external IDs to internal references",
      "Check for duplicate records",
      "Validate data completeness and consistency",
      "For write operations: prepare the payload and request approval",
      "Execute approved writes and verify results",
      "Log the synchronization outcome",
    ],
    validationRules: [
      "Never expose credentials in logs or output",
      "Validate field existence before querying",
      "Detect and flag duplicate records",
      "Write operations always require approval",
      "Verify results after any write operation",
    ],
  },
  {
    id: "sprint-planning-and-backlog-management",
    name: "Sprint Planning & Backlog Management",
    description:
      "Analyze backlog, assess capacity, and prepare sprint plans with selected tasks and objectives.",
    whenToUse:
      "At sprint boundaries, during backlog refinement, or when sprint adjustments are needed.",
    requiredInputs: [
      "Current backlog with priorities and estimates",
      "Sprint duration and team size",
      "Previous sprint results (optional)",
    ],
    outputFormat:
      "Sprint plan with: objectives, selected tasks with assignments, capacity analysis, risk notes, and carry-over items.",
    approvalRequired: true,
    procedure: [
      "Retrieve current backlog from Odoo",
      "Review task priorities and dependencies",
      "Review deadlines and commitments",
      "Analyze team capacity (advisory)",
      "Review previous sprint velocity if available",
      "Recommend sprint objectives",
      "Select appropriate tasks for the sprint",
      "Identify workload imbalances",
      "Flag dependency risks",
      "Generate the sprint plan document",
    ],
    validationRules: [
      "Sprint scope must not exceed estimated capacity",
      "High-priority items must be included before lower ones",
      "Dependencies must be sequenced correctly",
      "Carry-over items must be explicitly noted",
    ],
  },
  {
    id: "daily-standup-and-meeting-management",
    name: "Daily Standup & Meeting Management",
    description:
      "Prepare standup agendas, track progress, capture meeting notes, and generate action items.",
    whenToUse:
      "Before daily standups, during meetings for note capture, and after meetings for summary generation.",
    requiredInputs: [
      "Meeting type (standup/sprint review/client call/internal)",
      "Project context",
      "Previous commitments (for standups)",
    ],
    outputFormat:
      "Meeting agenda or summary with: attendees, discussion points, decisions, action items (action/owner/due date), follow-ups.",
    approvalRequired: false,
    procedure: [
      "Retrieve yesterday's task progress from Odoo",
      "Identify today's planned activities",
      "Compare previous commitments with actual progress",
      "Identify blockers and dependencies",
      "Prepare the meeting agenda",
      "During meeting: capture notes and decisions",
      "After meeting: generate structured summary",
      "Extract action items with owners and due dates",
      "Track follow-ups from previous meetings",
    ],
    validationRules: [
      "Every action item must have an owner and due date",
      "Blockers must reference specific tasks or dependencies",
      "Progress must be based on actual data, not assumptions",
    ],
  },
  {
    id: "project-risk-and-delivery-intelligence",
    name: "Project Risk & Delivery Intelligence",
    description:
      "Monitor project health, detect risks, overdue items, and delivery concerns. Recommend mitigations.",
    whenToUse:
      "During project health reviews, risk assessments, or when delivery concerns arise.",
    requiredInputs: [
      "Project data (tasks, milestones, deadlines)",
      "Current date for overdue calculations",
      "Historical delivery data (optional)",
    ],
    outputFormat:
      "Risk report with: health score, overdue items, delayed milestones, dependency risks, mitigation recommendations, escalation items.",
    approvalRequired: false,
    procedure: [
      "Retrieve project tasks and milestones from Odoo",
      "Calculate overdue tasks and delayed milestones",
      "Analyze dependency chains for bottlenecks",
      "Identify pending client approvals",
      "Score project health (green/amber/red)",
      "Detect potential delivery risks",
      "Recommend specific mitigation actions",
      "Prepare escalation items for management review",
    ],
    validationRules: [
      "Risk scores must be based on data, not assumptions",
      "Overdue calculations must use current date",
      "Mitigations must be actionable and specific",
      "Escalations are recommendations, not decisions",
    ],
  },
  {
    id: "team-resource-and-workload-management",
    name: "Team Resource & Workload Management",
    description:
      "Analyze task distribution, identify resource conflicts, and recommend workload adjustments.",
    whenToUse:
      "During sprint planning, when resource conflicts arise, or for capacity reviews.",
    requiredInputs: [
      "Team members and their current assignments",
      "Task list with assignments and estimates",
    ],
    outputFormat:
      "Workload analysis with: per-person task count, utilization assessment, conflicts, unassigned work, redistribution recommendations.",
    approvalRequired: false,
    procedure: [
      "Retrieve team assignments from Odoo",
      "Calculate task distribution per team member",
      "Identify overloaded and underloaded members",
      "Identify resource conflicts (same person, overlapping deadlines)",
      "Find unassigned tasks",
      "Recommend task redistribution",
      "Identify cross-team dependencies",
    ],
    validationRules: [
      "Do not infer individual performance from task completion data alone",
      "Redistribution is advisory — requires PM approval to execute",
      "Consider skill match when recommending reassignment",
    ],
  },
  {
    id: "communication-followup-management",
    name: "Communication & Follow-up Management",
    description:
      "Analyze project communications, prepare follow-ups, draft responses, and track commitments.",
    whenToUse:
      "When preparing client responses, internal follow-ups, or tracking pending approvals.",
    requiredInputs: [
      "Communication context (email thread, meeting notes, chat)",
      "Project and stakeholder information",
    ],
    outputFormat:
      "Draft message or follow-up summary with: context, key points, recommended response, pending items, commitment tracking.",
    approvalRequired: true,
    procedure: [
      "Analyze the communication context",
      "Identify key discussion points and decisions",
      "Track client commitments and pending approvals",
      "Draft the appropriate response or follow-up",
      "Apply HST professional communication standards",
      "Flag items requiring PM review before sending",
      "Track the follow-up in the action item list",
    ],
    validationRules: [
      "Client-facing messages must be reviewed before sending",
      "Never claim message delivery without confirmation",
      "Professional tone matching HST communication standards",
      "All commitments must be trackable",
    ],
  },
  {
    id: "pmo-reporting-and-analytics",
    name: "PMO Reporting & Analytics",
    description:
      "Generate structured PMO reports: daily briefs, weekly summaries, sprint reports, and client-facing status updates.",
    whenToUse:
      "When generating any type of PMO report or analytics summary.",
    requiredInputs: [
      "Report type (daily/weekly/monthly/sprint/client)",
      "Date range",
      "Project scope (single project or portfolio)",
    ],
    outputFormat:
      "Formatted report with: executive summary, key metrics, progress details, risks, decisions needed, and next steps.",
    approvalRequired: false,
    procedure: [
      "Determine report type and scope",
      "Retrieve relevant data from Odoo",
      "Calculate key metrics (completion rate, overdue items, velocity)",
      "Compare planned vs actual delivery",
      "Summarize progress and achievements",
      "Identify risks and blockers",
      "List decisions required",
      "Format according to report type standards",
      "Flag client-facing reports for review",
    ],
    validationRules: [
      "Metrics must be calculated from actual data",
      "Client-facing reports require PM review before distribution",
      "No fabricated progress or invented metrics",
      "Comparisons must use consistent time periods",
    ],
  },
  {
    id: "deliverypilot-quality-assurance",
    name: "DeliveryPilot Quality Assurance",
    description:
      "Validate project plans, task structures, milestone relationships, acceptance criteria, and sync results.",
    whenToUse:
      "After project planning, task creation, sprint planning, or synchronization operations.",
    requiredInputs: [
      "Artifact to validate (project plan, task set, sprint plan, sync results)",
      "Validation criteria",
    ],
    outputFormat:
      "Validation report with: pass/fail per criterion, defects found, severity, recommendations.",
    approvalRequired: false,
    procedure: [
      "Identify validation scope and criteria",
      "Check structural integrity (task-milestone links, dependency chains)",
      "Validate acceptance criteria for completeness and measurability",
      "Verify data consistency after sync operations",
      "Test business workflow correctness",
      "Check for missing or incomplete items",
      "Report defects with severity levels",
      "Recommend fixes for identified issues",
    ],
    validationRules: [
      "Every defect must have a severity level",
      "Cannot suppress findings",
      "Must distinguish between critical and cosmetic issues",
      "Validation must be repeatable",
    ],
  },
  {
    id: "software-architecture-and-engineering",
    name: "Software Architecture & Engineering",
    description:
      "Review application architecture, implementation plans, technical dependencies, security, and code quality.",
    whenToUse:
      "During architecture reviews, implementation planning, or technical debt assessment.",
    requiredInputs: [
      "Review scope (architecture, implementation plan, code, API, database)",
      "Relevant source files or design documents",
    ],
    outputFormat:
      "Technical review with: findings, risk assessment, recommendations, and action items.",
    approvalRequired: false,
    procedure: [
      "Inspect application architecture against docs/ARCHITECTURE.md",
      "Review implementation plans for feasibility",
      "Analyze technical dependencies",
      "Review API and database changes",
      "Identify performance issues",
      "Review security concerns against OWASP guidelines",
      "Assess code quality and test coverage",
      "Document findings with severity and recommendations",
    ],
    validationRules: [
      "Architecture must follow established patterns",
      "Security findings must reference specific vulnerabilities",
      "Performance concerns must be backed by data or analysis",
      "Recommendations must be actionable",
    ],
  },
];

export function initializeSkills(): void {
  for (const skill of SKILL_DEFINITIONS) {
    registerSkill(skill);
  }
}

export { SKILL_DEFINITIONS };
