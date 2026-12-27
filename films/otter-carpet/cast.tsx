// The cast, props and sets of this film. Leela, Rohan and the places are painted (pictures.json);
// Sir Fringe, the otters, the water and everything with a number on it are drawn here.
import React from 'react';
import {Pic, back, blink, cl, ei, eio, eo, hOf, mix, mixc, pr, rnd, sc, sn, type Mood, type P, type View} from '@kit';
import {PaintedFace, type Head} from './faces';
import {INK, Txt, widthOf} from './text';

export const NAVY = '#17324d', CREAM = '#fff8e4', LINE = '#4a2a18';
export const lin = (x: number) => x;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** up and down again between two moments */
export const bump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));
const DEG = Math.PI / 180;
const f1 = (n: number) => Math.round(n * 10) / 10;

/* ==== the painted people. HEADS: the blank faces, measured on the cut pictures; FOOT: the pixel between the feet ==== */
export const HEADS: Record<string, Head> = {
  leelapoint: {x: 326, y: 238, r: 95, nose: 48, lips: 80, turn: 30, skin: '#d38b5a', build: 'child'},
  leelabend: {x: 514, y: 262, r: 95, nose: 50, lips: 83, turn: 30, tilt: 9, skin: '#d48c5b', build: 'child'},
  leelaflags: {x: 517, y: 372, r: 104, nose: 49, lips: 82, skin: '#d6895a', build: 'child'},
  leelajoy: {x: 463, y: 200, r: 95, nose: 48, lips: 78, turn: -28, tilt: 9, skin: '#d88e5e', build: 'child'},
  leelalook: {x: 163, y: 246, r: 95, nose: 46, lips: 76, turn: -30, tilt: -8, skin: '#d58b5b', build: 'child'},
  rohanthree: {x: 348, y: 236, r: 103, nose: 49, lips: 82, skin: '#b06c4c', build: 'child'},
  rohanplace: {x: 391, y: 224, r: 95, nose: 52, lips: 88, turn: -30, tilt: -9, skin: '#b26c4d', build: 'child'},
  rohanshock: {x: 374, y: 228, r: 95, nose: 50, lips: 84, turn: 28, tilt: -5, skin: '#af6b49', build: 'child'},
  rohansee: {x: 413, y: 232, r: 95, nose: 51, lips: 86, turn: -30, tilt: -6, skin: '#b06c4a', build: 'child'},
};
export type Who = 'leelapoint' | 'leelabend' | 'leelaflags' | 'leelajoy' | 'leelalook' | 'rohanthree' | 'rohanplace' | 'rohanshock' | 'rohansee';
const FOOT: Record<Who, number> = {leelapoint: 300, leelabend: 380, leelaflags: 517, leelajoy: 355, leelalook: 236, rohanthree: 330, rohanplace: 480, rohanshock: 440, rohansee: 480};
const TALL = 1300;
/** x,y = between the feet; gh = how tall a standing child is there. Nobody walks: they lean (degrees, feet stay down) and dip (knees give).
 *  was, since = the mood before, and when it changes */
export const Kid: React.FC<{t: number; id: Who; x: number; y: number; gh: number; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; lean?: number; dip?: number; seed?: number; flip?: boolean}> = ({t, flip, id, x, y, gh, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0, lean = 0, dip = 0, seed = 0.5}) => {
  const W = 1 / sc(id, 1), H = hOf(id, W), k = gh / TALL;
  return (
    <g data-kid={id}>
      <ellipse cx={x} cy={y - 4} rx={gh * 0.24} ry={gh * 0.035} fill="#6b5a86" opacity={0.24} />
      <g transform={`translate(${f1(x)} ${f1(y)}) skewX(${-lean}) scale(${(flip ? -k : k) * (1 + dip * 0.3)} ${k * (1 - dip) * (1 + sn(t, 2.8, seed) * 0.003)}) translate(${-FOOT[id]} ${-H + 4})`}>
        <Pic id={id} x={0} y={0} w={W} />
        <PaintedFace t={t} head={HEADS[id]} mood={mood} was={was} p={pr(t, since, since + 0.22, eio)} lx={lx} ly={ly} seed={seed} />
      </g>
    </g>
  );
};
/** where a pixel of a person's picture lands: to put something exactly in a hand */
export const at = (id: Who, x: number, y: number, gh: number, px: number, py: number, lean = 0): P => {
  const W = 1 / sc(id, 1), k = gh / TALL, up = (hOf(id, W) - py) * k;
  return [x + (px - FOOT[id]) * k + up * Math.tan(lean * DEG), y - up];
};

/* ==== places: everything inside a Set is pinned to the painting ==== */
const pin = (v: View) => {
  const z = Math.max(1.02, v.z), X = 1050 - 960 / z, Y = 588 - 540 / z;
  return {z, cx: 960 + cl(v.cx - 960, -X, X), cy: 540 + cl(v.cy - 540, -Y, Y)};
};
export const Set: React.FC<{id: string; v: View; blur?: number; flip?: boolean; children?: any}> = ({id, v, blur, flip, children}) => {
  const f = pin(v), b = blur ?? cl((f.z - 1.5) / 0.7);
  return (
    <g transform={`translate(960 540) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>
      <g transform={flip ? 'translate(1920 0) scale(-1 1)' : undefined}>
        {b < 1 && <Pic id={id} x={-96} y={-54} w={2112} />}
        {b > 0 && <Pic id={id + '_blur'} x={-96} y={-54} w={2112} op={b} />}
      </g>
      {children}
    </g>
  );
};
export const spot = (v: View, x: number, y: number): P => { const f = pin(v); return [960 + (x - f.cx) * f.z, 540 + (y - f.cy) * f.z]; };
/** a round window that opens on another place */
export const Iris: React.FC<{id: string; x: number; y: number; p: number; c?: string; children: any}> = ({id, x, y, p, c = '#ffffff', children}) =>
  p <= 0 ? null : p >= 1 ? <g>{children}</g> : (
    <g>
      <clipPath id={id}><circle cx={x} cy={y} r={p * 2150} /></clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={p * 2150} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 8} />
    </g>
  );

/** colours that shade everything drawn here; one <Paint/> in every scene */
const G2: React.FC<{id: string; c: [string, string, string]}> = ({id, c}) => (
  <radialGradient id={id} cx=".38" cy=".26" r=".85"><stop offset="0" stopColor={c[0]} /><stop offset=".55" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></radialGradient>
);
const V2: React.FC<{id: string; c: string[]}> = ({id, c}) => (
  <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</linearGradient>
);
export const Paint: React.FC = () => (
  <defs>
    <G2 id="fur0" c={['#d09463', '#b0764a', '#8c5735']} /><G2 id="fur1" c={['#ba8054', '#98623e', '#784931']} /><G2 id="fur2" c={['#e3ac78', '#c68a57', '#a0683d']} />
    <G2 id="cream" c={['#fff6e0', '#f8dfb8', '#e6be8c']} /><G2 id="ball" c={['#ffffff', '#fdfdf8', '#d8e2ea']} /><G2 id="lidc" c={['#4fd0c4', '#1fa39a', '#14807a']} />
    <G2 id="brass" c={['#fff0b0', '#f6c64a', '#d1942a']} /><G2 id="scoop0" c={['#ffd3dc', '#ff9fb4', '#e87692']} /><G2 id="scoop1" c={['#ffffff', '#fff0cc', '#ecd29a']} /><G2 id="scoop2" c={['#d5f7da', '#9fe3b0', '#6fc088']} />
    <V2 id="waffle" c={['#e9a95a', '#c98034']} /><V2 id="steel" c={['#ffffff', '#dfe7ee']} /><V2 id="belt" c={['#5b7288', '#3d5267']} />
    <V2 id="gull" c={['#ffffff', '#dfe8f0']} />
  </defs>
);

/* ==== the otters ==== */
export type OtterLook = {eye?: 'open' | 'shut' | 'happy' | 'wide' | 'dizzy'; mouth?: 'smile' | 'open' | 'o' | 'flat'; lx?: number; ly?: number; al?: number; ar?: number; feet?: number; hat?: number; one?: number; stamp?: number; wink?: number; belly?: number; bag?: boolean};
const limb = (x1: number, y1: number, x2: number, y2: number, w: number, c: string) => (
  <g strokeLinecap="round"><path d={`M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}`} stroke={LINE} strokeWidth={w + 4.6} /><path d={`M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}`} stroke={c} strokeWidth={w} /></g>
);
const FUR = ['#b0764a', '#98623e', '#c68a57'];
/** about 100 units tall, its middle at 0,0. al, ar = arms: 0 hangs down, 90 points out to the side, 170 straight up.
 *  tiny = the smallest otter: half the size, always with yellow swimming goggles. */
export const Otter: React.FC<{t: number; x?: number; y?: number; s?: number; a?: number; seed?: number; tiny?: boolean; big?: boolean; k?: OtterLook; sy?: number}> = ({t, x = 0, y = 0, s = 1, a = 0, seed = 0, tiny, big, k = {}, sy = 1}) => {
  const f = Math.floor(rnd(seed * 3.7 + 1) * 3), fill = `url(#fur${tiny ? 2 : f})`, c = FUR[tiny ? 2 : f], S = s * (tiny && !big ? 0.6 : 1);
  const {eye = 'open', mouth = 'smile', lx = 0, ly = 0, al = 20, ar = 20, feet = 0, hat = 0, one = 0, stamp = 0, belly = 1, bag} = k;
  const shut = eye === 'open' && blink(t, seed) > 0.5, X = lx * 3.2, Y = ly * 2.4, br = sn(t, 2.6, rnd(seed)) * 0.5;
  const arm = (d: number, g: number) => limb(d * 15, 8, d * (15 + Math.sin(g * DEG) * 21), 8 + Math.cos(g * DEG) * 21, 8.5, c);
  const eyes = [-1, 1].map((d) => {
    const cx = d * 10 + X, cy = -19 + Y, wide = eye === 'wide', open = eye === 'open' || wide || (d === 1 && one > 0);
    const sleepy = (eye === 'shut' && !(d === 1 && one > 0)) || shut || (d === -1 && k.wink);
    if (tiny) return (
      <g key={d}>
        <circle cx={cx} cy={cy} r={11.6} fill="#c8eefb" stroke={LINE} strokeWidth={2} />
        {sleepy ? <path d={`M${cx - 6} ${cy}q6 5 12 0`} fill="none" stroke="#2b1a14" strokeWidth={2.8} strokeLinecap="round" />
          : eye === 'happy' ? <path d={`M${cx - 6} ${cy + 3}q6 -9 12 0`} fill="none" stroke="#2b1a14" strokeWidth={3} strokeLinecap="round" />
          : <g><ellipse cx={cx} cy={cy} rx={8.4} ry={8.4 * (d === 1 && one > 0 ? one : 1)} fill="#fff" /><ellipse cx={cx + lx * 3.4} cy={cy + ly * 3.2} rx={wide ? 3.6 : 4.8} ry={(wide ? 3.6 : 4.8) * (d === 1 && one > 0 ? cl(one * 1.2) : 1)} fill="#22130f" /><circle cx={cx + lx * 3.4 - 1.6} cy={cy + ly * 3.2 - 1.8} r={1.6} fill="#fff" /></g>}
        <circle cx={cx} cy={cy} r={11.6} fill="none" stroke="#ffc928" strokeWidth={4} /><circle cx={cx} cy={cy} r={13.8} fill="none" stroke={LINE} strokeWidth={1.7} />
        <path d={`M${cx - 6.5} ${cy - 5}q3 -4 7 -3.6`} fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" opacity={0.9} />
      </g>
    );
    if (eye === 'dizzy') return <g key={d} transform={`translate(${cx} ${cy}) rotate(${t * 420 * d})`}><circle r={8.4} fill="#fff" stroke={LINE} strokeWidth={2} /><path d="M0 0C2 -3 5 0 3 3C0 6 -5 4 -5 -1C-5 -5 0 -7 4 -5" fill="none" stroke="#22130f" strokeWidth={2} strokeLinecap="round" /></g>;
    if (sleepy) return <path key={d} d={`M${cx - 5} ${cy - 1}q5 5 10 0`} fill="none" stroke="#2b1a14" strokeWidth={2.6} strokeLinecap="round" />;
    if (eye === 'happy') return <path key={d} d={`M${cx - 5.5} ${cy + 2.5}q5.5 -8.5 11 0`} fill="none" stroke="#2b1a14" strokeWidth={2.9} strokeLinecap="round" />;
    return open ? (
      <g key={d}>{wide && <circle cx={cx} cy={cy} r={8.2} fill="#fff" stroke={LINE} strokeWidth={2} />}<ellipse cx={cx + lx * 1.4} cy={cy + ly} rx={wide ? 3.6 : 4.1} ry={wide ? 3.6 : 4.9} fill="#22130f" /><circle cx={cx + lx * 1.4 - 1.4} cy={cy + ly - 1.9} r={1.5} fill="#fff" /></g>
    ) : null;
  });
  return (
    <g data-otter={tiny ? 'tiny' : 'big'} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(a)}) scale(${f1(S * 1000) / 1000} ${f1(S * sy * 1000) / 1000})`} strokeLinejoin="round">
      {belly > 0 && (
        <g>
          {/* the long flat tail, then feet, body and arms */}
          <path d={`M-7 30Q${-4 + sn(t, 1.9, seed) * 5} 56 ${sn(t, 1.9, seed) * 7} 58Q9 54 8 30Z`} fill={fill} stroke={LINE} strokeWidth={2.6} />
          {[-1, 1].map((d) => <ellipse key={d} cx={d * (12 + feet * 5)} cy={36 - feet * 12} rx={7.5} ry={6} fill={c} stroke={LINE} strokeWidth={2.4} />)}
          <path d={`M-19 -2C${-27 - br} 14 -23 38 0 38C23 38 ${27 + br} 14 19 -2Z`} fill={fill} stroke={LINE} strokeWidth={2.8} />
          <ellipse cx={0} cy={18} rx={13} ry={16.5 + br} fill="url(#cream)" />
          {bag && <g transform="translate(23 30)"><path d="M-5 -10v-5h10v5" fill="none" stroke={LINE} strokeWidth={2.6} /><rect x={-11} y={-10} width={22} height={17} rx={3} fill={['#e4583f', '#1fa39a', '#f2a81d', '#7a6fd0'][Math.floor(seed) % 4]} stroke={LINE} strokeWidth={2.4} /><path d="M-5 -10v17M5 -10v17" stroke={CREAM} strokeWidth={2} /></g>}
          {arm(-1, al)}{arm(1, ar)}
        </g>
      )}
      {/* the head */}
      {[-1, 1].map((d) => <g key={d}><circle cx={d * 21 + X * 0.3} cy={-31} r={6.4} fill={c} stroke={LINE} strokeWidth={2.6} /><circle cx={d * 21 + X * 0.3} cy={-30.5} r={2.8} fill="#e8a98a" /></g>)}
      <path d="M-26 -18C-27 -36 -14 -43 0 -43C14 -43 27 -36 26 -18C26 -3 14 4 0 4C-14 4 -26 -3 -26 -18Z" fill={fill} stroke={LINE} strokeWidth={2.8} />
      <path d={`M${-15 + X} -7C${-16 + X} -14 ${-7 + X} -15 ${X} -12C${7 + X} -15 ${16 + X} -14 ${15 + X} -7C${14 + X} 0 ${7 + X} 2 ${X} 2C${-7 + X} 2 ${-14 + X} 0 ${-15 + X} -7Z`} fill="url(#cream)" />
      {tiny && <path d="M-26 -21Q0 -29 26 -21" fill="none" stroke="#e0a010" strokeWidth={5} />}
      {eyes}
      {mouth === 'smile' && <path d={`M${X - 5} ${-5 + Y * 0.6}q2.5 3.6 5 0q2.5 3.6 5 0`} fill="none" stroke={LINE} strokeWidth={2} strokeLinecap="round" />}
      {mouth === 'flat' && <path d={`M${X - 4} ${-4 + Y * 0.6}h8`} stroke={LINE} strokeWidth={2.2} strokeLinecap="round" />}
      {mouth === 'open' && <g transform={`translate(${X} ${-6 + Y * 0.6})`}><path d="M-8 0Q0 2.5 8 0Q8 11.5 0 11.5Q-8 11.5 -8 0Z" fill="#7d1f2b" stroke={LINE} strokeWidth={1.8} /><path d="M-4.5 8.6Q0 5 4.5 8.6Q2.5 10.9 0 10.9Q-2.5 10.9 -4.5 8.6Z" fill="#f08a86" /></g>}
      {mouth === 'o' && <ellipse cx={X} cy={-1.5 + Y * 0.6} rx={4} ry={4.8} fill="#7d1f2b" stroke={LINE} strokeWidth={1.8} />}
      <path d={`M${X - 5} ${-13.5 + Y * 0.7}Q${X} ${-16 + Y * 0.7} ${X + 5} ${-13.5 + Y * 0.7}Q${X + 3} ${-8 + Y * 0.7} ${X} ${-7.6 + Y * 0.7}Q${X - 3} ${-8 + Y * 0.7} ${X - 5} ${-13.5 + Y * 0.7}Z`} fill="#2b1a1c" />
      {stamp > 0 && <rect x={X - 6} y={-17.5} width={12} height={12} rx={2} fill="#e4583f" fillOpacity={0.92} stroke="#a52d1d" strokeWidth={1.6} transform={`rotate(-9 ${X} -11)`} />}
      <path d={`M${X - 13} -8l-13 -3M${X - 13} -5l-13 2M${X + 13} -8l13 -3M${X + 13} -5l13 2`} stroke={LINE} strokeWidth={1.1} strokeLinecap="round" opacity={0.6} />
      {hat > 0 && <Cone x={0} y={mix(tiny ? -1000 : -640, -38, hat)} s={0.62} up flavour={Math.floor(seed) % 3} a={sn(t, 1.7, seed) * 2.5} />}
    </g>
  );
};
/** an ice cream. up = upside down, worn as a hat: the scoop's middle is at x,y */
export const Cone: React.FC<{x: number; y: number; s?: number; a?: number; up?: boolean; flavour?: number}> = ({x, y, s = 1, a = 0, up, flavour = 0}) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(a + (up ? 180 : 0))}) scale(${s})`} strokeLinejoin="round">
    <path d="M-23 6L0 74L23 6Z" fill="url(#waffle)" stroke={LINE} strokeWidth={4.4} /><path d="M-15 14L8 46M-6 10L14 34M15 14L-8 46M6 10L-14 34" stroke="#96571f" strokeWidth={2.6} opacity={0.75} />
    <path d="M-30 2C-34 -36 34 -36 30 2Q24 14 16 4Q9 15 1 5Q-7 15 -15 4Q-24 13 -30 2Z" fill={`url(#scoop${flavour})`} stroke={LINE} strokeWidth={4.4} />
    <path d="M-17 -12Q-13 -21 -3 -22" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.75} />
  </g>
);

/* ==== the carpet: square patches on a grid that can bend ==== */
/** the colour of each layer, the same in every scene: 1 gold, 3 coral, 5 sky blue, 7 leaf green, 9 orange, 11 violet */
export const LAYER = ['#f7bd2b', '#f26f5c', '#48aeea', '#6cbb4c', '#f8923a', '#9d72de'];
export type M = (u: number, v: number) => P;
export type Cell = {c: number; r: number; n?: number; x?: number; y?: number; a?: number; k?: number; glow?: number; ot?: OtterLook | null; tiny?: boolean; hop?: number; oa?: number; seed?: number; stamp?: boolean};
const layerOf = (q: Cell) => q.n ?? Math.max(q.c, q.r);
const mid = (q: Cell): P => [q.c + 0.5 + (q.x || 0), q.r + 0.5 + (q.y || 0)];
const loc = (q: Cell, dx: number, dy: number): P => {
  const [x, y] = mid(q), k = q.k ?? 1, g = (q.a || 0) * DEG;
  return [x + (dx * Math.cos(g) - dy * Math.sin(g)) * k, y + (dx * Math.sin(g) + dy * Math.cos(g)) * k];
};
/** flat on the picture: X,Y = its top left corner, U = the side of a patch. a turns it about its middle (w x h patches). */
export const flat = (X: number, Y: number, U: number, o: {t?: number; wave?: number; a?: number; w?: number; h?: number; shiver?: number; sx?: number; sy?: number} = {}): M => {
  const {t = 0, wave = 0, a = 0, w = 1, h = 1, shiver = 0, sx = 1, sy = 1} = o, C = Math.cos(a * DEG), S = Math.sin(a * DEG);
  return (u, v) => {
    const q = (u + v) * 0.7 - t * 2.4, z = (u - v) * 1.3 + t * 44;
    const x = (u - w / 2) * U * sx + Math.cos(q) * wave * 0.4 + Math.sin(z) * shiver * 0.7, y = (v - h / 2) * U * sy + Math.sin(q) * wave + Math.cos(z) * shiver;
    return [X + (w / 2) * U + x * C - y * S, Y + (h / 2) * U + x * S + y * C];
  };
};
/** lying in the air, seen from the front and a little above: X = middle, Y = its near edge, U = a patch at the near edge, n x n patches */
export const deep = (X: number, Y: number, U: number, n: number, t = 0, wave = 0, tilt = 0.5): M => (u, v) => {
  const s = 1 / (1 + (n - v) * 0.085), d = (1 - s) / 0.085;
  return [X + (u - n / 2) * U * s, Y - d * U * tilt + Math.sin(u * 0.8 + v * 0.5 - t * 2.2) * wave * s];
};
/** curled into a ring that chases its own tail */
export const ring = (X: number, Y: number, U: number, th: number, squash = 1): M => (u, v) => {
  const r = U * (1.88 - (v - 1)), g = th + (u / 8.45) * Math.PI * 2;
  return [X + Math.cos(g) * r, Y + Math.sin(g) * r * squash];
};
const size = (m: M, q: Cell) => { const [x, y] = mid(q), a = m(x - 0.5, y), b = m(x + 0.5, y); return {s: Math.hypot(b[0] - a[0], b[1] - a[1]), a: Math.atan2(b[1] - a[1], b[0] - a[0]) / DEG}; };
const poly = (p: P[]) => 'M' + p.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L') + 'Z';
const box = (m: M, q: Cell, k: number) => poly(([[-k, -k], [0, -k], [k, -k], [k, 0], [k, k], [0, k], [-k, k], [-k, 0]] as P[]).map(([a, b]) => { const [x, y] = loc(q, a, b); return m(x, y); }));
const SIDES: [number, number][] = [[1, 0], [-1, 0], [0, 1], [0, -1]];

export const Patches: React.FC<{t: number; m: M; cells: Cell[]; shadow?: [number, number]; sit?: boolean; fringe?: boolean; dim?: number; wet?: number}> = ({t, m, cells, shadow, sit, fringe = true, wet = 0}) => {
  const C = cells.map(mid);
  return (
    <g strokeLinejoin="round">
      {shadow && <path d={cells.map((q) => box(m, q, 0.53)).join('')} transform={`translate(${shadow[0]} ${shadow[1]})`} fill="#5d4d7c" opacity={0.24} />}
      {fringe && cells.map((q, i) => {
        const z = size(m, q).s;
        let d = '';
        SIDES.forEach(([a, b]) => {
          const [nx, ny] = loc(q, a / (q.k ?? 1), b / (q.k ?? 1));
          if (C.some(([x, y], j) => j !== i && Math.hypot(x - nx, y - ny) < 0.16)) return;
          for (let j = 0; j < 7; j++) {
            const e = (j - 3) * 0.145, sw = Math.sin(t * 3 + j * 0.9 + i) * 0.02, p = m(...loc(q, a ? a * 0.49 : e, a ? e : b * 0.49)), g = m(...loc(q, a ? a * 0.635 : e + sw, a ? e + sw : b * 0.635));
            d += `M${f1(p[0])} ${f1(p[1])}L${f1(g[0])} ${f1(g[1])}`;
          }
        });
        return d && <g key={i} strokeLinecap="round" fill="none"><path d={d} stroke="#7a5a38" strokeWidth={z * 0.085} /><path d={d} stroke="#fff3d2" strokeWidth={z * 0.052} /></g>;
      })}
      {cells.map((q, i) => {
        const c = LAYER[layerOf(q)], z = size(m, q).s, g = q.glow || 0;
        return (
          <g key={i} data-patch={layerOf(q)}>
            <path d={box(m, q, 0.5)} fill={mixc(c, '#ffffff', g * 0.18)} stroke={mixc(c, '#3a1f10', 0.62)} strokeWidth={z * 0.036} />
            <path d={box(m, q, 0.41)} fill={mixc(c, '#ffffff', 0.24 + g * 0.15)} stroke="#fff8e4" strokeWidth={z * 0.026} strokeDasharray={`${f1(z * 0.075)} ${f1(z * 0.05)}`} />
            <path d={([[-0.31, -0.31], [0.31, -0.31], [0.31, 0.31], [-0.31, 0.31]] as P[]).map(([a, b]) => poly(([[0, -0.07], [0.07, 0], [0, 0.07], [-0.07, 0]] as P[]).map(([x, y]) => m(...loc(q, a + x, b + y))))).join('')} fill={mixc(c, '#3a1f10', 0.3)} opacity={0.8} />
            {g > 0.05 && <path d={box(m, q, 0.5)} fill="none" stroke="#fffdf0" strokeWidth={z * 0.085} opacity={cl(g)} />}
          </g>
        );
      })}
      {cells.map((q, i) => {
        if (q.ot === null) return null;
        const {s, a} = size(m, q), [x, y] = m(...mid(q)), seed = q.seed ?? q.c * 7 + q.r * 3 + 1, k = (s / 100) * (q.k ?? 1) * 0.92, hop = q.hop || 0;
        return (
          <g key={i}>
            {hop > 0.05 && <ellipse cx={x} cy={y + s * 0.3} rx={s * 0.24} ry={s * 0.07} fill="#4a2a18" opacity={0.22} />}
            <Otter t={t} x={x} y={y - hop * s * 0.34 - (sit ? s * 0.24 : 0)} s={k * (q.tiny ? 1.12 : 1)} a={a + (q.oa || 0)} seed={seed} tiny={q.tiny} k={q.ot} />
            {wet > 0 && [0, 1, 2].map((j) => { const e = (t * 0.9 + rnd(seed + j * 5)) % 1; return <path key={j} d="M0 -6Q5 2 0 6Q-5 2 0 -6Z" transform={`translate(${x + (rnd(seed * 3 + j) - 0.5) * s * 0.6} ${y + e * s * 0.55}) scale(${s / 90})`} fill="#8fdcf5" stroke="#2f8fb8" strokeWidth={1.4} opacity={wet * Math.sin(e * 3.14)} />; })}
          </g>
        );
      })}
    </g>
  );
};
/** a full square of n x n, every patch with its otter; the smallest has the last corner. f changes single patches; null leaves one out. */
export const square = (n: number, f: (c: number, r: number, l: number) => Partial<Cell> | null = () => ({})): Cell[] => {
  const out: Cell[] = [];
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    const q = f(c, r, Math.max(c, r));
    if (q) out.push({c, r, tiny: n > 1 && c === n - 1 && r === n - 1, ...q});
  }
  return out;
};
/** where a patch comes from before it clicks on: the side arm from the right, the bottom arm from below, the corner across. p = 0..1 */
export const inFrom = (c: number, r: number, l: number, p: number, far = 7): Partial<Cell> => {
  const d = (1 - p) * far;
  return c === l && r === l ? {x: d * 0.8, y: d * 0.8, a: d * 9} : c === l ? {x: d, a: d * 6} : {y: d, a: -d * 6};
};

/** Sir Fringe's face: two eyes on springy tassels and a moustache. It sits on the top edge, over the first patch, and covers nothing. x,y = the point on the edge. */
export const Sir: React.FC<{t: number; x: number; y: number; s?: number; a?: number; lx?: number; ly?: number; lid?: number; la?: number; wide?: number; brow?: [number, number]; smile?: number; shut?: number; happy?: number; wag?: number; wet?: number; stare?: boolean}> = ({t, x, y, s = 1, a = 0, stare, lx = 0, ly = 0, lid = 0.12, la = 0, wide = 0, brow = [0, 0], smile = 0, shut = 0, happy = 0, wag = 0, wet = 0}) => {
  const bl = Math.max(shut, stare ? 0 : blink(t, 0.7));
  return (
    <g data-sir="1" transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(a)}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      {[-1, 1].map((d) => {
        const ex = d * 31 + sn(t, 1.7, d * 0.2) * 2, ey = -92 + (d > 0 ? -6 : 2) + sn(t, 1.3, d * 0.3) * 3, r = 27 * (1 + wide * 0.18), id = `sir${d > 0 ? 'r' : 'l'}${Math.round(x)}${Math.round(s * 100)}`, bx = d * 15, L = cl(Math.max(lid + (d > 0 ? la : la) * 0, bl), 0, 1), up = brow[d > 0 ? 1 : 0];
        let coil = `M${bx} 2`;
        for (let i = 1; i <= 5; i++) { const q = i / 5, px = mix(bx, ex, q), py = mix(2, ey + r - 3, q); coil += `Q${px + (i % 2 ? 12 : -12)} ${py + 5} ${f1(px)} ${f1(py)}`; }
        return (
          <g key={d}>
            <path d={coil} fill="none" stroke={LINE} strokeWidth={11} /><path d={coil} fill="none" stroke="#f6c64a" strokeWidth={6} />
            <clipPath id={id}><circle cx={ex} cy={ey} r={r} /></clipPath>
            <circle cx={ex} cy={ey} r={r} fill="url(#ball)" stroke={LINE} strokeWidth={5} />
            <g clipPath={`url(#${id})`}>
              <circle cx={ex + lx * r * 0.48} cy={ey + ly * r * 0.46} r={r * (0.46 - wide * 0.12)} fill="#1d2b52" /><circle cx={ex + lx * r * 0.48 - 4} cy={ey + ly * r * 0.46 - 5} r={4.2} fill="#fff" />
              {happy < 0.5 && L > 0.02 && <g transform={`rotate(${d * la} ${ex} ${ey})`}><rect x={ex - r * 1.7} y={ey - r * 2.6} width={r * 3.4} height={r * 1.6 + r * 2.04 * L} fill="url(#lidc)" stroke={LINE} strokeWidth={4} /></g>}
              {happy >= 0.5 && <g><circle cx={ex} cy={ey} r={r} fill="#2bb3a8" /><path d={`M${ex - r * 0.62} ${ey + 7}q${r * 0.62} -20 ${r * 1.24} 0`} fill="none" stroke={LINE} strokeWidth={5.5} /></g>}
            </g>
            <circle cx={ex} cy={ey} r={r} fill="none" stroke={LINE} strokeWidth={5} />
            {/* a brow of fringe */}
            <g transform={`translate(${ex} ${ey - r - 5 - up * 17}) rotate(${d * (la * 0.9 - 6) + up * d * -9})`}>
              <path d="M-19 5L-22 -7M-10 3L-11 -10M0 2V-12M10 3L11 -10M19 5L22 -7" stroke={LINE} strokeWidth={9.5} /><path d="M-19 5L-22 -7M-10 3L-11 -10M0 2V-12M10 3L11 -10M19 5L22 -7" stroke="#fff3d2" strokeWidth={5.4} />
            </g>
          </g>
        );
      })}
      {[-1, 1].map((d) => (
        <path key={d} d="M0 -6C12 -26 40 -24 52 -6C58 4 72 2 70 -10C69 -17 61 -18 60 -12C84 -26 88 12 60 14C36 18 14 12 0 4Z" transform={`translate(0 -17) scale(${d} 1) rotate(${-smile * 17 + sn(t, 0.42, d * 0.12) * wag * 7 + sn(t, 3) * 1.5})`} fill="#fff3d2" stroke={LINE} strokeWidth={4.6} />
      ))}
      <circle cx={0} cy={-19} r={9.5} fill="url(#brass)" stroke={LINE} strokeWidth={4} />
      {wet > 0 && [0, 1, 2].map((i) => { const e = (t * 0.8 + i / 3) % 1; return <path key={i} d="M0 -9Q7 3 0 9Q-7 3 0 -9Z" transform={`translate(${[-62, 62, 30][i]} ${-14 + e * 60})`} fill="#8fdcf5" stroke="#2f8fb8" strokeWidth={2} opacity={wet * (1 - e)} />; })}
    </g>
  );
};
/** a gold cord with a tassel on its end: his hand. From x,y (on the carpet) to the tip. */
export const Cord: React.FC<{x: number; y: number; tx: number; ty: number; s?: number; a?: number; sag?: number}> = ({x, y, tx, ty, s = 1, a = 0, sag = 40}) => {
  const d = `M${f1(x)} ${f1(y)}Q${f1((x + tx) / 2)} ${f1((y + ty) / 2 + sag)} ${f1(tx)} ${f1(ty)}`;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d={d} fill="none" stroke={LINE} strokeWidth={14 * s} /><path d={d} fill="none" stroke="#f6c64a" strokeWidth={8 * s} strokeDasharray={`${10 * s} ${3 * s}`} /><path d={d} fill="none" stroke="#f6c64a" strokeWidth={7 * s} opacity={0.7} />
      <g transform={`translate(${f1(tx)} ${f1(ty)}) rotate(${f1(a)}) scale(${s})`}>
        <path d="M-13 6L-20 44M-5 8L-8 50M4 8L5 50M12 6L19 44" stroke={LINE} strokeWidth={14} /><path d="M-13 6L-20 44M-5 8L-8 50M4 8L5 50M12 6L19 44" stroke="#fbd669" strokeWidth={9} />
        <circle r={15} fill="url(#brass)" stroke={LINE} strokeWidth={4.6} />
      </g>
    </g>
  );
};
/** the whole carpet with his face; w = patches across, h = patches down */
export const Carpet: React.FC<{t: number; m: M; cells: Cell[]; w: number; h: number; face?: Partial<React.ComponentProps<typeof Sir>>; shadow?: [number, number]; sit?: boolean; tassels?: boolean; fs?: number; wet?: number}> = ({t, m, cells, w, h, face = {}, shadow, sit, tassels = true, fs, wet}) => {
  const fy = sit ? -0.16 : 0;
  const [x, y] = m(0.5, -0.02), b = m(1, -0.02), a = m(0, -0.02), s = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const hang = (u: number, v: number, d: number) => { const p = m(u, v), g = sn(t, 2.1, u * 0.2 + v * 0.1) * 6; return <Cord key={`${u}${v}`} x={p[0]} y={p[1]} tx={p[0] + d * s * 0.16 + g * 0.4} ty={p[1] + s * 0.2} s={s / 200} a={g * 2} sag={0} />; };
  return (
    <g>
      <Patches t={t} m={m} cells={cells} shadow={shadow} sit={sit} wet={wet} />
      {tassels && <g>{hang(w, 0, 1)}{hang(0, h, -1)}</g>}
      <Sir t={t} x={x} y={y + fy * s} s={fs ?? s / 112} a={Math.atan2(b[1] - a[1], b[0] - a[0]) / DEG} wet={wet} {...face} />
    </g>
  );
};

/** a round brass luggage tag tied to the layer it counts: x,y = where the string is tied, tx,ty = the middle of the tag. spin turns it round, always readable. */
export const Brass: React.FC<{t: number; a: number; x: number; y: number; tx: number; ty: number; r?: number; q: string; spin?: number; bounce?: number; s?: number}> = ({t, a, x, y, tx, ty, r = 40, q, spin = 0, bounce = 0, s}) => {
  if (t < a) return null;
  const k = popIn(t, a, 0.4), X = mix(x, tx, cl(k)), Y = mix(y, ty, cl(k)) - bounce * r * 0.5, f = Math.abs(Math.cos(spin * Math.PI)), z = s ?? r * 1.24;
  return (
    <g data-tag={q}>
      <path d={`M${f1(x)} ${f1(y)}Q${f1((x + X) / 2)} ${f1(Math.max(y, Y) + 12)} ${f1(X)} ${f1(Y - r * 0.4)}`} fill="none" stroke={LINE} strokeWidth={7} strokeLinecap="round" /><path d={`M${f1(x)} ${f1(y)}Q${f1((x + X) / 2)} ${f1(Math.max(y, Y) + 12)} ${f1(X)} ${f1(Y - r * 0.4)}`} fill="none" stroke="#fff3d2" strokeWidth={3.4} strokeLinecap="round" />
      <g transform={`translate(${f1(X)} ${f1(Y)}) rotate(${sn(t, 2.9, x * 0.01) * 3}) scale(${k * Math.max(0.06, f)} ${k})`}>
        <circle cx={3} cy={7} r={r} fill="#4a2a18" opacity={0.2} /><circle r={r} fill="url(#brass)" stroke={LINE} strokeWidth={5} /><circle r={r - 7} fill="none" stroke="#fff6cc" strokeWidth={2.4} opacity={0.85} />
        <Txt x={0} y={z * 0.35} s={Math.min(z, (z * r * 1.55) / widthOf(q, z))} c="#4a2208">{q}</Txt>
      </g>
    </g>
  );
};
/** the tags 1, 3, 5 ... down his left side, one for every layer */
export const Tags: React.FC<{t: number; m: M; n: number; a: (l: number) => number; r?: number; spin?: number; bounce?: (l: number) => number; dx?: number}> = ({t, m, n, a, r = 40, spin, bounce = () => 0, dx = 0.62}) => (
  <g>{[...Array(n)].map((_, l) => { const p = m(0.03, l + 0.5), q = m(-dx, l + 0.5); return <Brass key={l} t={t} a={a(l)} x={p[0]} y={p[1]} tx={q[0]} ty={q[1]} r={r} q={String(2 * l + 1)} spin={spin} bounce={bounce(l)} />; })}</g>
);

/* ==== the airport's flip board: every number has its own little flap; the colour bar is the colour of its layer ==== */
export type Flap = {v: [number, string][]; c?: string; op?: boolean};
const Card: React.FC<{q: string; w: number; h: number; s: number; c?: string}> = ({q, w, h, s, c}) => (
  <g><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={9} fill="#fffaf0" stroke={INK} strokeWidth={4} />{c && q && <rect x={-w / 2 + 7} y={h / 2 - 17} width={w - 14} height={10} rx={5} fill={c} />}{q && <Txt x={0} y={s * 0.33 - (c ? 4 : 0)} s={s} c="#17324d">{q}</Txt>}</g>
);
const FlapBox: React.FC<{t: number; f: Flap; w: number; h: number; s: number}> = ({t, f, w, h, s}) => {
  const id = React.useId().replace(/\W/g, '');
  let i = -1;
  f.v.forEach(([a], j) => { if (t >= a) i = j; });
  const now = i < 0 ? '' : f.v[i][1], was = i < 1 ? '' : f.v[i - 1][1], p = i < 0 ? 1 : cl((t - f.v[i][0]) / 0.26), C = (q: string) => <Card q={q} w={w} h={h} s={s} c={f.c} />;
  return (
    <g data-flap={now}>
      <clipPath id={id + 'a'}><rect x={-w} y={-h} width={w * 2} height={h} /></clipPath><clipPath id={id + 'b'}><rect x={-w} y={0} width={w * 2} height={h} /></clipPath>
      {p >= 1 ? C(now) : <g>
        <g clipPath={`url(#${id}a)`}>{C(now)}</g><g clipPath={`url(#${id}b)`}>{C(was)}</g>
        {p < 0.5 ? <g transform={`scale(1 ${1 - 2 * p})`} clipPath={`url(#${id}a)`}>{C(was)}</g> : <g transform={`scale(1 ${2 * p - 1})`} clipPath={`url(#${id}b)`}>{C(now)}</g>}
      </g>}
      <path d={`M${-w / 2} 0H${w / 2}`} stroke={INK} strokeWidth={2} opacity={0.35} />
    </g>
  );
};
/** x,y = the middle of the board. It hangs on two ropes from above. */
export const FlipBoard: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; flaps: Flap[]; rope?: number; lamps?: number}> = ({t, a, b = 1e9, x, y, s = 84, flaps, rope, lamps}) => {
  if (t < a || t > b) return null;
  const R = rope ?? y + 120, h = s * 1.36, ws = flaps.map((f) => (f.op ? s * 0.56 : Math.max(s * 0.86, ...f.v.map(([, q]) => widthOf(q, s) + s * 0.34)))), g = s * 0.1, all = ws.reduce((p, q) => p + q, 0) + g * (ws.length - 1), W = all + s * 0.5, H = h + s * 0.42;
  const k = pr(t, a, a + 0.45, back), up = pr(t, b - 0.28, b, ei), sw = Math.sin((t - a) * 5) * 4 * Math.exp(-(t - a) * 1.6) + sn(t, 5) * 0.4;
  let X = -all / 2;
  return (
    <g data-board="1" transform={`translate(${x} ${y + (k - 1 - up) * (y + H + 40)}) rotate(${sw} 0 ${-R})`}>
      {[-0.38, 0.38].map((q) => <g key={q}><path d={`M${W * q} ${-H / 2 + 8}V${-R - 60}`} stroke={INK} strokeWidth={12} /><path d={`M${W * q} ${-H / 2 + 8}V${-R - 60}`} stroke="#e6c48d" strokeWidth={6} strokeDasharray="12 4" /></g>)}
      <rect x={-W / 2} y={-H / 2 + 11} width={W} height={H} rx={22} fill="#2b1a10" opacity={0.2} />
      <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={22} fill="#1f9d95" stroke={INK} strokeWidth={6} /><rect x={-W / 2 + 7} y={-H / 2 + 7} width={W - 14} height={H - 14} rx={16} fill="none" stroke="#8fe3da" strokeWidth={4} opacity={0.8} />
      {[-1, 1].map((d) => <circle key={d} cx={d * W * 0.38} cy={-H / 2 + 6} r={8} fill="url(#brass)" stroke={INK} strokeWidth={3.5} />)}
      {flaps.map((f, i) => {
        const cx = X + ws[i] / 2; X += ws[i] + g;
        let on = ''; f.v.forEach(([q, c]) => { if (t >= q) on = c; });
        return <g key={i} transform={`translate(${f1(cx)} 0)`}>{f.op ? (on && <g data-flap={on} transform={`scale(${popIn(t, f.v[0][0], 0.25)})`}><Txt x={0} y={s * 0.33 + 4} s={s * 0.86} c="#0f5f5a">{on}</Txt><Txt x={0} y={s * 0.33} s={s * 0.86} c="#fffdf2">{on}</Txt></g>) : <FlapBox t={t} f={f} w={ws[i]} h={h} s={s} />}</g>;
      })}
      {lamps !== undefined && [0, 1, 2].map((i) => <circle key={i} cx={(i - 1) * 44} cy={H / 2 + 26} r={15} fill={i < lamps ? '#ffd23a' : '#dfe9ee'} stroke={INK} strokeWidth={4.5} />)}
    </g>
  );
};
/** the sum 1 + 3 + 5 ... = total: when(l) says when layer l is written, total = [[time, value] ...] */
export const sumFlaps = (n: number, when: (l: number) => number, total: [number, string][]): Flap[] => [
  ...[...Array(n)].flatMap((_, l): Flap[] => [...(l ? [{op: true, v: [[when(l), '+']] as [number, string][]}] : []), {c: LAYER[l], v: [[when(l), String(2 * l + 1)]]}]),
  {op: true, v: [[total[0][0], '=']]}, {v: total},
];

/* ==== water ==== */
export const Drop: React.FC<{x: number; y: number; s: number; a?: number; o?: number}> = ({x, y, s, a = 0, o = 1}) => <path d="M0 -13C5 -4 8 0 8 5A8 8 0 0 1 -8 5C-8 0 -5 -4 0 -13Z" transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(a)}) scale(${s})`} fill="#d9f6ff" stroke="#3aa5cf" strokeWidth={2.4} opacity={o} />;
/** a crown of round tongues of water, leaning outwards */
const crown = (s: number, H: number, k: number, seed: number) => {
  // nine uneven tongues out of one wide wall of water, so it never looks like the fingers of a hand
  const N = 9, c = (N - 1) / 2, W = 132 / N;
  let d = `M${f1(-66 * s)} ${f1(5 * s)}`;
  for (let i = 0; i < N; i++) {
    const u = (i - c) / c, tall = i % 2 ? 1 : 0.7, h = H * k * tall * (1 - Math.abs(u) * 0.4 + (rnd(seed + i * 1.7) - 0.5) * 0.34);
    const tx = u * 112 * s + (rnd(seed + i) - 0.5) * 12 * s, l = (i - N / 2) * W * s, r = l + W * s, w = 4.6 * s, up = h - w, v = -H * (0.5 - Math.abs(u) * 0.22);
    const sh = 1 + Math.abs(u) * 0.5;
    d += `Q${f1((l + tx) / 2 * sh * 0.96)} ${f1(-h * 0.66)} ${f1(tx - w)} ${f1(-up)}A${f1(w)} ${f1(w)} 0 0 1 ${f1(tx + w)} ${f1(-up)}Q${f1((r + tx) / 2 * sh * 0.96)} ${f1(-h * 0.66)} ${f1(r * 1.1)} ${f1(i < N - 1 ? v : 5 * s)}`;
  }
  return d + `Q0 ${f1(22 * s)} ${f1(-66 * s)} ${f1(5 * s)}Z`;
};
/** a splash at moment a: a crown of water, flying drops, rings. s = 1 for one otter */
export const Splash: React.FC<{t: number; a: number; x: number; y: number; s?: number; seed?: number; n?: number}> = ({t, a, x, y, s = 1, seed = 0, n = 14}) => {
  const d = t - a;
  if (d < 0 || d > 1.7) return null;
  const up = Math.sin(cl(d / 0.62) * Math.PI), H = 190 * up * s;
  return (
    <g data-splash="1">
      {[0, 0.16, 0.34].map((q, i) => d > q && <ellipse key={i} cx={x} cy={y} rx={(40 + (d - q) * 190) * s} ry={(10 + (d - q) * 42) * s} fill="none" stroke="#f4fdff" strokeWidth={7 * s * (1 - (d - q) / 1.7)} opacity={1 - (d - q) / 1.6} />)}
      {[...Array(n)].map((_, i) => {
        const vx = (rnd(i * 3.1 + seed) - 0.5) * 520 * s, vy = -(380 + rnd(i * 5.7 + seed) * 460) * Math.sqrt(s), Y = vy * d + 900 * d * d;
        return Y > 10 ? null : <Drop key={i} x={x + vx * d} y={y + Y} s={(0.5 + rnd(i * 9 + seed) * 0.9) * Math.sqrt(s) * cl(d * 9)} a={Math.atan2(vy + 1800 * d, vx) / DEG - 90} />;
      })}
      {up > 0.02 && d < 0.62 && (
        <g transform={`translate(${f1(x)} ${f1(y)})`} strokeLinejoin="round">
          <path d={crown(s, H, 1, seed)} fill="#a9e6f8" stroke="#38a3cd" strokeWidth={4.5 * Math.min(1, s)} />
          <path d={crown(s * 0.7, H * 0.6, 0.9, seed)} transform={`translate(0 ${4 * s})`} fill="#e3f8ff" opacity={0.85} />
          {[0, 1, 2, 3, 4].map((i) => { const u = (i - 2) / 2; return <circle key={i} cx={u * 122 * s} cy={-H * (1.2 - Math.abs(u) * 0.34)} r={(6 + rnd(seed + i * 3) * 5) * s * cl(up * 1.4)} fill="#d9f6ff" stroke="#38a3cd" strokeWidth={3.4 * Math.min(1, s)} />; })}
        </g>
      )}
    </g>
  );
};
/** an otter swimming on the spot, only what is above the water. up 0 = under, 0.45 = just the eyes, 1 = head and shoulders */
export const Swimmer: React.FC<{t: number; x: number; y: number; s?: number; up?: number; seed?: number; tiny?: boolean; big?: boolean; k?: OtterLook; a?: number}> = ({t, x, y, s = 1, up = 1, seed = 0, tiny, big, k = {}, a = 0}) => {
  const id = React.useId().replace(/\W/g, ''), b = sn(t, 1.8, rnd(seed)) * 3 * s, z = s * (tiny && !big ? 0.6 : 1), Y = y + b + mix(60, -10, up) * z;
  if (up <= 0) return null;
  return (
    <g>
      <clipPath id={id}><rect x={x - 200 * s} y={y - 600 * s} width={400 * s} height={600 * s + b + 2} /></clipPath>
      <ellipse cx={x} cy={y + b + 4 * z} rx={44 * z} ry={11 * z} fill="#2e93b8" opacity={0.45 * cl(up * 3)} />
      <g clipPath={`url(#${id})`}><Otter t={t} x={x} y={Y} s={s} seed={seed} tiny={tiny} big={big} k={k} a={a} /></g>
      <path d={`M${x - 46 * z} ${y + b + 1}Q${x} ${y + b + 17 * z} ${x + 46 * z} ${y + b + 1}`} fill="none" stroke="#f4fdff" strokeWidth={6 * z} strokeLinecap="round" opacity={0.9 * cl(up * 3)} />
      <ellipse cx={x} cy={y + b + 6 * z} rx={(62 + 5 * sn(t, 1.3, seed)) * z} ry={16 * z} fill="none" stroke="#e8fbff" strokeWidth={3.5 * z} opacity={0.6 * cl(up * 3)} />
    </g>
  );
};

/* ==== background life and the ice cream stall ==== */
/** a gull that sees everything. hat = the ice cream it gets in line 5 and keeps */
export const Gull: React.FC<{t: number; x: number; y: number; s?: number; lx?: number; shock?: number; hat?: boolean; flip?: boolean; bob?: number}> = ({t, x, y, s = 1, lx = 0, shock = 0, hat, flip, bob = 0}) => (
  <g transform={`translate(${x} ${y - shock * 26}) scale(${flip ? -s : s} ${s * (1 + bob * 0.08)})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-9 -12V0M8 -12V0" stroke="#e58a1f" strokeWidth={5} />
    <path d="M44 -34Q70 -36 84 -28Q62 -18 40 -20Z" fill="#8fa3b5" stroke={LINE} strokeWidth={4} />
    <path d="M-30 -34C-32 -58 0 -62 24 -48C44 -38 50 -26 42 -20C24 -6 -26 -4 -30 -34Z" fill="url(#gull)" stroke={LINE} strokeWidth={4.4} />
    <path d={`M-6 -42Q24 -48 48 ${-28 - shock * 44}Q26 -14 2 -22Q-10 -28 -6 -42Z`} fill="#a9bccb" stroke={LINE} strokeWidth={4} />
    <g transform={`translate(-22 -62) rotate(${sn(t, 3.3) * 5 + lx * 6})`}>
      <path d="M-22 4L-48 12L-22 16Z" fill="#f5a623" stroke={LINE} strokeWidth={3.6} transform={`rotate(${shock * 14})`} /><circle r={23} fill="url(#gull)" stroke={LINE} strokeWidth={4.4} />
      <circle cx={-8} cy={-4} r={8.5 + shock * 2} fill="#fff" stroke={LINE} strokeWidth={3} />{blink(t, 0.3) > 0.5 && !shock ? <path d="M-15 -4h14" stroke={LINE} strokeWidth={3.4} /> : <circle cx={-10 + lx * 3} cy={-4} r={4 - shock} fill="#22130f" />}
      {hat && <Cone x={2} y={-26} s={0.62} up flavour={1} a={8} />}
    </g>
  </g>
);
export const Stall: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cx={0} cy={2} rx={270} ry={24} fill="#6b5a86" opacity={0.25} />
    <path d="M-204 -430V-10M204 -430V-10" stroke={LINE} strokeWidth={21} /><path d="M-204 -430V-10M204 -430V-10" stroke="#fffaf0" strokeWidth={13} />
    <rect x={-226} y={-190} width={452} height={186} rx={18} fill="#ffb9c6" stroke={LINE} strokeWidth={6} />
    {[-3, -1, 1, 3].map((i) => <rect key={i} x={i * 56 - 28} y={-187} width={56} height={180} fill="#fff3f0" />)}
    <rect x={-226} y={-190} width={452} height={186} rx={18} fill="none" stroke={LINE} strokeWidth={6} />
    <rect x={-244} y={-214} width={488} height={34} rx={14} fill="url(#steel)" stroke={LINE} strokeWidth={6} />
    {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => <Cone key={i} x={i * 48} y={-292 + Math.abs(sn(t, 1.1, i * 0.13)) * -4} s={0.82} flavour={(i + 9) % 3} a={sn(t, 2, i * 0.1) * 3} />)}
    {[...Array(8)].map((_, i) => <path key={i} d={`M${-256 + i * 64} -480L${-232 + i * 58} -560H${-174 + i * 58}L${-192 + i * 64} -480Q${-192 + i * 64} -430 ${-224 + i * 64} -430Q${-256 + i * 64} -430 ${-256 + i * 64} -480Z`} fill={i % 2 ? '#fffaf0' : '#f26f5c'} stroke={LINE} strokeWidth={5} />)}
    <Cone x={0} y={-640} s={1.25} flavour={0} a={sn(t, 1.6) * 4} />
  </g>
);
/** pieces of the stall in the air: a = the crash */
export const Bits: React.FC<{t: number; a: number; x: number; y: number}> = ({t, a, x, y}) => {
  const d = t - a;
  if (d < 0 || d > 2.4) return null;
  return (
    <g>
      {[...Array(58)].map((_, i) => {
        const g = rnd(i * 2.3) * Math.PI * 1.2 - Math.PI * 1.1, v = 500 + rnd(i * 4.1) * 900, X = x + Math.cos(g) * v * d, Y = y + Math.sin(g) * v * d + 900 * d * d, r = d * 500 * (rnd(i) - 0.5);
        if (Y > 1180) return null;
        if (i % 4 === 0) return <Cone key={i} x={X} y={Y} s={0.9} a={r} flavour={i % 3} />;
        if (i % 4 === 1) return <g key={i} transform={`translate(${X} ${Y}) rotate(${r})`}><rect x={-40} y={-26} width={80} height={52} rx={6} fill={i % 8 > 3 ? '#f26f5c' : '#fffaf0'} stroke={LINE} strokeWidth={5} /></g>;
        if (i % 4 === 2) return <g key={i} transform={`translate(${X} ${Y})`}><path d="M2 -14Q10 -30 20 -32" fill="none" stroke="#4d8b3a" strokeWidth={4} /><circle r={14} fill="#e23b4e" stroke={LINE} strokeWidth={4} /><circle cx={-4} cy={-5} r={3.5} fill="#fff" /></g>;
        return <circle key={i} cx={X} cy={Y} r={12 + rnd(i) * 20} fill={`url(#scoop${i % 3})`} stroke={LINE} strokeWidth={4} />;
      })}
    </g>
  );
};
/** what lies about on the terrace, seen from straight above */
/** a small crab that takes the dropped ice cream for a hat. p = how far his feet have gone */
const Crab: React.FC<{t: number; x: number; y: number; p: number; hat?: boolean; happy?: number}> = ({t, x, y, p, hat, happy = 0}) => (
  <g data-crab="1" transform={`translate(${f1(x)} ${f1(y - Math.abs(Math.sin(p * 9)) * 5 - Math.abs(Math.sin(t * 7)) * 12 * happy)})`} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx={8} cy={24} rx={48} ry={13} fill="#5d4d7c" opacity={0.22} />
    {[-1, 1].map((d) => [0, 1, 2].map((i) => <path key={`${d}${i}`} d={`M${d * 24} ${2 + i * 8}q${d * 14} ${-6 + Math.sin(p * 9 + i * 2 + d) * 6} ${d * 24} ${10 + Math.sin(p * 9 + i * 2 + d) * 6}`} fill="none" stroke={LINE} strokeWidth={6} />))}
    {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 42} ${-16 - 12 * happy}) rotate(${d * (18 + Math.sin(t * 8) * 16 * happy)})`}><path d={`M${d * -14} 12L0 0`} stroke={LINE} strokeWidth={9} /><path d="M-13 -2C-16 -24 -6 -28 -3 -14C2 -30 16 -22 12 -2C8 8 -8 8 -13 -2Z" fill="#f26f5c" stroke={LINE} strokeWidth={4.4} /></g>)}
    <path d="M-34 4C-36 -20 36 -20 34 4C30 26 -30 26 -34 4Z" fill="#f26f5c" stroke={LINE} strokeWidth={4.6} /><path d="M-22 -4Q-14 -12 -4 -12" fill="none" stroke="#ffc4b5" strokeWidth={5} />
    {[-1, 1].map((d) => <g key={d}><path d={`M${d * 11} -12V-24`} stroke={LINE} strokeWidth={5} /><circle cx={d * 11} cy={-28} r={8.5} fill="#fff" stroke={LINE} strokeWidth={3.4} /><circle cx={d * 11 + 2} cy={-28} r={4} fill="#22130f" /></g>)}
    <path d="M-8 6Q0 14 8 6" fill="none" stroke={LINE} strokeWidth={3.6} />
    {hat && <Cone x={0} y={-58} s={0.72} up flavour={0} a={-6} />}
  </g>
);
/** steal = when the crab comes for the ice cream; 0 = he has had it for a while and is proud of it */
export const Things: React.FC<{t: number; steal?: number}> = ({t, steal}) => {
  const s = steal ?? 1e9, come = pr(t, s, s + 1.3, eio), go = pr(t, s + 2, s + 3.4, eio), got = steal === 0 || t > s + 1.55;
  return (
  <g strokeLinejoin="round">
    <g transform="translate(300 760)"><circle cx={16} cy={22} r={74} fill="#5d4d7c" opacity={0.22} /><circle r={74} fill="#fffaf0" stroke={LINE} strokeWidth={6} />{[0, 120, 240].map((g, i) => <path key={g} d="M0 0C-8 -34 -30 -58 -42 -61A74 74 0 0 1 26 -69C22 -44 14 -20 0 0Z" fill={['#f26f5c', '#48aeea', '#f7bd2b'][i]} stroke={LINE} strokeWidth={4} transform={`rotate(${g})`} />)}<circle r={11} fill="#fffaf0" stroke={LINE} strokeWidth={4} /><path d="M-48 -22Q-38 -44 -18 -52" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.7} /></g>
    {([[1545, 700, 14, '#1fa39a', 1], [1640, 850, -20, '#e4583f', 0.8]] as [number, number, number, string, number][]).map(([x, y, a, c, k]) => <g key={x} transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`}><rect x={-58} y={-28} width={148} height={102} rx={16} fill="#5d4d7c" opacity={0.22} /><path d="M-24 -50v-20h48v20" fill="none" stroke={LINE} strokeWidth={11} /><rect x={-74} y={-50} width={148} height={100} rx={14} fill={c} stroke={LINE} strokeWidth={6} /><path d="M-42 -50v100M42 -50v100" stroke={CREAM} strokeWidth={10} /><rect x={-14} y={-8} width={28} height={18} rx={5} fill="url(#brass)" stroke={LINE} strokeWidth={4} /></g>)}
    <g transform="translate(395 930)"><ellipse cx={-6} cy={26} rx={64} ry={26} fill="#ffb9c6" stroke={LINE} strokeWidth={4} />{!got && <Cone x={0} y={0} s={1.1} a={-112} flavour={0} />}</g>
    {steal === 0 ? <Crab t={t} x={425 + sn(t, 1.6) * 20} y={968} p={sn(t, 1.6) * 3} hat happy={1} /> : t > s && go < 1 && <Crab t={t} x={mix(-80, 385, come) - 520 * go} y={912} p={come * 6 + go * 7} hat={got} happy={bump(t, s + 1.5, s + 2.1)} />}
  </g>
  );
};
/** the soft shadow a hovering carpet throws on the terrace */
export const Under: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.24}) => <ellipse cx={x} cy={y} rx={w} ry={w * 0.1} fill="#6b5a86" opacity={o} />;
/** empty dotted places where patches are still missing */
export const Slots: React.FC<{t: number; m: M; at: [number, number][]; c?: string; pulse?: number; o?: number}> = ({t, m, at: A, c = '#7d50c4', pulse = 0, o = 1}) => (
  <g opacity={o}>{A.map(([u, v], i) => <g key={i}><path d={box(m, {c: u, r: v}, 0.44)} fill="#ffffff" opacity={0.42 + 0.3 * pulse * Math.max(0, sn(t, 0.8, i * 0.08))} /><path d={box(m, {c: u, r: v}, 0.44)} fill="none" stroke={c} strokeWidth={6} strokeDasharray="15 11" strokeDashoffset={-t * 26} strokeLinecap="round" /></g>)}</g>
);
/** little threads and stars where two patches click together */
export const Click: React.FC<{t: number; a: number; x: number; y: number; s?: number; n?: number}> = ({t, a, x, y, s = 1, n = 12}) => {
  const d = t - a;
  if (d < 0 || d > 0.55) return null;
  return <g transform={`translate(${x} ${y})`} strokeLinecap="round">{[...Array(n)].map((_, i) => { const g = (i / n) * 6.283 + 0.2, q = eo(d / 0.55), r1 = (30 + 90 * q) * s, r0 = (22 + 60 * q * q) * s; return <g key={i} opacity={1 - q * q}><path d={`M${Math.cos(g) * r0} ${Math.sin(g) * r0}L${Math.cos(g) * r1} ${Math.sin(g) * r1}`} stroke={LINE} strokeWidth={11 * s} /><path d={`M${Math.cos(g) * r0} ${Math.sin(g) * r0}L${Math.cos(g) * r1} ${Math.sin(g) * r1}`} stroke={i % 2 ? '#ffd23a' : '#ffffff'} strokeWidth={6 * s} /></g>; })}</g>;
};
/** two or three thin lines of speed */
export const Speed: React.FC<{t: number; o?: number; up?: boolean; n?: number}> = ({t, o = 0.7, up, n = 14}) => (
  <g stroke="#ffffff" strokeLinecap="round" opacity={o}>{[...Array(n)].map((_, i) => { const p = (t * (1.6 + rnd(i)) + rnd(i * 3)) % 1, L = 120 + rnd(i * 7) * 220; return up ? <path key={i} d={`M${rnd(i * 5) * 1920} ${-400 + p * 1700}v${L}`} strokeWidth={5 + rnd(i) * 6} /> : <path key={i} d={`M${2100 - p * 2500} ${rnd(i * 5) * 1000 + 40}h${L}`} strokeWidth={5 + rnd(i) * 6} />; })}</g>
);
export {eo, ei, eio};
