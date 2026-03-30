# Layout Thrashing & Reflow — Interactive Guide

A comprehensive educational site explaining **layout thrashing**, **reflow**, and **repaint** in the browser. Learn what forces layout, how it affects performance, and how to fix it.

## Routes

1. **Landing** — Overview and the read-write pattern
2. **Concept** — Reflow vs repaint, on-demand layout, layout thrashing theory
3. **Problem** — Interactive demo with measurable proof
4. **Solution** — Batch reads then writes, requestAnimationFrame
5. **Better Solution** — FastDOM, Virtual DOM, CSS alternatives
6. **APIs Reference** — Complete list of DOM APIs that force layout

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## References

- [On Layout & Web Performance](https://kellegous.com/j/2013/01/26/layout-performance/) — Kelly Norton
- [Avoiding layout thrashing](https://developers.google.com/web/fundamentals/performance/rendering/avoid-large-complex-layouts-and-layout-thrashing) — web.dev
- [FastDOM](https://github.com/wilsonpage/fastdom) — Wilson Page
