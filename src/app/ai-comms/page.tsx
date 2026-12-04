"use client";

export default function AICommsPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">AI Comms</h1>
        <p className="text-sm text-gray-500 mt-1">AI-powered communication management</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <span className="text-2xl">📧</span>
          <h3 className="text-sm font-semibold text-gray-900 mt-2">Email Drafting</h3>
          <p className="text-xs text-gray-500 mt-1">AI drafts client emails based on project context and status updates.</p>
          <span className="inline-block mt-2 text-[10px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">Requires API Key</span>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <span className="text-2xl">📡</span>
          <h3 className="text-sm font-semibold text-gray-900 mt-2">Status Broadcasting</h3>
          <p className="text-xs text-gray-500 mt-1">Generate and send status updates to stakeholders automatically.</p>
          <span className="inline-block mt-2 text-[10px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">Requires API Key</span>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <span className="text-2xl">🔔</span>
          <h3 className="text-sm font-semibold text-gray-900 mt-2">Smart Notifications</h3>
          <p className="text-xs text-gray-500 mt-1">AI decides when to notify team members based on urgency and context.</p>
          <span className="inline-block mt-2 text-[10px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">Requires API Key</span>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <span className="text-2xl">📋</span>
          <h3 className="text-sm font-semibold text-gray-900 mt-2">Meeting Summaries</h3>
          <p className="text-xs text-gray-500 mt-1">Generate and distribute meeting notes and action items.</p>
          <span className="inline-block mt-2 text-[10px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">Requires API Key</span>
        </div>
      </div>
    </div>
  );
}
