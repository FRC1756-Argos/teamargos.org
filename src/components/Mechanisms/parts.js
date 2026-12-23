import React from 'react';

// Shared shapes and math for the mechanism drawings.
//
// Coordinates are SVG pixels in a 600 x 340 drawing, so y grows downward. Angles are in degrees and
// a positive angle turns clockwise on screen. For a clockwise wheel the top surface moves right and
// the bottom surface moves left.

export const INK = 'var(--mech-ink)';
export const FRAME = 'var(--mech-frame)';
export const FRAME_FILL = 'var(--mech-frame-fill)';
export const DRIVEN = 'var(--mech-driven)';
export const DRIVEN_EDGE = 'var(--mech-driven-edge)';
export const PIECE = 'var(--mech-piece)';
export const PIECE_EDGE = 'var(--mech-piece-edge)';
export const BUMPER = 'var(--mech-bumper)';
export const MOTION = 'var(--mech-motion)';
export const BG = 'var(--mech-bg)';

// ---- Math ----

// Rounding keeps the server-rendered markup identical to the browser's.
const n = (v) => Math.round(v * 100) / 100;
const pts = (list) => list.map(([x, y]) => `${n(x)},${n(y)}`).join(' ');

export const rad = (deg) => (deg * Math.PI) / 180;
export const deg = (r) => (r * 180) / Math.PI;
export const lerp = (a, b, u) => a + (b - a) * u;
export const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const polar = ([x, y], r, a) => [x + r * Math.cos(rad(a)), y + r * Math.sin(rad(a))];
export const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
export const mix = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// Keyframes: kf(t, [[time, value], ...]). Eases in and out of every key unless linear is set.
export function kf(t, keys, linear = false) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [t1, v1] = keys[i];
    const [t0, v0] = keys[i - 1];
    if (t <= t1) {
      const u = (t - t0) / (t1 - t0);
      return lerp(v0, v1, linear ? u : u * u * (3 - 2 * u));
    }
  }
  return keys[keys.length - 1][1];
}

// Point version of kf: kf2(t, [[time, x, y], ...]), linear by default so parts move steadily.
export const kf2 = (t, keys, linear = true) => [
  kf(t, keys.map((k) => [k[0], k[1]]), linear),
  kf(t, keys.map((k) => [k[0], k[2]]), linear),
];

// Joint position for two rigid links: r1 from p1 and r2 from p2. side (1 or -1) picks the solution.
export function joint(p1, r1, p2, r2, side = 1) {
  const d = dist(p1, p2);
  const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, r1 * r1 - a * a));
  const ux = (p2[0] - p1[0]) / d;
  const uy = (p2[1] - p1[1]) / d;
  return [p1[0] + a * ux - side * h * uy, p1[1] + a * uy + side * h * ux];
}

// ---- Shapes ----

export const Group = ({x = 0, y = 0, a = 0, opacity = 1, children}) => (
  <g transform={`translate(${n(x)} ${n(y)}) rotate(${n(a)})`} opacity={n(opacity)}>{children}</g>
);

export const Ground = ({y = 300, x1 = 0, x2 = 600}) => (
  <line x1={x1} y1={y} x2={x2} y2={y} stroke={FRAME} strokeWidth="3" />
);

export const Box = ({x, y, w, h, fill = FRAME_FILL, stroke = FRAME, rx = 4, opacity = 1}) => (
  <rect x={n(x)} y={n(y)} width={n(w)} height={n(h)} rx={rx} fill={fill} stroke={stroke} strokeWidth="2" opacity={n(opacity)} />
);

export const Bumper = ({x, y, w = 36, h = 40}) => <Box x={x} y={y} w={w} h={h} fill={BUMPER} stroke={INK} rx={6} />;

export const Poly = ({points, fill = FRAME_FILL, stroke = FRAME, opacity = 1}) => (
  <polygon points={pts(points)} fill={fill} stroke={stroke} strokeWidth="2" strokeLinejoin="round" opacity={opacity} />
);

export const Line = ({points, color = FRAME, w = 3, dash, fill = 'none', opacity = 1}) => (
  <polyline points={pts(points)} fill={fill} stroke={color} strokeWidth={w} strokeDasharray={dash}
    strokeLinecap="round" strokeLinejoin="round" opacity={opacity} />
);

// Structural bar with an outline, for arms and links.
export const Bar = ({a, b, w = 10, driven = false}) => (
  <g strokeLinecap="round">
    <line x1={n(a[0])} y1={n(a[1])} x2={n(b[0])} y2={n(b[1])} stroke={driven ? DRIVEN_EDGE : FRAME} strokeWidth={w} />
    <line x1={n(a[0])} y1={n(a[1])} x2={n(b[0])} y2={n(b[1])} stroke={driven ? DRIVEN : FRAME_FILL} strokeWidth={w - 4} />
  </g>
);

export const Pivot = ({p, r = 5}) => (
  <circle cx={n(p[0])} cy={n(p[1])} r={r} fill={BG} stroke={INK} strokeWidth="2" />
);

// Side view of a powered wheel, roller or pulley. The spokes make the rotation visible.
export const Wheel = ({p, r, a = 0, driven = true, tread = false}) => (
  <Group x={p[0]} y={p[1]} a={a}>
    <circle r={r} fill={driven ? DRIVEN : FRAME_FILL} stroke={driven ? DRIVEN_EDGE : FRAME} strokeWidth="2.5" />
    {tread && <circle r={r - 4} fill="none" stroke={INK} strokeWidth="3" strokeDasharray="5 4" opacity="0.6" />}
    {[0, 120, 240].map((s) => (
      <line key={s} x1="0" y1="0" x2={n(r * 0.7 * Math.cos(rad(s)))} y2={n(r * 0.7 * Math.sin(rad(s)))} stroke={INK} strokeWidth="2.5" />
    ))}
    <circle r={Math.max(2.5, r * 0.16)} fill={INK} />
  </Group>
);

export function Gear({p, r, a = 0, teeth = 12, driven = true, depth = 5}) {
  const points = [];
  for (let i = 0; i < teeth; i++) {
    const s = 360 / teeth;
    [[-0.3, -1], [-0.16, 1], [0.16, 1], [0.3, -1]].forEach(([o, h]) => {
      points.push(polar([0, 0], r + (h * depth) / 2, (i + o) * s));
    });
  }
  return (
    <Group x={p[0]} y={p[1]} a={a}>
      <Poly points={points} fill={driven ? DRIVEN : FRAME_FILL} stroke={driven ? DRIVEN_EDGE : FRAME} />
      <circle r="3.5" fill={INK} />
    </Group>
  );
}

export const Ball = ({p, r = 24, a = 0, opacity = 1}) => (
  <Group x={p[0]} y={p[1]} a={a} opacity={opacity}>
    <circle r={r} fill={PIECE} stroke={PIECE_EDGE} strokeWidth="2.5" />
    <path d={`M ${n(-r * 0.6)} 0 A ${r} ${r} 0 0 1 ${n(r * 0.6)} 0`} fill="none" stroke={PIECE_EDGE} strokeWidth="2.5" />
  </Group>
);

// Belt or track around two equal pulleys. `turns` is how far the pulleys have turned (clockwise positive).
export function Belt({a, b, r = 12, turns = 0, w = 6, pulleys = true}) {
  const d = dist(a, b);
  const nx = ((b[1] - a[1]) / d) * r;
  const ny = (-(b[0] - a[0]) / d) * r;
  const around = 2 * Math.PI * r;
  const pitch = around / Math.max(1, Math.round(around / 14));
  const length = Math.round((2 * d + around) / pitch) * pitch;
  const path = `M ${n(a[0] + nx)} ${n(a[1] + ny)} L ${n(b[0] + nx)} ${n(b[1] + ny)} `
    + `A ${r} ${r} 0 0 1 ${n(b[0] - nx)} ${n(b[1] - ny)} L ${n(a[0] - nx)} ${n(a[1] - ny)} `
    + `A ${r} ${r} 0 0 1 ${n(a[0] + nx)} ${n(a[1] + ny)} Z`;
  return (
    <g>
      {pulleys && [a, b].map((p, i) => <Wheel key={i} p={p} r={r - 2} a={turns * 360} />)}
      <path d={path} fill="none" stroke={INK} strokeWidth={w} />
      <path d={path} fill="none" stroke={DRIVEN} strokeWidth={w - 2} pathLength={n(length)}
        strokeDasharray={`${n(pitch / 2)} ${n(pitch / 2)}`} strokeDashoffset={n(-turns * around)} />
    </g>
  );
}

// Top view of a belt: a flat strip whose stripes move from a to b. `travel` is counted in stripes.
export function Strip({a, b, w = 30, travel = 0, pitch = 20}) {
  const L = dist(a, b);
  const angle = deg(Math.atan2(b[1] - a[1], b[0] - a[0]));
  const lines = [];
  for (let s = (((travel % 1) + 1) % 1) * pitch; s < L; s += pitch) lines.push(s);
  return (
    <Group x={a[0]} y={a[1]} a={angle}>
      <rect x="0" y={-w / 2} width={n(L)} height={w} rx="4" fill={DRIVEN} stroke={DRIVEN_EDGE} strokeWidth="2" />
      {lines.map((s, i) => <line key={i} x1={n(s)} x2={n(s)} y1={-w / 2 + 2} y2={w / 2 - 2} stroke={DRIVEN_EDGE} strokeWidth="2" />)}
    </Group>
  );
}

// Pneumatic cylinder or linear actuator: fixed-length body at a, rod reaching b.
export function Cylinder({a, b, body = 60, w = 16}) {
  const u = body / dist(a, b);
  return (
    <g>
      <Line points={[a, b]} color={INK} w={4} />
      <Bar a={a} b={mix(a, b, u)} w={w} driven />
      <Pivot p={a} r={4} />
      <Pivot p={b} r={4} />
    </g>
  );
}

export function Arrow({a, b, color = MOTION, w = 4, opacity = 1}) {
  const angle = deg(Math.atan2(b[1] - a[1], b[0] - a[0]));
  const back = polar(b, 9, angle + 180);
  return (
    <g opacity={n(opacity)}>
      <line x1={n(a[0])} y1={n(a[1])} x2={n(back[0])} y2={n(back[1])} stroke={color} strokeWidth={w} />
      <polygon points={pts([b, polar(b, 14, angle + 148), polar(b, 14, angle - 148)])} fill={color} />
    </g>
  );
}

// Curved arrow around a wheel. cw is the direction on screen.
export function TurnArrow({p, r, cw = true, from = 200, sweep = 110, opacity = 1}) {
  const end = cw ? from + sweep : from - sweep;
  const s = polar(p, r, from);
  const e = polar(p, r, end);
  const tip = polar(e, 9, end + (cw ? 90 : -90));
  const angle = deg(Math.atan2(tip[1] - e[1], tip[0] - e[0]));
  return (
    <g opacity={n(opacity)}>
      <path d={`M ${n(s[0])} ${n(s[1])} A ${r} ${r} 0 0 ${cw ? 1 : 0} ${n(e[0])} ${n(e[1])}`} fill="none" stroke={MOTION} strokeWidth="3.5" />
      <polygon points={pts([tip, polar(tip, 13, angle + 148), polar(tip, 13, angle - 148)])} fill={MOTION} />
    </g>
  );
}

// Text label with an optional leader line to the part it names.
export function Label({x, y, to, anchor = 'middle', children}) {
  const w = String(children).length * 7.4;
  const left = x - {start: 0, middle: w / 2, end: w}[anchor];
  const from = to && [clamp(to[0], left, left + w), clamp(to[1], y - 15, y + 6)];
  return (
    <g>
      {to && <line x1={n(from[0])} y1={n(from[1])} x2={n(to[0])} y2={n(to[1])} stroke={INK} strokeWidth="1.3" opacity="0.75" />}
      {to && <circle cx={n(to[0])} cy={n(to[1])} r="2.8" fill={INK} />}
      <text x={x} y={y} textAnchor={anchor} fontSize="15" fill={INK} stroke={BG} strokeWidth="4" paintOrder="stroke"
        fontFamily="var(--ifm-font-family-base, sans-serif)">{children}</text>
    </g>
  );
}

// Line of text at the bottom that says what is happening right now.
export const Status = ({children}) => (
  <text x="300" y="330" textAnchor="middle" fontSize="16" fontWeight="700" fill={MOTION}
    fontFamily="var(--ifm-font-family-base, sans-serif)">{children}</text>
);
