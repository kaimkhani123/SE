"use client";

export default function FollowUpsPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Follow-ups</h1>
        <p className="text-sm text-gray-500 mt-1">Track client and team follow-ups</p>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <div className="text-center py-8">
          <span className="text-4xl">💬</span>
          <h3 className="text-sm font-semibold text-gray-900 mt-3">Follow-up Tracking</h3>
          <p className="text-xs text-gray-500 mt-1 max-w-md mx-auto">
            AI-powered follow-up tracking will automatically detect pending responses,
            stalled conversations, and missed commitments from your Odoo and email data.
          </p>
          <span className="inline-block mt-3 text-[10px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">
            Requires ANTHROPIC_API_KEY + Gmail Integration
          </span>
        </div>
      </div>
    </div>
  );
}
