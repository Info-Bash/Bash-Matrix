/** Laptop and glass pedestal, drawn from real 3D points with one shared camera. */
type P = [number, number, number];
const rad = Math.PI / 180;
const YAW = -24 * rad;
const PITCH = 21 * rad;

function project([x, y, z]: P): [number, number] {
  const x1 = x * Math.cos(YAW) + z * Math.sin(YAW);
  const z1 = z * Math.cos(YAW) - x * Math.sin(YAW);
  const y2 = y * Math.cos(PITCH) - z1 * Math.sin(PITCH);
  const s = 1100 / (1100 - (y * Math.sin(PITCH) + z1 * Math.cos(PITCH)));
  return [300 + x1 * s, 330 - y2 * s];
}
const n = (v: number) => v.toFixed(1);
const path = (pts: P[]) => `M${pts.map((p) => project(p).map(n).join(" ")).join("L")}Z`;

// A flat rectangle on the keyboard deck
const deck = (x: number, z: number, w: number, d: number, y = 0) =>
  path([[x, y, z], [x + w, y, z], [x + w, y, z + d], [x, y, z + d]]);
// A point on the tilted screen: u across, v up from the hinge
const lid = (u: number, v: number): P => [u, v * Math.cos(14 * rad), -105 - v * Math.sin(14 * rad)];
const panel = (u: number, v: number, w: number, h: number) =>
  path([lid(u, v), lid(u + w, v), lid(u + w, v + h), lid(u, v + h)]);
// Maps a flat image onto the screen plane
function onScreen(u: number, v: number, w: number, h: number, iw: number, ih: number) {
  const o = project(lid(u, v + h));
  const r = project(lid(u + w, v + h));
  const b = project(lid(u, v));
  return `matrix(${[(r[0] - o[0]) / iw, (r[1] - o[1]) / iw, (b[0] - o[0]) / ih, (b[1] - o[1]) / ih, o[0], o[1]].join(" ")})`;
}

const keys = [0, 1, 2, 3, 4].flatMap((row) =>
  Array.from({ length: 13 }, (_, col) => deck(-143 + col * 22.2, -88 + row * 19, 19, 15.5, 1)),
);

function Disc({ r, y, h }: { r: number; y: number; h: number }) {
  const ring = (level: number) =>
    Array.from({ length: 72 }, (_, i): P => [r * Math.cos(i * 5 * rad), level, r * Math.sin(i * 5 * rad)]);
  const top = ring(y).map(project);
  const xs = top.map((p) => p[0]);
  const left = top[xs.indexOf(Math.min(...xs))];
  const right = top[xs.indexOf(Math.max(...xs))];
  const drop = project([0, y - h, 0])[1] - project([0, y, 0])[1];
  return (
    <g stroke="#5fffd0" strokeWidth="1.2">
      <path d={path(ring(y - h))} fill="url(#side)" />
      <path d={`M${left.map(n)}L${right.map(n)}v${n(drop)}L${n(left[0])} ${n(left[1] + drop)}Z`} fill="url(#side)" stroke="none" />
      <path d={path(ring(y))} fill="url(#glass)" />
      <path d={path(ring(y).map(([a, b, c]): P => [a * 0.82, b, c * 0.82]))} fill="none" strokeOpacity=".35" />
      {/* bright rim on the front edge */}
      <path
        d={`M${ring(y - h / 2).slice(2, 35).map((p) => project(p).map(n).join(" ")).join("L")}`}
        fill="none" stroke="#02f0a3" strokeWidth="3" strokeLinecap="round"
        className="drop-shadow-[0_0_6px_#02f0a3]"
      />
    </g>
  );
}

function Orbit({ half, near = false }: { half: string; near?: boolean }) {
  return (
    <g transform="rotate(-9 300 345)" fill="none" stroke="#02f0a3" strokeLinecap="round">
      <path d={half} strokeOpacity={near ? 0.35 : 0.2} />
      <path
        d={half}
        strokeWidth="2.5"
        pathLength="100"
        strokeDasharray="22 78"
        className="art-trail drop-shadow-[0_0_5px_#02f0a3]"
        style={{ animationDelay: near ? "-4.5s" : "0s" }}
      />
    </g>
  );
}

const cubes = [[92, 165], [540, 150], [66, 500], [522, 478]];

export function HeroArt() {
  return (
    <svg viewBox="22 52 556 498" aria-hidden className="h-auto w-full overflow-visible">
      <defs>
        <radialGradient id="halo">
          <stop stopColor="#02f0a3" stopOpacity=".5" />
          <stop offset="1" stopColor="#02f0a3" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="glass" x2="1" y2="1">
          <stop stopColor="#1d6b55" stopOpacity=".85" />
          <stop offset=".5" stopColor="#06221a" stopOpacity=".9" />
          <stop offset="1" stopColor="#02f0a3" stopOpacity=".45" />
        </linearGradient>
        <linearGradient id="side" x2="0" y2="1">
          <stop stopColor="#0f4a39" />
          <stop offset="1" stopColor="#02100c" />
        </linearGradient>
        <linearGradient id="metal" x2="1" y2="1">
          <stop stopColor="#8fa8a2" />
          <stop offset=".35" stopColor="#34514a" />
          <stop offset="1" stopColor="#101f1b" />
        </linearGradient>
        <linearGradient id="screen" x2=".6" y2="1">
          <stop stopColor="#0d3a2d" />
          <stop offset=".55" stopColor="#020a08" />
          <stop offset="1" stopColor="#041c15" />
        </linearGradient>
      </defs>

      <ellipse cx="300" cy="300" rx="290" ry="240" fill="url(#halo)" opacity=".55" className="art-glow" />
      <Orbit half="M42 345A258 82 0 0 1 558 345" />

      <ellipse cx="300" cy="475" rx="270" ry="65" fill="url(#halo)" opacity=".7" />
      <Disc r={248} y={-92} h={28} />
      <Disc r={205} y={-58} h={14} />
      <Disc r={168} y={-38} h={8} />
      <ellipse cx="300" cy="372" rx="175" ry="44" fill="url(#halo)" />
      <ellipse cx="305" cy="368" rx="135" ry="24" fill="#000" opacity=".45" className="blur-md" />

      <g className="art-float">
        {/* base */}
        <path d={deck(-160, -105, 320, 215, -13)} fill="#0b1714" />
        <path d={path([[-160, 0, 110], [160, 0, 110], [160, -13, 110], [-160, -13, 110]])} fill="url(#metal)" />
        <path d={path([[160, 0, -105], [160, 0, 110], [160, -13, 110], [160, -13, -105]])} fill="#1b302a" />
        <path d={deck(-160, -105, 320, 215)} fill="url(#metal)" stroke="#b9fff0" strokeWidth="1" />
        <path d={deck(-148, -93, 296, 105)} fill="#06100d" />
        {keys.map((d) => (
          <path key={d} d={d} fill="#14241f" stroke="#2bd9a0" strokeOpacity=".45" strokeWidth=".6" />
        ))}
        <path d={deck(-58, 30, 116, 66)} fill="#fff" fillOpacity=".07" stroke="#9fd9c8" strokeOpacity=".5" />
        <path d={deck(-160, 109, 320, 1)} stroke="#02f0a3" strokeWidth="2.5" />
        {/* lid */}
        <path d={panel(-160, 2, 320, 212)} fill="url(#metal)" stroke="#8fffe0" strokeWidth="2.5" strokeLinejoin="round" />
        <path d={panel(-151, 12, 302, 193)} fill="url(#screen)" />
        <image href="/brand/mark-dark.svg" width="200" height="76" transform={onScreen(-78, 70, 156, 60, 200, 76)} />
        <image href="/brand/wordmark-dark.svg" width="440" height="26" transform={onScreen(-75, 45, 150, 9, 440, 26)} />
        <path d={path([lid(-151, 205), lid(-20, 205), lid(-105, 12), lid(-151, 12)])} fill="#fff" opacity=".05" />
      </g>

      <Orbit half="M558 345A258 82 0 0 1 42 345" near />

      {cubes.map(([x, y], i) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${i % 2 ? 0.75 : 1})`}>
          <g className="art-cube" style={{ animationDelay: `${i * -1.7}s` }} fill="#02f0a3" stroke="#8fffe0">
            <path d="M0 -24L22 -12L0 0L-22 -12Z" fillOpacity=".45" />
            <path d="M-22 -12L0 0V26L-22 14Z" fillOpacity=".22" />
            <path d="M22 -12L0 0V26L22 14Z" fillOpacity=".1" />
          </g>
        </g>
      ))}
    </svg>
  );
}
