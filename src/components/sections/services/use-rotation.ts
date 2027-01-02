"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";
function subscribe(onChange: () => void) {
  const media = matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

/** Advances every `delay` ms while the element is on screen and nobody is interacting. */
export function useRotation(count: number, delay = 5000, enabled = true) {
  // A new object on every selection restarts the timer, even for the same item
  const [current, setCurrent] = useState({ index: 0 });
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useSyncExternalStore(subscribe, () => matchMedia(query).matches, () => false);
  const running = enabled && visible && !hovering && !focused && !reduced;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setCurrent(({ index }) => ({ index: (index + 1) % count })), delay);
    return () => clearTimeout(timer);
  }, [running, current, count, delay]);

  return {
    ref,
    active: current.index,
    select: (index: number) => setCurrent({ index }),
    pauseHandlers: {
      // Mouse only: a tap on a touch screen must not leave rotation stuck
      onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && setHovering(true),
      onPointerLeave: () => setHovering(false),
      // Keyboard focus only, for the same reason
      onFocus: (e: React.FocusEvent) => e.target.matches(":focus-visible") && setFocused(true),
      onBlur: (e: React.FocusEvent) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false),
    },
  };
}
