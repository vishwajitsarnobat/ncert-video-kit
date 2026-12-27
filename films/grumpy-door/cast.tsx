// The cast and the sets of this film. People and places are painted (pictures.json); the door, its flowers, the water, the
// tape, the ice cream, the crane and the spoon are drawn here, so that they look the same in every scene and can act.
// Angles are given in turns, clockwise, from straight up: 1/8, 1/4, 1/2.
import React, {useId} from 'react';
import timing from '@film/data/timing.json';
import {Pic, Spark, back, cl, eio, eo, hOf, mix, mixc, pr, rnd, sc, sn, type Mood, type P, type View} from '@kit';
import {PaintedFace, type Head} from './faces';
import {Txt} from './text';
import {LONG, SHORT} from './turns';

export const INK = '#4a2a14', NAVY = '#1c3550', MANGO = '#ffb52e', PART = '#ff7d5c';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
export const bump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));
const uid = () => useId().replace(/[^a-zA-Z0-9]/g, '');

/* ==== people: measured on the cut pictures. HEADS see faces.tsx; FOOT = the pixel between the feet ==== */
const Z = '#d28a57', D = '#da9966';
export const HEADS: Record<string, Head> = {
  reach: {x: 338, y: 262, r: 100, nose: 46, lips: 76, turn: 30, skin: Z, build: 'child'},
  front: {x: 208, y: 328, r: 107, nose: 46, lips: 78, skin: Z, build: 'child'},
  side: {x: 322, y: 292, r: 98, nose: 44, lips: 74, turn: 62, skin: Z, build: 'child'},
  zoyastick: {x: 211, y: 328, r: 107, nose: 46, lips: 78, skin: Z, build: 'child'},
  zoyajoy: {x: 344, y: 284, r: 100, nose: 46, lips: 76, turn: -30, tilt: 4, skin: Z, build: 'child'},
  ask: {x: 326, y: 264, r: 102, nose: 46, lips: 77, turn: 30, tilt: 6, skin: D, build: 'child'},
  tape: {x: 240, y: 250, r: 100, nose: 44, lips: 73, turn: 30, tilt: -3, skin: D, build: 'child'},
  wet: {x: 367, y: 262, r: 109, nose: 44, lips: 74, skin: D, build: 'child'},
  squeeze: {x: 295, y: 246, r: 100, nose: 44, lips: 73, turn: 30, skin: D, build: 'child'},
  devstick: {x: 219, y: 258, r: 109, nose: 44, lips: 74, skin: D, build: 'child'},
  aunt: {x: 556, y: 210, r: 112, nose: 50, lips: 80, turn: -13, tilt: 4, skin: '#c3835a', build: 'grandmother'},
};
const FOOT: Record<string, number> = {reach: 323, front: 208, side: 300, back: 198, zoyastick: 210, zoyajoy: 420, ask: 205, tape: 245, wet: 366, squeeze: 250, devstick: 218, aunt: 475};
const RULER = 1273;
export const KID = 460; // a child in the hall; the door is 800 high
export type Act = {id: string; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; lean?: number; dip?: number; seed?: number; flip?: boolean; wide?: number};
/** x,y = between the feet. Nobody travels: they act with lean (degrees to the right, feet stay down) and dip (0..1, the knees give). */
export const Kid: React.FC<Act & {t: number; x: number; y: number; gh?: number; shade?: number}> = ({t, id, x, y, gh = KID, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0, lean = 0, dip = 0, seed = 0.5, flip, wide = 1, shade = 0.2}) => {
  const W = 1 / sc(id, 1), H = hOf(id, W), k = gh / RULER, f = flip ? -1 : 1, h = HEADS[id];
  return (
    <g data-kid={id}>
      {shade > 0 && <ellipse cx={x} cy={y - 2} rx={gh * 0.2} ry={gh * 0.028} fill={INK} opacity={shade} />}
      <g transform={`translate(${x} ${y}) skewX(${-lean}) scale(${f * k * wide * (1 + dip * 0.3)} ${k * (1 - dip) * (1 + sn(t, 2.8, seed) * 0.004)}) translate(${-FOOT[id]} ${-H})`}>
        <Pic id={id} x={0} y={0} w={W} />
        {h && <PaintedFace t={t} head={h} mood={mood} was={was} p={pr(t, since, since + 0.22, eio)} lx={lx * f} ly={ly} seed={seed} only={id === 'side' ? 'near' : id === 'aunt' ? 'eyes' : undefined} />}
        {id === 'side' && <path d="M375 369Q388 362 399 366" fill="none" stroke="#7a3520" strokeWidth={5} strokeLinecap="round" />}
      </g>
    </g>
  );
};
/** where a pixel of a person's picture lands: puts things exactly into hands */
export const at = (id: string, x: number, y: number, px: number, py: number, {gh = KID, flip = false, lean = 0, dip = 0}: {gh?: number; flip?: boolean; lean?: number; dip?: number} = {}): P => {
  const k = gh / RULER, up = (hOf(id, 1 / sc(id, 1)) - py) * k * (1 - dip);
  return [x + (flip ? -1 : 1) * (px - FOOT[id]) * k * (1 + dip * 0.3) + up * Math.tan((lean * Math.PI) / 180), y - up];
};

/* ==== colours ==== */
const V2: React.FC<{id: string; c: string[]; h?: boolean}> = ({id, c, h}) => <linearGradient id={id} x1="0" x2={h ? 1 : 0} y1="0" y2={h ? 0 : 1}>{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</linearGradient>;
const R2: React.FC<{id: string; c: string[]}> = ({id, c}) => <radialGradient id={id} cx=".36" cy=".26" r=".9">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</radialGradient>;
export const Paint: React.FC = () => (
  <defs>
    <V2 id="gLeaf" h c={['#1f9a98', '#3cc0b8', '#35b6af', '#1c8f8e']} />
    <V2 id="gPanel" c={['#2aa9a4', '#48cdc3']} />
    <V2 id="gWood" h c={['#b56d33', '#e0a05a', '#d08f4b', '#a55f2a']} />
    <V2 id="gWoodV" c={['#e6aa65', '#b56d33']} />
    <V2 id="gBrass" c={['#fff0b0', '#efbf4e', '#b97c22']} />
    <R2 id="rBrass" c={['#fff6cf', '#f3c552', '#b4781f']} />
    <R2 id="rDial" c={['#ffffff', '#fff7e2', '#f1dfb8']} />
    <R2 id="rEye" c={['#ffffff', '#fffaf0', '#e6dcc8']} />
    <radialGradient id="rGlow"><stop offset="0" stopColor="#fffbe0" /><stop offset="0.5" stopColor="#fffbe0" stopOpacity="0.8" /><stop offset="1" stopColor="#fffbe0" stopOpacity="0" /></radialGradient>
    <radialGradient id="rPink"><stop offset="0" stopColor="#ff9db8" stopOpacity="0.95" /><stop offset="1" stopColor="#ffd0dc" stopOpacity="0" /></radialGradient>
    <R2 id="rCherry" c={['#ff9a8a', '#e8323c', '#a3162b']} />
    <R2 id="rMango" c={['#fff0a0', '#ffc63d', '#f39a1e']} />
    <V2 id="gTub" c={['#d9fff0', '#8fe0c4', '#58bfa0']} />
    <V2 id="gSteel" c={['#ffffff', '#d3e2ec', '#93aebf']} />
    <V2 id="gJib" c={['#ffd95e', '#f7b01f']} />
    <V2 id="gStraw" h c={['#d59a3f', '#f3c96b', '#d59a3f']} />
    <V2 id="gCloud" c={['#ffffff', '#dff1fb']} />
  </defs>
);

/* ==== sets ==== */
const pin = (v: View) => { const z = Math.max(1.02, v.z); return {z, cx: 960 + cl(v.cx - 960, -(1050 - 960 / z), 1050 - 960 / z), cy: 540 + cl(v.cy - 540, -(588 - 540 / z), 588 - 540 / z)}; };
/** a painted place with the action pinned to it. blur = the soft copy, for close-ups */
export const Set: React.FC<{id: string; v: View; blur?: number; flip?: boolean; children?: any}> = ({id, v, blur = 0, flip, children}) => {
  const f = pin(v);
  return (
    <g transform={`translate(960 540) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>
      <g transform={flip ? 'translate(1920 0) scale(-1 1)' : undefined}>
        {blur < 1 && <Pic id={id} x={-96} y={-54} w={2112} />}
        {blur > 0 && <Pic id={id + '_blur'} x={-96} y={-54} w={2112} op={blur} />}
      </g>
      {children}
    </g>
  );
};
export const spot = (v: View, x: number, y: number): P => { const f = pin(v); return [960 + (x - f.cx) * f.z, 540 + (y - f.cy) * f.z]; };
export const Iris: React.FC<{x: number; y: number; p: number; c?: string; children: any}> = ({x, y, p, c = '#fff', children}) => {
  const id = uid();
  return p <= 0 ? null : p >= 1 ? <g>{children}</g> : (
    <g>
      <clipPath id={id}><circle cx={x} cy={y} r={p * 2200} /></clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={p * 2200} fill="none" stroke={c} strokeWidth={26 * (1 - p) + 8} />
    </g>
  );
};

/* ==== turns: shapes ==== */
export const dir = (q: number, r: number): P => [Math.sin(q * Math.PI * 2) * r, -Math.cos(q * Math.PI * 2) * r];
const n1 = (v: number) => Math.round(v * 100) / 100;
/** a slice of a circle from a to b, in turns */
export const slice = (r: number, a: number, b: number) => {
  if (b - a >= 0.9999) return `M0 ${-r}A${r} ${r} 0 1 1 0 ${r}A${r} ${r} 0 1 1 0 ${-r}Z`;
  const [x0, y0] = dir(a, r), [x1, y1] = dir(b, r);
  return `M0 0L${n1(x0)} ${n1(y0)}A${r} ${r} 0 ${b - a > 0.5 ? 1 : 0} 1 ${n1(x1)} ${n1(y1)}Z`;
};
export const arc = (r: number, a: number, b: number) => { const [x0, y0] = dir(a, r), [x1, y1] = dir(b, r); return `M${n1(x0)} ${n1(y0)}A${r} ${r} 0 ${b - a > 0.5 ? 1 : 0} 1 ${n1(x1)} ${n1(y1)}`; };
export const Shape: React.FC<{r: number; q: number; o?: number; from?: number; c?: string; data?: string}> = ({r, q, o = 1, from = 0, c = PART, data}) => q <= 0.002 || o <= 0 ? null : <path data-part={data} d={slice(r, from, from + q)} fill={c} opacity={o} stroke="#b83f28" strokeWidth={r * 0.02} strokeLinejoin="round" />;
/** the paper circle, folded into eight equal parts; `lit` of them are coloured, starting at the start line */
export const Paper: React.FC<{r: number; lit?: number; o?: number; creases?: number; frac?: number}> = ({r, lit = 0, o = 1, creases = 1, frac = 0}) => (
  <g opacity={o} data-paper={lit}>
    <circle r={r} fill="#fffdf3" stroke={INK} strokeWidth={r * 0.018} />
    {[...Array(8)].map((_, i) => { const k = cl(lit - i); return k > 0 && <path key={i} d={slice(r * mix(0.3, 1, k), i / 8, (i + 1) / 8)} fill={PART} stroke="#b83f28" strokeWidth={r * 0.014} strokeLinejoin="round" />; })}
    {creases > 0 && [0, 1, 2, 3].map((i) => { const [x, y] = dir(i / 8, r); return <path key={i} d={`M${x} ${y}L${-x} ${-y}`} stroke="#b9a377" strokeWidth={r * 0.012} strokeDasharray={`${r * 0.05} ${r * 0.03}`} opacity={creases} />; })}
    {frac > 0 && <Fraction x={dir(1 / 16, r * 0.63)[0]} y={dir(1 / 16, r * 0.63)[1]} s={r * 0.17 * frac} />}
  </g>
);
export const Fraction: React.FC<{x: number; y: number; s: number; a?: string; b?: string; c?: string}> = ({x, y, s, a = '1', b = '8', c = '#ffffff'}) => (
  <g transform={`translate(${x} ${y})`} data-word={a + '/' + b}>
    <Txt x={0} y={-s * 0.2} s={s} c={c}>{a}</Txt><rect x={-s * 0.42} y={-s * 0.07} width={s * 0.84} height={s * 0.12} rx={s * 0.05} fill={c} /><Txt x={0} y={s * 0.88} s={s} c={c}>{b}</Txt>
  </g>
);

/* ==== the door. 0,0 = the middle of its foot; the leaf is 560 wide and 800 high ==== */
export const DW = 560, DH = 800, SD: P = [0, -727], LD: P = [0, -198], NOSE: P = [0, -528], KEY: P = [-222, -430];
/** when the door itself speaks: [line, first word, which, last word, which] */
const SAYS: [number, string, number, string, number][] = [[1, 'no', 1, 'no', 1], [2, 'turn', 1, 'amount', 1], [2, 'then', 1, 'too', 1], [3, 'no', 1, 'no', 1], [4, 'now', 1, 'broom', 2], [4, 'still', 1, 'no', 1], [5, 'at', 1, 'last', 1], [5, 'a', 1, 'turn', 1], [6, 'and', 1, 'lovely', 1], [11, 'breathe', 1, 'in', 1], [17, 'no', 1, 'no', 1]];
const plain = (x: string) => x.toLowerCase().replace(/[^a-z]/g, '');
const VOICE: number[] = SAYS.flatMap(([l, a, na, b, nb]) => {
  const w = (timing.words as [number, string, number][]).filter((q) => q[0] === l).map((q) => [plain(q[1]), q[2]] as [string, number]);
  const find = (x: string, n: number) => w.filter((q) => q[0] === x)[n - 1]?.[1] ?? 0;
  const lo = find(a, na), hi = find(b, nb);
  return w.filter((q) => q[1] >= lo && q[1] <= hi).map((q) => q[1]);
});
export const talk = (t: number) => VOICE.reduce((m, a) => Math.max(m, t < a - 0.03 || t > a + 0.32 ? 0 : Math.sin(((t - a + 0.03) / 0.35) * Math.PI)), 0);
export type Look = {lid?: number; lx?: number; ly?: number; brow?: number; smile?: number; mouth?: number; nose?: number; cross?: number; happy?: number};
const blinkD = (t: number) => { const c = (t + 0.7) % 3.7; return c < 0.2 ? Math.sin((c / 0.2) * Math.PI) : 0; };
/** eyes, brows, nose, mouth. lid 0 shut .. 1 wide; brow -1 cross .. 1 raised; smile -1..1; happy = eyes shut in a smile */
const DoorFace: React.FC<Look & {t: number}> = ({t, lid = 0.62, lx = 0, ly = 0, brow = -0.5, smile = -0.6, mouth, nose = 0, cross = 0, happy = 0}) => {
  const id = uid(), m = Math.max(mouth ?? 0, talk(t)), L = cl(lid * (1 - blinkD(t)), 0.03, 1.1), sm = smile * 26, open = 6 + m * 40, y0 = -424;
  const top = `M-104 ${y0 - 26 - sm * 0.5}Q0 ${y0 - 26 + sm} 104 ${y0 - 26 - sm * 0.5}`, hole = `M-80 ${y0 - sm * 0.42}Q0 ${y0 - open * 0.42 + sm * 0.8} 80 ${y0 - sm * 0.42}Q0 ${y0 + open + sm * 0.9} -80 ${y0 - sm * 0.42}Z`;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${d * 128} -612)`}>
          <circle r={74} cy={5} fill="#0d5a5c" opacity={0.35} /><circle r={70} fill="url(#rBrass)" stroke={INK} strokeWidth={6} />
          <clipPath id={id + 'e' + (d + 1)}><circle r={56} /></clipPath>
          <circle r={56} fill="url(#rEye)" stroke={INK} strokeWidth={5} />
          <g clipPath={`url(#${id}e${d + 1})`}>
            <g transform={`translate(${cl(lx - d * cross, -1.2, 1.2) * 23} ${cl(ly + cross * 0.7, -1.2, 1.2) * 20 + 4})`}>
              <circle r={29} fill="#b5651d" /><circle r={29} fill="none" stroke="#6e3711" strokeWidth={5} /><circle r={15} fill="#24130c" /><circle cx={-9} cy={-10} r={8} fill="#fff" /><circle cx={9} cy={9} r={4} fill="#fff" opacity={0.7} />
            </g>
            {happy > 0.5 ? <rect x={-60} y={-60} width={120} height={120} fill="#e2ad42" /> : <g>
              <rect x={-60} y={-64} width={120} height={mix(110, 6, L)} fill="url(#gBrass)" stroke={INK} strokeWidth={6} />
              <rect x={-60} y={mix(58, 52, L)} width={120} height={30} fill="#d9a03a" stroke={INK} strokeWidth={5} opacity={L < 0.8 ? 1 : 0} />
            </g>}
          </g>
          {happy > 0.5 && <path d="M-36 14Q0 -36 36 14" fill="none" stroke={INK} strokeWidth={11} />}
          <circle r={56} fill="none" stroke={INK} strokeWidth={5} />
          {/* a carved wooden brow */}
          <g transform={`translate(0 ${-72 - brow * 14}) rotate(${d * brow * 11})`}><path d={`M${-d * 66} 14Q${-d * 30} -20 ${d * 58} -12Q${d * 74} -4 ${d * 62} 8Q${d * 10} 2 ${-d * 60} 26Q${-d * 74} 26 ${-d * 66} 14Z`} fill="url(#gWoodV)" stroke={INK} strokeWidth={6} /></g>
        </g>
      ))}
      {/* the knocker is a nose */}
      <g transform={`translate(${NOSE[0]} ${NOSE[1]}) rotate(${nose * 9}) scale(${1 + Math.abs(nose) * 0.08} ${1 - Math.abs(nose) * 0.06})`}>
        <g transform={`rotate(${sn(t, 2.6) * 2 + nose * 24} 0 12)`}><circle cy={36} r={30} fill="none" stroke={INK} strokeWidth={21} /><circle cy={36} r={30} fill="none" stroke="#efbf4e" strokeWidth={10} /><path d="M-22 18A30 30 0 0 0 -24 54" fill="none" stroke="#fff6cf" strokeWidth={4} /></g>
        <path d="M-40 12C-46 -16 -24 -34 0 -34C24 -34 46 -16 40 12C34 32 14 30 0 26C-14 30 -34 32 -40 12Z" fill="url(#rBrass)" stroke={INK} strokeWidth={6} />
        <ellipse cx={-15} cy={14} rx={7} ry={5} fill={INK} /><ellipse cx={15} cy={14} rx={7} ry={5} fill={INK} /><path d="M-22 -14Q-12 -25 2 -24" fill="none" stroke="#fffbe6" strokeWidth={6} />
      </g>
      {/* the letter box is a mouth */}
      <path d={`${top}L104 ${y0 + 26 - sm * 0.5 + m * 14}Q0 ${y0 + 30 + sm + m * 30} -104 ${y0 + 26 - sm * 0.5 + m * 14}Z`} fill="url(#gBrass)" stroke={INK} strokeWidth={6} />
      <path d={hole} fill="#5a1f1c" stroke={INK} strokeWidth={5} />
      {m > 0.35 && <path d={`M-34 ${y0 + open * 0.42 + sm * 0.5}Q0 ${y0 + open * 0.12 + sm * 0.6} 34 ${y0 + open * 0.42 + sm * 0.5}Q0 ${y0 + open * 0.56 + sm * 0.7} -34 ${y0 + open * 0.42 + sm * 0.5}Z`} fill="#e8705c" />}
      {[-94, 94].map((x) => <circle key={x} cx={x} cy={y0 - sm * 0.45} r={5} fill="#8a5a1a" />)}
    </g>
  );
};
export type Dial = {part?: number; trail?: number; glow?: number; tip?: number; paper?: number; papero?: number};
const DialFace: React.FC<{r: number}> = ({r}) => (<g><circle r={r + 8} cy={5} fill="#0d5a5c" opacity={0.35} /><circle r={r + 5} fill="url(#rBrass)" stroke={INK} strokeWidth={5} /><circle r={r - 5} fill="url(#rDial)" stroke={INK} strokeWidth={3.5} /></g>);
/** one dial: the painted start line, straight up, and the hand. len = the length of the hand */
const Hands: React.FC<Dial & {t: number; len: number; q: number; thick: number; wiggle?: number; name: string}> = ({t, len, q, part = 0, trail = 0, glow = 0, thick, paper = -1, papero = 1, wiggle = 0, name}) => (
  <g>
    {paper >= 0 && papero > 0 && <Paper r={len} lit={paper} o={papero} />}
    {part > 0 && <Shape r={len * part} q={q} data={name} />}
    <path d={`M0 0V${-len}`} stroke="#fff" strokeWidth={thick * 0.62} strokeLinecap="round" /><path d={`M0 0V${-len}`} stroke="#d8403a" strokeWidth={thick * 0.34} strokeDasharray={`${thick * 0.7} ${thick * 0.62}`} strokeLinecap="round" />
    {trail > 0 && q > 0.002 && <path d={arc(len, 0, q)} fill="none" stroke={MANGO} strokeWidth={7} strokeLinecap="round" opacity={trail} />}
    <g transform={`rotate(${q * 360 + wiggle})`} data-hand={name} data-turn={q.toFixed(4)}>
      {glow > 0 && <path d={`M0 0V${-len}`} stroke="#fff7a8" strokeWidth={thick * 3} strokeLinecap="round" opacity={0.75 * glow} />}
      <path d={`M${-thick * 0.5} ${thick * 0.9}L${-thick * 0.42} ${-len + thick * 1.5}H${-thick * 0.95}L0 ${-len}L${thick * 0.95} ${-len + thick * 1.5}H${thick * 0.42}L${thick * 0.5} ${thick * 0.9}Z`} fill={NAVY} stroke="#fff" strokeWidth={2} strokeLinejoin="round" />
    </g>
    <circle r={thick * 0.72} fill="url(#rBrass)" stroke={INK} strokeWidth={2.5} />
  </g>
);
/** a broom along a hand, from the middle of the dial outwards: L long. wave = the straw is bent by something */
export const Broom: React.FC<{len: number; wave?: number; string?: number; head?: number}> = ({len, wave = 0, string = 0, head = 84}) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d={`M0 14V${-len + head}`} stroke={INK} strokeWidth={15} /><path d={`M0 14V${-len + head}`} stroke="#d99a55" strokeWidth={9} /><path d={`M-2 10V${-len + head}`} stroke="#f6cd96" strokeWidth={2.5} />
    <g transform={`translate(0 ${-len + head})`}>
      <path d={`M-13 4C-20 -20 ${-40 + wave * 14} -46 ${-46 + wave * 40} ${-head}L${-22 + wave * 44} ${-head + 9}L${-6 + wave * 44} ${-head - 4}L${12 + wave * 44} ${-head + 8}L${28 + wave * 42} ${-head - 3}L${46 + wave * 40} ${-head + 4}C${40 + wave * 14} -46 20 -20 13 4Z`} fill="url(#gStraw)" stroke={INK} strokeWidth={5} />
      {[-20, -7, 7, 20].map((x) => <path key={x} d={`M${x * 0.5} -12Q${x + wave * 12} -40 ${x * 1.4 + wave * 40} ${-head + 16}`} fill="none" stroke="#b67a26" strokeWidth={3} />)}
      <rect x={-17} y={-15} width={34} height={13} rx={5} fill="#e4583f" stroke={INK} strokeWidth={4} />
    </g>
    {/* the string: as many windings as have been made */}
    {[...Array(6)].map((_, i) => { const k = cl(string - i); return k > 0 && <path key={i} d={`M-10 ${-9 - i * 6}Q0 ${-4 - i * 6} ${mix(-10, 10, k)} ${-10 - i * 6}`} fill="none" stroke="#c2304a" strokeWidth={4.5} />; })}
    {string >= 6 && <path d="M8 -26q16 -14 18 -2t-18 4q18 6 16 16t-16 -14" fill="none" stroke="#c2304a" strokeWidth={4} />}
  </g>
);
export type DoorProps = {t: number; look?: Look; long: number; short: number; L?: Dial; S?: Dial; broom?: {len: number; wave?: number; string?: number} | null; wiggleL?: number; wiggleS?: number; drip?: number};
const LeafArt: React.FC<DoorProps> = ({t, look, long, short, L, S, broom, wiggleL = 0, wiggleS = 0}) => (
  <g>
    <rect x={-DW / 2} y={-DH} width={DW} height={DH} rx={6} fill="url(#gLeaf)" stroke={INK} strokeWidth={7} />
    <path d={`M${-DW / 2 + 9} ${-DH + 9}V-9`} stroke="#8deae0" strokeWidth={5} opacity={0.8} />
    {[-172, -88, 88, 172].map((x) => <path key={x} d={`M${x} ${-DH + 12}V-10`} stroke="#167775" strokeWidth={3} opacity={0.35} />)}
    <path d="M-254 -776H254V-394H-254Z" fill="none" stroke="#167775" strokeWidth={5} opacity={0.6} /><path d="M-248 -770H248" stroke="#7fe3da" strokeWidth={4} opacity={0.7} />
    {[-262, 262].flatMap((x) => [-784, -590, -396, -200, -18].map((y) => <circle key={x + ' ' + y} cx={x} cy={y} r={7} fill="url(#rBrass)" stroke={INK} strokeWidth={3} />))}
    {/* the keyhole */}
    <g transform={`translate(${KEY[0]} ${KEY[1]})`}><rect x={-20} y={-32} width={40} height={64} rx={18} fill="url(#gBrass)" stroke={INK} strokeWidth={4.5} /><path d="M0 -16A10 10 0 0 1 6 2L9 18H-9L-6 2A10 10 0 0 1 0 -16Z" fill="#fff6c2" stroke={INK} strokeWidth={3} /></g>
    <g transform={`translate(${LD[0]} ${LD[1]})`}><DialFace r={182} />{[1, 2, 3, 4, 5, 6, 7].map((i) => { const [x, y] = dir(i / 8, 174); return <circle key={i} cx={x} cy={y} r={3.5} fill="#b9a377" />; })}<Hands t={t} len={LONG} q={long} thick={17} wiggle={wiggleL} name="long" {...L} /></g>
    <DoorFace t={t} {...look} />
    <g transform={`translate(${SD[0]} ${SD[1]})`}><DialFace r={52} /><Hands t={t} len={SHORT} q={short} thick={10} wiggle={wiggleS} name="short" {...S} />
      {broom && <g transform={`rotate(${short * 360 + wiggleS})`}><Broom {...broom} /></g>}</g>
  </g>
);
/** where a point of the leaf is when the door stands open (in turns). back = seen from the kitchen, where it opens towards us */
export const leafAt = (q: number, x: number, y: number, back = false): P => {
  const th = q * Math.PI * 2, u = DW / 2 - x, F = back ? 3000 : 1700, zz = u * Math.sin(th), s = back ? F / (F - zz) : F / (F + zz), hx = back ? -DW / 2 : DW / 2, X = hx - u * Math.cos(th) * (back ? -1 : 1);
  return [X * s, -430 + (y + 430) * s];
};
export const Leaf: React.FC<DoorProps & {open?: number; back?: boolean}> = ({open = 0, back = false, ...p}) => {
  const id = uid();
  if (open < 0.001 && !back) return <g data-open={0}><LeafArt {...p} /></g>;
  // small tiles, each leaning with the leaf, so nothing painted on it gets steps
  const N = 24, M = 5, cw = DW / N, xs = [...Array(N)].map((_, i) => -DW / 2 + cw * i), top = -DH - 4, ch = (DH + 8) / M;
  const A = leafAt(open, -DW / 2, -DH, back), B = leafAt(open, DW / 2, -DH, back), C = leafAt(open, DW / 2, 0, back), E = leafAt(open, -DW / 2, 0, back);
  // the thick edge of the leaf
  return (
    <g data-open={open.toFixed(4)}>
      <defs><g id={id}><LeafArt {...p} /></g>{xs.map((x, i) => [...Array(M)].map((_, m) => <clipPath key={i * M + m} id={`${id}${i}_${m}`}><rect x={x - 1.4} y={top + ch * m - 1.4} width={cw + 2.8} height={ch + 2.8} /></clipPath>))}</defs>
      <path d={`M${E[0]} ${E[1]}L${C[0]} ${C[1]}L${C[0] + 60} ${C[1] + 26}L${E[0] + 70} ${E[1] + 30}Z`} fill={INK} opacity={0.12} />
      {xs.map((x, i) => [...Array(M)].map((_, m) => {
        const y = top + ch * m, [x0, a0] = leafAt(open, x, y, back), [x1, a1] = leafAt(open, x + cw, y, back), [, b0] = leafAt(open, x, y + ch, back), [, b1] = leafAt(open, x + cw, y + ch, back);
        const sx = (x1 - x0) / cw, ky = (a1 - a0 + b1 - b0) / 2 / cw, sy = (b0 + b1 - a0 - a1) / 2 / ch, mid = (a0 + a1 + b0 + b1) / 4;
        return <g key={i * M + m} transform={`matrix(${sx} ${ky} 0 ${sy} ${x0 - x * sx} ${mid - ky * (x + cw / 2) - sy * (y + ch / 2)})`}><g clipPath={`url(#${id}${i}_${m})`}><g opacity={0.999}><use href={'#' + id} /></g></g></g>;
      }))}
      <path d={`M${A[0]} ${A[1]}L${B[0]} ${B[1]}L${C[0]} ${C[1]}L${E[0]} ${E[1]}Z`} fill="none" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <path d={`M${A[0]} ${A[1]}L${E[0]} ${E[1]}l${back ? -14 : -11} -3L${A[0] + (back ? -14 : -11)} ${A[1] + 3}Z`} fill="#1a7f7e" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    </g>
  );
};
/** the frame, its crown and its painted heart. shake in pixels */
export const Frame: React.FC<{t: number; heart?: number}> = ({t, heart = 0}) => (
  <g strokeLinejoin="round">
    <path d="M-352 0V-800H-280V0Z" fill="url(#gWood)" stroke={INK} strokeWidth={6} /><path d="M280 0V-800H352V0Z" fill="url(#gWood)" stroke={INK} strokeWidth={6} />
    <path d="M-372 -800H372V-842Q372 -852 356 -852H-356Q-372 -852 -372 -842Z" fill="url(#gWoodV)" stroke={INK} strokeWidth={6} />
    <path d="M-210 -852C-150 -856 -110 -905 0 -908C110 -905 150 -856 210 -852Z" fill="url(#gWoodV)" stroke={INK} strokeWidth={6} />
    {[-316, 316].map((x) => <g key={x}><path d={`M${x - 14} -30V-770M${x + 14} -30V-770`} stroke="#8a4d20" strokeWidth={4} opacity={0.5} />{[-740, -60].map((y) => <circle key={y} cx={x} cy={y} r={11} fill="url(#rBrass)" stroke={INK} strokeWidth={4} />)}<rect x={x - 44} y={-26} width={88} height={26} rx={5} fill="url(#gBrass)" stroke={INK} strokeWidth={5} /></g>)}
    {heart > 0 && <circle cy={-872} r={150 * heart} fill="url(#rPink)" opacity={0.9 * heart} />}
    <g transform={`translate(0 -872) scale(${1 + 0.35 * heart * (1 + 0.25 * sn(t, 0.7))})`}><path d="M0 22C-34 0 -26 -24 -11 -22C-4 -21 0 -14 0 -10C0 -14 4 -21 11 -22C26 -24 34 0 0 22Z" fill={mixc('#c98a7a', '#ff3f6e', heart)} stroke={INK} strokeWidth={4.5} /><path d="M-13 -13q4 -5 7 -1" stroke="#fff" strokeWidth={3.5} opacity={0.3 + 0.7 * heart} fill="none" strokeLinecap="round" /></g>
  </g>
);
/** a brass flower that lives in the frame. d = which way it leans (-1 left), out 0..1, x,y = its root; charge = it swells before it squirts */
export const Flower: React.FC<{t: number; x: number; y: number; d: number; out: number; charge?: number; look?: P; reach?: number; sad?: number}> = ({t, x, y, d, out, charge = 0, look = [0, 0], reach = 74, sad = 0}) => {
  const [hx, hy] = flowerAt(x, y, d, out, reach);
  return out <= 0.01 ? null : (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={`M${x} ${y}Q${x + (hx - x) * 0.6} ${y + 34 * out} ${hx} ${hy}`} fill="none" stroke={INK} strokeWidth={17} /><path d={`M${x} ${y}Q${x + (hx - x) * 0.6} ${y + 34 * out} ${hx} ${hy}`} fill="none" stroke="#e3ad42" strokeWidth={9} strokeDasharray="7 3" />
      <g transform={`translate(${hx} ${hy}) rotate(${d * 12 + sn(t, 1.9, x) * 4 + sad * d * 40}) scale(${cl(out * 1.1) * (1 + charge * 0.3)} ${cl(out * 1.1) * (1 - charge * 0.12)})`}>
        {[...Array(8)].map((_, i) => <ellipse key={i} cx={0} cy={-30} rx={14} ry={20} fill="url(#gBrass)" stroke={INK} strokeWidth={4.5} transform={`rotate(${i * 45 + 22})`} />)}
        <circle r={23} fill={charge > 0.3 ? '#8fd8f2' : '#ffe9a8'} stroke={INK} strokeWidth={5} />
        {[-1, 1].map((q) => <g key={q}><ellipse cx={q * 8} cy={-3} rx={6.5} ry={7.5} fill="#fff" stroke={INK} strokeWidth={2.5} /><circle cx={q * 8 + look[0] * 3} cy={-3 + look[1] * 3} r={3.2} fill={INK} /></g>)}
        <circle cy={11} r={3 + charge * 5} fill={INK} />
      </g>
    </g>
  );
};
export const flowerAt = (x: number, y: number, d: number, out: number, reach = 74): P => [x + d * reach * out, y - 14 * out];

/** a jet of water from a to b, from moment `s` on, for `dur` seconds, and the splash where it lands */
export const Jet: React.FC<{t: number; s: number; dur?: number; a: P; b: P; lift?: number; w?: number}> = ({t, s, dur = 0.62, a, b, lift = 60, w = 26}) => {
  const d = t - s, fl = 0.09;
  if (d < 0 || d > dur + 1) return null;
  const c: P = [(a[0] + b[0]) / 2, Math.min(a[1], b[1]) - lift], q = (p: number): P => [(1 - p) ** 2 * a[0] + 2 * p * (1 - p) * c[0] + p * p * b[0], (1 - p) ** 2 * a[1] + 2 * p * (1 - p) * c[1] + p * p * b[1]];
  const head = cl(d / fl), tail = cl((d - dur) / 0.14), pts = [...Array(13)].map((_, i) => q(mix(tail, head, i / 12)));
  const path = 'M' + pts.map((p, i) => `${n1(p[0])} ${n1(p[1] + Math.sin(t * 40 + i * 1.3) * 3)}`).join('L');
  const hit = d - fl;
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      {tail < 1 && <><path d={path} stroke="#2f8fc4" strokeWidth={w + 8} /><path d={path} stroke="#8fdcf7" strokeWidth={w} /><path d={path} stroke="#f2fdff" strokeWidth={w * 0.35} /></>}
      {hit > 0 && [...Array(18)].map((_, i) => {
        const n = i * 7.3 + s, st = rnd(n) * dur, e = hit - st; if (e < 0 || e > 0.75) return null;
        const an = rnd(n * 3) * Math.PI * 2, sp = 160 + 260 * rnd(n * 5), X = b[0] + Math.cos(an) * sp * e, Y = b[1] + Math.sin(an) * sp * e * 0.8 - 120 * e + 700 * e * e;
        return <path key={i} d="M0 -12C7 -2 8 8 0 9C-8 8 -7 -2 0 -12Z" transform={`translate(${X} ${Y}) scale(${1.1 - e})`} fill="#8fdcf7" stroke="#2f8fc4" strokeWidth={3} />;
      })}
      {hit > 0 && hit < dur && [0, 1, 2, 3, 4, 5, 6].map((i) => { const an = i * 0.9 + Math.floor(t * 18), r = 34 + 16 * rnd(an); return <path key={i} d={`M${b[0]} ${b[1]}L${b[0] + Math.cos(an) * r} ${b[1] + Math.sin(an) * r}`} stroke="#d9f6ff" strokeWidth={13} />; })}
    </g>
  );
};
/** drops that run off somebody who is wet */
export const Drips: React.FC<{t: number; x: number; y: number; w: number; h: number; n?: number; o?: number}> = ({t, x, y, w, h, n = 7, o = 1}) => o <= 0 ? null : (
  <g opacity={o}>{[...Array(n)].map((_, i) => { const p = (t * 0.9 + rnd(i * 3)) % 1; return <path key={i} d="M0 -10C6 -2 7 7 0 8C-7 7 -6 -2 0 -10Z" transform={`translate(${x + (rnd(i * 7) - 0.5) * w} ${y + p * p * h}) scale(${1.1 * Math.sin(Math.min(1, p * 4) * 1.57)})`} fill="#a8e6fa" stroke="#2f8fc4" strokeWidth={2.5} opacity={cl((1 - p) * 5)} />; })}</g>
);

/* ==== seen from above: the hinge is at 0,0; the shut door points left and opens clockwise ==== */
export const Plan: React.FC<{t: number; open: number; len?: number; part?: number; ghost?: number; path?: number; eyes?: P; marks?: number; r?: number; bold?: number}> = ({t, open, len = 560, part = 0, ghost = 0, path = 0, eyes = [0, 0], marks = 0, r = 1900, bold = 1}) => {
  const id = uid(), T = 140;
  const at = (q: number, d: number): P => { const [x, y] = dir(q - 0.25, d); return [x, y]; };
  const sec = (d: number, q: number) => { const [x, y] = at(q, d); return `M0 0H${-d}A${d} ${d} 0 0 1 ${n1(x)} ${n1(y)}Z`; };
  return (
    <g strokeLinejoin="round">
      <defs>
        <pattern id={id + 'm'} width={T * 2} height={T * 2} patternUnits="userSpaceOnUse"><rect width={T * 2} height={T * 2} fill="#fdf8e6" /><rect width={T} height={T} fill="#bfe9d8" /><rect x={T} y={T} width={T} height={T} fill="#bfe9d8" /><path d={`M0 0H${T * 2}M0 ${T}H${T * 2}M0 0V${T * 2}M${T} 0V${T * 2}`} stroke="#8fc7b4" strokeWidth={4} /></pattern>
        <pattern id={id + 'c'} width={T} height={T} patternUnits="userSpaceOnUse"><rect width={T} height={T} fill="#f8ead0" /><path d={`M0 0H${T}M0 0V${T}`} stroke="#d9bf93" strokeWidth={5} /></pattern>
      </defs>
      <rect x={-r} y={-r} width={2 * r} height={r} fill={`url(#${id}m)`} /><rect x={-r} y={0} width={2 * r} height={r} fill={`url(#${id}c)`} />
      {/* the wall, cut through */}
      {[[-r, r - len - 26], [26, r]].map(([x, w]) => <g key={x}><rect x={x} y={-14} width={w} height={72} fill="#2b1a10" opacity={0.14} /><rect x={x} y={-28} width={w} height={72} fill="#fff3da" stroke={INK} strokeWidth={6} /></g>)}
      {[-len - 26, -8].map((x) => <rect key={x} x={x - 14} y={-36} width={48} height={88} rx={8} fill="url(#gWoodV)" stroke={INK} strokeWidth={6} />)}
      {part > 0 && open > 0.002 && <path data-wedge={open.toFixed(4)} d={sec(len * 0.96 * part, open)} fill={PART} opacity={0.62} stroke="#b83f28" strokeWidth={6} />}
      <path d={`M0 0H${-len}`} stroke="#fff" strokeWidth={15} strokeLinecap="round" /><path d={`M0 0H${-len}`} stroke="#d8403a" strokeWidth={8} strokeDasharray="20 16" strokeLinecap="round" />
      {marks > 0 && [0.25, 0.5].map((q) => { const [x, y] = at(q, len); return <path key={q} d={`M0 0L${x} ${y}`} stroke={NAVY} strokeWidth={7} strokeDasharray="6 18" strokeLinecap="round" opacity={0.6 * marks} />; })}
      {path > 0 && (() => { const q = path, [x, y] = at(q, len + 6); return <g><path d={`M${-len - 6} 0A${len + 6} ${len + 6} 0 0 1 ${x} ${y}`} fill="none" stroke="#fff" strokeWidth={18 * bold} strokeLinecap="round" /><path d={`M${-len - 6} 0A${len + 6} ${len + 6} 0 0 1 ${x} ${y}`} fill="none" stroke="#2f7fd0" strokeWidth={10 * bold} strokeDasharray={`${4 * bold} ${22 * bold}`} strokeLinecap="round" /></g>; })()}
      {ghost > 0 && <g transform={`rotate(${ghost * 360})`} opacity={0.8}><rect x={-len} y={-20 - 4 * bold} width={len} height={40 + 8 * bold} rx={8} fill="#7fdcd4" stroke="#fff" strokeWidth={6 * bold} strokeDasharray="18 12" /></g>}
      <g transform={`rotate(${open * 360})`} data-plan={open.toFixed(4)}>
        <rect x={-len} y={-12} width={len + 6} height={48} rx={9} fill="#2b1a10" opacity={0.2} />
        <rect x={-len} y={-23} width={len + 6} height={46} rx={9} fill="url(#gPanel)" stroke={INK} strokeWidth={6} /><path d={`M${-len + 14} -12H-14`} stroke="#aef3ea" strokeWidth={6} strokeLinecap="round" />
        {[-1, 1].map((d) => <g key={d} transform={`translate(${-len * 0.55 + d * 38} 6) rotate(${-open * 360})`}><circle r={30} fill="url(#rBrass)" stroke={INK} strokeWidth={5} /><circle r={22} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={eyes[0] * 9} cy={eyes[1] * 9} r={11} fill="#24130c" /><circle cx={eyes[0] * 9 - 3} cy={eyes[1] * 9 - 4} r={3.5} fill="#fff" /></g>)}
        <circle cx={-len + 30} r={9} fill="url(#rBrass)" stroke={INK} strokeWidth={4} />
      </g>
      <circle r={20} fill="url(#rBrass)" stroke={INK} strokeWidth={6} /><circle r={6} fill={INK} />
    </g>
  );
};
/** the round brass mirror on the wall that shows the door from above */
export const Mirror: React.FC<{x: number; y: number; r: number; children: any}> = ({x, y, r, children}) => {
  const id = uid();
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M0 ${-r}V${-r - 700}`} stroke={INK} strokeWidth={20} /><path d={`M0 ${-r}V${-r - 700}`} stroke="#d58a4b" strokeWidth={11} />
      <circle r={r + 14} cy={9} fill={INK} opacity={0.18} /><circle r={r + 13} fill="url(#rBrass)" stroke={INK} strokeWidth={5} />
      <clipPath id={id}><circle r={r - 2} /></clipPath><g clipPath={`url(#${id})`}>{children}</g>
      <circle r={r - 2} fill="none" stroke={INK} strokeWidth={5} /><path d={arc(r * 0.86, 0.79, 0.92)} fill="none" stroke="#fff" strokeWidth={r * 0.06} opacity={0.7} strokeLinecap="round" />
      {[0.125, 0.375, 0.625, 0.875].map((q) => { const [a, b] = dir(q, r + 6); return <circle key={q} cx={a} cy={b} r={5} fill="#8a5a1a" />; })}
    </g>
  );
};
/** the inventor aunt's portrait. It is only a painting, but it winks */
export const Portrait: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => {
  const id = uid(), k = 0.42;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 -112L-40 -150M0 -112L40 -150M-40 -150L0 -190L40 -150" fill="none" stroke={INK} strokeWidth={0} />
      <ellipse rx={92} ry={112} cy={8} fill={INK} opacity={0.2} /><ellipse rx={92} ry={112} fill="url(#rBrass)" stroke={INK} strokeWidth={5} />
      <clipPath id={id}><ellipse rx={74} ry={94} /></clipPath>
      <g clipPath={`url(#${id})`}><rect x={-80} y={-100} width={160} height={200} fill="#a9dcea" /><circle cx={-40} cy={-50} r={60} fill="#d5f1f2" />
        <g transform={`translate(4 -6) scale(${k}) translate(-600 -205)`}><Pic id="aunt" x={0} y={0} w={951} /><AuntEyes t={t} mood="sly" /></g></g>
      <ellipse rx={74} ry={94} fill="none" stroke={INK} strokeWidth={4} />
    </g>
  );
};
const AuntEyes: React.FC<{t: number; mood: Mood}> = ({t, mood}) => <PaintedFace t={t} head={HEADS.aunt} mood={mood} only="eyes" seed={0.3} />;

/* ==== small actors ==== */
/** simple dot eyes for things: cute, always the same */
export const Eyes: React.FC<{t: number; x?: number; y?: number; s?: number; lx?: number; ly?: number; shut?: number; gap?: number; seed?: number; brow?: number}> = ({t, x = 0, y = 0, s = 1, lx = 0, ly = 0, shut = 0, gap = 16, seed = 0, brow}) => {
  const c = (t + seed * 1.7) % 3.3, b = Math.max(shut, c < 0.18 ? Math.sin((c / 0.18) * Math.PI) : 0);
  return (<g transform={`translate(${x} ${y}) scale(${s})`} strokeLinecap="round">{[-1, 1].map((d) => <g key={d} transform={`translate(${d * gap} 0)`}>
    {b > 0.85 ? <path d="M-9 0Q0 8 9 0" fill="none" stroke={INK} strokeWidth={4} /> : <g transform={`scale(1 ${1 - b * 0.9})`}><ellipse rx={11.5} ry={13.5} fill="#fff" stroke={INK} strokeWidth={3.5} /><circle cx={lx * 4.5} cy={ly * 5} r={6.5} fill="#24130c" /><circle cx={lx * 4.5 - 2} cy={ly * 5 - 2.5} r={2.2} fill="#fff" /></g>}
    {brow !== undefined && <path d={`M${-9} ${-20 - d * brow * -5}L9 ${-20 - d * brow * 5}`} stroke={INK} strokeWidth={4.5} />}</g>)}</g>);
};
/** the tape measure: a round yellow case with a face. nod in degrees */
export const TapeCase: React.FC<{t: number; x: number; y: number; s?: number; nod?: number; happy?: number; lx?: number; ly?: number; a?: number}> = ({t, x, y, s = 1, nod = 0, happy = 0.5, lx = 0, ly = 0, a = 0}) => (
  <g transform={`translate(${x} ${y + Math.abs(nod) * 0.3}) rotate(${a + nod * 0.5}) scale(${s} ${s * (1 - Math.abs(nod) * 0.004)})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-42 40H44Q50 40 50 32V-4C50 -34 28 -50 0 -50C-28 -50 -48 -30 -48 0V34Q-48 40 -42 40Z" fill="url(#gJib)" stroke={INK} strokeWidth={6} /><path d="M-34 -14Q-26 -36 -2 -38" fill="none" stroke="#fff3b8" strokeWidth={6} />
    <circle r={29} cy={2} fill="#3d4f63" stroke={INK} strokeWidth={4.5} /><g transform={`translate(0 ${nod * 0.25})`}><Eyes t={t} y={-3} s={0.8} gap={13} lx={lx} ly={ly + nod * 0.03} seed={2} /><path d={`M-9 ${17 - happy * 2}Q0 ${17 + happy * 11} 9 ${17 - happy * 2}`} fill="none" stroke="#ffe9a8" strokeWidth={4} /></g>
  </g>
);
/** a strip of tape of constant length len, bent to radius r (r = 0: straight). It starts at the origin, going right, and bends like the path of a clockwise hand; wrap = how much of it already lies on the circle */
export const Tape: React.FC<{len: number; r: number; w?: number; wrap?: number}> = ({len, r, w = 15, wrap = len}) => {
  const p = (d: number, off: number): P => { const e = Math.min(d, wrap), g = d - e, c = Math.cos(e / r), z = Math.sin(e / r); return [z * (r + off) + g * c, r - c * (r + off) + g * z]; };
  const N = 28, line = (off: number) => [...Array(N + 1)].map((_, i) => p((len * i) / N, off)).map((q) => `${n1(q[0])} ${n1(q[1])}`);
  return (
    <g strokeLinejoin="round"><path d={`M${line(0).join('L')}L${line(w).reverse().join('L')}Z`} fill="#ffd84a" stroke={INK} strokeWidth={2.6} />
      {[...Array(9)].map((_, i) => { const d = (len * i) / 8, a = p(d, 0), b = p(d, i % 4 ? w * 0.5 : w * 0.85); return <path key={i} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke={INK} strokeWidth={2} />; })}
    </g>
  );
};
export const Umbrella: React.FC<{t: number; x: number; y: number; open: number; c?: [string, string]; a?: number; s?: number}> = ({t, x, y, open, c = ['#ff7d5c', '#ffe9c2'], a = 0, s = 1}) => {
  const w = mix(26, 165, open), h = mix(150, 88, open), b = (-a * Math.PI) / 180, stick = `M0 0C${n1(Math.sin(b) * 24)} ${n1(-Math.cos(b) * 24)} 0 -34 0 -150`; // it leaves the hands straight up, then bends over
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <g fill="none"><path d={stick} stroke={INK} strokeWidth={13} /><path d={stick} stroke="#b98a57" strokeWidth={7} /></g>
      <g transform="translate(0 -130)">
        {[0, 1, 2, 3, 4, 5].map((i) => { const x0 = -w + (i * w) / 3, x1 = x0 + w / 3, m = (x0 + x1) / 2, q = open * 13; return <path key={i} d={`M0 ${-h * 0.62}C${x0 * 0.6} ${-h * 0.62} ${x0} ${-h * 0.15} ${x0} ${h * 0.4}Q${m} ${h * 0.4 - q} ${x1} ${h * 0.4}C${x1} ${-h * 0.15} ${x1 * 0.6} ${-h * 0.62} 0 ${-h * 0.62}Z`} fill={c[i % 2]} stroke={INK} strokeWidth={5} />; })}
        <path d={`M0 ${-h * 0.62}v-18`} stroke={INK} strokeWidth={8} /><path d={`M${-w * 0.62} ${-h * 0.14}Q${-w * 0.45} ${-h * 0.42} ${-w * 0.2} ${-h * 0.5}`} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} />
      </g>
    </g>
  );
};
/** a tub of mango ice cream with feelings. melt 0..1 */
export const IceCream: React.FC<{t: number; x: number; y: number; s?: number; melt: number; drip?: number; ly?: number}> = ({t, x, y, s = 1, melt, drip = 0, ly = 0}) => {
  const b = 1 + sn(t, 2.2) * 0.012;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse rx={190} ry={18} cy={2} fill={INK} opacity={0.16} />
      <g transform={`translate(0 -150) scale(${2 - b} ${b * (1 - melt * 0.14)})`}>
        <path d="M-150 20C-176 -60 -120 -104 -84 -96C-86 -170 -20 -204 24 -180C74 -196 116 -150 106 -98C158 -96 174 -40 150 20Z" fill="url(#rMango)" stroke={INK} strokeWidth={8} />
        <path d="M-92 -84Q-60 -112 -30 -92M36 -92Q70 -116 100 -86" fill="none" stroke="#e48b18" strokeWidth={6} opacity={0.6} /><path d="M-118 -46Q-112 -72 -92 -78M-42 -148Q-24 -170 0 -168" fill="none" stroke="#fffbe0" strokeWidth={10} opacity={0.9} />
        <g transform={`translate(14 ${-186 + melt * 8}) rotate(${10 + sn(t, 3) * 5})`}><path d="M4 -24Q14 -62 44 -70" fill="none" stroke="#3f8f3a" strokeWidth={7} /><circle r={30} cy={0} fill="url(#rCherry)" stroke={INK} strokeWidth={6} /><circle cx={-10} cy={-10} r={6} fill="#fff" opacity={0.9} /></g>
        <Eyes t={t} y={-50} s={1.9} gap={24} ly={ly} brow={-1.2} seed={1} /><path d={`M-20 ${4 + 2 * sn(t, 0.5)}Q0 -14 20 ${4 - 2 * sn(t, 0.5)}`} fill="none" stroke={INK} strokeWidth={7} />
        {/* a tear of worry */}
        {[-1, 1].map((d) => { const p = (t * 0.55 + (d > 0 ? 0.5 : 0)) % 1; return <path key={d} d="M0 -12C7 -2 8 8 0 9C-8 8 -7 -2 0 -12Z" transform={`translate(${d * (96 + 26 * p)} ${-110 + 100 * p * p})`} fill="#a8e6fa" stroke="#2f8fc4" strokeWidth={3} opacity={Math.sin(p * 3.14)} />; })}
      </g>
      <path d="M-168 -140H168L138 -8Q136 0 126 0H-126Q-136 0 -138 -8Z" fill="url(#gTub)" stroke={INK} strokeWidth={8} /><path d="M-134 -112L-116 -26" stroke="#fff" strokeWidth={11} opacity={0.75} />
      <rect x={-182} y={-160} width={364} height={32} rx={14} fill="#eafff6" stroke={INK} strokeWidth={8} />
      {/* it runs over the rim */}
      {[[-120, 60], [-62, 34], [70, 78], [128, 44]].map(([dx, l], i) => { const q = l * (0.4 + melt); return <path key={i} d={`M${dx - 15} -152V${-140 + q}A15 15 0 0 0 ${dx + 15} ${-140 + q}V-152Z`} fill="#ffc63d" stroke={INK} strokeWidth={5} />; })}
      {drip > 0 && drip < 1 && <path d="M0 -20C11 -4 13 12 0 14C-13 12 -11 -4 0 -20Z" transform={`translate(70 ${mix(-40, 0, drip * drip)}) scale(1.1)`} fill="#ffc63d" stroke={INK} strokeWidth={5} />}
    </g>
  );
};
export const Cherry: React.FC<{t: number; x: number; y: number; s?: number; a?: number}> = ({t, x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y + sn(t, 1.3) * 3}) rotate(${a + sn(t, 1.7) * 6}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {/* its boat is a wafer, its flag a mint leaf */}
    <path d="M-44 0H44L30 22H-30Z" fill="#eebb78" stroke={INK} strokeWidth={5} /><path d="M-30 4L-20 18M-8 2L2 20M14 2L24 18" stroke="#b9793a" strokeWidth={3} />
    <circle cy={-20} r={25} fill="url(#rCherry)" stroke={INK} strokeWidth={5} /><path d="M2 -42Q8 -66 26 -74" fill="none" stroke="#3f8f3a" strokeWidth={6} /><path d="M26 -74Q48 -92 62 -74Q46 -60 26 -74Z" fill="#7fcf5b" stroke={INK} strokeWidth={4} transform={`rotate(${sn(t, 0.9) * 10} 26 -74)`} />
    <Eyes t={t} y={-24} s={0.62} gap={12} lx={0.8} seed={3} /><path d="M-6 -11Q0 -4 6 -11" fill="none" stroke={INK} strokeWidth={3.5} />
  </g>
);
/** the melted ice cream on the floor, creeping. p 0..1 */
export const Puddle: React.FC<{t: number; x: number; y: number; p: number; w?: number}> = ({t, x, y, p, w = 270}) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y})`}><path d={(() => { const W = w * p, H = 66 * p, e = (i: number) => 1 + 0.07 * sn(t, 2.3, i * 0.3); return `M${-W} 0C${-W * 1.12 * e(1)} ${H * 0.5} ${-W * 0.7} ${H * 1.1 * e(2)} ${-W * 0.32} ${H * 0.82}C${-W * 0.1} ${H * 1.35 * e(3)} ${W * 0.3} ${H * 1.25} ${W * 0.42} ${H * 0.86}C${W * 0.8} ${H * 1.1} ${W * 1.14 * e(4)} ${H * 0.4} ${W} 0Z`; })()} fill="url(#rMango)" stroke="#b86e12" strokeWidth={5} strokeLinejoin="round" /><path d={`M${-w * p * 0.7} ${18 * p}Q${-w * p * 0.3} ${30 * p} 0 ${20 * p}`} fill="none" stroke="#fffbe0" strokeWidth={6 * p} opacity={0.8} strokeLinecap="round" /></g>
);
/** the small round rug. q = how far it has turned; ring = how much of the circle is lit */
export const Rug: React.FC<{t: number; x: number; y: number; q: number; ring?: number; glow?: number; rx?: number}> = ({t, x, y, q, ring = 0, glow = 0, rx = 150}) => {
  const e = 0.3, P1 = (a: number, r: number): P => { const [u, v] = dir(a, r); return [u, v * e]; };
  const lit = [...Array(49)].map((_, i) => P1((ring * i) / 48, rx * 1.13)).map((p) => `${n1(p[0])} ${n1(p[1])}`).join('L'), head = P1(ring, rx * 1.13);
  return (
    <g transform={`translate(${x} ${y})`} strokeLinecap="round" strokeLinejoin="round">
      <ellipse rx={rx} ry={rx * e} cy={8} fill={INK} opacity={0.2} /><ellipse rx={rx} ry={rx * e} fill="#7b5bd0" stroke={INK} strokeWidth={5} />
      {[...Array(16)].map((_, i) => { const a = P1(q + i / 16, rx * 0.98), b = P1(q + (i + 1) / 16, rx * 0.98); return i % 2 ? null : <path key={i} d={`M0 0L${a[0]} ${a[1]}A${rx} ${rx * e} 0 0 1 ${b[0]} ${b[1]}Z`} fill="#a98cf0" />; })}
      <ellipse rx={rx * 0.6} ry={rx * 0.6 * e} fill="#ffd76a" stroke={INK} strokeWidth={4} /><ellipse rx={rx * 0.34} ry={rx * 0.34 * e} fill="#ff8d6b" stroke={INK} strokeWidth={3} />
      {ring > 0.003 && <g fill="none"><path d={'M' + lit} stroke="#fff7bd" strokeWidth={26 + glow * 14} opacity={0.6} /><path d={'M' + lit} stroke={INK} strokeWidth={21 + glow * 5} opacity={0.75} /><path d={'M' + lit} stroke="#ffb01f" strokeWidth={14 + glow * 5} /><path d={'M' + lit} stroke="#fff3b0" strokeWidth={4} /><circle cx={head[0]} cy={head[1]} r={15} fill="#fff" stroke={INK} strokeWidth={4} /></g>}
    </g>
  );
};
/** steps for reaching the little hand; x,y = the middle of its foot, h = the height of its top */
export const Steps: React.FC<{x: number; y: number; h: number}> = ({x, y, h}) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round"><ellipse rx={130} ry={14} fill={INK} opacity={0.18} />
    <path d={`M-104 0L-70 ${-h}M104 0L70 ${-h}`} stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d={`M-104 0L-70 ${-h}M104 0L70 ${-h}`} stroke="#d58a4b" strokeWidth={15} strokeLinecap="round" />
    {[0.25, 0.5, 0.75].map((q) => <rect key={q} x={-104 + 34 * q} y={-h * q - 11} width={208 - 68 * q} height={22} rx={6} fill="url(#gWoodV)" stroke={INK} strokeWidth={5} />)}
    <rect x={-92} y={-h - 6} width={184} height={26} rx={8} fill="url(#gWoodV)" stroke={INK} strokeWidth={5} /></g>
);
/** the viewer's own arm from above, pointing up from 0,0: the hand is flat, the thumb on the inside. d = 1 right arm, -1 left arm */
export const Arm: React.FC<{len: number; d: number}> = ({len, d}) => (
  <g transform={`scale(${d} 1)`} strokeLinejoin="round" strokeLinecap="round">
    <path d={`M4 40L8 ${-len * 0.62}H62L78 40Z`} transform="translate(8 14)" fill={INK} opacity={0.18} />
    <path d={`M9 ${-len * 0.55}C8 ${-len * 0.7} 6 ${-len * 0.74} 5 ${-len * 0.8}C-2 ${-len * 0.92} 2 ${-len} 18 ${-len}C34 ${-len} 46 ${-len * 0.95} 50 ${-len * 0.82}L58 ${-len * 0.55}Z`} fill="#d9955f" stroke={INK} strokeWidth={6} />
    <path d={`M8 ${-len * 0.72}C-12 ${-len * 0.78} -10 ${-len * 0.88} 4 ${-len * 0.885}C18 ${-len * 0.88} 20 ${-len * 0.8} 24 ${-len * 0.74}`} fill="#e5a670" stroke={INK} strokeWidth={5} />
    <path d={`M30 ${-len * 0.985}V${-len * 0.86}`} stroke="#b0693a" strokeWidth={4} fill="none" />
    <path d={`M2 44L7 ${-len * 0.62}Q34 ${-len * 0.65} 63 ${-len * 0.62}L80 44Z`} fill="#ffc83f" stroke={INK} strokeWidth={6} /><path d={`M7 ${-len * 0.58}Q34 ${-len * 0.61} 63 ${-len * 0.58}`} fill="none" stroke="#e4583f" strokeWidth={9} /><path d={`M18 20L20 ${-len * 0.52}`} stroke="#fff0b5" strokeWidth={8} opacity={0.8} />
  </g>
);
export const Halo: React.FC<{t: number; x: number; y: number; r: number; o?: number; rays?: boolean}> = ({t, x, y, r, o = 1, rays = true}) => o <= 0 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) rotate(${t * 9})`}>{rays && [...Array(14)].map((_, i) => <path key={i} d={`M0 0L${-r * 0.1} ${-r}H${r * 0.1}Z`} fill="#fff7c9" opacity={0.55} transform={`rotate(${(i * 360) / 14})`} />)}<circle r={r * 0.95} fill="url(#rGlow)" /></g>
);
export const Puff: React.FC<{t: number; a: number; x: number; y: number; d?: number; s?: number}> = ({t, a, x, y, d = 1, s = 1}) => { const q = (t - a) / 0.8; return q <= 0 || q >= 1 ? null : <g opacity={1 - q * q}>{[0, 1, 2].map((i) => <circle key={i} cx={x + d * (20 + eo(q) * (50 + i * 26)) * s} cy={y - i * 7 * s - q * 20} r={(12 + 15 * eo(q) - i * 2) * s} fill="#fff" stroke="#b9cbd6" strokeWidth={3} />)}</g>; };
export const Twinkle: React.FC<{t: number; a: number; x: number; y: number; r?: number}> = ({t, a, x, y, r = 30}) => <Spark x={x} y={y} r={r * bump(t, a, a + 0.6)} c="#fff" />;

/* ==== the crane and the teaspoon ==== */
export const Crane: React.FC<{t: number; x: number; y: number; len: number; q: number; paper?: number; po?: number; hook?: number; look?: P; blink?: number; smug?: number; grow?: number}> = ({t, x, y, len, q, paper = -1, po = 0, hook = 0, look = [0, 0], blink = 0, smug = 0, grow = 0}) => {
  const L = len * (1 + grow), [tx, ty] = dir(q, L), n = 12;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round" strokeLinecap="round">
      {po > 0 && <Paper r={len * 0.62} lit={paper} o={po} />}
      <path d={`M0 0V${-len}`} stroke="#fff" strokeWidth={15} /><path d={`M0 0V${-len}`} stroke="#d8403a" strokeWidth={8} strokeDasharray="20 16" />
      {/* the jib */}
      <g transform={`rotate(${q * 360})`} data-hand="crane" data-turn={q.toFixed(4)}>
        <path d={`M-30 0L-13 ${-L}H13L30 0Z`} fill="#fff4c2" opacity={0.5} />
        <path d={`M-30 0L-13 ${-L}M30 0L13 ${-L}` + [...Array(n)].map((_, i) => { const a = i / n, b = (i + 1) / n, w = (k: number) => mix(30, 13, k), s = i % 2 ? 1 : -1; return `M${s * w(a)} ${-L * a}L${-s * w(b)} ${-L * b}`; }).join('')} fill="none" stroke={INK} strokeWidth={15} />
        <path d={`M-30 0L-13 ${-L}M30 0L13 ${-L}` + [...Array(n)].map((_, i) => { const a = i / n, b = (i + 1) / n, w = (k: number) => mix(30, 13, k), s = i % 2 ? 1 : -1; return `M${s * w(a)} ${-L * a}L${-s * w(b)} ${-L * b}`; }).join('')} fill="none" stroke="#ffc42e" strokeWidth={8} />
        <circle cy={-L} r={17} fill="url(#rBrass)" stroke={INK} strokeWidth={5} />
      </g>
      {/* the hook block is its head: it can come down to look, while the jib stays where it is */}
      <g transform={`translate(${tx} ${ty})`}>
        <path d={`M0 0V${60 + hook}`} stroke={INK} strokeWidth={7} />
        <g transform={`translate(0 ${104 + hook}) rotate(${sn(t, 2.7) * 4})`}>
          <path d="M0 40V58Q0 84 -22 82Q-38 78 -32 62" fill="none" stroke={INK} strokeWidth={20} /><path d="M0 40V58Q0 84 -22 82Q-38 78 -32 62" fill="none" stroke="#93aebf" strokeWidth={9} />
          <rect x={-62} y={-46} width={124} height={92} rx={26} fill="url(#gJib)" stroke={INK} strokeWidth={7} /><path d="M-44 -32H20" stroke="#fff6c9" strokeWidth={7} />
          <Eyes t={t} y={-6} s={1.35} gap={18} lx={look[0]} ly={look[1]} shut={blink} seed={4} /><path d={`M-18 ${28 - smug * 4}Q${smug * 6} ${30 + smug * 9} 18 ${28 - smug * 8}`} fill="none" stroke={INK} strokeWidth={6} />
        </g>
      </g>
      {/* its body */}
      <path d="M-120 70H120L104 -6Q100 -34 66 -36H-66Q-100 -34 -104 -6Z" fill="#ff8a5c" stroke={INK} strokeWidth={7} /><path d="M-84 -14H20" stroke="#ffd0b5" strokeWidth={8} /><rect x={-140} y={48} width={280} height={56} rx={28} fill="#51647a" stroke={INK} strokeWidth={7} />{[-96, -32, 32, 96].map((q) => <circle key={q} cx={q} cy={76} r={17} fill="#cdd9e3" stroke={INK} strokeWidth={5} />)}
      <circle r={23} fill="url(#rBrass)" stroke={INK} strokeWidth={6} />
    </g>
  );
};
export const Spoon: React.FC<{t: number; x: number; y: number; len: number; q: number; paper?: number; po?: number; mood?: number; look?: P; s?: number}> = ({t, x, y, len, q, paper = -1, po = 0, mood = 0.5, look = [0, 0], s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {po > 0 && <Paper r={len * 0.86} lit={paper} o={po} />}
    <path d={`M0 0V${-len}`} stroke="#fff" strokeWidth={9} /><path d={`M0 0V${-len}`} stroke="#d8403a" strokeWidth={5} strokeDasharray="13 10" />
    <g transform={`rotate(${q * 360})`} data-hand="spoon" data-turn={q.toFixed(4)}>
      <path d={`M-6 4L-5 ${-len + 74}H5L6 4Z`} fill="url(#gSteel)" stroke={INK} strokeWidth={4.5} />
      <g transform={`translate(0 ${-len + 40})`}><ellipse rx={30} ry={41} fill="url(#gSteel)" stroke={INK} strokeWidth={5} /><path d="M-17 -12Q-14 -27 -2 -31" fill="none" stroke="#fff" strokeWidth={6} /><g transform={`rotate(${-q * 360})`}><Eyes t={t} y={-5} s={0.78} gap={13} lx={look[0]} ly={look[1]} seed={5} /><path d={`M-9 ${15 - mood * 3}Q0 ${15 + mood * 10} 9 ${15 - mood * 3}`} fill="none" stroke={INK} strokeWidth={4} /></g></g>
    </g>
    <circle r={11} fill="url(#rBrass)" stroke={INK} strokeWidth={4.5} />
  </g>
);
