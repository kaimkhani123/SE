"use client";

export default function EmailsPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Emails</h1>
        <p className="text-sm text-gray-500 mt-1">Client and team email management</p>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 text-center py-12">
        <span className="text-5xl">✉</span>
        <h3 className="text-base font-semibold text-gray-900 mt-3">Gmail Integration</h3>
        <p className="text-sm text-gray-500 mt-2 max-w-md mx-auto">
          Connect your Gmail account to manage client emails, draft responses with AI,
          and track follow-ups &mdash; all from within DeliveryPilot.
        </p>
        <span className="inline-block mt-4 text-xs bg-amber-100 text-amber-700 px-3 py-1 rounded-full">
          Gmail OAuth not configured
        </span>
      </div>
    </div>
  );
}
