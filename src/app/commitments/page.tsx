"use client";

import { useEffect, useState } from "react";

interface TaskBrief { id: number; name: string; projectName: string; deadline: string | null; }

export default function CommitmentsPage() {
  const [tasks, setTasks] = useState<TaskBrief[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/odoo/standup")
      .then((r) => r.json())
      .then((json) => { if (json.success) setTasks(json.data.upcomingDeadlines || []); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Commitments</h1>
        <p className="text-sm text-gray-500 mt-1">Tasks with upcoming deadlines &mdash; your team&apos;s commitments</p>
      </div>
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="inline-block w-7 h-7 border-3 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : tasks.length > 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm divide-y divide-gray-50">
          {tasks.map((t) => (
            <div key={t.id} className="px-5 py-3 flex items-center gap-4">
              <span className="text-amber-400">⏰</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-900 truncate">{t.name}</p>
                <p className="text-xs text-gray-400">{t.projectName}</p>
              </div>
              {t.deadline && <span className="text-xs text-amber-600 font-medium">{t.deadline}</span>}
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
          <p className="text-green-700 font-medium">No upcoming commitments in the next 3 days.</p>
        </div>
      )}
    </div>
  );
}
