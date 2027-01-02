import { Bell, ChartColumn, Check, FolderKanban, LayoutDashboard, Settings, UserPlus, Users } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

/* Sample interface with illustrative data, sized in em so it scales as one piece. */
const panel = "rounded-[1em] border border-emerald-300/30 bg-[#071a14] p-[1.1em] text-white shadow-[0_1.5em_3em_rgb(0_0_0/0.4)]";

function Floating({ depth, delay, className, children }: { depth: number; delay: number; className: string; children: ReactNode }) {
  return (
    <div className={`app-layer ${className}`} style={{ "--depth": `${depth}px` } as CSSProperties}>
      <div className={`app-float ${panel}`} style={{ animationDelay: `${delay}s` }}>{children}</div>
    </div>
  );
}

export function AppEcosystem() {
  return (
    <div role="img" aria-label="A web application dashboard with connected panels for analytics, customers, tasks and notifications" className="@container mx-auto w-full max-w-2xl">
      <div aria-hidden className="relative text-[clamp(8px,2cqw,13px)] leading-snug lg:px-[2.5em] lg:py-[5em]">
        <div className="bg-accent/20 absolute inset-[12%] rounded-full blur-[60px]" />

        <div className="app-layer relative" style={{ "--depth": "6px" } as CSSProperties}>
          <div className="overflow-hidden rounded-[1.2em] border border-emerald-300/40 bg-[#040f0c] text-white shadow-[0_2.5em_5em_rgb(0_0_0/0.5)]">
            <div className="flex items-center gap-[0.5em] border-b border-white/10 px-[1.1em] py-[0.7em]">
              {["bg-rose-400", "bg-amber-300", "bg-emerald-400"].map((c) => <span key={c} className={`size-[0.65em] rounded-full ${c}`} />)}
              <span className="mx-auto w-1/2 rounded-full bg-white/10 py-[0.15em] text-center text-[0.85em] text-white/70">app.yourcompany.com</span>
            </div>
            <div className="grid grid-cols-[3.6em_1fr]">
              <div className="flex flex-col items-center gap-[1.4em] border-r border-white/10 py-[1.2em] text-white/50">
                <span className="rounded-[0.5em] bg-[#02f0a3] p-[0.45em] text-black"><LayoutDashboard className="size-[1.3em]" /></span>
                {[Users, FolderKanban, ChartColumn, Settings].map((Icon, i) => <Icon key={i} className="size-[1.4em]" />)}
              </div>
              <div className="min-w-0 p-[1.2em]">
                <div className="flex items-center justify-between">
                  <div><p className="text-[1.25em] font-bold">Operations overview</p><p className="text-[0.85em] text-white/50">Demo workspace</p></div>
                  <span className="rounded-full bg-[#02f0a3] px-[1em] py-[0.35em] font-semibold text-black">New project</span>
                </div>
                <div className="mt-[1em] grid grid-cols-3 gap-[0.7em]">
                  {[["Open orders", "128"], ["Active clients", "64"], ["Tasks due", "17"]].map(([label, value]) => (
                    <div key={label} className="rounded-[0.8em] bg-white/5 p-[0.8em]"><p className="text-[0.85em] text-white/60">{label}</p><p className="text-[1.6em] font-bold">{value}</p></div>
                  ))}
                </div>
                <div className="mt-[0.8em] rounded-[0.8em] bg-white/5 p-[0.9em]">
                  <p className="text-[0.85em] text-white/60">Activity this week</p>
                  <svg viewBox="0 0 300 80" className="mt-[0.5em] w-full" fill="none">
                    <path d="M0 20H300M0 45H300M0 70H300" stroke="#fff" strokeOpacity=".07" />
                    <path d="M0 62C30 58 45 35 75 40S125 62 155 42S205 14 235 26S275 22 300 8V80H0Z" fill="#02f0a3" fillOpacity=".14" />
                    <path d="M0 62C30 58 45 35 75 40S125 62 155 42S205 14 235 26S275 22 300 8" stroke="#02f0a3" strokeWidth="2.5" />
                  </svg>
                </div>
                <div className="mt-[0.8em] divide-y divide-white/10">
                  {[["Website redesign", "In progress"], ["Inventory sync", "Review"], ["Client portal", "Done"]].map(([name, state]) => (
                    <p key={name} className="flex justify-between py-[0.55em]"><span>{name}</span><span className="rounded-full bg-emerald-400/15 px-[0.8em] text-emerald-300">{state}</span></p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* supporting panels: around the dashboard on desktop, a tidy pair underneath on smaller screens */}
        <div className="mt-[1em] grid grid-cols-2 gap-[1em] lg:contents">
          <Floating depth={22} delay={0} className="lg:absolute lg:top-0 lg:right-0 lg:w-[15em]">
            <p className="text-white/60">Performance</p>
            <div className="mt-[0.7em] flex items-center gap-[1em]">
              <span className="grid size-[4.5em] shrink-0 place-items-center rounded-full bg-[conic-gradient(#02f0a3_0_72%,#ffffff1a_72%)]"><span className="grid size-[3.4em] place-items-center rounded-full bg-[#071a14] font-bold">72%</span></span>
              <span>Monthly goal</span>
            </div>
          </Floating>
          <Floating depth={18} delay={-3} className="lg:absolute lg:bottom-0 lg:left-0 lg:w-[16em]">
            <p className="flex items-center justify-between text-white/60">Customers <UserPlus className="size-[1.2em] text-[#02f0a3]" /></p>
            {[["AO", "Ada Okafor", "Admin"], ["TB", "Tunde Bello", "Client"]].map(([initials, name, role]) => (
              <div key={name} className="mt-[0.7em] flex items-center gap-[0.7em]"><span className="grid size-[2.4em] place-items-center rounded-full bg-emerald-400/20 text-[0.9em] font-semibold text-emerald-300">{initials}</span><span className="min-w-0"><span className="block truncate">{name}</span><span className="block text-[0.85em] text-white/50">{role}</span></span></div>
            ))}
          </Floating>
          <Floating depth={28} delay={-1.5} className="hidden lg:absolute lg:right-0 lg:bottom-[1.5em] lg:block lg:w-[15em]">
            <p className="text-white/60">Today’s tasks</p>
            {[["Approve invoice", true], ["Call supplier", true], ["Publish report", false]].map(([task, done]) => (
              <p key={String(task)} className="mt-[0.6em] flex items-center gap-[0.6em]"><span className={`grid size-[1.3em] place-items-center rounded-[0.35em] border border-emerald-400/70 ${done ? "bg-[#02f0a3] text-black" : ""}`}>{done && <Check className="size-[1em]" />}</span>{task}</p>
            ))}
          </Floating>
          <Floating depth={14} delay={-4.5} className="hidden lg:absolute lg:top-[1em] lg:left-0 lg:block lg:w-[17em]">
            <p className="flex items-center gap-[0.8em]"><span className="rounded-full bg-emerald-400/20 p-[0.5em] text-[#02f0a3]"><Bell className="size-[1.2em]" /></span><span><span className="block font-semibold">New order received</span><span className="block text-[0.85em] text-white/50">Assigned to the sales team</span></span></p>
          </Floating>
        </div>
      </div>
    </div>
  );
}
