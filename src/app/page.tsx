"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";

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
interface ProjectStatus {
  id: number; name: string; taskCount: number;
  dateStart: string | null; dateEnd: string | null;
  lastUpdateStatus: string; milestoneCount: number; milestoneReached: number;
  milestoneProgress: number; nextMilestone: string | null; isMilestoneExceeded: boolean;
}
interface MilestoneSummary {
  id: number; name: string; projectName: string;
  deadline: string | null; isReached: boolean; isDeadlineExceeded: boolean;
}
interface AIInsight { type: "warning" | "info" | "success" | "critical"; title: string; description: string; }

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
  projects: ProjectStatus[];
  milestones: MilestoneSummary[];
  aiInsights: AIInsight[];
}

const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string; dot: string }> = {
  on_track: { label: "On Track", color: "text-emerald-700", bg: "bg-emerald-50 border-emerald-200", dot: "bg-emerald-500" },
  at_risk: { label: "At Risk", color: "text-amber-700", bg: "bg-amber-50 border-amber-200", dot: "bg-amber-500" },
  off_track: { label: "Off Track", color: "text-red-700", bg: "bg-red-50 border-red-200", dot: "bg-red-500" },
  on_hold: { label: "On Hold", color: "text-slate-600", bg: "bg-slate-100 border-slate-300", dot: "bg-slate-400" },
  false: { label: "No Update", color: "text-slate-500", bg: "bg-slate-50 border-slate-200", dot: "bg-slate-400" },
  to_define: { label: "To Define", color: "text-slate-500", bg: "bg-slate-50 border-slate-200", dot: "bg-slate-400" },
};

const STAGE_COLORS: Record<string, string> = {
  New: "#64748b", Planning: "#6366f1", Backlog: "#8b5cf6",
  "In Progress": "#3b82f6", "PM Review": "#f59e0b", UAT: "#f97316",
  Deployment: "#10b981", "Post Deployment QA": "#14b8a6", Cancelled: "#94a3b8",
};

export default function PMDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState<"overview" | "team" | "projects">("overview");
  const [expandedProject, setExpandedProject] = useState<number | null>(null);

  const loadData = useCallback(() => {
    setLoading(true);
    fetch("/api/odoo/dashboard")
      .then((r) => r.json())
      .then((json) => { if (json.success) setData(json.data); else setError(json.error || "Failed"); })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[70vh]">
        <div className="text-center">
          <div className="relative w-14 h-14 mx-auto">
            <div className="absolute inset-0 rounded-full border-[3px] border-blue-100" />
            <div className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-blue-500 animate-spin" />
          </div>
          <p className="mt-4 text-sm text-slate-400 animate-pulse">Syncing with Odoo...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-2xl p-6 m-6">
        <p className="text-sm text-red-600">{error}</p>
        <button onClick={loadData} className="mt-3 px-4 py-2 text-sm bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors">
          Retry Connection
        </button>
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
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* ── Header ── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">DeliveryPilot</h1>
          <p className="text-xs text-slate-400 mt-1">PM Command Center &middot; Live Odoo Sync</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 border border-emerald-200 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs text-emerald-700 font-medium">Live</span>
          </div>
          <span className="text-xs text-slate-400">{data.updatedAt}</span>
          <button onClick={loadData}
            className="px-3 py-1.5 text-xs text-slate-500 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-slate-700 hover:border-slate-300 transition-all duration-200 active:scale-95 shadow-sm">
            ↻ Sync
          </button>
        </div>
      </div>

      {/* ── Tab Navigation ── */}
      <div className="flex gap-1 p-1 bg-white rounded-xl border border-slate-200 shadow-sm w-fit">
        {(["overview", "team", "projects"] as const).map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-xs font-medium rounded-lg transition-all duration-200 capitalize ${
              activeTab === tab
                ? "bg-blue-50 text-blue-700 border border-blue-200 shadow-sm"
                : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"
            }`}>
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "overview" && (
        <OverviewTab data={data} deliveryScore={deliveryScore} totalActiveTasks={totalActiveTasks} />
      )}
      {activeTab === "team" && (
        <TeamTab allTeam={allTeam} functionalTeam={functionalTeam} devTeam={devTeam} mgmtTeam={mgmtTeam} data={data} />
      )}
      {activeTab === "projects" && (
        <ProjectsTab projects={data.projects} milestones={data.milestones}
          expandedProject={expandedProject} setExpandedProject={setExpandedProject} />
      )}
    </div>
  );
}

/* ═══════════════════════════════════════
   OVERVIEW TAB
   ═══════════════════════════════════════ */

function OverviewTab({ data, deliveryScore, totalActiveTasks }: {
  data: DashboardData; deliveryScore: number; totalActiveTasks: number;
}) {
  return (
    <div className="space-y-6">
      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        <KPICard value={data.kpis.totalProjects} label="Projects" gradient="from-blue-500 to-blue-600" href="/projects" />
        <KPICard value={data.kpis.inProgress} label="In Progress" gradient="from-violet-500 to-violet-600" href="/sprint" />
        <KPICard value={data.kpis.implementationProjects} label="Implementation" gradient="from-indigo-500 to-indigo-600" />
        <KPICard value={data.kpis.supportProjects} label="Support" gradient="from-teal-500 to-teal-600" />
        <KPICard value={data.supportTickets?.totalOpen || 0} label="Open Tickets" gradient="from-amber-500 to-amber-600" />
        <KPICard value={data.kpis.atRiskProjects} label="At Risk" gradient="from-rose-500 to-rose-600" href="/risks" />
      </div>

      {/* Delivery Health + Pipeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-3">
          <Card>
            <div className="flex flex-col items-center py-2">
              <DeliveryRing score={deliveryScore} />
              <div className="mt-4 grid grid-cols-3 gap-4 w-full text-center">
                <StatMini value={data.completedYesterday} label="Yesterday" color="text-emerald-600" />
                <StatMini value={data.completedToday} label="Today" color="text-blue-600" />
                <StatMini value={data.alerts.overdue} label="Overdue" color="text-red-500" />
              </div>
            </div>
          </Card>
        </div>
        <div className="lg:col-span-9">
          <Card title="Task Pipeline" badge={`${totalActiveTasks} active`}>
            <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-2">
              {data.pipeline.map((stage) => (
                <Link key={stage.name} href="/sprint"
                  className="group bg-slate-50 hover:bg-white border border-slate-200 hover:border-blue-200 rounded-xl p-3 transition-all duration-200 hover:shadow-md hover:shadow-blue-100/50">
                  <div className="flex items-center gap-1.5 mb-2">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: STAGE_COLORS[stage.name] || "#64748b" }} />
                    <span className="text-[10px] font-medium text-slate-500 group-hover:text-slate-700 truncate">{stage.name}</span>
                  </div>
                  <p className="text-xl font-bold text-slate-800">{stage.count}</p>
                  <div className="mt-2 w-full bg-slate-200 rounded-full h-1">
                    <div className="h-1 rounded-full transition-all duration-500"
                      style={{
                        width: `${totalActiveTasks > 0 ? Math.max((stage.count / totalActiveTasks) * 100, 5) : 0}%`,
                        backgroundColor: STAGE_COLORS[stage.name] || "#64748b",
                      }} />
                  </div>
                </Link>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* AI Insights + Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card title="AI Insights" icon="✦" className="lg:col-span-2">
          <div className="space-y-3">
            {(data.aiInsights || []).length > 0 ? (
              data.aiInsights.map((insight, i) => (
                <InsightRow key={i} insight={insight} />
              ))
            ) : (
              <p className="text-sm text-slate-400 text-center py-6">No actionable insights right now</p>
            )}
          </div>
        </Card>

        <Card title="Action Items" icon="⚡">
          <div className="space-y-1">
            <AlertRow label="Overdue Tasks" value={data.alerts.overdue} color="text-red-600" href="/overdue" />
            <AlertRow label="P1 Priority" value={data.alerts.priority1} color="text-orange-600" />
            <AlertRow label="Due This Week" value={data.alerts.deadlines7d} color="text-amber-600" />
            <AlertRow label="Support Tickets" value={data.supportTickets?.totalOpen || 0} color="text-blue-600" />
            {data.biggestRisk && (
              <div className="mt-3 pt-3 border-t border-slate-100">
                <p className="text-xs text-red-600 font-semibold mb-1">Biggest Risk</p>
                <p className="text-sm text-slate-700">{data.biggestRisk.name}</p>
                <p className="text-xs text-red-500 mt-0.5">{data.biggestRisk.overdueCount} overdue tasks</p>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Milestones + Support Tickets */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card title="Upcoming Milestones" icon="🎯" badge={`${(data.milestones || []).length}`}>
          <div className="space-y-2 max-h-72 overflow-y-auto pr-1 custom-scrollbar">
            {(data.milestones || []).length > 0 ? (
              data.milestones.map(m => (
                <div key={m.id} className="flex items-center gap-3 p-2.5 bg-slate-50 hover:bg-blue-50/50 rounded-xl border border-slate-100 hover:border-blue-200 transition-all duration-200 cursor-pointer group">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    m.isDeadlineExceeded ? "bg-red-100 text-red-600" : "bg-blue-100 text-blue-600"
                  }`}>
                    <span className="text-sm">{m.isDeadlineExceeded ? "⚠" : "◎"}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-700 group-hover:text-slate-900 truncate transition-colors">{m.name}</p>
                    <p className="text-xs text-slate-400">{m.projectName}</p>
                  </div>
                  {m.deadline && (
                    <span className={`text-xs px-2 py-1 rounded-md font-medium ${
                      m.isDeadlineExceeded ? "bg-red-50 text-red-600 border border-red-200" : "bg-slate-100 text-slate-500"
                    }`}>
                      {m.deadline}
                    </span>
                  )}
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-400 text-center py-6">All milestones are on track</p>
            )}
          </div>
        </Card>

        <Card title="Support Tickets" icon="🎫"
          badge={data.supportTickets?.highPriority ? `${data.supportTickets.highPriority} urgent` : undefined}
          badgeColor="red">
          <div className="space-y-2 max-h-72 overflow-y-auto pr-1 custom-scrollbar">
            {(data.supportTickets?.recentTickets || []).length > 0 ? (
              data.supportTickets.recentTickets.map(t => (
                <div key={t.id} className="flex items-center gap-3 p-2.5 bg-slate-50 hover:bg-blue-50/50 rounded-xl border border-slate-100 hover:border-blue-200 transition-all duration-200 cursor-pointer group">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${t.priority === "1" ? "bg-red-500" : "bg-slate-300"}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-slate-700 group-hover:text-slate-900 truncate transition-colors">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.projectName}</p>
                  </div>
                  {t.deadline && <span className="text-xs text-slate-400">{t.deadline}</span>}
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-400 text-center py-6">No open support tickets</p>
            )}
          </div>
        </Card>
      </div>

      {/* Overdue Tasks */}
      {data.overdueTasks.length > 0 && (
        <Card title="Overdue Tasks" icon="⚠" badge={`${data.alerts.overdue}`} badgeColor="red">
          <div className="space-y-1 max-h-56 overflow-y-auto pr-1 custom-scrollbar">
            {data.overdueTasks.map((task) => (
              <div key={task.id} className="flex items-center gap-3 py-2.5 px-3 hover:bg-red-50/50 rounded-lg transition-colors cursor-pointer group">
                <span className={`w-2 h-2 rounded-full flex-shrink-0 ${task.priority === "1" ? "bg-red-500" : "bg-amber-500"}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-700 group-hover:text-slate-900 truncate transition-colors">{task.name}</p>
                  <p className="text-xs text-slate-400">{task.projectName}</p>
                </div>
                <span className="text-xs text-red-500 font-medium whitespace-nowrap">{task.deadline}</span>
              </div>
            ))}
          </div>
          <Link href="/overdue" className="mt-3 block text-center text-xs text-blue-600 hover:text-blue-700 font-medium transition-colors py-2">
            View all overdue tasks →
          </Link>
        </Card>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════
   TEAM TAB
   ═══════════════════════════════════════ */

function TeamTab({ allTeam, functionalTeam, devTeam, mgmtTeam, data }: {
  allTeam: TeamMemberActivity[]; functionalTeam: TeamMemberActivity[];
  devTeam: TeamMemberActivity[]; mgmtTeam: TeamMemberActivity[]; data: DashboardData;
}) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <TeamRoleCard title="Functional Team" icon="📊" members={functionalTeam} gradient="from-blue-500 to-cyan-500" />
        <TeamRoleCard title="Development Team" icon="💻" members={devTeam} gradient="from-violet-500 to-purple-500" />
      </div>

      {mgmtTeam.length > 0 && (
        <TeamRoleCard title="Leadership & Management" icon="👔" members={mgmtTeam} gradient="from-slate-500 to-slate-600" />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card title="Completed Yesterday" icon="✅" badge={`${data.completedYesterday}`} badgeColor="green">
          <div className="space-y-2 max-h-80 overflow-y-auto pr-1 custom-scrollbar">
            {allTeam.filter(m => m.completedYesterday > 0).sort((a, b) => b.completedYesterday - a.completedYesterday).map(m => (
              <div key={m.id} className="flex items-center gap-3 p-2.5 hover:bg-emerald-50/50 rounded-xl transition-colors">
                <Avatar name={m.name} gradient="from-emerald-500 to-teal-600" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-700">{m.name}</p>
                  <p className="text-xs text-slate-400">{m.jobTitle}</p>
                </div>
                <span className="text-sm font-bold text-emerald-600">{m.completedYesterday}</span>
              </div>
            ))}
            {allTeam.filter(m => m.completedYesterday > 0).length === 0 && (
              <p className="text-sm text-slate-400 text-center py-6">No completions yesterday</p>
            )}
            {data.yesterdayTasks.length > 0 && (
              <div className="mt-3 pt-3 border-t border-slate-100">
                <p className="text-xs font-semibold text-slate-500 mb-2">Task Details</p>
                {data.yesterdayTasks.map(t => (
                  <div key={t.id} className="flex items-center gap-2 py-1.5">
                    <span className="text-emerald-500 text-xs">●</span>
                    <p className="text-xs text-slate-600 truncate flex-1">{t.name}</p>
                    <p className="text-[10px] text-slate-400 truncate max-w-[140px]">{t.projectName}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Card>

        <Card title="Working on Right Now" icon="🔵" badge={`${allTeam.reduce((s, m) => s + m.inProgressTasks, 0)} tasks`}>
          <div className="space-y-3 max-h-80 overflow-y-auto pr-1 custom-scrollbar">
            {allTeam.filter(m => m.currentWork.length > 0).map(m => (
              <div key={m.id}>
                <div className="flex items-center gap-2 mb-1.5">
                  <Avatar name={m.name} size="sm" gradient="from-blue-500 to-indigo-600" />
                  <span className="text-xs font-semibold text-slate-700">{m.name}</span>
                  <span className="text-[10px] text-slate-400 capitalize">{m.role}</span>
                </div>
                {m.currentWork.map(task => (
                  <div key={task.id} className="ml-8 flex items-center gap-2 py-1">
                    <span className="text-blue-500 text-xs">▸</span>
                    <p className="text-xs text-slate-600 truncate flex-1">{task.name}</p>
                    <p className="text-[10px] text-slate-400 truncate max-w-[120px]">{task.projectName}</p>
                  </div>
                ))}
              </div>
            ))}
            {allTeam.filter(m => m.currentWork.length > 0).length === 0 && (
              <p className="text-sm text-slate-400 text-center py-6">No in-progress tasks right now</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════
   PROJECTS TAB
   ═══════════════════════════════════════ */

function ProjectsTab({ projects, milestones, expandedProject, setExpandedProject }: {
  projects: ProjectStatus[]; milestones: MilestoneSummary[];
  expandedProject: number | null; setExpandedProject: (id: number | null) => void;
}) {
  return (
    <div className="space-y-3">
      {(projects || []).map(proj => {
        const isExpanded = expandedProject === proj.id;
        const statusCfg = STATUS_CONFIG[proj.lastUpdateStatus] || STATUS_CONFIG["false"];
        const projMilestones = milestones.filter(m => m.projectName === proj.name);

        return (
          <div key={proj.id}
            className={`bg-white border rounded-2xl transition-all duration-300 overflow-hidden cursor-pointer ${
              isExpanded ? "border-blue-300 shadow-lg shadow-blue-100/50 ring-1 ring-blue-200" : "border-slate-200 hover:border-blue-200 hover:shadow-md hover:shadow-blue-50"
            }`}
            onClick={() => setExpandedProject(isExpanded ? null : proj.id)}>
            <div className="p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-50 to-violet-50 border border-blue-100 flex items-center justify-center">
                    <span className="text-blue-600 text-sm font-bold">{proj.name.charAt(0)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-slate-800 truncate">{proj.name}</h3>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${statusCfg.bg} ${statusCfg.color}`}>
                        {statusCfg.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-xs text-slate-400">{proj.taskCount} tasks</span>
                      {proj.dateStart && <span className="text-xs text-slate-400">Started {proj.dateStart}</span>}
                      {proj.dateEnd && <span className="text-xs text-slate-400">Due {proj.dateEnd}</span>}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  {proj.milestoneCount > 0 && (
                    <div className="text-right">
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-slate-100 rounded-full h-1.5">
                          <div className="h-1.5 rounded-full bg-blue-500 transition-all duration-500"
                            style={{ width: `${proj.milestoneProgress}%` }} />
                        </div>
                        <span className="text-xs text-slate-500">{proj.milestoneReached}/{proj.milestoneCount}</span>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-0.5">milestones</p>
                    </div>
                  )}
                  <span className={`text-slate-400 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}>
                    ▾
                  </span>
                </div>
              </div>
            </div>

            {isExpanded && (
              <div className="px-5 pb-5 border-t border-slate-100 pt-4 animate-in slide-in-from-top-2 duration-200"
                onClick={e => e.stopPropagation()}>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                  <MiniStat label="Tasks" value={proj.taskCount} />
                  <MiniStat label="Milestones" value={`${proj.milestoneReached}/${proj.milestoneCount}`} />
                  <MiniStat label="Progress" value={`${Math.round(proj.milestoneProgress)}%`} />
                  <MiniStat label="Next Milestone" value={proj.nextMilestone || "—"} isText />
                </div>
                {projMilestones.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold text-slate-500 mb-2">Upcoming Milestones</p>
                    <div className="space-y-1.5">
                      {projMilestones.map(m => (
                        <div key={m.id} className="flex items-center gap-2 py-1.5 px-2 bg-slate-50 rounded-lg border border-slate-100">
                          <span className={`w-1.5 h-1.5 rounded-full ${m.isDeadlineExceeded ? "bg-red-500" : "bg-blue-500"}`} />
                          <span className="text-xs text-slate-600 flex-1 truncate">{m.name}</span>
                          {m.deadline && <span className="text-xs text-slate-400">{m.deadline}</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {proj.isMilestoneExceeded && (
                  <div className="mt-3 p-2.5 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-xs text-red-600 font-medium">⚠ This project has exceeded milestone deadline(s)</p>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
      {(projects || []).length === 0 && (
        <p className="text-sm text-slate-400 text-center py-12">No projects found</p>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════
   SHARED COMPONENTS
   ═══════════════════════════════════════ */

function Card({ title, icon, badge, badgeColor, children, className }: {
  title?: string; icon?: string; badge?: string; badgeColor?: string;
  children: React.ReactNode; className?: string;
}) {
  const badgeColors: Record<string, string> = {
    red: "bg-red-50 text-red-600 border-red-200",
    green: "bg-emerald-50 text-emerald-600 border-emerald-200",
    default: "bg-slate-100 text-slate-500 border-slate-200",
  };
  const bc = badgeColors[badgeColor || "default"] || badgeColors.default;

  return (
    <div className={`bg-white border border-slate-200 rounded-2xl shadow-sm ${className || ""}`}>
      {title && (
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100">
          <div className="flex items-center gap-2">
            {icon && <span className="text-sm">{icon}</span>}
            <h3 className="text-sm font-semibold text-slate-700">{title}</h3>
          </div>
          {badge && (
            <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${bc}`}>{badge}</span>
          )}
        </div>
      )}
      <div className="p-5">{children}</div>
    </div>
  );
}

function KPICard({ value, label, gradient, href }: { value: number; label: string; gradient: string; href?: string }) {
  const inner = (
    <div className={`group relative overflow-hidden rounded-2xl p-4 bg-gradient-to-br ${gradient} transition-all duration-300 hover:scale-[1.03] hover:shadow-lg cursor-pointer`}>
      <div className="relative">
        <p className="text-3xl font-bold text-white">{value}</p>
        <p className="text-xs text-white/80 mt-1 font-medium">{label}</p>
      </div>
      <div className="absolute -bottom-4 -right-4 w-16 h-16 rounded-full bg-white/10" />
      <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full bg-white/5" />
    </div>
  );
  return href ? <Link href={href}>{inner}</Link> : inner;
}

function DeliveryRing({ score }: { score: number }) {
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 90 ? "#10b981" : score >= 70 ? "#f59e0b" : "#ef4444";

  return (
    <div className="relative w-28 h-28">
      <svg className="w-28 h-28 -rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r={radius} stroke="#e2e8f0" strokeWidth="8" fill="none" />
        <circle cx="50" cy="50" r={radius} stroke={color} strokeWidth="8" fill="none"
          strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset}
          className="transition-all duration-1000 ease-out" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-slate-800">{score}%</span>
        <span className="text-[10px] text-slate-400 font-medium">Delivery Health</span>
      </div>
    </div>
  );
}

function StatMini({ value, label, color }: { value: number; label: string; color: string }) {
  return (
    <div>
      <p className={`text-lg font-bold ${color}`}>{value}</p>
      <p className="text-[10px] text-slate-400">{label}</p>
    </div>
  );
}

function Avatar({ name, size, gradient }: { name: string; size?: "sm"; gradient: string }) {
  const initials = name.split(" ").map(w => w[0]).slice(0, 2).join("");
  const sz = size === "sm" ? "w-6 h-6 text-[9px]" : "w-9 h-9 text-xs";
  return (
    <div className={`${sz} rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-white font-bold shadow-sm`}>
      {initials}
    </div>
  );
}

function TeamRoleCard({ title, icon, members, gradient }: {
  title: string; icon: string; members: TeamMemberActivity[]; gradient: string;
}) {
  const totalActive = members.reduce((s, m) => s + m.activeTasks, 0);
  const totalInProgress = members.reduce((s, m) => s + m.inProgressTasks, 0);
  const totalOverdue = members.reduce((s, m) => s + m.overdueTasks, 0);

  return (
    <Card title={title} icon={icon} badge={`${members.length} members`}>
      <div className="flex gap-4 mb-4 text-xs">
        <span className="text-slate-400"><strong className="text-slate-700">{totalActive}</strong> active</span>
        <span className="text-slate-400"><strong className="text-blue-600">{totalInProgress}</strong> in progress</span>
        {totalOverdue > 0 && <span className="text-slate-400"><strong className="text-red-500">{totalOverdue}</strong> overdue</span>}
      </div>
      {members.length > 0 ? (
        <div className="space-y-1">
          {members.map(m => (
            <Link key={m.id} href="/team"
              className="flex items-center gap-3 p-2.5 hover:bg-blue-50/50 rounded-xl transition-all duration-200 group">
              <Avatar name={m.name} gradient={gradient} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-700 group-hover:text-slate-900 truncate transition-colors">{m.name}</p>
                <p className="text-[10px] text-slate-400">{m.jobTitle || title.replace(" Team", "").replace("Leadership & ", "")}</p>
                {m.currentWork.length > 0 && (
                  <p className="text-[10px] text-blue-600 truncate mt-0.5">
                    Working on: {m.currentWork[0].name}
                  </p>
                )}
              </div>
              <div className="flex gap-3 text-center">
                <div>
                  <p className="text-sm font-bold text-slate-700">{m.activeTasks}</p>
                  <p className="text-[9px] text-slate-400">active</p>
                </div>
                <div>
                  <p className="text-sm font-bold text-blue-600">{m.inProgressTasks}</p>
                  <p className="text-[9px] text-slate-400">doing</p>
                </div>
                {m.overdueTasks > 0 && (
                  <div>
                    <p className="text-sm font-bold text-red-500">{m.overdueTasks}</p>
                    <p className="text-[9px] text-slate-400">late</p>
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-400 text-center py-4">No team members in this role</p>
      )}
    </Card>
  );
}

function InsightRow({ insight }: { insight: AIInsight }) {
  const config: Record<string, { icon: string; border: string; bg: string; text: string }> = {
    critical: { icon: "🔴", border: "border-red-200", bg: "bg-red-50", text: "text-red-700" },
    warning: { icon: "🟡", border: "border-amber-200", bg: "bg-amber-50", text: "text-amber-700" },
    info: { icon: "🔵", border: "border-blue-200", bg: "bg-blue-50", text: "text-blue-700" },
    success: { icon: "🟢", border: "border-emerald-200", bg: "bg-emerald-50", text: "text-emerald-700" },
  };
  const c = config[insight.type] || config.info;

  return (
    <div className={`p-3.5 rounded-xl border ${c.border} ${c.bg} transition-all duration-200 hover:shadow-sm`}>
      <div className="flex items-start gap-3">
        <span className="text-sm mt-0.5">{c.icon}</span>
        <div>
          <p className={`text-sm font-semibold ${c.text}`}>{insight.title}</p>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">{insight.description}</p>
        </div>
      </div>
    </div>
  );
}

function AlertRow({ label, value, color, href }: { label: string; value: number; color: string; href?: string }) {
  const inner = (
    <div className="flex justify-between items-center py-2.5 px-2 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer group">
      <span className="text-sm text-slate-500 group-hover:text-slate-700 transition-colors">{label}</span>
      <span className={`text-sm font-bold ${color}`}>{value}</span>
    </div>
  );
  return href ? <Link href={href}>{inner}</Link> : inner;
}

function MiniStat({ label, value, isText }: { label: string; value: string | number; isText?: boolean }) {
  return (
    <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
      <p className="text-[10px] text-slate-400 font-medium mb-1">{label}</p>
      <p className={`${isText ? "text-xs" : "text-lg font-bold"} text-slate-700 truncate`}>{value}</p>
    </div>
  );
}
