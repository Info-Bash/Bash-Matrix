/** Original vector product "photography" for the storefront mockup: tiny, sharp and licence-free. */
export type Product = "vase" | "headphones" | "watch" | "bottle";

const art: Record<Product, { backdrop: [string, string]; shape: React.ReactNode }> = {
  vase: {
    backdrop: ["#f1e7dc", "#dccbb9"],
    shape: (
      <>
        <path d="M52 22c-6-9-16-12-22-9 3 10 12 14 22 9Zm0 0c5-10 16-14 23-11-3 10-13 15-23 11Z" fill="#6f8a6a" />
        <path d="M52 20v18" stroke="#55704f" strokeWidth="1.5" />
        <path d="M43 36h18c-2 7 1 11 7 17 12 13 8 33-6 37H42c-14-4-18-24-6-37 6-6 9-10 7-17Z" fill="url(#clay)" />
      </>
    ),
  },
  headphones: {
    backdrop: ["#e4e9ef", "#c5ceda"],
    shape: (
      <>
        <path d="M25 60V48a25 27 0 0 1 50 0v12" fill="none" stroke="#2a303b" strokeWidth="7" strokeLinecap="round" />
        <rect x="17" y="54" width="18" height="33" rx="9" fill="url(#ink)" />
        <rect x="65" y="54" width="18" height="33" rx="9" fill="url(#ink)" />
        <path d="M35 60v21M65 60v21" stroke="#8b96a8" strokeWidth="4" strokeLinecap="round" />
      </>
    ),
  },
  watch: {
    backdrop: ["#e7ebe4", "#cbd4c6"],
    shape: (
      <>
        <rect x="39" y="6" width="22" height="88" rx="8" fill="#8a5a38" />
        <circle cx="50" cy="50" r="24" fill="url(#steel)" />
        <circle cx="50" cy="50" r="19" fill="#fbfaf7" />
        <path d="M50 37v13l9 6" fill="none" stroke="#1f2430" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="73" y="46" width="5" height="8" rx="2" fill="#9aa2ad" />
      </>
    ),
  },
  bottle: {
    backdrop: ["#f3e4e0", "#e2c3bc"],
    shape: (
      <>
        <rect x="43" y="10" width="14" height="16" rx="3" fill="#2a303b" />
        <rect x="45" y="26" width="10" height="9" fill="url(#steel)" />
        <rect x="31" y="34" width="38" height="57" rx="11" fill="url(#amber)" />
        <rect x="37" y="52" width="26" height="25" rx="2" fill="#fbf6ee" />
        <path d="M43 60h14M45 67h10" stroke="#7c6a5a" strokeWidth="1.5" />
        <rect x="36" y="39" width="4" height="46" rx="2" fill="#fff" opacity=".35" />
      </>
    ),
  },
};

const gradients: [string, string, string][] = [
  ["clay", "#d8956f", "#8f4f34"],
  ["ink", "#4a5362", "#161a22"],
  ["steel", "#eef1f4", "#8d96a3"],
  ["amber", "#c98a4b", "#6e3f1c"],
];

export function ProductArt({ name, className = "" }: { name: Product; className?: string }) {
  const { backdrop, shape } = art[name];
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className={className} style={{ background: `linear-gradient(160deg, ${backdrop[0]}, ${backdrop[1]})` }}>
      <defs>
        {gradients.map(([id, from, to]) => (
          <linearGradient key={id} id={id} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor={from} />
            <stop offset="1" stopColor={to} />
          </linearGradient>
        ))}
      </defs>
      <ellipse cx="50" cy="91" rx="28" ry="4" fill="#000" opacity=".14" />
      {shape}
    </svg>
  );
}
