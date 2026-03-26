"use client";

import { apartmentUnits as initialUnits } from "@/lib/data/bimData";
import { properties } from "@/lib/data/crmData";
import { ApartmentUnit } from "@/lib/types";
import { useMemo, useState } from "react";

/* Realistic dummy notification feed — simulates a live system event stream */
const NOTIFICATIONS = [
  { id: 1,  message: "Unit A-2204 maintenance request submitted",       timestamp: "2026-03-24T09:15:00", type: "maintenance", read: false },
  { id: 2,  message: "Occupancy updated for Unit B-3410 → Vacant",      timestamp: "2026-03-24T08:30:00", type: "occupancy",   read: false },
  { id: 3,  message: "Unit V-12 lease renewal scheduled for Q4",         timestamp: "2026-03-24T07:45:00", type: "lease",       read: true },
  { id: 4,  message: "Unit A-1908 inspection passed — all systems OK",   timestamp: "2026-03-23T16:20:00", type: "inspection",  read: true },
  { id: 5,  message: "Unit B-3407 marked for deep clean before handover",timestamp: "2026-03-23T14:00:00", type: "maintenance", read: true },
  { id: 6,  message: "Unit V-08 tenant check-in confirmed",              timestamp: "2026-03-23T11:30:00", type: "occupancy",   read: true },
  { id: 7,  message: "Unit A-1510 listed as available for viewing",      timestamp: "2026-03-22T10:00:00", type: "listing",     read: true },
];

const notifStyle: Record<string, { dot: string; label: string }> = {
  maintenance: { dot: "bg-amber-500 shadow-amber-500/40",   label: "text-amber-400/70" },
  occupancy:   { dot: "bg-indigo-500 shadow-indigo-500/40", label: "text-indigo-400/70" },
  lease:       { dot: "bg-violet-500 shadow-violet-500/40", label: "text-violet-400/70" },
  inspection:  { dot: "bg-emerald-500 shadow-emerald-500/40",label: "text-emerald-400/70" },
  listing:     { dot: "bg-sky-500 shadow-sky-500/40",        label: "text-sky-400/70" },
};

export function UnitsPage() {
  const [units, setUnits] = useState<ApartmentUnit[]>(initialUnits);
  const [filterProperty, setFilterProperty] = useState("all");
  const [filterOccupancy, setFilterOccupancy] = useState<"all" | "occupied" | "vacant">("all");
  const [showAddForm, setShowAddForm] = useState(false);

  const [newLabel, setNewLabel] = useState("");
  const [newPropertyId, setNewPropertyId] = useState(properties[0]?.id ?? "");
  const [newFloor, setNewFloor] = useState("");
  const [newOccupancy, setNewOccupancy] = useState<"occupied" | "vacant">("vacant");

  const filtered = useMemo(
    () => units.filter((u) => {
      const pm = filterProperty === "all" || u.propertyId === filterProperty;
      const om = filterOccupancy === "all" || u.occupancy === filterOccupancy;
      return pm && om;
    }),
    [units, filterProperty, filterOccupancy],
  );

  const occupied = units.filter((u) => u.occupancy === "occupied").length;
  const vacant   = units.filter((u) => u.occupancy === "vacant").length;
  const occupancyRate = units.length ? Math.round((occupied / units.length) * 100) : 0;

  function handleAdd() {
    if (!newLabel.trim()) return;
    const id = `unit-${Date.now()}`;
    setUnits((prev) => [...prev, { id, propertyId: newPropertyId, label: newLabel.trim(), zoneId: `z-new-${id}`, floor: parseInt(newFloor) || 0, occupancy: newOccupancy }]);
    setNewLabel(""); setNewFloor(""); setShowAddForm(false);
  }

  function handleRemove(uid: string) { setUnits((p) => p.filter((u) => u.id !== uid)); }

  function handleToggle(uid: string) {
    setUnits((p) => p.map((u) => u.id === uid ? { ...u, occupancy: u.occupancy === "occupied" ? "vacant" : "occupied" } : u));
  }

  return (
    <div className="min-h-full px-6 py-8 md:px-10 md:py-10">
      {/* ── Header ─────────────────────────────────────────────────── */}
      <header className="relative mb-10 pb-8">
        <div className="absolute bottom-0 left-0 right-0 h-px bg-white/[0.05]" />
        <div className="absolute bottom-0 left-0 h-px w-32 bg-gradient-to-r from-indigo-500/50 to-transparent" />
        <div>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-400/70">
            Digital Twin · Property
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-white">Unit Management</h1>
        </div>
      </header>

      {/* ── Hero KPI row ────────────────────────────────────────────── */}
      <div className="mb-8 grid gap-4 xl:grid-cols-[1fr_2.4fr]">
        <article className="relative overflow-hidden rounded-2xl border border-indigo-500/[0.12] bg-gradient-to-br from-indigo-950/55 via-indigo-950/20 to-transparent p-8 min-h-[160px]">
          <div className="pointer-events-none absolute -right-8 -top-8 h-56 w-56 rounded-full bg-indigo-600/[0.09] blur-3xl" />
          <div className="relative">
            <p className="text-[11px] font-bold uppercase tracking-[0.13em] text-indigo-400/75">Occupancy Rate</p>
            <p className="mt-3 text-[72px] font-semibold leading-none tracking-tight text-white">{occupancyRate}%</p>
            <p className="mt-4 text-[12px] text-slate-600">{units.length} total units tracked</p>
          </div>
        </article>
        <div className="grid grid-cols-3 gap-4">
          {([
            { label: "Total",    value: units.length, topBar: "from-indigo-500 to-violet-500", eyebrow: "text-indigo-400/70" },
            { label: "Occupied", value: occupied,     topBar: "from-emerald-500 to-teal-500",  eyebrow: "text-emerald-400/70" },
            { label: "Vacant",   value: vacant,       topBar: "from-amber-500 to-orange-500",  eyebrow: "text-amber-400/70" },
          ] as const).map((kpi) => (
            <article key={kpi.label} className="relative overflow-hidden rounded-2xl surface p-6">
              <div className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${kpi.topBar}`} />
              <p className={`text-[11px] font-bold uppercase tracking-[0.1em] ${kpi.eyebrow}`}>{kpi.label}</p>
              <p className="mt-2.5 text-[42px] font-semibold leading-none text-white">{kpi.value}</p>
            </article>
          ))}
        </div>
      </div>

      {/* ── Main content: list + notifications ─────────────────────── */}
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        {/* Left: filters + unit list */}
        <div className="min-w-0 space-y-4">
          {/*
            Filter strip with Add Unit CTA inline.
            Placing the CTA here (not the header) keeps it contextual — it's
            an action on the list, not a page-level action.
          */}
          <div className="flex flex-wrap items-end gap-3 border-b border-white/[0.05] pb-5">
            <label className="flex flex-col gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-600">Property</span>
              <select
                className="h-9 rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 text-sm text-slate-400 transition focus:border-indigo-500/50 focus:outline-none hover:border-white/[0.12]"
                value={filterProperty}
                onChange={(e) => setFilterProperty(e.target.value)}
              >
                <option value="all">All Properties</option>
                {properties.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-600">Status</span>
              <select
                className="h-9 rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 text-sm text-slate-400 transition focus:border-indigo-500/50 focus:outline-none hover:border-white/[0.12]"
                value={filterOccupancy}
                onChange={(e) => setFilterOccupancy(e.target.value as "all" | "occupied" | "vacant")}
              >
                <option value="all">All</option>
                <option value="occupied">Occupied</option>
                <option value="vacant">Vacant</option>
              </select>
            </label>

            {/* Add Unit CTA — prominent but not overwhelming, sits inline with filters */}
            <button
              type="button"
              onClick={() => setShowAddForm(!showAddForm)}
              className={`ml-auto flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold transition ${
                showAddForm
                  ? "bg-white/[0.06] text-slate-300 ring-1 ring-white/[0.1]"
                  : "bg-indigo-600 text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-500"
              }`}
            >
              {showAddForm ? "↩ Cancel" : "+ Add Unit"}
            </button>
          </div>

          {/* Add form */}
          {showAddForm && (
            <div className="surface rounded-2xl p-5">
              <h3 className="eyebrow mb-4 text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500">New Unit</h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: "Label", content: <input className="h-9 w-full rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 text-sm text-slate-300 placeholder:text-slate-600 focus:border-indigo-500/50 focus:outline-none transition" value={newLabel} onChange={(e) => setNewLabel(e.target.value)} placeholder="e.g. A-2301" /> },
                  { label: "Property", content: <select className="h-9 w-full rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 text-sm text-slate-300 focus:border-indigo-500/50 focus:outline-none transition" value={newPropertyId} onChange={(e) => setNewPropertyId(e.target.value)}>{properties.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select> },
                  { label: "Floor", content: <input className="h-9 w-full rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 text-sm text-slate-300 placeholder:text-slate-600 focus:border-indigo-500/50 focus:outline-none transition" value={newFloor} onChange={(e) => setNewFloor(e.target.value)} placeholder="e.g. 23" type="number" /> },
                  { label: "Occupancy", content: <select className="h-9 w-full rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 text-sm text-slate-300 focus:border-indigo-500/50 focus:outline-none transition" value={newOccupancy} onChange={(e) => setNewOccupancy(e.target.value as "occupied" | "vacant")}><option value="vacant">Vacant</option><option value="occupied">Occupied</option></select> },
                ].map((f) => (
                  <label key={f.label} className="flex flex-col gap-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-600">{f.label}</span>
                    {f.content}
                  </label>
                ))}
              </div>
              <button type="button" onClick={handleAdd} className="mt-4 rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-500">
                Add Unit
              </button>
            </div>
          )}

          {/* Unit list */}
          <section className="surface rounded-2xl overflow-hidden">
            <div className="hidden sm:grid grid-cols-[1fr_1.4fr_0.5fr_0.7fr_1fr] gap-4 border-b border-white/[0.05] px-6 py-3">
              {["Label", "Property", "Floor", "Status", "Actions"].map((col) => (
                <p key={col} className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-600">{col}</p>
              ))}
            </div>
            <p className="px-6 py-2 text-[11px] text-slate-600">{filtered.length} units</p>
            <div className="divide-y divide-white/[0.04]">
              {filtered.map((unit) => {
                const property = properties.find((p) => p.id === unit.propertyId);
                const isOccupied = unit.occupancy === "occupied";
                return (
                  <div key={unit.id} className="sm:grid sm:grid-cols-[1fr_1.4fr_0.5fr_0.7fr_1fr] sm:items-center sm:gap-4 px-6 py-4 transition hover:bg-white/[0.02]">
                    <p className="text-sm font-semibold text-slate-200">{unit.label}</p>
                    <p className="mt-1 text-sm text-slate-500 sm:mt-0">{property?.name ?? "—"}</p>
                    <p className="mt-1 text-sm text-slate-500 sm:mt-0">{unit.floor}</p>
                    <div className="mt-1 flex items-center gap-2 sm:mt-0">
                      <div className={`h-1.5 w-1.5 rounded-full shadow-lg ${isOccupied ? "bg-emerald-500 shadow-emerald-500/40" : "bg-slate-600"}`} />
                      <span className={`text-[11px] font-semibold capitalize ${isOccupied ? "text-emerald-400/80" : "text-slate-600"}`}>{unit.occupancy}</span>
                    </div>
                    <div className="mt-2 flex items-center gap-2 sm:mt-0">
                      <button type="button" onClick={() => handleToggle(unit.id)} className="rounded-md px-3 py-1.5 text-[11px] font-semibold text-slate-400 ring-1 ring-white/[0.08] transition hover:bg-white/[0.04] hover:text-slate-200">
                        {isOccupied ? "Vacate" : "Occupy"}
                      </button>
                      <button type="button" onClick={() => handleRemove(unit.id)} className="rounded-md px-3 py-1.5 text-[11px] font-semibold text-rose-400/70 ring-1 ring-rose-500/15 transition hover:bg-rose-500/10 hover:text-rose-400">
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right: notifications panel */}
        <aside className="surface rounded-2xl p-5">
          <div className="flex items-center justify-between border-b border-white/[0.05] pb-4">
            <h3 className="eyebrow text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500">
              Activity Feed
            </h3>
            {/* Unread badge */}
            {NOTIFICATIONS.filter((n) => !n.read).length > 0 && (
              <span className="rounded-full bg-indigo-600/20 px-2 py-0.5 text-[10px] font-bold text-indigo-400 ring-1 ring-indigo-500/30">
                {NOTIFICATIONS.filter((n) => !n.read).length} new
              </span>
            )}
          </div>

          {/*
            Notification feed: each item has a type-coded dot, message,
            and timestamp. Unread items have slightly higher text brightness.
            This simulates a real live system event feed.
          */}
          <ul className="mt-4 space-y-0.5">
            {NOTIFICATIONS.map((n) => {
              const s = notifStyle[n.type] ?? notifStyle.occupancy;
              return (
                <li key={n.id} className={`flex items-start gap-3 rounded-xl px-3 py-3 transition hover:bg-white/[0.03] ${n.read ? "opacity-60" : ""}`}>
                  <div className={`mt-1.5 h-2 w-2 shrink-0 rounded-full shadow-lg ${s.dot}`} />
                  <div className="min-w-0">
                    <p className={`text-[12px] leading-5 ${n.read ? "text-slate-400" : "font-medium text-slate-200"}`}>
                      {n.message}
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      <span className={`text-[9px] font-bold uppercase tracking-wide ${s.label}`}>{n.type}</span>
                      <span className="text-[10px] text-slate-700">{n.timestamp.replace("T", " ")}</span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </aside>
      </div>
    </div>
  );
}
