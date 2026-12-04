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

interface SprintStage {
  name: string;
  count: number;
  tasks: TaskBrief[];
}

interface SprintData {
  stages: SprintStage[];
  totalActive: number;
  velocity: number;
}

const STAGE_COLORS: Record<string, string> = {
  New: "border-l-slate-400",
  Planning: "border-l-blue-500",
  Backlog: "border-l-gray-500",
  "In Progress": "border-l-blue-600",
  "PM Review": "border-l-orange-400",
  UAT: "border-l-orange-500",
  Deployment: "border-l-emerald-500",
  "Post Deployment QA": "border-l-teal-500",
};

export default function SprintManagerPage() {
  const [data, setData] = useState<SprintData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/odoo/sprint")
      .then((r) => r.json())
      .then((json) => { if (json.success) setData(json.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Sprint Manager</h1>
          <p className="text-sm text-gray-500 mt-1">
            {data ? `${data.totalActive} active tasks | ${data.velocity} completed this week` : "Loading..."}
          </p>
        </div>
        {data && (
          <div className="flex gap-3">
            <div className="bg-blue-50 border border-blue-200 rounded-lg px-4 py-2 text-center">
              <p className="text-xl font-bold text-blue-700">{data.totalActive}</p>
              <p className="text-[10px] text-blue-500">Active</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg px-4 py-2 text-center">
              <p className="text-xl font-bold text-green-700">{data.velocity}</p>
              <p className="text-[10px] text-green-500">Done/Week</p>
            </div>
          </div>
        )}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="inline-block w-7 h-7 border-3 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : data ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.stages.map((stage) => (
            <div key={stage.name} className={`bg-white rounded-xl border border-gray-200 border-l-4 ${STAGE_COLORS[stage.name] || "border-l-gray-400"} shadow-sm`}>
              <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-900">{stage.name}</span>
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-medium">{stage.count}</span>
              </div>
              <div className="p-3 space-y-2 max-h-64 overflow-y-auto">
                {stage.tasks.length > 0 ? (
                  stage.tasks.map((task) => (
                    <div key={task.id} className="bg-gray-50 rounded-lg p-2.5">
                      <p className="text-xs text-gray-900 leading-snug line-clamp-2">{task.name}</p>
                      <p className="text-[10px] text-gray-400 mt-1 truncate">{task.projectName}</p>
                      {task.deadline && (
                        <p className="text-[10px] text-gray-400 mt-0.5">{task.deadline}</p>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-gray-400 text-center py-3">No tasks</p>
                )}
                {stage.count > stage.tasks.length && (
                  <p className="text-[10px] text-gray-400 text-center">+{stage.count - stage.tasks.length} more</p>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
