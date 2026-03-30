"use client";

import { CodeBlock } from "@/components/CodeBlock/CodeBlock";
import { NextButton } from "@/components/NextButton/NextButton";
import { motion } from "framer-motion";

const fastdomCode = `import fastdom from 'fastdom';

// fastdom batches reads and writes automatically
fastdom.measure(() => {
  const width = box.offsetWidth;  // Read
  fastdom.mutate(() => {
    paragraphs.forEach(p => {
      p.style.width = width + 'px';  // Write (batched)
    });
  });
});`;

const virtualDomCode = `// React, Vue, etc. use Virtual DOM
// They batch DOM updates in a single commit phase
// Reads happen during reconciliation, writes are batched
// Still: avoid reading layout in render or effects!`;

export default function BetterSolutionPage() {
  return (
    <div className="mx-auto max-w-4xl px-8 py-12">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-3xl font-bold text-transparent"
      >
        Better Solutions
      </motion.h1>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="mb-4 text-xl font-semibold">FastDOM</h2>
        <p className="mb-4 text-[var(--text-secondary)]">
          <a
            href="https://github.com/wilsonpage/fastdom"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#667eea] hover:underline"
          >
            FastDOM
          </a>{" "}
          by Wilson Page batches DOM reads and writes automatically. You wrap
          reads in <code>fastdom.measure()</code> and writes in{" "}
          <code>fastdom.mutate()</code>. FastDOM runs all measures first, then
          all mutations — preventing layout thrashing without manual batching.
        </p>
        <CodeBlock code={fastdomCode} />
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="mb-4 text-xl font-semibold">Virtual DOM (React, Vue)</h2>
        <p className="mb-4 text-[var(--text-secondary)]">
          Frameworks with Virtual DOM batch DOM updates. React, for example,
          collects all changes during reconciliation and applies them in a
          single commit. This naturally avoids read-write-read-write cycles for
          framework-managed updates.
        </p>
        <p className="mb-4 text-[var(--text-secondary)]">
          <strong>But:</strong> if you read layout in render or useEffect (e.g.
          getBoundingClientRect, offsetHeight) and then update state, you can
          still cause layout thrashing. Batch those reads or use
          requestAnimationFrame.
        </p>
        <CodeBlock code={virtualDomCode} language="text" />
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="mb-4 text-xl font-semibold">CSS Instead of JS</h2>
        <p className="mb-4 text-[var(--text-secondary)]">
          Often you can avoid layout reads entirely. Use CSS for sizing (flex,
          grid, percentages). Use <code>transform</code> and{" "}
          <code>opacity</code> for animations — they don&apos;t trigger layout.
          Use <code>will-change</code> to promote elements to their own layer.
        </p>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="mb-4 text-xl font-semibold">DevTools</h2>
        <ul className="space-y-2 text-[var(--text-secondary)]">
          <li>
            • Chrome Performance panel: look for &quot;Layout&quot; or
            &quot;Recalculate Style&quot; bars
          </li>
          <li>
            • &quot;Forced Reflow&quot; insight in DevTools highlights
            synchronous layouts
          </li>
          <li>
            •{" "}
            <a
              href="https://developer.chrome.com/docs/web-platform/long-animation-frames#better-attribution"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#667eea] hover:underline"
            >
              Long Animation Frame API
            </a>
            : <code>forcedStyleAndLayoutDuration</code> for field monitoring
          </li>
        </ul>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="rounded-xl border border-[var(--info)]/30 bg-[var(--info)]/5 p-6"
      >
        <p className="mb-4 text-[var(--text-primary)]">
          Ready for the full list of APIs that force layout?
        </p>
        <NextButton href="/apis" label="Next: APIs Reference" />
      </motion.section>
    </div>
  );
}
