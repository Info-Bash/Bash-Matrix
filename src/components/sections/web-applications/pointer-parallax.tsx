"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Writes the pointer position to CSS variables. No React re-renders. */
export function PointerParallax({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const area = el?.closest("section");
    if (!el || !area) return;
    // Desktop mouse only, and never for reduced motion
    if (!matchMedia("(min-width: 64rem) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

    let frame = 0;
    const set = (x: number, y: number) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--px", x.toFixed(3));
        el.style.setProperty("--py", y.toFixed(3));
      });
    };
    const move = (e: PointerEvent) => {
      const box = area.getBoundingClientRect();
      set((e.clientX - box.left) / box.width - 0.5, (e.clientY - box.top) / box.height - 0.5);
    };
    const reset = () => set(0, 0);
    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", reset);
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", reset);
    };
  }, []);

  return <div ref={ref} className="app-enter min-w-0">{children}</div>;
}
