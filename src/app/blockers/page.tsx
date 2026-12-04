"use client";

import { useEffect, useState } from "react";

interface OverdueTask {
  id: number;
  name: string;
  projectName: string;
  deadline: string;
  priority: string;
  stageName: string;
  daysOverdue: number;
}

export default function BlockersPage() {
  const [tasks, setTasks] = useState<OverdueTask[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/odoo/overdue")
      .then((r) => r.json())
      .then((json) => { if (json.success) setTasks(json.data.tasks); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const critical = tasks.filter((t) => t.daysOverdue > 7 || t.priority === "1");
  const warning = tasks.filter((t) => t.daysOverdue <= 7 && t.priority !== "1");

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Blockers</h1>
        <p className="text-sm text-gray-500 mt-1">Tasks that are overdue or stuck and blocking progress</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="inline-block w-7 h-7 border-3 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : tasks.length === 0 ? (
        <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
          <span className="text-4xl">🎉</span>
          <p className="text-green-700 font-medium mt-2">No blockers!</p>
          <p className="text-sm text-green-600 mt-1">All tasks are progressing as expected.</p>
        </div>
      ) : (
        <>
          {critical.length > 0 && (
            <div>
              <h2 className="text-sm font-semibold text-red-700 mb-3 flex items-center gap-2">
                <span>🔴</span> Critical ({critical.length})
              </h2>
              <div className="space-y-2">
                {critical.map((t) => <BlockerCard key={t.id} task={t} critical />)}
              </div>
            </div>
          )}
          {warning.length > 0 && (
            <div>
              <h2 className="text-sm font-semibold text-amber-700 mb-3 flex items-center gap-2">
                <span>🟡</span> Warning ({warning.length})
              </h2>
              <div className="space-y-2">
                {warning.map((t) => <BlockerCard key={t.id} task={t} />)}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function BlockerCard({ task, critical }: { task: OverdueTask; critical?: boolean }) {
  return (
    <div className={`bg-white rounded-xl border shadow-sm p-4 flex items-center gap-4 ${critical ? "border-red-200" : "border-amber-200"}`}>
      <span className={`w-3 h-3 rounded-full flex-shrink-0 ${critical ? "bg-red-500" : "bg-amber-400"}`} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate">{task.name}</p>
        <p className="text-xs text-gray-400">{task.projectName} &middot; {task.stageName}</p>
      </div>
      <div className="text-right flex-shrink-0">
        <p className={`text-sm font-bold ${critical ? "text-red-600" : "text-amber-600"}`}>{task.daysOverdue}d</p>
        <p className="text-[10px] text-gray-400">overdue</p>
      </div>
    </div>
  );
}
