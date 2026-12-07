"use client";

import { useTextSize, useTheme } from "@/lib/prefs";
import { cn } from "@/lib/cn";

/**
 * Text size A- / A / A+ and the high-contrast toggle. Used in the footer,
 * the utility bar (compact, on navy) and the phone menu (on navy).
 */
const enLabels = { group: "Text size and contrast", size: "Text size", down: "Decrease text size", reset: "Reset text size", up: "Increase text size", upMax: "Increase text size (already the largest)", contrast: "High contrast" };
export type TextControlLabels = typeof enLabels;

export function TextControls({ inverse, compact, className, labels = enLabels }: { inverse?: boolean; compact?: boolean; className?: string; labels?: TextControlLabels }) {
  const { step, up, down, reset } = useTextSize();
  const { theme, toggleContrast } = useTheme();
  // Larger targets outside the 38px bar: a tester with a hand tremor had to aim twice.
  const btn = cn("inline-flex items-center justify-center rounded-[6px] border transition-colors", compact ? "min-h-7 min-w-8 px-1.5" : "min-h-10 min-w-10 px-2.5", inverse ? "border-white/35 hover:border-white" : "border-border hover:border-sky");
  return (
    <div role="group" aria-label={labels.group} className={cn("flex items-center gap-1.5", inverse ? "text-white" : "text-muted", className)}>
      <span className={cn("mr-1 whitespace-nowrap", compact && "rm-tc-label")}>{labels.size}</span>
      <button type="button" onClick={down} aria-label={labels.down} disabled={step === 0} className={cn(btn, "disabled:opacity-50")}>
        A-
      </button>
      <button type="button" onClick={reset} aria-label={labels.reset} aria-pressed={step === 0} className={cn(btn, step === 0 && (inverse ? "bg-white text-ink" : "bg-ink text-white"))}>
        A
      </button>
      <button type="button" onClick={up} aria-label={step === 2 ? labels.upMax : labels.up} aria-disabled={step === 2 || undefined} className={cn(btn, step > 0 && (inverse ? "bg-white text-ink" : "bg-ink text-white"))}>
        {/* Shows the level: testers could not tell whether a second press worked. */}
        {step === 2 ? "A++" : "A+"}
      </button>
      <button
        type="button"
        onClick={toggleContrast}
        aria-pressed={theme === "contrast"}
        className={cn("whitespace-nowrap rounded-[6px] border transition-colors", compact ? "px-2 py-0.5" : "px-2.5 py-1", theme === "contrast" ? (inverse ? "border-white bg-white text-ink" : "border-ink bg-ink text-white") : inverse ? "border-white/35 hover:border-white" : "border-border hover:border-sky")}
      >
        {labels.contrast}
      </button>
    </div>
  );
}
