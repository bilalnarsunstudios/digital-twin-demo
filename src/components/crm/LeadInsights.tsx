import { Client } from "@/lib/types";

interface LeadInsightsProps {
  clients: Client[];
}

const STAGE_ORDER: Client["leadStage"][] = [
  "new", "qualified", "proposal", "negotiation", "closed_won", "closed_lost",
];

const stageConfig: Record<
  Client["leadStage"],
  { label: string; accent: string; bar: string; cardAccent: string }
> = {
  new:          { label: "New",          accent: "text-sky-400/70",     bar: "from-sky-500 to-sky-400",     cardAccent: "border-l-sky-500/50" },
  qualified:    { label: "Qualified",    accent: "text-indigo-400/70",  bar: "from-indigo-500 to-indigo-400", cardAccent: "border-l-indigo-500/50" },
  proposal:     { label: "Proposal",     accent: "text-violet-400/70",  bar: "from-violet-500 to-violet-400", cardAccent: "border-l-violet-500/50" },
  negotiation:  { label: "Negotiation",  accent: "text-amber-400/70",   bar: "from-amber-500 to-amber-400", cardAccent: "border-l-amber-500/50" },
  closed_won:   { label: "Closed Won",   accent: "text-emerald-400/70", bar: "from-emerald-500 to-emerald-400", cardAccent: "border-l-emerald-500/50" },
  closed_lost:  { label: "Lost",         accent: "text-slate-500",      bar: "from-slate-600 to-slate-500", cardAccent: "border-l-slate-600/50" },
};

function fmt(n: number) {
  return n >= 1_000_000
    ? `${(n / 1_000_000).toFixed(1)}M`
    : `${(n / 1_000).toFixed(0)}K`;
}

export function LeadInsights({ clients }: LeadInsightsProps) {
  const contactable = clients.filter((c) =>
    ["new", "qualified", "proposal", "negotiation"].includes(c.leadStage),
  ).length;
  const highIntent = clients.filter((c) =>
    ["proposal", "negotiation"].includes(c.leadStage),
  ).length;

  return (
    <section className="surface rounded-2xl overflow-hidden">
      {/* ── Section header + stats strip ───────────────────────────── */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.05] px-6 py-5">
        <h3 className="eyebrow text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500">
          Pipeline
        </h3>
        <div className="flex items-center gap-6 text-[11px]">
          <span className="text-slate-600">
            Contactable <span className="ml-1.5 font-semibold text-slate-400">{contactable}</span>
          </span>
          <span className="text-slate-600">
            High Intent <span className="ml-1.5 font-semibold text-amber-400/80">{highIntent}</span>
          </span>
          <span className="text-slate-600">
            Total <span className="ml-1.5 font-semibold text-slate-300">{clients.length}</span>
          </span>
        </div>
      </div>

      {/*
        Kanban board: horizontal-scroll columns, one per stage.
        Fixed column width (w-48) keeps cards dense without compressing them.
        Scrollbar is hidden — gesture-scrollable on touch, wheel on desktop.
      */}
      <div className="overflow-x-auto scrollbar-none px-4 pb-5 pt-4">
        <div className="flex gap-3" style={{ minWidth: "max-content" }}>
          {STAGE_ORDER.map((stage) => {
            const cfg = stageConfig[stage];
            const leads = clients.filter((c) => c.leadStage === stage);
            return (
              <div key={stage} className="w-48 shrink-0">
                {/* Column header */}
                <div className="mb-3 flex items-center justify-between px-1">
                  <span className={`text-[11px] font-bold uppercase tracking-[0.1em] ${cfg.accent}`}>
                    {cfg.label}
                  </span>
                  <span className="rounded-md bg-white/[0.04] px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 ring-1 ring-white/[0.05]">
                    {leads.length}
                  </span>
                </div>

                {/* Thin stage-color divider under the column header */}
                <div className={`mb-3 h-[2px] rounded-full bg-gradient-to-r ${cfg.bar} opacity-60`} />

                {/* Lead cards */}
                <div className="space-y-2">
                  {leads.length === 0 ? (
                    <div className="rounded-xl bg-white/[0.015] px-3 py-4 text-center text-[11px] text-slate-700 ring-1 ring-white/[0.04]">
                      —
                    </div>
                  ) : (
                    leads.map((lead) => (
                      <div
                        key={lead.id}
                        className={`border-l-2 rounded-xl bg-white/[0.025] px-3 py-3 ring-1 ring-white/[0.04] transition hover:bg-white/[0.04] hover:ring-white/[0.07] ${cfg.cardAccent}`}
                      >
                        <p className="text-[12px] font-semibold leading-4 text-slate-200">
                          {lead.fullName}
                        </p>
                        <p className="mt-1 text-[11px] text-slate-600">{lead.nationality}</p>
                        <p className="mt-2 text-[11px] font-semibold text-slate-400">
                          AED {fmt(lead.preference.budgetMin)} – {fmt(lead.preference.budgetMax)}
                        </p>
                        <div className="mt-2 flex items-center justify-between gap-1">
                          <span className="rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide bg-white/[0.04] text-slate-600 ring-1 ring-white/[0.05]">
                            {lead.source}
                          </span>
                          <span className="text-[9px] text-slate-700">{lead.assignedAgent.split(" ")[0]}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
