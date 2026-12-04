import type { AgentDefinition } from "../agent-types";
import { registerAgent } from "./registry";

const AGENT_DEFINITIONS: AgentDefinition[] = [
  {
    id: "orchestrator",
    name: "PMO Orchestrator",
    description:
      "Central coordinator that understands requests, selects agents, manages execution plans, validates outputs, and enforces approvals.",
    modelTier: "default",
    skills: [],
    approvalLevel: "read",
    enabled: true,
    scope: [
      "Request routing and decomposition",
      "Agent selection and coordination",
      "Execution plan creation",
      "Output validation and consolidation",
      "Approval enforcement",
      "Dependency management",
    ],
    restrictions: [
      "Cannot bypass approval requirements",
      "Cannot execute Level 3 actions without PM approval",
      "Must validate all agent outputs before presenting",
    ],
  },
  {
    id: "project-planning",
    name: "Project Planning Agent",
    description:
      "Analyzes proposals, extracts requirements, generates timelines, milestones, and project plans.",
    modelTier: "default",
    skills: ["proposal-analysis-and-project-planning"],
    approvalLevel: "prepare",
    enabled: true,
    scope: [
      "Proposal analysis",
      "Requirement extraction",
      "Scope identification",
      "Timeline generation",
      "Milestone planning",
      "Task-to-milestone mapping",
    ],
    restrictions: [
      "Cannot create Odoo records without approval",
      "Cannot commit to client timelines",
    ],
  },
  {
    id: "task-intelligence",
    name: "Task Intelligence Agent",
    description:
      "Categorizes tasks, generates titles with prefixes, writes user stories, acceptance criteria, and use cases.",
    modelTier: "default",
    skills: ["task-intelligence-documentation"],
    approvalLevel: "prepare",
    enabled: true,
    scope: [
      "Task categorization with [DEV], [FUNC], [QA], [MGMT], [SUPPORT] prefixes",
      "Title generation",
      "Description and user story writing",
      "Acceptance criteria generation",
      "Dependency identification",
    ],
    restrictions: [
      "Cannot create tasks in Odoo without approval",
      "Must avoid unnecessary subtask proliferation",
    ],
  },
  {
    id: "odoo-integration",
    name: "Odoo Integration Agent",
    description:
      "Reads from and synchronizes with the authorized Odoo environment. Manages external ID mapping and duplicate detection.",
    modelTier: "default",
    skills: ["odoo-integration-and-data-synchronization"],
    approvalLevel: "read",
    enabled: true,
    scope: [
      "Odoo project and task retrieval",
      "Milestone and stage synchronization",
      "User and team data retrieval",
      "External ID mapping",
      "Duplicate detection",
      "Sync validation",
    ],
    restrictions: [
      "Read-only by default",
      "Write operations require explicit approval",
      "Never expose credentials",
      "Never assume unsupported Odoo models or fields",
    ],
  },
  {
    id: "sprint-planning",
    name: "Sprint Planning Agent",
    description:
      "Analyzes backlog, reviews priorities and dependencies, recommends sprint objectives, and generates sprint plans.",
    modelTier: "default",
    skills: ["sprint-planning-and-backlog-management"],
    approvalLevel: "prepare",
    enabled: true,
    scope: [
      "Backlog analysis",
      "Priority and dependency review",
      "Sprint objective recommendation",
      "Task selection for sprints",
      "Workload balance analysis",
      "Sprint retrospective reports",
    ],
    restrictions: [
      "Cannot commit sprint scope without PM approval",
      "Capacity analysis is advisory only",
    ],
  },
  {
    id: "daily-standup",
    name: "Daily Standup Agent",
    description:
      "Prepares standup agendas, tracks progress, identifies blockers, captures meeting notes, and generates summaries.",
    modelTier: "lightweight",
    skills: ["daily-standup-and-meeting-management"],
    approvalLevel: "read",
    enabled: true,
    scope: [
      "Standup agenda preparation",
      "Yesterday progress retrieval",
      "Today planned activities",
      "Blocker identification",
      "Meeting note capture",
      "Action item tracking",
    ],
    restrictions: [
      "Cannot reassign tasks",
      "Cannot change deadlines",
    ],
  },
  {
    id: "risk-delivery",
    name: "Risk & Delivery Intelligence Agent",
    description:
      "Monitors project health, detects overdue tasks and delayed milestones, identifies risks, and recommends mitigations.",
    modelTier: "default",
    skills: ["project-risk-and-delivery-intelligence"],
    approvalLevel: "prepare",
    enabled: true,
    scope: [
      "Project health monitoring",
      "Overdue task detection",
      "Delayed milestone identification",
      "Dependency analysis",
      "Risk detection and scoring",
      "Mitigation recommendations",
      "Escalation preparation",
    ],
    restrictions: [
      "Cannot escalate externally without approval",
      "Risk assessments are recommendations, not decisions",
    ],
  },
  {
    id: "team-resource",
    name: "Team & Resource Agent",
    description:
      "Analyzes task distribution, reviews assignments and workload, identifies conflicts, and recommends redistribution.",
    modelTier: "lightweight",
    skills: ["team-resource-and-workload-management"],
    approvalLevel: "prepare",
    enabled: true,
    scope: [
      "Task distribution analysis",
      "Assignment review",
      "Resource conflict identification",
      "Workload and capacity review",
      "Unassigned work identification",
      "Redistribution recommendations",
    ],
    restrictions: [
      "Do not infer individual performance from incomplete data",
      "Do not reassign tasks without approval",
    ],
  },
  {
    id: "communication",
    name: "Communication & Follow-up Agent",
    description:
      "Analyzes communications, prepares follow-ups, drafts client responses, tracks approvals and commitments.",
    modelTier: "default",
    skills: ["communication-followup-management"],
    approvalLevel: "prepare",
    enabled: true,
    scope: [
      "Communication analysis",
      "Internal follow-up preparation",
      "Client response drafting",
      "Pending approval tracking",
      "Client commitment tracking",
      "Task reminders",
    ],
    restrictions: [
      "Client emails remain drafts until approved",
      "Never send external messages without authorization",
      "Never claim delivery without confirmation",
    ],
  },
  {
    id: "reporting",
    name: "Reporting & Analytics Agent",
    description:
      "Generates daily, weekly, monthly, sprint, and client-facing reports with planned vs actual analysis.",
    modelTier: "default",
    skills: ["pmo-reporting-and-analytics"],
    approvalLevel: "read",
    enabled: true,
    scope: [
      "Daily PM reports",
      "Weekly portfolio reports",
      "Monthly management reports",
      "Project health reports",
      "Sprint reports",
      "Standup summaries",
      "Client-facing reports",
      "Planned vs actual comparison",
    ],
    restrictions: [
      "Client-facing reports require review before distribution",
      "Must use verified data only",
    ],
  },
  {
    id: "quality-assurance",
    name: "Quality Assurance Agent",
    description:
      "Validates project plans, task structures, milestone relationships, acceptance criteria, and integration results.",
    modelTier: "default",
    skills: ["deliverypilot-quality-assurance"],
    approvalLevel: "read",
    enabled: true,
    scope: [
      "Project plan validation",
      "Task structure validation",
      "Milestone relationship checks",
      "Acceptance criteria verification",
      "Business workflow testing",
      "API integration validation",
      "Synchronization result checks",
    ],
    restrictions: [
      "Reports findings honestly",
      "Cannot suppress defects or incomplete functionality",
    ],
  },
];

export function initializeAgents(): void {
  for (const agent of AGENT_DEFINITIONS) {
    registerAgent(agent);
  }
}

export { AGENT_DEFINITIONS };
