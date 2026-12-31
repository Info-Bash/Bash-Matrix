import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ctaLinks } from "@/config/links";
import { websiteTypes, type WebsiteTypeId } from "@/content/web-development";
import { SitePreview } from "./site-previews";

// Editorial layout: each type gets its own width, height and position
const layout: Record<WebsiteTypeId, { cell: string; stage: string }> = {
  business: { cell: "lg:col-span-7", stage: "h-64 sm:h-72 lg:h-[26rem]" },
  corporate: { cell: "lg:col-span-5 lg:mt-24", stage: "h-64 sm:h-72 lg:h-80" },
  portfolio: { cell: "lg:col-span-4", stage: "h-64 sm:h-72" },
  landing: { cell: "lg:col-span-4 lg:-mt-10", stage: "h-72 lg:h-[24rem]" },
  blog: { cell: "lg:col-span-4 lg:mt-8", stage: "h-64 sm:h-72 lg:h-80" },
  custom: { cell: "md:col-span-2 lg:col-span-12 lg:mt-6", stage: "h-72 sm:h-96 lg:h-[24rem]" },
};
const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export function WhatWeBuild() {
  return (
    <section aria-labelledby="build-title" className="build-section overflow-hidden px-4 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <header className="mx-auto max-w-3xl text-center">
          <p data-reveal="up" className="text-accent text-xs font-semibold tracking-[0.24em]">WHAT WE BUILD</p>
          <h2 id="build-title" data-reveal="up" style={delay(100)} className="mt-4 text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            Digital Experiences Built Around <span className="text-accent">Your Business.</span>
          </h2>
          <p data-reveal="up" style={delay(200)} className="text-muted mt-5 text-base sm:text-lg">
            From establishing your online presence to developing tailored digital experiences, we build websites designed to meet your business needs.
          </p>
        </header>

        <ul className="mt-14 grid items-start gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-12">
          {websiteTypes.map(({ id, title, text }, i) => {
            const wide = id === "custom";
            return (
              <li key={id} data-reveal="up" style={delay((i % 3) * 130)} className={`min-w-0 ${layout[id].cell}`}>
                <article className={`group relative ${wide ? "lg:grid lg:grid-cols-[1.5fr_1fr] lg:items-center lg:gap-10" : ""}`}>
                  <div aria-hidden className={`stage border-line group-hover:border-accent group-hover:shadow-glow relative overflow-hidden rounded-3xl border px-4 pt-6 transition duration-500 sm:px-8 sm:pt-8 ${layout[id].stage}`}>
                    <div className="transition-transform duration-700 motion-safe:group-hover:-translate-y-2 motion-safe:group-hover:scale-[1.03]">
                      <SitePreview id={id} />
                    </div>
                  </div>
                  <div className={wide ? "mt-5 lg:mt-0" : "mt-5"}>
                    <p aria-hidden className="text-accent text-sm font-semibold">0{i + 1}</p>
                    <h3 className={`mt-1 font-semibold ${wide || id === "business" ? "text-2xl sm:text-3xl" : "text-xl"}`}>{title}</h3>
                    <p className="text-muted mt-2 max-w-md text-sm leading-relaxed sm:text-base">{text}</p>
                    {/* stretched link: the whole showcase item is clickable */}
                    <Link href={ctaLinks.startProject} className="text-accent mt-3 inline-flex items-center gap-2 py-1 text-sm font-semibold after:absolute after:inset-0">
                      Enquire about this <span className="sr-only">({title})</span>
                      <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </Link>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
