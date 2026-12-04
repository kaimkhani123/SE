"use client";

import { useEffect, useState } from "react";
import KPICard from "@/components/ui/kpi-card";
import Card from "@/components/ui/card";
import StatusBadge from "@/components/ui/status-badge";

interface DashboardData {
  kpis: { activeProjects: number; totalTasks: number; overdueTasks: number };
  recentProjects: { id: number; name: string; task_count: number; partner_id: [number, string] | false }[];
  recentTasks: { id: number; name: string; project_id: [number, string] | false; date_deadline: string | false; priority: string; stage_id: [number, string] | false }[];
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/odoo/dashboard")
      .then((r) => r.json())
      .then((json) => {
        if (json.success) setData(json.data);
        else setError(json.error || "Failed to load");
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const kpis = data?.kpis;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Abdullah&apos;s Workspace</h1>
        <p className="text-sm text-gray-500 mt-1">Welcome back. Here&apos;s your project overview.</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700">{error}</div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="Active Projects" value={loading ? "..." : kpis?.activeProjects ?? 0} color="blue" />
        <KPICard title="Total Tasks" value={loading ? "..." : kpis?.totalTasks ?? 0} color="amber" />
        <KPICard title="Overdue Tasks" value={loading ? "..." : kpis?.overdueTasks ?? 0} color="red" />
        <KPICard title="Pending Approvals" value={0} color="purple" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Recent Projects" action={<a href="/projects" className="text-xs text-blue-600 hover:underline">View all</a>}>
          {loading ? (
            <div className="text-sm text-gray-400 py-4 text-center">Loading from Odoo...</div>
          ) : data?.recentProjects.length ? (
            <div className="space-y-3">
              {data.recentProjects.map((p) => (
                <div key={p.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{p.name}</p>
                    {p.partner_id && <p className="text-xs text-gray-500">{p.partner_id[1]}</p>}
                  </div>
                  <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded">{p.task_count} tasks</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-sm text-gray-400 py-4 text-center">No projects found in Odoo.</div>
          )}
        </Card>

        <Card title="Recent Tasks" action={<a href="/tasks" className="text-xs text-blue-600 hover:underline">View all</a>}>
          {loading ? (
            <div className="text-sm text-gray-400 py-4 text-center">Loading from Odoo...</div>
          ) : data?.recentTasks.length ? (
            <div className="space-y-3">
              {data.recentTasks.map((t) => (
                <div key={t.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.project_id ? t.project_id[1] : "No project"}</p>
                  </div>
                  <div className="flex items-center gap-2 ml-2">
                    {t.date_deadline && <span className="text-xs text-gray-400">{t.date_deadline}</span>}
                    {t.stage_id && <StatusBadge status={t.stage_id[1]} />}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-sm text-gray-400 py-4 text-center">No tasks found.</div>
          )}
        </Card>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card title="Integrations">
          <div className="space-y-3">
            <IntegrationRow name="Odoo" status="Connected" connected />
            <IntegrationRow name="Database" status="Via Odoo" connected />
            <IntegrationRow name="Gmail" status="Not Configured" connected={false} />
          </div>
        </Card>

        <Card title="Recent Activity">
          <div className="text-sm text-gray-400 py-4 text-center">
            Activity is tracked via Odoo.
          </div>
        </Card>

        <Card title="AI Insights">
          <div className="text-sm text-gray-400 py-4 text-center">
            Add ANTHROPIC_API_KEY to enable AI insights.
          </div>
        </Card>
      </div>
    </div>
  );
}

function IntegrationRow({ name, status, connected }: { name: string; status: string; connected: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-gray-700">{name}</span>
      <span className={`text-xs px-2 py-0.5 rounded ${connected ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-500"}`}>
        {status}
      </span>
    </div>
  );
}
