"use client";

import { useEffect, useState } from "react";

export default function ProgressHubPage() {
  const [data, setData] = useState<{ pipeline: { name: string; count: number }[] } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/odoo/dashboard")
      .then((r) => r.json())
      .then((json) => { if (json.success) setData(json.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const total = data?.pipeline.reduce((s, p) => s + p.count, 0) || 0;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Progress Hub</h1>
        <p className="text-sm text-gray-500 mt-1">Track overall delivery progress across all projects</p>
      </div>
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="inline-block w-7 h-7 border-3 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : data ? (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Pipeline Progress ({total} active tasks)</h3>
          <div className="space-y-4">
            {data.pipeline.map((stage) => {
              const pct = total > 0 ? (stage.count / total) * 100 : 0;
              return (
                <div key={stage.name}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-700">{stage.name}</span>
                    <span className="text-sm font-medium text-gray-900">{stage.count} ({Math.round(pct)}%)</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-3">
                    <div className="h-3 rounded-full bg-blue-500 transition-all" style={{ width: `${Math.max(pct, 1)}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
