import { ApartmentUnit } from "@/lib/types";

interface ApartmentSelectorProps {
  units: ApartmentUnit[];
  selectedUnitId: string;
  onChange: (value: string) => void;
}

export function ApartmentSelector({ units, selectedUnitId, onChange }: ApartmentSelectorProps) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-medium uppercase tracking-wider text-slate-500">Unit</span>
      <select
        className="h-9 rounded-lg border border-white/10 bg-white/[0.04] px-3 text-sm text-slate-300 transition focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/30"
        value={selectedUnitId}
        onChange={(e) => onChange(e.target.value)}
      >
        {units.map((u) => (
          <option key={u.id} value={u.id}>
            {u.label} (Floor {u.floor}, {u.occupancy})
          </option>
        ))}
      </select>
    </label>
  );
}
