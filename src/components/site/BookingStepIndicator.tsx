import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = ["Journey", "Vehicle", "Details", "Confirm"];

interface Props {
  current: number; // 1-indexed
}

export function BookingStepIndicator({ current }: Props) {
  return (
    <div className="flex items-center gap-2 md:gap-3">
      {STEPS.map((label, i) => {
        const step = i + 1;
        const done = step < current;
        const active = step === current;
        return (
          <div key={label} className="flex flex-1 items-center gap-2 md:gap-3">
            <div className="flex items-center gap-2 md:gap-3 shrink-0">
              <div
                className={cn(
                  "grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-medium transition-colors",
                  done && "bg-gold text-ink",
                  active && "border-2 border-gold bg-paper text-ink",
                  !done && !active && "border border-border-gold bg-paper text-muted-ink",
                )}
              >
                {done ? <Check className="h-4 w-4" /> : step}
              </div>
              <span
                className={cn(
                  "hidden whitespace-nowrap text-xs uppercase tracking-[0.15em] md:inline",
                  active ? "text-ink" : "text-muted-ink",
                )}
              >
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 ? (
              <div className={cn("h-px flex-1", done ? "bg-gold" : "bg-border-gold")} />
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
