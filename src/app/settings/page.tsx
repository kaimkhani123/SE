"use client";

import Card from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-500 mt-1">Application configuration</p>
      </div>

      <Card title="Profile">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input type="text" defaultValue="Abdullah" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" readOnly />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
            <input type="text" defaultValue="Admin / PM" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" readOnly />
          </div>
        </div>
      </Card>

      <Card title="Application">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
            <input type="text" defaultValue="DeliveryPilot" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-gray-50" readOnly />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Dashboard Name</label>
            <input type="text" defaultValue="PMO Dashboard" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-gray-50" readOnly />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Workspace Label</label>
            <input type="text" defaultValue="Abdullah's Workspace" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-gray-50" readOnly />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Environment</label>
            <input type="text" defaultValue="Development" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-gray-50" readOnly />
          </div>
        </div>
      </Card>

      <Card title="AI Configuration">
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <div>
              <p className="text-sm font-medium text-gray-900">Claude API</p>
              <p className="text-xs text-gray-500">Anthropic API key for AI features</p>
            </div>
            <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-500">Not Configured</span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <div>
              <p className="text-sm font-medium text-gray-900">Default Model</p>
              <p className="text-xs text-gray-500">Claude Sonnet 5.5 for most tasks</p>
            </div>
            <span className="text-xs bg-blue-50 px-2 py-1 rounded text-blue-700">claude-sonnet-5-5</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm font-medium text-gray-900">Complex Tasks Model</p>
              <p className="text-xs text-gray-500">Claude Opus 5.5 for architecture and security</p>
            </div>
            <span className="text-xs bg-purple-50 px-2 py-1 rounded text-purple-700">claude-opus-5-5</span>
          </div>
        </div>
      </Card>

      <Card title="Danger Zone">
        <p className="text-sm text-gray-500 mb-4">These actions are destructive and cannot be undone.</p>
        <button className="px-4 py-2 bg-red-50 text-red-700 text-sm rounded-md hover:bg-red-100 border border-red-200" disabled>
          Reset Application Data
        </button>
      </Card>
    </div>
  );
}
