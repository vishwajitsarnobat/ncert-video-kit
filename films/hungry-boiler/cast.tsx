// Sets, people and small helpers of this film. People and places are painted (pictures.json, measured in ART-NOTES.md).
import React from 'react';
import {Pic, back, cl, eio, hOf, pr, rnd, sc, sn, type Mood, type P, type View} from '@kit';
import {PaintedFace, type Head} from './faces';

export const INK = '#4a2a14', CREAM = '#fff8e4';
export const lin = (x: number) => x;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** 0 → 1 → 0 between two moments */
export const bump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));
/** a shake that dies down */
export const ring = (t: number, a: number, f = 26, d = 5) => (t < a ? 0 : Math.sin((t - a) * f) * Math.exp(-(t - a) * d));
export const useId = () => 'q' + React.useId().replace(/\W/g, '');

/* ---- colours, one <Paint/> in every scene ---- */
const V: React.FC<{id: string; c: string[]}> = ({id, c}) => (
  <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</linearGradient>
);
const G: React.FC<{id: string; c: string[]}> = ({id, c}) => (
  <radialGradient id={id} cx=".34" cy=".26" r=".95">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</radialGradient>
);
export const Paint: React.FC = () => (
  <defs>
    <G id="copper" c={['#ffd0a0', '#e8935a', '#c4683a', '#8f4326']} />
    <V id="copperV" c={['#f3ae78', '#d27a45', '#a9532d']} />
    <V id="brass" c={['#fff0ae', '#f0bf4c', '#b67a22']} />
    <G id="brassG" c={['#fff6c8', '#f4c552', '#b97d24']} />
    <V id="iron" c={['#8d8a99', '#5d5b6c', '#3e3c4d']} />
    <V id="hull" c={['#ffffff', '#fdf6e6', '#e6d9c4']} />
    <V id="red" c={['#ff8a6c', '#e4583f', '#b93a2c']} />
    <V id="wood" c={['#e2a964', '#c1803f', '#935826']} />
    <V id="walnut" c={['#a8623a', '#7d4024', '#562916']} />
    <V id="navy" c={['#4a6aa8', '#2d4a80', '#1d325c']} />
    <V id="sack" c={['#ecca92', '#d3a765', '#ad8044']} />
    <G id="coal" c={['#8c8799', '#5b566a', '#3a3547']} />
    <G id="leafA" c={['#cdf08c', '#86cc57', '#4c9a45']} />
    <G id="leafB" c={['#b4eaa0', '#5fbb6a', '#33855a']} />
    <G id="leafC" c={['#e4f294', '#b2d650', '#749f38']} />
    <V id="bark" c={['#c99467', '#9d683f', '#75482a']} />
    <V id="pink" c={['#ffb4c4', '#fa88a4', '#e2648a']} />
    <G id="white" c={['#ffffff', '#f3f7fb', '#cfdcea']} />
    <G id="wind" c={['#ffffff', '#d8f3ff', '#93d2f4']} />
    <V id="stone" c={['#fffaf0', '#f0e3cd', '#cfbca0']} />
    <V id="grass" c={['#c3e77b', '#8bc850', '#62a544']} />
    <G id="shell" c={['#ffd9a0', '#f59a62', '#c95c48']} />
    <G id="slug" c={['#f6efad', '#d8cf78', '#a9a04e']} />
    <G id="sunG" c={['#fffbe0', '#ffe27a', '#ffc13d']} />
    <V id="oil" c={['#5d5368', '#3f374c', '#2c2536']} />
    <V id="gas" c={['#a7e3ee', '#5cb9cf', '#35889f']} />
    <G id="fire" c={['#fff3a6', '#ffb43a', '#f0662c']} />
    <V id="plastic" c={['#ff9fb0', '#f0567a', '#c93661']} />
  </defs>
);

/* ---- places ---- */
export const pin = (v: View) => {
  const z = Math.max(1.02, v.z);
  return {z, cx: 960 + cl(v.cx - 960, -(1050 - 960 / z), 1050 - 960 / z), cy: 540 + cl(v.cy - 540, -(588 - 540 / z), 588 - 540 / z)};
};
/** a painted place with the action pinned to it, so feet and floors never slide apart. blur 0..1 = the soft copy; behind = drawn between painting and action, unpinned from nothing */
export const Set: React.FC<{id: string; v: View; blur?: number; children?: any; gold?: number}> = ({id, v, blur = 0, children, gold = 0}) => {
  const f = pin(v);
  return (
    <g transform={`translate(960 540) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>
      {blur < 1 && <Pic id={id} x={-96} y={-54} w={2112} />}
      {blur > 0 && <Pic id={id + '_blur'} x={-96} y={-54} w={2112} op={blur} />}
      {gold > 0 && <rect x={-96} y={-54} width={2112} height={1188} fill="#ffbe5c" opacity={0.62 * gold} style={{mixBlendMode: 'multiply'}} />}
      {gold > 0 && <rect x={-96} y={-54} width={2112} height={1188} fill="#ffd894" opacity={0.3 * gold} />}
      {children}
    </g>
  );
};
/** where a point of a <Set> is on the screen */
export const spot = (v: View, x: number, y: number): P => {
  const f = pin(v);
  return [960 + (x - f.cx) * f.z, 540 + (y - f.cy) * f.z];
};
/** a round window that opens on another place */
export const Iris: React.FC<{x: number; y: number; p: number; c?: string; children: any}> = ({x, y, p, c = '#ffffff', children}) => {
  const id = useId();
  return p <= 0 ? null : p >= 1 ? <g>{children}</g> : (
    <g>
      <clipPath id={id}><circle cx={x} cy={y} r={p * 2150} /></clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={p * 2150} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 8} />
    </g>
  );
};
/** a puffy outline of n bumps */
export const fluff = (r: number, n: number, t = 0, seed = 0, deep = 0.24, sx = 1, sy = 1) => {
  const pt = (i: number, k: number) => {
    const g = (i / n) * Math.PI * 2 - Math.PI / 2, q = r * k * (1 + sn(t, 2.3, rnd((Math.floor(i) % n) + seed)) * 0.018);
    return `${(Math.cos(g) * q * sx).toFixed(1)} ${(Math.sin(g) * q * sy).toFixed(1)}`;
  };
  let d = 'M' + pt(0, 1);
  for (let i = 0; i < n; i++) d += `Q${pt(i + 0.5, 1 + deep + 0.1 * rnd(i + seed))} ${pt((i + 1) % n, 1)}`;
  return d + 'Z';
};

/* ---- people. Measured on the pictures, see ART-NOTES.md ---- */
const CAP = '#cd8558';
export const HEADS: Record<string, Head> = {
  hathold: {x: 330, y: 196, r: 66, nose: 32, lips: 53, skin: CAP, build: 'captain'},
  watch: {x: 266, y: 194, r: 66, nose: 32, lips: 53, turn: 28, tilt: 6, skin: CAP, build: 'captain'},
  blush: {x: 203, y: 160, r: 64, nose: 32, lips: 54, skin: CAP, build: 'captain'},
  point: {x: 223, y: 202, r: 63, nose: 31, lips: 52, turn: 28, tilt: 0, skin: CAP, build: 'captain'},
  captlaugh: {x: 242, y: 147, r: 64, nose: 31, lips: 52, turn: 28, tilt: 0, skin: CAP, build: 'captain'},
  label: {x: 229, y: 153, r: 64, nose: 31, lips: 52, turn: 28, tilt: 3, skin: CAP, build: 'woman'},
  worry: {x: 274, y: 165, r: 65, nose: 32, lips: 53, turn: -28, tilt: -3, skin: CAP, build: 'woman'},
  lean: {x: 465, y: 165, r: 64, nose: 31, lips: 52, turn: 28, tilt: 4, skin: CAP, build: 'woman'},
  cheer: {x: 406, y: 205, r: 66, nose: 32, lips: 53, skin: CAP, build: 'woman'},
};
const GUESTS: Head[] = [
  {x: 342, y: 155, r: 62, nose: 32, lips: 58, skin: '#c47e52', build: 'elder'},
  {x: 609, y: 206, r: 63, nose: 31, lips: 52, skin: '#c98358', build: 'woman'},
  {x: 924, y: 200, r: 72, nose: 36, lips: 58, turn: -12, skin: '#c47f53', build: 'man'},
];
/** the middle point between the shoes, in the picture's own pixels */
const FEET: Record<string, P> = {
  hathold: [326, 1322], watch: [245, 1312], blush: [199, 1232], point: [211, 1318], captlaugh: [257, 1262], label: [203, 1235],
  worry: [306, 1245], lean: [266, 1190], cheer: [392, 1262], guests: [662, 1245],
};
export type Who = keyof typeof FEET;
const TALL = 1310; // the captain with her hat, in picture pixels: one scale for everybody
const skew = (lean: number) => Math.tan((lean * Math.PI) / 180);
/** x,y = between the feet; gh = how tall the captain (with hat) stands there, so everybody keeps their size. Nobody travels: they lean (feet stay put) and dip */
export const Kid: React.FC<{t: number; id: Who; x: number; y: number; gh: number; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; lean?: number; dip?: number; seed?: number; flip?: boolean; hat?: boolean; shadow?: boolean; moods?: Mood[]; a?: number}> = ({
  t, id, x, y, gh, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0, lean = 0, dip = 0, seed = 0.5, flip, hat, shadow = true, moods, a = 0,
}) => {
  const W = 1 / sc(id, 1), k = gh / TALL, [fx, fy] = FEET[id], h = HEADS[id], p = pr(t, since, since + 0.22, eio);
  return (
    <g transform={`translate(${x} ${y})`}>
      {shadow && <ellipse cx={(id === 'guests' ? 60 : 10) * k * 1.4} cy={4 * k} rx={(id === 'guests' ? 560 : 230) * k} ry={(id === 'guests' ? 44 : 34) * k} fill="#5b4a6b" opacity={0.26} />}
      <g transform={`rotate(${a}) scale(${flip ? -1 : 1} 1) skewX(${-lean}) scale(${k * (1 + dip * 0.3)} ${k * (1 - dip) * (1 + sn(t, 2.8, seed) * 0.003)}) translate(${-fx} ${-fy})`}>
        <Pic id={id} x={0} y={0} w={W} />
        {id === 'guests' ? GUESTS.map((g, i) => <PaintedFace key={i} t={t} head={g} mood={(moods || [])[i] || mood} was={(moods || [])[i] || was} p={p} lx={lx} ly={ly} seed={seed + i * 0.31} />)
          : <PaintedFace t={t} head={h} mood={mood} was={was} p={p} lx={flip ? -lx : lx} ly={ly} seed={seed} />}
        {hat && h && <Pic id="hat" x={h.x - 125} y={h.y - 182} w={250} />}
      </g>
    </g>
  );
};
/** where a pixel of a person's picture is on the set */
export const at = (id: Who, x: number, y: number, gh: number, px: number, py: number, lean = 0, dip = 0, flip = false): P => {
  const k = gh / TALL, [fx, fy] = FEET[id], up = (fy - py) * k * (1 - dip), q = (px - fx) * k * (1 + dip * 0.3) + up * skew(lean);
  return [x + (flip ? -q : q), y - up];
};
/** the captain's hat alone. x,y = the middle of its lower edge, w = width */
export const Hat: React.FC<{x: number; y: number; w: number; a?: number}> = ({x, y, w, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}><Pic id="hat" x={-w / 2} y={-hOf('hat', w)} w={w} /></g>
);
/** a soft burst of dust or light where something lands */
export const Puff: React.FC<{t: number; a: number; x: number; y: number; s?: number; c?: string; n?: number; d?: number}> = ({t, a, x, y, s = 1, c = '#fff6e0', n = 9, d = 0.7}) => {
  const p = (t - a) / d;
  if (p <= 0 || p >= 1) return null;
  const q = 1 - (1 - p) ** 3;
  return <g>{[...Array(n)].map((_, i) => { const g = (i / n) * 6.283 + rnd(i) * 0.5; return <circle key={i} cx={x + Math.cos(g) * 120 * s * q} cy={y + Math.sin(g) * 62 * s * q - 20 * s * q} r={(26 + 16 * rnd(i * 3)) * s * (1 - p * 0.75)} fill={c} opacity={0.85 * (1 - p)} />; })}</g>;
};
/** short lines that fly off something that was hit, or a bell that rings */
export const Zing: React.FC<{t: number; a: number; x: number; y: number; r?: number; n?: number; c?: string; d?: number; from?: number; to?: number}> = ({t, a, x, y, r = 120, n = 10, c = '#ffc93c', d = 0.45, from = 0, to = 6.283}) => {
  const p = (t - a) / d;
  if (p <= 0 || p >= 1) return null;
  return <g strokeLinecap="round">{[INK, c].map((q, k) => <g key={k} stroke={q} strokeWidth={k ? 8 : 15}>{[...Array(n)].map((_, i) => { const g = from + ((i + 0.5) / n) * (to - from), r0 = r * (0.75 + p * 0.5), r1 = r0 + r * 0.42 * (1 - p); return <path key={i} d={`M${x + Math.cos(g) * r0} ${y + Math.sin(g) * r0}L${x + Math.cos(g) * r1} ${y + Math.sin(g) * r1}`} />; })}</g>)}</g>;
};
export const Note: React.FC<{x: number; y: number; s?: number; a?: number; c?: string; two?: boolean; o?: number}> = ({x, y, s = 1, a = 0, c = '#3a7fc4', two, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o} strokeLinejoin="round" strokeLinecap="round">
    {[[INK, 9], [c, 0]].map(([q, w], i) => (
      <g key={i} fill={q as string} stroke={q as string} strokeWidth={w as number}>
        <ellipse cx={-14} cy={22} rx={15} ry={11} transform="rotate(-20 -14 22)" /><rect x={-4} y={-40} width={6} height={62} />
        {two ? <><ellipse cx={34} cy={12} rx={15} ry={11} transform="rotate(-20 34 12)" /><rect x={44} y={-50} width={6} height={62} /><path d="M-4 -40L50 -52V-36L-4 -24Z" /></> : <path d="M-4 -40Q22 -30 20 -4Q16 -20 -4 -22Z" />}
      </g>
    ))}
  </g>
);
