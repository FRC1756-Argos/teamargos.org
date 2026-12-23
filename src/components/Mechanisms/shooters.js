import React from 'react';
import {diagram} from './MechanismDiagram';
import {
  Ball, Bar, Box, Ground, Group, Label, Line, Pivot, Status, TurnArrow, Wheel, DRIVEN, DRIVEN_EDGE, FRAME,
  INK, PIECE, PIECE_EDGE, clamp, deg, joint, kf, kf2, lerp, polar, rad,
} from './parts';

export const DrumShooter = diagram({
  title: 'Drum shooter, viewed from behind',
  description: 'One long roller spans the robot. Several game pieces can be fed and launched side by side at the same time.',
  duration: 2.4,
  still: 0.35,
  draw(t) {
    const lanes = [165, 255, 345, 435];
    const stripes = [];
    for (let i = 0; i < 12; i++) {
      const a = i * 30 + t * 360 * 2;
      if (Math.cos(rad(a)) > 0.05) stripes.push(190 - 34 * Math.sin(rad(a)));
    }
    return (
      <>
        <Box x={118} y={92} w={364} h={70} opacity={0.55} />
        {lanes.map((x, i) => [0, 1].map((k) => {
          const u = (t + [0, 0.5, 0.25, 0.75][i]) % 1;
          const y = k ? kf(u, [[0, 292], [1, 262]], true) : kf(u, [[0, 262], [0.25, 200], [0.6, -40], [1, -40]], true);
          return <Ball key={`${i}${k}`} p={[x, y]} r={k ? 25 : kf(y, [[-40, 17], [180, 25]], true)} a={(k ? u : u + 1) * 200} opacity={k ? kf(u, [[0, 0], [0.4, 1]]) : 1} />;
        }))}
        <Bar a={[80, 190]} b={[520, 190]} w={12} />
        <Box x={125} y={156} w={350} h={68} fill={DRIVEN} stroke={DRIVEN_EDGE} rx={8} />
        {stripes.map((y, i) => <line key={i} x1="127" x2="473" y1={Math.round(y * 100) / 100} y2={Math.round(y * 100) / 100} stroke={DRIVEN_EDGE} strokeWidth="2" />)}
        <Box x={58} y={165} w={40} h={50} fill={DRIVEN} stroke={DRIVEN_EDGE} />
        <Box x={502} y={165} w={40} h={50} fill={DRIVEN} stroke={DRIVEN_EDGE} />
        <Label x={300} y={334}>Several lanes feed at once</Label>
        <Label x={70} y={125} to={[140, 162]}>Long drum</Label>
        <Label x={530} y={75} to={[470, 105]}>Curved hood</Label>
        <Label x={78} y={240}>Motor</Label>
        <Label x={522} y={240}>Motor</Label>
      </>
    );
  },
});

export const LinearAccelerator = diagram({
  title: 'Linear multi-wheel shooter, top view',
  description: 'The game piece runs along a straight wall past several wheels. Each wheel spins faster than the one before, so speed builds in stages.',
  duration: 3,
  still: 0.3,
  draw(t) {
    const x = kf2(t, [[0, 45, 0], [0.22, 150, 0], [0.42, 285, 0], [0.56, 420, 0], [0.74, 660, 0], [1, 660, 0]])[0];
    const wheels = [[150, 2], [285, 3], [420, 5]];
    return (
      <>
        <Line points={[[40, 243], [500, 243]]} w={9} />
        <Group x={x} y={204} a={x * 1.7} opacity={kf(t, [[0, 0], [0.08, 1]])}>
          <circle r="34" fill={PIECE} stroke={PIECE_EDGE} strokeWidth="2.5" />
          <circle r="24" fill="none" stroke={PIECE_EDGE} strokeWidth="2" />
          <Line points={[[0, 0], [24, 0]]} color={PIECE_EDGE} w={2.5} />
        </Group>
        {wheels.map(([wx, k]) => (
          <g key={wx}>
            <Wheel p={[wx, 134]} r={38} a={-t * 360 * k} tread />
            <TurnArrow p={[wx, 134]} r={49} cw={false} from={320} sweep={40 + k * 18} />
          </g>
        ))}
        <Label x={150} y={65}>Slow</Label>
        <Label x={285} y={65}>Faster</Label>
        <Label x={420} y={65}>Fastest</Label>
        <Label x={240} y={290} to={[240, 247]}>Straight wall with grip</Label>
        <Label x={515} y={290}>Piece leaves flat</Label>
      </>
    );
  },
});

export const Slingshot = diagram({
  title: 'Slingshot, top view',
  description: 'A winch pulls a cradle back against stretched elastic. A latch lets go and the elastic throws the game piece forward.',
  duration: 6,
  still: 0.45,
  draw(t) {
    const x = kf(t, [[0, 360], [0.08, 360], [0.5, 190], [0.6, 190], [0.64, 372], [0.68, 356], [0.72, 360], [1, 360]]);
    const hook = kf(t, [[0, 342], [0.08, 342], [0.5, 172], [0.68, 172], [0.95, 342], [1, 342]]);
    const ball = t < 0.63 || t > 0.85 ? x + 26 : kf(t, [[0.63, 370], [0.78, 660]], true);
    const cy = 165;
    return (
      <>
        <Line points={[[80, cy - 40], [400, cy - 40]]} w={5} />
        <Line points={[[80, cy + 40], [400, cy + 40]]} w={5} />
        <Line points={[[390, 60], [x, cy - 18]]} color={DRIVEN} w={7} />
        <Line points={[[390, 270], [x, cy + 18]]} color={DRIVEN} w={7} />
        <Line points={[[95, cy], [hook, cy]]} color={INK} w={3} />
        <Wheel p={[95, cy]} r={24} a={(hook - 342) * 2.4} />
        <Box x={hook - 6} y={cy - 9} w={16} h={18} fill={INK} stroke={INK} />
        <Line points={[[x + 14, cy - 28], [x, cy - 18], [x, cy + 18], [x + 14, cy + 28]]} color={FRAME} w={10} />
        <Ball p={[ball, cy]} r={24} opacity={kf(t, [[0, 1], [0.78, 1], [0.79, 0], [0.9, 0], [0.97, 1]])} />
        <Pivot p={[390, 60]} r={8} />
        <Pivot p={[390, 270]} r={8} />
        <Label x={95} y={100} to={[95, 143]}>Winch</Label>
        <Label x={230} y={70} to={[(390 + x) / 2, (60 + cy - 18) / 2]}>Stretched elastic</Label>
        <Label x={210} y={270} to={[hook + 2, cy + 8]}>Release latch</Label>
        <Label x={480} y={55} to={[392, 60]}>Fixed post</Label>
        <Status>{t < 0.08 || t > 0.95 ? 'Latch grabs the cradle' : t < 0.5 ? 'Winch pulls back and stores energy' : t < 0.6 ? 'Locked and ready' : t < 0.72 ? 'Release!' : 'Latch returns, next piece loads'}</Status>
      </>
    );
  },
});

// Choo-choo: crank pin and link pull the catapult arm back. Lengths are chosen so the pin, crank center and
// arm joint line up exactly when the arm is fully cocked.
const CC = {O: [330, 262], C: [170, 254], arm: 172, joint: 70, crank: 39, link: 138, cocked: 167.4, rest: -20.5};
const ccArm = (crank) => {
  const pin = polar(CC.C, CC.crank, crank);
  const j = joint(CC.O, CC.joint, pin, CC.link, 1);
  const k = joint(CC.O, CC.joint, pin, CC.link, -1);
  const up = j[1] < k[1] ? j : k;
  return {pin, j: up, a: deg(Math.atan2(up[1] - CC.O[1], up[0] - CC.O[0]))};
};
const ccCrank = (t) => kf(t, [[0, CC.rest], [0.55, CC.cocked - 6], [0.66, CC.cocked - 6], [0.7, CC.cocked + 2], [0.76, CC.rest + 360], [1, CC.rest + 360]]);
const ccLaunch = (() => {
  for (let i = 700; i <= 760; i++) if (ccArm(ccCrank(i / 1000)).a > -98) return i / 1000;
  return 0.75;
})();
const ccTip = (a) => polar(polar(CC.O, CC.arm - 6, a), 27, a + 90);

export const ChooChoo = diagram({
  title: 'Choo-choo catapult',
  description: 'A motor turns a crank and link, like the drive rod on a train wheel, to pull a catapult arm back. Once the crank passes the lined-up point it is free to spin ahead, and the elastic throws the arm forward.',
  duration: 6,
  still: 0.6,
  draw(t) {
    const s = ccArm(ccCrank(t));
    const tip = polar(CC.O, CC.arm, s.a);
    const ledge = polar(CC.O, CC.arm - 32, s.a);
    const start = ccTip(ccArm(ccCrank(ccLaunch)).a);
    const f = t - ccLaunch;
    const ball = t < ccLaunch ? ccTip(s.a) : [start[0] + f * 3600, start[1] - f * 800 + f * f * 5200];
    const anchor = [455, 215];
    return (
      <>
        <Ground />
        <Box x={110} y={274} w={370} h={14} />
        <Bar a={[455, 280]} b={anchor} w={12} />
        <Line points={[polar(CC.O, 92, s.a), anchor]} color={DRIVEN} w={6} />
        <Wheel p={CC.C} r={48} a={ccCrank(t)} driven />
        <Bar a={CC.O} b={tip} w={13} />
        <Bar a={ledge} b={polar(ledge, 30, s.a + 90)} w={8} />
        <Bar a={s.pin} b={s.j} w={12} driven />
        <Pivot p={s.pin} r={6} />
        <Pivot p={s.j} r={6} />
        <Pivot p={CC.O} r={8} />
        <Ball p={ball} r={21} opacity={kf(t, [[0, 0], [0.06, 1], [0.93, 1], [1, 0]])} />
        <Label x={75} y={190} to={[135, 225]}>Crank wheel</Label>
        <Label x={90} y={130} to={[(s.pin[0] + s.j[0]) / 2, (s.pin[1] + s.j[1]) / 2]}>Link</Label>
        <Label x={510} y={180} to={[(polar(CC.O, 92, s.a)[0] + anchor[0]) / 2, (polar(CC.O, 92, s.a)[1] + anchor[1]) / 2]}>Elastic</Label>
        <Label x={400} y={320} to={CC.O}>Arm pivot</Label>
        <Group x={-130}><Status>{t < 0.55 ? 'Crank pulls the arm back' : t < 0.66 ? 'Holding just before release' : t < 0.8 ? 'Past center: fire!' : 'Load and repeat'}</Status></Group>
      </>
    );
  },
});

// Dumper: pieces slide down the tilted bucket floor, leave the lip and fall into the goal.
const dumpAngle = (t) => kf(t, [[0, 0], [0.12, 0], [0.32, 38], [0.72, 38], [0.92, 0], [1, 0]]);
const DUMP_Q = [330, 160];
const dumpBall = (t, k) => {
  const travel = (time) => -34 - 46 * k + kf(time, [[0.26, 0], [0.6, 200]], true);
  const leave = 0.26 + ((34 + 46 * k + 6) / 200) * 0.34;
  const place = (time) => {
    const a = dumpAngle(time);
    return polar(polar(DUMP_Q, travel(time), a), 25, a - 90);
  };
  if (t < leave) return place(t);
  const from = place(leave);
  const u = clamp((t - leave) / 0.13);
  const slot = [[495, 268], [447, 268], [471, 227]][k];
  return [lerp(from[0], slot[0], u), from[1] + (slot[1] - from[1]) * (0.45 * u + 0.55 * u * u)];
};

export const Dumper = diagram({
  title: 'Dumper',
  description: 'A bucket full of game pieces tilts on a pivot and lets gravity pour them into the goal.',
  duration: 6,
  still: 0.42,
  draw(t) {
    const a = dumpAngle(t);
    const fade = kf(t, [[0, 1], [0.8, 1], [0.86, 0], [0.93, 0], [1, 1]]);
    const push = polar(DUMP_Q, -95, a);
    return (
      <>
        <Ground />
        <Box x={130} y={255} w={200} h={34} />
        <Wheel p={[170, 285]} r={15} driven={false} />
        <Wheel p={[290, 285]} r={15} driven={false} />
        <Bar a={[330, 262]} b={DUMP_Q} w={14} />
        <Line points={[[235, 255], push]} color={INK} w={5} />
        <Bar a={[235, 258]} b={[lerp(235, push[0], 0.45), lerp(258, push[1], 0.45)]} w={18} driven />
        {[0, 1, 2].map((k) => (
          <Ball key={k} p={dumpBall(t > 0.86 ? 0 : t, k)} r={22} a={t > 0.86 ? 0 : t * 300} opacity={fade} />
        ))}
        <Group x={DUMP_Q[0]} y={DUMP_Q[1]} a={a}>
          <Line points={[[-160, -62], [-160, 0], [4, 0]]} color={DRIVEN_EDGE} w={10} />
          <Line points={[[-160, -62], [-160, 0], [4, 0]]} color={DRIVEN} w={6} />
        </Group>
        <Line points={[[418, 255], [418, 297], [524, 297], [524, 205]]} w={7} />
        <Pivot p={DUMP_Q} r={7} />
        <Label x={90} y={180} to={polar(polar(DUMP_Q, -160, a), 30, a - 90)}>Tilting bucket</Label>
        <Label x={400} y={110} to={DUMP_Q}>Pivot</Label>
        <Label x={95} y={235} to={[235, 245]}>Lift actuator</Label>
        <Label x={545} y={180} to={[524, 210]}>Low goal</Label>
        <Status>{t < 0.12 ? 'Loaded' : t < 0.7 ? 'Bucket tilts and pieces pour out' : 'Bucket returns for the next load'}</Status>
      </>
    );
  },
});

export const RollerEjector = diagram({
  title: 'Roller ejector, side view',
  description: 'Two rollers hold a game piece still, then turn together to push it gently into a nearby goal.',
  duration: 5,
  still: 0.3,
  draw(t) {
    const x = kf(t, [[0, 60], [0.22, 235], [0.5, 235], [0.68, 420], [0.8, 460], [1, 460]], true);
    const spin = kf(t, [[0, 0], [0.22, 1], [0.5, 1], [0.8, 3], [1, 3]], true) * 360;
    const held = t > 0.22 && t < 0.5;
    return (
      <>
        <Bar a={[70, 80]} b={[290, 80]} w={14} />
        <Bar a={[70, 240]} b={[290, 240]} w={14} />
        <Bar a={[235, 80]} b={[235, 114]} w={10} />
        <Bar a={[235, 240]} b={[235, 206]} w={10} />
        <Line points={[[400, 95], [530, 95], [530, 226], [400, 226]]} w={8} />
        <Box x={x - 58} y={142} w={116} h={36} fill={PIECE} stroke={PIECE_EDGE} rx={10} opacity={kf(t, [[0, 0], [0.08, 1], [0.86, 1], [0.95, 0]])} />
        <Wheel p={[235, 118]} r={25} a={-spin} tread />
        <Wheel p={[235, 202]} r={25} a={spin} tread />
        {!held && t < 0.8 && <TurnArrow p={[235, 118]} r={36} cw={false} from={325} />}
        {!held && t < 0.8 && <TurnArrow p={[235, 202]} r={36} cw from={35} />}
        <Label x={350} y={55} to={[250, 105]}>Top roller</Label>
        <Label x={350} y={270} to={[250, 215]}>Bottom roller</Label>
        <Label x={480} y={75}>Goal</Label>
        <Status>{t < 0.22 ? 'Rollers pull the piece in' : held ? 'Rollers stop and hold it' : 'Rollers push it into the goal'}</Status>
      </>
    );
  },
});
