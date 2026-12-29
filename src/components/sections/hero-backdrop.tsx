/** Decorative layers behind the hero. Colours follow the theme accent. */
export function HeroBackdrop() {
  return (
    <div aria-hidden className="backdrop">
      <div className="backdrop-glow" />
      <div className="backdrop-floor" />
      <div className="backdrop-dots backdrop-dots-left" />
      <div className="backdrop-dots backdrop-dots-right" />
      <svg viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" className="text-accent absolute inset-0 size-full" fill="none" stroke="currentColor">
        <g strokeOpacity=".22">
          <path d="M620 330C850 90 1180 40 1440 170" />
          <path d="M700 520C960 250 1240 180 1440 260" />
          <path d="M1190 0L1215 560" />
          <path d="M0 560C130 640 250 720 420 800" />
          <path d="M0 610C110 680 190 740 300 800" />
        </g>
        <path d="M620 330C850 90 1180 40 1440 170" pathLength="100" strokeDasharray="6 94" strokeWidth="2" className="art-trail" />
        <g fill="currentColor" stroke="none" className="backdrop-nodes">
          {[[848, 162], [1096, 78], [1215, 150], [1330, 118], [1004, 232]].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="3.5" />
          ))}
        </g>
      </svg>
      <div className="backdrop-edge" />
    </div>
  );
}
