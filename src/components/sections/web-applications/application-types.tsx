"use client";

import { Blocks, Building2, Contact, KeyRound, Layers, Workflow } from "lucide-react";
import { useState, type CSSProperties, type KeyboardEvent } from "react";
import { useRotation } from "../services/use-rotation";
import { screens } from "./app-type-screens";

const types = [
  { id: "management", icon: Building2, title: "Business Management Systems", text: "Centralised platforms that help businesses manage operations, organise information and oversee everyday activities." },
  { id: "crm", icon: Contact, title: "Customer Relationship Management (CRM)", text: "Applications designed to manage customer information, track interactions and organise business relationships." },
  { id: "saas", icon: Layers, title: "SaaS Platforms", text: "Web-based software solutions that allow users to access powerful tools and services through subscription-based or other access models." },
  { id: "portal", icon: KeyRound, title: "Customer & Business Portals", text: "Secure, role-based platforms that provide customers, employees or business partners with dedicated access to information and services." },
  { id: "automation", icon: Workflow, title: "Workflow & Automation Systems", text: "Custom applications that streamline repetitive tasks, organise business processes and improve operational efficiency." },
  { id: "custom", icon: Blocks, title: "Custom Web-Based Platforms", text: "Tailored applications developed around specialised business ideas, unique requirements and complex operational needs." },
] as const;

// Three tiles beside the showcase, three beneath it: an L-shaped composition
const place = ["lg:col-span-4 lg:col-start-9 lg:row-start-1", "lg:col-span-4 lg:col-start-9 lg:row-start-2", "lg:col-span-4 lg:col-start-9 lg:row-start-3", "lg:col-span-4 lg:row-start-4", "lg:col-span-4 lg:row-start-4", "lg:col-span-4 lg:row-start-4"];
const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export function ApplicationTypes() {
  // Once a visitor picks a category, it stays until they pick another
  const [chosen, setChosen] = useState(false);
  const { ref, active, select, pauseHandlers } = useRotation(types.length, 5000, !chosen);

  function choose(index: number) {
    setChosen(true);
    select(index);
  }

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const n = types.length;
    const next = { ArrowRight: (active + 1) % n, ArrowDown: (active + 1) % n, ArrowLeft: (active + n - 1) % n, ArrowUp: (active + n - 1) % n, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    choose(next);
    e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next].focus();
  }

  return (
    <section {...pauseHandlers} aria-labelledby="apptypes-title" className="webapp-types overflow-hidden px-4 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <header className="mx-auto max-w-3xl text-center">
          <p data-reveal="up" className="text-accent text-xs font-semibold tracking-[0.24em]">WHAT WE BUILD</p>
          <h2 id="apptypes-title" data-reveal="up" style={delay(100)} className="mt-4 text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            Purpose-Built Applications for <span className="text-accent">the Way You Do Business.</span>
          </h2>
          <p data-reveal="up" style={delay(200)} className="text-muted mt-5 text-base sm:text-lg">
            Every business has different digital needs. We develop custom web applications that bring your ideas to life, simplify complex processes and create more connected digital experiences.
          </p>
        </header>

        <div ref={ref} className="mt-12 grid gap-4 lg:grid-cols-12">
          <div role="tablist" aria-label="Types of web application" onKeyDown={onKeyDown} className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:contents">
            {types.map(({ id, icon: Icon, title }, i) => {
              const on = i === active;
              return (
                <div key={id} role="presentation" data-reveal="up" style={delay((i % 3) * 100)} className={`flex ${place[i]}`}>
                  <button type="button" role="tab" id={`apptype-tab-${id}`} aria-selected={on} aria-controls={`apptype-panel-${id}`} tabIndex={on ? 0 : -1} onClick={() => choose(i)}
                    className={`group flex w-full cursor-pointer flex-col justify-center rounded-2xl border p-4 text-left transition-colors duration-300 lg:p-6 ${on ? "border-accent bg-accent/10" : "border-line bg-surface/60 hover:border-accent/60"}`}>
                    <span className="flex items-center justify-between">
                      <span className={`grid size-10 place-items-center rounded-xl transition-colors ${on ? "bg-accent text-on-accent" : "bg-accent/10 text-accent"}`}><Icon aria-hidden className="size-5" /></span>
                      <span aria-hidden className="text-muted text-xs font-semibold">0{i + 1}</span>
                    </span>
                    <span className="mt-3 block text-sm leading-snug font-semibold lg:text-lg">{title}</span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* featured showcase: panels share one cell, so switching never shifts the layout */}
          <div data-reveal="zoom" className="stage border-line shadow-glow grid min-w-0 rounded-[2rem] border p-4 sm:p-8 lg:col-span-8 lg:col-start-1 lg:row-span-3 lg:row-start-1">
            {types.map(({ id, title, text }, i) => {
              const Screen = screens[id];
              return (
                <div key={id} role="tabpanel" id={`apptype-panel-${id}`} aria-labelledby={`apptype-tab-${id}`} inert={i !== active}
                  className={`col-start-1 row-start-1 flex min-w-0 flex-col transition-[opacity,translate,visibility] duration-500 ${i === active ? "opacity-100" : "invisible translate-y-3 opacity-0"}`}>
                  <div className="mb-5">
                    <h3 className="text-xl font-bold sm:text-2xl">{title}</h3>
                    <p className="text-muted mt-2 max-w-2xl text-sm sm:text-base">{text}</p>
                  </div>
                  <div role="img" aria-label={`Demo screen for ${title}`} className="@container mt-auto">
                    <div aria-hidden className="overflow-hidden rounded-[1.2rem] border border-emerald-300/35 bg-[#05110d] text-[clamp(9px,2.1cqw,14px)] leading-snug text-white shadow-[0_24px_60px_rgb(0_0_0/0.35)]">
                      <div className="flex items-center gap-[0.4em] border-b border-white/10 px-[1.2em] py-[0.8em]">
                        {["bg-rose-400", "bg-amber-300", "bg-emerald-400"].map((c) => <span key={c} className={`size-[0.65em] rounded-full ${c}`} />)}
                        <span className="ml-[0.8em] text-white/50">Demo application</span>
                      </div>
                      <div className="min-h-[23em] p-[1.2em]"><Screen /></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
