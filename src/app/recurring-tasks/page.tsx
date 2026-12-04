"use client";

export default function RecurringTasksPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Recurring Tasks</h1>
        <p className="text-sm text-gray-500 mt-1">Manage recurring and automated task schedules</p>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <div className="space-y-3">
          <RecurringItem title="Daily Stand-up Meeting (DSM)" frequency="Every weekday" nextRun="Tomorrow, 9:00 AM" active />
          <RecurringItem title="Weekly Status Report" frequency="Every Monday" nextRun="Next Monday" active />
          <RecurringItem title="Sprint Review" frequency="Bi-weekly" nextRun="Dec 13, 2026" active />
          <RecurringItem title="Monthly Client Report" frequency="1st of each month" nextRun="Jan 1, 2027" active />
        </div>
      </div>
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <p className="text-sm text-blue-700">
          Recurring tasks are synced from Odoo. Use the AI Agent PM to set up automated task creation and notifications.
        </p>
      </div>
    </div>
  );
}

function RecurringItem({ title, frequency, nextRun, active }: { title: string; frequency: string; nextRun: string; active: boolean }) {
  return (
    <div className="flex items-center gap-4 py-3 border-b border-gray-100 last:border-0">
      <span className={`w-2 h-2 rounded-full ${active ? "bg-green-500" : "bg-gray-300"}`} />
      <div className="flex-1">
        <p className="text-sm font-medium text-gray-900">{title}</p>
        <p className="text-xs text-gray-400">{frequency}</p>
      </div>
      <span className="text-xs text-gray-500">{nextRun}</span>
    </div>
  );
}
