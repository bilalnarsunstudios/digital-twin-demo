import { BimAlert } from "@/lib/types";

interface BlueprintPreviewProps {
  alert: BimAlert;
}

const systemColor: Record<string, string> = {
  electrical: "#f59e0b",
  fire:       "#f97316",
  gas:        "#34d399",
  hvac:       "#a78bfa",
  water:      "#38bdf8",
};

const systemLabel: Record<string, string> = {
  electrical: "Electrical",
  fire:       "Fire Safety",
  gas:        "Gas",
  hvac:       "HVAC",
  water:      "Water",
};

const severityRing: Record<string, string> = {
  critical: "ring-rose-500/40",
  high:     "ring-orange-500/30",
  medium:   "ring-amber-500/25",
  low:      "ring-sky-500/20",
};

export function BlueprintPreview({ alert }: BlueprintPreviewProps) {
  const color = systemColor[alert.system] ?? "#6366f1";
  const label = systemLabel[alert.system] ?? alert.system;
  const ring  = severityRing[alert.severity] ?? "ring-white/10";

  /*
    hotspotX / hotspotY are stored as percentages (0–100) of the blueprint
    viewBox, making them resolution-independent. They map directly to CSS
    left/top on the relative container so the marker stays accurate at any
    rendered size.
    To replace with real blueprints: keep the same percentage convention —
    measure device location as % of the plan image width/height.
  */
  const hotspotStyle = {
    left:   `${alert.hotspotX}%`,
    top:    `${alert.hotspotY}%`,
    color,
  } as React.CSSProperties;

  return (
    <div className={`mt-4 overflow-hidden rounded-xl ring-1 ${ring} bg-black/30`}>
      {/* ── Blueprint viewport ──────────────────────────────────── */}
      <div className="relative w-full">
        {/* The SVG blueprint image — fills full width, aspect-ratio preserved */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={alert.blueprintAsset}
          alt={`Blueprint for ${alert.locationLabel}`}
          className="block w-full"
          draggable={false}
        />

        {/*
          Hotspot marker: three rings + centre dot.
          Outer ring pulses via keyframes defined in globals.css.
          transform: translate(-50%, -50%) centres the marker on the coordinate.
        */}
        <span
          className="pointer-events-none absolute"
          style={hotspotStyle}
        >
          {/* Outermost pulse ring */}
          <span
            className="absolute block rounded-full opacity-30 animate-ping"
            style={{
              width: 36,
              height: 36,
              left: -18,
              top: -18,
              background: color,
            }}
          />
          {/* Mid ring */}
          <span
            className="absolute block rounded-full"
            style={{
              width: 20,
              height: 20,
              left: -10,
              top: -10,
              border: `1.5px solid ${color}`,
              background: `${color}18`,
            }}
          />
          {/* Inner solid dot */}
          <span
            className="absolute block rounded-full"
            style={{
              width: 8,
              height: 8,
              left: -4,
              top: -4,
              background: color,
              boxShadow: `0 0 10px 2px ${color}80`,
            }}
          />
        </span>
      </div>

      {/* ── Device callout bar ──────────────────────────────────── */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-t border-white/[0.06] bg-black/20 px-4 py-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            {/* Colour-coded system dot */}
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full"
              style={{ background: color, boxShadow: `0 0 6px ${color}` }}
            />
            <p className="text-[11px] font-bold uppercase tracking-[0.1em]" style={{ color }}>
              {label} · {alert.severity}
            </p>
          </div>
          <p className="mt-1 text-sm font-medium text-slate-200">{alert.deviceLabel}</p>
          <p className="mt-0.5 text-[11px] text-slate-500">{alert.locationLabel}</p>
        </div>

        {/* Replace prompt — disappears when real plans are wired in */}
        <span className="shrink-0 self-end rounded-md bg-white/[0.03] px-2 py-1 text-[9px] font-semibold uppercase tracking-wider text-slate-700 ring-1 ring-white/[0.05]">
          Demo blueprint
        </span>
      </div>
    </div>
  );
}
