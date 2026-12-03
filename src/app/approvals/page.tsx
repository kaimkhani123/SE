"use client";

import { useState } from "react";
import Card from "@/components/ui/card";
import StatusBadge from "@/components/ui/status-badge";

interface Approval {
  id: string;
  type: string;
  description: string;
  status: string;
  requester: string;
  createdAt: string;
  decidedAt?: string;
  reason?: string;
}

export default function ApprovalsPage() {
  const [approvals, setApprovals] = useState<Approval[]>([]);
  const [filter, setFilter] = useState("ALL");

  const handleDecision = (id: string, decision: "APPROVED" | "REJECTED", reason: string = "") => {
    setApprovals(approvals.map((a) => a.id === id ? { ...a, status: decision, decidedAt: new Date().toISOString(), reason } : a));
  };

  const addSample = () => {
    setApprovals([...approvals, {
      id: crypto.randomUUID(),
      type: "DEPLOYMENT",
      description: "Deploy DeliveryPilot v0.1 to staging environment",
      status: "PENDING",
      requester: "Lead Developer Agent",
      createdAt: new Date().toISOString(),
    }, {
      id: crypto.randomUUID(),
      type: "TASK_REASSIGNMENT",
      description: "Reassign Odoo integration tasks from Agent A to Integration Agent",
      status: "PENDING",
      requester: "Lead Agent",
      createdAt: new Date().toISOString(),
    }]);
  };

  const filtered = filter === "ALL" ? approvals : approvals.filter((a) => a.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Approvals</h1>
          <p className="text-sm text-gray-500 mt-1">Review and approve consequential actions</p>
        </div>
        {approvals.length === 0 && (
          <button onClick={addSample} className="px-4 py-2 bg-gray-100 text-gray-700 text-sm rounded-lg hover:bg-gray-200">Add Sample Approvals</button>
        )}
      </div>

      <div className="flex gap-2">
        {["ALL", "PENDING", "APPROVED", "REJECTED"].map((s) => (
          <button key={s} onClick={() => setFilter(s)} className={`px-3 py-1.5 text-xs rounded-md ${filter === s ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
            {s} {s === "PENDING" && `(${approvals.filter((a) => a.status === "PENDING").length})`}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <Card><div className="text-center py-12 text-gray-400">No {filter !== "ALL" ? filter.toLowerCase() : ""} approvals</div></Card>
      ) : (
        <div className="space-y-2">
          {filtered.map((a) => (
            <Card key={a.id}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <span className="text-xs bg-gray-100 px-2 py-0.5 rounded font-medium">{a.type}</span>
                    <StatusBadge status={a.status} />
                  </div>
                  <p className="text-sm text-gray-900 mt-2">{a.description}</p>
                  <div className="text-xs text-gray-500 mt-2">
                    Requested by {a.requester} &middot; {new Date(a.createdAt).toLocaleDateString()}
                  </div>
                  {a.reason && <p className="text-xs text-gray-500 mt-1">Reason: {a.reason}</p>}
                </div>
                {a.status === "PENDING" && (
                  <div className="flex gap-2 ml-4">
                    <button onClick={() => handleDecision(a.id, "APPROVED")} className="px-3 py-1.5 bg-green-600 text-white text-xs rounded hover:bg-green-700">Approve</button>
                    <button onClick={() => handleDecision(a.id, "REJECTED", "Not approved at this time")} className="px-3 py-1.5 bg-red-600 text-white text-xs rounded hover:bg-red-700">Reject</button>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
