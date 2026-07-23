"use client";

type Props = {
  label?: string;
  value: string;
  onChange: (value: string) => void;
};

export function ColorPicker({ label, value, onChange }: Props) {
  return (
    <div>
      {label ? <label className="label">{label}</label> : null}
      <div className="flex items-center gap-3">
        <input
          type="color"
          value={value || "#000000"}
          onChange={(e) => onChange(e.target.value)}
          className="h-10 w-14 cursor-pointer rounded border border-slate-200 bg-white p-1"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="field max-w-[160px] font-mono"
          placeholder="#000000"
        />
      </div>
    </div>
  );
}
