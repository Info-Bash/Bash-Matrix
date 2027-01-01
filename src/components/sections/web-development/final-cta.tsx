import { ArrowRight, MessagesSquare } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ctaLinks } from "@/config/links";

const delay = (ms: number) =>
  ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export function FinalCta() {
  return (
    <section
      aria-labelledby="cta-title"
      className="border-line bg-surface dark:bg-background relative isolate overflow-hidden border-t px-4 pt-24 pb-40 text-center sm:px-8 sm:pt-32 sm:pb-52"
    >
      {/* "Horizon": one wide circle rising from below, lit along its edge. Static gradients only, no blur. */}
      <div
        aria-hidden
        data-reveal="fade"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="border-accent/60 absolute top-[calc(100%-6rem)] left-1/2 aspect-square w-[max(150%,56rem)] -translate-x-1/2 rounded-full border-t bg-[radial-gradient(ellipse_50%_22%_at_50%_0%,color-mix(in_srgb,var(--accent)_28%,transparent),transparent)] shadow-[0_-24px_64px_-24px_color-mix(in_srgb,var(--accent)_45%,transparent)] sm:top-[calc(100%-8rem)]" />
      </div>

      <div className="mx-auto max-w-4xl">
        <p
          data-reveal="up"
          className="text-accent text-xs font-semibold tracking-[0.24em]"
        >
          LET&apos;S BUILD SOMETHING GREAT
        </p>
        <h2
          id="cta-title"
          data-reveal="up"
          style={delay(100)}
          className="mt-6 text-[clamp(2.25rem,6.5vw,4.5rem)] leading-[1.08] font-bold tracking-tight text-balance"
        >
          Your Next Great Digital Experience{" "}
          <span className="text-accent">Starts Here.</span>
        </h2>
        <p
          data-reveal="up"
          style={delay(200)}
          className="text-muted mx-auto mt-7 max-w-2xl text-base leading-relaxed sm:text-lg"
        >
          Have a website idea in mind or looking to improve your existing online
          presence? Let&apos;s discuss your goals and build a digital solution
          that moves your business forward.
        </p>

        <div
          data-reveal="up"
          style={delay(300)}
          className="mx-auto mt-10 flex max-w-sm flex-col gap-4 sm:max-w-none sm:flex-row sm:justify-center"
        >
          <Link
            href={ctaLinks.startProject}
            className="group bg-accent text-on-accent shadow-glow flex items-center justify-center gap-3 rounded-full px-9 py-4 font-semibold transition-transform motion-safe:hover:-translate-y-0.5"
          >
            Start Your Project
            <ArrowRight
              aria-hidden
              className="size-5 transition-transform group-hover:translate-x-1"
            />
          </Link>
          <Link
            href={ctaLinks.contact}
            className="btn-glow flex items-center justify-center gap-3 rounded-full px-9 py-4 font-semibold"
          >
            <MessagesSquare aria-hidden className="text-accent size-5" />
            Contact Our Team
          </Link>
        </div>
      </div>
    </section>
  );
}
