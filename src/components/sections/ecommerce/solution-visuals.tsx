import { Download, FileText, RefreshCw, ShoppingBag, Store } from "lucide-react";
import { ProductArt, type Product } from "./product-art";

export type Solution = "retail" | "wholesale" | "subscription" | "marketplace" | "digital" | "custom";

// Light "shop windows" in both themes, like real storefronts
const panel = "w-full rounded-2xl border border-slate-200 bg-white p-4 text-xs text-slate-900 shadow-[0_24px_40px_-24px_rgb(0_0_0/0.45)]";
const solid = "rounded-full bg-emerald-700 font-semibold text-white";

function Bar({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2 font-bold">
      {title}
      <span className="font-medium text-slate-500">{children}</span>
    </div>
  );
}

const retail: [Product, string, string][] = [["vase", "Terracotta Vase", "$48"], ["headphones", "Headphones", "$145"], ["watch", "Field Watch", "$120"]];
const sellers: [string, Product][] = [["Clay Studio", "vase"], ["Sound House", "headphones"], ["Timekeep", "watch"]];

const visuals: Record<Solution, React.ReactNode> = {
  retail: (
    <div className={`${panel} max-w-xl`}>
      <Bar title="MARLOW"><ShoppingBag className="size-4" /></Bar>
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {retail.map(([art, name, price]) => (
          <div key={art}>
            <ProductArt name={art} className="aspect-[3/4] w-full rounded-lg" />
            <p className="mt-2 truncate font-semibold">{name}</p>
            <p className="text-slate-600">{price}</p>
            <p className={`${solid} mt-2 py-1 text-center text-[0.65rem]`}>Add to cart</p>
          </div>
        ))}
      </div>
    </div>
  ),
  wholesale: (
    <div className={`${panel} max-w-md`}>
      <Bar title="Bulk order">Trade account</Bar>
      <div className="flex items-center gap-3">
        <ProductArt name="bottle" className="size-14 rounded-lg" />
        <div><p className="font-semibold">Amber Body Oil</p><p className="text-slate-500">Case of 12</p></div>
      </div>
      <table className="mt-3 w-full text-left">
        <thead className="text-slate-500"><tr><th className="font-medium">Quantity</th><th className="text-right font-medium">Unit price</th></tr></thead>
        <tbody>
          {[["1–4 cases", "$28"], ["5–19 cases", "$25"], ["20+ cases", "$22"]].map(([quantity, price], i) => (
            <tr key={quantity} className={i === 1 ? "bg-emerald-50 font-semibold" : ""}>
              <td className="border-t border-slate-100 px-1 py-1.5">{quantity}</td>
              <td className="border-t border-slate-100 px-1 text-right">{price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ),
  subscription: (
    <div className={`${panel} max-w-xs`}>
      <Bar title="Subscribe"><RefreshCw className="size-4" /></Bar>
      <ProductArt name="bottle" className="mx-auto size-28 rounded-lg" />
      <p className="mt-2 font-semibold">Body Oil refill</p>
      {["Every month", "Every 2 months"].map((option, i) => (
        <p key={option} className={`mt-2 flex items-center gap-2 rounded-lg border px-3 py-2 ${i ? "border-slate-200" : "border-emerald-700 bg-emerald-50 font-semibold"}`}>
          <span className={`size-3 rounded-full ${i ? "border border-slate-300" : "border-4 border-emerald-700"}`} />
          {option}
        </p>
      ))}
    </div>
  ),
  marketplace: (
    <div className={`${panel} max-w-xs`}>
      <Bar title="Market"><Store className="size-4" /></Bar>
      {sellers.map(([seller, art]) => (
        <div key={seller} className="mt-2 flex items-center gap-3 rounded-lg border border-slate-100 p-2">
          <ProductArt name={art} className="size-11 rounded-md" />
          <div><p className="font-semibold">{seller}</p><p className="text-slate-500">Independent seller</p></div>
        </div>
      ))}
    </div>
  ),
  digital: (
    <div className={`${panel} max-w-md`}>
      <Bar title="Your downloads">Order complete</Bar>
      {[["Brand template pack", "ZIP"], ["Planning workbook", "PDF"], ["Icon collection", "SVG"]].map(([name, type]) => (
        <div key={name} className="flex items-center gap-3 border-b border-slate-100 py-3 last:border-0">
          <FileText className="size-8 shrink-0 rounded-md bg-slate-100 p-1.5" />
          <div className="min-w-0"><p className="truncate font-semibold">{name}</p><p className="text-slate-500">{type} file</p></div>
          <span className={`${solid} ml-auto grid size-7 shrink-0 place-items-center`}><Download className="size-3.5" /></span>
        </div>
      ))}
    </div>
  ),
  custom: (
    <div className={`${panel} grid max-w-xl grid-cols-2 gap-4`}>
      <ProductArt name="watch" className="h-full min-h-44 w-full rounded-lg" />
      <div>
        <p className="text-sm font-bold">Build your watch</p>
        <p className="mt-3 text-slate-500">Strap</p>
        <div className="mt-1 flex gap-2">
          {["#8a5a38", "#1f2430", "#6f8a6a"].map((colour, i) => (
            <span key={colour} className={`size-6 rounded-full ${i ? "" : "ring-2 ring-emerald-700 ring-offset-2"}`} style={{ background: colour }} />
          ))}
        </div>
        <p className="mt-3 text-slate-500">Engraving</p>
        <p className="mt-1 rounded-md border border-slate-200 px-2 py-1.5 font-mono">A.M.</p>
        <p className="mt-3 flex justify-between font-bold"><span>Your price</span><span>$138</span></p>
        <p className={`${solid} mt-2 py-2 text-center`}>Add to cart</p>
      </div>
    </div>
  ),
};

/** Decorative sample interfaces: each card's title and text carry the meaning. */
export function SolutionVisual({ id }: { id: Solution }) {
  return <div aria-hidden className="flex w-full justify-center">{visuals[id]}</div>;
}
