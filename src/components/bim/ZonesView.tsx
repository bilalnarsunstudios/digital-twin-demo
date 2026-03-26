import { ZoneSystemStatus } from "@/lib/types";

interface ZonesViewProps {
  statuses: ZoneSystemStatus[];
}

const healthStyle = {
  healthy:  { dot: "bg-emerald-500 shadow-emerald-500/40", text: "text-emerald-400/80", tint: "", border: "border-white/[0.07]" },
  warning:  { dot: "bg-amber-500 shadow-amber-500/40",   text: "text-amber-400/80",   tint: "bg-amber-950/[0.12]",  border: "border-amber-500/[0.15]" },
  critical: { dot: "bg-rose-500 shadow-rose-500/40",     text: "text-rose-400/80",    tint: "bg-rose-950/[0.18]",  border: "border-rose-500/[0.20]" },
};

const systemIcon: Record<string, string> = {
  electrical: "⚡",
  fire:       "🔥",
  gas:        "⛽",
  hvac:       "❄️",
  water:      "💧",
};

export function ZonesView({ statuses }: ZonesViewProps) {
  /*
    Group individual system statuses by zone so each tile represents one
    physical location with all its systems shown as sub-rows.
  */
  const zoneMap = new Map<string, ZoneSystemStatus[]>();
  for (const s of statuses) {
    if (!zoneMap.has(s.zoneId)) zoneMap.set(s.zoneId, []);
    zoneMap.get(s.zoneId)!.push(s);
  }

  const zones = Array.from(zoneMap.entries()).map(([zoneId, systems]) => {
    /* Dominant health = worst of all systems in this zone */
    const dominant =
      systems.some((s) => s.health === "critical") ? "critical" :
      systems.some((s) => s.health === "warning")  ? "warning"  :
      "healthy";
    return { zoneId, systems, dominant, zoneName: systems[0]?.zoneName ?? zoneId };
  });

  return (
    <section>
      <h3 className="eyebrow mb-5 text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500">
        Zone Grid
      </h3>
      {/*
        Asymmetric auto-fill grid: tiles aren't forced into equal sizes.
        Each tile height grows with the number of systems inside it.
        The visual weight of a critical tile (rose tint + border) immediately
        draws the eye compared to a neutral healthy tile.
      */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {zones.map(({ zoneId, zoneName, systems, dominant }) => {
          const hs = healthStyle[dominant as keyof typeof healthStyle];
          return (
            <article
              key={zoneId}
              className={`rounded-2xl border p-5 transition hover:brightness-110 ${hs.tint || "bg-white/[0.03]"} ${hs.border}`}
            >
              {/* Zone title + dominant status */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[12px] font-bold text-slate-200 leading-5">{zoneName}</p>
                  <p className="mt-0.5 text-[11px] text-slate-600">
                    {systems.length} system{systems.length !== 1 ? "s" : ""} monitored
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0 mt-0.5">
                  <div className={`h-2 w-2 rounded-full shadow-lg ${hs.dot}`} />
                  <span className={`text-[10px] font-bold uppercase tracking-wide ${hs.text}`}>
                    {dominant}
                  </span>
                </div>
              </div>

              {/* System sub-rows */}
              <div className="mt-4 space-y-2">
                {systems.map((s) => {
                  const sh = healthStyle[s.health as keyof typeof healthStyle];
                  return (
                    <div key={s.system} className="flex items-center justify-between rounded-lg bg-white/[0.03] px-3 py-2 ring-1 ring-white/[0.05]">
                      <div className="flex items-center gap-2">
                        <span className="text-sm leading-none">{systemIcon[s.system] ?? "◉"}</span>
                        <span className="text-[11px] font-semibold text-slate-400 capitalize">{s.system}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[11px] text-slate-600">
                          {s.metricLabel}: <span className="text-slate-400">{s.metricValue}</span>
                        </span>
                        <div className={`h-1.5 w-1.5 rounded-full shadow-lg ${sh.dot}`} />
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="mt-3 text-[10px] text-slate-700">
                Last inspected: {systems[systems.length - 1]?.lastInspection}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
