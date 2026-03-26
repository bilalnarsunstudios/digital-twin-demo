"use client";

interface SidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
}

const navItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: (
      <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5 shrink-0">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    id: "units",
    label: "Units",
    icon: (
      <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5 shrink-0">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
];

export function Sidebar({ activePage, onNavigate }: SidebarProps) {
  return (
    <aside className="flex h-full w-16 shrink-0 flex-col items-center gap-2 border-r border-white/[0.05] bg-[#070b13] py-6 md:w-56 md:items-stretch md:px-3">
      {/* Logo mark */}
      <div className="mb-6 flex items-center justify-center gap-2.5 md:justify-start md:px-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-[11px] font-bold text-white shadow-lg shadow-indigo-600/30">
          DT
        </div>
        <span className="hidden text-sm font-semibold tracking-tight text-slate-300 md:block">
          Digital Twin
        </span>
      </div>

      {/* Nav items */}
      <nav className="flex flex-1 flex-col gap-1">
        {navItems.map((item) => {
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`group flex items-center justify-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all md:justify-start ${
                isActive
                  ? "bg-white/[0.07] text-white ring-1 ring-white/[0.08]"
                  : "text-slate-600 hover:bg-white/[0.04] hover:text-slate-400"
              }`}
            >
              {item.icon}
              <span className="hidden md:block">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* User profile */}
      <div className="mt-auto flex items-center justify-center gap-2.5 border-t border-white/[0.05] pt-4 md:justify-start md:px-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600/70 text-[10px] font-bold text-white ring-2 ring-indigo-500/20">
          MH
        </div>
        <div className="hidden md:block">
          <p className="text-[12px] font-semibold leading-4 text-slate-300">Maya Hassan</p>
          <p className="text-[11px] text-slate-600">Operations Manager</p>
        </div>
      </div>
    </aside>
  );
}
