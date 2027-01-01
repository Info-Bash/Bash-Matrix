import { Code2, Store } from "lucide-react";
import type { CSSProperties } from "react";
import { CustomStore, WooStore } from "./approach-previews";

const approaches = [
  {
    icon: Store,
    Preview: WooStore,
    kicker: "Platform-based",
    title: "WordPress & WooCommerce Development",
    text: "Launch and manage your online store with WordPress and WooCommerce, combining flexible store management with powerful e-commerce functionality.",
    capabilities: ["Custom WooCommerce store development", "Product catalogue and inventory management", "Shopping cart and checkout configuration", "Payment gateway integration", "Shipping and delivery configuration", "Store customisation and optimisation"],
    // warm light behind the shop
    glow: "bg-[radial-gradient(ellipse_at_30%_20%,rgb(217_149_111/0.28),transparent_70%)]",
  },
  {
    icon: Code2,
    Preview: CustomStore,
    kicker: "Purpose-built",
    title: "Custom E‑commerce Development",
    text: "For businesses requiring greater flexibility, specialised functionality or unique shopping experiences, we develop custom e-commerce platforms around their specific requirements.",
    capabilities: ["React and Next.js development", "TypeScript-based applications", "Custom storefront and shopping experiences", "Tailored product and order management", "Payment gateway and third-party API integration", "Scalable e-commerce architecture"],
    glow: "bg-[radial-gradient(ellipse_at_70%_20%,color-mix(in_srgb,var(--accent)_26%,transparent),transparent_70%)]",
  },
];

export function EcommerceApproaches() {
  return (
    // warm chapter, distinct from the sage and neutral sections above
    <section aria-labelledby="approaches-title" className="border-line overflow-hidden border-t bg-[#f5f1ea] px-4 py-20 [--line:#e2dacd] [--muted:#57534e] [--surface:#fffdfa] sm:px-8 lg:py-28 dark:bg-[#15130f] dark:[--line:#37322a] dark:[--muted:#bcb5aa] dark:[--surface:#1d1a15]">
      <div className="mx-auto max-w-7xl">
        <header className="mx-auto max-w-3xl text-center">
          <p data-reveal="up" className="text-accent text-xs font-semibold tracking-[0.24em]">HOW WE BUILD YOUR STORE</p>
          <h2 id="approaches-title" data-reveal="up" style={{ "--reveal-delay": "100ms" } as CSSProperties} className="mt-4 text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            The Right Technology Behind Every <span className="text-accent">Great Online Store.</span>
          </h2>
          <p data-reveal="up" style={{ "--reveal-delay": "200ms" } as CSSProperties} className="text-muted mt-5 text-base sm:text-lg">
            Every e-commerce business has different requirements. We combine proven platforms and modern development technologies to create online stores that fit your operations, customers and long-term goals.
          </p>
        </header>

        {/* subgrid keeps preview, heading, text and list level across both halves */}
        <div className="mt-14 grid gap-y-16 lg:grid-cols-2 lg:gap-x-0 lg:gap-y-0">
          {approaches.map(({ icon: Icon, Preview, kicker, title, text, capabilities, glow }, i) => (
            <article key={title} data-reveal="up" style={{ "--reveal-delay": `${i * 140}ms` } as CSSProperties}
              className={`group border-line mx-auto grid w-full max-w-2xl min-w-0 content-start lg:row-span-4 lg:max-w-none lg:grid-rows-subgrid ${i ? "border-t pt-16 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12" : "lg:pr-12"}`}>
              <div className={`${glow} px-1 py-4 sm:p-6`}>
                <div className="transition-transform duration-500 motion-safe:group-hover:-translate-y-2">
                  <Preview />
                </div>
              </div>
              <div className="mt-6 flex items-start gap-4">
                <span className="border-line bg-surface text-accent group-hover:border-accent grid size-12 shrink-0 place-items-center rounded-2xl border transition-colors">
                  <Icon aria-hidden className="size-5" />
                </span>
                <div>
                  <p className="text-accent text-sm font-semibold">{kicker}</p>
                  <h3 className="mt-1 text-2xl font-bold tracking-tight text-balance">{title}</h3>
                </div>
              </div>
              <p className="text-muted mt-4 leading-relaxed">{text}</p>
              <ul className="mt-6 grid content-start gap-x-6 sm:grid-cols-2">
                {capabilities.map((capability) => (
                  <li key={capability} className="border-line hover:border-accent border-t py-3 text-sm font-medium transition-colors">{capability}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="text-muted mt-10 text-center text-sm">
          Previews are illustrative. Integrations and advanced features are scoped to each project.
        </p>
      </div>
    </section>
  );
}
