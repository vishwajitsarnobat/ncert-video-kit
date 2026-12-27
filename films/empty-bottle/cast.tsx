// The cast, props and sets of this film. People and places are painted (pictures.json); Tractor, Squasher, Truck, the
// bottle and the food are drawn here, so that they look the same in every scene and can act.
import React from 'react';
import {PaintedFace, type Head} from './faces';
import {Glow, Pic, back, cl, eio, hOf, mix, pr, rnd, sc, sn, type Mood, type P, type View} from '@kit';
import {Txt, fit, widthOf} from './text';

export const INK = '#2a2036';
export const RED = '#dc2f22';
/** the three sectors keep their colours all through the film: green, purple, orange */
export const SECTOR = {Primary: '#2f9a4c', Secondary: '#7a4cc0', Tertiary: '#e8781c'} as const;
export type Sector = keyof typeof SECTOR;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
/** up and down again between two moments */
export const bump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));
/** a wobble that starts at a and dies down */
export const ring = (t: number, a: number, size = 1, per = 0.22, die = 5) => (t < a ? 0 : Math.sin(((t - a) / per) * Math.PI * 2) * size * Math.exp(-(t - a) * die));

/* ==== MEASURED on the painted pictures. Measure again if the sheets are ever bought again. ==== */
export const HEADS: Record<string, Head> = {
  farmer: {x: 322, y: 212, r: 80, nose: 42, lips: 70, turn: 17, skin: '#cc865a', build: 'woman'},
  farmerup: {x: 380, y: 212, r: 80, nose: 42, lips: 71, turn: 17, skin: '#cc865a', build: 'woman'},
  farmerlaugh: {x: 392, y: 210, r: 80, nose: 41, lips: 69, turn: -17, tilt: 4, skin: '#cc865a', build: 'woman'},
  fix: {x: 326, y: 190, r: 70, nose: 42, lips: 70, turn: 24, skin: '#c07f54', build: 'woman'},
  farida: {x: 394, y: 190, r: 72, nose: 42, lips: 72, turn: -17, skin: '#c07f54', build: 'woman'},
};
const COATS: Head[] = [
  {x: 281, y: 186, r: 76, nose: 33, lips: 55, skin: '#cc865a', build: 'child'},
  {x: 628, y: 193, r: 72, nose: 32, lips: 53, skin: '#cc865a', build: 'child'},
];
/** the six guests, left to right: where each one ends in the picture, and the head in the two moods of the picture */
const SEATS = [[0, 311], [311, 531], [527, 698], [698, 934], [930, 1115], [1112, 1400]];
const GUESTS: Record<'hungry' | 'frozen', Head[]> = {
  hungry: [
    {x: 183, y: 88, r: 40, nose: 22, lips: 38, skin: '#cc8a5e', build: 'grandfather'},
    {x: 416, y: 105, r: 39, nose: 20, lips: 35, skin: '#cc8a5e', build: 'woman'},
    {x: 611, y: 171, r: 41, nose: 17, lips: 28, skin: '#cc8a5e', build: 'child'},
    {x: 819, y: 86, r: 40, nose: 22, lips: 38, skin: '#cc8a5e', build: 'man'},
    {x: 1023, y: 175, r: 40, nose: 17, lips: 28, skin: '#cc8a5e', build: 'child'},
    {x: 1221, y: 109, r: 40, nose: 21, lips: 37, skin: '#cc8a5e', build: 'grandmother'},
  ],
  frozen: [
    {x: 182, y: 88, r: 40, nose: 22, lips: 38, skin: '#cc8a5e', build: 'grandfather'},
    {x: 414, y: 106, r: 39, nose: 20, lips: 35, skin: '#cc8a5e', build: 'woman'},
    {x: 610, y: 174, r: 41, nose: 17, lips: 29, skin: '#cc8a5e', build: 'child'},
    {x: 817, y: 87, r: 40, nose: 22, lips: 38, skin: '#cc8a5e', build: 'man'},
    {x: 1022, y: 179, r: 40, nose: 17, lips: 28, skin: '#cc8a5e', build: 'child'},
    {x: 1226, y: 111, r: 40, nose: 21, lips: 37, skin: '#cc8a5e', build: 'grandmother'},
  ],
};
/** the wheel between Farida's two gloves: its middle and radius, in the pixels of the picture "fix" */
export const GRIP = {x: 762, y: 388, r: 128};
/** the head of the spanner on her shoulder, in the picture "farida" */
export const SPANNER: P = [622, 214];
/* ============================================================================================= */

const skew = (lean: number) => Math.tan((lean * Math.PI) / 180);
export type Who = 'farmer' | 'farmerup' | 'farmerlaugh' | 'fix' | 'farida';
type Feel = {mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; seed?: number};
/** one person. x,y = between the feet; k = size (1 = the picture's own pixels). Nobody walks: they lean (feet stay on the floor) and dip */
export const Person: React.FC<{t: number; id: Who; x: number; y: number; k: number; lean?: number; dip?: number; flip?: boolean} & Feel> = ({t, id, x, y, k, lean = 0, dip = 0, flip, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0, seed = 0.5}) => {
  const W = 1 / sc(id, 1), H = hOf(id, W);
  return (
    <g transform={`translate(${x} ${y}) skewX(${-lean}) scale(${(flip ? -k : k) * (1 + dip * 0.3)} ${k * (1 - dip) * (1 + sn(t, 2.8, seed) * 0.003)}) translate(${-W / 2} ${-H})`}>
      <Pic id={id} x={0} y={0} w={W} />
      <PaintedFace t={t} head={HEADS[id]} mood={mood} was={was} p={pr(t, since, since + 0.22, eio)} lx={flip ? -lx : lx} ly={ly} seed={seed} />
    </g>
  );
};
/** where a pixel of a person's picture lands */
export const at = (id: Who, x: number, y: number, k: number, px: number, py: number, lean = 0): P => {
  const W = 1 / sc(id, 1), up = (hOf(id, W) - py) * k;
  return [x + (px - W / 2) * k + up * skew(lean), y - up];
};
/** two children who know what is coming */
export const Raincoats: React.FC<{t: number; x: number; y: number; k: number} & Feel> = ({t, x, y, k, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0}) => {
  const W = 1 / sc('raincoats', 1);
  return (
    <g transform={`translate(${x} ${y}) scale(${k}) translate(${-W / 2} ${-hOf('raincoats', W)})`}>
      <Pic id="raincoats" x={0} y={0} w={W} />
      {COATS.map((h, i) => <PaintedFace key={i} t={t} head={h} mood={mood} was={was} p={pr(t, since, since + 0.22)} lx={lx} ly={ly} seed={[0.25, 0.8][i]} />)}
    </g>
  );
};

/* red hair, standing up. In the pixels of a guest's head with r = 40 */
const RedHair: React.FC<{t: number; h: Head; k: number; i: number}> = ({t, h, k, i}) => {
  const n = 9, w = 50, child = h.build === 'child' ? 0.92 : 1;
  const top = [...Array(n)].map((_, j) => {
    const u = (j / (n - 1)) * 2 - 1, g = u * 62 * (Math.PI / 180), R = (92 + 34 * rnd(j * 3 + i * 7) - Math.abs(u) * 18) * mix(0.55, 1, k), s = sn(t, 0.9, rnd(j + i)) * 2.4;
    return [Math.sin(g) * R + s, 6 - Math.cos(g) * R] as P;
  });
  let d = `M${-w + 2} 6Q${-w - 9} -16 ${top[0][0]} ${top[0][1]}`;
  for (let j = 1; j < n; j++) {
    const a = top[j - 1], b = top[j], mx = (a[0] + b[0]) / 2 * 0.72, my = (a[1] + b[1]) / 2 * 0.62;
    d += `Q${(a[0] + mx) / 2 + 3} ${(a[1] + my) / 2 + 5} ${mx} ${my}Q${(b[0] + mx) / 2 - 3} ${(b[1] + my) / 2 + 5} ${b[0]} ${b[1]}`;
  }
  const line = h.build === 'child' ? -21 : -37;
  d += `Q${w + 9} -16 ${w - 2} 6Q${w - 8} ${line + 8} ${w - 20} ${line + 1}Q${15} ${line - 9} 6 ${line + 3}Q0 ${line - 6} -8 ${line + 2}Q-18 ${line - 8} ${-w + 19} ${line + 2}Q${-w + 7} ${line + 8} ${-w + 2} 6Z`;
  return (
    <g transform={`translate(${h.x} ${h.y}) scale(${child} ${child * k})`} strokeLinejoin="round">
      <path d={d} fill="url(#kRed)" stroke="#7d1512" strokeWidth={3} />
      {[1, 3, 5, 7].map((j) => <path key={j} d={`M${top[j][0] * 0.86} ${top[j][1] * 0.86}Q${top[j][0] * 0.74 - 3} ${top[j][1] * 0.72} ${top[j][0] * 0.66} ${top[j][1] * 0.62}`} stroke="#ff9d84" strokeWidth={4} strokeLinecap="round" fill="none" />)}
    </g>
  );
};
/* flecks on clothes: never on a face */
const FLECKS: P[][] = [[[120, 210], [245, 250], [190, 300]], [[380, 250], [480, 240]], [[580, 280], [650, 300]], [[760, 220], [875, 240], [820, 300]], [[985, 300], [1070, 270]], [[1180, 260], [1290, 250]]];
/** the party guests on their bench. x,y = middle, floor; k = size. lean: how far each one leans towards us, 0..1 */
export const Guests: React.FC<{t: number; x: number; y: number; k: number; id?: 'hungry' | 'frozen'; moods: Mood[] | Mood; was?: Mood; since?: number; look?: P | ((i: number) => P); lean?: number | ((i: number) => number); hair?: number; miss?: number[]; wig?: {up: number; a: number; dx: number}; jump?: (i: number) => number}> = ({t, x, y, k, id = 'hungry', moods, was, since = 0, look = [0, 0], lean = 0, hair = 0, miss = [], wig, jump}) => (
  <g transform={`translate(${x} ${y}) scale(${k}) translate(-700 ${-hOf(id, 1400)})`}>
    {/* back to front, so that nobody's shoulder is cut */}
    {[0, 1, 3, 5, 2, 4].map((i) => {
      if (miss.includes(i)) return null;
      const h = GUESTS[id][i], m = Array.isArray(moods) ? moods[i] : moods, l = typeof lean === 'function' ? lean(i) : lean, [lx, ly] = typeof look === 'function' ? look(i) : look, q = 1 + l * 0.07, up = jump ? jump(i) : 0;
      return (
        <g key={i} transform={`translate(${h.x} ${410 + l * 16 - up}) scale(${q} ${q * (1 + sn(t, 2.7, i * 0.21) * 0.004)}) rotate(${sn(t, 3.7, i * 0.3) * 0.5}) translate(${-h.x} -410)`}>
          <clipPath id={`seat${id}${i}`}><rect x={SEATS[i][0]} y={0} width={SEATS[i][1] - SEATS[i][0]} height={650} /></clipPath>
          <g clipPath={`url(#seat${id}${i})`}><Pic id={id} x={0} y={0} w={1400} /></g>
          {i === 0 && wig && wig.up > 0 && <Bald h={h} />}
          <PaintedFace t={t} head={h} mood={m} was={was ?? m} p={pr(t, since + i * 0.03, since + 0.2 + i * 0.03)} lx={lx} ly={ly} seed={0.13 + i * 0.17} />
          {i === 0 && wig && wig.up > 0 && <Wig x={h.x + wig.dx} y={h.y - wig.up} a={wig.a} />}
          {hair > 0 && FLECKS[i].map(([a, b], j) => <path key={j} d={blob(9 + 6 * rnd(i + j), 9, i * 5 + j)} transform={`translate(${a} ${b}) scale(${cl(hair)})`} fill={RED} />)}
          {hair > 0 && <RedHair t={t} h={h} k={hair} i={i} />}
        </g>
      );
    })}
  </g>
);
const Bald: React.FC<{h: Head}> = ({h}) => (
  <g transform={`translate(${h.x} ${h.y})`}>
    <path d="M-51 4Q-58 -76 0 -80Q58 -76 51 4L39 12Q42 -30 30 -44L-30 -44Q-42 -30 -39 12Z" fill="#cf8f63" stroke="#6b3a1e" strokeWidth={2.5} strokeLinejoin="round" />
    <path d="M-40 6V-46H40V6Z" fill="#cc8a5e" />
    <path d="M-22 -62Q-8 -72 8 -70" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.75} />
  </g>
);
export const Wig: React.FC<{x: number; y: number; a: number; s?: number}> = ({x, y, a, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <path d="M-54 10Q-66 -56 -20 -76Q10 -88 36 -70Q64 -54 54 10L42 6Q44 -14 34 -26Q0 -14 -30 -28Q-42 -14 -42 6Z" fill="#d4d7dc" stroke="#74777f" strokeWidth={3} />
    <path d="M-34 -46Q-10 -66 18 -62M-46 -18Q-44 -38 -34 -48M46 -18Q46 -38 32 -50M-14 -34Q2 -46 22 -42" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);

/* ---- colours, one <Paint/> in every scene ---- */
const G2: React.FC<{id: string; c: string[]}> = ({id, c}) => (
  <radialGradient id={id} cx=".36" cy=".24" r=".95">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</radialGradient>
);
const V2: React.FC<{id: string; c: string[]; h?: boolean}> = ({id, c, h}) => (
  <linearGradient id={id} x1="0" x2={h ? 1 : 0} y1="0" y2={h ? 0 : 1}>{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</linearGradient>
);
export const Paint: React.FC = () => (
  <defs>
    <V2 id="mGreen" c={['#9be35e', '#53bf46', '#2b8f43']} />
    <V2 id="mPurple" c={['#c79bf4', '#9560d6', '#6738ab']} />
    <V2 id="mOrange" c={['#ffc05a', '#fb9330', '#dd6716']} />
    <V2 id="mRed" c={['#ff6b50', '#e23a28', '#b51d1a']} />
    <V2 id="mSteel" c={['#ffffff', '#cfdbe6', '#8ea3b8']} />
    <V2 id="mSteelH" h c={['#8ea3b8', '#f4f9fd', '#a9bccd']} />
    <V2 id="mGlass" c={['#e9fbff', '#aee3f5', '#7cc6e6']} />
    <V2 id="mGold" c={['#fff0b0', '#ffcc3f', '#dd9a1c']} />
    <V2 id="mTyre" c={['#5a5670', '#3a354d', '#28223a']} />
    <V2 id="mCloth" c={['#ffffff', '#fbf7f0', '#dfe3ee']} />
    <V2 id="mWood" c={['#dca566', '#b87a3f', '#95592a']} />
    <G2 id="kRed" c={['#ff7b5c', '#e43a27', '#b01c18']} />
    <G2 id="kTom" c={['#ff9a78', '#f04a30', '#c4231c']} />
    <G2 id="kSam" c={['#ffe39a', '#f2b14a', '#c9782a']} />
    <G2 id="kBird" c={['#fff3a0', '#ffd23a', '#f0a122']} />
    <G2 id="kSnail" c={['#ffd0b8', '#f08d74', '#c65b56']} />
    <symbol id="sSam" viewBox="-60 -100 120 110" overflow="visible"><SamShape /></symbol>
    <symbol id="sTom" viewBox="-50 -96 100 100" overflow="visible"><TomShape /></symbol>
  </defs>
);

/* ---- food ---- */
const SamShape: React.FC = () => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d="M-52 -6Q-58 -14 -50 -24L-10 -86Q0 -98 10 -86L50 -24Q58 -14 52 -6Q48 2 34 2Q0 8 -34 2Q-48 2 -52 -6Z" fill="url(#kSam)" stroke="#7b4215" strokeWidth={5} />
    <path d="M-2 -88Q10 -54 34 -10" stroke="#a8641f" strokeWidth={4.5} fill="none" opacity={0.7} />
    <path d="M-44 -10q7 -8 14 0t14 0t14 0t14 0t14 0t12 0" stroke="#a8641f" strokeWidth={4} fill="none" opacity={0.75} />
    <path d="M-34 -28L-9 -66" stroke="#fff3c4" strokeWidth={7} opacity={0.75} />
  </g>
);
const TomShape: React.FC = () => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 -74Q22 -88 38 -68Q52 -48 42 -22Q30 2 0 2Q-30 2 -42 -22Q-52 -48 -38 -68Q-22 -88 0 -74Z" fill="url(#kTom)" stroke="#7d1512" strokeWidth={5} />
    <path d="M0 -76L-26 -84L-16 -68L-28 -56L-6 -62L4 -48L9 -63L30 -58L17 -70L26 -84Z" fill="#4fae43" stroke="#22662f" strokeWidth={3.5} />
    <path d="M0 -76Q0 -90 9 -95" stroke="#22662f" strokeWidth={7} fill="none" />
    <path d="M-31 -50Q-34 -34 -25 -20" stroke="#fff" strokeWidth={7} fill="none" opacity={0.75} />
  </g>
);
/** x,y = the bottom middle; w = width */
export const Samosa: React.FC<{x: number; y: number; w?: number; a?: number; o?: number}> = ({x, y, w = 110, a = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${w / 110})`} opacity={o}><use href="#sSam" x={-60} y={-100} width={120} height={110} /></g>
);
export const Tomato: React.FC<{x: number; y: number; w?: number; a?: number; sq?: number}> = ({x, y, w = 96, a = 0, sq = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${(w / 96) * (1 + sq * 0.6)} ${(w / 96) * (1 - sq)}) rotate(${a} 0 -40)`}><use href="#sTom" x={-50} y={-96} width={100} height={100} /></g>
);
/** a pile of samosas on a silver dish: x,y = the middle of its foot */
export const Pyramid: React.FC<{x: number; y: number; rows: number; w?: number; t?: number; hop?: number}> = ({x, y, rows, w = 74, hop = 0}) => (
  <g>
    <path d={`M${x - rows * w * 0.42 - 34} ${y - 20}H${x + rows * w * 0.42 + 34}Q${x + rows * w * 0.34} ${y + 2} ${x} ${y + 2}Q${x - rows * w * 0.34} ${y + 2} ${x - rows * w * 0.42 - 34} ${y - 20}Z`} fill="url(#mSteel)" stroke={INK} strokeWidth={4} />
    {[...Array(rows)].map((_, r) => [...Array(rows - r)].map((__, c) => (
      <Samosa key={r + '_' + c} x={x + (c - (rows - r - 1) / 2) * w * 0.84 + (rnd(r * 9 + c) - 0.5) * 6} y={y - 16 - r * w * 0.56 - hop * r * 3} w={w} a={(rnd(r * 5 + c * 3) - 0.5) * 9} />
    )))}
  </g>
);
/** many tomatoes in a heap that fills everything below `top`; it is a sea of them, so the rows bob */
export const TomatoSea: React.FC<{t: number; top: (x: number) => number; w?: number; x0?: number; x1?: number; rows?: number; seed?: number}> = ({t, top, w = 92, x0 = -40, x1 = 1960, rows = 6, seed = 0}) => (
  <g>
    <path d={`M${x0} 1300V${top(x0) + 50}` + [...Array(21)].map((_, i) => { const x = mix(x0, x1, i / 20); return `L${x} ${top(x) + 50}`; }).join('') + `L${x1} 1300Z`} fill="#b3241c" />
    {[...Array(rows)].map((_, r) => {
      const n = Math.ceil((x1 - x0) / (w * 0.86));
      return [...Array(n)].map((__, c) => {
        const x = x0 + (c + (r % 2) * 0.5) * w * 0.86 + (rnd(c + r * 31 + seed) - 0.5) * 16, y = top(x) + 66 + r * w * 0.62 + sn(t, 1.7, rnd(c * 3 + r + seed)) * 4 + (rnd(c * 7 + r * 5) - 0.5) * 16;
        return y > 1240 ? null : <Tomato key={r + '_' + c} x={x} y={y} w={w * (0.9 + 0.24 * rnd(c * 5 + r))} a={(rnd(c + r * 3 + seed) - 0.5) * 90} />;
      });
    })}
  </g>
);
export const Basket: React.FC<{x: number; y: number; s?: number; n?: number; a?: number}> = ({x, y, s = 1, n = 5, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    {n > 0 && [[-46, -76], [0, -84], [46, -76], [-24, -98], [24, -98]].slice(0, n).map(([a1, b], i) => <Tomato key={i} x={a1} y={b + 14} w={62} a={i * 37 - 60} />)}
    <path d="M-84 -78H84L64 0Q0 8 -64 0Z" fill="url(#mWood)" stroke={INK} strokeWidth={5} />
    <path d="M-76 -54H76M-71 -32H71M-66 -12H66M-48 -76L-38 0M-16 -76L-12 4M16 -76L12 4M48 -76L38 0" stroke="#7a4823" strokeWidth={4} opacity={0.7} />
    <rect x={-92} y={-88} width={184} height={18} rx={9} fill="#e3b173" stroke={INK} strokeWidth={5} />
  </g>
);

/* ---- ketchup ---- */
/** a round splash with n arms */
export const blob = (r: number, n: number, seed = 0, deep = 0.42) => {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, b = ((i + 0.5) / n) * Math.PI * 2, R = r * (1 + deep * rnd(i * 3 + seed)), q = r * (0.7 + 0.12 * rnd(i + seed)), w = (Math.PI / n) * 0.62;
    const p = (g: number, l: number) => `${(Math.cos(g) * l).toFixed(1)} ${(Math.sin(g) * l).toFixed(1)}`;
    d += (i ? 'L' : 'M') + p(a - w * 0.8, R * 0.93) + `Q${p(a, R * 1.12)} ${p(a + w * 0.8, R * 0.93)}Q${p(a + w * 1.4, q * 0.96)} ${p(b, q)}Q${p(b + w * 1.0, q * 0.96)} ${p(((i + 1) / n) * Math.PI * 2 - w * 0.8, r * (1 + deep * rnd(((i + 1) % n) * 3 + seed)) * 0.93)}`;
  }
  return d + 'Z';
};
/** a splat that bursts open at a; run = how far it has slid down */
export const Splat: React.FC<{t: number; a: number; x: number; y: number; r: number; seed?: number; n?: number; b?: number; flat?: number}> = ({t, a, x, y, r, seed = 0, n = 13, b = 1e9, flat = 1}) => {
  if (t < a || t > b + 0.25) return null;
  const k = pr(t, a, a + 0.22, back) * (1 - pr(t, b, b + 0.25));
  return (
    <g transform={`translate(${x} ${y}) scale(${k} ${k * flat})`}>
      <path d={blob(r, n, seed)} fill="url(#kRed)" stroke="#8f1714" strokeWidth={5} strokeLinejoin="round" />
      <path d={`M${-r * 0.5} ${-r * 0.2}Q${-r * 0.4} ${-r * 0.52} ${-r * 0.05} ${-r * 0.55}`} stroke="#ffc2ad" strokeWidth={r * 0.09} strokeLinecap="round" fill="none" opacity={0.9} />
      <circle cx={r * 0.2} cy={-r * 0.46} r={r * 0.05} fill="#ffc2ad" />
    </g>
  );
};
/** drops that fly out from a point */
export const Drops: React.FC<{t: number; a: number; x: number; y: number; n?: number; v?: number; g?: number; seed?: number; r?: number; up?: number; wide?: number; c?: string}> = ({t, a, x, y, n = 22, v = 900, g = 2200, seed = 0, r = 15, up = 0.5, wide = 1, c = 'url(#kRed)'}) => {
  const d = t - a;
  if (d < 0 || d > 1.6) return null;
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const an = rnd(i + seed) * 6.28, sp = v * (0.35 + 0.65 * rnd(i * 3 + seed)), X = x + Math.cos(an) * sp * d * wide, Y = y + (Math.sin(an) * 0.8 - up) * sp * d + (g * d * d) / 2, R = r * (0.5 + rnd(i * 7)), vx = Math.cos(an) * sp * wide, vy = (Math.sin(an) * 0.8 - up) * sp + g * d;
        return Y > 1250 ? null : <path key={i} d="M-1.7 0Q-.4 -.9 .5 -.8A.8 .8 0 0 1 .5 .8Q-.4 .9 -1.7 0Z" transform={`translate(${X} ${Y}) rotate(${(Math.atan2(vy, vx) * 180) / Math.PI}) scale(${R})`} fill={c} stroke="#8f1714" strokeWidth={0.2} />;
      })}
    </g>
  );
};
/** a small cloud of air */
export const Puff: React.FC<{t: number; a: number; x: number; y: number; r?: number; dx?: number; dy?: number; d?: number; o?: number}> = ({t, a, x, y, r = 40, dx = 0, dy = 40, d = 0.9, o = 0.95}) => {
  const p = (t - a) / d;
  if (p < 0 || p > 1) return null;
  const e = 1 - (1 - p) ** 3;
  return (
    <g transform={`translate(${x + dx * e} ${y + dy * e}) scale(${(r / 40) * mix(0.3, 1.25, e)})`} opacity={o * cl((1 - p) * 2.2)}>
      <path d="M-44 10Q-60 -16 -34 -26Q-26 -52 2 -42Q26 -54 36 -28Q62 -20 48 8Q40 30 14 24Q-6 38 -24 24Q-42 26 -44 10Z" fill="#ffffff" stroke="#8fb3c9" strokeWidth={4} />
      <path d="M-20 -8q8 -12 20 -4M10 8q12 2 16 -8" stroke="#b9d3e2" strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
  );
};

/* ---- a face for a machine or a bottle ---- */
export type Feels = 'calm' | 'proud' | 'happy' | 'laugh' | 'shock' | 'angry' | 'sad' | 'guilty' | 'sleepy' | 'strain' | 'sly' | 'shut';
type ML = {o: number; ang: number; low: number; ps: number; sm: number; gp: number; w: number; by: number; ba: number};
const ml = (q: Partial<ML>): ML => ({o: 0.94, ang: 0, low: 0.04, ps: 1, sm: 6, gp: 0, w: 1, by: 0, ba: 0, ...q});
const FEEL: Record<Feels, ML> = {
  calm: ml({}),
  proud: ml({o: 0.66, ang: 5, low: 0.14, sm: 13, w: 1.15, by: 5, ba: -8}),
  happy: ml({o: 1, low: 0.16, sm: 11, gp: 15, w: 1.2, by: 5, ba: -6}),
  laugh: ml({o: 0, low: 0.4, sm: 12, gp: 26, w: 1.3, by: 9, ba: -8}),
  shock: ml({o: 1.12, ps: 0.55, low: 0, sm: 0, gp: 20, w: 0.6, by: 20, ba: -6}),
  angry: ml({o: 0.74, ang: 17, low: 0.12, sm: -10, gp: 7, w: 1.05, by: -7, ba: 20}),
  sad: ml({o: 0.72, ang: -15, low: 0.06, sm: -10, w: 0.85, by: 3, ba: -20}),
  guilty: ml({o: 0.92, ang: -10, ps: 0.85, sm: -4, w: 0.6, by: 9, ba: -17}),
  sleepy: ml({o: 0.44, ang: 2, low: 0.08, sm: 6, w: 0.85}),
  strain: ml({o: 0.3, ang: 12, low: 0.3, sm: -2, gp: 9, w: 1.15, by: -8, ba: 16}),
  sly: ml({o: 0.6, ang: 7, low: 0.2, sm: 10, w: 1, by: 2, ba: 5}),
  shut: ml({o: 0, low: 0, sm: 4, w: 0.7}),
};
export type FaceBits = {mood?: Feels; was?: Feels; since?: number; lx?: number; ly?: number; seed?: number};
const feel = (t: number, {mood = 'calm', was = mood, since = 0}: FaceBits) => {
  const p = pr(t, since, since + 0.18, eio), a = FEEL[was], b = FEEL[mood];
  return Object.fromEntries(Object.keys(b).map((k) => [k, mix(a[k as keyof ML], b[k as keyof ML], p)])) as ML;
};
const blinkOf = (t: number, seed: number) => {
  const beat = 2.9 + seed, q = (t + seed * 5.3) % beat;
  return q < 0.2 ? Math.sin((q / 0.2) * Math.PI) : 0;
};
/** eyes at -d and +d round 0,0, radius r */
const Eyes: React.FC<{t: number; m: ML; d: number; r: number; lx: number; ly: number; seed: number; lid: string; ry?: number}> = ({t, m, d, r, lx, ly, seed, lid, ry = 1.12}) => {
  const id = React.useId().replace(/\W/g, ''), b = blinkOf(t, seed), o = m.o * (1 - b), R = r * ry;
  return (
    <g>
      {[-1, 1].map((e) => {
        const big = Math.max(1, m.o);
        return (
          <g key={e} transform={`translate(${e * d} 0) scale(${big})`}>
            {o < 0.12 ? (
              <>
                <ellipse rx={r} ry={R} fill={lid} stroke={INK} strokeWidth={r * 0.13} />
                <path d={`M${-r * 0.72} ${m.low > 0.2 ? r * 0.2 : -r * 0.05}Q0 ${m.low > 0.2 ? -r * 0.62 : r * 0.5} ${r * 0.72} ${m.low > 0.2 ? r * 0.2 : -r * 0.05}`} stroke={INK} strokeWidth={r * 0.2} fill="none" strokeLinecap="round" />
              </>
            ) : (
              <>
                <clipPath id={id + e}><ellipse rx={r} ry={R} /></clipPath>
                <g clipPath={`url(#${id + e})`}>
                  <rect x={-r} y={-R} width={2 * r} height={2 * R} fill="#fffdf6" />
                  <g transform={`translate(${cl(lx, -1, 1) * r * 0.4 - e * r * 0.05} ${cl(ly, -1, 1) * R * 0.38})`}>
                    <ellipse rx={r * 0.52 * m.ps} ry={r * 0.58 * m.ps} fill="#241a33" />
                    <circle cx={r * 0.18 * m.ps} cy={-r * 0.22 * m.ps} r={r * 0.17} fill="#fff" />
                    <circle cx={-r * 0.18 * m.ps} cy={r * 0.2 * m.ps} r={r * 0.08} fill="#fff" opacity={0.8} />
                  </g>
                  <g transform={`rotate(${e * -m.ang})`}>
                    <rect x={-2 * r} y={-3 * R} width={4 * r} height={2 * R + 2 * R * (1 - cl(o))} fill={lid} />
                    <path d={`M${-2 * r} ${-R + 2 * R * (1 - cl(o))}H${2 * r}`} stroke={INK} strokeWidth={r * 0.14} />
                  </g>
                  {m.low > 0.06 && <g><rect x={-2 * r} y={R - 2 * R * m.low} width={4 * r} height={3 * R} fill={lid} /><path d={`M${-2 * r} ${R - 2 * R * m.low}H${2 * r}`} stroke={INK} strokeWidth={r * 0.1} /></g>}
                </g>
                <ellipse rx={r} ry={R} fill="none" stroke={INK} strokeWidth={r * 0.13} />
              </>
            )}
          </g>
        );
      })}
    </g>
  );
};
const Mouth: React.FC<{m: ML; w: number; k?: number}> = ({m, w, k = 1}) => {
  const id = React.useId().replace(/\W/g, ''), h = (w / 2) * m.w, a = -m.sm * k, sag = m.sm * k, deep = sag + m.gp * 1.7 * k, up = sag - (m.w < 0.8 ? m.gp * k : 0);
  const bowl = `M${-h} ${a}Q0 ${up * 2 - a * 0.6} ${h} ${a}Q${h * 0.86} ${deep} 0 ${deep}Q${-h * 0.86} ${deep} ${-h} ${a}Z`;
  return m.gp > 2 ? (
    <g strokeLinejoin="round">
      <clipPath id={id}><path d={bowl} /></clipPath>
      <path d={bowl} fill="#6b1430" />
      <g clipPath={`url(#${id})`}>
        <ellipse cy={deep} rx={h * 0.6} ry={m.gp * 0.8 * k} fill="#ff7a72" />
        {m.w > 0.85 && <path d={`M${-h} ${a - 20}H${h}V${a + 8 * k}Q0 ${up * 2 - a * 0.6 + 14 * k} ${-h} ${a + 8 * k}Z`} fill="#fff" />}
      </g>
      <path d={bowl} fill="none" stroke={INK} strokeWidth={6 * k} />
    </g>
  ) : <path d={`M${-h} ${a}Q0 ${sag * 2 - a * 0.6} ${h} ${a}`} fill="none" stroke={INK} strokeWidth={8 * k} strokeLinecap="round" />;
};
/** sunglasses that drop on */
const Shades: React.FC<{d: number; r: number; k: number}> = ({d, r, k}) => k <= 0 ? null : (
  <g transform={`translate(0 ${(1 - k) * -r * 9}) rotate(${(1 - k) * 25})`} strokeLinejoin="round">
    <path d={`M${-d - r * 1.3} ${-r * 0.85}H${d + r * 1.3}Q${d + r * 1.35} ${r * 1.15} ${d} ${r * 1.15}Q${d - r * 1.05} ${r * 1.1} ${d - r * 1.05} ${-r * 0.2}H${-d + r * 1.05}Q${-d + r * 1.05} ${r * 1.1} ${-d} ${r * 1.15}Q${-d - r * 1.35} ${r * 1.15} ${-d - r * 1.3} ${-r * 0.85}Z`} fill="#2b2450" stroke="#fff4d0" strokeWidth={r * 0.12} />
    <path d={`M${-d - r * 0.7} ${-r * 0.5}l${r * 0.6} ${r * 1.1}M${d - r * 0.6} ${-r * 0.5}l${r * 0.6} ${r * 1.1}`} stroke="#8fc6ff" strokeWidth={r * 0.2} strokeLinecap="round" />
  </g>
);

/* ---- wheels and arms ---- */
export const Wheel: React.FC<{x: number; y: number; r: number; a?: number; red?: boolean; hub?: string; face?: number; t?: number}> = ({x, y, r, a = 0, red, hub = 'url(#mGold)', face = 0, t = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    <g transform={`rotate(${a}) scale(${r / 100})`}>
      {[...Array(14)].map((_, i) => <rect key={i} x={-13} y={-104} width={26} height={24} rx={6} fill={red ? '#8f1714' : '#28223a'} transform={`rotate(${(i * 360) / 14})`} />)}
      <circle r={94} fill={red ? 'url(#mRed)' : 'url(#mTyre)'} stroke={red ? '#7d1512' : '#1d182b'} strokeWidth={6} />
      <circle r={56} fill={red ? 'url(#kRed)' : hub} stroke={INK} strokeWidth={6} />
      {!face && [0, 72, 144, 216, 288].map((q) => <rect key={q} x={-7} y={-50} width={14} height={34} rx={7} fill={red ? '#8f1714' : '#b8781a'} transform={`rotate(${q})`} />)}
      {!face && <circle r={15} fill="#fff6d8" stroke={INK} strokeWidth={5} />}
    </g>
    <path d={`M${-r * 0.7} ${-r * 0.42}A${r * 0.82} ${r * 0.82} 0 0 1 ${-r * 0.1} ${-r * 0.81}`} stroke="#fff" strokeWidth={r * 0.07} fill="none" opacity={0.4} strokeLinecap="round" />
    {face > 0 && (
      <g transform={`scale(${r / 100})`}>
        {[-18, 18].map((q) => <g key={q}><circle cx={q} cy={-12} r={13} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={q + 5} cy={-10} r={6} fill={INK} /></g>)}
        <circle cx={6} cy={20} r={7 + sn(t, 0.3) * 1.5} fill="#6b1430" stroke={INK} strokeWidth={4} />
      </g>
    )}
  </g>
);
const Arm: React.FC<{a: P; b: P; c: string; sag?: number; fist?: boolean; flip?: boolean}> = ({a, b, c, sag = 46, fist}) => {
  const d = `M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + sag} ${b[0]} ${b[1]}`, side = b[0] >= a[0] ? 1 : -1;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={INK} strokeWidth={26} fill="none" /><path d={d} stroke={c} strokeWidth={17} fill="none" />
      <path d={d} stroke="#fff" strokeWidth={17} fill="none" strokeDasharray="3 14" opacity={0.35} strokeLinecap="butt" />
      <g transform={`translate(${b[0]} ${b[1]}) scale(${side} 1)`}>
        {fist ? <path d="M-20 -14Q-10 -28 10 -24Q26 -20 24 0Q24 22 4 24Q-20 24 -22 4Z" fill="#fff" stroke={INK} strokeWidth={5} /> : (
          <><path d="M-18 -10Q-8 -26 6 -22L34 -28Q46 -28 42 -16L22 -6L40 0Q46 10 34 14L18 14Q4 26 -12 20Q-24 8 -18 -10Z" fill="#fff" stroke={INK} strokeWidth={5} /><path d="M2 -20Q0 -38 12 -40Q22 -36 16 -20Z" fill="#fff" stroke={INK} strokeWidth={5} /></>
        )}
      </g>
    </g>
  );
};
export type Machine = FaceBits & {t: number; x: number; y: number; s?: number; flip?: boolean; a?: number; sq?: number; up?: number; roll?: number; red?: boolean; shades?: number; plate?: number; hands?: (P | null)[]; fist?: boolean; shadow?: boolean};
/** where a point of a machine's own drawing is in the scene */
export const onM = (m: {x: number; y: number; s?: number; flip?: boolean; a?: number; sq?: number; up?: number}, px: number, py: number): P => {
  const s = m.s ?? 1, sq = m.sq ?? 0, X = px * s * (1 + sq * 0.4) * (m.flip ? -1 : 1), Y = py * s * (1 - sq), g = ((m.a ?? 0) * Math.PI) / 180;
  return [m.x + X * Math.cos(g) - Y * Math.sin(g), m.y - (m.up ?? 0) + X * Math.sin(g) + Y * Math.cos(g)];
};
/** a point of the scene in a machine's own drawing */
const inM = (m: {x: number; y: number; s?: number; flip?: boolean; a?: number; sq?: number; up?: number}, [wx, wy]: P): P => {
  const s = m.s ?? 1, sq = m.sq ?? 0, g = (-(m.a ?? 0) * Math.PI) / 180, X = wx - m.x, Y = wy - m.y + (m.up ?? 0);
  return [((X * Math.cos(g) - Y * Math.sin(g)) / (s * (1 + sq * 0.4))) * (m.flip ? -1 : 1), (X * Math.sin(g) + Y * Math.cos(g)) / (s * (1 - sq))];
};
const Body: React.FC<{m: Machine; w: number; children: any}> = ({m, w, children}) => {
  const {x, y, s = 1, flip, a = 0, sq = 0, up = 0, shadow = true} = m;
  return (
    <g>
      {shadow && <ellipse cx={x} cy={y} rx={Math.max(20, w * s - up * 0.3)} ry={Math.max(5, 20 * s - up * 0.03)} fill="#33406e" opacity={0.26} />}
      <g transform={`translate(${x} ${y - up}) rotate(${a}) scale(${(flip ? -s : s) * (1 + sq * 0.4)} ${s * (1 - sq)})`} strokeLinejoin="round" strokeLinecap="round">{children}</g>
    </g>
  );
};
/** writing on something that may be flipped: it never comes out mirrored */
const Right: React.FC<{flip?: boolean; x: number; y: number; children: any}> = ({flip, x, y, children}) => <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>{children}</g>;
/** a number plate that swings down from two screws */
const Plate: React.FC<{t: number; k: number; q: string; s?: number}> = ({k, q, s = 58}) => {
  const w = widthOf(q, s) + s * 0.9, h = s * 1.32;
  return k <= 0 ? null : (
    <g transform={`scale(${Math.max(0.01, k)})`}>
      <rect x={-w / 2} y={-h / 2 + 7} width={w} height={h} rx={12} fill={INK} opacity={0.25} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} fill="#fff8dc" stroke={INK} strokeWidth={6} />
      <rect x={-w / 2 + 8} y={-h / 2 + 8} width={w - 16} height={h - 16} rx={7} fill="none" stroke={INK} strokeWidth={2.5} opacity={0.6} />
      {[-1, 1].map((d) => <circle key={d} cx={d * (w / 2 - 15)} cy={0} r={5} fill="#9fb0c0" stroke={INK} strokeWidth={2} />)}
      <Txt x={0} y={s * 0.35} s={s} c={INK}>{q}</Txt>
    </g>
  );
};
/** a flag on a pole; x,y = the foot of the pole */
export const Flag: React.FC<{t: number; x: number; y: number; q: Sector; k?: number; s?: number; h?: number; flip?: boolean; a?: number}> = ({t, x, y, q, k = 1, s = 56, h = 190, flip, a = 0}) => {
  if (k <= 0) return null;
  const w = widthOf(q, s) + s * 1.1, H = s * 1.7, wv = (u: number) => sn(t, 1.5, -u * 0.7) * 7 * u, d = `M0 0Q${w * 0.3} ${wv(0.3) * 1.6} ${w * 0.55} ${wv(0.55)}T${w} ${wv(1)}V${H + wv(1)}Q${w * 0.8} ${H + wv(0.8) * 1.4} ${w * 0.55} ${H + wv(0.55)}T0 ${H}Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k})`} strokeLinejoin="round">
      <path d={`M0 0V${-h}`} stroke={INK} strokeWidth={15} strokeLinecap="round" /><path d={`M0 0V${-h}`} stroke="#f6d27a" strokeWidth={7} strokeLinecap="round" />
      <circle cy={-h - 6} r={11} fill="url(#mGold)" stroke={INK} strokeWidth={4} />
      <g transform={`translate(5 ${-h + 4})`}>
        <path d={d} transform="translate(5 9)" fill={INK} opacity={0.18} />
        <path d={d} fill={SECTOR[q]} stroke={INK} strokeWidth={5.5} />
        <path d={`M12 12Q${w * 0.3} ${12 + wv(0.3) * 1.6} ${w * 0.55} ${12 + wv(0.55)}T${w - 12} ${12 + wv(1)}`} stroke="#fff" strokeWidth={5} opacity={0.4} fill="none" strokeLinecap="round" />
        <g transform={`translate(${w / 2} ${H / 2 + wv(0.5)}) rotate(${wv(1) * 0.35}) scale(${flip ? -1 : 1} 1)`}><Txt x={0} y={s * 0.35 + 3} s={s} c="rgba(30,15,40,.35)">{q}</Txt><Txt x={0} y={s * 0.35} s={s} c="#fffdf2">{q}</Txt></g>
      </g>
    </g>
  );
};

/* ---- Tractor: small, round, green, with exhaust pipes for eyebrows. About 420 wide and 400 tall; he looks to the right ---- */
export const Tractor: React.FC<Machine & {flag?: number; lost?: boolean; smoke?: number; load?: number; spot?: number; wheelA?: number}> = (p) => {
  const {t, lx = 0.3, ly = 0, seed = 0.2, roll = 0, red, shades = 0, plate = 0, hands, flag = 0, lost, smoke = 0.4, flip, spot: dab = 0} = p, m = feel(t, p), g = red ? 'url(#mRed)' : 'url(#mGreen)', lid = red ? '#c22a20' : '#3ba545', dk = red ? '#a51d18' : '#1f7a3b', putt = sn(t, 0.21, seed) * 1.6;
  return (
    <Body m={p} w={225}>
      {flag > 0 && <Flag t={t} x={-120} y={-404 + putt} q="Primary" k={flag} s={62} h={150} flip={flip} />}
      <g transform={`translate(0 ${putt})`}>
        {/* cab */}
        <path d="M-176 -150L-160 -392H-8L16 -150Z" fill="url(#mGlass)" stroke={INK} strokeWidth={8} />
        <path d="M-130 -360L-146 -210M-96 -360L-118 -190" stroke="#fff" strokeWidth={10} opacity={0.7} />
        <path d="M-112 -150Q-116 -238 -62 -236M-62 -236l24 46" stroke="#5b5672" strokeWidth={10} fill="none" />
        <path d="M-196 -396Q-196 -424 -168 -424H6Q34 -424 34 -396Q34 -382 20 -382H-182Q-196 -382 -196 -396Z" fill={g} stroke={INK} strokeWidth={7} />
        <path d="M-170 -410H-20" stroke="#fff" strokeWidth={6} opacity={0.5} />
        {/* eyebrows: two exhaust pipes */}
        {[-1, 1].map((e) => (
          <g key={e} transform={`translate(${88 + e * 48} ${-266 - m.by}) rotate(${e * -m.ba * 0.9 + e * 7})`}>
            <path d="M-13 34V-34H13V34Z" fill="url(#mSteelH)" stroke={INK} strokeWidth={6} /><rect x={-19} y={-48} width={38} height={18} rx={8} fill="url(#mSteelH)" stroke={INK} strokeWidth={6} />
            {smoke > 0 && [0, 1].map((i) => { const q = (t * 0.9 + i / 2 + (e > 0 ? 0.25 : 0)) % 1; return <circle key={i} cx={-q * 34 + sn(t, 1, i) * 4} cy={-62 - q * 74} r={(8 + q * 20) * smoke} fill="#fff" stroke="#c3d3df" strokeWidth={3} opacity={(1 - q) * 0.9} />; })}
          </g>
        ))}
        {/* the round bonnet */}
        <path d="M-70 -92V-206Q-66 -274 20 -282H112Q212 -276 214 -176Q214 -92 150 -84H-60Q-70 -84 -70 -92Z" fill={g} stroke={INK} strokeWidth={8} />
        <path d="M-38 -226Q-24 -258 24 -262H92" stroke="#fff" strokeWidth={11} opacity={0.5} fill="none" />
        <path d="M-52 -206V-112M-32 -206V-112M-12 -206V-112" stroke={dk} strokeWidth={9} opacity={0.7} />
        {[14, 172].map((q) => <circle key={q} cx={q} cy={-140} r={17} fill={red ? '#ff8f78' : '#ffb1a0'} opacity={0.85} />)}
        <g transform="translate(92 -196)">
          <Eyes t={t} m={m} d={44} r={37} lx={flip ? -lx : lx} ly={ly} seed={seed} lid={lid} />
          <Shades d={44} r={37} k={shades} />
        </g>
        <g transform="translate(94 -122)"><Mouth m={m} w={76} k={0.95} /></g>
        {dab > 0 && <g transform={`translate(20 ${-242 + dab * 8})`}><path d={blob(26, 9, 4)} transform={`scale(${cl(dab * 3)})`} fill="url(#kRed)" stroke="#8f1714" strokeWidth={4} /></g>}
      </g>
      {/* front wheel */}
      {lost ? <g><rect x={122} y={-76} width={40} height={24} rx={8} fill="url(#mSteel)" stroke={INK} strokeWidth={6} /></g> : <Wheel x={140} y={-61} r={61} a={roll * 1.7 + (p.wheelA ?? 0)} red={red} />}
      <path d="M-238 -112Q-232 -232 -118 -232Q-8 -230 -4 -112" fill="none" stroke={INK} strokeWidth={38} /><path d="M-238 -112Q-232 -232 -118 -232Q-8 -230 -4 -112" fill="none" stroke={red ? '#cf3123' : '#46b044'} strokeWidth={24} />
      <Wheel x={-120} y={-104} r={104} a={roll} red={red} />
      {hands && hands.map((h, i) => h && <Arm key={i} a={[i ? 200 : -40, -120]} b={inM(p, h)} c={red ? '#e23a28' : '#7ed957'} fist={p.fist} />)}
      {plate > 0 && <Right flip={flip} x={50} y={-62}><Plate t={t} k={plate} q="Tractor" /></Right>}
    </Body>
  );
};

/* ---- Squasher: tall, purple, one big stamping foot, and a gauge for a mouth. About 330 wide and 560 tall ---- */
export const Squasher: React.FC<Machine & {foot?: number; gauge?: number; towel?: boolean; cap?: number; steam?: number}> = (p) => {
  const {t, lx = 0, ly = 0, seed = 0.6, roll = 0, red, shades = 0, plate = 0, hands, foot = 0.55, gauge = 0.6, towel, cap = 0, steam = 0, flip} = p, m = feel(t, p), g = red ? 'url(#mRed)' : 'url(#mPurple)', lid = red ? '#c22a20' : '#7f4bc2', dk = red ? '#a51d18' : '#54309a', fy = mix(-118, 0, foot), hum = sn(t, 0.34, seed) * 1.5;
  const up = cl((m.sm + 3) / 8, 0, 1) * 2 - 1, gs = Math.abs(up) < 0.15 ? 0.15 * Math.sign(up || 1) : up, needle = mix(-74, 74, cl(gauge)) + sn(t, 0.4) * 4;
  return (
    <Body m={p} w={175}>
      {/* legs */}
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${d * 128} -262V-46`} stroke={INK} strokeWidth={44} /><path d={`M${d * 128} -262V-46`} stroke={red ? '#d9382a' : '#a87ae0'} strokeWidth={30} /><path d={`M${d * 128 - 7} -250V-60`} stroke="#fff" strokeWidth={6} opacity={0.45} />
          <Wheel x={d * 128} y={-37} r={37} a={roll * 2.4} red={red} />
        </g>
      ))}
      {/* the piston and the foot */}
      <rect x={-25} y={-280} width={50} height={Math.max(10, 280 + fy - 66)} fill="url(#mSteelH)" stroke={INK} strokeWidth={6} />
      {[...Array(4)].map((_, i) => <path key={i} d={`M-22 ${mix(-262, fy - 78, (i + 0.5) / 4)}H22`} stroke="#7f93a8" strokeWidth={4} />)}
      <g transform={`translate(0 ${fy})`}>
        {towel && <path d="M-70 -2Q-40 14 -8 0Q30 16 66 -4L74 22Q40 36 6 20Q-30 36 -78 18Z" fill="#ff8fa0" stroke={INK} strokeWidth={4} />}
        <path d="M-92 -20Q-98 -70 -44 -78H44Q98 -70 92 -20Z" fill={red ? 'url(#kRed)' : 'url(#mGold)'} stroke={INK} strokeWidth={7} />
        <path d="M-100 -24H100V-10Q100 0 88 0H-88Q-100 0 -100 -10Z" fill={red ? '#a51d18' : '#ff6f61'} stroke={INK} strokeWidth={6} />
        <path d="M-66 -52Q-52 -64 -30 -64" stroke="#fff" strokeWidth={8} opacity={0.7} fill="none" />
        <path d="M-60 -6v-12M-30 -6v-12M0 -6v-12M30 -6v-12M60 -6v-12" stroke={INK} strokeWidth={4} opacity={0.4} />
      </g>
      <g transform={`translate(0 ${hum})`}>
        {/* chimney */}
        <path d="M58 -528V-572H98V-520" fill="url(#mSteelH)" stroke={INK} strokeWidth={7} /><rect x={50} y={-588} width={56} height={20} rx={9} fill="url(#mSteelH)" stroke={INK} strokeWidth={6} />
        {steam > 0 && [0, 1, 2].map((i) => { const q = (t * 1.3 + i / 3) % 1; return <circle key={i} cx={78 + q * 26 + sn(t, 0.8, i) * 6} cy={-600 - q * 110} r={(10 + q * 30) * steam} fill="#fff" stroke="#c3d3df" strokeWidth={3} opacity={(1 - q) * 0.9} />; })}
        <rect x={-162} y={-540} width={324} height={298} rx={54} fill={g} stroke={INK} strokeWidth={8} />
        <path d="M-132 -470Q-128 -510 -86 -514H20" stroke="#fff" strokeWidth={12} opacity={0.5} fill="none" />
        <path d="M-158 -270Q-150 -246 -110 -246H110Q150 -246 158 -270" stroke={dk} strokeWidth={9} fill="none" opacity={0.6} />
        {[[-134, -292], [134, -292], [134, -496]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={9} fill="url(#mSteel)" stroke={INK} strokeWidth={4} />)}
        {[-1, 1].map((e) => (
          <g key={e} transform={`translate(${e * 56} ${-512 - m.by * 1.1}) rotate(${e * -m.ba * 0.9})`}><rect x={-38} y={-9} width={76} height={18} rx={9} fill={red ? '#8f1714' : '#ffcc3f'} stroke={INK} strokeWidth={5} /></g>
        ))}
        <g transform="translate(0 -442)"><Eyes t={t} m={m} d={56} r={44} lx={flip ? -lx : lx} ly={ly} seed={seed} lid={lid} /><Shades d={56} r={44} k={shades} /></g>
        {/* the gauge: a mouth that shows how he feels */}
        <g transform={`translate(0 ${gs > 0 ? -372 : -300}) scale(1 ${gs})`}>
          <path d="M-88 0H88Q92 82 0 84Q-92 82 -88 0Z" fill="#fffdf6" stroke={INK} strokeWidth={7} />
          {[['#56c15a', -74, -30], ['#ffce45', -26, 26], ['#f0503a', 30, 74]].map(([c, a, b], i) => {
            const P2 = (d: number, r: number) => `${Math.sin((d * Math.PI) / 180) * r * 1.02} ${Math.cos((d * Math.PI) / 180) * r}`;
            return <path key={i} d={`M${P2(a as number, 64)}A65 64 0 0 0 ${P2(b as number, 64)}`} stroke={c as string} strokeWidth={15} fill="none" strokeLinecap="butt" />;
          })}
          <path d={`M0 6L${Math.sin((needle * Math.PI) / 180) * 58} ${Math.max(6, Math.cos((needle * Math.PI) / 180) * 58)}`} stroke={INK} strokeWidth={9} /><circle cy={6} r={12} fill={INK} />
        </g>
        {cap > 0 && (
          <g transform={`translate(-14 ${-540 - (1 - cap) * 500}) rotate(-7)`}>
            <path d="M-64 -4V-40H64V-4Q0 18 -64 -4Z" fill="#2b2f66" stroke={INK} strokeWidth={6} /><path d="M0 -92L122 -50L0 -12L-122 -50Z" fill="#3c4390" stroke={INK} strokeWidth={6} />
            <path d={`M0 -52L96 -46Q102 ${-20 + sn(t, 1) * 4} ${98 + sn(t, 1) * 6} 6`} stroke="#ffcc3f" strokeWidth={7} fill="none" /><circle cx={98 + sn(t, 1) * 6} cy={12} r={11} fill="#ffcc3f" stroke={INK} strokeWidth={4} />
          </g>
        )}
      </g>
      {hands && hands.map((h, i) => h && <Arm key={i} a={[i ? 160 : -160, -330]} b={inM(p, h)} c={red ? '#e23a28' : '#b98cf0'} fist={p.fist} />)}
      {plate > 0 && <Right flip={flip} x={0} y={-212}><Plate t={t} k={plate} q="Squasher" /></Right>}
    </Body>
  );
};

/* ---- Truck: orange, with sleepy headlights. About 600 wide and 330 tall; he looks to the right ---- */
export const Truck: React.FC<Machine & {sign?: number; load?: React.ReactNode; tan?: boolean}> = (p) => {
  const {t, lx = 0.2, ly = 0, seed = 0.9, roll = 0, red, shades = 0, plate = 0, hands, flip, sign = 0, load} = p, m = feel(t, {mood: 'sleepy', ...p}), g = red ? 'url(#mRed)' : 'url(#mOrange)', lid = red ? '#c22a20' : '#f08a2a', putt = sn(t, 0.25, seed) * 1.6, word = 'Tertiary';
  return (
    <Body m={p} w={310}>
      <rect x={-290} y={-84} width={540} height={34} rx={12} fill="#4a4560" stroke={INK} strokeWidth={6} />
      <g transform={`translate(0 ${putt})`}>
        {/* what he carries stands on the bed */}
        <path d="M-300 -226V-300M40 -226V-300M-300 -290H40" stroke={INK} strokeWidth={15} fill="none" opacity={load ? 0 : 0} />
        <g transform={`translate(-130 -110) scale(${flip ? -1 : 1} 1)`}>{load}</g>
        <path d="M-310 -232Q-310 -240 -302 -240H46Q54 -240 54 -232V-86Q54 -78 46 -78H-302Q-310 -78 -310 -86Z" fill={g} stroke={INK} strokeWidth={8} />
        <path d="M-290 -222H34" stroke="#fff" strokeWidth={7} opacity={0.55} />
        <rect x={-292} y={-210} width={328} height={114} rx={14} fill={red ? '#c9291f' : '#fff3d6'} stroke={INK} strokeWidth={5} />
        {sign > 0 && !red && (
          <Right flip={flip} x={-128} y={-153}>
            <clipPath id="tertiary"><rect x={-165} y={-60} width={330 * cl(sign)} height={120} /></clipPath>
            <g clipPath="url(#tertiary)"><Txt x={0} y={29} s={fit(word, 82, 292)} c={SECTOR.Tertiary}>{word}</Txt></g>
          </Right>
        )}
        {/* cab */}
        <path d="M66 -78V-300Q68 -346 116 -348H196Q242 -346 256 -300L276 -210Q284 -196 284 -176V-90Q284 -78 272 -78Z" fill={g} stroke={INK} strokeWidth={8} />
        <path d="M94 -290Q96 -322 124 -324H192Q220 -322 228 -290L232 -268H94Z" fill="url(#mGlass)" stroke={INK} strokeWidth={6} />
        <path d="M118 -312L108 -280M146 -314L134 -276" stroke="#fff" strokeWidth={8} opacity={0.8} />
        <path d="M84 -92V-250" stroke="#fff" strokeWidth={7} opacity={0.4} />
        <rect x={262} y={-100} width={34} height={26} rx={9} fill="url(#mSteel)" stroke={INK} strokeWidth={5} />
        <g transform="translate(178 -206)"><Eyes t={t} m={m} d={46} r={40} lx={flip ? -lx : lx} ly={ly} seed={seed} lid={lid} /><Shades d={46} r={40} k={shades} /></g>
        <g transform="translate(182 -128)"><Mouth m={m} w={80} k={0.95} /></g>
        {[106, 258].map((q) => <circle key={q} cx={q} cy={-142} r={13} fill="#ff9c86" opacity={red ? 0 : 0.85} />)}
      </g>
      {[-222, -86, 178].map((q) => <Wheel key={q} x={q} y={-51} r={51} a={roll * 1.9} red={red} />)}
      {hands && hands.map((h, i) => h && <Arm key={i} a={[i ? 220 : 70, -110]} b={inM(p, h)} c={red ? '#e23a28' : '#ffc05a'} fist={p.fist} />)}
      {plate > 0 && <Right flip={flip} x={-128} y={-153}><Plate t={t} k={plate} q="Truck" s={70} /></Right>}
    </Body>
  );
};

/* ---- the bottle ---- */
/** x,y = the middle of its base (or, turned over, of its body); h = height; fill 0..1; swell 0..1; a = turn in degrees round its middle */
export const Bottle: React.FC<{t: number; x: number; y: number; h?: number; fill?: number; a?: number; swell?: number; cap?: boolean; sq?: number; face?: boolean; ribbon?: number; shadow?: boolean; blushy?: number} & FaceBits> = (p) => {
  const {t, x, y, h = 300, fill = 1, a = 0, swell = 0, cap = true, sq = 0, face, ribbon = 0, shadow, lx = 0, ly = 0, seed = 0.4} = p, id = React.useId().replace(/\W/g, ''), k = h / 300, b = swell * 62, m = feel(t, p);
  const glass = `M-26 -262V-236Q-28 -206 -50 -182C${-64 - b} -164 ${-62 - b * 1.25} -110 ${-62 - b * 0.7} -40Q-60 0 -40 0H40Q60 0 ${62 + b * 0.7} -40C${62 + b * 1.25} -110 ${64 + b} -164 50 -182Q28 -206 26 -236V-262Z`;
  const lvl = mix(6, -250, fill);
  return (
    <g>
      {shadow && <ellipse cx={x} cy={y + 2} rx={70 * k} ry={9 * k} fill="#33406e" opacity={0.25} />}
      <g transform={`translate(${x} ${y}) rotate(${a} 0 ${-140 * k}) scale(${k * (1 + sq * 0.5)} ${k * (1 - sq)})`} strokeLinejoin="round" strokeLinecap="round">
        <clipPath id={id}><path d={glass} /></clipPath>
        <path d={glass} fill="#eafaff" opacity={fill > 0.9 ? 1 : 0.72} />
        <g clipPath={`url(#${id})`}>
          {fill > 0 && <rect x={-160} y={lvl} width={320} height={300} fill="url(#kRed)" />}
          {fill > 0 && fill < 0.97 && <ellipse cy={lvl} rx={60 + b} ry={8} fill="#ff7b5c" />}
          {fill <= 0.02 && <path d="M-50 -14Q0 4 50 -14" stroke="#dc4a38" strokeWidth={6} fill="none" opacity={0.55} />}
          <path d={`M${40 + b * 0.8} -176Q${54 + b} -150 ${52 + b * 0.8} -100V-30`} stroke="#8cc4dc" strokeWidth={9} fill="none" opacity={fill > 0.5 ? 0 : 0.7} />
        </g>
        <path d={glass} fill="none" stroke={INK} strokeWidth={7} />
        {/* a label with a picture, no words */}
        <path d={`M${-60 - b * 0.96} -140Q0 -128 ${60 + b * 0.96} -140Q${62 + b * 1.1} -90 ${61 + b * 0.72} -42Q0 -28 ${-61 - b * 0.72} -42Q${-62 - b * 1.1} -90 ${-60 - b * 0.96} -140Z`} fill={face ? '#fff6dc' : '#fff6dc'} stroke={INK} strokeWidth={5} opacity={face ? 1 : 1} />
        {face ? (
          <g transform="translate(0 -98)"><Eyes t={t} m={m} d={25} r={21} lx={lx} ly={ly} seed={seed} lid="#f0d9a6" /><g transform="translate(0 40)"><Mouth m={m} w={44} k={0.55} /></g><circle cx={-44} cy={24} r={8} fill="#ff9c86" opacity={0.8} /><circle cx={44} cy={24} r={8} fill="#ff9c86" opacity={0.8} /></g>
        ) : <use href="#sTom" x={-31} y={-122} width={62} height={62} transform="translate(0 6)" />}
        <path d="M-46 -160Q-52 -150 -52 -146" stroke="#fff" strokeWidth={9} fill="none" />
        <path d="M-15 -250V-226" stroke="#fff" strokeWidth={7} opacity={0.8} />
        {cap && <g><path d="M-34 -262Q-34 -284 -20 -288L-9 -312Q0 -320 9 -312L20 -288Q34 -284 34 -262Z" fill="url(#mCloth)" stroke={INK} strokeWidth={6} /><path d="M-22 -268v-10M-8 -268v-12M8 -268v-12M22 -268v-10" stroke="#b9c3d4" strokeWidth={4} /></g>}
        {ribbon > 0 && (
          <g transform={`translate(0 -204) scale(${ribbon})`} stroke={INK} strokeWidth={4.5}>
            <path d="M-6 6L-26 54L-8 44L-2 58L6 8Z" fill="url(#mGold)" /><path d="M6 6L30 50L10 44L6 58L-2 8Z" fill="url(#mGold)" />
            <path d="M0 0Q-34 -34 -52 -12Q-54 20 0 4ZM0 0Q34 -34 52 -12Q54 20 0 4Z" fill="url(#mGold)" /><circle r={11} fill="#ffe48a" />
          </g>
        )}
      </g>
    </g>
  );
};
/** the world point of a bottle's mouth when it is turned by a */
export const mouthOf = (x: number, y: number, h: number, a: number): P => { const k = h / 300, g = (a * Math.PI) / 180, L = 178 * k; return [x + Math.sin(g) * L, y - 140 * k - Math.cos(g) * L]; };

/* ---- places ---- */
const pin = (v: View) => {
  const z = Math.max(1.02, v.z);
  return {z, cx: 960 + cl(v.cx - 960, -(1050 - 960 / z), 1050 - 960 / z), cy: 540 + cl(v.cy - 540, -(588 - 540 / z), 588 - 540 / z)};
};
/** where a point of a <Set> is on the screen */
export const spot = (v: View, x: number, y: number): P => { const f = pin(v); return [960 + (x - f.cx) * f.z, 540 + (y - f.cy) * f.z]; };
/** a painted place with the action pinned to it, so feet and floors never slide apart */
export const Set: React.FC<{id: string; v: View; blur?: number; children?: any}> = ({id, v, blur = 0, children}) => {
  const f = pin(v);
  return (
    <g transform={`translate(960 540) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>
      {blur < 1 && <Pic id={id} x={-96} y={-54} w={2112} />}
      {blur > 0 && <Pic id={id + '_blur'} x={-96} y={-54} w={2112} op={blur} />}
      {children}
    </g>
  );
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
/** the party table: top edge at y, down to the floor */
export const Table: React.FC<{x0: number; x1: number; y: number; y1: number}> = ({x0, x1, y, y1}) => {
  const n = Math.round((x1 - x0) / 130), w = (x1 - x0) / n;
  return (
    <g strokeLinejoin="round">
      <ellipse cx={(x0 + x1) / 2} cy={y1 + 4} rx={(x1 - x0) / 2 + 20} ry={16} fill="#33406e" opacity={0.2} />
      <path d={`M${x0} ${y}H${x1}L${x1 + 14} ${y1}H${x0 - 14}Z`} fill="url(#mCloth)" stroke={INK} strokeWidth={5} />
      {[...Array(n)].map((_, i) => <path key={i} d={`M${x0 + (i + 0.5) * w} ${y + 40}Q${x0 + (i + 0.42) * w} ${(y + y1) / 2} ${x0 + (i + 0.5) * w} ${y1 - 8}`} stroke="#c9d0e2" strokeWidth={6} fill="none" opacity={0.8} />)}
      <path d={`M${x0 - 6} ${y - 14}H${x1 + 6}V${y + 14}` + [...Array(n)].map((_, i) => `Q${x1 + 6 - (i + 0.5) * ((x1 - x0 + 12) / n)} ${y + 78} ${x1 + 6 - (i + 1) * ((x1 - x0 + 12) / n)} ${y + 14}`).join('') + 'Z'} fill="#ff8a73" stroke={INK} strokeWidth={5} />
      <path d={`M${x0 + 8} ${y - 6}H${x1 - 8}`} stroke="#ffd0c2" strokeWidth={7} strokeLinecap="round" />
    </g>
  );
};
export const Napkin: React.FC<{x: number; y: number; a?: number; s?: number; bend?: number}> = ({x, y, a = 0, s = 1, bend = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round"><path d={`M-40 0Q-20 ${-18 - bend} 0 ${-4 - bend * 0.5}T40 ${-6 - bend}L30 14Q10 ${2 - bend} -6 12T-46 18Z`} fill="#fff" stroke="#7d8db0" strokeWidth={4} /><path d={`M-24 4Q-10 ${-6 - bend * 0.5} 6 2`} stroke="#ffb0a0" strokeWidth={4} fill="none" /></g>
);
/** the towel: the size of a handkerchief. x,y = the middle */
export const Towel: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-76 14L-58 -14H58L76 14Z" fill="#ff8fa0" stroke={INK} strokeWidth={5} /><path d="M-60 -2H64M-68 8H70" stroke="#fff" strokeWidth={5} opacity={0.9} />
    {[-66, -44, -22, 0, 22, 44, 66].map((q) => <path key={q} d={`M${q} 15v8`} stroke={INK} strokeWidth={4} strokeLinecap="round" />)}
  </g>
);
/** a small yellow bird who is always there, and always a little surprised */
export const Bird: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; shock?: boolean; fly?: boolean; a?: number; shades?: boolean; red?: boolean}> = ({t, x, y, s = 1, flip, shock, fly, a = 0, shades, red}) => {
  const w = fly ? sn(t, 0.16) * 38 : sn(t, 1.9) * 3, hop = fly ? 0 : Math.max(0, sn(t, 1.3)) ** 6 * 7, b = blinkOf(t, 0.7);
  return (
    <g transform={`translate(${x} ${y - hop}) rotate(${a}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
      {!fly && <path d="M-8 -6V2M8 -6V2" stroke="#c8641c" strokeWidth={5} />}
      <path d="M-30 -22L-52 -34L-46 -18Z" fill={red ? RED : '#f0a122'} stroke={INK} strokeWidth={4} />
      <ellipse cy={-30} rx={32} ry={27} fill={red ? 'url(#kRed)' : 'url(#kBird)'} stroke={INK} strokeWidth={5} />
      <path d="M2 -56q-6 -14 4 -18M8 -56q2 -10 12 -12" stroke={INK} strokeWidth={4} fill="none" />
      <g transform={`rotate(${w} -6 -32)`}><path d="M-6 -36Q-34 -36 -34 -16Q-14 -10 -4 -22Z" fill={red ? '#b51d1a' : '#f0a122'} stroke={INK} strokeWidth={4} /></g>
      <path d={shock ? 'M28 -40L46 -46L32 -32L44 -22L26 -26Z' : 'M29 -38L50 -31L28 -25Z'} fill="#ff7a3a" stroke={INK} strokeWidth={4} />
      <circle cx={12} cy={-38} r={shock ? 12 : 10} fill="#fff" stroke={INK} strokeWidth={3.5} /><circle cx={14} cy={-38} r={shock ? 4 : 5.5} fill={INK} />{b > 0.4 && !shock && <circle cx={12} cy={-38} r={10} fill={red ? '#e43a27' : '#ffd23a'} stroke={INK} strokeWidth={3.5} />}
      {shades && <path d="M-4 -46H34L30 -30Q18 -24 12 -32Q2 -24 -2 -34Z" fill="#2b2450" stroke="#fff" strokeWidth={2} />}
    </g>
  );
};
/** a very determined snail */
export const Snail: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => {
  const q = sn(t, 0.6) * 5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={2} rx={90} ry={9} fill="#33406e" opacity={0.25} />
      <path d={`M${-92 - q} 0Q-60 -26 -10 -24H34Q42 -70 66 -72Q92 -70 88 -42Q84 -4 ${54 + q} 0Z`} fill="#ffe2b0" stroke={INK} strokeWidth={6} />
      <path d="M62 -70L56 -98M80 -68L88 -96" stroke={INK} strokeWidth={6} />{[[56, -102], [89, -100]].map(([a, b], i) => <g key={i}><circle cx={a} cy={b} r={13} fill="#fff" stroke={INK} strokeWidth={4.5} /><circle cx={a + 5} cy={b} r={6} fill={INK} /></g>)}
      <path d="M68 -34Q78 -28 84 -38" stroke={INK} strokeWidth={5} fill="none" />
      <circle cx={-12} cy={-58} r={48} fill="url(#kSnail)" stroke={INK} strokeWidth={6} /><path d="M-12 -58q14 -10 16 6q-2 24 -26 18q-26 -12 -12 -40q18 -24 46 -8" stroke={INK} strokeWidth={6} fill="none" opacity={0.75} />
      <path d="M-34 -98Q-12 -112 12 -98" stroke="#ffcc3f" strokeWidth={10} fill="none" />
    </g>
  );
};
/** warm soft light behind the thing to look at */
export const Halo: React.FC<{x: number; y: number; r?: number; o?: number}> = ({x, y, r = 420, o = 0.8}) => <Glow x={x} y={y} r={r} c="#fffbe0" o={o} />;
/** lines of speed, moving left */
export const Speed: React.FC<{t: number; o?: number; n?: number; dir?: number}> = ({t, o = 1, n = 22, dir = 1}) => o <= 0 ? null : (
  <g stroke="#fff" strokeLinecap="round" opacity={o}>
    {[...Array(n)].map((_, i) => { const l = 180 + 320 * rnd(i * 5), q = ((rnd(i) * 2600 - dir * t * (2600 + 1400 * rnd(i * 3))) % 2700 + 2700) % 2700 - 400; return <path key={i} d={`M${q} ${60 + rnd(i * 7) * 960}h${l}`} strokeWidth={4 + 7 * rnd(i * 2)} opacity={0.35 + 0.5 * rnd(i * 9)} />; })}
  </g>
);
