"use client";

import { cn } from "@/lib/utils/cn";

export interface FlameSegment {
  label: string;
  ms: number;
  jank?: boolean;
}

interface MiniFlameChartProps {
  segments: FlameSegment[];
  budgetMs?: number;
  className?: string;
}

export function MiniFlameChart({
  segments,
  budgetMs = 16.67,
  className,
}: MiniFlameChartProps) {
  const total = Math.max(
    budgetMs,
    segments.reduce((s, x) => s + x.ms, 0)
  );
  return (
    <div
      className={cn(
        "rounded-lg border border-[var(--bg-tertiary)] bg-[var(--bg-primary)] p-3 font-mono text-[10px]",
        className
      )}
    >
      <div className="mb-1 flex justify-between text-[var(--text-muted)]">
        <span>Frame shape (teaching model)</span>
        <span>{budgetMs.toFixed(2)} ms budget @ 60fps</span>
      </div>
      <div className="flex h-8 w-full overflow-hidden rounded bg-black/40">
        {segments.map((seg, i) => (
          <div
            key={`${seg.label}-${i}`}
            title={`${seg.label}: ~${seg.ms}ms (illustrative)`}
            className={cn(
              "flex items-end justify-center border-r border-black/30 px-0.5 pb-1 text-[8px] text-white/90",
              seg.jank ? "bg-[var(--error)]" : "bg-[var(--accent-teal)]/80"
            )}
            style={{ width: `${(seg.ms / total) * 100}%`, minWidth: 4 }}
          >
            <span className="truncate [writing-mode:vertical-rl] rotate-180">
              {seg.label}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-1.5 text-[9px] text-[var(--text-muted)]">
        Purple &quot;Layout&quot; bars in Chrome Performance are real; widths
        here are not measured from your GPU — they show the *story* (fat Layout
        when interleaved).
      </p>
    </div>
  );
}
