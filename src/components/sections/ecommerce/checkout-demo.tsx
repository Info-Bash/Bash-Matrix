"use client";

import { Check, CreditCard, Landmark, LoaderCircle, Wallet } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ProductArt } from "./product-art";

const methods = [
  { id: "card", label: "Card", note: "Demo card ending 0000", icon: CreditCard },
  { id: "bank", label: "Bank transfer", note: "Instructions shown after ordering", icon: Landmark },
  { id: "wallet", label: "Digital wallet", note: "Where the provider offers it", icon: Wallet },
] as const;

type Stage = "checkout" | "processing" | "done";

/** A front-end demonstration only: no fields for real details, no requests, no payment. */
export function CheckoutDemo() {
  const [method, setMethod] = useState<(typeof methods)[number]["id"]>("card");
  const [stage, setStage] = useState<Stage>("checkout");
  const restart = useRef<HTMLButtonElement>(null);
  const pay = useRef<HTMLButtonElement>(null);
  const moved = useRef(false); // never take focus on first render

  useEffect(() => {
    if (stage === "processing") {
      const timer = setTimeout(() => setStage("done"), 1100);
      return () => clearTimeout(timer);
    }
    if (moved.current) (stage === "done" ? restart : pay).current?.focus({ preventScroll: true });
  }, [stage]);

  const chosen = methods.find((m) => m.id === method)!;
  const transfer = method === "bank";
  // A bank transfer is only confirmed once the money arrives, so the demo says so
  const steps = [
    { label: "Payment", value: stage === "done" ? (transfer ? "Awaiting transfer" : "Approved (demo)") : stage === "processing" ? "Processing" : "Not started", done: stage === "done" && !transfer },
    { label: "Order", value: stage === "done" ? (transfer ? "On hold" : "Confirmed") : "Pending", done: stage === "done" && !transfer },
    { label: "Update", value: stage === "done" ? "Shown to customer" : "Waiting", done: stage === "done" },
  ];
  const layer = (on: boolean) => `col-start-1 row-start-1 ${on ? "motion-safe:[animation:rise_.4s_ease-out]" : "invisible"}`;

  return (
    <div role="group" aria-label="Checkout demonstration" className="mx-auto w-full max-w-md">
      <div className="rounded-3xl bg-white p-5 text-slate-900 [color-scheme:light] shadow-[0_30px_50px_-24px_rgb(0_0_0/0.55)] sm:p-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <span className="text-sm font-bold tracking-[0.2em]">MARLOW</span>
          <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-900">Demo only</span>
        </div>

        <div className="grid">
          <div className={layer(stage !== "done")}>
            <ul className="mt-4 space-y-3 text-sm">
              {([["vase", "Terracotta Vase", "$48"], ["bottle", "Amber Body Oil", "$32"]] as const).map(([art, name, price]) => (
                <li key={art} className="flex items-center gap-3">
                  <ProductArt name={art} className="size-11 rounded-lg" />
                  <span className="font-medium">{name}</span>
                  <span className="ml-auto">{price}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 flex justify-between text-sm text-slate-600"><span>Delivery</span><span>$6</span></p>
            <p className="mt-2 flex justify-between border-t border-slate-100 pt-3 font-bold"><span>Total</span><span>$86</span></p>

            <fieldset disabled={stage !== "checkout"} className="mt-5">
              <legend className="mb-2 text-sm font-semibold">Payment method</legend>
              {methods.map(({ id, label, note, icon: Icon }) => (
                <label key={id} className="mt-2 flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 px-3 py-2.5 transition-colors hover:border-emerald-600 has-checked:border-emerald-700 has-checked:bg-emerald-50 has-focus-visible:outline-2 has-focus-visible:outline-emerald-700">
                  <input type="radio" name="demo-method" value={id} checked={method === id} onChange={() => setMethod(id)} className="size-4 shrink-0 accent-emerald-700" />
                  <Icon aria-hidden className="size-5 shrink-0" />
                  <span className="min-w-0 text-sm">
                    <span className="block font-semibold">{label}</span>
                    <span className="block text-xs text-slate-600">{note}</span>
                  </span>
                </label>
              ))}
            </fieldset>

            <button ref={pay} type="button" aria-disabled={stage === "processing"} onClick={() => { if (stage !== "checkout") return; moved.current = true; setStage("processing"); }}
              className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-emerald-700 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 aria-disabled:cursor-wait">
              {stage === "processing" && <LoaderCircle aria-hidden className="size-4 motion-safe:animate-spin" />}
              {stage === "processing" ? "Processing…" : "Place demo order"}
            </button>
          </div>

          <div className={`${layer(stage === "done")} flex flex-col items-center justify-center py-8 text-center`}>
            <span className="grid size-16 place-items-center rounded-full bg-emerald-100 text-emerald-800"><Check aria-hidden className="size-8" /></span>
            <p className="mt-4 text-xl font-bold">{transfer ? "Order received" : "Order confirmed"}</p>
            <p className="mt-2 max-w-64 text-sm text-slate-600">
              {transfer ? "This sample order is on hold until the transfer is received." : "This sample payment went through. Nothing was charged."}
            </p>
            <p className="mt-4 rounded-xl bg-slate-100 px-4 py-2 text-sm">Order DEMO-001 · $86 · {chosen.label}</p>
            <button ref={restart} type="button" onClick={() => setStage("checkout")} className="mt-6 cursor-pointer rounded-full border border-slate-300 px-6 py-2.5 text-sm font-semibold hover:border-emerald-700">
              Try another method
            </button>
          </div>
        </div>
      </div>

      <dl aria-live="polite" className="mt-4 grid grid-cols-3 gap-2 text-white">
        {steps.map(({ label, value, done }) => (
          <div key={label} className={`rounded-2xl border p-3 transition-colors duration-500 ${done ? "border-emerald-300 bg-emerald-300/15" : "border-white/20"}`}>
            <dt className="text-xs text-emerald-100">{label}</dt>
            <dd className="mt-1 min-h-[2.75em] text-xs leading-snug font-semibold sm:text-sm">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
