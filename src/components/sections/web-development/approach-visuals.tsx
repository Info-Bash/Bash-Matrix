import { FileText, Image as ImageIcon, LayoutDashboard, Puzzle, Zap } from "lucide-react";

const frame = "overflow-hidden rounded-[0.9em] border border-white/20 shadow-[0_2em_4em_rgb(0_0_0/0.45)]";
const float = "absolute rounded-[0.9em] border border-emerald-300/40 bg-[#072019]/95 text-white shadow-[0_1em_2.5em_rgb(0_0_0/0.45),0_0_2em_rgb(2_240_163/0.2)] backdrop-blur";

const Dots = ({ url }: { url: string }) => (
  <div className="flex items-center gap-[0.5em] bg-[#0b1f19] px-[1em] py-[0.6em]">
    {["bg-rose-400", "bg-amber-300", "bg-emerald-400"].map((c) => <span key={c} className={`size-[0.65em] rounded-full ${c}`} />)}
    <span className="mx-auto w-1/2 rounded-full bg-white/10 text-center text-[0.85em] text-white/70">{url}</span>
  </div>
);

/** A content editor beside the page it publishes. */
export function WordPressVisual() {
  return (
    <div className="relative">
      <div className={`${frame} bg-white text-slate-800`}>
        <Dots url="yourbusiness.com/dashboard" />
        <div className="grid grid-cols-[6.5em_1fr]">
          <div className="space-y-[1em] bg-slate-900 px-[0.8em] py-[1.1em] text-[0.85em] text-white/70">
            {([["Home", LayoutDashboard], ["Pages", FileText], ["Media", ImageIcon], ["Plugins", Puzzle]] as const).map(([t, I]) => (
              <p key={t} className={`flex items-center gap-[0.5em] ${t === "Pages" ? "font-semibold text-emerald-300" : ""}`}><I className="size-[1.1em]" />{t}</p>
            ))}
          </div>
          <div className="p-[1.3em]">
            <div className="flex items-center justify-between"><b>Edit page</b><span className="rounded-[0.4em] bg-emerald-700 px-[1em] py-[0.35em] font-semibold text-white">Publish</span></div>
            <p className="mt-[0.9em] border-b border-slate-200 pb-[0.6em] text-[1.6em] font-bold">About our company</p>
            <div className="mt-[0.9em] h-[7em] rounded-[0.6em] bg-gradient-to-br from-emerald-200 via-teal-300 to-emerald-700" />
            <span className="mt-[1em] block h-[0.45em] rounded-full bg-slate-200" />
            <span className="mt-[0.5em] block h-[0.45em] w-4/5 rounded-full bg-slate-200" />
            <p className="mt-[0.9em] rounded-[0.6em] border border-dashed border-emerald-600/60 py-[0.6em] text-center text-emerald-800">+ Add block</p>
          </div>
        </div>
      </div>
      <div className={`svc-chip ${float} right-[-0.6em] bottom-[-1.5em] w-[13em] p-[1em]`}>
        <p className="font-semibold">Live preview</p>
        <div className="mt-[0.6em] h-[3.5em] rounded-[0.5em] bg-gradient-to-r from-emerald-500/50 to-teal-300/20" />
        <span className="mt-[0.6em] block h-[0.4em] w-3/4 rounded-full bg-white/25" />
      </div>
    </div>
  );
}

/** A bespoke interface with the code behind it. */
export function CustomVisual() {
  return (
    <div className="relative">
      <div className={`${frame} bg-[#050f0d] text-white`}>
        <Dots url="yourproduct.app" />
        <div className="p-[1.4em]">
          <div className="flex items-center justify-between"><b>◆ Atlas</b><span className="flex gap-[1em] text-[0.85em] text-white/60"><span>Explore</span><span>Pricing</span><span>Sign in</span></span></div>
          <p className="mt-[1em] text-[2.2em] leading-[1.05] font-black tracking-tight">Designed around<br /><span className="text-[#02f0a3]">your idea.</span></p>
          <div className="mt-[1em] flex gap-[0.5em] text-[0.85em]">
            {["Design", "Build", "Launch"].map((t, i) => <span key={t} className={`rounded-full px-[1.1em] py-[0.35em] ${i === 1 ? "bg-[#02f0a3] font-semibold text-black" : "border border-white/20"}`}>{t}</span>)}
          </div>
          <div className="mt-[1.2em] grid grid-cols-[1.4fr_1fr] gap-[0.8em]">
            <svg viewBox="0 0 200 90" className="w-full rounded-[0.8em] bg-white/5" fill="none" stroke="#02f0a3" strokeWidth="2">
              <path d="M0 70C30 70 35 30 70 40S115 75 140 45S180 15 200 22" />
              <path d="M0 80C40 80 60 55 95 62S160 70 200 45" strokeOpacity=".35" />
            </svg>
            <div className="grid place-items-center rounded-[0.8em] bg-gradient-to-br from-emerald-500/60 to-cyan-500/20"><Zap className="size-[2.6em]" /></div>
          </div>
        </div>
      </div>
      <pre className={`svc-chip ${float} bottom-[-1.5em] left-[-0.6em] p-[1em] font-mono text-[0.9em] leading-relaxed`}>
        <span className="text-emerald-300">const</span> data = <span className="text-emerald-300">await</span> api.get(){"\n"}
        <span className="text-emerald-300">return</span> &lt;Dashboard /&gt;
      </pre>
    </div>
  );
}
