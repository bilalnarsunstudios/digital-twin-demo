"use client";

import { AlertPanel } from "@/components/bim/AlertPanel";
import { ApartmentSelector } from "@/components/bim/ApartmentSelector";
import { BimHealthCards } from "@/components/bim/BimHealthCards";
import { SystemTrends } from "@/components/bim/SystemTrends";
import { ZonesView } from "@/components/bim/ZonesView";
import { CrmKpis } from "@/components/crm/CrmKpis";
import { LeadInsights } from "@/components/crm/LeadInsights";
import { ReservationsTable } from "@/components/crm/ReservationsTable";
import { apartmentUnits, bimAlerts, unitTelemetry, zoneStatuses } from "@/lib/data/bimData";
import { clients, crmActivities, properties, reservations } from "@/lib/data/crmData";
import { useEffect, useMemo, useRef, useState } from "react";

const activityIcon: Record<string, string> = {
  call: "↗", email: "✉", site_visit: "◉", offer: "◈", follow_up: "⟳",
};

export function DashboardShell() {
  const [tab, setTab] = useState<"crm" | "bim">("crm");
  const [bimSubTab, setBimSubTab] = useState<"overview" | "zones">("overview");
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>("all");
  const [selectedUnitId, setSelectedUnitId] = useState<string>("unit-a2204");
  const [propDropdownOpen, setPropDropdownOpen] = useState(false);
  const propDropdownRef = useRef<HTMLDivElement>(null);

  /* Close dropdown on outside click */
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (propDropdownRef.current && !propDropdownRef.current.contains(e.target as Node)) {
        setPropDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const filteredReservations = useMemo(
    () => reservations.filter((r) => selectedPropertyId === "all" || r.propertyId === selectedPropertyId),
    [selectedPropertyId],
  );
  const filteredActivities = useMemo(
    () => crmActivities.filter((a) => selectedPropertyId === "all" || a.propertyId === selectedPropertyId),
    [selectedPropertyId],
  );
  const filteredStatuses = useMemo(
    () =>
      zoneStatuses.filter((s) => {
        if (selectedPropertyId === "prop-01") return s.zoneId.startsWith("z-v1");
        if (selectedPropertyId === "prop-02") return s.zoneId.startsWith("z-a");
        if (selectedPropertyId === "prop-03") return s.zoneId.startsWith("z-b");
        return true;
      }),
    [selectedPropertyId],
  );
  /* AlertPanel now owns severity filtering — we only filter by property here */
  const propertyAlerts = useMemo(
    () => bimAlerts.filter((a) => selectedPropertyId === "all" || a.propertyId === selectedPropertyId),
    [selectedPropertyId],
  );
  const availableUnits = useMemo(
    () => apartmentUnits.filter((u) => selectedPropertyId === "all" || u.propertyId === selectedPropertyId),
    [selectedPropertyId],
  );
  const safeSelectedUnitId = useMemo(() => {
    if (availableUnits.some((u) => u.id === selectedUnitId)) return selectedUnitId;
    return availableUnits[0]?.id ?? "";
  }, [availableUnits, selectedUnitId]);
  const selectedUnitTelemetry = unitTelemetry.find((t) => t.unitId === safeSelectedUnitId) ?? null;

  const selectedPropertyLabel =
    properties.find((p) => p.id === selectedPropertyId)?.name ?? "All Properties";

  return (
    <div className="min-h-full px-6 py-8 md:px-10 md:py-10">
      {/* ── Header ─────────────────────────────────────────────────────── */}
      <header className="relative mb-10 pb-8">
        <div className="absolute bottom-0 left-0 right-0 h-px bg-white/[0.05]" />
        <div className="absolute bottom-0 left-0 h-px w-32 bg-gradient-to-r from-indigo-500/50 to-transparent" />

        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-400/70">
              Digital Twin · Operations
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-white">Dashboard</h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/*
              Custom property dropdown — replaces the native <select>.
              Native selects can't be styled for hover/selected states within
              the dropdown panel. This custom version uses a fixed-position popover
              with indigo accent on the selected item and subtle hover states.
            */}
            <div ref={propDropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setPropDropdownOpen((o) => !o)}
                className="flex h-9 items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 text-sm text-slate-400 transition hover:border-white/[0.14] hover:text-slate-300 focus:outline-none"
              >
                <span>{selectedPropertyLabel}</span>
                <svg className={`h-3.5 w-3.5 transition-transform ${propDropdownOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {propDropdownOpen && (
                <div className="absolute right-0 top-full z-30 mt-1.5 min-w-[220px] overflow-hidden rounded-xl border border-white/[0.08] bg-[#0d1220] p-1 shadow-2xl shadow-black/60">
                  {[{ id: "all", name: "All Properties" }, ...properties].map((p) => {
                    const isSelected = selectedPropertyId === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => { setSelectedPropertyId(p.id); setPropDropdownOpen(false); }}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition ${
                          isSelected
                            ? "bg-indigo-600/20 text-indigo-300"
                            : "text-slate-400 hover:bg-white/[0.05] hover:text-slate-200"
                        }`}
                      >
                        <span>{p.name}</span>
                        {isSelected && (
                          <svg className="h-3.5 w-3.5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Main tab control */}
            <div className="inline-flex rounded-lg bg-white/[0.04] p-0.5 ring-1 ring-white/[0.07]">
              {(["crm", "bim"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={`rounded-md px-5 py-1.5 text-sm font-semibold tracking-wide transition ${
                    tab === t ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/25" : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  {t.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* ── CRM View ──────────────────────────────────────────────────── */}
      {tab === "crm" ? (
        <div className="space-y-8">
          {/* Zone 1 — Hero KPIs */}
          <CrmKpis clients={clients} reservations={filteredReservations} />

          {/* Zone 2 — Pipeline kanban (full width — dominant section) */}
          <LeadInsights clients={clients} />

          {/* Zone 3 — Reservations + Activity (asymmetric 2-col) */}
          <div className="grid gap-6 xl:grid-cols-[1.7fr_1fr]">
            <ReservationsTable reservations={filteredReservations} clients={clients} properties={properties} />

            <section className="surface rounded-2xl p-6">
              <h3 className="eyebrow text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500">
                Recent Activity
              </h3>
              <ul className="mt-5 space-y-0.5">
                {filteredActivities.slice(0, 8).map((a) => (
                  <li key={a.id} className="group flex items-start gap-3 rounded-xl px-3 py-2.5 transition hover:bg-white/[0.03]">
                    <span className="mt-0.5 shrink-0 text-base text-indigo-500/60">{activityIcon[a.type] ?? "·"}</span>
                    <div>
                      <p className="text-sm leading-5 text-slate-300">{a.title}</p>
                      <p className="mt-0.5 text-[11px] text-slate-600">
                        {a.type.replace("_", " ")} · {a.timestamp.split("T")[0]}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      ) : (
        /* ── BIM View ─────────────────────────────────────────────────── */
        <div className="space-y-8">
          {/* BIM sub-tab navigation + unit selector inline */}
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.05] pb-6">
            {/* Sub-tabs: Overview / Zones */}
            <div className="inline-flex rounded-lg bg-white/[0.04] p-0.5 ring-1 ring-white/[0.07]">
              {(["overview", "zones"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setBimSubTab(t)}
                  className={`rounded-md px-4 py-1.5 text-sm font-semibold capitalize transition ${
                    bimSubTab === t ? "bg-white/[0.08] text-white shadow-sm" : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  {t === "overview" ? "Overview" : "Zones"}
                </button>
              ))}
            </div>

            {/* Unit selector — only relevant in overview */}
            {bimSubTab === "overview" && (
              <ApartmentSelector units={availableUnits} selectedUnitId={safeSelectedUnitId} onChange={setSelectedUnitId} />
            )}
          </div>

          {bimSubTab === "overview" ? (
            <>
              {/* Zone 1 — Alerts (highest priority, at top with internal filter) */}
              <AlertPanel alerts={propertyAlerts} />

              {/* Zone 2 — Health score hero */}
              <BimHealthCards statuses={filteredStatuses} />

              {/* Zone 3 — Telemetry trends with view toggle */}
              <SystemTrends telemetry={selectedUnitTelemetry} />
            </>
          ) : (
            /* Zones sub-tab — visually striking tile grid */
            <ZonesView statuses={filteredStatuses} />
          )}
        </div>
      )}
    </div>
  );
}
