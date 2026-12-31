"use client";

import { ClipboardCheck, CodeXml, Map, MessagesSquare, Rocket, Wrench } from "lucide-react";
import { useState, type CSSProperties, type KeyboardEvent } from "react";
import { processStages } from "@/content/web-development";
import { ProcessVisual } from "./process-visuals";

const icons = { discovery: MessagesSquare, planning: Map, build: CodeXml, testing: ClipboardCheck, launch: Rocket };
const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export function DevelopmentProcess() {
  const [active, setActive] = useState(0);

  function select(index: number, button: HTMLElement) {
    setActive(index);
    // On phones the open panel moves with the selection, so keep the tapped stage in view
    requestAnimationFrame(() => button.scrollIntoView({ block: "nearest" }));
  }

  function onKeyDown(e: KeyboardEvent<HTMLOListElement>) {
    const n = processStages.length;
    const next = { ArrowRight: (active + 1) % n, ArrowDown: (active + 1) % n, ArrowLeft: (active + n - 1) % n, ArrowUp: (active + n - 1) % n, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const button = e.currentTarget.querySelectorAll<HTMLButtonElement>("button")[next];
    button.focus();
    select(next, button);
  }

  return (
    <section aria-labelledby="process-title" className="border-line overflow-hidden border-t px-4 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto max-w-3xl text-center">
          <p data-reveal="up" className="text-accent text-xs font-semibold tracking-[0.24em]">HOW WE WORK</p>
          <h2 id="process-title" data-reveal="up" style={delay(100)} className="mt-4 text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            From First Conversation to <span className="text-accent">Final Launch.</span>
          </h2>
          <p data-reveal="up" style={delay(200)} className="text-muted mt-5 text-base sm:text-lg">
            A clear and collaborative process that transforms your ideas into a professional digital experience.
          </p>
        </header>

        {/* Phones: vertical list, panel opens under its stage. Desktop: stages in row 1, panels stacked in row 2. */}
        <ol onKeyDown={onKeyDown} className="mt-12 lg:grid lg:grid-cols-5">
          {processStages.map(({ id, title, text }, i) => {
            const Icon = icons[id];
            const on = i === active;
            const reached = i <= active;
            const passed = i < active;
            const last = i === processStages.length - 1;
            return (
              <li key={id} className="relative pb-4 lg:contents">
                {!last && (
                  <span aria-hidden className={`absolute top-16 bottom-0 left-8 w-0.5 -translate-x-1/2 transition-colors duration-500 lg:hidden ${passed ? "bg-accent" : "bg-line"}`} />
                )}
                <div data-reveal="up" style={{ ...delay(i * 120), gridColumnStart: i + 1 }} className="relative lg:row-start-1">
                  {!last && (
                    <span aria-hidden className="bg-line absolute top-8 right-[calc(-50%+2.5rem)] left-[calc(50%+2.5rem)] hidden h-0.5 lg:block">
                      <span className={`bg-accent shadow-glow block h-full origin-left transition-transform duration-500 ${passed ? "scale-x-100" : "scale-x-0"}`} />
                    </span>
                  )}
                  <button type="button" aria-expanded={on} aria-controls={`process-panel-${id}`} onClick={(e) => select(i, e.currentTarget)}
                    className="group flex w-full scroll-mt-24 cursor-pointer items-center gap-4 rounded-2xl text-left lg:flex-col lg:gap-3 lg:text-center">
                    <span className={`grid size-16 shrink-0 place-items-center rounded-2xl border transition duration-300 ${on ? "bg-accent border-accent text-on-accent shadow-glow" : reached ? "border-accent bg-surface text-accent" : "border-line bg-surface text-muted group-hover:border-accent group-hover:text-accent"}`}>
                      <Icon aria-hidden className="size-6" />
                    </span>
                    <span className="lg:px-2">
                      <span className={`block text-2xl font-bold tabular-nums transition-colors ${on ? "text-accent" : "text-muted"}`}>0{i + 1}</span>
                      <span className={`block text-sm font-semibold ${on ? "" : "text-muted"}`}>{title}</span>
                    </span>
                  </button>
                </div>

                <div id={`process-panel-${id}`} role="region" aria-label={title}
                  className={`min-w-0 pt-4 pl-12 sm:pl-20 lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:pt-10 lg:pl-0 ${on ? "motion-safe:[animation:rise_.5s_ease-out]" : "max-lg:hidden lg:invisible"}`}>
                  <div data-reveal={i === 0 ? "zoom" : undefined} className="h-full">
                    <div className="border-line shadow-glow grid h-full overflow-hidden rounded-3xl border lg:grid-cols-[5fr_6fr]">
                      <div className="flex flex-col justify-center p-6 sm:p-10">
                        <p className="text-accent text-sm font-semibold">Stage {i + 1} of {processStages.length}</p>
                        <h3 className="mt-3 text-2xl font-bold text-balance sm:text-3xl">{title}</h3>
                        <p className="text-muted mt-4 leading-relaxed">{text}</p>
                      </div>
                      <div className="stage border-line grid min-h-60 place-items-center lg:min-h-72 border-t p-4 py-8 sm:p-10 lg:border-t-0 lg:border-l">
                        <ProcessVisual id={id} />
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <div data-reveal="up" className="border-line mt-8 flex items-start gap-4 rounded-2xl border border-dashed p-5 sm:items-center">
          <Wrench aria-hidden className="text-accent size-5 shrink-0" />
          <p className="text-muted text-sm">
            <strong className="text-foreground font-semibold">Optional after launch:</strong> maintenance and ongoing support are available if you want us to keep looking after your website.
          </p>
        </div>
      </div>
    </section>
  );
}
