"use client";

import { useEffect, useState, useCallback } from "react";

interface StagePipeline { name: string; count: number; }
interface OverdueTask { id: number; name: string; projectName: string; deadline: string; priority: string; }
interface CompletedTask { id: number; name: string; projectName: string; }
interface CurrentWork { id: number; name: string; projectName: string; }
interface TeamMemberActivity {
  id: number; name: string; jobTitle: string; role: string;
  activeTasks: number; inProgressTasks: number; overdueTasks: number;
  completedYesterday: number; currentWork: CurrentWork[];
}
interface SupportTicket { id: number; name: string; projectName: string; priority: string; deadline: string | null; }
interface SupportTicketSummary { totalOpen: number; highPriority: number; recentTickets: SupportTicket[]; }

interface DashboardData {
  kpis: { totalProjects: number; inProgress: number; supportProjects: number; implementationProjects: number; atRiskProjects: number; };
  pipeline: StagePipeline[];
  alerts: { overdue: number; priority1: number; deadlines7d: number; };
  biggestRisk: { name: string; overdueCount: number } | null;
  completedYesterday: number; completedToday: number;
  overdueTasks: OverdueTask[];
  topAchievement: string; updatedAt: string;
  yesterdayTasks: CompletedTask[];
  teamActivity: TeamMemberActivity[];
  supportTickets: SupportTicketSummary;
}

const STAGE_COLORS: Record<string, string> = {
  New: "bg-slate-400", Planning: "bg-blue-500", Backlog: "bg-gray-500",
  "In Progress": "bg-blue-600", "PM Review": "bg-orange-400", UAT: "bg-orange-500",
  Deployment: "bg-emerald-500", "Post Deployment QA": "bg-teal-500", Cancelled: "bg-gray-400",
};

export default function PMDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadData = useCallback(() => {
    setLoading(true);
    fetch("/api/odoo/dashboard")
      .then((r) => r.json())
      .then((json) => { if (json.success) setData(json.data); else setError(json.error || "Failed to load"); })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="inline-block w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <p className="mt-3 text-sm text-gray-500">Loading PM Command Center...</p>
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
    ? Math.round(((data.kpis.totalProjects - data.kpis.atRiskProjects) / data.kpis.totalProjects) * 100) : 100;
  const totalActiveTasks = data.pipeline.reduce((sum, s) => sum + s.count, 0);

  const functionalTeam = (data.teamActivity || []).filter(m => m.role === "functional");
  const devTeam = (data.teamActivity || []).filter(m => m.role === "development");
  const mgmtTeam = (data.teamActivity || []).filter(m => m.role === "management");
  const allTeam = data.teamActivity || [];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">PM Command Center</h1>
          <p className="text-xs text-gray-500 mt-0.5">Project Manager&apos;s daily decision-making view</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-400">Updated {data.updatedAt}</span>
          <button onClick={loadData} className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1 px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50">
            ↻ Refresh
          </button>
        </div>
      </div>

      {/* ═══ SECTION 1: Project Performance ═══ */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        <KPICard value={data.kpis.totalProjects} label="Total Projects" icon="📋" accent="blue" />
        <KPICard value={data.kpis.inProgress} label="In Progress" icon="⚡" accent="purple" />
        <KPICard value={data.kpis.implementationProjects} label="Implementation" icon="🏗" accent="indigo" />
        <KPICard value={data.kpis.supportProjects} label="Support" icon="🔧" accent="green" />
        <KPICard value={data.supportTickets?.totalOpen || 0} label="Support Tickets" icon="🎫" accent="amber" />
        <KPICard value={data.kpis.atRiskProjects} label="At Risk" icon="⚠" accent="red" />
      </div>

      {/* Delivery Health + Pipeline */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 flex flex-col items-center justify-center">
          <DeliveryRing score={deliveryScore} />
          <div className="mt-2 grid grid-cols-3 gap-3 text-center w-full">
            <div><p className="text-lg font-bold text-green-600">{data.completedYesterday}</p><p className="text-[10px] text-gray-500">Done Yesterday</p></div>
            <div><p className="text-lg font-bold text-blue-600">{data.completedToday}</p><p className="text-[10px] text-gray-500">Done Today</p></div>
            <div><p className="text-lg font-bold text-red-600">{data.alerts.overdue}</p><p className="text-[10px] text-gray-500">Overdue</p></div>
          </div>
        </div>
        <div className="lg:col-span-3 bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-gray-900">Task Pipeline</span>
            <span className="text-xs text-gray-400">{totalActiveTasks} active</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {data.pipeline.map((stage) => (
              <div key={stage.name} className="flex-shrink-0 min-w-[100px] bg-gray-50 rounded-lg p-3 border border-gray-100">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-medium text-gray-600 truncate">{stage.name}</span>
                  <span className="text-base font-bold text-gray-900 ml-1">{stage.count}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div className={`h-1.5 rounded-full ${STAGE_COLORS[stage.name] || "bg-gray-400"}`}
                    style={{ width: `${totalActiveTasks > 0 ? Math.max((stage.count / totalActiveTasks) * 100, 4) : 0}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ SECTION 2: Team Priority — Functional vs Development ═══ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <TeamRoleCard title="Functional Team" icon="📊" members={functionalTeam} color="blue" />
        <TeamRoleCard title="Development Team" icon="💻" members={devTeam} color="purple" />
      </div>

      {/* Management / Leadership row */}
      {mgmtTeam.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="px-5 py-3 border-b border-gray-100 flex items-center gap-2">
            <span>👔</span>
            <span className="text-sm font-semibold text-gray-900">Leadership &amp; Management</span>
            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{mgmtTeam.length}</span>
          </div>
          <div className="px-5 py-3">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {mgmtTeam.map(m => (
                <div key={m.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gray-500 to-gray-700 flex items-center justify-center text-white text-xs font-bold">
                    {m.name.split(" ").map(w => w[0]).slice(0, 2).join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{m.name}</p>
                    <p className="text-[10px] text-gray-500">{m.jobTitle || "Manager"}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-gray-700">{m.activeTasks}</p>
                    <p className="text-[10px] text-gray-400">tasks</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ═══ SECTION 3: What Was Done Yesterday & What's Happening Now ═══ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Yesterday completions per person */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-green-500">✅</span>
              <span className="text-sm font-semibold text-gray-900">Completed Yesterday</span>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">{data.completedYesterday}</span>
            </div>
          </div>
          <div className="px-5 py-3 max-h-80 overflow-y-auto">
            {allTeam.filter(m => m.completedYesterday > 0).length > 0 ? (
              <div className="space-y-3">
                {allTeam.filter(m => m.completedYesterday > 0).sort((a, b) => b.completedYesterday - a.completedYesterday).map(m => (
                  <div key={m.id} className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-[10px] font-bold">
                      {m.name.split(" ").map(w => w[0]).slice(0, 2).join("")}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{m.name}</p>
                      <p className="text-[10px] text-gray-500">{m.jobTitle}</p>
                    </div>
                    <span className="text-sm font-bold text-green-600">{m.completedYesterday} done</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-400 text-center py-4">No completions recorded yesterday</p>
            )}
            {data.yesterdayTasks.length > 0 && (
              <div className="mt-3 pt-3 border-t border-gray-100">
                <p className="text-xs font-medium text-gray-500 mb-2">Task Details</p>
                {data.yesterdayTasks.map(t => (
                  <div key={t.id} className="flex items-center gap-2 py-1">
                    <span className="text-green-400 text-xs">●</span>
                    <p className="text-xs text-gray-700 truncate flex-1">{t.name}</p>
                    <p className="text-[10px] text-gray-400 truncate max-w-[140px]">{t.projectName}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Currently working on */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-blue-500">🔵</span>
              <span className="text-sm font-semibold text-gray-900">Working on Right Now</span>
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                {allTeam.reduce((s, m) => s + m.inProgressTasks, 0)} tasks
              </span>
            </div>
          </div>
          <div className="px-5 py-3 max-h-80 overflow-y-auto">
            {allTeam.filter(m => m.currentWork.length > 0).length > 0 ? (
              <div className="space-y-4">
                {allTeam.filter(m => m.currentWork.length > 0).map(m => (
                  <div key={m.id}>
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-[9px] font-bold">
                        {m.name.split(" ").map(w => w[0]).slice(0, 2).join("")}
                      </div>
                      <span className="text-xs font-semibold text-gray-900">{m.name}</span>
                      <span className="text-[10px] text-gray-400">{m.role}</span>
                    </div>
                    {m.currentWork.map(task => (
                      <div key={task.id} className="ml-8 flex items-center gap-2 py-0.5">
                        <span className="text-blue-400 text-xs">▸</span>
                        <p className="text-xs text-gray-700 truncate flex-1">{task.name}</p>
                        <p className="text-[10px] text-gray-400 truncate max-w-[120px]">{task.projectName}</p>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-400 text-center py-4">No &quot;In Progress&quot; tasks right now</p>
            )}
          </div>
        </div>
      </div>

      {/* ═══ SECTION 4: Risk & Alerts ═══ */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Biggest Risk */}
        {data.biggestRisk && (
          <div className="bg-red-50 rounded-xl border border-red-200 p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-red-500">🔺</span>
              <span className="text-sm font-semibold text-red-700">Biggest Risk</span>
            </div>
            <p className="text-sm text-red-600">{data.biggestRisk.name}</p>
            <p className="text-xs text-red-500 mt-1">{data.biggestRisk.overdueCount} overdue tasks</p>
          </div>
        )}

        {/* Quick Alerts */}
        <div className="bg-amber-50 rounded-xl border border-amber-200 p-4">
          <div className="flex items-center gap-2 mb-3">
            <span>⚡</span>
            <span className="text-sm font-semibold text-amber-700">PM Action Items</span>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Overdue tasks</span>
              <span className="font-bold text-red-600">{data.alerts.overdue}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">P1 priority</span>
              <span className="font-bold text-orange-600">{data.alerts.priority1}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Deadlines this week</span>
              <span className="font-bold text-amber-600">{data.alerts.deadlines7d}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Support tickets open</span>
              <span className="font-bold text-blue-600">{data.supportTickets?.totalOpen || 0}</span>
            </div>
          </div>
        </div>

        {/* Support Tickets */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
          <div className="flex items-center gap-2 mb-3">
            <span>🎫</span>
            <span className="text-sm font-semibold text-gray-900">Support Tickets</span>
            {(data.supportTickets?.highPriority || 0) > 0 && (
              <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full">{data.supportTickets.highPriority} urgent</span>
            )}
          </div>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {(data.supportTickets?.recentTickets || []).length > 0 ? (
              data.supportTickets.recentTickets.map(t => (
                <div key={t.id} className="flex items-center gap-2 py-1">
                  <span className={`text-xs ${t.priority === "1" ? "text-red-500" : "text-gray-400"}`}>●</span>
                  <p className="text-xs text-gray-700 truncate flex-1">{t.name}</p>
                  <p className="text-[10px] text-gray-400 truncate max-w-[100px]">{t.projectName}</p>
                </div>
              ))
            ) : (
              <p className="text-xs text-gray-400 text-center py-2">No open support tickets</p>
            )}
          </div>
        </div>
      </div>

      {/* Overdue Tasks Detail */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <span className="text-amber-500">⚠</span>
            <span className="text-sm font-semibold text-gray-900">Overdue Tasks</span>
            <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full">{data.alerts.overdue}</span>
          </div>
          <a href="/overdue" className="text-xs text-blue-600 hover:underline">View all →</a>
        </div>
        <div className="px-5 py-3 max-h-56 overflow-y-auto">
          {data.overdueTasks.length > 0 ? (
            <div className="space-y-1.5">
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
  );
}

function KPICard({ value, label, icon, accent }: { value: number; label: string; icon: string; accent: string }) {
  const accents: Record<string, string> = {
    blue: "bg-blue-50 border-blue-200 text-blue-700",
    purple: "bg-purple-50 border-purple-200 text-purple-700",
    indigo: "bg-indigo-50 border-indigo-200 text-indigo-700",
    green: "bg-green-50 border-green-200 text-green-700",
    amber: "bg-amber-50 border-amber-200 text-amber-700",
    red: "bg-red-50 border-red-200 text-red-700",
  };
  const cls = accents[accent] || accents.blue;
  const textCls = cls.split(" ").find(c => c.startsWith("text-")) || "text-gray-700";

  return (
    <div className={`rounded-xl border p-4 ${cls}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-lg">{icon}</span>
      </div>
      <p className={`text-2xl font-bold ${textCls}`}>{value}</p>
      <p className="text-xs text-gray-600 mt-0.5">{label}</p>
    </div>
  );
}

function TeamRoleCard({ title, icon, members, color }: {
  title: string; icon: string; members: TeamMemberActivity[]; color: string;
}) {
  const gradients: Record<string, string> = {
    blue: "from-blue-500 to-blue-700",
    purple: "from-purple-500 to-purple-700",
  };
  const totalActive = members.reduce((s, m) => s + m.activeTasks, 0);
  const totalOverdue = members.reduce((s, m) => s + m.overdueTasks, 0);
  const totalInProgress = members.reduce((s, m) => s + m.inProgressTasks, 0);

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
      <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span>{icon}</span>
          <span className="text-sm font-semibold text-gray-900">{title}</span>
          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{members.length}</span>
        </div>
        <div className="flex gap-3 text-xs">
          <span className="text-gray-500"><strong className="text-gray-900">{totalActive}</strong> active</span>
          <span className="text-gray-500"><strong className="text-blue-600">{totalInProgress}</strong> in progress</span>
          {totalOverdue > 0 && <span className="text-gray-500"><strong className="text-red-600">{totalOverdue}</strong> overdue</span>}
        </div>
      </div>
      <div className="px-5 py-3">
        {members.length > 0 ? (
          <div className="space-y-3">
            {members.map(m => (
              <div key={m.id} className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${gradients[color]} flex items-center justify-center text-white text-xs font-bold`}>
                  {m.name.split(" ").map(w => w[0]).slice(0, 2).join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{m.name}</p>
                  <p className="text-[10px] text-gray-500">{m.jobTitle || title.replace(" Team", "")}</p>
                  {m.currentWork.length > 0 && (
                    <p className="text-[10px] text-blue-600 truncate mt-0.5">
                      Working on: {m.currentWork[0].name}
                    </p>
                  )}
                </div>
                <div className="flex gap-3 text-center">
                  <div>
                    <p className="text-sm font-bold text-gray-900">{m.activeTasks}</p>
                    <p className="text-[9px] text-gray-400">active</p>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-blue-600">{m.inProgressTasks}</p>
                    <p className="text-[9px] text-gray-400">doing</p>
                  </div>
                  {m.overdueTasks > 0 && (
                    <div>
                      <p className="text-sm font-bold text-red-600">{m.overdueTasks}</p>
                      <p className="text-[9px] text-gray-400">overdue</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-400 text-center py-4">No {title.toLowerCase()} members found</p>
        )}
      </div>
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
        <circle cx="40" cy="40" r={radius} stroke={color} strokeWidth="6" fill="none"
          strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset}
          className="transition-all duration-1000 ease-out" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-lg font-bold" style={{ color }}>{score}%</span>
        <span className="text-[10px] text-gray-500">Delivery</span>
      </div>
    </div>
  );
}
