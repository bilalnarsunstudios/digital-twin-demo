import { ZoneSystemStatus } from "@/lib/types";

interface BimHealthCardsProps {
  statuses: ZoneSystemStatus[];
}

export function BimHealthCards({ statuses }: BimHealthCardsProps) {
  const healthy = statuses.filter((s) => s.health === "healthy").length;
  const warning = statuses.filter((s) => s.health === "warning").length;
  const critical = statuses.filter((s) => s.health === "critical").length;
  const zones = new Set(statuses.map((s) => s.zoneId)).size;
  const total = statuses.length;
  const healthPct = total ? Math.round((healthy / total) * 100) : 0;

  return (
    /*
      Asymmetric layout: the left "hero" panel shows the single most important
      number (overall health %) at large scale. The right panel breaks it down
      into component counts. Same asymmetry principle as CrmKpis.
    */
    <div className="grid gap-4 xl:grid-cols-[1fr_2.4fr]">
      {/* ── Hero: overall system health score ──────────────────────── */}
      <article className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-white/[0.05] to-transparent p-8 min-h-[170px]">
        {/* Ambient glow — colour adapts to health state */}
        <div
          className={`pointer-events-none absolute -right-8 -top-8 h-56 w-56 rounded-full blur-3xl ${
            critical > 0
              ? "bg-rose-600/[0.09]"
              : warning > 0
                ? "bg-amber-600/[0.08]"
                : "bg-emerald-600/[0.07]"
          }`}
        />
        <div className="relative">
          <p className="text-[11px] font-bold uppercase tracking-[0.13em] text-slate-500">
            Systems Health
          </p>
          <p
            className={`mt-3 text-[72px] font-semibold leading-none tracking-tight ${
              critical > 0 ? "text-rose-400" : warning > 0 ? "text-amber-400" : "text-emerald-400"
            }`}
          >
            {healthPct}%
          </p>
          <p className="mt-4 text-[12px] text-slate-600">{zones} monitored zones · {total} checks</p>
        </div>
      </article>

      {/* ── Supporting counts ───────────────────────────────────────── */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {([
          {
            label: "Healthy",
            value: healthy,
            topBar: "from-emerald-500 to-teal-500",
            eyebrow: "text-emerald-400/70",
            dot: "bg-emerald-500 shadow-emerald-500/40",
          },
          {
            label: "Warning",
            value: warning,
            topBar: "from-amber-500 to-orange-500",
            eyebrow: "text-amber-400/70",
            dot: "bg-amber-500 shadow-amber-500/40",
          },
          {
            label: "Critical",
            value: critical,
            topBar: "from-rose-500 to-red-500",
            eyebrow: "text-rose-400/70",
            dot: "bg-rose-500 shadow-rose-500/40",
          },
        ] as const).map((c) => (
          <article
            key={c.label}
            className="relative overflow-hidden rounded-2xl surface p-6 transition hover:bg-white/[0.05]"
          >
            <div className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${c.topBar}`} />
            <div className="flex items-center gap-2">
              <div className={`h-2 w-2 rounded-full shadow-lg ${c.dot}`} />
              <p className={`text-[11px] font-bold uppercase tracking-[0.1em] ${c.eyebrow}`}>{c.label}</p>
            </div>
            <p className="mt-3 text-[42px] font-semibold leading-none text-white">{c.value}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
