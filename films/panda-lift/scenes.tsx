// "How Many Can Fit in the Lift?"  One scene per line of script.txt. Who is where, and every number on the wheel, comes from ride.tsx.
import React from 'react';
import {Confetti, L, LE, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {Recap, Txt} from './text';
import {AH, ANTIN, CHOO, FLY, LEAP, NOSE, POPIN, PX, Ride, SAY, SPL, TWO, ahAt, antAt, at, eleAt, type Spot} from './ride';
import {Ant, Beam, Flag, Frog, HATS, Hat, Hen, INK, Paint, Panda, ROOF, Set, Splash, Streaks, Tower, Whale, bump, lin, popIn, type FrogP} from './cast';

type T = {t: number};
const LANDING: Spot = {x: 790, y: 985, s: 1}, TOW: Spot = {x: 1010, y: 930, s: 0.92}, POOL: Spot = {x: 600, y: 752, s: 0.76}, TOP_: Spot = {x: 520, y: 960, s: 0.68};
/** looks at a point of the lift */
const see = (q: Spot, x: number, y: number, z: number): [number, number, number] => [...at(q, x, y), z];
/** the whole lift, with the panda on top and Ira's cabin: nobody is cut off */
const all = (q: Spot, x = 60, k = 1) => see(q, x, -412, (1.07 * k) / q.s);
/** the room only: the top of the picture is the edge of the roof, so the panda and the wheel are left out cleanly */
const room = (q: Spot, x = -45, k = 1) => see(q, x, -604 + 540 / (1.44 * k), (1.44 * k) / q.s);
type Stop = [number, number, number, number];
const go = (t: number, ...s: Stop[]) => fly(t, s, 0.6);
/** how far the lift has gone up the hotel */
const far = (t: number) => kf(t, [[0, 0], [L(2), 4600]], lin) + (t > L(5) - 0.5 ? (t - L(5)) * 300 : 0);

/* 0 ---- one more! */
const S0: React.FC<T> = ({t}) => {
  const cut = wd(0, 'The') - 0.3, a = SAY[0][0], near = wd(0, 'He') + 0.55, more = SAY[1][0];
  if (t < cut) {
    const y = mix(1300, 640, pr(t, -0.2, cut + 0.3, eo)), q: Spot = {x: 992, y, s: 0.5};
    return <g><Paint /><Set id="hotel" v={{cx: 960 + sn(t, 6) * 8, cy: y - 215, z: mix(1.3, 1.14, pr(t, 0, cut, eio))}} blur={0}>
      <g opacity={0.8}>{[-250, -120, 130, 260].map((k, i) => <path key={k} d={`M${992 + k * 0.7} ${y + 60 + i * 9}v${260 * (1 - pr(t, 0.6, cut))}`} stroke="#cfe9f5" strokeWidth={9} strokeLinecap="round" />)}</g>
      <Ride t={t} q={q} seats={false} panda={{tail: -1, l: [-70, -150 + 10 * Math.sin(t * 16)], lx: 0.2, talk: 0.25, grin: 1}} /></Set></g>;
  }
  // he drops off the edge of the roof and hangs by his feet in front of the glass
  const d = pr(t, a - 0.62, a - 0.16, ei), dn = d > 0 ? 1 : 0, sw = 11 * Math.exp(-Math.max(0, t - a + 0.16) * 1.1) * Math.sin((t - a) * 6) + sn(t, 2.6) * 3, lean = pr(t, near, more - 0.1, back);
  const hold: any = dn ? {x: mix(PX, 120, d), y: mix(ROOF, -556, d) - 150 * Math.sin(d * Math.PI), a: 180 * d + (d >= 1 ? sw : 0), s: mix(1.05, 1.32, d) * (1 + 0.42 * lean), r: d >= 1 ? [122 + 12 * Math.sin(t * 15), -176 + 30 * Math.sin(t * 15)] : [60, -190], l: d >= 1 ? [-112, -128 - 16 * lean] : [-60, -190], feel: t < a - 0.16 ? 'shock' : t > near && t < more - 0.1 ? 'sly' : t > SAY[1][1] + 0.4 ? 'wink' : 'happy', grin: 1, talk: 0.7 * Math.max(...[...SAY[0], ...SAY[1]].map((q) => bump(t, q - 0.03, q + 0.4))), lx: 0, ly: 0, head: 5 * sn(t, 1.1), tail: 0.3} : null;
  const v = go(t, [cut, ...all(TOW, 40, 0.96)] as Stop, [a - 0.6, ...see(TOW, 40, -610, 1.3)] as Stop, [a, ...room(TOW, 195, 1.07)] as Stop, [near, ...room(TOW, 185, 1.09)] as Stop, [more, ...room(TOW, 150, 1.16)] as Stop, [L(1), ...room(TOW, 145, 1.18)] as Stop);
  return <g><Paint /><Tower t={t} v={v} d={far(t)}><Ride t={t} q={TOW} seats={false} panda={dn ? null : {lx: t < a - 1 ? 0.6 : -0.7, ly: 0, tail: -0.6}} hanging={hold} /></Tower></g>;
};

/* 1 ---- six seats */
const S1: React.FC<T> = ({t}) => {
  const six = wd(1, 'Six'), ira = wd(1, 'Ira') - 0.25;
  // he looks down from the edge of the roof and counts the seats with his nose
  const pk = pr(t, six + 0.55, six + 0.9, back) * (1 - pr(t, ira - 0.12, ira + 0.12)), at0 = wd(1, 'One'), eye = mix(-1, 1, cl((t - at0) / 1.25));
  const v = go(t, [L(1), ...all(TOW, 0, 0.96)] as Stop, [six - 0.35, ...all(TOW, 0)] as Stop, [six + 0.3, ...room(TOW, -70)] as Stop, [ira, ...room(TOW, -70, 1.02)] as Stop, [ira + 0.7, ...room(TOW, -400, 1.12)] as Stop, [L(2), ...room(TOW, -410, 1.18)] as Stop);
  return <g><Paint /><Tower t={t} v={v} d={far(t)}><Ride t={t} q={TOW} glow={bump(t, six - 0.2, six + 1.2)} hanging={pk > 0.01 ? {x: 20, y: mix(-900, -640, pk), a: 180 + 9 * eye, s: 1.15, l: [-104, -140], r: [104, -140], lx: eye, ly: 0.8, feel: 'happy', grin: 1, talk: 0.35 * bump(t, at0 - 0.1, at0 + 1.3), head: 6 * sn(t, 0.5)} : null} panda={pk > 0.01 ? null : {feel: t > ira ? 'calm' : 'happy', lx: -0.8, ly: 0.4}} /></Tower></g>;
};

/* 2 ---- three frogs */
const S2: React.FC<T> = ({t}) => {
  const v = go(t, [L(2) - 0.3, ...all(LANDING, 120, 0.97)] as Stop, [wd(2, 'Three') - 0.1, ...all(LANDING)] as Stop, [wd(2, 'get') + 0.2, ...room(LANDING)] as Stop, [LE(2) + 0.4, ...room(LANDING, -50, 1.03)] as Stop);
  return <g><Paint /><Set id="landing" v={v} blur={0}><Ride t={t} q={LANDING} shadow panda={{feel: 'laugh', lx: 0.5, ly: 0.8, head: 8}} /></Set></g>;
};
/* 3 ---- two hens */
const S3: React.FC<T> = ({t}) => {
  const v = go(t, [L(3) - 0.3, ...all(LANDING, 160, 0.98)] as Stop, [wd(3, 'hens'), ...all(LANDING, 130, 0.99)] as Stop, [wd(3, 'Three'), ...all(LANDING)] as Stop, [wd(3, 'five', 1) + 0.35, ...all(LANDING, 40)] as Stop, [wd(3, 'five', 2) - 0.02, ...room(LANDING)] as Stop, [LE(3) + 0.4, ...room(LANDING, -50, 1.04)] as Stop);
  return <g><Paint /><Set id="landing" v={v} blur={0}><Ride t={t} q={LANDING} shadow panda={{feel: t > wd(3, 'five', 2) ? 'laugh' : 'happy', lx: t < wd(3, 'Three') ? 0.9 : 0, ly: 0.6}} />
    {[0, 1, 2, 3, 4, 5].map((i) => { const p = cl((t - L(3) - i * 0.17) / 2.2); return p > 0 && p < 1 && <path key={i} d="M0 0Q10 -14 0 -34Q-10 -14 0 0Z" fill={i % 2 ? '#fbeedb' : '#cf7f3d'} stroke={INK} strokeWidth={3} transform={`translate(${1700 - i * 78 + sn(t, 1.1, i * 0.3) * 40} ${520 + p * 460}) rotate(${sn(t, 1.1, i * 0.3 + 0.2) * 60})`} />; })}</Set></g>;
};

/* 4 ---- an elephant */
const S4: React.FC<T> = ({t}) => {
  const more = SAY[2][1], oh = wd(4, 'Oh'), big = wd(4, 'big'), but = wd(4, 'But'), only = wd(4, 'one', 1 + 0), five = wd(4, 'Five'); void only;
  const spot = wd(4, 'one', 2);
  let v: View = t < more + 0.38 ? go(t, [L(4) - 0.3, ...see(LANDING, 170, -735, 1.72)] as Stop, [more + 0.38, ...see(LANDING, 180, -740, 1.9)] as Stop)
    : t < big - 0.1 ? go(t, [more + 0.38, ...all(LANDING, 130)] as Stop, [oh + 0.1, ...room(LANDING, 245)] as Stop, [big - 0.1, ...room(LANDING, 225, 1.03)] as Stop)
    : t < but - 0.12 ? go(t, [big - 0.1, ...room(LANDING, 400, 1.12)] as Stop, [but, ...room(LANDING, 410, 1.18)] as Stop)
    : t < spot - 0.72 ? go(t, [but - 0.12, ...room(LANDING, -530, 1.2)] as Stop, [spot, ...room(LANDING, -520, 1.26)] as Stop)
    : go(t, [spot - 0.72, 960, 560, 1.03], [five - 0.3, 950, 570, 1.05], [five + 0.1, ...all(LANDING, 110)] as Stop, [POPIN - 0.02, ...all(LANDING, 90)] as Stop, [L(5), ...all(LANDING, 60)] as Stop);
  v = knock(knock(v, t, POPIN, 26, 0.55), t, oh + 0.02, 8, 0.3);
  const o = pr(t, spot - 0.12, spot + 0.08) * (1 - pr(t, five - 0.25, five));
  return <g><Paint /><Set id="landing" v={v} blur={t < more + 0.38 ? 0.8 : 0}><Ride t={t} q={LANDING} shadow drumBack={t > oh - 0.1 && t < POPIN + 0.1} panda={t < oh ? {lx: 0, ly: 0, feel: t > more + 0.12 ? 'laugh' : 'sly', grin: 1} : undefined} />
    <Beam x={at(LANDING, 420, 0)[0]} y={978} w={330} o={o} />
    {t > POPIN && t < POPIN + 0.8 && [...Array(12)].map((_, i) => { const p = cl((t - POPIN) / 0.7), g = -0.9 + i * 0.16; const x = 1080 + Math.cos(g) * 480 * eo(p), y = 660 + Math.sin(g) * 420 * eo(p); return <g key={i} transform={`translate(${x} ${y}) rotate(${(g * 180) / Math.PI}) scale(${(1 - p) * (0.7 + 0.6 * rnd(i))})`}>{i % 2 ? <path d="M-44 0L0 -9L44 0L0 9Z" fill="#ffd65c" stroke={INK} strokeWidth={4} strokeLinejoin="round" /> : <path d="M-30 16C-46 12 -40 -12 -24 -10C-20 -30 8 -32 14 -14C32 -20 42 8 26 16Z" fill="#fff8e4" stroke={INK} strokeWidth={4} strokeLinejoin="round" />}</g>; })}</Set></g>;
};

/* 5 ---- full */
const S5: React.FC<T> = ({t}) => {
  const stop = wd(5, 'Stop') - 0.2, but = wd(5, 'But') - 0.1, one = SAY[3][0], more = SAY[3][1];
  const v = t < stop ? go(t, [L(5) - 0.3, ...see(TOW, 77, -292, 1.93)] as Stop, [wd(5, 'six') + 0.35, ...see(TOW, 78, -292, 1.94)] as Stop, [wd(5, 'full'), ...see(TOW, 88, -290, 2.08)] as Stop, [stop, ...see(TOW, 88, -290, 2.1)] as Stop)
    : t < but ? go(t, [stop, ...room(TOW, -430, 1.16)] as Stop, [but, ...room(TOW, -425, 1.24)] as Stop)
    : go(t, [but, ...see(TOW, 190, -735, 2.1)] as Stop, [more + 0.3, ...see(TOW, 190, -740, 2.35)] as Stop);
  const near = t > one + 0.12 && t < more - 0.1;
  return <g><Paint /><Tower t={t} v={v} d={far(t)}><Ride t={t} q={TOW} panda={t > but ? {lx: t < but + 0.32 ? -1 : 0, ly: t < but + 0.32 ? 0.5 : 0, feel: near ? 'wink' : t > more ? 'laugh' : 'sly', grin: 1, head: near ? -8 : 0, l: t < but + 0.5 ? [-62, -58] : [-50, -118 - 8 * Math.sin(t * 9)]} : undefined}
    extra={t < stop && <g opacity={0.5}>{[[-352, -176], [-224, -176], [-96, -176], [26, -176], [148, -176]].map(([x, y], i) => <ellipse key={i} cx={x + 4} cy={y + 28} rx={50} ry={11} fill="#ffffff" opacity={0.55} />)}</g>} /></Tower></g>;
};

/* 6 ---- one ant */
const S6: React.FC<T> = ({t}) => {
  const a = antAt(t)!, small = wd(6, 'very'), but = wd(6, 'But') - 0.12, six = wd(6, 'Six'), no = wd(6, 'No'), so = wd(6, 'So');
  const v = t < but ? go(t, [L(6) - 0.3, ...room(LANDING, 245)] as Stop, [small - 0.05, ...room(LANDING, 275, 1.04)] as Stop, [small + 0.42, ...see(LANDING, 640, -60, 4)] as Stop, [but, ...see(LANDING, 640, -60, 4.3)] as Stop)
    : t < no - 0.01 ? go(t, [but, 1000, 560, 1.03], [six - 0.4, 990, 565, 1.05], [six + 0.1, ...all(LANDING, 110)] as Stop, [no, ...all(LANDING, 60)] as Stop)
    : go(t, [no, ...all(LANDING, 60)] as Stop, [wd(6, 'the', 1), ...all(LANDING, 62)] as Stop, [wd(6, 'the', 1) + 0.55, ...see(LANDING, 115, -254, 1.8)] as Stop, [so - 0.2, ...see(LANDING, 115, -254, 1.83)] as Stop, [L(7), ...see(LANDING, 100, -272, 1.86)] as Stop);
  const o = pr(t, but + 0.05, but + 0.25) * (1 - pr(t, six - 0.25, six)), light = pr(t, L(6), L(6) + 0.6) * (1 - pr(t, but, but + 0.2));
  return <g><Paint /><Set id="landing" v={v}>
    {light > 0 && <path d={`M1225 ${985 - 440}L2100 ${985 - 620}V1200L1225 985Z`} fill="#fff6b8" opacity={0.42 * light} />}
    <Ride t={t} q={LANDING} shadow panda={t < but ? {l: [-40 + 10 * Math.sin(t * 40), -60], feel: 'happy'} : undefined} />
    <Beam x={at(LANDING, 270, 0)[0]} y={975} w={215} o={o * 0.85} /><Beam x={at(LANDING, a.x + 6, 0)[0]} y={990} w={70} o={o} /></Set></g>;
};

/* 7 ---- ah, ah, choo */
const hatFly = (t: number, i: number): [number, number, number] => { const d = t - CHOO - 0.05; return [d, -1, i]; };
const S7: React.FC<T> = ({t}) => {
  const uh = L(7), tick = wd(7, 'Do'), h = ahAt(t), w = pr(t, CHOO, CHOO + 0.1);
  let v = t < AH[0] - 0.35 ? go(t, [uh - 0.3, ...see(TOW, 100, -272, 2.02)] as Stop, [tick, ...see(TOW, 110, -280, 2.06)] as Stop, [AH[0] - 0.35, ...see(TOW, 172, -345, 2.42)] as Stop)
    : t < CHOO ? go(t, [AH[0] - 0.35, ...all(TOW, 40, 0.93)] as Stop, [CHOO, ...all(TOW, 40, 0.97)] as Stop) : go(t, [CHOO, 960, 540, 1.03], [L(8), 960, 540, 1.05]);
  if (t < CHOO) v = {...v, z: v.z * (1 + 0.05 * h)};
  v = knock(v, t, CHOO, 46, 0.9); void hatFly;
  const gust = w * (1 - pr(t, CHOO + 0.75, CHOO + 1.1)), spots: P[] = [[-330, -260], [-202, -260], [-74, -260], [60, -240], [188, -240]];
  return <g><Paint /><Tower t={t} v={v} d={far(t) + 260 * pr(t, CHOO, CHOO + 0.5, eo)} blow={-1.3 * pr(t, CHOO, CHOO + 1, eo)} r={-3 * gust * Math.exp(-(t - CHOO) * 1.5)}>
    <Ride t={t} q={TOW} rot={5 * bump(t, CHOO, CHOO + 0.3) - 3 * bump(t, CHOO + 0.3, CHOO + 0.65)} />
    {t > CHOO + 0.05 && spots.map((s, i) => { const d = t - CHOO - 0.05, p = at(TOW, s[0], s[1]), x = p[0] - (420 + 160 * i) * d - 60 * d * d, y = p[1] - (760 + 90 * rnd(i)) * d + 380 * d * d; return <g key={i} transform={`translate(${x} ${y}) rotate(${-d * (400 + 90 * i)})`}>{i < 3 ? <Hat i={i} t={t} /> : <g stroke={INK} strokeWidth={4}><ellipse cy={4} rx={27} ry={7} fill={i > 3 ? '#7a5bd0' : '#e4578f'} /><path d="M-15 3C-15 -16 17 -16 17 3Z" fill={i > 3 ? '#7a5bd0' : '#e4578f'} /></g>}</g>; })}
    {t > CHOO && [...Array(18)].map((_, i) => { const d = t - CHOO - rnd(i) * 0.25; if (d < 0) return null; const p = at(TOW, 120 - rnd(i * 3) * 300, -220 - rnd(i * 5) * 160); return <path key={i} d="M0 0Q12 -18 0 -44Q-12 -18 0 0Z" fill={i % 2 ? '#fbeedb' : '#e59a55'} stroke={INK} strokeWidth={3} transform={`translate(${p[0] - (700 + 900 * rnd(i * 7)) * d} ${p[1] - 500 * d * (rnd(i * 9) - 0.2) + 160 * d * d}) rotate(${i * 50 - d * 500})`} />; })}
  </Tower><Streaks t={t} o={gust * 0.75} n={34} a={6} /></g>;
};

/* 8 ---- out fly the two hens */
const S8: React.FC<T> = ({t}) => {
  const roof = FLY[1] + 0.62, back_ = wd(8, 'Seven') - 0.16, now = wd(8, 'Now');
  if (t > roof && t < back_) {
    const p = (t - roof) / (back_ - roof);
    return <g><Paint /><Set id="roof" v={{cx: 960, cy: mix(470, 520, p), z: 1.1}} blur={0}>
      {/* the hats have found a place of their own */}
      {HATS.map((_, i) => <g key={i} transform={`translate(${[372, 462, 1512][i]} ${[392, 440, 402][i]}) rotate(${[-12, 16, 9][i]})`}><Hat i={i} t={t * 0.4} s={1.15} /></g>)}
      <Hen t={t} i={0} x={690 + sn(t, 2.4) * 26} y={mix(480, 670, p)} s={1.55} umb={1} rot={7 * sn(t, 1.7)} feel="happy" ly={0.6} hat={false} /><Hen t={t} i={1} x={1200 + sn(t, 2.4, 0.4) * 26} y={mix(440, 610, p)} s={1.55} umb={1} rot={7 * sn(t, 1.7, 0.5)} feel="laugh" wave={1} hat={false} /></Set></g>;
  }
  const v = t <= roof ? go(t, [L(8) - 0.3, 960, 540, 1.05], [FLY[0], 900, 470, 1.06], [roof, 860, 330, 1.2])
    : go(t, [back_, ...all(TOW, 40, 0.97)] as Stop, [now + 0.38, ...all(TOW, 40)] as Stop, [now + 0.92, ...see(TOW, 115, -254, 1.95)] as Stop, [L(9), ...see(TOW, 105, -250, 2.02)] as Stop);
  return <g><Paint /><Tower t={t} v={v} d={far(t) + 260} blow={-1.3 * (1 - pr(t, back_, back_ + 1))}><Ride t={t} q={TOW} /></Tower></g>;
};

/* 9, 10 ---- the pool */
const PF: P[] = [[1125, 925], [1350, 945], [1585, 962]];
const swim = (i: number, t: number): (FrogP & {on: boolean}) | null => {
  if (t < LEAP[i]) return null;
  const s = SPL[i], from = at(POOL, 400, 0);
  if (t < s) { const p = (t - LEAP[i]) / (s - LEAP[i]); return {x: mix(from[0], PF[i][0], p), y: mix(from[1], PF[i][1] - 20, p) - (330 + i * 60) * 4 * p * (1 - p) * 0.62, s: mix(0.76, 1.2, p), rot: 360 * p, jump: 1, arms: 1, feel: 'laugh', open: 0.6, hat: false, goggles: true, on: false}; }
  const up = pr(t, s + 0.42, s + 0.8, back); if (up <= 0) return null;
  const hold = t > wd(9, 'How') && t < TWO;
  return {x: PF[i][0] + sn(t, 3.1, i * 0.3) * 5, y: PF[i][1] + 54 + 190 * (1 - up) + sn(t, 1.7, i * 0.3) * 5, s: 1.25, feel: hold ? (i === 1 ? 'calm' : 'happy') : t < s + 1.5 ? 'laugh' : 'happy', open: t < s + 1.5 || t > TWO ? 0.5 : 0, lx: hold ? -0.8 : 0, ly: hold ? -0.5 : 0, hat: false, goggles: true, water: true, arms: 0.15, on: true};
};
const Pool: React.FC<{t: number; v: View; flags?: boolean; lens?: boolean; close?: boolean}> = ({t, v, flags = true, lens, close}) => {
  const F = [0, 1, 2].map((i) => (close ? null : swim(i, t))), five = wd(9, 'Five'), end = wd(10, 'elephant');
  const hand = (i: number): P => [PF[i][0] - 78, PF[i][1] - 34], fy = 640;
  return (
    <g><Paint /><Set id="pool" v={v}>
      {[...Array(22)].map((_, i) => <path key={i} d={`M${rnd(i) * 1900 + sn(t, 5, rnd(i * 3)) * 30} ${840 + rnd(i * 5) * 260}q30 ${8 * sn(t, 2, rnd(i))} ${60 + 60 * rnd(i * 7)} 0`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.2 + 0.5 * Math.abs(sn(t, 3, rnd(i * 9)))} />)}
      <Ride t={t} q={POOL} shadow />
      {F.map((f, i) => f && <g key={i}>{f.on && <g><ellipse cx={PF[i][0]} cy={PF[i][1] + 2} rx={104 + 9 * sn(t, 1.7, i * 0.3)} ry={20} fill="#eafcff" opacity={0.75} /></g>}<Frog t={t} i={i} {...(({on, ...r}) => { void on; return r; })(f)} />{f.on && <path d={`M${PF[i][0] - 84} ${PF[i][1] + 1}q42 22 84 10t84 -10`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.9} />}</g>)}
      {[0, 1, 2].map((i) => <Splash key={i} t={t} a={SPL[i]} x={PF[i][0]} y={PF[i][1]} s={[0.8, 1.15, 1.65][i]} n={[12, 18, 28][i]} />)}
      {/* the wave from the biggest splash that covers the wheel */}
      {t > SPL[2] - 0.02 && t < SPL[2] + 0.5 && [...Array(12)].map((_, i) => { const p = cl((t - SPL[2] - rnd(i) * 0.06) / 0.16), q = at(POOL, 0, ROOF - 82); return p < 1 && <circle key={i} cx={mix(PF[2][0] - 80, q[0] + (rnd(i * 3) - 0.5) * 90, p)} cy={mix(PF[2][1] - 150, q[1] + (rnd(i * 5) - 0.5) * 90, p) - 230 * 4 * p * (1 - p) * 0.5} r={14 + 16 * rnd(i * 7)} fill="#f4fdff" stroke="#6aaed0" strokeWidth={4} />; })}
      {flags && <><Flag t={t} q="5" hand={hand(0)} at={[PF[0][0] - 48, fy]} a={five} b={end} s={92} w={124} /><Flag t={t} q={t < wd(9, 'three', 2) ? '−' : '− 3'} hand={hand(1)} at={[PF[1][0] - 66, fy]} a={wd(9, 'take')} b={end} s={92} w={190} c="#3f8fdb" /><Flag t={t} q={t < TWO ? '= ?' : '= 2'} hand={hand(2)} at={[PF[2][0] - 66, fy]} a={wd(9, 'How')} b={end} s={92} w={190} /></>}
    </Set>
    {lens && t > SPL[2] + 0.08 && [...Array(11)].map((_, i) => { const a = SPL[2] + 0.08 + rnd(i) * 0.12, p = t - a, side = i % 2, x = side ? 1700 + rnd(i * 3) * 170 : 40 + rnd(i * 3) * 60 + (i % 3) * 20, y = 60 + rnd(i * 5) * 700 + 46 * p * p, r = (24 + 30 * rnd(i * 7)) * popIn(t, a, 0.16) * (1 - pr(t, a + 1.2, a + 2.6)); return r > 1 && <g key={i} transform={`translate(${x} ${y}) scale(${r / 30})`}><path d="M0 -34C16 -14 26 0 22 14C18 32 -18 32 -22 14C-26 0 -16 -14 0 -34Z" fill="#dff7ff" opacity={0.72} stroke="#8ecbe6" strokeWidth={3} /><ellipse cx={-8} cy={4} rx={5} ry={9} fill="#fff" /></g>; })}</g>
  );
};
const S9: React.FC<T> = ({t}) => {
  let v = go(t, [L(9) - 0.3, ...all(POOL, 130, 0.96)] as Stop, [wd(9, 'jump') - 0.1, ...all(POOL, 130)] as Stop, [LEAP[0] - 0.05, 960, 540, 1.03], [wd(9, 'How'), 960, 540, 1.03], [L(10), 930, 530, 1.06]);
  v = knock(v, t, SPL[2], 22, 0.5);
  return <Pool t={t} v={v} lens />;
};
/* 10 ---- two */
const S10: React.FC<T> = ({t}) => {
  const one = wd(10, 'elephant') - 0.1, and = wd(10, 'and') - 0.1;
  const v = t < one ? go(t, [L(10) - 0.32, 930, 530, 1.06], [one, 925, 525, 1.09]) : t < and ? go(t, [one, ...room(POOL)] as Stop, [and, ...room(POOL, -45, 1.03)] as Stop) : go(t, [and, ...see(POOL, -250, -225, 2.62)] as Stop, [L(11), ...see(POOL, -256, -222, 2.72)] as Stop);
  return <Pool t={t} v={v} close={t >= one} />;
};

/* 11 ---- in is add, out is take away; and the top */
const Paddle: React.FC<{x: number; y: number; k: number; q: string; c: string; r: number}> = ({x, y, k, q, c, r}) => k <= 0 ? null : <g data-word={q} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M0 0V-70" stroke={INK} strokeWidth={17} strokeLinecap="round" /><path d="M0 0V-70" stroke="#e8c48c" strokeWidth={9} strokeLinecap="round" /><g transform={`translate(0 -128) scale(${k})`}><circle r={72} fill="#fffaec" stroke={INK} strokeWidth={6} /><circle r={59} fill={c} stroke={INK} strokeWidth={3} /><Txt x={0} y={42} s={140} c="#fffaec">{q}</Txt></g></g>;
const Photo: React.FC<{id: string; x: number; y: number; r: number; k: number; q: Spot; children: any}> = ({id, x, y, r, k, q, children}) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y - (1 - k) * 860}) rotate(${r})`}>
    <path d="M-200 -280V-900M200 -280V-900" stroke={INK} strokeWidth={12} /><path d="M-200 -280V-900M200 -280V-900" stroke="#e6c48d" strokeWidth={6} />
    <rect x={-346} y={-286} width={692} height={572} rx={14} fill="#2b1a10" opacity={0.2} transform="translate(8 14)" /><rect x={-346} y={-286} width={692} height={572} rx={14} fill="#fffaf0" stroke={INK} strokeWidth={6} />
    <clipPath id={id}><rect x={-320} y={-260} width={640} height={520} rx={6} /></clipPath><g clipPath={`url(#${id})`}><g transform={`scale(.5) translate(${-at(q, -124, 0)[0]} ${-at(q, 0, -412)[1]})`}>{children}</g></g><rect x={-320} y={-260} width={640} height={520} rx={6} fill="none" stroke={INK} strokeWidth={5} />
    {[-200, 200].map((c) => <circle key={c} cx={c} cy={-273} r={11} fill="#efc055" stroke={INK} strokeWidth={5} />)}
  </g>
);
const Party: React.FC<{t: number; wow?: number; front?: boolean}> = ({t, wow = 0, front}) => {
  const hop = (i: number) => (wow ? 0 : 26 * Math.abs(Math.sin(t * 6 + i * 1.3)));
  return <g>
    {!front && [[1660, 905, 0], [1772, 965, 2], [1562, 995, 1]].map(([x, y, i]) => <g key={i}><ellipse cx={x} cy={y + 3} rx={58} ry={10} fill="#7d6f8f" opacity={0.28} /><Frog t={t} i={i} x={x} y={y - hop(i)} s={0.86} feel={wow ? 'shock' : 'laugh'} open={wow ? 0.35 : 0.5} arms={wow ? 0.3 : 1} hat={false} goggles wet lx={wow ? (x > 1300 ? -0.7 : 0.4) : 0} ly={wow ? -1 : 0} jump={hop(i) > 12 ? 0.4 : 0} /></g>)}
    {!front && [[1010, 905, 0]].map(([x, y, i]) => <g key={'h' + i}><ellipse cx={x} cy={y + 14} rx={54} ry={10} fill="#7d6f8f" opacity={0.28} /><Hen t={t} i={i} x={x} y={y} s={0.86} feel={wow ? 'calm' : 'happy'} hat={false} wave={wow ? 0 : i} umb={0} ly={wow ? -0.8 : 0.4} lx={wow ? 0.6 : 0} rot={wow ? 0 : 5 * sn(t, 0.8, i * 0.5)} /></g>)}
    {front && [[905, 1012, 1]].map(([x, y, i]) => <g key={'h' + i}><ellipse cx={x} cy={y + 14} rx={54} ry={10} fill="#7d6f8f" opacity={0.28} /><Hen t={t} i={i} x={x} y={y} s={0.86} feel={wow ? 'calm' : 'happy'} hat={false} wave={wow ? 0 : i} umb={0} ly={wow ? -0.8 : 0.4} lx={wow ? 0.6 : 0} rot={wow ? 0 : 5 * sn(t, 0.8, i * 0.5)} /></g>)}
  </g>;
};
const HatsUp: React.FC<T> = ({t}) => <>{HATS.map((_, i) => <g key={i} transform={`translate(${[372, 462, 1512][i]} ${[392, 440, 402][i]}) rotate(${[-12, 16, 9][i]})`}><Hat i={i} t={t * 0.4} s={1.15} /></g>)}</>;
const S11: React.FC<T> = ({t}) => {
  const inn = wd(11, 'Get', 1), add = wd(11, 'Add'), out = wd(11, 'Get', 2), take = wd(11, 'Take'), ding = wd(11, 'Ding'), cut = ding - 0.22;
  if (t < cut) {
    const q: Spot = {x: 960, y: 1590, s: 1}, a = Math.min(LAND0 + 1.75, LAND0 + Math.max(0, t - inn + 0.1) * 1.3), b = Math.min(FLY[1] + 0.55, FLY[0] - 0.3 + Math.max(0, t - out) * 0.95);
    return <g><Paint /><Tower t={t} v={{cx: 960, cy: 540, z: 1.03}} d={far(t) + 260}>
      <Ride t={t} q={q} panda={{x: 0, y: ROOF - 168, l: [-112, -162 - 14 * bump(t, add - 0.1, add + 0.35)], r: [112, -162 - 14 * bump(t, take - 0.1, take + 0.35)], lx: t < out ? -0.9 : 0.9, ly: -0.2, feel: t > take ? 'laugh' : 'happy', grin: 1, head: t < out ? -7 : 7}} topFront={<><Paddle x={-112} y={ROOF - 168 - 152} k={popIn(t, add)} q="+" c="#e8604c" r={-7 + 5 * bump(t, add, add + 0.5)} /><Paddle x={112} y={ROOF - 168 - 152} k={popIn(t, take)} q="−" c="#3f8fdb" r={7 - 5 * bump(t, take, take + 0.5)} /></>} />
    </Tower>
      <Photo id="ph1" x={386} y={440} r={-3 + sn(t, 4) * 0.5} k={pr(t, inn - 0.36, inn + 0.02, back)} q={LANDING}><Set id="landing" v={{cx: 960, cy: 540, z: 1}} blur={0}><Ride t={a} q={LANDING} shadow panda={{feel: 'laugh', lx: 0.5, ly: 0.8}} /></Set></Photo><Photo id="ph2" x={1534} y={440} r={3 + sn(t, 4, 0.4) * 0.5} k={pr(t, out - 0.36, out + 0.02, back)} q={PHOTO}><Tower t={b} v={{cx: 960, cy: 540, z: 1}} d={far(b) + 260}><Ride t={b} q={PHOTO} /></Tower></Photo></g>;
  }
  const up = pr(t, cut, ding + 0.12, eo), y = mix(1680, TOP_.y, up), party = wd(11, 'party');
  return <g><Paint /><Set id="roof" v={go(t, [cut, 960, 560, 1.03], [party, 960, 560, 1.03], [L(12), 960, 560, 1.03])} blur={0}><HatsUp t={t} />
    <clipPath id="floor"><rect x={-200} y={-900} width={2400} height={900 + 996} /></clipPath><Party t={t} /><g clipPath={up < 1 ? 'url(#floor)' : undefined}><Ride t={t} q={{...TOP_, y: y + 8 * bump(t, ding + 0.1, ding + 0.4)}} cables={false} shadow={up >= 1} panda={{feel: 'laugh', l: [-66, -176 + 12 * Math.sin(t * 13)], talk: 0.3, lx: 0}} /></g><Party t={t} front />
  </Set><Confetti t={t} a={party} x={1100} y={330} n={90} v={1500} life={4} /></g>;
};
const PHOTO: Spot = {x: 1084, y: 952, s: 1};
const LAND0 = wd(2, 'hop', 1) - 0.55;

/* 12 ---- one more! */
const S12: React.FC<T> = ({t}) => {
  const empty = wd(12, 'empty'), but = wd(12, 'But') - 0.15, one = SAY[4][0], more = SAY[4][1], who = wd(12, 'Who') - 0.12, whale = wd(12, 'whale', 1), well = wd(12, 'Well') - 0.08, last = wd(12, 'one', 2) - 0.05, only = wd(12, 'one', 3), card = LE(12) + 0.06;
  const it = wd(12, 'It') - 0.02, g = pr(t, it - 0.02, it + 0.3, eio), out = whale + 0.18, k = pr(t, out, out + 0.4, eio), rise = pr(t, who + 0.05, who + 0.55, eo);
  const win = at(TOP_, 0, -357), ws = mix(mix(2.55, 0.95, g), 0.86, k), W0: P = [win[0] + 270 * 2.55 + 10, win[1] + (1 - rise) * 900], wx = mix(mix(W0[0], win[0], g), 1125, k), wy = mix(mix(W0[1], win[1] - 0.95 * 268, g), 318, k) + sn(t, 3) * 6;
  const smile = mix(0.7, 1, k) * pr(t, it + 0.1, it + 0.5, back), gaze = t < it ? sn(t, 1.1) * 0.7 : 0;
  const Wh = t > who && <Whale t={t} steady={t < out + 0.6} x={wx} y={wy} s={ws} smile={Math.max(0, smile)} feel={t > out + 0.1 && t < out + 0.75 ? 'laugh' : 'happy'} lx={t < it ? gaze : t < well ? -0.3 : 0} ly={t > well ? 0.3 : 0} wave={bump(t, last, last + 1.4) + (t > card ? 0.5 + 0.3 * sn(t, 1.2) : 0)} />;
  const v = t < but ? go(t, [L(12) - 0.32, 960, 560, 1.03], [empty - 0.35, 960, 560, 1.03], [empty + 0.1, ...all(TOP_, 40, 0.97)] as Stop, [but, ...all(TOP_, 40)] as Stop)
    : t < who ? go(t, [but, ...see(TOP_, 200, -740, 2.6)] as Stop, [who, ...see(TOP_, 200, -745, 3)] as Stop)
    : t < out ? go(t, [who, ...all(TOP_, 0, 0.95)] as Stop, [out, ...all(TOP_, 0)] as Stop)
    : t >= well && t < last ? go(t, [well, ...see(TOP_, 600, -857, 1.4)] as Stop, [last, ...see(TOP_, 600, -860, 1.44)] as Stop) : go(t, [out, ...all(TOP_, 0)] as Stop, [out + 0.4, 960, 520, 1.03], [LE(12) + 6, 960, 520, 1.03]);
  const look = t < but + 0.34 ? -1 : t < but + 0.68 ? 1 : 0;
  const pd: any = t < but ? {lx: 0.9, ly: 0.5, feel: 'happy'} : t < who ? {lx: look, ly: 0, feel: t < but + 0.7 ? 'sly' : t < one ? 'calm' : t > more ? 'laugh' : 'happy', grin: t < but + 0.7 ? 0.1 : mix(0.1, 1, pr(t, but + 0.75, one)), l: t < one - 0.15 ? [-22, -86] : [-66, -170 + 14 * Math.sin(t * 15)], head: look * 6}
    : t < whale + 0.3 ? {lx: -0.5, ly: 0.6, feel: 'shock', grin: 0.2, l: [-60, -60]} : {lx: 0.8, ly: t > well ? 0 : -0.3, feel: t > only ? 'worry' : 'shock', grin: 0, sad: 0.6 * pr(t, whale + 0.25, whale + 0.5), l: t > well ? [-30, -108] : [-60, -60], head: 6};
  const peek = pr(t, card + 2.3, card + 2.7, back), o = pr(t, last, last + 0.2);
  const view = t > who ? <g transform={`scale(${1 / TOP_.s}) translate(${-TOP_.x} ${-TOP_.y})`}><rect width={1920} height={1080} fill="#8fd4f5" />{Wh}</g> : undefined;
  return (
    <g><Paint /><Set id="roof" v={knock(knock(v, t, who + 0.05, 12, 0.6), t, whale - 0.1, 14, 0.5)} blur={t > but && t < who ? 0.9 : 0} behind={Wh ? Wh : undefined}>
      <HatsUp t={t} /><Party t={t} wow={t > who ? 1 : 0} />
      {t > who && g < 0.6 && <rect x={-200} y={-200} width={2400} height={1500} fill="#4a7fc0" opacity={0.2 * rise * (1 - g / 0.6)} />}
      {/* the elephant and the ant are out in the sunshine now */}
      <Ride t={t} q={TOP_} cables={false} shadow drumBack={t < but} panda={pd} view={view} /><Party t={t} wow={t > who ? 1 : 0} front />
      <Beam x={wx} y={840} w={330} top={-600} o={0.55 * o * (1 - pr(t, card, card + 0.3))} />
    </Set>
    {t < LE(11) + 3.2 && <Confetti t={t} a={wd(11, 'party')} x={1100} y={330} n={90} v={1500} life={4} />}
    {t > card - 0.1 && <><Recap t={t} a={card - 0.05} rows={[
      {q: 'Get in? Add.  3 + 2 = 5', pic: <><Paint /><Frog t={t} i={0} x={-8} y={54 - 14 * Math.abs(sn(t, 1.3))} s={0.72} feel="laugh" open={0.5} arms={1} /></>},
      {q: 'Get out? Take away.  7 − 2 = 5', pic: <Hen t={t} i={0} x={-12} y={58} s={0.5} umb={1} feel="happy" hat={false} rot={5 * sn(t, 1.8)} />},
      {q: 'Big or small, each is one.', pic: <><Whale t={t} x={-32} y={-2} s={0.095} smile={1} feel="happy" wave={0.4 + 0.4 * sn(t, 1.4)} /><rect x={-104} y={52} width={150} height={60} fill="#fffaec" /><Ant t={t} x={34} y={54} s={0.72} feel="laugh" arms={1} bag={false} /></>}]} />
      {/* the panda looks round the side of the board, and never covers the writing */}
      {peek > 0 && <g><clipPath id="peek"><rect x={1776} y={0} width={144} height={1080} /></clipPath><g clipPath="url(#peek)"><Panda t={t} x={mix(1560, 1701, peek)} y={560} a={80} s={0.72} feel={t > card + 4 && t < card + 4.6 ? 'wink' : 'happy'} grin={1} l={[-92, -112]} r={[92, -112]} head={-6 + 4 * sn(t, 1.6)} tail={-0.4} /></g></g>}</>}</g>
  );
};
void eleAt; void ANTIN;

export const SCENES: Scene[] = [
  {C: S0}, {C: S1, k: 'cut'}, {C: S2, from: ['#ffd65c', 790, 560]}, {C: S3, k: 'cut'}, {C: S4, k: 'cut'}, {C: S5, from: ['#a8dff5', 1100, 560]}, {C: S6, from: ['#ff9480', 1180, 560]},
  {C: S7, k: 'dis'}, {C: S8, k: 'cut'}, {C: S9, from: ['#7fd8e6', 700, 500]}, {C: S10, k: 'cut'}, {C: S11, from: ['#ffd65c', 470, 420]}, {C: S12, k: 'cut'},
];
