"use client";

import { useEffect, useState } from "react";

interface SprintStage { name: string; count: number; }

export default function SprintPlanningPage() {
  const [stages, setStages] = useState<SprintStage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/odoo/sprint")
      .then((r) => r.json())
      .then((json) => { if (json.success) setStages(json.data.stages); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const backlogCount = stages.find(s => s.name === "Backlog")?.count || 0;
  const planningCount = stages.find(s => s.name === "Planning")?.count || 0;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Sprint Planning</h1>
        <p className="text-sm text-gray-500 mt-1">Plan upcoming sprints from your Odoo backlog</p>
      </div>
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="inline-block w-7 h-7 border-3 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stages.map(s => (
              <div key={s.name} className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 text-center">
                <p className="text-2xl font-bold text-gray-900">{s.count}</p>
                <p className="text-xs text-gray-500 mt-1">{s.name}</p>
              </div>
            ))}
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
            <p className="text-sm text-blue-700">
              <strong>{backlogCount}</strong> tasks in Backlog and <strong>{planningCount}</strong> in Planning are ready for sprint allocation.
              Use the AI Agent PM to auto-plan sprints based on team capacity and priorities.
            </p>
          </div>
        </>
      )}
    </div>
  );
}
