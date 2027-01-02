"use client";

import { useState, type CSSProperties, type KeyboardEvent } from "react";
import { benefitViews } from "./benefit-views";

const benefits = [
  { title: "Streamline Business Operations", text: "Automate repetitive activities, organise workflows and simplify the way your business handles everyday tasks." },
  { title: "Bring Everything Together", text: "Connect important business processes, information and tools within one centralised platform." },
  { title: "Improve Collaboration & Accessibility", text: "Give employees, customers and other authorised users access to the tools and information they need through the web." },
  { title: "Build Around Your Business Needs", text: "Develop functionality and workflows that reflect how your business operates rather than forcing your operations into generic software." },
];
const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export function WhyWebApplications() {
  const [active, setActive] = useState(0);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const n = benefits.length;
    const next = { ArrowDown: (active + 1) % n, ArrowRight: (active + 1) % n, ArrowUp: (active + n - 1) % n, ArrowLeft: (active + n - 1) % n, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next].focus();
  }

  return (
    <section aria-labelledby="whyapp-title" className="webapp-why overflow-hidden px-4 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <header className="grid gap-5 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16">
          <div>
            <p data-reveal="up" className="text-accent text-xs font-semibold tracking-[0.24em]">WHY WEB APPLICATIONS</p>
            <h2 id="whyapp-title" data-reveal="up" style={delay(100)} className="mt-4 text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
              Go Beyond a Website. <span className="text-accent">Build a Smarter Way to Work.</span>
            </h2>
          </div>
          <p data-reveal="up" style={delay(200)} className="text-muted text-base sm:text-lg">
            As your business grows, ordinary websites may no longer meet every operational need. Web applications provide interactive, purpose-built solutions that help manage processes, connect users and make everyday business activities more efficient.
          </p>
        </header>

        <div className="mt-12 grid items-center gap-6 lg:mt-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div role="tablist" aria-label="Benefits of a web application" aria-orientation="vertical" onKeyDown={onKeyDown} className="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:gap-0">
            {benefits.map(({ title, text }, i) => {
              const on = i === active;
              return (
                <div key={title} role="presentation" data-reveal="up" style={delay(i * 100)} className="flex">
                  <button type="button" role="tab" id={`whyapp-tab-${i}`} aria-selected={on} aria-controls={`whyapp-panel-${i}`} tabIndex={on ? 0 : -1} onClick={() => setActive(i)}
                    className={`group border-line relative w-full cursor-pointer rounded-2xl border p-4 text-left transition-colors duration-300 lg:rounded-none lg:border-0 lg:border-t lg:py-6 lg:pr-4 lg:pl-6 ${on ? "bg-accent/10 max-lg:border-accent" : "hover:bg-accent/5"}`}>
                    <span aria-hidden className={`bg-accent absolute inset-y-0 left-0 hidden w-0.5 origin-top transition-transform duration-500 lg:block ${on ? "scale-y-100" : "scale-y-0"}`} />
                    <span aria-hidden className={`block text-xs font-bold ${on ? "text-accent" : "text-muted"}`}>0{i + 1}</span>
                    <span className="mt-1 block text-sm font-semibold sm:text-base lg:text-xl">{title}</span>
                    <span className="text-muted mt-2 hidden text-sm leading-relaxed lg:block">{text}</span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* panels share one cell, so switching never shifts the layout */}
          <div data-reveal="zoom" className="grid min-w-0">
            {benefitViews.map(({ screen, heading, View }, i) => (
              <div key={screen} role="tabpanel" id={`whyapp-panel-${i}`} aria-labelledby={`whyapp-tab-${i}`} inert={i !== active}
                className={`col-start-1 row-start-1 flex min-w-0 flex-col transition-[opacity,translate,visibility] duration-500 ${i === active ? "opacity-100" : "invisible translate-y-3 opacity-0"}`}>
                <div role="img" aria-label={`Demo business platform, ${screen} screen: ${heading}`} className="@container flex-1">
                  <div aria-hidden className="flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-emerald-300/35 bg-[#05110d] text-[clamp(9px,2.2cqw,14px)] leading-snug text-white shadow-[0_30px_70px_rgb(0_0_0/0.35),0_0_50px_rgb(2_240_163/0.12)]">
                    <div className="flex items-center justify-between border-b border-white/10 px-[1.4em] py-[1em]">
                      <b>Demo workspace</b>
                      <span className="flex gap-[0.4em]">{benefitViews.map((v, j) => <span key={v.screen} className={`rounded-full px-[0.9em] py-[0.25em] ${j === i ? "bg-[#02f0a3] font-semibold text-black" : "text-white/50"}`}>{v.screen}</span>)}</span>
                    </div>
                    <div className="flex-1 p-[1.4em]">
                      <p className="mb-[1em] text-[1.35em] font-bold">{heading}</p>
                      <View />
                    </div>
                  </div>
                </div>
                <p className="text-muted mt-4 text-sm sm:text-base lg:sr-only">{benefits[i].text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
