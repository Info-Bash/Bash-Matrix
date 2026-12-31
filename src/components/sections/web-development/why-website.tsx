import type { CSSProperties } from "react";
import { websiteBenefits } from "@/content/web-development";

// Each step sits higher than the one before it on wide screens
const rise = ["lg:pt-36", "lg:pt-24", "lg:pt-12", "lg:pt-0"];
const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export function WhyWebsite() {
  return (
    <section aria-labelledby="why-title" className="why-section relative overflow-hidden px-4 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <header className="max-w-3xl">
          <p data-reveal="up" className="text-accent flex items-start gap-3 text-xs font-semibold tracking-[0.22em]">
            <span aria-hidden className="bg-accent mt-2 h-px w-10 shrink-0" /> WHY YOUR BUSINESS NEEDS A WEBSITE
          </p>
          <h2 id="why-title" data-reveal="up" style={delay(100)} className="mt-5 text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            Your Business Deserves More Than Just a <span className="text-accent">Social Media Presence.</span>
          </h2>
          <p data-reveal="up" style={delay(200)} className="text-muted mt-5 max-w-2xl text-base sm:text-lg">
            A professional website gives your business a dedicated digital home where customers can discover your services, understand your value and connect with you.
          </p>
        </header>

        <ol className="mt-12 grid sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 lg:-mt-4 lg:grid-cols-4 lg:items-start lg:gap-5">
          {websiteBenefits.map(({ icon: Icon, title, text }, i) => (
            <li key={title} data-reveal="up" style={delay(i * 130)} className={rise[i]}>
              <div className="benefit group relative flex gap-5 pb-10 sm:block sm:pb-0">
                {/* the line joining the steps on phones */}
                {i < websiteBenefits.length - 1 && <span aria-hidden className="from-accent/60 to-accent/5 absolute top-14 bottom-0 left-7 w-px bg-gradient-to-b sm:hidden" />}
                {/* the lit edge of each step on larger screens */}
                <span aria-hidden className="benefit-edge absolute inset-x-0 top-7 hidden h-px sm:block" />

                <span className="border-accent/50 bg-background text-accent group-hover:bg-accent group-hover:text-on-accent group-hover:shadow-glow relative grid size-14 shrink-0 place-items-center rounded-2xl border transition duration-500">
                  <Icon aria-hidden className="size-6 transition-transform duration-500 motion-safe:group-hover:scale-110" />
                </span>

                <div className="relative sm:mt-6 sm:pr-3 sm:pb-6">
                  <span aria-hidden className="benefit-number block text-5xl leading-none font-bold lg:text-6xl">0{i + 1}</span>
                  <h3 className="mt-3 text-xl font-semibold">{title}</h3>
                  <p className="text-muted mt-2 text-sm leading-relaxed sm:text-base">{text}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
