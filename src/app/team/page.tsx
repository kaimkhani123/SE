"use client";

import { useEffect, useState } from "react";

interface TeamMember {
  id: number;
  name: string;
  jobTitle: string;
  taskCount: number;
  overdueTasks: number;
  inProgressTasks: number;
}

export default function TeamPage() {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/odoo/team")
      .then((r) => r.json())
      .then((json) => { if (json.success) setTeam(json.data.team); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const totalTasks = team.reduce((s, m) => s + m.taskCount, 0);
  const totalOverdue = team.reduce((s, m) => s + m.overdueTasks, 0);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Team</h1>
        <p className="text-sm text-gray-500 mt-1">
          {loading ? "Loading..." : `${team.length} members | ${totalTasks} active tasks | ${totalOverdue} overdue`}
        </p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="inline-block w-7 h-7 border-3 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {team.map((member) => {
            const utilization = member.taskCount > 0 ? Math.min(Math.round((member.inProgressTasks / Math.max(member.taskCount, 1)) * 100), 100) : 0;
            return (
              <div key={member.id} className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-sm">
                    {member.name.split(" ").map(w => w[0]).slice(0, 2).join("")}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-gray-900">{member.name}</h3>
                    <p className="text-xs text-gray-400">{member.jobTitle || "Team Member"}</p>
                    <div className="mt-3 grid grid-cols-3 gap-3">
                      <div>
                        <p className="text-lg font-bold text-blue-600">{member.taskCount}</p>
                        <p className="text-[10px] text-gray-400">Active</p>
                      </div>
                      <div>
                        <p className="text-lg font-bold text-purple-600">{member.inProgressTasks}</p>
                        <p className="text-[10px] text-gray-400">In Progress</p>
                      </div>
                      <div>
                        <p className={`text-lg font-bold ${member.overdueTasks > 0 ? "text-red-600" : "text-green-600"}`}>
                          {member.overdueTasks}
                        </p>
                        <p className="text-[10px] text-gray-400">Overdue</p>
                      </div>
                    </div>
                    <div className="mt-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] text-gray-400">Workload</span>
                        <span className="text-[10px] text-gray-500">{member.taskCount} tasks</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-1.5">
                        <div
                          className={`h-1.5 rounded-full ${member.overdueTasks > 0 ? "bg-red-500" : "bg-blue-500"}`}
                          style={{ width: `${Math.min(member.taskCount * 3, 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
