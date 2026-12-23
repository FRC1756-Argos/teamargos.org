import React from 'react';
import {diagram} from './MechanismDiagram';
import {
  Arrow, Ball, Bar, Belt, Box, Ground, Group, Label, Line, Pivot, Status, Strip, TurnArrow, Wheel, BG,
  DRIVEN, DRIVEN_EDGE, FRAME, INK, PIECE, PIECE_EDGE, kf, kf2, polar,
} from './parts';

const range = (a, b) => Array.from({length: b - a + 1}, (_, i) => a + i);

export const RollerFloor = diagram({
  title: 'Roller floor hopper, side view',
  description: 'A row of powered rollers forms the floor of the hopper. All of them turn the same way and carry game pieces toward the feeder.',
  duration: 2.5,
  still: 0.2,
  draw(t) {
    const r = 16;
    const step = 2 * Math.PI * r;
    return (
      <>
        <Line points={[[70, 80], [70, 225]]} w={6} />
        <Line points={[[470, 80], [470, 168]]} w={6} />
        {range(-1, 5).map((i) => {
          const x = 100 + (i + t) * step;
          return <Ball key={i} p={[x, 206]} r={25} a={20} opacity={kf(x, [[98, 0], [125, 1], [520, 1], [565, 0]])} />;
        })}
        {range(0, 8).map((i) => <Wheel key={i} p={[90 + i * 52, 248]} r={r} a={t * 360} />)}
        <Line points={[[70, 275], [540, 275]]} w={6} />
        <Arrow a={[200, 130]} b={[330, 130]} />
        <Label x={265} y={110}>Pieces ride toward the feeder</Label>
        <Label x={270} y={312} to={[298, 252]}>Powered rollers, all turning the same way</Label>
        <Label x={530} y={130} to={[500, 180]}>To feeder</Label>
      </>
    );
  },
});

export const VerticalTower = diagram({
  title: 'Vertical tower, side view',
  description: 'A belt presses game pieces against a flat back plate and rolls them up toward the shooter. A sensor at the top reports when a piece is ready.',
  duration: 3,
  still: 0.1,
  draw(t) {
    const r = 14;
    const step = 2 * Math.PI * r;
    const balls = range(-1, 3).map((i) => 262 - (i + t) * step);
    const seen = balls.some((y) => Math.abs(y - 92) < 24);
    return (
      <>
        <Ground y={312} />
        <Line points={[[326, 45], [326, 262], [350, 300]]} w={7} />
        <Belt a={[260, 275]} b={[260, 60]} r={r} turns={-2 * t} />
        {balls.map((y, i) => <Ball key={i} p={[299, y]} r={24} a={(-y * 180) / Math.PI / 24} opacity={kf(y, [[8, 0], [40, 1], [280, 1], [325, 0]])} />)}
        <Line points={[[345, 92], [274, 92]]} color={seen ? DRIVEN : FRAME} w={2} dash="5 5" />
        <Box x={334} y={80} w={26} h={24} fill={seen ? DRIVEN : BG} stroke={INK} />
        <Arrow a={[215, 220]} b={[215, 120]} />
        <Label x={120} y={175} to={[244, 175]}>Powered belt</Label>
        <Label x={450} y={200} to={[329, 200]}>Fixed back plate</Label>
        <Label x={450} y={70} to={[360, 92]}>{seen ? 'Sensor: piece ready' : 'Sensor: empty'}</Label>
        <Label x={450} y={290} to={[322, 285]}>From intake</Label>
        <Label x={150} y={35} to={[290, 32]}>To shooter</Label>
      </>
    );
  },
});

export const Serializer = diagram({
  title: 'V-belt serializer, top view',
  description: 'Two angled belts carry game pieces toward the middle. The belts run at different speeds, so pieces take turns instead of wedging side by side.',
  duration: 4,
  still: 0.2,
  draw(t) {
    // u counts pieces from the merge point. Pieces on the fast belt are spread farther apart, and both
    // lanes leave at the same rate, so they alternate where the belts meet.
    const place = (u, speed) => (u < 0 ? [370 + u * speed, Math.min(1, (-u * speed) / 330) * 78] : [370 + u * 124, 0]);
    return (
      <>
        <Line points={[[40, 32], [385, 122], [570, 122]]} w={6} />
        <Line points={[[40, 298], [385, 208], [570, 208]]} w={6} />
        <Strip a={[45, 85]} b={[395, 150]} w={38} travel={t * 8} />
        <Strip a={[45, 245]} b={[395, 180]} w={38} travel={t * 5} />
        <Strip a={[400, 165]} b={[570, 165]} w={44} travel={t * 6} />
        {range(-5, 2).map((i) => [[-1, 150, 0], [1, 98, 0.5]].map(([side, speed, late]) => {
          const [x, off] = place(i + t - late, speed);
          return <Ball key={`${i}${side}`} p={[x, 165 + side * off]} r={24} a={side * x} opacity={kf(x, [[20, 0], [70, 1], [520, 1], [575, 0]])} />;
        }))}
        <Label x={210} y={35} to={[215, 105]}>Fast belt</Label>
        <Label x={210} y={312} to={[215, 225]}>Slower belt</Label>
        <Label x={490} y={95} to={[470, 145]}>Single file out</Label>
      </>
    );
  },
});

export const Carousel = diagram({
  title: 'Carousel indexer, top view',
  description: 'A drum with one pocket per game piece. It turns one pocket at a time, loading on one side and feeding out the other.',
  duration: 4,
  still: 0.1,
  draw(t) {
    const c = [300, 165];
    const turn = kf(t, [[0, 0], [0.45, 60], [1, 60]]);
    const R = 82;
    const out = kf(t, [[0, 0], [0.55, 0], [0.9, 190], [1, 190]]);
    const inn = kf(t, [[0, 190], [0.5, 190], [0.9, 0], [1, 0]]);
    return (
      <>
        <Line points={[[70, 135], [185, 135]]} w={5} />
        <Line points={[[70, 195], [185, 195]]} w={5} />
        <Line points={[[415, 135], [530, 135]]} w={5} />
        <Line points={[[415, 195], [530, 195]]} w={5} />
        <circle cx="300" cy="165" r="118" fill="none" stroke={FRAME} strokeWidth="5" />
        <Group x={300} y={165} a={turn}>
          <circle r="52" fill={DRIVEN} stroke={DRIVEN_EDGE} strokeWidth="2.5" />
          {range(0, 5).map((i) => <Bar key={i} a={polar([0, 0], 45, 30 + i * 60)} b={polar([0, 0], 108, 30 + i * 60)} w={12} driven />)}
        </Group>
        {[180, 240].map((a) => <Ball key={a} p={polar(c, R, a + turn)} r={24} a={a + turn} />)}
        <Ball p={polar(c, R + out, 300 + turn)} r={24} a={300 + turn} opacity={kf(out, [[120, 1], [185, 0]])} />
        <Ball p={[c[0] - R - inn, c[1]]} r={24} a={180} opacity={kf(inn, [[120, 1], [185, 0]])} />
        <Pivot p={c} r={7} />
        <Label x={300} y={25}>One pocket per piece</Label>
        <Label x={95} y={115}>In from intake</Label>
        <Label x={505} y={115}>Out to shooter</Label>
        <Status>{t < 0.47 ? 'Turn one pocket' : 'Stop, feed one out, load one in'}</Status>
      </>
    );
  },
});

export const GravityRamp = diagram({
  title: 'Gravity ramp with gate, side view',
  description: 'Game pieces roll down a sloped track and queue against a gate. The gate opens just long enough to release one.',
  duration: 4,
  still: 0,
  draw(t) {
    const slope = 14;
    const at = (s, h) => polar(polar([60, 110], s, slope), h, slope - 90);
    const move = kf(t, [[0, 0], [0.3, 0], [0.62, 1], [1, 1]]);
    const gate = kf(t, [[0, 0], [0.12, 0], [0.28, 1], [0.52, 1], [0.62, 0], [1, 0]]);
    const g = 372;
    return (
      <>
        <Line points={[at(0, -4), at(500, -4)]} w={7} />
        <Bar a={at(20, -10)} b={[at(20, 0)[0], 300]} w={10} />
        <Bar a={at(440, -10)} b={[at(440, 0)[0], 300]} w={10} />
        <Ground />
        {range(0, 5).map((i) => {
          const slot = 343 - i * 50 + move * 50;
          const s = i === 0 ? 343 + move * 50 + kf(t, [[0.3, 0], [0.8, 110]]) : slot;
          return <Ball key={i} p={at(s, 24)} r={24} a={(s / 24) * 57.3} opacity={i === 0 ? kf(t, [[0.62, 1], [0.8, 0]]) : i === 5 ? move : 1} />;
        })}
        <Bar a={at(g, 98)} b={at(g, 40 + gate * 32)} w={9} driven />
        <Box x={at(g, 104)[0] - 18} y={at(g, 104)[1] - 22} w={36} h={26} fill={DRIVEN} stroke={DRIVEN_EDGE} />
        <Label x={200} y={70} to={at(195, 48)}>Gravity keeps pieces moving</Label>
        <Label x={470} y={70} to={[at(g, 104)[0] + 10, at(g, 104)[1] - 20]}>Servo gate</Label>
        <Label x={240} y={255} to={at(220, -6)}>Sloped track</Label>
        <Status>{gate > 0.05 ? 'Gate opens: one piece rolls out' : 'Gate closed: queue waits'}</Status>
      </>
    );
  },
});

export const FeederWheel = diagram({
  title: 'Feeder wheel, side view',
  description: 'A separate wheel sits between storage and the shooter. It stays still to hold the next piece back, then turns to feed one piece once the flywheel is at speed.',
  duration: 4,
  still: 0.2,
  draw(t) {
    const go = kf(t, [[0, 0], [0.42, 0], [0.72, 1], [1, 1]]);
    const first = kf2(t, [[0.42, 252, 206], [0.58, 330, 206], [0.68, 435, 206], [0.84, 640, 190]]);
    const ready = t > 0.38 && t < 0.72;
    const feeding = t > 0.42 && t < 0.72;
    return (
      <>
        <Line points={[[20, 233], [480, 233]]} w={7} />
        {range(1, 6).map((i) => <Ball key={i} p={[252 - 50 * i + 50 * go, 206]} r={24} a={((252 - 50 * i + 50 * go) * 57.3) / 24} />)}
        <Ball p={first} r={24} a={(first[0] * 57.3) / 24} />
        <Wheel p={[330, 157]} r={27} a={-go * 360} tread />
        <Wheel p={[435, 140]} r={44} a={-t * 360 * 6} tread />
        {feeding && <TurnArrow p={[330, 157]} r={38} cw={false} from={330} />}
        <TurnArrow p={[435, 140]} r={56} cw={false} from={330} />
        <Label x={280} y={90} to={[322, 135]}>Feeder wheel</Label>
        <Label x={520} y={60} to={[455, 108]}>Flywheel</Label>
        <Label x={110} y={130} to={[105, 182]}>Waiting pieces</Label>
        <Box x={175} y={262} w={250} h={32} fill={ready ? DRIVEN : BG} stroke={INK} />
        <text x="300" y="283" textAnchor="middle" fontSize="15" fill={ready ? '#1a1a1a' : INK} fontFamily="var(--ifm-font-family-base, sans-serif)">
          {ready ? 'Flywheel at speed' : 'Flywheel recovering...'}
        </text>
        <Status>{feeding ? 'Feed one piece' : 'Feeder stopped: next piece held back'}</Status>
      </>
    );
  },
});

export const Turntable = diagram({
  title: 'Turntable, top view',
  description: 'A powered disc spins a long game piece to the direction the scorer needs before passing it on.',
  duration: 6,
  still: 0.42,
  draw(t) {
    const x = kf(t, [[0, 40], [0.28, 300], [0.62, 300], [0.92, 570], [1, 570]]);
    const a = kf(t, [[0, 90], [0.33, 90], [0.57, 0], [1, 0]]);
    const spin = kf(t, [[0, 0], [0.33, 0], [0.57, -90], [0.7, -90], [0.95, 0], [1, 0]]);
    return (
      <>
        <Strip a={[30, 165]} b={[205, 165]} w={130} travel={t * 14} />
        <Strip a={[395, 165]} b={[570, 165]} w={130} travel={t * 14} />
        <circle cx="300" cy="165" r="88" fill="none" stroke={FRAME} strokeWidth="5" />
        <Group x={300} y={165} a={spin}>
          <circle r="80" fill={DRIVEN} stroke={DRIVEN_EDGE} strokeWidth="2.5" />
          {[0, 90, 180, 270].map((k) => <Line key={k} points={[polar([0, 0], 56, k), polar([0, 0], 74, k)]} color={DRIVEN_EDGE} w={4} />)}
        </Group>
        <Group x={x} y={165} a={a} opacity={kf(t, [[0, 0], [0.07, 1], [0.86, 1], [0.93, 0]])}>
          <Box x={-58} y={-17} w={116} h={34} fill={PIECE} stroke={PIECE_EDGE} rx={8} />
          <Arrow a={[-38, 0]} b={[42, 0]} color={PIECE_EDGE} />
        </Group>
        <Label x={300} y={40} to={[330, 98]}>Powered turntable</Label>
        <Label x={115} y={75}>In sideways</Label>
        <Label x={485} y={75}>Out lengthwise</Label>
        <Status>{t < 0.32 ? 'Piece arrives sideways' : t < 0.6 ? 'Turntable rotates it 90°' : 'Piece leaves pointing forward'}</Status>
      </>
    );
  },
});
