"use client";

import { useReducedMotion } from "@/lib/hooks/useReducedMotion";
import { cn } from "@/lib/utils/cn";
import dynamic from "next/dynamic";
import { useState } from "react";

const PipelineCycle3D = dynamic(
  () =>
    import("./PipelineCycle3D").then((m) => ({ default: m.PipelineCycle3D })),
  {
    ssr: false,
    loading: () => (
      <div
        className="flex h-[300px] w-full items-center justify-center rounded-xl border border-[var(--bg-tertiary)] bg-[var(--bg-secondary)] text-xs text-[var(--text-muted)]"
        aria-hidden
      >
        Loading 3D scene…
      </div>
    ),
  }
);

const STAGES = [
  { key: "js", label: "JavaScript", color: "#6366f1" },
  { key: "style", label: "Style", color: "#a855f7" },
  { key: "layout", label: "Layout", color: "#f59e0b" },
  { key: "paint", label: "Paint", color: "#22c55e" },
  { key: "composite", label: "Composite", color: "#06b6d4" },
] as const;

function PipelineFlat({ layoutStress }: { layoutStress: number }) {
  return (
    <div
      className="flex flex-wrap items-stretch justify-center gap-2 rounded-xl border border-[var(--bg-tertiary)] bg-[var(--bg-secondary)]/80 p-4"
      role="img"
      aria-label="Rendering pipeline stages in order"
    >
      {STAGES.map((s) => (
        <div
          key={s.key}
          className={cn(
            "rounded-lg border px-3 py-2 text-center text-[11px] font-semibold leading-tight transition-transform duration-150",
            s.key === "layout" && "ring-2 ring-[var(--warning)]/50"
          )}
          style={{
            borderColor: `${s.color}55`,
            background: `${s.color}22`,
            transform:
              s.key === "layout"
                ? `scale(${1 + layoutStress * 0.12})`
                : undefined,
          }}
        >
          {s.label}
        </div>
      ))}
    </div>
  );
}

/**
 * Interactive 3D (or flat fallback) view of the critical path. Turning up
 * “layout stress” exaggerates the Layout stage — a visual metaphor for how
 * large the layout impact feels when that work dominates the frame.
 */
export function PipelineExplorer() {
  const reduced = useReducedMotion();
  const [layoutStress, setLayoutStress] = useState(0.35);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="flex min-w-0 flex-1 flex-col gap-1 text-xs text-[var(--text-secondary)]">
          <span className="font-medium text-[var(--text-primary)]">
            Layout stage stress (visual metaphor)
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(layoutStress * 100)}
            onChange={(e) => setLayoutStress(Number(e.target.value) / 100)}
            className="w-full accent-[var(--warning)]"
          />
        </label>
        <p className="max-w-sm text-[11px] leading-relaxed text-[var(--text-muted)]">
          Interleaved reads and writes do not change this diagram — they make
          the real{" "}
          <strong className="text-[var(--text-secondary)]">Layout</strong> step
          fire synchronously, over and over, inside one script task.
        </p>
      </div>

      {reduced ? (
        <PipelineFlat layoutStress={layoutStress} />
      ) : (
        <div className="overflow-hidden rounded-xl border border-[var(--bg-tertiary)] bg-[#050508]">
          <PipelineCycle3D layoutStress={layoutStress} />
        </div>
      )}
    </div>
  );
}
