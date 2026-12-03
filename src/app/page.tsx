export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                DeliveryPilot
              </h1>
              <p className="text-sm text-gray-500">PMO Dashboard</p>
            </div>
            <div className="text-sm text-gray-500">
              Abdullah&apos;s Workspace
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <KPICard title="Active Projects" value="—" color="blue" />
          <KPICard title="Overdue Tasks" value="—" color="red" />
          <KPICard title="Upcoming Deadlines" value="—" color="amber" />
          <KPICard title="Pending Approvals" value="—" color="purple" />
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Welcome to DeliveryPilot
          </h2>
          <p className="text-gray-600">
            Your AI-powered Project Management Automation System is ready.
            Connect your data sources to get started.
          </p>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatusCard
              title="Database"
              status="Not Connected"
              statusColor="gray"
            />
            <StatusCard
              title="Odoo Integration"
              status="Not Configured"
              statusColor="gray"
            />
            <StatusCard
              title="Gmail Integration"
              status="Not Configured"
              statusColor="gray"
            />
          </div>
        </div>
      </main>
    </div>
  );
}

function KPICard({
  title,
  value,
  color,
}: {
  title: string;
  value: string;
  color: string;
}) {
  const colorMap: Record<string, string> = {
    blue: "border-blue-500 bg-blue-50",
    red: "border-red-500 bg-red-50",
    amber: "border-amber-500 bg-amber-50",
    purple: "border-purple-500 bg-purple-50",
  };

  return (
    <div
      className={`rounded-lg border-l-4 p-4 bg-white shadow ${colorMap[color] || ""}`}
    >
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className="mt-1 text-3xl font-bold text-gray-900">{value}</p>
    </div>
  );
}

function StatusCard({
  title,
  status,
  statusColor,
}: {
  title: string;
  status: string;
  statusColor: string;
}) {
  const dotColor: Record<string, string> = {
    green: "bg-green-500",
    red: "bg-red-500",
    gray: "bg-gray-400",
  };

  return (
    <div className="border border-gray-200 rounded-lg p-4">
      <div className="flex items-center gap-2">
        <span
          className={`inline-block w-2 h-2 rounded-full ${dotColor[statusColor] || "bg-gray-400"}`}
        />
        <span className="text-sm font-medium text-gray-700">{title}</span>
      </div>
      <p className="mt-1 text-sm text-gray-500">{status}</p>
    </div>
  );
}
