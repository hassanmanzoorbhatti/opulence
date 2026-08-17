import { Minus, Plus } from "lucide-react";

interface Props {
  value: number;
  onChange: (n: number) => void;
  min?: number;
  max?: number;
  label: string;
}

export function Stepper({ value, onChange, min = 0, max = 16, label }: Props) {
  return (
    <div>
      <div className="text-xs font-medium uppercase tracking-[0.15em] text-muted-ink">{label}</div>
      <div className="mt-2 flex items-center gap-4">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-border-gold text-ink transition-colors hover:bg-gold hover:text-ink disabled:opacity-30"
          aria-label={`Decrease ${label}`}
        >
          <Minus className="h-4 w-4" />
        </button>
        <div className="min-w-[2.5rem] text-center font-display text-3xl text-ink">{value}</div>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-border-gold text-ink transition-colors hover:bg-gold hover:text-ink disabled:opacity-30"
          aria-label={`Increase ${label}`}
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
