import { Blocks, Fingerprint, LifeBuoy, ScanSearch, Settings2 } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { AnnotatedStore } from "./annotated-store";

const reasons = [
  { icon: Fingerprint, title: "Built Around Your Business", text: "Every store is developed with your products, customers, operations and business objectives in mind." },
  { icon: Blocks, title: "Flexible Development Approaches", text: "From WordPress and WooCommerce to custom e-commerce platforms, we choose the right development approach for your requirements." },
  { icon: Settings2, title: "Functionality That Matters", text: "We focus on the features, integrations and capabilities that make your online store work effectively." },
  { icon: ScanSearch, title: "Attention to Every Detail", text: "From product presentation to checkout functionality, we pay attention to the details that shape the overall shopping experience." },
  { icon: LifeBuoy, title: "Support Beyond Launch", text: "We can provide ongoing maintenance and technical support to help keep your store running, depending on your chosen support arrangement." },
];

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export function WhyChooseEcommerce() {
  return (
    <section aria-labelledby="choose-title" className="border-line relative isolate overflow-hidden border-t bg-[#fbfdfc] px-4 py-20 sm:px-8 lg:py-28 dark:bg-[#040806]">
      {/* one static emerald light behind the store */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_40%_at_70%_35%,color-mix(in_srgb,var(--accent)_16%,transparent),transparent_70%)]" />
      {/* the group lets a hovered reason light its point on the store, with CSS only */}
      <div className="group/why mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-[5fr_6fr] lg:gap-16">
          <header className="min-w-0">
            <p data-reveal="up" className="text-accent text-xs font-semibold tracking-[0.24em]">THE BASH MATRIX DIFFERENCE</p>
            <h2 id="choose-title" data-reveal="up" style={delay(100)} className="mt-4 text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
              More Than an Online Store. <span className="text-accent">A Solution Built Around Your Business.</span>
            </h2>
            <p data-reveal="up" style={delay(200)} className="text-muted mt-6 max-w-xl text-base sm:text-lg">
              Your e-commerce business deserves more than a standard store setup. We bring together technical expertise, practical thinking and a commitment to quality to build solutions that support the way your business operates.
            </p>
            <div data-reveal="up" style={delay(300)} className="border-accent mt-8 border-l-2 pl-5">
              <Image src="/brand/mark-dark-480.webp" alt="BASH MATRIX" width={480} height={182} className="hidden h-auto w-28 dark:block" />
              <Image src="/brand/mark-light-480.webp" alt="BASH MATRIX" width={480} height={182} className="h-auto w-28 dark:hidden" />
              <p className="mt-2 text-lg font-semibold">Your business sets the brief.</p>
            </div>
          </header>
          <div data-reveal="zoom" className="min-w-0 px-2">
            <AnnotatedStore />
          </div>
        </div>

        <ol className="mt-16 grid gap-x-6 md:grid-cols-2 lg:grid-cols-5">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <li key={title} data-reason={i + 1} className="group border-line hover:border-accent border-t-2 py-6 transition-colors duration-300">
              <div data-reveal="up" style={delay(i * 90)}>
                <div className="flex items-center justify-between">
                  <span className="text-accent bg-accent/10 group-hover:bg-accent group-hover:text-on-accent grid size-11 place-items-center rounded-xl transition-colors"><Icon aria-hidden className="size-5" /></span>
                  <span aria-hidden className="text-muted group-hover:text-accent text-sm font-semibold tabular-nums">0{i + 1}</span>
                </div>
                <h3 className="mt-5 text-lg leading-snug font-bold">{title}</h3>
                <p className="text-muted mt-3 text-sm leading-relaxed">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
