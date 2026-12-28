/** Vector laptop on a glowing podium. The screen carries the official logo. */
const slabs = [
  { y: 390, w: 230 },
  { y: 350, w: 190 },
];
const cubes = [[60, 70], [505, 215], [85, 455]];

export function HeroArt() {
  return (
    <svg viewBox="0 0 560 520" aria-hidden className="h-auto w-full drop-shadow-[0_0_30px_rgb(2_240_163/0.25)]">
      <ellipse cx="290" cy="220" rx="265" ry="90" transform="rotate(-18 290 220)" fill="none" stroke="#02f0a3" strokeOpacity=".4" />
      {slabs.map(({ y, w }) => (
        <g key={y} stroke="#02f0a3" strokeWidth="2" strokeLinejoin="round">
          <path d={`M${290 - w} ${y}L290 ${y + w * 0.36}V${y + w * 0.36 + 34}L${290 - w} ${y + 34}Z`} fill="#06261d" />
          <path d={`M${290 + w} ${y}L290 ${y + w * 0.36}V${y + w * 0.36 + 34}L${290 + w} ${y + 34}Z`} fill="#041a14" />
          <path d={`M290 ${y - w * 0.36}L${290 + w} ${y}L290 ${y + w * 0.36}L${290 - w} ${y}Z`} fill="#0a3a2c" />
        </g>
      ))}
      <path d="M170 75L458 120L425 330L170 272Z" fill="#020806" stroke="#5fffd0" strokeWidth="5" strokeLinejoin="round" />
      <g transform="matrix(1 .156 -.08 1 0 0)">
        <image href="/brand/mark-dark.svg" x="230" y="100" width="170" height="71" />
        <image href="/brand/wordmark-dark.svg" x="240" y="185" width="150" height="9" />
      </g>
      <path d="M170 272L425 330L330 390L75 314Z" fill="#12473a" stroke="#5fffd0" strokeWidth="3" strokeLinejoin="round" />
      <path d="M175 285L390 334L322 373L111 312Z" fill="#05140f" />
      <path d="M75 314L330 390V400L75 324ZM330 390L425 330V340L330 400Z" fill="#0c3228" />
      {cubes.map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`} fill="#02f0a3" stroke="#5fffd0" className="motion-safe:animate-pulse">
          <path d="M0 -22L22 -11L0 0L-22 -11Z" fillOpacity=".5" />
          <path d="M-22 -11L0 0V26L-22 15Z" fillOpacity=".25" />
          <path d="M22 -11L0 0V26L22 15Z" fillOpacity=".12" />
        </g>
      ))}
    </svg>
  );
}
