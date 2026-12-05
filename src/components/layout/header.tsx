"use client";

export default function Header() {
  return (
    <header className="h-14 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-semibold text-slate-700">PMO Dashboard</h2>
      </div>
      <div className="flex items-center gap-3">
        <button className="text-xs text-slate-500 hover:text-blue-600 px-3 py-1.5 rounded-lg border border-slate-200 hover:border-blue-200 hover:bg-blue-50 transition-all duration-200">
          AI Briefing
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-white flex items-center justify-center text-sm font-medium shadow-sm shadow-blue-200">
          A
        </div>
      </div>
    </header>
  );
}
