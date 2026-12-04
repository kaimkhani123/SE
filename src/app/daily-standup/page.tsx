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

export default function DailyStandupPage() {
  const [data, setData] = useState<StandupData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/odoo/standup")
      .then((r) => r.json())
      .then((json) => { if (json.success) setData(json.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Daily Stand-up</h1>
        <p className="text-sm text-gray-500 mt-1">{today}</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="inline-block w-7 h-7 border-3 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : data ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <StandupSection
            title="Completed Yesterday"
            icon="✅"
            color="green"
            tasks={data.completedYesterday}
            emptyText="No completions yesterday"
          />
          <StandupSection
            title="In Progress Today"
            icon="🔵"
            color="blue"
            tasks={data.inProgressToday}
            emptyText="No tasks in progress"
          />
          <StandupSection
            title="Upcoming Deadlines (3 days)"
            icon="⏰"
            color="amber"
            tasks={data.upcomingDeadlines}
            emptyText="No upcoming deadlines"
          />
          <StandupSection
            title="Blockers & Overdue"
            icon="🔴"
            color="red"
            tasks={data.blockers}
            emptyText="No blockers"
          />
        </div>
      ) : null}
    </div>
  );
}

function StandupSection({ title, icon, color, tasks, emptyText }: {
  title: string; icon: string; color: string; tasks: TaskBrief[]; emptyText: string;
}) {
  const bgColors: Record<string, string> = {
    green: "bg-green-50 border-green-200",
    blue: "bg-blue-50 border-blue-200",
    amber: "bg-amber-50 border-amber-200",
    red: "bg-red-50 border-red-200",
  };
  const countColors: Record<string, string> = {
    green: "bg-green-100 text-green-700",
    blue: "bg-blue-100 text-blue-700",
    amber: "bg-amber-100 text-amber-700",
    red: "bg-red-100 text-red-700",
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
      <div className={`flex items-center justify-between px-5 py-3 border-b ${bgColors[color] || "border-gray-100"}`}>
        <div className="flex items-center gap-2">
          <span>{icon}</span>
          <span className="text-sm font-semibold text-gray-900">{title}</span>
        </div>
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${countColors[color]}`}>
          {tasks.length}
        </span>
      </div>
      <div className="px-5 py-3 max-h-72 overflow-y-auto">
        {tasks.length > 0 ? (
          <div className="space-y-2">
            {tasks.map((task) => (
              <div key={task.id} className="flex items-center gap-3 py-1.5 border-b border-gray-50 last:border-0">
                <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${task.priority === "1" ? "bg-red-500" : "bg-gray-300"}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900 truncate">{task.name}</p>
                  <p className="text-xs text-gray-400">{task.projectName}</p>
                </div>
                {task.deadline && (
                  <span className="text-[11px] text-gray-400 flex-shrink-0">{task.deadline}</span>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-400 text-center py-4">{emptyText}</p>
        )}
      </div>
    </div>
  );
}
