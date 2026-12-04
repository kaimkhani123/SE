"use client";

import { useEffect, useState } from "react";

interface TaskBrief {
  id: number;
  name: string;
  projectName: string;
  stageName: string;
  priority: string;
  deadline: string | null;
}

interface StandupData {
  completedYesterday: TaskBrief[];
  inProgressToday: TaskBrief[];
  upcomingDeadlines: TaskBrief[];
  blockers: TaskBrief[];
}

export default function StandupReportPage() {
  const [data, setData] = useState<StandupData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/odoo/standup")
      .then((r) => r.json())
      .then((json) => { if (json.success) setData(json.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Standup Report</h1>
        <p className="text-sm text-gray-500 mt-1">{today} &mdash; Generated from Odoo data</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="inline-block w-7 h-7 border-3 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : data ? (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 max-w-3xl">
          <div className="space-y-5 text-sm text-gray-700">
            <ReportSection title="What was completed yesterday" items={data.completedYesterday} />
            <ReportSection title="What is in progress today" items={data.inProgressToday} />
            <ReportSection title="Upcoming deadlines (next 3 days)" items={data.upcomingDeadlines} />
            {data.blockers.length > 0 && (
              <div>
                <h3 className="font-semibold text-red-700 mb-2">Blockers / Overdue ({data.blockers.length})</h3>
                <ul className="space-y-1">
                  {data.blockers.map((t) => (
                    <li key={t.id} className="flex items-start gap-2 text-red-600">
                      <span className="mt-1.5">●</span>
                      <span>{t.name} <span className="text-gray-400">({t.projectName})</span></span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function ReportSection({ title, items }: { title: string; items: TaskBrief[] }) {
  return (
    <div>
      <h3 className="font-semibold text-gray-900 mb-2">{title} ({items.length})</h3>
      {items.length > 0 ? (
        <ul className="space-y-1">
          {items.map((t) => (
            <li key={t.id} className="flex items-start gap-2">
              <span className="text-green-500 mt-1.5">●</span>
              <span>{t.name} <span className="text-gray-400">({t.projectName})</span></span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-400 italic">None</p>
      )}
    </div>
  );
}
