import React from 'react';
import {diagram} from './MechanismDiagram';
import {
  Arrow, Ball, Bar, Belt, Box, Bumper, Gear, Ground, Group, Label, Line, Pivot, Poly, Status, TurnArrow,
  Wheel, DRIVEN, DRIVEN_EDGE, FRAME, INK, PIECE, PIECE_EDGE, kf, kf2, polar,
} from './parts';

// Shared robot for the over-the-bumper intakes: bumper on the right edge, conveyor behind it.
const TURN = 2 * Math.PI * 16;
const Robot = ({t}) => (
  <>
    <Ground />
    <Box x={50} y={262} w={150} h={22} />
    <Wheel p={[85, 280]} r={20} driven={false} />
    <Bumper x={200} y={240} />
    <Belt a={[72, 246]} b={[190, 246]} r={10} turns={-6 * t} />
  </>
);

// Ball rolls to the roller at (300, 236), wraps under and around it, clears the bumper and rides the conveyor.
const ballPath = (t) => {
  if (t < 0.38) return [kf(t, [[0.05, 560], [0.38, 300]], true), 274];
  if (t < 0.56) return polar([300, 236], 38, kf(t, [[0.38, 90], [0.56, 218]], true));
  return kf2(t, [[0.56, 270.05, 212.6], [0.63, 232, 210], [0.82, 100, 210]]);
};
const ballFade = (t) => kf(t, [[0.03, 0], [0.1, 1], [0.78, 1], [0.86, 0]]);
const deploy = (t) => kf(t, [[0, 0], [0.18, 1], [0.7, 1], [0.92, 0], [1, 0]]);
const otbStatus = (t) => (t < 0.2 ? 'Deploy over the bumper' : t < 0.7 ? 'Roller pulls the piece up and over' : 'Stow inside the frame');
const rollerSpin = (t) => 360 * 6 * t;
const GameBall = ({t}) => <Ball p={ballPath(t)} r={26} a={-t * 900} opacity={ballFade(t)} />;

export const PivotIntake = diagram({
  title: 'Pivoting over-the-bumper intake',
  description: 'An arm swings a spinning roller down over the bumper. The roller drags the game piece against the bumper, up, and into the robot.',
  duration: 7,
  still: 0.36,
  draw(t) {
    const p = [180, 178];
    const a = -90 + deploy(t) * 115.8;
    const r = polar(p, 133, a);
    return (
      <>
        <Robot t={t} />
        <Bar a={[180, 262]} b={p} w={14} />
        <GameBall t={t} />
        <Bar a={p} b={r} w={10} driven />
        <Wheel p={r} r={16} a={rollerSpin(t)} />
        <Pivot p={p} r={8} />
        <Label x={95} y={150} to={p}>Powered pivot</Label>
        <Label x={410} y={150} to={r}>Spinning roller</Label>
        <Label x={218} y={320} to={[218, 270]}>Bumper</Label>
        <Label x={70} y={215} to={[95, 236]}>Conveyor</Label>
        <Group x={150}><Status>{otbStatus(t)}</Status></Group>
      </>
    );
  },
});

export const FourBarIntake = diagram({
  title: 'Four bar over-the-bumper intake',
  description: 'Two parallel links carry the roller over the bumper on a curved path while keeping the roller plate at the same angle.',
  duration: 7,
  still: 0.36,
  draw(t) {
    const a = -105 + deploy(t) * 130;
    const A = [140, 165];
    const B = [176, 180];
    const a2 = polar(A, 120, a);
    const b2 = polar(B, 120, a);
    const r = [a2[0] + 51.2, a2[1] + 20.3];
    return (
      <>
        <Robot t={t} />
        <Bar a={[140, 262]} b={A} w={12} />
        <Bar a={[176, 262]} b={B} w={12} />
        <GameBall t={t} />
        <Bar a={A} b={a2} driven />
        <Bar a={B} b={b2} />
        <Poly points={[[a2[0] - 4, a2[1] - 8], b2, r, [a2[0] + 40, a2[1] - 2]]} />
        <Wheel p={r} r={16} a={rollerSpin(t)} />
        {[A, B, a2, b2].map((q, i) => <Pivot key={i} p={q} />)}
        <Label x={60} y={130} to={A}>Driven link</Label>
        <Label x={420} y={60} to={polar(B, 65, a)}>Follower link</Label>
        <Label x={430} y={150} to={r}>Roller plate keeps its angle</Label>
        <Group x={150}><Status>{otbStatus(t)}</Status></Group>
      </>
    );
  },
});

export const LinearIntake = diagram({
  title: 'Linear extending intake',
  description: 'A pinion gear drives a rack that slides the whole roller assembly out over the bumper in a straight line, then pulls it back in.',
  duration: 7,
  still: 0.36,
  draw(t) {
    const slope = 20;
    const out = deploy(t) * 128;
    const r = polar([300, 236], 128 - out, 180 + slope);
    const tail = polar(r, 165, 180 + slope);
    const gear = polar(polar([300, 236], 185, 180 + slope), 21, slope + 90);
    return (
      <>
        <Robot t={t} />
        <Bar a={[60, 262]} b={[60, 150]} w={12} />
        <Bar a={[168, 262]} b={[168, 200]} w={12} />
        <Bar a={polar([300, 236], 262, 180 + slope)} b={polar([300, 236], 128, 180 + slope)} w={24} />
        <GameBall t={t} />
        <Bar a={tail} b={r} w={10} driven />
        <Wheel p={r} r={16} a={rollerSpin(t)} />
        <Gear p={gear} r={16} a={slope + (out / 16) * 57.3} teeth={12} />
        <Label x={60} y={95} to={polar([300, 236], 240, 180 + slope)}>Fixed slide</Label>
        <Label x={340} y={120} to={polar(r, 60, 180 + slope)}>Moving rack</Label>
        <Label x={185} y={75} to={gear}>Pinion gear</Label>
        <Label x={430} y={165} to={r}>Roller</Label>
        <Group x={150}><Status>{t < 0.2 ? 'Slide out over the bumper' : otbStatus(t)}</Status></Group>
      </>
    );
  },
});

export const UnderBumperIntake = diagram({
  title: 'Under-the-bumper intake',
  description: 'Rollers fixed inside the frame grab a low game piece as it passes under the bumper and pull it up a ramp. Nothing leaves the frame.',
  duration: 5,
  still: 0.35,
  draw(t) {
    const [x, y] = kf2(t, [[0.03, 560, 292], [0.42, 235, 292], [0.55, 165, 278], [0.8, 62, 239]]);
    const a = kf(t, [[0.42, 0], [0.55, 20.8]], true);
    const cw = 360 * 5 * t;
    return (
      <>
        <Ground />
        <Bar a={[55, 160]} b={[255, 160]} w={14} />
        <Bar a={[100, 160]} b={[100, 215]} w={8} />
        <Bar a={[205, 160]} b={[205, 268]} w={8} />
        <Bumper x={260} y={222} h={54} />
        <Bar a={[262, 228]} b={[262, 160]} w={12} />
        <Line points={[[196, 298], [40, 239]]} color={FRAME} w={5} />
        <Group x={x} y={y} a={a} opacity={kf(t, [[0.02, 0], [0.08, 1], [0.78, 1], [0.86, 0]])}>
          <Box x={-45} y={-7} w={90} h={14} fill={PIECE} stroke={PIECE_EDGE} rx={7} />
        </Group>
        <Wheel p={[205, 270]} r={15} a={cw} />
        <Wheel p={[106, 232]} r={15} a={cw} />
        <TurnArrow p={[205, 270]} r={25} cw from={185} sweep={110} />
        <Arrow a={[470, 250]} b={[390, 250]} />
        <Label x={430} y={235}>Drive over it</Label>
        <Label x={380} y={195} to={[290, 240]}>Bumper stays high</Label>
        <Label x={150} y={130} to={[205, 262]}>Rollers inside frame</Label>
        <Label x={60} y={320} to={[90, 260]}>Ramp</Label>
      </>
    );
  },
});

export const RollerClaw = diagram({
  title: 'Roller claw, top view',
  description: 'Two hinged jaws squeeze the game piece while wheels at the tips pull it in. Reversing the wheels spits it out.',
  duration: 7,
  still: 0.28,
  draw(t) {
    const open = kf(t, [[0, 24], [0.15, 24], [0.27, 8], [0.62, 8], [0.75, 8], [0.85, 24], [1, 24]]);
    const x = kf(t, [[0, 520], [0.22, 368], [0.27, 350], [0.42, 268], [0.62, 268], [0.75, 350], [0.98, 520]], true);
    const spin = kf(t, [[0, 0], [0.42, 3], [0.62, 3], [1, 0]], true) * 360;
    const inward = t < 0.42;
    const outward = t > 0.62;
    const jaw = (s) => {
      const p = [190, 165 + s * 30];
      return {p, tip: polar(p, 160, s * open)};
    };
    // Jaw tips sit one wheel radius outside the 60 px cube when closed.
    const top = jaw(-1);
    const bottom = jaw(1);
    return (
      <>
        <Box x={90} y={115} w={110} h={100} />
        <Box x={x - 30} y={135} w={60} h={60} fill={PIECE} stroke={PIECE_EDGE} />
        <Bar a={top.p} b={top.tip} w={14} />
        <Bar a={bottom.p} b={bottom.tip} w={14} />
        <Wheel p={top.tip} r={22} a={spin} tread />
        <Wheel p={bottom.tip} r={22} a={-spin} tread />
        <Pivot p={top.p} r={7} />
        <Pivot p={bottom.p} r={7} />
        {(inward || outward) && <TurnArrow p={top.tip} r={33} cw={inward} from={inward ? 215 : 325} />}
        {(inward || outward) && <TurnArrow p={bottom.tip} r={33} cw={!inward} from={inward ? 145 : 35} />}
        <Label x={110} y={70} to={top.p}>Jaw hinge</Label>
        <Label x={470} y={50} to={top.tip}>Powered wheels</Label>
        <Label x={200} y={290} to={polar(bottom.p, 80, open)}>Closing jaw</Label>
        <Status>{inward ? 'Wheels pull in while the jaws close' : outward ? 'Wheels reverse to eject' : 'Jaws hold the piece'}</Status>
      </>
    );
  },
});

export const ExpandingGripper = diagram({
  title: 'Expanding gripper, side cutaway',
  description: 'Fingers enter the middle of a ring or tube, then spread apart to grip it from the inside.',
  duration: 7,
  still: 0.36,
  draw(t) {
    const x = kf(t, [[0, 330], [0.22, 440], [0.36, 440], [0.52, 330], [0.6, 330], [0.76, 440], [0.86, 440], [1, 330]]);
    const h = kf(t, [[0, 20], [0.22, 20], [0.32, 39], [0.78, 39], [0.86, 20], [1, 20]]);
    const ring = t > 0.32 && t < 0.8 ? x : 440;
    const L = 46;
    const run = Math.sqrt(L * L - h * h);
    const cy = 165;
    const slider = x - 34 - run + 10;
    return (
      <>
        <Box x={60} y={cy - 26} w={120} h={52} />
        <Bar a={[170, cy]} b={[x - 90, cy]} w={18} />
        <Bar a={[x - 95, cy]} b={[slider, cy]} w={8} driven />
        <Bar a={[x - 95, cy - 40]} b={[x - 95, cy + 40]} w={10} />
        <circle cx={Math.round(ring * 100) / 100} cy={cy - 74} r="27" fill={PIECE} stroke={PIECE_EDGE} strokeWidth="2.5" />
        <circle cx={Math.round(ring * 100) / 100} cy={cy + 74} r="27" fill={PIECE} stroke={PIECE_EDGE} strokeWidth="2.5" />
        {[-1, 1].map((s) => (
          <g key={s}>
            <Bar a={[slider, cy]} b={[x - 24, cy + s * h]} w={8} driven />
            <Box x={x - 32} y={s > 0 ? cy + h - 4 : cy - h - 8} w={64} h={12} />
            <Pivot p={[x - 24, cy + s * h]} r={4} />
          </g>
        ))}
        <Pivot p={[slider, cy]} r={4} />
        <Label x={520} y={50} to={[ring + 15, cy - 85]}>Ring (cut in half)</Label>
        <Label x={250} y={75} to={[x - 26, cy - h - 4]}>Spreading fingers</Label>
        <Label x={250} y={270} to={[slider - 4, cy + 3]}>Pushrod</Label>
        <Status>{t < 0.22 ? 'Fingers enter the opening' : t < 0.34 ? 'Fingers spread and grip' : t < 0.78 ? 'Carry the ring' : 'Fingers close to release'}</Status>
      </>
    );
  },
});

export const HookAndLoopGrabber = diagram({
  title: 'Hook-and-loop grabber, side view',
  description: 'Hook pads press against a panel covered in loop material and stick to it. To score, pushers hold the panel in place while the pads pull away.',
  duration: 8,
  still: 0.32,
  draw(t) {
    const x = kf(t, [[0, 260], [0.16, 420], [0.22, 420], [0.38, 260], [0.5, 260], [0.66, 420], [0.72, 420], [0.86, 260], [1, 260]]);
    // Pushers reach out as the pads back away, keeping the panel against the wall, then retract.
    const reach = t < 0.72 ? 0 : t < 0.78 ? 420 - x : kf(t, [[0.78, 62], [0.92, 0]]);
    const panel = t > 0.2 && t < 0.72 ? x : 420;
    const tip = x + reach;
    return (
      <>
        <Box x={70} y={130} w={90} h={70} />
        <Bar a={[150, 165]} b={[x - 45, 165]} w={18} />
        <Box x={x - 48} y={90} w={24} h={150} />
        <Box x={448} y={60} w={22} h={215} />
        <Line points={[[436, 75], [448, 75]]} w={4} />
        <Line points={[[436, 255], [448, 255]]} w={4} />
        {[115, 215].map((y) => <Bar key={y} a={[x - 36, y + (y < 165 ? 22 : -22)]} b={[tip - 5, y + (y < 165 ? 22 : -22)]} w={9} driven />)}
        <Box x={panel} y={72} w={12} h={186} fill={PIECE} stroke={PIECE_EDGE} rx={2} />
        {[95, 215].map((y) => (
          <g key={y}>
            <Box x={x - 25} y={y} w={17} h={22} />
            <Line points={[[x - 6, y], [x - 1, y + 4], [x - 6, y + 8], [x - 1, y + 12], [x - 6, y + 16], [x - 1, y + 20]]} color={INK} w={2} />
          </g>
        ))}
        <Label x={250} y={50} to={[x - 12, 98]}>Hook pads</Label>
        <Label x={250} y={285} to={[x - 20, 193]}>Pusher pistons</Label>
        <Label x={520} y={40} to={[panel + 8, 80]}>Loop-covered panel</Label>
        <Status>{t < 0.2 ? 'Press the pads on the panel' : t < 0.66 ? 'Panel sticks and is carried' : t < 0.8 ? 'Pushers hold it while the pads peel off' : 'Back away, panel stays'}</Status>
      </>
    );
  },
});

export const ScoopIntake = diagram({
  title: 'Scoop intake',
  description: 'A tray slides under the game piece, then tilts up so the piece rolls back and is carried.',
  duration: 7,
  still: 0.5,
  draw(t) {
    const a = -kf(t, [[0, 0], [0.32, 0], [0.55, 48], [0.7, 48], [0.92, 0], [1, 0]]);
    const p = [185, 205];
    const bx = kf(t, [[0, 520], [0.3, 330], [0.36, 316], [1, 316]], true);
    return (
      <>
        <Ground />
        <Box x={50} y={240} w={150} h={34} />
        <Wheel p={[85, 278]} r={21} driven={false} />
        <Wheel p={[165, 278]} r={21} driven={false} />
        <Bar a={[185, 245]} b={p} w={16} />
        <Group x={p[0]} y={p[1]} a={a}>
          <Bar a={[0, 0]} b={[92, 28]} w={12} driven />
          <Line points={[[88, -8], [92, 60], [108, 88], [225, 92]]} color={DRIVEN_EDGE} w={10} />
          <Line points={[[88, -8], [92, 60], [108, 88], [225, 92]]} color={DRIVEN} w={6} />
          <Ball p={[bx - p[0], 61]} r={26} a={-(520 - bx) * 2.2} opacity={kf(t, [[0, 0], [0.06, 1], [0.66, 1], [0.74, 0]])} />
        </Group>
        <Pivot p={p} r={8} />
        <Label x={95} y={175} to={p}>Tilt pivot</Label>
        <Label x={340} y={95} to={polar(p, 94, a + 12)}>Tilting tray</Label>
        <Group x={120}><Status>{t < 0.34 ? 'Drive the tray under the piece' : t < 0.7 ? 'Tilt up to lift and hold' : 'Lower for the next piece'}</Status></Group>
      </>
    );
  },
});
