"use client";

import Card from "@/components/ui/card";
import StatusBadge from "@/components/ui/status-badge";

export default function IntegrationsPage() {
  const integrations = [
    {
      name: "PostgreSQL Database",
      description: "Local or cloud PostgreSQL database for all application data",
      status: "Not Connected",
      icon: "🗄",
      config: ["DATABASE_URL in .env"],
      actions: ["Connect database", "Run migrations (npx prisma db push)"],
    },
    {
      name: "Odoo ERP",
      description: "Project and task synchronization with Odoo instances",
      status: "Not Configured",
      icon: "🔗",
      config: ["ODOO_URL", "ODOO_DB", "ODOO_USER", "ODOO_API_KEY"],
      actions: ["Configure connection", "Test connection", "Initial sync"],
    },
    {
      name: "Gmail",
      description: "Email analysis, action item extraction, and communication tracking",
      status: "Not Configured",
      icon: "📧",
      config: ["GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET"],
      actions: ["Set up Google OAuth", "Connect Gmail account", "Configure scopes"],
    },
    {
      name: "Claude AI",
      description: "AI-powered PM automation, meeting intelligence, and report generation",
      status: "Not Configured",
      icon: "🤖",
      config: ["ANTHROPIC_API_KEY"],
      actions: ["Add API key to .env", "Test connection"],
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Integrations</h1>
        <p className="text-sm text-gray-500 mt-1">Manage external service connections</p>
      </div>

      <div className="grid gap-4">
        {integrations.map((integration) => (
          <Card key={integration.name}>
            <div className="flex items-start gap-4">
              <span className="text-3xl">{integration.icon}</span>
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <h3 className="font-semibold text-gray-900">{integration.name}</h3>
                  <StatusBadge status={integration.status === "Not Connected" ? "PENDING" : "TODO"} />
                </div>
                <p className="text-sm text-gray-500 mt-1">{integration.description}</p>

                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-xs font-medium text-gray-500 uppercase mb-2">Required Configuration</h4>
                    <ul className="space-y-1">
                      {integration.config.map((c) => (
                        <li key={c} className="text-xs text-gray-600 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                          <code className="bg-gray-50 px-1 rounded">{c}</code>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs font-medium text-gray-500 uppercase mb-2">Setup Steps</h4>
                    <ol className="space-y-1">
                      {integration.actions.map((a, i) => (
                        <li key={a} className="text-xs text-gray-600 flex items-center gap-2">
                          <span className="w-4 h-4 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center text-[10px]">{i + 1}</span>
                          {a}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
