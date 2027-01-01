import { ClipboardCheck, Code2, Map, Rocket, Search } from "lucide-react";
import type { CSSProperties } from "react";
import { ProcessArtifact, type StageId } from "./process-artifacts";

const stages: { id: StageId; icon: typeof Map; title: string; text: string }[] = [
  { id: "discovery", icon: Search, title: "Discovery & Requirements", text: "Understand your products, business model, target audience and the functionality your online store requires." },
  { id: "planning", icon: Map, title: "Planning & Architecture", text: "Define the store structure, technology approach, essential features and integrations needed for your project." },
  { id: "development", icon: Code2, title: "Development & Integration", text: "Build your storefront, implement the required e-commerce functionality and connect the necessary third-party services." },
  { id: "testing", icon: ClipboardCheck, title: "Testing & Quality Assurance", text: "Evaluate the store's functionality, responsiveness, checkout experience and integrations to identify and resolve issues." },
  { id: "launch", icon: Rocket, title: "Deployment & Launch", text: "Prepare the completed store for production, configure the deployment environment and make your online store accessible to customers." },
];

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export function EcommerceProcess() {
  return (
    // petrol chapter between the plain payments section above and whatever follows
    <section aria-labelledby="process-title" className="border-line overflow-hidden border-t bg-[#e6eff0] px-4 py-20 [--line:#c9dcde] [--muted:#43575a] [--surface:#ffffff] sm:px-8 lg:py-28 dark:bg-[#08191d] dark:[--line:#1e3b42] dark:[--muted:#a9c0c4] dark:[--surface:#0e252a]">
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto max-w-3xl text-center">
          <p data-reveal="up" className="text-accent text-xs font-semibold tracking-[0.24em]">OUR DEVELOPMENT PROCESS</p>
          <h2 id="process-title" data-reveal="up" style={delay(100)} className="mt-4 text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            A Clear Process. <span className="text-accent">From Store Concept to Launch.</span>
          </h2>
          <p data-reveal="up" style={delay(200)} className="text-muted mt-5 text-base sm:text-lg">
            Every successful online store starts with a clear plan. We follow a structured approach to understand your business, develop the right solution and prepare your store for the customers who matter most.
          </p>
        </header>

        {/* one continuous route: stacked beside the rail on small screens, alternating around it on desktop */}
        <ol className="mt-16">
          {stages.map(({ id, icon: Icon, title, text }, i) => {
            const flip = i % 2 === 1;
            const last = i === stages.length - 1;
            return (
              <li key={id} className="group relative grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 pb-14 last:pb-0 md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1fr)] md:gap-x-8 lg:grid-cols-[minmax(0,1fr)_3.5rem_minmax(0,1fr)] lg:gap-x-12 lg:pb-16">
                {!last && <span aria-hidden className="bg-accent/40 absolute top-12 bottom-0 left-6 w-0.5 -translate-x-1/2 lg:hidden" />}
                {/* desktop: nodes are vertically centred, so the rail runs from the first node's centre to the last one's */}
                <span aria-hidden className={`bg-accent/40 absolute left-1/2 hidden w-0.5 -translate-x-1/2 lg:block ${i === 0 ? "top-[calc(50%-2rem)] bottom-0" : last ? "top-0 bottom-1/2" : "top-0 bottom-0"}`} />
                <span aria-hidden className={`border-accent text-accent group-hover:bg-accent group-hover:text-on-accent relative col-start-1 row-start-1 grid size-12 place-items-center self-start rounded-full border-2 transition-colors lg:col-start-2 lg:size-14 lg:self-center ${last ? "bg-accent text-on-accent shadow-glow" : "bg-surface"}`}>
                  <Icon className="size-5" />
                </span>
                <div data-reveal="up" className={`col-start-2 row-start-1 self-center ${flip ? "lg:col-start-3" : "lg:col-start-1 lg:text-right"}`}>
                  <p aria-hidden className="text-accent text-sm font-semibold tabular-nums">Stage 0{i + 1}</p>
                  <h3 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">{title}</h3>
                  <p className="text-muted mt-3 leading-relaxed">{text}</p>
                </div>
                <div data-reveal="up" style={delay(120)} className={`col-start-2 row-start-2 mt-6 min-w-0 self-center md:col-start-3 md:row-start-1 md:mt-0 ${flip ? "lg:col-start-1" : "lg:col-start-3"}`}>
                  <ProcessArtifact id={id} />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
