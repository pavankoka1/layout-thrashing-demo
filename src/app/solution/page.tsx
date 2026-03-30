"use client";

import { CodeBlock } from "@/components/CodeBlock/CodeBlock";
import { LayoutThrashingDemo } from "@/components/demos/LayoutThrashingDemo";
import { NextButton } from "@/components/NextButton/NextButton";
import { motion } from "framer-motion";

const batchCode = `// 1. Read all layout values FIRST (use previous frame's layout)
const width = box.offsetWidth;
const heights = paragraphs.map(p => p.offsetHeight);

// 2. Then do ALL writes
paragraphs.forEach((p, i) => {
  p.style.width = width + "px";
  p.style.height = heights[i] + "px";
});`;

const rafCode = `// Read at the very start of the frame (rAF)
requestAnimationFrame(() => {
  const width = box.offsetWidth;  // Layout from previous frame
  // ... use width for calculations
  paragraphs.forEach(p => {
    p.style.width = width + "px";
  });
});`;

export default function SolutionPage() {
  return (
    <div className="mx-auto max-w-4xl px-8 py-12">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-3xl font-bold text-transparent"
      >
        The Solution
      </motion.h1>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="mb-4 text-xl font-semibold">Batch Reads, Then Writes</h2>
        <p className="mb-4 text-[var(--text-secondary)]">
          The golden rule: <strong>read all layout metrics first</strong>, then
          do all style/DOM writes. This way the browser uses the previous
          frame&apos;s layout for your reads, and only runs layout once after
          your writes (at the next paint).
        </p>
        <CodeBlock code={batchCode} />
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="mb-4 text-xl font-semibold">requestAnimationFrame</h2>
        <p className="mb-4 text-[var(--text-secondary)]">
          For scroll handlers, resize handlers, or animations: do your reads at
          the very start of <code>requestAnimationFrame</code>. The layout from
          the previous frame is still valid. Then do your writes. The browser
          will batch everything.
        </p>
        <CodeBlock code={rafCode} />
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="mb-4 text-xl font-semibold">Quick Checklist</h2>
        <ul className="space-y-2 text-[var(--text-secondary)]">
          <li className="flex items-center gap-2">
            <span className="text-[var(--success)]">✓</span>
            Avoid for loops that read layout and write in the same iteration
          </li>
          <li className="flex items-center gap-2">
            <span className="text-[var(--success)]">✓</span>
            Read offsetWidth, getBoundingClientRect, etc. at frame start
          </li>
          <li className="flex items-center gap-2">
            <span className="text-[var(--success)]">✓</span>
            Use Chrome DevTools Performance panel → look for &quot;Layout&quot;
            or &quot;Forced Reflow&quot;
          </li>
          <li className="flex items-center gap-2">
            <span className="text-[var(--success)]">✓</span>
            Prefer transform/opacity for animations (no layout)
          </li>
        </ul>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="mb-4 text-xl font-semibold">Try It Again</h2>
        <p className="mb-4 text-sm text-[var(--text-secondary)]">
          Same demo — the &quot;without thrashing&quot; button uses the batched
          pattern.
        </p>
        <div className="rounded-xl border border-[var(--bg-tertiary)] bg-[var(--bg-secondary)] p-6">
          <LayoutThrashingDemo />
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="rounded-xl border border-[var(--info)]/30 bg-[var(--info)]/5 p-6"
      >
        <p className="mb-4 text-[var(--text-primary)]">
          Want a library that enforces this pattern automatically?
        </p>
        <NextButton href="/better-solution" label="Next: Better Solutions" />
      </motion.section>
    </div>
  );
}
