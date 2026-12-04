"use client";

import { useEffect, useState } from "react";
import Card from "@/components/ui/card";

interface OdooProject {
  id: number;
  name: string;
  date_start: string | false;
  date: string | false;
  task_count: number;
  partner_id: [number, string] | false;
  user_id: [number, string] | false;
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<OdooProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/odoo/projects?limit=100")
      .then((r) => r.json())
      .then((json) => {
        if (json.success) setProjects(json.data);
        else setError(json.error || "Failed to load projects");
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
          <p className="text-sm text-gray-500 mt-1">
            {loading ? "Loading from Odoo..." : `${projects.length} projects from Odoo`}
          </p>
        </div>
        <span className="px-3 py-1.5 bg-green-50 text-green-700 text-xs rounded-lg">Synced with Odoo</span>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700">{error}</div>
      )}

      {loading ? (
        <Card>
          <div className="text-center py-12 text-gray-400">Loading projects from Odoo...</div>
        </Card>
      ) : projects.length === 0 ? (
        <Card>
          <div className="text-center py-12 text-gray-400">No projects found in Odoo.</div>
        </Card>
      ) : (
        <div className="grid gap-3">
          {projects.map((project) => (
            <Card key={project.id}>
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3">
                    <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded font-mono">#{project.id}</span>
                    <h3 className="font-semibold text-gray-900 truncate">{project.name}</h3>
                  </div>
                  <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                    {project.partner_id && (
                      <span>Client: {project.partner_id[1]}</span>
                    )}
                    {project.user_id && (
                      <span>PM: {project.user_id[1]}</span>
                    )}
                    {project.date_start && (
                      <span>Start: {project.date_start}</span>
                    )}
                    {project.date && (
                      <span>End: {project.date}</span>
                    )}
                  </div>
                </div>
                <div className="text-right ml-4">
                  <div className="text-lg font-bold text-gray-900">{project.task_count}</div>
                  <div className="text-xs text-gray-500">tasks</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
