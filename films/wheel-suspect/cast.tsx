// The cast, props and sets of this film. People and places are painted (pictures.json). Inspector Nip, the Sun, the wheel
// and every other suspect are drawn here, so that they can act. Everything is a function of t.
import React, {useId} from 'react';
import {PaintedFace, type Head} from './faces';
import {Eye as KitEye, Glow, L, Pic, back, blink, cl, ei, eio, eo, hOf, mix, pr, rnd, sc, sn, wd, type Mood, type P, type View} from '@kit';
import {CREAM, INK, Txt, widthOf} from './text';

/** the kit's eye, but a shut one keeps its skin-coloured lid */
const Eye: typeof KitEye = (q) => <KitEye {...q} closed={Math.min(q.closed ?? 0, 0.88)} />;

export const LN = '#54302c'; // the brown outline of the paintings
export const lin = (x: number) => x;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** 0 before a, up at the middle, 0 after b */
export const bump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));
const uid = () => useId().replace(/\W/g, '');

/* ==== the story's clock: wind, windmill and wheel run, stop and run again, the same in every scene ==== */
export const FREEZE = wd(6, 'move') + 0.12, // "Nobody move!"
  CALM = wd(6, 'stops'), // the wind stops
  MILLSTOP = wd(7, 'stops') + 0.45, // the windmill stands still
  WHEELSTOP = wd(7, 'stops', 2) + 0.55, // the wheel stands still, Grandpa at the very top
  AGAIN = wd(8, 'moves') - 0.12,
  BREEZE = wd(9, 'wind') - 0.3;
/** turns at `speed` and slows down over `ramp` seconds, to be exactly at 0 from the moment `stop` on */
const run = (t: number, stop: number, ramp: number, speed: number) => {
  const u = cl(t - (stop - ramp), 0, ramp);
  return speed * (Math.min(0, t - (stop - ramp)) + u - (u * u) / (2 * ramp) - ramp / 2);
};
const start = (t: number, a: number, ramp: number, speed: number) => {
  const u = Math.max(0, t - a);
  return speed * (u < ramp ? (u * u) / (2 * ramp) : u - ramp / 2);
};
export const wheelA = (t: number) => run(t, WHEELSTOP, 2.2, 13) + start(t, AGAIN, 0.8, 13);
export const millA = (t: number) => run(t, MILLSTOP, 5.6, 150) + start(t, BREEZE, 1.6, 120);
/** how hard the wind blows, 0..1 */
export const windAt = (t: number) => (t < BREEZE ? 1 - pr(t, CALM, CALM + 0.5) : pr(t, BREEZE, BREEZE + 1.2));
/** the clock of everything the wind carries: it stands still from "Nobody move!" */
export const airT = (t: number) => (t < BREEZE ? Math.min(t, FREEZE) : t);
/** gold in the wire: electricity from the windmill, then from the panels */
export const POWER = (t: number) => (t < wd(7, 'stops', 2) - 0.3 ? 1 : t < wd(8, 'Click') ? 0 : 1);

/* ==== MEASURED on the painted pictures (work/check/h0.jpg, h1.jpg, place_*.jpg) ==== */
type Man = {head: Head; ax: number; skip?: string};
export const PEOPLE = {
  gknit: {ax: 339, skip: 'bnm', head: {x: 339, y: 194, r: 111, nose: 50, lips: 80, skin: '#d08a5c', build: 'grandpa'}},
  gwave: {ax: 470, skip: 'bnm', head: {x: 469, y: 193, r: 111, nose: 50, lips: 80, tilt: 3, skin: '#d08a5c', build: 'grandpa'}},
  gscarf: {ax: 546, skip: 'bnm', head: {x: 546, y: 194, r: 111, nose: 50, lips: 80, skin: '#d08a5c', build: 'grandpa'}},
  geat: {ax: 328, skip: 'bnm', head: {x: 328, y: 194, r: 111, nose: 50, lips: 80, skin: '#d08a5c', build: 'grandpa'}},
  opswitch: {ax: 287, head: {x: 281, y: 188, r: 75, nose: 36, lips: 62, turn: 25, skin: '#d08e61', build: 'woman'}},
  oplaugh: {ax: 217, skip: 'nm', head: {x: 222, y: 172, r: 75, nose: 36, lips: 62, turn: 25, skin: '#d08e61', build: 'woman'}},
  fairgirl: {ax: 363, head: {x: 363, y: 196, r: 95, nose: 42, lips: 69, skin: '#d08e61', build: 'child'}},
  fairboy: {ax: 299, head: {x: 299, y: 208, r: 95, nose: 42, lips: 70, skin: '#d08e61', build: 'child'}},
  fairlady: {ax: 290, head: {x: 244, y: 192, r: 78, nose: 38, lips: 68, turn: 22, skin: '#d08e61', build: 'woman'}},
  fairman: {ax: 285, head: {x: 285, y: 188, r: 90, nose: 44, lips: 86, skin: '#d08e61', build: 'man'}},
} satisfies Record<string, Man>;
export type Who = keyof typeof PEOPLE;
export const HAND = {opswitch: [717, 290], lunch: [358, 640], needles: [339, 520], fistL: [62, 410], fistR: [1038, 410]} satisfies Record<string, P>;

/** x = the middle of the body, y = the soles, k = size (1 = the picture's own pixels). Nobody travels: they lean and swap poses */
export const Person: React.FC<{t: number; id: Who; x: number; y: number; k: number; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; lean?: number; seed?: number}> = ({t, id, x, y, k, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0, lean = 0, seed = 0.5}) => {
  const W = 1 / sc(id, 1), H = hOf(id, W), q = PEOPLE[id] as Man;
  return (
    <g transform={`translate(${x} ${y}) skewX(${-lean}) scale(${k} ${k * (1 + sn(t, 3, seed) * 0.004)}) translate(${-q.ax} ${-H + 8})`}>
      <Pic id={id} x={0} y={0} w={W} />
      <PaintedFace t={t} head={q.head} mood={mood} was={was} p={pr(t, since, since + 0.22, eio)} lx={lx} ly={ly} seed={seed} skip={q.skip} />
    </g>
  );
};
export const handAt = (id: Who, x: number, y: number, k: number, [px, py]: P): P => [x + (px - (PEOPLE[id] as Man).ax) * k, y + (py - hOf(id, 1 / sc(id, 1)) + 8) * k];

/* ---- colours ---- */
const G2: React.FC<{id: string; c: [string, string, string]}> = ({id, c}) => (
  <radialGradient id={id} cx=".36" cy=".26" r=".9">{c.map((q, i) => <stop key={i} offset={i / 2} stopColor={q} />)}</radialGradient>
);
const V2: React.FC<{id: string; c: string[]}> = ({id, c}) => (
  <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</linearGradient>
);
export const Paint: React.FC = () => (
  <defs>
    <G2 id="cCrab" c={['#ffb08a', '#f4703f', '#d04a26']} />
    <G2 id="cSun" c={['#fffbd0', '#ffdc4a', '#ffb21c']} />
    <G2 id="cCoral" c={['#ffb3a0', '#f27a63', '#d3533f']} />
    <G2 id="cBlue" c={['#bfeaff', '#5cb8e8', '#2f86c4']} />
    <G2 id="cMint" c={['#d6fbe6', '#7fd8ad', '#3fa883']} />
    <G2 id="cCorn" c={['#ffffff', '#fff4cf', '#f3cf85']} />
    <V2 id="cBrass" c={['#fff0b0', '#eeb94a', '#b97c26']} />
    <V2 id="cWhite" c={['#ffffff', '#f4f8ff', '#cfe0f2']} />
    <V2 id="cHat" c={['#4a6a9c', '#31507f', '#213a61']} />
    <V2 id="cPanel" c={['#5fa8ec', '#2f6fc4', '#1f4f9c']} />
    <V2 id="cWood" c={['#dba468', '#b87a42', '#94592a']} />
    <V2 id="cDeck" c={['#f7d6a2', '#efc288', '#e2aa6c']} />
    <V2 id="cGlass" c={['#e6fbff', '#c2ecfb', '#a6def5']} />
  </defs>
);

/* ---- places ---- */
const pin = (v: View) => {
  const z = Math.max(1.02, v.z);
  return {z, cx: 960 + cl(v.cx - 960, -(1050 - 960 / z), 1050 - 960 / z), cy: 540 + cl(v.cy - 540, -(588 - 540 / z), 588 - 540 / z)};
};
/** a painted place with the action pinned to it, so that nothing slides over its floor */
export const Set: React.FC<{id: string; v: View; blur?: number; children?: any; tint?: string; to?: number}> = ({id, v, blur = 0, children, tint, to = 0}) => {
  const f = pin(v);
  return (
    <g transform={`translate(960 540) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>
      {blur < 1 && <Pic id={id} x={-96} y={-54} w={2112} />}
      {blur > 0 && <Pic id={id + '_blur'} x={-96} y={-54} w={2112} op={blur} />}
      {tint && <rect x={-96} y={-54} width={2112} height={1188} fill={tint} opacity={to} />}
      {children}
    </g>
  );
};
/** where a point of a <Set> is on the screen */
export const spot = (v: View, x: number, y: number): P => {
  const f = pin(v);
  return [960 + (x - f.cx) * f.z, 540 + (y - f.cy) * f.z];
};
/** a round window that opens on another shot */
export const Iris: React.FC<{x: number; y: number; p: number; c?: string; children: any}> = ({x, y, p, c = '#fff', children}) => {
  const id = uid();
  return p <= 0 ? null : p >= 1 ? <g>{children}</g> : (
    <g>
      <clipPath id={id}><circle cx={x} cy={y} r={p * 2150} /></clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={p * 2150} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 8} />
    </g>
  );
};
/** shots that follow each other with a straight cut: [from, element] */
export const Cuts: React.FC<{t: number; list: [number, () => React.ReactNode][]}> = ({t, list}) => {
  let k = 0;
  list.forEach(([a], i) => { if (t >= a) k = i; });
  return <g key={k}>{list[k][1]()}</g>;
};
export const Shade: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.26}) => <ellipse cx={x} cy={y} rx={w} ry={Math.max(4, w * 0.13)} fill="#8a6a4a" opacity={o} />;

/* ---- faces for things ---- */
export type Look = 'smile' | 'sleepy' | 'yawn' | 'whistle' | 'shock' | 'worry' | 'grin' | 'sly' | 'flat' | 'sad' | 'talk';
/** r = about the half width of the face; skin = the colour of the lids */
export const Mug: React.FC<{t: number; r: number; look?: Look; lx?: number; ly?: number; skin: string; seed?: number; gap?: number; blush?: string}> = ({t, r, look = 'smile', lx = 0, ly = 0, skin, seed = 0.3, gap = 0.4, blush = '#ff8a6a'}) => {
  const big = look === 'shock' ? 1.22 : 1, lid = look === 'sleepy' ? 0.5 : look === 'yawn' ? 0.85 : look === 'sly' ? 0.34 : look === 'flat' ? 0.3 : 0,
    e = r * 0.23 * big, shut = look === 'grin' ? 0 : Math.max(blink(t, seed), 0), brow = look === 'worry' || look === 'sad' ? 16 : look === 'sly' ? -14 : 0,
    talk = 0.5 + 0.5 * Math.abs(Math.sin(t * 13)) * Math.abs(Math.sin(t * 5.3 + 1));
  const y0 = r * 0.36, w = r * 0.34, S = {stroke: LN, strokeWidth: r * 0.07, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return (
    <g>
      {[-1, 1].map((d) => <ellipse key={d} cx={d * r * (gap + 0.24)} cy={r * 0.26} rx={r * 0.15} ry={r * 0.09} fill={blush} opacity={0.45} />)}
      {[-1, 1].map((d) => (
        <g key={d}>
          <ellipse cx={d * r * gap} cy={-r * 0.1} rx={e + r * 0.035} ry={e * 1.2 + r * 0.035} fill={LN} />
          <Eye x={d * r * gap} y={-r * 0.1} r={e} ry={e * 1.2} lx={lx} ly={ly} lid={lid} closed={shut} skin={skin} w="#ffffff" pc="#3a2230" p={look === 'shock' ? 0.36 : 0.56} line={LN} />
          {brow !== 0 && <path d={`M${d * r * (gap - 0.17)} ${-r * 0.48 - brow * r * 0.006}L${d * r * (gap + 0.19)} ${-r * 0.48 + brow * r * 0.006}`} {...S} fill="none" />}
        </g>
      ))}
      {look === 'yawn' ? <><ellipse cy={y0 + r * 0.1} rx={r * 0.2} ry={r * 0.27} fill="#8a2f3a" {...S} /><ellipse cy={y0 + r * 0.22} rx={r * 0.12} ry={r * 0.1} fill="#f28a86" /></>
        : look === 'whistle' ? <ellipse cx={r * 0.05} cy={y0} rx={r * (0.075 + 0.012 * sn(t, 0.35))} ry={r * (0.09 + 0.014 * sn(t, 0.35))} fill="#8a2f3a" {...S} />
        : look === 'shock' ? <ellipse cy={y0 + r * 0.05} rx={r * 0.12} ry={r * 0.17} fill="#8a2f3a" {...S} />
        : look === 'grin' ? <path d={`M${-w} ${y0 - r * 0.08}Q0 ${y0 + r * 0.03} ${w} ${y0 - r * 0.08}Q${w * 0.9} ${y0 + r * 0.3} 0 ${y0 + r * 0.3}Q${-w * 0.9} ${y0 + r * 0.3} ${-w} ${y0 - r * 0.08}Z`} fill="#8a2f3a" {...S} />
        : look === 'talk' ? <ellipse cy={y0 + r * 0.03} rx={r * 0.17} ry={r * (0.04 + 0.13 * talk)} fill="#8a2f3a" {...S} />
        : look === 'worry' || look === 'sad' ? <path d={`M${-w * 0.7} ${y0 + r * 0.1}Q0 ${y0 - r * 0.1} ${w * 0.7} ${y0 + r * 0.1}`} fill="none" {...S} />
        : look === 'flat' || look === 'sleepy' ? <path d={`M${-w * 0.6} ${y0}Q0 ${y0 + r * 0.05} ${w * 0.6} ${y0}`} fill="none" {...S} />
        : <path d={`M${-w * 0.9} ${y0 - r * 0.03}Q0 ${y0 + r * 0.2} ${w * 0.9} ${y0 - r * 0.03}`} fill="none" {...S} />}
    </g>
  );
};
export const Note: React.FC<{t: number; a?: number; x: number; y: number; s?: number; n?: number; c?: string}> = ({t, x, y, s = 1, n = 3, c = LN}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const q = (t * 0.55 + i / n) % 1;
      return <g key={i} transform={`translate(${x + q * 120 * s} ${y - q * 95 * s + Math.sin(q * 9 + i) * 14 * s}) rotate(${Math.sin(q * 7) * 14}) scale(${s})`} opacity={Math.sin(q * Math.PI)}>
        <ellipse cx={-7} cy={12} rx={10} ry={7.5} fill={c} transform="rotate(-18 -7 12)" /><path d="M2 10V-24Q8 -12 19 -10" fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" />
      </g>;
    })}
  </g>
);

/* ---- the Sun: in the picture from the first second, looking very innocent ---- */
export const Sun: React.FC<{t: number; x: number; y: number; r?: number; look?: Look; lx?: number; ly?: number; glow?: number; sq?: number; seed?: number}> = ({t, x, y, r = 80, look = 'whistle', lx = 0.7, ly = -0.7, glow = 1, sq = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    <Glow x={0} y={0} r={r * 3.1} c="#fff2a8" o={0.85 * glow} />
    <g transform={`rotate(${t * 6})`}>
      {[...Array(12)].map((_, i) => (
        <path key={i} transform={`rotate(${i * 30}) scale(1 ${1 + (i % 2 ? 0.13 : -0.05) + 0.05 * sn(t, 1.9, i * 0.31)})`} d={`M${-r * 0.17} ${-r * 1.1}Q${-r * 0.03} ${-r * 1.34} 0 ${-r * 1.52}Q${r * 0.03} ${-r * 1.34} ${r * 0.17} ${-r * 1.1}Q0 ${-r * 1.19} ${-r * 0.17} ${-r * 1.1}Z`} fill="#ffc62e" stroke="#e8902a" strokeWidth={r * 0.035} strokeLinejoin="round" />
      ))}
    </g>
    <g transform={`scale(${1 + sq * 0.4} ${1 - sq})`}>
      <circle r={r} fill="url(#cSun)" stroke="#e8902a" strokeWidth={r * 0.055} />
      <path d={`M${-r * 0.72} ${-r * 0.35}A${r * 0.8} ${r * 0.8} 0 0 1 ${-r * 0.2} ${-r * 0.76}`} stroke="#fffce6" strokeWidth={r * 0.1} strokeLinecap="round" fill="none" />
      <Mug t={t} r={r * 0.82} look={look} lx={lx} ly={ly} skin="#ffd23f" seed={0.9} blush="#ff8d4a" />
    </g>
  </g>
);

/* ---- handcuffs ---- */
export const Ring: React.FC<{x: number; y: number; r: number; open?: number; a?: number}> = ({x, y, r, open = 0, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} fill="none" strokeLinecap="round">
    {[[LN, r * 0.52], ['#dfe9f3', r * 0.3]].map(([c, w]: any) => (
      <g key={c} stroke={c} strokeWidth={w}><path d={`M0 ${-r}A${r} ${r} 0 0 0 0 ${r}`} /><path d={`M0 ${-r}A${r} ${r} 0 0 1 0 ${r}`} transform={`rotate(${-open * 75} 0 ${-r})`} /></g>
    ))}
    <rect x={-r * 0.3} y={-r * 1.4} width={r * 0.6} height={r * 0.55} rx={r * 0.12} fill="#b9c9da" stroke={LN} strokeWidth={r * 0.13} />
  </g>
);
/** two rings on a short chain, hanging from (or between) two points */
export const Cuffs: React.FC<{p: P; q: P; r?: number; open?: number; open2?: number; sag?: number}> = ({p, q, r = 20, open = 0, open2 = open, sag = 12}) => {
  const d = `M${p[0]} ${p[1]}Q${(p[0] + q[0]) / 2} ${(p[1] + q[1]) / 2 + sag * 2} ${q[0]} ${q[1]}`, g = (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={LN} strokeWidth={r * 0.42} /><path d={d} stroke="#dfe9f3" strokeWidth={r * 0.2} strokeDasharray={`${r * 0.28} ${r * 0.3}`} />
      <Ring x={p[0]} y={p[1]} r={r} open={open} a={g + 90} /><Ring x={q[0]} y={q[1]} r={r} open={open2} a={g - 90} />
    </g>
  );
};

/* ---- Inspector Nip ---- */
/** x,y = the ground under him. He walks sideways: his feet are worked out from x, so they stay planted while he moves.
 *  l, r = where the claws are (his own units); grip = how far they are open; hat = lift of the hat; step = how far he has walked, if not x */
export const Nip: React.FC<{t: number; x: number; y: number; s?: number; look?: Look | 'dizzy' | 'glad'; lx?: number; ly?: number; l?: P; r?: P; a?: number; up?: number; sq?: number; hat?: number; hatA?: number; cuffs?: boolean; step?: number; shadow?: boolean; topper?: React.ReactNode; back?: boolean; lens?: boolean; talk?: boolean}> = ({
  t, x, y, s = 1, look = 'sly', lx = 0, ly = 0, l, r, a = 0, up = 0, sq = 0, hat = 0, hatA = 0, cuffs, step, shadow = true, topper, lens, talk,
}) => {
  if (s <= 0.01) return null;
  const D = (step ?? x) / s, S = 120, bob = -Math.abs(Math.sin((D / S) * Math.PI * 2)) * 7 + sn(t, 2.2) * 1.6;
  const foot = (i: number, d: number): P => {
    const q = (((D / S + (i % 2 ? 0.5 : 0) + (d > 0 ? 0.25 : 0)) % 1) + 1) % 1, rest = d * (58 + i * 31);
    return q < 0.5 ? [rest + (0.25 - q) * S, 0] : [rest + ((q - 0.75) * S), -Math.sin((q - 0.5) * 2 * Math.PI) * 24]; // on the ground it goes back exactly as fast as he goes forward
  };
  const H = (d: number): P => (d < 0 ? l : r) || [d * (134 + sn(t, 2.6, d * 0.2) * 3), -96 + sn(t, 2.2, d * 0.1) * 5], ink = {stroke: LN, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  const shock = look === 'shock', wo = look === 'worry' || look === 'sad', glad = look === 'glad' || look === 'grin';
  return (
    <g transform={`translate(${x} ${y})`}>
      {shadow && <Shade x={0} y={3} w={Math.max(20, 128 * s - up * 0.15)} o={up > 60 ? 0.12 : 0.28} />}
      <g transform={`translate(0 ${-up}) rotate(${a}) scale(${s * (1 + sq * 0.5)} ${s * (1 - sq)})`}>
        {[-1, 1].map((d) => [2, 1, 0].map((i) => {
          const [fx, fy] = foot(i, d), hx = d * (44 + i * 16), kx = (hx + fx) / 2 + d * 26, ky = -76 + i * 8 + fy * 0.8;
          return <g key={d + '' + i} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M${hx} ${-52 + bob}L${kx} ${ky}L${fx} ${fy - 4}`} stroke={LN} strokeWidth={19} /><path d={`M${hx} ${-52 + bob}L${kx} ${ky}L${fx} ${fy - 4}`} stroke={i % 2 ? '#e9683a' : '#f58052'} strokeWidth={9} /></g>;
        }))}
        <g transform={`translate(0 ${bob})`}>
          {/* eye stalks, body */}
          {[-1, 1].map((d) => <path key={d} d={`M${d * 25} -100L${d * 31} -140`} stroke={LN} strokeWidth={22} strokeLinecap="round" />)}
          {[-1, 1].map((d) => <path key={d} d={`M${d * 25} -100L${d * 31} -140`} stroke="#f4703f" strokeWidth={11} strokeLinecap="round" />)}
          <path d="M-96 -70Q-98 -118 -44 -122Q0 -128 44 -122Q98 -118 96 -70Q88 -24 0 -22Q-88 -24 -96 -70Z" fill="url(#cCrab)" {...ink} />
          <path d="M-74 -56Q-60 -34 0 -32Q60 -34 74 -56Q50 -44 0 -43Q-50 -44 -74 -56Z" fill="#ffd9b8" opacity={0.75} />
          <path d="M-74 -92Q-62 -108 -40 -110" stroke="#ffe3cf" strokeWidth={9} strokeLinecap="round" fill="none" />
          {[[-58, -72], [60, -74], [-68, -60], [70, -62]].map(([q, w], i) => <circle key={i} cx={q} cy={w} r={4.5} fill="#c9441f" opacity={0.6} />)}
          {/* a small silver badge */}
          <path d="M0 -44L5 -35L15 -34L7 -27L10 -17L0 -23L-10 -17L-7 -27L-15 -34L-5 -35Z" transform="translate(48 -20) scale(.95)" fill="url(#cBrass)" stroke={LN} strokeWidth={3} strokeLinejoin="round" />
          {/* mouth */}
          {talk ? <ellipse cy={-80} rx={17} ry={5 + 12 * Math.abs(Math.sin(t * 15))} fill="#7a2130" stroke={LN} strokeWidth={5} />
            : shock ? <ellipse cy={-80} rx={11} ry={15} fill="#7a2130" stroke={LN} strokeWidth={5} />
            : glad ? <path d="M-26 -90Q0 -82 26 -90Q22 -62 0 -62Q-22 -62 -26 -90Z" fill="#7a2130" {...ink} strokeWidth={5} />
            : <path d={wo ? 'M-20 -74Q0 -92 20 -74' : look === 'dizzy' ? 'M-24 -80q8 -10 16 0t16 0t16 0' : 'M-20 -84Q4 -70 24 -88'} fill="none" {...ink} />}
          {/* eyes */}
          {[-1, 1].map((d) => {
            const R = shock ? 28 : 24;
            return (
              <g key={d} transform={`translate(${d * 32} -148)`}>
                <circle r={R + 4} fill={LN} />
                {look === 'dizzy' ? <><circle r={R} fill="#fff" /><path d="M0 0q5 -6 9 1t-7 11t-15 -8t9 -19t21 13" transform={`rotate(${t * 500 * d})`} fill="none" stroke={LN} strokeWidth={4.5} strokeLinecap="round" /></>
                  : <Eye x={0} y={0} r={R} lx={lx} ly={ly} lid={look === 'sly' && d < 0 ? 0.36 : look === 'flat' ? 0.4 : 0} closed={look === 'glad' ? 1 : blink(t, 0.2)} happy={look === 'glad'} skin="#f58052" w={look === 'glad' ? '#f58052' : '#fff'} pc="#2c1a2b" p={shock ? 0.34 : 0.52} line={LN} />}
                {look === 'glad' && <><circle r={R} fill="#f58052" /><path d={`M-14 6Q0 -14 14 6`} fill="none" stroke={LN} strokeWidth={6} strokeLinecap="round" /></>}
              </g>
            );
          })}
          {/* the very big hat, and one eyebrow that knows everything */}
          <g transform={`translate(0 ${-204 - hat}) rotate(${hatA + sn(t, 3.1) * 1.2})`}>
            <path d="M-74 0Q-92 -92 -46 -112Q-14 -122 0 -104Q16 -122 48 -112Q92 -92 74 0Z" fill="url(#cHat)" {...ink} />
            <path d="M-79 -26Q0 -4 79 -26L75 2Q0 20 -75 2Z" fill="url(#cBrass)" {...ink} strokeWidth={5} />
            <path d="M-140 2Q-146 -16 -112 -14Q0 14 112 -14Q146 -16 140 2Q96 32 0 32Q-96 32 -140 2Z" fill="url(#cHat)" {...ink} />
            <path d="M-54 -84Q-46 -98 -32 -100" stroke="#8fb0de" strokeWidth={8} strokeLinecap="round" fill="none" />
            {topper}
          </g>
        </g>
        {/* claws */}
        {[-1, 1].map((d) => {
          const [hx, hy] = H(d), g = (Math.atan2(hy + 84, hx - d * 88) * 180) / Math.PI, snap = 10 + 9 * Math.abs(sn(t, 1.7, d * 0.21));
          return (
            <g key={d}>
              {[[LN, 23], ['#f4703f', 12]].map(([c, w]: any) => <path key={c} d={`M${d * 82} ${-84 + bob}Q${(d * 82 + hx) / 2 + d * 8} ${(hy - 84) / 2 + 26} ${hx} ${hy}`} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" />)}
              <g transform={`translate(${hx} ${hy}) rotate(${g})`}>
                {[-1, 1].map((q) => <path key={q} transform={`rotate(${q * snap})`} d={`M-10 ${q * 2}Q-8 ${q * 38} 28 ${q * 36}Q60 ${q * 30} 66 ${q * 3}Q40 ${q * 14} 22 ${q * 4}Q6 ${-q * 4} -10 ${q * 2}Z`} fill="url(#cCrab)" {...ink} strokeWidth={5.5} />)}
              </g>
            </g>
          );
        })}
        {cuffs && (() => { const [hx, hy] = H(1); return <Cuffs p={[hx + 26, hy + 24]} q={[hx + 34 + sn(t, 1.1) * 8, hy + 84]} r={19} open2={0.5} sag={0} />; })()}
        {lens && (() => { const [hx, hy] = H(1); return <g transform={`translate(${hx + 30} ${hy - 6})`}><path d="M0 0L34 -44" stroke={LN} strokeWidth={20} strokeLinecap="round" /><path d="M0 0L34 -44" stroke="#c98a4a" strokeWidth={10} strokeLinecap="round" /><circle cx={66} cy={-86} r={52} fill="#d9f5ff" opacity={0.55} /><circle cx={66} cy={-86} r={52} fill="none" stroke={LN} strokeWidth={17} /><circle cx={66} cy={-86} r={52} fill="none" stroke="#f0bd4e" strokeWidth={8} /><path d="M36 -100Q44 -118 62 -122" stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" /></g>; })()}
      </g>
    </g>
  );
};
/** a crab's walk between moments: rests at the first and last place */
export const go = (t: number, a: number, b: number, x0: number, x1: number) => mix(x0, x1, pr(t, a, b, (q) => (q < 0.12 ? (q * q) / 0.2112 : q > 0.88 ? 1 - ((1 - q) * (1 - q)) / 0.2112 : (q - 0.06) / 0.88)));

/* ---- electricity: a cable, and the golden line that is only a drawing of the energy in it ---- */
/** d runs from the source to the machine. from..to = the part (0..1) that is lit; beads always travel along d */
export const Wire: React.FC<{t: number; d: string; from?: number; to?: number; w?: number; o?: number}> = ({t, d, from = 0, to = 1, w = 9, o = 1}) => {
  const n = Math.max(0, to - from);
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={LN} strokeWidth={w} />
      <path d={d} stroke="#7d8fae" strokeWidth={w * 0.42} />
      {n > 0.004 && o > 0 && (
        <g opacity={o} strokeDasharray={n >= 1 ? undefined : `0 ${from} ${n} 3`}>
          <path d={d} pathLength={1} stroke="#ffdf5a" strokeWidth={w * 3.4} opacity={0.35} />
          <path d={d} pathLength={1} stroke="#f0a21c" strokeWidth={w * 1.5} />
          <path d={d} pathLength={1} stroke="#ffe36a" strokeWidth={w * 0.95} />
        </g>
      )}
      {n > 0.98 && <path d={d} stroke="#fffdf0" strokeWidth={w * 0.95} strokeDasharray={`${w * 1.1} ${w * 6}`} strokeDashoffset={-t * w * 24} opacity={o} />}
    </g>
  );
};

/* ---- the giant wheel ---- */
const COL = ['#f27a63', '#ffcf4a', '#5cb8e8', '#7fd8ad'];
const RIDERS: (Who | null)[] = ['gknit', 'fairgirl', null, 'fairlady', 'fairboy', null, 'fairman', null, 'fairgirl', null, 'fairlady', 'fairboy'];
const KP = 0.112; // people in a cabin
/** a closed cabin that hangs from 0,0; 140 wide, 160 high */
export const Cabin: React.FC<{t: number; c: string; who?: Who | null; mood?: Mood; lx?: number; ly?: number; swing?: number; scarf?: number; children?: any; since?: number; knits?: boolean}> = ({t, c, who, mood = 'happy2', lx = 0, ly = 0, swing = 0, scarf = 0, children, knits}) => {
  const id = uid();
  return (
    <g transform={`rotate(${swing})`} strokeLinejoin="round">
      <path d="M0 0V22" stroke={LN} strokeWidth={11} strokeLinecap="round" /><circle r={9} fill="url(#cBrass)" stroke={LN} strokeWidth={4} />
      <path d="M-66 40H66V116H-66Z" fill="#fdf0d2" stroke={LN} strokeWidth={4} />
      <clipPath id={id}><rect x={-64} y={36} width={128} height={82} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={-64} y={36} width={128} height={82} fill="url(#cGlass)" />
        <rect x={-64} y={96} width={128} height={30} fill="#e9b36e" />
        {who && <Person t={t} id={who} x={0} y={(who[0] === 'g' ? 188 : 180) + (knits ? Math.abs(Math.sin(t * 18.5)) * -1.3 : 0)} lean={knits ? Math.sin(t * 9.25) * 1.1 : 0} k={KP} mood={mood} lx={lx} ly={ly} seed={0.2 + c.length * 0.1 + (who.length % 3) * 0.2} />}
        {who === 'gscarf' && <g strokeLinecap="round" fill="none"><path d="M-54 84Q0 118 54 84" stroke={LN} strokeWidth={22} /><path d="M-54 84Q0 118 54 84" stroke="#f0705a" strokeWidth={18} /><path d="M-54 84Q0 118 54 84" stroke="#ffc94a" strokeWidth={18} strokeDasharray="12 12" strokeLinecap="butt" /></g>}
        {children}
        <path d="M-56 104L-22 38H-6L-40 104Z" fill="#fff" opacity={0.22} />
      </g>
      <path d="M-72 38V112M72 38V112" stroke={LN} strokeWidth={9} /><path d="M-72 38V112M72 38V112" stroke="#fff" strokeWidth={3.5} />
      <path d="M-82 42Q-74 10 0 10Q74 10 82 42Z" fill={c} stroke={LN} strokeWidth={5} /><path d="M-60 30Q-46 19 -14 17" stroke="#fff" strokeWidth={5} opacity={0.6} fill="none" strokeLinecap="round" />
      <path d="M-78 112H78L70 152Q68 164 54 164H-54Q-68 164 -70 152Z" fill={c} stroke={LN} strokeWidth={5} />
      <path d="M-72 124H72" stroke="#fff" strokeWidth={7} opacity={0.75} />
      {scarf > 0 && <Scarf t={t} x={0} y={108} n={scarf} w={24} still={windAt(t) < 0.1} />}
    </g>
  );
};
export type WheelP = {t: number; x?: number; y?: number; R?: number; ang?: number; look?: Look; lx?: number; ly?: number; point?: number; scarf?: number; grandpa?: Who; gmood?: Mood; lights?: number; mood?: Mood; cuff?: boolean; knits?: boolean};
export const WX = 960, WY = 462, WR = 340;
export const rim = (i: number, ang: number, x = WX, y = WY, R = WR): P => [x + Math.cos(((i * 30 - 90 + ang) * Math.PI) / 180) * R, y + Math.sin(((i * 30 - 90 + ang) * Math.PI) / 180) * R];
export const Wheel: React.FC<WheelP> = ({t, x = WX, y = WY, R = WR, ang = wheelA(t), look = 'sleepy', lx = 0, ly = 0, point = 0, scarf = 0, grandpa = 'gknit', gmood = 'happy2', mood = 'happy2', knits}) => {
  const k = R / 340, sw = t < WHEELSTOP + 3 && t > WHEELSTOP - 0.3 ? Math.sin((t - WHEELSTOP) * 5) * 5 * Math.exp(-Math.max(0, t - WHEELSTOP) * 1.3) : 0;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* the far legs */}
      <path d={`M${x} ${y}L${x - 190 * k} ${y + 500 * k}M${x} ${y}L${x + 190 * k} ${y + 500 * k}`} stroke={LN} strokeWidth={34 * k} /><path d={`M${x} ${y}L${x - 190 * k} ${y + 500 * k}M${x} ${y}L${x + 190 * k} ${y + 500 * k}`} stroke="#ffffff" strokeWidth={23 * k} />
      <g transform={`translate(${x} ${y}) rotate(${ang}) scale(${k})`} fill="none">
        {[[LN, 13], ['#fff', 6]].map(([c, w]: any) => <g key={c} stroke={c} strokeWidth={w}>{[...Array(12)].map((_, i) => { const g = (i * 30 * Math.PI) / 180, h = ((i * 30 + 30) * Math.PI) / 180; return <path key={i} d={`M0 0L${Math.sin(g) * 340} ${-Math.cos(g) * 340}M${Math.sin(g) * 340} ${-Math.cos(g) * 340}L${Math.sin(h) * 268} ${-Math.cos(h) * 268}`} />; })}</g>)}
        {[[340, 26, 16], [268, 18, 10]].map(([r, a, b]) => <g key={r}><circle r={r} stroke={LN} strokeWidth={a} /><circle r={r} stroke={r > 300 ? '#f27a63' : '#ffffff'} strokeWidth={b} /></g>)}
        {[...Array(36)].map((_, i) => <circle key={i} cx={Math.sin(i / 5.7296) * 340} cy={-Math.cos(i / 5.7296) * 340} r={6} fill={i % 2 ? '#fff3b0' : '#ffffff'} />)}
      </g>
      {[...Array(12)].map((_, i) => {
        const [cx, cy] = rim(i, ang, x, y, R);
        return i === 0 ? null : <g key={i} transform={`translate(${cx} ${cy}) scale(${0.66 * k})`}><Cabin t={t + i} c={COL[i % 4]} who={RIDERS[i]} mood={mood} swing={sn(t, 3.4, i * 0.17) * 1.6 + sw} /></g>;
      })}
      {/* the hub is its sleepy face */}
      <g transform={`translate(${x} ${y}) scale(${k})`}>
        {point > 0 && <g transform={`rotate(${-8 + 8 * point})`}><path d={`M52 60Q${110 * point} ${100} ${86 * point} ${190 * point}`} stroke={LN} strokeWidth={21} fill="none" /><path d={`M52 60Q${110 * point} ${100} ${86 * point} ${190 * point}`} stroke="#ffcf4a" strokeWidth={11} fill="none" /><g transform={`translate(${86 * point} ${190 * point}) scale(${point})`}><rect x={-9} y={8} width={18} height={44} rx={9} fill="#fff" stroke={LN} strokeWidth={5} /><circle r={23} fill="#fff" stroke={LN} strokeWidth={5} /></g></g>}
        <circle r={97} fill={LN} /><circle r={90} fill="url(#cBrass)" /><circle r={76} fill="#ffe08a" stroke={LN} strokeWidth={4} />
        <Mug t={t} r={76} look={look} lx={lx} ly={ly} skin="#ffcf5e" seed={0.4} />
      </g>
      {(() => { const [cx, cy] = rim(0, ang, x, y, R); return <g transform={`translate(${cx} ${cy}) scale(${0.66 * k})`}><Cabin t={t} c="#f27a63" who={grandpa} mood={gmood} scarf={scarf} swing={sw} knits={knits} /></g>; })()}
    </g>
  );
};

/* ---- the scarf ---- */
/** hangs straight down from x,y; n = its length in stripes */
export const Scarf: React.FC<{t: number; x: number; y: number; n: number; w?: number; still?: boolean; fringe?: boolean}> = ({t, x, y, n, w = 24, still, fringe = true}) => {
  const h = w * 0.72, m = Math.ceil(n), X = (i: number) => (still ? 0.25 : 1) * sn(t, 2.6, -i * 0.045) * Math.min(i, 9) * w * 0.045;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      {[...Array(m)].map((_, i) => {
        const e = Math.min(1, n - i), a = X(i), b = X(i + e), d = `M${a - w / 2} ${i * h}L${b - w / 2} ${(i + e) * h}H${b + w / 2}L${a + w / 2} ${i * h}Z`;
        return <path key={i} d={d} fill={i % 2 ? '#ffc94a' : '#f0705a'} stroke={i % 2 ? '#ffc94a' : '#f0705a'} strokeWidth={0.8} />;
      })}
      <path d={`M${[...Array(m + 1)].map((_, i) => `${X(Math.min(i, n)) - w / 2} ${Math.min(i, n) * h}`).join('L')}M${[...Array(m + 1)].map((_, i) => `${X(Math.min(i, n)) + w / 2} ${Math.min(i, n) * h}`).join('L')}`} fill="none" stroke={LN} strokeWidth={w * 0.11} />
      {fringe && [-0.4, -0.2, 0, 0.2, 0.4].map((q) => <path key={q} d={`M${X(n) + q * w} ${n * h}l${sn(t, 1.4, q) * 2} ${w * 0.4}`} stroke="#e0523c" strokeWidth={w * 0.11} strokeLinecap="round" />)}
    </g>
  );
};
/** a heap of scarf, k = 0..1 how high it has grown */
export const Heap: React.FC<{x: number; y: number; k: number; s?: number}> = ({x, y, k, s = 1}) => {
  const n = Math.floor(k * 22);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinecap="round" fill="none">
      {[...Array(n)].map((_, i) => {
        const row = Math.floor(i / 4), w = 210 - row * 27, d = i % 2 ? 1 : -1, cx = (rnd(i * 3) - 0.5) * 70, cy = -16 - row * 33 - (i % 4) * 8, p = `M${cx - w * 0.8 * d} ${cy + 8}Q${cx} ${cy - 40} ${cx + w * 0.8 * d} ${cy + 6}`;
        return <g key={i}><path d={p} stroke={LN} strokeWidth={50} /><path d={p} stroke="#f0705a" strokeWidth={42} /><path d={p} stroke="#ffc94a" strokeWidth={42} strokeDasharray="34 34" strokeLinecap="butt" /></g>;
      })}
    </g>
  );
};

/* ---- the suspects ---- */
/** x,y = the ground under it. ang = its turning disc */
export const Motor: React.FC<{t: number; x: number; y: number; s?: number; ang?: number; look?: Look; lx?: number; ly?: number; hum?: number; children?: any}> = ({t, x, y, s = 1, ang = 0, look = 'smile', lx = 0, ly = 0, hum = 1, children}) => (
  <g transform={`translate(${x + Math.sin(t * 70) * 1.2 * hum * s} ${y}) scale(${s})`} strokeLinejoin="round" stroke={LN} strokeWidth={6}>
    <path d="M-96 0V-22H-60V0ZM60 0V-22H96V0Z" fill="#5f7fa8" />
    <rect x={-112} y={-172} width={224} height={152} rx={52} fill="url(#cBlue)" />
    {[-86, 86].map((q) => <path key={q} d={`M${q} -150V-42M${q * 0.86} -156V-36`} strokeWidth={5} opacity={0.55} />)}
    <path d="M-52 -156Q-20 -164 30 -160" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.8} />
    <g stroke="none" transform="translate(0 -92)"><Mug t={t} r={70} look={look} lx={lx} ly={ly} skin="#6fc3ee" seed={0.1} blush="#ff9d8a" /></g>
    {/* the disc that turns */}
    <g transform="translate(0 -210)">
      <path d="M-16 40V0H16V40Z" fill="#b9c9da" />
      <g transform={`rotate(${ang})`}><circle r={52} fill="url(#cBrass)" />{[0, 60, 120].map((q) => <path key={q} d="M0 -44V44" transform={`rotate(${q})`} strokeWidth={5} />)}<circle r={15} fill="#fff" />{children}</g>
    </g>
  </g>
);
/** the big switch; on 0..1 moves the lever; nod/shake move its head */
export const Switch: React.FC<{t: number; x: number; y: number; s?: number; on?: number; look?: Look; lx?: number; ly?: number; nod?: number; shake?: number; post?: number}> = ({t, x, y, s = 1, on = 1, look = 'flat', lx = 0, ly = 0, nod = 0, shake = 0, post = 90}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={LN} strokeWidth={6}>
    {post > 0 && <><rect x={-13} y={-post - 10} width={26} height={post + 10} fill="url(#cWhite)" /><path d="M-52 0Q-50 -20 0 -20Q50 -20 52 0Z" fill="#5f7fa8" /></>}
    <g transform={`translate(${shake * 12} ${-post - 86 + nod * 20}) rotate(${shake * 4}) scale(${1 - Math.abs(shake) * 0.08} ${1 - nod * 0.05})`}>
      <path d="M-80 6H-128" stroke={LN} strokeWidth={30} strokeLinecap="round" /><path d="M-80 6H-128" stroke="#5f7fa8" strokeWidth={19} strokeLinecap="round" />
      {/* the lever, on its left side: pushed towards the box it says yes */}
      <g transform={`scale(-1 1) translate(128 6) rotate(${mix(-50, -110, on)})`}><path d="M0 0H66" stroke={LN} strokeWidth={22} strokeLinecap="round" /><path d="M0 0H66" stroke="#dfe9f3" strokeWidth={11} strokeLinecap="round" /><circle cx={78} r={20} fill="url(#cCoral)" /></g>
      <rect x={-84} y={-86} width={168} height={172} rx={36} fill="url(#cMint)" /><path d="M-58 -70Q-30 -78 12 -75" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.8} />
      <circle cx={0} cy={-104} r={14} fill={on > 0.5 ? '#ffe36a' : '#ffffff'} />
      <g stroke="none"><Mug t={t} r={76} look={look} lx={lx} ly={ly} skin="#8fdfb8" seed={0.6} /></g>
    </g>
  </g>
);
/** where the knob of the lever is */
export const knob = (x: number, y: number, s: number, on: number, post = 90): P => { const g = (mix(-50, -110, on) * Math.PI) / 180; return [x - (128 + Math.cos(g) * 78) * s, y + (-post - 80 + Math.sin(g) * 78) * s]; };

const kernel = 'M-16 6Q-32 2 -24 -12Q-26 -28 -8 -24Q2 -36 14 -24Q32 -24 26 -8Q36 6 20 12Q14 28 -2 18Q-18 24 -16 6Z';
export const Corn: React.FC<{x: number; y: number; r?: number; a?: number}> = ({x, y, r = 1, a = 0}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r})`}><path d={kernel} fill="url(#cCorn)" stroke={LN} strokeWidth={3.6} strokeLinejoin="round" /><path d="M-8 -4Q0 -12 6 -2M4 6Q12 6 14 -2" fill="none" stroke="#dfa94e" strokeWidth={3.4} strokeLinecap="round" /></g>;
/** the popcorn machine: fill = popcorn behind the glass, burst = the lid flies */
export const Popcorn: React.FC<{t: number; x: number; y: number; s?: number; fill?: number; look?: Look; lx?: number; ly?: number; heat?: number; shake?: number; lid?: number}> = ({t, x, y, s = 1, fill = 0.2, look = 'smile', lx = 0, ly = 0, heat = 0, shake = 0, lid = 0}) => {
  const id = uid();
  return (
    <g transform={`translate(${x + Math.sin(t * 60) * 5 * shake} ${y}) scale(${s})`} strokeLinejoin="round" stroke={LN} strokeWidth={6}>
      {[-1, 1].map((d) => <g key={d}><circle cx={d * 84} cy={-26} r={27} fill="url(#cBrass)" /><circle cx={d * 84} cy={-26} r={8} fill="#fff" /></g>)}
      <path d="M-120 -190H120V-44H-120Z" fill="#f27a63" />{[-80, -16, 48].map((q) => <path key={q} d={`M${q} -187H${q + 32}V-47H${q}Z`} fill="#fff" stroke="none" />)}
      <ellipse cy={-116} rx={82} ry={64} fill="#ffe08a" /><g stroke="none" transform="translate(0 -116)"><Mug t={t} r={66} look={look} lx={lx} ly={ly} skin="#ffcf5e" seed={0.8} /></g>
      <clipPath id={id}><rect x={-108} y={-404} width={216} height={214} /></clipPath>
      <rect x={-112} y={-408} width={224} height={218} rx={10} fill="url(#cGlass)" opacity={0.92} />
      <g clipPath={`url(#${id})`} stroke="none">
        {heat > 0 && <Glow x={0} y={-330} r={130} c="#ffab3d" o={heat} />}
        <g stroke={LN} strokeWidth={5}><path d="M-46 -352H46L36 -304H-36Z" fill="#b9c9da" /><path d="M0 -352V-408" /></g>
        {[...Array(70)].map((_, i) => { const row = Math.floor(i / 7); return row / 10 > fill ? null : <Corn key={i} x={-96 + (i % 7) * 32 + (row % 2) * 14 + rnd(i) * 8} y={-204 - row * 21} r={0.72} a={rnd(i * 5) * 360} />; })}
      </g>
      <path d="M-84 -388L-94 -218" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.8} />
      <g transform={`translate(0 ${-lid}) rotate(${lid * 0.12})`}><path d="M-134 -404H134L108 -462H-108Z" fill="#f27a63" /><path d="M-134 -404q22 26 44.6 0q22 26 44.6 0q22 26 44.6 0q22 26 44.6 0q22 26 44.6 0q22 26 44.6 0" fill="#fff" /><circle cy={-474} r={14} fill="url(#cBrass)" /></g>
    </g>
  );
};
/** a loudspeaker horn on a pole that sings */
export const Horn: React.FC<{t: number; x: number; y: number; s?: number; loud?: number; pole?: number; lx?: number}> = ({t, x, y, s = 1, loud = 0, pole = 300, lx = 0.3}) => {
  const k = 1 + 0.09 * loud * Math.abs(Math.sin(t * 9.5));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={LN} strokeWidth={6}>
      <rect x={-9} y={-pole} width={18} height={pole} fill="url(#cWhite)" />
      <g transform={`translate(0 ${-pole}) scale(${k}) rotate(${-8 * loud * Math.sin(t * 9.5)})`}>
        <path d="M-70 -28L-20 -36L52 -98V98L-20 36L-70 28Z" fill="url(#cCoral)" /><ellipse cx={54} cy={0} rx={52} ry={102} fill="#ffd9b8" /><ellipse cx={60} cy={4} rx={loud > 0.1 ? 34 : 24} ry={loud > 0.1 ? 58 * k : 36} fill="#8a2f3a" />
        <g stroke="none" transform="translate(-14 -10)"><circle cx={-6} cy={-8} r={17} fill={LN} /><Eye x={-6} y={-8} r={13} lx={lx} skin="#f27a63" w="#fff" pc="#3a2230" closed={blink(t, 1.2)} /></g>
        {loud > 0.05 && [0, 1, 2].map((i) => { const q = (t * 1.6 + i / 3) % 1; return <path key={i} d={`M${120 + q * 110} ${-46 - q * 46}Q${156 + q * 130} 0 ${120 + q * 110} ${46 + q * 46}`} fill="none" stroke="#ffffff" strokeWidth={11} strokeLinecap="round" opacity={Math.sin(q * Math.PI) * loud} />; })}
      </g>
    </g>
  );
};
export const Bulb: React.FC<{x: number; y: number; s?: number; on?: number; c?: string}> = ({x, y, s = 1, on = 0, c = '#fff1a0'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {on > 0 && <Glow x={0} y={30} r={120} c="#ffe36a" o={on} />}
    <rect x={-11} y={-8} width={22} height={20} rx={4} fill="#5f7fa8" stroke={LN} strokeWidth={4} /><path d="M-11 12Q-28 28 -18 46Q0 64 18 46Q28 28 11 12Z" fill={on > 0.3 ? c : '#ffffff'} stroke={LN} strokeWidth={4.5} strokeLinejoin="round" /><path d="M-9 26Q-13 34 -8 42" stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" />
  </g>
);

/* ---- the hill ---- */
/** x,y = the ground at the foot of the tower; the hub is 520 s above it. ang = the blades */
export const Windmill: React.FC<{t: number; x: number; y: number; s?: number; ang?: number; look?: Look; lx?: number; ly?: number; children?: any}> = ({t, x, y, s = 1, ang = millA(t), look = 'smile', lx = 0, ly = 0, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={LN} strokeWidth={6}>
    <path d="M-52 0L-24 -520H24L52 0Q0 14 -52 0Z" fill="url(#cWhite)" /><path d="M-32 -20L-14 -490" stroke="#fff" strokeWidth={12} strokeLinecap="round" /><path d="M-44 -140H44M-41 -196H41" stroke="#f27a63" strokeWidth={12} />
    <g transform="translate(0 -520)">
      <g transform={`rotate(${ang})`}>{[0, 120, 240].map((q) => <g key={q} transform={`rotate(${q})`}><path d="M-13 -30Q-44 -120 -26 -250Q-14 -372 4 -384Q18 -300 16 -170Q16 -80 13 -30Z" fill="url(#cWhite)" /><path d="M-24 -262Q-15 -366 4 -384Q11 -330 14 -256Z" fill="#f27a63" /></g>)}</g>
      <circle r={62} fill="#ffe08a" /><g stroke="none"><Mug t={t} r={58} look={look} lx={lx} ly={ly} skin="#ffcf5e" seed={0.2} /></g>
    </g>
    {children}
  </g>
);
/** ribbons of wind that stream in from the sea. k = their strength; drop 0..1 = they fall like cloth */
export const Wind: React.FC<{t: number; y0: number; y1: number; n?: number; o?: number; drop?: number; x0?: number; x1?: number; floor?: number; w?: number}> = ({t, y0, y1, n = 6, o = 1, drop = 0, x0 = -200, x1 = 2100, floor = 900, w = 26}) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    {[...Array(n)].map((_, i) => {
      const q = (t * (0.2 + 0.05 * rnd(i)) + rnd(i * 3.7)) % 1, len = 430 + 160 * rnd(i * 9), X = mix(x0 - len, x1, q), y = mix(y0, y1, (i + 0.5) / n), Y = mix(y, floor + rnd(i) * 40, drop * drop), amp = mix(24, 7, drop), wob = t * 5 + i * 2;
      const d = 'M' + [...Array(13)].map((__, k) => { const u = k / 12, crumple = drop * (rnd(k + i * 13) - 0.5) * 46; return `${(X + u * len * mix(1, 0.62, drop) + drop * len * 0.2).toFixed(1)} ${(Y + Math.sin(u * 7 + wob) * amp + crumple).toFixed(1)}`; }).join('L');
      return <g key={i} opacity={o * (q < 0.08 ? q / 0.08 : q > 0.92 ? (1 - q) / 0.08 : 1)}><path d={d} stroke="#4fb3dd" strokeWidth={w + 9} opacity={0.55} /><path d={d} stroke="#ffffff" strokeWidth={w} /><path d={d} stroke="#c8efff" strokeWidth={w * 0.28} transform={`translate(0 ${w * 0.18})`} /></g>;
    })}
  </g>
);
/** a flag on a pole that flies with the wind and hangs without it */
export const Flag: React.FC<{t: number; x: number; y: number; s?: number; wind: number; c?: string; h?: number}> = ({t, x, y, s = 1, wind, c = '#f27a63', h = 190}) => {
  const pt = (u: number, v: number) => { const f = Math.sin(u * 5 - t * 8) * 11 * u * wind; return `${mix(u * 26 + v * 5, u * 118, wind).toFixed(1)} ${mix(v * 44 + u * 78, v * 62 + f + u * 6, wind).toFixed(1)}`; };
  const N = [0, 0.2, 0.4, 0.6, 0.8, 1];
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d={`M0 0V${-h}`} stroke={LN} strokeWidth={13} strokeLinecap="round" /><path d={`M0 0V${-h}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" /><path d={`M${N.map((u) => pt(u, 0)).join('L')}L${[...N].reverse().map((u) => pt(u, 1)).join('L')}Z`} transform={`translate(4 ${-h + 6})`} fill={c} stroke={LN} strokeWidth={5} /></g>;
};
export const Gull: React.FC<{t: number; x: number; y: number; s?: number; look?: Look; lx?: number; ly?: number; fly?: number; a?: number; flip?: boolean; hold?: React.ReactNode}> = ({t, x, y, s = 1, look = 'smile', lx = 0, ly = 0, fly = 0, a = 0, flip, hold}) => {
  const f = Math.sin(t * 9) * 34;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round" stroke={LN} strokeWidth={5}>
      {!fly && <path d="M-10 0V-20M12 0V-20M-10 0h-12M12 0h12" stroke="#f0a02c" strokeWidth={6} fill="none" />}
      <path d="M-62 -52Q-92 -44 -112 -50Q-86 -66 -56 -72Z" fill="#8ea6c4" />
      <path d="M-66 -56Q-50 -18 6 -18Q58 -20 58 -76Q58 -124 18 -124Q-16 -122 -20 -88Q-52 -86 -66 -56Z" fill="url(#cWhite)" />
      {fly ? <path d={`M-26 -66Q-60 ${-130 - f} -128 ${-128 - f * 1.5}Q-70 ${-70 - f * 0.4} 6 -56Z`} fill="#b9cbe2" /> : <path d="M-52 -60Q-24 -84 14 -58Q-14 -28 -52 -60Z" fill="#b9cbe2" />}
      <g stroke="none" transform="translate(20 -84)">{[-13, 15].map((q) => <g key={q}><circle cx={q} r={look === 'shock' ? 16 : 13} fill={LN} /><Eye x={q} y={0} r={look === 'shock' ? 12.5 : 9.5} lx={lx} ly={ly} skin="#fff" w="#fff" pc="#2c1a2b" p={look === 'shock' ? 0.34 : 0.6} closed={blink(t, 1.7)} /></g>)}</g>
      {hold && <g transform="translate(66 -62)">{hold}</g>}
      <path d={look === 'shock' ? 'M34 -76L70 -80L40 -68ZM34 -64L62 -52L38 -56Z' : 'M34 -74L76 -66L36 -58Z'} fill="#f0a02c" strokeWidth={4} />
    </g>
  );
};
export const Kite: React.FC<{t: number; x: number; y: number; s?: number; a?: number}> = ({t, x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 2.7) * 4}) scale(${s})`} strokeLinejoin="round" stroke={LN} strokeWidth={6}>
    <path d={`M0 118Q${-40 + sn(t, 1.6) * 16} 190 ${10 + sn(t, 1.9) * 24} 250T${-20 + sn(t, 1.5) * 30} 380`} fill="none" strokeWidth={5} />{[170, 236, 306].map((q, i) => <path key={q} d={`M${-16 + sn(t, 1.7, i * 0.2) * 14} ${q}l-22 -12v24zl22 -12v24z`} fill={COL[i]} strokeWidth={4} />)}
    <path d="M0 -118L88 -10L0 118L-88 -10Z" fill="#7fd8ad" /><path d="M0 -118L88 -10H0Z" fill="#ffcf4a" /><path d="M0 118L-88 -10H0Z" fill="#f27a63" /><path d="M0 -118V118M-88 -10H88" strokeWidth={4} />
  </g>
);
export const Balloon: React.FC<{t: number; x: number; y: number; s?: number; c?: string}> = ({t, x, y, s = 1, c = 'url(#cCoral)'}) => (
  <g transform={`translate(${x} ${y}) rotate(${sn(t, 3.2) * 5}) scale(${s})`} strokeLinejoin="round" stroke={LN} strokeWidth={5}><path d={`M0 98Q${sn(t, 1.8) * 22} 160 0 230`} fill="none" strokeWidth={4} /><path d="M0 86L-13 104H13Z" fill="#d3533f" /><path d="M0 88Q-78 40 -76 -20Q-72 -92 0 -94Q72 -92 76 -20Q78 40 0 88Z" fill={c} /><path d="M-48 -34Q-44 -62 -20 -70" stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.85} /></g>
);
export const Straw: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={LN} strokeWidth={5} strokeLinejoin="round"><ellipse rx={92} ry={22} fill="#ffe08a" /><path d="M-48 -4Q-44 -62 0 -62Q44 -62 48 -4Q0 12 -48 -4Z" fill="#ffefb8" /><path d="M-49 -14Q0 6 49 -14L48 -2Q0 16 -48 -2Z" fill="#f27a63" /></g>
);
/** solar panels on a stand; tilt = they rise (0 lying flat .. 1 up), shine 0..1 */
export const Panels: React.FC<{t: number; x: number; y: number; s?: number; n?: number; up?: number; shine?: number; look?: Look; face?: boolean; lx?: number; ly?: number}> = ({t, x, y, s = 1, n = 3, up = 1, shine = 0, look = 'smile', face, lx = 0, ly = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={LN} strokeWidth={6}>
    {[...Array(n)].map((_, i) => {
      const cx = (i - (n - 1) / 2) * 236, h = 24 + 126 * up, k = 34 * up, pt = (u: number, v: number) => `${-104 + u * 208 + (1 - v) * k} ${-20 - (1 - v) * h}`;
      return (
        <g key={i} transform={`translate(${cx} 0)`}>
          <path d={`M-60 0L-60 -30M70 0L${70 + k * 0.6} ${-20 - h * 0.6}`} strokeWidth={13} strokeLinecap="round" />
          <path d={`M${pt(0, 0)}L${pt(1, 0)}L${pt(1, 1)}L${pt(0, 1)}Z`} fill="url(#cPanel)" stroke="#eef6ff" strokeWidth={10} /><path d={`M${pt(0, 0)}L${pt(1, 0)}L${pt(1, 1)}L${pt(0, 1)}Z`} fill="url(#cPanel)" strokeWidth={5} />
          <path d={[0.25, 0.5, 0.75].map((u) => `M${pt(u, 0)}L${pt(u, 1)}`).join('') + [0.33, 0.66].map((v) => `M${pt(0, v)}L${pt(1, v)}`).join('')} stroke="#a9d4ff" strokeWidth={3} fill="none" />
          <path d={`M${pt(0.06, 0.45)}L${pt(0.3, 0.05)}L${pt(0.42, 0.05)}L${pt(0.12, 0.62)}Z`} fill="#fff" stroke="none" opacity={0.35 + 0.5 * shine * (0.6 + 0.4 * sn(t, 0.7, i * 0.2))} />
          {face && i === (n - 1) / 2 && up > 0.7 && <g stroke="none" transform={`translate(${k / 2} ${-20 - h / 2}) skewX(-13)`}><Mug t={t} r={64} look={look} lx={lx} ly={ly} skin="#4f95dd" /></g>}
        </g>
      );
    })}
  </g>
);
/** a four-pointed flash of light */
export const Flash: React.FC<{x: number; y: number; r: number; o?: number; a?: number}> = ({x, y, r, o = 1, a = 0}) => r <= 1 ? null : <g opacity={o}><Glow x={x} y={y} r={r * 1.3} c="#ffffff" /><path d="M0 -1Q.1 -.1 1 0Q.1 .1 0 1Q-.1 .1 -1 0Q-.1 -.1 0 -1Z" fill="#fff" transform={`translate(${x} ${y}) rotate(${a}) scale(${r})`} /></g>;
/** sunlight that travels from a to b */
export const Beam: React.FC<{t: number; a: P; b: P; k?: number; w?: number; n?: number}> = ({t, a, b, k = 1, w = 90, n = 3}) => {
  if (k <= 0.01) return null;
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={`M${a[0] + nx * w * 0.3} ${a[1] + ny * w * 0.3}L${a[0] + dx * k + nx * w} ${a[1] + dy * k + ny * w}L${a[0] + dx * k - nx * w} ${a[1] + dy * k - ny * w}L${a[0] - nx * w * 0.3} ${a[1] - ny * w * 0.3}Z`} fill="#fff3a8" opacity={0.42} />
      {[...Array(n)].map((_, i) => { const o = ((i + 0.5) / n - 0.5) * 1.5 * w; return <path key={i} d={`M${a[0] + nx * o * 0.5} ${a[1] + ny * o * 0.5}L${a[0] + dx * k + nx * o} ${a[1] + dy * k + ny * o}`} stroke="#ffc62e" strokeWidth={9} strokeDasharray="34 40" strokeDashoffset={-t * 170} opacity={0.95} />; })}
    </g>
  );
};
export const Water: React.FC<{t: number; x: number; y: number; s?: number; ang?: number; look?: Look; lx?: number}> = ({t, x, y, s = 1, ang = t * 60, look = 'smile', lx = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={LN} strokeWidth={6}>
    <path d="M-250 -262H-60V-238H-250Z" fill="url(#cWood)" /><path d="M-240 -238V0M-180 -238V0" strokeWidth={14} />
    <path d="M-250 -282H-70Q-28 -278 -26 -200V-20H-66V-190Q-66 -242 -90 -248H-250Z" fill="#6fcdf0" stroke="#2f8fc4" strokeWidth={5} /><path d={`M-240 -266H-80Q-46 -262 -44 -190V-30`} fill="none" stroke="#fff" strokeWidth={7} strokeDasharray="40 34" strokeDashoffset={-t * 260} strokeLinecap="round" />
    <path d="M60 -120L16 0H128Z" fill="url(#cWood)" />
    <g transform={`translate(72 -130) rotate(${ang})`}>{[...Array(8)].map((_, i) => <g key={i} transform={`rotate(${i * 45})`}><path d="M0 0V-100" strokeWidth={10} /><rect x={-26} y={-122} width={52} height={28} rx={5} fill="url(#cWood)" /></g>)}<circle r={92} fill="none" strokeWidth={18} /><circle r={92} fill="none" stroke="#dba468" strokeWidth={8} /></g>
    <circle cx={72} cy={-130} r={48} fill="#ffe08a" /><g stroke="none" transform="translate(72 -130)"><Mug t={t} r={45} look={look} lx={lx} skin="#ffcf5e" seed={0.55} /></g>
    <path d={`M-90 0Q-50 -24 0 -8T110 -10T230 -4T360 0Q300 22 100 20T-90 0Z`} fill="#6fcdf0" stroke="#2f8fc4" strokeWidth={5} /><path d="M-40 2Q0 -8 40 2M120 4Q160 -6 210 4" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>
);
export const Coal: React.FC<{t: number; x: number; y: number; s?: number; k?: number}> = ({t, x, y, s = 1, k = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={LN} strokeWidth={6}>
    {/* smoke first, behind the chimneys' rims */}
    {(() => {
      const puffs = [[-150, -430], [30, -500]].flatMap(([sx, sy], c) => [...Array(11)].map((_, i) => { const q = (t * 0.17 + i / 11 + c * 0.05) % 1, r = (34 + q * 120) * Math.min(1, q * 10); return {q, r, x: sx + q * q * 330 + Math.sin(q * 8 + i) * 20, y: sy - q * 330, o: Math.min(1, (1 - q) / 0.3), i}; })).sort((a, b) => b.q - a.q);
      return <g opacity={k} stroke="none">{puffs.map((p, n) => <circle key={n} cx={p.x} cy={p.y} r={p.r + 5} fill="#6f6886" opacity={p.o} />)}{puffs.map((p, n) => <g key={n} opacity={p.o}><circle cx={p.x} cy={p.y} r={p.r} fill={p.i % 2 ? '#9a93ae' : '#a29bb5'} /><path d={`M${p.x - p.r * 0.55} ${p.y - p.r * 0.35}q${p.r * 0.3} ${-p.r * 0.42} ${p.r * 0.75} ${-p.r * 0.24}`} stroke="#c9c3d8" strokeWidth={7} fill="none" strokeLinecap="round" /></g>)}</g>;
    })()}
    <path d="M-192 0L-176 -430H-124L-108 0Z" fill="url(#cWhite)" /><path d="M-181 -330H-119L-117 -280H-183ZM-187 -190H-113L-111 -140H-189Z" fill="#f27a63" /><path d="M-12 0L6 -500H56L74 0Z" fill="url(#cWhite)" /><path d="M1 -400H61L63 -346H-1ZM-4 -250H66L68 -196H-6Z" fill="#f27a63" />
    <path d="M-250 0V-150L-190 -190V-150L-130 -190V-150L-70 -190V-150H210V0Z" fill="#c98f6c" /><path d="M100 -150V-230H190V-150" fill="#b57c5c" />
    {[-220, -160, -100].map((q) => <rect key={q} x={q} y={-116} width={36} height={44} rx={5} fill="#ffdf7a" />)}
    <g stroke="none" transform="translate(60 -74)"><Mug t={t} r={70} look="sad" skin="#c98f6c" ly={-0.4} lx={0.3} /></g>
    <path d="M240 0Q250 -70 300 -78Q330 -118 372 -84Q424 -80 440 0Z" fill="#4c4660" />{[[290, -30], [340, -54], [386, -28], [330, -14]].map(([q, w], i) => <path key={i} d={`M${q - 18} ${w}l12 -16l22 4l6 18l-20 10z`} fill="#6a6384" strokeWidth={4} />)}
  </g>
);
/** a wooden bench; the seat is at y - 150 s */
export const Bench: React.FC<{x: number; y: number; s?: number; front?: boolean}> = ({x, y, s = 1, front}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={LN} strokeWidth={6}>
    {!front && <>{[-330, -190].map((q) => <rect key={q} x={-300} y={q} width={600} height={46} rx={14} fill="url(#cWood)" />)}<path d="M-250 -340V0M250 -340V0" strokeWidth={26} strokeLinecap="round" /><path d="M-250 -340V0M250 -340V0" stroke="#b87a42" strokeWidth={14} strokeLinecap="round" /><rect x={-320} y={-158} width={640} height={40} rx={14} fill="url(#cWood)" /></>}
  </g>
);
export const Cushion: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={LN} strokeWidth={6} strokeLinejoin="round"><path d="M-84 -62Q0 -80 84 -62Q100 0 84 62Q0 80 -84 62Q-100 0 -84 -62Z" fill="url(#cBlue)" /><path d="M-40 -66V66M0 -72V72M40 -66V66" stroke="#fff" strokeWidth={9} opacity={0.75} /><circle r={9} fill="url(#cBrass)" strokeWidth={4} /></g>;
export const Plug: React.FC<{x: number; y: number; s?: number; a?: number; cord?: string}> = ({x, y, s = 1, a = 0, cord}) => <g stroke={LN} strokeLinejoin="round">{cord && <><path d={cord} fill="none" strokeWidth={13 * s} /><path d={cord} fill="none" stroke="#7d8fae" strokeWidth={5 * s} /></>}<g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeWidth={5}><path d="M34 -15H58M34 15H58" stroke={LN} strokeWidth={13} /><path d="M34 -15H56M34 15H56" stroke="#eeb94a" strokeWidth={6} /><path d="M-30 -20Q-10 -34 36 -34V34Q-10 34 -30 20Z" fill="#fff" /></g></g>;
/** a rice plant: grow 0..1; gold = food moving down from its leaves */
export const Rice: React.FC<{t: number; x: number; y: number; s?: number; look?: Look; lx?: number; ly?: number; face?: boolean; seed?: number}> = ({t, x, y, s = 1, look = 'smile', lx = 0, ly = 0, face, seed = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${sn(t, 3.4, seed) * 2.2}) scale(${s})`} strokeLinejoin="round" stroke={LN} strokeWidth={5}>
    {[[-1, 210, 150], [1, 220, 160], [-1, 300, 90], [1, 310, 96]].map(([d, h, w], i) => <path key={i} d={`M0 -20Q${d * w * 0.3} ${-h} ${d * w} ${-h + 40}Q${d * w * 0.5} ${-h + 20} ${d * 8} -20Z`} fill={i % 2 ? '#86cf5a' : '#6fbf4c'} />)}
    {[-26, 0, 28].map((q, i) => <g key={i}><path d={`M0 0Q${q * 0.3} -220 ${q} ${-330 - i * 16}Q${q + 34} ${-392} ${q + 78} ${-330}`} fill="none" stroke="#5a9a3a" strokeWidth={8} />{[0, 1, 2, 3, 4, 5].map((k) => <ellipse key={k} cx={q + 22 + k * 11} cy={-366 + Math.abs(k - 1.5) * 9 - i * 5 + (k % 2) * 13} rx={8} ry={13} fill="#ffd45e" strokeWidth={3} transform={`rotate(${20 + k * 9} ${q + 22 + k * 11} ${-366 + Math.abs(k - 1.5) * 9})`} />)}</g>)}
    {face && <g transform="translate(0 -120)"><ellipse rx={62} ry={56} fill="#a6e07a" /><g stroke="none"><Mug t={t} r={56} look={look} lx={lx} ly={ly} skin="#93d468" /></g></g>}
  </g>
);

/** a big brass key that hangs from 0,0 */
export const Key: React.FC<{t: number; s?: number}> = ({t, s = 1}) => (
  <g transform={`rotate(${Math.sin(t * 5) * 13}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round" fill="none"><path d="M0 34V104M0 82H22M0 100H28" stroke={LN} strokeWidth={21} /><circle cy={18} r={17} stroke={LN} strokeWidth={20} /><path d="M0 34V104M0 82H22M0 100H28" stroke="#f0bd4e" strokeWidth={10} /><circle cy={18} r={17} stroke="#f0bd4e" strokeWidth={9} /><path d="M-13 9A17 17 0 0 1 0 1" stroke="#fff3c4" strokeWidth={4} /></g>
);
/** the scarf on its way down: it hangs from above the picture to y1, and its stripes keep running */
export const Falling: React.FC<{t: number; x: number; y0: number; y1: number; w?: number; v?: number}> = ({t, x, y0, y1, w = 40, v = 420}) => {
  const X = (y: number) => x + Math.sin(y / 120 - t * 6) * 13 * cl((y1 - y) / 160 + 0.15), h = w * 0.72, off = (t * v) % (2 * h), N = Math.ceil((y1 - y0) / h) + 3;
  return (
    <g strokeLinejoin="round">
      {[...Array(N)].map((_, i) => { const a = Math.max(y0, y0 + off + (i - 2) * h), b = Math.min(y1, y0 + off + (i - 1) * h); return b <= a ? null : <path key={i} d={`M${X(a) - w / 2} ${a}L${X(b) - w / 2} ${b}H${X(b) + w / 2}L${X(a) + w / 2} ${a}Z`} fill={i % 2 ? '#ffc94a' : '#f0705a'} stroke={i % 2 ? '#ffc94a' : '#f0705a'} strokeWidth={0.8} />; })}
      {[-1, 1].map((d) => <path key={d} d={'M' + [...Array(41)].map((_, i) => { const y = mix(y0, y1, i / 40); return `${X(y) + (d * w) / 2} ${y}`; }).join('L')} fill="none" stroke={LN} strokeWidth={4.5} />)}
    </g>
  );
};
/** a sunny wooden pier: the floor in front of the sea */
export const Deck: React.FC<{y: number}> = ({y}) => (
  <g><path d={`M-120 ${y}H2040V1260H-120Z`} fill="url(#cDeck)" /><path d={[...Array(31)].map((_, i) => `M${960 + (i - 15) * 84} ${y}L${960 + (i - 15) * 178} 1260`).join('')} stroke="#c08a52" strokeWidth={4.5} opacity={0.75} /><path d={[...Array(30)].map((_, i) => { const q = 0.12 + 0.8 * rnd(i * 7), X = (n: number) => 960 + (n - 15) * mix(84, 178, q), Y = mix(y, 1260, q); return `M${X(i)} ${Y}H${X(i + 1)}`; }).join('')} stroke="#c08a52" strokeWidth={4} opacity={0.6} /><path d={`M-120 ${y}H2040`} stroke="#fff0cc" strokeWidth={16} /><path d={`M-120 ${y - 8}H2040`} stroke={LN} strokeWidth={5} /></g>
);

/* ---- the clue cards ---- */
/** a card pegged to a string; its top middle is x,y; 250 wide, 250 high; children are drawn round its middle */
export const Card: React.FC<{t: number; x: number; y: number; s?: number; k?: number; children: any; seed?: number}> = ({t, x, y, s = 1, k = 1, children, seed = 0}) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${sn(t, 3.1, seed) * 1.6 + (1 - k) * 22}) scale(${s * k})`} strokeLinejoin="round">
    <rect x={-122} y={6} width={250} height={250} rx={10} fill="#8a6a4a" opacity={0.25} /><rect x={-125} y={0} width={250} height={250} rx={10} fill="#fffaf0" stroke={LN} strokeWidth={6} /><rect x={-109} y={16} width={218} height={196} rx={6} fill="#c9ecfb" stroke={LN} strokeWidth={3.5} />
    <g transform="translate(0 114)">{children}</g>
    <rect x={-10} y={-24} width={20} height={50} rx={5} fill="url(#cWood)" stroke={LN} strokeWidth={4.5} />
  </g>
);

/* ---- a ribbon of gold light, with a word painted on it ---- */
/** runs from left to right along y; the word sits in its middle and follows its waves. head 0..1 = how far it has come */
export const Ribbon: React.FC<{t: number; y: number; x0?: number; x1?: number; w?: number; amp?: number; head?: number; word?: string; s?: number; wordX?: number; show?: number; left?: boolean}> = ({t, y, x0 = -80, x1 = 2000, w = 130, amp = 30, head = 1, word, s = 110, wordX = 960, show = 1, left}) => {
  const M = (x: number) => (left ? 1920 - x : x), g = (X: number) => y + Math.sin(X / 230 + (left ? 1.5 : -1.5) * t) * amp, f = (x: number) => g(M(x)), end = mix(x0, x1, head), N = 48, xs = [...Array(N + 1)].map((_, i) => mix(x0, end, i / N)), th = (x: number) => (w / 2) * Math.min(1, (end - x) / 150 + (head >= 1 ? 1 : 0.02));
  const edge = (d: number, q = 1) => xs.map((x) => `${M(x).toFixed(1)} ${(f(x) + d * th(x) * q).toFixed(1)}`);
  let X = word ? wordX - widthOf(word, s) / 2 : 0;
  return head <= 0.01 ? null : (
    <g strokeLinejoin="round">
      <path d={`M${edge(-1, 1.35).join('L')}L${edge(1, 1.35).reverse().join('L')}Z`} fill="#fff0a0" opacity={0.5} />
      <path d={`M${edge(-1).join('L')}L${edge(1).reverse().join('L')}Z`} fill="#ffd447" stroke="#e8902a" strokeWidth={7} />
      <path d={`M${edge(-0.72).join('L')}`} fill="none" stroke="#fffbd6" strokeWidth={9} strokeLinecap="round" /><path d={`M${edge(0.72).join('L')}`} fill="none" stroke="#f5b02c" strokeWidth={9} strokeLinecap="round" />
      {[...Array(14)].map((_, i) => { const x = x0 + (((i * 173 + t * 260) % (x1 - x0)) + 0); return x > end - 40 || (word && show > 0 && Math.abs(M(x) - wordX) < widthOf(word, s) / 2 + 40) ? null : <circle key={i} cx={M(x)} cy={f(x) + (rnd(i) - 0.5) * w * 0.7} r={7 + 5 * rnd(i * 3)} fill="#fff" opacity={0.9} />; })}
      {word && <g data-word={word} opacity={cl(show)}>{[...word].map((ch, i) => { const cw = widthOf(ch, s), cx = X + cw / 2; X += cw; return <g key={i} transform={`translate(${cx} ${g(cx)}) rotate(${(Math.atan2(g(cx + 10) - g(cx - 10), 20) * 180) / Math.PI})`}><Txt x={0} y={s * 0.3 + 4} s={s} c="#fff3b8">{ch}</Txt><Txt x={0} y={s * 0.3} s={s} c="#7a3d12">{ch}</Txt></g>; })}</g>}
    </g>
  );
};
/** a cloth banner on two cords, with words painted on it. k = it unrolls */
export const Banner: React.FC<{t: number; a: P; b: P; k: number; word: string; s?: number; c?: string; wind?: number}> = ({t, a, b, k, word, s = 96, c = '#ffffff', wind = 1}) => {
  if (k <= 0.01) return null;
  const id = uid(), W = widthOf(word, s) + s * 1.3, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 + 26, h = s * 1.5, f = (x: number) => my + Math.sin(x / 150 - t * 3) * 7 * wind, w = W * k, xs = [...Array(25)].map((_, i) => mx - w / 2 + (w * i) / 24);
  let X = mx - widthOf(word, s) / 2;
  return (
    <g strokeLinejoin="round">
      <path d={`M${a[0]} ${a[1]}L${mx - w / 2} ${f(mx - w / 2) - h / 2 + 6}M${b[0]} ${b[1]}L${mx + w / 2} ${f(mx + w / 2) - h / 2 + 6}`} stroke={LN} strokeWidth={7} strokeLinecap="round" />
      <path id={id} d={`M${xs.map((x) => `${x} ${f(x) - h / 2}`).join('L')}L${[...xs].reverse().map((x) => `${x} ${f(x) + h / 2}`).join('L')}Z`} fill={c} stroke={LN} strokeWidth={6} />
      <path d={`M${xs.map((x) => `${x} ${f(x) - h / 2 + 13}`).join('L')}M${xs.map((x) => `${x} ${f(x) + h / 2 - 13}`).join('L')}`} fill="none" stroke="#7fd8ad" strokeWidth={9} />
      <clipPath id={id + 'c'}><rect x={mx - w / 2} y={my - h} width={w} height={h * 2} /></clipPath>
      <g clipPath={`url(#${id}c)`} data-word={word}>{[...word].map((ch, i) => { const cw = widthOf(ch, s), cx = X + cw / 2; X += cw; return <g key={i} transform={`translate(${cx} ${f(cx)}) rotate(${(Math.atan2(f(cx + 10) - f(cx - 10), 20) * 180) / Math.PI})`}><Txt x={0} y={s * 0.32} s={s} c="#22765a">{ch}</Txt></g>; })}</g>
    </g>
  );
};
/** a long loose cloth that the wind carries; x,y = its middle. t = the wind's own clock, limp 0..1 = no wind is left: it folds up into a small heap and the words go into the folds */
export const Cloth: React.FC<{t: number; x: number; y: number; word: string; s?: number; k?: number; a?: number; limp?: number}> = ({t, x, y, word, s = 86, k = 1, a = 0, limp = 0}) => {
  if (k <= 0.01) return null;
  const tw = widthOf(word, s), W = tw + s * 1.1, h = s * 1.34, L = mix(1, 0.4, limp), n = 48, us = [...Array(n + 1)].map((_, i) => -W / 2 + (W * i) / n);
  const f = (u: number) => Math.sin(u / 135 - t * 4.2) * 8 * (1 - limp), X = (u: number) => u * L;
  // limp: a low mound with soft, uneven humps above and a flat side on the ground
  const hump = (u: number) => { const q = (2 * u) / W; return (1 - q * q * q * q) * (0.62 + 0.2 * Math.sin(u / 71 + 1.2) + 0.13 * Math.sin(u / 31 + 0.5)); }, side = (u: number, d: number, g: number) => d * mix(h / 2 - g, d < 0 ? h * 0.74 * hump(u) - g * 0.8 : h * 0.16 - g * 0.6 + 3 * Math.sin(u / 45), limp);
  const edge = (d: number, g = 0) => us.map((u) => `${X(u).toFixed(1)} ${(f(u) + side(u, d, g)).toFixed(1)}`);
  const tail = (d: number) => { // two streamers behind each end
    const e = (d * W) / 2, y0 = f(e), sw = (q: number) => Math.sin(q * 5 - t * 7) * 11 * (1 - limp);
    return [-1, 1].map((v) => <path key={v} d={`M${X(e)} ${y0 + v * h * mix(0.3, 0.06, limp)}Q${X(e) + d * 20} ${y0 + v * h * mix(0.3, 0.06, limp) + sw(0.4 + v)} ${X(e) + d * mix(44, 30, limp)} ${y0 + v * h * mix(0.34, 0.1, limp) + sw(1 + v) + 8 * limp}`} fill="none" stroke="#f27a63" strokeWidth={11} strokeLinecap="round" />);
  };
  let U = -tw / 2;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`} strokeLinejoin="round">
      {limp > 0 && <ellipse cy={h * 0.17} rx={W * L * 0.55} ry={15} fill="#2f5a1e" opacity={0.22 * pr(limp, 0.9, 1)} />}
      {tail(-1)}{tail(1)}
      <path d={`M${edge(-1).join('L')}L${edge(1).reverse().join('L')}Z`} fill="#fff6d6" stroke={LN} strokeWidth={6} />
      <path d={`M${edge(-1, 11).join('L')}M${edge(1, 11).join('L')}`} fill="none" stroke="#f27a63" strokeWidth={8} />
      {limp > 0 && <g opacity={limp} fill="none" stroke="#d9bd86" strokeWidth={6} strokeLinecap="round">{[-0.33, -0.17, 0.04, 0.2, 0.36].map((q, i) => { const u = q * W, y0 = side(u, -1, 0), b = i % 2 ? 1 : -1; return <path key={q} d={`M${X(u)} ${y0 * 0.72}Q${X(u) + b * 30} ${y0 * 0.45} ${X(u) + b * (24 + i * 5)} ${h * 0.03}`} />; })}</g>}
      <g data-word={word} opacity={1 - pr(limp, 0.25, 0.6)}>{[...word].map((ch, i) => { const cw = widthOf(ch, s), u = U + cw / 2; U += cw; return <g key={i} transform={`translate(${X(u)} ${f(u)}) rotate(${(Math.atan2(f(u + 10) - f(u - 10), 20) * 180) / Math.PI}) scale(${L} 1)`}><Txt x={0} y={s * 0.32} s={s} c="#5c3315">{ch}</Txt></g>; })}</g>
    </g>
  );
};
/** the office's own sign: a painted board that stands on its roof */
export const Tickets: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" stroke={LN} strokeWidth={6}>
    <path d="M-250 0V-40M250 0V-40" strokeWidth={22} /><rect x={-370} y={-196} width={740} height={166} rx={26} fill="url(#cCoral)" /><rect x={-350} y={-176} width={700} height={126} rx={16} fill={CREAM} strokeWidth={4} />
    {[...Array(11)].map((_, i) => <circle key={i} cx={-350 + i * 70} cy={-186} r={7} fill="#ffe36a" strokeWidth={3} />)}
    <g stroke="none"><Txt x={0} y={-76} s={104} c="#c9493b">TICKETS</Txt></g>
  </g>
);
/** a pinwheel, a pot and an ice lolly: things that energy moves, heats and cools */
export const Pinwheel: React.FC<{x: number; y: number; s?: number; ang?: number}> = ({x, y, s = 1, ang = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={LN} strokeWidth={6} strokeLinejoin="round"><path d="M0 0V-250" strokeWidth={17} strokeLinecap="round" /><path d="M0 0V-250" stroke="#dba468" strokeWidth={7} strokeLinecap="round" /><g transform={`translate(0 -250) rotate(${ang})`}>{[0, 1, 2, 3].map((i) => <path key={i} transform={`rotate(${i * 90})`} d="M0 0L0 -118L82 -82Q62 -26 0 0Z" fill={COL[i]} />)}<circle r={15} fill="#fff" /></g></g>
);
export const Pot: React.FC<{t: number; x: number; y: number; s?: number; hot?: number}> = ({t, x, y, s = 1, hot = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={LN} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    {hot > 0 && [-50, 0, 50].map((q, i) => { const p = (t * 0.7 + i / 3) % 1; return <path key={q} d={`M${q} ${-170 - p * 90}q24 -20 0 -44t0 -44`} fill="none" stroke="#fff" strokeWidth={17} opacity={Math.sin(p * Math.PI) * hot} />; })}
    <path d="M-104 -132H104L88 -34Q84 -24 70 -24H-70Q-84 -24 -88 -34Z" fill="url(#cCoral)" /><path d="M-104 -110H-136V-78H-98M104 -110H136V-78H98" fill="none" strokeWidth={13} /><g transform={`translate(0 ${-Math.abs(Math.sin(t * 17)) * 12 * hot})`}><path d="M-112 -134Q0 -190 112 -134Z" fill="url(#cBrass)" /><circle cy={-168} r={13} fill="#fff" /></g>
    <path d="M-92 -8H92" stroke={hot > 0.3 ? '#ff7a3c' : '#5f7fa8'} strokeWidth={17} />
  </g>
);
export const Lolly: React.FC<{t: number; x: number; y: number; s?: number; k?: number}> = ({t, x, y, s = 1, k = 1}) => k <= 0 ? null : (
  <g transform={`translate(${x + Math.sin(t * 44) * 3} ${y}) scale(${s * k})`} stroke={LN} strokeWidth={6} strokeLinejoin="round"><path d="M-12 -70H12V0H-12Z" fill="#ecc58c" /><path d="M-56 -70V-190Q-56 -246 0 -246Q56 -246 56 -190V-70Z" fill="url(#cBlue)" /><path d="M-56 -120H56V-160H-56Z" fill="#fff" stroke="none" opacity={0.8} /><path d="M-34 -188Q-32 -216 -14 -222" stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" />
    {[[-92, -190], [88, -120], [80, -232]].map(([q, w], i) => <path key={i} transform={`translate(${q} ${w}) rotate(${t * 40 + i * 20}) scale(.9)`} d="M0 -20V20M-17 -10L17 10M-17 10L17 -10" stroke="#fff" strokeWidth={7} strokeLinecap="round" />)}</g>
);
export const Fan: React.FC<{t: number; x: number; y: number; s?: number; ang?: number; look?: Look; lx?: number}> = ({t, x, y, s = 1, ang = t * 700, look = 'smile', lx = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={LN} strokeWidth={6} strokeLinejoin="round"><path d="M-78 0Q-74 -26 0 -26Q74 -26 78 0Z" fill="#5f7fa8" /><path d="M-13 -20V-130H13V-20Z" fill="url(#cWhite)" /><circle cy={-240} r={138} fill="#eaf8ff" opacity={0.85} /><g transform={`translate(0 -240) rotate(${ang})`}>{[0, 120, 240].map((q) => <path key={q} transform={`rotate(${q})`} d="M-10 -20Q-72 -76 -30 -122Q30 -130 34 -70Q30 -34 10 -20Z" fill="#5cb8e8" />)}</g><circle cy={-240} r={138} fill="none" strokeWidth={17} /><circle cy={-240} r={138} fill="none" stroke="#f27a63" strokeWidth={8} /><circle cy={-240} r={50} fill="#ffe08a" /><g stroke="none" transform="translate(0 -240)"><Mug t={t} r={46} look={look} lx={lx} skin="#ffcf5e" /></g></g>
);
export const Lamp: React.FC<{t: number; x: number; y: number; s?: number; on?: number; look?: Look; lx?: number}> = ({t, x, y, s = 1, on = 1, look = 'smile', lx = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={LN} strokeWidth={6} strokeLinejoin="round">{on > 0 && <g stroke="none"><Glow x={0} y={-210} r={330} c="#fff0a0" o={0.9 * on} /></g>}<path d="M-78 0Q-74 -26 0 -26Q74 -26 78 0Z" fill="url(#cBrass)" /><path d="M-10 -20V-170H10V-20Z" fill="url(#cBrass)" /><path d="M-128 -150L-78 -330H78L128 -150Q0 -116 -128 -150Z" fill={on > 0.3 ? '#ffe98f' : '#ffffff'} /><path d="M-126 -156Q0 -122 126 -156" fill="none" stroke="#f27a63" strokeWidth={13} /><g stroke="none" transform="translate(0 -236)"><Mug t={t} r={74} look={look} lx={lx} skin="#ffdf70" /></g></g>
);
export const Bucket: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={LN} strokeWidth={6} strokeLinejoin="round"><path d="M-58 -96Q0 -190 58 -96" fill="none" strokeWidth={8} /><path d="M-64 -100H64L48 0H-48Z" fill="url(#cBlue)" /><path d="M-60 -76H60" stroke="#fff" strokeWidth={11} /></g>;
export {INK, CREAM, L, ei, eo};
