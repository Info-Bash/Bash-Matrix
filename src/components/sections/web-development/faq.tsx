"use client";

import { Plus } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { faqs } from "@/content/web-development";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export function Faq() {
  const [open, setOpen] = useState<string | null>(faqs[0].id);

  return (
    <section aria-labelledby="faq-title" className="chapter-faq border-line overflow-x-clip border-t px-4 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div className="min-w-0 self-start lg:sticky lg:top-28">
          <p data-reveal="up" className="text-accent text-xs font-semibold tracking-[0.24em]">COMMON QUESTIONS</p>
          <h2 id="faq-title" data-reveal="up" style={delay(100)} className="mt-4 text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            Everything You Need to Know <span className="text-accent">Before We Build.</span>
          </h2>
          <p data-reveal="up" style={delay(200)} className="text-muted mt-5 max-w-xl text-base sm:text-lg">
            Have questions about getting your website developed? We&apos;ve answered some of the most common questions to help you understand our services and what to expect.
          </p>
          {/* decorative only: a plain gradient and text, cheap to paint */}
          <div aria-hidden data-reveal="fade" className="stage border-line mt-10 hidden h-40 place-items-center rounded-3xl border font-mono text-6xl font-semibold lg:grid">
            <span>
              <span className="text-muted">{"<"}</span>
              <span className="text-accent mx-3">?</span>
              <span className="text-muted">{"/>"}</span>
            </span>
          </div>
        </div>

        <div className="border-line min-w-0 border-t">
          {faqs.map(({ id, question, answer }, i) => {
            const expanded = open === id;
            return (
              <div key={id} className="border-line border-b">
                <div data-reveal="up" style={delay(Math.min(i, 4) * 70)}>
                  <div className={`border-l-2 transition-colors duration-300 ${expanded ? "border-l-accent bg-surface" : "border-l-transparent"}`}>
                    <h3>
                      <button type="button" id={`faq-button-${id}`} aria-expanded={expanded} aria-controls={`faq-panel-${id}`} onClick={() => setOpen(expanded ? null : id)}
                        className="group flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-5 text-left focus-visible:-outline-offset-2 sm:px-6 sm:py-6">
                        <span className={`group-hover:text-accent text-base font-semibold transition-colors sm:text-lg ${expanded ? "text-accent" : ""}`}>{question}</span>
                        <span aria-hidden className={`grid size-9 shrink-0 place-items-center rounded-full border transition duration-300 ${expanded ? "bg-accent border-accent text-on-accent rotate-45" : "border-line text-accent group-hover:border-accent"}`}>
                          <Plus className="size-4" />
                        </span>
                      </button>
                    </h3>
                    <div id={`faq-panel-${id}`} role="region" aria-labelledby={`faq-button-${id}`} inert={!expanded}
                      className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                      <div className="overflow-hidden">
                        <p className="text-muted px-4 pb-6 text-sm leading-relaxed sm:pr-20 sm:pl-6 sm:text-base">{answer}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
