// The cast, props and sets of this film. People and places are painted (pictures.json). Balti, the ducks, the well, the cut-away
// ground and everything wet are drawn here in the paintings' own manner: brown outline, light from the upper left.
import React from 'react';
import {PaintedFace, type Head} from './faces';
import {Pic, back, blink, cl, eio, hOf, mix, pr, rnd, sc, sn, type Mood, type P, type View} from '@kit';
import {Txt} from './text';

export const INK = '#43291c', WATER = '#2c9fe3', WLITE = '#8fdcff', DEEP = '#1c7fc6';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
/** 0 before a, up in the middle, 0 after b */
export const bump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));
const n1 = (v: number) => Math.round(v * 10) / 10;

/* ==== MEASURED on the painted pictures ==== */
export const HEADS: Record<string, Head> = {
  puzzled: {x: 426, y: 212, r: 92, nose: 43, lips: 70, turn: 24, tilt: 2, skin: '#cf8b5a', build: 'child'},
  lean: {x: 396, y: 214, r: 91, nose: 43, lips: 70, turn: 24, tilt: 12, skin: '#cf8b5a', build: 'child'},
  pour: {x: 230, y: 214, r: 92, nose: 43, lips: 70, turn: 24, skin: '#cf8b5a', build: 'child'},
  point: {x: 464, y: 208, r: 92, nose: 43, lips: 71, turn: -24, skin: '#cf8b5a', build: 'child'},
  cheer: {x: 438, y: 214, r: 98, nose: 45, lips: 74, skin: '#cf8b5a', build: 'child'},
  proud: {x: 483, y: 150, r: 66, nose: 36, lips: 60, skin: '#d29566', build: 'manager'},
  shocked: {x: 358, y: 150, r: 65, nose: 35, lips: 58, turn: -24, tilt: 2, skin: '#d29566', build: 'manager'},
  hammer: {x: 250, y: 160, r: 66, nose: 35, lips: 58, turn: -24, tilt: -13, skin: '#d29566', build: 'manager'},
  smiling: {x: 196, y: 150, r: 66, nose: 36, lips: 59, turn: -24, tilt: -1, skin: '#d29566', build: 'manager'},
};
/* ========================================== */
export type Id = 'puzzled' | 'lean' | 'pour' | 'point' | 'cheer' | 'proud' | 'shocked' | 'hammer' | 'smiling';
const GIRL = 0.79; // the sheet drew both equally tall: Anvi is ten
const SIZE: Record<Id, number> = {puzzled: GIRL, lean: GIRL, pour: GIRL, point: GIRL, cheer: GIRL, proud: 1, shocked: 1, hammer: 1, smiling: 1};
/** the pixel between the feet */
export const FOOT: Partial<Record<Id, number>> = {puzzled: 420, lean: 246, pour: 240, point: 490, cheer: 432, proud: 485, shocked: 251, hammer: 338, smiling: 200};
const RULER = () => hOf('proud', 1 / sc('proud', 1));
/** x,y = between the feet; gh = how tall Mrs Rao would stand there. Nobody walks: they act with lean and dip */
export const Kid: React.FC<{t: number; id: Id; x: number; y: number; gh: number; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; lean?: number; dip?: number; seed?: number; flip?: boolean; shade?: boolean; slow?: number; children?: any}> = ({t, id, x, y, gh, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0, lean = 0, dip = 0, seed = 0.5, flip, shade = true, slow = 0.22, children}) => {
  const W = 1 / sc(id, 1), H = hOf(id, W), k = (gh / RULER()) * SIZE[id], f = flip ? -1 : 1;
  return (
    <g>
      {shade && <ellipse cx={x} cy={y - gh * 0.008} rx={gh * 0.17 * SIZE[id]} ry={gh * 0.022} fill="#28406a" opacity={0.25} />}
      <g transform={`translate(${x} ${y}) scale(${f} 1) skewX(${-lean}) scale(${k * (1 + dip * 0.3)} ${k * (1 - dip) * (1 + sn(t, 2.8, seed) * 0.003)}) translate(${-(FOOT[id] ?? W / 2)} ${-H})`}>
        <Pic id={id} x={0} y={0} w={W} />
        {HEADS[id] && <PaintedFace t={t} head={HEADS[id]} mood={mood} was={was} p={pr(t, since, since + slow, eio)} lx={lx * f} ly={ly} seed={seed} />}
        {children}
      </g>
    </g>
  );
};
/** where a pixel of a person's picture lands */
export const at = (id: Id, x: number, y: number, gh: number, [px, py]: P, flip = false): P => {
  const W = 1 / sc(id, 1), k = (gh / RULER()) * SIZE[id];
  return [x + (px - (FOOT[id] ?? W / 2)) * k * (flip ? -1 : 1), y - (hOf(id, W) - py) * k];
};

/* ---- colours; one <Paint/> in every scene ---- */
const V2: React.FC<{id: string; c: string[]; h?: boolean}> = ({id, c, h}) => (
  <linearGradient id={id} x1="0" x2={h ? 1 : 0} y1="0" y2={h ? 0 : 1}>{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</linearGradient>
);
const G2: React.FC<{id: string; c: string[]}> = ({id, c}) => (
  <radialGradient id={id} cx=".34" cy=".24" r=".95">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</radialGradient>
);
export const Paint: React.FC = () => (
  <defs>
    <V2 id="steel" h c={['#a9bccb', '#f7fbff', '#d6e2ec', '#aabdcc', '#7f97ab']} />
    <V2 id="steelIn" c={['#6f879d', '#a8bccb']} />
    <V2 id="stone" h c={['#cdb99d', '#f3e6cd', '#e9d8ba', '#cdb592', '#a98f6e']} />
    <V2 id="rimtop" c={['#fff6e2', '#e6d3b3']} />
    <V2 id="hole" c={['#5a63a0', '#39407c']} />
    <V2 id="wood" c={['#d9a566', '#b87b3f', '#8d5729']} />
    <V2 id="woodh" h c={['#dba869', '#b87b3f', '#8d5729']} />
    <V2 id="shaftin" c={['#dfe9fb', '#b9c4ea', '#9aa3d6']} />
    <V2 id="wet" c={['#7fd6ff', '#37a9ea', '#1f86cd']} />
    <V2 id="tank" c={['#8ff0e4', '#35bfb4', '#1c8f8b']} />
    <V2 id="cream" c={['#fffdf4', '#f3e7cf']} />
    <V2 id="sofa" c={['#ff9c8a', '#ee6a5c', '#cc4a45']} />
    <V2 id="sofa2" c={['#ffb3a2', '#f27d6d']} />
    <V2 id="grass" c={['#a6dd58', '#62b23a']} />
    <V2 id="sponge" c={['#ffe27a', '#f6bb3a']} />
    <V2 id="glass" h c={['#ffffff', '#dff3ff', '#ffffff']} />
    <G2 id="duck" c={['#fff29a', '#ffd52e', '#f0a512']} />
    <G2 id="helmet" c={['#ff9d7a', '#ee4f3a', '#b92c2b']} />
    <G2 id="dropg" c={['#e2f8ff', '#6fcbfa', '#2490dc']} />
    <G2 id="lampg" c={['#fff6cf', '#ffd977']} />
    <radialGradient id="tunnel"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".55" stopColor="#262b66" stopOpacity=".12" /><stop offset="1" stopColor="#1d2158" stopOpacity=".72" /></radialGradient>
    <linearGradient id="beam" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fffbe0" stopOpacity=".75" /><stop offset="1" stopColor="#fffbe0" stopOpacity="0" /></linearGradient>
  </defs>
);

/* ---- places ---- */
const pin = (v: View) => {
  const z = Math.max(1.02, v.z);
  return {z, cx: 960 + cl(v.cx - 960, -(1050 - 960 / z), 1050 - 960 / z), cy: 540 + cl(v.cy - 540, -(588 - 540 / z), 588 - 540 / z)};
};
/** a painted place with the action pinned to it. Close up, the painting goes softly out of focus like a real lens */
export const Set: React.FC<{id: string; v: View; blur?: number; children?: any}> = ({id, v, blur, children}) => {
  const f = pin(v), b = blur ?? cl((f.z - 1.6) / 0.8);
  return (
    <g transform={`translate(960 540) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>
      {b < 1 && <Pic id={id} x={-96} y={-54} w={2112} />}
      {b > 0 && <Pic id={id + '_blur'} x={-96} y={-54} w={2112} op={b} />}
      {children}
    </g>
  );
};
export const spot = (v: View, x: number, y: number): P => {
  const f = pin(v);
  return [960 + (x - f.cx) * f.z, 540 + (y - f.cy) * f.z];
};
/** a round window that opens on another place */
export const Iris: React.FC<{id: string; x: number; y: number; p: number; c?: string; children: any}> = ({id, x, y, p, c = '#ffffff', children}) =>
  p <= 0 ? null : p >= 1 ? <g>{children}</g> : (
    <g>
      <clipPath id={id}><circle cx={x} cy={y} r={p * 2150} /></clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={p * 2150} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 8} />
    </g>
  );

/* ---- Balti: a steel bucket who is afraid of the dark. 0,0 = her middle; about 150 wide, 150 high.
 *  cover = her handle comes down and hides her eyes; dents stay; lx, ly = where she looks ---- */
export type BMood = 'calm' | 'worry' | 'o' | 'smile' | 'grin' | 'flat' | 'dizzy';
const DENTS: [number, number, number, number][] = [[42, 52, 15, -20], [-46, 40, 14, 25], [50, 4, 12, 70], [-24, 66, 13, 5]];
export const Balti: React.FC<{t: number; x: number; y: number; s?: number; a?: number; cover?: number; peek?: number; dents?: number; mood?: BMood; lx?: number; ly?: number; big?: number; shake?: number; sq?: number; helmet?: number; rope?: number; shades?: boolean; shut?: [number, number]; seed?: number; drip?: boolean}> = ({t, x, y, s = 1, a = 0, cover = 0, peek = 0, dents = 0, mood = 'calm', lx = 0, ly = 0, big = 1, shake = 0, sq = 0, helmet = 0, rope, shades, shut, seed = 0, drip}) => {
  const jx = Math.sin(t * 57) * 5 * shake, b = blink(t, seed), up = 1 - cover;
  const cy = mix(28, -160, up), gy = (-50 + cy) / 2 + peek * 24; // the middle of the wire, where the wooden grip sits
  const eye = (d: number) => {
    const c = Math.max(b, cover > 0.55 ? 1 : 0, shut ? shut[d < 0 ? 0 : 1] : 0), r = 25 * big, X = d * 29;
    if (c > 0.85) return <path key={d} d={`M${X - r * 0.8} -8Q${X} ${mood === 'smile' || mood === 'grin' ? -26 : 8} ${X + r * 0.8} -8`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />;
    return (
      <g key={d}>
        <ellipse cx={X} cy={-10} rx={r} ry={r * 1.12 * (1 - c * 0.9)} fill="#fff" stroke={INK} strokeWidth={5} />
        {mood === 'dizzy' ? <path d={`M${X - 9} -19l18 18M${X + 9} -19l-18 18`} stroke={INK} strokeWidth={6} strokeLinecap="round" /> : (
          <g transform={`translate(${X + lx * r * 0.42} ${-10 + ly * r * 0.45}) scale(1 ${1 - c * 0.9})`}><circle r={12 / Math.sqrt(big)} fill="#21304f" /><circle cx={-4} cy={-5} r={4} fill="#fff" /></g>
        )}
      </g>
    );
  };
  const mouth = {calm: 'M-12 32Q0 40 12 32', worry: `M-20 38Q-10 ${28 + sn(t, 0.3) * 3} 0 36T20 36`, smile: 'M-20 28Q0 50 20 28', flat: 'M-14 35H14', dizzy: 'M-18 36Q-9 26 0 36T18 36', o: '', grin: ''}[mood];
  return (
    <g data-dents={dents} transform={`translate(${x + jx} ${y}) rotate(${a}) scale(${s * (1 + sq * 0.5)} ${s * (1 - sq)})`} strokeLinecap="round" strokeLinejoin="round">
      {rope !== undefined && <g><path d={`M-72 -58L0 -150L72 -58M0 -150V${-rope / s}`} stroke={INK} strokeWidth={13} fill="none" /><path d={`M-72 -58L0 -150L72 -58M0 -150V${-rope / s}`} stroke="#e6c48d" strokeWidth={7} strokeDasharray="12 4" fill="none" /><circle cy={-150} r={9} fill="#e6c48d" stroke={INK} strokeWidth={4} /></g>}
      {/* the handle passes behind her when it is up */}
      {cover < 0.5 && <Wire cy={cy} gy={gy} />}
      <path d="M-76 -62L-56 74Q0 94 56 74L76 -62Z" fill="url(#steel)" stroke={INK} strokeWidth={7} />
      <path d="M-66 8Q0 28 66 8M-60 50Q0 70 60 50" fill="none" stroke="#7c93a8" strokeWidth={4} opacity={0.55} />
      <path d="M-58 -46L-44 60" stroke="#fff" strokeWidth={9} opacity={0.75} />
      <ellipse cy={-62} rx={78} ry={17} fill="url(#steelIn)" stroke={INK} strokeWidth={7} />
      <path d="M-70 -58Q0 -40 70 -58" stroke="#fff" strokeWidth={4} fill="none" opacity={0.7} />
      {DENTS.slice(0, dents).map(([dx, dy, r, q], i) => (
        <g key={i} transform={`translate(${dx} ${dy}) rotate(${q})`}><ellipse rx={r} ry={r * 0.72} fill="#6d859b" /><path d={`M${-r} 1A${r} ${r * 0.72} 0 0 0 ${r} 1`} stroke="#fff" strokeWidth={4} fill="none" /><path d={`M${-r} -1A${r} ${r * 0.72} 0 0 1 ${r} -1`} stroke={INK} strokeWidth={3.5} fill="none" /></g>
      ))}
      {[-1, 1].map((d) => <circle key={d} cx={d * 74} cy={-50} r={9} fill="#dfe9f1" stroke={INK} strokeWidth={5} />)}
      {[-1, 1].map((d) => <ellipse key={d} cx={d * 47} cy={22} rx={12} ry={7} fill="#ff8f8f" opacity={0.6} />)}
      {[-1, 1].map(eye)}
      {(mood === 'worry' || mood === 'o') && [-1, 1].map((d) => <path key={d} d={`M${d * 16} ${-46 - (big - 1) * 26}L${d * 42} ${-38 - (big - 1) * 26}`} stroke={INK} strokeWidth={6} />)}
      {mood === 'o' ? <ellipse cy={38} rx={10} ry={13} fill="#7a2733" stroke={INK} strokeWidth={5} /> : mood === 'grin' ? <path d="M-24 26Q0 34 24 26Q18 58 0 58Q-18 58 -24 26Z" fill="#7a2733" stroke={INK} strokeWidth={5} /> : <path d={mouth} fill="none" stroke={INK} strokeWidth={6} />}
      {shades && <Shades y={-10} w={29} r={24} />}
      {cover >= 0.5 && <Wire cy={cy} gy={gy} />}
      {helmet > 0 && (
        <g transform={`translate(0 ${-60 - (1 - helmet) * 200}) rotate(${(1 - helmet) * 20})`}>
          <path d="M-84 8C-86 -96 86 -96 84 8Q0 26 -84 8Z" fill="url(#helmet)" stroke={INK} strokeWidth={7} />
          <path d="M-22 -68Q0 -76 22 -68L26 12Q0 17 -26 12Z" fill="#fff6e2" stroke={INK} strokeWidth={4} /><path d="M-60 -30Q-48 -54 -30 -60" stroke="#fff" strokeWidth={8} fill="none" opacity={0.7} />
          <path d="M-92 8Q0 32 92 8" stroke={INK} strokeWidth={16} fill="none" /><path d="M-92 8Q0 32 92 8" stroke="#ffd23a" strokeWidth={8} fill="none" />
        </g>
      )}
      {drip && [0, 1, 2].map((i) => { const p = (t * 1.1 + i * 0.37) % 1; return <ellipse key={i} cx={-40 + i * 38} cy={84 + p * 70} rx={5} ry={8} fill="url(#dropg)" opacity={1 - p} />; })}
    </g>
  );
};
const Wire: React.FC<{cy: number; gy: number}> = ({cy, gy}) => (
  <g><path d={`M-74 -50Q-70 ${cy} 0 ${cy + (gy - (-50 + cy) / 2) * 2}Q70 ${cy} 74 -50`} fill="none" stroke="none" />
    <path d={`M-74 -50C-74 ${gy + (gy > -50 ? 4 : -6)} -58 ${gy} -44 ${gy}H44C58 ${gy} 74 ${gy + (gy > -50 ? 4 : -6)} 74 -50`} fill="none" stroke={INK} strokeWidth={13} />
    <path d={`M-74 -50C-74 ${gy + (gy > -50 ? 4 : -6)} -58 ${gy} -44 ${gy}H44C58 ${gy} 74 ${gy + (gy > -50 ? 4 : -6)} 74 -50`} fill="none" stroke="#c6d4df" strokeWidth={6} />
    <rect x={-56} y={gy - 19} width={112} height={38} rx={18} fill="url(#wood)" stroke={INK} strokeWidth={6} /><path d={`M-42 ${gy - 8}H34`} stroke="#f4cf98" strokeWidth={5} opacity={0.8} /></g>
);
const Shades: React.FC<{y: number; w: number; r: number}> = ({y, w, r}) => (
  <g><path d={`M${-w} ${y - r * 0.4}H${w}`} stroke="#1c2440" strokeWidth={r * 0.34} />{[-1, 1].map((d) => <g key={d}><path d={`M${d * w - r} ${y - r * 0.6}H${d * w + r}Q${d * w + r} ${y + r} ${d * w} ${y + r}Q${d * w - r} ${y + r} ${d * w - r} ${y - r * 0.6}Z`} fill="#27305c" stroke="#1c2440" strokeWidth={4} /><path d={`M${d * w - r * 0.55} ${y + r * 0.2}L${d * w} ${y - r * 0.35}`} stroke="#9fd4ff" strokeWidth={r * 0.2} /></g>)}</g>
);
/** sparks and stars where the bucket hits the stones */
export const Hit: React.FC<{t: number; a: number; x: number; y: number; s?: number}> = ({t, a, x, y, s = 1}) => {
  const p = (t - a) / 0.5;
  if (p < 0 || p > 1) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinecap="round">
      {p < 0.24 && <path d={[...Array(20)].map((_, i) => { const g = (i / 20) * 6.283, r = i % 2 ? 90 : 230; return `${i ? 'L' : 'M'}${n1(Math.cos(g) * r * 1.3)} ${n1(Math.sin(g) * r * 0.7)}`; }).join('') + 'Z'} fill="#fffbe0" stroke="#ffc83a" strokeWidth={12} />}
      {[...Array(14)].map((_, i) => { const g = -Math.PI * rnd(i * 3 + 1), r = (120 + 210 * rnd(i)) * (1 - (1 - p) ** 2); return <path key={i} d={`M${n1(Math.cos(g) * r)} ${n1(Math.sin(g) * r * 0.8 + p * p * 70)}l${n1(Math.cos(g) * 26 * (1 - p))} ${n1(Math.sin(g) * 26 * (1 - p))}`} stroke={i % 2 ? '#ffd23a' : '#fff6c9'} strokeWidth={11 * (1 - p) + 1} />; })}
    </g>
  );
};

/* ---- a rubber duck; 0,0 = the middle of its bottom, about 120 wide, 110 high ---- */
export const Duck: React.FC<{t: number; x: number; y: number; s?: number; a?: number; flip?: boolean; shades?: boolean; hat?: boolean; seed?: number; sq?: number; look?: number; quack?: number}> = ({t, x, y, s = 1, a = 0, flip, shades, hat, seed = 0, sq = 0, look = 0, quack = 0}) => {
  const b = blink(t, seed + 1);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (flip ? -1 : 1) * (1 + sq * 0.5)} ${s * (1 - sq)})`} strokeLinecap="round" strokeLinejoin="round">
      <path d="M-62 -52C-70 -8 -40 2 0 2C40 2 62 -10 58 -36C56 -50 40 -54 22 -52C0 -48 -30 -36 -62 -52Z" fill="url(#duck)" stroke={INK} strokeWidth={5.5} />
      <path d={`M54 -90L88 ${-86 - quack * 6}Q92 -76 70 ${-74 - quack * 3}L54 -74Z`} fill="#ff8b2c" stroke={INK} strokeWidth={5} />
      {quack > 0.1 && <path d={`M56 -74L82 ${-72 + quack * 12}L54 -64Z`} fill="#e46c17" stroke={INK} strokeWidth={4} />}
      <circle cx={28} cy={-82} r={33} fill="url(#duck)" stroke={INK} strokeWidth={5.5} />
      <path d="M8 -58Q28 -44 46 -56L40 -40L4 -44Z" fill="#ffd21f" />
      <path d="M-34 -30Q-18 -12 10 -22Q4 -40 -14 -38" fill="#ffc021" stroke={INK} strokeWidth={4.5} />
      {shades ? <g transform="translate(40 -88)"><path d="M-40 -6H18" stroke="#1c2440" strokeWidth={6} /><path d="M-16 -10H18Q18 14 2 14Q-16 14 -16 -10Z" fill="#27305c" stroke="#1c2440" strokeWidth={4} /><path d="M-8 4L2 -5" stroke="#9fd4ff" strokeWidth={5} /></g>
        : b > 0.8 ? <path d="M30 -90q9 7 18 0" stroke={INK} strokeWidth={5} fill="none" /> : <g><circle cx={39} cy={-91} r={9.5} fill="#fff" stroke={INK} strokeWidth={3.5} /><circle cx={41 + look * 3} cy={-91} r={5} fill="#21304f" /></g>}
      {hat && <g><path d="M-2 -108Q28 -124 58 -108L54 -120Q58 -142 28 -142Q-2 -142 2 -120Z" fill="#fff" stroke={INK} strokeWidth={5} /><path d="M-2 -108Q28 -122 58 -108" stroke="#2a56a0" strokeWidth={9} fill="none" /></g>}
    </g>
  );
};
/* ---- a water drop with a face; tip up ---- */
export const Drop: React.FC<{t: number; x: number; y: number; s?: number; a?: number; look?: number; ly?: number; mood?: 'calm' | 'o' | 'smile' | 'sad'; seed?: number}> = ({t, x, y, s = 1, a = 0, look = 0, ly = 0, mood = 'smile', seed = 0}) => {
  const b = blink(t, seed) > 0.8;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinecap="round">
      <path d="M0 -58C8 -34 38 -18 38 12A38 36 0 0 1 -38 12C-38 -18 -8 -34 0 -58Z" fill="url(#dropg)" stroke="#12598f" strokeWidth={5} strokeLinejoin="round" /><path d="M-24 6Q-22 -8 -14 -16" stroke="#fff" strokeWidth={6} fill="none" opacity={0.9} />
      {[-1, 1].map((d) => (b ? <path key={d} d={`M${d * 13 - 6} 8h12`} stroke="#0d3f69" strokeWidth={4} /> : <g key={d}><circle cx={d * 13} cy={7} r={9} fill="#fff" /><circle cx={d * 13 + look * 4} cy={7 + ly * 4} r={5} fill="#0d3f69" /></g>))}
      {mood === 'o' ? <ellipse cy={28} rx={5} ry={6} fill="#0d3f69" /> : <path d={mood === 'smile' ? 'M-9 23Q0 32 9 23' : mood === 'sad' ? 'M-9 30Q0 21 9 30' : 'M-7 26H7'} stroke="#0d3f69" strokeWidth={4} fill="none" />}
    </g>
  );
};

/* ---- the well in the garden. 0,0 = the middle of its foot. Children = what hangs inside, drawn between the back and the front of the wall.
 *  cheeks = how full its mouth is; face = it is awake; mouth = how far it opens ---- */
export const WTOP = -205; // the height of the rim
export const Well: React.FC<{t: number; x: number; y: number; s?: number; face?: number; cheeks?: number; mouth?: number; turn?: number; cup?: number; sq?: number; look?: number; children?: any}> = ({t, x, y, s = 1, face = 0, cheeks = 0, mouth = 0, turn = 0, cup = 0, sq = 0, look = 0, children}) => {
  const id = React.useId().replace(/\W/g, ''), R = 180, c = cheeks * 58, wall = `M${-R} ${WTOP}C${-R - c * 0.7} ${-150} ${-R - c * 1.5} ${-60} ${-R} 0Q0 56 ${R} 0C${R + c * 1.5} ${-60} ${R + c * 0.7} ${-150} ${R} ${WTOP}Q0 ${WTOP + 62} ${-R} ${WTOP}Z`;
  const b = blink(t, 2.2);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (1 + sq * 0.4)} ${s * (1 - sq)})`} strokeLinecap="round" strokeLinejoin="round">
      <ellipse cy={14} rx={R * 1.32} ry={44} fill="#28406a" opacity={0.24} />
      {cup > 0 && <g><ellipse cy={26} rx={330 * cup} ry={52 * cup} fill="#fffaf0" stroke={INK} strokeWidth={7} /><ellipse cy={18} rx={240 * cup} ry={32 * cup} fill="#e8dcc6" />
        <path d="M172 -168C330 -190 330 -20 168 -34" fill="none" stroke={INK} strokeWidth={54 * cup} /><path d="M172 -168C330 -190 330 -20 168 -34" fill="none" stroke="#efe0c4" strokeWidth={40 * cup} /></g>}
      {/* posts and wheel behind */}
      {[-1, 1].map((d) => <path key={d} d={`M${d * 168} ${WTOP + 4}V-600`} stroke={INK} strokeWidth={34} />)}{[-1, 1].map((d) => <path key={d} d={`M${d * 168} ${WTOP + 4}V-600`} stroke="#b87b3f" strokeWidth={22} />)}
      <path d="M-206 -606H206" stroke={INK} strokeWidth={38} /><path d="M-206 -606H206" stroke="#c98a4b" strokeWidth={26} /><path d="M-200 -612H200" stroke="#eebf83" strokeWidth={6} />
      <g transform={`translate(0 -540) rotate(${turn})`}><circle r={46} fill="none" stroke={INK} strokeWidth={24} /><circle r={46} fill="none" stroke="#e4583f" strokeWidth={13} />{[0, 1, 2].map((i) => <path key={i} d="M-40 0H40" transform={`rotate(${i * 60})`} stroke={INK} strokeWidth={8} />)}<circle r={11} fill="#ffd977" stroke={INK} strokeWidth={5} /></g>
      <ellipse cy={WTOP} rx={R} ry={50} fill="url(#hole)" stroke={INK} strokeWidth={8} />
      <path d={`M${-R + 6} ${WTOP}A${R - 6} 46 0 0 1 ${R - 6} ${WTOP}`} fill="none" stroke="#8f97cf" strokeWidth={16} opacity={0.6} />
      <clipPath id={id}><path d={`M-900 -1600H900V${WTOP}H${R - 4}Q0 ${WTOP + 96} ${-R + 4} ${WTOP}H-900Z`} /></clipPath><g clipPath={`url(#${id})`}>{children}</g>
      <path d={wall} fill="url(#stone)" stroke={INK} strokeWidth={8} />
      <clipPath id={id + 'w'}><path d={wall} /></clipPath>
      <g clipPath={`url(#${id}w)`} stroke="#8d7150" strokeWidth={5} fill="none" opacity={0.75}>
        <path d="M-260 -92Q0 -36 260 -92M-260 -36Q0 20 260 -36" /><path d="M-120 -128V-72M10 -122V-58M130 -130V-74M-60 -58V-8M80 -58V-10M-150 -30V20M0 -8V40M150 -20V30" />
        <path d="M110 -230C190 -120 150 40 60 60L260 60V-230Z" fill="#6d4a2b" stroke="none" opacity={0.28} />
      </g>
      {/* the rim stone, with its name cut into it */}
      <path d={`M${-R - 16} ${WTOP - 6}Q0 ${WTOP + 62} ${R + 16} ${WTOP - 6}V${WTOP + 46}Q0 ${WTOP + 122} ${-R - 16} ${WTOP + 46}Z`} fill="url(#rimtop)" stroke={INK} strokeWidth={8} />
      <g transform={`translate(0 ${WTOP + 56})`}><Txt x={1.5} y={18} s={46} c="#fffdf6">well</Txt><Txt x={0} y={15.5} s={46} c="#6b4722">well</Txt></g>
      {face > 0 && (
        <g opacity={cl(face * 2)} transform={`translate(0 ${-52 + (1 - face) * 10})`}>
          {[-1, 1].map((d) => (cheeks > 0.75 || b > 0.8 ? <path key={d} d={`M${d * 62 - 22} -22Q${d * 62} ${cheeks > 0.75 ? 0 : -14} ${d * 62 + 22} -22`} stroke={INK} strokeWidth={8} fill="none" /> : <g key={d}><circle cx={d * 62} cy={-22} r={22} fill="#fff" stroke={INK} strokeWidth={6} /><circle cx={d * 62 + look * 8} cy={-20} r={11} fill="#21304f" /></g>))}
          {[-1, 1].map((d) => <ellipse key={d} cx={d * (118 + c * 0.9)} cy={18} rx={22 + c * 0.5} ry={16 + c * 0.4} fill="#ff9a80" opacity={0.75} />)}
          {mouth > 0.05 ? <ellipse cy={26} rx={30 + mouth * 34} ry={8 + mouth * 38} fill="#8c2f38" stroke={INK} strokeWidth={7} /> : <path d={cheeks > 0.2 ? 'M-16 22Q0 12 16 22' : 'M-30 18Q0 30 30 18'} stroke={INK} strokeWidth={8} fill="none" />}
        </g>
      )}
    </g>
  );
};

/* ==== THE CUT-AWAY GROUND ====
 * World 1920 wide. SURF = the ground, BOT = the bottom of the well. lev = the height of the groundwater.
 * One number, lev, fills the gaps between the grains AND the well, so the two always stand at the same level. */
export const SURF = 360, BOT = 800, WX = 960, WR = 92, LIN = 36;
const G0 = 470, ROCK = 905, ROW = 44, STEP = 56;
/** the middle of stone k in row j of the gravel */
const stone = (j: number, k: number): P => [k * STEP + (j % 2 ? STEP / 2 : 0) + (rnd(j * 37 + k * 5) - 0.5) * 7, G0 + 18 + j * ROW + (rnd(j * 11 + k * 3) - 0.5) * 5];
/** the gap in row j nearest to x: the way a drop goes down */
export const gapAt = (j: number, x: number): P => { const o = j % 2 ? STEP / 2 : 0, k = Math.floor((x - o) / STEP); const [a, y] = stone(j, k), [b] = stone(j, k + 1); return [(a + b) / 2, y]; };
export const ROWS = 10;
const blob = (x: number, y: number, rx: number, ry: number, seed: number) => {
  const m = 7, p = [...Array(m)].map((_, i) => { const g = (i / m) * 6.283 + rnd(seed) * 6, q = 0.9 + rnd(seed + i * 7) * 0.18; return [x + Math.cos(g) * rx * q, y + Math.sin(g) * ry * q]; });
  const mid = (i: number) => [(p[i % m][0] + p[(i + 1) % m][0]) / 2, (p[i % m][1] + p[(i + 1) % m][1]) / 2];
  let d = `M${n1(mid(0)[0])} ${n1(mid(0)[1])}`;
  for (let i = 1; i <= m; i++) d += `Q${n1(p[i % m][0])} ${n1(p[i % m][1])} ${n1(mid(i)[0])} ${n1(mid(i)[1])}`;
  return d + 'Z';
};
const GR = ['', '', '', ''], SO = ['', '', ''], RK = ['', '', ''];
let SHINE = '';
for (let j = 0; j < ROWS; j++) for (let k = -8; k < 44; k++) { const [x, y] = stone(j, k), q = Math.floor(rnd(j * 91 + k * 17) * 4); GR[q] += blob(x, y, 27.5, 21.5, j * 50 + k); SHINE += `M${n1(x - 14)} ${n1(y - 6)}q5 -7 14 -7`; }
for (let j = 0; j < 5; j++) for (let k = -16; k < 88; k++) SO[Math.floor(rnd(j * 71 + k * 13) * 3)] += blob(k * 28 + (j % 2 ? 14 : 0) + rnd(k + j) * 5, SURF + 22 + j * 21, 12.5, 9.5, j * 90 + k);
for (let j = 0; j < 11; j++) for (let k = -4; k < 12; k++) {
  const c = (a: number, b: number): P => [a * 210 + rnd(b * 17 + 3) * 170 + (rnd(a * 7 + b * 31) - 0.5) * 80, ROCK + 8 + b * 100 + (b ? (rnd(a * 13 + b * 5) - 0.5) * 34 : 0)];
  const [a, b, d, e] = [c(k, j), c(k + 1, j), c(k + 1, j + 1), c(k, j + 1)], w = 7;
  RK[(k + j * 2 + 30) % 3] += `M${n1(a[0] + w)} ${n1(a[1] + w)}L${n1(b[0] - w)} ${n1(b[1] + w)}L${n1(d[0] - w)} ${n1(d[1] - w)}L${n1(e[0] + w)} ${n1(e[1] - w)}Z`;
}
/** corner b of the crack k in the rock */
export const crackAt = (a: number, b: number): P => [a * 210 + rnd(b * 17 + 3) * 170 + (rnd(a * 7 + b * 31) - 0.5) * 80, ROCK + 8 + b * 100 + (b ? (rnd(a * 13 + b * 5) - 0.5) * 34 : 0)];
const GC = ['#f0cf9a', '#e2b679', '#f7deb4', '#d3a06a'], SC = ['#b87a48', '#a5683a', '#c98d58'], RC = ['#d9c3c8', '#cdb3ba', '#e4d2d3'];
const Grains = React.memo(() => (
  <g strokeLinejoin="round">
    {SO.map((d, i) => <path key={i} d={d} fill={SC[i]} />)}
    {GR.map((d, i) => <path key={i} d={d} fill={GC[i]} stroke="#7a4c2c" strokeWidth={1.6} strokeOpacity={0.5} />)}
    <path d={SHINE} fill="none" stroke="#fff8e4" strokeWidth={3.4} strokeLinecap="round" opacity={0.75} />
    {RK.map((d, i) => <path key={i} d={d} fill={RC[i]} stroke={RC[i]} strokeWidth={6} />)}
  </g>
));
export type Cover = 'tiles' | 'grass' | 'concrete' | 'none';
/** dig = how deep the well goes (0..1); inside = the water in the well, only different from lev while it is still creeping in */
export const Ground: React.FC<{t: number; lev: number; well?: boolean; dig?: number; inside?: number; cover?: Cover; pit?: number; head?: boolean; children?: any; x0?: number; x1?: number; turn?: number; dry?: boolean; ropeTo?: number}> = ({t, lev, well = true, dig = 1, inside = lev, cover = 'grass', pit = 0, head = true, children, x0 = -400, x1 = 2320, turn = 0, ropeTo}) => {
  const id = React.useId().replace(/\W/g, ''), bot = mix(SURF, BOT, dig), W = x1 - x0, wav = (y: number, a: number, b: number) => { let d = `M${a} ${y}`; for (let x = a; x <= b; x += 23) d += `L${x} ${n1(y + Math.sin(x * 0.05 + t * 2.6) * 2.6)}`; return d; };
  return (
    <g strokeLinejoin="round" data-lev={Math.round(lev)} data-inside={well && dig > 0.98 ? Math.round(inside) : undefined}>
      <rect x={x0} y={SURF} width={W} height={2000} fill="#8a5636" />
      {/* the wet part: blue only shows through the gaps, because the grains are drawn on top of it */}
      <path d={wav(lev, x0, x1) + `L${x1} 2300H${x0}Z`} fill={WATER} />
      <Grains />
      <path d={wav(lev, x0, x1) + `L${x1} 2300H${x0}Z`} fill="#3aa6ea" opacity={0.27} />
      {pit > 0 && <Pit p={pit} lev={lev} />}
      {/* the top of the ground */}
      {cover === 'grass' && <Turf x0={x0} x1={x1} t={t} />}
      {cover === 'tiles' && [...Array(Math.ceil(W / 120))].map((_, i) => <g key={i}><rect x={x0 + i * 120} y={SURF - 14} width={120} height={32} fill={i % 2 ? '#5fcfc9' : '#fff6e3'} stroke={INK} strokeWidth={4} /><path d={`M${x0 + i * 120 + 10} ${SURF - 7}h70`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.8} /></g>)}
      {cover === 'concrete' && <g><rect x={x0} y={SURF - 14} width={W} height={40} fill="#c9cfe0" stroke={INK} strokeWidth={5} /><path d={`M${x0} ${SURF - 5}H${x1}`} stroke="#fff" strokeWidth={6} opacity={0.7} /></g>}
      {well && (
        <g>
          <clipPath id={id}><rect x={WX - WR - LIN} y={SURF - 130} width={2 * (WR + LIN)} height={bot - SURF + 146} /></clipPath>
          <g clipPath={`url(#${id})`}>
            <rect x={WX - WR - LIN} y={SURF - 130} width={2 * (WR + LIN)} height={bot - SURF + 146} fill="#7d5034" />
            <rect x={WX - WR - LIN} y={lev} width={2 * (WR + LIN)} height={900} fill={WATER} />
            <rect x={WX - WR} y={SURF - 130} width={2 * WR} height={bot - SURF + 130} fill="url(#shaftin)" />
            <g fill="none" stroke="#8088c0" strokeWidth={3} opacity={0.45}>{[...Array(12)].map((_, i) => <path key={i} d={`M${WX - WR} ${SURF - 96 + i * 46}q${WR} 16 ${2 * WR} 0M${WX - 40 + (i % 2) * 70} ${SURF - 88 + i * 46}v46`} />)}</g>
            {/* the wall is stones with gaps between them */}
            {[...Array(13)].map((_, i) => [-1, 1].map((d) => { const y = SURF - 126 + i * 46; return <rect key={i + ':' + d} x={d < 0 ? WX - WR - LIN + 2 : WX + WR} y={y} width={LIN - 2} height={38} rx={9} fill={['#f3e3c6', '#e3cda6', '#eed9b4'][(i + (d > 0 ? 1 : 0)) % 3]} stroke={INK} strokeWidth={3.5} />; }))}
          </g>
          {dig > 0.98 && head && [-1, 0, 1].map((k) => <ellipse key={k} cx={WX + k * 56} cy={BOT - 6 - (k ? 0 : 4)} rx={33} ry={14} fill={k ? '#cbb497' : '#dcc8aa'} stroke={INK} strokeWidth={4} />)}
          {head && <WellHead turn={turn} ropeTo={ropeTo} />}
          <g>{children}</g>
          {inside < bot && <g><path d={wav(inside, WX - WR, WX + WR - 4) + `L${WX + WR} ${inside}V${bot}H${WX - WR}Z`} fill="url(#wet)" opacity={0.78} /><path d={wav(inside, WX - WR, WX + WR - 4)} stroke="#e4f8ff" strokeWidth={5} fill="none" /></g>}
          <path d={`M${WX - WR - LIN} ${SURF - 128}V${bot + 14}H${WX + WR + LIN}V${SURF - 128}`} fill="none" stroke={INK} strokeWidth={6} />
        </g>
      )}
    </g>
  );
};
const WellHead: React.FC<{turn: number; ropeTo?: number}> = ({turn, ropeTo}) => (
  <g strokeLinecap="round">
    {[-1, 1].map((d) => <g key={d}><path d={`M${WX + d * 104} ${SURF - 126}V${SURF - 300}`} stroke={INK} strokeWidth={20} /><path d={`M${WX + d * 104} ${SURF - 126}V${SURF - 300}`} stroke="#b87b3f" strokeWidth={11} /></g>)}
    <path d={`M${WX - 126} ${SURF - 302}H${WX + 126}`} stroke={INK} strokeWidth={24} /><path d={`M${WX - 126} ${SURF - 302}H${WX + 126}`} stroke="#c98a4b" strokeWidth={14} />
    <g transform={`translate(${WX} ${SURF - 262}) rotate(${turn})`}><circle r={24} fill="none" stroke={INK} strokeWidth={14} /><circle r={24} fill="none" stroke="#e4583f" strokeWidth={7} /><path d="M-22 0H22M0 -22V22" stroke={INK} strokeWidth={5} /></g>
    {ropeTo !== undefined && <g><path d={`M${WX} ${SURF - 240}V${ropeTo}`} stroke={INK} strokeWidth={8} /><path d={`M${WX} ${SURF - 240}V${ropeTo}`} stroke="#e6c48d" strokeWidth={4} strokeDasharray="9 3" /></g>}
  </g>
);
const Turf: React.FC<{x0: number; x1: number; t: number}> = ({x0, x1, t}) => {
  let d = `M${x0} ${SURF + 16}V${SURF - 8}`, r = '';
  for (let x = x0, i = 0; x < x1; x += 13, i++) { d += `L${n1(x + 4 + sn(t, 3, i * 0.03) * 2)} ${n1(SURF - 20 - rnd(i) * 14)}L${x + 11} ${SURF - 8}`; if (i % 3 === 0) r += `M${x} ${SURF + 14}q${n1((rnd(i) - 0.5) * 24)} 22 ${n1((rnd(i * 3) - 0.5) * 20)} ${n1(34 + rnd(i * 5) * 34)}`; }
  return <g><path d={r} stroke="#f3dcae" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.85} /><path d={d + `L${x1} ${SURF + 16}Z`} fill="url(#grass)" stroke="#3f7d2b" strokeWidth={3.5} /></g>;
};
/** the soak pit: a hole full of stones, to the right of the well */
export const PITX = 1420;
const Pit: React.FC<{p: number; lev: number}> = ({p, lev}) => (
  <g>
    <path d={`M${PITX - 110} ${SURF - 6}H${PITX + 110}L${PITX + 84} ${SURF + 190}Q${PITX} ${SURF + 214} ${PITX - 84} ${SURF + 190}Z`} fill="#6f4326" stroke={INK} strokeWidth={5} opacity={cl(p * 3)} />
    {[...Array(26)].map((_, i) => { const j = Math.floor(i / 5), n = 5, k = i % 5, w = 172 - j * -8, y = SURF + 178 - j * 36, a = i / 26, q = cl((p - 0.15 - a * 0.6) / 0.22), e = q * q; if (q <= 0) return null; return <path key={i} d={blob(PITX - w / 2 + 17 + (k * (w - 34)) / (n - 1) + (j % 2 ? 6 : -6), mix(-120, y, e), 22, 18, i + 400)} fill={['#e9e2f2', '#cfc5e2', '#f7efe2'][i % 3]} stroke={INK} strokeWidth={3.5} />; })}
  </g>
);
/** the sky and the garden wall above the cut-away */
export const Above: React.FC<{y?: number}> = () => <Pic id="wall" x={-400} y={SURF - 1520} w={2720} />;
/** the camera on the cut-away */
export const Cut: React.FC<{v: View; children: any}> = ({v, children}) => <g transform={`translate(960 540) rotate(${v.r || 0}) scale(${v.z}) translate(${-v.cx} ${-v.cy})`}>{children}</g>;
/** rain that stops at the ground, with little splashes when it cannot get in */
export const Fall: React.FC<{t: number; n?: number; x0?: number; x1?: number; y0?: number; y1?: number; o?: number; splash?: boolean; w?: number}> = ({t, n = 70, x0 = -100, x1 = 2020, y0 = -150, y1 = SURF - 14, o = 0.9, splash, w = 4}) => (
  <g strokeLinecap="round" opacity={o} fill="none">
    {[...Array(n)].map((_, i) => { const p = (t * (1.5 + rnd(i) * 0.7) + rnd(i * 3)) % 1, x = mix(x0, x1, rnd(i * 7 + 1)), rim = y1 === SURF - 14 && Math.abs(x - WX) < 134, H = (rim ? SURF - 130 : y1) - y0; return p < 0.86 ? <path key={i} d={`M${n1(x)} ${n1(y0 + (H * p) / 0.86)}l-3 -30`} stroke={i % 3 ? '#4fb4ec' : '#e6f7ff'} strokeWidth={w} /> : splash && !rim ? <path key={i} d={`M${n1(x - 8 - (p - 0.86) * 130)} ${y1 - 10 - (p - 0.86) * 90}l-4 7M${n1(x + 8 + (p - 0.86) * 130)} ${y1 - 10 - (p - 0.86) * 90}l4 7`} stroke="#4fb4ec" strokeWidth={w} /> : null; })}
  </g>
);
/** drops on their way down through the gaps, from the grass to the level */
export const Sinking: React.FC<{t: number; lev: number; n?: number; x0?: number; x1?: number; speed?: number; o?: number; r?: number}> = ({t, lev, n = 40, x0 = 0, x1 = 1920, speed = 0.16, o = 1, r = 6}) => (
  <g opacity={o}>
    {[...Array(n)].map((_, i) => {
      const p = (t * speed * (0.8 + rnd(i) * 0.5) + rnd(i * 3)) % 1, x = mix(x0, x1, rnd(i * 5 + 2)), y = mix(SURF + 20, lev, p);
      if (Math.abs(x - WX) < WR + LIN + 14) return null;
      const j = (y - G0 - 18) / ROW, a = gapAt(Math.max(0, Math.floor(j)), x), b = gapAt(Math.max(0, Math.floor(j) + 1), x), X = y < G0 ? x + (a[0] - x) * cl((y - SURF) / 110) : mix(a[0], b[0], eio(cl(j - Math.floor(j))));
      return <path key={i} d={`M${n1(X)} ${n1(y - r * 1.9)}Q${n1(X + r * 1.3)} ${n1(y)} ${n1(X)} ${n1(y + r)}Q${n1(X - r * 1.3)} ${n1(y)} ${n1(X)} ${n1(y - r * 1.9)}Z`} fill="#5cc4fb" stroke="#12598f" strokeWidth={1.6} />;
    })}
  </g>
);

/* ---- inside the well, falling. scroll = how far; sky = the size of the circle of light above; floor = height of the dry stones ---- */
export const Inside: React.FC<{t: number; scroll: number; sky: number; floor?: number; damp?: number; water?: number; dim?: number; children?: any}> = ({t, scroll, sky, floor, damp = 0, water, dim = 0, children}) => {
  const H = 128, st: React.ReactNode[] = [], off = ((scroll % (H * 2)) + H * 2) % (H * 2);
  for (let j = -2; j < 11; j++) for (let k = 0; k < 9; k++) {
    const g = (d: number) => ((k + d + (j % 2 ? 0.5 : 0)) / 9 - 0.5) * 3.3, a = g(0.04), b = g(0.96), x1 = 960 + Math.sin(cl(a, -1.57, 1.57)) * 1130, x2 = 960 + Math.sin(cl(b, -1.57, 1.57)) * 1130;
    if (x2 - x1 < 8) continue;
    const y = j * H - off + 60, u = Math.cos((a + b) / 2) * 34, u1 = Math.cos(a) * 34, u2 = Math.cos(b) * 34, row = Math.round((scroll - off) / H) + j, q = rnd(row * 13 + k * 7);
    st.push(<path key={j + ':' + k} d={`M${n1(x1)} ${n1(y + u1)}Q${n1((x1 + x2) / 2)} ${n1(y + u + 4)} ${n1(x2)} ${n1(y + u2)}V${n1(y + u2 + H - 13)}Q${n1((x1 + x2) / 2)} ${n1(y + u + H - 9)} ${n1(x1)} ${n1(y + u1 + H - 13)}Z`} fill={['#a9aee0', '#9aa0d6', '#b7bbe8', '#8f95cc'][Math.floor(q * 4)]} stroke="#4a4f8f" strokeWidth={5} strokeLinejoin="round" />);
    if (damp > 0 && q > 0.45) st.push(<path key={'d' + j + k} d={`M${n1(x1 + 12)} ${n1(y + H - 16 + u)}Q${n1((x1 + x2) / 2)} ${n1(y + u + 20)} ${n1(x2 - 12)} ${n1(y + H - 16 + u)}Z`} fill="#4a63b8" opacity={0.45 * damp} />);
  }
  return (
    <g>
      <rect x={-80} y={-80} width={2080} height={1240} fill="#4a4f8f" />{st}
      <rect x={-80} y={-80} width={2080} height={1240} fill="url(#tunnel)" />
      {sky > 0 && <g><path d={`M${960 - 420 * sky} 40L${960 - 700} 1080H${960 + 700}L${960 + 420 * sky} 40Z`} fill="url(#beam)" opacity={0.45} /><ellipse cx={960} cy={40} rx={420 * sky + 26} ry={150 * sky + 14} fill="#6d73b5" stroke="#3a3f7d" strokeWidth={8} /><ellipse cx={960} cy={40} rx={420 * sky} ry={150 * sky} fill="#bfeaff" /><ellipse cx={960 - 120 * sky} cy={60} rx={130 * sky} ry={36 * sky} fill="#fff" opacity={0.9} /></g>}
      {floor !== undefined && floor < 1200 && (
        <g transform={`translate(0 ${floor})`} strokeLinejoin="round">
          <path d="M-60 30Q960 -80 1980 30V700H-60Z" fill="#7a6f9c" />
          {[...Array(30)].map((_, i) => { const j = Math.floor(i / 10), k = i % 10; return <path key={i} d={blob(k * 210 + (j % 2 ? 100 : 0) + rnd(i) * 40, 34 + j * 92 - Math.cos(((k - 4.5) / 6) * 1.5) * 44, 116, 58, i + 900)} fill={['#e6d3bd', '#d3bda6', '#f0e2cf', '#c5ae9d'][i % 4]} stroke={INK} strokeWidth={6} />; })}
        </g>
      )}
      {dim > 0 && <rect x={-80} y={-80} width={2080} height={1240} fill="#2b2f6e" opacity={dim} />}
      {children}
      {water !== undefined && water < 1200 && <Pool t={t} y={water} />}
    </g>
  );
};
/** the water at the bottom of the well, drawn in front of whoever floats in it */
export const Pool: React.FC<{t: number; y: number}> = ({t, y}) => {
  const l = (o: number, k: number) => { let d = `M-40 ${y + o}`; for (let x = -40; x <= 1960; x += 40) d += `L${x} ${n1(y + o + Math.sin(x * 0.008 + t * k) * 12 + Math.sin(x * 0.021 - t * 2) * 5)}`; return d; };
  return <g><path d={l(0, 2.2) + 'V1140H-40Z'} fill={WATER} opacity={0.72} /><path d={l(0, 2.2)} stroke="#e9faff" strokeWidth={10} fill="none" /><path d={l(90, 1.7) + 'V1140H-40Z'} fill={DEEP} opacity={0.45} />{[...Array(16)].map((_, i) => <path key={i} d={`M${rnd(i) * 1900} ${y + 60 + rnd(i * 3) * 260}h${50 + rnd(i * 5) * 90}`} stroke="#d9f5ff" strokeWidth={6} strokeLinecap="round" opacity={0.35 + 0.35 * sn(t, 2.2, rnd(i))} />)}</g>;
};
/** a crown of water */
export const Splash: React.FC<{t: number; a: number; x: number; y: number; s?: number}> = ({t, a, x, y, s = 1}) => {
  const d = t - a;
  if (d < 0 || d > 1.5) return null;
  const h = Math.sin(cl(d / 0.62) * Math.PI) * 330 * s, w = (150 + 420 * cl(d / 0.62)) * s;
  return (
    <g strokeLinejoin="round">
      {d < 0.62 && s > 0.8 && (() => { const o = 0.92 * (1 - cl((d - 0.36) / 0.26)), b = y + 16, T = (q: number, k: number, u: number) => { const X = x + w * q, Y = y - h * k; return `Q${n1(X - u)} ${n1(Y + h * 0.3)} ${n1(X - 9)} ${n1(Y)}Q${n1(X)} ${n1(Y - 16)} ${n1(X + 9)} ${n1(Y)}Q${n1(X + u)} ${n1(Y + h * 0.3)}`; }, V = (q: number, k: number) => ` ${n1(x + w * q)} ${n1(y - h * k)}`, u = w * 0.06, D = `M${n1(x - w * 0.7)} ${b}` + T(-0.95, 0.72, u) + V(-0.72, 0.3) + T(-0.5, 1.02, u) + V(-0.26, 0.36) + T(0.02, 1.3, u) + V(0.28, 0.36) + T(0.54, 0.98, u) + V(0.74, 0.3) + T(0.95, 0.76, u) + ` ${n1(x + w * 0.7)} ${b}`; return <g opacity={o}><path d={D} fill="#5cc0f5" /><path d={D} fill="none" stroke="#e9faff" strokeWidth={9} /></g>; })()}
      {[...Array(90)].map((_, i) => { const g = -Math.PI * (0.1 + 0.8 * rnd(i * 3)), v = (420 + 1150 * rnd(i)) * s, X = x + Math.cos(g) * v * d * 0.8, Y = y + Math.sin(g) * v * d + 1600 * s * d * d, r = (6 + 15 * rnd(i * 7) ** 2) * s, q = Math.atan2(Math.sin(g) * v + 3200 * s * d, Math.cos(g) * v * 0.8) * 57.3; return Y > y + 50 ? null : <ellipse key={i} cx={0} cy={0} rx={n1(r * 1.35)} ry={n1(r * 0.8)} transform={`translate(${n1(X)} ${n1(Y)}) rotate(${n1(q)})`} fill="#7fd2fb" stroke="#1c7fc6" strokeWidth={3} />; })}
    </g>
  );
};

/* ---- props ---- */
/** 0,0 = the middle of its foot; 460 wide. captain = a duck at the wheel; trip = lamp and two ducks with a map */
export const Sofa: React.FC<{t: number; x: number; y: number; s?: number; a?: number; captain?: boolean; trip?: boolean}> = ({t, x, y, s = 1, a = 0, captain, trip}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round" stroke={INK} strokeWidth={7}>
    {[-1, 1].map((d) => <path key={d} d={`M${d * 180} -30l${d * 8} 34`} stroke="#d9a441" strokeWidth={14} />)}
    <path d="M-190 -60C-206 -210 -130 -226 0 -226C130 -226 206 -210 190 -60Z" fill="url(#sofa)" /><path d="M-64 -214Q-72 -150 -62 -92M64 -214Q72 -150 62 -92" fill="none" strokeWidth={4} opacity={0.5} /><path d="M-160 -196Q-80 -212 0 -212" stroke="#ffd6cb" strokeWidth={8} fill="none" />
    {trip && <g><path d="M150 -150V-330" stroke="#d9a441" strokeWidth={10} /><path d="M112 -330L128 -410H172L188 -330Z" fill="url(#lampg)" /></g>}
    <rect x={-176} y={-112} width={174} height={52} rx={20} fill="url(#sofa2)" /><rect x={2} y={-112} width={174} height={52} rx={20} fill="url(#sofa2)" />
    <path d="M-196 -62H196V-26H-196Z" fill="url(#sofa)" />
    {[-1, 1].map((d) => <path key={d} d={`M${d * 168} -26V-128Q${d * 172} -160 ${d * 204} -158Q${d * 236} -154 ${d * 232} -122L${d * 224} -26Z`} fill="url(#sofa2)" />)}
    {captain && <g><g strokeWidth={5}><Duck t={t} x={20} y={-108} s={1.05} hat seed={0.4} /></g><g transform={`translate(136 -178) rotate(${sn(t, 2.4) * 40})`}><circle r={46} fill="none" strokeWidth={20} /><circle r={46} fill="none" stroke="#c98a4b" strokeWidth={10} />{[0, 1, 2, 3].map((i) => <path key={i} d="M-64 0H64" transform={`rotate(${i * 45})`} stroke={i % 2 ? '#8d5729' : '#b87b3f'} strokeWidth={8} />)}<circle r={12} fill="#ffd977" strokeWidth={4} /></g><path d="M136 -132V-108" strokeWidth={14} /></g>}
    {trip && <g><Duck t={t} x={-110} y={-108} s={0.95} seed={0.2} look={1} /><Duck t={t} x={96} y={-108} s={0.95} flip hat seed={0.7} look={1} />
      <g transform={`translate(-8 -150) rotate(${sn(t, 3) * 3})`}><path d="M-62 -44L-20 -56L20 -44L62 -56V34L20 46L-20 34L-62 46Z" fill="#fff6dc" strokeWidth={5} /><path d="M-20 -56V34M20 -44V46" strokeWidth={3} opacity={0.4} /><path d="M-46 14Q-20 -26 4 0T48 -26" fill="none" stroke="#e4583f" strokeWidth={6} strokeDasharray="10 9" /><path d="M42 -32l12 12M54 -32l-12 12" stroke="#e4583f" strokeWidth={5} /></g></g>}
  </g>
);
/** a water truck; 0,0 = the ground under its middle; faces left; 900 wide */
export const Truck: React.FC<{t: number; x: number; y: number; s?: number; roll?: number; full?: number}> = ({t, x, y, s = 1, roll = 0, full = 1}) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 40) * 1.5}) scale(${s})`} stroke={INK} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={6} rx={450} ry={26} fill="#28406a" stroke="none" opacity={0.25} /><rect x={-410} y={-116} width={820} height={48} rx={12} fill="#33507c" />
    <rect x={-150} y={-390} width={580} height={276} rx={130} fill="url(#tank)" /><path d="M-60 -354H330" stroke="#dcfff9" strokeWidth={18} opacity={0.8} /><path d="M20 -388V-116M260 -388V-116" strokeWidth={9} stroke="#137a78" />
    <g transform="translate(140 -240)" strokeWidth={6}><path d="M0 -70C10 -40 46 -20 46 16A46 44 0 0 1 -46 16C-46 -20 -10 -40 0 -70Z" fill="#fff" /><path d="M-22 18Q0 40 22 18" fill="none" /></g>
    <path d="M-420 -116V-240Q-416 -270 -390 -286L-350 -350Q-338 -368 -312 -368H-190V-116Z" fill="url(#cream)" /><path d="M-376 -262L-334 -334H-220V-248H-376Z" fill="#bfeaff" /><path d="M-350 -262L-312 -326" stroke="#fff" strokeWidth={12} />
    <circle cx={-394} cy={-176} r={22} fill="#ffe07a" /><path d="M-430 -122H-190" stroke="#e4583f" strokeWidth={16} />
    {[-300, 60, 300].map((q) => <g key={q} transform={`translate(${q} -58) rotate(${roll})`}><circle r={62} fill="#2f3656" /><circle r={30} fill="#ffd977" /><path d="M-22 0H22M0 -22V22" strokeWidth={6} /></g>)}
  </g>
);
export const Mop: React.FC<{x: number; y: number; a?: number; s?: number; c?: string}> = ({x, y, a = 0, s = 1, c = '#35bfb4'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round"><path d="M0 -60V-460" strokeWidth={22} /><path d="M0 -60V-460" stroke="#f0bd7c" strokeWidth={11} /><rect x={-40} y={-84} width={80} height={34} rx={10} fill={c} />
    {[-3, -2, -1, 0, 1, 2, 3].map((k) => <path key={k} d={`M${k * 11} -52Q${k * 20} -26 ${k * 24} -2`} stroke={INK} strokeWidth={22} />)}{[-3, -2, -1, 0, 1, 2, 3].map((k) => <path key={k} d={`M${k * 11} -52Q${k * 20} -26 ${k * 24} -2`} stroke="#fffaf0" strokeWidth={13} />)}</g>
);
/** a young tree; 0,0 = its foot; about 420 high */
export const Tree: React.FC<{t: number; x: number; y: number; s?: number; grow?: number; seed?: number}> = ({t, x, y, s = 1, grow = 1, seed = 0}) => grow <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * grow}) rotate(${sn(t, 4, seed) * 1.4})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 0C-6 -90 6 -150 0 -230M0 -120Q36 -150 50 -190M0 -150Q-34 -180 -46 -214" stroke={INK} strokeWidth={30} fill="none" /><path d="M0 0C-6 -90 6 -150 0 -230M0 -120Q36 -150 50 -190M0 -150Q-34 -180 -46 -214" stroke="#a9713f" strokeWidth={18} fill="none" />
    {[[0, 0], [1, 1]].map(([m]) => [[-66, -250, 66], [62, -240, 64], [0, -310, 84], [0, -236, 60]].map(([a, b, r], i) => <circle key={m + ':' + i} cx={a} cy={b} r={r} fill={m ? ['#6cbf45', '#5bae3e', '#86d257', '#74c64b'][i] : INK} stroke={m ? 'none' : INK} strokeWidth={10} />))}
    <path d="M-40 -350Q-10 -376 28 -362M-104 -262Q-98 -290 -74 -298" stroke="#d4f59a" strokeWidth={10} fill="none" opacity={0.8} />
  </g>
);
export const Cloud: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#ffffff'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-170 40C-240 40 -240 -36 -168 -40C-160 -104 -70 -116 -40 -74C0 -130 110 -110 112 -42C190 -46 200 40 130 40Z" fill={c} stroke="#7fa3c9" strokeWidth={6} strokeLinejoin="round" /><path d="M-150 -20Q-140 -70 -90 -74" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" /></g>
);
/** letters baked into blue glazed tiles, set in the ground */
export const TileWord: React.FC<{t: number; a: number; x: number; y: number; s: number; children: string}> = ({t, a, x, y, s, children}) => {
  const L = [...children], w = s * 1.02;
  return (
    <g>{L.map((ch, i) => { const k = popIn(t, a + i * 0.045, 0.3); return k <= 0 ? null : (
      <g key={i} transform={`translate(${x + (i - (L.length - 1) / 2) * w} ${y}) scale(${k})`}><rect x={-w / 2 + 1.5} y={-s * 0.62 + s * 0.05} width={w - 3} height={s * 1.24} rx={s * 0.12} fill="#12406e" opacity={0.4} /><rect x={-w / 2 + 1.5} y={-s * 0.62} width={w - 3} height={s * 1.24} rx={s * 0.12} fill={i % 2 ? '#1769b8' : '#1f7bcc'} stroke="#fff6e2" strokeWidth={s * 0.055} /><path d={`M${-w * 0.34} ${-s * 0.5}h${w * 0.4}`} stroke="#bfe6ff" strokeWidth={s * 0.05} strokeLinecap="round" /><Txt x={0} y={s * 0.27} s={s * 0.88} c="#fffdf4">{ch}</Txt></g>
    ); })}</g>
  );
};
/** the enamel plate that rides on a float */
export const Plate: React.FC<{t: number; x: number; y: number; s?: number; k?: number; to?: number}> = ({t, x, y, s = 1, k = 1, to = 0}) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k}) rotate(${sn(t, 1.7) * 1})`} strokeLinejoin="round">
    {to !== 0 && <g><path d={`M0 0H${to}`} stroke={INK} strokeWidth={10} strokeLinecap="round" /><path d={`M0 0H${to}`} stroke="#fff" strokeWidth={4} /><circle cx={to} cy={0} r={14} fill="#ff8b2c" stroke={INK} strokeWidth={5} /></g>}
    <rect x={-168} y={-46} width={336} height={92} rx={22} fill="#fffdf6" stroke={INK} strokeWidth={6} /><rect x={-157} y={-35} width={314} height={70} rx={14} fill="none" stroke="#1769b8" strokeWidth={6} /><Txt x={0} y={17} s={50} c="#1769b8">water level</Txt>
  </g>
);
