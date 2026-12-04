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

export default function OverduePage() {
  const [tasks, setTasks] = useState<OverdueTask[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/odoo/overdue")
      .then((r) => r.json())
      .then((json) => { if (json.success) setTasks(json.data.tasks); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const grouped = tasks.reduce<Record<string, OverdueTask[]>>((acc, t) => {
    (acc[t.projectName] = acc[t.projectName] || []).push(t);
    return acc;
  }, {});

  const sortedProjects = Object.entries(grouped).sort((a, b) => b[1].length - a[1].length);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Overdue Tasks</h1>
          <p className="text-sm text-gray-500 mt-1">
            {loading ? "Loading..." : `${tasks.length} tasks past deadline across ${sortedProjects.length} projects`}
          </p>
        </div>
        <span className="text-xs bg-red-100 text-red-700 px-3 py-1 rounded-full font-medium">
          {tasks.length} overdue
        </span>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : tasks.length === 0 ? (
        <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
          <p className="text-green-700 font-medium">No overdue tasks!</p>
          <p className="text-sm text-green-600 mt-1">All tasks are on track.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {sortedProjects.map(([project, projectTasks]) => (
            <div key={project} className="bg-white rounded-xl border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <span className="text-red-500">⚠</span>
                  <span className="text-sm font-semibold text-gray-900">{project}</span>
                </div>
                <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full">
                  {projectTasks.length} overdue
                </span>
              </div>
              <div className="divide-y divide-gray-50">
                {projectTasks.map((task) => (
                  <div key={task.id} className="px-5 py-3 flex items-center gap-4">
                    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${task.priority === "1" ? "bg-red-500" : "bg-amber-400"}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900 truncate">{task.name}</p>
                      <p className="text-xs text-gray-400">{task.stageName}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-xs text-red-600 font-medium">{task.daysOverdue}d overdue</p>
                      <p className="text-[11px] text-gray-400">{task.deadline}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="inline-block w-7 h-7 border-3 border-blue-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );
}
