"use client";

import { Gauge, Layers, MonitorSmartphone, MousePointerClick, Search, ShieldCheck } from "lucide-react";
import { useState, type CSSProperties, type KeyboardEvent } from "react";
import { capabilities } from "@/content/web-development";
import { CapabilityVisual } from "./capability-visuals";

const icons = { responsive: MonitorSmartphone, performance: Gauge, seo: Search, security: ShieldCheck, architecture: Layers, experience: MousePointerClick };
const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export function CapabilitiesShowcase() {
  const [active, setActive] = useState(0);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const n = capabilities.length;
    const next = { ArrowRight: (active + 1) % n, ArrowDown: (active + 1) % n, ArrowLeft: (active + n - 1) % n, ArrowUp: (active + n - 1) % n, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next].focus();
  }

  return (
    <section aria-labelledby="quality-title" className="quality-section overflow-hidden px-4 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto max-w-3xl text-center">
          <p data-reveal="up" className="text-accent text-xs font-semibold tracking-[0.24em]">BUILT WITH PURPOSE</p>
          <h2 id="quality-title" data-reveal="up" style={delay(100)} className="mt-4 text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            More Than Just a Website. <span className="text-accent">Built for Performance.</span>
          </h2>
          <p data-reveal="up" style={delay(200)} className="text-muted mt-5 text-base sm:text-lg">
            Every website we develop is built with attention to the details that matter — from performance and responsiveness to security and long-term reliability.
          </p>
        </header>

        {/* stage: all panels share one cell, so switching cross-fades with no layout shift */}
        <div data-reveal="zoom" className="stage border-line shadow-glow mt-12 grid rounded-[2rem] border px-4 py-8 sm:px-10 sm:py-12">
          {capabilities.map(({ id, text }, i) => (
            <div key={id} role="tabpanel" id={`quality-panel-${id}`} aria-labelledby={`quality-tab-${id}`} inert={i !== active}
              className={`col-start-1 row-start-1 flex min-w-0 flex-col items-center justify-center gap-6 transition-all duration-500 ${i === active ? "opacity-100" : "invisible translate-y-3 scale-[0.98] opacity-0"}`}>
              <CapabilityVisual id={id} />
              <p className="max-w-md text-center text-sm sm:text-base lg:sr-only">{text}</p>
            </div>
          ))}
        </div>

        <div role="tablist" aria-label="Website capabilities" onKeyDown={onKeyDown} className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-x-6">
          {capabilities.map(({ id, title, text }, i) => {
            const Icon = icons[id];
            const on = i === active;
            return (
              <div key={id} role="presentation" data-reveal="up" style={delay((i % 3) * 120)} className="flex">
                <button type="button" role="tab" id={`quality-tab-${id}`} aria-selected={on} aria-controls={`quality-panel-${id}`} tabIndex={on ? 0 : -1} onClick={() => setActive(i)}
                  className={`group relative w-full cursor-pointer overflow-hidden rounded-2xl border p-4 text-left transition duration-300 lg:p-5 ${on ? "border-accent bg-accent/10 shadow-glow" : "border-line hover:border-accent/60 hover:bg-accent/5"}`}>
                  <span aria-hidden className={`bg-accent absolute inset-x-0 top-0 h-0.5 origin-left transition-transform duration-500 ${on ? "scale-x-100" : "scale-x-0"}`} />
                  <span className="flex items-center justify-between">
                    <Icon aria-hidden className="text-accent size-6 transition-transform motion-safe:group-hover:-translate-y-0.5" />
                    <span aria-hidden className="text-muted text-xs font-semibold">0{i + 1}</span>
                  </span>
                  <span className="mt-3 block text-sm font-semibold sm:text-base">{title}</span>
                  <span className="text-muted mt-2 hidden text-sm leading-relaxed lg:block">{text}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
