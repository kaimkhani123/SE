"use client";

import { useState } from "react";
import Card from "@/components/ui/card";
import StatusBadge from "@/components/ui/status-badge";

interface Risk {
  id: string;
  title: string;
  description: string;
  probability: string;
  impact: string;
  mitigation: string;
  status: string;
  type: "risk" | "issue";
}

const severityColor: Record<string, string> = {
  HIGH: "text-red-600 font-semibold",
  MEDIUM: "text-amber-600",
  LOW: "text-green-600",
};

export default function RisksPage() {
  const [items, setItems] = useState<Risk[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [tab, setTab] = useState<"risk" | "issue">("risk");
  const [form, setForm] = useState<{ title: string; description: string; probability: string; impact: string; mitigation: string; type: "risk" | "issue" }>({ title: "", description: "", probability: "MEDIUM", impact: "MEDIUM", mitigation: "", type: "risk" });

  const handleCreate = () => {
    setItems([...items, { id: crypto.randomUUID(), ...form, status: "OPEN" }]);
    setForm({ title: "", description: "", probability: "MEDIUM", impact: "MEDIUM", mitigation: "", type: tab });
    setShowForm(false);
  };

  const toggleStatus = (id: string) => {
    setItems(items.map((r) => r.id === id ? { ...r, status: r.status === "OPEN" ? "MITIGATED" : "OPEN" } : r));
  };

  const handleDelete = (id: string) => setItems(items.filter((r) => r.id !== id));
  const filtered = items.filter((i) => i.type === tab);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Risks & Issues</h1>
          <p className="text-sm text-gray-500 mt-1">Track and mitigate project risks and issues</p>
        </div>
        <button onClick={() => { setShowForm(!showForm); setForm({ ...form, type: tab }); }} className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">+ Add {tab === "risk" ? "Risk" : "Issue"}</button>
      </div>

      <div className="flex gap-2">
        <button onClick={() => setTab("risk")} className={`px-4 py-1.5 text-sm rounded-md ${tab === "risk" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600"}`}>Risks</button>
        <button onClick={() => setTab("issue")} className={`px-4 py-1.5 text-sm rounded-md ${tab === "issue" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600"}`}>Issues</button>
      </div>

      {showForm && (
        <Card title={`New ${tab === "risk" ? "Risk" : "Issue"}`}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" rows={2} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Probability</label>
              <select value={form.probability} onChange={(e) => setForm({ ...form, probability: e.target.value })} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
                <option value="LOW">Low</option><option value="MEDIUM">Medium</option><option value="HIGH">High</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Impact</label>
              <select value={form.impact} onChange={(e) => setForm({ ...form, impact: e.target.value })} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
                <option value="LOW">Low</option><option value="MEDIUM">Medium</option><option value="HIGH">High</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Mitigation</label>
              <textarea value={form.mitigation} onChange={(e) => setForm({ ...form, mitigation: e.target.value })} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" rows={2} />
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <button onClick={handleCreate} disabled={!form.title} className="px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 disabled:opacity-50">Create</button>
            <button onClick={() => setShowForm(false)} className="px-4 py-2 bg-gray-100 text-gray-700 text-sm rounded-md hover:bg-gray-200">Cancel</button>
          </div>
        </Card>
      )}

      {filtered.length === 0 ? (
        <Card><div className="text-center py-12 text-gray-400">No {tab}s found</div></Card>
      ) : (
        <div className="space-y-2">
          {filtered.map((r) => (
            <Card key={r.id}>
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="font-medium text-gray-900">{r.title}</h3>
                    <StatusBadge status={r.status} />
                  </div>
                  {r.description && <p className="text-sm text-gray-500 mt-1">{r.description}</p>}
                  <div className="flex gap-4 mt-2 text-xs">
                    <span>Probability: <span className={severityColor[r.probability]}>{r.probability}</span></span>
                    <span>Impact: <span className={severityColor[r.impact]}>{r.impact}</span></span>
                  </div>
                  {r.mitigation && <p className="text-xs text-gray-500 mt-1">Mitigation: {r.mitigation}</p>}
                </div>
                <div className="flex gap-2">
                  <button onClick={() => toggleStatus(r.id)} className="text-xs text-blue-600 hover:underline">{r.status === "OPEN" ? "Mitigate" : "Reopen"}</button>
                  <button onClick={() => handleDelete(r.id)} className="text-xs text-red-500 hover:text-red-700">Delete</button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
