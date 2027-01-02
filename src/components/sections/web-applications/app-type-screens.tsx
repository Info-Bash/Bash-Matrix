import { CalendarDays, Check, FileText, Lock, Zap } from "lucide-react";

/* Six demo screens. Sample data only, sized in em. */
const box = "rounded-[0.8em] border border-white/10 bg-white/5 p-[0.9em]";
const tag = "rounded-full bg-emerald-400/15 px-[0.7em] py-[0.1em] text-emerald-300";
const muted = "text-white/50";

const Rows = ({ rows }: { rows: string[][] }) => (
  <div className={`${box} divide-y divide-white/10 !py-[0.2em]`}>
    {rows.map(([name, note, state]) => (
      <p key={name} className="grid grid-cols-[1.3fr_1fr_auto] items-center gap-[0.6em] py-[0.7em]"><span>{name}</span><span className={muted}>{note}</span><span className={tag}>{state}</span></p>
    ))}
  </div>
);

function Management() {
  return (
    <div className="space-y-[0.8em]">
      <div className="grid grid-cols-3 gap-[0.8em]">
        {[["Departments", "5"], ["Open jobs", "23"], ["Stock alerts", "3"]].map(([label, value]) => <div key={label} className={box}><p className={muted}>{label}</p><p className="text-[1.8em] font-bold">{value}</p></div>)}
      </div>
      <Rows rows={[["Warehouse restock", "Operations", "Today"], ["Payroll review", "Finance", "Due"], ["New staff setup", "HR", "Open"], ["Supplier renewal", "Purchasing", "Open"]]} />
    </div>
  );
}

function Crm() {
  const columns = [["New", ["Bello Foods", "Kemi Ade"]], ["Talking", ["Northline Ltd", "Chika Eze"]], ["Proposal", ["Oak Studio"]], ["Won", ["Ada Okafor"]]] as const;
  return (
    <div className="space-y-[0.8em]">
      <div className="grid grid-cols-4 gap-[0.6em]">
        {columns.map(([stage, names]) => (
          <div key={stage} className="rounded-[0.8em] bg-white/5 p-[0.6em]">
            <p className={muted}>{stage}</p>
            {names.map((name) => <div key={name} className="mt-[0.6em] rounded-[0.5em] border border-emerald-400/25 p-[0.6em]">{name}<span className="mt-[0.5em] block h-[0.35em] w-2/3 rounded-full bg-white/15" /></div>)}
          </div>
        ))}
      </div>
      <Rows rows={[["Call with Northline", "Notes added", "Today"], ["Proposal to Oak Studio", "Email sent", "Sent"]]} />
    </div>
  );
}

function Saas() {
  return (
    <div className="space-y-[0.8em]">
      <div className="grid grid-cols-3 gap-[0.8em]">
        {[["Starter", "Core tools", false], ["Team", "Shared workspaces", true], ["Business", "Admin controls", false]].map(([plan, note, current]) => (
          <div key={String(plan)} className={`${box} ${current ? "!border-emerald-400/70 !bg-emerald-400/10" : ""}`}>
            <b>{plan}</b><p className={muted}>{note}</p>
            {[1, 2, 3].map((i) => <p key={i} className="mt-[0.6em] flex items-center gap-[0.5em]"><Check className="size-[1em] text-[#02f0a3]" /><span className="h-[0.35em] flex-1 rounded-full bg-white/15" /></p>)}
          </div>
        ))}
      </div>
      <Rows rows={[["Bright Clinic", "Team plan", "Active"], ["Harbor Movers", "Starter plan", "Trial"]]} />
    </div>
  );
}

function Portal() {
  return (
    <div className="space-y-[0.8em]">
      <p className="flex gap-[0.5em]">{["Customer", "Employee", "Partner"].map((role, i) => <span key={role} className={`rounded-full px-[1em] py-[0.3em] ${i === 0 ? "bg-white font-semibold text-black" : "bg-white/10"}`}>{role}</span>)}</p>
      <div className={`${box} flex items-center gap-[0.9em]`}><Lock className="size-[1.8em] text-[#02f0a3]" /><span><b className="block">Welcome back, Ada</b><span className={muted}>You see only your own information</span></span></div>
      <div className="grid grid-cols-3 gap-[0.8em]">{["Agreement", "Invoice", "Project brief"].map((doc) => <div key={doc} className={`${box} text-center`}><FileText className="mx-auto size-[2.2em] text-emerald-300" /><p className="mt-[0.5em]">{doc}</p></div>)}</div>
      <Rows rows={[["Support request", "Reply received", "Open"], ["Project update", "Design stage", "New"]]} />
    </div>
  );
}

function Automation() {
  const steps = [["When", "A form is submitted"], ["Check", "Is a manager’s approval needed?"], ["Then", "Create a task and assign it"], ["Finally", "Email the customer"]];
  return (
    <div className="space-y-[0.3em]">
      {steps.map(([kind, text], i) => (
        <div key={kind}>
          {i > 0 && <span className="mx-auto mb-[0.3em] block h-[1em] w-px bg-[#02f0a3]" />}
          <div className={`${box} mx-auto flex max-w-[26em] items-center gap-[0.9em]`}><span className="grid size-[2.2em] place-items-center rounded-[0.6em] bg-[#02f0a3] text-black"><Zap className="size-[1.1em]" /></span><span><span className={`block ${muted}`}>{kind}</span><b>{text}</b></span></div>
        </div>
      ))}
    </div>
  );
}

function Custom() {
  const booked = [1, 4, 7, 8, 13];
  return (
    <div className="space-y-[0.8em]">
      <div className={box}>
        <p className="flex items-center gap-[0.6em] font-bold"><CalendarDays className="size-[1.3em] text-[#02f0a3]" />Equipment booking board</p>
        <div className="mt-[0.8em] grid grid-cols-5 gap-[0.4em]">
          {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day) => <span key={day} className={`text-center ${muted}`}>{day}</span>)}
          {Array.from({ length: 15 }, (_, i) => <span key={i} className={`h-[2.4em] rounded-[0.4em] ${booked.includes(i) ? "bg-emerald-400/70" : "bg-white/10"}`} />)}
        </div>
      </div>
      <Rows rows={[["Generator A", "Site visit", "Booked"], ["Scaffold set", "Returns Friday", "Out"]]} />
    </div>
  );
}

export const screens = { management: Management, crm: Crm, saas: Saas, portal: Portal, automation: Automation, custom: Custom };
