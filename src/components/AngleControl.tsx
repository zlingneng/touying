import { useEffect, useId, useMemo, useState } from "react";

type Props = {
  label: string;
  valueDeg: number;
  onChange: (v: number) => void;
};

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export default function AngleControl({ label, valueDeg, onChange }: Props) {
  const id = useId();
  const [text, setText] = useState(String(Math.round(valueDeg)));
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setText(String(Math.round(valueDeg)));
    setHasError(false);
  }, [valueDeg]);

  const helper = useMemo(() => {
    const sign = valueDeg > 0 ? "+" : "";
    return `${sign}${Math.round(valueDeg)}°`;
  }, [valueDeg]);

  const commit = () => {
    const raw = text.trim();
    if (!raw) {
      setHasError(true);
      setText(String(Math.round(valueDeg)));
      return;
    }

    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) {
      setHasError(true);
      setText(String(Math.round(valueDeg)));
      return;
    }

    setHasError(false);
    onChange(clamp(parsed, -180, 180));
  };

  return (
    <div className="rounded-lg border border-white/10 bg-black/20 p-3">
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="text-xs font-medium text-zinc-200">
          {label}
        </label>
        <div className="font-mono text-xs text-[#9FB0C0]">{helper}</div>
      </div>

      <div className="mt-2 grid grid-cols-[1fr_90px] items-center gap-2">
        <input
          id={id}
          type="range"
          min={-180}
          max={180}
          step={1}
          value={valueDeg}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full accent-[#4DA3FF]"
        />

        <input
          type="text"
          inputMode="numeric"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === "Enter") commit();
            if (e.key === "Escape") {
              setHasError(false);
              setText(String(Math.round(valueDeg)));
              (e.target as HTMLInputElement).blur();
            }
          }}
          className={[
            "h-9 w-full rounded-md border bg-black/30 px-2 font-mono text-xs text-zinc-50 outline-none transition",
            hasError
              ? "border-[#FF5C5C]/70 focus:border-[#FF5C5C]"
              : "border-white/10 focus:border-white/20",
          ].join(" ")}
          aria-label={`${label} 角度输入（度）`}
        />
      </div>
    </div>
  );
}

