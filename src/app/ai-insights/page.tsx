"use client";

export default function AIInsightsPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">AI Insights</h1>
        <p className="text-sm text-gray-500 mt-1">AI-powered analysis of your project portfolio</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InsightCard icon="📊" title="Portfolio Health" description="AI analysis of project delivery health, identifying trends and anomalies across your portfolio." status="Requires ANTHROPIC_API_KEY" />
        <InsightCard icon="⚠" title="Risk Prediction" description="Predictive analysis of delivery risks based on task velocity, deadlines, and historical patterns." status="Requires ANTHROPIC_API_KEY" />
        <InsightCard icon="👥" title="Team Performance" description="Workload balance analysis and productivity insights per team member." status="Requires ANTHROPIC_API_KEY" />
        <InsightCard icon="📈" title="Trend Analysis" description="Week-over-week completion trends, sprint velocity, and capacity utilization." status="Requires ANTHROPIC_API_KEY" />
      </div>
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
        <p className="text-sm text-blue-700">
          Add your <strong>ANTHROPIC_API_KEY</strong> to <code className="bg-blue-100 px-1 rounded">.env</code> to enable AI-powered insights.
          The AI Insights engine uses Claude to analyze your Odoo data and generate actionable recommendations.
        </p>
      </div>
    </div>
  );
}

function InsightCard({ icon, title, description, status }: { icon: string; title: string; description: string; status: string }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xl">{icon}</span>
        <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
      </div>
      <p className="text-xs text-gray-500 mb-3">{description}</p>
      <span className="text-[10px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">{status}</span>
    </div>
  );
}
