"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

interface NavSection {
  label: string;
  items: NavItem[];
  collapsible?: boolean;
}

interface NavItem {
  href: string;
  label: string;
  icon: string;
}

const sections: NavSection[] = [
  {
    label: "OVERVIEW",
    collapsible: true,
    items: [
      { href: "/", label: "Dashboard", icon: "⊞" },
      { href: "/ai-insights", label: "AI Insights", icon: "✦" },
    ],
  },
  {
    label: "DELIVERY MANAGEMENT",
    collapsible: true,
    items: [
      { href: "/projects", label: "Projects", icon: "📁" },
      { href: "/tasks", label: "Tasks", icon: "☑" },
      { href: "/sprint-manager", label: "Sprint Manager", icon: "◎" },
      { href: "/sprint-planning", label: "Sprint Planning", icon: "📋" },
      { href: "/commitments", label: "Commitments", icon: "🤝" },
      { href: "/overdue", label: "Overdue", icon: "⏱" },
      { href: "/blockers", label: "Blockers", icon: "⛔" },
      { href: "/follow-ups", label: "Follow-ups", icon: "💬" },
      { href: "/recurring-tasks", label: "Recurring Tasks", icon: "🔄" },
    ],
  },
  {
    label: "TEAM & OPERATIONS",
    collapsible: true,
    items: [
      { href: "/team", label: "Team", icon: "👥" },
      { href: "/daily-standup", label: "Daily Stand-up", icon: "💬" },
      { href: "/standup-report", label: "Standup Report", icon: "📝" },
      { href: "/meetings", label: "Meetings", icon: "📅" },
    ],
  },
  {
    label: "AI WORKSPACE",
    collapsible: true,
    items: [
      { href: "/agents", label: "AI Agent PM", icon: "🤖" },
      { href: "/ai-assistant", label: "AI Assistant", icon: "🏛" },
      { href: "/ai-task-creator", label: "AI Task Creator", icon: "✨" },
      { href: "/project-planning", label: "Project Planning", icon: "🗺" },
      { href: "/recommendations", label: "Recommendations", icon: "💡" },
      { href: "/approvals", label: "Approvals", icon: "🛡" },
      { href: "/automations", label: "Automations", icon: "⚡" },
      { href: "/agent-alerts", label: "Agent Alerts", icon: "🔔" },
    ],
  },
  {
    label: "COMMUNICATIONS",
    collapsible: true,
    items: [
      { href: "/emails", label: "Emails", icon: "✉" },
      { href: "/ai-comms", label: "AI Comms", icon: "📡" },
    ],
  },
  {
    label: "REPORTING",
    collapsible: true,
    items: [
      { href: "/weekly-reports", label: "Weekly Reports", icon: "📊" },
      { href: "/pm-analytics", label: "PM Analytics", icon: "📈" },
      { href: "/progress-hub", label: "Progress Hub", icon: "🎯" },
      { href: "/sign-off", label: "Sign-Off", icon: "✅" },
      { href: "/reports", label: "Reports", icon: "📑" },
    ],
  },
  {
    label: "SYSTEM",
    collapsible: true,
    items: [
      { href: "/integrations", label: "Integrations", icon: "🔗" },
      { href: "/settings", label: "Settings", icon: "⚙" },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const toggle = (label: string) => {
    setCollapsed((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  return (
    <aside className="w-60 bg-gray-900 text-white min-h-screen flex flex-col">
      <div className="p-4 border-b border-gray-700 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-sm font-bold">
          D
        </div>
        <div>
          <h1 className="text-sm font-bold leading-tight">DeliveryPilot</h1>
          <p className="text-[10px] text-gray-400">Executive Dashboard</p>
        </div>
      </div>

      <nav className="flex-1 py-2 overflow-y-auto scrollbar-thin">
        {sections.map((section) => {
          const isCollapsed = collapsed[section.label];
          const hasActive = section.items.some(
            (item) =>
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href))
          );

          return (
            <div key={section.label} className="mb-1">
              <button
                onClick={() => toggle(section.label)}
                className="w-full flex items-center justify-between px-4 py-1.5 text-[10px] font-semibold text-gray-500 tracking-wider hover:text-gray-300 transition-colors"
              >
                <span>{section.label}</span>
                <span className="text-gray-600 text-[10px]">
                  {isCollapsed ? "›" : "⌄"}
                </span>
              </button>

              {!isCollapsed && (
                <div>
                  {section.items.map((item) => {
                    const isActive =
                      pathname === item.href ||
                      (item.href !== "/" && pathname.startsWith(item.href));
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`flex items-center gap-2.5 px-4 py-[7px] text-[13px] transition-colors ${
                          isActive
                            ? "bg-blue-600 text-white"
                            : "text-gray-300 hover:bg-gray-800 hover:text-white"
                        }`}
                      >
                        <span className="text-sm w-5 text-center">{item.icon}</span>
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className="p-3 border-t border-gray-700">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-[10px] font-bold text-white">
            MA
          </div>
          <div>
            <div className="text-xs text-gray-300">Abdullah&apos;s Workspace</div>
            <div className="text-[10px] text-gray-500">PM &middot; Admin</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
