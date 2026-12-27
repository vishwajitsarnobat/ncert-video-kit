// Scenes 0 to 9: the hungry boiler eats his way through the ship. One scene per line of script.txt.
import React from 'react';
import {Confetti, Glow, L, LE, Motes, Pic, Rays, Shimmer, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type P, type View} from '@kit';
import {CREAM, Hat, INK, Iris, Kid, Note, Paint, Puff, Set, Zing, at, bump, lin, popIn, ring, spot} from './cast';
import {Bholu, Hand, type Feel} from './boiler';
import {Anchor, Bank, Bell, Chair, Coaly, Door, Earth, Fish, Flag, Gull, Lump, NoodleLeg, OldPlant, Parcel, Piano, Sack, Sandglass, Seedling, Sheet, Snail, Stump, Thought, Tree} from './props';
import {Ship, Spray, Wheel} from './ship';
import {Pop, Txt} from './text';

export type T = {t: number};
/** the shots of one scene: each opens as a round window out of the one before, or as a hard cut */
export type Shot = {a: number; C: (t: number) => React.ReactNode; x?: number; y?: number; c?: string; cut?: boolean; d?: number};
export const Shots: React.FC<{t: number; list: Shot[]}> = ({t, list}) => {
  let i = 0;
  list.forEach((s, k) => { if (t >= s.a) i = k; });
  const s = list[i], d = s.d ?? 0.42, p = !i || s.cut ? 1 : pr(t, s.a, s.a + d, ei);
  return <g>{p < 1 && list[i - 1].C(t)}<Iris x={s.x ?? 960} y={s.y ?? 540} p={p} c={s.c ?? '#fff3d3'}>{s.C(t)}</Iris></g>;
};
/** a mouth that speaks between two moments */
export const talk = (t: number, a: number, b: number) => (t < a || t > b ? 0 : (0.16 + 0.3 * Math.abs(Math.sin((t - a) * 12.5)) + 0.12 * Math.sin((t - a) * 31)) * cl((t - a) / 0.08) * cl((b - t) / 0.1));
const FLOOR = 1000, BX = 960;
/** a thing that flies along an arc: p 0..1 */
export const arc = (p: number, a: P, b: P, h: number): P => [mix(a[0], b[0], p), mix(a[1], b[1], p) - Math.sin(p * Math.PI) * h];

/* ---- people on the ship: her decks are drawn for a captain 124 high ---- */
const CrewBow: React.FC<T & {mood?: any; who?: 'watch' | 'point' | 'hathold' | 'blush'; lx?: number}> = ({t, mood = 'happy2', who = 'point', lx = 0.4}) => (
  <g><Kid t={t} id="guests" x={478} y={-130} gh={118} mood={mood} lx={lx} shadow={false} /><Kid t={t} id={who} x={614} y={-134} gh={124} mood={mood} hat={who === 'point'} lx={lx} shadow={false} /></g>
);
/** his face behind the round window of the hull */
export const InWindow: React.FC<T & {feel?: Feel; lx?: number; ly?: number; open?: number; dial?: string}> = ({t, feel = 'happy', lx = 0, ly = 0, open = 0, dial}) => <Bholu t={t} x={0} y={96} s={0.32} head armless feel={feel} lx={lx} ly={ly} open={open} dial={dial} fire={0} />;

/* 0  This ship has just eaten its own piano. Now the captain is holding on to her hat. What went wrong? */
export const S0: React.FC<T> = ({t}) => {
  const gulp = wd(0, 'piano') + 0.08, now = wd(0, 'Now') - 0.1, hat = wd(0, 'hat') - 0.1, what = wd(0, 'What') - 0.1, hold = wd(0, 'holding'), hic = wd(0, 'wrong') + 0.12;
  const len = kf(t, [[0, 224], [0.35, 216], [0.6, 172], [1.0, 164], [1.25, 114], [1.65, 106], [1.95, 58], [2.35, 52], [gulp, 0]], eio), suck = [0.35, 1.0, 1.65, 2.35].reduce((n, a) => n + bump(t, a, a + 0.32), 0);
  const v = knock(fly(t, [[0, 900, 790, 2.1], [1.8, 896, 768, 1.95], [gulp, 890, 740, 1.75], [now, 900, 730, 1.7], [now + 0.75, 1110, 660, 1.32], [hat, 1130, 650, 1.4], [what, 1130, 650, 1.4], [what + 0.4, 1060, 660, 1.36], [8.2, 1050, 660, 1.42]]), t, gulp, 14);
  const dab = pr(t, gulp + 0.25, gulp + 0.5) * (1 - pr(t, now + 0.1, now + 0.45)), reach = pr(t, hold + 0.1, hat + 0.05, eio) * (1 - pr(t, what - 0.05, what + 0.12));
  const feel: Feel = t < gulp ? 'happy' : t < now ? 'proud' : t < what ? 'sly' : 'happy';
  const dx = Math.sin(t * 24) * 9 * bump(t, now + 0.45, what), r: P = dab > 0.02 ? [mix(240, 96 + Math.sin(t * 20) * 16, dab), mix(-150, -170, dab)] : [mix(240, 356 + dx, reach), mix(-150, -430, reach)];
  const hk = t - hic, key: P = [mix(0, 330, cl(hk / 0.6)), -200 - Math.sin(cl(hk / 0.6) * 3.14) * 190 + cl(hk / 0.6) * 190];
  const cap = t < hold ? 'worry' : t < what ? 'shock' : 'worry';
  return (
    <g>
      <Paint />
      <Set id="engine" v={v} blur={cl((v.z - 1.5) / 0.9) * 0.8}>
        <Sheet x={560} y={1010} a={-70} s={0.8} /><Sheet x={1180} y={1030} a={62} s={0.7} /><Chair x={440} y={985} s={0.8} a={0} />
        {[0, 1, 2].map((i) => { const q = (t * 0.16 + i * 0.37) % 1; return <Sheet key={i} x={[520, 1290, 700][i] + sn(t, 2.6, i * 0.3) * 60} y={mix(-60, 1040, q)} a={sn(t, 2.1, i * 0.4) * 36} s={0.62} />; })}
        <Kid t={t} id="hathold" x={1500} y={1010} gh={660} mood={cap} was={t < what ? 'worry' : 'shock'} since={t < what ? hold : what} lx={t > what ? 0 : -0.9} ly={t > what ? 0 : 0.2} lean={kf(t, [[hold, 0], [hat, 9], [what, 9], [what + 0.4, 3]])} dip={0.05 * bump(t, hold - 0.1, hold + 0.25)} />
        <Bholu t={t} x={860} y={FLOOR} s={1.05} feel={feel} was={t < now ? 'happy' : t < what ? 'proud' : 'sly'} since={t < now ? gulp : t < what ? now : what} pipe steam={0.5}
          open={t < gulp ? 0.2 + suck * 0.12 : t < now ? 0 : 0.42 * reach + 0.5 * bump(t, hic - 0.08, hic + 0.3)} tongue={t > hold && t < what ? cl(reach * 2) : 0} puff={cl(suck * 0.7 + 0.12 * +(t < gulp))} fat={0.35 + 0.5 * bump(t, gulp - 0.05, gulp + 0.9) * 0.6} piano={0.62 * bump(t, gulp, gulp + 0.62)}
          sq={0.09 * ring(t, gulp, 20, 5) + suck * 0.025 - 0.05 * bump(t, hic - 0.1, hic + 0.3)} a={kf(t, [[now + 0.2, 0], [hat, 7], [what - 0.05, 7], [what + 0.12, -2], [what + 0.4, 0]])}
          lx={t < gulp ? 0.1 : t < now ? sn(t, 1.4) * 0.2 : t < what ? kf(t, [[now, 0], [now + 0.7, 0.95]]) : kf(t, [[what, 0.95], [what + 0.15, 0]])} ly={t < gulp ? 0.75 : t < now ? 0.1 : t < what ? -0.45 : 0}
          r={r} rn={9} l={[-250, -150]} fire={1}
          food={<NoodleLeg t={t} x={14} y={-196} a={-16} len={len} bend={cl(len / 200)} />}
          front={<g>{dab > 0.02 && <Sheet x={r[0] - 26} y={r[1] - 4} s={0.72} a={-12 + Math.sin(t * 20) * 8} />}{hk > 0 && hk < 3 && <rect x={-12} y={-34} width={24} height={68} rx={5} fill="#fffdf4" stroke={INK} strokeWidth={5} transform={`translate(${key[0]} ${key[1] + (hk > 0.6 ? 190 : 0)}) rotate(${cl(hk / 0.6) * 450})`} />}</g>} />
        <Zing t={t} a={gulp} x={860} y={790} r={270} n={12} />
        {t > what && <Note x={960 + (t - what) * 60} y={560 - (t - what) * 60} s={0.9} c="#e4583f" o={bump(t, what, what + 1.4)} />}
      </Set>
    </g>
  );
};

/* ---- the river bed, and an anchor that dressed up ---- */
const Under: React.FC<T> = ({t}) => {
  const tie = wd(1, 'tie'), push = pr(t, tie - 0.35, tie + 0.02), away = pr(t, tie + 0.5, tie + 1.4, ei);
  const v = {cx: 960, cy: kf(t, [[15.6, 540], [tie - 0.6, 560], [tie, 590]]), z: kf(t, [[15.6, 1.02], [tie - 0.9, 1.08], [tie, 1.5], [tie + 1.2, 1.6]])};
  return (
    <g transform={`translate(960 540) scale(${v.z}) translate(${-v.cx} ${-v.cy})`}>
      <linearGradient id="deepw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d6f7f6" /><stop offset=".5" stopColor="#8adbe8" /><stop offset="1" stopColor="#4fb4d6" /></linearGradient>
      <rect x={-300} y={-300} width={2520} height={1700} fill="url(#deepw)" />
      <Rays x={960} y={-420} n={20} r={1900} c="#ffffff" o={0.3} a={sn(t, 9) * 4} />
      <path d="M-300 -300H2220V-40Q1700 70 1100 60Q500 66 -300 10Z" fill="url(#red)" stroke={INK} strokeWidth={9} /><path d="M-300 -34Q500 24 1100 18Q1700 26 2220 -80" stroke="#e8b84a" strokeWidth={15} fill="none" />
      <path d="M-300 900Q300 820 800 880T1700 860T2300 890V1400H-300Z" fill="#fbe2a6" stroke={INK} strokeWidth={6} /><path d="M-300 960Q400 900 1000 950T2300 950" stroke="#fff6da" strokeWidth={12} fill="none" />
      {[...Array(14)].map((_, i) => { const x = [90, 170, 250, 420, 500, 1360, 1450, 1560, 1640, 1720, 1820, 20, 1900, 340][i], h = 130 + 190 * rnd(i); return <path key={i} d={`M${x} 960Q${x - 46 + sn(t, 2.4, i * 0.13) * 34} ${960 - h * 0.5} ${x + sn(t, 2.4, i * 0.13 + 0.2) * 54} ${960 - h}Q${x + 34 + sn(t, 2.4, i * 0.13) * 34} ${960 - h * 0.5} ${x + 26} 960Z`} fill={`url(#leaf${'AB'[i % 2]})`} stroke={INK} strokeWidth={5} />; })}
      {[[330, 960, 60], [1500, 975, 74], [1620, 990, 46]].map(([x, y, r], i) => <path key={i} d={`M${x - r} ${y}Q${x - r} ${y - r} ${x} ${y - r}Q${x + r} ${y - r} ${x + r} ${y}Z`} fill={['#c9b2dc', '#a9cfe0', '#f0b3a0'][i]} stroke={INK} strokeWidth={6} />)}
      <Fish t={t} x={mix(-100, 760, ((t * 0.12) % 1))} y={300 + sn(t, 2) * 20} s={0.7} c="#ff8f7a" /><Fish t={t} x={1640 + sn(t, 5) * 90} y={620} s={0.55} c="#8fe08a" flip />
      {[...Array(9)].map((_, i) => <g key={i}><ellipse cx={960 + sn(t, 4) * 5} cy={56 + i * 34} rx={i % 2 ? 8 : 18} ry={26} fill="none" stroke={INK} strokeWidth={17} /><ellipse cx={960 + sn(t, 4) * 5} cy={56 + i * 34} rx={i % 2 ? 8 : 18} ry={26} fill="none" stroke="#b9b6c8" strokeWidth={8} /></g>)}
      <g transform={`rotate(${sn(t, 4) * 1.6} 960 40)`}><Anchor t={t} x={960} y={330} s={1.12} feel={t > tie + 0.16 ? 'happy' : 'proud'} lx={t > tie - 0.5 && t < tie + 0.15 ? 0.5 : 0} ly={t > tie - 0.5 && t < tie + 0.15 ? 0.5 : -0.05} tie={mix(21, 0, pr(t, tie - 0.12, tie + 0.08, back))} />
        <Fish t={t} x={mix(1960, 1120, push) + 700 * away + Math.sin(t * 34) * 6 * bump(t, tie - 0.14, tie + 0.2)} y={710 + sn(t, 1.3) * 8} s={1.05} flip={away < 0.03} lx={0.5} /></g>
      <Zing t={t} a={tie + 0.06} x={960} y={720} r={130} n={9} c="#fff3a6" />
      {[...Array(18)].map((_, i) => { const q = (t * (0.1 + 0.12 * rnd(i)) + rnd(i * 3)) % 1; return <circle key={i} cx={(rnd(i * 7) * 1300 + 1180) % 1920 + sn(t, 2, i) * 14} cy={mix(1100, -40, q)} r={7 + 13 * rnd(i * 2)} fill="#ffffff" fillOpacity={0.35} stroke="#fff" strokeWidth={4} />; })}
    </g>
  );
};

/* 1  This morning, all was well. The River Queen must reach the Lantern Festival by sunset. Everybody is dressed up. Even the anchor is wearing a tie. */
export const S1: React.FC<T> = ({t}) => {
  const name = wd(1, 'River') - 0.3, fest = wd(1, 'Lantern') - 0.35, dress = wd(1, 'Everybody') - 0.3, up = wd(1, 'dressed'), down = wd(1, 'Even') - 0.12;
  const sx = kf(t, [[L(1) - 0.4, 640], [fest + 0.5, 900]], lin), S = 0.78;
  const v = fly(t, [[L(1) - 0.4, 900, 560, 1.06], [name, 900, 560, 1.1], [name + 0.55, sx + 330, 800, 2.05], [fest + 0.5, sx + 330, 800, 2.2]]);
  const w = fly(t, [[fest, 960, 520, 1.45], [dress + 0.4, 960, 500, 1.06]]), u = fly(t, [[dress, 900, 560, 1.12], [up, 940, 560, 1.18], [down + 0.5, 960, 570, 1.24]]), d = pr(t, down, down + 0.5, eio);
  const list: Shot[] = [
    {a: 0, C: (t) => (
      <Set id="river" v={v}>
        <Glow x={1500} y={190} r={300} c="#fff3b0" o={0.8} /><circle cx={1500} cy={190} r={66} fill="url(#sunG)" stroke="#f0b03c" strokeWidth={5} />
        <Shimmer t={t} y0={790} y1={1060} c="#ffffff" o={0.5} />
        <Ship t={t} x={sx} y={905} s={S} wheel={t * 110} smoke={1} go={1} face={<InWindow t={t} feel="happy" lx={0.4} />} deck={<CrewBow t={t} />} />
        <Gull t={t} x={mix(1750, 1050, (t - 7.6) / 5)} y={330 + sn(t, 2.2) * 30} s={0.6} flap={1} flip />
      </Set>)},
    {a: fest, x: 1100, y: 500, c: '#ffd98a', C: (t) => (
      <Set id="landing" v={w}><Glow x={960} y={560} r={560} c="#fff0b0" o={0.55 + 0.15 * sn(t, 2.2)} />
        {[...Array(12)].map((_, i) => <Lantern key={i} t={t} x={150 + i * 150 + sn(t, 3, i * 0.2) * 14} y={kf(t, [[fest, 560 + 420 * rnd(i * 3)], [dress + 0.5, 180 + 420 * rnd(i * 3)]], lin)} s={0.4 + 0.35 * rnd(i * 5)} k={i} />)}
        <Sparks t={t} n={16} x={200} y={120} w={1520} h={640} c="#ffffff" r={18} /></Set>)},
    {a: dress, x: 960, y: 560, c: '#ffffff', C: (t) => (
      <g transform={`translate(0 ${-1080 * d})`}><Set id="deck" v={u}>
        <path d={'M' + [...Array(41)].map((_, i) => `${190 + i * 38.75} ${(150 + Math.abs(Math.sin((i / 20) * Math.PI)) * 52).toFixed(1)}`).join('L')} stroke={INK} strokeWidth={5} fill="none" />{[...Array(20)].map((_, i) => { const X = 230 + i * 76, Y = 150 + Math.abs(Math.sin(((X - 190) / 775) * Math.PI)) * 52; return <path key={i} d="M-24 0H24L0 56Z" transform={`translate(${X} ${Y}) rotate(${sn(t, 1.6, i * 0.17) * 9})`} fill={['#e4583f', '#ffc93c', '#2f8f6b', '#3a7fc4'][i % 4]} stroke={INK} strokeWidth={4} />; })}
        <Gull t={t} x={820} y={632} s={0.62} lx={0.3} />
        <g transform="translate(873 566)"><path d="M0 0L-22 -13V13ZM0 0L22 -13V13Z" fill="url(#red)" stroke={INK} strokeWidth={4} strokeLinejoin="round" /></g>
        <Kid t={t} id="point" hat x={560} y={1000} gh={650} mood="happy" lx={0.3} lean={2 * sn(t, 2.8)} />
        <Kid t={t} id="guests" x={1270} y={1005} gh={650} moods={['happy2', 'happy', 'laugh']} lx={0.1} lean={2.4 * sn(t, 1.5)} dip={0.02 * Math.abs(sn(t, 0.75))} />
        {t > up - 0.15 && <Sparks t={t} n={12} x={1050} y={600} w={520} h={360} c="#ffffff" r={24} />}
      </Set></g>)},
  ];
  return <g><Paint />{d < 1 && <Shots t={t} list={list} />}{d > 0 && <g transform={`translate(0 ${1080 * (1 - d)})`}><clipPath id="wet"><rect width={1920} height={1080} /></clipPath><g clipPath="url(#wet)"><Under t={t} /></g></g>}{d > 0 && d < 1 && <path d={`M0 ${1080 * (1 - d)}q120 -46 240 0t240 0t240 0t240 0t240 0t240 0t240 0t240 0V${1080 * (1 - d) + 26}H0Z`} fill="#fff" />}</g>;
};
/** a paper lantern */
export const Lantern: React.FC<T & {x: number; y: number; s?: number; k?: number}> = ({t, x, y, s = 1, k = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${sn(t, 3.1, k * 0.13) * 5}) scale(${s})`} strokeLinejoin="round"><circle r={96} fill="#fff0b0" opacity={0.35 + 0.1 * sn(t, 1.4, k * 0.3)} /><path d={k % 2 ? 'M-46 -52Q-66 0 -46 52H46Q66 0 46 -52Z' : 'M0 -56Q-62 -52 -62 0Q-62 52 0 56Q62 52 62 0Q62 -52 0 -56Z'} fill={['#ffb347', '#ff8a5c', '#ffd35c'][k % 3]} stroke="#8a4a2a" strokeWidth={5} /><ellipse rx={30} ry={38} fill="#fff6c8" opacity={0.75} /><path d="M-58 -18Q0 -6 58 -18M-58 18Q0 30 58 18" stroke="#8a4a2a" strokeWidth={3} fill="none" opacity={0.5} /><rect x={-26} y={-64} width={52} height={12} rx={4} fill="#8a4a2a" /><rect x={-26} y={52} width={52} height={12} rx={4} fill="#8a4a2a" /></g>
);

/* ---- the funnel and the gull: the end of line 2, the start of line 3 ---- */
const Funnel: React.FC<T> = ({t}) => {
  const a = wd(2, 'Burp') + 0.42, land = a + 0.62, v = knock(fly(t, [[a - 0.2, 1100, 560, 1.12], [land, 1200, 570, 1.2], [land + 0.7, 1330, 590, 1.42]]), t, land, 10), p = cl((t - a) / (land - a));
  const [X, Y] = arc(eio(p), [842, 590], [1500, 672], 330), on = t > land;
  return (
    <Set id="river" v={v}>
      <Ship t={t} x={1143} y={1955} s={1.9} smoke={t < a - 0.1 ? 1 : 0} wheel={t * 100} go={1} />
      <Puff t={t} a={a - 0.12} x={842} y={620} s={0.9} c="#e6e0ec" />
      <Gull t={t} x={1420} y={845} s={1.3 * (1 + 0.1 * ring(t, land, 24, 7))} ring={on ? 1 : 0} lx={on ? kf(t, [[land + 0.3, 0.9], [land + 0.5, 0]]) : -0.6} ly={on ? 0 : -0.7} wide={bump(t, land - 0.35, land + 0.5)} lid={on ? 0.42 * pr(t, land + 0.42, land + 0.6) : 0} />
      {!on && t > a - 0.1 && <g transform={`translate(${X} ${Y}) rotate(${p * 12}) scale(${mix(0.4, 1.3, p)})`}><ellipse rx={56} ry={22} fill="none" stroke={INK} strokeWidth={37} /><ellipse rx={56} ry={22} fill="none" stroke="#c3bccb" strokeWidth={27} /></g>}
      <Zing t={t} a={land} x={1510} y={700} r={120} n={10} c="#ffffff" />
    </Set>
  );
};

/* 2  Down below is Bholu, the boiler. He burns coal to make steam, and the steam turns the big wheels. But he never stops eating. Burp! */
export const S2: React.FC<T> = ({t}) => {
  const below = wd(2, 'below') - 0.05, burns = wd(2, 'burns') - 0.1, steam = wd(2, 'steam') - 0.25, turns = wd(2, 'steam', 2) - 0.15, but = wd(2, 'But') - 0.2, burp = wd(2, 'Burp'), out = burp + 0.58;
  const v = fly(t, [[below, 960, 690, 1.75], [below + 1, 960, 650, 1.38], [burns, 940, 650, 1.38], [burns + 0.4, 790, 600, 1.28], [steam, 850, 560, 1.34], [steam + 0.55, 950, 400, 1.72], [turns + 0.5, 960, 380, 1.85]]);
  const u = knock(fly(t, [[but, 940, 620, 1.2], [burp - 0.15, 960, 660, 1.26], [out, 960, 660, 1.3]]), t, burp, 26, 0.6);
  const lump = (a: number, i: number, d = 0.42) => { const p = (t - a) / d; if (p < 0 || p > 1) return null; const [x, y] = arc(p, [360, 360], [BX, 800], 130); return <Lump key={i + 'l' + a} x={x} y={y} k={i} a={p * 400} s={mix(1.1, 0.8, p)} />; };
  const first = [...Array(7)].map((_, i) => burns + 0.05 + i * 0.26), fast = [...Array(8)].map((_, i) => but + 0.02 + (i * (burp - 0.42 - but - 0.36)) / 7), munch = (l: number[]) => l.reduce((n, a) => n + bump(t, a + 0.36, a + 0.56), 0);
  const list: Shot[] = [
    {a: 0, C: (t) => <Under t={t} />},
    {a: below, x: 960, y: 640, c: '#f0bf4c', C: (t) => (
      <Set id="engine" v={v}>
        <Glow x={BX} y={760} r={520} c="#fff0c0" o={0.5} />
        <Bholu t={t} x={BX} y={FLOOR} s={1.05} pipe feel={t < burns ? 'happy' : 'hungry'} was="happy" since={burns} lx={t > burns && t < steam ? -0.8 : 0} ly={t > burns && t < steam ? -0.4 : t > steam ? -0.8 : 0} steam={pr(t, steam, steam + 0.4)} r={[290, -330]} rn={9} ra={Math.sin(t * 9) * 22 * (t < burns ? 1 : 0)} l={t < burns ? [-250, -150] : [-240, -330]}
          open={t < burns ? talk(t, below + 0.5, below + 1.1) : 0.45 + 0.3 * munch(first)} sq={0.03 * munch(first)} />
        {first.map((a, i) => lump(a, i))}
        {t > steam && <Puff t={t} a={steam + 0.1} x={BX} y={330} s={0.8} c="#ffffff" />}
      </Set>)},
    {a: turns, x: 960, y: 330, c: '#ffffff', C: (t) => {
      const w = fly(t, [[turns, 960, 640, 1.02], [but, 900, 620, 1.16]]);
      return <Set id="river" v={w}><Ship t={t} x={1840} y={800} s={2.6} wheel={(t - turns) * 210} go={1} face={<InWindow t={t} />} />
        {/* steam pushes the rod, the rod turns the wheel */}
        <Rod t={t} g={(t - turns) * 210} x={1840 - 330 * 2.6} y={800 - 26 * 2.6} /><Spray t={t} x={800} y={920} s={2.2} /><Shimmer t={t} y0={900} y1={1070} c="#fff" o={0.6} /></Set>;
    }},
    {a: but, x: 960, y: 620, c: '#e8935a', C: (t) => (
      <Set id="engine" v={u}>
        <Bholu t={t} x={BX} y={FLOOR} s={1.05} pipe steam={1} feel={t < burp - 0.32 ? 'hungry' : t < burp ? 'shock' : 'laugh'} was={t < burp ? 'hungry' : 'shock'} since={t < burp ? burp - 0.32 : burp + 0.24} fat={kf(t, [[but, 0], [burp - 0.3, 0.9], [burp, 1], [burp + 0.2, 0.6]])} lx={t < burp - 0.3 ? -0.6 : 0} ly={t < burp - 0.3 ? -0.3 : 0}
          open={t < burp - 0.32 ? 0.4 + 0.35 * munch(fast) : t < burp - 0.02 ? 0 : 0.95 * (1 - pr(t, burp + 0.3, burp + 0.45))} puff={t < burp ? pr(t, burp - 0.32, burp - 0.05) : 0} sq={0.04 * munch(fast) + 0.08 * pr(t, burp - 0.3, burp - 0.02) - 0.13 * bump(t, burp - 0.02, burp + 0.22)}
          l={[-285 - 30 * Math.sin(t * 22), -170]} r={[285 + 30 * Math.sin(t * 22 + 2), -170]} ln={9} rn={9} />
        {fast.map((a, i) => lump(a, i, 0.34))}
        <Pop t={t} a={burp - 0.06} b={out + 0.1} x={1440} y={420} s={104} r={-8} c="#ffb02e">Burp!</Pop>
      </Set>)},
    {a: out, x: 842, y: 560, c: '#ffffff', d: 0.3, C: (t) => <Funnel t={t} />},
  ];
  return <g><Paint /><Shots t={t} list={list} /></g>;
};
const Rod: React.FC<T & {g: number; x: number; y: number}> = ({t, g, x, y}) => {
  const q = ((g - 90) * Math.PI) / 180, X = x + Math.cos(q) * 200, Y = y + Math.sin(q) * 200, bx = x + 560 + Math.cos(q) * 200 * 0.5;
  return <g strokeLinecap="round"><rect x={x + 700} y={y - 62} width={300} height={124} rx={20} fill="url(#copperV)" stroke={INK} strokeWidth={8} />{[0, 1, 2].map((i) => { const p = (t * 2 + i / 3) % 1; return <circle key={i} cx={x + 720 + p * 200} cy={y - 60 - p * 90} r={16 + p * 26} fill="#fff" stroke="#9cc6d8" strokeWidth={3} opacity={1 - p} />; })}<path d={`M${bx} ${y}H${x + 720}`} stroke={INK} strokeWidth={40} /><path d={`M${bx} ${y}H${x + 720}`} stroke="#d6d4e0" strokeWidth={24} /><path d={`M${X} ${Y}L${bx} ${y}`} stroke={INK} strokeWidth={46} /><path d={`M${X} ${Y}L${bx} ${y}`} stroke="url(#brass)" strokeWidth={30} /><path d={`M${X} ${Y}L${bx} ${y}`} stroke="#f0bf4c" strokeWidth={28} />{[[X, Y], [bx, y]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={27} fill="url(#brassG)" stroke={INK} strokeWidth={7} />)}</g>;
};

/** the bell hangs in the engine room, at his right hand */
const BELL: P = [1375, 235], BS = 1.05;
const bellHand = (x: number, s: number, pull = 0): P => [(BELL[0] - x) / s, (BELL[1] + (262 + pull) * BS - FLOOR) / s];

/* 3  By noon, the coal is gone. "No problem," says Bholu. "Coal comes from nature. Nature will send more." He rings the bell. Ting! */
export const S3: React.FC<T> = ({t}) => {
  const inn = wd(3, 'the') - 0.35, gone = wd(3, 'gone'), no = wd(3, 'No') - 0.05, nat = wd(3, 'Coal', 2) - 0.1, send = wd(3, 'send'), he = wd(3, 'He') - 0.15, ting = wd(3, 'Ting');
  const v = knock(fly(t, [[inn, 960, 720, 1.5], [gone + 0.6, 990, 740, 1.55], [no, 960, 660, 1.35], [nat, 960, 640, 1.3], [nat + 0.5, 830, 560, 1.14], [he, 860, 560, 1.16], [he + 0.6, 1200, 540, 1.5], [ting, 1230, 520, 1.62], [LE(3) + 0.7, 1230, 520, 1.68]]), t, ting, 8);
  const shake = t < gone + 0.05 ? Math.sin(t * 30) * bump(t, inn + 0.2, gone + 0.1) : 0, put = pr(t, no - 0.15, no + 0.2), rope = pr(t, he + 0.15, he + 0.5), pull = 26 * bump(t, ting - 0.3, ting + 0.16);
  const cr = cl((t - gone + 0.06) / 0.5), hop = cl((t - gone - 0.44) / 0.3), crumb: P = cr < 1 ? arc(cr, [60, -140], [226, -8], 110) : [226 + hop * 40, -8 - Math.sin(hop * 3.14) * 34];
  const feel: Feel = t < gone ? 'calm' : t < no ? 'worry' : t < he ? 'proud' : 'happy', bub = popIn(t, nat, 0.4) * (1 - pr(t, he - 0.1, he + 0.15, ei));
  return (
    <g>
      <Paint />
      <Shots t={t} list={[{a: 0, C: (t) => <Funnel t={t} />}, {a: inn, x: 1300, y: 600, c: '#e8935a', C: (t) => (
        <g><Set id="engine" v={v}>
          <Bell x={BELL[0]} y={BELL[1]} s={BS} swing={24 * ring(t, ting, 11, 1.1)} pull={pull} />
          <Bholu t={t} x={BX} y={FLOOR} s={1.05} pipe steam={0.35} feel={feel} was={t < no ? 'calm' : t < he ? 'worry' : 'proud'} since={t < no ? gone : t < he ? no : he}
            lx={t < gone - 0.05 ? 0 : t < no ? 0.65 : t < nat ? 0 : t < he ? -0.75 : t < ting + 0.25 ? 0.85 : 0.5} ly={t < no ? 0.95 : t < nat ? 0 : t < he ? -0.6 : t < ting + 0.25 ? -0.2 : -0.95}
            open={talk(t, no, no + 0.55) + talk(t, nat + 0.05, wd(3, 'nature') + 0.45) + talk(t, wd(3, 'nature', 2), wd(3, 'more') + 0.4)} sq={0.015 * shake}
            l={put < 1 ? [mix(-168 + shake * 14, -250, put), mix(-86, -150, put)] : t > nat && t < he ? [-300, -330 + 12 * Math.sin(t * 8)] : [-250, -150]} ln={t > nat && t < he ? 1 : 9}
            r={rope > 0 ? [mix(240, bellHand(BX, 1.05)[0], rope), mix(-150, bellHand(BX, 1.05, pull)[1], rope)] : put < 1 ? [mix(168 + shake * 14, 250, put), mix(-86, -150, put)] : t < nat ? [270, -300 + 14 * Math.sin(t * 13)] : [250, -150]} rn={rope > 0.9 ? 0 : 9} ra={rope > 0.5 ? 0 : undefined}
            hold={<g>{put < 1 && <Sack empty full={0.45} x={mix(shake * 16, -420, put)} y={mix(6, 6, put) - Math.sin(put * 3.14) * 70} s={1.12} a={shake * 7} />}{cr > 0 && <Lump x={crumb[0]} y={crumb[1]} s={0.34} a={cr * 300} />}</g>} />
          {put >= 1 && <Sack empty full={0.2} x={BX - 420 * 1.05} y={FLOOR + 6} s={1.12} />}
          <Zing t={t} a={gone + 0.44} x={BX + 237} y={990} r={36} n={7} />
          <Zing t={t} a={ting} x={BELL[0]} y={BELL[1] + 100} r={150} n={14} d={0.6} /><Zing t={t} a={ting + 0.16} x={BELL[0]} y={BELL[1] + 100} r={200} n={14} d={0.6} c="#fff3a6" />
          <Thought t={t} x={400} y={330} k={bub} r={235} from={[760, 520]}>
            <g transform="translate(-340 -220) scale(0.36)"><Pic id="river" x={-96} y={-54} w={2112} /></g>
            <path d="M-400 120Q-60 60 400 130V320H-400Z" fill="url(#grass)" stroke={INK} strokeWidth={5} /><Tree t={t} x={-190} y={150} s={0.72} c="leafA" happy={t > send} lx={0.8} seed={1} /><Tree t={t} x={-60} y={132} s={0.52} c="leafC" happy={t > send} seed={3} />
            {/* nature hands over a parcel with one lump of coal: that is what he imagines */}
            <g transform={`translate(${mix(40, 190, pr(t, send - 0.15, send + 0.35, back))} ${150 - 90 * bump(t, send - 0.15, send + 0.35)})`}><Lump x={0} y={-104} s={0.95} /><Parcel x={0} y={0} s={0.95} /></g>
          </Thought>
        </Set></g>)}]} />
    </g>
  );
};

/** the picture that comes twice: the still river, the ship and the quay in front */
export const QUAY = 1000;
/* 4  They wait. A snail goes by. It waves. Ting, ting! */
export const S4: React.FC<T> = ({t}) => {
  const wave = wd(4, 'waves') - 0.15, stop = wave - 0.05, go = wave + 0.75, x = kf(t, [[L(4) - 0.35, 60], [stop, 1010], [go, 1030], [LE(4) + 0.8, 1720]], lin), t1 = wd(4, 'Ting'), t2 = wd(4, 'ting', 2);
  const look = cl((x - 760) / 500, -1, 1);
  return (
    <g>
      <Paint />
      <Set id="river" v={{cx: 960, cy: 540, z: 1.02}}>
        <Ship t={t * 0.6} x={660} y={806} s={0.74} face={<InWindow t={t} feel={t > t1 ? 'shock' : 'flat'} lx={look} ly={0.5} />} deck={<CrewBow t={t} who="watch" mood="sour" lx={look} />} roof={<Gull t={t} x={170} y={-584} s={0.72} ring={1} lid={t > wave && t < go ? 0.1 : 0.82} lx={0.6} ly={0.7} />} />
        <Zing t={t} a={t1} x={714} y={778} r={76} n={11} /><Zing t={t} a={t2} x={714} y={778} r={92} n={11} />
        <Bank t={t} y={QUAY} seed={1} />
        <Snail t={t} x={x} y={QUAY + 6} s={0.98} crawl={t > stop && t < go ? 0 : 1} wave={pr(t, wave, wave + 0.15) * (1 - pr(t, go - 0.15, go))} lx={t > stop && t < go ? 0 : 0.7} happy={t > wave + 0.1 && t < go - 0.1} />
      </Set>
    </g>
  );
};

/* ---- how coal forms, drawn on the label. A picture, not to scale ---- */
const Made: React.FC<T> = ({t}) => {
  const b = wd(5, 'buried') - 0.05, d = wd(5, 'deep') - 0.02, i_ = wd(5, 'inside') - 0.02, coal = wd(5, 'earth') - 0.05;
  const hit = [b + 0.16, d + 0.16, i_ + 0.16], P_ = kf(t, [[hit[0], 430], [hit[0] + 0.12, 300], [hit[1], 300], [hit[1] + 0.12, 195], [hit[2], 195], [hit[2] + 0.12, 112]], eo), base = 910, k = P_ / 430, dark = pr(t, coal - 0.2, coal + 0.15);
  const v = knock(knock(knock(fly(t, [[wd(5, 'Coal') - 0.2, 960, 600, 1.18], [b, 960, 560, 1.08], [coal, 960, 620, 1.12], [coal + 0.8, 960, 680, 1.28]], 0.5), t, hit[0], 16, 0.25), t, hit[1], 16, 0.25), t, hit[2], 16, 0.25);
  const bed = (n: number, h: number, c: string) => { const y1 = base - P_ - n * 150, y = mix(-500, y1, pr(t, hit[n] - 0.17, hit[n], ei)); return t < hit[n] - 0.17 ? null : <g key={n}><path d={`M-200 ${y - h}Q300 ${y - h - 24} 800 ${y - h}T1500 ${y - h + 6}T2200 ${y - h}V${y + 40}H-200Z`} fill={c} stroke={INK} strokeWidth={7} />{[...Array(13)].map((_, i) => <ellipse key={i} cx={i * 160 + rnd(i + n) * 90} cy={y - h * (0.25 + 0.5 * rnd(i * 3 + n))} rx={14 + 12 * rnd(i)} ry={9} fill="#fff" opacity={0.35} />)}</g>; };
  const top = base - P_ - 450;
  return (
    <Set id="river" v={v} blur={1}>
      <rect x={-96} y={-54} width={2112} height={1188} fill="#fff3cf" opacity={0.5} />
      {[...Array(9)].map((_, i) => <g key={i} opacity={0.32 * (1 - pr(t, hit[2], coal))}><OldPlant t={t} kind={i} x={i * 235 + 40} y={770} s={0.9} /></g>)}
      <path d={`M-200 ${base - 40 * k}H2200V${base + 10}H-200Z`} fill="#9fd9d2" stroke={INK} strokeWidth={0} opacity={1 - dark} />
      <g transform={`translate(0 ${base}) scale(1 ${k * 0.95})`} opacity={1 - dark}>{[150, 390, 610, 850, 1090, 1330, 1560, 1790].map((x, i) => <OldPlant key={x} t={t} kind={i} x={x} y={0} s={1.24 + 0.14 * rnd(i)} />)}</g>
      {dark > 0 && <g opacity={dark}><rect x={-200} y={base - P_} width={2400} height={P_ + 4} fill="#4a4458" stroke={INK} strokeWidth={6} />{[...Array(30)].map((_, i) => <Lump key={i} x={i * 70 - 20} y={base - P_ * (0.3 + 0.4 * rnd(i))} k={i} s={1.05} a={i * 50} />)}</g>}
      <rect x={-200} y={base} width={2400} height={400} fill="#cbb2cf" stroke={INK} strokeWidth={7} /><path d="M-200 955Q400 930 1000 950T2200 948" stroke="#e6d6ea" strokeWidth={10} fill="none" />
      {bed(2, 150, '#cf9a66')}{bed(1, 150, '#f0cf96')}{bed(0, 150, '#e0a98a')}
      {hit.map((h, i) => <Puff key={i} t={t} a={h} x={420 + i * 520} y={base - 300 - i * 90} s={1.5} c="#fff3d8" />)}
      {t > coal && <g><path d={`M-200 ${top - 10}Q600 ${top - 34} 1200 ${top - 8}T2200 ${top - 10}V${top + 26}H-200Z`} fill="url(#grass)" stroke={INK} strokeWidth={6} opacity={dark} /><Sparks t={t} n={14} x={300} y={base - 110} w={1320} h={100} c="#ffffff" r={24} /></g>}
      {t > coal + 0.05 && <g transform={`translate(960 ${base + 4}) scale(${popIn(t, coal + 0.05)})`}><Coaly t={t} x={0} y={0} s={0.46} arms={false} /></g>}
      <Txt x={1490} y={1018} s={46} c={INK}>not to scale</Txt>
    </Set>
  );
};

/* 5  Then Ira, the engineer, finds the label. Coal is made from plants, buried deep inside the earth. Ready in, oh. Millions of years. The captain checks her watch. */
export const S5: React.FC<T> = ({t}) => {
  const IX = 470, IY = 1010, GH = 640, find = wd(5, 'finds') - 0.05, lab = wd(5, 'label') - 0.12, dive = wd(5, 'Coal') - 0.18, back_ = wd(5, 'earth') + 0.5, ready = wd(5, 'Ready') - 0.05, oh = wd(5, 'oh') - 0.05, mil = wd(5, 'Millions') - 0.12, cap = wd(5, 'The', 4) - 0.05, chk = wd(5, 'checks'), wat = wd(5, 'watch');
  const LN = kf(t, [[L(5), 2], [find, 5], [lab, 7], [lab + 0.3, 0], [oh, 0], [oh + 0.12, -4], [oh + 0.5, -2]]), DP = 0.05 * bump(t, lab - 0.08, lab + 0.2), [lx, ly] = at('label', IX, IY, GH, 572, 354, LN, DP), [rx, ry] = at('label', IX, IY, GH, 716, 318, LN, DP);
  const un = pr(t, mil, mil + 0.55, eio), len = 700 * un, A = -8, bonk = mil + 0.5;
  const v = knock(fly(t, [[L(5) - 0.4, 700, 700, 1.35], [find, 640, 720, 1.5], [lab + 0.2, 600, 620, 1.75], [dive, lx, ly, 2.6], [dive + 0.4, lx, ly, 5], [back_ - 0.1, lx, ly, 3], [ready + 0.35, lx - 10, ly - 20, 2.35], [oh, 590, 560, 1.95], [mil, 600, 570, 1.8], [mil + 0.6, 1050, 610, 1.24], [LE(5) + 0.6, 1056, 616, 1.25]]), t, bonk, 12);
  const holding = t > lab, eyes = t > mil ? 0.9 : 0.4, sh = Math.sin(t * 42) * bump(t, wat - 0.02, wat + 0.42);
  const inside = pr(t, dive, dive + 0.4, ei) * (1 - pr(t, back_, back_ + 0.28, eio)), [px, py] = spot(v, lx, ly);
  return (
    <g>
      <Paint />
      {inside < 1 && <Set id="engine" v={v}>
        <Bell x={BELL[0]} y={BELL[1] - 120} s={0.9} swing={sn(t, 3) * 2} />
        <Kid t={t} id="watch" x={1640} y={1010} gh={GH} mood={t > wat + 0.45 ? 'sour' : t > chk ? 'worry' : 'calm'} was={t > wat + 0.45 ? 'worry' : 'calm'} since={t > wat + 0.45 ? wat + 0.45 : chk} lx={t > wat + 0.5 ? -0.7 : 0.4} ly={t > wat + 0.5 ? 0 : 0.95} lean={sh * 3} dip={0.012 * Math.abs(sh)} />
        {/* she shakes the watch: is it broken? */}
        <Zing t={t} a={wat} x={at('watch', 1640, 1010, GH, 362, 443)[0]} y={at('watch', 1640, 1010, GH, 362, 443)[1]} r={54} n={9} /><Zing t={t} a={wat + 0.22} x={at('watch', 1640, 1010, GH, 362, 443)[0]} y={at('watch', 1640, 1010, GH, 362, 443)[1]} r={64} n={9} />
        <Bholu t={t} x={1130} y={FLOOR} s={0.92} feel={t < oh ? 'calm' : t < mil + 0.3 ? 'worry' : 'shock'} was={t < mil + 0.3 ? 'calm' : 'worry'} since={t < mil + 0.3 ? oh : mil + 0.3} lx={t < mil ? -0.85 : kf(t, [[mil, -0.85], [mil + 0.55, 0.2]])} ly={-0.6} open={t > mil + 0.5 ? 0.42 : 0} fire={0} l={[-250, -150]} r={[250, -150]} />
        <Sack empty full={0.12} x={690} y={1006} s={1} />
        <Kid t={t} id={holding ? 'label' : 'worry'} x={IX} y={IY} gh={GH} flip={!holding} mood={t < find ? 'worry' : t < oh ? 'happy2' : 'shock'} was={t < oh ? 'worry' : 'happy2'} since={t < oh ? find : oh} lx={t < lab ? 0.9 : t > mil + 0.3 && t < cap ? 0.9 : 0.5} ly={t < lab ? 0.9 : 0.5} lean={LN} dip={DP} />
        <Puff t={t} a={lab} x={rx - 60} y={ry} s={0.7} />
        {holding && (
          <g transform={`translate(${lx} ${ly}) rotate(${A})`}><Txt x={0} y={-3} s={36} c={INK}>Ready</Txt><Txt x={0} y={34} s={36} c={INK}>in:</Txt></g>
        )}
        {t > mil && (
          <g transform={`translate(${rx - 4} ${ry + 6}) rotate(${A})`} strokeLinejoin="round">
            <path d={`M0 -56H${len}V60H0Z`} transform="translate(6 12)" fill="#2b1a10" opacity={0.18} /><clipPath id="roll"><rect x={-3} y={-60} width={len + 3} height={124} /></clipPath>
            <path d={`M0 -56H${len}V60H0Z`} fill="#fbe9c4" stroke={INK} strokeWidth={5} /><path d={`M8 -48H${len}M8 52H${len}`} stroke="#e0bf86" strokeWidth={4} />
            <g clipPath="url(#roll)"><Txt x={346} y={26} s={72} c="#c23b2a">millions of years</Txt></g>
            <g transform={`translate(${len} 2)`}><ellipse rx={mix(34, 13, un)} ry={64} fill="#f3d9a6" stroke={INK} strokeWidth={5} /><path d={`M0 -40Q${mix(18, 6, un)} 0 0 40`} stroke="#b98a5a" strokeWidth={4} fill="none" /></g>
          </g>
        )}
      </Set>}
      <Iris x={px} y={py} p={inside} c={CREAM}><Made t={t} /></Iris>
    </g>
  );
};

/* 6  But Bholu cannot wait. He eats the doors. He eats the chairs. He eats the piano. Burp! What a lovely tune. */
export const S6: React.FC<T> = ({t}) => {
  const no = wd(6, 'cannot') - 0.1, d1 = wd(6, 'doors') + 0.12, d2 = wd(6, 'chairs') + 0.12, d3 = wd(6, 'piano') + 0.12, burp = wd(6, 'Burp'), tune = wd(6, 'What');
  const v = knock(knock(knock(knock(fly(t, [[L(6) - 0.4, 1040, 640, 1.42], [no, 1010, 660, 1.5], [wd(6, 'He') - 0.1, 940, 600, 1.12], [d1, 940, 620, 1.2], [d2, 960, 620, 1.22], [d3 - 0.4, 960, 600, 1.12], [d3, 960, 630, 1.26], [d3 + 0.5, 960, 660, 1.36], [burp, 960, 650, 1.3], [tune + 0.3, 960, 650, 1.32], [tune + 0.9, 1185, 610, 1.15], [LE(6) + 0.7, 1188, 610, 1.16]]), t, d1, 14), t, d2, 18), t, d3, 30, 0.6), t, burp, 18);
  const fly_ = (a: number, d: number, from: P, spin: number, El: React.ReactNode, h = 120, s0 = 1, key = 0) => { const p = cl((t - a + d) / d); if (t < a - d || p >= 1) return null; const [x, y] = arc(ei(p) * 0.5 + p * 0.5, from, [0, -170], h); return <g key={key} transform={`translate(${x} ${y}) rotate(${spin * p}) scale(${mix(s0, 0.16, p ** 2.4)})`}>{El}</g>; };
  const near = (a: number, d = 0.3) => pr(t, a - d, a - d * 0.4, eo) * (1 - pr(t, a, a + 0.1)), gape = Math.max(near(d1), near(d2, 0.42), near(d3, 0.6));
  const chew = [d1, d2].reduce((n, a) => n + (t > a + 0.12 && t < a + 0.5 ? Math.abs(Math.sin((t - a) * 17)) * 0.16 : 0), 0), song = t > burp && t < LE(6) + 0.4;
  const bells = [0, 0.27, 0.54].map((q) => L(6) + 0.28 + q), sw = bells.reduce((n, a) => n + 22 * ring(t, a, 11, 2.2), 0), onRope = 1 - pr(t, no + 0.35, no + 0.6), pull = bells.reduce((n, a) => n + 26 * bump(t, a - 0.12, a + 0.1), 0);
  const feel: Feel = t < no ? 'flat' : t < d3 + 0.1 ? 'hungry' : t < burp - 0.3 ? 'shock' : t < burp + 0.2 ? 'shock' : 'laugh';
  return (
    <g>
      <Paint />
      <Set id="engine" v={v}>
        <Bell x={BELL[0]} y={BELL[1]} s={BS} swing={sw} pull={pull} />{bells.map((a, i) => <Zing key={i} t={t} a={a} x={BELL[0]} y={BELL[1] + 100} r={140 + i * 16} n={12} d={0.35} />)}
        <Kid t={t} id="guests" x={1712} y={1005} gh={640} moods={t < d3 ? ['worry', 'shock', 'worry'] : t < burp ? ['shock', 'shock', 'shock'] : ['happy', 'laugh', 'laugh']} was="shock" since={burp + 0.25} lx={-0.8} lean={t > tune - 0.2 ? 4.5 * Math.sin((t - tune) * 6.2) : 0} />
        <Bholu t={t} x={BX} y={FLOOR} s={1.05} pipe steam={t > d1 ? 0.8 : 0} feel={feel} was={t < d3 ? 'flat' : t < burp ? 'hungry' : 'shock'} since={t < d3 ? no : t < burp ? d3 + 0.1 : burp + 0.2} fire={t < d1 ? 0.25 : 1} keys={song ? 1 : 0}
          fat={kf(t, [[d1, 0], [d1 + 0.15, 0.4], [d2, 0.4], [d2 + 0.15, 0.8]])} piano={t < d3 ? 0 : pr(t, d3 + 0.02, d3 + 0.4, back)}
          open={t > burp ? (song ? 0.62 + 0.12 * Math.sin(t * 15) : 0.1) : Math.max(gape, chew)} puff={Math.max(chew * 3, pr(t, burp - 0.35, burp - 0.05) * (1 - +(t > burp)))} tongue={t > no && t < d1 - 0.3 ? 0.8 : 0}
          sq={0.02 * Math.sin(t * 40) * bump(t, no, no + 0.8) + [d1, d2, d3].reduce((n, a, i) => n + (0.08 + i * 0.03) * ring(t, a, 19, 5), 0) + 0.07 * pr(t, burp - 0.35, burp - 0.04) * (t < burp ? 1 : 0) - 0.1 * bump(t, burp, burp + 0.3)} a={t > tune - 0.2 ? 3 * Math.sin((t - tune) * 6.2) : 0}
          lx={t < no ? 0.8 : t < d1 ? -0.8 : t < d2 ? 0.8 : t < d3 ? 0 : 0} ly={t < no ? -0.9 : t < d3 ? 0 : t < burp - 0.3 ? 0.95 : 0}
          r={onRope > 0.02 ? [mix(250, bellHand(BX, 1.05)[0], onRope), mix(-300, bellHand(BX, 1.05, pull)[1], onRope)] : t < d3 + 0.1 ? [270, -330 - 30 * Math.sin(t * 14)] : [300, -150]} rn={onRope > 0.9 ? 0 : 9} ra={onRope > 0.5 ? 0 : undefined} l={t < no + 0.2 ? [-250, -150] : t < d3 + 0.1 ? [-270, -330 + 30 * Math.sin(t * 14)] : [-300, -150]} ln={9}
          food={<g>
            {[0, 1].map((i) => fly_(d1 - 0.16 + i * 0.16, 0.5, [-880, -260 - i * 60], 330, <Door x={0} y={165} />, 150, 0.95, i))}
            {[0, 1, 2].map((i) => fly_(d2 - 0.24 + i * 0.12, 0.46, [700 + i * 60, -920 + i * 50], -460, <Chair x={0} y={125} s={1.05} />, 30, 1, i))}
            {fly_(d3, 0.78, [-900, -240], -14, <Piano t={t} play x={0} y={210} s={1.18} />, 170, 1, 9)}
          </g>} />
        {[d1, d2, d3].map((a, i) => <g key={i}><Zing t={t} a={a} x={BX} y={790} r={230 + i * 50} n={11 + i * 2} /><Puff t={t} a={a} x={BX} y={990} s={1.4 + i * 0.6} /></g>)}
        {song && [...Array(9)].map((_, i) => { const a = burp + 0.05 + i * 0.19, p = (t - a) / 1.5; return p < 0 || p > 1 ? null : <Note key={i} x={BX + (i % 2 ? 1 : -1) * (330 + 160 * p) + Math.sin(p * 9 + i) * 30} y={700 - 480 * p} s={1.25} a={Math.sin(p * 8 + i) * 16} two={i % 3 === 1} c={['#e4583f', '#3a7fc4', '#2f8f6b', '#b0569b'][i % 4]} o={1 - p ** 3} />; })}
        <Pop t={t} a={burp} b={tune + 0.35} x={480} y={410} s={116} r={-8} c="#ffb02e">Burp!</Pop>
      </Set>
    </g>
  );
};

/** the saloon doorway with its two doors gone */
export const Gone: React.FC = () => (
  <g strokeLinejoin="round"><path d="M66 262L308 282L316 880L70 1006Z" fill="#8d7ba6" stroke={INK} strokeWidth={6} /><path d="M106 330L268 340L272 760L108 830Z" fill="#b9a6cf" /><path d="M70 1006L316 880L272 760L108 830Z" fill="#cdbcdc" /><path d="M140 380L236 386V520L140 526Z" fill="#fff3c4" stroke="#e8b84a" strokeWidth={6} />
    {[[80, 380], [84, 800], [300, 380], [306, 760]].map(([x, y], i) => <path key={i} d={`M${x - 8} ${y}l22 ${i % 2 ? 12 : -10}v24l-22 ${i % 2 ? -8 : 8}Z`} fill="url(#brass)" stroke={INK} strokeWidth={4} />)}</g>
);

/* 7  Now there is nothing left. The big wheels stop. And the sun is going down. */
export const S7: React.FC<T> = ({t}) => {
  const none = wd(7, 'nothing') - 0.1, left = wd(7, 'left'), wh = wd(7, 'The') - 0.2, stop = wd(7, 'stop'), sun = wd(7, 'And') - 0.25;
  const v = fly(t, [[L(7) - 0.4, 900, 560, 1.06], [none, 900, 580, 1.14], [wh + 0.4, 880, 620, 1.3]]), u = fly(t, [[wh, 960, 640, 1.25], [stop + 0.2, 960, 640, 1.02], [sun + 0.4, 960, 640, 1.02]]);
  const g = kf(t, [[wh, 0], [wh + 0.45, 55], [stop - 0.3, 92], [stop, 106], [stop + 0.22, 99], [stop + 0.45, 101]], eio), gold = kf(t, [[wh, 0.35], [sun, 0.5], [LE(7), 0.95]]);
  const cup = pr(t, none, none + 0.35), take = pr(t, left - 0.02, left + 0.4, ei), hx = 1020, hy = mix(1300, 905, cup) + 420 * take, ball = (t - L(7)) / 2.7;
  return (
    <g><Paint /><Shots t={t} list={[
      {a: 0, C: (t) => (
        <Set id="deck" v={v} gold={0.18}><Gone />
          <Gull t={t} x={1560} y={632} s={0.7} ring={1} lx={-0.7} ly={0.5} lid={0.35} flip />
          <Kid t={t} id="hathold" x={700} y={985} gh={640} mood="worry" lx={0.5} ly={0.6} lean={1.5 * sn(t, 3)} /><Kid t={t} id="guests" x={1360} y={985} gh={640} moods={['worry', 'worry', 'sour']} lx={-0.6} ly={0.6} />
          <g transform={`translate(${mix(1980, 60, ball)} ${1010 - Math.abs(Math.sin(t * 5)) * 46}) rotate(${-t * 200}) scale(1.35)`} strokeLinecap="round" fill="none">{[...Array(9)].map((_, i) => <ellipse key={i} rx={38} ry={16 + i * 2.4} transform={`rotate(${i * 40})`} stroke={i % 2 ? '#9a6a34' : '#d2a25c'} strokeWidth={5.5} />)}</g>
          {/* the last teacup, and who takes it */}
          <Cup x={hx} y={t < left ? 1000 : hy + 95} />
          <g><path d={`M${hx + 30} 1200Q${hx + 80} ${hy + 130} ${hx + 30} ${hy + 40}`} stroke={INK} strokeWidth={42} fill="none" strokeLinecap="round" /><path d={`M${hx + 30} 1200Q${hx + 80} ${hy + 130} ${hx + 30} ${hy + 40}`} stroke="#c97745" strokeWidth={29} fill="none" strokeLinecap="round" /><Hand x={hx + 24} y={hy + 26 + (t < left ? 0 : 0)} s={1.1} a={190} n={t > left - 0.1 ? 0 : 9} /></g>
        </Set>)},
      {a: wh, x: 700, y: 700, c: '#ffd98a', C: (t) => (
        <Set id="river" v={u} gold={gold}><Ship t={t} x={1840} y={800} s={2.6} wheel={g} go={0.8 * (1 - pr(t, wh, stop))} bare face={<InWindow t={t} feel="worry" lx={-0.8} />} />
          {[0, 1, 2].map((i) => { const q = cl((t - stop - 0.1 - i * 0.22) / 0.5); return q <= 0 || q >= 1 ? null : <path key={i} d="M0 -22Q14 0 0 10Q-14 0 0 -22Z" fill="#8fd6f0" stroke={INK} strokeWidth={4} transform={`translate(${800 + i * 150} ${900 + q * q * 160})`} />; })}</Set>)},
      {a: sun, x: 960, y: 560, c: '#ffd98a', d: 0.6, C: (t) => <Drift t={t} gold={gold} sun={sun} />},
    ]} /></g>
  );
};
const Cup: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x} ${y})`} strokeLinejoin="round"><ellipse cy={0} rx={52} ry={9} fill="#fffdf4" stroke={INK} strokeWidth={5} /><path d="M-32 -52H32Q32 -6 0 -6Q-32 -6 -32 -52Z" fill="#fffdf4" stroke={INK} strokeWidth={5} /><path d="M32 -42Q56 -40 46 -22Q40 -14 26 -16" fill="none" stroke={INK} strokeWidth={6} /><path d="M-30 -38H30" stroke="#e8b84a" strokeWidth={6} /></g>;
/** the quiet picture: she drifts in gold light */
export const Drift: React.FC<T & {gold: number; sun: number}> = ({t, gold, sun}) => {
  const v = fly(t, [[sun, 960, 560, 1.12], [LE(7) + 0.8, 960, 560, 1.03]]), y = kf(t, [[sun, 380], [LE(7) + 0.8, 610]], lin);
  return (
    <Set id="river" v={v} gold={gold}><Glow x={1290} y={y} r={520} c="#fff0b0" o={0.85} /><clipPath id="hor"><rect x={0} y={0} width={1920} height={735} /></clipPath><g clipPath="url(#hor)"><circle cx={1290} cy={y} r={92} fill="url(#sunG)" stroke="#f5a93c" strokeWidth={6} /></g>
      <Shimmer t={t} y0={775} y1={1050} x0={1120} x1={1460} c="#fff3b8" o={0.9} n={50} /><Shimmer t={t} y0={780} y1={1060} c="#ffe6a0" o={0.5} />
      <Ship t={t} x={mix(640, 690, (t - sun) / 3)} y={900} s={0.78} bare glow={0.6} face={<InWindow t={t} feel="worry" lx={0.7} ly={-0.3} />} deck={<CrewBow t={t} who="hathold" mood="worry" />} roof={<Gull t={t} x={170} y={-584} s={0.72} ring={1} lid={0.5} lx={0.8} />} /></Set>
  );
};

/* ---- the forest on the bank ---- */
export const TREES: [number, number, number, string][] = [[1050, 878, 0.92, 'leafA'], [1240, 850, 0.78, 'leafC'], [1410, 884, 1.0, 'leafB'], [1590, 852, 0.8, 'leafA'], [1760, 888, 0.96, 'leafC'], [1146, 834, 0.6, 'leafB'], [1500, 830, 0.6, 'leafB'], [1680, 832, 0.62, 'leafA']];
/** back = 0..1, one step back */
export const Forest: React.FC<T & {back?: number; lift?: number; fear?: number; lx?: number; ly?: number; happy?: boolean}> = ({t, back: b = 0, lift = 0, fear = 0, lx = 0, ly = 0, happy}) => (
  <g strokeLinejoin="round">
    <path d="M900 1140Q880 960 960 880Q1080 800 1300 812T2100 800V1140Z" fill="url(#grass)" stroke={INK} strokeWidth={7} /><path d="M915 1030Q930 930 990 890" stroke="#eaffc0" strokeWidth={12} fill="none" />
    {[...Array(22)].map((_, i) => <path key={i} d={`M${980 + i * 46} ${930 + rnd(i) * 120}q-3 -20 -11 -28m11 28q5 -18 12 -24`} stroke="#4f8f3a" strokeWidth={5} fill="none" />)}
    {[...TREES].map((q, i) => ({q, i})).sort((a, c) => a.q[1] - c.q[1]).map(({q: [x, y, s, c], i}) => <Tree key={i} t={t} seed={i} x={x + b * 96} y={y - 3} s={s} c={c} lift={lift} fear={fear} lx={lx} ly={ly} step={b} happy={happy} />)}
  </g>
);
/** he looks out of a hatch in the bow: drawn on the deck of the ship */
export const Hatch: React.FC<Omit<React.ComponentProps<typeof Bholu>, 'x' | 'y'>> = (q) => <g><Bholu {...q} x={470} y={-52} s={0.46} head shadow={false} /></g>;

/* 8  Then Bholu sees a forest. "Trees grow back!" he says. True. But a tree needs years, and Bholu needs lunch. Eat too fast, and there is no forest. The trees take one step back. */
export const S8: React.FC<T> = ({t}) => {
  const sees = wd(8, 'sees') - 0.1, fo = wd(8, 'a') - 0.1, say = wd(8, 'Trees'), true_ = wd(8, 'True') - 0.25, yrs = wd(8, 'years'), and = wd(8, 'and') - 0.05, lunch = wd(8, 'lunch'), eat = wd(8, 'Eat') - 0.1, nof = wd(8, 'no') - 0.05, tr = wd(8, 'The') - 0.3, one = wd(8, 'one'), step = wd(8, 'step');
  const v = fly(t, [[L(8) - 0.4, 960, 560, 1.03], [sees, 860, 590, 1.18], [fo + 0.4, 820, 600, 1.26]]);
  const u = fly(t, [[fo, 1300, 620, 1.3], [say - 0.3, 1260, 630, 1.26], [say + 0.1, 760, 650, 1.62], [true_ + 0.4, 800, 650, 1.66]]), w = fly(t, [[true_, 960, 640, 1.3], [yrs, 960, 600, 1.2], [eat, 960, 570, 1.08], [eat + 0.4, 960, 540, 1.02], [tr + 0.4, 960, 540, 1.04]]);
  const z = knock(fly(t, [[tr, 1230, 600, 1.28], [one, 1240, 610, 1.32], [LE(8) + 0.7, 1230, 620, 1.36]]), t, step + 0.3, 14);
  const green = pr(t, wd(8, 'forest') - 0.45, wd(8, 'forest') - 0.15), dial = green > 0.5 ? '#bff2a0' : '#fffbea', grow = kf(t, [[wd(8, 'tree') - 0.1, 0], [yrs - 0.05, 0.2], [yrs + 0.25, 0.56]]);
  const day = cl((t - wd(8, 'But')) / (yrs + 0.3 - wd(8, 'But'))) * 4, dd = day % 1, up = pr(t, and + 0.05, and + 0.45, back), SHIP = {x: 190, y: 925, s: 0.95, name: false}, b = pr(t, step - 0.02, step + 0.34, eio), lift = pr(t, one - 0.25, one - 0.02, back) * (1 - pr(t, step + 0.36, step + 0.5)), fear = pr(t, tr + 0.35, tr + 0.55);
  const bub = popIn(t, eat, 0.4) * (1 - pr(t, tr - 0.05, tr + 0.3, ei));
  return (
    <g><Paint /><Shots t={t} list={[
      {a: 0, C: (t) => (
        <Set id="river" v={v} gold={0.42}><Shimmer t={t} y0={790} y1={1060} c="#ffe9a8" o={0.6} />
          <Ship t={t} x={560} y={745} s={2.5} bare name={false} face={<InWindow t={t} feel={t > sees ? 'hungry' : 'worry'} lx={t > sees ? 0.95 : -0.2} ly={-0.1} dial={dial} />} />
          {green > 0 && <Glow x={740} y={650} r={260} c="#c8ff9a" o={0.5 * green} />}</Set>)},
      {a: fo, x: 740, y: 650, c: '#a5e08a', C: (t) => (
        <Set id="river" v={u} gold={0.3}><Shimmer t={t} y0={790} y1={1060} x1={900} c="#ffe9a8" o={0.6} /><Forest t={t} happy={t < say} lx={-0.9} ly={0.1} fear={pr(t, wd(8, 'back') + 0.1, wd(8, 'back') + 0.35) * 0.7} />
          <Ship t={t} {...SHIP} bare deck={<Hatch t={t} feel={t > wd(8, 'says') ? 'sly' : 'happy'} lx={0.9} dial="#bff2a0" open={talk(t, say, wd(8, 'back') + 0.3)} tongue={t > wd(8, 'says') ? 1 : 0} r={[300, -400]} rn={1} ra={80} l={[-240, -260]} ln={9} fire={0} />} /></Set>)},
      {a: true_, x: 960, y: 620, c: '#d9f0a0', C: (t) => {
        const eatn = (i: number) => t > eat + 0.32 + i * 0.17;
        return <Set id="river" v={w} blur={1}>
          {day < 4 && day > 0 && <g><Glow x={mix(-60, 1980, dd)} y={520 - Math.sin(dd * 3.14) * 400} r={300} c="#fff3b0" o={0.8} /><circle cx={mix(-60, 1980, dd)} cy={520 - Math.sin(dd * 3.14) * 400} r={78} fill="url(#sunG)" stroke="#f5a93c" strokeWidth={6} /></g>}
          <path d="M-200 900Q500 850 960 868T2120 880V1200H-200Z" fill="url(#grass)" stroke={INK} strokeWidth={7} />
          {/* lunch looks at the diner */}
          <Seedling t={t} x={1010} y={876} s={mix(1.5, 1.7, grow)} grow={grow} face={t > and + 0.25 ? 'shock' : 'happy'} lx={t > and ? -1 : 0} ly={t > and ? -0.3 : 0} />
          <Zing t={t} a={yrs + 0.05} x={1010} y={690} r={120} n={9} c="#a5e08a" />
          {up > 0 && <Bholu t={t} x={500} y={mix(2000, 1190, up)} s={1.24} head feel={t < nof ? 'hungry' : 'worry'} was="hungry" since={nof} lx={t < eat ? 0.95 : 0.8} ly={t < eat ? 0.6 : -0.7} open={t < eat ? 0.36 : t < nof ? 0.2 + 0.25 * Math.abs(Math.sin(t * 14)) : 0} tongue={t < eat ? 1 : 0} fire={0} sq={0.03 * Math.sin(t * 38) * bump(t, lunch - 0.1, lunch + 0.5)} r={[300, -150]} l={[-260, -260]} rn={0} ln={0}
            hold={<g><Fork x={300} y={-90} /></g>} />}
          <Thought t={t} x={1370} y={400} k={bub} r={300} from={[860, 700]} sx={1.45} sy={0.9}>
            <g transform="translate(-450 -300) scale(0.48)"><Pic id="river_blur" x={-96} y={-54} w={2112} /></g><path d="M-520 110Q-60 70 520 116V400H-520Z" fill="url(#grass)" stroke={INK} strokeWidth={5} />
            {[-330, -165, 0, 165, 330].map((x, i) => <g key={x}>{eatn(i) ? <Stump x={x} y={168 + (i % 2) * 26} s={0.95} /> : <Tree t={t} seed={i} x={x} y={168 + (i % 2) * 26} s={0.78} c={['leafA', 'leafC', 'leafB'][i % 3]} fear={0.8} lx={i ? -0.8 : 0.2} />}<Puff t={t} a={eat + 0.32 + i * 0.17} x={x} y={40} s={0.8} c="#f2ffd8" /></g>)}
            {t > nof && <path d="M0 0Q18 -30 52 -26Q46 6 0 0Z" fill="#c9a24e" stroke={INK} strokeWidth={4} transform={`translate(${mix(-300, 300, (t - nof) / 1.1)} ${-60 + sn(t, 0.9) * 40}) rotate(${t * 160})`} />}
          </Thought>
        </Set>;
      }},
      {a: tr, x: 1200, y: 560, c: '#a5e08a', C: (t) => (
        <Set id="river" v={z} gold={0.3}><Shimmer t={t} y0={790} y1={1060} x1={900} c="#ffe9a8" o={0.6} /><Forest t={t} lx={-1} ly={0.1} fear={fear} lift={lift} back={b} />
          {TREES.slice(0, 5).map(([x, y], i) => <Puff key={i} t={t} a={step + 0.34} x={x + 90} y={y} s={0.7} c="#fffbe0" />)}
          <Ship t={t} {...SHIP} bare deck={<Hatch t={t} feel={t > step + 0.3 ? 'worry' : 'hungry'} was="hungry" since={step + 0.3} lx={0.95} dial="#bff2a0" open={t < step ? 0.25 : 0} tongue={t < step ? 1 : 0} r={[330, -330]} rn={9} ra={80} l={[-240, -260]} fire={0} />} /></Set>)},
    ]} /></g>
  );
};
const Fork: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x} ${y})`} strokeLinecap="round" strokeLinejoin="round">{[[INK, 24], ['#dfe3ee', 12]].map(([c, w]) => <path key={c as string} d="M0 40V-160M-34 -250V-190Q-34 -160 0 -160Q34 -160 34 -190V-250M0 -160V-250" stroke={c as string} strokeWidth={w as number} fill="none" />)}</g>;

/* 9  So do not only ask, "Does it come from nature?" Ask, "How soon can nature make it again?" */
export const S9: React.FC<T> = ({t}) => {
  const nat = wd(9, 'nature') - 0.12, does = wd(9, 'Does') - 0.1, how = wd(9, 'How') - 0.1, soon = wd(9, 'soon'), make = wd(9, 'make') - 0.05, again = wd(9, 'again') - 0.05;
  const v = fly(t, [[L(9) - 0.4, 960, 520, 1.18], [does, 960, 530, 1.13], [does + 0.6, 960, 540, 1.09], [how, 960, 560, 1.06], [LE(9) + 0.7, 960, 570, 1.09]]), sw = 13 * ring(t, L(9), 9, 1) + 13 * ring(t, nat, 9, 1.2);
  const drop = (d: number) => mix(-700, 0, pr(t, nat - 0.25 + d, nat + 0.12 + d, back)), g1 = kf(t, [[how, 0], [how + 0.3, 1]]), run = pr(t, soon + 0.1, make, lin), turn2 = pr(t, make + 0.12, make + 0.36), run2 = pr(t, make + 0.4, again + 0.4, lin), grow = kf(t, [[make - 0.05, 0], [make + 0.2, 0.55], [again, 0.55], [again + 0.25, 1]], back);
  const X1 = 730, X2 = 1210, Y = 640;
  return (
    <g><Paint />
      <Set id="deck" v={v}><Gone /><Glow x={970} y={420} r={620} c="#fffbe0" o={0.6} />
        <Gull t={t} x={1425} y={632} s={0.55} flip lx={0.5} ly={-0.3} lid={0.2} wide={t > nat ? bump(t, nat, nat + 0.8) : 0} />
        <Bell x={970} y={62} s={1.5} swing={sw} rope={90} /><Zing t={t} a={nat} x={970} y={210} r={210} n={14} />
        <Kid t={t} id="worry" x={410} y={1005} gh={660} flip mood={t < does ? 'calm' : t < how ? 'worry' : 'happy2'} was={t < how ? 'calm' : 'worry'} since={t < how ? does : how} lx={t < does ? 0 : 0.9} ly={-0.3} lean={3 * bump(t, does, does + 0.6)} />
        <Kid t={t} id="watch" x={1650} y={1005} gh={660} mood={t > again ? 'sour' : 'worry'} lx={t > again ? -0.7 : 0.3} ly={t > again ? 0 : 0.9} />
        {t > nat - 0.3 && <g>
          <path d={`M${X1 - 20} ${330 + drop(0) * 0.9}H${X2 + 20}`} stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d={`M${X1 - 20} ${330 + drop(0) * 0.9}H${X2 + 20}`} stroke="#d99a56" strokeWidth={14} strokeLinecap="round" />
          {/* both come from nature: both hang from the bell */}
          {[X1, X2].map((x, i) => <g key={x} transform={`rotate(${Math.sin((t - nat) * 5 + i) * 5 * Math.exp(-(t - nat) * 1.2)} ${x} 330)`}><path d={`M${x} ${336 + drop(i * 0.08)}V${Y - (i ? 170 : 130) + drop(i * 0.08)}`} stroke={INK} strokeWidth={13} /><path d={`M${x} ${336 + drop(i * 0.08)}V${Y - (i ? 170 : 130) + drop(i * 0.08)}`} stroke="#fff3d3" strokeWidth={6} />
            {i ? <Coaly t={t} x={x} y={Y + 20 + drop(0.08)} s={0.72} arms={false} /> : <g transform={`translate(${x} ${Y + drop(0)})`}><path d="M-86 -44L0 -132L86 -44" stroke={INK} strokeWidth={9} fill="none" /><Seedling t={t} x={0} y={-30} s={1.18} grow={grow} face="happy" lx={0} /><path d="M-90 -46H90L68 34H-68Z" fill="url(#red)" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><rect x={-100} y={-60} width={200} height={28} rx={9} fill="#ff9c84" stroke={INK} strokeWidth={6} /></g>}</g>)}
        </g>}
        {g1 > 0 && <g><g transform={`translate(${X1} ${mix(1300, 860, pr(t, how, how + 0.35, back))})`}><Sandglass t={t} x={0} y={0} s={1} run={turn2 > 0.99 ? run2 : run} turn={turn2 < 0.99 ? turn2 * 180 : 0} /></g><g transform={`translate(${X2} ${mix(1300, 860, pr(t, how + 0.08, how + 0.43, back))})`}><Sandglass t={t} x={0} y={0} s={1} run={0.03} slow /></g></g>}
        <Zing t={t} a={make} x={X1} y={560} r={150} n={12} c="#a5e08a" /><Zing t={t} a={again} x={X1} y={540} r={180} n={12} c="#a5e08a" />
      </Set></g>
  );
};
