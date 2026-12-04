"use client";

export default function ProjectPlanningPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Project Planning</h1>
        <p className="text-sm text-gray-500 mt-1">AI-assisted project planning and requirement decomposition</p>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <div className="max-w-2xl">
          <label className="block text-sm font-medium text-gray-700 mb-2">Project Proposal / SOW</label>
          <textarea
            rows={6}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Paste a project proposal, SOW, or requirement document. The AI will analyze it and generate a project plan with milestones, tasks, risks, and estimates."
            disabled
          />
          <div className="flex items-center gap-3 mt-3">
            <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg opacity-50 cursor-not-allowed">
              Analyze & Plan
            </button>
            <span className="text-xs text-gray-400">Requires ANTHROPIC_API_KEY</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <FeatureCard icon="📋" title="Requirement Extraction" description="Automatically extract functional and technical requirements from proposals" />
        <FeatureCard icon="🗓" title="Milestone Planning" description="Generate milestones with dates, deliverables, and dependencies" />
        <FeatureCard icon="⚠" title="Risk Identification" description="Identify delivery risks, resource constraints, and scope gaps" />
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
      <span className="text-xl">{icon}</span>
      <h3 className="text-sm font-semibold text-gray-900 mt-2">{title}</h3>
      <p className="text-xs text-gray-500 mt-1">{description}</p>
    </div>
  );
}
