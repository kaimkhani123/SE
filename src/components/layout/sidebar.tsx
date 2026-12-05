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
    <aside className="w-60 bg-slate-900/80 backdrop-blur-xl border-r border-slate-800 text-white min-h-screen flex flex-col">
      <div className="p-4 border-b border-slate-800 flex items-center gap-3">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-sm font-bold shadow-lg shadow-indigo-500/20">
          D
        </div>
        <div>
          <h1 className="text-sm font-bold leading-tight bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">DeliveryPilot</h1>
          <p className="text-[10px] text-slate-500">PMO Dashboard</p>
        </div>
      </div>

      <nav className="flex-1 py-2 overflow-y-auto custom-scrollbar">
        {sections.map((section) => {
          const isCollapsed = collapsed[section.label];

          return (
            <div key={section.label} className="mb-1">
              <button
                onClick={() => toggle(section.label)}
                className="w-full flex items-center justify-between px-4 py-1.5 text-[10px] font-semibold text-slate-600 tracking-wider hover:text-slate-400 transition-colors"
              >
                <span>{section.label}</span>
                <span className="text-slate-700 text-[10px]">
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
                        className={`flex items-center gap-2.5 px-4 py-[7px] text-[13px] transition-all duration-200 ${
                          isActive
                            ? "bg-indigo-500/15 text-indigo-300 border-r-2 border-indigo-400"
                            : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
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

      <div className="p-3 border-t border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-[10px] font-bold text-white shadow-sm">
            MA
          </div>
          <div>
            <div className="text-xs text-slate-300">Abdullah&apos;s Workspace</div>
            <div className="text-[10px] text-slate-600">PM &middot; Admin</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
