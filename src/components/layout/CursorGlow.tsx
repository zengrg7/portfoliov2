"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

// Share of the remaining distance the glow closes per 60 Hz frame: a soft trail, never a lag.
const FOLLOW = 0.2;
const SETTLED_PX = 0.5;

/**
 * A faint accent glow that trails a mouse pointer, behind the page content.
 * JS only writes the position into `--x`/`--y`; `.cursor-glow` in globals.css draws it,
 * moved by transform so it never repaints the page. Mouse only: touch and pen never show it,
 * and with reduced motion it is not started (CSS hides it too).
 */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) return;

    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    let frame = 0;
    let last = 0;
    let shown = false;

    const paint = () => {
      el.style.setProperty("--x", `${pos.x.toFixed(1)}px`);
      el.style.setProperty("--y", `${pos.y.toFixed(1)}px`);
    };

    const tick = (now: number) => {
      // Frame-rate independent easing, so 120 Hz screens trail the same as 60 Hz ones.
      const step = 1 - Math.pow(1 - FOLLOW, Math.min(now - last, 64) / (1000 / 60));
      last = now;
      pos.x += (target.x - pos.x) * step;
      pos.y += (target.y - pos.y) * step;
      paint();
      const settled = Math.abs(target.x - pos.x) < SETTLED_PX && Math.abs(target.y - pos.y) < SETTLED_PX;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      target.x = event.clientX;
      target.y = event.clientY;
      if (!shown) {
        // First sighting: appear where the pointer is, without sliding in from a corner.
        pos.x = target.x;
        pos.y = target.y;
        paint();
        shown = true;
        el.dataset.active = "";
      }
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    const hide = () => {
      shown = false;
      delete el.dataset.active;
    };
    const onOut = (event: PointerEvent) => {
      if (!event.relatedTarget) hide(); // pointer left the window
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onOut);
    window.addEventListener("blur", hide);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
      window.removeEventListener("blur", hide);
      hide();
    };
  }, []);

  return <div ref={ref} className="cursor-glow" aria-hidden="true" />;
}
