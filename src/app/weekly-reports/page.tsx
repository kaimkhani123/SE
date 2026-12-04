"use client";

import { useEffect, useState } from "react";

interface WeeklyData {
  completedThisWeek: number;
  completedLastWeek: number;
  newThisWeek: number;
  overdueCount: number;
}

export default function WeeklyReportsPage() {
  const [data, setData] = useState<WeeklyData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/odoo/weekly")
      .then((r) => r.json())
      .then((json) => { if (json.success) setData(json.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const weekChange = data && data.completedLastWeek > 0
    ? Math.round(((data.completedThisWeek - data.completedLastWeek) / data.completedLastWeek) * 100)
    : 0;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Weekly Reports</h1>
        <p className="text-sm text-gray-500 mt-1">Performance metrics for the current week</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="inline-block w-7 h-7 border-3 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : data ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              label="Completed This Week"
              value={data.completedThisWeek}
              color="text-green-700"
              bg="bg-green-50 border-green-200"
              icon="✅"
              sub={weekChange !== 0 ? `${weekChange > 0 ? "+" : ""}${weekChange}% vs last week` : undefined}
              subColor={weekChange >= 0 ? "text-green-500" : "text-red-500"}
            />
            <MetricCard
              label="Completed Last Week"
              value={data.completedLastWeek}
              color="text-blue-700"
              bg="bg-blue-50 border-blue-200"
              icon="📊"
            />
            <MetricCard
              label="New Tasks This Week"
              value={data.newThisWeek}
              color="text-purple-700"
              bg="bg-purple-50 border-purple-200"
              icon="📋"
            />
            <MetricCard
              label="Currently Overdue"
              value={data.overdueCount}
              color={data.overdueCount > 0 ? "text-red-700" : "text-green-700"}
              bg={data.overdueCount > 0 ? "bg-red-50 border-red-200" : "bg-green-50 border-green-200"}
              icon={data.overdueCount > 0 ? "⚠" : "✅"}
            />
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Week-over-Week Velocity</h3>
            <div className="flex items-end gap-4 h-32">
              <VelocityBar label="Last Week" value={data.completedLastWeek} max={Math.max(data.completedThisWeek, data.completedLastWeek, 1)} color="bg-gray-300" />
              <VelocityBar label="This Week" value={data.completedThisWeek} max={Math.max(data.completedThisWeek, data.completedLastWeek, 1)} color="bg-blue-500" />
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Summary</h3>
            <div className="text-sm text-gray-600 space-y-2">
              <p>The team completed <strong>{data.completedThisWeek}</strong> tasks this week
                {weekChange !== 0 && (
                  <span className={weekChange > 0 ? "text-green-600" : "text-red-600"}>
                    {" "}({weekChange > 0 ? "+" : ""}{weekChange}% compared to last week)
                  </span>
                )}.
              </p>
              <p><strong>{data.newThisWeek}</strong> new tasks were created this week.</p>
              {data.overdueCount > 0 && (
                <p className="text-red-600">
                  <strong>{data.overdueCount}</strong> tasks are currently overdue and need attention.
                </p>
              )}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}

function MetricCard({ label, value, color, bg, icon, sub, subColor }: {
  label: string; value: number; color: string; bg: string; icon: string; sub?: string; subColor?: string;
}) {
  return (
    <div className={`rounded-xl border p-5 ${bg}`}>
      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg">{icon}</span>
        <span className="text-xs text-gray-600">{label}</span>
      </div>
      <p className={`text-3xl font-bold ${color}`}>{value}</p>
      {sub && <p className={`text-xs mt-1 ${subColor || "text-gray-500"}`}>{sub}</p>}
    </div>
  );
}

function VelocityBar({ label, value, max, color }: {
  label: string; value: number; max: number; color: string;
}) {
  const height = max > 0 ? Math.max((value / max) * 100, 8) : 8;
  return (
    <div className="flex-1 flex flex-col items-center gap-2">
      <div className="w-full flex items-end justify-center h-24">
        <div className={`w-16 rounded-t-lg ${color} transition-all`} style={{ height: `${height}%` }} />
      </div>
      <span className="text-xs font-bold text-gray-900">{value}</span>
      <span className="text-[10px] text-gray-500">{label}</span>
    </div>
  );
}
