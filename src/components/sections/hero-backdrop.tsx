/** Decorative layers behind the hero. Colours follow the theme accent. */
export function HeroBackdrop() {
  return (
    <div aria-hidden className="backdrop">
      <div className="backdrop-glow" />
      <div className="backdrop-floor" />
      <div className="backdrop-dots backdrop-dots-left" />
      <div className="backdrop-dots backdrop-dots-right" />
      <div className="backdrop-edge" />
    </div>
  );
}
