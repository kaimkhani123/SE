"use client";

import { useState } from "react";
import Card from "@/components/ui/card";
import KPICard from "@/components/ui/kpi-card";

type ReportType = "daily" | "weekly" | "project";

export default function ReportsPage() {
  const [activeReport, setActiveReport] = useState<ReportType>("daily");
  const [generatedReport, setGeneratedReport] = useState<string>("");

  const generateReport = (type: ReportType) => {
    const now = new Date().toISOString().split("T")[0];
    const reports: Record<ReportType, string> = {
      daily: `# Daily PM Briefing — ${now}\n\n## Project Health\n- No active projects (database not connected)\n\n## Overdue Tasks\n- None\n\n## Today's Priorities\n1. Connect PostgreSQL database\n2. Configure integrations\n3. Create first project\n\n## Pending Approvals\n- None\n\n## Risk Alerts\n- No database connection configured\n\n*Connect your database and Claude API for AI-powered daily briefings.*`,
      weekly: `# Weekly Sponsor Report — Week of ${now}\n\n## Executive Summary\nProject environment established. Awaiting database connection and first project setup.\n\n## Completed This Week\n- Architecture foundation (Next.js, Prisma, NextAuth)\n- PMO Dashboard with all modules\n- Integration framework prepared\n\n## Upcoming Next Week\n- Database connection\n- First project creation\n- Odoo integration setup\n\n## Risks & Issues\n- Database not yet connected\n\n## Decisions Required\n- PostgreSQL provider selection\n\n*Connect Claude API for AI-generated sponsor reports.*`,
      project: `# Project Progress Report — ${now}\n\n## Portfolio Overview\n- Total Projects: 0\n- Active: 0\n- At Risk: 0\n- Completed: 0\n\n## Task Summary\n- Total Tasks: 0\n- Overdue: 0\n- Completed This Week: 0\n\n## Team Workload\n- Team Members: 1 (Abdullah)\n\n*Create projects and tasks to see meaningful reports.*`,
    };
    setGeneratedReport(reports[type]);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
        <p className="text-sm text-gray-500 mt-1">AI-generated project reports and analytics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KPICard title="Total Projects" value={0} color="blue" />
        <KPICard title="Tasks Completed" value={0} color="green" />
        <KPICard title="Open Risks" value={0} color="red" />
      </div>

      <div className="flex gap-2">
        {([["daily", "Daily Briefing"], ["weekly", "Weekly Report"], ["project", "Project Report"]] as const).map(([key, label]) => (
          <button key={key} onClick={() => { setActiveReport(key); generateReport(key); }} className={`px-4 py-2 text-sm rounded-md ${activeReport === key ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
            {label}
          </button>
        ))}
      </div>

      {generatedReport ? (
        <Card title="Generated Report" action={<button onClick={() => setGeneratedReport("")} className="text-sm text-gray-500">Clear</button>}>
          <pre className="whitespace-pre-wrap text-sm text-gray-700 font-mono bg-gray-50 p-4 rounded">{generatedReport}</pre>
        </Card>
      ) : (
        <Card>
          <div className="text-center py-12 text-gray-400">Select a report type above to generate</div>
        </Card>
      )}
    </div>
  );
}
