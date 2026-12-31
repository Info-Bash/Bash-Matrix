"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { services } from "@/content/services";
import { FeaturedService } from "./featured-service";
import { ServiceSelector } from "./service-selector";
import { useRotation } from "./use-rotation";

export function ServicesSection() {
  const { ref, active, select, pauseHandlers } = useRotation(services.length);

  return (
    <section id="services" aria-labelledby="services-title" className="services-bg relative isolate overflow-hidden px-4 py-16 sm:px-8 lg:py-20">
      <svg data-reveal="fade" aria-hidden viewBox="0 0 1440 1000" preserveAspectRatio="none" className="text-accent pointer-events-none absolute inset-0 -z-10 size-full" fill="none" stroke="currentColor">
        <path d="M0 210C90 150 120 40 320 0M0 170C70 130 90 40 230 0" strokeOpacity=".3" />
        <path d="M0 910C180 850 300 1010 520 960S900 930 1000 980M1080 1000C1180 900 1300 900 1440 820" strokeOpacity=".35" />
      </svg>
      <div aria-hidden className="services-dots" />

      <header className="mx-auto max-w-2xl text-center">
        <p data-reveal="up" className="border-line bg-surface inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold tracking-[0.15em]">
          <span aria-hidden className="badge-dot bg-accent size-2.5 rounded-full" /> WHAT WE DO
        </p>
        <h2 data-reveal="up" style={{ "--reveal-delay": "120ms" } as React.CSSProperties} id="services-title" className="mt-5 text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
          Digital Solutions <span className="text-accent block">Built for Growth</span>
        </h2>
        <p data-reveal="up" style={{ "--reveal-delay": "240ms" } as React.CSSProperties} className="text-muted mt-4 text-base sm:text-lg">
          From idea to impact, we deliver innovative digital solutions that help businesses grow, compete and thrive.
        </p>
      </header>

      <div ref={ref} className="mx-auto mt-10 grid max-w-7xl gap-6 md:grid-cols-[1.15fr_1fr] lg:grid-cols-[1.5fr_1fr] lg:gap-10">
        <div data-reveal="left" {...pauseHandlers} className="glass panel-tech grid min-w-0 rounded-3xl p-5 sm:p-8">
          {services.map((service, i) => <FeaturedService key={service.slug} service={service} active={i === active} />)}
        </div>
        <div {...pauseHandlers} className="flex flex-col">
          <ServiceSelector active={active} onSelect={select} />
        </div>
      </div>

      <div data-reveal="up" className="mt-10 text-center">
        <Link href="/services" prefetch={false} className="btn-glow inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm font-semibold">
          Explore All Services <ArrowRight aria-hidden className="text-accent size-4" />
        </Link>
      </div>
    </section>
  );
}
