"use client";

export default function AITaskCreatorPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">AI Task Creator</h1>
        <p className="text-sm text-gray-500 mt-1">Generate structured tasks from project requirements using AI</p>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <div className="max-w-2xl">
          <label className="block text-sm font-medium text-gray-700 mb-2">Describe the requirement</label>
          <textarea
            rows={4}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g., 'Set up Odoo Inventory module with barcode scanning for the warehouse' — AI will generate structured tasks with prefixes, acceptance criteria, and estimates."
            disabled
          />
          <div className="flex items-center gap-3 mt-3">
            <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg opacity-50 cursor-not-allowed">
              Generate Tasks
            </button>
            <span className="text-xs text-gray-400">Requires ANTHROPIC_API_KEY</span>
          </div>
        </div>
      </div>
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <p className="text-sm text-blue-700">
          The Task Intelligence Agent will generate tasks with standard prefixes ([DEV], [FUNC], [DESIGN], etc.),
          acceptance criteria, estimates, and proper Odoo stage assignments.
        </p>
      </div>
    </div>
  );
}
