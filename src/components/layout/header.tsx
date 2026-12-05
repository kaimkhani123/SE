"use client";

export default function Header() {
  return (
    <header className="h-14 bg-slate-900/50 backdrop-blur-xl border-b border-slate-800 flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-semibold text-slate-200">PMO Dashboard</h2>
      </div>
      <div className="flex items-center gap-3">
        <button className="text-xs text-slate-400 hover:text-indigo-400 px-3 py-1.5 rounded-lg border border-slate-700 hover:border-indigo-500/30 hover:bg-indigo-500/5 transition-all duration-200">
          AI Briefing
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center text-sm font-medium shadow-sm shadow-indigo-500/20">
          A
        </div>
      </div>
    </header>
  );
}
