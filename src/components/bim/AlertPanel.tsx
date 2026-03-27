"use client";

import { BlueprintPreview } from "@/components/bim/BlueprintPreview";
import { SensorSchematic } from "@/components/bim/SensorSchematic";
import { BimAlert, Severity } from "@/lib/types";
import { useMemo, useState } from "react";

const systemColor: Record<string, string> = {
  electrical: "#f59e0b",
  fire:       "#f97316",
  gas:        "#34d399",
  hvac:       "#a78bfa",
  water:      "#38bdf8",
};

interface AlertPanelProps {
  /* All property-filtered alerts; severity filtering is handled internally */
  alerts: BimAlert[];
}

const severityStyle: Record<
  BimAlert["severity"],
  { border: string; bg: string; dot: string; label: string }
> = {
  critical: { border: "border-l-rose-500",   bg: "bg-rose-950/[0.18]",   dot: "bg-rose-500 shadow-rose-500/40",   label: "text-rose-400/80" },
  high:     { border: "border-l-orange-500", bg: "bg-orange-950/[0.14]", dot: "bg-orange-500 shadow-orange-500/40", label: "text-orange-400/80" },
  medium:   { border: "border-l-amber-500",  bg: "bg-amber-950/[0.12]",  dot: "bg-amber-500 shadow-amber-500/40",  label: "text-amber-400/80" },
  low:      { border: "border-l-sky-500",    bg: "bg-sky-950/[0.10]",    dot: "bg-sky-500 shadow-sky-500/40",      label: "text-sky-400/80" },
};

const SEVERITY_FILTERS: Array<{ value: "all" | Severity; label: string }> = [
  { value: "all",      label: "All" },
  { value: "critical", label: "Critical" },
  { value: "high",     label: "High" },
  { value: "medium",   label: "Medium" },
  { value: "low",      label: "Low" },
];

export function AlertPanel({ alerts }: AlertPanelProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  /*
    Severity filter lives inside AlertPanel — it's purely a UI concern for
    this module. Moves responsibility out of the parent shell.
  */
  const [severityFilter, setSeverityFilter] = useState<"all" | Severity>("all");

  const visible = useMemo(
    () => alerts.filter((a) => severityFilter === "all" || a.severity === severityFilter),
    [alerts, severityFilter],
  );

  /* Counts per severity for badge decoration on filter pills */
  const counts = useMemo(
    () =>
      alerts.reduce<Record<string, number>>((acc, a) => {
        acc[a.severity] = (acc[a.severity] ?? 0) + 1;
        return acc;
      }, {}),
    [alerts],
  );

  return (
    <section className="surface rounded-2xl p-6">
      {/* ── Header + inline severity filter ────────────────────────── */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="eyebrow text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500">
          BIM Alerts
        </h3>

        {/*
          Pill filter: replaces the external select dropdown.
          Pills show a count badge for non-zero severities.
          The active pill uses the severity's accent color so the UI
          communicates which filter is active without text alone.
        */}
        <div className="flex flex-wrap items-center gap-1.5">
          {SEVERITY_FILTERS.map((f) => {
            const isActive = severityFilter === f.value;
            const count = f.value === "all" ? alerts.length : (counts[f.value] ?? 0);
            const activeCls =
              f.value === "all"      ? "bg-white/[0.08] text-slate-200 ring-1 ring-white/[0.12]" :
              f.value === "critical" ? "bg-rose-500/20 text-rose-300 ring-1 ring-rose-500/30" :
              f.value === "high"     ? "bg-orange-500/15 text-orange-300 ring-1 ring-orange-500/25" :
              f.value === "medium"   ? "bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/25" :
                                       "bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/25";

            return (
              <button
                key={f.value}
                type="button"
                onClick={() => setSeverityFilter(f.value)}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                  isActive ? activeCls : "text-slate-600 hover:bg-white/[0.04] hover:text-slate-400"
                }`}
              >
                {f.label}
                {count > 0 && (
                  <span className={`rounded px-1 text-[9px] font-bold ${isActive ? "opacity-70" : "text-slate-700"}`}>
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Alert list ─────────────────────────────────────────────── */}
      {visible.length === 0 ? (
        <p className="mt-4 text-sm text-slate-600">No alerts match the current filter.</p>
      ) : (
        <div className="mt-4 space-y-2">
          {visible.map((alert) => {
            const s = severityStyle[alert.severity];
            const isOpen = activeId === alert.id;

            return (
              <article
                key={alert.id}
                className={`overflow-hidden rounded-xl border-l-2 transition-colors ${s.border} ${s.bg} ${isOpen ? "" : "hover:brightness-125"}`}
              >
                <button
                  type="button"
                  onClick={() => setActiveId(isOpen ? null : alert.id)}
                  className="w-full px-4 py-3.5 text-left focus:outline-none"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <div className={`mt-1 h-2 w-2 shrink-0 rounded-full shadow-lg ${s.dot}`} />
                      <div className="min-w-0">
                        <p className="text-sm font-medium leading-5 text-slate-200">{alert.title}</p>
                        {/* Location line: zone · timestamp */}
                        <p className="mt-1 text-[11px] text-slate-600">
                          {alert.zoneId} · {alert.system} · {alert.createdAt.replace("T", " ").replace("Z", "")}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      {alert.acknowledged && (
                        <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-600">ACK</span>
                      )}
                      <span className={`text-[10px] font-bold uppercase tracking-wider ${s.label}`}>
                        {alert.severity}
                      </span>
                      <svg
                        className={`h-3.5 w-3.5 text-slate-600 transition-transform ${isOpen ? "rotate-180" : ""}`}
                        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-white/[0.06] px-4 pb-5 pt-4">
                    {/*
                      Two-column layout on medium+ screens:
                      left = blueprint visual (dominant), right = text details.
                      On small screens stacks vertically with blueprint on top.
                    */}
                    <div className="grid gap-5 md:grid-cols-[1.6fr_1fr]">
                      {/* Blueprint visual */}
                      <BlueprintPreview alert={alert} />

                      {/* Right column: description + meta + rotating sensor schematic */}
                      <div className="flex flex-col gap-4">
                        <p className="rounded-lg bg-white/[0.04] px-4 py-3 text-sm leading-relaxed text-slate-400 ring-1 ring-white/[0.04]">
                          {alert.description}
                        </p>
                        <div className="space-y-2 text-[11px] text-slate-500">
                          <div className="flex justify-between">
                            <span className="text-slate-600">Property</span>
                            <span className="text-slate-400">{alert.propertyId}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-600">Zone</span>
                            <span className="text-slate-400">{alert.zoneId}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-600">System</span>
                            <span className="text-slate-400 capitalize">{alert.system}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-600">Unit</span>
                            <span className="text-slate-400">{alert.unitId}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-600">Acknowledged</span>
                            <span className={alert.acknowledged ? "text-emerald-400/70" : "text-slate-500"}>
                              {alert.acknowledged ? "Yes" : "No"}
                            </span>
                          </div>
                        </div>

                        {/* Rotating sensor schematic — fills the space below meta */}
                        <div className="mt-1 rounded-xl bg-white/[0.025] p-4 ring-1 ring-white/[0.05]">
                          <SensorSchematic
                            system={alert.system}
                            color={systemColor[alert.system] ?? "#6366f1"}
                            deviceLabel={alert.deviceLabel}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
