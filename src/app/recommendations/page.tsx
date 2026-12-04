"use client";

export default function RecommendationsPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Recommendations</h1>
        <p className="text-sm text-gray-500 mt-1">AI-generated suggestions to improve delivery performance</p>
      </div>
      <div className="space-y-4">
        <RecommendationCard
          priority="high"
          title="Address overdue tasks in P319 - OCR Tool"
          description="3 tasks are overdue in this project. Consider reassigning or escalating to prevent further delays."
          category="Delivery Risk"
        />
        <RecommendationCard
          priority="medium"
          title="Rebalance team workload"
          description="Some team members have significantly more active tasks than others. Review task distribution for better capacity utilization."
          category="Team Management"
        />
        <RecommendationCard
          priority="low"
          title="Update project statuses"
          description="Most projects have 'to_define' status in Odoo. Setting proper statuses will improve portfolio visibility."
          category="Process"
        />
      </div>
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <p className="text-sm text-blue-700">
          Add ANTHROPIC_API_KEY to enable dynamic AI recommendations based on real-time Odoo data analysis.
        </p>
      </div>
    </div>
  );
}

function RecommendationCard({ priority, title, description, category }: {
  priority: string; title: string; description: string; category: string;
}) {
  const colors: Record<string, string> = {
    high: "border-l-red-500 bg-red-50",
    medium: "border-l-amber-500 bg-amber-50",
    low: "border-l-blue-500 bg-blue-50",
  };
  return (
    <div className={`rounded-xl border border-gray-200 border-l-4 shadow-sm p-5 ${colors[priority] || ""}`}>
      <div className="flex items-center gap-2 mb-1">
        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{category}</span>
        <span className={`text-xs px-2 py-0.5 rounded capitalize ${
          priority === "high" ? "bg-red-100 text-red-700" :
          priority === "medium" ? "bg-amber-100 text-amber-700" :
          "bg-blue-100 text-blue-700"
        }`}>{priority}</span>
      </div>
      <h3 className="text-sm font-semibold text-gray-900 mt-2">{title}</h3>
      <p className="text-xs text-gray-600 mt-1">{description}</p>
    </div>
  );
}
