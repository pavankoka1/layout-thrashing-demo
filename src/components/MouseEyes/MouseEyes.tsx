"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

const WITTY_MESSAGES = [
  "I see your layout thrashing from here.",
  "Every reflow is being watched.",
  "Batch those reads and writes!",
  "Forced layout detected. Proceed with caution.",
  "60fps or bust.",
];

export function MouseEyes() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });
  const [message, setMessage] = useState<string | null>(null);
  const [messageIndex, setMessageIndex] = useState(0);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const normalizedX = (e.clientX / w - 0.5) * 2;
    const normalizedY = (e.clientY / h - 0.5) * 2;
    targetRef.current = {
      x: Math.max(-1, Math.min(1, normalizedX)) * 6,
      y: Math.max(-1, Math.min(1, normalizedY)) * 6,
    };
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const size = 64;
    const height = 48;
    canvas.width = size * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const draw = () => {
      mouseRef.current.x = lerp(mouseRef.current.x, targetRef.current.x, 0.15);
      mouseRef.current.y = lerp(mouseRef.current.y, targetRef.current.y, 0.15);

      const px = mouseRef.current.x;
      const py = mouseRef.current.y;

      ctx.clearRect(0, 0, size, height);

      const eyeY = height / 2;
      const eyeSpacing = size / 4;
      const leftEyeX = size / 2 - eyeSpacing;
      const rightEyeX = size / 2 + eyeSpacing;
      const pupilRadius = 4;
      const socketRx = 14;
      const socketRy = 8;

      const root = document.documentElement;
      const bg =
        getComputedStyle(root).getPropertyValue("--bg-secondary").trim() ||
        "#13131a";
      const tertiary =
        getComputedStyle(root).getPropertyValue("--bg-tertiary").trim() ||
        "#1a1a24";
      const primary =
        getComputedStyle(root).getPropertyValue("--text-primary").trim() ||
        "#e4e4e7";

      ctx.fillStyle = bg;
      ctx.strokeStyle = tertiary;
      ctx.lineWidth = 1;

      [leftEyeX, rightEyeX].forEach((cx) => {
        ctx.beginPath();
        ctx.ellipse(cx, eyeY, socketRx, socketRy, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      ctx.fillStyle = primary;
      [leftEyeX, rightEyeX].forEach((cx) => {
        const px1 = cx + px;
        const py1 = eyeY + py;
        ctx.beginPath();
        ctx.ellipse(
          px1,
          py1,
          pupilRadius * 0.75,
          pupilRadius,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();
      });

      ctx.fillStyle = "rgba(255,255,255,0.6)";
      [leftEyeX, rightEyeX].forEach((cx) => {
        const px1 = cx + px + 1;
        const py1 = eyeY + py - 1;
        ctx.beginPath();
        ctx.ellipse(px1, py1, 1.5, 2, 0, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(draw);
    };
    const id = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(id);
  }, []);

  const handleClick = useCallback(() => {
    const msg = WITTY_MESSAGES[messageIndex % WITTY_MESSAGES.length];
    setMessage(msg);
    setMessageIndex((i) => i + 1);
    setTimeout(() => setMessage(null), 3000);
  }, [messageIndex]);

  return (
    <>
      <motion.div
        className="fixed right-6 top-6 z-40 cursor-pointer"
        onClick={handleClick}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Click for a surprise"
      >
        <div className="rounded-full border border-[var(--bg-tertiary)] bg-[var(--bg-secondary)] p-2 shadow-lg transition-shadow hover:shadow-xl">
          <canvas ref={canvasRef} width={64} height={48} />
        </div>
      </motion.div>

      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="fixed right-6 top-24 z-50 max-w-[260px] rounded-lg border border-[var(--bg-tertiary)] bg-[var(--bg-secondary)] px-4 py-3 shadow-xl"
          >
            <p className="text-sm text-[var(--text-primary)]">{message}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
