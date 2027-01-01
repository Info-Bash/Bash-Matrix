import type { CSSProperties } from "react";
import { SolutionVisual, type Solution } from "./solution-visuals";

// `span` sets width on the grid; `columns` marks the two featured cards that split into text and visual
const solutions: { id: Solution; title: string; text: string; span: string; columns?: string }[] = [
  { id: "retail", title: "Online Retail Stores", text: "Professional online shops where businesses can showcase products, manage inventory and sell directly to customers.", span: "md:col-span-2 lg:col-span-12", columns: "lg:grid-cols-[5fr_7fr]" },
  { id: "wholesale", title: "Wholesale & B2B Stores", text: "E-commerce platforms designed for wholesale businesses, bulk purchasing and business-to-business transactions.", span: "lg:col-span-7" },
  { id: "subscription", title: "Subscription-Based Stores", text: "Online stores that support recurring product or service purchases based on defined subscription arrangements.", span: "lg:col-span-5" },
  { id: "marketplace", title: "Multi-Vendor Marketplaces", text: "Platforms where multiple sellers can list products and manage their own selling activities within one marketplace.", span: "lg:col-span-5" },
  { id: "digital", title: "Digital Product Stores", text: "Online platforms for selling downloadable products such as digital resources, templates and other digital goods.", span: "lg:col-span-7" },
  { id: "custom", title: "Custom E‑commerce Solutions", text: "Tailored commerce platforms built around specialised products, unique workflows and specific business requirements.", span: "md:col-span-2 lg:col-span-12", columns: "lg:grid-cols-[7fr_5fr]" },
];

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export function EcommerceSolutions() {
  return (
    // neutral chapter: local surface and line tokens, so the storefront colours stand out
    <section aria-labelledby="solutions-title" className="border-line overflow-hidden border-t bg-white px-4 py-20 [--line:#e1e5e4] [--surface:#f5f7f6] sm:px-8 lg:py-28 dark:bg-[#101213] dark:[--line:#2b3032] dark:[--surface:#17191b]">
      <div className="mx-auto max-w-7xl">
        <header className="max-w-3xl">
          <p data-reveal="up" className="text-accent text-xs font-semibold tracking-[0.24em]">OUR E-COMMERCE SOLUTIONS</p>
          <h2 id="solutions-title" data-reveal="up" style={delay(100)} className="mt-4 text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            The Right Online Store for the <span className="text-accent">Way You Do Business.</span>
          </h2>
          <p data-reveal="up" style={delay(200)} className="text-muted mt-5 text-base sm:text-lg">
            Whether you&apos;re launching your first online store or building a more advanced commerce platform, we develop e-commerce solutions around your products, customers and business requirements.
          </p>
        </header>

        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-12">
          {solutions.map(({ id, title, text, span, columns }, i) => {
            const feature = Boolean(columns);
            const flip = id === "custom";
            return (
              <li key={id} data-reveal="up" style={delay((i % 2) * 120)} className={`grid min-w-0 ${span}`}>
                <article className={`group border-line bg-surface hover:border-accent/60 grid min-w-0 overflow-hidden rounded-3xl border transition-colors duration-300 ${columns ?? "grid-rows-[auto_1fr]"}`}>
                  <div className={`self-center p-6 sm:p-9 ${flip ? "lg:order-2" : ""}`}>
                    <p aria-hidden className="text-accent text-sm font-semibold tabular-nums">0{i + 1}</p>
                    <h3 className={`mt-2 font-bold tracking-tight text-balance ${feature ? "text-2xl sm:text-3xl lg:text-4xl" : "text-xl sm:text-2xl"}`}>{title}</h3>
                    <p className="text-muted mt-3 max-w-md leading-relaxed">{text}</p>
                  </div>
                  <div className={`stage border-line grid min-w-0 place-items-center border-t p-5 sm:p-8 ${feature ? "lg:border-t-0" : ""} ${id === "retail" ? "lg:border-l" : flip ? "lg:border-r" : ""}`}>
                    <div className="w-full min-w-0 transition-transform duration-500 motion-safe:group-hover:-translate-y-1.5">
                      <SolutionVisual id={id} />
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>

        <p className="text-muted mt-8 text-sm">
          Previews are illustrative. Features are scoped to each project&apos;s requirements.
        </p>
      </div>
    </section>
  );
}
