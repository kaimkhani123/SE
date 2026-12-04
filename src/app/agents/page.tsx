"use client";

import { useEffect, useState } from "react";
import Card from "@/components/ui/card";

interface AgentInfo {
  id: string;
  name: string;
  enabled: boolean;
  model: string;
  skills: string[];
  approvalLevel: string;
}

interface SkillInfo {
  id: string;
  name: string;
  approvalRequired: boolean;
}

interface AgentStats {
  total: number;
  enabled: number;
  byModel: Record<string, number>;
  byApprovalLevel: Record<string, number>;
}

interface ExecutionRecord {
  id: string;
  agentId: string;
  skillId: string | null;
  input: string;
  status: string;
  startedAt: string;
  completedAt: string | null;
  approvalStatus: string;
  error: string | null;
  modelUsed: string;
  tokensUsed: { input: number; output: number } | null;
}

type TabId = "agents" | "skills" | "executions" | "approvals";

const APPROVAL_COLORS: Record<string, string> = {
  read: "bg-green-50 text-green-700",
  prepare: "bg-amber-50 text-amber-700",
  execute: "bg-red-50 text-red-700",
};

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-gray-100 text-gray-600",
  assigned: "bg-blue-50 text-blue-600",
  in_progress: "bg-blue-50 text-blue-700",
  waiting_dependency: "bg-yellow-50 text-yellow-700",
  awaiting_approval: "bg-amber-50 text-amber-700",
  completed: "bg-green-50 text-green-700",
  failed: "bg-red-50 text-red-700",
  cancelled: "bg-gray-100 text-gray-500",
};

export default function AgentsPage() {
  const [activeTab, setActiveTab] = useState<TabId>("agents");
  const [agents, setAgents] = useState<AgentInfo[]>([]);
  const [skills, setSkills] = useState<SkillInfo[]>([]);
  const [stats, setStats] = useState<AgentStats | null>(null);
  const [executions, setExecutions] = useState<ExecutionRecord[]>([]);
  const [pendingApprovals, setPendingApprovals] = useState<ExecutionRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAgents();
    loadExecutions();
    loadApprovals();
  }, []);

  async function loadAgents() {
    try {
      const res = await fetch("/api/agents");
      const json = await res.json();
      if (json.success) {
        setAgents(json.data.agents);
        setSkills(json.data.skills);
        setStats(json.data.stats);
      }
    } catch {
      /* ignore */
    } finally {
      setLoading(false);
    }
  }

  async function loadExecutions() {
    try {
      const res = await fetch("/api/agents/executions?limit=20");
      const json = await res.json();
      if (json.success) setExecutions(json.data);
    } catch {
      /* ignore */
    }
  }

  async function loadApprovals() {
    try {
      const res = await fetch("/api/agents/executions?view=pending");
      const json = await res.json();
      if (json.success) setPendingApprovals(json.data);
    } catch {
      /* ignore */
    }
  }

  async function toggleAgent(agentId: string, enabled: boolean) {
    await fetch("/api/agents", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ agentId, enabled }),
    });
    loadAgents();
  }

  async function handleApproval(executionId: string, action: "approve" | "reject") {
    await fetch("/api/agents/executions", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ executionId, action }),
    });
    loadApprovals();
    loadExecutions();
  }

  const TABS: { id: TabId; label: string; badge?: number }[] = [
    { id: "agents", label: "Agents" },
    { id: "skills", label: "Skills" },
    { id: "executions", label: "Executions" },
    { id: "approvals", label: "Approvals", badge: pendingApprovals.length },
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Agent Management</h1>
        <Card>
          <div className="text-center py-12 text-gray-400">Loading agent framework...</div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Agent Management</h1>
          <p className="text-sm text-gray-500 mt-1">
            {stats?.enabled ?? 0} of {stats?.total ?? 0} agents enabled
          </p>
        </div>
        <div className="flex gap-2">
          {stats && Object.entries(stats.byModel).map(([model, count]) => (
            <span key={model} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
              {model}: {count}
            </span>
          ))}
        </div>
      </div>

      {/* Tab bar */}
      <div className="flex border-b border-gray-200">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
              activeTab === tab.id
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab.label}
            {tab.badge ? (
              <span className="ml-1.5 bg-amber-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                {tab.badge}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      {/* Agents tab */}
      {activeTab === "agents" && (
        <div className="grid gap-3">
          {agents.map((agent) => (
            <Card key={agent.id}>
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-2 h-2 rounded-full ${agent.enabled ? "bg-green-500" : "bg-gray-300"}`}
                    />
                    <h3 className="text-sm font-semibold text-gray-900">{agent.name}</h3>
                    <span className="text-xs bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded font-mono">
                      {agent.id}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-1.5 ml-4">
                    <span className="text-xs text-gray-500">Model: {agent.model}</span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded ${APPROVAL_COLORS[agent.approvalLevel] ?? "bg-gray-100 text-gray-600"}`}
                    >
                      Level: {agent.approvalLevel}
                    </span>
                    {agent.skills.length > 0 && (
                      <span className="text-xs text-gray-400">
                        Skills: {agent.skills.length}
                      </span>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => toggleAgent(agent.id, !agent.enabled)}
                  className={`px-3 py-1.5 text-xs rounded-lg transition-colors ${
                    agent.enabled
                      ? "bg-green-50 text-green-700 hover:bg-green-100"
                      : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                  }`}
                >
                  {agent.enabled ? "Enabled" : "Disabled"}
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Skills tab */}
      {activeTab === "skills" && (
        <div className="grid gap-3">
          {skills.map((skill) => (
            <Card key={skill.id}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium text-gray-900">{skill.name}</h3>
                  <span className="text-xs text-gray-400 font-mono">{skill.id}</span>
                </div>
                <span
                  className={`text-xs px-2 py-0.5 rounded ${
                    skill.approvalRequired
                      ? "bg-amber-50 text-amber-700"
                      : "bg-green-50 text-green-700"
                  }`}
                >
                  {skill.approvalRequired ? "Approval Required" : "Auto-execute"}
                </span>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Executions tab */}
      {activeTab === "executions" && (
        <div className="space-y-2">
          {executions.length === 0 ? (
            <Card>
              <div className="text-center py-8 text-gray-400">No executions yet.</div>
            </Card>
          ) : (
            executions.map((exec) => (
              <Card key={exec.id}>
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">
                        {exec.agentId}
                      </span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded ${STATUS_COLORS[exec.status] ?? "bg-gray-100 text-gray-600"}`}
                      >
                        {exec.status}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1 truncate">{exec.input}</p>
                  </div>
                  <div className="text-right ml-4">
                    <div className="text-xs text-gray-400">
                      {new Date(exec.startedAt).toLocaleTimeString()}
                    </div>
                    {exec.tokensUsed && (
                      <div className="text-xs text-gray-400">
                        {exec.tokensUsed.input + exec.tokensUsed.output} tokens
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      )}

      {/* Approvals tab */}
      {activeTab === "approvals" && (
        <div className="space-y-2">
          {pendingApprovals.length === 0 ? (
            <Card>
              <div className="text-center py-8 text-gray-400">No pending approvals.</div>
            </Card>
          ) : (
            pendingApprovals.map((exec) => (
              <Card key={exec.id}>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">
                      {exec.agentId}
                    </span>
                    <span className="text-xs bg-amber-50 text-amber-700 px-2 py-0.5 rounded">
                      Awaiting Approval
                    </span>
                  </div>
                  <p className="text-sm text-gray-700">{exec.input}</p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleApproval(exec.id, "approve")}
                      className="px-3 py-1.5 text-xs bg-green-600 text-white rounded-lg hover:bg-green-700"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleApproval(exec.id, "reject")}
                      className="px-3 py-1.5 text-xs bg-red-50 text-red-700 rounded-lg hover:bg-red-100"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      )}
    </div>
  );
}
