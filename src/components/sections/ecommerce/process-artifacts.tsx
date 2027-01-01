import { ArrowDown, Check } from "lucide-react";
import { ProductArt } from "./product-art";

export type StageId = "discovery" | "planning" | "development" | "testing" | "launch";

const panel = "mx-auto w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-4 text-xs text-slate-900 shadow-[0_24px_40px_-24px_rgb(0_0_0/0.45)]";
const heading = "mb-3 font-bold";

const artifacts: Record<StageId, React.ReactNode> = {
  discovery: (
    <div className={panel}>
      <p className={heading}>Project brief</p>
      {[["Products", "Home goods and accessories"], ["Model", "Direct to customer"], ["Audience", "Online shoppers"], ["Needs", "Catalogue, cart, checkout"]].map(([label, value]) => (
        <p key={label} className="flex justify-between gap-3 border-t border-slate-100 py-2">
          <span className="text-slate-500">{label}</span>
          <span className="text-right font-medium">{value}</span>
        </p>
      ))}
    </div>
  ),
  planning: (
    <div className={panel}>
      <p className={heading}>Store structure</p>
      <div className="flex flex-col items-center gap-1">
        {["Home", "Shop", "Product", "Cart", "Checkout"].map((page, i) => (
          <div key={page} className="flex w-full flex-col items-center gap-1">
            {i > 0 && <ArrowDown className="size-3 text-emerald-700" />}
            <span className="w-2/3 rounded-md border border-slate-200 py-1 text-center font-medium">{page}</span>
          </div>
        ))}
      </div>
      <p className="mt-3 flex flex-wrap justify-center gap-2">
        {["Payments", "Delivery", "Email"].map((item) => <span key={item} className="rounded-full bg-emerald-50 px-3 py-1 font-semibold text-emerald-800">{item}</span>)}
      </p>
    </div>
  ),
  development: (
    <div className={`${panel} grid grid-cols-2 overflow-hidden !p-0`}>
      <div className="space-y-1.5 bg-slate-900 p-3 font-mono text-[0.65rem] leading-relaxed text-emerald-300">
        {["<ProductPage>", "  <Gallery />", "  <Price />", "  <AddToCart />", "</ProductPage>"].map((line) => <p key={line} className="whitespace-pre">{line}</p>)}
      </div>
      <div className="p-3">
        <ProductArt name="headphones" className="aspect-square w-full rounded-lg" />
        <p className="mt-2 flex justify-between font-semibold"><span>Headphones</span><span>$145</span></p>
        <p className="mt-2 rounded-full bg-emerald-700 py-1.5 text-center font-semibold text-white">Add to cart</p>
      </div>
    </div>
  ),
  testing: (
    <div className={panel}>
      <p className={heading}>Example test checklist</p>
      {["Product pages and search", "Mobile, tablet and desktop", "Cart and checkout flow", "Payment and email integrations"].map((check) => (
        <p key={check} className="flex items-center gap-3 border-t border-slate-100 py-2.5 font-medium">
          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-800"><Check className="size-3" /></span>
          {check}
        </p>
      ))}
    </div>
  ),
  launch: (
    <div className={panel}>
      <div className="mb-3 flex items-center justify-between">
        <span className="font-bold tracking-[0.2em]">MARLOW</span>
        <span className="flex items-center gap-1.5 rounded-full bg-emerald-700 px-2.5 py-1 font-semibold text-white"><span className="size-1.5 rounded-full bg-white" /> Live</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {([["vase", "$48"], ["watch", "$120"], ["bottle", "$32"]] as const).map(([art, price]) => (
          <div key={art}>
            <ProductArt name={art} className="aspect-[3/4] w-full rounded-lg" />
            <p className="mt-1.5 font-semibold">{price}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 rounded-full bg-slate-900 py-2 text-center font-semibold text-white">Shop now</p>
    </div>
  ),
};

/** Decorative sample artefacts: each stage's title and text carry the meaning. */
export function ProcessArtifact({ id }: { id: StageId }) {
  return <div aria-hidden>{artifacts[id]}</div>;
}
