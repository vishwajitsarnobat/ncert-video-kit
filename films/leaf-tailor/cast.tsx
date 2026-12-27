// The cast, props and sets of this film. People and places are painted (pictures.json). The sewn leaf, the plant, the ladder and
// every animal are drawn here, in the paintings' own manner: brown outline, light from the upper left, crisp shade.
import React from 'react';
import {PaintedFace, type Head} from './faces';
import {Glow, Pic, back, blink, cl, eio, hOf, mix, pr, rnd, sc, sn, type Mood, type P, type View} from '@kit';
import {K, Txt, fontFamily} from './text';

export const INK = '#43291c', NAVY = '#17324d', LEAFINK = '#2f5226';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
/** 0 before a, up in the middle, 0 after b */
export const bump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));

/* ==== MEASURED on the painted pictures. Measure again if the sheets are ever bought again. ==== */
export const HEADS: Record<string, Head> = {
  stand: {x: 276, y: 186, r: 90, nose: 43, lips: 71, skin: '#cf8855', build: 'child'},
  look: {x: 411, y: 192, r: 87, nose: 43, lips: 70, turn: 29, tilt: 7, skin: '#cc8957', build: 'child'},
  snip: {x: 290, y: 188, r: 87, nose: 43, lips: 70, turn: 29, skin: '#cc8756', build: 'child'},
  ask: {x: 292, y: 183, r: 87, nose: 43, lips: 71, turn: 29, tilt: 3, skin: '#cb8656', build: 'child'},
  shock: {x: 402, y: 188, r: 87, nose: 43, lips: 70, turn: -29, skin: '#cd8a58', build: 'child'},
  peep: {x: 132, y: 186, r: 85, nose: 42, lips: 70, turn: -29, tilt: -3, skin: '#d08b59', build: 'child'},
  clap: {x: 219, y: 186, r: 87, nose: 43, lips: 70, turn: -29, skin: '#cf8a56', build: 'child'},
  mother: {x: 236, y: 166, r: 77, nose: 41, lips: 68, turn: 26, skin: '#d39165', build: 'woman'},
  motherclap: {x: 210, y: 166, r: 79, nose: 41, lips: 68, skin: '#d29366', build: 'woman'},
  guestman: {x: 329, y: 156, r: 76, nose: 40, lips: 77, turn: 26, skin: '#cb8c5f', build: 'man'},
  guestlady: {x: 517, y: 165, r: 75, nose: 39, lips: 66, turn: -24, skin: '#d69469', build: 'woman'},
  guestaunt: {x: 430, y: 165, r: 76, nose: 40, lips: 67, turn: -25, skin: '#d99a6d', build: 'woman'},
};
const GIRL = 0.85, SEAT = 0.82; // the sheet drew everybody equally tall: Tara is eight, and the guests are sitting
const SIZE = {stand: GIRL, look: GIRL, snip: GIRL, ask: GIRL, shock: GIRL, peep: GIRL, clap: GIRL, mother: 1, motherclap: 1, guestman: SEAT, guestlady: SEAT, guestaunt: SEAT};
/** the pixel between the feet */
const FOOT: Partial<Record<keyof typeof SIZE, number>> = {stand: 270, look: 200, snip: 275, ask: 190, shock: 420, peep: 220, clap: 185};
export const TIPS: P = [872, 118]; // between the blades of the painted scissors
/* ============================================================================================== */
export type Id = keyof typeof SIZE;
const RULER = hOf('mother', 1 / sc('mother', 1));
/** x,y = between the feet; gh = how tall her mother would stand there, so everybody keeps their size.
 *  Nobody walks: they act with lean and dip. was, since = the mood before and when it changes */
export const Kid: React.FC<{t: number; id: Id; x: number; y: number; gh: number; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; lean?: number; dip?: number; seed?: number; flip?: boolean}> = ({t, id, x, y, gh, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0, lean = 0, dip = 0, seed = 0.5, flip}) => {
  const W = 1 / sc(id, 1), H = hOf(id, W), k = (gh / RULER) * SIZE[id], f = flip ? -1 : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${f} 1) skewX(${-lean}) scale(${k * (1 + dip * 0.3)} ${k * (1 - dip) * (1 + sn(t, 2.8, seed) * 0.003)}) translate(${-(FOOT[id] ?? W / 2)} ${-H})`}>
      <Pic id={id} x={0} y={0} w={W} />
      <PaintedFace t={t} head={HEADS[id]} mood={mood} was={was} p={pr(t, since, since + 0.22, eio)} lx={lx * f} ly={ly} seed={seed} />
    </g>
  );
};
/** where a pixel of a person's picture lands */
export const at = (id: Id, x: number, y: number, gh: number, [px, py]: P, flip = false): P => {
  const W = 1 / sc(id, 1), k = (gh / RULER) * SIZE[id];
  return [x + (px - (FOOT[id] ?? W / 2)) * k * (flip ? -1 : 1), y - (hOf(id, W) - py) * k];
};

/* ---- colours; one <Paint/> in the film's every scene ---- */
const G2: React.FC<{id: string; c: string[]}> = ({id, c}) => (
  <radialGradient id={id} cx=".34" cy=".24" r=".95">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</radialGradient>
);
const V2: React.FC<{id: string; c: string[]; h?: boolean}> = ({id, c, h}) => (
  <linearGradient id={id} x1="0" x2={h ? 1 : 0} y1="0" y2={h ? 0 : 1}>{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</linearGradient>
);
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="beam" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fff6c0" stopOpacity=".2" /><stop offset=".5" stopColor="#fff6c0" stopOpacity=".42" /><stop offset="1" stopColor="#fff6c0" stopOpacity="0" /></linearGradient>
    <V2 id="lfA" h c={['#5f9440', '#94bb55', '#4d8039']} />
    <V2 id="lfB" h c={['#477a38', '#6b9c45', '#3a6a33']} />
    <V2 id="lfC" h c={['#7baa48', '#b4d06c', '#648f3e']} />
    <V2 id="pocketL" h c={['#6fae42', '#b2da64', '#86bd4b']} />
    <V2 id="pocketR" h c={['#548f3a', '#6da843', '#417a33']} />
    <V2 id="hood" c={['#8cc24e', '#a9d35d', '#6ca842']} />
    <V2 id="inner" c={['#4c8a3a', '#2f6230']} />
    <V2 id="wood" c={['#d9a566', '#b87b3f', '#8d5729']} />
    <V2 id="brass" c={['#fff0b0', '#e6b54a', '#a4701f']} />
    <V2 id="steel" c={['#ffffff', '#cfdae2', '#8b9eac']} />
    <V2 id="coral" c={['#f79a86', '#e8695a', '#bd443b']} />
    <V2 id="marble" c={['#ffffff', '#f3ebe2', '#d5c8bd']} />
    <G2 id="olive" c={['#b3bd5c', '#8b9a3f', '#66762d']} />
    <G2 id="cream" c={['#fffdf4', '#f8eed8', '#dccba8']} />
    <G2 id="rust" c={['#e98b4c', '#c9602c', '#984019']} />
    <G2 id="gloss" c={['#a58bff', '#5a3fc0', '#2b2272', '#1c1748']} />
    <G2 id="fur" c={['#cbab80', '#a5835a', '#7a5c3c']} />
    <G2 id="owl" c={['#b48b63', '#8f6848', '#694830']} />
    <G2 id="down" c={['#f3e3c8', '#d5bb94', '#ac8d66']} />
    <G2 id="mantle" c={['#eaa650', '#c27a35', '#8e4f22']} />
    <G2 id="wing" c={['#75594e', '#523c37', '#382827']} />
    <G2 id="gold" c={['#ffdf93', '#efb44f', '#c98429']} />
    <G2 id="grub" c={['#fff29a', '#f3cf3f', '#d59a22']} />
    <G2 id="grub2" c={['#ffb48f', '#ee7a55', '#c04f36']} />
    <G2 id="fluffy" c={['#ffffff', '#fbf4e2', '#e2d3b4']} />
    <G2 id="chick" c={['#f6e6bb', '#dcc184', '#ab8a50']} />
    <G2 id="petal" c={['#ffb3a4', '#f4796d', '#d64f50']} />
    <G2 id="pastry" c={['#ffdf9a', '#eeb050', '#c67d2b']} />
  </defs>
);
/** several shapes as one body: outline first, then the fills, so no lines run through it */
const Solid: React.FC<{d: [string, string][]; w?: number; ink?: string}> = ({d, w = 9, ink = INK}) => (
  <g strokeLinejoin="round">
    {d.map(([p], i) => <path key={i} d={p} stroke={ink} strokeWidth={w} fill={ink} />)}
    {d.map(([p, f], i) => <path key={i} d={p} fill={f} />)}
  </g>
);
const ball = (x: number, y: number, rx: number, ry = rx) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0Z`;

/* ---- places ---- */
const pin = (v: View) => {
  const z = Math.max(1.02, v.z);
  return {z, cx: 960 + cl(v.cx - 960, -(1050 - 960 / z), 1050 - 960 / z), cy: 540 + cl(v.cy - 540, -(588 - 540 / z), 588 - 540 / z)};
};
/** a painted place with the action pinned to it. Close up, the painting goes softly out of focus like a real lens */
export const Set: React.FC<{id: string; v: View; blur?: number; r?: number; children?: any}> = ({id, v, blur, r = 0, children}) => {
  const f = pin(v), b = blur ?? cl((f.z - 1.45) / 0.7);
  return (
    <g transform={`translate(960 540) rotate(${r}) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>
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

/* ---- leaves ---- */
const LEAF = 'M0 0C-62 28 -84 96 -58 158C-42 196 -14 218 4 238C18 214 46 192 60 152C82 92 62 28 0 0Z';
/** an ordinary leaf, hanging from 0,0; 238 long */
export const Leaf: React.FC<{x: number; y: number; a?: number; s?: number; c?: 'lfA' | 'lfB' | 'lfC'; w?: number}> = ({x, y, a = 0, s = 1, c = 'lfA', w = 7}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinecap="round" strokeLinejoin="round">
    <path d="M0 -26Q-4 -10 0 4" stroke="#5b7a34" strokeWidth={9} fill="none" />
    <path d={LEAF} fill={`url(#${c})`} stroke={LEAFINK} strokeWidth={w} />
    <path d="M2 6C62 34 78 92 58 150C46 188 20 208 5 232Q12 120 2 6Z" fill="#2f6a2c" opacity={0.24} />
    <path d="M0 4Q10 120 4 226" stroke="#dcee9d" strokeWidth={5} fill="none" opacity={0.9} />
    <path d="M4 50Q-28 54 -48 74M6 92Q-30 98 -60 124M8 134Q-20 142 -44 168M4 44Q34 48 52 66M8 86Q36 92 62 114M8 130Q30 138 48 160" stroke="#dcee9d" strokeWidth={2.6} fill="none" opacity={0.6} />
  </g>
);
/** a curve through the sewn side of the leaf: 0 at the top, 1 at the tip */
export const seam = (q: number): P => {
  const b = (a: number, c: number, d: number, e: number) => (1 - q) ** 3 * a + 3 * q * (1 - q) ** 2 * c + 3 * q * q * (1 - q) * d + q ** 3 * e;
  return [b(70, 88, 70, 16), b(-128, -20, 112, 222)];
};
/** one stitch: a hole on each side, a thread of plant fluff, and fluffy ends that hold it. No knots. p = how far it is pulled through */
export const Stitch: React.FC<{x: number; y: number; a?: number; s?: number; p?: number; seed?: number}> = ({x, y, a = 0, s = 1, p = 1, seed = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinecap="round" fill="none">
    {[-1, 1].map((d) => <ellipse key={d} cx={d * 25} cy={0} rx={6.5} ry={5.5} fill="#23481f" stroke="#cfe88f" strokeWidth={2} />)}
    <path d={`M-25 0Q0 -9 ${mix(-25, 25, p)} 0`} stroke="#7d6238" strokeWidth={13} opacity={0.55} transform="translate(0 3)" />
    <path d={`M-25 0Q0 -9 ${mix(-25, 25, p)} 0`} stroke="#fff8e6" strokeWidth={10} />
    {p > 0.95 && [-14, -4, 6, 16].map((q) => <path key={q} d={`M${q - 3} ${-7 + Math.abs(q) * 0.12}l6 6`} stroke="#d5bf92" strokeWidth={2} />)}
    {[-1, 1].map((d) => (d > 0 && p < 0.95 ? null : (
      <g key={d} transform={`translate(${d * 27} 0)`}>
        {[...Array(7)].map((_, i) => {
          const g = (i / 6 - 0.5) * 2.5, r = 12 + rnd(i + seed * 7) * 9;
          return <path key={i} d={`M0 0Q${d * r * 0.5 * Math.cos(g)} ${r * 0.8 * Math.sin(g)} ${d * r * Math.cos(g)} ${r * Math.sin(g) + 2}`} stroke={i % 2 ? '#ffffff' : '#f3e6c6'} strokeWidth={3.4} />;
        })}
        <circle r={6} fill="#fffaf0" />
      </g>
    )))}
  </g>
);
export const NST = 8;
/** THE leaf: alive, still on its stalk, its two edges sewn together into a pocket. 0,0 = its middle; about 560 high.
 *  open = the top lifts and the inside can be seen; chicks = how far the three heads come up; n = how many stitches are sewn */
export const Sewn: React.FC<{t: number; x: number; y: number; s?: number; a?: number; open?: number; chicks?: number; gape?: number; asleep?: boolean; n?: number; yawn?: number}> = ({t, x, y, s = 1, a = 0, open = 0, chicks = 0, gape = 1, asleep, n = NST, yawn = 0}) => {
  const id = React.useId().replace(/\W/g, ''), m = (p: number, q: number) => mix(p, q, open).toFixed(1);
  const seamD = 'M70 -128C88 -20 70 112 16 222';
  // the front: closed it reaches the stalk like any leaf; open, its upper edge has bent down and out
  const rim = `C${m(-158, -112)} ${m(-216, -100)} ${m(-66, -56)} ${m(-262, -88)} 0 ${m(-288, -86)}C${m(66, 56)} ${m(-262, -88)} ${m(158, 112)} ${m(-216, -100)} 144 -132`,
    front = `M-144 -132${rim}C138 0 92 132 26 258Q20 272 8 260C-86 142 -136 10 -144 -132Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a} 0 -310)`} strokeLinecap="round" strokeLinejoin="round">
      <path d="M0 -326Q-6 -300 0 -272" stroke={LEAFINK} strokeWidth={20} fill="none" />
      <path d="M-144 -128C-158 -216 -66 -262 0 -288C66 -262 158 -216 144 -128C110 -60 -110 -60 -144 -128Z" fill="url(#inner)" stroke={LEAFINK} strokeWidth={8} />
      <path d="M0 -280V-100M0 -244Q-60 -226 -100 -176M0 -244Q60 -226 100 -176M0 -200Q-60 -186 -90 -140M0 -200Q60 -186 90 -140" stroke="#93bd5c" strokeWidth={4.5} fill="none" opacity={0.75} />
      {open > 0.05 && (
        <g>
          <path d={fluff(100, 17, 0, 3, 0.16, 1.2, 0.42)} transform="translate(0 -112)" fill="url(#fluffy)" stroke="#a98f62" strokeWidth={4} />
          {chicks > 0 && [[-72, -98, 0.66, -9], [72, -98, 0.66, 9], [0, -92, 0.76, 0]].map(([cx, cy, k, r], i) => (
            <Chick key={i} t={t + i * 0.37} x={cx} y={mix(cy + 90, cy, chicks)} s={k} a={r} gape={asleep ? (i === 2 ? yawn : 0) : gape * (0.86 + 0.14 * Math.sin(t * 11 + i * 2))} asleep={asleep} />
          ))}
        </g>
      )}
      <path d={front} fill="url(#pocketR)" stroke={LEAFINK} strokeWidth={8} />
      <clipPath id={'pk' + id}><path d={front} /></clipPath>
      <g clipPath={`url(#pk${id})`}>
        <path d="M100 -240C116 -20 92 118 30 246L60 250C140 118 170 -20 160 -270Z" fill="#a4cd5f" opacity={0.35} />
        <path d="M96 -96Q122 -92 146 -76M96 -30Q118 -24 142 -4M84 40Q102 48 120 66" stroke="#cfe58e" strokeWidth={4} fill="none" opacity={0.55} />
        <path d="M44 -300Q58 -190 70 -128C88 -20 70 112 16 222L-20 280L-190 100L-190 -300Z" fill="#234f22" opacity={0.42} transform="translate(12 5)" />
        <path d="M44 -300Q58 -190 70 -128C88 -20 70 112 16 222Q14 262 6 280L-190 100L-190 -300Z" fill="url(#pocketL)" stroke={LEAFINK} strokeWidth={6} />
        <path d="M0 -290C-34 -170 -56 -40 8 250" stroke="#e2f2a6" strokeWidth={9} fill="none" />
        <path d="M-18 -220Q-76 -206 -124 -160M-30 -150Q-84 -142 -136 -100M-36 -84Q-86 -76 -132 -40M-36 -16Q-80 -4 -118 34M-28 50Q-62 66 -90 100M-14 116Q-40 130 -56 156M-16 -220Q16 -214 48 -196M-28 -150Q14 -146 58 -124M-34 -84Q14 -82 62 -54M-34 -16Q10 -12 58 18M-26 50Q8 54 46 84M-12 116Q8 122 28 144" stroke="#e2f2a6" strokeWidth={4} fill="none" opacity={0.6} />
        <path d="M-128 -150C-134 -40 -100 60 -54 130C-88 40 -102 -50 -92 -190Z" fill="#f1fbc0" opacity={0.45} />
        {/* the edge that has bent outwards shows its pale side */}
        {open > 0.1 && <path d={`M-144 -132${rim}`} stroke="#d9ee97" strokeWidth={30 * open} fill="none" />}
      </g>
      {open > 0.1 && <path d={`M-144 -132${rim}`} stroke={LEAFINK} strokeWidth={8} fill="none" />}
      <path d="M0 -326Q-6 -300 0 -272" stroke="#8fae52" strokeWidth={12} fill="none" />
      {[...Array(NST)].map((_, i) => {
        const [sx, sy] = seam(0.1 + (i / (NST - 1)) * 0.8), k = cl(n - i);
        return k <= 0 ? null : <Stitch key={i} x={sx} y={sy} a={[-7, 5, -3, 8, -6, 4, 10, -4][i] + i * 2.2} s={mix(1.04, 0.72, i / (NST - 1))} p={k} seed={i + 1} />;
      })}
    </g>
  );
};
export const fluff = (r: number, n: number, t = 0, seed = 0, deep = 0.24, sx = 1, sy = 1) => {
  const pt = (i: number, k: number) => {
    const g = (i / n) * Math.PI * 2 - Math.PI / 2, q = r * k * (1 + sn(t, 2.3, rnd((Math.floor(i) % n) + seed)) * 0.018);
    return `${(Math.cos(g) * q * sx).toFixed(1)} ${(Math.sin(g) * q * sy).toFixed(1)}`;
  };
  let d = 'M' + pt(0, 1);
  for (let i = 0; i < n; i++) d += `Q${pt(i + 0.5, 1 + deep + 0.1 * rnd(i + seed))} ${pt((i + 1) % n, 1)}`;
  return d + 'Z';
};

/* ---- the plant, in the middle of the garden ---- */
export const PX = 1010, PY = 968; // where it grows
export const SX = 838, SY = 420, SS = 0.36; // the sewn leaf hangs here
const STEMS = ['M0 0C-10 -120 -26 -260 -6 -420C4 -500 24 -560 30 -640', 'M-2 -60C-40 -220 -60 -360 -96 -520C-116 -604 -150 -664 -172 -668', 'M4 -80C50 -200 80 -300 130 -420C150 -470 166 -510 196 -540', 'M-122 -606C-160 -650 -214 -664 -286 -654'];
const LV: [number, number, number, number, number][] = [
  // x, y, angle, size, colour: back to front
  [30, -640, 176, 0.62, 1], [-6, -590, 120, 0.6, 1], [60, -560, -128, 0.62, 1], [196, -540, -150, 0.62, 1], [150, -470, -60, 0.64, 1], [-70, -470, 130, 0.52, 1], [-30, -330, 100, 0.6, 1], [40, -200, -98, 0.6, 1], [100, -350, 150, 0.56, 1], [-20, -160, 96, 0.56, 1],
  [28, -650, 214, 0.6, 0], [34, -630, 150, 0.55, 2], [-110, -590, 150, 0.46, 0], [10, -520, 64, 0.62, 0], [24, -520, -70, 0.62, 2], [190, -535, 196, 0.56, 0], [196, -535, -104, 0.66, 2], [120, -410, 40, 0.6, 0], [130, -400, -74, 0.66, 0], [-10, -420, 74, 0.6, 2], [0, -400, -48, 0.6, 0], [70, -290, -62, 0.66, 2], [64, -270, 30, 0.6, 0], [-40, -250, 66, 0.64, 0], [-12, -240, -40, 0.62, 0], [34, -160, -58, 0.66, 0], [-14, -120, 62, 0.62, 2], [6, -90, -40, 0.6, 2], [4, -70, 34, 0.56, 0],
];
export const Plant: React.FC<{t: number; sewn?: Omit<React.ComponentProps<typeof Sewn>, 't' | 'x' | 'y'> | null; sway?: number}> = ({t, sewn, sway = 1}) => (
  <g>
    <ellipse cx={PX + 26} cy={PY + 34} rx={260} ry={26} fill="#7d6f8f" opacity={0.24} />
    <g strokeLinejoin="round">
      <path d={`M${PX - 206} ${PY}V${PY + 24}Q${PX - 200} ${PY + 58} ${PX} ${PY + 60}Q${PX + 200} ${PY + 58} ${PX + 206} ${PY + 24}V${PY}Z`} fill="url(#marble)" stroke={INK} strokeWidth={3} />
      <ellipse cx={PX} cy={PY} rx={206} ry={30} fill="#ffffff" stroke={INK} strokeWidth={3} />
      <ellipse cx={PX} cy={PY} rx={180} ry={21} fill="#8a5a38" stroke={INK} strokeWidth={2.5} />
      <path d={`M${PX - 206} ${PY + 15}Q${PX - 190} ${PY + 46} ${PX} ${PY + 47}Q${PX + 190} ${PY + 46} ${PX + 206} ${PY + 15}`} stroke="#e0ad48" strokeWidth={5} fill="none" />
      {[-150, -110, -64, 60, 104, 146].map((q, i) => (
        <g key={q} transform={`translate(${PX + q} ${PY - 6 + (i % 2) * 7})`}>
          {[...Array(6)].map((_, k) => <circle key={k} cx={Math.cos(k * 1.05) * 9} cy={Math.sin(k * 1.05) * 7 - 7} r={6.5} fill={i % 2 ? '#ffb431' : '#fff7ea'} stroke={i % 2 ? '#c9761b' : '#b9a68d'} strokeWidth={1.4} />)}
          <circle cy={-7} r={5} fill={i % 2 ? '#e8892a' : '#ffd25a'} />
        </g>
      ))}
    </g>
    <g transform={`translate(${PX} ${PY}) rotate(${sn(t, 5.2) * 0.35 * sway})`}>
      {STEMS.map((d, i) => (
        <g key={i} fill="none" strokeLinecap="round">
          <path d={d} stroke={INK} strokeWidth={i ? 15 : 20} />
          <path d={d} stroke="#8a6a3c" strokeWidth={i ? 10 : 15} />
          <path d={d} stroke="#c09a5c" strokeWidth={i ? 3 : 5} transform="translate(-2 0)" />
        </g>
      ))}
      {LV.map(([x, y, a, s, c], i) => <Leaf key={i} x={x} y={y} a={a + sn(t, 3.4 + rnd(i), rnd(i * 3)) * 2.4 * sway} s={s} c={(['lfA', 'lfB', 'lfC'] as const)[c]} w={5.5} />)}
      {sewn !== null && <Sewn t={t} x={SX - PX} y={SY - PY} s={SS} {...sewn} a={(sewn?.a || 0) + sn(t, 3.7) * 1.3 * sway} />}
    </g>
  </g>
);

/* ---- the rolling ladder ---- */
export const FLOOR = 1002, STEP = 772; // the rail, and where her feet are
export const Rail: React.FC<{x0?: number; x1?: number}> = ({x0 = -60, x1 = 770}) => (
  <g>
    <path d={`M${x0} ${FLOOR + 9}H${x1}`} stroke="#7d6f8f" strokeWidth={12} opacity={0.2} />
    <path d={`M${x0} ${FLOOR + 3}H${x1}`} stroke={INK} strokeWidth={12} strokeLinecap="round" />
    <path d={`M${x0} ${FLOOR + 3}H${x1}`} stroke="#e6b54a" strokeWidth={7} strokeLinecap="round" />
    <circle cx={x1} cy={FLOOR + 1} r={11} fill="url(#brass)" stroke={INK} strokeWidth={3} />
  </g>
);
/** x = the middle of the platform. The wheels turn exactly as far as it rolls. back = the part behind her, front = the part before her */
export const Ladder: React.FC<{x: number; part: 'back' | 'front'; y?: number}> = ({x, part, y = 0}) => {
  const H = FLOOR - STEP;
  return (
    <g transform={`translate(${x} ${STEP + y})`} strokeLinejoin="round" strokeLinecap="round">
      {part === 'back' ? (
        <g>
          {[-1, 1].map((d) => (
            <g key={d}>
              <path d={`M${d * 92} 4V-176`} stroke={INK} strokeWidth={13} />
              <path d={`M${d * 92} 4V-176`} stroke="#e6b54a" strokeWidth={7.5} />
              <circle cx={d * 92} cy={-182} r={10} fill="url(#brass)" stroke={INK} strokeWidth={3} />
            </g>
          ))}
          <path d="M-92 -160H92" stroke={INK} strokeWidth={12} />
          <path d="M-92 -161H92" stroke="#e6b54a" strokeWidth={7} />
        </g>
      ) : (
        <g>
          {[-1, 1].map((d) => (
            <g key={d}>
              <path d={`M${d * 84} 10L${d * 104} ${H - 18}`} stroke={INK} strokeWidth={24} />
              <path d={`M${d * 84} 10L${d * 104} ${H - 18}`} stroke="#c08446" strokeWidth={18} />
              <path d={`M${d * 84 - 4} 14L${d * 104 - 4} ${H - 24}`} stroke="#e6b87a" strokeWidth={4} />
              <g transform={`translate(${d * 104} ${H - 14}) rotate(${(x / 15) * 57.3})`}>
                <circle r={15} fill="url(#brass)" stroke={INK} strokeWidth={3.5} />
                <path d="M-9 0H9M0 -9V9" stroke={INK} strokeWidth={3} />
              </g>
            </g>
          ))}
          {[62, 116, 170].map((q) => (
            <g key={q}>
              <rect x={-90 - q * 0.08} y={q - 7} width={180 + q * 0.16} height={15} rx={5} fill="url(#wood)" stroke={INK} strokeWidth={3} />
              <path d={`M${-80} ${q - 3}H80`} stroke="#f2cf97" strokeWidth={2.5} />
            </g>
          ))}
          <rect x={-114} y={-4} width={228} height={21} rx={7} fill="url(#wood)" stroke={INK} strokeWidth={3} />
          <path d="M-104 1H104" stroke="#f6d8a4" strokeWidth={3} />
          <path d="M-114 12H114" stroke="#e6b54a" strokeWidth={4} />
        </g>
      )}
    </g>
  );
};
/** Tara on her ladder. x = the middle of the platform */
export const GH = 640;
export const Tara: React.FC<Omit<React.ComponentProps<typeof Kid>, 'y' | 'gh'> & {gh?: number}> = ({x, ...k}) => (
  <g>
    <Ladder x={x} part="back" />
    <Kid {...k} x={x} y={STEP + 4} gh={k.gh ?? GH} />
    <Ladder x={x} part="front" />
  </g>
);
export const taraAt = (id: Id, x: number, p: P, flip = false) => at(id, x, STEP + 4, GH, p, flip);

/** the scissors, close up, pointing right; 0,0 = the screw. o = how far they open, in degrees */
export const Shears: React.FC<{x: number; y: number; s?: number; a?: number; o: number; gleam?: number}> = ({x, y, s = 1, a = 0, o, gleam = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    {[1, -1].map((d) => (
      <g key={d} transform={`rotate(${d * o}) scale(1 ${d})`}>
        <g transform="scale(1 -1)"><path d="M-20 -4C-60 -10 -90 -4 -118 12L-104 42C-74 30 -40 24 -8 22Z" fill="url(#coral)" />
        <path d={'M-226 62a62 40 -18 1 0 118 -36a62 40 -18 1 0 -118 36ZM-204 56a40 21 -18 1 1 76 -24a40 21 -18 1 1 -76 24Z'} fillRule="evenodd" fill="url(#coral)" />
        <path d="M-214 70Q-196 88 -160 76" stroke="#ffc9bb" strokeWidth={6} fill="none" /></g>
        <path d="M-26 -20C40 -30 170 -22 318 0C180 14 60 22 -22 20Z" fill="url(#steel)" />
        <path d="M-10 6C80 10 190 6 306 0" stroke="#ffffff" strokeWidth={5} fill="none" />
      </g>
    ))}
    <circle r={11} fill="url(#brass)" />
    <path d="M-6 -4L6 4" strokeWidth={4} />
    {gleam > 0 && <path transform={`translate(190 -44) scale(${44 * gleam})`} d="M0-1Q.12-.12 1 0Q.12.12 0 1Q-.12.12-1 0Q-.12-.12 0-1Z" fill="#fff" stroke="none" />}
  </g>
);

/* ---- small bright eyes for animals: dark, wet, alive ---- */
const Bead: React.FC<{t: number; x: number; y: number; r: number; seed?: number; ring?: string; shut?: number; c?: string; lx?: number}> = ({t, x, y, r, seed = 0, ring = '#fff4d8', shut = 0, c = '#22140f', lx = 0}) => {
  const k = Math.max(shut, blink(t, seed));
  return k > 0.8 ? (
    <path d={`M${x - r} ${y}q${r} ${r * 0.9} ${r * 2} 0`} stroke={INK} strokeWidth={r * 0.34} fill="none" strokeLinecap="round" />
  ) : (
    <g transform={`translate(${x} ${y}) scale(1 ${1 - k})`}>
      <circle r={r * 1.28} fill={ring} />
      <circle r={r} fill={c} />
      <circle cx={lx * r * 0.3 - r * 0.28} cy={-r * 0.34} r={r * 0.34} fill="#fff" />
      <circle cx={r * 0.34} cy={r * 0.36} r={r * 0.15} fill="#fff" opacity={0.7} />
    </g>
  );
};

/* ---- birds. Both face right; 0,0 = the feet; about 200 high ---- */
export const Bird: React.FC<{t: number; kind: 'tailor' | 'sun'; x: number; y: number; s?: number; a?: number; flip?: boolean; fly?: number; gape?: number; nod?: number; carry?: 'insect' | 'thread' | null; thread?: string; tail?: number; shut?: number}> = ({t, kind, x, y, s = 1, a = 0, flip, fly = 0, gape = 0, nod = 0, carry, tail = 0, shut = 0}) => {
  const id = React.useId().replace(/\W/g, ''), T = kind === 'tailor', beat = Math.sin(t * 46),
    back_ = T ? 'url(#olive)' : 'url(#gloss)',
    body = 'M74 -150C88 -112 66 -54 10 -42C-36 -36 -78 -66 -80 -102C-76 -136 -28 -156 8 -186Z', head = ball(48, -178, 46, 43),
    tl = mix(T ? -8 : 34, 52, fly) + tail + sn(t, 0.9) * (T ? 5 : 2); // the tailorbird's tail stands up
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${a})`} strokeLinejoin="round" strokeLinecap="round">
      {/* tail */}
      <g transform={`translate(-66 -92) rotate(${-tl})`}>
        {(T ? [[-15, 132], [13, 136], [0, 158]] : [[-10, 76], [10, 76], [0, 82]]).map(([q, l], i) => (
          <g key={i} transform={`rotate(${q - (T ? 20 : 62)})`}>
            <path d={`M-9 0C-16 ${-l * 0.5} -13 ${-l * 0.9} 0 ${-l}C13 ${-l * 0.9} 16 ${-l * 0.5} 9 0Z`} fill={T ? ['#7d8c3a', '#6c7b31', '#98a64a'][i] : ['#2a2260', '#211b4e', '#3b3088'][i]} stroke={INK} strokeWidth={5} />
            <path d={`M0 -14V${-l + 14}`} stroke={T ? '#c7d07c' : '#7a68d8'} strokeWidth={2.5} />
          </g>
        ))}
      </g>
      {/* far wing, when it flies */}
      {fly > 0.4 && <path d="M0 0C-20 -70 -70 -128 -132 -140C-124 -92 -84 -30 -8 14Z" transform={`translate(26 -142) rotate(${26 + beat * 34}) scale(1 ${0.9 + beat * 0.2})`} fill={T ? '#6f7f34' : '#2c2558'} stroke={INK} strokeWidth={5} />}
      {/* legs */}
      {fly < 0.6 && [-6, 24].map((q, i) => (
        <g key={i} fill="none">
          <path d={`M${q} -44L${q + 7} -16L${q} -2M${q - 16} 0H${q + 20}M${q} -2l14 -6`} stroke={INK} strokeWidth={9} />
          <path d={`M${q} -44L${q + 7} -16L${q} -2M${q - 16} 0H${q + 20}M${q} -2l14 -6`} stroke={T ? '#dba07c' : '#5a4a52'} strokeWidth={4.5} />
        </g>
      ))}
      <g transform={`rotate(${nod} 10 -110)`}>
        <Solid d={[[body, T ? 'url(#cream)' : 'url(#gloss)'], [head, T ? 'url(#cream)' : 'url(#gloss)']]} />
        <clipPath id={'b' + id}><path d={body + head} /></clipPath>
        <g clipPath={`url(#b${id})`}>
          <path d={T ? 'M20 -230C-20 -214 -100 -170 -96 -86C-86 -60 -50 -56 -28 -66C-14 -100 14 -124 34 -142C28 -160 30 -174 44 -190Z' : 'M-96 -84C-90 -170 -20 -230 60 -226L30 -190C-10 -170 -50 -130 -64 -70Z'} fill={back_} />
          {T ? (
            <g>
              {/* rusty cap, pale brow and cheek */}
              <path d="M2 -180C-2 -236 92 -240 100 -190C78 -200 44 -202 24 -178C16 -168 4 -168 2 -180Z" fill="url(#rust)" />
              <path d="M58 -128C50 -100 40 -70 10 -46C50 -50 86 -84 80 -140Z" fill="#c9b48b" opacity={0.45} />
              <path d="M40 -150q4 10 0 20M52 -144q4 10 0 20" stroke="#8a8a80" strokeWidth={3.5} fill="none" opacity={0.5} />
            </g>
          ) : (
            <g>
              <path d="M14 -200C26 -224 66 -222 80 -202C60 -208 34 -206 14 -200Z" fill="#c9b7ff" opacity={0.65} />
              <path d="M66 -140C74 -110 62 -78 40 -60C50 -90 52 -116 48 -142Z" fill="#5fd0e8" opacity={0.42} />
              <path d="M30 -128C40 -122 46 -112 44 -102C34 -104 26 -114 26 -124Z" fill="#ffb43c" />
              <path d="M-20 -60Q10 -44 40 -58" stroke="#151138" strokeWidth={14} fill="none" opacity={0.4} />
            </g>
          )}
        </g>
        {/* beak: long and slim; the sunbird's curves down */}
        <g transform="translate(86 -178)">
          <path d={T ? 'M-2 1C30 2 62 3 86 3C60 8 28 11 -4 10Z' : 'M-4 2C40 0 84 12 112 48C78 20 36 9 -4 11Z'} transform={`rotate(${gape * 20})`} fill={T ? '#e0a183' : '#3a3444'} stroke={INK} strokeWidth={4} />
          <path d={T ? 'M-6 -9C26 -6 62 -2 92 3C60 5 28 4 -4 4Z' : 'M-6 -8C42 -8 90 6 116 48C82 16 38 4 -4 5Z'} transform={`rotate(${-gape * 13})`} fill={T ? '#6b5145' : '#2b2632'} stroke={INK} strokeWidth={4} />
          {carry === 'insect' && (
            <g transform={`translate(80 10) rotate(${sn(t, 0.25) * 7})`}>
              <path d="M-4 -4C-30 -34 -52 -26 -40 -6ZM6 -4C24 -38 50 -32 40 -8Z" fill="#eaf8ff" stroke={INK} strokeWidth={3} />
              <path d={ball(0, 4, 26, 11)} fill="#7fae3f" stroke={INK} strokeWidth={4} />
              <circle cx={25} cy={1} r={9} fill="#5c8a2c" stroke={INK} strokeWidth={3.5} />
              <path d="M-14 13l-7 13M0 15l-2 14M12 13l7 12M29 -7l9 -11" stroke={INK} strokeWidth={3} fill="none" />
            </g>
          )}
        </g>
        <Bead t={t} x={66} y={-184} r={T ? 10.5 : 10} seed={0.4} ring={T ? '#e9d3a4' : '#4a3a9c'} shut={shut} lx={0.5} />
      </g>
      {/* near wing */}
      {fly > 0.4 ? (
        <g transform={`translate(18 -140) rotate(${10 - beat * 46}) scale(1 ${1 - beat * 0.12})`}>
          <path d="M8 -10C-24 -84 -92 -140 -168 -148C-164 -128 -156 -118 -146 -112C-150 -96 -138 -84 -126 -80C-126 -62 -112 -52 -98 -50C-92 -30 -72 -22 -56 -22C-40 0 -12 14 14 10Z" fill={T ? '#8f9b48' : '#4a3a3c'} stroke={INK} strokeWidth={5.5} />
          <path d="M-8 -14C-40 -60 -90 -100 -146 -124M-8 -8C-40 -40 -80 -70 -122 -86M-8 -2C-36 -20 -64 -40 -94 -54" stroke={T ? '#cdd58a' : '#8a7470'} strokeWidth={3.5} fill="none" />
        </g>
      ) : (
        <g>
          <path d="M26 -140C22 -88 -32 -60 -114 -86C-94 -118 -40 -166 26 -140Z" fill={T ? '#87933f' : '#4a3a3c'} stroke={INK} strokeWidth={5} />
          <path d="M8 -124C-6 -96 -46 -78 -100 -86M6 -136C-20 -112 -58 -98 -92 -100M-2 -142C-26 -130 -50 -118 -74 -112" stroke={T ? '#c9d284' : '#8a7470'} strokeWidth={3.5} fill="none" />
        </g>
      )}
    </g>
  );
};

/** a hungry (or sleeping) chick, seen from the front; 0,0 = where its neck goes into the nest; about 130 high */
export const Chick: React.FC<{t: number; x: number; y: number; s?: number; a?: number; gape?: number; asleep?: boolean; w?: number}> = ({t, x, y, s = 1, a = 0, gape = 1, asleep, w: ink = 5.5}) => {
  const g = cl(gape), w = mix(20, 47, g), h = mix(7, 50, g), up = g * 10;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a + (asleep ? sn(t, 3.1) * 1.5 : sn(t, 0.34) * 4 * g)})`} strokeLinejoin="round" strokeLinecap="round">
      <Solid w={ink * 2} d={[[fluff(45, 26, asleep ? t : 0, 2, 0.07, 1, 1.3), 'url(#chick)'], [ball(0, -56, 53, 50), 'url(#chick)']]} />
      <path d="M-50 -66C-52 -118 52 -118 50 -66C34 -88 -34 -88 -50 -66Z" fill="url(#rust)" opacity={0.9} />
      {[...Array(9)].map((_, i) => <path key={i} d={`M${-30 + (i % 3) * 26 + (i > 2 ? 6 : 0)} ${0 + Math.floor(i / 3) * 15}q4 8 10 1`} stroke="#a5834a" strokeWidth={3} fill="none" opacity={0.7} />)}
      <path d="M-8 -103Q-14 -120 -8 -130M4 -104Q6 -122 15 -126M-2 -104Q-4 -118 2 -132" stroke="#b9612f" strokeWidth={4} fill="none" />
      {[-1, 1].map((d) => (asleep || g < 0.3 ? (
        <path key={d} d={`M${d * 27 - 9} -66q9 ${asleep ? 9 : -8} 18 0`} stroke={INK} strokeWidth={4.5} fill="none" />
      ) : (
        <Bead key={d} t={t} x={d * 31} y={-81 - up * 0.3} r={7} seed={0.3} ring="#efe6b0" />
      )))}
      {/* the open beak: yellow edges and a bright orange throat, hard to miss for a parent bird */}
      <g transform={`translate(0 ${-48 - up * 0.2})`}>
        <path d={`M${-w} 0Q${-w * 0.35} ${-h * 0.5} 0 ${-h}Q${w * 0.35} ${-h * 0.5} ${w} 0Q${w * 0.55} ${h * 0.85} 0 ${h * 0.95}Q${-w * 0.55} ${h * 0.85} ${-w} 0Z`} fill="#ffd54a" stroke={INK} strokeWidth={ink * 0.9} />
        {g > 0.12 ? (
          <g>
            <path d={`M${-w * 0.76} 0Q${-w * 0.24} ${-h * 0.42} 0 ${-h * 0.76}Q${w * 0.24} ${-h * 0.42} ${w * 0.76} 0Q${w * 0.42} ${h * 0.66} 0 ${h * 0.74}Q${-w * 0.42} ${h * 0.66} ${-w * 0.76} 0Z`} fill="#f0633f" />
            <path d={`M${-w * 0.42} ${h * 0.06}Q0 ${-h * 0.46} ${w * 0.42} ${h * 0.06}Q0 ${h * 0.26} ${-w * 0.42} ${h * 0.06}Z`} fill="#b8322c" />
            <path d={`M${-w * 0.2} ${h * 0.5}Q0 ${h * 0.06} ${w * 0.2} ${h * 0.5}Z`} fill="#ff9c84" />
          </g>
        ) : (
          <path d={`M${-w} 0Q0 5 ${w} 0`} stroke={INK} strokeWidth={3.5} fill="none" />
        )}
      </g>
    </g>
  );
};

/* ---- the caterpillar. 0,0 = its feet under the middle; faces right; about 300 long ---- */
export const Grub: React.FC<{t: number; x: number; y: number; s?: number; a?: number; chew?: number; look?: number; go?: number; full?: boolean; bib?: number}> = ({t, x, y, s = 1, a = 0, chew = 1, look = 0, go = 0, full, bib = 0}) => {
  const N = 8, seg = (i: number): P => [-150 + i * 36, -40 - Math.max(0, Math.sin(t * 5 * (go ? 1 : 0.22) + i * 0.9)) * (go ? 24 : 5)];
  const [hx, hy] = [146, -62 + Math.sin(t * 15) * 3 * chew], m = Math.abs(Math.sin(t * 15)) * chew;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      {[...Array(N)].map((_, i) => {
        const [sx, sy] = seg(i);
        return <path key={i} d={`M${sx - 7} ${sy + 24}V-2M${sx + 9} ${sy + 24}V-2`} stroke={INK} strokeWidth={11} />;
      })}
      {[...Array(N)].map((_, i) => {
        const [sx, sy] = seg(i);
        return (
          <g key={i} transform={`translate(${sx} ${sy})`}>
            <ellipse rx={29} ry={i === 0 ? 26 : 32} fill={`url(#${i % 2 ? 'grub2' : 'grub'})`} stroke={INK} strokeWidth={5} />
            <ellipse cx={-6} cy={-15} rx={12} ry={6} fill="#fff" opacity={0.55} transform="rotate(-18)" />
            <circle cx={3} cy={4} r={5} fill={i % 2 ? '#fff1b0' : '#ee7a55'} />
            <path d="M-4 -31Q-8 -44 -14 -48M4 -31Q6 -44 12 -48" stroke={INK} strokeWidth={3} fill="none" />
          </g>
        );
      })}
      <g transform={`translate(${hx} ${hy}) rotate(${sn(t, 1.6) * 2})`}>
        {bib > 0 && <g transform={`translate(8 38) scale(${bib})`}><path d="M-34 -8Q0 14 34 -10L30 34Q0 62 -30 36Z" fill="#fffdf7" stroke={INK} strokeWidth={5} /><path d="M-22 14L20 12M-20 28L20 26" stroke="#e8695a" strokeWidth={5} /></g>}
        <path d="M-12 -42Q-24 -72 -42 -76M12 -44Q14 -76 32 -84" stroke={INK} strokeWidth={5.5} fill="none" />
        <circle cx={-43} cy={-77} r={8} fill="#ee7a55" stroke={INK} strokeWidth={3.5} />
        <circle cx={33} cy={-85} r={8} fill="#ee7a55" stroke={INK} strokeWidth={3.5} />
        <path d={ball(0, 0, 47, 46)} fill="url(#grub)" stroke={INK} strokeWidth={5.5} />
        <ellipse cx={-16} cy={-26} rx={15} ry={8} fill="#fff" opacity={0.6} transform="rotate(-28 -16 -26)" />
        <Bead t={t} x={6} y={-10} r={9.5} seed={0.8} ring="#fffbe0" lx={look} />
        <Bead t={t} x={34} y={-11} r={8.5} seed={0.8} ring="#fffbe0" lx={look} />
        {full && <ellipse cx={-6} cy={17} rx={17} ry={14 + 2 * m} fill="#f9dd63" stroke="#c98f22" strokeWidth={3} />}
        <path d={`M12 ${17 - m}Q26 ${21 + 13 * m} 40 ${15 - m}Q26 ${19 - 3 * m} 12 ${17 - m}Z`} fill="#8f2f2a" stroke={INK} strokeWidth={4.5} />
      </g>
    </g>
  );
};
/** the upper edge of that leaf at x: [height, slope in degrees] */
export const edge = (x: number): [number, number] => {
  let q = 0.5, lo = 0, hi = 1;
  const X = (u: number) => (1 - u) ** 3 * -390 + 3 * u * (1 - u) ** 2 * -300 + 3 * u * u * (1 - u) * 60 + u ** 3 * 400, Y = (u: number) => 3 * u * (1 - u) ** 2 * -150 + 3 * u * u * (1 - u) * -196 + u ** 3 * -10;
  for (let i = 0; i < 18; i++) { q = (lo + hi) / 2; if (X(q) < x) lo = q; else hi = q; }
  return [Y(q), (Math.atan2(Y(q + 0.01) - Y(q - 0.01), X(q + 0.01) - X(q - 0.01)) * 180) / Math.PI];
};
/** a big flat leaf that gets eaten. b = bites taken along its right edge, from the tip inwards. Lying on its side, tip at the right */
export const BITES: P[] = [ // big enough to eat right through the kurta
  [388, -14], [362, 30], [350, -56], [322, 8], [314, 66], [300, -88], [276, -34], [266, 34], [250, 92], [238, -100], [222, -46], [210, 18], [200, 76], [176, -108], [164, -52], [156, 14], [150, 76], [118, -112], [108, -56], [98, 8], [92, 74]];
export const Lunch: React.FC<{x: number; y: number; s?: number; a?: number; b: number; chalk?: number}> = ({x, y, s = 1, a = 0, b, chalk = 0}) => {
  const id = React.useId().replace(/\W/g, ''), D = 'M-390 0C-300 -150 60 -196 400 -10C80 178 -300 150 -390 0Z';
  const holes = BITES.slice(0, Math.ceil(b)).map(([bx, by], i) => [bx, by, 50 * cl((b - i) * 2.5)] as const);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <mask id={'m' + id} maskUnits="userSpaceOnUse" x={-460} y={-240} width={960} height={480}>
        <rect x={-460} y={-240} width={960} height={480} fill="#fff" />
        {holes.map(([hx, hy, r], i) => <circle key={i} cx={hx} cy={hy} r={r} fill="#000" />)}
      </mask>
      <path d="M-470 34Q-430 10 -386 0" stroke={LEAFINK} strokeWidth={22} fill="none" />
      <path d="M-470 34Q-430 10 -386 0" stroke="#8fb050" strokeWidth={13} fill="none" />
      <g mask={`url(#m${id})`}>
        <path d={D} fill="url(#lfC)" stroke={LEAFINK} strokeWidth={9} />
        <clipPath id={'c' + id}><path d={D} /></clipPath>
        <path d="M-390 4Q0 24 400 -8C80 178 -300 150 -390 4Z" fill="#2f6a2c" opacity={0.25} />
        <g stroke="#e6f4ae" fill="none">
          <path d="M-386 2Q0 20 392 -10" strokeWidth={8} />
          <path d="M-290 6Q-260 -60 -210 -92M-180 12Q-140 -70 -90 -112M-60 14Q-20 -70 30 -120M70 12Q110 -60 160 -100M190 4Q220 -44 260 -66M-290 8Q-250 66 -200 86M-180 14Q-130 80 -80 104M-60 16Q0 84 50 104M70 14Q120 70 170 84M190 6Q230 38 270 44" strokeWidth={4} opacity={0.6} />
        </g>
        <g clipPath={`url(#c${id})`} opacity={chalk}>
          {/* a tailor would see a kurta here */}
          <path d="M60 -92L118 -128L150 -84L104 -52M60 -92Q30 -72 0 -92L-58 -128L-90 -84L-44 -52L-54 106H114L104 -52" stroke="#ffffff" strokeWidth={9} strokeDasharray="20 13" fill="none" />
        </g>
        <g clipPath={`url(#c${id})`}>{holes.map(([hx, hy, r], i) => <circle key={i} cx={hx} cy={hy} r={r + 3} fill="none" stroke={LEAFINK} strokeWidth={8} />)}</g>
      </g>
    </g>
  );
};

/* ---- the palm squirrel: three pale stripes. 0,0 = under its middle; faces right; about 330 long ---- */
export const Squirrel: React.FC<{t: number; x: number; y: number; s?: number; a?: number; flip?: boolean; run?: number; twig?: number; needle?: number}> = ({t, x, y, s = 1, a = 0, flip, run = 0, twig = 1, needle = 0}) => {
  const ph = t * 17, hop = Math.abs(Math.sin(ph / 2)) * 16 * run, leg = (q: number) => Math.sin(ph / 2 + q) * 30 * run, id = React.useId().replace(/\W/g, '');
  const body = 'M-92 -34C-112 -92 -40 -122 24 -108C70 -100 96 -84 96 -62C90 -30 40 -22 -10 -22C-50 -18 -84 -18 -92 -34Z';
  return (
    <g transform={`translate(${x} ${y - hop}) scale(${flip ? -s : s} ${s}) rotate(${a + (run ? Math.sin(ph / 2) * 5 * run : 0)})`} strokeLinejoin="round" strokeLinecap="round">
      <g transform={`rotate(${sn(t, 0.8) * 3 + run * 12} -86 -50)`}>
        <path d="M-76 -36C-104 -26 -126 -30 -142 -44C-158 -50 -166 -62 -170 -78C-182 -90 -186 -104 -184 -120C-192 -136 -192 -152 -184 -166C-186 -184 -178 -200 -164 -208C-152 -224 -128 -226 -116 -212C-100 -202 -96 -184 -102 -170C-94 -156 -94 -140 -100 -128C-92 -112 -88 -96 -70 -84Z" fill="url(#fur)" stroke={INK} strokeWidth={6} />
        <path d="M-92 -54C-124 -66 -138 -100 -140 -196M-142 -60l-14 -4M-158 -92l-16 -8M-164 -126l-14 -12M-162 -162l-12 -14M-112 -88l12 -14M-122 -120l14 -12M-122 -156l12 -14" stroke="#efe0c4" strokeWidth={6} fill="none" opacity={0.85} />
      </g>
      {[[-62, 2.6], [58, 0.6]].map(([q, p], i) => <path key={i} d={`M${q} -36Q${q + 4 + leg(p) * 0.5} -18 ${q + leg(p)} -4h14`} stroke="#6f5337" strokeWidth={14} fill="none" />)}
      <Solid w={11} d={[[body, 'url(#fur)'], ['M60 -96C74 -140 104 -152 132 -140C152 -130 168 -112 172 -98C170 -84 146 -76 124 -74C100 -70 72 -62 60 -70Z', 'url(#fur)']]} />
      <clipPath id={'s' + id}><path d={body} /></clipPath>
      <g clipPath={`url(#s${id})`}>
        <path d="M-100 -30C-60 -46 40 -50 100 -48V0H-100Z" fill="#fbf0dc" />
        <path d="M-108 -66C-50 -122 30 -112 88 -84" stroke="#5f442c" strokeWidth={34} fill="none" />
        {[-12, 0, 12].map((q) => <path key={q} d={`M-108 ${-66 + q}C-50 ${-122 + q} 30 ${-112 + q} 88 ${-84 + q * 0.6}`} stroke="#fff3da" strokeWidth={6} fill="none" />)}
      </g>
      <path d="M118 -80C140 -78 162 -84 170 -98C150 -96 128 -94 118 -80Z" fill="#fbf0dc" />
      <path d="M84 -136C76 -160 98 -168 106 -146Z" fill="#c69c73" stroke={INK} strokeWidth={5} />
      <circle cx={170} cy={-101} r={6} fill={INK} />
      <Bead t={t} x={130} y={-116} r={9.5} seed={0.2} ring="#fbf0dc" lx={0.4} />
      <path d="M150 -92l26 -6M150 -88l26 4" stroke={INK} strokeWidth={2} opacity={0.6} />
      {twig > 0 && (
        <g transform="translate(152 -86) rotate(6)">
          <g opacity={1 - needle}>
            <path d="M-58 -2L92 6M36 3L58 -18M64 5L84 22" stroke={INK} strokeWidth={13} fill="none" />
            <path d="M-58 -2L92 6M36 3L58 -18M64 5L84 22" stroke="#a87443" strokeWidth={7} fill="none" />
            <path d="M58 -18q4 -18 22 -20q0 18 -22 20Z" fill="#8fc152" stroke={INK} strokeWidth={3.5} />
          </g>
          {needle > 0 && (
            <g opacity={needle}>
              <path d="M-60 -9Q-70 -2 -58 5L118 6Z" fill="url(#steel)" stroke={INK} strokeWidth={4} />
              <path d="M-50 -2H-28" stroke={INK} strokeWidth={4} />
            </g>
          )}
        </g>
      )}
      {[[-78, 0], [74, 3]].map(([q, p], i) => (
        <g key={i} fill="none">
          <path d={`M${q} -44Q${q + 6 + leg(p) * 0.5} -20 ${q + leg(p)} -4h16`} stroke={INK} strokeWidth={24} />
          <path d={`M${q} -44Q${q + 6 + leg(p) * 0.5} -20 ${q + leg(p)} -4h16`} stroke="#b08f66" strokeWidth={14} />
        </g>
      ))}
    </g>
  );
};

/* ---- the spotted owlet and her babies, from the front; 0,0 = the feet; mother about 230 high ---- */
export const Owl: React.FC<{t: number; x: number; y: number; s?: number; baby?: boolean; a?: number; lx?: number; ly?: number; seed?: number; shut?: number}> = ({t, x, y, s = 1, baby, a = 0, lx = 0, ly = 0, seed = 0, shut = 0}) => {
  const id = React.useId().replace(/\W/g, ''), k = Math.max(shut, blink(t, seed)),
    d = baby ? fluff(78, 19, t, seed, 0.12, 1, 1.12) : 'M-84 -66C-96 -140 -98 -214 -44 -230C-16 -238 16 -238 44 -230C98 -214 96 -140 84 -66C74 -14 40 0 0 0C-40 0 -74 -14 -84 -66Z', cy = baby ? 0 : 0;
  const ey = baby ? -24 : -168, er = baby ? 25 : 30, ex = baby ? 28 : 35;
  return (
    <g transform={`translate(${x} ${y - (baby ? 88 * s : 0)}) scale(${s}) rotate(${a + sn(t, 2.7, seed) * 2})`} strokeLinejoin="round" strokeLinecap="round">
      <path d={d} fill={`url(#${baby ? 'down' : 'owl'})`} stroke={INK} strokeWidth={6} />
      <clipPath id={'o' + id}><path d={d} /></clipPath>
      <g clipPath={`url(#o${id})`}>
        {baby ? (
          <g>
            <path d={ball(0, 56, 46, 44)} fill="#fff6e4" />
            {[...Array(16)].map((_, i) => <path key={i} d={`M${(rnd(i + seed) - 0.5) * 140} ${(rnd(i * 3 + seed) - 0.3) * 150}q4 9 10 3`} stroke="#9a7c56" strokeWidth={4} fill="none" opacity={0.6} />)}
          </g>
        ) : (
          <g>
            <path d="M-46 -112C-30 -128 30 -128 46 -112C56 -60 40 0 0 4C-40 0 -56 -60 -46 -112Z" fill="#fbf1df" />
            {[...Array(15)].map((_, i) => <path key={i} d={`M${-32 + (i % 5) * 16} ${-92 + Math.floor(i / 5) * 28 + (i % 2) * 8}q5 11 10 0`} stroke="#8f6848" strokeWidth={6.5} fill="none" />)}
            {/* a white half collar, and white spots */}
            <path d="M-62 -122Q0 -96 62 -122" stroke="#fff8ea" strokeWidth={12} fill="none" />
            {[...Array(16)].map((_, i) => {
              const sx = (i % 2 ? 1 : -1) * (60 + (Math.floor(i / 2) % 2) * 15), sy = -28 - Math.floor(i / 4) * 24 - (Math.floor(i / 2) % 2) * 11;
              return <ellipse key={i} cx={sx} cy={sy} rx={5} ry={4} fill="#fff8ea" />;
            })}
            {[...Array(18)].map((_, i) => <ellipse key={i} cx={-60 + (i % 6) * 24 + Math.floor(i / 6) * 8} cy={-208 - Math.floor(i / 6) * 9} rx={3.6} ry={3} fill="#fff8ea" />)}
          </g>
        )}
      </g>
      {[-1, 1].map((q) => (
        <g key={q} transform={`translate(${q * ex} ${ey + cy})`}>
          <path d={ball(0, 0, er * 1.36, er * 1.3)} fill="#fff6e4" />
          <circle r={er} fill={baby ? '#d5bb94' : '#a27a56'} stroke={INK} strokeWidth={5} />
          {k > 0.85 ? <path d={`M${-er * 0.8} 0Q0 ${er * 0.7} ${er * 0.8} 0`} stroke={INK} strokeWidth={6} fill="none" /> : <g transform={`scale(1 ${1 - k})`}>
          <circle r={er - 2} fill="#ffcf35" />
          <circle cx={lx * er * 0.3} cy={ly * er * 0.3} r={er * 0.56} fill="#1d120f" />
          <circle cx={lx * er * 0.3 - er * 0.2} cy={ly * er * 0.3 - er * 0.24} r={er * 0.2} fill="#fff" />
          </g>}
          <path d={`M${-q * er * 0.9} ${-er * 0.86}Q${q * er * 0.2} ${-er * 1.75} ${q * er * 1.35} ${-er * 1.12}`} stroke="#fffaf0" strokeWidth={baby ? 9 : 13} fill="none" />
        </g>
      ))}
      <path d={`M-9 ${ey + 10}Q0 ${ey + 2} 9 ${ey + 10}Q10 ${ey + 28} 0 ${ey + 38}Q-10 ${ey + 28} -9 ${ey + 10}Z`} fill="#e9b949" stroke={INK} strokeWidth={4} />
      {!baby && <path d="M-34 0v-14M-22 2v-14M22 2v-14M34 0v-14" stroke="#e9b949" strokeWidth={9} />}
    </g>
  );
};

/* ---- the fruit bat, a flying fox. 0,0 = its feet on the branch. Drawn standing; hang = it hangs head down ---- */
export const Bat: React.FC<{t: number; x: number; y: number; s?: number; hang?: boolean; shut?: number; wave?: number; lx?: number}> = ({t, x, y, s = 1, hang = true, shut = 0, wave = 0, lx = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${(hang ? 180 : 0) + sn(t, 2.9) * 2.6}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {[-20, 20].map((q) => (
      <g key={q} fill="none">
        <path d={`M${q} -54V-4M${q - 13} 6Q${q - 10} -8 ${q} -8Q${q + 10} -8 ${q + 13} 6M${q} -8V8`} stroke={INK} strokeWidth={13} />
        <path d={`M${q} -54V-4M${q - 13} 6Q${q - 10} -8 ${q} -8Q${q + 10} -8 ${q + 13} 6M${q} -8V8`} stroke="#8a6a5c" strokeWidth={6} />
      </g>
    ))}
    <path d={fluff(72, 17, t, 4, 0.12, 1, 1.35)} transform="translate(0 -138)" fill="url(#mantle)" stroke={INK} strokeWidth={6} />
    {/* wings, folded round it like a coat */}
    {[1, -1].map((d) => (
      <g key={d} transform={`scale(${d} 1) ${d > 0 && wave ? `rotate(${wave * -24} 60 -210)` : ''}`}>
        <path d="M66 -216C104 -180 112 -96 70 -50C46 -26 14 -34 -14 -44C-8 -100 8 -160 30 -196Z" fill="url(#wing)" stroke={INK} strokeWidth={6} />
        <path d="M66 -210C60 -150 40 -90 4 -46M70 -206C84 -150 72 -90 44 -42M74 -200C100 -150 100 -90 74 -54" stroke="#9a7b6b" strokeWidth={4.5} fill="none" />
        <path d="M66 -216q14 -14 10 -26" stroke={INK} strokeWidth={8} fill="none" />
      </g>
    ))}
    <g transform={`translate(0 -262) rotate(${sn(t, 3.3, 0.2) * 3})`}>
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${d * 18} -44C${d * 22} -84 ${d * 46} -102 ${d * 54} -96C${d * 60} -70 ${d * 58} -36 ${d * 46} -20Z`} fill="#5a403a" stroke={INK} strokeWidth={5.5} />
          <path d={`M${d * 30} -46C${d * 32} -70 ${d * 44} -84 ${d * 49} -82C${d * 51} -64 ${d * 50} -44 ${d * 43} -32Z`} fill="#c08a78" />
        </g>
      ))}
      <path d={fluff(52, 17, 0, 8, 0.1, 1.06, 0.98)} fill="url(#mantle)" stroke={INK} strokeWidth={6} />
      <path d="M-30 -8C-26 -22 26 -22 30 -8C34 16 22 48 0 50C-22 48 -34 16 -30 -8Z" fill="#7c4a2c" />
      <path d="M-22 14C-18 4 18 4 22 14C22 34 14 47 0 48C-14 47 -22 34 -22 14Z" fill="#a56a45" />
      <Bead t={t} x={-24} y={-8} r={12} seed={0.6} ring="#e9b676" shut={shut} lx={lx} />
      <Bead t={t} x={24} y={-8} r={12} seed={0.6} ring="#e9b676" shut={shut} lx={lx} />
      <path d="M-10 20Q0 13 10 20Q9 29 0 30Q-9 29 -10 20Z" fill={INK} />
      <path d="M0 30V35M-13 36Q-6 43 0 36Q6 43 13 36" stroke={INK} strokeWidth={4} fill="none" />
    </g>
  </g>
);

/* ---- the leopard, flat out along a branch. 0,0 = the top of the branch under its chest; the head is at the right; 900 long ---- */
const BODY = 'M-424 -44C-440 -130 -370 -196 -286 -186C-220 -176 -170 -138 -90 -136C-20 -134 30 -168 100 -178C180 -184 250 -170 280 -110C280 -40 200 0 90 4C-60 10 -240 12 -350 6C-400 0 -418 -14 -424 -44Z';
export const Leopard: React.FC<{t: number; x: number; y: number; s?: number; eye?: number}> = ({t, x, y, s = 1, eye = 0}) => {
  const id = React.useId().replace(/\W/g, ''), br = 1 + sn(t, 3.4) * 0.012, sw = sn(t, 2.6) * 7;
  const Limb: React.FC<{d: string; w?: number}> = ({d, w = 62}) => (
    <g fill="none"><path d={d} stroke={INK} strokeWidth={w + 13} /><path d={d} stroke="#ecb250" strokeWidth={w} /></g>
  );
  const Rose: React.FC<{x: number; y: number; r: number; k: number}> = ({x, y, r, k}) => (
    <g transform={`translate(${x} ${y}) rotate(${k * 67})`}>
      <ellipse rx={r * 0.62} ry={r * 0.52} fill="#c57f2c" />
      <path d={`M${-r} ${-r * 0.2}Q${-r * 0.7} ${-r} ${r * 0.1} ${-r * 0.86}M${r * 0.6} ${-r * 0.7}Q${r * 1.1} ${-r * 0.1} ${r * 0.7} ${r * 0.5}M${r * 0.2} ${r * 0.84}Q${-r * 0.5} ${r * 0.96} ${-r * 0.9} ${r * 0.3}`} stroke="#3a2216" strokeWidth={r * 0.44} fill="none" strokeLinecap="round" />
    </g>
  );
  const dots = (list: number[][], r: number) => list.map(([q, w], i) => <ellipse key={i} cx={q} cy={w} rx={r} ry={r * 0.8} fill="#3a2216" transform={`rotate(${i * 50} ${q} ${w})`} />);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      {/* tail, hanging and swinging */}
      <g transform={`rotate(${sw} -404 -60)`}>
        <path d="M-400 -64C-470 -50 -486 40 -470 130C-462 190 -430 236 -396 226" stroke={INK} strokeWidth={44} fill="none" />
        <path d="M-400 -64C-470 -50 -486 40 -470 130C-462 190 -430 236 -396 226" stroke="#e8ad4b" strokeWidth={33} fill="none" />
        <path d="M-466 0h34M-482 44h32M-480 88h32M-476 132h32M-462 172l30 -12M-440 206l20 -24" stroke="#3a2216" strokeWidth={15} fill="none" />
        <path d="M-404 226l10 -2" stroke="#3a2216" strokeWidth={34} />
      </g>
      <Limb d="M-300 -30C-296 40 -280 100 -250 150h26" />
      <Limb d="M60 -30C70 40 80 100 96 160h24" />
      <g transform={`scale(1 ${br})`}>
        <path d={BODY} fill="url(#gold)" stroke={INK} strokeWidth={8} />
        <clipPath id={'l' + id}><path d={BODY} /></clipPath>
        <g clipPath={`url(#l${id})`}>
          <path d="M-430 -6C-300 -36 60 -40 240 -30V30H-430Z" fill="#fff3da" />
          {[...Array(38)].map((_, i) => {
            const c = i % 13, r = Math.floor(i / 13);
            return <Rose key={i} x={-392 + c * 47 + (r % 2) * 23 + rnd(i) * 9} y={-150 + r * 44 + rnd(i * 3) * 9 + Math.sin((c / 13) * 3.1) * 22} r={14 + rnd(i * 7) * 3.5} k={i} />;
          })}
        </g>
      </g>
      <Limb w={82} d="M-352 -44C-366 50 -352 120 -326 178h28" />
      <Limb w={72} d="M150 -52C166 50 172 120 186 190h26" />
      {dots([[-354, 46], [-338, 76], [-358, 92], [-340, 120], [-330, 148], [-296, 44], [-282, 82], [-262, 116], [156, 40], [176, 66], [162, 94], [182, 118], [174, 150], [66, 46], [78, 84], [90, 122]], 8.5)}
      {/* head, chin on the branch */}
      <g transform="translate(286 -84)">
        {[-1, 1].map((d) => (
          <g key={d}>
            <circle cx={d * 62 + 2} cy={-70} r={27} fill="#d89a3c" stroke={INK} strokeWidth={7} />
            <circle cx={d * 60 + 2} cy={-66} r={13} fill="#7a4d2c" />
          </g>
        ))}
        <path d="M-94 -8C-98 -72 -46 -98 0 -98C46 -98 98 -72 94 -8C92 34 62 78 0 80C-62 78 -92 34 -94 -8Z" fill="url(#gold)" stroke={INK} strokeWidth={8} />
        <path d="M-50 30C-54 4 -20 6 0 12C20 6 54 4 50 30C52 62 26 76 0 76C-26 76 -52 62 -50 30Z" fill="#fff6e4" />
        {dots([[-16, -78], [16, -78], [0, -62], [-34, -66], [34, -66], [-18, -50], [18, -50], [-74, 10], [74, 10], [-66, 34], [66, 34], [-80, -14], [80, -14]], 6.5)}
        <path d="M-17 8Q0 1 17 8Q14 24 0 26Q-14 24 -17 8Z" fill="#c8604f" stroke={INK} strokeWidth={5} />
        <path d="M0 26V38M-28 44Q-12 56 0 40Q12 56 28 44" stroke={INK} strokeWidth={5.5} fill="none" />
        <path d="M-34 36l-54 -8M-34 46l-52 8M34 36l54 -8M34 46l52 8" stroke="#fffaf0" strokeWidth={3.5} />
        {[-1, 1].map((d) => {
          const e = d < 0 ? eye : 0;
          return (
            <g key={d} transform={`translate(${d * 40} -20)`}>
              {e > 0.1 && (
                <g transform={`scale(1 ${e})`}>
                  <path d="M-21 2Q0 -23 21 2Q0 17 -21 2Z" fill="#cfe070" stroke={INK} strokeWidth={5} />
                  <circle cx={-3} cy={-3} r={8} fill="#1d120f" />
                  <circle cx={-6} cy={-6} r={3} fill="#fff" />
                </g>
              )}
              {e <= 0.1 && <path d="M-21 0Q0 13 21 0" stroke={INK} strokeWidth={7.5} fill="none" />}
              <path d={`M${d * -18} 18q${d * -4} 10 ${d * -3} 22`} stroke="#3a2216" strokeWidth={4} fill="none" opacity={0.6} />
            </g>
          );
        })}
      </g>
    </g>
  );
};

/** a branch of our own, for the leopard: x,y = its top */
export const Bough: React.FC<{x: number; y: number; w: number; s?: number}> = ({x, y, w, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d={`M0 6Q${w * 0.3} -10 ${w * 0.6} 2T${w} -4V96Q${w * 0.7} 78 ${w * 0.45} 88T0 74Z`} fill="url(#wood)" stroke={INK} strokeWidth={7} />
    <path d={`M20 30Q${w * 0.3} 14 ${w * 0.6} 28T${w - 20} 22M60 54Q${w * 0.35} 40 ${w * 0.65} 58T${w - 60} 54`} stroke="#7a4a22" strokeWidth={5} fill="none" opacity={0.6} />
    <path d={`M20 14Q${w * 0.3} -2 ${w * 0.6} 10T${w - 20} 6`} stroke="#f2cf97" strokeWidth={6} fill="none" opacity={0.8} />
  </g>
);

/* ---- the three answers: white dress tags on a coral thread ---- */
export type TagKind = 'food' | 'shelter' | 'rest';
export const DressTag: React.FC<{t: number; x: number; y: number; s?: number; k?: number; kind: TagKind; line?: number; a?: number}> = ({t, x, y, s = 1, k = 1, kind, line = 150, a = 0}) => {
  if (k <= 0) return null;
  const word = kind.toUpperCase(), c = {food: '#d8563f', shelter: '#2c7a58', rest: '#2f63a8'}[kind], w = {food: 268, shelter: 372, rest: 252}[kind];
  return (
    <g transform={`translate(${x} ${y}) rotate(${sn(t, 2.7, x * 0.01) * 3 + a}) scale(${s * k})`} strokeLinejoin="round">
      <path d={`M0 ${-line}Q8 ${-line / 2} 0 6`} stroke="#d8563f" strokeWidth={6} fill="none" />
      <path d={`M-22 0H22L${w / 2} 34V148Q${w / 2} 160 ${w / 2 - 12} 160H${-w / 2 + 12}Q${-w / 2} 160 ${-w / 2} 148V34Z`} transform="translate(7 9)" fill="#5a4a6a" opacity={0.22} />
      <path d={`M-22 0H22L${w / 2} 34V148Q${w / 2} 160 ${w / 2 - 12} 160H${-w / 2 + 12}Q${-w / 2} 160 ${-w / 2} 148V34Z`} fill="#fffdf7" stroke={INK} strokeWidth={5} />
      <path d={`M${-w / 2 + 14} 146V44L-18 13H18L${w / 2 - 14} 44V146Z`} fill="none" stroke="#e0ad48" strokeWidth={4} strokeDasharray="13 8" />
      <circle cy={24} r={10} fill="#e0ad48" stroke={INK} strokeWidth={4} />
      <Txt x={0} y={116} s={66} c={c}>{word}</Txt>
    </g>
  );
};
export const Samosa: React.FC<{x: number; y: number; s?: number; a?: number; o?: number}> = ({x, y, s = 1, a = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o} strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 -232Q16 -238 28 -220Q134 -60 188 120Q196 160 158 166Q0 194 -158 166Q-196 160 -188 120Q-132 -60 -26 -220Q-14 -238 0 -232Z" fill="url(#pastry)" stroke={INK} strokeWidth={9} />
    <path d="M4 -222Q44 -50 146 156Q172 158 178 126Q128 -60 24 -214Z" fill="#b86d22" opacity={0.35} />
    <path d="M2 -218Q42 -50 140 158" stroke="#b06a20" strokeWidth={7} fill="none" />
    <path d="M-170 130Q0 158 170 130" stroke="#b06a20" strokeWidth={6} strokeDasharray="4 16" fill="none" />
    {[[-60, 40], [-30, -40], [-80, 100], [10, 90], [-10, 20], [56, 120], [-40, 130]].map(([q, w], i) => <ellipse key={i} cx={q} cy={w} rx={9} ry={6} fill="#fff0bd" opacity={0.8} />)}
  </g>
);

/* ---- inside the leaf ---- */
/** the view down into the pocket: green daylight through the living leaf, a soft cup of plant fluff, three chicks */
export const Inside: React.FC<{t: number; up: number; gape?: number; asleep?: boolean; yawn?: number}> = ({t, up, gape = 1, asleep, yawn = 0}) => (
  <g strokeLinecap="round" strokeLinejoin="round">
    <defs>
      <radialGradient id="inglow" cx=".5" cy=".36" r=".78">
        <stop offset="0" stopColor="#fbffd2" /><stop offset=".38" stopColor="#d5ee86" /><stop offset=".75" stopColor="#93c654" /><stop offset="1" stopColor="#5d9b3f" />
      </radialGradient>
    </defs>
    <rect x={-200} y={-200} width={2320} height={1480} fill="url(#inglow)" />
    {/* the veins of the leaf, with the sun behind it */}
    <g fill="none" stroke="#f6ffd0" opacity={0.75}>
      <path d="M960 -80Q950 300 960 700" strokeWidth={22} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} strokeWidth={9 - i}>
          <path d={`M958 ${40 + i * 140}Q${700 - i * 20} ${60 + i * 130} ${330 - i * 60} ${-60 + i * 190}`} />
          <path d={`M962 ${40 + i * 140}Q${1220 + i * 20} ${60 + i * 130} ${1590 + i * 60} ${-60 + i * 190}`} />
        </g>
      ))}
    </g>
    {/* the sewn edge, from inside: light comes through the holes */}
    <path d="M1640 -120C1540 200 1560 560 1700 1100L2120 1200V-200Z" fill="#6fae45" stroke={LEAFINK} strokeWidth={9} />
    <path d="M1700 -120C1600 200 1620 560 1760 1100" stroke="#b9dc6b" strokeWidth={10} fill="none" opacity={0.6} />
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i}>
        <path d={`M${1600 - Math.sin(i) * 10} ${60 + i * 175}L${1000 - i * 40} ${330 + i * 170}L${1000 - i * 40} ${400 + i * 170}Z`} fill="#ffffff" opacity={0.16 + 0.05 * sn(t, 2.2, i * 0.2)} />
        <Stitch x={[1622, 1590, 1582, 1598, 1636][i]} y={60 + i * 175} s={2.5} a={-8 + i * 4} seed={i + 3} />
      </g>
    ))}
    <path d="M280 -120C380 200 360 560 200 1100L-200 1200V-200Z" fill="#7fbb4c" stroke={LEAFINK} strokeWidth={9} opacity={0.95} />
    {/* the cup */}
    <ellipse cx={960} cy={1010} rx={840} ry={250} fill="#4d8238" opacity={0.35} />
    <path d={fluff(430, 27, t, 7, 0.13, 1.62, 0.5)} transform="translate(960 880)" fill="#e6d8b8" stroke="#a98f62" strokeWidth={7} />
    <Glow x={960} y={620} r={640} c="#ffffff" o={0.55} />
    {[[560, 830, 3.1, -9], [1360, 830, 3.1, 9], [960, 850, 3.6, 0]].map(([x, y, s, a], i) => (
      <Chick key={i} t={t + i * 0.41} x={x} y={mix(y + 420, y, cl(up * 1.25 - i * 0.12))} s={s} a={a + (asleep ? [10, -10, 0][i] : 0)} gape={asleep ? (i === 1 ? yawn : 0) : gape * (0.88 + 0.12 * Math.sin(t * 10 + i * 2.1))} asleep={asleep} w={3.2} />
    ))}
    {/* the front rim of the cup */}
    <path d={fluff(430, 29, t, 21, 0.15, 1.85, 0.52)} transform="translate(960 1148)" fill="url(#fluffy)" stroke="#a98f62" strokeWidth={7} />
    {[...Array(46)].map((_, i) => {
      const x = 200 + rnd(i) * 1520, y = 970 + rnd(i * 3) * 120 + Math.abs(x - 960) * 0.04;
      return <path key={i} d={`M${x} ${y}q${30 + rnd(i * 5) * 40} ${-26 + rnd(i * 7) * 40} ${80 + rnd(i * 9) * 60} ${-6 + rnd(i) * 16}`} stroke={['#cdb685', '#ffffff', '#e0cda3', '#b99a63'][i % 4]} strokeWidth={5} fill="none" opacity={0.85} />;
    })}
  </g>
);

/** a flower cut open: the nectar sits at the bottom of the tube. The mouth of the flower is at 0,0 and it leans to the left; the nectar is at 330,190 */
export const CutFlower: React.FC<{t: number; x: number; y: number; s?: number; sip?: number}> = ({t, x, y, s = 1, sip = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M430 210Q560 240 640 380" stroke={LEAFINK} strokeWidth={40} fill="none" /><path d="M430 210Q560 240 640 380" stroke="#7fb047" strokeWidth={28} fill="none" />
    {[[-6, 1.05], [-52, 1], [44, 0.95], [-104, 0.95]].map(([g, k], i) => (
      <g key={i} transform={`translate(4 30) rotate(${g}) scale(${k})`}>
        <path d="M-34 0C-120 -90 -150 -220 -96 -300C-60 -330 -30 -300 0 -322C34 -300 66 -330 100 -296C150 -216 118 -90 34 0Z" fill="url(#petal)" stroke="#8d2f36" strokeWidth={8} />
        <path d="M0 -40V-250M-14 -60Q-60 -140 -66 -230M14 -60Q60 -140 70 -230" stroke="#ffd0c6" strokeWidth={7} fill="none" opacity={0.75} />
      </g>
    ))}
    <path d="M0 -50C120 -70 300 20 440 160C470 200 450 260 400 262C260 240 90 200 -30 130Z" fill="url(#petal)" stroke="#8d2f36" strokeWidth={8} />
    {/* the window into the tube */}
    <path d="M20 -8C130 -14 290 64 408 172C428 200 414 232 384 232C270 214 110 170 8 96Z" fill="#fff4ea" stroke="#8d2f36" strokeWidth={6} />
    <path d={`M${mix(190, 262, sip)} ${mix(150, 176, sip)}Q${300} ${mix(128, 160, sip)} ${mix(366, 384, sip)} ${mix(136, 166, sip)}L408 172C428 200 414 232 384 232Q280 214 ${mix(190, 262, sip)} ${mix(150, 176, sip)}Z`} fill="#ffc02e" stroke="#d98a13" strokeWidth={5} />
    <path d={`M${mix(250, 300, sip)} ${mix(158, 178, sip)}q40 -10 80 6`} stroke="#fff3b8" strokeWidth={9} fill="none" />
    <path d="M60 -30Q190 -30 330 80" stroke="#ffd0c6" strokeWidth={8} fill="none" opacity={0.8} />
    <Glow x={330} y={180} r={150} c="#fff0a0" o={0.35 + 0.15 * sn(t, 1.4)} />
  </g>
);
export const Word: React.FC<{x: number; y: number; s: number; c: string; children: string; k?: number}> = ({x, y, s, c, children, k = 1}) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={(s * k) * K} fill={c} stroke="#fffdf7" strokeWidth={s * 0.22} strokeLinejoin="round" paintOrder="stroke">{children}</text>
);
