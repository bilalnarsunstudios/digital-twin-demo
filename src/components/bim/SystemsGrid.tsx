"use client";

import { ZoneSystemStatus } from "@/lib/types";
import { useState } from "react";

interface SystemsGridProps {
  statuses: ZoneSystemStatus[];
}

const healthStyle: Record<ZoneSystemStatus["health"], { dot: string; text: string }> = {
  healthy: { dot: "bg-emerald-500 shadow-emerald-500/40", text: "text-emerald-400/70" },
  warning: { dot: "bg-amber-500 shadow-amber-500/40", text: "text-amber-400/70" },
  critical: { dot: "bg-rose-500 shadow-rose-500/40", text: "text-rose-400/70" },
};

export function SystemsGrid({ statuses }: SystemsGridProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="surface rounded-2xl p-6">
      <div className="flex items-center justify-between">
        <h3 className="eyebrow text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500">
          Zone Health Grid
        </h3>
        <button
          type="button"
          onClick={() => setIsOpen((p) => !p)}
          className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-semibold text-slate-500 ring-1 ring-white/[0.07] transition hover:bg-white/[0.04] hover:text-slate-300"
        >
          {isOpen ? "Collapse" : "Expand"}
          <svg
            className={`h-3 w-3 transition-transform ${isOpen ? "rotate-180" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {isOpen ? (
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {statuses.map((s) => {
            const hs = healthStyle[s.health];
            return (
              <article
                key={`${s.zoneId}-${s.system}`}
                className="rounded-xl bg-white/[0.025] p-4 ring-1 ring-white/[0.05]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[12px] font-semibold text-slate-300">{s.zoneName}</p>
                    <p className="mt-0.5 text-[11px] text-slate-600">{s.system}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <div className={`h-1.5 w-1.5 rounded-full shadow-lg ${hs.dot}`} />
                    <span className={`text-[10px] font-bold uppercase tracking-wide ${hs.text}`}>
                      {s.health}
                    </span>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between text-[11px] text-slate-600">
                  <span>{s.metricLabel}: <span className="text-slate-400">{s.metricValue}</span></span>
                  <span>Inspected {s.lastInspection}</span>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <p className="mt-3 text-[12px] text-slate-600">
          {statuses.length} zone checks available — expand to inspect.
        </p>
      )}
    </section>
  );
}
