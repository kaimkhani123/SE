"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Dashboard", icon: "grid" },
  { href: "/projects", label: "Projects", icon: "folder" },
  { href: "/tasks", label: "Tasks", icon: "check-square" },
  { href: "/teams", label: "Teams", icon: "users" },
  { href: "/risks", label: "Risks & Issues", icon: "alert-triangle" },
  { href: "/meetings", label: "Meetings", icon: "calendar" },
  { href: "/reports", label: "Reports", icon: "bar-chart" },
  { href: "/approvals", label: "Approvals", icon: "shield" },
  { href: "/agents", label: "AI Agents", icon: "cpu" },
  { href: "/integrations", label: "Integrations", icon: "link" },
  { href: "/settings", label: "Settings", icon: "settings" },
];

const iconMap: Record<string, string> = {
  grid: "⊞",
  folder: "📁",
  "check-square": "☑",
  users: "👥",
  "alert-triangle": "⚠",
  calendar: "📅",
  "bar-chart": "📊",
  shield: "🛡",
  link: "🔗",
  cpu: "🤖",
  settings: "⚙",
};

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen flex flex-col">
      <div className="p-4 border-b border-gray-700">
        <h1 className="text-xl font-bold">DeliveryPilot</h1>
        <p className="text-xs text-gray-400 mt-1">PMO Dashboard</p>
      </div>

      <nav className="flex-1 py-4">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-300 hover:bg-gray-800 hover:text-white"
              }`}
            >
              <span className="text-base">{iconMap[item.icon]}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-700">
        <div className="text-sm text-gray-400">Abdullah&apos;s Workspace</div>
        <div className="text-xs text-gray-500 mt-1">PM &middot; Admin</div>
      </div>
    </aside>
  );
}
