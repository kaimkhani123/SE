"use client";

export default function AIAssistantPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">AI Assistant</h1>
        <p className="text-sm text-gray-500 mt-1">Your AI-powered project management assistant</p>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <div className="text-center py-8">
          <span className="text-5xl">🏛</span>
          <h3 className="text-base font-semibold text-gray-900 mt-3">AI PM Assistant</h3>
          <p className="text-sm text-gray-500 mt-2 max-w-lg mx-auto">
            Ask questions about your projects, get status updates, generate reports,
            and receive intelligent recommendations &mdash; all powered by Claude AI
            analyzing your live Odoo data.
          </p>
          <div className="mt-6 max-w-lg mx-auto">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Ask about your projects, tasks, or team..."
                className="flex-1 border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled
              />
              <button className="px-4 py-2.5 bg-blue-600 text-white text-sm rounded-lg opacity-50 cursor-not-allowed">
                Ask AI
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-2">Add ANTHROPIC_API_KEY to enable</p>
          </div>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-2xl mx-auto">
            {[
              "What are today's priorities?",
              "Show overdue tasks by project",
              "Generate weekly status report",
              "Which team member is overloaded?",
            ].map((q) => (
              <button key={q} className="text-xs bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-gray-600 text-left hover:bg-gray-100 transition-colors cursor-not-allowed">
                {q}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
