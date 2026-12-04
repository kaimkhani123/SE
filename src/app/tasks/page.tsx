"use client";

import { useEffect, useState } from "react";
import Card from "@/components/ui/card";

interface OdooTask {
  id: number;
  name: string;
  project_id: [number, string] | false;
  stage_id: [number, string] | false;
  priority: string;
  date_deadline: string | false;
}

const PRIORITY_COLORS: Record<string, string> = {
  "0": "bg-gray-100 text-gray-600",
  "1": "bg-amber-50 text-amber-700",
  "2": "bg-red-50 text-red-700",
};

const PRIORITY_LABELS: Record<string, string> = {
  "0": "Normal",
  "1": "Important",
  "2": "Urgent",
};

export default function TasksPage() {
  const [tasks, setTasks] = useState<OdooTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/odoo/tasks?limit=50")
      .then((r) => r.json())
      .then((json) => {
        if (json.success) setTasks(json.data);
        else setError(json.error || "Failed to load tasks");
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const isOverdue = (t: OdooTask) =>
    t.date_deadline && t.date_deadline < new Date().toISOString().split("T")[0];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tasks</h1>
          <p className="text-sm text-gray-500 mt-1">
            {loading ? "Loading from Odoo..." : `${tasks.length} recent tasks from Odoo`}
          </p>
        </div>
        <span className="px-3 py-1.5 bg-green-50 text-green-700 text-xs rounded-lg">Synced with Odoo</span>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700">{error}</div>
      )}

      {loading ? (
        <Card>
          <div className="text-center py-12 text-gray-400">Loading tasks from Odoo...</div>
        </Card>
      ) : tasks.length === 0 ? (
        <Card>
          <div className="text-center py-12 text-gray-400">No tasks found in Odoo.</div>
        </Card>
      ) : (
        <div className="space-y-2">
          {tasks.map((task) => (
            <Card key={task.id}>
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded font-mono">#{task.id}</span>
                    <h3 className="text-sm font-medium text-gray-900 truncate">{task.name}</h3>
                  </div>
                  <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-500">
                    {task.project_id && <span>{task.project_id[1]}</span>}
                    {task.stage_id && (
                      <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded">{task.stage_id[1]}</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3 ml-4">
                  <span className={`text-xs px-2 py-0.5 rounded ${PRIORITY_COLORS[task.priority] || PRIORITY_COLORS["0"]}`}>
                    {PRIORITY_LABELS[task.priority] || "Normal"}
                  </span>
                  {task.date_deadline && (
                    <span className={`text-xs ${isOverdue(task) ? "text-red-600 font-semibold" : "text-gray-400"}`}>
                      {task.date_deadline}
                    </span>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
