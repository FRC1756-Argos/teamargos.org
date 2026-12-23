import React from 'react';
import {diagram} from './MechanismDiagram';
import {
  Arrow, Bar, Belt, Box, Cylinder, Gear, Ground, Group, Label, Line, Pivot, Poly, Status, Wheel, DRIVEN,
  DRIVEN_EDGE, FRAME, INK, PIECE, PIECE_EDGE, kf, polar, rad,
} from './parts';

const upDown = [[0, 0], [0.42, 1], [0.55, 1], [0.95, 0], [1, 0]];
const Cube = ({x, y, s = 30}) => <Box x={x - s / 2} y={y - s / 2} w={s} h={s} fill={PIECE} stroke={PIECE_EDGE} />;

export const ScissorLift = diagram({
  title: 'Scissor lift',
  description: 'Crossed bars joined in an X pattern. An actuator pulls the sliding bottom ends toward the fixed ends, and the stack of X shapes grows taller.',
  still: 0.3,
  draw(t) {
    const L = 118;
    const angle = kf(t, upDown) * 29 + 13;
    const w = L * Math.cos(rad(angle));
    const h = L * Math.sin(rad(angle));
    const x = 240;
    const y = 292;
    const top = y - 3 * h;
    return (
      <>
        <Ground y={304} />
        <Box x={225} y={294} w={260} h={10} />
        <Cylinder a={[475, y]} b={[x + w, y]} body={76} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Bar a={[x, y - i * h]} b={[x + w, y - (i + 1) * h]} />
            <Bar a={[x + w, y - i * h]} b={[x, y - (i + 1) * h]} />
            <Pivot p={[x + w / 2, y - (i + 0.5) * h]} />
          </g>
        ))}
        {[0, 1, 2, 3].map((i) => (
          <g key={i}><Pivot p={[x, y - i * h]} /><Pivot p={[x + w, y - i * h]} /></g>
        ))}
        <Box x={228} y={top - 16} w={140} h={10} />
        <Cube x={298} y={top - 31} />
        <Label x={190} y={top + 6} anchor="end" to={[230, top - 11]}>Platform</Label>
        <Label x={480} y={170} to={[x + w * 0.75, y - 1.75 * h]}>Crossed bars</Label>
        <Label x={190} y={285} anchor="end" to={[x, y]}>Fixed pivot</Label>
        <Label x={440} y={220} to={[x + w, y]}>Sliding end</Label>
        <Label x={530} y={262} to={[450, y]}>Actuator</Label>
      </>
    );
  },
});

export const DoubleReverseFourBar = diagram({
  title: 'Double reverse 4 bar',
  description: 'Two four bar linkages stacked so the lower one swings back while the upper one swings forward. Gears on the middle link keep them matched, so the end effector travels straight up.',
  still: 0.25,
  draw(t) {
    const L = 100;
    const angle = kf(t, upDown) * 60 - 15;
    const base = [290, 275];
    const up = ([x, y], d) => [x, y - d];
    const m = polar(base, L, -angle);
    const e = polar(up(m, 70), L, 180 + angle);
    return (
      <>
        <Ground y={308} />
        <Box x={210} y={284} w={170} h={20} />
        <Bar a={[290, 290]} b={up(base, 34)} w={16} />
        <Bar a={base} b={m} />
        <Bar a={up(base, 30)} b={up(m, 30)} driven />
        <Bar a={up(m, 70)} b={e} driven />
        <Bar a={up(m, 100)} b={up(e, 30)} />
        <Bar a={m} b={up(m, 100)} w={14} />
        <Gear p={up(m, 30)} r={20} a={-angle} teeth={14} />
        <Gear p={up(m, 70)} r={20} a={angle + 360 / 28} teeth={14} />
        <Bar a={e} b={up(e, 30)} w={14} />
        <Bar a={up(e, 15)} b={[e[0] - 55, e[1] - 15]} w={8} />
        <Cube x={e[0] - 72} y={e[1] - 15} s={34} />
        {[base, up(base, 30), m, up(m, 100), e, up(e, 30)].map((p, i) => <Pivot key={i} p={p} />)}
        <Arrow a={[150, 250]} b={[150, 90]} />
        <Label x={95} y={175}>Straight lift</Label>
        <Label x={505} y={280} to={polar(base, 60, -angle)}>Lower 4 bar</Label>
        <Label x={500} y={m[1] - 45} to={[m[0] + 20, m[1] - 50]}>Matching gears</Label>
        <Label x={500} y={Math.max(24, m[1] - 110)} to={[m[0] - 25, m[1] - 100 - 25 * Math.tan(rad(angle))]}>Upper 4 bar</Label>
      </>
    );
  },
});

export const SixBar = diagram({
  title: '6 bar linkage',
  description: 'A four bar linkage whose upper arm continues past the middle link to carry a second parallelogram. The end effector reaches farther and stays level.',
  still: 0.25,
  draw(t) {
    const L = 115;
    const a = -(kf(t, upDown) * 63 - 20);
    const A = [150, 262];
    const B = [150, 222];
    const m1 = polar(A, L, a);
    const m2 = polar(B, L, a);
    const m3 = [m2[0], m2[1] - 40];
    const e1 = polar(m2, L, a);
    const e2 = polar(m3, L, a);
    return (
      <>
        <Ground y={308} />
        <Box x={80} y={280} w={150} h={22} />
        <Bar a={[150, 288]} b={[150, 216]} w={16} />
        <Bar a={A} b={m1} />
        <Bar a={B} b={e1} driven />
        <Bar a={m3} b={e2} />
        <Bar a={m1} b={m3} w={14} />
        <Bar a={e1} b={e2} w={14} />
        <Bar a={[e1[0], e1[1] - 20]} b={[e1[0] + 40, e1[1] - 20]} w={8} />
        <Cube x={e1[0] + 58} y={e1[1] - 20} s={34} />
        {[A, B, m1, m2, m3, e1, e2].map((p, i) => <Pivot key={i} p={p} />)}
        <Label x={70} y={190} to={B}>Tower</Label>
        <Label x={150} y={120} to={m3}>Middle link</Label>
        <Label x={330} y={328} to={polar(B, L * 0.6, a)}>Long driven arm</Label>
        <Label x={510} y={Math.max(24, e1[1] - 62)} to={[e1[0], e1[1] - 32]}>End stays level</Label>
      </>
    );
  },
});

export const LeadScrew = diagram({
  title: 'Lead screw',
  description: 'A motor turns a threaded rod. The nut cannot spin, so it travels along the rod and carries the load.',
  duration: 7,
  still: 0.3,
  draw(t) {
    const y = 240 - kf(t, upDown) * 150;
    const pitch = 12;
    const threads = [];
    for (let s = 52 + (((y - 52) % pitch) + pitch) % pitch; s < 268; s += pitch) threads.push(s);
    const dir = kf(t + 0.005, upDown) - kf(t - 0.005, upDown);
    return (
      <>
        <Ground y={308} />
        <Box x={215} y={272} w={170} h={14} />
        <Box x={215} y={34} w={170} h={14} />
        <Box x={278} y={284} w={44} h={22} fill={DRIVEN} stroke={DRIVEN_EDGE} />
        <Bar a={[232, 50]} b={[232, 270]} />
        <Bar a={[368, 50]} b={[368, 270]} />
        <rect x="290" y="48" width="20" height="224" fill={DRIVEN} stroke={DRIVEN_EDGE} strokeWidth="2" />
        {threads.map((s, i) => <line key={i} x1="289" x2="311" y1={s + 3} y2={s - 3} stroke={INK} strokeWidth="2.5" />)}
        <Box x={218} y={y - 9} w={164} h={18} />
        <Box x={280} y={y - 15} w={40} h={30} fill={FRAME} stroke={INK} />
        <Bar a={[382, y]} b={[418, y]} w={10} />
        <Cube x={437} y={y} s={36} />
        <Label x={130} y={120} to={[290, 130]}>Threaded screw</Label>
        <Label x={120} y={190} to={[232, 200]}>Guide rail</Label>
        <Label x={510} y={y - 36} to={[320, y - 8]}>Nut and carriage</Label>
        <Label x={440} y={300} to={[322, 295]}>Motor</Label>
        <Status>{Math.abs(dir) > 0.0005 ? (dir > 0 ? 'Screw turns: nut climbs' : 'Screw reverses: nut lowers') : 'Motor off: most lead screws hold'}</Status>
      </>
    );
  },
});

export const ElevatorArm = diagram({
  title: 'Elevator with arm',
  description: 'An elevator raises a carriage. An arm pivoting on the carriage swings the game piece out past the frame.',
  duration: 8,
  still: 0.45,
  draw(t) {
    const h = kf(t, [[0, 0], [0.28, 1], [0.7, 1], [0.95, 0], [1, 0]]);
    const a = kf(t, [[0, 35], [0.22, 35], [0.45, -25], [0.55, -25], [0.75, 35], [1, 35]]);
    const y = 205 - h * 115;
    const p = [262, y];
    const tip = polar(p, 105, a);
    return (
      <>
        <Ground y={308} />
        <Box x={140} y={278} w={180} h={24} />
        <Bar a={[200, 278]} b={[200, 30]} w={14} />
        <Bar a={[262, 278]} b={[262, 30]} w={14} />
        <Belt a={[231, 262]} b={[231, 42]} r={9} turns={-(h * 115) / (2 * Math.PI * 9)} />
        <Box x={190} y={y - 20} w={84} h={40} />
        <Box x={233} y={y - 8} w={14} h={16} fill={INK} stroke={INK} />
        <Bar a={p} b={tip} w={14} driven />
        <Pivot p={p} r={7} />
        <Group x={tip[0]} y={tip[1]} a={a}><Cube x={20} y={0} s={36} /></Group>
        <Label x={105} y={y} to={[190, y]}>Carriage</Label>
        <Label x={95} y={245} to={[222, 240]}>Lift chain</Label>
        <Label x={470} y={215} to={polar(p, 60, a)}>Arm</Label>
        <Label x={100} y={35} to={[200, 50]}>Elevator rails</Label>
        <Status>{t < 0.24 ? 'Elevator raises the carriage' : t < 0.56 ? 'Arm swings out to score' : 'Return to stow'}</Status>
      </>
    );
  },
});

const wristArm = (t) => -kf(t, [[0, 0], [0.35, 55], [0.75, 55], [0.95, 0], [1, 0]]) + 15;

export const Wrist = diagram({
  title: 'Wrist',
  description: 'A powered joint at the end of an arm. It turns against the arm to keep the game piece level, then tilts to score.',
  duration: 8,
  still: 0.3,
  draw(t) {
    const a = wristArm(t);
    const level = kf(t, [[0, 0], [0.42, 0], [0.52, 70], [0.6, 70], [0.72, 0], [1, 0]]);
    const p = [170, 210];
    const w = polar(p, 190, a);
    return (
      <>
        <Ground y={308} />
        <Box x={80} y={276} w={180} h={26} />
        <Bar a={[170, 280]} b={p} w={18} />
        <Bar a={p} b={w} w={16} />
        <Pivot p={p} r={8} />
        <Group x={w[0]} y={w[1]} a={level}>
          <Line points={[[62, -26], [18, -26], [0, 0], [18, 26], [62, 26]]} color={DRIVEN_EDGE} w={11} />
          <Line points={[[62, -26], [18, -26], [0, 0], [18, 26], [62, 26]]} color={DRIVEN} w={7} />
          <Cube x={50} y={0} s={40} />
        </Group>
        <Wheel p={w} r={14} a={level} />
        <Label x={75} y={190} to={p}>Shoulder</Label>
        <Label x={200} y={110} to={polar(p, 90, a)}>Arm</Label>
        <Label x={w[0]} y={Math.max(24, w[1] - 62)} to={w}>Powered wrist</Label>
        <Status>{t < 0.4 ? 'Wrist keeps the piece level' : t < 0.62 ? 'Wrist tilts to score' : 'Return to level'}</Status>
      </>
    );
  },
});

// Teeth of a bevel gear seen edge-on: lines that sweep across the visible half as the gear turns.
const teethAt = (angle) => {
  const out = [];
  for (let i = 0; i < 16; i++) {
    const a = rad(i * 22.5 + angle);
    if (Math.cos(a) > 0.05) out.push(Math.sin(a));
  }
  return out;
};

export const DifferentialWrist = diagram({
  title: 'Differential wrist',
  description: 'Two motor-driven bevel gears mesh with one output gear. Turning both the same way pitches the wrist. Turning them opposite ways rolls it.',
  duration: 9,
  still: 0.2,
  draw(t) {
    const pitch = kf(t, [[0, 0], [0.18, 58], [0.25, 58], [0.45, 0], [1, 0]]);
    const roll = kf(t, [[0, 0], [0.52, 0], [0.72, 90], [0.78, 90], [0.97, 0], [1, 0]]);
    const pitching = t < 0.48;
    const left = pitch + roll;
    const right = pitch - roll;
    const k = Math.cos(rad(pitch));
    const g = Math.max(0.16, Math.cos(rad(roll)));
    const cy = 120;
    const dirL = kf(t + 0.005, [[0, 0], [0.18, 1], [0.25, 1], [0.45, 0], [0.52, 0], [0.72, 1], [0.78, 1], [0.97, 0], [1, 0]]) - kf(t - 0.005, [[0, 0], [0.18, 1], [0.25, 1], [0.45, 0], [0.52, 0], [0.72, 1], [0.78, 1], [0.97, 0], [1, 0]]);
    const moving = Math.abs(dirL) > 0.001;
    const downL = dirL > 0;
    const downR = pitching ? downL : !downL;
    const side = (s, angle) => (
      <g>
        <Poly points={[[300 + s * 52, cy - 50], [300 + s * 52, cy + 50], [300 + s * 24, cy + 24], [300 + s * 24, cy - 24]]} fill={DRIVEN} stroke={DRIVEN_EDGE} />
        {teethAt(angle).map((v, i) => <line key={i} x1={300 + s * 52} x2={300 + s * 24} y1={cy + 50 * v} y2={cy + 24 * v} stroke={DRIVEN_EDGE} strokeWidth="2" />)}
        <Bar a={[300 + s * 56, cy]} b={[300 + s * 128, cy]} w={12} />
        <Box x={s > 0 ? 428 : 116} y={cy - 24} w={56} h={48} fill={DRIVEN} stroke={DRIVEN_EDGE} />
      </g>
    );
    const y1 = cy + 24 * k;
    const y2 = cy + 52 * k;
    return (
      <>
        <Bar a={[300, cy]} b={[300, cy + 118 * k]} w={12} />
        <Poly points={[[250, y2], [350, y2], [324, y1], [276, y1]]} />
        {teethAt(roll).map((v, i) => <line key={i} x1={300 + 50 * v} x2={300 + 24 * v} y1={y2} y2={y1} stroke={FRAME} strokeWidth="2" />)}
        {side(-1, left)}
        {side(1, right)}
        <Line points={[[300 - 44 * g, cy + 176 * k], [300 - 44 * g, cy + 118 * k], [300 + 44 * g, cy + 118 * k], [300 + 44 * g, cy + 176 * k]]} color={FRAME} w={11} />
        <Box x={300 - 34 * g} y={cy + 130 * k} w={68 * g} h={46 * k} fill={PIECE} stroke={PIECE_EDGE} />
        {moving && <Arrow a={[205, cy + (downL ? -34 : 34)]} b={[205, cy + (downL ? 34 : -34)]} />}
        {moving && <Arrow a={[395, cy + (downR ? -34 : 34)]} b={[395, cy + (downR ? 34 : -34)]} />}
        <Label x={144} y={80}>Motor 1</Label>
        <Label x={456} y={80}>Motor 2</Label>
        <Label x={300} y={40} to={[268, 92]}>Input bevel gears</Label>
        <Label x={480} y={215} to={[336, y2 - 8]}>Output bevel gear</Label>
        <Label x={130} y={250} to={[300 - 44 * g, cy + 140 * k]}>Gripper</Label>
        <Status>{pitching ? 'Same direction: wrist pitches' : 'Opposite directions: wrist rolls'}</Status>
      </>
    );
  },
});
