import { Client, Reservation } from "@/lib/types";

interface CrmKpisProps {
  clients: Client[];
  reservations: Reservation[];
}

export function CrmKpis({ clients, reservations }: CrmKpisProps) {
  const activeLeads = clients.filter((c) => !c.leadStage.startsWith("closed")).length;
  const confirmed = reservations.filter((r) => r.status === "confirmed" || r.status === "completed").length;
  const conversionRate = clients.length ? Math.round((confirmed / clients.length) * 100) : 0;
  const followUps = clients.filter((c) => c.leadStage === "proposal" || c.leadStage === "negotiation").length;

  return (
    /*
      Asymmetric hero layout: one large featured stat on the left anchors the zone
      visually, while the three supporting stats form a right panel. This avoids the
      "four equal boxes" pattern and creates a clear primary → secondary reading order.
    */
    <div className="grid gap-4 xl:grid-cols-[1fr_2.4fr]">
      {/* ── Hero stat: Active Leads ─────────────────────────────────── */}
      <article className="relative overflow-hidden rounded-2xl border border-indigo-500/[0.12] bg-gradient-to-br from-indigo-950/55 via-indigo-950/20 to-transparent p-8 min-h-[170px]">
        {/* Radial glow anchor */}
        <div className="pointer-events-none absolute -right-8 -top-8 h-56 w-56 rounded-full bg-indigo-600/[0.1] blur-3xl" />
        <div className="relative">
          <p className="text-[11px] font-bold uppercase tracking-[0.13em] text-indigo-400/75">Active Leads</p>
          <p className="mt-3 text-[72px] font-semibold leading-none tracking-tight text-white">
            {activeLeads}
          </p>
          <p className="mt-4 text-[12px] text-slate-600">In active pipeline · not yet closed</p>
        </div>
      </article>

      {/* ── Supporting stats ────────────────────────────────────────── */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {([
          {
            label: "Confirmed",
            value: confirmed,
            sub: "reservations closed",
            topBar: "from-emerald-500 to-teal-500",
            eyebrow: "text-emerald-400/70",
          },
          {
            label: "Conversion",
            value: `${conversionRate}%`,
            sub: "of total pipeline",
            topBar: "from-sky-500 to-cyan-500",
            eyebrow: "text-sky-400/70",
          },
          {
            label: "Follow-ups",
            value: followUps,
            sub: "proposal & negotiation",
            topBar: "from-amber-500 to-orange-500",
            eyebrow: "text-amber-400/70",
          },
        ] as const).map((kpi) => (
          <article
            key={kpi.label}
            className="relative overflow-hidden rounded-2xl surface p-6 transition hover:bg-white/[0.05]"
          >
            {/* Thin accent bar — the only color on supporting cards */}
            <div className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${kpi.topBar}`} />
            <p className={`text-[11px] font-bold uppercase tracking-[0.1em] ${kpi.eyebrow}`}>{kpi.label}</p>
            <p className="mt-2.5 text-[42px] font-semibold leading-none tracking-tight text-white">{kpi.value}</p>
            <p className="mt-3 text-[11px] text-slate-600">{kpi.sub}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
