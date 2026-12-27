// The cast, props and places of this film. People and places are painted (pictures.json, recolour.py). Mithu the parrot, the fish,
// every paratha, plate, fountain, boat, flag and hand is drawn here: brown outline, light from the upper left, soft shade.
import React, {useId} from 'react';
import {PaintedFace, type Head} from './faces';
import {Pic, back, cl, ei, eio, eo, hOf, kf, mix, mixc, pr, rnd, sc, sn, type Mood, type P, type View} from '@kit';
import {Txt, widthOf} from './text';
import {DISC, QUARTERS, TOP, path, share, type Pt} from './geo';

export const INK = '#4a2a18', NAVY = '#17324d', BURN = '#5a2408';
export const uid = () => useId().replace(/\W/g, '');
export const lin = (x: number) => x;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** 0 before a, up in the middle, 0 after b */
export const bump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));
/** a wobble that starts at a and dies down */
export const boing = (t: number, a: number, f = 22, k = 5) => (t < a ? 0 : Math.sin((t - a) * f) * Math.exp(-(t - a) * k));

/* ==== MEASURED on the painted pictures ==== */
const QUEEN = {x: 338, y: 243, r: 96, nose: 53, lips: 91, turn: 22, skin: '#d59464', build: 'woman'} as const,
  SULK = {x: 336, y: 230, r: 96, nose: 50, lips: 92, turn: 20, pout: true, skin: '#d59464', build: 'woman'} as const,
  COUSIN = {x: 366, y: 243, r: 99, nose: 53, lips: 91, turn: 20, skin: '#b1714e', build: 'woman'} as const,
  COUSINSULK = {x: 384, y: 230, r: 99, nose: 50, lips: 92, turn: -20, pout: true, skin: '#b1714e', build: 'woman'} as const;
export const HEADS: Record<string, Head> = {
  worried: {x: 247, y: 262, r: 124, nose: 57, lips: 93, skin: '#d29062', build: 'child'},
  wait: {x: 300, y: 258, r: 124, nose: 57, lips: 93, turn: 24, skin: '#d29062', build: 'child'},
  fold: {x: 262, y: 284, r: 122, nose: 56, lips: 91, turn: -9, skin: '#d29062', build: 'child'},
  delighted: {x: 470, y: 258, r: 124, nose: 57, lips: 93, skin: '#d29062', build: 'child'},
  wonder: {x: 484, y: 256, r: 120, nose: 54, lips: 86, turn: -22, skin: '#d29062', build: 'child'},
  queen: QUEEN, twin: QUEEN, queenbare: QUEEN, twinbare: QUEEN, queensulk: SULK, twinsulk: SULK,
  cousin: COUSIN, jade: COUSIN, cousinsulk: COUSINSULK, jadesulk: COUSINSULK,
};
export type Id = 'worried' | 'wait' | 'fold' | 'delighted' | 'wonder' | 'queen' | 'twin' | 'queenbare' | 'twinbare' | 'queensulk' | 'twinsulk' | 'cousin' | 'jade' | 'cousinsulk' | 'jadesulk';
const BOY = ['worried', 'wait', 'fold', 'delighted', 'wonder'];
/** the pixel between the feet of a boy; the middle of the picture for a seated queen */
const FOOT: Record<string, number> = {worried: 240, wait: 285, fold: 265, delighted: 470, wonder: 480, cousinsulk: 375, jadesulk: 375};
/** x,y = the feet; gh = how tall the picture's owner is on screen: a queen to the top of her crown, the boy to his hair. Nobody walks: they lean and dip */
export const Kid: React.FC<{t: number; id: Id; x: number; y: number; gh: number; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; lean?: number; dip?: number; seed?: number; flip?: boolean; chew?: number}> = ({t, id, x, y, gh, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0, lean = 0, dip = 0, seed = 0.5, flip, chew = 0}) => {
  const W = 1 / sc(id, 1), H = hOf(id, W), k = gh / (BOY.includes(id) ? 1340 : 1440), turned = id === 'cousinsulk' || id === 'jadesulk', f = !!flip !== turned ? -1 : 1;
  return (
    <g data-face={id} transform={`translate(${x} ${y}) scale(${f} 1) skewX(${-lean * f}) scale(${k * (1 + dip * 0.35)} ${k * (1 - dip) * (1 + sn(t, 2.8, seed) * 0.003)}) translate(${-(FOOT[id] ?? 371)} ${-H})`}>
      <Pic id={id} x={0} y={0} w={W} />
      <PaintedFace t={t} head={HEADS[id]} mood={mood} was={was} p={pr(t, since, since + 0.22, eio)} lx={lx * f} ly={ly} seed={seed} chew={chew} />
    </g>
  );
};

/* ---- colours: one <Paint/> in every scene ---- */
const R = (id: string, c: string[], cx = 0.35, cy = 0.25, r = 0.95) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</radialGradient>;
const V = (id: string, c: string[], h = false) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</linearGradient>;
export const Paint: React.FC = () => (
  <defs>
    <radialGradient id="roti" gradientUnits="userSpaceOnUse" cx={-20} cy={-25} r={128}><stop offset="0" stopColor="#ffdf95" /><stop offset=".55" stopColor="#f6c062" /><stop offset=".86" stopColor="#e09a3e" /><stop offset="1" stopColor="#c67a2c" /></radialGradient>
    <radialGradient id="rotiB" gradientUnits="userSpaceOnUse" cx={-20} cy={-25} r={128}><stop offset="0" stopColor="#f9cd7c" /><stop offset=".55" stopColor="#ecad50" /><stop offset=".86" stopColor="#d08a35" /><stop offset="1" stopColor="#b56c26" /></radialGradient>
    {R('leaf', ['#b9ec5e', '#66c23c', '#2f8f36'])}{R('leafD', ['#7fd04a', '#3f9e3a', '#22702f'])}{R('belly', ['#e6f7a0', '#b5df60', '#7cbd44'])}
    {R('beak', ['#ff9a78', '#ef4a34', '#b02420'])}{V('tail', ['#3f9e3a', '#2b88a8', '#2766b0'], true)}
    {R('gold', ['#fff3b8', '#f6c84d', '#c98a22'])}{V('goldV', ['#ffeaa0', '#eab440', '#b87a1f'])}{V('marble', ['#ffffff', '#f2ece6', '#cfc4bc'])}
    {R('fish', ['#ffd27a', '#ff9a3c', '#e2631f'])}{V('hull', ['#3cc2c0', '#1f9aa6', '#12707f'])}{V('coral', ['#ff8f74', '#ea5742', '#bf3a30'])}
    {R('skinH', ['#eab084', '#d29062', '#b06f45'])}{V('cloth', ['#fffdf2', '#fff1cf', '#f3d9a2'])}{V('wash', ['#9fd8ee', '#8fd0ea00'])}{V('water', ['#e9fbff', '#9fdcf5', '#5fb6e4'])}
    <radialGradient id="puff"><stop offset="0" stopColor="#fffaf0" stopOpacity=".95" /><stop offset=".55" stopColor="#fff3de" stopOpacity=".6" /><stop offset="1" stopColor="#fff0d6" stopOpacity="0" /></radialGradient>
    {R('petal', ['#ffe07a', '#ffb01f', '#ec7d10'])}
  </defs>
);
const ball = (x: number, y: number, rx: number, ry = rx) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0Z`;
/** several shapes as one body: outline first, then the fills, so no lines run through it */
const Solid: React.FC<{d: [string, string][]; w?: number}> = ({d, w = 9}) => (
  <g strokeLinejoin="round">{d.map(([p], i) => <path key={i} d={p} stroke={INK} strokeWidth={w} fill={INK} />)}{d.map(([p, f], i) => <path key={i} d={p} fill={f} />)}</g>
);

/* ---- places ---- */
const pin = (v: View) => {
  const z = Math.max(1.02, v.z);
  return {z, cx: 960 + cl(v.cx - 960, -(1050 - 960 / z), 1050 - 960 / z), cy: 540 + cl(v.cy - 540, -(588 - 540 / z), 588 - 540 / z)};
};
/** a painted place with the action pinned to it. Close up, the painting goes softly out of focus. dry = 0..1: the lake empties */
export const Set: React.FC<{id: string; v: View; blur?: number; dry?: number; children?: any}> = ({id, v, blur, dry = 0, children}) => {
  const f = pin(v), b = blur ?? cl((f.z - 1.5) / 0.7) * 0.85;
  return (
    <g transform={`translate(960 540) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>
      {b < 1 && <Pic id={id} x={-96} y={-54} w={2112} />}
      {b > 0 && <Pic id={id + '_blur'} x={-96} y={-54} w={2112} op={b} />}
      {dry > 0 && <Pic id={id + '_dry'} x={-96} y={-54} w={2112} op={dry} />}
      {children}
    </g>
  );
};
export const spot = (v: View, x: number, y: number): P => { const f = pin(v); return [960 + (x - f.cx) * f.z, 540 + (y - f.cy) * f.z]; };
export const Iris: React.FC<{x: number; y: number; p: number; c?: string; children: any}> = ({x, y, p, c = '#fff', children}) => {
  const id = uid();
  return p <= 0 ? null : p >= 1 ? <g>{children}</g> : (
    <g><clipPath id={id}><circle cx={x} cy={y} r={p * 2200} /></clipPath><g clipPath={`url(#${id})`}>{children}</g><circle cx={x} cy={y} r={p * 2200} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 8} /></g>
  );
};

/** a breath of flour or dust: it starts at the edge of a thing and flies outwards, so nothing in the middle is hidden */
export const Puff: React.FC<{t: number; a: number; x: number; y: number; r: number; n?: number; flat?: number; seed?: number; o?: number}> = ({t, a, x, y, r, n = 14, flat = 1, seed = 0, o = 0.85}) => {
  const p = (t - a) / 0.55; if (p <= 0 || p >= 1) return null;
  return <g opacity={o * (1 - p) ** 0.8}>{[...Array(n)].map((_, i) => { const g = ((i + rnd(i * 3 + seed) * 0.7) / n) * 6.283, d = r * (0.92 + (0.25 + 0.4 * rnd(i * 5 + seed)) * eo(p)); return <circle key={i} cx={x + Math.cos(g) * d} cy={y + Math.sin(g) * d * flat - 26 * p} r={r * (0.12 + 0.12 * rnd(i * 7 + seed)) * (0.6 + 0.9 * eo(p))} fill="url(#puff)" />; })}</g>;
};

/* ---- parathas ---- */
const SPOTS = [...Array(30)].map((_, i) => { const a = rnd(i * 3.7) * 6.28, d = 92 * Math.sqrt(rnd(i * 5.1)); return [Math.cos(a) * d, Math.sin(a) * d, 4 + rnd(i * 2.3) * 9, rnd(i * 9) * 180, 0.25 + rnd(i * 4.4) * 0.4]; });
const SWIRL = [...Array(5)].map((_, i) => { const r = 22 + i * 16, a = i * 1.9; return `M${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}A${r} ${r} 0 1 1 ${(Math.cos(a + 4.6) * r).toFixed(1)} ${(Math.sin(a + 4.6) * r).toFixed(1)}`; }).join('');
/** a paratha, or a piece of one. r = its radius on screen; piece = its outline from geo.ts; back = we see its other side */
export const Roti: React.FC<{x?: number; y?: number; r: number; piece?: Pt[]; a?: number; other?: boolean; thick?: number; o?: number; glow?: number; children?: any}> = ({x = 0, y = 0, r, piece = DISC, a = 0, other, thick = 4, o = 1, glow = 0, children}) => {
  const id = uid(), d = path(piece);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 100})`} opacity={o} strokeLinejoin="round" data-piece={share(piece).toFixed(1)}>
      {glow > 0 && <path d={d} fill="none" stroke="#fffbd0" strokeWidth={14} opacity={glow} />}
      <g transform={`rotate(${-a})`}><g transform={`translate(0 ${thick}) rotate(${a})`}><path d={d} fill="#a8621f" stroke="#7a4317" strokeWidth={3} /></g></g>
      <clipPath id={id}><path d={d} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <circle r={101} fill={other ? 'url(#rotiB)' : 'url(#roti)'} />
        <path d={SWIRL} fill="none" stroke="#c77f2e" strokeWidth={2.4} opacity={0.45} strokeLinecap="round" />
        <g transform={other ? 'scale(-1 1) rotate(70)' : undefined}>{SPOTS.map(([sx, sy, q, w, k], i) => <ellipse key={i} cx={sx} cy={sy} rx={q} ry={q * 0.7} transform={`rotate(${w} ${sx} ${sy})`} fill="#9c5218" opacity={k} />)}</g>
        <ellipse cx={-32} cy={-52} rx={34} ry={11} transform="rotate(-32 -32 -52)" fill="#fff6cf" opacity={0.45} />
      </g>
      <path d={d} fill="none" stroke="#7a4317" strokeWidth={3} />
      {children && <g transform={`rotate(${-a}) scale(${100 / r})`}>{children}</g>}
    </g>
  );
};
/** a word pressed into the paratha like a baker's stamp */
export const Stamp: React.FC<{t: number; a: number; x: number; y: number; s: number; r?: number; children: string}> = ({t, a, x, y, s, r = 0, children}) => {
  if (t < a - 0.16) return null;
  const k = mix(1.28, 1, pr(t, a - 0.16, a, ei)) * (1 - 0.1 * bump(t, a, a + 0.18));
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`} opacity={pr(t, a - 0.16, a - 0.04)} data-word={children}>
      <g transform="translate(0 3)"><Txt x={0} y={s * 0.33} s={s} c="#ffe9b4">{children}</Txt></g><Txt x={0} y={s * 0.33} s={s} c={BURN}>{children}</Txt>
    </g>
  );
};
/** Mithu's small proud flag; it stands at x,y. ask = 0..1: the question mark is still on it */
export const Flag: React.FC<{t: number; a: number; x: number; y: number; s?: number; r?: number; c?: string; off?: number}> = ({t, a, x, y, s = 1, r = 0, c = 'url(#coral)', off}) => {
  if (t < a) return null;
  const q = 64, k = popIn(t, a, 0.3), full = widthOf('HALF?', q) + 46, w = full, f = sn(t, 1.4, x) * 5, gone = off === undefined ? 0 : cl((t - off) / 0.9), hx = 14 + 22 + widthOf('HALF', q) / 2;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r + boing(t, a, 20, 5) * 14}) scale(${s * cl(k * 1.3, 0, 1.06)} ${s * k})`} strokeLinejoin="round">
      <ellipse rx={18} ry={6} fill="#6d3a12" opacity={0.45} />
      <path d="M0 0V-176" stroke={INK} strokeWidth={15} strokeLinecap="round" /><path d="M0 0V-176" stroke="#e7b75c" strokeWidth={7} strokeLinecap="round" />
      <path d={`M6 -172Q${w * 0.4} ${-184 - f} ${14 + w} ${-172 + f}L${w - 8} ${-126 + f}L${14 + w} ${-80 + f}Q${w * 0.4} ${-70 - f} 6 -82Z`} fill={c} stroke={INK} strokeWidth={6} />
      <path d={`M16 -160Q${w * 0.4} ${-171 - f} ${w - 8} ${-161 + f}`} stroke="#fff" strokeWidth={5} opacity={0.45} fill="none" strokeLinecap="round" />
      <circle cy={-180} r={10} fill="url(#gold)" stroke={INK} strokeWidth={4} />
      <g data-word={gone > 0 ? 'HALF' : 'HALF?'}><Txt x={off === undefined || gone <= 0 ? hx : mix(hx, hx + 12, eio(cl(gone * 3)))} y={-127 + q * 0.35} s={q} c="#fffaf0">HALF</Txt></g>
      {gone < 1 && <g transform={`translate(${36 + widthOf('HALF', q) + widthOf('?', q) / 2 + gone * 130} ${-127 + gone * gone * 420 - gone * 120}) rotate(${gone * 300})`} opacity={1 - cl(gone * 3 - 2)}><Txt x={0} y={q * 0.35} s={q} c={gone > 0 ? '#ea5742' : '#fffaf0'}>?</Txt></g>}
    </g>
  );
};
/** a golden thali seen from above; c = the sari colour of its owner on the rim */
export const Thali: React.FC<{x: number; y: number; r: number; c: string}> = ({x, y, r, c}) => (
  <g data-plate="" transform={`translate(${x} ${y})`}>
    <ellipse cx={r * 0.05} cy={r * 0.09} rx={r * 1.02} ry={r * 1.02} fill="#5a4a6a" opacity={0.25} />
    <circle r={r} fill="url(#gold)" stroke={INK} strokeWidth={5} /><circle r={r * 0.9} fill="none" stroke={c} strokeWidth={r * 0.1} />
    {[...Array(24)].map((_, i) => <circle key={i} cx={Math.cos(i * 0.2618) * r * 0.9} cy={Math.sin(i * 0.2618) * r * 0.9} r={r * 0.022} fill="#fff3c4" />)}
    <circle r={r * 0.79} fill="url(#goldV)" stroke="#a56f1c" strokeWidth={4} /><path d={`M${-r * 0.62} ${-r * 0.28}A${r * 0.68} ${r * 0.68} 0 0 1 ${-r * 0.1} ${-r * 0.67}`} stroke="#fffbe0" strokeWidth={r * 0.05} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);
/** the same plate from the side, on the table */
export const Plate: React.FC<{x: number; y: number; r?: number; c: string}> = ({x, y, r = 84, c}) => (
  <g data-plate="" transform={`translate(${x} ${y})`}><ellipse cy={9} rx={r * 0.95} ry={r * 0.27} fill="#5a4a6a" opacity={0.3} /><ellipse cy={4} rx={r * 0.8} ry={r * 0.22} fill="#a56f1c" stroke={INK} strokeWidth={4} /><ellipse rx={r} ry={r * 0.26} fill="url(#gold)" stroke={INK} strokeWidth={4} /><ellipse rx={r * 0.84} ry={r * 0.2} fill="none" stroke={c} strokeWidth={6} /><ellipse cy={2} rx={r * 0.68} ry={r * 0.15} fill="url(#goldV)" /></g>
);
/** the round marble table, from the side: its top is centred on 960, TY */
export const TY = 726, TRX = 430, TRY = 82;
export const Table: React.FC<{children?: any}> = ({children}) => (
  <g transform={`translate(960 ${TY})`} strokeLinejoin="round">
    <ellipse cy={268} rx={330} ry={38} fill="#6a5a7a" opacity={0.28} />
    <path d="M-62 60Q-40 150 -78 226Q-150 236 -170 262Q0 300 170 262Q150 236 78 226Q40 150 62 60Z" fill="url(#marble)" stroke={INK} strokeWidth={6} />
    <path d="M-52 120Q0 134 52 120M-66 214Q0 232 66 214" stroke="url(#goldV)" strokeWidth={11} fill="none" />
    <path d={`M${-TRX} 0V26A${TRX} ${TRY} 0 0 0 ${TRX} 26V0Z`} fill="#d9cec8" stroke={INK} strokeWidth={6} />
    <ellipse rx={TRX} ry={TRY} fill="url(#marble)" stroke={INK} strokeWidth={6} />
    <ellipse rx={TRX * 0.93} ry={TRY * 0.9} fill="none" stroke="#dcae4a" strokeWidth={4} /><ellipse rx={TRX * 0.885} ry={TRY * 0.84} fill="none" stroke="#2f56b0" strokeWidth={9} strokeDasharray="15 21" /><ellipse rx={TRX * 0.84} ry={TRY * 0.78} fill="none" stroke="#dcae4a" strokeWidth={4} />
    <g transform="translate(-960 0)">{children}</g>
  </g>
);
/** things lying on the table are drawn flat and tipped back; y counts from the middle of the table top */
export const Flat: React.FC<{x: number; y: number; k?: number; children: any}> = ({x, y, k = 0.24, children}) => <g transform={`translate(${x} ${y}) scale(1 ${k})`}>{children}</g>;

/* ---- the crown that flies ---- */
export const Crown: React.FC<{x: number; y: number; k: number; a?: number; flip?: boolean}> = ({x, y, k, a = 0, flip}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k}) translate(-109 -75)`}><Pic id="crown" x={0} y={0} w={218} /></g>;

/* ---- Mithu ---- */
export type PM = 'proud' | 'happy' | 'shock' | 'sly' | 'sad' | 'faint' | 'calm';
const EYES: Record<PM, {lid: number; tilt: number; p: number; low: number}> = {
  calm: {lid: 0.16, tilt: 0, p: 0.52, low: 0}, proud: {lid: 0.44, tilt: -6, p: 0.5, low: 0.1}, happy: {lid: 0.05, tilt: 0, p: 0.6, low: 0.22}, shock: {lid: 0, tilt: 0, p: 0.27, low: 0},
  sly: {lid: 0.42, tilt: 13, p: 0.5, low: 0.14}, sad: {lid: 0.3, tilt: -15, p: 0.56, low: 0}, faint: {lid: 1, tilt: 0, p: 0.5, low: 0},
};
/** x,y = his feet; he looks to the right (flip: left); about 300 tall at s = 1. open = beak; wl, wr = how far each wing is raised (degrees); show = feathers held up */
export const Mithu: React.FC<{t: number; x: number; y: number; s?: number; a?: number; flip?: boolean; mood?: PM; open?: number; lx?: number; ly?: number; wl?: number; wr?: number; show?: number; sx?: number; sy?: number; fat?: number; hat?: boolean; bib?: boolean; tail?: number; nod?: number; feet?: boolean; shut?: number; hold?: React.ReactNode}> = ({t, x, y, s = 1, a = 0, flip, mood = 'calm', open = 0, lx = 0.4, ly = 0, wl = 8, wr = 8, show = 0, sx = 1, sy = 1, fat = 0, hat = true, bib, tail = 0, nod = 0, feet = true, shut = 0, hold}) => {
  const id = uid(), e = EYES[mood], c = (t + 0.7) % 2.9, lid = Math.max(e.lid, shut, c < 0.15 ? Math.sin((c / 0.15) * 3.14) : 0), br = sn(t, 2.2) * 1.5, W = 1 + fat * 0.3;
  const eye = (ex: number, r: number, n: number) => (
    <g transform={`translate(${ex} -222)`}>
      <clipPath id={id + n}><ellipse rx={r} ry={r * 1.14} /></clipPath>
      {lid > 0.93 ? <path d={`M${-r * 0.8} ${mood === 'faint' ? 6 : 0}Q0 ${mood === 'faint' ? -r * 0.8 : r * 0.6} ${r * 0.8} ${mood === 'faint' ? 6 : 0}`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" /> : (
        <><g clipPath={`url(#${id + n})`}><rect x={-r} y={-r * 1.2} width={2 * r} height={r * 2.4} fill="#fffdf4" /><circle cx={cl(lx, -1, 1) * r * 0.45} cy={cl(ly, -1, 1) * r * 0.5} r={r * e.p} fill="#2a1608" /><circle cx={cl(lx, -1, 1) * r * 0.45 + r * e.p * 0.35} cy={cl(ly, -1, 1) * r * 0.5 - r * e.p * 0.4} r={r * e.p * 0.3} fill="#fff" />
          <rect x={-2 * r} y={-r * 3.4} width={4 * r} height={r * 2.26 + 2.28 * r * lid} fill="#57b13a" transform={`rotate(${e.tilt})`} /><rect x={-2 * r} y={r * 1.14 - 2.28 * r * e.low} width={4 * r} height={3 * r} fill="#7cc84a" /></g><ellipse rx={r} ry={r * 1.14} fill="none" stroke={INK} strokeWidth={5} /></>)}
    </g>
  );
  const wing = (deg: number, front: boolean) => (
    <g transform={`translate(${front ? -26 : 44} -138) rotate(${front ? deg : -deg})`}>
      <path d="M-6 -14C30 -12 46 30 34 74C28 102 10 116 -2 112C-12 118 -26 104 -28 88C-40 60 -36 -4 -6 -14Z" transform={front ? '' : 'scale(-1 1)'} fill={front ? 'url(#leafD)' : '#2f8436'} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {front && <path d="M-18 48Q-8 64 4 50M2 62Q12 76 22 58M-14 78Q-4 92 6 80" stroke="#1f6a2c" strokeWidth={4.5} fill="none" strokeLinecap="round" />}
      {front && show > 0 && [...Array(show)].map((_, i) => <path key={i} d="M-10 90C-22 130 -18 186 0 200C18 186 22 130 10 90Z" transform={`rotate(${(i - (show - 1) / 2) * -40} 0 88)`} fill={i % 2 ? '#e9f9a8' : '#fff3a0'} stroke={INK} strokeWidth={5.5} strokeLinejoin="round" />)}
      {front && hold && <g transform="translate(0 110)">{hold}</g>}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${a}) scale(${sx} ${sy})`} strokeLinecap="round">
      <g transform={`rotate(${tail + sn(t, 1.3) * 3} -40 -60)`} strokeLinejoin="round" stroke={INK} strokeWidth={6}>
        <path d="M-34 -84C-90 -74 -146 -52 -186 -20C-150 -14 -90 -26 -30 -44Z" fill="url(#tail)" /><path d="M-34 -66C-80 -50 -120 -26 -146 2C-108 2 -64 -14 -26 -36Z" fill="#4db3cf" />
      </g>
      {wing(wr, false)}
      {feet && <path d="M-22 -14V-2M-40 0H-4M-22 -4L-8 2M26 -14V-2M8 0H46M26 -4L40 2" stroke={INK} strokeWidth={14} fill="none" />}{feet && <path d="M-22 -14V-2M-40 0H-4M26 -14V-2M8 0H46" stroke="#f39a3c" strokeWidth={7} fill="none" />}
      <g transform={`scale(${W} 1)`}><Solid d={[[ball(0, -96 + br, 74, 88), 'url(#leaf)']]} w={12} /><ellipse cx={18} cy={-82 + br} rx={48} ry={62} fill="url(#belly)" /><path d="M-2 -100q8 9 16 0M22 -100q8 9 16 0M8 -78q8 9 16 0M32 -78q7 8 14 0M-4 -56q8 9 16 0M20 -56q8 9 16 0" stroke="#7cb53e" strokeWidth={4} fill="none" /></g>
      <g transform={`rotate(${nod} 0 -150)`}>
        <path d="M-40 -262C-66 -286 -62 -300 -44 -296C-54 -316 -34 -322 -18 -296C-16 -318 4 -314 4 -280Z" fill="url(#leaf)" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <Solid d={[[ball(12, -210 + br * 0.6, 72, 68), 'url(#leaf)']]} w={12} />
        <path d="M-50 -176Q10 -128 78 -174" stroke={INK} strokeWidth={17} fill="none" /><path d="M-50 -176Q10 -128 78 -174" stroke="#ff7f9a" strokeWidth={9} fill="none" />
        <ellipse cx={-22} cy={-190} rx={16} ry={10} fill="#ff9d7a" opacity={0.55} />
        {/* the beak: his only pair of scissors */}
        <g transform={`rotate(${open * 34} 66 -190)`}><path d="M58 -200C84 -204 104 -190 110 -174C96 -160 70 -160 58 -176Z" fill="#c22f28" stroke={INK} strokeWidth={6} strokeLinejoin="round" />{open > 0.3 && <path d="M66 -192Q86 -194 98 -180Q82 -176 68 -182Z" fill="#ff9aa0" />}</g>
        <g transform={`rotate(${-open * 26} 60 -206)`}><path d="M54 -236C100 -248 142 -222 140 -172C138 -160 130 -160 128 -172C122 -190 96 -194 60 -188Q48 -210 54 -236Z" fill="url(#beak)" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M72 -226Q100 -230 118 -210" stroke="#ffd2bd" strokeWidth={7} fill="none" opacity={0.8} /><circle cx={74} cy={-214} r={3.5} fill={INK} /></g>
        {eye(2, 25, 1)}{eye(52, 23, 2)}
        {(mood === 'proud' || mood === 'sly' || mood === 'sad' || mood === 'shock') && <path d={mood === 'sad' ? 'M-20 -254L14 -264M44 -264L74 -250' : mood === 'shock' ? 'M-18 -268Q0 -280 20 -268M40 -266Q56 -276 72 -264' : 'M-20 -262L20 -252M40 -252L76 -260'} stroke="#1f5f28" strokeWidth={8} fill="none" />}
        {hat && <g transform={`translate(-6 -274) rotate(${-10 - boing(t % 3, 2.2) * 3})`} strokeLinejoin="round"><path d="M-32 6C-60 -10 -48 -44 -22 -38C-14 -60 24 -60 28 -38C56 -44 62 -8 34 6L32 24Q0 32 -30 24Z" fill="url(#cloth)" stroke={INK} strokeWidth={6} /><path d="M-32 6Q0 16 34 6" stroke="#25a3a8" strokeWidth={9} fill="none" /></g>}
      </g>
      {bib && <g strokeLinejoin="round"><path d="M-46 -160Q14 -128 76 -160L88 -72Q58 -34 16 -24Q-26 -34 -58 -72Z" fill="url(#cloth)" stroke={INK} strokeWidth={6} /><path d="M-48 -84Q16 -52 80 -84" stroke="#ea5742" strokeWidth={7} fill="none" /><path d="M-48 -160L-78 -178M-48 -160L-82 -150" stroke={INK} strokeWidth={6} /></g>}
      {wing(wl, true)}
    </g>
  );
};
/** the tip of his beak, for a body at x,y */
export const beakAt = (x: number, y: number, s: number, flip = false): P => [x + (flip ? -130 : 130) * s, y - 172 * s];

/* ---- the fish ---- */
export const Fish: React.FC<{t: number; x: number; y: number; s?: number; lx?: number; ly?: number; mouth?: number; lid?: number; a?: number; sq?: number; cheer?: number}> = ({t, x, y, s = 1, lx = 0, ly = 0, mouth = 0, lid = 0, a = 0, sq = 0, cheer = 0}) => {
  const id = uid(), c = (t + 1.9) % 3.7, L = Math.max(lid, c < 0.15 ? Math.sin((c / 0.15) * 3.14) : 0), fin = sn(t, cheer ? 0.35 : 1.1) * (cheer ? 26 : 12);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (1 + sq * 0.5)} ${s * (1 - sq)})`} strokeLinejoin="round" stroke={INK} strokeWidth={6}>
      <path d="M-10 -78Q0 -124 34 -112Q24 -92 34 -74Z" fill="#ffb74f" /><path d="M78 6Q118 -36 134 -20Q122 6 134 34Q112 40 78 14Z" fill="#ffb74f" transform={`rotate(${sn(t, 0.9) * 8} 78 8)`} />
      <ellipse rx={92} ry={82} fill="url(#fish)" /><path d="M46 -58Q68 -4 46 56M66 -44Q82 0 66 42" stroke="#fff0cf" strokeWidth={9} fill="none" opacity={0.75} strokeLinecap="round" />
      <path d="M-84 16Q-120 4 -128 34Q-106 48 -78 34Z" fill="#ffb74f" transform={`rotate(${fin} -80 24)`} /><path d="M58 28Q92 26 96 58Q70 66 50 46Z" fill="#ffb74f" transform={`rotate(${-fin} 58 34)`} />
      {[-42, 18].map((ex, i) => (
        <g key={i} transform={`translate(${ex} -22)`}><clipPath id={id + i}><circle r={29} /></clipPath><g clipPath={`url(#${id + i})`} stroke="none"><rect x={-30} y={-30} width={60} height={60} fill="#fffdf4" /><circle cx={lx * 12} cy={ly * 13} r={13.5} fill="#2a1608" /><circle cx={lx * 12 + 5} cy={ly * 13 - 5} r={4.5} fill="#fff" /><rect x={-34} y={-94} width={68} height={64 + 60 * L} fill="#f39038" /></g><circle r={29} fill="none" /></g>
      ))}
      <ellipse cx={-12} cy={36 + mouth * 4} rx={13 + mouth * 9} ry={4 + mouth * 18} fill="#7a1f24" /><ellipse cx={-70} cy={18} rx={13} ry={8} fill="#ff7a5a" stroke="none" opacity={0.6} /><ellipse cx={48} cy={18} rx={13} ry={8} fill="#ff7a5a" stroke="none" opacity={0.6} />
    </g>
  );
};
export const Bowl: React.FC<{t: number; x: number; y: number; s?: number; children?: any}> = ({t, x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy={4} rx={120} ry={18} fill="#6a4a2a" opacity={0.35} /><path d="M-92 -216C-190 -150 -168 -20 -84 0H84C168 -20 190 -150 92 -216Z" fill="#dff5fb" opacity={0.6} /><path d="M-151 -128H151C158 -60 132 -12 84 0H-84C-132 -12 -158 -60 -151 -128Z" fill="#8fd6f2" />
    <g transform="translate(0 -92)">{children}</g>
    <path d={`M-151 -128Q-75 ${-140 + sn(t, 1.2) * 6} 0 -128T151 -128C158 -60 132 -12 84 0H-84C-132 -12 -158 -60 -151 -128Z`} fill="#6cc4ec" opacity={0.16} />
    <path d="M-92 -216C-190 -150 -168 -20 -84 0H84C168 -20 190 -150 92 -216" fill="none" stroke={INK} strokeWidth={6} /><ellipse cy={-216} rx={92} ry={15} fill="none" stroke={INK} strokeWidth={6} /><path d="M-128 -120Q-128 -60 -98 -34" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.85} />
  </g>
);
export const Umbrella: React.FC<{x: number; y: number; s?: number; a?: number; k?: number}> = ({x, y, s = 1, a = 0, k = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 0V-170M0 0q0 18 -16 16" fill="none" strokeWidth={11} /><g transform={`translate(0 -160) scale(${k} ${mix(1.15, 1, k)})`}><path d="M-130 0Q-118 -96 0 -106Q118 -96 130 0Q104 -20 86 0Q64 -20 43 0Q22 -20 0 0Q-22 -20 -43 0Q-64 -20 -86 0Q-104 -20 -130 0Z" fill="#fff6e0" /><path d="M-130 0Q-118 -96 0 -106Q-76 -70 -86 0Q-104 -20 -130 0ZM-43 0Q-42 -70 0 -106Q42 -70 43 0Q22 -20 0 0Q-22 -20 -43 0ZM130 0Q118 -96 0 -106Q76 -70 86 0Q104 -20 130 0Z" fill="#ea5742" /><path d="M0 -106V-120" /></g>
  </g>
);

/* ---- water ---- */
/** one jet of a fountain as a line of points. droop = 1: it gets up a little and flops over the rim like a wet noodle */
const jet = (t: number, h: number, f: number, up: number, droop: number, seed: number): P[] => {
  const q = Math.abs(f), sg = Math.sign(f), n = 22, long = mix(h * (0.98 + 0.2 * q), 118 + 115 * q + 22 * Math.sin(f * 9 + seed), droop) * up, pts: P[] = [[f * 26, -34]];
  let [px, py] = pts[0];
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n, live = -90 + f * 16 + sg * 158 * u ** (1.5 + (1 - q) * 3), limp = -90 + sg * (q < 0.4 ? 40 : 10) + sg * (q < 0.4 ? 134 : 168) * cl((u - 0.05) * (q < 0.4 ? 2.4 : 1.7)) ** 0.9 + Math.sin(u * 8 + t * 3 + f * 2 + seed) * 13 * u;
    const g = (mix(live, limp, droop) * Math.PI) / 180; px += (Math.cos(g) * long) / n; py += (Math.sin(g) * long) / n; pts.push([px, py]);
  }
  return pts;
};
/** a fountain in a marble lotus. spout = one strong column with a crest. up = 0..1 how strong; droop = 0..1: the jets go limp */
export const Fountain: React.FC<{t: number; x: number; y: number; h: number; s?: number; up?: number; droop?: number; base?: boolean; spout?: boolean; seed?: number}> = ({t, x, y, h, s = 1, up = 1, droop = 0, base = true, spout, seed = 0}) => {
  const d = (p: P[]) => 'M' + p.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join('L');
  const lotus = base && <g stroke={INK} strokeWidth={5}><path d="M-88 8Q-92 -30 -52 -26Q-46 -46 -18 -34Q0 -56 18 -34Q46 -46 52 -26Q92 -30 88 8Q0 40 -88 8Z" fill="url(#marble)" /><path d="M-52 -26Q-46 0 -28 20M-18 -34Q-14 0 0 26M18 -34Q14 0 0 26M52 -26Q46 0 28 20" fill="none" strokeWidth={3.5} opacity={0.6} /></g>;
  const front = droop > 0.45;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinecap="round" strokeLinejoin="round">
      {front && lotus}
      {up > 0.02 && (spout ? [-0.1, 0.1, -0.03, 0.03, 0] : [-1, 1, -0.55, 0.55, -0.16, 0.16]).map((f) => { const p = jet(t, h, f, up, droop, seed), w = mix(11, 17, droop) * Math.min(1, up * 2), e = p[p.length - 1]; return (
        <g key={f} fill="none"><path d={d(p)} stroke="#4b9fce" strokeWidth={w + 6} opacity={mix(0.4, 0.95, droop)} /><path d={d(p)} stroke={droop > 0.4 ? '#b9e8fa' : 'url(#water)'} strokeWidth={w} /><path d={d(p)} stroke="#fff" strokeWidth={w * 0.4} strokeDasharray={`${h * 0.16} ${h * 0.05} ${h * 0.05} ${h * 0.07}`} strokeDashoffset={-t * h * mix(1.7, 0.2, droop)} opacity={0.8} />
          {droop < 0.4 && [...Array(5)].map((_, i) => { const q = (t * 1.7 + rnd(i * 3 + f * 7 + seed)) % 1; return <circle key={i} cx={e[0] + (rnd(i + f * 5) - 0.5) * 80 * q} cy={e[1] - 26 * Math.sin(q * 3.1) + 46 * q * q} r={6 * (1 - q) + 1} fill="#e9fbff" stroke="#6db6de" strokeWidth={2} />; })}</g>); })}
      {!front && lotus}
    </g>
  );
};
export const Drop: React.FC<{x: number; y: number; r: number; o?: number}> = ({x, y, r, o = 1}) => <path opacity={o} transform={`translate(${x} ${y}) scale(${r})`} d="M0-1.5C.5-.6 .85 0 .85.4A.85.85 0 0 1-.85.4C-.85 0-.5-.6 0-1.5Z" fill="url(#water)" stroke="#3f8fc0" strokeWidth={0.18} />;
export const Splash: React.FC<{t: number; a: number; x: number; y: number; n?: number; v?: number; r?: number}> = ({t, a, x, y, n = 14, v = 420, r = 9}) => {
  const d = t - a; if (d < 0 || d > 0.9) return null;
  return <g>{[...Array(n)].map((_, i) => { const g = -Math.PI * (0.12 + 0.76 * rnd(i * 3.1)), q = v * (0.5 + 0.6 * rnd(i * 7)); return <Drop key={i} x={x + Math.cos(g) * q * d} y={y + Math.sin(g) * q * d + 900 * d * d} r={r * (0.6 + 0.7 * rnd(i)) * cl((0.9 - d) * 4)} />; })}</g>;
};

/* ---- the flower boat ---- */
/** x,y = the water line at its middle. Whoever sits in it is drawn first, then hidden to the waist by the hull */
export const Boat: React.FC<{t: number; x: number; y: number; s?: number; a?: number; ripple?: number; banner?: number; children?: any}> = ({t, x, y, s = 1, a = 0, ripple = 1, banner = 0, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a})`} strokeLinejoin="round">
    {banner > 0 && [-425, 425].map((q) => <g key={q}><path d={`M${q} -40V-560`} stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d={`M${q} -40V-560`} stroke="url(#goldV)" strokeWidth={13} strokeLinecap="round" /><circle cx={q} cy={-568} r={18} fill="url(#gold)" stroke={INK} strokeWidth={5} /></g>)}
    <path d="M-470 -118Q-380 -70 0 -70T470 -118L440 -60H-440Z" fill="#8a4f22" stroke={INK} strokeWidth={6} />
    <clipPath id="aboard"><rect x={-700} y={-1200} width={1400} height={1180} /></clipPath><g clipPath="url(#aboard)">{children}</g>
    <path d="M-486 -128C-450 -60 -420 30 -330 44H330C420 30 450 -60 486 -128C420 -78 300 -62 0 -62S-420 -78 -486 -128Z" fill="url(#hull)" stroke={INK} strokeWidth={7} />
    <path d="M-440 -58Q-300 -34 0 -34T440 -58" stroke="url(#goldV)" strokeWidth={13} fill="none" /><path d="M-400 6H400" stroke="#0e5c6a" strokeWidth={6} opacity={0.5} />
    {[...Array(23)].map((_, i) => { const q = (i - 11) / 11, X = q * 452, Y = -76 - 34 * Math.abs(q) ** 3 + 12 * Math.abs(Math.sin(i * 0.9)); return <g key={i} transform={`translate(${X} ${Y})`}><circle r={17} fill={i % 3 ? 'url(#petal)' : '#ff8aa0'} stroke={INK} strokeWidth={4} /><circle r={7} fill={i % 3 ? '#e8720c' : '#ffd0d8'} /></g>; })}
    {ripple > 0 && <g opacity={ripple}><path d={`M-430 40Q-350 ${26 + sn(t, 1.4) * 5} -270 40T-110 40T50 40T210 40T430 40V74H-430Z`} fill="url(#wash)" /><path d={`M-520 52q60 -10 120 0M420 56q60 -10 120 0M-300 62q80 -10 160 0M120 64q70 -9 150 0`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.9} /></g>}
  </g>
);
/** the cloth banner between the boat's two poles, with the last thing to remember sewn on it */
export const Banner: React.FC<{t: number; k?: number}> = ({t, k = 1}) => {
  const f = sn(t, 2.6) * 7, q = '2 quarters = half', s = 84;
  return (
    <g transform={`translate(0 -556) scale(1 ${k})`} strokeLinejoin="round">
      <path d={`M-425 0Q0 ${22 + f} 425 0V272Q210 ${296 - f} 0 ${278 + f}T-425 272Z`} fill="url(#cloth)" stroke={INK} strokeWidth={6} />
      <path d={`M-404 20Q0 ${42 + f} 404 20V253Q210 ${274 - f} 0 ${257 + f}T-404 253Z`} fill="none" stroke="#ea5742" strokeWidth={6} strokeDasharray="17 11" />
      <g data-word={q}><Txt x={0} y={124} s={s} c={NAVY}>{q}</Txt></g>
      <g transform="translate(0 200)"><Roti x={-215} y={28} r={66} piece={QUARTERS[1]} thick={3} /><Roti x={-95} y={28} r={66} piece={QUARTERS[1]} thick={3} /><Roti x={258} y={28} r={66} piece={TOP} thick={3} /></g>
    </g>
  );
};

/* ---- hands, seen from above; the fingertips are at 0,0 and the arm comes from below ---- */
export const Hand: React.FC<{x: number; y: number; a?: number; s?: number; flip?: boolean; curl?: number}> = ({x, y, a = 0, s = 1, flip, curl = 0}) => {
  const tips = [[-54, 34, -52], [-18, 6, -18], [18, 0, 17], [52, 26, 49]].map(([fx, fy, bx]) => [fx * (1 - curl * 0.2), fy + curl * 40, bx]);
  const F = tips.map(([fx, fy, bx]) => `M${fx} ${fy}L${bx} 178`), th = `M${-106 + curl * 30} ${134 - curl * 6}Q-92 200 -44 232`, palm = 'M-32 196L32 196L24 256L-24 256Z';
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d="M-60 292L60 292L98 1150H-98Z" fill="#fff" stroke={INK} strokeWidth={8} /><path d="M20 292L62 292L98 1150H40Z" fill="#c9d3e6" opacity={0.7} />
      {[...F, th].map((d, i) => <path key={i} d={d} stroke={INK} strokeWidth={43} />)}<path d={palm} stroke={INK} strokeWidth={96} /><path d={palm} stroke="#d29062" strokeWidth={84} fill="#d29062" />
      {[...F, th].map((d, i) => <path key={i} d={d} stroke={i === 3 ? '#cb8a5a' : '#d8976a'} strokeWidth={31} />)}
      {tips.map(([fx, fy], i) => <ellipse key={i} cx={fx} cy={fy - 5} rx={8} ry={9} fill="#f3cdb2" />)}
      {tips.map(([fx, fy, bx], i) => <path key={i} d={`M${mix(fx, bx, 0.5) - 8} ${mix(fy, 178, 0.5)}q8 5 16 0`} stroke="#a5623c" strokeWidth={3.5} opacity={0.7} />)}
      <path d="M-35 182V204M0 178V202M34 182V204" stroke="#a5623c" strokeWidth={4.5} />
      <rect x={-76} y={280} width={152} height={62} rx={20} fill="#fff" stroke={INK} strokeWidth={8} /><circle cx={44} cy={311} r={10} fill="url(#gold)" stroke={INK} strokeWidth={4} />
    </g>
  );
};
export const Fork: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g data-fork="" transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinecap="round" fill="none"><path d="M0 0V-96M-20 -150V-112Q-20 -94 0 -94T20 -112V-150M0 -150V-96" stroke={INK} strokeWidth={17} /><path d="M0 0V-96M-20 -150V-112Q-20 -94 0 -94T20 -112V-150M0 -150V-96" stroke="#f3c552" strokeWidth={8} /></g>
);
export const Marigold: React.FC<{x: number; y: number; r: number; a?: number}> = ({x, y, r, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 40})`}><path d={'M' + [...Array(24)].map((_, i) => { const g = (i / 24) * 6.283, q = i % 2 ? 41 : 33; return `${(Math.cos(g) * q).toFixed(1)} ${(Math.sin(g) * q).toFixed(1)}`; }).join('L') + 'Z'} fill="url(#petal)" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><circle r={20} fill="#ff9a1c" stroke="#d96d0a" strokeWidth={4} /><circle r={8} fill="#d96d0a" /></g>
);
