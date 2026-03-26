"use client";

import { Client, Property, Reservation } from "@/lib/types";
import { useState } from "react";

interface ReservationsTableProps {
  reservations: Reservation[];
  clients: Client[];
  properties: Property[];
}

type PendingAction = "none" | "followup_email" | "call_scheduled";

const statusStyle: Record<
  Reservation["status"],
  { border: string; badge: string; text: string }
> = {
  confirmed: { border: "border-l-emerald-500", badge: "bg-emerald-500/10 text-emerald-400 ring-emerald-500/20", text: "Confirmed" },
  pending:   { border: "border-l-amber-500",   badge: "bg-amber-500/10 text-amber-400 ring-amber-500/20",     text: "Pending" },
  cancelled: { border: "border-l-rose-500",    badge: "bg-rose-500/10 text-rose-400 ring-rose-500/20",       text: "Cancelled" },
  completed: { border: "border-l-sky-500",     badge: "bg-sky-500/10 text-sky-400 ring-sky-500/20",          text: "Completed" },
};

const actionStyle: Record<
  Exclude<PendingAction, "none">,
  { label: string; active: string; dot: string }
> = {
  followup_email: { label: "Follow-up Email", active: "bg-indigo-600/20 text-indigo-300 ring-indigo-500/30", dot: "bg-indigo-500" },
  call_scheduled: { label: "Call Scheduled",  active: "bg-emerald-600/15 text-emerald-300 ring-emerald-500/25", dot: "bg-emerald-500" },
};

export function ReservationsTable({ reservations, clients, properties }: ReservationsTableProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  /*
    pendingActions: per-reservation local state for inline action feedback.
    Simulates CRM action dispatch without a backend.
  */
  const [pendingActions, setPendingActions] = useState<Record<string, PendingAction>>({});

  function setAction(reservationId: string, action: PendingAction) {
    setPendingActions((prev) => ({ ...prev, [reservationId]: action }));
  }

  return (
    <section className="surface rounded-2xl overflow-hidden">
      {/* ── Section header ─────────────────────────────────────────── */}
      <div className="flex items-center justify-between border-b border-white/[0.05] px-6 py-5">
        <h3 className="eyebrow text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500">
          Reservations
        </h3>
        <span className="text-[11px] font-semibold text-slate-600">{reservations.length} total</span>
      </div>

      {/* ── Column headers ─────────────────────────────────────────── */}
      <div className="hidden sm:grid grid-cols-[1.2fr_1fr_1fr_0.85fr_0.7fr] gap-4 border-b border-white/[0.05] px-6 py-2.5">
        {["Reservation", "Client", "Property", "Deposit", "Status"].map((col) => (
          <p key={col} className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-600">{col}</p>
        ))}
      </div>

      {/* ── Rows ───────────────────────────────────────────────────── */}
      <div className="divide-y divide-white/[0.04]">
        {reservations.map((r) => {
          const client = clients.find((c) => c.id === r.clientId);
          const property = properties.find((p) => p.id === r.propertyId);
          const isOpen = expandedId === r.id;
          const s = statusStyle[r.status];
          const currentAction = pendingActions[r.id] ?? "none";

          return (
            <div key={r.id}>
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? null : r.id)}
                className={`group w-full border-l-2 px-6 py-4 text-left transition hover:bg-white/[0.025] sm:grid sm:grid-cols-[1.2fr_1fr_1fr_0.85fr_0.7fr] sm:items-center sm:gap-4 ${s.border}`}
              >
                <div>
                  <p className="text-sm font-semibold text-slate-200">{r.id}</p>
                  <p className="mt-0.5 text-[11px] text-slate-600">{r.unitCode} · {r.reservationDate}</p>
                </div>
                <p className="mt-2 text-sm font-medium text-indigo-400 sm:mt-0">{client?.fullName ?? "—"}</p>
                <p className="mt-2 text-sm text-slate-400 sm:mt-0">{property?.name ?? "—"}</p>
                <p className="mt-2 text-sm text-slate-400 sm:mt-0">AED {r.depositAmount.toLocaleString()}</p>
                <div className="mt-2 flex items-center gap-2 sm:mt-0">
                  <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ring-1 ${s.badge}`}>
                    {s.text}
                  </span>
                  {/* Show resolved action badge if set */}
                  {currentAction !== "none" && (
                    <span className="hidden sm:flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-semibold ring-1 bg-white/[0.04] text-slate-500 ring-white/[0.06]">
                      <span className={`h-1 w-1 rounded-full ${actionStyle[currentAction].dot}`} />
                      {actionStyle[currentAction].label}
                    </span>
                  )}
                </div>
              </button>

              {/* ── Expanded detail ───────────────────────────── */}
              {isOpen && client && (
                <div className={`border-l-2 bg-white/[0.015] px-6 pb-5 pt-3 ${s.border}`}>
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.1em] text-slate-600">Client</p>
                      <div className="space-y-1.5 text-sm text-slate-400">
                        <p>{client.fullName} · {client.nationality}</p>
                        <p className="text-slate-500">{client.phone}</p>
                        <p className="text-slate-500">{client.email}</p>
                        <p><span className="text-slate-600">Agent: </span>{client.assignedAgent}</p>
                        <p><span className="text-slate-600">Stage: </span>{client.leadStage.replace("_", " ")}</p>
                      </div>
                    </div>
                    <div>
                      <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.1em] text-slate-600">Preferences</p>
                      <div className="space-y-1.5 text-sm text-slate-400">
                        <p>AED {client.preference.budgetMin.toLocaleString()} – {client.preference.budgetMax.toLocaleString()}</p>
                        <p className="text-slate-500">{client.preference.preferredCommunities.join(", ")}</p>
                        <p className="text-slate-500">{client.preference.amenities.join(", ")}</p>
                        <p><span className="text-slate-600">Move-in: </span>{client.preference.moveInWindow}</p>
                      </div>
                    </div>
                  </div>

                  {client.notes && (
                    <p className="mt-4 rounded-lg bg-white/[0.03] px-4 py-3 text-sm text-slate-500 ring-1 ring-white/[0.05]">
                      {client.notes}
                    </p>
                  )}

                  {/*
                    Inline actions for pending reservations only.
                    Segmented control style — selecting one highlights it immediately.
                    No modal, no page reload: state lives locally and gives instant feedback.
                  */}
                  {r.status === "pending" && (
                    <div className="mt-4 flex items-center gap-3">
                      <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-600">
                        Action
                      </span>
                      <div className="inline-flex rounded-lg bg-white/[0.04] p-0.5 ring-1 ring-white/[0.07]">
                        {(["followup_email", "call_scheduled"] as const).map((action) => {
                          const isActive = currentAction === action;
                          return (
                            <button
                              key={action}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setAction(r.id, isActive ? "none" : action);
                              }}
                              className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[11px] font-semibold transition ${
                                isActive
                                  ? actionStyle[action].active + " ring-1"
                                  : "text-slate-500 hover:text-slate-300"
                              }`}
                            >
                              {isActive && (
                                <span className={`h-1.5 w-1.5 rounded-full ${actionStyle[action].dot}`} />
                              )}
                              {actionStyle[action].label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
