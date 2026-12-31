import { ArrowRight, CalendarCheck, ShieldCheck, Sparkles } from "lucide-react";

const previews = [
  { icon: Sparkles, title: "Our services" },
  { icon: CalendarCheck, title: "Book a visit" },
  { icon: ShieldCheck, title: "Why choose us" },
];

/** A sample client website. Sizes are in em, so it scales as one piece with its width. */
export function WebsiteMockup() {
  return (
    <div role="img" aria-label="Sample business website shown in a floating browser window" className="@container relative px-1 py-4 [perspective:1400px]">
      <div aria-hidden className="bg-accent/25 absolute inset-8 rounded-full blur-[70px]" />
      <div aria-hidden className="mockup-float relative text-[2.5cqw] leading-snug">
        <div className="overflow-hidden rounded-[1.2em] border border-emerald-300/40 bg-white text-slate-900 shadow-[0_2.5em_5em_rgb(0_0_0/0.5),0_0_3em_rgb(2_240_163/0.18)]">
          {/* browser bar */}
          <div className="flex items-center gap-[0.5em] bg-[#0b1f19] px-[1.2em] py-[0.8em]">
            {["bg-rose-400", "bg-amber-300", "bg-emerald-400"].map((c) => <span key={c} className={`size-[0.7em] rounded-full ${c}`} />)}
            <span className="mx-auto w-1/2 rounded-full bg-white/10 py-[0.2em] text-center text-[0.8em] text-white/70">yourbrand.com</span>
          </div>

          {/* site navigation */}
          <div className="flex items-center justify-between px-[1.8em] py-[1em]">
            <b className="flex items-center gap-[0.4em]"><span className="size-[1.2em] rounded-[0.35em] bg-emerald-700" />Your Brand</b>
            <span className="flex items-center gap-[1.3em] text-[0.85em] text-slate-600">
              <span>Home</span><span>Services</span><span>About</span>
              <span className="rounded-full bg-slate-900 px-[1em] py-[0.35em] text-white">Contact</span>
            </span>
          </div>

          {/* site hero */}
          <div className="grid grid-cols-[1.15fr_1fr] items-center gap-[1.5em] bg-emerald-50 px-[1.8em] py-[1.8em]">
            <div>
              <p className="text-[0.75em] font-semibold tracking-widest text-emerald-800">WELCOME</p>
              <p className="mt-[0.3em] text-[2em] leading-[1.15] font-bold">Quality service you can rely on</p>
              <p className="mt-[0.8em] text-[0.9em] text-slate-600">Helping local customers find, trust and contact your business.</p>
              <span className="mt-[1em] inline-flex items-center gap-[0.5em] rounded-full bg-emerald-700 px-[1.3em] py-[0.6em] font-semibold text-white">
                Get a quote <ArrowRight className="size-[1em]" />
              </span>
            </div>
            {/* abstract artwork standing in for a client photo */}
            <svg viewBox="0 0 200 160" className="w-full rounded-[1em]">
              <rect width="200" height="160" fill="#a7f3d0" />
              <circle cx="145" cy="45" r="24" fill="#fef3c7" />
              <path d="M0 110C45 60 80 75 115 105S175 90 200 75V160H0Z" fill="#10b981" />
              <path d="M0 135C50 100 95 145 140 122S185 115 200 120V160H0Z" fill="#065f46" />
            </svg>
          </div>

          {/* service previews */}
          <div className="grid grid-cols-3 gap-[1em] px-[1.8em] py-[1.4em]">
            {previews.map(({ icon: Icon, title }) => (
              <div key={title} className="rounded-[0.8em] border border-slate-200 p-[1em]">
                <Icon className="size-[1.8em] text-emerald-700" />
                <p className="mt-[0.6em] font-semibold">{title}</p>
                <span className="mt-[0.6em] block h-[0.4em] rounded-full bg-slate-200" />
                <span className="mt-[0.4em] block h-[0.4em] w-2/3 rounded-full bg-slate-200" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
