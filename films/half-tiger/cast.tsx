// The cast, props and sets of this film. Zubin and the places are painted (pictures.json). The tiger, Pintu, the mirror, the kite
// and everything else are drawn here. EVERY tiger on screen (torn, slid, mirrored, folded, flown) is the one drawing <Tiger/>,
// moved, clipped or reflected by arithmetic, so each copy is exactly right. Lengths on the tiger are in "steps": it is 20 wide, middle line at 0.
import React from 'react';
import {PaintedFace, type Head} from './faces';
import {Pic, back, cl, ei, eio, eo, hOf, mix, pr, rnd, sc, sn, type Mood, type P, type View} from '@kit';
import {K, fontFamily, widthOf} from './text';

export const INK = '#4a2a1c', PINK = '#3b2f63';
export const lin = (x: number) => x;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** up and down again between a and b */
export const bump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));
/** a wobble that dies down after a */
export const ring = (t: number, a: number, w = 16, d = 5) => (t < a ? 0 : Math.sin((t - a) * w) * Math.exp(-(t - a) * d));
const uid = () => React.useId().replace(/\W/g, '');

/* ---- Zubin: measured on the pictures at full size (see Head in faces.tsx) ---- */
const SK = '#d0905f';
export const HEADS: Record<string, Head> = {
  shock: {x: 359, y: 258, r: 122, nose: 56, lips: 94, skin: SK, build: 'child'},
  explain: {x: 366, y: 254, r: 122, nose: 56, lips: 94, skin: SK, build: 'child'},
  wonder: {x: 483, y: 257, r: 122, nose: 56, lips: 94, skin: SK, build: 'child'},
  cheer: {x: 432, y: 255, r: 122, nose: 56, lips: 94, skin: SK, build: 'child'},
  reach: {x: 340, y: 258, r: 114, nose: 54, lips: 90, turn: 28, skin: SK, build: 'child'},
  paint: {x: 318, y: 254, r: 114, nose: 54, lips: 90, turn: 28, tilt: -4, skin: SK, build: 'child'},
  reel: {x: 278, y: 246, r: 114, nose: 54, lips: 90, turn: 28, tilt: -11, skin: SK, build: 'child'},
  delight: {x: 186, y: 266, r: 114, nose: 54, lips: 90, turn: -28, tilt: 3, skin: SK, build: 'child'},
};
export const HAND = {hook: [738, 350], palm: [628, 668], brush: [955, 205], reel: [440, 540]} satisfies Record<string, P>;
type Id = 'shock' | 'explain' | 'reach' | 'delight' | 'paint' | 'wonder' | 'reel' | 'cheer';
const TALL = 1320, skew = (a: number) => Math.tan((a * Math.PI) / 180);
type KidP = {t: number; id: Id; x: number; y?: number; gh?: number; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; lean?: number; dip?: number; flip?: boolean; seed?: number};
/** x,y = between the feet; gh = his height standing. He never travels: he leans (degrees to the right, feet flat) and dips */
export const Zubin: React.FC<KidP> = ({t, id, x, y = FLOOR, gh = GH, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0, lean = 0, dip = 0, flip, seed = 0.4}) => {
  const W = 1 / sc(id, 1), H = hOf(id, W), k = gh / TALL, f = flip ? -1 : 1;
  return (
    <g>
      <ellipse cx={x} cy={y - 6} rx={gh * 0.21} ry={gh * 0.026} fill="#6b4a63" opacity={0.26} />
      <g transform={`translate(${x} ${y}) skewX(${-lean}) scale(${f * k * (1 + dip * 0.3)} ${k * (1 - dip) * (1 + sn(t, 2.8, seed) * 0.003)}) translate(${-W / 2} ${-H})`}>
        <Pic id={id} x={0} y={0} w={W} />
        <PaintedFace t={t} head={HEADS[id]} mood={mood} was={was} p={pr(t, since, since + 0.22, eio)} lx={lx * f} ly={ly} seed={seed} glasses="#2f7fc0" />
      </g>
    </g>
  );
};
/** where a pixel of his picture lands in the place */
export const zAt = (id: Id, x: number, p: P, o: {y?: number; gh?: number; lean?: number; dip?: number; flip?: boolean} = {}): P => {
  const {y = FLOOR, gh = GH, lean = 0, dip = 0, flip} = o, W = 1 / sc(id, 1), k = gh / TALL, up = (hOf(id, W) - p[1]) * k * (1 - dip);
  return [x + (flip ? -1 : 1) * (p[0] - W / 2) * k * (1 + dip * 0.3) + up * skew(lean), y - up];
};
export const FLOOR = 985, GH = 610;

/* ---- colours ---- */
const G2: React.FC<{id: string; c: string[]}> = ({id, c}) => (
  <radialGradient id={id} cx=".36" cy=".26" r=".9">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</radialGradient>
);
const V2: React.FC<{id: string; c: string[]}> = ({id, c}) => (
  <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</linearGradient>
);
export const Paint: React.FC = () => (
  <defs>
    <V2 id="tFur" c={['#ffb347', '#fb8f2b', '#f0761d']} />
    <V2 id="tEar" c={['#ffd0b5', '#ff9f86']} />
    <G2 id="tNose" c={['#ff9db0', '#ee5f7f', '#c93f63']} />
    <G2 id="tEye" c={['#eaff9a', '#a8d63d', '#5fa02a']} />
    <G2 id="pSkin" c={['#e3ebff', '#b3c5f5', '#8098dd']} />
    <G2 id="pDark" c={['#a9bbef', '#8ba1e0', '#6a80c8']} />
    <G2 id="pEar" c={['#ffd9e6', '#f7b1cc', '#d98bb4']} />
    <V2 id="wood" c={['#f3c98a', '#dca05a', '#b9783a']} />
    <V2 id="board" c={['#f4fbfb', '#dff1f2', '#c9e6ea']} />
    <V2 id="glass" c={['#f7ffff', '#dcf3fa', '#c2e6f3']} />
    <V2 id="frame" c={['#ff9c86', '#f0705a', '#cf4d3e']} />
    <V2 id="silk" c={['#2f9cc9', '#1f7fae', '#176692']} />
    <V2 id="tape" c={['#fff9e6', '#fff1c4']} />
    <V2 id="pot" c={['#5fd0d8', '#2fa8b8', '#1d8496']} />
    <V2 id="brass" c={['#fff0b0', '#eab84a', '#a86c1c']} />
    <V2 id="sand" c={['#ffe08a', '#f5b53a']} />
    <V2 id="pj" c={['#ffffff', '#eaf1ff']} />
    <V2 id="flagA" c={['#ffd257', '#f7b42c']} />
    <pattern id="stripes" width={46} height={46} patternUnits="userSpaceOnUse"><rect width={46} height={46} fill="#fdfdff" /><rect width={20} height={46} fill="#6fa8ee" /></pattern>
  </defs>
);

/* ---- places ---- */
const pin = (v: View) => {
  const z = Math.max(1.02, v.z);
  return {z, cx: 960 + cl(v.cx - 960, -(1050 - 960 / z), 1050 - 960 / z), cy: 540 + cl(v.cy - 540, -(588 - 540 / z), 588 - 540 / z)};
};
/** a painted place with the action pinned to it, so feet and floors never slide apart */
export const Place2: React.FC<{id: string; v: View; blur?: number; children?: any}> = ({id, v, blur = 0, children}) => {
  const f = pin(v);
  return (
    <g transform={`translate(960 540) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>
      {blur < 1 && <Pic id={id} x={-96} y={-54} w={2112} />}
      {blur > 0 && <Pic id={id + '_blur'} x={-96} y={-54} w={2112} op={blur} />}
      {children}
    </g>
  );
};

/* ==== THE TIGER ==== */
const HALF = 'C-3 -8 -6.2 -7.4 -8.2 -5C-9.6 -3.2 -10 -1 -10 1C-10 4 -8.9 5.2 -7.6 6.8C-5.6 8.9 -2.8 9.4 0 9.4';
const EAR = 'M-8.7 -4.1C-9.7 -7 -10 -10.2 -9.2 -11C-7.6 -11.4 -4.7 -9.1 -3.3 -7.1C-5 -5.4 -7 -4.6 -8.7 -4.1Z';
export type Part = 'ear' | 'eye' | 's1' | 's2' | 's3' | 's4' | 's5' | 'w1' | 'w2' | 'w3' | 'fur';
type Show = (p: Part) => number;
const all: Show = () => 1;
type TigerP = {blink?: number; look?: number; lookY?: number; left?: Show; right?: Show; ek?: number; eak?: number; nk?: number; grin?: number};
/** the left side, from the edge to the middle line. The right side is this same drawing, reflected */
const Side: React.FC<{show: Show; blink: number; look: number; lookY: number; ek: number; eak: number}> = ({show, blink, look, lookY, ek, eak}) => {
  const st = (id: Part, d: string, x: number, y: number) => { const k = show(id); return k <= 0 ? null : <path d={d} fill="#4a2417" transform={k === 1 ? undefined : `translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`} />; };
  const e = show('eye'), ear = show('ear'), fur = show('fur');
  return (
    <g>
      {ear > 0 && (
        <g transform={`translate(-6 -6) scale(${ear * eak}) translate(6 6)`}>
          <path d={EAR} fill="url(#tFur)" stroke={INK} strokeWidth={0.26} strokeLinejoin="round" />
          <path d="M-8.2 -5.4C-8.9 -7.6 -9 -9.4 -8.6 -9.8C-7.6 -9.8 -5.8 -8.4 -4.8 -7.1C-6 -6.1 -7.2 -5.7 -8.2 -5.4Z" fill="url(#tEar)" />
        </g>
      )}
      {fur < 1 && <path d={`M0.04 -7.9L0 -7.9${HALF}L0.04 9.4Z`} fill="#fff6e2" />}
      {fur > 0 && <path d={`M0.04 -7.9L0 -7.9${HALF}L0.04 9.4Z`} fill="url(#tFur)" opacity={fur} />}
      <path d={`M0 -7.9${HALF}`} fill="none" stroke={INK} strokeWidth={0.26} />
      {fur > 0 && <g opacity={fur}><ellipse cx={-4.1} cy={-1.3} rx={2.5} ry={3} fill="#fff3da" /><path d="M-9.4 3C-9 5.6 -7 8.6 -2 9.1C-5 7.8 -7.6 6 -9.4 3Z" fill="#fff3da" opacity={0.9} /></g>}
      {st('s1', 'M-2 -7.6C-1.25 -6.6 -1.35 -5 -2 -3.9C-2.65 -5 -2.75 -6.6 -2 -7.6Z', -2, -5.8)}
      {st('s2', 'M-4.6 -7.1C-3.7 -6.5 -3.4 -5.6 -3.7 -4.7C-4.7 -5.1 -5.4 -6 -5.5 -6.8Z', -4.4, -6)}
      {st('s3', 'M-9.4 -2.5C-8.4 -2.7 -7.4 -2.3 -6.8 -1.5C-7.8 -1.2 -8.9 -1.2 -9.8 -1.3Z', -8.4, -1.9)}
      {st('s4', 'M-9.95 0.6C-8.8 0.3 -7.6 0.7 -6.9 1.5C-7.9 1.8 -9 1.9 -9.95 1.8Z', -8.5, 1.1)}
      {st('s5', 'M-8 6.2C-7.2 5.8 -6.2 6.1 -5.6 6.8C-6.2 7.3 -6.7 7.5 -7 7.4Z', -6.8, 6.6)}
      {e > 0 && (
        <g transform={`translate(-4 -1) scale(${e * ek})`}>
          {blink > 0.6 ? <path d="M-1.5 0.1Q0 -1.5 1.5 0.1" fill="none" stroke={INK} strokeWidth={0.42} strokeLinecap="round" /> : (
            <g transform={`scale(1 ${1 - blink * 0.8})`}>
              <ellipse rx={1.6} ry={1.8} fill="#fffdf6" stroke={INK} strokeWidth={0.26} />
              <circle cx={look * 0.4} cy={lookY * 0.45} r={1.15} fill="url(#tEye)" stroke={INK} strokeWidth={0.12} />
              <ellipse cx={look * 0.45} cy={lookY * 0.5} rx={0.6} ry={0.74} fill="#231310" />
              <circle cx={look * 0.45} cy={lookY * 0.5 - 0.44} r={0.27} fill="#fff" />
            </g>
          )}
          <path d="M-1.6 -2.7Q-0.2 -3.5 1.3 -2.7" fill="none" stroke={INK} strokeWidth={0.4} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};
const WH: [Part, string][] = [['w1', 'M-3.6 4.4Q-6.4 3.2 -9 3.2'], ['w2', 'M-3.6 5Q-6.4 4.5 -8.7 4.9'], ['w3', 'M-3.5 5.6Q-5.8 6 -7.6 7']];
/** the whole tiger, exactly the same on both sides of x = 0. `look` moves both eyes towards the middle, so it stays symmetrical */
export const Tiger: React.FC<TigerP> = ({blink = 0, look = 0, lookY = 0, left = all, right = all, ek = 1, eak = 1, nk = 1, grin = 1}) => {
  const p = {blink, look, lookY, ek, eak}, mid = Math.min(left('fur'), right('fur'));
  const both = (n: (show: Show) => React.ReactNode) => <>{n(left)}<g transform="scale(-1 1)">{n(right)}</g></>;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {both((show) => <Side show={show} {...p} />)}
      {both((show) => <path d="M0.03 -7.6C-0.5 -6.8 -0.45 -5.6 0 -4.8L0.03 -4.8Z" fill="#4a2417" opacity={show('fur') > 0 ? 1 : 0} />)}
      {both((show) => show('fur') > 0 && <g opacity={show('fur')}><path d="M0.03 3.2C-1.6 2.6 -4.9 3 -4.9 5.1C-4.9 7.2 -2.4 8 0 8.3L0.03 8.3Z" fill="#fffaf0" /></g>)}
      {both((show) => WH.map(([id, d]) => show(id) > 0 && <path key={id} d={d} fill="none" stroke={INK} strokeWidth={0.24} strokeDasharray="7" strokeDashoffset={7 * (1 - Math.min(1, show(id)))} />))}
      {both((show) => show('fur') > 0 && (
        <g opacity={show('fur')}>
          <path d={`M0.02 4V5Q-0.7 ${5.9 + grin * 0.5} -2 ${5.8 + grin * 0.3}Q-3 5.6 -3.2 ${5.2 - grin * 0.2}`} fill="none" stroke={INK} strokeWidth={0.3} />
          <circle cx={-2.9} cy={4.4} r={0.13} fill={INK} /><circle cx={-2.4} cy={4.9} r={0.13} fill={INK} />
        </g>
      ))}
      {mid > 0 && <g opacity={mid} transform={`translate(0 2.8) scale(${nk}) translate(0 -2.8)`}>
        <path d="M-1.2 1.6C-2.25 1.6 -2.3 2.7 -1.4 3.3C-0.8 3.75 -0.4 4.1 0 4.1C0.4 4.1 0.8 3.75 1.4 3.3C2.3 2.7 2.25 1.6 1.2 1.6Z" fill="url(#tNose)" stroke={INK} strokeWidth={0.24} />
        <ellipse cx={0} cy={2.1} rx={0.8} ry={0.24} fill="#fff" opacity={0.6} />
      </g>}
    </g>
  );
};
/* the torn edge: x stays at 3, with paper fibres a sixth of a step to each side */
export const TORN = 3;
const JAG = [...Array(25)].map((_, i) => [TORN + (rnd(i * 3 + 2) - 0.5) * 0.44, -12 + i] as P);
const jag = JAG.map((p) => p.map((n) => n.toFixed(2)).join(' ')).join('L');
const OUT = `M0 -7.9${HALF}C2.8 9.4 5.6 8.9 7.6 6.8C8.9 5.2 10 4 10 1C10 -1 9.6 -3.2 8.2 -5C6.2 -7.4 3 -8 0 -7.9Z`;
const EAR2 = EAR.replace(/-?[\d.]+ -?[\d.]+/g, (q) => { const [x, y] = q.split(' ').map(Number); return `${-x} ${y}`; });
export const Sil: React.FC<{c?: string; o?: number}> = ({c = '#5a3a63', o = 0.22}) => <g fill={c} opacity={o}><path d={OUT} /><path d={EAR} /><path d={EAR2} /></g>;
/** the piece on one side of the tear. side 'left' = what is left (-10 to 3), 'right' = what flew away */
export const Piece: React.FC<TigerP & {side?: 'left' | 'right'; lift?: number; veil?: number}> = ({side = 'left', lift = 0, veil = 0, ...p}) => {
  const id = uid(), d = `M${jag}L${side === 'left' ? '-14 12L-14 -12' : '16 12L16 -12'}Z`;
  return (
    <g>
      <clipPath id={id}><path d={d} /></clipPath>
      <g transform={`translate(${0.18 + lift * 0.5} ${0.26 + lift * 0.8})`}><g clipPath={`url(#${id})`}><Sil o={0.22 - lift * 0.06} /></g></g>
      <g clipPath={`url(#${id})`}>
        <Tiger {...p} />
        <clipPath id={id + 'f'}><path d={OUT} /></clipPath>
        <g clipPath={`url(#${id}f)`}><path d={`M${jag}`} fill="none" stroke={INK} strokeWidth={0.72} /><path d={`M${jag}`} fill="none" stroke="#fffaf0" strokeWidth={0.5} /></g>
        {veil > 0 && <Sil c="#ffffff" o={veil} />}
      </g>
    </g>
  );
};
/** the right half (0 to 10) folding over the line x = 0. p = 0 flat .. 1 lying on the left half. The same drawing, squeezed by the cosine of the turn */
export const Folded: React.FC<TigerP & {p: number}> = ({p, ...q}) => {
  const id = uid(), c = Math.cos(p * Math.PI), up = Math.sin(p * Math.PI);
  return (
    <g>
      <clipPath id={id + 'l'}><rect x={-14} y={-14} width={14.02} height={28} /></clipPath>
      <clipPath id={id + 'r'}><rect x={0} y={-14} width={14} height={28} /></clipPath>
      <g transform="translate(.18 .26)"><g clipPath={`url(#${id}l)`}><Sil /></g><g clipPath={`url(#${id}r)`} transform={`scale(${c} 1)`}><Sil o={0.2 * (c > 0 ? 1 : 0.4)} /></g></g>
      <g clipPath={`url(#${id}l)`}><Tiger {...q} /></g>
      {Math.abs(c) > 0.01 && (
        <g transform={`matrix(${c} ${-up * 0.07} 0 ${1 + up * 0.05} 0 0)`}>
          <g clipPath={`url(#${id}r)`}><Tiger {...q} />{c < 0 && <Sil c="#fff8ea" o={0.45} />}<Sil c="#ffffff" o={0.25 * up} /></g>
        </g>
      )}
    </g>
  );
};
/** steps to places: the tiger's middle stands at X0,Y0 and one step is U long */
export const X0 = 830, Y0 = 512, U = 29;
export const At: React.FC<{x?: number; y?: number; u?: number; r?: number; children: any}> = ({x = X0, y = Y0, u = U, r = 0, children}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${u})`}>{children}</g>;

/** the drawing board: the paper hangs on it, straight towards us */
export const Easel: React.FC<{plain?: boolean}> = () => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx={935} cy={FLOOR - 4} rx={440} ry={22} fill="#6b4a63" opacity={0.22} />
    {[[600, 545], [1270, 1325]].map(([a, b], i) => <g key={i}><path d={`M${a} 780L${b} ${FLOOR - 6}`} stroke={INK} strokeWidth={34} /><path d={`M${a} 780L${b} ${FLOOR - 6}`} stroke="#d79b57" strokeWidth={25} /><path d={`M${a - 5} 790L${b - 5} ${FLOOR - 14}`} stroke="#f3cd93" strokeWidth={6} /></g>)}
    <rect x={476} y={78} width={918} height={748} rx={22} fill="url(#wood)" stroke={INK} strokeWidth={6} />
    <path d="M492 92H1378" stroke="#fbe3b8" strokeWidth={6} opacity={0.8} />
    <rect x={502} y={104} width={866} height={696} rx={10} fill="url(#board)" stroke={INK} strokeWidth={4} />
    <rect x={462} y={812} width={946} height={34} rx={10} fill="url(#wood)" stroke={INK} strokeWidth={5} />
    {[[560, '#ef5f4c'], [640, '#2fa8b8'], [1240, '#f2a81d']].map(([x, c], i) => <g key={i} transform={`translate(${x} 806) rotate(${i * 4 - 4})`}><rect x={-38} y={-10} width={76} height={11} rx={5} fill={c as string} stroke={INK} strokeWidth={3} /></g>)}
  </g>
);
/** a mirror standing on the drawing along x = m, seen from the left: its glass shows exactly what is on its left, reflected (x goes to 2m - x).
 *  children = the drawing on the board, in steps. up = 0 standing .. 1 lifted off */
export const MW = 14;
/** grip = where his two hands are (in steps): the soft strap of the mirror runs through both */
export const Mirror: React.FC<{m: number; up?: number; o?: number; grip?: P[]; children: any}> = ({m, up = 0, o = 1, grip, children}) => {
  const id = uid(), T = -12.4, B = 10.4, s = 0.5;
  if (up >= 1 || o <= 0) return null;
  const [[gx, gy], [hx, hy]] = grip ?? [[m + MW + 0.9, 0.6], [m + MW + 1.4, 5.6]], e = m + MW + 0.2, strap = `M${e} ${gy - 0.7}C${mix(e, gx, 0.6)} ${gy - 0.9} ${gx + 0.35} ${gy - 0.3} ${gx + 0.45} ${gy + 0.5}C${gx + 0.7} ${mix(gy, hy, 0.5)} ${hx + 0.15} ${mix(gy, hy, 0.6)} ${hx} ${hy}C${hx - 0.2} ${hy + 0.7} ${mix(e, hx, 0.4)} ${hy + 1} ${e} ${hy + 1}`;
  const pane = `M${m} ${T}L${m + MW} ${T - s}V${B - s}L${m} ${B}Z`;
  return (
    <g transform={`translate(0 ${-up * 32})`} opacity={o} strokeLinejoin="round" strokeLinecap="round">
      <path d={pane} transform="translate(.35 .6)" fill="#5a3a63" opacity={0.2} />
      <clipPath id={id}><path d={pane} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={m} y={-15} width={MW} height={28} fill="url(#board)" />
        <g transform={`translate(${2 * m} ${up * 32}) scale(-1 1)`}>{children}</g>
        <rect x={m} y={-15} width={MW} height={28} fill="#bfe6f5" opacity={0.2} />
        <path d={`M${m + 9.6} -14L${m + 3.6} 12H${m + 5.4}L${m + 11.4} -14ZM${m + 12.6} -14L${m + 6.6} 12H${m + 7.2}L${m + 13.2} -14Z`} fill="#fff" opacity={0.2} />
      </g>
      {[[1.02, INK], [0.68, '#f0705a'], [0.2, '#ffc2b2']].map(([w, c], i) => <path key={i} d={`M${m} ${T}L${m + MW} ${T - s}V${B - s}L${m} ${B}`} fill="none" stroke={c as string} strokeWidth={w as number} transform={i === 2 ? 'translate(-.08 -.12)' : undefined} />)}
      {/* the edge of the glass, standing on the drawing */}
      <path d={`M${m} ${T}V${B}`} stroke="#3f8fb5" strokeWidth={0.34} opacity={0.75} /><path d={`M${m} ${T}V${B}`} stroke="#f4feff" strokeWidth={0.17} />
      {/* a soft strap for both hands */}
      {[[0.95, INK], [0.6, '#f0705a']].map(([w, c], i) => <path key={i} d={strap} fill="none" stroke={c as string} strokeWidth={w as number} />)}
      {[T, B].map((y) => <rect key={y} x={m - 0.55} y={y - 0.5} width={1.1} height={1} rx={0.35} fill="url(#wood)" stroke={INK} strokeWidth={0.17} />)}
    </g>
  );
};
/** the line of symmetry, glowing, and its name written on a strip of tape across its top */
export const SymLine: React.FC<{t: number; p: number; y0?: number; y1?: number}> = ({t, p, y0 = -12.6, y1 = 10.4}) =>
  p <= 0 ? null : (
    <g strokeLinecap="round">
      <path d={`M0 ${mix(y1, y0, p)}V${y1}`} stroke="#fff27a" strokeWidth={1.1 + sn(t, 1.6) * 0.12} opacity={0.55} />
      <path d={`M0 ${mix(y1, y0, p)}V${y1}`} stroke="#d81e5b" strokeWidth={0.3} />
      <path d={`M0 ${mix(y1, y0, p)}V${y1}`} stroke="#fff" strokeWidth={0.09} />
    </g>
  );
export const Tape: React.FC<{x: number; y: number; s: number; p: number; r?: number; children: string}> = ({x, y, s, p, r = 0, children}) => {
  if (p <= 0) return null;
  const w = widthOf(children, s) + s * 1.2, h = s * 1.45, id = uid(), q = w * cl(p);
  const edge = (X: number, d: number) => [0, 1, 2, 3, 4].map((i) => `L${X + (i % 2 ? d * 9 : 0)} ${-h / 2 + (h * (d > 0 ? i : 4 - i)) / 4}`).join('');
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <clipPath id={id}><rect x={-w / 2 - 12} y={-h} width={q + 26} height={h * 2} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <path d={`M${-w / 2} ${-h / 2}${edge(w / 2, 1)}${edge(-w / 2, -1)}Z`} transform="translate(4 7)" fill="#5a3a63" opacity={0.2} />
        <path d={`M${-w / 2} ${-h / 2}${edge(w / 2, 1)}${edge(-w / 2, -1)}Z`} fill="url(#tape)" stroke="#d9b978" strokeWidth={3} />
        <text x={0} y={s * 0.35} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s * K} fill="#c2184f">{children}</text>
      </g>
    </g>
  );
};

/* ==== PINTU, a baby elephant with a ticklish nose. 0,0 = between his feet, about 450 high, looking to the right ==== */
export type Trunk = {a: number; c: number; l: number};
export const TR = {
  hang: {a: 100, c: -95, l: 1}, rest: {a: 84, c: -120, l: 1}, up: {a: 8, c: -125, l: 1.05}, out: {a: 14, c: -36, l: 1.12}, curl: {a: 62, c: -400, l: 0.92}, curl0: {a: 70, c: -210, l: 0.95},
  blow: {a: -4, c: 4, l: 1.38}, brow: {a: 26, c: -138, l: 1.12}, dab: {a: -14, c: -16, l: 1.12}, low: {a: 96, c: -28, l: 1.05},
} satisfies Record<string, Trunk>;
export const mixT = (a: Trunk, b: Trunk, p: number): Trunk => ({a: mix(a.a, b.a, p), c: mix(a.c, b.c, p), l: mix(a.l, b.l, p)});
const TB: P = [104, -262], TN = 22;
const chain = (k: Trunk) => {
  let [x, y] = TB; const pts: {x: number; y: number; g: number}[] = [];
  for (let i = 0; i <= TN; i++) { const s = i / TN, g = ((k.a + k.c * s ** 1.35) * Math.PI) / 180; pts.push({x, y, g}); x += (Math.cos(g) * 205 * k.l) / TN; y += (Math.sin(g) * 205 * k.l) / TN; }
  return pts;
};
export type Feel = 'calm' | 'guilty' | 'proud' | 'pre' | 'sneeze' | 'tired' | 'oh' | 'happy' | 'keen' | 'hide';
const FEEL: Record<Feel, {lid: number; ba: number; by: number; m: string; shut?: boolean}> = {
  calm: {lid: 0.12, ba: 0, by: 0, m: 'smile'}, guilty: {lid: 0.02, ba: -15, by: 9, m: 'flat'}, proud: {lid: 0.5, ba: 8, by: 8, m: 'smile'}, pre: {lid: 0.52, ba: -20, by: 14, m: 'o'},
  hide: {lid: 1, ba: 10, by: -4, m: 'flat', shut: true},
  sneeze: {lid: 1, ba: 18, by: -7, m: 'O', shut: true}, tired: {lid: 0.56, ba: -16, by: 0, m: 'o'}, oh: {lid: 0, ba: -16, by: 17, m: 'o'}, happy: {lid: 0.08, ba: -4, by: 9, m: 'grin'}, keen: {lid: 0.2, ba: 6, by: 2, m: 'smile'},
};
type PintuP = {t: number; x: number; y?: number; s?: number; feel?: Feel; trunk?: Trunk; lx?: number; ly?: number; flip?: boolean; lean?: number; sq?: number; ears?: number; beret?: number; paint?: number; cover?: number; nod?: number; hold?: 'brush'; sweat?: number};
/** ears = degrees they flap out, sq = squash (minus) and stretch, cover = he pulls his ears over his eyes, nod = the head goes down (a bow) */
export const Pintu: React.FC<PintuP> = ({t, x, y = FLOOR, s = 1, feel = 'calm', trunk = TR.hang, lx = 0, ly = 0, flip, lean = 0, sq = 0, ears = 0, beret = 0, paint = 1, cover = 0, nod = 0, hold, sweat = 0}) => {
  const F = FEEL[feel], br = sn(t, 2.6) * 0.008, k: Trunk = {a: trunk.a + sn(t, 3.1) * 2.5, c: trunk.c + sn(t, 2.3, 0.2) * 6, l: trunk.l}, c = chain(k), id = uid();
  const w = (i: number) => mix(47, 19, (i / TN) ** 0.8), side = (d: number, q = 1) => c.map((p, i) => `${(p.x - Math.sin(p.g) * w(i) * d * q).toFixed(1)} ${(p.y + Math.cos(p.g) * w(i) * d * q).toFixed(1)}`);
  const L1 = side(1), L2 = side(-1).reverse(), end = c[TN], tube = `M${L1.join('L')}A19 19 0 0 0 ${L2[0]}L${L2.slice(1).join('L')}`;
  const from = 14, blob = `M${L1.slice(from).join('L')}A19 19 0 0 0 ${L2.slice(0, TN - from + 1).join('L')}Q${c[from].x + 12} ${c[from].y + 10} ${L1[from]}Z`;
  const cy = t % 3.7, bl = cy < 0.16 ? Math.sin((cy / 0.16) * Math.PI) : 0, lid = Math.max(F.lid, bl), flap = ears + sn(t, 3.3) * 3;
  const eye = (ex: number, ey: number, rx: number, ry: number, n: number) => (
    <g transform={`translate(${ex} ${ey})`} key={n}>
      {!F.shut && bl > 0.8 ? <path d={`M${-rx} 2Q0 ${ry * 0.6} ${rx} 2`} fill="none" stroke={PINK} strokeWidth={7} /> : F.shut ? <path d={`M${-rx} ${-ry * 0.5}L${rx * 0.7} 0L${-rx} ${ry * 0.5}`} transform={n ? 'scale(-1 1)' : undefined} fill="none" stroke={PINK} strokeWidth={8} /> : (
        <g>
          <clipPath id={`${id}e${n}`}><ellipse rx={rx} ry={ry} /></clipPath>
          <ellipse rx={rx} ry={ry} fill="#fffdf8" />
          <g clipPath={`url(#${id}e${n})`}><circle cx={lx * rx * 0.48} cy={ly * ry * 0.5} r={rx * 0.62} fill="#2b2148" /><circle cx={lx * rx * 0.48 + 5} cy={ly * ry * 0.5 - 7} r={rx * 0.2} fill="#fff" /><rect x={-40} y={-ry * 3 + 2 * ry * lid} width={80} height={ry * 2} fill="#a3b7f0" /><path d={`M-40 ${-ry + 2 * ry * lid}H40`} stroke={PINK} strokeWidth={5} /></g>
          <ellipse rx={rx} ry={ry} fill="none" stroke={PINK} strokeWidth={5} />
        </g>
      )}
      <path d={`M${-rx} 0Q0 -9 ${rx} 0`} transform={`translate(0 ${-ry - 13 - F.by}) rotate(${n ? F.ba : -F.ba * 0.0 + F.ba})`} fill="none" stroke={PINK} strokeWidth={9} />
    </g>
  );
  const earPath = 'M0 -52C-46 -104 -150 -108 -168 -36C-184 34 -138 102 -84 104C-36 104 -4 56 6 18Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={-30} cy={-2} rx={188} ry={20} fill="#6b4a63" opacity={0.26} />
      <g transform={`rotate(${lean}) scale(${1 - sq * 0.6} ${1 + sq + br})`} stroke={PINK} strokeWidth={6}>
        <path d={`M-196 -176Q-236 -170 -${238 + sn(t, 1.4) * 8} -${120 + sn(t, 1.4) * 10}`} fill="none" strokeWidth={13} /><path d={`M-196 -176Q-236 -170 -${238 + sn(t, 1.4) * 8} -${120 + sn(t, 1.4) * 10}`} fill="none" stroke="#a3b7f0" strokeWidth={5} />
        {[-104, 48].map((q) => <path key={q} d={`M${q - 36} -110V-22Q${q - 36} -3 ${q} -3Q${q + 36} -3 ${q + 36} -22V-110Z`} fill="url(#pDark)" />)}
        <path d="M-206 -150C-206 -252 -120 -282 -40 -276C60 -270 108 -214 104 -140C100 -64 34 -46 -52 -46C-146 -46 -206 -70 -206 -150Z" fill="url(#pSkin)" />
        <path d="M-150 -78C-90 -54 20 -54 70 -86C40 -58 -10 -50 -52 -50C-96 -50 -130 -60 -150 -78Z" fill="#7d93d6" stroke="none" opacity={0.5} />
        {[-160, -4].map((q) => <g key={q}><path d={`M${q - 40} -112V-20Q${q - 40} 0 ${q} 0Q${q + 40} 0 ${q + 40} -20V-112`} fill="url(#pSkin)" />{[-22, 0, 22].map((n) => <path key={n} d={`M${q + n - 9} -3Q${q + n} -20 ${q + n + 9} -3`} fill="#fff6ee" strokeWidth={4} />)}</g>)}
        <g transform={`translate(0 ${nod * 74}) rotate(${nod * 30} -30 -230)`}>
          <g transform={`translate(128 -318) rotate(${-flap * 0.7}) scale(-.5 .72)`}><path d={earPath} fill="url(#pDark)" /></g>
          <path d="M-46 -300C-44 -388 26 -420 88 -412C160 -402 190 -340 178 -274C170 -210 116 -176 58 -180C-8 -184 -46 -232 -46 -300Z" fill="url(#pSkin)" />
          {[-14, 4, 22].map((q, i) => <path key={q} d={`M${66 + q * 0.5} -410Q${60 + q} ${-440 - i * 5} ${74 + q * 1.5 + sn(t, 1.9, i * 0.2) * 5} ${-452 - i * 4}`} fill="none" strokeWidth={6} />)}
          <ellipse cx={26} cy={-236} rx={25} ry={15} fill="#ff8fae" stroke="none" opacity={0.55} />
          {/* the mouth, below the trunk */}
          {F.m === 'smile' && <path d="M38 -214Q62 -192 90 -204" fill="none" strokeWidth={7} />}
          {F.m === 'flat' && <path d="M46 -204Q62 -211 84 -203" fill="none" strokeWidth={7} />}
          {F.m === 'grin' && <path d="M32 -220Q62 -210 96 -214Q92 -174 62 -176Q38 -178 32 -220Z" fill="#8f2f55" />}
          {F.m === 'o' && <ellipse cx={64} cy={-200} rx={14} ry={11} fill="#8f2f55" />}
          {F.m === 'O' && <ellipse cx={60} cy={-196} rx={26} ry={24} fill="#8f2f55" />}
          {eye(56, -308, 27, 34, 0)}
          {eye(134, -310, 23, 31, 1)}
          <path d={tube} fill="url(#pSkin)" />
          <path d={`M${L2[L2.length - 1]}Q${TB[0] - 6} ${TB[1] - 8} ${L1[0]}`} fill="none" stroke="#a9bcf2" strokeWidth={16} />
          {[4, 7, 10, 13].map((i) => <path key={i} d={`M${side(0.9)[i]}Q${c[i].x + Math.cos(c[i].g) * 9} ${c[i].y + Math.sin(c[i].g) * 9} ${side(0.1)[i]}`} fill="none" strokeWidth={4} opacity={0.5} />)}
          {hold === 'brush' && <g transform={`translate(${end.x} ${end.y}) rotate(${(end.g * 180) / Math.PI + 4})`}><rect x={-34} y={-7} width={92} height={14} rx={6} fill="url(#wood)" strokeWidth={4} /><rect x={54} y={-10} width={20} height={20} fill="#dfe9f2" strokeWidth={4} /><path d="M74 -11Q108 -14 122 0Q108 14 74 11Z" fill="#fb8f2b" strokeWidth={4} /></g>}
          {paint > 0 && <g opacity={paint}><path d={blob} fill="#fb8f2b" strokeWidth={4} /><circle cx={c[11].x + 6} cy={c[11].y - 8} r={7} fill="#fb8f2b" strokeWidth={3} /></g>}
          <circle cx={end.x} cy={end.y} r={7} fill="#5c3b6e" stroke="none" />
          {/* the near ear; it can fold forward over his eyes */}
          <g transform={`translate(${mix(-14, 14, cover)} ${mix(-300, -322, cover)}) rotate(${flap + cover * 18}) scale(${mix(1, -1.02, cover)} 1)`}>
            <path d={earPath} fill="url(#pSkin)" />
            <path d="M-20 -46C-60 -80 -134 -80 -146 -28C-156 26 -122 78 -84 80C-50 80 -26 44 -18 14Z" fill="url(#pEar)" stroke="none" />
          </g>
          {beret > 0 && (
            <g transform={`translate(66 -404) rotate(-10) scale(${beret})`}>
              <path d="M-76 6C-96 -36 -30 -58 22 -54C74 -50 96 -20 78 6C40 18 -40 18 -76 6Z" fill="#e2483f" /><path d="M-54 -14C-46 -34 -10 -42 20 -40" fill="none" stroke="#ff9d8f" strokeWidth={7} /><path d="M4 -54Q6 -68 16 -72" fill="none" strokeWidth={9} />
              <path d="M-66 8Q0 24 70 8" fill="none" stroke="#8f2430" strokeWidth={9} />
            </g>
          )}
          {sweat > 0 && [0, 1, 2].map((i) => { const p = (t * 0.7 + i * 0.33) % 1; return <path key={i} transform={`translate(${-6 + i * 78} ${-400 + p * 70 + (i % 2) * 26}) scale(${11 * sweat})`} opacity={1 - p} d="M0-1.4C.5-.5 .8 0 .8.4A.8.8 0 0 1-.8.4C-.8 0-.5-.5 0-1.4Z" fill="#8fd4f7" strokeWidth={0.25} />; })}
        </g>
      </g>
    </g>
  );
};
/** where the end of his trunk is, in the place */
export const tipOf = (x: number, trunk: Trunk, s = 1, flip = false, y = FLOOR): P => { const p = chain(trunk)[TN]; return [x + p.x * s * (flip ? -1 : 1), y + p.y * s]; };
/** the sneeze itself: a cloud, lines and drops that shoot out of x,y to the right (d = 1) or left (-1) */
export const Achoo: React.FC<{t: number; a: number; x: number; y: number; d?: number; reach?: number; c?: string}> = ({t, a, x, y, d = 1, reach = 1100, c = '#ffffff'}) => {
  const q = t - a;
  if (q < 0 || q > 1.1) return null;
  const go = eo(cl(q / 0.7)), o = cl((1.1 - q) / 0.5);
  return (
    <g transform={`translate(${x} ${y}) scale(${d} 1)`} opacity={o} strokeLinecap="round">
      {[...Array(18)].map((_, i) => { const g = (rnd(i * 3) - 0.5) * 0.9, r0 = go * reach * (0.45 + 0.6 * rnd(i)), l = 150 * (1 - go) + 24; return <path key={i} d={`M${Math.cos(g) * r0} ${Math.sin(g) * r0}L${Math.cos(g) * (r0 + l)} ${Math.sin(g) * (r0 + l)}`} stroke="#fff" strokeWidth={7} opacity={0.85} />; })}
      {[...Array(14)].map((_, i) => { const g = (rnd(i * 5 + 1) - 0.5) * 0.8, r0 = 40 + go * reach * 0.55 * (0.2 + rnd(i * 7)); return <circle key={i} cx={Math.cos(g) * r0} cy={Math.sin(g) * r0 - q * 40} r={(26 + 52 * rnd(i * 2)) * (0.5 + go * 0.8)} fill={c} opacity={0.72} />; })}
    </g>
  );
};

/* ---- props ---- */
/** a pot of paint; tip = degrees it has fallen over (to the left when minus), spill = 0..1 */
export const Pot: React.FC<{x: number; y?: number; s?: number; c?: string; tip?: number; spill?: number; lid?: boolean}> = ({x, y = FLOOR, s = 1, c = '#fb8f2b', tip = 0, spill = 0, lid}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cx={0} cy={-2} rx={62} ry={11} fill="#6b4a63" opacity={0.26} stroke="none" />
    {spill > 0 && <path d={`M-20 -4C40 -22 ${120 * spill} -20 ${210 * spill} -8C${260 * spill} 6 ${180 * spill} 20 ${90 * spill} 16C40 20 -20 14 -20 -4Z`} fill={c} />}
    <g transform={`rotate(${tip} ${tip > 0 ? 44 : -44} 0)`}>
      <path d="M-50 -92L-44 -8Q-42 4 0 4Q42 4 44 -8L50 -92Z" fill="url(#pot)" /><path d="M-37 -76L-33 -20" stroke="#c9f4f5" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.8} />
      <ellipse cx={0} cy={-92} rx={50} ry={15} fill={lid ? '#ffe9b8' : c} />
      {!lid && <><path d="M-30 -95Q0 -103 24 -97" stroke="#ffd29a" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M20 -80Q22 -50 27 -48Q34 -50 34 -83Z" fill={c} stroke="none" /></>}
    </g>
  </g>
);
/** an hour glass with golden sand. a = its turn in degrees, p = how much has run down */
export const Timer: React.FC<{x: number; y: number; s?: number; a?: number; p?: number; awake?: number; look?: number}> = ({x, y, s = 1, a = 0, p = 0, awake = 0, look = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a} 0 -90)`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M-46 -166C-46 -110 -8 -104 -8 -90C-8 -76 -46 -70 -46 -14H46C46 -70 8 -76 8 -90C8 -104 46 -110 46 -166Z" fill="#eafaff" fillOpacity={0.85} />
    <path d={`M${-40 + p * 26} ${-140 + p * 30}Q0 ${-146 + p * 34} ${40 - p * 26} ${-140 + p * 30}C36 -112 8 -106 7 -92H-7C-8 -106 -36 -112 ${-40 + p * 26} ${-140 + p * 30}Z`} fill="url(#sand)" stroke="none" />
    {p > 0 && p < 1 && <path d="M0 -92V-18" stroke="#f5b53a" strokeWidth={5} />}
    <path d={`M-42 -16Q${-20 - p * 10} ${-20 - p * 44} 0 ${-20 - p * 46}Q${20 + p * 10} ${-20 - p * 44} 42 -16Z`} fill="url(#sand)" stroke="none" />
    {[-172, -8].map((q) => <rect key={q} x={-60} y={q - 10} width={120} height={20} rx={8} fill="url(#wood)" />)}
    {[-54, 54].map((q) => <path key={q} d={`M${q} -162V-18`} stroke="url(#brass)" strokeWidth={8} />)}
    <path d="M-28 -148Q-30 -124 -16 -112" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
    {/* it sleeps upside down, and wakes with a fright */}
    {[-17, 17].map((q) => <g key={q} transform={`translate(${q} -138)`}>{awake > 0.5 ? <><ellipse rx={13 + awake * 2} ry={15 + awake * 3} fill="#fff" strokeWidth={4} /><circle cx={look * 5} cy={3} r={6} fill={INK} stroke="none" /></> : <path d="M-10 -2Q0 -11 10 -2" fill="none" strokeWidth={4.5} strokeLinecap="round" />}</g>)}
    {awake > 0.5 && <ellipse cx={0} cy={-112} rx={5} ry={7} fill="#8f2f55" strokeWidth={3} />}
  </g>
);
/** striped pyjama trousers; 0,0 = the middle of the waist */
export const Pyjamas: React.FC<{t: number; s?: number; blow?: number; w?: number}> = ({t, s = 1, blow = 1, w = 92}) => {
  const k = (i: number) => sn(t, 1.5, i * 0.25) * 16 * blow, leg = (d: number) => `C${d * (w + 14)} 90 ${d * (w + 8) + k(d)} 170 ${d * (w + 2) + k(d) * 1.6} 250L${d * 26 + k(d) * 1.6} 256C${d * 22 + k(d)} 190 ${d * 14} 140 0 104`;
  const d = `M${-w} 0L${w} 0${leg(1)}M${-w} 0${leg(-1)}`, shape = `M${-w} 0H${w}${leg(1)}C-14 140 ${-22 + k(-1)} 190 ${-26 + k(-1) * 1.6} 256L${-(w + 2) + k(-1) * 1.6} 250C${-(w + 8) + k(-1)} 170 ${-(w + 14)} 90 ${-w} 0Z`;
  return (
    <g transform={`scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" data-d={d.length}>
      <path d={shape} fill="url(#stripes)" /><path d={`M${-w} 0H${w}V26H${-w}Z`} fill="#fff" />
      <path d="M0 18C-28 -10 -44 14 -4 20C-20 40 -14 58 -12 64M0 18C28 -10 44 14 4 20C20 40 14 58 12 64" fill="none" stroke="#e4583f" strokeWidth={6} />
    </g>
  );
};
/** the giant kite: silk, a cross of bamboo and a tail with bows. In steps; half = half its width. children are painted on it */
export const Kite: React.FC<{t: number; half?: number; x0?: number; tail?: number; wind?: number; children?: any}> = ({t, half = 12.6, x0 = 0, tail = 1, wind = 1, children}) => {
  const T = -15.4, B = 11.6, c = 5, d = `M${-half + c} ${T}H${half - c}L${half} ${T + c}V${B - c}L${half - c} ${B}H${-half + c}L${-half} ${B - c}V${T + c}Z`;
  const pt = (i: number): P => [x0 + sn(t, 1.7, -i * 0.13) * (0.6 + i * 0.45) * wind, B + i * 3.1];
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {tail > 0 && <g>
        <path d={`M${x0} ${B}${[1, 2, 3, 4, 5].map((i) => `L${pt(i).map((n) => n.toFixed(2)).join(' ')}`).join('')}`} fill="none" stroke={INK} strokeWidth={0.34} />
        {[1, 2, 3, 4, 5].map((i) => { const [a, b] = pt(i), k = ['#e4583f', '#f2a81d', '#2fa8b8', '#b0569b', '#e4583f'][i - 1]; return <g key={i} transform={`translate(${a} ${b}) rotate(${sn(t, 1.1, i * 0.2) * 16})`} stroke={INK} strokeWidth={0.2}><path d="M0 0L-2.3 -1.2V1.2ZM0 0L2.3 -1.2V1.2Z" fill={k} /><circle r={0.45} fill="#fff3d3" /></g>; })}
      </g>}
      <g transform={`translate(${x0} 0)`}>
        <path d={d} transform="translate(.3 .5)" fill="#5a3a63" opacity={0.2} />
        <path d={d} fill="url(#silk)" stroke={INK} strokeWidth={0.3} />
        <path d={d} fill="none" stroke="#ffd257" strokeWidth={0.55} transform="scale(.955)" />
        <path d={`M0 ${T + 0.6}V${B - 0.6}M${-half + 0.6} -4Q0 -10 ${half - 0.6} -4`} fill="none" stroke="#0f4a6d" strokeWidth={0.34} opacity={0.5} />
      </g>
      {children}
    </g>
  );
};
/** a small pigeon who lives on the curtain rail and copies what it sees. 0,0 = its feet */
export const Pigeon: React.FC<{t: number; x: number; y: number; s?: number; a?: number; head?: number; fly?: number; flip?: boolean; oh?: boolean}> = ({t, x, y, s = 1, a = 0, head = 0, fly = 0, flip, oh}) => {
  const f = fly ? Math.sin(t * 34) * 46 : 0, b = t % 2.9 < 0.13;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} stroke={PINK} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
      {!fly && <path d="M-6 0V-12M8 0V-12" stroke="#e4583f" strokeWidth={5} />}
      <path d="M-34 -30L-72 -18L-62 -40Z" fill="#8a7bc8" /><ellipse cx={0} cy={-36} rx={40} ry={29} fill="#b8a9ea" />
      <path d="M-20 -42Q-4 -62 20 -40Q2 -20 -26 -26Z" fill="#8a7bc8" transform={`rotate(${f} -4 -44)`} />
      <g transform={`rotate(${head} 24 -52)`}><circle cx={32} cy={-70} r={22} fill="#cdbff5" /><path d="M51 -74L70 -66L52 -60Z" fill="#f2a81d" />{b ? <path d="M30 -74H44" /> : <><circle cx={37} cy={-75} r={oh ? 10 : 7.5} fill="#fff" /><circle cx={39} cy={-75} r={3.6} fill={PINK} stroke="none" /></>}</g>
    </g>
  );
};

/* ---- the flag, 6 by 4. One unit is FU. Corner (0,0) is bottom left, y goes up ---- */
export const FU = 96, FX = 945 - 3 * FU, FY = 680;
export const fp = (x: number, y: number): P => [FX + x * FU, FY - y * FU];
const D2 = 6 * 6 + 4 * 4;
/** fold over the corner-to-corner line: what is across the line shrinks by the cosine of the turn. cos -1 = the exact reflection */
export const turnOver = (x: number, y: number, cos: number): P => { const k = (6 * x + 4 * y) / D2, ax = 6 * k, ay = 4 * k; return [ax + (x - ax) * cos, ay + (y - ay) * cos]; };
export const tri = (pts: P[], cos?: number) => 'M' + pts.map(([x, y]) => fp(...(cos === undefined ? ([x, y] as P) : turnOver(x, y, cos))).map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';

/** the flag is alive too: eyes that follow the pencil. x,y in flag units */
export const FlagFace: React.FC<{t: number; x: number; y: number; r?: number; s?: number; lx?: number; ly?: number; cross?: number; lid?: number}> = ({t, x, y, r = 0, s = 1, lx = 0, ly = 0, cross = 0, lid = 0}) => {
  const [ex, ey] = fp(x, y);
  return s <= 0 ? null : (
    <g transform={`translate(${ex} ${ey}) rotate(${r}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinecap="round">
      {[-34, 34].map((q, i) => <g key={q}><ellipse cx={q} cy={0} rx={18} ry={(t % 2.3 < 0.13 ? 3 : 21) * (1 - lid * 0.5)} fill="#fff" />{t % 2.3 >= 0.13 && <circle cx={q + lx * 8} cy={2 + ly * 9} r={8} fill={INK} stroke="none" />}
        <path d={`M${q - 24} ${mix(-34, i ? -20 : -36, cross)}L${q + 24} ${mix(-34, i ? -36 : -20, cross)}`} strokeWidth={9} /></g>)}
      <path d={`M-22 ${mix(36, 48, cross)}Q0 ${mix(54, 30, cross)} 22 ${mix(36, 48, cross)}`} fill="none" strokeWidth={7} />
    </g>
  );
};
/** the sewn hem along the two outer sides of each half */
export const HEM: Record<'low' | 'top', P[]> = {low: [[0.52, 0.17], [5.83, 0.17], [5.83, 3.7]], top: [[0.17, 0.3], [0.17, 3.83], [5.48, 3.83]]};
export const hem = (pts: P[], cos?: number) => tri(pts, cos).replace('Z', '');

/* ---- paint on a clean sheet: blobs left of, right of and on the fold line. After folding and pressing, every blob is on both sides ---- */
export const SX = 935, SY = 470, SW = 12.6, SH = 9.8; // the sheet: its middle, half its width and height in steps of U
type Blob = [number, number, number, number, number, string, number];
export const BLOBS: Blob[] = [
  // x, y, rx, ry, turn, colour, seed
  [-5, -3.4, 4.5, 3.3, 28, '#ef5f4c', 1], [3.5, 3.6, 3, 2.7, 32, '#f2a81d', 2], [5.6, -4.3, 1.5, 1.3, 0, '#ffd257', 3], [-3.7, 4, 1.15, 1, 0, '#2fa8b8', 4],
  [2.9, -1.6, 0.8, 0.95, 20, '#2fa8b8', 5], [-7.6, -5.6, 0.7, 0.6, 0, '#b0569b', 6], [-0.1, 0.4, 0.75, 4.1, 0, '#7a3f8f', 7],
];
const blobPath = (seed: number) => {
  const n = 11, r = (i: number) => 1 + (rnd((i % n) * 3 + seed * 17) - 0.5) * 0.24, q = (i: number, k = 1) => { const g = (i / n) * Math.PI * 2; return `${(Math.cos(g) * r(Math.floor(i)) * k).toFixed(3)} ${(Math.sin(g) * r(Math.floor(i)) * k).toFixed(3)}`; };
  let d = `M${q(0)}`; for (let i = 0; i < n; i++) d += `Q${q(i + 0.5, 1.09)} ${q(i + 1)}`; return d + 'Z';
};
export const Blobs: React.FC<{k?: (i: number) => number; skip?: (i: number) => boolean}> = ({k = () => 1, skip}) => (
  <g>{BLOBS.map(([x, y, rx, ry, a, c, seed], i) => skip?.(i) || k(i) <= 0 ? null : (
    <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${k(i)}) scale(${rx} ${ry})`}><path d={blobPath(seed)} fill={c} /><ellipse cx={-0.3} cy={-0.38} rx={0.34} ry={0.16} fill="#fff" opacity={0.35} /></g>
  ))}</g>
);
/** both sides after the fold: the blobs and their reflections. Colours are laid in the same order on both sides */
export const Printed: React.FC<{side?: 'l' | 'r'}> = ({side}) => {
  const id = uid();
  const half = <g>{BLOBS.map((_, i) => <g key={i}><Blobs skip={(q) => q !== i} /><g transform="scale(-1 1)"><Blobs skip={(q) => q !== i} /></g></g>)}</g>;
  const cut = (d: number) => <g transform={`scale(${d} 1)`}><g clipPath={`url(#${id})`}>{half}</g></g>;
  return <g><clipPath id={id}><rect x={-14} y={-11} width={14.02} height={22} /></clipPath>{side !== 'r' && cut(1)}{side !== 'l' && cut(-1)}</g>;
};
