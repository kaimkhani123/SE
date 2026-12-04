"use client";

import { useEffect, useState, useCallback } from "react";

interface StagePipeline {
  name: string;
  count: number;
}

interface OverdueTask {
  id: number;
  name: string;
  projectName: string;
  deadline: string;
  priority: string;
}

interface CompletedTask {
  id: number;
  name: string;
  projectName: string;
}

interface TeamMember {
  id: number;
  name: string;
  jobTitle: string;
}

interface DashboardData {
  kpis: {
    totalProjects: number;
    inProgress: number;
    supportProjects: number;
    implementationProjects: number;
    atRiskProjects: number;
  };
  pipeline: StagePipeline[];
  alerts: {
    overdue: number;
    priority1: number;
    deadlines7d: number;
  };
  biggestRisk: { name: string; overdueCount: number } | null;
  completedYesterday: number;
  completedToday: number;
  overdueTasks: OverdueTask[];
  topAchievement: string;
  updatedAt: string;
  yesterdayTasks: CompletedTask[];
  team: TeamMember[];
}

const STAGE_COLORS: Record<string, string> = {
  New: "bg-slate-400",
  Planning: "bg-blue-500",
  Backlog: "bg-gray-500",
  "In Progress": "bg-blue-600",
  "PM Review": "bg-orange-400",
  UAT: "bg-orange-500",
  Deployment: "bg-emerald-500",
  "Post Deployment QA": "bg-teal-500",
  Cancelled: "bg-gray-400",
};

export default function ExecutiveDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadData = useCallback(() => {
    setLoading(true);
    fetch("/api/odoo/dashboard")
      .then((r) => r.json())
      .then((json) => {
        if (json.success) setData(json.data);
        else setError(json.error || "Failed to load");
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="inline-block w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <p className="mt-3 text-sm text-gray-500">Loading executive dashboard from Odoo...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 m-6">
        <p className="text-sm text-red-700">{error}</p>
        <button onClick={loadData} className="mt-2 text-sm text-red-600 underline">Retry</button>
      </div>
    );
  }

  if (!data) return null;

  const deliveryScore = data.kpis.totalProjects > 0
    ? Math.round(((data.kpis.totalProjects - data.kpis.atRiskProjects) / data.kpis.totalProjects) * 100)
    : 100;

  const totalActiveTasks = data.pipeline.reduce((sum, s) => sum + s.count, 0);
  const teamCount = data.team.length;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>Overview</span>
            <span>&rsaquo;</span>
            <span className="font-medium text-gray-900">Executive Dashboard</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-400">Updated {data.updatedAt}</span>
          <button
            onClick={loadData}
            className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1 px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            ↻ Refresh
          </button>
        </div>
      </div>

      {/* KPI Cards + Delivery Ring */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <KPITile
          icon="📋"
          iconBg="bg-blue-100"
          value={data.kpis.totalProjects}
          label="Total Projects"
          color="text-blue-700"
        />
        <KPITile
          icon="⚡"
          iconBg="bg-purple-100"
          value={data.kpis.inProgress}
          label="In Progress"
          color="text-purple-700"
        />
        <KPITile
          icon="🔧"
          iconBg="bg-green-100"
          value={data.kpis.supportProjects}
          label="Support Projects"
          color="text-green-700"
        />
        <KPITile
          icon="⚠"
          iconBg="bg-amber-100"
          value={data.kpis.atRiskProjects}
          label="At Risk"
          color="text-amber-700"
        />
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 flex items-center justify-center gap-6">
          <DeliveryRing score={deliveryScore} />
          <div className="text-center">
            <p className="text-sm font-semibold text-blue-600">{teamCount}</p>
            <p className="text-xs text-gray-500">Team</p>
          </div>
        </div>
      </div>

      {/* Task Pipeline by Stage */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-sm font-semibold text-gray-900">Task Pipeline by Stage</span>
          <span className="text-xs text-gray-400">({totalActiveTasks} active)</span>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {data.pipeline.map((stage) => (
            <div
              key={stage.name}
              className="flex-shrink-0 min-w-[110px] bg-gray-50 rounded-lg p-3 border border-gray-100"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-gray-700 truncate">{stage.name}</span>
                <span className="text-lg font-bold text-gray-900">{stage.count}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div
                  className={`h-1.5 rounded-full ${STAGE_COLORS[stage.name] || "bg-gray-400"}`}
                  style={{ width: `${totalActiveTasks > 0 ? Math.max((stage.count / totalActiveTasks) * 100, 4) : 0}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Alert Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
        <AlertCard icon="⚠" label="Overdue" value={data.alerts.overdue} color="text-amber-600 bg-amber-50 border-amber-200" />
        <AlertCard icon="🔥" label="P1 Tasks" value={data.alerts.priority1} color="text-red-600 bg-red-50 border-red-200" />
        <AlertCard icon="⏰" label="Deadlines 7d" value={data.alerts.deadlines7d} color="text-orange-600 bg-orange-50 border-orange-200" />
        <AlertCard icon="✅" label="Done Yesterday" value={data.completedYesterday} color="text-green-600 bg-green-50 border-green-200" />
        <AlertCard icon="📊" label="Done Today" value={data.completedToday} color="text-blue-600 bg-blue-50 border-blue-200" />
        <AlertCard icon="📁" label="Implementation" value={data.kpis.implementationProjects} color="text-purple-600 bg-purple-50 border-purple-200" />
      </div>

      {/* Biggest Risk + Top Achievement */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {data.biggestRisk && (
          <div className="bg-red-50 rounded-xl border border-red-200 p-4 flex items-start gap-3">
            <span className="text-red-500 text-xl mt-0.5">🔺</span>
            <div>
              <p className="text-sm font-semibold text-red-700">Biggest Risk</p>
              <p className="text-sm text-red-600 mt-0.5">
                {data.biggestRisk.name} &mdash; {data.biggestRisk.overdueCount} overdue
              </p>
            </div>
          </div>
        )}
        <div className="bg-green-50 rounded-xl border border-green-200 p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-medium">Top Achievement</p>
            <p className="text-sm font-semibold text-green-700">{data.topAchievement}</p>
          </div>
          <span className="text-green-500 text-xl">🏆</span>
        </div>
      </div>

      {/* Bottom row: Yesterday Completions + Overdue Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Yesterday Completions */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <span className="text-green-500">✅</span>
              <span className="text-sm font-semibold text-gray-900">Yesterday Completions</span>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
                {data.completedYesterday} tasks
              </span>
            </div>
          </div>
          <div className="px-5 py-3 max-h-64 overflow-y-auto">
            {data.yesterdayTasks.length > 0 ? (
              <div className="space-y-2">
                {data.yesterdayTasks.map((task) => (
                  <div key={task.id} className="flex items-center gap-3 py-1.5 border-b border-gray-50 last:border-0">
                    <span className="text-green-400 text-sm">●</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900 truncate">{task.name}</p>
                      <p className="text-xs text-gray-400">{task.projectName}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-400 text-center py-4">No completions yesterday</p>
            )}
          </div>
        </div>

        {/* Overdue Tasks */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <span className="text-amber-500">⚠</span>
              <span className="text-sm font-semibold text-gray-900">Overdue Tasks</span>
              <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-medium">
                {data.alerts.overdue}
              </span>
            </div>
            <a href="/tasks" className="text-xs text-blue-600 hover:underline">View all</a>
          </div>
          <div className="px-5 py-3 max-h-64 overflow-y-auto">
            {data.overdueTasks.length > 0 ? (
              <div className="space-y-2">
                {data.overdueTasks.map((task) => (
                  <div key={task.id} className="flex items-center gap-3 py-1.5 border-b border-gray-50 last:border-0">
                    <span className={`text-sm ${task.priority === "1" ? "text-red-500" : "text-amber-400"}`}>●</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900 truncate">{task.name}</p>
                      <p className="text-xs text-gray-400">{task.projectName}</p>
                    </div>
                    <span className="text-xs text-red-500 whitespace-nowrap">{task.deadline}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-400 text-center py-4">No overdue tasks</p>
            )}
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <span className="text-blue-500">👥</span>
            <span className="text-sm font-semibold text-gray-900">Team</span>
            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">
              {data.team.length} members
            </span>
          </div>
        </div>
        <div className="px-5 py-3">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {data.team.map((member) => (
              <div key={member.id} className="flex items-center gap-2.5 py-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs font-bold">
                  {member.name.split(" ").map(w => w[0]).slice(0, 2).join("")}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{member.name}</p>
                  <p className="text-xs text-gray-400 truncate">{member.jobTitle || "Team Member"}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function KPITile({ icon, iconBg, value, label, color }: {
  icon: string; iconBg: string; value: number; label: string; color: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
      <div className={`w-10 h-10 rounded-lg ${iconBg} flex items-center justify-center text-lg mb-3`}>
        {icon}
      </div>
      <p className={`text-3xl font-bold ${color}`}>{value}</p>
      <p className="text-sm text-gray-500 mt-1">{label}</p>
    </div>
  );
}

function AlertCard({ icon, label, value, color }: {
  icon: string; label: string; value: number; color: string;
}) {
  const [bgClass, borderClass] = color.split(" ").reduce<[string, string]>(
    (acc, cls) => {
      if (cls.startsWith("bg-")) acc[0] = cls;
      if (cls.startsWith("border-")) acc[1] = cls;
      return acc;
    },
    ["", ""]
  );
  const textClass = color.split(" ").find(c => c.startsWith("text-")) || "";

  return (
    <div className={`rounded-xl border p-3 ${bgClass} ${borderClass}`}>
      <div className="flex items-center gap-1.5 mb-1">
        <span className="text-sm">{icon}</span>
        <span className="text-xs text-gray-600">{label}</span>
      </div>
      <p className={`text-2xl font-bold ${textClass}`}>{value}</p>
    </div>
  );
}

function DeliveryRing({ score }: { score: number }) {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 90 ? "#22c55e" : score >= 70 ? "#f59e0b" : "#ef4444";

  return (
    <div className="relative w-24 h-24">
      <svg className="w-24 h-24 -rotate-90" viewBox="0 0 80 80">
        <circle cx="40" cy="40" r={radius} stroke="#e5e7eb" strokeWidth="6" fill="none" />
        <circle
          cx="40" cy="40" r={radius}
          stroke={color} strokeWidth="6" fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-lg font-bold" style={{ color }}>{score}%</span>
        <span className="text-[10px] text-gray-500">Delivery</span>
      </div>
    </div>
  );
}
