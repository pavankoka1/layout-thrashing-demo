"use client";

import { CodeBlock } from "@/components/CodeBlock/CodeBlock";
import { NextButton } from "@/components/NextButton/NextButton";
import { motion } from "framer-motion";

const appendixNote = `* Reflow only has a cost if the document changed and invalidated style/layout.
* If layout is forced, style must be recalculated first.
* Batch writes & reads (FastDOM or virtual DOM).
* Read metrics at the start of the frame (rAF, scroll handler).`;

export default function ApisPage() {
  return (
    <div className="mx-auto max-w-4xl px-8 py-12">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-3xl font-bold text-transparent"
      >
        What Forces Layout / Reflow
      </motion.h1>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <p className="mb-6 text-[var(--text-secondary)]">
          All of the below properties or methods, when requested/called in
          JavaScript, will trigger the browser to synchronously calculate style
          and layout. This is also called reflow or{" "}
          <a
            href="https://kellegous.com/j/2013/01/26/layout-performance/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#667eea] hover:underline"
          >
            layout thrashing
          </a>
          , and is a common performance bottleneck.
        </p>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="mb-4 text-xl font-semibold">Element APIs</h2>

        <h3 className="mb-2 text-lg font-medium text-[var(--text-primary)]">
          Getting box metrics
        </h3>
        <ul className="mb-4 list-inside list-disc space-y-1 text-[var(--text-secondary)]">
          <li>
            <code>elem.offsetLeft</code>, <code>elem.offsetTop</code>,{" "}
            <code>elem.offsetWidth</code>, <code>elem.offsetHeight</code>,{" "}
            <code>elem.offsetParent</code>
          </li>
          <li>
            <code>elem.clientLeft</code>, <code>elem.clientTop</code>,{" "}
            <code>elem.clientWidth</code>, <code>elem.clientHeight</code>
          </li>
          <li>
            <code>elem.getClientRects()</code>,{" "}
            <code>elem.getBoundingClientRect()</code>
          </li>
        </ul>

        <h3 className="mb-2 text-lg font-medium text-[var(--text-primary)]">
          Scroll
        </h3>
        <ul className="mb-4 list-inside list-disc space-y-1 text-[var(--text-secondary)]">
          <li>
            <code>elem.scrollBy()</code>, <code>elem.scrollTo()</code>
          </li>
          <li>
            <code>elem.scrollIntoView()</code>,{" "}
            <code>elem.scrollIntoViewIfNeeded()</code>
          </li>
          <li>
            <code>elem.scrollWidth</code>, <code>elem.scrollHeight</code>
          </li>
          <li>
            <code>elem.scrollLeft</code>, <code>elem.scrollTop</code> (reading
            or setting)
          </li>
        </ul>

        <h3 className="mb-2 text-lg font-medium text-[var(--text-primary)]">
          Focus & other
        </h3>
        <ul className="mb-4 list-inside list-disc space-y-1 text-[var(--text-secondary)]">
          <li>
            <code>elem.focus()</code>
          </li>
          <li>
            <code>elem.computedRole</code>, <code>elem.computedName</code>
          </li>
          <li>
            <code>elem.innerText</code>
          </li>
        </ul>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="mb-4 text-xl font-semibold">Window</h2>
        <ul className="list-inside list-disc space-y-1 text-[var(--text-secondary)]">
          <li>
            <code>window.scrollX</code>, <code>window.scrollY</code>
          </li>
          <li>
            <code>window.innerHeight</code>, <code>window.innerWidth</code>
          </li>
          <li>
            <code>window.visualViewport.height</code>,{" "}
            <code>window.visualViewport.width</code>,{" "}
            <code>window.visualViewport.offsetTop</code>,{" "}
            <code>window.visualViewport.offsetLeft</code>
          </li>
        </ul>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="mb-4 text-xl font-semibold">Document</h2>
        <ul className="list-inside list-disc space-y-1 text-[var(--text-secondary)]">
          <li>
            <code>document.scrollingElement</code> (forces style only)
          </li>
          <li>
            <code>document.elementFromPoint()</code>
          </li>
        </ul>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="mb-4 text-xl font-semibold">getComputedStyle</h2>
        <p className="mb-4 text-[var(--text-secondary)]">
          <code>window.getComputedStyle()</code> typically forces style recalc,
          and often forces layout too. Layout is forced when:
        </p>
        <ul className="mb-4 list-inside list-disc space-y-1 text-[var(--text-secondary)]">
          <li>Element is in a shadow tree</li>
          <li>Viewport-related media queries (min-width, min-height, etc.)</li>
          <li>
            Requested property is: height, width, top, right, bottom, left,
            margin*, padding*, transform, transform-origin, perspective-origin,
            translate, rotate, scale, grid, grid-template, etc.
          </li>
        </ul>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="mb-4 text-xl font-semibold">Mouse events</h2>
        <p className="mb-4 text-[var(--text-secondary)]">
          Reading offset data from mouse events forces layout:
        </p>
        <ul className="list-inside list-disc space-y-1 text-[var(--text-secondary)]">
          <li>
            <code>mouseEvt.layerX</code>, <code>mouseEvt.layerY</code>
          </li>
          <li>
            <code>mouseEvt.offsetX</code>, <code>mouseEvt.offsetY</code>
          </li>
        </ul>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="mb-4 text-xl font-semibold">Range & SVG</h2>
        <ul className="list-inside list-disc space-y-1 text-[var(--text-secondary)]">
          <li>
            <code>range.getClientRects()</code>,{" "}
            <code>range.getBoundingClientRect()</code>
          </li>
          <li>
            SVG: <code>computeCTM()</code>, <code>getBBox()</code>,{" "}
            <code>getComputedTextLength()</code>, etc.
          </li>
        </ul>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="mb-4 text-xl font-semibold">Appendix</h2>
        <CodeBlock code={appendixNote} language="text" />
        <p className="mt-4 text-sm text-[var(--text-secondary)]">
          Sources:{" "}
          <a
            href="https://chromium.googlesource.com/chromium/src/+/master/third_party/blink/renderer/core/dom/document.h"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#667eea] hover:underline"
          >
            Chromium Blink
          </a>
          ,{" "}
          <a
            href="http://gent.ilcore.com/2011/03/how-not-to-trigger-layout-in-webkit.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#667eea] hover:underline"
          >
            Tony Gentilcore
          </a>
        </p>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="mb-4 text-xl font-semibold">Further Reading</h2>
        <ul className="space-y-2 text-[var(--text-secondary)]">
          <li>
            <a
              href="https://developers.google.com/web/fundamentals/performance/rendering/avoid-large-complex-layouts-and-layout-thrashing"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#667eea] hover:underline"
            >
              Avoiding layout thrashing — Web Fundamentals
            </a>
          </li>
          <li>
            <a
              href="https://mattandre.ws/2014/05/really-fixing-layout-thrashing/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#667eea] hover:underline"
            >
              Fixing Layout thrashing in the real world | Matt Andrews
            </a>
          </li>
          <li>
            <a
              href="https://wilsonpage.co.uk/preventing-layout-thrashing/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#667eea] hover:underline"
            >
              Preventing layout thrashing | Wilson Page
            </a>
          </li>
          <li>
            <a
              href="https://github.com/wilsonpage/fastdom"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#667eea] hover:underline"
            >
              FastDOM
            </a>
          </li>
          <li>
            <a
              href="http://www.phpied.com/rendering-repaint-reflowrelayout-restyle/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#667eea] hover:underline"
            >
              Rendering: repaint, reflow/relayout, restyle | Stoyan
            </a>
          </li>
          <li>
            <a
              href="https://developers.google.com/speed/articles/reflow"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#667eea] hover:underline"
            >
              Minimizing browser reflow | PageSpeed Insights
            </a>
          </li>
        </ul>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="rounded-xl border border-[var(--success)]/30 bg-[var(--success)]/5 p-6"
      >
        <p className="mb-4 text-[var(--text-primary)]">
          You now have everything you need to avoid layout thrashing. Start from
          the beginning to review.
        </p>
        <NextButton href="/" label="Back to Landing" />
      </motion.section>
    </div>
  );
}
