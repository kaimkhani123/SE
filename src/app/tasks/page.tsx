"use client";

import { useState } from "react";
import Card from "@/components/ui/card";
import StatusBadge from "@/components/ui/status-badge";

interface Task {
  id: string;
  title: string;
  status: string;
  priority: string;
  dueDate: string;
  assignee: string;
  project: string;
}

const priorityColors: Record<string, string> = {
  URGENT: "text-red-600 font-bold",
  HIGH: "text-orange-600",
  MEDIUM: "text-yellow-600",
  LOW: "text-gray-500",
};

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("ALL");
  const [form, setForm] = useState({
    title: "",
    priority: "MEDIUM",
    dueDate: "",
    assignee: "",
    project: "",
  });

  const handleCreate = () => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: form.title,
      status: "TODO",
      priority: form.priority,
      dueDate: form.dueDate,
      assignee: form.assignee,
      project: form.project,
    };
    setTasks([...tasks, newTask]);
    setForm({ title: "", priority: "MEDIUM", dueDate: "", assignee: "", project: "" });
    setShowForm(false);
  };

  const updateStatus = (id: string, status: string) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, status } : t)));
  };

  const handleDelete = (id: string) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const filtered = filter === "ALL" ? tasks : tasks.filter((t) => t.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tasks</h1>
          <p className="text-sm text-gray-500 mt-1">
            Track and manage all project tasks
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700"
        >
          + New Task
        </button>
      </div>

      <div className="flex gap-2">
        {["ALL", "TODO", "IN_PROGRESS", "IN_REVIEW", "DONE"].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1.5 text-xs rounded-md ${
              filter === s
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {s.replace(/_/g, " ")}
          </button>
        ))}
      </div>

      {showForm && (
        <Card title="Create Task">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                placeholder="Task title"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
              <select
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
              >
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
                <option value="URGENT">Urgent</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
              <input
                type="date"
                value={form.dueDate}
                onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Assignee</label>
              <input
                type="text"
                value={form.assignee}
                onChange={(e) => setForm({ ...form, assignee: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                placeholder="Assignee name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Project</label>
              <input
                type="text"
                value={form.project}
                onChange={(e) => setForm({ ...form, project: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                placeholder="Project name"
              />
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <button onClick={handleCreate} disabled={!form.title} className="px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 disabled:opacity-50">Create</button>
            <button onClick={() => setShowForm(false)} className="px-4 py-2 bg-gray-100 text-gray-700 text-sm rounded-md hover:bg-gray-200">Cancel</button>
          </div>
        </Card>
      )}

      {filtered.length === 0 ? (
        <Card>
          <div className="text-center py-12 text-gray-400">
            <p className="text-lg">No tasks {filter !== "ALL" ? `with status ${filter.replace(/_/g, " ")}` : ""}</p>
          </div>
        </Card>
      ) : (
        <div className="space-y-2">
          {filtered.map((task) => (
            <Card key={task.id}>
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="font-medium text-gray-900">{task.title}</h3>
                    <StatusBadge status={task.status} />
                    <span className={`text-xs ${priorityColors[task.priority]}`}>{task.priority}</span>
                  </div>
                  <div className="flex gap-4 mt-1 text-xs text-gray-500">
                    {task.project && <span>Project: {task.project}</span>}
                    {task.assignee && <span>Assignee: {task.assignee}</span>}
                    {task.dueDate && <span>Due: {task.dueDate}</span>}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={task.status}
                    onChange={(e) => updateStatus(task.id, e.target.value)}
                    className="text-xs border border-gray-300 rounded px-2 py-1"
                  >
                    <option value="TODO">Todo</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="IN_REVIEW">In Review</option>
                    <option value="DONE">Done</option>
                  </select>
                  <button onClick={() => handleDelete(task.id)} className="text-red-500 hover:text-red-700 text-xs">Delete</button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
