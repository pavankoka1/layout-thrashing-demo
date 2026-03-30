"use client";

import { CodeBlock } from "@/components/CodeBlock/CodeBlock";
import { NextButton } from "@/components/NextButton/NextButton";
import { motion } from "framer-motion";

const badCode = `// Interleaved writes and reads — can flush layout each iteration
for (const el of elements) {
  el.style.width = "100px";
  const height = el.clientHeight;
}`;

const goodCode = `// Read phase, then write phase
const heights = elements.map((el) => el.clientHeight);
elements.forEach((el) => {
  el.style.width = "100px";
  // use heights[i] when you need them — no read after write
});`;

export default function LandingPage() {
  return (
    <div className="mx-auto max-w-4xl px-8 py-12">
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#667eea]/20 via-[#764ba2]/10 to-[#4facfe]/20 p-12"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--glow-purple)_0%,_transparent_50%)] opacity-30" />
        <div className="relative">
          <h1 className="mb-4 bg-gradient-to-r from-[#667eea] via-[#764ba2] to-[#4facfe] bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
            Layout Thrashing & Reflow
          </h1>
          <p className="mb-4 text-xl leading-relaxed text-[var(--text-secondary)]">
            This site is a deep dive into one part of the browser rendering
            pipeline:{" "}
            <strong className="font-semibold text-[var(--text-primary)]">
              layout
            </strong>{" "}
            (often called reflow). You will see how invalidation works, what
            happens when script forces layout synchronously, and how to batch
            reads and writes so the main thread does not spend its budget in
            repeated layout work — the kind that shows up as tall purple
            &quot;Layout&quot; blocks in Chrome Performance.
          </p>
          <p className="mb-6 text-sm leading-relaxed text-[var(--text-muted)]">
            The full pipeline, end to end, is: parse HTML/CSS into trees →
            compute styles → compute geometry (layout) → paint → composite
            layers → display. Layout thrashing is not a separate step; it is a
            pattern where your JavaScript repeatedly forces the engine to run
            layout inside one task because reads and writes are interleaved.
            Here we unpack that pattern with narrative, code, a 3D pipeline
            overview, and interactive demos you can measure locally.
          </p>
          <div className="space-y-4">
            <p className="text-sm text-[var(--text-secondary)]">
              Anti-pattern: interleaved layout writes and geometric reads (a
              forced reflow loop).
            </p>
            <CodeBlock code={badCode} className="max-w-lg" />
            <p className="text-sm text-[var(--text-secondary)]">
              Better pattern: batch reads, then write — no layout read in the
              middle of a write loop.
            </p>
            <CodeBlock code={goodCode} className="max-w-lg" />
          </div>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-16"
      >
        <h2 className="mb-4 text-2xl font-semibold text-[var(--text-primary)]">
          What you will learn
        </h2>
        <ul className="mb-6 space-y-2.5 text-[var(--text-secondary)]">
          <li>
            How layout differs from paint, and how Blink marks layout dirty (
            <code className="text-[var(--text-primary)]">needsLayout</code>).
          </li>
          <li>
            What forced synchronous layout means and how it connects to
            Chromium&apos;s style/layout pipeline.
          </li>
          <li>
            Why interleaved reads and writes can cause O(n) layout flushes in a
            loop, and how batching fixes it.
          </li>
          <li>
            Which DOM APIs and properties can force layout (full reference on
            the APIs page).
          </li>
          <li>
            Practical tools:{" "}
            <code className="text-[var(--text-primary)]">
              requestAnimationFrame
            </code>
            , FastDOM, framework caveats, and containment — with limits of each.
          </li>
        </ul>
      </motion.section>

      <p className="mt-12 text-center text-xs text-[var(--text-muted)]">
        On Problem or Solution, press{" "}
        <kbd className="rounded bg-[var(--bg-tertiary)] px-1.5 py-0.5 font-mono">
          R
        </kbd>{" "}
        to start the bad rAF loop in the demo.
      </p>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-8 flex justify-end"
      >
        <NextButton href="/concept" label="Next: The concept" />
      </motion.section>
    </div>
  );
}
