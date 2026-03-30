/**
 * Central copy for titles, descriptions, and keyword clusters.
 * Used by root metadata, route layouts, and structured data.
 */
export const SITE_NAME = "Layout Thrashing";
export const SITE_TAGLINE =
  "Forced synchronous layout, reflow, batching & browser rendering";

/** Broad keyword clusters so related searches can surface this resource. */
export const GLOBAL_KEYWORDS: readonly string[] = [
  "layout thrashing",
  "layout thrashing javascript",
  "reflow",
  "browser reflow",
  "forced reflow",
  "forced synchronous layout",
  "FSL",
  "forced layout",
  "synchronous layout",
  "Document::UpdateStyleAndLayout",
  "layout invalidation",
  "style recalculation",
  "browser rendering",
  "rendering pipeline",
  "critical rendering path",
  "Chrome rendering",
  "Chrome Performance",
  "Chrome DevTools Performance",
  "Performance panel",
  "Layout shift",
  "offsetWidth",
  "offsetHeight",
  "getBoundingClientRect",
  "clientWidth",
  "scrollWidth",
  "requestAnimationFrame",
  "rAF batching",
  "read write batching",
  "DOM reads and writes",
  "fastdom",
  "virtual DOM",
  "React layout",
  "avoid reflow",
  "minimize reflow",
  "paint",
  "composite",
  "layers",
  "GPU compositing",
  "JavaScript performance",
  "front-end performance",
  "web performance",
];

export const DEFAULT_DESCRIPTION =
  "Interactive deep dive into layout thrashing: forced synchronous layout, style & layout invalidation, read–write batching, Chrome Performance tooling, requestAnimationFrame patterns, FastDOM, and which DOM APIs trigger reflow.";
