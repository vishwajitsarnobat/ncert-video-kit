// "Is It Really Half?"  One scene per line of script.txt. Every moment hangs on a spoken word (wd); every cut comes from geo.ts.
import React from 'react';
import {Confetti, Glow, L, LE, Motes, Rays, Shimmer, Spark, Sparks, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type Mood, type P, type Scene, type View} from '@kit';
import {Txt} from './text';
import {
  Banner, Boat, Bowl, Crown, Drop, Fish, Flag, Flat, Fork, Fountain, Hand, INK, Iris, Kid, Marigold, Mithu, Paint, Plate, Puff, Roti, Set, Splash, Stamp, TY, Table, Thali, Umbrella,
  beakAt, boing, bump, lin, popIn, spot, uid, type Id,
} from './cast';
import {BIGGER, BOTTOM, CARPET, CRUMB, CUTS, DISC, LEFT, QUARTERS, RIGHT, SMALLER, TOP, WILD, middle} from './geo';

type T = {t: number};
export const SARI = {rose: '#e4617a', gold: '#f0a51e', violet: '#7a4db0', jade: '#2aa292'};
const start = (i: number) => (i ? L(i) - 0.32 : 0);
const Air: React.FC<T & {n?: number; c?: string}> = ({t, n = 22, c = '#fff3bf'}) => <Motes t={t} n={n} c={c} o={0.6} r={3.4} />;
const Halo: React.FC<T & {x: number; y: number; r?: number; o?: number; rays?: number}> = ({t, x, y, r = 420, o = 1, rays = 0.16}) =>
  o <= 0 ? null : <g opacity={o}><Glow x={x} y={y} r={r} c="#fffbe0" o={0.9} />{rays > 0 && <Rays x={x} y={y} n={16} r={r * 2.4} c="#fff6cf" o={rays} a={t * 7} />}</g>;

/* ================= the terrace: two queens in front, two behind, Imran between them, and the table ================= */
type Q = {sulk?: boolean; bare?: boolean; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; lean?: number; dip?: number; chew?: number; seed?: number};
const queen = (t: number, who: 'queen' | 'twin' | 'cousin' | 'jade', q: Q) => {
  const at = {queen: [385, 1000, 600, 0], twin: [1535, 1000, 600, 1], cousin: [668, 912, 575, 0], jade: [1252, 912, 575, 1]}[who] as [number, number, number, number], {sulk, bare, mood = 'happy2', ...z} = q;
  return <Kid t={t} id={(who + (sulk ? 'sulk' : bare ? 'bare' : '')) as Id} x={at[0]} y={at[1]} gh={at[2]} flip={!!at[3]} seed={at[0] / 500} mood={sulk ? 'sour' : mood} was={sulk ? 'sour' : z.was} {...z} />;
};
const Terrace: React.FC<T & {v: View; dry?: number; up?: number; droop?: number; jet?: number; rose?: Q; gold?: Q; violet?: Q; jade?: Q; boy?: {id: Id; x?: number; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; lean?: number; dip?: number} | null; behind?: any; top?: any; over?: any; blur?: number}> = ({t, v, dry = 0, up = 1, droop = 0, jet = 1, rose = {}, gold = {}, violet, jade, boy, behind, top, over, blur}) => (
  <Set id="terrace" v={v} dry={dry} blur={blur}>
    {dry < 0.5 && <Shimmer t={t} y0={640} y1={716} x0={430} x1={1490} n={26} c="#ffffff" o={0.55 * (1 - dry * 2)} />}
    {[820, 1100].map((x, i) => <Fountain key={x} t={t} x={x} y={712} h={300 * jet} s={0.8} up={up} droop={droop} seed={i} />)}
    {behind}
    {violet && queen(t, 'cousin', violet)}{jade && queen(t, 'jade', jade)}
    {boy && <Kid t={t} x={960} y={905} gh={600} seed={0.3} {...boy} />}
    <Table>{top}</Table>
    <ellipse cx={400} cy={1000} rx={170} ry={17} fill="#6a5a7a" opacity={0.25} /><ellipse cx={1520} cy={1000} rx={170} ry={17} fill="#6a5a7a" opacity={0.25} />
    {queen(t, 'queen', rose)}{queen(t, 'twin', gold)}
    {over}
  </Set>
);
/* y positions on the table top, measured from its middle */
const Dish: React.FC<{x?: number; y?: number; r?: number; c?: string}> = ({x = 960, y = -8, r = 150, c = '#2f56b0'}) => <Plate x={x} y={y} r={r} c={c} />;
/* where the four plates stand on the table */
const PLACES = {rose: [650, 22], violet: [778, -42], jade: [1142, -42], gold: [1270, 22]} as Record<keyof typeof SARI, P>;

/* ================= the table seen from above. The middle of the painting is 960,540 ================= */
const Above: React.FC<T & {v: View; children?: any}> = ({t, v, children}) => <Set id="table" v={v} blur={0}>{children}</Set>;
/** a crease or a cut line, glowing */
const Line: React.FC<{x1: number; y1: number; x2: number; y2: number; o: number}> = ({x1, y1, x2, y2, o}) => o <= 0 ? null : <g strokeLinecap="round" opacity={o}><path d={`M${x1} ${y1}L${x2} ${y2}`} stroke="#fff3a8" strokeWidth={22} opacity={0.65} /><path d={`M${x1} ${y1}L${x2} ${y2}`} stroke="#fff" strokeWidth={8} /></g>;
/** a paratha that is folded: near half on the table, far half turning over it. k = 0 open .. 1 folded, about a level line */
const FoldDown: React.FC<{x: number; y: number; r: number; k: number}> = ({x, y, r, k}) => {
  const c = Math.cos(k * Math.PI), up = Math.sin(k * Math.PI);
  if (k <= 0) return <Roti x={x} y={y} r={r} />;
  return (
    <g>
      <Roti x={x} y={y} r={r} piece={BOTTOM} />
      {up > 0.02 && k > 0.4 && <ellipse cx={x} cy={y + r * 0.3} rx={r * 0.8} ry={r * 0.3 * up} fill="#6d3a12" opacity={0.25} />}
      <g transform={`translate(${x} ${y}) scale(${1 + up * 0.07} ${Math.abs(c) < 0.03 ? 0.03 : c})`}><Roti r={r} piece={TOP} other={c < 0} thick={c < 0 ? 0 : 4} /></g>
      {k > 0 && k < 1 && <path d={`M${x - r} ${y}H${x + r}`} stroke="#ffe9b0" strokeWidth={9} opacity={0.7} strokeLinecap="round" />}
    </g>
  );
};

/* 0  One paratha. Two hungry queens. And a parrot who is very bad at maths. What could go wrong? */
const S0: React.FC<T> = ({t}) => {
  const land = wd(0, 'paratha') + 0.16, two = wd(0, 'Two'), hungry = wd(0, 'hungry'), par = wd(0, 'parrot') - 0.12, very = wd(0, 'very') - 0.1, oops = wd(0, 'maths') + 0.04, bow = wd(0, 'What') - 0.05;
  const v = knock(fly(t, [[0, 880, 400, 1.55], [land - 0.25, 940, 520, 1.35], [land + 0.25, 960, 590, 1.6], [two, 960, 600, 1.08], [par - 0.3, 960, 600, 1.12], [par + 0.75, 1060, 545, 1.55], [very, 1080, 560, 1.85], [bow, 1080, 563, 1.88], [LE(0), 1075, 566, 1.95]]), t, land, 22);
  const p = cl(t / land), px = mix(690, 960, eio(p)), py = kf(t, [[0, 250], [land * 0.55, 190], [land, TY - 14]], (x) => x * x * (3 - 2 * x)), hop = bump(t, land, land + 0.35) * 34;
  const drop = t - par, side = 1125, stand = par + 0.72;
  const bowls = [0, 1, 2].map((i) => {
    const from = very - 0.05, q = ((t - from) * 1.55 + i / 3) % 1;
    if (t < from) return null;
    if (t < oops) return [side - 58 + 116 * q + (i - 1) * 5, 545 - 270 * 4 * q * (1 - q) * 0.62, q * 360] as const;
    const q0 = ((oops - from) * 1.55 + i / 3) % 1, x0 = side - 58 + 116 * q0, y0 = 545 - 670 * q0 * (1 - q0), hang = 0.12, d = Math.max(0, t - oops - hang);
    const tx = [side + 6, 1290, 905][i], ty = [548, TY - 6, TY + 30][i], T0 = [0.24, 0.42, 0.36][i], w = cl(d / T0);
    return [mix(x0, tx, w), mix(y0, ty, w * w) - (i ? 34 * bump(d, T0, T0 + 0.25) : 0), i ? mix(q0 * 360, 370 + i * 170, cl(d / (T0 + 0.25))) : mix(q0 * 360, 540, w)] as const;
  });
  const b = bump(t, bow, bow + 1.05), hit = t > oops + 0.36;
  const look = {lx: t < par ? 0.7 : 0.9, ly: t < land ? -0.8 : t < par ? 0.4 : -0.1};
  const rum = t > hungry && t < hungry + 0.75 ? Math.sin(t * 55) * 1.1 : 0;
  return (
    <g>
      <Paint />
      <Terrace t={t} v={v} boy={{id: 'worried', mood: t > oops ? 'worry' : t > very ? 'shock' : 'calm', was: t > oops ? 'shock' : 'calm', since: t > oops ? oops + 0.15 : very, lx: t > par ? 0.8 : 0, ly: t < land ? -0.8 : 0.3}}
        rose={{...look, mood: t > oops ? 'shock' : 'happy', lean: rum + 3 * pr(t, two, two + 0.3), dip: 0.03 * bump(t, two, two + 0.35)}} gold={{...look, lx: -look.lx, mood: t > oops ? 'shock' : 'happy', lean: rum - 3 * pr(t, two + 0.1, two + 0.4), dip: 0.03 * bump(t, two + 0.12, two + 0.47)}}
        top={<><Dish r={165} /><Plate x={650} y={22 - hop} c={SARI.rose} /><Plate x={1270} y={22 - hop * 0.8} c={SARI.gold} />
          {t >= land && <Flat x={960} y={-16 - bump(t, land, land + 0.22) * 20} k={0.24 + 0.04 * boing(t, land)}><Roti r={150} a={40} thick={9} /></Flat>}</>}
        over={<>
          {t < land && <g transform={`translate(${px} ${py}) rotate(${sn(t, 0.7) * 9 * (1 - p)})`}><ellipse cy={26} rx={120} ry={26} fill="#fff6c8" opacity={0.45} /><g transform="scale(1 .3)"><Roti r={mix(170, 150, p)} a={t * 620} thick={14} /></g>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-70 + i * 46} -34q-16 -20 0 -38t0 -36`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.65} />)}</g>}
          {t > hungry - 0.05 && t < par + 0.1 && [[610, -9, 0], [1310, 9, 0.09]].map(([x, a, q]) => <Fork key={x} x={x} y={TY + 10 + 190 * (1 - popIn(t, hungry - 0.05 + q, 0.28)) + rum * 5} s={1.35} a={a + rum * 4} />)}
          {rum !== 0 && [[470, 700, 1], [1450, 700, -1]].map(([x, y, d]) => <path key={x} d={`M${x} ${y - 46}q${20 * d} 14 0 28t0 28t0 28M${x + 34 * d} ${y - 30}q${16 * d} 11 0 22t0 22`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.95} transform={`translate(${rum * 6} 0)`} />)}
          <Puff t={t} a={land} x={960} y={TY + 4} flat={0.3} r={190} />
          {t > par - 0.02 && t < stand && (() => {
            const y = kf(t, [[par, -260], [par + 0.2, 470]], ei) + boing(t, par + 0.2, 17, 5) * 44, k = pr(t, par + 0.5, stand, eio);
            return <g>{k < 0.5 && <path d={`M${side} -200V${mix(y - 185, 300, k)}`} stroke="#e8860f" strokeWidth={16} strokeDasharray="4 16" strokeLinecap="round" />}
              <Mithu t={t} x={side} y={mix(y - 186, TY - 4, k)} s={0.62} a={180 + 180 * k} mood="proud" lx={0} open={drop > 0.2 ? 0.35 : 0} wl={40} wr={40} hat /></g>;
          })()}
          {t >= stand && <Mithu t={t} x={side} y={TY - 4} s={0.62} mood={hit && t < bow + 0.05 ? 'shock' : 'proud'} sy={1 - 0.22 * bump(t, stand, stand + 0.22) - 0.18 * bump(t, oops + 0.36, oops + 0.6)} sx={1 + 0.16 * bump(t, stand, stand + 0.22) + 0.14 * bump(t, oops + 0.36, oops + 0.6)}
            a={34 * b} wl={t < oops ? 60 + sn(t, 0.32) * 22 : 95 * b + 8} wr={t < oops ? 60 - sn(t, 0.32) * 22 : 8} lx={t > oops && t < bow ? 0 : 0.2} ly={t < oops ? -0.9 : 0} open={t > bow ? 0.15 : 0.1} hat={!hit} tail={-24 * b} />}
          {bowls.map((q, i) => {
            if (!q) return null; const on = i === 0 && hit, g = (34 * b * Math.PI) / 180, bx = on ? side + Math.sin(g) * 178 : q[0], by = on ? TY - 4 - Math.cos(g) * 178 + 4 : q[1];
            return <g key={i} transform={`translate(${bx} ${by}) rotate(${on ? 180 + 34 * b + boing(t, oops + 0.36, 26, 6) * 14 : q[2]})`} strokeLinejoin="round"><path d="M-38 -14Q-34 24 0 24T38 -14Z" fill="url(#gold)" stroke={INK} strokeWidth={5} /><ellipse cy={-14} rx={38} ry={9} fill="#c98a22" stroke={INK} strokeWidth={5} /></g>;
          })}
          {hit && <Sparks t={t} n={5} x={side - 90} y={490} w={180} h={90} c="#fff6b8" r={16} />}
        </>} />
      <Air t={t} />
    </g>
  );
};

/* 1  This is the lake palace, home of the twin queens. If their shares are not fair, they sulk. And when they sulk, the fountains stop. */
const S1: React.FC<T> = ({t}) => {
  const twin = wd(1, 'home') + 0.1, sh = wd(1, 'shares') - 0.3, not = wd(1, 'not') - 0.05, sulk = wd(1, 'sulk') - 0.06, cut = wd(1, 'sulk', 2) + 0.42, more = wd(1, 'sulk', 2) - 0.06, stop = wd(1, 'fountains') + 0.3;
  if (t >= cut) {
    const d = pr(t, stop, stop + 0.55), v = fly(t, [[cut, 960, 560, 1.08], [LE(1) + 0.7, 960, 560, 1.16]]);
    return (
      <g><Paint /><Set id="steps" v={v}>
        <Shimmer t={t} y0={640} y1={1060} n={50} c="#ffffff" o={0.5} />
        {[[430, 860, 1.05], [960, 800, 1.35], [1490, 860, 1.05]].map(([x, y, s], i) => <Fountain key={i} t={t} x={x} y={y} s={s} h={360} droop={cl(d * 1.25 - i * 0.12)} seed={i} />)}
      </Set><Air t={t} /></g>
    );
  }
  const p = pr(t, twin, twin + 0.55, ei), a = fly(t, [[start(1) - 0.1, 960, 560, 1.03], [twin, 880, 640, 1.5], [twin + 0.6, 860, 700, 1.9]]);
  const v = fly(t, [[twin, 960, 560, 1.03], [sh, 960, 545, 1.03], [sulk - 0.1, 960, 545, 1.05]]), shotB = sulk + 0.82, wide = more - 0.3;
  const close = t < sulk - 0.1 ? v : t < shotB ? fly(t, [[sulk - 0.1, 420, 590, 2.05], [shotB, 410, 575, 2.3]]) : t < wide ? fly(t, [[shotB, 1500, 590, 2.05], [wide, 1510, 575, 2.3]]) : knock(fly(t, [[wide, 960, 560, 1.12], [cut, 960, 560, 1.22]]), t, more, 10);
  const s = t > sulk, puff = boing(t, sulk, 24, 5) * 0.05 + boing(t, shotB + 0.12, 24, 5) * 0.05 + boing(t, more, 24, 4) * 0.06 + 0.03 * pr(t, more, more + 0.2), k = popIn(t, sh, 0.4) * (1 - pr(t, sulk - 0.1, sulk + 0.05, ei)), nod = 3 * sn(t, 1.2);
  const q = (d: number): Q => (s ? {sulk: true, dip: -puff, lx: -0.8, lean: d * -2} : {mood: t > not ? 'shock' : 'happy2', was: 'happy2', since: not, lean: d * nod * (t < sh ? 1 : 0), lx: t > sh ? 0.8 : 0.7, ly: t > sh ? -0.8 : 0});
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="palace" v={a}>
          <Shimmer t={t} y0={860} y1={1080} n={60} c="#ffffff" o={0.6} />
          {[[230, 950, 0.8], [600, 1000, 1], [1240, 1010, 1], [1620, 930, 0.85]].map(([x, y, z], i) => <Fountain key={i} t={t} x={x} y={y} h={210} s={z} seed={i} />)}
          {[0, 1, 2, 3, 4].map((i) => { const x = 300 + ((t * 70 + i * 90) % 1700), y = 190 + (i % 3) * 44 + sn(t, 3, i) * 14, w = sn(t, 0.55, i * 0.3) * 13; return <path key={i} d={`M${x - 26} ${y - w}Q${x - 10} ${y - 14} ${x} ${y}Q${x + 10} ${y - 14} ${x + 26} ${y - w}`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />; })}
        </Set>
      )}
      <Iris x={960} y={640} p={p}>
        <Terrace t={t} v={close} boy={{id: 'worried', mood: s ? 'worry' : 'calm', was: 'calm', since: sulk, lx: sn(t, 1.6) * 0.8}} rose={q(1)} gold={{...q(-1), lx: -(q(1).lx || 0)}}
          top={<><Dish /><Plate x={650} y={22} c={SARI.rose} /><Plate x={1270} y={22} c={SARI.gold} /></>}
          over={k > 0 && <g transform={`translate(960 168) scale(${k * 0.72})`} strokeLinejoin="round">
            <path d="M-330 40C-420 30 -420 -90 -320 -96C-310 -180 -170 -200 -120 -140C-60 -200 80 -200 120 -140C180 -200 310 -170 310 -96C420 -90 420 30 330 40C300 110 160 120 110 70C50 130 -70 130 -120 72C-180 120 -300 110 -330 40Z" fill="#fff" stroke={INK} strokeWidth={6} />
            <circle cx={-14} cy={152} r={22} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={6} cy={204} r={12} fill="#fff" stroke={INK} strokeWidth={5} />
            <Plate x={-190} y={40} r={130} c={SARI.rose} /><Plate x={190} y={40} r={130} c={SARI.gold} />
            <Flat x={-190} y={22 - 30 * bump(t, sh + 0.3, sh + 0.6)} k={0.5}><Roti r={150} piece={CARPET} thick={8} /></Flat>
            <g transform={`translate(190 ${22 - 30 * bump(t, not, not + 0.3)}) scale(${popIn(t, not, 0.25)})`}><Flat x={0} y={0} k={0.5}><g transform="translate(-141 0)"><Roti r={150} piece={CRUMB} thick={14} /></g></Flat></g>
          </g>} />
      </Iris>
      <Air t={t} />
    </g>
  );
};

/** he runs down a cut with his beak: k = 0..1 along the line x1,y1 - x2,y2 */
const Cutter: React.FC<T & {k: number; x1: number; y1: number; x2: number; y2: number; s?: number; rest?: [number, number, number]; mood?: any; open?: number; wl?: number; show?: number}> = ({t, k, x1, y1, x2, y2, s = 0.95, rest = [0, 0, 0], mood = 'sly', open, wl = 8, show = 0}) => {
  const bx = mix(x1, x2, k), by = mix(y1, y2, k), o = open ?? (k > 0 && k < 1 ? 0.5 + 0.5 * Math.sin(t * 55) : 0.25), [ox, oy] = beakAt(0, 0, s, true), X = mix(bx - ox, rest[0], rest[2]), Y = mix(by - oy, rest[1], rest[2]) - 60 * Math.sin(rest[2] * Math.PI);
  return <g><ellipse cx={X} cy={Y + 6} rx={90 * s} ry={20 * s} fill="#5a4a6a" opacity={0.25} /><Mithu t={t} x={X} y={Y + 4 * Math.sin(k * 40)} s={s} flip mood={mood} open={o} wl={wl} show={show} lx={0.5} ly={0.4} /></g>;
};
const Chips: React.FC<T & {a: number; b: number; x: number; y0: number; y1: number}> = ({t, a, b, x, y0, y1}) => (
  <g>{[...Array(12)].map((_, i) => { const s = mix(a, b, i / 12), d = t - s; if (d < 0 || d > 0.5) return null; return <circle key={i} cx={x + (rnd(i) - 0.5) * 260 * d} cy={mix(y0, y1, i / 12) - 160 * d + 700 * d * d} r={6 * (1 - d * 2) + 1} fill="#ffd98c" stroke="#7a4317" strokeWidth={2} />; })}</g>
);

/* 2  Mithu the parrot does the cutting. Snip! "Half!" he shouts. One carpet. One crumb. */
const S2: React.FC<T> = ({t}) => {
  const A = wd(2, 'Snip') - 0.3, snip = wd(2, 'Snip') - 0.02, half = wd(2, 'Half'), C = wd(2, 'One') - 0.12, whump = wd(2, 'carpet') + 0.06, D = wd(2, 'One', 2) - 0.08, ting = wd(2, 'crumb') + 0.16, cutg = wd(2, 'cutting');
  if (t < A) {
    const v = fly(t, [[start(2), 1000, 590, 1.55], [cutg - 0.4, 1040, 575, 1.7], [A, 1040, 572, 1.84]]), sn1 = bump(t, cutg, cutg + 0.16) + bump(t, cutg + 0.2, cutg + 0.36) + bump(t, cutg + 0.4, cutg + 0.56);
    return <g><Paint /><Terrace t={t} v={v} boy={{id: 'worried', mood: 'worry', lx: 0.9, ly: 0.2}} rose={{lx: 0.9, mood: 'happy2'}} gold={{lx: -0.9, mood: 'happy2'}}
      top={<><Dish r={165} /><Flat x={960} y={-16} k={0.24}><Roti r={150} a={40} thick={9} /></Flat><Plate x={650} y={22} c={SARI.rose} /><Plate x={1270} y={22} c={SARI.gold} /></>}
      over={<><Mithu t={t} x={1130} y={TY - 4} s={0.72} mood={t > cutg - 0.2 ? 'sly' : 'proud'} flip open={sn1} nod={-12 * bump(t, wd(2, 'parrot') - 0.1, wd(2, 'parrot') + 0.4)} wl={t < cutg - 0.3 ? 100 + sn(t, 0.5) * 14 : 8} lx={0.5} ly={0.2} /><Spark x={1040} y={560} r={38 * bump(t, cutg - 0.35, cutg + 0.05)} c="#fff" />{sn1 > 0.1 && <Sparks t={t} n={4} x={990} y={560} w={70} h={80} c="#fff6b8" r={14} />}</>} /><Air t={t} /></g>;
  }
  if (t < C) {
    const X = 850, Y = 570, r = 340, e = cl((t - snip) / 0.36), v = knock(fly(t, [[A, 960, 545, 1.03], [C, 960, 540, 1.1]]), t, half, 9), gap = 74 * pr(t, snip + 0.34, snip + 0.6, back0), cx = X + 0.9 * r, dy = Math.sqrt(1 - 0.81) * r;
    return <g><Paint /><Above t={t} v={v}>
      {e < 1 ? <Whole x={X} y={Y} r={r} d={90} k={e} /> : <><Roti x={X} y={Y} r={r} piece={CARPET} /><Roti x={X + gap} y={Y} r={r} piece={CRUMB} /></>}
      <Chips t={t} a={snip} b={snip + 0.36} x={cx} y0={Y - dy} y1={Y + dy} />
      <Cutter t={t} k={e} x1={cx} y1={Y - dy} x2={cx} y2={Y + dy} rest={[1540, 900, pr(t, snip + 0.38, half + 0.02)]} mood={t > half ? 'proud' : 'sly'} open={t > half ? 0.9 * (1 - pr(t, half + 0.35, half + 0.6)) : undefined} wl={t > half ? 120 : 8} />
      <Flag t={t} a={half} x={680} y={660} s={1.75} r={-4} />
    </Above></g>;
  }
  if (t < D) {
    const v = knock(fly(t, [[C, 520, 612, 1.5], [D, 510, 612, 1.58]]), t, whump, 24), y = kf(t, [[C, -260], [whump, 778]], ei), q = boing(t, whump, 20, 5) * 0.1;
    return <g><Paint /><Terrace t={t} v={v} up={1} boy={{id: 'worried', mood: 'shock', lx: -0.8}} rose={{mood: t > whump ? 'shock' : 'calm', dip: 0.04 * bump(t, whump, whump + 0.3), lx: 0, ly: t > whump ? 0.6 : -1}} gold={{}}
      top={<><Dish /><Plate x={1270} y={22} c={SARI.gold} /></>}
      over={<><g transform={`translate(420 ${y}) scale(${1 + q} ${(1 - q) * 0.96})`}><Roti r={232} piece={CARPET} a={90} thick={5} />{t > whump && <path d="M-140 -110Q-120 40 -160 170M-40 -100Q-30 60 -60 206M80 -110Q90 60 70 204M160 -90Q170 40 190 130" stroke="#a8621f" strokeWidth={8} fill="none" opacity={0.4} strokeLinecap="round" />}</g><Puff t={t} a={whump} x={420} y={985} flat={0.2} r={225} /></>} /></g>;
  }
  const v = fly(t, [[D, 1400, 622, 2.15], [LE(2) + 0.4, 1395, 622, 2.28]]), y = kf(t, [[D, 380], [ting, TY + 16]], ei), h = 26 * bump(t, ting, ting + 0.18) + 9 * bump(t, ting + 0.18, ting + 0.3);
  return <g><Paint /><Terrace t={t} v={v} boy={null} rose={{}} gold={{mood: t > ting + 0.1 ? 'worry' : 'happy', was: 'happy', since: ting + 0.1, seed: 1.1, lx: -0.7, ly: 0.8, lean: -3}}
    top={<><Dish /><Plate x={1270} y={22} r={100} c={SARI.gold} /></>}
    over={<><g transform={`translate(1270 ${y - h}) rotate(${mix(60, 0, cl((t - D) / (ting - D))) + 8 * boing(t, ting, 30, 6)})`}><g transform="rotate(90)"><g transform="translate(-161 0)"><Roti r={170} piece={CRUMB} thick={5} glow={0.55 * pr(t, ting, ting + 0.2)} /></g></g></g><Spark x={1230} y={TY + 2} r={44 * bump(t, ting, ting + 0.45)} c="#fff" /><Spark x={1322} y={TY - 6} r={28 * bump(t, ting + 0.08, ting + 0.5)} c="#fff" /></>} /></g>;
};
const back0 = (x: number) => 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2);

/* 3  Glug. The fountains stop. */
const S3: React.FC<T> = ({t}) => {
  const glug = wd(3, 'Glug') - 0.02, stop = wd(3, 'stop'), hit = stop + 0.42, d = pr(t, glug, glug + 0.35, eo), out = pr(t, stop - 0.35, stop + 0.15, ei);
  const FX = 1130, FY = 855, v = fly(t, [[start(3), 940, 640, 1.2], [stop - 0.1, 1010, 690, 1.4], [hit, 1090, 740, 1.8], [hit + 0.22, FX, 800, 3], [L(4), FX, 800, 3.15]], 0.5), rise = pr(t, glug + 0.35, glug + 0.75, back0), nose: P = [FX - 14, FY - 6 - 30];
  const last = pr(t, glug + 0.3, glug + 0.75, eo) * (1 - pr(t, stop - 0.02, stop + 0.3, ei)), sag = 10 * sn(t, 0.7);
  const dy = kf(t, [[stop - 0.05, 668], [hit, nose[1] - 12]], ei), fallen = t > hit;
  return (
    <g><Paint /><Set id="steps" v={v} blur={0.7 * pr(t, hit - 0.2, hit + 0.2)}>
      <Shimmer t={t} y0={640} y1={1060} n={50} c="#ffffff" o={0.45} />
      <Fountain t={t} x={860} y={830} s={1.4} h={330} droop={d} up={1 - out} />
      {/* the last noodle hangs over the fish; it slips back into the lotus and leaves one drop */}
      {t > glug + 0.3 && last > 0 && <g fill="none" strokeLinecap="round">{([['#4b9fce', 26], ['#b9e8fa', 17], ['#fff', 6]] as const).map(([c, w]) => <path key={c} pathLength={1} strokeDasharray={`${last} 2`} d={`M862 786C880 ${560 + sag} 1080 ${520 + sag} ${nose[0]} ${640 + sag}`} stroke={c} strokeWidth={w} />)}</g>}
      <Splash t={t} a={glug + 0.3} x={860} y={800} />
      <clipPath id="wl3"><rect x={0} y={0} width={1920} height={FY + 30} /></clipPath>
      <g clipPath="url(#wl3)">{rise > 0 && <Fish t={fallen ? 1.7 : t} x={FX} y={FY + 130 * (1 - rise)} s={0.8} lx={fallen ? 0 : -0.5} ly={fallen ? 0 : t > stop ? kf(t, [[stop, -1], [hit, 0.6]]) : -0.9} lid={fallen ? bump(t, hit + 0.42, hit + 0.58) + bump(t, hit, hit + 0.12) : 0} sq={0.1 * bump(t, hit, hit + 0.2)} mouth={fallen ? 0 : 0.35} />}</g>
      <path d={`M${FX - 110} ${FY + 28}q55 -12 110 0t110 0`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.9 * cl(rise)} />
      {t > stop - 0.3 && !fallen && <Drop x={nose[0]} y={dy} r={13 * pr(t, stop - 0.3, stop - 0.05)} />}
      <Splash t={t} a={hit} x={nose[0]} y={nose[1]} n={7} v={150} r={5} />
      {fallen && <Drop x={nose[0] + 2} y={nose[1] + 10 + 20 * pr(t, hit + 0.3, hit + 0.9, lin)} r={7} />}
    </Set></g>
  );
};

/* 4  "But I made two pieces!" says Mithu. Yes. But not two equal pieces. Equal means the same size. */
const S4: React.FC<T> = ({t}) => {
  const two = wd(4, 'two') - 0.05, B = wd(4, 'Yes') - 0.2, not = wd(4, 'not'), eq = wd(4, 'equal') - 0.1, C = wd(4, 'Equal', 2) - 0.25, same = wd(4, 'same') - 0.05, size = wd(4, 'size');
  if (t < B) {
    const v = fly(t, [[start(4), 960, 580, 1.3], [two, 975, 560, 1.75], [B, 985, 555, 1.95]]);
    return <g><Paint /><Terrace t={t} v={v} up={0} boy={{id: 'worried', x: 1215, mood: 'worry', lx: -0.8, ly: 0.2, lean: -1.5 * pr(t, two, two + 0.3)}} rose={{sulk: true, lx: -0.8, dip: 0.02 * sn(t, 1.1)}} gold={{sulk: true, lx: 0.8, dip: 0.02 * sn(t, 1.1, 0.4)}} top={<><Plate x={650} y={22} c={SARI.rose} /><Plate x={1270} y={22} c={SARI.gold} /></>}
      over={<><Halo t={t} x={960} y={560} r={260} o={0.7} rays={0.1} /><Mithu t={t} x={940} y={TY + 6} s={1.0} mood={t < two ? 'shock' : 'proud'} open={(t < LE(4) && t < wd(4, 'says') ? 0.35 + 0.35 * Math.sin(t * 24) : 0)} wl={t > two ? 122 + sn(t, 0.7) * 5 : 60} show={t > two ? 2 : 0} lx={0.1} nod={t > two ? -6 : 5} sy={1 + 0.06 * boing(t, two, 18, 4)} /></>} /><Air t={t} /></g>;
  }
  if (t < C) {
    const v = fly(t, [[B, 960, 540, 1.02], [C, 940, 540, 1.1]]), r = 330, sh = t > not - 0.1 && t < not + 0.5 ? Math.sin(t * 50) * 9 : 0, k = pr(t, eq, eq + 0.45, eio);
    // the big piece slides over the small one and hides it completely
    const X = 720, cr = 1210, bigx = mix(X, cr - 0.94 * r * 0.1, k) + sh, small = cr - 94 * (r / 100) - sh;
    return <g><Paint /><Above t={t} v={v}>
      <Roti x={small + 30 - 30 * k} y={540} r={r} piece={CRUMB} /><Roti x={bigx} y={540 - 40 * bump(t, eq, eq + 0.45)} r={r} piece={CARPET} thick={4 + 8 * bump(t, eq, eq + 0.45)} />
      <Mithu t={t} x={k > 0 ? 460 : 1560} y={900} flip={k <= 0} s={1.05} mood={t > eq + 0.2 ? 'shock' : 'proud'} nod={t < not ? 13 * Math.abs(sn(t, 0.7)) : 0} open={t > eq + 0.4 ? 0.7 : 0} lx={0.8} ly={-0.4} wl={t < not ? 112 : 12} show={t < not ? 2 : 0} />
    </Above></g>;
  }
  const v = fly(t, [[C, 960, 540, 1.05], [LE(4) + 0.5, 960, 540, 1.2]]), k = pr(t, C + 0.1, same + 0.05, eio), g = pr(t, same, size + 0.1);
  return <g><Paint /><Above t={t} v={v}>
    <Halo t={t} x={960} y={540} r={560} o={g} rays={0.22} />
    <Thali x={mix(590, 960, k)} y={540} r={270} c={SARI.rose} />
    <g><Thali x={mix(1330, 960, k)} y={540 - 60 * bump(t, C + 0.2, same)} r={270} c={SARI.gold} /></g>
    {g > 0 && <circle cx={960} cy={540} r={270 + 26 * bump(t, same, size + 0.35)} fill="none" stroke="#fff" strokeWidth={14} opacity={0.9 * (1 - pr(t, size, size + 0.5))} />}
    <Spark x={790} y={360} r={60 * bump(t, size - 0.1, size + 0.6)} /><Spark x={1150} y={700} r={48 * bump(t, size, size + 0.7)} />
    <Mithu t={t} x={1620} y={930} flip s={1.0} mood={g > 0.3 ? 'happy' : 'calm'} open={g > 0.3 ? 0.45 : 0} lx={0.7} ly={-0.5} />
  </Above></g>;
};

/* 5  New paratha. Snip! "Half!" Looks close. So Imran, the young cook, puts one piece on top of the other. One sticks out like a tongue. Not half. */
const S5: React.FC<T> = ({t}) => {
  const slap = wd(5, 'paratha'), snip = wd(5, 'Snip') - 0.02, half = wd(5, 'Half'), close = wd(5, 'close'), B = wd(5, 'So') - 0.12, C = wd(5, 'puts') - 0.12, on = wd(5, 'on') - 0.3, top = wd(5, 'top') + 0.12, st = wd(5, 'sticks'), tongue = wd(5, 'tongue') - 0.05, not = wd(5, 'half', 2);
  const r = 340, X = 860, Y = 570;
  if (t < B) {
    const v = knock(knock(fly(t, [[start(5), 960, 540, 1.05], [half, 960, 540, 1.08], [close, 960, 550, 1.12], [B, 975, 555, 1.22]]), t, slap, 18), t, half, 8), e = cl((t - snip) / 0.6), gap = 26 * pr(t, snip + 0.58, snip + 0.8, back0), y = kf(t, [[slap - 0.28, -420], [slap, Y]], ei), cx = X + 0.1 * r, dy = Math.sqrt(1 - 0.01) * r;
    return <g><Paint /><Above t={t} v={v}>
      {t > slap - 0.28 && (e < 1 ? <Whole x={X} y={y} r={r * (1 + 0.04 * boing(t, slap, 26, 7))} d={10} k={e} /> : <><Roti x={X - gap} y={Y} r={r} piece={BIGGER} /><Roti x={X + gap} y={Y} r={r} piece={SMALLER} /></>)}
      <Puff t={t} a={slap} x={X} y={Y} r={350} n={20} />
      <Chips t={t} a={snip} b={snip + 0.6} x={cx} y0={Y - dy} y1={Y + dy} />
      {t < snip - 0.1 ? <Mithu t={t} x={1500} y={860} flip s={1.05} mood="sly" open={0.4 + 0.4 * Math.sin(t * 20)} lx={0.8} wl={20} /> : <Cutter t={t} k={e} x1={cx} y1={Y - dy} x2={cx} y2={Y + dy} s={1.05} rest={[1470, 850, pr(t, snip + 0.6, half - 0.02)]} mood={t > close - 0.1 ? 'sly' : t > half ? 'proud' : 'sly'} open={t > half ? 0.9 * (1 - pr(t, half + 0.3, half + 0.5)) : undefined} wl={t > half ? 115 : 8} />}
      <Flag t={t} a={half} x={620} y={690} s={1.6} r={-4} />
    </Above></g>;
  }
  if (t < C) {
    const v = fly(t, [[B, 960, 470, 2.0], [C, 945, 455, 2.25]]);
    return <g><Paint /><Terrace t={t} v={v} up={0} boy={{id: 'wonder', mood: t > wd(5, 'young') ? 'sly' : 'calm', was: 'calm', since: wd(5, 'young'), lx: -0.1, lean: kf(t, [[B, 0], [B + 0.5, -3], [C, -4]])}} rose={{sulk: true}} gold={{sulk: true}} /><Air t={t} /></g>;
  }
  // the smaller piece turns over like a page, round edge on round edge
  const v = knock(fly(t, [[C, 960, 545, 1.06], [top, 960, 545, 1.08], [st, 975, 552, 1.12], [tongue, 1000, 560, 1.17], [LE(5) + 0.4, 1000, 560, 1.2]]), t, tongue + 0.05, 10), k = pr(t, on, top, eio), c = Math.cos(k * Math.PI), a = 90 * pr(t, top + 0.12, st + 0.1, eio), gap = 26 * (1 - pr(t, on - 0.1, top));
  const flop = t < tongue - 0.25 ? 0 : (t < tongue ? -0.25 * pr(t, tongue - 0.25, tongue) : boing(t, tongue, 13, 2.6)), eyes = pr(t, st - 0.05, st + 0.2, back0), hp = r / 100;
  return (
    <g><Paint /><Above t={t} v={v}>
      <g transform={`translate(${X + 40} ${Y - 40}) rotate(${a})`}>
        <Roti x={-gap} r={r} piece={BIGGER} />
        {/* what is left over: a strip as wide as the difference of the two pieces */}
        {t > st && <g transform={`translate(${-10 * hp} 0) scale(${1 + flop * 1.5} 1)`}><path d={`M0 ${-99.5 * hp}Q${8 * hp} ${-104 * hp} ${20 * hp} ${-99.5 * hp}Q${(20 + flop * 9) * hp} 0 ${20 * hp} ${99.5 * hp}Q${8 * hp} ${104 * hp} 0 ${99.5 * hp}Z`} fill={`color-mix(in srgb, #ff8f8a ${72 * pr(t, tongue - 0.3, tongue)}%, #f0b456)`} stroke="#7a4317" strokeWidth={10} strokeLinejoin="round" /><path d={`M${10 * hp} ${-80 * hp}V${80 * hp}`} stroke="#c9525a" strokeWidth={7} opacity={0.55 * pr(t, tongue - 0.3, tongue)} strokeLinecap="round" /></g>}
        <g transform={`translate(${gap} 0) scale(${Math.abs(c) < 0.03 ? 0.03 : c} ${1 + 0.06 * Math.sin(k * Math.PI)})`}><Roti r={r} piece={SMALLER} other={c < 0} thick={c < 0 ? 0 : 4} /></g>
      </g>
      {eyes > 0 && <g transform={`translate(${X + 40} ${Y - 40 - 165}) scale(${eyes})`}>
        {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 92} 0)`}><circle r={52} fill="#fffdf4" stroke={INK} strokeWidth={7} /><circle cx={t > tongue ? 24 : 0} cy={t > tongue ? 14 : 20} r={24} fill="#2a1608" /><circle cx={(t > tongue ? 24 : 0) + 8} cy={(t > tongue ? 14 : 20) - 9} r={8} fill="#fff" /><path d={`M-58 ${-30}A60 60 0 0 1 58 -30Q0 ${t > tongue ? -4 : -40} -58 -30Z`} fill="#e09a3e" stroke={INK} strokeWidth={6} transform={`rotate(${d * (t > tongue ? 13 : 0)})`} /></g>)}
      </g>}
      {t < C + 1.9 && <Hand x={mix(X + 40 + gap + 0.85 * r * c, 1500, pr(t, top, top + 0.4))} y={mix(Y + 110, 1500, pr(t, top, top + 0.45, ei))} a={mix(14, 4, k)} s={0.95} curl={0.6} />}
      <Mithu t={t} x={1530} y={930} flip s={1.05} mood={t > not - 0.1 ? 'sad' : t > tongue ? 'shock' : 'proud'} open={t > tongue && t < not ? 0.95 : 0} lx={0.8} ly={-0.2} sy={1 + 0.1 * boing(t, tongue + 0.1, 18, 4) - 0.1 * pr(t, not - 0.1, not + 0.2)} wl={t > tongue && t < not ? 70 : 6} nod={t > not - 0.1 ? 14 * pr(t, not - 0.1, not + 0.2) : 0} />
    </Above></g>
  );
};
/** a whole paratha while the beak runs through it: the cut (d hundredths to the right of the middle) shows only as far as he has come, k = 0..1 */
const Whole: React.FC<{x: number; y: number; r: number; d: number; k: number}> = ({x, y, r, d, k}) => { const h = Math.sqrt(1 - (d / 100) ** 2) * r, X = x + (d / 100) * r; return <g><Roti x={x} y={y} r={r} />{k > 0 && <path d={`M${X} ${y - h}V${y - h + 2 * h * k}`} stroke={INK} strokeWidth={9} />}</g>; };

/* 6  Wait, says Imran. First, fold it over, until edge meets edge. Perfect. But why does this paratha have a tail? */
const S6: React.FC<T> = ({t}) => {
  const wait = wd(6, 'Wait') + 0.05, A = wd(6, 'First') - 0.2, f0 = wd(6, 'fold') - 0.05, f1 = wd(6, 'until') + 0.3, e1 = wd(6, 'edge') - 0.05, e2 = wd(6, 'edge', 2) + 0.1, perf = wd(6, 'Perfect'), C = wd(6, 'But') - 0.14, why = wd(6, 'why') - 0.1, tail = wd(6, 'tail') - 0.06;
  if (t < A) {
    const x = kf(t, [[start(6) - 0.1, 1700], [wait, 1212], [wait + 0.12, 1196], [wait + 0.4, 1216]], (q) => q * (2 - q)), v = knock(fly(t, [[start(6), 1080, 520, 1.35], [wait, 1040, 490, 1.6], [A, 1040, 485, 1.72]]), t, wait, 12), st = t > wait;
    return <g><Paint /><Terrace t={t} v={v} up={0} boy={{id: 'wait', x: 830, mood: st ? 'calm' : 'shock', was: 'shock', since: wait, lx: 0.8, lean: 3 * pr(t, wait - 0.12, wait + 0.05), dip: 0.03 * bump(t, wait - 0.1, wait + 0.25)}} rose={{sulk: true}} gold={{sulk: true}}
      top={<><Dish r={165} /><Flat x={960} y={-16} k={0.24}><Roti r={150} a={40} thick={9} /></Flat></>}
      over={<>{!st && [0, 1, 2].map((i) => <path key={i} d={`M${x + 110} ${400 + i * 46}h${170 - i * 30}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.85} />)}
        <Mithu t={t} x={x} y={568 + sn(t, 0.5) * 6} s={0.68} flip feet={false} a={st ? 15 * (1 - pr(t, wait + 0.2, wait + 0.6)) : -20} mood={st ? 'shock' : 'sly'} open={st ? 0.75 * (1 - pr(t, wait + 0.3, wait + 0.7)) : 0.6 + 0.4 * Math.sin(t * 40)} sx={1 - 0.16 * bump(t, wait, wait + 0.3)} sy={1 + 0.13 * bump(t, wait, wait + 0.3)} wl={90 + sn(t, 0.14) * 50} wr={90 + sn(t, 0.14) * 50} lx={0.6} /></>} /><Air t={t} /></g>;
  }
  if (t < C) {
    const v = fly(t, [[A, 960, 540, 1.04], [f1, 960, 600, 1.15], [e2, 960, 650, 1.35], [C, 960, 640, 1.42]]), r = 350, k = pr(t, f0, f1, eio), c = Math.cos(k * Math.PI), Y = 520, gl = pr(t, e1, e2, lin), off = pr(t, perf - 0.1, perf + 0.35, ei), lump = t > perf + 0.15 ? 0.05 * Math.abs(boing(t, perf + 0.15, 14, 2)) : 0;
    const hy = Y - r * 0.87 * c + 14, hx = r * 0.5;
    const arc = (d: number) => { const n = 24; return 'M' + [...Array(n + 1)].map((_, i) => { const g = (i / n) * gl * (Math.PI / 2); return `${960 + d * Math.cos(g) * (r + 2)} ${Y + Math.sin(g) * (r + 2)}`; }).join('L'); };
    return <g><Paint /><Above t={t} v={v}>
      <Halo t={t} x={960} y={Y + 120} r={460} o={gl * 0.8} rays={0.12} />
      <g transform={`translate(960 ${Y}) scale(${1 + lump * 0.5} ${1 + lump}) translate(-960 ${-Y})`}><FoldDown x={960} y={Y} r={r} k={k} />
        {gl > 0 && [-1, 1].map((d) => <g key={d} fill="none" strokeLinecap="round"><path d={arc(d)} stroke="#fff3a0" strokeWidth={28} opacity={0.7} /><path d={arc(d)} stroke="#fff" strokeWidth={11} /></g>)}</g>
      {gl > 0.98 && <Spark x={960} y={Y + r} r={90 * bump(t, e2, e2 + 0.6)} />}
      <Sparks t={t} n={t > perf - 0.1 ? 10 : 0} x={620} y={500} w={680} h={400} c="#fff" r={26} />
      {[-1, 1].map((d) => <Hand key={d} x={960 + d * hx + d * 420 * off} y={mix(hy, 1280, off) + 520 * (1 - pr(t, A - 0.1, A + 0.25))} a={d * -9} flip={d > 0} s={0.85} curl={k > 0 && k < 1 ? 0.75 : 0.35} />)}
    </Above></g>;
  }
  const v = fly(t, [[C, 960, 585, 1.42], [why + 0.5, 985, 592, 1.64], [tail, 985, 592, 1.67], [tail + 0.25, 980, 585, 1.55], [L(7), 980, 585, 1.6]]), out = pr(t, why, why + 0.35, back0), see = t > tail, wag = 22 * Math.sin((t - why) * 11);
  return <g><Paint /><Terrace t={t} v={v} up={0} boy={{id: 'wonder', x: 950, mood: see ? 'shock' : 'calm', was: 'calm', since: tail, lx: see ? 0.6 : -0.7, ly: see ? 1 : -0.6, dip: 0.04 * bump(t, tail, tail + 0.3), lean: see ? 0 : -2}} rose={{sulk: true, lx: 0.9}} gold={{sulk: true, lx: -0.9}}
    top={<><Dish r={215} y={2} />
      <g transform={`translate(1010 -14)`}>{out > 0 && <g transform={`rotate(${-14 + wag}) scale(${out})`} stroke={INK} strokeWidth={6} strokeLinejoin="round"><path d="M10 -20C90 -52 170 -56 246 -40C200 -14 110 6 10 12Z" fill="url(#tail)" /><path d="M10 -6C80 -14 150 -6 200 16C140 28 70 26 8 18Z" fill="#4db3cf" /></g>}</g>
      <g transform={`translate(960 ${-14 - 7 * Math.abs(Math.sin((t - why) * 5.5)) * out})`}><g transform={`scale(1 ${0.42 + 0.05 * Math.sin((t - why) * 11) * out})`}><Roti r={196} piece={BOTTOM} other thick={16} /><path d="M-196 0Q0 -34 196 0" fill="#ecad50" stroke="#7a4317" strokeWidth={6} /></g></g></>} /><Air t={t} /></g>;
};

/* 7  Sorry, Mithu! Now cut along the fold. Two equal parts. Each one is a half. Two halves make one whole. Whoosh! The fountains are back. */
const S7: React.FC<T> = ({t}) => {
  const up = wd(7, 'Sorry') - 0.05, pop = wd(7, 'Mithu') + 0.12, B = wd(7, 'Now') - 0.12, c0 = wd(7, 'cut') + 0.05, c1 = wd(7, 'fold') + 0.2, two = wd(7, 'Two') - 0.02, equal = wd(7, 'equal'), one = wd(7, 'half') - 0.2, half = wd(7, 'half') + 0.05, hal = wd(7, 'halves') - 0.05, whole = wd(7, 'whole') - 0.02, C = wd(7, 'Whoosh') - 0.16, whoosh = wd(7, 'Whoosh') + 0.02;
  if (t < B) {
    const v = fly(t, [[start(7), 975, 585, 1.6], [pop, 980, 575, 1.7], [B, 980, 580, 1.78]]), flat = t < pop, spin = (t - up) * 15, st = pr(t, up, up + 0.3, eio);
    return <g><Paint /><Terrace t={t} v={v} up={0} boy={{id: 'worried', x: 860, mood: t > pop ? 'happy' : 'worry', was: 'worry', since: pop, lx: 0.8, ly: 0.3}} rose={{sulk: true}} gold={{sulk: true}}
      top={<><Dish r={215} y={2} /><Flat x={960} y={-10} k={0.28}><Roti r={196} thick={12} /></Flat></>}
      over={<>{flat ? <Mithu t={t} x={1080} y={TY + mix(4, -6, st)} s={0.85} mood="shock" flip sx={st < 1 ? mix(1.5, 1.1, st) : 0.12 + 0.98 * Math.abs(Math.cos(spin))} sy={mix(0.07, 1.12, st)} a={st < 1 ? 0 : 5 * Math.sin(spin)} feet={false} hat={false} lx={0} /> :
        <Mithu t={t} x={1080} y={TY - 6 - 60 * bump(t, pop, pop + 0.3)} s={0.85} flip mood="happy" fat={0.3} sx={1 + 0.4 * boing(t, pop, 22, 6)} sy={1 - 0.35 * boing(t, pop, 22, 6)} wl={60 * bump(t, pop, pop + 0.6)} wr={60 * bump(t, pop, pop + 0.6)} open={0.3} />}
        {!flat && <g><Puff t={t} a={pop} x={1080} y={610} r={125} /></g>}</>} /><Air t={t} /></g>;
  }
  if (t < C) {
    const r = 350, X = 930, Y = 550, e = cl((t - c0) / (c1 - c0)), g = 78 * pr(t, two - 0.1, equal, back0) * (1 - pr(t, hal, whole, eio)), v = fly(t, [[B, 960, 540, 1.05], [two, 980, 545, 1.08], [C, 1000, 550, 1.13]]), shut = pr(t, whole, whole + 0.4), hop = 20 * bump(t, equal, equal + 0.3), done = t > c1;
    return <g><Paint /><Above t={t} v={v}>
      <Halo t={t} x={X} y={Y} r={520} o={shut} rays={0.24} />
      {!done ? <Whole x={X} y={Y} r={r} d={0} k={e} /> : t > whole + 0.02 ? <><Roti x={X} y={Y} r={r} glow={shut} /><path d={`M${X} ${Y - r}V${Y + r}`} stroke="#a8621f" strokeWidth={3} opacity={0.55} /></> : <><Roti x={X - g} y={Y - hop} r={r} piece={LEFT} /><Roti x={X + g} y={Y - hop} r={r} piece={RIGHT} /></>}
      {!done && <Line x1={X} y1={mix(Y - r, Y + r, e)} x2={X} y2={Y + r - 8} o={0.75 + 0.25 * sn(t, 0.4)} />}
      <Stamp t={t} a={one} x={X - g - 0.45 * r} y={Y - hop} s={104}>half</Stamp><Stamp t={t} a={half} x={X + g + 0.45 * r} y={Y - hop} s={104}>half</Stamp>
      <Puff t={t} a={one} x={X - g - 0.45 * r} y={Y} r={110} /><Puff t={t} a={half} x={X + g + 0.45 * r} y={Y} r={110} />
      <Chips t={t} a={c0} b={c1} x={X} y0={Y - r} y1={Y + r} />
      <Cutter t={t} k={e} x1={X} y1={Y - r} x2={X} y2={Y + r} s={1.0} rest={[1560, 880, pr(t, c1, two + 0.2, eio)]} mood={t > two ? 'happy' : 'calm'} open={t > two ? 0.3 * bump(t, whole, whole + 0.6) : undefined} />
      <Sparks t={t} n={shut > 0 ? 10 : 0} x={560} y={200} w={740} h={700} c="#fff" r={28} />
    </Above></g>;
  }
  const w = pr(t, whoosh, whoosh + 0.28, eo), v = knock(fly(t, [[C, 960, 610, 1.12], [whoosh + 0.25, 960, 540, 1.02], [LE(7) + 0.5, 960, 530, 1.04]]), t, whoosh, 26, 0.6), H = 470 * w * (1 + 0.035 * sn(t, 0.45)), laugh = t > whoosh + 0.5, top = 560 - H;
  const jets = [[372, 0, 0], [1548, 1, 0.4]] as const;
  return <g><Paint /><Terrace t={t} v={v} up={w} jet={1.5} boy={{id: t > whoosh ? 'delighted' : 'worried', mood: t > whoosh ? 'laugh' : 'worry', dip: -0.03 * bump(t, whoosh, whoosh + 0.35)}}
    behind={<>{jets.map(([x, , p]) => <Fountain key={x} t={t} x={x} y={930} h={930 - top - 60} up={w} base={false} spout seed={p} />)}<Splash t={t} a={whoosh} x={385} y={470} n={16} v={620} r={13} /><Splash t={t} a={whoosh} x={1535} y={470} n={16} v={620} r={13} /></>}
    rose={{bare: t > whoosh, mood: laugh ? 'laugh' : 'shock', was: 'shock', since: whoosh + 0.5, ly: -1, dip: -0.02 * bump(t, whoosh, whoosh + 0.4)}} gold={{bare: t > whoosh, mood: laugh ? 'laugh' : 'shock', was: 'shock', since: whoosh + 0.5, ly: -1, dip: -0.02 * bump(t, whoosh, whoosh + 0.4)}}
    top={<><Dish r={165} /><Flat x={960} y={-16} k={0.24}><Roti x={-6} r={150} piece={LEFT} thick={9} /><Roti x={6} r={150} piece={RIGHT} thick={9} /></Flat></>}
    over={<>{t > whoosh && jets.map(([x, f, p]) => { const y = Math.min(430, mix(430, top - 0, w)) + sn(t, 0.5, p) * 12; return <g key={x}><Crown x={x} y={Math.max(118, y)} k={0.52} flip={!!f} a={(1 - cl((t - whoosh) / 0.7)) * 360 + sn(t, 0.6, p) * 12} /></g>; })}
      <Mithu t={t} x={1150} y={TY - 6} s={0.62} mood="happy" open={0.5} wl={110 + sn(t, 0.25) * 22} wr={110 - sn(t, 0.25) * 22} sy={1 + 0.05 * sn(t, 0.25)} /></>} />
    <Confetti t={t} a={whoosh + 0.1} x={-20} y={330} n={30} v={1300} /><Confetti t={t} a={whoosh + 0.1} x={1940} y={330} n={30} v={1300} seed={7} /><Air t={t} /></g>;
};

/* 8  Then a boat arrives. Two more queens! Also hungry. Now one paratha must feed four. */
const S8: React.FC<T> = ({t}) => {
  const more = wd(8, 'more'), B = wd(8, 'Also') - 0.16, hun = wd(8, 'hungry') - 0.05, one = wd(8, 'one') - 0.1, must = wd(8, 'must'), feed = wd(8, 'feed') - 0.2, four = wd(8, 'four');
  if (t < B) {
    const x = kf(t, [[start(8) - 0.2, -330], [more - 0.1, 905], [more + 0.5, 950]], (q) => 1 - (1 - q) ** 2.4), v = fly(t, [[start(8), 900, 620, 1.05], [more - 0.2, 950, 640, 1.12], [more + 0.2, 950, 690, 1.42], [B, 950, 690, 1.48]]), rock = 2.2 * sn(t, 1.3) - 5 * bump(t, more - 0.4, more + 0.3);
    return <g><Paint /><Set id="steps" v={v}>
      <Shimmer t={t} y0={640} y1={1060} n={50} c="#ffffff" o={0.5} />
      {[[400, 800, 0.8], [1520, 800, 0.8]].map(([a, b, s], i) => <Fountain key={i} t={t} x={a} y={b} s={s} h={320} seed={i} />)}
      <Boat t={t} x={x} y={905 + sn(t, 1.7) * 5} a={rock}>
        <Kid t={t} id="cousin" x={-120} y={178} gh={520} mood={t > more ? 'happy' : 'happy2'} was="happy2" since={more} lx={t > more ? 0 : 0.7} lean={2 * sn(t, 1.3)} dip={0.03 * bump(t, more, more + 0.3)} />
        <Kid t={t} id="jade" flip x={150} y={178} gh={520} seed={1.2} mood={t > more ? 'happy' : 'happy2'} was="happy2" since={more} lx={t > more ? 0 : -0.7} lean={2 * sn(t, 1.3)} dip={0.03 * bump(t, more + 0.12, more + 0.42)} />
      </Boat>
      <clipPath id="wl8"><rect width={1920} height={980} /></clipPath>
      <g clipPath="url(#wl8)"><Fish t={t} x={1440 + 30 * pr(t, more, more + 0.5)} y={965 + 120 * (1 - pr(t, start(8) + 0.5, start(8) + 0.9, back0))} s={0.62} lx={-0.9} ly={-0.5} mouth={t > more ? 0.8 : 0.2} a={14 * bump(t, more - 0.1, more + 0.5)} /></g>
    </Set><Air t={t} /></g>;
  }
  const v = fly(t, [[B, 960, 590, 1.12], [one - 0.1, 960, 600, 1.16], [one + 0.35, 960, 752, 2.62], [feed - 0.05, 960, 752, 2.7], [four - 0.05, 960, 620, 1.22], [LE(8) + 0.4, 960, 620, 1.26]]), rum = t > hun - 0.05 && t < hun + 0.7 ? Math.sin(t * 55) * 1.3 : 0, scared = t > one, gulp = bump(t, must, must + 0.3);
  const q = (lx: number, ly = 0.7): Q => ({mood: 'happy', lx, ly, lean: rum + (lx > 0 ? 3 : -3) * pr(t, one, one + 0.4)});
  const eyes = popIn(t, one, 0.3), look = Math.sin((t - one) * 7);
  return <g><Paint /><Terrace t={t} v={v} boy={{id: 'worried', mood: 'worry', lx: sn(t, 0.9), ly: 0.4}} rose={q(0.9)} gold={q(-0.9)} violet={q(0.8)} jade={q(-0.8)}
    top={<><Dish r={165} />
      <Flat x={960} y={-16} k={0.26 + 0.03 * gulp}><Roti r={150} a={40} thick={9} /></Flat>
      {scared && <g transform={`translate(960 -26) scale(${eyes})`}>{[-1, 1].map((d) => <g key={d} transform={`translate(${d * 30} ${-gulp * 5})`}><ellipse rx={21} ry={24} fill="#fffdf4" stroke={INK} strokeWidth={4} /><circle cx={look * 10} cy={2} r={7.5} fill="#2a1608" /></g>)}<ellipse cy={31} rx={9 + 5 * gulp} ry={4 + 4 * gulp} fill="#7a3a14" /><g transform={`translate(66 ${-22 + 20 * ((t * 1.1) % 1)})`}><Drop x={0} y={0} r={8} o={1 - ((t * 1.1) % 1)} /></g></g>}</>}
    over={([['rose', 600, 905], ['violet', 790, 860], ['jade', 1130, 860], ['gold', 1320, 905]] as const).map(([w, x, y], i) => { const k = popIn(t, feed + 0.12 + i * 0.1, 0.25); return k > 0 && <g key={w} transform={`translate(0 ${(1 - k) * 260})`}><Fork x={x} y={y - 40 + sn(t, 0.4, i * 0.2) * 5} s={1.25} a={(x - 960) / -40} /></g>; })} /><Air t={t} /></g>;
};

/* 9  "Easy!" says Mithu. Snip, snip, snip! "Half! Half! Half! Half!" Not one the same. Glug. Now the whole lake is gone. */
const S9: React.FC<T> = ({t}) => {
  const easy = wd(9, 'Easy'), B = wd(9, 'Snip') - 0.28, C = wd(9, 'Glug') - 0.2, glug = wd(9, 'Glug'), gone = wd(9, 'lake') + 0.1;
  if (t < B) {
    const v = fly(t, [[start(9), 960, 600, 1.3], [easy + 0.2, 1010, 560, 1.85], [B, 1020, 555, 2.05]]);
    return <g><Paint /><Terrace t={t} v={v} boy={{id: 'worried', x: 900, mood: 'worry', lx: 0.9}} rose={{lx: 0.9}} gold={{lx: -0.9}} violet={{lx: 0.9}} jade={{lx: -0.9}}
      top={<><Dish r={165} /><Flat x={960} y={-16} k={0.24}><Roti r={150} a={40} thick={9} /></Flat></>}
      over={<Mithu t={t} x={1110} y={TY - 4} s={0.85} flip mood={t > wd(9, 'Mithu') - 0.1 ? 'sly' : 'proud'} fat={0.4} open={t < easy + 0.5 ? 0.5 * Math.abs(Math.sin((t - easy) * 8)) : t > B - 0.35 ? 0.5 + 0.5 * Math.sin(t * 50) : 0.05} wl={130 * bump(t, easy - 0.1, easy + 0.9) + 8} wr={110 * bump(t, easy + 0.6, easy + 1.4) + 8} nod={-10 * bump(t, easy, easy + 0.5)} lx={0.2} />} /><Air t={t} /></g>;
  }
  if (t < C) {
    const r = 330, X = 960, Y = 520, snips = [1, 2, 3].map((n) => wd(9, 'snip', n) - 0.04), says = [1, 2, 3, 4].map((n) => wd(9, 'half', n)), blow = snips[2] + 0.24, not = wd(9, 'Not');
    const v = knock(fly(t, [[B, 960, 540, 1.03], [C, 960, 540, 1.05]]), t, blow, 16), to: [number, number, number][] = [[330, 700, -14], [760, 712, 10], [1190, 690, -8], [1510, 690, 16]];
    const n = t < snips[0] ? -1 : t < snips[1] ? 0 : t < snips[2] ? 1 : 2, e = n < 0 ? 0 : cl((t - snips[n]) / 0.2), [ca, cd] = CUTS[Math.max(0, n)], g = (ca * Math.PI) / 180, hl = Math.sqrt(1 - (cd / 100) ** 2), end = (q: number): P => [X + (Math.cos(g) * cd / 100 - Math.sin(g) * hl * q) * r, Y + (Math.sin(g) * cd / 100 + Math.cos(g) * hl * q) * r], [p1, p2] = [end(-1), end(1)], flash = t > blow;
    return <g><Paint /><Above t={t} v={v}>
      {!flash && <Roti x={X} y={Y} r={r} />}
      {flash && WILD.map((piece, i) => {
        const [mx, my] = middle(piece), land = says[i] - 0.06, a0 = blow, x0 = X + (mx * r) / 100, y0 = Y + (my * r) / 100, k = cl((t - a0) / Math.max(0.3, land - a0)), [tx, ty, ta] = to[i], x = mix(x0, tx, eo(k)), y = mix(y0, ty, k * k * 1.0) - 620 * 4 * k * (1 - k) * 0.55, w = t > not ? 5 * Math.sin((t - not) * 13 + i * 1.7) * Math.exp(-(t - not) * 1.3) : 0, a = mix(0, ta + 360, eio(k)) + w;
        return <g key={i} transform={`translate(${x} ${y - (t > not ? 34 * bump(t, not + i * 0.13, not + i * 0.13 + 0.26) : 0)}) rotate(${a}) scale(${mix(1, 0.8, k)})`}><g transform={`translate(${(-mx * r) / 100} ${(-my * r) / 100})`}><Roti r={r} piece={piece} /></g></g>;
      })}
      {n >= 0 && !flash && CUTS.slice(0, n + (e >= 1 ? 1 : 0)).map(([a, d], i) => { const q = (a * Math.PI) / 180, h = Math.sqrt(1 - (d / 100) ** 2); return <path key={i} d={`M${X + (Math.cos(q) * d / 100 + Math.sin(q) * h) * r} ${Y + (Math.sin(q) * d / 100 - Math.cos(q) * h) * r}L${X + (Math.cos(q) * d / 100 - Math.sin(q) * h) * r} ${Y + (Math.sin(q) * d / 100 + Math.cos(q) * h) * r}`} stroke="#5a2408" strokeWidth={8} />; })}
      {!flash && [0.16, 0.08, 0].map((lag, i) => { const k = cl((t - lag * 0.5 - (n < 0 ? snips[0] : snips[n])) / 0.2); return <g key={i} opacity={[0.25, 0.45, 1][i]}><Cutter t={t} k={n < 0 ? 0 : k} x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]} s={0.95} mood="sly" /></g>; })}
      {flash && <Mithu t={t} x={960} y={420} s={0.95} flip={Math.floor(t * 3) % 2 === 0 && t < says[3]} mood="proud" open={says.some((q) => t > q - 0.03 && t < q + 0.2) ? 1 : 0.1} wl={110} wr={110} fat={0.4} sy={1 + 0.08 * Math.max(...says.map((q) => bump(t, q, q + 0.25)))} lx={0} />}
      {says.map((q, i) => <Flag key={i} t={t} a={q} x={to[i][0] - [62, 62, 62, 20][i]} y={to[i][1] + [6, -20, -20, 52][i]} s={1.06} r={[-5, 3, -3, 4][i]} c={['url(#coral)', '#2f8f8f', '#7a4db0', '#d9780f'][i]} />)}
      {says.map((q, i) => <Puff key={i} t={t} a={q - 0.06} x={to[i][0]} y={to[i][1]} r={190} seed={i} />)}
    </Above></g>;
  }
  const k = pr(t, glug, gone + 0.15, (x) => x * x * 0.4 + x * 0.6), d = 1 - k, v = knock(fly(t, [[C, 960, 600, 1.03], [gone, 960, 640, 1.08], [gone + 0.3, 1060, 715, 1.36], [L(10), 1080, 722, 1.45]]), t, gone, 14), cid = 'lake9', fall = pr(t, glug + 0.1, gone, ei);
  const bowl = popIn(t, gone - 0.05, 0.3), um = pr(t, gone + 0.25, gone + 0.5, back0);
  return <g><Paint /><Set id="steps" v={v} blur={0}>
    <Set id="steps" v={{cx: 960, cy: 540, z: 1}} dry={1} />
    {d > 0.01 && <g><clipPath id={cid}><ellipse cx={960} cy={mix(1000, 850, d)} rx={1500 * d} ry={620 * d} /></clipPath>
      <g clipPath={`url(#${cid})`}><g transform="translate(960 540) scale(1.02) translate(-960 -540)"><WaterOnly /></g>
        {[0, 1, 2, 3].map((i) => { const q = ((t * 0.9 + i / 4) % 1), R0 = 520 * (1 - q); return <ellipse key={i} cx={960} cy={900} rx={R0} ry={R0 * 0.26} fill="none" stroke="#fff" strokeWidth={9 * q + 2} strokeDasharray="190 90" strokeDashoffset={-t * 900} opacity={0.75} />; })}</g>
      <ellipse cx={960} cy={mix(1000, 850, d)} rx={1500 * d} ry={620 * d} fill="none" stroke="#fff" strokeWidth={9} opacity={d > 0.75 ? 0 : 0.7} /></g>}
    {[[180, 900, 0.7], [560, 1010, 1], [1420, 1000, 0.9], [1700, 930, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`} opacity={cl(k * 3 - 1.4)}><path d="M-60 0L-10 -8L30 6L80 -4M-10 -8L-20 -30M30 6L44 28" stroke="#9a6a35" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} /></g>)}
    <Fountain t={t} x={1650} y={850} s={0.95} h={300} up={1 - pr(t, glug, glug + 0.4)} droop={pr(t, glug, glug + 0.3)} />
    <g><ellipse cx={680} cy={932} rx={410 * k} ry={24} fill="#6a4a2a" opacity={0.35} /><Boat t={t} x={680} y={mix(850, 900, fall)} s={0.82} a={mix(sn(t, 1.3) * 2, 9, fall) + boing(t, gone - 0.05, 20, 5) * 5} ripple={cl(d * 2 - 1)} /></g>
    <Puff t={t} a={gone - 0.05} x={680} y={930} flat={0.22} r={400} n={16} />
    {bowl > 0 && <g transform={`translate(1290 ${940 - 150 * bump(t, gone - 0.05, gone + 0.25)})`}><Bowl t={t} x={0} y={0} s={bowl * 1.05}><Fish t={t} x={0} y={-6} s={0.78} lx={0} ly={0} lid={bump(t, gone + 0.62, gone + 0.78)} /></Bowl>{um > 0 && <Umbrella x={-118} y={-112} s={1.15} a={-8 + 5 * boing(t, gone + 0.45)} k={cl(um, 0.08, 1.1)} />}</g>}
    {k > 0.5 && <g opacity={0.9}><Marigold x={420} y={1010} r={22} a={20} /><Marigold x={1010} y={1030} r={18} /></g>}
  </Set></g>;
};
const WaterOnly: React.FC = () => <Set id="steps" v={{cx: 960, cy: 540, z: 1}} blur={0} />;

/* the last paratha: its middle and radius stay the same through lines 10 and 11 */
const QX = 960, QY = 530, QR = 320;
const QAT: P[] = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
/** the four true quarters, `gap` apart, each with its word */
const Quarters: React.FC<T & {gap: number; to?: P[]; k?: number; words: number[]; light?: number[]}> = ({t, gap, to, k = 0, words, light}) => (
  <g>{QUARTERS.map((piece, i) => {
    const [mx, my] = middle(piece).map((q) => (q * QR) / 100), x0 = QX + QAT[i][0] * gap + mx, y0 = QY + QAT[i][1] * gap + my, x = to ? mix(x0, to[i][0], k) : x0, y = (to ? mix(y0, to[i][1], k) : y0) - 60 * Math.sin(k * Math.PI), l = light ? bump(t, light[i], light[i] + 0.4) : 0;
    return <g key={i} transform={`translate(${x} ${y - l * 22})`}><Roti x={-mx} y={-my} r={QR} piece={piece} glow={l} /><Stamp t={t} a={words[i]} x={0} y={0} s={62}>quarter</Stamp></g>;
  })}</g>
);
const STAMPS = [0, 1, 2, 3].map((i) => wd(10, 'quarter') - 0.3 + i * 0.12);

/* 10  Last paratha! Do it with your hands. Fold it in half. Fold it in half again. And open. Four equal parts. Each one is called a quarter. */
const S10: React.FC<T> = ({t}) => {
  const last = wd(10, 'paratha') - 0.08, B = wd(10, 'Do') - 0.1, hands = wd(10, 'hands') - 0.05, f0 = wd(10, 'Fold') - 0.05, f1 = wd(10, 'half') + 0.22, g0 = wd(10, 'Fold', 2) + 0.02, g1 = wd(10, 'half', 2) + 0.42, o0 = wd(10, 'And') - 0.02, o1 = wd(10, 'open') + 0.55, four = wd(10, 'Four') - 0.04;
  if (t < B) {
    const v = knock(fly(t, [[start(10), 960, 590, 1.1], [last, 960, 610, 1.35], [B, 960, 600, 1.5]]), t, last, 10), y = kf(t, [[last - 0.3, -560], [last, -16]], ei);
    return <g><Paint /><Terrace t={t} v={v} dry={1} up={0} boy={{id: 'fold', mood: 'calm', ly: 0.7}} rose={{sulk: true, dip: 0.02 * sn(t, 1.2), lx: 0.8}} gold={{sulk: true, dip: 0.02 * sn(t, 1.2, 0.3), lx: -0.8}} violet={{sulk: true, dip: 0.02 * sn(t, 1.2, 0.5), lx: 0.8}} jade={{sulk: true, dip: 0.02 * sn(t, 1.2, 0.8), lx: -0.8}}
      top={<><Dish r={165} />{t > last - 0.3 && <Flat x={960} y={y} k={0.24 + 0.03 * boing(t, last)}><Roti r={150} a={0} thick={9} /></Flat>}</>}
      over={<><Halo t={t} x={960} y={TY - 20} r={230} o={0.7 * pr(t, last, last + 0.2)} rays={0.12} /><Mithu t={t} x={1210} y={TY + 26} s={0.55} flip mood="sad" fat={0.6} nod={10} lx={0.7} /></>} /></g>;
  }
  // two folds: the far half comes down, then the left half goes over the right. The paratha opens the same way
  const k1 = pr(t, f0, f1, eio), k2 = pr(t, g0, g1, eio), u2 = pr(t, o0, mix(o0, o1, 0.5), eio), u1 = pr(t, mix(o0, o1, 0.5), o1, eio), a1 = k1 - u1, a2 = k2 - u2;
  const v = fly(t, [[B, 960, 540, 1.03], [g1, 980, 590, 1.15], [o1, 960, 540, 1.05], [LE(10) + 0.4, 960, 535, 1.14]]), c1 = Math.cos(a1 * Math.PI), c2 = Math.cos(a2 * Math.PI), flat1 = a1 >= 0.999, gap = 26 * pr(t, four - 0.1, four + 0.18, back0), cr = pr(t, o1 - 0.1, o1 + 0.15) * (1 - pr(t, four - 0.15, four)), leave = pr(t, o1, o1 + 0.45, ei);
  // the fingertips hold the moving edge
  const wig = t < f0 ? 10 * Math.sin(t * 17) * bump(t, hands - 0.15, hands + 0.6) : 0, L1: P = [QX - 150, QY - QR * 0.88 * c1 + 12], R1: P = [QX + 150, QY - QR * 0.88 * c1 + 12], s2 = pr(t, f1, g0) * (1 - pr(t, mix(o0, o1, 0.45), mix(o0, o1, 0.6))), L2: P = [QX - QR * 0.86 * c2, QY + QR * 0.42], R2: P = [QX + 520, QY + 900];
  const inn = pr(t, B - 0.1, B + 0.35, eo), h = (a: P, b: P): P => [mix(a[0], b[0], s2), mix(a[1], b[1], s2)], hl = h(L1, L2), hr = h(R1, R2);
  return (
    <g><Paint /><Above t={t} v={v}>
      <Halo t={t} x={QX} y={QY} r={520} o={0.8 * pr(t, o1 - 0.1, o1 + 0.3)} rays={0.14} />
      {t >= o1 && t < four - 0.1 ? <Roti x={QX} y={QY} r={QR} /> : t >= o1 ? <Quarters t={t} gap={gap} words={STAMPS} light={[0, 1, 2, 3].map((i) => four + 0.1 + i * 0.18)} /> :
        flat1 ? (
          <g>{/* folded once: the lower half, two layers; its left side turns over the right */}
            <Roti x={QX} y={QY} r={QR} piece={QUARTERS[2]} other thick={7} />
            <g transform={`translate(${QX} ${QY}) scale(${Math.abs(c2) < 0.03 ? 0.03 : c2} ${1 + 0.06 * Math.sin(a2 * Math.PI)})`}><Roti r={QR} piece={QUARTERS[3]} other={c2 > 0} thick={7} /></g>
            {a2 > 0 && a2 < 1 && <path d={`M${QX} ${QY}V${QY + QR}`} stroke="#ffe9b0" strokeWidth={9} opacity={0.7} strokeLinecap="round" />}
          </g>
        ) : <FoldDown x={QX} y={QY} r={QR} k={a1} />}
      {t > g1 && t < o1 && <path d={`M${QX} ${QY}V${QY + QR}`} stroke="#8a4a14" strokeWidth={4} opacity={0.5 * (a2 < 0.999 ? 1 : 0)} />}
      <Line x1={QX - QR} y1={QY} x2={QX + QR} y2={QY} o={cr} /><Line x1={QX} y1={QY - QR} x2={QX} y2={QY + QR} o={cr} />
      <Spark x={QX} y={QY} r={90 * bump(t, o1 - 0.05, o1 + 0.5)} />
      <Hand x={hl[0] - 380 * leave + wig} y={hl[1] + 620 * (1 - inn) + 900 * leave - 26 * bump(t, hands - 0.1, hands + 0.4)} a={mix(10, mix(10, -6, a2), s2)} s={0.85} curl={a1 > 0 && a1 < 1 || a2 > 0 && a2 < 1 ? 0.75 : 0.25} />
      <Hand x={hr[0] + 380 * leave - wig} y={hr[1] + 620 * (1 - inn) + 900 * leave - 26 * bump(t, hands, hands + 0.5)} a={-10} s={0.85} flip curl={a1 > 0 && a1 < 1 ? 0.75 : 0.25} />
      {STAMPS.map((a, i) => <Puff key={i} t={t} a={a} x={QX + QAT[i][0] * (gap + 0.42 * QR)} y={QY + QAT[i][1] * (gap + 0.42 * QR)} r={100} seed={i} />)}
      {t > o1 + 0.3 && <Mithu t={t} x={mix(2150, 1610, pr(t, o1 + 0.3, o1 + 0.8, eo))} y={960} s={0.95} flip mood={t > STAMPS[0] ? 'happy' : 'calm'} lx={0.8} ly={-0.3} open={t > STAMPS[3] ? 0.35 : 0} fat={0.6} nod={6 * sn(t, 0.84)} />}
    </Above></g>
  );
};

/* the four plates seen from above, each with its owner's colour */
const SEATS: [keyof typeof SARI, number, number][] = [['violet', 470, 292], ['jade', 1450, 292], ['gold', 1450, 788], ['rose', 470, 788]];

const Served: React.FC<{who: (keyof typeof SARI)[]}> = ({who}) => <>{(['violet', 'jade', 'rose', 'gold'] as const).map((w) => <g key={w}><Plate x={PLACES[w][0]} y={PLACES[w][1]} r={96} c={SARI[w]} />{who.includes(w) && <Flat x={PLACES[w][0]} y={PLACES[w][1] - 8} k={0.34}><g transform={`translate(${w === 'violet' || w === 'rose' ? 60 : -60} 58)`}><Roti r={132} piece={QUARTERS[w === 'violet' || w === 'rose' ? 0 : 1]} thick={12} /></g></Flat>}</g>)}</>;

/* 11  Four queens. Four quarters. Nobody sulks. It is so quiet, you can hear them chew. */
const S11: React.FC<T> = ({t}) => {
  const q4 = wd(11, 'queens') - 0.25, f4 = wd(11, 'Four', 2) - 0.15, qu = wd(11, 'quarters') + 0.25, C = wd(11, 'Nobody') - 0.05, quiet = wd(11, 'quiet'), chew0 = wd(11, 'quiet') + 0.3;
  if (t < C) {
    const v = fly(t, [[start(11), 960, 535, 1.14], [q4 + 0.2, 960, 540, 1.02], [C, 960, 540, 1.02]]), k = pr(t, f4, qu, eio);
    return <g><Paint /><Above t={t} v={v}>
      {SEATS.map(([w, x, y], i) => { const p = pr(t, q4 + i * 0.07, q4 + 0.4 + i * 0.07, back0); return <Thali key={w} x={mix(x < 960 ? -300 : 2220, x, p)} y={y} r={228} c={SARI[w]} />; })}
      <Halo t={t} x={QX} y={QY} r={430} o={0.7 * (1 - k)} rays={0.1} />
      <Quarters t={t} gap={26} to={SEATS.map(([, x, y]) => [x, y] as P)} k={k} words={STAMPS} />
      {k > 0.95 && SEATS.map(([w, x, y], i) => <Spark key={w} x={x + 180} y={y - 170} r={46 * bump(t, qu + i * 0.06, qu + 0.5 + i * 0.06)} />)}
    </Above></g>;
  }
  const v = t < chew0 ? fly(t, [[C, 960, 580, 1.1], [chew0, 960, 595, 1.2]]) : fly(t, [[chew0, 520, 535, 1.95], [chew0 + 0.2, 530, 535, 1.95], [LE(11) + 0.1, 1400, 535, 1.95]], 0.2), full = pr(t, C, C + 0.9), ch = t > chew0 ? Math.max(0, Math.sin((t - chew0) * 12.6)) : 0;
  const q = (lx: number): Q => ({mood: 'happy2', lx: t > chew0 ? 0 : lx, ly: t > chew0 ? 0 : 0.5, chew: ch, dip: 0.028 * ch, lean: lx * 2 * ch});
  return <g><Paint /><Terrace t={t} v={v} dry={1 - full} up={full} boy={{id: 'fold', mood: 'happy2', lx: sn(t, 1.9) * 0.9, ly: 0.2}} rose={q(0.7)} gold={q(-0.7)} violet={q(0.7)} jade={q(-0.7)}
    top={<Served who={['violet', 'jade', 'rose', 'gold']} />}
    over={<><Mithu t={t} x={1010} y={TY + 58} s={0.42} mood="calm" fat={0.6} lx={Math.floor(t * 2) % 2 ? 0.9 : -0.9} ly={-0.2} />
      {/* crumbs, on every munch */}
      {t > chew0 && [[396, 536], [683, 486], [1237, 486], [1524, 536]].map(([x, y]) => { const b = (t - chew0) % 0.4987, d = b - 0.1; return d > 0 && [0, 1, 2].map((i) => <circle key={x + i} cx={x + (i - 1) * 60 * d + (x < 960 ? 6 : -6)} cy={y + 8 - 40 * d + 520 * d * d} r={3.4 - i * 0.5} fill="#d98f35" opacity={1 - d / 0.4} />); })}</>} />
    <rect width={1920} height={1080} fill="#ffb03c" opacity={0.4} style={{mixBlendMode: 'soft-light'}} /><Air t={t} n={34} c="#ffe08a" /></g>;
};

/* the two plates of line 12 and 13, from above */
const PV: P = [470, 540], PJ: P = [1290, 540], PR = 362, PQ = 300;
/** the two quarters on the jade plate. shut = 0..1: they close into a half; go = 0..1: the way of the gift */
const Pair: React.FC<T & {go: number; shut?: number}> = ({t, go, shut = 0}) => {
  const g = 24 * (1 - shut), y = PJ[1] + 0.42 * PQ, x = mix(PV[0] + 0.42 * PQ, PJ[0] - g, go), xj = mix(PJ[0] - 0.42 * PQ, PJ[0] + g, pr(go, 0.35, 0.95, eio)), whole = shut >= 1;
  return <g>
    {whole ? <><Roti x={PJ[0]} y={y} r={PQ} piece={TOP} glow={0.9} /><path d={`M${PJ[0]} ${y}V${y - PQ}`} stroke="#a8621f" strokeWidth={3} opacity={0.55} /></> : <Roti x={xj} y={y} r={PQ} piece={QUARTERS[1]} />}
    <Stamp t={t} a={-1} x={xj + 0.45 * PQ} y={y - 0.42 * PQ} s={56}>quarter</Stamp>
    <g transform={`translate(${x} ${y - 90 * Math.sin(go * Math.PI)})`}>{!whole && <Roti r={PQ} piece={QUARTERS[0]} thick={4 + 10 * Math.sin(go * Math.PI)} />}<Stamp t={t} a={-1} x={-0.45 * PQ} y={-0.42 * PQ} s={56}>quarter</Stamp></g>
  </g>;
};

/* 12  Your turn. One queen is full, so she gives her quarter to her sister. Now her sister has two quarters. What else can we call that? */
const S12: React.FC<T> = ({t}) => {
  const turn = wd(12, 'turn'), A = wd(12, 'One') - 0.14, full = wd(12, 'full') - 0.05, B = wd(12, 'so') - 0.12, g0 = wd(12, 'gives') + 0.1, g1 = wd(12, 'to') + 0.3, two = wd(12, 'two') - 0.05, qs = wd(12, 'quarters') - 0.05, what = wd(12, 'What') - 0.15, end = L(13);
  if (t < A) {
    const v = fly(t, [[start(12), 950, 500, 1.6], [A, 945, 480, 1.9]]);
    return <g><Paint /><Terrace t={t} v={v} boy={{id: 'wonder', mood: 'happy2', lx: 0, ly: 0, lean: 3 * bump(t, turn - 0.1, turn + 0.5), dip: 0.02 * bump(t, turn, turn + 0.3)}} rose={{lx: 0.6}} gold={{lx: -0.6}} violet={{lx: 0.6}} jade={{lx: -0.6}} top={<Served who={['violet', 'jade', 'rose', 'gold']} />} /><Air t={t} /></g>;
  }
  if (t < B) {
    const v = fly(t, [[A, 850, 560, 1.48], [B, 835, 552, 1.57]]), h = bump(t, full, full + 0.24) + 0.7 * bump(t, full + 0.36, full + 0.55);
    return <g><Paint /><Terrace t={t} v={v} boy={{id: 'fold', mood: 'happy2', lx: -0.8}} rose={{lx: 0.9, ly: -0.3}} gold={{}} jade={{lx: -0.8}} violet={{mood: h > 0.15 ? 'shock' : t > full + 0.2 ? 'happy2' : 'calm', lx: 0.2, ly: h > 0.15 ? 0 : 0.8, dip: -0.035 * h, lean: -3 * pr(t, A, full)}}
      top={<Served who={['violet', 'jade']} />}
      over={[0, 1].map((i) => { const a = full + 0.08 + i * 0.36, q = cl((t - a) / 0.7); return q > 0 && q < 1 && <circle key={i} cx={775 + 60 * q} cy={480 - 130 * q} r={13 + 12 * q} fill="#eafaff" stroke="#6db6de" strokeWidth={4} opacity={0.9 * (1 - q)} />; })} /><Air t={t} /></g>;
  }
  const go = pr(t, g0, g1, eio), v = fly(t, [[B, 900, 530, 1.0], [g1, 930, 535, 1.03], [two + 0.5, 1080, 545, 1.13], [what, 1080, 545, 1.14], [end, 1080, 545, 1.18]]), think = t > what, tick = [0, 1, 2, 3].map((i) => LE(12) + 0.15 + i * 0.5), kb = Math.max(...tick.map((q) => bump(t, q, q + 0.2)));
  return (
    <g><Paint /><Above t={t} v={v}>
      <Thali x={PV[0]} y={PV[1]} r={PR} c={SARI.violet} /><Thali x={PJ[0]} y={PJ[1]} r={PR} c={SARI.jade} />
      <Halo t={t} x={PJ[0]} y={PJ[1]} r={440} o={0.75 * pr(t, two, qs + 0.2)} rays={0.12} />
      <Pair t={t} go={go} />
      <Spark x={PJ[0] - 170} y={PJ[1] - 230} r={54 * bump(t, two, two + 0.5)} /><Spark x={PJ[0] + 190} y={PJ[1] - 220} r={54 * bump(t, qs, qs + 0.5)} />
      {/* he thinks so hard that he nearly bursts */}
      {t > what - 0.1 && <Mithu t={t} x={mix(100, 580, pr(t, what - 0.1, what + 0.35, eo))} y={945} s={0.95} mood={t > LE(12) + 1.5 ? 'shock' : 'calm'} lx={think ? (Math.floor(t * 1.6) % 2 ? 0.9 : -0.6) : 0.9} ly={-0.8} nod={-6 + 6 * kb} wl={118} fat={0.6 + 0.25 * pr(t, LE(12), end)} sy={1 + 0.04 * kb} open={0.4 * pr(t, end - 0.5, end)} />}
    </Above></g>
  );
};

/* 13  "Half!" shouts Mithu. Everybody stares. For the first time in his life, Mithu is right. */
const S13: React.FC<T> = ({t}) => {
  const half = wd(13, 'Half') - 0.02, off = wd(13, 'Mithu') - 0.05, B = wd(13, 'Everybody') - 0.12, stare = wd(13, 'stares') - 0.05, jaw = wd(13, 'stares') + 0.35, C = wd(13, 'For') - 0.12, right = wd(13, 'right') - 0.04, faint = right + 0.42;
  if (t < B) {
    const v = knock(fly(t, [[start(13), 1080, 545, 1.18], [half - 0.1, 1080, 545, 1.19], [half + 0.15, 1060, 530, 1.07], [B, 1060, 530, 1.1]]), t, half, 24), shut = pr(t, half - 0.12, half + 0.08, ei);
    return <g><Paint /><Above t={t} v={v}>
      <Thali x={PV[0]} y={PV[1]} r={PR} c={SARI.violet} /><Thali x={PJ[0]} y={PJ[1]} r={PR} c={SARI.jade} />
      <Halo t={t} x={PJ[0]} y={PJ[1]} r={520} o={shut} rays={0.26} /><Pair t={t} go={1} shut={shut} />
      <Sparks t={t} n={shut > 0.9 ? 12 : 0} x={960} y={640} w={680} h={210} c="#fff" r={28} />
      <Flag t={t} a={half + 0.02} x={PJ[0] + 4} y={PJ[1] - 60} s={1.5} r={3} off={off} />
      <Mithu t={t} x={580} y={945} s={0.95 + 0.1 * bump(t, half, half + 0.4)} mood={t > half ? 'proud' : 'shock'} open={t > half - 0.04 ? 1 - 0.8 * pr(t, half + 0.45, half + 0.65) : 0.4} wl={t > half ? 140 : 118} wr={t > half ? 100 : 8} fat={0.85} sy={1 + 0.16 * boing(t, half, 22, 5)} lx={0.8} ly={-0.6} />
    </Above></g>;
  }
  if (t < C) {
    const v = fly(t, [[B, 960, 590, 1.1], [jaw, 960, 590, 1.2], [C, 960, 600, 1.45]], 0.2), leap = pr(t, stare - 0.2, stare + 0.05, eo), Q0 = (lx: number, ly = 0.5): Q => ({mood: 'shock', was: 'happy2', since: stare - 0.15, lx, ly, lean: (lx > 0 ? 3 : -3) * pr(t, stare - 0.15, stare)});
    return <g><Paint /><Terrace t={t} v={v} boy={{id: 'worried', x: 960, mood: 'shock', was: 'calm', since: stare - 0.1, lx: 0, ly: 1}} rose={Q0(0.9)} gold={Q0(-0.9)} violet={Q0(0.8, 0.8)} jade={Q0(-0.8, 0.8)}
      behind={leap > 0 && <g><path d="M1396 700q20 -60 8 -120" stroke="#9fdcf5" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.7} /><Fish t={t} x={1396} y={mix(760, 545, leap)} s={0.6} lx={-0.9} ly={0.7} mouth={0.8} /></g>}
      top={<>{(['rose', 'violet', 'gold'] as const).map((w) => <Plate key={w} x={PLACES[w][0]} y={PLACES[w][1]} r={92} c={SARI[w]} />)}<Plate x={1142} y={-42} r={92} c={SARI.jade} /><Flat x={1142} y={-44} k={0.3}><Roti r={118} piece={TOP} y={44} thick={9} /></Flat></>}
      over={<Mithu t={t} x={940} y={TY + 64} s={0.64} mood={t > jaw ? 'shock' : 'proud'} fat={0.6} open={t > jaw ? 0.95 * pr(t, jaw, jaw + 0.18, eo) : 0} lx={t < jaw ? (t < stare + 0.1 ? 0 : t < stare + 0.22 ? -0.9 : 0.9) : 0} wl={t < stare ? 70 : 8} />} /></g>;
  }
  const v = knock(fly(t, [[C, 950, 590, 1.75], [right - 0.3, 950, 585, 1.95], [right + 0.1, 960, 580, 1.25], [L(14) + 0.3, 960, 585, 1.3]]), t, faint + 0.24, 12), fall = pr(t, faint, faint + 0.26, ei), party = t > right, wow: Q = party ? {mood: 'laugh', was: 'shock', since: right} : {mood: 'shock'}, crownY = kf(t, [[right - 0.3, 160], [right - 0.02, 550]], ei);
  return <g><Paint /><Terrace t={t} v={v} jet={party ? 1.35 : 1} boy={{id: party ? 'delighted' : 'worried', mood: party ? 'laugh' : 'shock', ly: 0.6, dip: -0.03 * bump(t, right, right + 0.3)}} rose={{...wow, lx: 0.9, dip: -0.02 * bump(t, right, right + 0.35)}} gold={{...wow, lx: -0.9, dip: -0.02 * bump(t, right + 0.06, right + 0.4)}} violet={{...wow, lx: 0.9}} jade={{...wow, lx: -0.9}} behind={<g opacity={pr(t, C + 0.1, C + 0.8)}><path d={`M800 -80H1080L1240 ${TY}H640Z`} fill="#fff8cf" opacity={0.6} /><Rays x={940} y={560} n={14} r={900} c="#fff1b0" o={0.35} a={t * 8} /></g>}
    top={<>{(['rose', 'violet', 'gold'] as const).map((w) => <Plate key={w} x={PLACES[w][0]} y={PLACES[w][1]} r={92} c={SARI[w]} />)}<Plate x={1142} y={-42} r={92} c={SARI.jade} /><Flat x={1142} y={-44} k={0.3}><Roti r={118} piece={TOP} y={44} thick={9} /></Flat></>}
    over={<>
      <ellipse cx={940} cy={TY + 46} rx={190} ry={36} fill="#fff3a8" opacity={0.6 * pr(t, C + 0.1, C + 0.8)} />
      <g><Mithu t={t} x={940} y={TY + 64 - 50 * fall} s={0.64} a={-88 * fall + 5 * boing(t, faint + 0.26, 20, 5)} fat={0.6} feet mood={fall > 0.3 ? 'faint' : party ? 'happy' : t > C + 0.7 ? 'happy' : 'shock'} open={fall > 0 ? 0.25 : party ? 0.6 : 0.4 * (1 - pr(t, C + 0.6, C + 1))} hat={false} lx={0} ly={party ? 0 : -0.4} wl={fall > 0 ? 60 : party ? 120 : 20} wr={party ? 100 : 20} sy={1 - 0.1 * bump(t, right, right + 0.2)} />
        {t > right - 0.3 && (fall > 0 ? <Crown x={mix(935, 728, fall)} y={mix(550, 712, fall)} k={0.46} a={-84 * fall} /> : <Crown x={934} y={crownY} k={0.46} />)}</g>
      {fall > 0.9 && [0, 1, 2].map((i) => { const g = t * 5 + i * 2.1; return <Marigold key={i} x={745 + Math.cos(g) * 66} y={622 + Math.sin(g) * 17} r={13} />; })}
    </>} />
    <Confetti t={t} a={right} x={-20} y={420} n={46} v={1500} /><Confetti t={t} a={right + 0.08} x={1940} y={420} n={46} v={1500} seed={9} /><Air t={t} /></g>;
};

/** the flower boat with the banner, at the end of the day */
const Farewell: React.FC<T & {v: View; x: number; tail?: boolean}> = ({t, v, x, tail}) => (
  <Set id="steps" v={v}>
    <Shimmer t={t} y0={640} y1={1060} n={50} c="#fff6d8" o={0.55} />
    {[[330, 790, 0.8], [1590, 790, 0.8]].map(([a, b, s], i) => <Fountain key={i} t={t} x={a} y={b} s={s} h={340} seed={i} />)}
    <Boat t={t} x={x} y={905 + sn(t, 2.3) * 5} s={1.12} a={1.1 * sn(t, 2.9)} banner={1}>
      <Banner t={t} />
      {tail && <g transform={`translate(20 -88)`}><Mithu t={t} x={-70} y={0} s={0.62} a={-82} mood="faint" fat={1.1} bib hat={false} wl={24} sy={1 + 0.03 * sn(t, 2.4)} sx={1 + 0.05 * sn(t, 2.4)} />{[0, 1, 2].map((i) => { const q = (t * 0.5 + i / 3) % 1; return <circle key={i} cx={-265 - 50 * q} cy={-70 - 90 * q} r={5 + 12 * q} fill="none" stroke="#fff" strokeWidth={5} opacity={1 - q} />; })}</g>}
    </Boat>
  </Set>
);

/* 14  So when you share a paratha, do not just count the pieces. Check that they are equal. And if a parrot offers to cut it, say no, thank you. */
const S14: React.FC<T> = ({t}) => {
  const A = wd(14, 'do') - 0.1, count = wd(14, 'count') - 0.05, B = wd(14, 'Check') - 0.16, eq = wd(14, 'equal') - 0.05, C = wd(14, 'And') + 0.16, par = wd(14, 'parrot') - 0.12, cut = wd(14, 'cut'), no = wd(14, 'no') - 0.05, thank = wd(14, 'thank'), snip = LE(14) + 0.2, open = snip + 0.95;
  if (t < A) return <g><Paint /><Farewell t={t} v={fly(t, [[start(14), 960, 600, 1.02], [A, 960, 580, 1.1]])} x={kf(t, [[start(14), 760], [A, 960]], (q) => q * (2 - q))} /><Air t={t} /></g>;
  if (t < B) {
    const X = 850, Y = 560, r = 340, v = fly(t, [[A, 960, 540, 1.04], [B, 950, 545, 1.1]]), n = t > count + 0.35 ? 2 : t > count ? 1 : 0;
    return <g><Paint /><Above t={t} v={v}><Roti x={X - 36} y={Y - 26 * bump(t, count, count + 0.3)} r={r} piece={BIGGER} /><Roti x={X + 36} y={Y - 26 * bump(t, count + 0.35, count + 0.65)} r={r} piece={SMALLER} />
      <Mithu t={t} x={1500} y={900} flip s={1.1} mood="proud" wl={122} show={n} fat={0.6} lx={0.7} ly={-0.3} open={n && (bump(t, count, count + 0.25) || bump(t, count + 0.35, count + 0.6)) ? 0.5 : 0.05} /></Above></g>;
  }
  if (t < C) {
    const X = 1000, Y = 550, r = 340, v = fly(t, [[B, 940, 545, 1.08], [C, 930, 550, 1.16]]), k = pr(t, B + 0.1, eq, eio), c = Math.cos(k * Math.PI), g = pr(t, eq, eq + 0.2);
    return <g><Paint /><Above t={t} v={v}><Halo t={t} x={X - 150} y={Y} r={520} o={g} rays={0.24} /><Roti x={X} y={Y} r={r} piece={LEFT} glow={g} /><g transform={`translate(${X} ${Y}) scale(${Math.abs(c) < 0.03 ? 0.03 : c} ${1 + 0.06 * Math.sin(k * Math.PI)})`}><Roti r={r} piece={RIGHT} other={c < 0} thick={c < 0 ? 0 : 4} /></g>
      <Spark x={X - r - 60} y={Y - 90} r={70 * bump(t, eq, eq + 0.5)} /><Mithu t={t} x={1530} y={910} flip s={1.05} mood={g ? 'happy' : 'calm'} fat={0.6} lx={0.8} open={0.5 * g} /></Above></g>;
  }
  if (t < open) {
    // he has come to the viewer's own plate
    const v = fly(t, [[C, 960, 560, 1.12], [par, 960, 560, 1.16], [snip - 0.5, 960, 520, 1.3], [snip, 960, 560, 1.6]]), y = kf(t, [[par - 0.2, -260], [par + 0.1, 880], [par + 0.22, 830], [par + 0.36, 850]], (q) => q * q * (3 - 2 * q)), jaw = t < snip - 0.45 ? 0.12 * Math.abs(Math.sin(t * 9)) * (t > cut && t < cut + 0.5 ? 6 : 0) : pr(t, snip - 0.45, snip - 0.05), shut = pr(t, snip - 0.04, snip + 0.05, ei), d = t - snip, blinkE = d > 0.2 ? 1 - Math.max(bump(d, 0.4, 0.52), bump(d, 0.58, 0.7)) : 0;
    const teeth = (up: boolean) => { const n = 12; let q = up ? 'M-50 -700H1970V' : 'M-50 1800H1970V'; q += `${540}`; for (let i = 0; i < n; i++) q += `L${1970 - ((i + 0.5) * 2020) / n} ${540 + 46}L${1970 - ((i + 1) * 2020) / n} 540`; return q + 'Z'; };
    return <g><Paint /><Terrace t={t} v={v} blur={0.8} boy={{id: t > no ? 'wait' : 'worried', x: t > no ? 560 : 640, mood: t > no ? 'worry' : 'shock', lx: 0.9}} rose={{mood: 'worry', lx: 0.9}} gold={{mood: 'worry', lx: -0.9}} />
      <g><path d="M-100 860Q960 700 2020 860V1200H-100Z" fill="url(#marble)" stroke={INK} strokeWidth={8} /><path d="M-100 905Q960 745 2020 905" stroke="#dcae4a" strokeWidth={8} fill="none" /></g>
      <Mithu t={t} x={960} y={y + 26 + 20 * jaw} s={2.05} mood={t > no ? (t > thank ? 'sly' : 'shock') : 'proud'} bib fat={0.5} open={jaw} lx={0} ly={t < cut ? 0.1 : t < no ? 0.8 : 0} feet={false} wl={t < cut ? 60 : 30} wr={t < cut ? 60 : 30} nod={-6 + 14 * pr(t, snip - 0.1, snip)} />
      <Plate x={960} y={968} r={400} c="#2f56b0" /><Flat x={960} y={948} k={0.25}><Roti r={330} thick={16} /></Flat>
      {shut > 0 && <g><path d={teeth(true)} transform={`translate(0 ${-700 * (1 - shut)})`} fill="#14304a" /><path d={teeth(false)} transform={`translate(0 ${700 * (1 - shut)})`} fill="#14304a" /></g>}
      {d > 0.14 && <g>{[-1, 1].map((q) => <g key={q} transform={`translate(${960 + q * 92} 520) scale(1 ${Math.max(0.06, blinkE)})`}><ellipse rx={62} ry={72} fill="#fffdf4" /><circle cx={0} cy={6} r={30} fill="#2a1608" /><circle cx={11} cy={-7} r={10} fill="#fff" /></g>)}</g>}
    </g>;
  }
  const o = pr(t, open, open + 0.3, eo);
  return <g><Paint /><rect width={1920} height={1080} fill="#14304a" /><Iris x={960} y={520} p={o * 0.6 + (o >= 1 ? 1 : 0)} c="#ffd98a"><Farewell t={t} v={fly(t, [[open, 960, 580, 1.12], [129, 960, 570, 1.17]], 0.5)} x={960} tail /><rect width={1920} height={1080} fill="#ffb03c" opacity={0.35} style={{mixBlendMode: 'soft-light'}} /></Iris><Air t={t} n={30} c="#ffe08a" /></g>;
};

export const SCENES: Scene[] = [
  {C: S0}, {C: S1, from: ['#8fd3f0', 960, 560]}, {C: S2, from: ['#ffd98a', 1000, 600]}, {C: S3, from: ['#bfe8fa', 960, 560]}, {C: S4, k: 'cut'}, {C: S5, k: 'cut'}, {C: S6, k: 'cut'},
  {C: S7, k: 'cut'}, {C: S8, from: ['#8fd3f0', 960, 640]}, {C: S9, k: 'cut'}, {C: S10, k: 'cut'}, {C: S11, k: 'cut'}, {C: S12, k: 'cut'}, {C: S13, k: 'cut'}, {C: S14, from: ['#ffd98a', 960, 560]},
];
