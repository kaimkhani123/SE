import type {
  ProjectStatus,
  ProjectHealth,
  TaskStatus,
  TaskPriority,
  RiskProbability,
  RiskImpact,
  ApprovalStatus,
  Role,
} from "@prisma/client";

export type {
  ProjectStatus,
  ProjectHealth,
  TaskStatus,
  TaskPriority,
  RiskProbability,
  RiskImpact,
  ApprovalStatus,
  Role,
};

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  total: number;
  page: number;
  pageSize: number;
}

export interface CreateProjectInput {
  name: string;
  description?: string;
  status?: ProjectStatus;
  health?: ProjectHealth;
  startDate?: string;
  endDate?: string;
}

export interface UpdateProjectInput extends Partial<CreateProjectInput> {
  progress?: number;
}

export interface CreateTaskInput {
  projectId: string;
  title: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: string;
  assigneeId?: string;
}

export interface UpdateTaskInput extends Partial<Omit<CreateTaskInput, "projectId">> {}

export interface CreateTeamInput {
  name: string;
  members?: { userId: string; role?: string }[];
}

export interface CreateRiskInput {
  projectId: string;
  title: string;
  description?: string;
  probability?: RiskProbability;
  impact?: RiskImpact;
  mitigation?: string;
}

export interface CreateMeetingInput {
  projectId: string;
  title: string;
  date: string;
  notes?: string;
}

export interface CreateApprovalInput {
  type: string;
  description: string;
}

export interface OdooConfig {
  url: string;
  db: string;
  username: string;
  apiKey: string;
}

export interface OdooProject {
  id: number;
  name: string;
  date_start?: string;
  date?: string;
  stage_id?: [number, string];
  description?: string;
}

export interface OdooTask {
  id: number;
  name: string;
  project_id?: [number, string];
  stage_id?: [number, string];
  priority?: string;
  date_deadline?: string;
  user_ids?: number[];
  description?: string;
}
