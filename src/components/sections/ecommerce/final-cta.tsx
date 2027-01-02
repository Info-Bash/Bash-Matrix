import { ArrowRight, Check, MessagesSquare, ShoppingBag } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ctaLinks } from "@/config/links";
import { ProductArt } from "./product-art";

const delay = (ms: number) =>
  ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

// White focus ring: the theme's emerald ring would disappear against this background
const button =
  "flex items-center justify-center gap-3 rounded-full px-8 py-4 font-semibold transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:scale-[0.97]";

export function EcommerceFinalCta() {
  return (
    <section
      aria-labelledby="ecommerce-cta-title"
      className="relative isolate overflow-hidden bg-[#047857] px-4 py-24 text-white sm:px-8 lg:py-32 dark:bg-[#04241a]"
    >
      {/* static light, no blur or animation */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_60%_at_82%_45%,rgb(52_211_153/0.22),transparent_70%)]"
      />
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[7fr_5fr]">
        <div className="min-w-0">
          <p
            data-reveal="up"
            className="text-xs font-semibold tracking-[0.24em] text-emerald-100"
          >
            LET&apos;S BUILD YOUR ONLINE STORE
          </p>
          <h2
            id="ecommerce-cta-title"
            data-reveal="up"
            style={delay(100)}
            className="mt-5 text-[clamp(2.25rem,5.5vw,4.25rem)] leading-[1.08] font-bold tracking-tight text-balance"
          >
            Ready to Take Your Business Online?{" "}
            <span className="text-emerald-200">Let&apos;s Make It Happen.</span>
          </h2>
          <p
            data-reveal="up"
            style={delay(200)}
            className="mt-6 max-w-2xl text-base leading-relaxed text-emerald-50 sm:text-lg"
          >
            Whether you&apos;re launching your first online store or looking to
            build a more advanced e-commerce platform, we&apos;re ready to help
            turn your ideas into a powerful shopping experience.
          </p>
          <div
            data-reveal="up"
            style={delay(300)}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Link
              href={ctaLinks.startProject}
              className={`${button} group bg-white text-emerald-950 hover:bg-emerald-100 motion-safe:hover:-translate-y-0.5`}
            >
              Start Your Project
              <ArrowRight
                aria-hidden
                className="size-5 transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              href={ctaLinks.contact}
              className={`${button} border border-white/60 hover:border-white hover:bg-white/10 motion-safe:hover:-translate-y-0.5`}
            >
              <MessagesSquare aria-hidden className="size-5" />
              Contact Our Team
            </Link>
          </div>
        </div>

        {/* decorative: a product on its way into the cart */}
        <div
          aria-hidden
          data-reveal="zoom"
          className="relative mx-auto w-full max-w-xs pr-6 pb-8"
        >
          <div className="absolute inset-0 translate-x-2 -rotate-6 rounded-[2rem] border border-white/25 pb-8" />
          <div className="relative rounded-[1.75rem] bg-white p-4 text-slate-900 shadow-[0_40px_60px_-30px_rgb(0_0_0/0.6)]">
            <ProductArt
              name="vase"
              className="aspect-square w-full rounded-2xl"
            />
            <div className="mt-4 flex items-center justify-between text-sm font-semibold">
              <span>Terracotta Vase</span>
              <span>$48</span>
            </div>
            <p className="mt-3 flex items-center justify-center gap-2 rounded-full bg-slate-900 py-3 text-sm font-semibold text-white">
              <ShoppingBag className="size-4" /> Add to cart
            </p>
          </div>
          <p className="absolute right-0 bottom-0 flex items-center gap-3 rounded-2xl bg-emerald-950 px-4 py-3 text-sm font-semibold shadow-xl">
            <span className="grid size-7 place-items-center rounded-full bg-emerald-300 text-emerald-950">
              <Check className="size-4" />
            </span>
            Added to your cart
          </p>
        </div>
      </div>
    </section>
  );
}
