"use client";

import { useEffect, useState } from "react";

interface DashboardData {
  kpis: {
    totalProjects: number;
    inProgress: number;
    supportProjects: number;
    implementationProjects: number;
    atRiskProjects: number;
  };
  pipeline: { name: string; count: number }[];
  alerts: { overdue: number; priority1: number; deadlines7d: number };
  completedYesterday: number;
  completedToday: number;
}

export default function PMAnalyticsPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/odoo/dashboard")
      .then((r) => r.json())
      .then((json) => { if (json.success) setData(json.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-5">
        <h1 className="text-2xl font-bold text-gray-900">PM Analytics</h1>
        <div className="flex items-center justify-center py-20">
          <div className="inline-block w-7 h-7 border-3 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  if (!data) return null;

  const totalActive = data.pipeline.reduce((s, p) => s + p.count, 0);
  const deliveryScore = data.kpis.totalProjects > 0
    ? Math.round(((data.kpis.totalProjects - data.kpis.atRiskProjects) / data.kpis.totalProjects) * 100)
    : 100;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">PM Analytics</h1>
        <p className="text-sm text-gray-500 mt-1">Project management performance overview</p>
      </div>

      {/* Scores */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <ScoreCard label="Delivery Score" value={deliveryScore} suffix="%" color={deliveryScore >= 90 ? "green" : deliveryScore >= 70 ? "amber" : "red"} />
        <ScoreCard label="Active Tasks" value={totalActive} color="blue" />
        <ScoreCard label="Task Throughput" value={data.completedYesterday + data.completedToday} suffix="/day avg" color="purple" />
      </div>

      {/* Project breakdown */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Project Portfolio Breakdown</h3>
        <div className="space-y-3">
          <BarRow label="Implementation" value={data.kpis.implementationProjects} max={data.kpis.totalProjects} color="bg-blue-500" />
          <BarRow label="Support" value={data.kpis.supportProjects} max={data.kpis.totalProjects} color="bg-green-500" />
          <BarRow label="Other" value={data.kpis.totalProjects - data.kpis.implementationProjects - data.kpis.supportProjects} max={data.kpis.totalProjects} color="bg-gray-400" />
        </div>
      </div>

      {/* Task distribution */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Task Distribution by Stage</h3>
        <div className="space-y-3">
          {data.pipeline.map((s) => (
            <BarRow key={s.name} label={s.name} value={s.count} max={totalActive} color="bg-blue-400" />
          ))}
        </div>
      </div>

      {/* Health indicators */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <HealthCard label="Overdue" value={data.alerts.overdue} status={data.alerts.overdue === 0 ? "good" : data.alerts.overdue < 5 ? "warn" : "bad"} />
        <HealthCard label="P1 Tasks" value={data.alerts.priority1} status={data.alerts.priority1 === 0 ? "good" : "warn"} />
        <HealthCard label="Deadlines (7d)" value={data.alerts.deadlines7d} status={data.alerts.deadlines7d < 10 ? "good" : "warn"} />
      </div>
    </div>
  );
}

function ScoreCard({ label, value, suffix, color }: { label: string; value: number; suffix?: string; color: string }) {
  const colors: Record<string, string> = {
    green: "text-green-700 bg-green-50 border-green-200",
    amber: "text-amber-700 bg-amber-50 border-amber-200",
    red: "text-red-700 bg-red-50 border-red-200",
    blue: "text-blue-700 bg-blue-50 border-blue-200",
    purple: "text-purple-700 bg-purple-50 border-purple-200",
  };
  return (
    <div className={`rounded-xl border p-5 ${colors[color]}`}>
      <p className="text-xs text-gray-600 mb-1">{label}</p>
      <p className={`text-3xl font-bold ${colors[color]?.split(" ")[0]}`}>{value}{suffix || ""}</p>
    </div>
  );
}

function BarRow({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs text-gray-600 w-32 text-right">{label}</span>
      <div className="flex-1 bg-gray-100 rounded-full h-2">
        <div className={`h-2 rounded-full ${color}`} style={{ width: `${Math.max(pct, 1)}%` }} />
      </div>
      <span className="text-xs font-medium text-gray-700 w-10">{value}</span>
    </div>
  );
}

function HealthCard({ label, value, status }: { label: string; value: number; status: "good" | "warn" | "bad" }) {
  const styles = {
    good: "bg-green-50 border-green-200 text-green-700",
    warn: "bg-amber-50 border-amber-200 text-amber-700",
    bad: "bg-red-50 border-red-200 text-red-700",
  };
  const icons = { good: "✅", warn: "⚠", bad: "🔴" };
  return (
    <div className={`rounded-xl border p-4 ${styles[status]}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-600">{label}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
        <span className="text-2xl">{icons[status]}</span>
      </div>
    </div>
  );
}
