"use client";

export default function AgentAlertsPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Agent Alerts</h1>
        <p className="text-sm text-gray-500 mt-1">Notifications from AI agents about project events</p>
      </div>
      <div className="space-y-3">
        <AlertItem time="Just now" agent="Risk & Delivery Agent" message="P319 - OCR Tool has 3 overdue tasks. Consider escalation." severity="high" />
        <AlertItem time="2h ago" agent="Team & Resource Agent" message="Team workload is uneven — 2 members have 10+ active tasks while 3 have fewer than 5." severity="medium" />
        <AlertItem time="Yesterday" agent="Reporting Agent" message="Weekly report generated — 8 tasks completed, velocity is stable." severity="info" />
        <AlertItem time="2 days ago" agent="Quality Assurance Agent" message="Sprint review complete — all acceptance criteria validated for completed tasks." severity="info" />
      </div>
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <p className="text-sm text-blue-700">
          Agent alerts are generated when AI agents detect notable events. Add ANTHROPIC_API_KEY to enable real-time agent monitoring.
        </p>
      </div>
    </div>
  );
}

function AlertItem({ time, agent, message, severity }: { time: string; agent: string; message: string; severity: string }) {
  const colors: Record<string, string> = {
    high: "border-l-red-500",
    medium: "border-l-amber-500",
    info: "border-l-blue-500",
  };
  const icons: Record<string, string> = { high: "🔴", medium: "🟡", info: "🔵" };
  return (
    <div className={`bg-white rounded-xl border border-gray-200 border-l-4 ${colors[severity]} shadow-sm p-4`}>
      <div className="flex items-center gap-2 mb-1">
        <span>{icons[severity]}</span>
        <span className="text-xs font-medium text-gray-900">{agent}</span>
        <span className="text-[10px] text-gray-400">{time}</span>
      </div>
      <p className="text-sm text-gray-700">{message}</p>
    </div>
  );
}
