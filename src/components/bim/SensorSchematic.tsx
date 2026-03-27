"use client";

import { SystemName } from "@/lib/types";

interface SensorSchematicProps {
  system: SystemName;
  color: string;
  deviceLabel: string;
}

/* ─── Per-system technical schematics ───────────────────────────────────────
   Each SVG is a clean line-drawing of the physical device/sensor for that
   system type. Uses the system accent color so each one feels contextually
   linked to its alert. Designed for a 200×220 viewBox so they sit neatly
   in the right column of the expanded alert panel.
─────────────────────────────────────────────────────────────────────────── */

function ElectricalSchematic({ c }: { c: string }) {
  return (
    <>
      {/* Distribution board enclosure */}
      <rect x="55" y="30" width="90" height="130" rx="4" fill="none" stroke={c} strokeWidth="1.5" opacity="0.9"/>
      <rect x="60" y="35" width="80" height="120" rx="2" fill="none" stroke={c} strokeWidth="0.6" opacity="0.3"/>
      {/* DIN rail */}
      <rect x="65" y="48" width="70" height="4" rx="1" fill={c} opacity="0.4"/>
      {/* Breakers row 1 */}
      {[0,1,2,3].map(i => (
        <g key={i}>
          <rect x={67 + i*17} y="55" width="13" height="22" rx="2" fill="none" stroke={c} strokeWidth="1" opacity="0.7"/>
          <rect x={70 + i*17} y="63" width="7" height="5" rx="1" fill={c} opacity={i === 0 ? "0.9" : "0.3"}/>
          <line x1={73 + i*17} y1="55" x2={73 + i*17} y2="58" stroke={c} strokeWidth="1" opacity="0.5"/>
        </g>
      ))}
      {/* DIN rail 2 */}
      <rect x="65" y="85" width="70" height="4" rx="1" fill={c} opacity="0.4"/>
      {/* Breakers row 2 */}
      {[0,1,2,3].map(i => (
        <g key={i}>
          <rect x={67 + i*17} y="92" width="13" height="22" rx="2" fill="none" stroke={c} strokeWidth="1" opacity="0.7"/>
          <rect x={70 + i*17} y="100" width="7" height="5" rx="1" fill={c} opacity="0.3"/>
        </g>
      ))}
      {/* Main cable entry */}
      <line x1="100" y1="160" x2="100" y2="175" stroke={c} strokeWidth="2" opacity="0.6"/>
      <line x1="90" y1="175" x2="110" y2="175" stroke={c} strokeWidth="1.5" opacity="0.5"/>
      {/* Fault indicator — animated blink on top-left breaker */}
      <circle cx="73" cy="59" r="3" fill={c} opacity="0.9">
        <animate attributeName="opacity" values="0.9;0.1;0.9" dur="1.2s" repeatCount="indefinite"/>
      </circle>
      {/* Label strip */}
      <rect x="55" y="30" width="90" height="10" rx="2" fill={c} opacity="0.08"/>
      <text x="100" y="39" textAnchor="middle" fontFamily="monospace" fontSize="5.5" fill={c} opacity="0.8" letterSpacing="1">DISTRIBUTION BOARD</text>
      {/* Mounting ears */}
      <rect x="49" y="40" width="6" height="10" rx="1" fill="none" stroke={c} strokeWidth="0.8" opacity="0.4"/>
      <rect x="145" y="40" width="6" height="10" rx="1" fill="none" stroke={c} strokeWidth="0.8" opacity="0.4"/>
      <rect x="49" y="120" width="6" height="10" rx="1" fill="none" stroke={c} strokeWidth="0.8" opacity="0.4"/>
      <rect x="145" y="120" width="6" height="10" rx="1" fill="none" stroke={c} strokeWidth="0.8" opacity="0.4"/>
    </>
  );
}

function FireSchematic({ c }: { c: string }) {
  return (
    <>
      {/* Smoke detector body */}
      <circle cx="100" cy="95" r="52" fill="none" stroke={c} strokeWidth="1.5" opacity="0.7"/>
      <circle cx="100" cy="95" r="44" fill="none" stroke={c} strokeWidth="0.6" opacity="0.3"/>
      <circle cx="100" cy="95" r="30" fill="none" stroke={c} strokeWidth="1" opacity="0.5"/>
      {/* Vent slots */}
      {Array.from({length: 8}).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const r1 = 34, r2 = 42;
        return (
          <line
            key={i}
            x1={100 + r1 * Math.cos(angle)} y1={95 + r1 * Math.sin(angle)}
            x2={100 + r2 * Math.cos(angle)} y2={95 + r2 * Math.sin(angle)}
            stroke={c} strokeWidth="2" strokeLinecap="round" opacity="0.6"
          />
        );
      })}
      {/* LED indicator */}
      <circle cx="100" cy="95" r="6" fill={c} opacity="0.8">
        <animate attributeName="opacity" values="0.8;0.15;0.8" dur="2s" repeatCount="indefinite"/>
        <animate attributeName="r" values="6;8;6" dur="2s" repeatCount="indefinite"/>
      </circle>
      <circle cx="100" cy="95" r="3" fill={c} opacity="1"/>
      {/* Mounting bracket */}
      <rect x="88" y="34" width="24" height="8" rx="2" fill="none" stroke={c} strokeWidth="1" opacity="0.4"/>
      <line x1="95" y1="34" x2="95" y2="28" stroke={c} strokeWidth="1" opacity="0.4"/>
      <line x1="105" y1="34" x2="105" y2="28" stroke={c} strokeWidth="1" opacity="0.4"/>
      {/* Profile side view hint */}
      <path d="M48 147 Q100 155 152 147" fill="none" stroke={c} strokeWidth="1.5" opacity="0.5"/>
      <line x1="48" y1="143" x2="48" y2="147" stroke={c} strokeWidth="1" opacity="0.4"/>
      <line x1="152" y1="143" x2="152" y2="147" stroke={c} strokeWidth="1" opacity="0.4"/>
      {/* Label */}
      <text x="100" y="168" textAnchor="middle" fontFamily="monospace" fontSize="5.5" fill={c} opacity="0.7" letterSpacing="1">SMOKE DETECTOR</text>
    </>
  );
}

function GasSchematic({ c }: { c: string }) {
  return (
    <>
      {/* Meter body */}
      <rect x="55" y="50" width="90" height="100" rx="6" fill="none" stroke={c} strokeWidth="1.5" opacity="0.8"/>
      {/* Display window */}
      <rect x="63" y="60" width="74" height="28" rx="3" fill={c} opacity="0.06"/>
      <rect x="63" y="60" width="74" height="28" rx="3" fill="none" stroke={c} strokeWidth="0.8" opacity="0.5"/>
      {/* Reading digits */}
      {[0,1,2,3,4].map(i => (
        <rect key={i} x={66 + i*14} y="63" width="11" height="22" rx="2" fill="none" stroke={c} strokeWidth="0.5" opacity="0.4"/>
      ))}
      <text x="100" y="78" textAnchor="middle" fontFamily="monospace" fontSize="8" fill={c} opacity="0.9">0847.3</text>
      {/* Flow indicator */}
      <rect x="63" y="96" width="74" height="16" rx="2" fill="none" stroke={c} strokeWidth="0.8" opacity="0.4"/>
      <rect x="65" y="98" width="40" height="12" rx="1" fill={c} opacity="0.3">
        <animate attributeName="width" values="30;50;35;45;30" dur="4s" repeatCount="indefinite"/>
      </rect>
      <text x="100" y="109" textAnchor="middle" fontFamily="monospace" fontSize="5" fill={c} opacity="0.6">FLOW RATE</text>
      {/* Pipe connection top */}
      <rect x="88" y="30" width="24" height="20" rx="2" fill="none" stroke={c} strokeWidth="1.2" opacity="0.6"/>
      <line x1="94" y1="30" x2="94" y2="20" stroke={c} strokeWidth="1.5" opacity="0.5"/>
      <line x1="106" y1="30" x2="106" y2="20" stroke={c} strokeWidth="1.5" opacity="0.5"/>
      <line x1="90" y1="20" x2="110" y2="20" stroke={c} strokeWidth="2" opacity="0.5"/>
      {/* Pipe connection bottom */}
      <rect x="88" y="150" width="24" height="20" rx="2" fill="none" stroke={c} strokeWidth="1.2" opacity="0.6"/>
      <line x1="94" y1="170" x2="94" y2="180" stroke={c} strokeWidth="1.5" opacity="0.5"/>
      <line x1="106" y1="170" x2="106" y2="180" stroke={c} strokeWidth="1.5" opacity="0.5"/>
      {/* Pressure gauge */}
      <circle cx="140" cy="100" r="14" fill="none" stroke={c} strokeWidth="1" opacity="0.5"/>
      <circle cx="140" cy="100" r="10" fill="none" stroke={c} strokeWidth="0.5" opacity="0.3"/>
      <line x1="140" y1="100" x2="146" y2="93" stroke={c} strokeWidth="1.5" strokeLinecap="round" opacity="0.8"/>
      <text x="100" y="195" textAnchor="middle" fontFamily="monospace" fontSize="5.5" fill={c} opacity="0.7" letterSpacing="1">GAS METER</text>
    </>
  );
}

function HvacSchematic({ c }: { c: string }) {
  return (
    <>
      {/* Chiller unit body */}
      <rect x="30" y="45" width="140" height="100" rx="5" fill="none" stroke={c} strokeWidth="1.5" opacity="0.8"/>
      {/* Condenser coil lines */}
      {[0,1,2,3,4,5].map(i => (
        <line key={i} x1="38" y1={55 + i*10} x2="90" y2={55 + i*10} stroke={c} strokeWidth="1" opacity="0.35"/>
      ))}
      {/* Fan circle */}
      <circle cx="130" cy="95" r="28" fill="none" stroke={c} strokeWidth="1.2" opacity="0.6"/>
      {/* Fan blades */}
      {Array.from({length: 6}).map((_, i) => {
        const a = (i / 6) * Math.PI * 2;
        return (
          <line key={i}
            x1="130" y1="95"
            x2={130 + 22 * Math.cos(a)} y2={95 + 22 * Math.sin(a)}
            stroke={c} strokeWidth="1.5" strokeLinecap="round" opacity="0.5"
          />
        );
      })}
      <circle cx="130" cy="95" r="5" fill={c} opacity="0.5"/>
      {/* Refrigerant pipes */}
      <path d="M30 70 Q10 70 10 95 Q10 120 30 120" fill="none" stroke={c} strokeWidth="2" opacity="0.5"/>
      <path d="M170 70 Q190 70 190 95 Q190 120 170 120" fill="none" stroke={c} strokeWidth="2" opacity="0.5"/>
      {/* Pipe flanges */}
      <line x1="6" y1="66" x2="6" y2="74" stroke={c} strokeWidth="3" strokeLinecap="round" opacity="0.4"/>
      <line x1="6" y1="116" x2="6" y2="124" stroke={c} strokeWidth="3" strokeLinecap="round" opacity="0.4"/>
      <line x1="194" y1="66" x2="194" y2="74" stroke={c} strokeWidth="3" strokeLinecap="round" opacity="0.4"/>
      <line x1="194" y1="116" x2="194" y2="124" stroke={c} strokeWidth="3" strokeLinecap="round" opacity="0.4"/>
      {/* Efficiency indicator */}
      <rect x="38" y="155" width="124" height="12" rx="2" fill="none" stroke={c} strokeWidth="0.8" opacity="0.4"/>
      <rect x="40" y="157" width="80" height="8" rx="1" fill={c} opacity="0.3">
        <animate attributeName="width" values="75;85;78;80;75" dur="5s" repeatCount="indefinite"/>
      </rect>
      <text x="100" y="165" textAnchor="middle" fontFamily="monospace" fontSize="5" fill={c} opacity="0.7">EFFICIENCY 81%</text>
      <text x="100" y="195" textAnchor="middle" fontFamily="monospace" fontSize="5.5" fill={c} opacity="0.7" letterSpacing="1">CHILLER UNIT</text>
    </>
  );
}

function WaterSchematic({ c }: { c: string }) {
  return (
    <>
      {/* Pump body */}
      <circle cx="100" cy="90" r="50" fill="none" stroke={c} strokeWidth="1.5" opacity="0.7"/>
      <circle cx="100" cy="90" r="38" fill="none" stroke={c} strokeWidth="0.6" opacity="0.3"/>
      {/* Impeller */}
      {Array.from({length: 5}).map((_, i) => {
        const a = (i / 5) * Math.PI * 2;
        const x1 = 100 + 10 * Math.cos(a), y1 = 90 + 10 * Math.sin(a);
        const x2 = 100 + 32 * Math.cos(a + 0.3), y2 = 90 + 32 * Math.sin(a + 0.3);
        return <path key={i} d={`M${x1} ${y1} Q${(x1+x2)/2 + 5} ${(y1+y2)/2} ${x2} ${y2}`} fill="none" stroke={c} strokeWidth="1.5" opacity="0.6"/>;
      })}
      <circle cx="100" cy="90" r="8" fill={c} opacity="0.4"/>
      <circle cx="100" cy="90" r="4" fill={c} opacity="0.8">
        <animateTransform attributeName="transform" type="rotate" from="0 100 90" to="360 100 90" dur="3s" repeatCount="indefinite"/>
      </circle>
      {/* Inlet pipe */}
      <rect x="88" y="30" width="24" height="10" rx="2" fill="none" stroke={c} strokeWidth="1.2" opacity="0.5"/>
      <line x1="100" y1="30" x2="100" y2="15" stroke={c} strokeWidth="2.5" opacity="0.5"/>
      <line x1="94" y1="12" x2="106" y2="12" stroke={c} strokeWidth="2" opacity="0.4"/>
      {/* Outlet pipe */}
      <rect x="140" y="78" width="22" height="24" rx="2" fill="none" stroke={c} strokeWidth="1.2" opacity="0.5"/>
      <line x1="162" y1="90" x2="180" y2="90" stroke={c} strokeWidth="2.5" opacity="0.5"/>
      <line x1="183" y1="84" x2="183" y2="96" stroke={c} strokeWidth="2" opacity="0.4"/>
      {/* Flow arrows in pipe */}
      <text x="171" y="88" fontFamily="monospace" fontSize="7" fill={c} opacity="0.6">→</text>
      {/* Mounting base */}
      <rect x="70" y="140" width="60" height="8" rx="2" fill="none" stroke={c} strokeWidth="1" opacity="0.5"/>
      <rect x="78" y="148" width="8" height="14" rx="1" fill="none" stroke={c} strokeWidth="1" opacity="0.4"/>
      <rect x="114" y="148" width="8" height="14" rx="1" fill="none" stroke={c} strokeWidth="1" opacity="0.4"/>
      <line x1="66" y1="162" x2="134" y2="162" stroke={c} strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
      <text x="100" y="195" textAnchor="middle" fontFamily="monospace" fontSize="5.5" fill={c} opacity="0.7" letterSpacing="1">FLOW METER / PUMP</text>
    </>
  );
}

const SCHEMATICS: Record<SystemName, (props: { c: string }) => React.ReactElement> = {
  electrical: ElectricalSchematic,
  fire:       FireSchematic,
  gas:        GasSchematic,
  hvac:       HvacSchematic,
  water:      WaterSchematic,
};

export function SensorSchematic({ system, color, deviceLabel }: SensorSchematicProps) {
  const SchematicContent = SCHEMATICS[system];

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-600">
        Device Schematic
      </p>

      {/*
        Perspective wrapper — gives the rotation a genuine 3D depth feel.
        The SVG rotates around the Y axis (flipping left-to-right like a
        holographic display), driven by the .animate-spin-y keyframe.
        The glow ring behind it reinforces the "live sensor" aesthetic.
      */}
      <div className="relative flex items-center justify-center">
        {/* Ambient glow behind the schematic */}
        <div
          className="pointer-events-none absolute rounded-full blur-3xl"
          style={{
            width: 160,
            height: 160,
            background: `radial-gradient(circle, ${color}22 0%, transparent 70%)`,
          }}
        />

        <div className="animate-spin-y" style={{ transformOrigin: "center center" }}>
          <svg
            viewBox="0 0 200 220"
            width="180"
            height="198"
            xmlns="http://www.w3.org/2000/svg"
            style={{ display: "block" }}
          >
            {/* Dark background */}
            <rect width="200" height="220" fill="#07060e" rx="8"/>
            {/* Subtle dot grid */}
            {Array.from({ length: 10 }).map((_, row) =>
              Array.from({ length: 10 }).map((_, col) => (
                <circle
                  key={`${row}-${col}`}
                  cx={10 + col * 20}
                  cy={10 + row * 22}
                  r="0.7"
                  fill={color}
                  opacity="0.07"
                />
              ))
            )}
            {/* System-specific schematic */}
            <SchematicContent c={color} />
          </svg>
        </div>
      </div>

      {/* Device label */}
      <p className="text-center text-[11px] text-slate-500">{deviceLabel}</p>
    </div>
  );
}
