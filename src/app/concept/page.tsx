"use client";

import { CodeBlock } from "@/components/CodeBlock/CodeBlock";
import { NextButton } from "@/components/NextButton/NextButton";
import { PipelineExplorer } from "@/components/pipeline/PipelineExplorer";
import { motion } from "framer-motion";

const renderPipeline = `1. JavaScript runs
2. Style calculation (which CSS applies)
3. Layout (geometry: size, position)  ← Reflow
4. Paint (pixels to layers)
5. Composite (GPU layers to screen)`;

const onDemandLayout = `// Browser uses ON-DEMAND layout
// It avoids calculating layout until needed

element.offsetHeight;  // NOW browser must run layout
element.style.width = "100px";  // Invalidates layout
element.offsetHeight;  // Must run layout AGAIN (expensive!)`;

export default function ConceptPage() {
  return (
    <div className="mx-auto max-w-4xl px-8 py-12">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-3xl font-bold text-transparent"
      >
        The Concept
      </motion.h1>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="mb-4 text-xl font-semibold">Reflow (Layout)</h2>
        <p className="mb-4 text-[var(--text-secondary)]">
          <strong className="text-[var(--text-primary)]">Reflow</strong> (called
          Layout in Chrome/Safari, Reflow in Firefox) is when the browser
          calculates the geometric information for elements: their size and
          position on the page. Each element gets explicit or implicit sizing
          based on CSS, content, or parent elements.
        </p>
        <p className="mb-4 text-[var(--text-secondary)]">
          Layout work is driven by <strong>invalidation</strong>: when styles or
          DOM structure change in ways that can affect geometry, affected nodes
          are marked dirty (needsLayout). The engine tries to defer work until
          it must paint or until script asks for geometry — so the{" "}
          <em>blast radius</em> of one change depends on the tree and CSS, not
          on “always the whole document.” Large subtrees and sibling coupling
          still make layout expensive.
        </p>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="mb-4 text-xl font-semibold">Layout invalidation</h2>
        <p className="mb-4 text-[var(--text-secondary)]">
          When you change width, margin, text, or other layout-affecting inputs,
          Blink walks what needs updating and sets{" "}
          <code className="rounded bg-[var(--bg-tertiary)] px-1 font-mono text-sm">
            needsLayout
          </code>{" "}
          on affected layout objects. That work is normally batched into the
          next frame lifecycle.{" "}
          <strong className="text-[var(--text-primary)]">
            Unless you force it earlier
          </strong>{" "}
          by reading layout in the middle of writes — that is where thrashing
          happens.
        </p>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="mb-4 text-xl font-semibold">Repaint</h2>
        <p className="mb-4 text-[var(--text-secondary)]">
          <strong className="text-[var(--text-primary)]">Repaint</strong>{" "}
          happens when the browser draws pixels to the screen. It occurs after
          layout. Changing colors, backgrounds, or visibility triggers repaint
          but not necessarily layout. Repaint is generally cheaper than layout.
        </p>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="mb-4 text-xl font-semibold">The Rendering Pipeline</h2>
        <p className="mb-4 text-[var(--text-secondary)]">
          Thrashing is not a separate step — it is the main thread revisiting
          the{" "}
          <strong className="text-[var(--text-primary)]">Style → Layout</strong>{" "}
          portion of the pipeline repeatedly inside one task because script
          interleaved reads and writes.
        </p>
        <CodeBlock code={renderPipeline} language="text" />
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="mb-4 text-xl font-semibold">
          Where layout sits (3D view)
        </h2>
        <p className="mb-4 text-sm leading-relaxed text-[var(--text-secondary)]">
          Drag to rotate. The orange stage is{" "}
          <strong className="text-[var(--warning)]">Layout</strong> — the
          teaching metaphor is that under thrashing, the layout stage keeps
          re-entering synchronously while your JavaScript still runs.
        </p>
        <PipelineExplorer />
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="mb-4 text-xl font-semibold">
          On-Demand Layout (The Trap)
        </h2>
        <p className="mb-4 text-[var(--text-secondary)]">
          Browsers use an <strong>on-demand model</strong> for layout. They
          avoid calculating layout until they really need to know where
          something will appear — or until you call an API that must return
          consistent geometry. In Chromium, that often funnels through{" "}
          <code className="rounded bg-[var(--bg-tertiary)] px-1 font-mono text-sm">
            Document::UpdateStyleAndLayout()
          </code>
          , which is why DevTools reports &quot;forced reflow&quot; or long
          purple Layout blocks.
        </p>
        <p className="mb-4 text-[var(--text-secondary)]">
          This interacts with DOM APIs in surprising ways:
        </p>
        <CodeBlock code={onDemandLayout} />
        <p className="mt-4 text-[var(--text-secondary)]">
          Accessing <code>offsetHeight</code> requires an up-to-date layout.
          Changing styles <em>invalidates</em> that layout. So asking for
          offsetHeight again forces another full layout pass. In a loop, this
          becomes <strong>layout thrashing</strong>.
        </p>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="mb-4 text-xl font-semibold">Layout Thrashing</h2>
        <p className="mb-4 text-[var(--text-secondary)]">
          <strong className="text-[var(--warning)]">Layout thrashing</strong> is
          when you repeatedly force layout in a read-write-read-write cycle.
          Each iteration reads a layout value, writes a style change (which
          invalidates layout), then reads again — forcing layout on every loop
          iteration.
        </p>
        <div className="rounded-lg border border-[var(--warning)]/30 bg-[var(--warning)]/5 p-4">
          <p className="font-medium text-[var(--warning)]">
            Write → read → write → read = forced synchronous layout in a loop
          </p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            The fix: batch all reads first, then batch all writes. Or use{" "}
            <code className="rounded bg-[var(--bg-tertiary)] px-1 font-mono text-[11px]">
              requestAnimationFrame
            </code>{" "}
            so reads happen at the start of the frame using the previous
            frame&apos;s layout where possible.
          </p>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="mb-4 text-xl font-semibold">Why This Matters</h2>
        <ul className="space-y-2 text-[var(--text-secondary)]">
          <li>
            • 60fps = ~16ms per frame. Layout can take 28ms+ in complex apps
          </li>
          <li>
            • Layout thrashing can make &quot;trivial&quot; updates take seconds
          </li>
          <li>
            • Single Page Apps that build/destroy views are especially prone
          </li>
          <li>
            • Affects Interaction to Next Paint (INP) and perceived performance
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
          Ready to see the problem in action with measurable proof?
        </p>
        <NextButton href="/problem" label="Next: The Problem (with proof)" />
      </motion.section>
    </div>
  );
}
