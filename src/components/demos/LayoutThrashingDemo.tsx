"use client";

import {
  MiniFlameChart,
  type FlameSegment,
} from "@/components/ui/MiniFlameChart";
import { cn } from "@/lib/utils/cn";
import { useCallback, useEffect, useRef, useState } from "react";

const BARS = 50;
const BAR_DATA = Array.from({ length: BARS }, () => Math.random() * 100 + 20);

const NODES = 48;
/** Extra write→read cycles per bar in live thrashing mode (amplifies layout cost for high-Hz displays). */
const LIVE_THRASH_DEPTH = 6;
const LIVE_BARS = 72;

export function LayoutThrashingDemo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const loopContainerRef = useRef<HTMLDivElement>(null);
  const nodesRef = useRef<(HTMLDivElement | null)[]>([]);
  const liveContainerRef = useRef<HTMLDivElement>(null);
  const liveBarRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rafRef = useRef<number>(0);
  const loopRunningRef = useRef(false);
  const liveRafRef = useRef<number>(0);

  const [thrashingTime, setThrashingTime] = useState<number | null>(null);
  const [batchedTime, setBatchedTime] = useState<number | null>(null);
  const [isRunningOneShot, setIsRunningOneShot] = useState(false);
  /** Which pattern the next “Run” uses */
  const [oneShotMode, setOneShotMode] = useState<"thrashing" | "batched">(
    "thrashing"
  );

  const [loopMode, setLoopMode] = useState<"bad" | "good">("bad");
  const [loopRunning, setLoopRunning] = useState(false);
  /** Bumps when Run is pressed so the rAF effect restarts even if mode was already selected. */
  const [loopSession, setLoopSession] = useState(0);
  const [fps, setFps] = useState(60);
  const frames = useRef(0);
  const lastFpsTick = useRef(0);
  const [segments, setSegments] = useState<FlameSegment[]>([
    { label: "JS", ms: 2 },
    { label: "Layout", ms: 3 },
    { label: "Paint", ms: 2 },
  ]);

  const [liveOn, setLiveOn] = useState(false);
  const [liveBad, setLiveBad] = useState(true);
  const [liveFps, setLiveFps] = useState(60);
  const [liveFrameMs, setLiveFrameMs] = useState(0);
  const liveFrames = useRef(0);
  const liveLastTick = useRef(0);

  const [loopFrameMs, setLoopFrameMs] = useState(0);
  const lastLoopMsReport = useRef(0);
  const lastLiveMsReport = useRef(0);

  const stopLoop = useCallback(() => {
    loopRunningRef.current = false;
    cancelAnimationFrame(rafRef.current);
    setLoopRunning(false);
    setLoopFrameMs(0);
  }, []);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);
  useEffect(() => () => cancelAnimationFrame(liveRafRef.current), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "r" || e.key === "R") {
        if (
          e.target instanceof HTMLInputElement ||
          e.target instanceof HTMLTextAreaElement
        ) {
          return;
        }
        setLoopMode("bad");
        setLoopRunning(true);
        setLoopSession((s) => s + 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const updateWithThrashing = useCallback(() => {
    if (!containerRef.current || isRunningOneShot) return;
    setIsRunningOneShot(true);

    const box = containerRef.current;
    const bars = box.querySelectorAll<HTMLDivElement>("[data-bar]");

    const start = performance.now();
    for (let i = 0; i < bars.length; i++) {
      const barWidth = box.offsetWidth;
      bars[i].style.width = `${(barWidth * BAR_DATA[i]!) / 200}px`;
    }
    const end = performance.now();

    setThrashingTime(Math.round((end - start) * 100) / 100);
    setIsRunningOneShot(false);
  }, [isRunningOneShot]);

  const updateWithoutThrashing = useCallback(() => {
    if (!containerRef.current || isRunningOneShot) return;
    setIsRunningOneShot(true);

    const box = containerRef.current;
    const bars = box.querySelectorAll<HTMLDivElement>("[data-bar]");

    const start = performance.now();
    const barWidth = box.offsetWidth;
    for (let i = 0; i < bars.length; i++) {
      bars[i].style.width = `${(barWidth * BAR_DATA[i]!) / 200}px`;
    }
    const end = performance.now();

    setBatchedTime(Math.round((end - start) * 100) / 100);
    setIsRunningOneShot(false);
  }, [isRunningOneShot]);

  const resetBars = useCallback(() => {
    if (!containerRef.current) return;
    const bars =
      containerRef.current.querySelectorAll<HTMLDivElement>("[data-bar]");
    bars.forEach((bar) => (bar.style.width = ""));
    setThrashingTime(null);
    setBatchedTime(null);
  }, []);

  /** Time-based motion so the loop visibly runs; bad = write then force layout read per node. */
  const runBadLoop = useCallback((t: number) => {
    const nodes = nodesRef.current.filter(Boolean) as HTMLDivElement[];
    const container = loopContainerRef.current;
    if (!nodes.length || !container) return;
    const phase = t * 0.0018;
    for (let i = 0; i < nodes.length; i++) {
      const el = nodes[i];
      if (!el) continue;
      const base =
        26 +
        (Math.sin(phase + i * 0.31) * 0.5 + 0.5) * 34 +
        Math.sin(phase * 1.3 + i * 0.12) * 4;
      for (let k = 0; k < LIVE_THRASH_DEPTH; k++) {
        const w = base + k * 0.35;
        el.style.width = `${w}px`;
        void container.offsetWidth;
      }
    }
  }, []);

  const runGoodLoop = useCallback((t: number) => {
    const nodes = nodesRef.current.filter(Boolean) as HTMLDivElement[];
    const container = loopContainerRef.current;
    if (!nodes.length || !container) return;
    void container.offsetWidth;
    const phase = t * 0.0018;
    for (let i = 0; i < nodes.length; i++) {
      const el = nodes[i];
      if (!el) continue;
      const w =
        26 +
        (Math.sin(phase + i * 0.31) * 0.5 + 0.5) * 34 +
        Math.sin(phase * 1.3 + i * 0.12) * 4;
      el.style.width = `${w}px`;
    }
  }, []);

  useEffect(() => {
    if (loopMode === "bad") {
      setSegments([
        { label: "JS", ms: 8, jank: true },
        { label: "Layout", ms: 14, jank: true },
        { label: "Paint", ms: 6, jank: true },
      ]);
    } else {
      setSegments([
        { label: "JS", ms: 2 },
        { label: "Layout", ms: 3 },
        { label: "Paint", ms: 2 },
      ]);
    }
  }, [loopMode]);

  useEffect(() => {
    if (!loopRunning) {
      loopRunningRef.current = false;
      return;
    }
    loopRunningRef.current = true;
    lastFpsTick.current = 0;
    frames.current = 0;

    const loop = (t: number) => {
      if (!loopRunningRef.current) return;
      const t0 = performance.now();
      if (lastFpsTick.current === 0) lastFpsTick.current = t;
      frames.current += 1;
      if (t - lastFpsTick.current >= 500) {
        setFps(Math.round((frames.current * 1000) / (t - lastFpsTick.current)));
        frames.current = 0;
        lastFpsTick.current = t;
      }
      if (loopMode === "bad") runBadLoop(t);
      else runGoodLoop(t);
      const workMs = performance.now() - t0;
      if (t - lastLoopMsReport.current > 100) {
        lastLoopMsReport.current = t;
        setLoopFrameMs(Math.round(workMs * 100) / 100);
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      loopRunningRef.current = false;
      cancelAnimationFrame(rafRef.current);
    };
  }, [loopRunning, loopMode, loopSession, runBadLoop, runGoodLoop]);

  const resetLoopNodes = useCallback(() => {
    const nodes = nodesRef.current.filter(Boolean) as HTMLDivElement[];
    for (let i = 0; i < nodes.length; i++) {
      const el = nodes[i];
      if (!el) continue;
      el.style.width = "40px";
    }
  }, []);

  /** Live demo: widths change every frame — bad = read layout after each write. */
  useEffect(() => {
    if (!liveOn) return;
    liveLastTick.current = 0;
    liveFrames.current = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const tTick0 = performance.now();
      const phase = (now - t0) * 0.0015;
      const box = liveContainerRef.current;
      if (!box) return;

      if (liveLastTick.current === 0) liveLastTick.current = now;
      liveFrames.current += 1;
      if (now - liveLastTick.current >= 500) {
        setLiveFps(
          Math.round((liveFrames.current * 1000) / (now - liveLastTick.current))
        );
        liveFrames.current = 0;
        liveLastTick.current = now;
      }

      const pcts: number[] = [];
      for (let i = 0; i < LIVE_BARS; i++) {
        pcts.push(
          30 +
            60 *
              (0.5 +
                0.5 * Math.sin(phase * 2.2 + i * 0.45 + Math.sin(phase) * 0.2))
        );
      }

      if (liveBad) {
        for (let i = 0; i < LIVE_BARS; i++) {
          const el = liveBarRefs.current[i];
          if (!el) continue;
          for (let k = 0; k < LIVE_THRASH_DEPTH; k++) {
            el.style.width = `${pcts[i]! + k * 0.015}%`;
            void box.offsetWidth;
          }
        }
      } else {
        const cw = box.clientWidth;
        for (let i = 0; i < LIVE_BARS; i++) {
          const el = liveBarRefs.current[i];
          if (!el) continue;
          el.style.width = `${(cw * pcts[i]!) / 100}px`;
        }
      }

      const workMs = performance.now() - tTick0;
      if (now - lastLiveMsReport.current > 100) {
        lastLiveMsReport.current = now;
        setLiveFrameMs(Math.round(workMs * 100) / 100);
      }

      liveRafRef.current = requestAnimationFrame(tick);
    };
    liveRafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(liveRafRef.current);
  }, [liveOn, liveBad]);

  useEffect(() => {
    if (!liveOn) setLiveFrameMs(0);
  }, [liveOn]);

  return (
    <div className="space-y-10">
      <div>
        <h3 className="mb-2 text-sm font-semibold text-[var(--text-primary)]">
          1 · One shot (same task, two patterns)
        </h3>
        <p className="mb-4 text-xs leading-relaxed text-[var(--text-secondary)]">
          Pick a pattern, then run once. Thrashing reads{" "}
          <code className="rounded bg-[var(--bg-tertiary)] px-1 font-mono text-[11px]">
            offsetWidth
          </code>{" "}
          inside the loop; batched reads the container width once, then writes
          every bar.
        </p>
        <div
          ref={containerRef}
          className="scrollbar-panel max-h-[min(200px,32vh)] overflow-y-auto rounded-lg border border-[var(--bg-tertiary)] bg-[var(--bg-primary)] p-2 sm:max-h-[min(240px,36vh)]"
        >
          <div className="space-y-1 pr-1">
            {BAR_DATA.map((pct, i) => (
              <div
                key={i}
                data-bar
                className="h-3.5 min-h-[14px] max-w-full overflow-hidden rounded-sm bg-gradient-to-r from-[#667eea] to-[#764ba2] transition-all duration-150"
                style={{ width: `${pct}%` }}
              />
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
          <div
            className="inline-flex max-w-full flex-col gap-2"
            role="group"
            aria-label="Layout pattern for one-shot run"
          >
            <span className="text-[10px] font-medium uppercase tracking-wide text-[var(--text-muted)]">
              Pattern
            </span>
            <div className="inline-flex rounded-xl border border-[var(--bg-tertiary)] bg-[var(--bg-secondary)] p-1 shadow-[inset_0_1px_2px_rgba(0,0,0,0.35)]">
              <button
                type="button"
                role="radio"
                aria-checked={oneShotMode === "thrashing"}
                onClick={() => setOneShotMode("thrashing")}
                className={cn(
                  "relative min-w-[7.5rem] rounded-lg px-3 py-2.5 text-sm font-semibold transition-all",
                  oneShotMode === "thrashing"
                    ? "bg-[var(--error)]/25 text-[var(--error)] shadow-[0_1px_0_rgba(255,255,255,0.06)] ring-1 ring-[var(--error)]/35"
                    : "text-[var(--text-muted)] hover:bg-[var(--bg-tertiary)]/60 hover:text-[var(--text-primary)]"
                )}
              >
                Thrashing
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={oneShotMode === "batched"}
                onClick={() => setOneShotMode("batched")}
                className={cn(
                  "relative min-w-[7.5rem] rounded-lg px-3 py-2.5 text-sm font-semibold transition-all",
                  oneShotMode === "batched"
                    ? "bg-[var(--success)]/25 text-[var(--success)] shadow-[0_1px_0_rgba(255,255,255,0.06)] ring-1 ring-[var(--success)]/35"
                    : "text-[var(--text-muted)] hover:bg-[var(--bg-tertiary)]/60 hover:text-[var(--text-primary)]"
                )}
              >
                Batched
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <button
              type="button"
              onClick={
                oneShotMode === "thrashing"
                  ? updateWithThrashing
                  : updateWithoutThrashing
              }
              disabled={isRunningOneShot}
              className={cn(
                "min-h-[44px] min-w-[8.5rem] rounded-xl px-5 py-2.5 text-sm font-semibold shadow-lg transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#667eea] disabled:pointer-events-none disabled:opacity-45",
                oneShotMode === "thrashing"
                  ? "bg-gradient-to-br from-[#667eea] via-[#764ba2] to-[#5b21b6] text-white ring-1 ring-white/15 hover:brightness-110 active:scale-[0.98]"
                  : "bg-gradient-to-br from-[#0d9488] via-[#059669] to-[#047857] text-white ring-1 ring-white/15 hover:brightness-110 active:scale-[0.98]"
              )}
            >
              {isRunningOneShot ? "Running…" : "Run once"}
            </button>
            <button
              type="button"
              onClick={resetBars}
              className="min-h-[44px] rounded-xl border border-[var(--bg-tertiary)] bg-[var(--bg-tertiary)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] shadow-sm transition hover:bg-[var(--bg-tertiary)]/80 hover:ring-1 hover:ring-white/10"
            >
              Reset bars
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-8">
          {thrashingTime !== null && (
            <div>
              <span className="text-[var(--error)]">Thrashing: </span>
              <span className="font-mono font-bold">{thrashingTime}ms</span>
            </div>
          )}
          {batchedTime !== null && (
            <div>
              <span className="text-[var(--success)]">Batched: </span>
              <span className="font-mono font-bold">{batchedTime}ms</span>
            </div>
          )}
        </div>

        {thrashingTime !== null && batchedTime !== null && (
          <div className="mt-4 rounded-lg border border-[var(--info)]/30 bg-[var(--info)]/5 p-4">
            <p className="text-sm text-[var(--text-primary)]">
              <strong>Takeaway:</strong> Batched is typically{" "}
              {thrashingTime > 0
                ? `${((thrashingTime / batchedTime) * 100).toFixed(0)}%`
                : "many times"}{" "}
              of thrashing time here; bigger DOM widens the gap.
            </p>
          </div>
        )}
      </div>

      <div className="rounded-xl border border-[var(--bg-tertiary)] bg-[var(--bg-secondary)]/40 p-5">
        <h3 className="mb-2 text-sm font-semibold text-[var(--text-primary)]">
          1b · Widths moving every frame (live loop)
        </h3>
        <p className="mb-3 text-xs leading-relaxed text-[var(--text-secondary)]">
          Here each bar&apos;s width is updated on{" "}
          <strong className="font-medium text-[var(--text-primary)]">
            every animation frame
          </strong>{" "}
          (a sine wave so you can see motion).{" "}
          <span className="text-[var(--error)]">Thrashing</span> still reads{" "}
          <code className="rounded bg-[var(--bg-tertiary)] px-1 font-mono text-[10px]">
            offsetWidth
          </code>{" "}
          after <em>each</em> micro-write ({LIVE_BARS} bars ×{" "}
          {LIVE_THRASH_DEPTH} passes ≈ {LIVE_BARS * LIVE_THRASH_DEPTH} forced
          layouts per frame).{" "}
          <span className="text-[var(--success)]">Batched</span> reads the
          container width <em>once</em>, then applies all widths — one layout
          batch for the reads your script triggered.
        </p>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setLiveOn((v) => !v)}
            className="rounded-lg bg-[var(--bg-tertiary)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]"
          >
            {liveOn ? "Stop live loop" : "Start live loop"}
          </button>
          <button
            type="button"
            disabled={!liveOn}
            onClick={() => setLiveBad(true)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
              liveBad
                ? "bg-[var(--error)]/25 text-[var(--error)]"
                : "bg-[var(--bg-tertiary)] text-[var(--text-muted)]"
            }`}
          >
            Thrashing
          </button>
          <button
            type="button"
            disabled={!liveOn}
            onClick={() => setLiveBad(false)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
              !liveBad
                ? "bg-[var(--success)]/25 text-[var(--success)]"
                : "bg-[var(--bg-tertiary)] text-[var(--text-muted)]"
            }`}
          >
            Batched
          </button>
          <span className="text-xs text-[var(--text-muted)]">
            FPS ~{liveFps}
            {liveOn ? <> · work ~{liveFrameMs}ms/frame</> : ""}
          </span>
        </div>
        <div
          ref={liveContainerRef}
          className="scrollbar-panel max-h-[min(420px,55vh)] space-y-1 overflow-y-auto rounded-lg border border-[var(--bg-tertiary)] bg-[var(--bg-primary)] p-3"
        >
          {Array.from({ length: LIVE_BARS }).map((_, i) => (
            <div
              key={i}
              ref={(el) => {
                liveBarRefs.current[i] = el;
              }}
              className="h-4 min-w-[8%] rounded bg-gradient-to-r from-[#667eea]/90 via-[#764ba2]/85 to-[#4facfe]/80"
              style={{ width: "50%" }}
            />
          ))}
        </div>
        <p className="mt-3 text-[10px] leading-relaxed text-[var(--text-muted)]">
          On 120–144 Hz displays FPS may stay high; compare{" "}
          <strong className="font-medium text-[var(--text-primary)]">
            work ms/frame
          </strong>{" "}
          (thrashing should be several× higher). Thrashing ≈{" "}
          {LIVE_BARS * LIVE_THRASH_DEPTH} script-driven layout reads; batched ≈
          1 read + writes.
        </p>
      </div>

      <div>
        <h3 className="mb-2 text-sm font-semibold text-[var(--text-primary)]">
          2 · What &quot;continuous frames&quot; means (
          <code className="text-xs">requestAnimationFrame</code>)
        </h3>
        <div className="mb-4 space-y-3 text-xs leading-relaxed text-[var(--text-secondary)]">
          <p>
            The browser paints at a steady rate (often 60 Hz → ~16.7 ms per
            frame).{" "}
            <code className="rounded bg-[var(--bg-tertiary)] px-1 font-mono">
              requestAnimationFrame(fn)
            </code>{" "}
            schedules <code className="font-mono">fn</code> to run{" "}
            <strong className="text-[var(--text-primary)]">
              once before the next paint
            </strong>
            . So one call to your callback = one &quot;frame&quot; of your
            animation loop.
          </p>
          <p>
            The strip below uses {NODES} small blocks (think: {NODES} DOM
            nodes), widths animated over time so the loop is visibly continuous.{" "}
            <span className="text-[var(--error)]">Bad</span>: each frame does
            multiple write→read pairs per block (layout thrashing).{" "}
            <span className="text-[var(--success)]">Good</span>: one layout read
            for the container, then all writes — same motion, less work. Watch{" "}
            <strong className="text-[var(--text-primary)]">
              work ms/frame
            </strong>{" "}
            and FPS; on fast monitors FPS may still look fine while milliseconds
            explode.
          </p>
          <p className="text-[var(--text-muted)]">
            The flame strip is illustrative. Use Chrome Performance on your real
            page to see actual Layout events.
          </p>
        </div>

        <div className="mb-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setLoopMode("bad");
              setLoopRunning(true);
              setLoopSession((s) => s + 1);
            }}
            className="rounded-lg bg-[var(--error)]/20 px-3 py-1.5 text-xs font-medium text-[var(--error)]"
          >
            Run bad loop
          </button>
          <button
            type="button"
            onClick={() => {
              setLoopMode("good");
              setLoopRunning(true);
              setLoopSession((s) => s + 1);
            }}
            className="rounded-lg bg-[var(--success)]/20 px-3 py-1.5 text-xs font-medium text-[var(--success)]"
          >
            Run good loop
          </button>
          <button
            type="button"
            onClick={stopLoop}
            disabled={!loopRunning}
            className="rounded-lg border border-[var(--bg-tertiary)] px-3 py-1.5 text-xs text-[var(--text-primary)] enabled:hover:bg-[var(--bg-tertiary)] disabled:opacity-40"
          >
            Stop
          </button>
          <button
            type="button"
            onClick={resetLoopNodes}
            className="rounded-lg bg-[var(--bg-tertiary)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]"
          >
            Reset widths
          </button>
          <span className="text-xs text-[var(--text-muted)]">
            {loopRunning ? (
              <>
                Running ({loopMode === "bad" ? "thrashing" : "batched"}) · FPS ~
                {fps} · work ~{loopFrameMs}ms/frame
              </>
            ) : (
              <>Idle · FPS ~{fps}</>
            )}
          </span>
        </div>

        <p className="mb-2 text-[10px] font-medium text-[var(--text-muted)]">
          Nodes 1–{NODES} (theme gradient = one element each)
        </p>
        <div
          ref={loopContainerRef}
          className="flex min-h-[100px] flex-wrap gap-1.5 rounded-lg border border-[var(--bg-tertiary)] bg-black/30 p-2"
        >
          {Array.from({ length: NODES }).map((_, i) => (
            <div
              key={i}
              ref={(el) => {
                nodesRef.current[i] = el;
              }}
              className="flex h-7 min-w-[22px] shrink-0 items-center justify-center rounded bg-gradient-to-b from-[#667eea]/90 to-[#764ba2]/85 text-[7px] font-mono text-white/90"
              style={{ width: 40 }}
              title={`Node ${i + 1}`}
            >
              {i + 1}
            </div>
          ))}
        </div>

        <MiniFlameChart className="mt-3" segments={segments} />

        <p className="mt-3 text-[11px] text-[var(--text-muted)]">
          Press{" "}
          <kbd className="rounded bg-[var(--bg-tertiary)] px-1.5 py-0.5 font-mono">
            R
          </kbd>{" "}
          to start the <strong>bad</strong> rAF loop.
        </p>
      </div>
    </div>
  );
}
