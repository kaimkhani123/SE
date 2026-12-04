"use client";

export default function SignOffPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Sign-Off</h1>
        <p className="text-sm text-gray-500 mt-1">Track project milestone sign-offs and client approvals</p>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm divide-y divide-gray-100">
        <SignOffItem project="P332 - Afia Noor Group" milestone="UAT Completion" status="pending" date="Dec 10, 2026" />
        <SignOffItem project="P318 - CITA Implementation" milestone="Go-Live Approval" status="pending" date="Dec 15, 2026" />
        <SignOffItem project="P346 - Volt Community" milestone="Design Phase" status="approved" date="Nov 28, 2026" />
        <SignOffItem project="P319 - OCR Tool" milestone="MVP Delivery" status="overdue" date="Nov 25, 2026" />
      </div>
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <p className="text-sm text-blue-700">
          Sign-offs are tracked from Odoo project milestones. Configure milestone tracking in your Odoo projects to auto-populate this view.
        </p>
      </div>
    </div>
  );
}

function SignOffItem({ project, milestone, status, date }: { project: string; milestone: string; status: string; date: string }) {
  const styles: Record<string, string> = {
    pending: "bg-amber-100 text-amber-700",
    approved: "bg-green-100 text-green-700",
    overdue: "bg-red-100 text-red-700",
  };
  return (
    <div className="px-5 py-4 flex items-center gap-4">
      <span className="text-lg">{status === "approved" ? "✅" : status === "overdue" ? "🔴" : "⏳"}</span>
      <div className="flex-1">
        <p className="text-sm font-medium text-gray-900">{project}</p>
        <p className="text-xs text-gray-500">{milestone}</p>
      </div>
      <div className="text-right">
        <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${styles[status]}`}>{status}</span>
        <p className="text-[10px] text-gray-400 mt-1">{date}</p>
      </div>
    </div>
  );
}
