import { LifeBuoy, MessagesSquare, ScanSearch, Target, Waypoints } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { differentiators } from "@/content/web-development";

const icons = { needs: Target, flexibility: Waypoints, communication: MessagesSquare, detail: ScanSearch, support: LifeBuoy };
const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

// One bar in the brand visual per reason; hovering the reason lights its bar (CSS only)
const bars = [
  "group-has-[li:nth-of-type(1):hover]/why:bg-accent",
  "group-has-[li:nth-of-type(2):hover]/why:bg-accent",
  "group-has-[li:nth-of-type(3):hover]/why:bg-accent",
  "group-has-[li:nth-of-type(4):hover]/why:bg-accent",
  "group-has-[li:nth-of-type(5):hover]/why:bg-accent",
];

export function WhyBashMatrix() {
  return (
    // overflow-x-clip, not hidden: hidden would stop the left column from sticking
    <section aria-labelledby="difference-title" className="border-line overflow-x-clip border-t px-4 py-20 sm:px-8 lg:py-28">
      <div className="group/why mx-auto grid max-w-7xl gap-12 lg:grid-cols-[5fr_6fr] lg:gap-20">
        <div className="min-w-0 self-start lg:sticky lg:top-28">
          <header>
            <p data-reveal="up" className="text-accent text-xs font-semibold tracking-[0.24em]">THE BASH MATRIX DIFFERENCE</p>
            <h2 id="difference-title" data-reveal="up" style={delay(100)} className="mt-4 text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
              More Than Development. <span className="text-accent block">A Partner in Your Digital Growth.</span>
            </h2>
            <p data-reveal="up" style={delay(200)} className="text-muted mt-5 max-w-xl text-base sm:text-lg">
              We combine technical expertise, thoughtful execution and a commitment to quality to deliver digital solutions that support your business goals.
            </p>
          </header>

          <div aria-hidden data-reveal="zoom" className="mt-10">
            <div className="stage border-line shadow-glow relative isolate grid h-56 place-items-center overflow-hidden rounded-[2rem] border sm:h-64">
              {/* matrix of dots, fading out from the mark */}
              <div className="absolute inset-0 -z-10 [background-image:radial-gradient(color-mix(in_srgb,var(--accent)_55%,transparent)_1px,transparent_1.5px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_center,#000,transparent_75%)]" />
              <Image src="/brand/mark-dark.svg" alt="" width={200} height={76} className="hidden h-auto w-48 sm:w-60 dark:block" />
              <Image src="/brand/mark-light.svg" alt="" width={200} height={76} className="h-auto w-48 sm:w-60 dark:hidden" />
              <div className="absolute inset-x-8 bottom-6 hidden grid-cols-5 gap-2 lg:grid">
                {bars.map((lit) => <span key={lit} className={`bg-line h-1 rounded-full transition-colors duration-300 ${lit}`} />)}
              </div>
            </div>
          </div>
        </div>

        <ol className="border-line min-w-0 border-t">
          {differentiators.map(({ id, title, text }, i) => {
            const Icon = icons[id];
            return (
              <li key={id} className="border-line border-b">
                <div data-reveal="up" style={delay(i * 110)}>
                  <div className="group relative grid grid-cols-[3rem_1fr] gap-x-4 px-1 py-8 sm:grid-cols-[3.5rem_1fr_auto] sm:gap-x-6 sm:px-4 lg:py-10">
                    <span aria-hidden className="from-accent/10 absolute inset-0 -z-10 origin-left scale-x-0 bg-linear-to-r to-transparent transition-transform duration-500 group-hover:scale-x-100" />
                    <span aria-hidden className="bg-accent absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />
                    <span className="border-line text-accent group-hover:bg-accent group-hover:text-on-accent group-hover:border-accent row-start-1 row-span-2 grid size-12 place-items-center self-start sm:row-span-1 rounded-full border transition-colors duration-300 sm:size-14">
                      <Icon aria-hidden className="size-5 sm:size-6" />
                    </span>
                    <div className="col-start-2 row-start-2 sm:row-start-1 transition-transform duration-500 motion-safe:group-hover:translate-x-1">
                      <h3 className="text-xl leading-snug font-bold tracking-tight sm:text-2xl">{title}</h3>
                      <p className="text-muted mt-3 max-w-lg text-sm leading-relaxed sm:text-base">{text}</p>
                    </div>
                    <span aria-hidden className="text-muted group-hover:text-accent col-start-2 row-start-1 mb-2 text-sm font-semibold tabular-nums transition-colors sm:col-start-3 sm:mt-1">0{i + 1}</span>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
