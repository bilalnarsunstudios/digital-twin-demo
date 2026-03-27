"use client";

import { ApartmentSelector } from "@/components/bim/ApartmentSelector";
import { ApartmentUnit, UnitTelemetry } from "@/lib/types";
import { useState } from "react";

interface SystemTrendsProps {
  telemetry: UnitTelemetry | null;
  units: ApartmentUnit[];
  selectedUnitId: string;
  onUnitChange: (value: string) => void;
}

interface LineChartProps {
  title: string;
  unit: string;
  color: string;
  points: { time: string; value: number }[];
}

function LineChart({ title, unit, color, points }: LineChartProps) {
  const w = 320;
  const h = 130;
  const pad = { top: 14, right: 16, bottom: 14, left: 16 };
  const innerW = w - pad.left - pad.right;
  const innerH = h - pad.top - pad.bottom;

  const maxV = Math.max(...points.map((p) => p.value));
  const minV = Math.min(...points.map((p) => p.value));
  const range = maxV - minV || 1;

  const coords = points.map((p, i) => ({
    x: pad.left + (i / Math.max(points.length - 1, 1)) * innerW,
    y: pad.top + innerH - ((p.value - minV) / range) * innerH,
  }));

  const lineStr = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
  const areaStr = `${lineStr} ${(w - pad.right).toFixed(1)},${(h - pad.bottom).toFixed(1)} ${pad.left.toFixed(1)},${(h - pad.bottom).toFixed(1)}`;

  const last = points[points.length - 1];
  const delta = points.length > 1 ? last.value - points[0].value : 0;
  const isUp = delta >= 0;

  const gradId = `area-${title.toLowerCase().replace(/\s+/g, "-")}`;
  const glowId = `glow-${title.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <article className="relative overflow-hidden surface rounded-2xl">
      <div className="absolute inset-x-0 top-0 h-[2px]" style={{ background: color }} />
      <div className="p-5 pb-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-600">{title}</p>
            <p className="mt-1 text-3xl font-semibold leading-none text-white">
              {last?.value ?? "–"}
              <span className="ml-1 text-sm font-normal text-slate-500">{unit}</span>
            </p>
          </div>
          <div className={`mt-0.5 flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold ${isUp ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"}`}>
            <span>{isUp ? "↑" : "↓"}</span>
            <span>{Math.abs(delta).toFixed(1)}</span>
          </div>
        </div>

        <svg viewBox={`0 0 ${w} ${h}`} className="mt-4 h-[130px] w-full overflow-visible">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.25" />
              <stop offset="60%" stopColor={color} stopOpacity="0.06" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </linearGradient>
            <filter id={glowId} x="-20%" y="-50%" width="140%" height="200%">
              <feGaussianBlur stdDeviation="3" result="blur" />
            </filter>
          </defs>
          {[0.25, 0.5, 0.75].map((r) => (
            <line key={r} x1={pad.left} y1={pad.top + innerH * r} x2={w - pad.right} y2={pad.top + innerH * r} stroke="rgba(255,255,255,0.03)" />
          ))}
          <polygon points={areaStr} fill={`url(#${gradId})`} />
          <polyline fill="none" stroke={color} strokeWidth="8" points={lineStr} strokeLinejoin="round" strokeLinecap="round" strokeOpacity="0.1" filter={`url(#${glowId})`} />
          <polyline fill="none" stroke={color} strokeWidth="2" points={lineStr} strokeLinejoin="round" strokeLinecap="round" />
          {coords.map((c, i) => (
            <circle key={points[i].time} cx={c.x} cy={c.y} r="2.5" fill={color} className="opacity-80" />
          ))}
        </svg>

        <div className="mt-1 flex justify-between text-[10px] text-slate-700">
          {points.map((p) => <span key={p.time}>{p.time}</span>)}
        </div>
      </div>
    </article>
  );
}

type TrendView = "systems" | "environment";

const viewConfig: Record<TrendView, { label: string }> = {
  systems:     { label: "Core Systems" },
  environment: { label: "Environment" },
};

export function SystemTrends({ telemetry, units, selectedUnitId, onUnitChange }: SystemTrendsProps) {
  /*
    Two view sets: "Core Systems" (electrical, water, gas) and "Environment"
    (temperature + two derived metrics). Toggling replaces the 3 charts without
    changing the section's structural footprint — avoids layout shift.
  */
  const [view, setView] = useState<TrendView>("systems");

  if (!telemetry) {
    return (
      <div className="surface rounded-2xl p-6 text-sm text-slate-600">
        No telemetry data for the selected unit.
      </div>
    );
  }

  return (
    <section>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h3 className="eyebrow text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500">
            Unit Telemetry
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            Select a unit here to inspect live telemetry and derived environment trends.
          </p>
        </div>

        <div className="flex flex-wrap items-end gap-3">
          <ApartmentSelector units={units} selectedUnitId={selectedUnitId} onChange={onUnitChange} />

          {/* View toggle — grouped beside the unit filter since both affect the charts below */}
          <div className="inline-flex rounded-lg bg-white/[0.04] p-0.5 ring-1 ring-white/[0.07]">
            {(Object.entries(viewConfig) as [TrendView, { label: string }][]).map(([key, cfg]) => (
              <button
                key={key}
                type="button"
                onClick={() => setView(key)}
                className={`rounded-md px-3 py-1.5 text-[11px] font-semibold transition ${
                  view === key
                    ? "bg-white/[0.08] text-white shadow-sm"
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                {cfg.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {view === "systems" ? (
          <>
            <LineChart title="Electrical Load" unit="kW"  color="#f59e0b" points={telemetry.electricalLoad} />
            <LineChart title="Water Flow"      unit="L/m" color="#38bdf8" points={telemetry.waterFlow} />
            <LineChart title="Gas Pressure"    unit="bar" color="#34d399" points={telemetry.gasPressure} />
          </>
        ) : (
          <>
            <LineChart title="Temperature"     unit="°C"  color="#fb923c" points={telemetry.temperature} />
            {/* Energy usage: electrical load re-expressed — same data, different framing */}
            <LineChart title="Energy Usage"    unit="kWh" color="#a78bfa" points={telemetry.electricalLoad.map((p) => ({ time: p.time, value: +(p.value * 0.25).toFixed(1) }))} />
            {/* Occupancy index: derived from water flow as a proxy */}
            <LineChart title="Occupancy Index" unit="%"   color="#67e8f9" points={telemetry.waterFlow.map((p) => ({ time: p.time, value: Math.min(100, Math.round(p.value * 1.9)) }))} />
          </>
        )}
      </div>
    </section>
  );
}
