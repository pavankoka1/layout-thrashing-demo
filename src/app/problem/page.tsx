"use client";

import { CodeBlock } from "@/components/CodeBlock/CodeBlock";
import { LayoutThrashingDemo } from "@/components/demos/LayoutThrashingDemo";
import { NextButton } from "@/components/NextButton/NextButton";
import { motion } from "framer-motion";

const thrashingCode = `function resizeAllParagraphsToMatchBlockWidth() {
  // Read-write-read-write cycle = layout thrashing
  for (let i = 0; i < paragraphs.length; i++) {
    paragraphs[i].style.width = box.offsetWidth + "px";  // read + write each iteration
  }
}`;

const proofCode = `// BAD: Read inside loop (forces layout every iteration)
for (let i = 0; i < bars.length; i++) {
  const w = container.offsetWidth;  // LAYOUT
  bars[i].style.width = w + "px";  // invalidates
}

// GOOD: Read once, write in loop
const w = container.offsetWidth;  // LAYOUT (once)
for (let i = 0; i < bars.length; i++) {
  bars[i].style.width = w + "px";  // no layout
}`;

export default function ProblemPage() {
  return (
    <div className="mx-auto max-w-4xl px-8 py-12">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-3xl font-bold text-transparent"
      >
        The Problem
      </motion.h1>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="mb-4 text-xl font-semibold">Classic Layout Thrashing</h2>
        <p className="mb-4 text-[var(--text-secondary)]">
          From{" "}
          <a
            href="https://developers.google.com/web/fundamentals/performance/rendering/avoid-large-complex-layouts-and-layout-thrashing"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#667eea] hover:underline"
          >
            web.dev
          </a>
          : looping over elements, reading layout (e.g. offsetWidth) and
          immediately writing styles creates a read-write-read-write cycle. The
          browser must run layout on every iteration.
        </p>
        <CodeBlock code={thrashingCode} />
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="mb-4 text-xl font-semibold">Proof: Interactive Demo</h2>
        <p className="mb-4 text-[var(--text-secondary)]">
          Section 1: single-click timing on 50 bars. Section 2: continuous{" "}
          <code className="rounded bg-[var(--bg-tertiary)] px-1 font-mono text-sm">
            requestAnimationFrame
          </code>{" "}
          loop — bad vs good — with FPS and a teaching frame strip (compare to
          purple Layout in Chrome Performance). Press{" "}
          <kbd className="rounded bg-[var(--bg-tertiary)] px-1.5 font-mono text-xs">
            R
          </kbd>{" "}
          to jump straight to the bad loop.
        </p>
        <CodeBlock code={proofCode} className="mb-6" />
        <div className="rounded-xl border border-[var(--bg-tertiary)] bg-[var(--bg-secondary)] p-6">
          <LayoutThrashingDemo />
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="mb-4 text-xl font-semibold">Real-World Impact</h2>
        <p className="mb-4 text-[var(--text-secondary)]">
          From{" "}
          <a
            href="https://kellegous.com/j/2013/01/26/layout-performance/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#667eea] hover:underline"
          >
            Kelly Norton&apos;s blog
          </a>
          : a simple graph update took ~250ms with layout thrashing vs ~15ms
          without. That&apos;s a 16x difference. Large apps can take seconds for
          seemingly trivial updates.
        </p>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="rounded-xl border border-[var(--warning)]/30 bg-[var(--warning)]/5 p-6"
      >
        <p className="mb-4 text-[var(--text-primary)]">
          The fix is simple: batch reads first, then writes. Let&apos;s see how.
        </p>
        <NextButton href="/solution" label="Next: The Solution" />
      </motion.section>
    </div>
  );
}
