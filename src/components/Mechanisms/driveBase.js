import React from 'react';
import {diagram} from './MechanismDiagram';
import {
  Arrow, Belt, Box, Cylinder, Ground, Group, Label, Pivot, Poly, Status, Wheel, BUMPER, DRIVEN,
  DRIVEN_EDGE, FRAME, FRAME_FILL, INK, kf, polar, rad,
} from './parts';

// ---- Top-view drivetrains ----
//
// A wheel sits at (x, y) from the robot's center and drives along the angle `a`. How far each wheel
// rolls comes from the robot's real motion, so the wheel arrows always match how the robot moves.

const roll = (w, [x, y, h]) => {
  const dx = Math.cos(rad(w.a));
  const dy = Math.sin(rad(w.a));
  return x * dx + y * dy + rad(h) * (w.x * dy - w.y * dx);
};

function OmniWheel({w, travel, rate}) {
  const pitch = 12;
  const lines = [];
  for (let s = -26 + (((travel % pitch) + pitch) % pitch); s < 26; s += pitch) lines.push(s);
  const on = Math.abs(rate) > 0.02;
  const d = Math.sign(rate);
  return (
    <Group x={w.x} y={w.y} a={w.a}>
      <rect x="-26" y="-9" width="52" height="18" rx="5" fill={on ? DRIVEN : FRAME_FILL} stroke={on ? DRIVEN_EDGE : FRAME} strokeWidth="2" />
      {lines.map((s) => <line key={s} x1={Math.round(s * 100) / 100} x2={Math.round(s * 100) / 100} y1="-8" y2="8" stroke={INK} strokeWidth="2" opacity="0.7" />)}
      {on && <Arrow a={[-d * 14, w.side]} b={[d * 26, w.side]} />}
    </Group>
  );
}

function robot(t, wheels, pose, body) {
  const now = pose(t);
  const e = 0.004;
  return (
    <Group x={300 + now[0]} y={162 + now[1]} a={now[2]}>
      {body}
      <Poly points={[[0, -52], [9, -18], [-9, -18]]} fill={INK} stroke={INK} />
      {wheels.map((w, i) => (
        <OmniWheel key={i} w={w} travel={roll(w, now)} rate={roll(w, pose((t + e) % 1)) - roll(w, pose((t - e + 1) % 1))} />
      ))}
    </Group>
  );
}

// Where a point on the robot is on the drawing, so labels can follow it.
const onRobot = (t, x, y) => {
  const [px, py, h] = tour(t);
  return polar([300 + px, 162 + py], Math.hypot(x, y), h + (Math.atan2(y, x) * 180) / Math.PI);
};

// Forward and back, right and left, then turn right and back.
const tour = (t) => [
  kf(t, [[0.34, 0], [0.46, 62], [0.52, 62], [0.64, 0]]),
  kf(t, [[0.02, 0], [0.14, -34], [0.18, -34], [0.3, 0]]),
  kf(t, [[0.68, 0], [0.8, 60], [0.84, 60], [0.98, 0]]),
];
const phase = (t, forward, sideways, turn) => (t < 0.32 ? forward : t < 0.66 ? sideways : turn);

const hWheels = [
  {x: -72, y: -58, a: -90, side: -20},
  {x: 72, y: -58, a: -90, side: 20},
  {x: -72, y: 58, a: -90, side: -20},
  {x: 72, y: 58, a: -90, side: 20},
  {x: 0, y: 0, a: 0, side: 20},
];

export const HDrive = diagram({
  title: 'H-drive, top view',
  description: 'Four omni wheels point forward and a fifth wheel in the middle points sideways. The corner wheels drive and turn the robot; the center wheel slides it left and right.',
  duration: 10,
  still: 0.4,
  draw: (t) => (
    <>
      {robot(t, hWheels, tour, <><Box x={-96} y={-98} w={192} h={196} fill="none" stroke={BUMPER} rx={12} /><Box x={-86} y={-88} w={172} h={176} fill="none" /></>)}
      <Label x={80} y={60} to={onRobot(t, -72, -58)}>Omni wheel</Label>
      <Label x={90} y={250} to={onRobot(t, 0, 0)}>Center wheel</Label>
      <Status>{phase(t, 'Forward: corner wheels drive', 'Sideways: center wheel drives', 'Turn: left and right sides oppose')}</Status>
    </>
  ),
});

const xWheels = [
  {x: -62, y: -62, a: -45, side: -20},
  {x: 62, y: -62, a: -135, side: 20},
  {x: 62, y: 62, a: -45, side: 20},
  {x: -62, y: 62, a: -135, side: -20},
];

export const XDrive = diagram({
  title: 'X-drive, top view',
  description: 'Four omni wheels mounted at 45 degrees across the corners. All four wheels push for every direction, and their sideways forces cancel.',
  duration: 10,
  still: 0.4,
  draw: (t) => (
    <>
      {robot(t, xWheels, tour, <Poly points={[[-50, -98], [50, -98], [98, -50], [98, 50], [50, 98], [-50, 98], [-98, 50], [-98, -50]]} fill="none" stroke={BUMPER} />)}
      <Label x={80} y={60} to={onRobot(t, -62, -62)}>Omni at 45°</Label>
      <Status>{phase(t, 'Forward: all four wheels share the work', 'Sideways: two wheels reverse', 'Turn: all wheels push the same way around')}</Status>
    </>
  ),
});

const kiwiWheels = [-90, 30, 150].map((p) => {
  const [x, y] = polar([0, 0], 74, p);
  return {x, y, a: p + 90, side: -20};
});

export const KiwiDrive = diagram({
  title: 'Kiwi drive, top view',
  description: 'Three omni wheels spaced 120 degrees apart. Mixing the three wheel speeds moves the robot in any direction.',
  duration: 10,
  still: 0.1,
  draw: (t) => (
    <>
      {robot(t, kiwiWheels, tour, <Poly points={[[-45, -104], [45, -104], [113, 14], [68, 92], [-68, 92], [-113, 14]]} fill="none" stroke={BUMPER} />)}
      <Label x={85} y={50} to={onRobot(t, 0, -74)}>Omni wheel</Label>
      <Label x={75} y={280}>Spaced 120° apart</Label>
      <Status>{phase(t, 'Forward: two rear wheels drive, front rolls free', 'Sideways: all three wheels drive', 'Turn: all wheels push the same way around')}</Status>
    </>
  ),
});

// ---- Tank tread ----

const bump = (x) => kf(x, [[240, 0], [272, 24], [345, 24], [377, 0]], true);

// Rest a rigid track of half-length 70 on the terrain: it sits on the highest line that supports its center.
function rest(cx) {
  const xs = [];
  for (let i = 0; i <= 70; i++) xs.push(cx - 70 + i * 2);
  let best = null;
  xs.forEach((a) => xs.forEach((b) => {
    if (a >= cx || b <= cx) return;
    const ha = bump(a);
    const hb = bump(b);
    const h = ha + ((hb - ha) * (cx - a)) / (b - a);
    if (!best || h > best.h + 1e-9) best = {h, slope: (hb - ha) / (b - a)};
  }));
  return best;
}

// Precomputed and smoothed so the robot rocks over the bump instead of snapping.
const treadPath = (() => {
  const raw = [];
  for (let i = 0; i <= 200; i++) raw.push(rest(-110 + i * 4.1));
  return raw.map((_, i) => {
    const near = raw.slice(Math.max(0, i - 5), i + 6);
    return {
      h: near.reduce((s, v) => s + v.h, 0) / near.length + 0.5,
      slope: near.reduce((s, v) => s + v.slope, 0) / near.length,
    };
  });
})();

export const TankTread = diagram({
  title: 'Tank tread drive, side view',
  description: 'A powered track wraps around several wheels. The long flat contact area bridges gaps and climbs over obstacles.',
  duration: 8,
  still: 0.4,
  draw(t) {
    const cx = -110 + 820 * t;
    const i = Math.min(199, Math.floor(t * 200));
    const u = t * 200 - i;
    const h = treadPath[i].h + (treadPath[i + 1].h - treadPath[i].h) * u;
    const slope = treadPath[i].slope + (treadPath[i + 1].slope - treadPath[i].slope) * u;
    const angle = (-Math.atan(slope) * 180) / Math.PI;
    const turns = Math.round(820 / (2 * Math.PI * 24)) * t;
    return (
      <>
        <Poly points={[[240, 290], [272, 266], [345, 266], [377, 290]]} />
        <Ground y={290} />
        <Group x={cx} y={290 - h} a={angle}>
          <Box x={-88} y={-104} w={176} h={52} />
          <Box x={-98} y={-88} w={196} h={26} fill={BUMPER} stroke={INK} rx={6} />
          {[-35, 0, 35].map((x) => <Wheel key={x} p={[x, -15]} r={11} a={turns * 360 * 2} driven={false} />)}
          <Belt a={[-70, -28]} b={[70, -28]} r={24} turns={turns} w={10} />
        </Group>
        <Label x={300} y={40}>Driven sprocket pulls the tread around</Label>
        <Label x={300} y={312}>Obstacle</Label>
        {cx > 50 && cx < 550 && <Label x={300} y={100} to={polar([cx, 290 - h], 52, angle - 90)}>Long tread bridges the obstacle</Label>}
      </>
    );
  },
});

// ---- Butterfly / octocanum ----

export const ButterflyDrive = diagram({
  title: 'Butterfly drive, side view',
  description: 'Each corner module carries an omni or mecanum wheel and a traction wheel on a rocking plate. A cylinder tips the plate to choose which wheel touches the floor.',
  duration: 7,
  still: 0,
  draw(t) {
    const s = kf(t, [[0, -1], [0.35, -1], [0.5, 1], [0.85, 1], [1, -1]]);
    const spin = 360 * 3 * t;
    const wheels = (x, f) => {
      const p = [x, 205];
      const lean = f * s * 13;
      return {p, lean, omni: polar(p, 62, 90 + f * 40 + lean), grip: polar(p, 62, 90 - f * 40 + lean)};
    };
    const module = (x, f) => {
      const {p, lean, omni, grip} = wheels(x, f);
      const lever = polar(p, 52, -90 + lean);
      return (
        <g>
          <Cylinder a={[x + f * 115, lever[1]]} b={lever} body={58} />
          <Poly points={[lever, omni, grip]} />
          <Wheel p={omni} r={28} a={spin} driven={s < 0} />
          <Group x={omni[0]} y={omni[1]} a={spin}>
            {[0, 60, 120, 180, 240, 300].map((k) => {
              const c = polar([0, 0], 26, k);
              return <circle key={k} cx={Math.round(c[0] * 100) / 100} cy={Math.round(c[1] * 100) / 100} r="6" fill={FRAME} stroke={INK} strokeWidth="1.5" />;
            })}
          </Group>
          <Wheel p={grip} r={28} a={spin} driven={s > 0} tread />
          <Pivot p={p} r={6} />
        </g>
      );
    };
    return (
      <>
        <Ground y={290} />
        <Box x={60} y={135} w={480} h={42} />
        {module(145, 1)}
        {module(455, -1)}
        <Label x={300} y={240} to={wheels(145, 1).grip}>Traction wheel</Label>
        <Label x={70} y={318} to={wheels(145, 1).omni}>Omni or mecanum</Label>
        <Label x={300} y={105} to={[250, 152]}>Air cylinder</Label>
        <Label x={90} y={105} to={[145, 200]}>Rocking plate</Label>
        <Status>{s < 0 ? 'Omni wheels down: nimble' : 'Traction wheels down: strong pushing'}</Status>
      </>
    );
  },
});
