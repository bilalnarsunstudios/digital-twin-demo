"use client";

import { BimAlert } from "@/lib/types";
import React from "react";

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

/* ─── Inline SVG blueprints ──────────────────────────────────────────────────
   Rendering SVGs inline (not via <img>) avoids browser restrictions on external
   SVG features like <pattern fill="url(#...)">. It also lets the hotspot marker
   be placed as a native SVG element using the same coordinate space.
   To swap to real blueprints: replace the JSX below with your actual SVG markup
   and update the hotspotX/Y values in bimData.ts to match device locations.
─────────────────────────────────────────────────────────────────────────────── */

function ApartmentFloor() {
  return (
    <>
      {/* Grid */}
      <defs>
        <pattern id="apgrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1e2d4a" strokeWidth="0.4"/>
        </pattern>
      </defs>
      <rect width="400" height="280" fill="#070c18"/>
      <rect width="400" height="280" fill="url(#apgrid)"/>
      {/* Outer walls */}
      <rect x="30" y="25" width="340" height="230" fill="none" stroke="#2a4a7a" strokeWidth="2.5"/>
      {/* Living Room */}
      <rect x="30" y="25" width="145" height="135" fill="#0b1628" stroke="#2a4a7a" strokeWidth="1.5"/>
      <text x="102" y="92" textAnchor="middle" fontFamily="monospace" fontSize="8" fill="#3d6ea8" letterSpacing="1">LIVING ROOM</text>
      {/* Kitchen */}
      <rect x="175" y="25" width="100" height="80" fill="#0a1422" stroke="#2a4a7a" strokeWidth="1.5"/>
      <text x="225" y="68" textAnchor="middle" fontFamily="monospace" fontSize="8" fill="#3d6ea8" letterSpacing="1">KITCHEN</text>
      {/* Gas meter icon */}
      <rect x="210" y="202" width="12" height="10" fill="none" stroke="#34d399" strokeWidth="1.2" rx="1"/>
      <circle cx="216" cy="207" r="2.5" fill="none" stroke="#34d399" strokeWidth="1"/>
      <text x="226" y="211" fontFamily="monospace" fontSize="6" fill="#34d399">GAS</text>
      {/* Bedroom 1 */}
      <rect x="275" y="25" width="95" height="80" fill="#0a1422" stroke="#2a4a7a" strokeWidth="1.5"/>
      <text x="322" y="68" textAnchor="middle" fontFamily="monospace" fontSize="8" fill="#3d6ea8" letterSpacing="1">BED 1</text>
      {/* Bedroom 2 */}
      <rect x="175" y="105" width="100" height="80" fill="#0a1422" stroke="#2a4a7a" strokeWidth="1.5"/>
      <text x="225" y="148" textAnchor="middle" fontFamily="monospace" fontSize="8" fill="#3d6ea8" letterSpacing="1">BED 2</text>
      {/* Electrical panel icon */}
      <rect x="282" y="100" width="13" height="13" fill="#0a1422" stroke="#f59e0b" strokeWidth="1.4" rx="1"/>
      <line x1="285" y1="106" x2="292" y2="106" stroke="#f59e0b" strokeWidth="1"/>
      <line x1="288" y1="103" x2="288" y2="109" stroke="#f59e0b" strokeWidth="1"/>
      <text x="298" y="110" fontFamily="monospace" fontSize="6" fill="#f59e0b">EB</text>
      {/* Smoke detector icon */}
      <circle cx="150" cy="154" r="5" fill="none" stroke="#f97316" strokeWidth="1.4"/>
      <line x1="147" y1="154" x2="153" y2="154" stroke="#f97316" strokeWidth="1"/>
      <text x="158" y="158" fontFamily="monospace" fontSize="6" fill="#f97316">SD</text>
      {/* Bedroom 3 */}
      <rect x="275" y="105" width="95" height="80" fill="#0a1422" stroke="#2a4a7a" strokeWidth="1.5"/>
      <text x="322" y="148" textAnchor="middle" fontFamily="monospace" fontSize="8" fill="#3d6ea8" letterSpacing="1">BED 3</text>
      {/* Feeder panel */}
      <rect x="265" y="78" width="15" height="12" fill="#0a1422" stroke="#f59e0b" strokeWidth="1.4" rx="1"/>
      <text x="268" y="87" fontFamily="monospace" fontSize="6" fill="#f59e0b">FP</text>
      {/* Bathrooms */}
      <rect x="30" y="160" width="70" height="55" fill="#09121f" stroke="#2a4a7a" strokeWidth="1.5"/>
      <text x="65" y="190" textAnchor="middle" fontFamily="monospace" fontSize="7" fill="#2a4070">BATH</text>
      <rect x="100" y="160" width="75" height="55" fill="#09121f" stroke="#2a4a7a" strokeWidth="1.5"/>
      <text x="137" y="190" textAnchor="middle" fontFamily="monospace" fontSize="7" fill="#2a4070">BATH 2</text>
      {/* Corridor */}
      <rect x="175" y="185" width="195" height="70" fill="#080f1c" stroke="#1e3060" strokeWidth="1" strokeDasharray="4 2"/>
      <text x="272" y="225" textAnchor="middle" fontFamily="monospace" fontSize="7" fill="#1e3a60">CORRIDOR</text>
      {/* Floor label */}
      <text x="200" y="270" textAnchor="middle" fontFamily="monospace" fontSize="7" fill="#1e3566" letterSpacing="2">RESIDENTIAL FLOOR PLAN · DEMO</text>
    </>
  );
}

function VillaGround() {
  return (
    <>
      <defs>
        <pattern id="vgrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1a2d1a" strokeWidth="0.4"/>
        </pattern>
      </defs>
      <rect width="400" height="280" fill="#070c10"/>
      <rect width="400" height="280" fill="url(#vgrid)"/>
      {/* Outer walls */}
      <rect x="25" y="25" width="350" height="230" fill="none" stroke="#2a5a2a" strokeWidth="2.5"/>
      {/* Utility room */}
      <rect x="25" y="140" width="110" height="115" fill="#091409" stroke="#2a5a2a" strokeWidth="1.5"/>
      <text x="80" y="200" textAnchor="middle" fontFamily="monospace" fontSize="8" fill="#3a7a3a" letterSpacing="1">UTILITY</text>
      <text x="80" y="212" textAnchor="middle" fontFamily="monospace" fontSize="8" fill="#3a7a3a" letterSpacing="1">ROOM</text>
      {/* Main Distribution Board */}
      <rect x="38" y="168" width="18" height="14" fill="#091409" stroke="#ef4444" strokeWidth="1.6" rx="1"/>
      <line x1="41" y1="175" x2="53" y2="175" stroke="#ef4444" strokeWidth="1"/>
      <line x1="47" y1="170" x2="47" y2="180" stroke="#ef4444" strokeWidth="1.5"/>
      <circle cx="47" cy="175" r="2" fill="#ef4444" opacity="0.5"/>
      <text x="60" y="179" fontFamily="monospace" fontSize="6.5" fill="#ef4444">MDB</text>
      {/* Garage */}
      <rect x="135" y="140" width="120" height="115" fill="#080e08" stroke="#2a5a2a" strokeWidth="1.5"/>
      <text x="195" y="200" textAnchor="middle" fontFamily="monospace" fontSize="8" fill="#3a7a3a" letterSpacing="1">GARAGE</text>
      <line x1="135" y1="255" x2="255" y2="255" stroke="#1e401e" strokeWidth="1"/>
      <line x1="155" y1="245" x2="235" y2="245" stroke="#1a341a" strokeWidth="0.8" strokeDasharray="6 2"/>
      {/* Garden */}
      <rect x="255" y="140" width="120" height="115" fill="#060c06" stroke="#1e401e" strokeWidth="1" strokeDasharray="5 3"/>
      <text x="315" y="200" textAnchor="middle" fontFamily="monospace" fontSize="8" fill="#1e401e" letterSpacing="1">GARDEN</text>
      {/* Main living */}
      <rect x="25" y="25" width="165" height="115" fill="#091409" stroke="#2a5a2a" strokeWidth="1.5"/>
      <text x="107" y="88" textAnchor="middle" fontFamily="monospace" fontSize="8" fill="#3a7a3a" letterSpacing="1">MAIN LIVING</text>
      {/* Kitchen */}
      <rect x="190" y="25" width="105" height="115" fill="#08120a" stroke="#2a5a2a" strokeWidth="1.5"/>
      <text x="242" y="88" textAnchor="middle" fontFamily="monospace" fontSize="8" fill="#3a7a3a" letterSpacing="1">KITCHEN</text>
      {/* Pool */}
      <rect x="295" y="25" width="80" height="115" fill="#070d0f" stroke="#1a3a50" strokeWidth="1" strokeDasharray="5 3"/>
      <ellipse cx="335" cy="82" rx="28" ry="38" fill="none" stroke="#1a3a50" strokeWidth="1"/>
      <text x="335" y="87" textAnchor="middle" fontFamily="monospace" fontSize="7" fill="#1a3a50">POOL</text>
      {/* Gas riser */}
      <circle cx="192" cy="240" r="5" fill="none" stroke="#34d399" strokeWidth="1.2"/>
      <text x="200" y="244" fontFamily="monospace" fontSize="6" fill="#34d399">GAS</text>
      {/* Floor label */}
      <text x="200" y="270" textAnchor="middle" fontFamily="monospace" fontSize="7" fill="#1e401e" letterSpacing="2">VILLA GROUND FLOOR · DEMO</text>
    </>
  );
}

function PlantRoom() {
  return (
    <>
      <defs>
        <pattern id="pgrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1e1a2e" strokeWidth="0.4"/>
        </pattern>
        <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#1a2040" strokeWidth="1"/>
        </pattern>
      </defs>
      <rect width="400" height="280" fill="#07060e"/>
      <rect width="400" height="280" fill="url(#pgrid)"/>
      {/* Outer shell */}
      <rect x="25" y="25" width="350" height="230" fill="none" stroke="#3a2a6a" strokeWidth="2.5"/>
      {/* Chiller A */}
      <rect x="40" y="40" width="130" height="80" fill="url(#hatch)" stroke="#5a3ab0" strokeWidth="1.8" rx="3"/>
      <text x="105" y="76" textAnchor="middle" fontFamily="monospace" fontSize="8" fill="#7a5ad0" letterSpacing="1">CHILLER A</text>
      <text x="105" y="90" textAnchor="middle" fontFamily="monospace" fontSize="7" fill="#5a3a90">CU-B1</text>
      {/* Chiller B */}
      <rect x="180" y="40" width="130" height="80" fill="url(#hatch)" stroke="#5a3ab0" strokeWidth="1.8" rx="3"/>
      <text x="245" y="76" textAnchor="middle" fontFamily="monospace" fontSize="8" fill="#7a5ad0" letterSpacing="1">CHILLER B</text>
      <text x="245" y="90" textAnchor="middle" fontFamily="monospace" fontSize="7" fill="#5a3a90">CU-B2</text>
      {/* Pump */}
      <rect x="320" y="40" width="45" height="80" fill="#08061a" stroke="#3a2a6a" strokeWidth="1.5" rx="2"/>
      <circle cx="342" cy="65" r="14" fill="none" stroke="#5a3ab0" strokeWidth="1.5"/>
      <circle cx="342" cy="65" r="5" fill="#5a3ab0" opacity="0.3"/>
      <text x="342" y="95" textAnchor="middle" fontFamily="monospace" fontSize="6" fill="#5a3ab0">PUMP</text>
      {/* Cooling tower */}
      <rect x="40" y="145" width="90" height="90" fill="#07061a" stroke="#3a2a6a" strokeWidth="1.5" rx="2"/>
      <text x="85" y="190" textAnchor="middle" fontFamily="monospace" fontSize="8" fill="#5a4a90">COOLING</text>
      <text x="85" y="202" textAnchor="middle" fontFamily="monospace" fontSize="8" fill="#5a4a90">TOWER</text>
      <circle cx="85" cy="165" r="12" fill="none" stroke="#3a2a6a" strokeWidth="1"/>
      <line x1="85" y1="153" x2="85" y2="177" stroke="#3a2a6a" strokeWidth="1"/>
      <line x1="73" y1="165" x2="97" y2="165" stroke="#3a2a6a" strokeWidth="1"/>
      {/* Switchboard */}
      <rect x="145" y="145" width="70" height="50" fill="#08060e" stroke="#4a3a80" strokeWidth="1.5"/>
      <text x="180" y="165" textAnchor="middle" fontFamily="monospace" fontSize="7" fill="#4a3a80">SWITCH</text>
      <text x="180" y="176" textAnchor="middle" fontFamily="monospace" fontSize="7" fill="#4a3a80">BOARD</text>
      {/* AHU */}
      <rect x="225" y="145" width="90" height="55" fill="url(#hatch)" stroke="#3a2a6a" strokeWidth="1.5" rx="2"/>
      <text x="270" y="175" textAnchor="middle" fontFamily="monospace" fontSize="8" fill="#5a4a90">AHU-1</text>
      {/* Pipes */}
      <line x1="170" y1="80" x2="180" y2="80" stroke="#2a3a6a" strokeWidth="2"/>
      <line x1="310" y1="80" x2="320" y2="80" stroke="#2a3a6a" strokeWidth="2"/>
      <line x1="342" y1="120" x2="342" y2="145" stroke="#2a3a6a" strokeWidth="2"/>
      {/* Floor label */}
      <text x="200" y="270" textAnchor="middle" fontFamily="monospace" fontSize="7" fill="#2a1a50" letterSpacing="2">PLANT ROOM · MECHANICAL LEVEL · DEMO</text>
    </>
  );
}

const BLUEPRINT_MAP: Record<string, () => React.ReactElement> = {
  "/blueprints/apartment-floor.svg": ApartmentFloor,
  "/blueprints/villa-ground.svg":    VillaGround,
  "/blueprints/plant-room.svg":      PlantRoom,
};

export function BlueprintPreview({ alert }: BlueprintPreviewProps) {
  const color = systemColor[alert.system] ?? "#6366f1";
  const label = systemLabel[alert.system] ?? alert.system;

  /*
    Convert hotspot percentage coords to SVG viewBox units (400 × 280).
    This places the marker as a native SVG element — perfectly accurate at
    any rendered size and no CSS absolute-positioning required.
  */
  const hx = (alert.hotspotX / 100) * 400;
  const hy = (alert.hotspotY / 100) * 280;

  const BlueprintContent = BLUEPRINT_MAP[alert.blueprintAsset];

  return (
    <div className="mt-4 overflow-hidden rounded-xl bg-black/20 ring-1 ring-white/[0.08]">
      {/* ── Blueprint SVG ────────────────────────────────────────── */}
      <div className="w-full">
        <svg
          viewBox="0 0 400 280"
          className="block w-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Blueprint room/zone content */}
          {BlueprintContent ? <BlueprintContent /> : (
            <>
              <rect width="400" height="280" fill="#070c18"/>
              <text x="200" y="140" textAnchor="middle" fontFamily="monospace" fontSize="12" fill="#2a4a7a">
                Blueprint not found
              </text>
            </>
          )}

          {/*
            Hotspot marker rendered as native SVG elements.
            Three concentric circles: outer pulsing ring, mid ring, solid dot.
            Using SVG animate for the pulse — works inline without Tailwind.
          */}
          <g>
            {/* Outer pulse ring */}
            <circle cx={hx} cy={hy} r="18" fill={color} opacity="0">
              <animate attributeName="r" values="12;22;12" dur="2s" repeatCount="indefinite"/>
              <animate attributeName="opacity" values="0.3;0;0.3" dur="2s" repeatCount="indefinite"/>
            </circle>
            {/* Mid ring */}
            <circle cx={hx} cy={hy} r="10" fill="none" stroke={color} strokeWidth="1.5" opacity="0.7"/>
            {/* Solid dot */}
            <circle cx={hx} cy={hy} r="4" fill={color} opacity="0.95"/>
            {/* Glow */}
            <circle cx={hx} cy={hy} r="4" fill={color} opacity="0.4" filter="blur(3px)"/>
            {/* Crosshair lines */}
            <line x1={hx - 14} y1={hy} x2={hx - 6} y2={hy} stroke={color} strokeWidth="1" opacity="0.5"/>
            <line x1={hx + 6} y1={hy} x2={hx + 14} y2={hy} stroke={color} strokeWidth="1" opacity="0.5"/>
            <line x1={hx} y1={hy - 14} x2={hx} y2={hy - 6} stroke={color} strokeWidth="1" opacity="0.5"/>
            <line x1={hx} y1={hy + 6} x2={hx} y2={hy + 14} stroke={color} strokeWidth="1" opacity="0.5"/>
          </g>
        </svg>
      </div>

      {/* ── Device callout bar ──────────────────────────────────── */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-t border-white/[0.06] bg-black/10 px-4 py-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: color, boxShadow: `0 0 6px ${color}` }}/>
            <p className="text-[11px] font-bold uppercase tracking-[0.1em]" style={{ color }}>
              {label} · {alert.severity}
            </p>
          </div>
          <p className="mt-1 text-sm font-medium text-slate-200">{alert.deviceLabel}</p>
          <p className="mt-0.5 text-[11px] text-slate-500">{alert.locationLabel}</p>
        </div>
        <span className="shrink-0 self-end rounded-md bg-white/[0.03] px-2 py-1 text-[9px] font-semibold uppercase tracking-wider text-slate-700 ring-1 ring-white/[0.05]">
          Demo blueprint
        </span>
      </div>
    </div>
  );
}
