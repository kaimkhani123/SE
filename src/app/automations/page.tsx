"use client";

export default function AutomationsPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Automations</h1>
        <p className="text-sm text-gray-500 mt-1">AI-driven workflow automations</p>
      </div>
      <div className="space-y-3">
        <AutomationRow title="Daily Standup Prep" description="Auto-generate standup agenda from Odoo task updates" trigger="Every weekday 8:30 AM" active />
        <AutomationRow title="Overdue Alert" description="Notify PM when tasks miss their deadline" trigger="Real-time" active />
        <AutomationRow title="Weekly Report Generation" description="Generate weekly status report from Odoo data" trigger="Every Monday 9:00 AM" active={false} />
        <AutomationRow title="Sprint Auto-Planning" description="AI suggests sprint contents based on backlog priority and capacity" trigger="Before sprint start" active={false} />
        <AutomationRow title="Client Follow-up Reminder" description="Detect stalled client threads and suggest follow-ups" trigger="Daily check" active={false} />
      </div>
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <p className="text-sm text-blue-700">
          Automations require ANTHROPIC_API_KEY. Configure triggers and actions to let AI agents handle routine PMO workflows.
        </p>
      </div>
    </div>
  );
}

function AutomationRow({ title, description, trigger, active }: { title: string; description: string; trigger: string; active: boolean }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 flex items-center gap-4">
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${active ? "bg-green-100" : "bg-gray-100"}`}>
        <span className="text-lg">{active ? "⚡" : "⏸"}</span>
      </div>
      <div className="flex-1">
        <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
        <p className="text-xs text-gray-500">{description}</p>
      </div>
      <div className="text-right">
        <span className={`text-xs px-2 py-0.5 rounded-full ${active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
          {active ? "Active" : "Inactive"}
        </span>
        <p className="text-[10px] text-gray-400 mt-1">{trigger}</p>
      </div>
    </div>
  );
}
