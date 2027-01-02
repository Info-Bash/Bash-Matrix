import { Check, FileText, MessageSquare, Receipt, ShoppingBag, Zap } from "lucide-react";

/* Four screens of one demo platform. Sample data only, sized in em. */
const box = "rounded-[0.8em] border border-white/10 bg-white/5 p-[0.9em]";
const tag = "rounded-full bg-emerald-400/15 px-[0.8em] py-[0.15em] text-emerald-300";

function Workflow() {
  const steps = [
    ["Request received", "Website form", "Done"],
    ["Assigned to sales", "Automatic rule", "Done"],
    ["Quote approval", "Waiting for manager", "Now"],
    ["Invoice sent", "Runs after approval", "Next"],
  ];
  return (
    <ol className="space-y-[0.7em]">
      {steps.map(([title, note, state]) => (
        <li key={title} className={`${box} flex items-center gap-[0.9em] ${state === "Now" ? "!border-emerald-400/70 !bg-emerald-400/10" : ""}`}>
          <span className={`grid size-[2.2em] place-items-center rounded-full ${state === "Done" ? "bg-[#02f0a3] text-black" : "border border-emerald-400/60 text-emerald-300"}`}>
            {state === "Done" ? <Check className="size-[1.1em]" /> : <Zap className="size-[1.1em]" />}
          </span>
          <span className="flex-1"><b className="block">{title}</b><span className="text-white/50">{note}</span></span>
          <span className={tag}>{state}</span>
        </li>
      ))}
    </ol>
  );
}

function Central() {
  const records = [
    [ShoppingBag, "Orders", "Order #1042 · Packing"],
    [Receipt, "Invoices", "INV-318 · Paid"],
    [MessageSquare, "Messages", "Delivery date confirmed"],
    [FileText, "Documents", "Service agreement.pdf"],
  ] as const;
  return (
    <div className="space-y-[0.8em]">
      <div className={`${box} flex items-center gap-[0.9em]`}>
        <span className="grid size-[3em] place-items-center rounded-full bg-emerald-400/20 font-semibold text-emerald-300">AO</span>
        <span className="flex-1"><b className="block text-[1.15em]">Ada Okafor</b><span className="text-white/50">One customer record</span></span>
        <span className={tag}>Active</span>
      </div>
      <div className="grid grid-cols-2 gap-[0.8em]">
        {records.map(([Icon, title, note]) => (
          <div key={title} className={box}><Icon className="size-[1.8em] text-[#02f0a3]" /><b className="mt-[0.5em] block">{title}</b><span className="text-white/50">{note}</span></div>
        ))}
      </div>
    </div>
  );
}

function Team() {
  const people = [["TB", "Tunde Bello", "Manager", "Approved a quote"], ["CE", "Chika Eze", "Staff", "Updated order #1042"], ["AO", "Ada Okafor", "Customer", "Viewed her invoice"]];
  return (
    <div className="space-y-[0.7em]">
      {people.map(([initials, name, role, action]) => (
        <div key={name} className={`${box} flex items-center gap-[0.9em]`}>
          <span className="grid size-[2.6em] place-items-center rounded-full bg-emerald-400/20 font-semibold text-emerald-300">{initials}</span>
          <span className="flex-1"><b className="block">{name}</b><span className="text-white/50">{action}</span></span>
          <span className={tag}>{role}</span>
        </div>
      ))}
      <div className={`${box} grid grid-cols-[1.4fr_1fr_1fr_1fr] items-center gap-y-[0.6em] text-center`}>
        <b className="text-left">Access</b>{["Manager", "Staff", "Customer"].map((r) => <span key={r} className="text-white/50">{r}</span>)}
        {([["Reports", 1, 0, 0], ["Orders", 1, 1, 0], ["Own invoices", 1, 1, 1]] as const).map(([area, ...allowed]) => (
          <div key={area} className="contents"><span className="text-left">{area}</span>{allowed.map((yes, i) => <span key={i} className="text-emerald-300">{yes ? "●" : "–"}</span>)}</div>
        ))}
      </div>
    </div>
  );
}

function Tailored() {
  return (
    <div className="space-y-[0.8em]">
      <div className={box}>
        <b>Your job stages</b>
        <div className="mt-[0.8em] flex flex-wrap gap-[0.5em]">{["Enquiry", "Site visit", "Quote", "Installation", "Follow-up"].map((s, i) => <span key={s} className={`rounded-[0.5em] px-[0.8em] py-[0.45em] ${i === 1 ? "bg-[#02f0a3] font-semibold text-black" : "bg-white/10"}`}>{s}</span>)}</div>
      </div>
      <div className={box}>
        <b>Fields for “Site visit”</b>
        {[["Property type", "Dropdown"], ["Measurements", "Number"], ["Site photos", "Upload"]].map(([field, type]) => <p key={field} className="mt-[0.6em] flex justify-between rounded-[0.5em] border border-dashed border-white/20 px-[0.8em] py-[0.5em]">{field}<span className="text-white/50">{type}</span></p>)}
      </div>
      <div className={`${box} flex items-center gap-[0.8em]`}><Zap className="size-[1.4em] text-[#02f0a3]" /><span>When a visit is logged, prepare the quote</span></div>
    </div>
  );
}

export const benefitViews = [
  { screen: "Workflows", heading: "New enquiry pipeline", View: Workflow },
  { screen: "Records", heading: "Everything in one place", View: Central },
  { screen: "Team", heading: "People and permissions", View: Team },
  { screen: "Setup", heading: "Shaped to your process", View: Tailored },
];
