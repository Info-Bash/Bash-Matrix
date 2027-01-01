import { ClipboardList, Clock, Globe, TrendingUp, type LucideIcon } from "lucide-react";
import type { CSSProperties } from "react";
import { PhoneStore } from "./phone-store";

type Benefit = { icon: LucideIcon; title: string; text: string };

const benefits: Benefit[] = [
  { icon: Globe, title: "Reach More Customers", text: "Make your products accessible to customers beyond your immediate location through an online shopping experience." },
  { icon: Clock, title: "Make Shopping Convenient", text: "Give customers the flexibility to browse products, place orders and shop at their convenience." },
  { icon: ClipboardList, title: "Manage Your Sales Better", text: "Organise products, orders and customer purchases through a structured e-commerce platform." },
  { icon: TrendingUp, title: "Create Room for Growth", text: "Build an online sales channel that can evolve alongside your products, customers and business needs." },
];

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

/** One editorial column. The left one mirrors towards the phone on desktop. */
function BenefitColumn({ items, start, className }: { items: Benefit[]; start: number; className: string }) {
  const left = start === 1;
  return (
    <ol start={start} className={`min-w-0 space-y-10 lg:row-start-1 lg:space-y-20 ${className}`}>
      {items.map(({ icon: Icon, title, text }, i) => (
        <li key={title}>
          <div data-reveal="up" style={delay((start - 1 + i) * 110)}>
            <div className={`group flex gap-4 ${left ? "lg:flex-row-reverse lg:text-right" : ""}`}>
              <span className="border-line bg-surface text-accent group-hover:bg-accent group-hover:text-on-accent group-hover:border-accent grid size-12 shrink-0 place-items-center rounded-2xl border transition-colors duration-300">
                <Icon aria-hidden className="size-5" />
              </span>
              <div className="min-w-0">
                <p aria-hidden className="text-accent text-xs font-semibold tabular-nums">0{start + i}</p>
                <h3 className="mt-1 text-xl font-bold tracking-tight">{title}</h3>
                <p className="text-muted mt-2 text-sm leading-relaxed sm:text-base">{text}</p>
                <span aria-hidden className={`bg-accent mt-4 block h-0.5 w-10 origin-left transition-transform duration-300 group-hover:scale-x-200 ${left ? "lg:ml-auto lg:origin-right" : ""}`} />
              </div>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function WhyEcommerce() {
  return (
    <section aria-labelledby="why-ecommerce-title" className="border-line overflow-hidden border-t bg-[#e9f3ee] px-4 py-20 sm:px-8 lg:py-28 dark:bg-[#0a1c17]">
      <div className="mx-auto max-w-7xl">
        <header className="mx-auto max-w-3xl text-center">
          <p data-reveal="up" className="text-accent text-xs font-semibold tracking-[0.24em]">WHY SELL ONLINE</p>
          <h2 id="why-ecommerce-title" data-reveal="up" style={delay(100)} className="mt-4 text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            Your Business Shouldn&apos;t Be Limited to a <span className="text-accent">Physical Store.</span>
          </h2>
          <p data-reveal="up" style={delay(200)} className="text-muted mt-5 text-base sm:text-lg">
            Take your business beyond traditional selling with an online store that allows customers to discover your products, shop conveniently and connect with your business from anywhere.
          </p>
        </header>

        <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-12 xl:gap-20">
          <div className="relative isolate md:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:w-80">
            {/* soft light and an orbit ring behind the phone: static, no blur */}
            <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 size-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_22%,transparent),transparent_68%)]" />
            <div aria-hidden className="border-accent/25 absolute top-1/2 left-1/2 -z-10 size-[27rem] -translate-x-1/2 -translate-y-1/2 rounded-full border" />
            <div data-reveal="zoom">
              <PhoneStore />
            </div>
          </div>
          <BenefitColumn items={benefits.slice(0, 2)} start={1} className="lg:col-start-1" />
          <BenefitColumn items={benefits.slice(2)} start={3} className="lg:col-start-3" />
        </div>
      </div>
    </section>
  );
}
