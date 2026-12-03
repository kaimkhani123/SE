"use client";

import { useState } from "react";
import Card from "@/components/ui/card";

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  team: string;
}

export default function TeamsPage() {
  const [members, setMembers] = useState<TeamMember[]>([
    { id: "1", name: "Abdullah", email: "abdullah@deliverypilot.com", role: "PM", team: "Core" },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", role: "MEMBER", team: "" });

  const handleCreate = () => {
    setMembers([...members, { id: crypto.randomUUID(), ...form }]);
    setForm({ name: "", email: "", role: "MEMBER", team: "" });
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    setMembers(members.filter((m) => m.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Teams</h1>
          <p className="text-sm text-gray-500 mt-1">Manage team members and roles</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">+ Add Member</button>
      </div>

      {showForm && (
        <Card title="Add Team Member">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" placeholder="Full name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" placeholder="Email" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
              <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
                <option value="ADMIN">Admin</option>
                <option value="PM">PM</option>
                <option value="MEMBER">Member</option>
                <option value="VIEWER">Viewer</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Team</label>
              <input type="text" value={form.team} onChange={(e) => setForm({ ...form, team: e.target.value })} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" placeholder="Team name" />
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <button onClick={handleCreate} disabled={!form.name || !form.email} className="px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 disabled:opacity-50">Add</button>
            <button onClick={() => setShowForm(false)} className="px-4 py-2 bg-gray-100 text-gray-700 text-sm rounded-md hover:bg-gray-200">Cancel</button>
          </div>
        </Card>
      )}

      <div className="grid gap-4">
        {members.map((m) => (
          <Card key={m.id}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-medium">
                  {m.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">{m.name}</h3>
                  <p className="text-xs text-gray-500">{m.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs bg-gray-100 px-2 py-1 rounded">{m.role}</span>
                <span className="text-xs text-gray-500">{m.team}</span>
                {m.id !== "1" && (
                  <button onClick={() => handleDelete(m.id)} className="text-red-500 hover:text-red-700 text-xs">Remove</button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
