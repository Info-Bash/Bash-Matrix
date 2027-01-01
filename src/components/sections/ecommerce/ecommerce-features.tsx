"use client";

import { ClipboardList, CreditCard, Package, ShoppingCart, Truck, UserRound } from "lucide-react";
import { useState, type CSSProperties, type KeyboardEvent } from "react";
import { views, type FeatureId } from "./platform-views";

const features: { id: FeatureId; icon: typeof Package; title: string; text: string }[] = [
  { id: "catalogue", icon: Package, title: "Product & Catalogue Management", text: "Organise products with detailed descriptions, categories, images, pricing, variations and stock information." },
  { id: "cart", icon: ShoppingCart, title: "Shopping Cart", text: "Give customers the ability to add products, update quantities, remove items and review their selections before checkout." },
  { id: "checkout", icon: ClipboardList, title: "Streamlined Checkout", text: "Create a clear checkout experience where customers can provide their details, select delivery options and complete their purchases." },
  { id: "payment", icon: CreditCard, title: "Payment Integration", text: "Integrate suitable payment gateways and payment methods to enable customers to pay conveniently and securely." },
  { id: "orders", icon: Truck, title: "Order & Inventory Management", text: "Provide tools to manage incoming orders, monitor order statuses and keep track of available stock." },
  { id: "account", icon: UserRound, title: "Customer Accounts & Order Tracking", text: "Allow customers to create accounts, view their order history and follow order progress where supported." },
];

// Desktop: 01–03 sit left of the interface, 04–06 right of it
const places = ["lg:col-start-1 lg:row-start-1", "lg:col-start-1 lg:row-start-2", "lg:col-start-1 lg:row-start-3", "lg:col-start-3 lg:row-start-1", "lg:col-start-3 lg:row-start-2", "lg:col-start-3 lg:row-start-3"];
const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export function EcommerceFeatures() {
  const [active, setActive] = useState(0);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const n = features.length;
    const next = { ArrowRight: (active + 1) % n, ArrowDown: (active + 1) % n, ArrowLeft: (active + n - 1) % n, ArrowUp: (active + n - 1) % n, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    e.currentTarget.querySelectorAll<HTMLButtonElement>("[role=tab]")[next].focus();
  }

  return (
    // cool ink chapter, set apart from the warm section above
    <section aria-labelledby="features-title" className="border-line overflow-hidden border-t bg-[#edf1f6] px-4 py-20 [--line:#d5dde7] [--muted:#4a5565] [--surface:#ffffff] sm:px-8 lg:py-28 dark:bg-[#0a1119] dark:[--line:#223040] dark:[--muted:#a7b4c4] dark:[--surface:#111b27]">
      <div className="mx-auto max-w-7xl">
        <header className="mx-auto max-w-3xl text-center">
          <p data-reveal="up" className="text-accent text-xs font-semibold tracking-[0.24em]">POWERING YOUR ONLINE STORE</p>
          <h2 id="features-title" data-reveal="up" style={delay(100)} className="mt-4 text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            Everything Your Store Needs to <span className="text-accent">Sell with Confidence.</span>
          </h2>
          <p data-reveal="up" style={delay(200)} className="text-muted mt-5 text-base sm:text-lg">
            Behind every great online store are the tools that make shopping, managing products and processing orders work seamlessly. We build the essential e-commerce functionality around your business needs.
          </p>
        </header>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_minmax(0,2.1fr)_1fr] lg:gap-x-6 lg:gap-y-4">
          <div role="tablist" aria-label="Store features" onKeyDown={onKeyDown} className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:contents">
            {features.map(({ id, icon: Icon, title, text }, i) => {
              const on = i === active;
              return (
                <button key={id} type="button" role="tab" id={`feature-tab-${id}`} aria-selected={on} aria-controls={`feature-panel-${id}`} aria-labelledby={`feature-name-${id}`} aria-describedby={`feature-text-${id}`} tabIndex={on ? 0 : -1} onClick={() => setActive(i)}
                  className={`group flex min-w-0 cursor-pointer flex-col items-start rounded-2xl border p-3 text-left transition-colors duration-300 sm:p-4 ${places[i]} ${on ? "border-accent bg-surface shadow-glow" : "border-line hover:border-accent/60 hover:bg-surface"}`}>
                  <span className="flex w-full items-center justify-between">
                    <span className={`grid size-9 place-items-center rounded-xl transition-colors ${on ? "bg-accent text-on-accent" : "text-accent bg-accent/10"}`}><Icon aria-hidden className="size-4" /></span>
                    <span aria-hidden className="text-muted text-xs font-semibold tabular-nums">0{i + 1}</span>
                  </span>
                  <span id={`feature-name-${id}`} className="mt-3 text-sm leading-snug font-bold sm:text-base">{title}</span>
                  <span id={`feature-text-${id}`} className="text-muted mt-2 hidden text-sm leading-relaxed lg:block">{text}</span>
                </button>
              );
            })}
          </div>

          {/* all six views share one grid cell, so switching never shifts the page */}
          <div data-reveal="zoom" className="grid min-w-0 self-center lg:col-start-2 lg:row-span-3 lg:row-start-1">
            {features.map(({ id, text }, i) => (
              <div key={id} id={`feature-panel-${id}`} role="tabpanel" aria-labelledby={`feature-tab-${id}`} tabIndex={0}
                className={`@container col-start-1 row-start-1 min-w-0 rounded-3xl ${i === active ? "" : "invisible"}`}>
                <div aria-hidden className="border-line flex aspect-square flex-col overflow-hidden rounded-[1.5rem] border bg-slate-50 text-[3.4cqw] text-slate-900 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.5)] sm:aspect-[4/3] sm:text-[2.6cqw]">
                  <div className="flex items-center justify-between border-b border-slate-200 bg-white px-[1.4em] py-[0.9em]">
                    <span className="font-bold tracking-[0.2em]">MARLOW</span>
                    <span className="text-[0.85em] text-slate-500">Sample store</span>
                  </div>
                  <div className="flex min-h-0 flex-1">
                    <div className="flex flex-col items-center gap-[0.8em] border-r border-slate-200 bg-white p-[0.8em]">
                      {features.map(({ id: other, icon: Rail }) => (
                        <span key={other} className={`grid size-[2.6em] place-items-center rounded-[0.7em] ${other === id ? "bg-emerald-700 text-white" : "text-slate-400"}`}><Rail className="size-[1.4em]" /></span>
                      ))}
                    </div>
                    <div className={`flex min-w-0 flex-1 flex-col justify-center gap-[0.8em] p-[1.4em] ${i === active ? "motion-safe:[animation:rise_.4s_ease-out]" : ""}`}>
                      <p className="text-[1.4em] font-bold">{views[id].heading}</p>
                      {views[id].body}
                    </div>
                  </div>
                </div>
                <p className="text-muted mt-4 text-center leading-relaxed lg:hidden">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-muted mt-10 text-center text-sm">
          The preview is illustrative. Features delivered depend on your requirements and agreed project scope.
        </p>
      </div>
    </section>
  );
}
