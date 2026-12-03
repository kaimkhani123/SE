import KPICard from "@/components/ui/kpi-card";
import Card from "@/components/ui/card";
import StatusBadge from "@/components/ui/status-badge";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Abdullah&apos;s Workspace
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Welcome back. Here&apos;s your project overview.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="Active Projects" value={0} color="blue" />
        <KPICard title="Overdue Tasks" value={0} color="red" />
        <KPICard title="Upcoming Deadlines" value={0} color="amber" />
        <KPICard title="Pending Approvals" value={0} color="purple" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Recent Projects">
          <div className="text-sm text-gray-400 py-4 text-center">
            No projects yet. Create your first project to get started.
          </div>
        </Card>

        <Card title="My Tasks">
          <div className="text-sm text-gray-400 py-4 text-center">
            No tasks assigned to you.
          </div>
        </Card>

        <Card title="Risks & Issues">
          <div className="text-sm text-gray-400 py-4 text-center">
            No open risks or issues.
          </div>
        </Card>

        <Card title="Upcoming Meetings">
          <div className="text-sm text-gray-400 py-4 text-center">
            No upcoming meetings.
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card title="Integrations">
          <div className="space-y-3">
            <IntegrationStatus name="Database" status="Not Connected" />
            <IntegrationStatus name="Odoo" status="Not Configured" />
            <IntegrationStatus name="Gmail" status="Not Configured" />
          </div>
        </Card>

        <Card title="Recent Activity">
          <div className="text-sm text-gray-400 py-4 text-center">
            No recent activity.
          </div>
        </Card>

        <Card title="AI Insights">
          <div className="text-sm text-gray-400 py-4 text-center">
            Connect your data sources to enable AI insights.
          </div>
        </Card>
      </div>
    </div>
  );
}

function IntegrationStatus({
  name,
  status,
}: {
  name: string;
  status: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-gray-700">{name}</span>
      <StatusBadge status={status === "Not Connected" ? "PENDING" : "TODO"} />
    </div>
  );
}
