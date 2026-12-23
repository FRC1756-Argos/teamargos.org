import React from 'react';
import {diagram} from './MechanismDiagram';
import {
  Bar, Belt, Box, Ground, Group, Label, Line, Pivot, Poly, Status, TurnArrow, Wheel, BUMPER, DRIVEN,
  DRIVEN_EDGE, FRAME, FRAME_FILL, INK, deg, dist, joint, kf, polar,
} from './parts';

// Robot seen from the side: top edge at y, centered on x.
const Robot = ({x, y, w = 190}) => (
  <Group x={x} y={y}>
    <Wheel p={[-w / 2 + 35, 58]} r={17} driven={false} />
    <Wheel p={[w / 2 - 35, 58]} r={17} driven={false} />
    <Box x={-w / 2 + 8} y={0} w={w - 16} h={48} />
    <Box x={-w / 2} y={22} w={w} h={26} fill={BUMPER} stroke={INK} rx={6} />
  </Group>
);
const FLOOR = 225; // Robot top when its wheels are on the ground at y = 300.

const Hook = ({x, y}) => (
  <>
    <Line points={[[x, y + 30], [x, y - 4], [x + 6, y - 14], [x + 20, y - 15], [x + 28, y - 6], [x + 28, y + 6]]} color={DRIVEN_EDGE} w={11} />
    <Line points={[[x, y + 30], [x, y - 4], [x + 6, y - 14], [x + 20, y - 15], [x + 28, y - 6], [x + 28, y + 6]]} color={DRIVEN} w={7} />
  </>
);
const BarEnd = ({p}) => <circle cx={p[0]} cy={p[1]} r="8" fill={FRAME} stroke={INK} strokeWidth="2.5" />;

export const TelescopingWinch = diagram({
  title: 'Telescoping climber with winch',
  description: 'Springs extend nested tubes to put a hook over the bar. A winch then reels in a rope, pulling the tubes together and the robot up.',
  duration: 9,
  still: 0.5,
  draw(t) {
    const bar = [324, 62];
    const ext = kf(t, [[0, 78], [0.16, 190], [0.26, 190], [0.32, 163], [0.52, 75], [0.66, 75], [0.82, 163], [0.86, 190], [0.92, 190], [1, 78]]);
    const x = kf(t, [[0, 240], [0.16, 240], [0.26, 310], [0.86, 310], [0.92, 240], [1, 240]]);
    // The hook rests on the bar once it is lowered; pulling in more rope lifts the robot instead.
    const on = t > 0.26 && t < 0.86;
    const top = on ? Math.min(FLOOR, bar[1] + ext) : FLOOR;
    const hook = top - ext;
    const base = top + 38;
    const span = base - 66 - (hook + 20);
    return (
      <>
        <Ground />
        <Robot x={x + 30} y={top} />
        <Bar a={[x, hook + 22]} b={[x, hook + 85]} w={9} />
        <Bar a={[x, base - 66 - span * 0.45]} b={[x, base - 66 - span * 0.45 + 60]} w={14} />
        <Bar a={[x, base - 68]} b={[x, base]} w={20} />
        <Line points={[[x, hook + 28], [x + 14, hook + 28], [x + 14, base - 10], [x + 48, base - 14]]} color={INK} w={2.5} />
        <Wheel p={[x + 58, base - 14]} r={14} a={ext * 4} />
        <Hook x={x} y={hook} />
        <BarEnd p={bar} />
        <Label x={440} y={50} to={[bar[0] + 8, bar[1]]}>Bar</Label>
        <Label x={130} y={130} to={[x - 5, (hook + base) / 2 - 10]}>Nested tubes</Label>
        <Label x={525} y={190} to={[x + 58, base - 14]}>Winch drum</Label>
        <Label x={440} y={120} to={[x + 14, hook + 50]}>Rope</Label>
        <Status>{t < 0.16 ? 'Springs extend the tubes' : t < 0.32 ? 'Drive in and lower the hook' : t < 0.53 ? 'Winch reels in: robot rises' : t < 0.66 ? 'Hanging' : 'Lower and unhook'}</Status>
      </>
    );
  },
});

export const ElevatorClimber = diagram({
  title: 'Elevator climber, front view',
  description: 'The elevator raises a stage with hooks above the bar. Driving the elevator back down pulls the whole robot up.',
  duration: 9,
  still: 0.5,
  draw(t) {
    const bar = 72;
    const ext = kf(t, [[0, 95], [0.2, 185], [0.27, 185], [0.32, 153], [0.55, 95], [0.68, 95], [0.84, 153], [0.89, 185], [1, 95]]);
    const top = t > 0.27 && t < 0.89 ? Math.min(FLOOR, bar + ext) : FLOOR;
    const hook = top - ext;
    return (
      <>
        <Ground />
        <Bar a={[40, bar]} b={[560, bar]} w={16} />
        <Wheel p={[225, top + 58]} r={17} driven={false} />
        <Wheel p={[375, top + 58]} r={17} driven={false} />
        <Bar a={[238, top + 30]} b={[238, top - 62]} w={16} />
        <Bar a={[362, top + 30]} b={[362, top - 62]} w={16} />
        <Bar a={[238, top - 58]} b={[362, top - 58]} w={12} />
        <Belt a={[300, top + 8]} b={[300, top - 52]} r={9} turns={-ext / (2 * Math.PI * 9)} />
        {[256, 344].map((x) => (
          <g key={x}>
            <Bar a={[x, hook + 12]} b={[x, hook + 92]} w={12} driven />
            <Line points={[[x, hook + 18], [x, hook - 6]]} color={DRIVEN_EDGE} w={18} />
            <Line points={[[x, hook + 18], [x, hook - 6]]} color={DRIVEN} w={13} />
          </g>
        ))}
        <Bar a={[256, hook + 86]} b={[344, hook + 86]} w={12} driven />
        <Box x={190} y={top} w={220} h={48} />
        <Box x={180} y={top + 22} w={240} h={26} fill={BUMPER} stroke={INK} rx={6} />
        <Label x={510} y={45}>Climbing bar</Label>
        <Label x={130} y={130} to={[256, hook + 40]}>Hooks on moving stage</Label>
        <Label x={490} y={170} to={[362, top - 30]}>Fixed elevator rails</Label>
        <Label x={95} y={215} to={[291, top - 25]}>Drive chain</Label>
        <Status>{t < 0.24 ? 'Elevator raises the hooks' : t < 0.32 ? 'Hooks settle on the bar' : t < 0.56 ? 'Elevator drives down: robot rises' : t < 0.68 ? 'Hanging' : 'Lower and unhook'}</Status>
      </>
    );
  },
});

export const HookArmClimber = diagram({
  title: 'Rotating hook arm climber',
  description: 'A strong arm swings its hook onto the bar and keeps turning. With the hook held by the bar, the turning arm lifts the robot.',
  duration: 9,
  still: 0.5,
  draw(t) {
    const bar = [250, 92];
    const L = 160;
    const touch = 55;
    // Angle of the arm measured at the hook. Past the touch point the bar holds the hook and the robot moves.
    const a = kf(t, [[0, 150], [0.24, touch], [0.3, touch], [0.55, 14], [0.68, 14], [0.8, touch], [0.84, touch], [1, 150]]);
    const free = polar([bar[0], bar[1]], L, touch);
    const pivot = a > touch ? free : polar(bar, L, a);
    const hook = a > touch ? polar(pivot, L, a + 180) : bar;
    const body = [pivot[0] - 62, pivot[1] + 8];
    return (
      <>
        <Ground />
        <Robot x={body[0]} y={body[1]} w={200} />
        <Bar a={[pivot[0], body[1] + 20]} b={pivot} w={18} />
        <Bar a={pivot} b={hook} w={15} driven />
        <BarEnd p={bar} />
        <Group x={hook[0]} y={hook[1]} a={a}>
          <Line points={[[14, -4], [0, -14], [-14, -6], [-14, 8]]} color={DRIVEN_EDGE} w={9} />
          <Line points={[[14, -4], [0, -14], [-14, -6], [-14, 8]]} color={DRIVEN} w={5} />
        </Group>
        <Wheel p={pivot} r={16} a={a} />
        <Label x={130} y={60} to={[bar[0] - 8, bar[1]]}>Bar</Label>
        <Label x={510} y={Math.min(280, pivot[1] - 45)} to={pivot}>Geared motor</Label>
        <Label x={400} y={45} to={[(pivot[0] + hook[0]) / 2, (pivot[1] + hook[1]) / 2]}>Rotating arm</Label>
        <Status>{t < 0.24 ? 'Arm swings the hook to the bar' : t < 0.55 ? 'Arm keeps turning: robot rises' : t < 0.68 ? 'Hanging' : 'Lower and let go'}</Status>
      </>
    );
  },
});

export const RollerGripClimber = diagram({
  title: 'Roller grip climber',
  description: 'Grippy rollers squeeze a pole or hanging cage from both sides, then turn to drive the robot up it.',
  duration: 8,
  still: 0.5,
  draw(t) {
    const grip = kf(t, [[0, 0], [0.16, 1], [0.86, 1], [1, 0]]);
    const up = kf(t, [[0, 0], [0.2, 0], [0.55, 100], [0.66, 100], [0.84, 0], [1, 0]]);
    const top = FLOOR - up;
    const gap = 13 + 24 + (1 - grip) * 26;
    const turn = (up / 24) * 57.3;
    const climbing = t > 0.2 && t < 0.55;
    return (
      <>
        <Ground />
        <Bar a={[200, 14]} b={[400, 14]} w={14} />
        <rect x="287" y="14" width="26" height="258" fill={FRAME_FILL} stroke={FRAME} strokeWidth="2.5" />
        {[60, 110, 160, 210].map((y) => <line key={y} x1="288" x2="312" y1={y} y2={y - 14} stroke={FRAME} strokeWidth="2" />)}
        {[-1, 1].map((s) => (
          <g key={s}>
            <Wheel p={[300 + s * 100, top + 58]} r={17} driven={false} />
            <Box x={s < 0 ? 165 : 330} y={top} w={105} h={48} />
            <Box x={s < 0 ? 155 : 330} y={top + 22} w={115} h={26} fill={BUMPER} stroke={INK} rx={6} />
            <Bar a={[300 + s * 72, top + 6]} b={[300 + s * gap, top - 72]} w={14} />
            <Bar a={[300 + s * 72, top + 6]} b={[300 + s * gap, top - 14]} w={14} />
            {[-72, -14].map((y) => <Wheel key={y} p={[300 + s * gap, top + y]} r={24} a={-s * turn} tread />)}
            {climbing && <TurnArrow p={[300 + s * gap, top - 72]} r={34} cw={s < 0} from={s < 0 ? 190 : 350} />}
          </g>
        ))}
        <Label x={450} y={50} to={[313, 50]}>Pole or cage</Label>
        <Label x={120} y={125} to={[300 - gap - 10, top - 72]}>Grippy rollers</Label>
        <Label x={525} y={150} to={[300 + (72 + gap) / 2, top - 33]}>Squeezing arms</Label>
        <Status>{t < 0.18 ? 'Arms close on the pole' : climbing ? 'Rollers drive the robot up' : t < 0.66 ? 'Brake holds the robot' : t < 0.86 ? 'Drive back down' : 'Arms open'}</Status>
      </>
    );
  },
});

export const LiftingLegs = diagram({
  title: 'Lifting legs climber',
  description: 'Front and rear legs push down to raise the robot level with a platform. The front legs lift once the robot reaches it, then the rear legs follow.',
  duration: 10,
  still: 0.4,
  draw(t) {
    const step = 66;
    const lift = kf(t, [[0, 0], [0.12, 0], [0.3, step + 6], [0.44, step + 6], [0.5, step], [1, step]]);
    const x = kf(t, [[0, 150], [0.1, 215], [0.32, 215], [0.44, 298], [0.56, 298], [0.7, 418], [0.82, 418], [0.9, 450], [1, 450]]);
    const top = FLOOR - lift;
    const front = kf(t, [[0, 0], [0.12, 0], [0.3, step + 6], [0.44, step + 6], [0.5, step], [0.56, 0], [1, 0]]);
    const rear = kf(t, [[0, 0], [0.12, 0], [0.3, step + 6], [0.44, step + 6], [0.5, step], [0.72, step], [0.8, 0], [1, 0]]);
    const leg = (dx, out) => (
      <g>
        <Bar a={[x + dx, top - 45]} b={[x + dx, top + 52 + out]} w={11} driven />
        <Wheel p={[x + dx, top + 64 + out]} r={11} a={x * 5} />
        <Box x={x + dx - 13} y={top - 24} w={26} h={56} />
      </g>
    );
    return (
      <>
        <Ground />
        <Box x={345} y={300 - step} w={260} h={step + 4} />
        <Group opacity={kf(t, [[0, 0], [0.05, 1], [0.94, 1], [1, 0]])}>
          <Robot x={x} y={top} w={200} />
          {leg(-92, rear)}
          {leg(32, front)}
          <Label x={90} y={100} to={[x - 92, top - 38]}>Rear legs</Label>
          <Label x={330} y={80} to={[x + 32, top - 40]}>Front legs</Label>
        </Group>
        <Label x={500} y={290}>Platform</Label>
        <Status>{t < 0.12 ? 'Drive up to the platform' : t < 0.32 ? 'All legs push down' : t < 0.45 ? 'Roll the front onto the platform' : t < 0.57 ? 'Lift the front legs' : t < 0.71 ? 'Roll the rest on' : 'Lift the rear legs'}</Status>
      </>
    );
  },
});

// Ratchet: 12 teeth, each a gentle ramp then a sharp drop.
const TEETH = 12;
const STEP = 360 / TEETH;
const toothRadius = (a) => 74 + 16 * ((((a % STEP) + STEP) % STEP) / STEP);
const ratchetShape = Array.from({length: TEETH}, (_, i) => [polar([0, 0], 74, i * STEP), polar([0, 0], 90, (i + 1) * STEP - 0.01)]).flat();
const HUB = [240, 122];
const HINGE = [392, 52];
const PAWL = dist(HINGE, polar(HUB, 79, -60));

// Rigid pawl swinging on its hinge, with its tip riding on the tooth below it.
function pawlTip(turn, lifted) {
  let a = -60;
  let tip;
  for (let i = 0; i < 4; i++) {
    const r = Math.max(toothRadius(a - turn), 74 + lifted * 34) + 5;
    tip = joint(HUB, r, HINGE, PAWL, -1);
    a = deg(Math.atan2(tip[1] - HUB[1], tip[0] - HUB[0]));
  }
  return tip;
}

export const RatchetPawl = diagram({
  title: 'Ratchet and pawl',
  description: 'A spring-loaded pawl drops behind each tooth of the ratchet wheel. The drum can turn to lift the robot but cannot turn back when the motor stops.',
  duration: 9,
  still: 0.5,
  draw(t) {
    const turn = -1 - kf(t, [[0, 0], [0.42, 125], [0.45, 120], [0.68, 120], [0.72, 125], [0.95, 0], [1, 0]], true);
    const freeing = kf(t, [[0, 0], [0.69, 0], [0.72, 1], [0.95, 1], [0.99, 0], [1, 0]]);
    const c = HUB;
    const hinge = HINGE;
    const tip = pawlTip(turn, freeing);
    const drum = 26;
    const load = 278 + (turn / 57.3) * drum;
    return (
      <>
        <Group x={c[0]} y={c[1]} a={turn}>
          <Poly points={ratchetShape} fill={DRIVEN} stroke={DRIVEN_EDGE} />
          <circle r={drum} fill={FRAME_FILL} stroke={FRAME} strokeWidth="3" />
          <Line points={[[0, 0], [21, 0]]} color={INK} w={3} />
        </Group>
        <Line points={[[c[0] + drum, c[1]], [c[0] + drum, load]]} color={INK} w={3} />
        <Box x={c[0] + drum - 30} y={load} w={60} h={30} fill={BUMPER} stroke={INK} />
        <Bar a={hinge} b={tip} w={13} />
        <Line points={[[448, 28], [434, 42], [424, 32], [412, 50], [400, 42]]} color={FRAME} w={3} />
        <Pivot p={hinge} r={7} />
        <Pivot p={c} r={6} />
        <Label x={480} y={130} to={[(hinge[0] + tip[0]) / 2, (hinge[1] + tip[1]) / 2]}>Pawl</Label>
        <Label x={510} y={32} to={[448, 28]}>Spring</Label>
        <Label x={90} y={185} to={[c[0] - 66, c[1] + 25]}>Ratchet wheel</Label>
        <Label x={75} y={80} to={[c[0] - 18, c[1] - 10]}>Winch drum</Label>
        <Label x={390} y={load + 20} to={[c[0] + drum + 30, load + 15]}>Load</Label>
        <Status>{t < 0.42 ? 'Winding up: pawl clicks over each tooth' : t < 0.69 ? 'Motor off: pawl blocks the wheel' : 'Pawl pulled clear to lower the load'}</Status>
      </>
    );
  },
});
