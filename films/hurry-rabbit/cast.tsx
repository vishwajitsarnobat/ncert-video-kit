// The cast of this film. Leela, Grandfather and the four places are painted (pictures.json); Jaldi the rabbit, the snail and
// the Sun are drawn here in code, so that they look the same in every scene and can act.
import React from 'react';
import {PaintedFace, type Head} from './faces';
import {Glow, Pic, back, cl, eio, hOf, kf, mix, pr, rnd, sc, sn, type Mood, type P, type View} from '@kit';

export const INK = '#46302c';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
/** 0 -> 1 -> 0 between two moments */
export const bump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));
/** a wobble that starts at a and dies away */
export const ring = (t: number, a: number, f = 5, d = 4) => (t < a ? 0 : Math.sin((t - a) * f * Math.PI * 2) * Math.exp(-(t - a) * d));

/* ==== people: MEASURED on the painted pictures at full size (see Head in faces.tsx) ==== */
const G = {skin: '#d08a5e', build: 'child' as const};
export const HEADS: Record<string, Head> = {
  no: {x: 340, y: 214, r: 99, nose: 49, lips: 82, turn: 29, ...G},
  brush: {x: 258, y: 214, r: 99, nose: 49, lips: 82, turn: 29, ...G},
  down: {x: 413, y: 233, r: 100, nose: 49, lips: 83, turn: 28, tilt: 9, ...G},
  ohno: {x: 344, y: 216, r: 108, nose: 50, lips: 84, ...G},
  wonder: {x: 487, y: 212, r: 99, nose: 48, lips: 78, turn: -29, tilt: 1, ...G},
  plate: {x: 316, y: 215, r: 108, nose: 50, lips: 84, ...G},
  cheer: {x: 464, y: 214, r: 108, nose: 50, lips: 84, tilt: -4, ...G},
  hang: {x: 197, y: 150, r: 88, nose: 50, lips: 103, turn: 29, skin: '#c98658', build: 'grandfather'},
  granlaugh: {x: 306, y: 154, r: 88, nose: 50, lips: 106, turn: -29, skin: '#c98658', build: 'grandfather'},
};
export type Who = 'no' | 'brush' | 'down' | 'ohno' | 'wonder' | 'plate' | 'cheer' | 'hang' | 'granlaugh';
/** x,y = between the feet; k = size (1 = the picture's own pixels). Nobody travels: they lean (degrees, feet stay down) and dip (knees give) */
/** Grandfather's gardening things: round glasses, a big curly moustache and a wide straw hat. Drawn on his head, in the pixels of his picture,
 *  looking left; for a head that looks right all of it is mirrored. (The apron and the grey hair are in the picture itself.) */
const GrandpaHead: React.FC<{head: Head}> = ({head}) => {
  const d = (head.turn || 0) > 0 ? -1 : 1, k = head.r / 100, back = d < 0 ? 1.09 : 1, o = '#6b4420', gl = '#4a3230';
  const BRIM = 'M-168 -62C-150 -84 -70 -96 28 -92C130 -90 232 -76 254 -48C262 -34 240 -30 214 -32C150 -40 96 -44 30 -46C-40 -48 -96 -42 -138 -32C-170 -26 -184 -42 -168 -62Z';
  const CROWN = 'M-122 -74C-120 -132 -98 -186 -44 -204C-14 -214 0 -200 22 -202C52 -214 92 -206 116 -180C142 -150 152 -112 152 -72C100 -58 -70 -58 -122 -74Z';
  return (
    <g transform={`translate(${head.x} ${head.y}) scale(${k * d} ${k})`} strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <linearGradient id="gStraw" x1="0" x2="1" y1="0" y2=".5"><stop offset="0" stopColor="#ffe9a6" /><stop offset=".5" stopColor="#efc868" /><stop offset="1" stopColor="#c9943c" /></linearGradient>
        <linearGradient id="gTash" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#b3aca8" /><stop offset="1" stopColor="#827a78" /></linearGradient>
        <clipPath id="gCrown"><path d={CROWN} /></clipPath><clipPath id="gBrim"><path d={BRIM} /></clipPath>
      </defs>
      {/* glasses: the far glass is narrower, one arm runs back to the ear */}
      <g fill="none" stroke={gl}>
        <path d="M32 0C56 -2 80 4 98 12" strokeWidth={6} />
        <ellipse cx={0} cy={3} rx={32} ry={29} fill="#ffffff" fillOpacity={0.14} strokeWidth={5.5} />
        <ellipse cx={-83} cy={3} rx={18} ry={28} fill="#ffffff" fillOpacity={0.14} strokeWidth={5.5} />
        <path d="M-32 -2C-42 -10 -56 -10 -65 -2" strokeWidth={5.5} />
        <path d="M-20 -8C-17 -15 -12 -19 -5 -20M-94 -8C-92 -14 -90 -17 -86 -18" stroke="#fff" strokeWidth={3.4} opacity={0.75} />
      </g>
      {/* the moustache, parted under the nose, curling up at both ends */}
      <g fill="url(#gTash)" stroke="#55494a" strokeWidth={4.2}>
        <path d="M-54 70C-34 60 -10 72 8 88C24 100 44 98 48 84C50 72 36 68 32 78C22 66 40 52 56 62C76 76 62 108 34 114C0 120 -36 112 -54 94Z" />
        <path d="M-54 70C-66 62 -80 72 -90 86C-98 96 -110 94 -110 82C-110 74 -101 72 -98 80C-90 70 -102 56 -114 64C-128 76 -120 104 -100 110C-80 114 -62 108 -54 94Z" />
        <path d="M-40 78C-18 78 0 96 22 104M-46 88C-26 92 -8 102 10 107M-64 78C-76 82 -84 94 -96 100" fill="none" stroke="#e0dbd7" strokeWidth={2.8} opacity={0.75} />
      </g>
      {/* the hat */}
      <g transform={`translate(0 -9) scale(${back} 1)`}>
       <g transform="translate(30 0) scale(1.14 1) translate(-30 0)">
        <path d={BRIM} fill="url(#gStraw)" stroke={o} strokeWidth={5} />
        <g clipPath="url(#gBrim)" fill="none">
          <path d="M-190 -34C-120 -56 140 -58 270 -30V-10H-190Z" fill="#9c6a2a" opacity={0.4} />
          <path d="M-168 -52C-90 -76 150 -78 246 -46M-160 -64C-90 -88 140 -88 232 -62M-150 -40C-80 -58 140 -60 238 -38" stroke="#b07d31" strokeWidth={2.6} opacity={0.65} />
          <path d={Array.from({length: 27}, (_, i) => `M${-164 + i * 16} ${-90 + Math.abs(i - 13) * 1.4}l${(i - 13) * 0.9} 44`).join('')} stroke="#b07d31" strokeWidth={2} opacity={0.34} />
          <path d="M-154 -62C-90 -82 0 -86 60 -84" stroke="#fff6cf" strokeWidth={4} opacity={0.7} />
        </g>
       </g>
        <path d={CROWN} fill="url(#gStraw)" stroke={o} strokeWidth={5} />
        <g clipPath="url(#gCrown)" fill="none">
          <path d="M96 -220C120 -160 124 -110 118 -50H170V-220Z" fill="#a06c2a" opacity={0.34} />
          <path d="M-20 -206C-4 -184 20 -180 40 -204" stroke="#a06c2a" strokeWidth={9} opacity={0.35} />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M-130 ${-116 - i * 22}C-70 ${-104 - i * 22} 100 ${-104 - i * 22} 160 ${-116 - i * 22}`} stroke="#b07d31" strokeWidth={2.6} opacity={0.55} />)}
          <path d={Array.from({length: 17}, (_, i) => `M${-112 + i * 16} -96Q${-104 + i * 14.6} -150 ${-86 + i * 12.6} -208`).join('')} stroke="#b07d31" strokeWidth={2} opacity={0.32} />
          <path d="M-98 -122C-92 -154 -76 -176 -52 -186" stroke="#fff6cf" strokeWidth={6} opacity={0.75} />
          <path d="M-130 -104C-70 -90 100 -90 160 -104V-56H-130Z" fill="#c8553a" stroke={o} strokeWidth={4.5} />
          <path d="M-114 -92C-60 -80 60 -80 108 -88" stroke="#f0916f" strokeWidth={4} opacity={0.7} />
          <path d="M112 -110H170V-50H112Z" fill="#6d2417" opacity={0.3} />
        </g>
        <path d={CROWN} fill="none" stroke={o} strokeWidth={5} />
      </g>
    </g>
  );
};
export const Kid: React.FC<{t: number; id: Who; x: number; y: number; k: number; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; lean?: number; dip?: number; seed?: number}> = ({t, id, x, y, k, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0, lean = 0, dip = 0, seed = 0.5}) => {
  const W = 1 / sc(id, 1), H = hOf(id, W);
  return (
    <g transform={`translate(${x} ${y}) skewX(${-lean}) scale(${k * (1 + dip * 0.3)} ${k * (1 - dip) * (1 + sn(t, 2.8, seed) * 0.003)}) translate(${-W / 2} ${-H})`}>
      <Pic id={id} x={0} y={0} w={W} />
      <PaintedFace t={t} head={HEADS[id]} mood={mood} was={was} p={pr(t, since, since + 0.22, eio)} lx={lx} ly={ly} seed={seed} />
      {HEADS[id].build === 'grandfather' && <GrandpaHead head={HEADS[id]} />}
    </g>
  );
};
/** where a pixel of a person's picture lands */
export const at = (id: Who, x: number, y: number, k: number, px: number, py: number, lean = 0): P => {
  const W = 1 / sc(id, 1), up = (hOf(id, W) - py) * k;
  return [x + (px - W / 2) * k + up * Math.tan((lean * Math.PI) / 180), y - up];
};

/* ==== colours: one <Paint/> in every scene ==== */
const R2: React.FC<{id: string; c: string[]}> = ({id, c}) => (
  <radialGradient id={id} cx=".36" cy=".26" r=".9">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</radialGradient>
);
const V2: React.FC<{id: string; c: string[]; h?: boolean}> = ({id, c, h}) => (
  <linearGradient id={id} x1="0" x2={h ? 1 : 0} y1="0" y2={h ? 0 : 1}>{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</linearGradient>
);
export const Paint: React.FC = () => (
  <defs>
    <R2 id="fur" c={['#ffffff', '#fbf8f6', '#ccd1e6']} />
    <R2 id="furD" c={['#eef0fa', '#d9dded', '#b9c0dc']} />
    <V2 id="earIn" c={['#ffd3d3', '#f59aa6']} />
    <linearGradient id="wet" gradientUnits="userSpaceOnUse" x1="0" y1="-40" x2="0" y2="40"><stop offset="0" stopColor="#ff9a45" /><stop offset="0.45" stopColor="#f06a14" /><stop offset="1" stopColor="#d9530c" /></linearGradient>
    <R2 id="orange" c={['#ffbe6b', '#fb8c2c', '#d9601a']} />
    <R2 id="pink" c={['#ffc4d6', '#ee4f86', '#b82a63']} />
    <V2 id="leaf" c={['#a9dc5c', '#4f9e3b']} />
    <V2 id="leafD" c={['#6fb548', '#34803a']} />
    <V2 id="wood" c={['#edbf83', '#d59a59', '#b9793c']} />
    <V2 id="woodD" c={['#c98a4b', '#9c632f']} />
    <V2 id="brass" c={['#fff0b0', '#eab84a', '#a86c1c']} />
    <V2 id="steel" c={['#ffffff', '#cfdfeb', '#8ba8bc']} />
    <V2 id="tub" c={['#ffffff', '#e3f1f8', '#a9cbe0']} />
    <R2 id="foam" c={['#ffffff', '#f5fbff', '#c3dff0']} />
    <V2 id="soil" c={['#8a5c3a', '#5f3b25']} />
    <V2 id="pot" c={['#e58b58', '#b9562f']} />
    <R2 id="sun" c={['#fff6bd', '#ffd84a', '#f7a823']} />
    <R2 id="shell" c={['#ffd9a0', '#f08e63', '#c25a48']} />
    <R2 id="snail" c={['#fff0c4', '#e9c987', '#c29a5c']} />
    <R2 id="mango" c={['#fff0c0', '#e3c07a', '#a97d3c']} />
  </defs>
);

/* ==== a painted place with the action pinned to it ==== */
const pin = (v: View) => {
  const z = Math.max(1.02, v.z);
  return {z, cx: 960 + cl(v.cx - 960, -(1050 - 960 / z), 1050 - 960 / z), cy: 540 + cl(v.cy - 540, -(588 - 540 / z), 588 - 540 / z)};
};
export const spot = (v: View, x: number, y: number): P => {
  const f = pin(v);
  return [960 + (x - f.cx) * f.z, 540 + (y - f.cy) * f.z];
};
export const Set: React.FC<{id: string; v: View; blur?: number; children?: any; tint?: string; to?: number}> = ({id, v, blur = 0, children, tint, to = 0}) => {
  const f = pin(v);
  return (
    <g transform={`translate(960 540) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>
      {blur < 1 && <Pic id={id} x={-96} y={-54} w={2112} />}
      {blur > 0 && <Pic id={id + '_blur'} x={-96} y={-54} w={2112} op={blur} />}
      {tint && to > 0 && <rect x={-96} y={-54} width={2112} height={1188} fill={tint} opacity={to} />}
      {children}
    </g>
  );
};
/** the garden bed again, in front of somebody who stands behind it. y = the back edge of the soil: inside 834, bed 850 */
export const BedFront: React.FC<{id: 'inside' | 'bed'}> = ({id}) => {
  const c = React.useId().replace(/\W/g, '');
  const d = id === 'inside'
    ? 'M-96 860L110 836L300 832L430 836L560 830L700 834L900 838L1100 834L1240 830L1400 838L1600 832L1790 834L2016 868V1140H-96Z'
    : 'M-96 848L370 838L470 846L560 852L660 846L800 850L960 850L1060 838L1200 846L1320 852L1400 844L1600 846L2016 850V1140H-96Z';
  return (
    <g>
      <clipPath id={c}><path d={d} /></clipPath>
      <g clipPath={`url(#${c})`}><Pic id={id} x={-96} y={-54} w={2112} /></g>
    </g>
  );
};
/** the painted lettuces at the edges of "bed", in front of somebody who fell into them */
export const LettuceFront: React.FC<{side: 'l' | 'r'}> = ({side}) => {
  const c = React.useId().replace(/\W/g, '');
  const d = side === 'r'
    ? 'M1530 742L1590 740L1612 690L1650 686L1700 672L1742 720L1790 728L1880 735L1905 640L2016 640V1100H1790L1780 1000L1800 950L1700 950L1635 945L1650 905L1700 890L1650 860L1570 868L1530 860L1555 838L1590 800L1540 770Z'
    : 'M-96 640L20 640L60 700L120 735L170 730L200 680L260 690L310 680L352 725L345 770L400 795L380 815L330 815L310 862L262 872L272 905L230 925L140 945L95 960L118 1010L100 1050L-96 1060Z';
  return (
    <g>
      <clipPath id={c}><path d={d} /></clipPath>
      <g clipPath={`url(#${c})`}><Pic id="bed" x={-96} y={-54} w={2112} /></g>
    </g>
  );
};
/** a round window that opens on the next shot */
export const Iris: React.FC<{x: number; y: number; p: number; c?: string; children: any}> = ({x, y, p, c = '#ffffff', children}) => {
  const id = React.useId().replace(/\W/g, '');
  if (p <= 0) return null;
  if (p >= 1) return <g>{children}</g>;
  return (
    <g>
      <circle cx={x} cy={y} r={Math.min(2200, p * 2150 + 60)} fill={c} />
      <clipPath id={id}><circle cx={x} cy={y} r={p * 2150} /></clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
    </g>
  );
};
export const Shade: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.24}) => <ellipse cx={x} cy={y} rx={w} ry={w * 0.16} fill="#2f2030" opacity={o} />;

/* ==== Jaldi ==== */
export type Feel = 'calm' | 'happy' | 'huge' | 'shock' | 'sly' | 'guilty' | 'sleep' | 'strain' | 'dizzy' | 'faint' | 'bliss' | 'sad' | 'flat';
type EyeSet = {w: number; h: number; p: number; b: number; by: number; m: 'smile' | 'grin' | 'o' | 'wob' | 'flat' | 'grit' | 'frown'; shut?: 'down' | 'up' | 'x' | 'spiral' | 'squeeze'};
const FEEL: Record<Feel, EyeSet> = {
  calm: {w: 21, h: 27, p: 15, b: 0, by: 0, m: 'smile'},
  happy: {w: 22, h: 29, p: 17, b: -8, by: -5, m: 'grin'},
  huge: {w: 30, h: 37, p: 25, b: -14, by: -4, m: 'smile'},
  shock: {w: 28, h: 38, p: 8, b: -10, by: -12, m: 'o'},
  sly: {w: 22, h: 17, p: 13, b: 12, by: 6, m: 'smile'},
  guilty: {w: 23, h: 29, p: 11, b: -20, by: -5, m: 'wob'},
  sad: {w: 22, h: 26, p: 16, b: -20, by: 0, m: 'frown'},
  flat: {w: 22, h: 13, p: 11, b: 0, by: 8, m: 'flat'},
  sleep: {w: 21, h: 2, p: 0, b: 0, by: 2, m: 'smile', shut: 'down'},
  bliss: {w: 21, h: 2, p: 0, b: -8, by: -6, m: 'grin', shut: 'up'},
  strain: {w: 21, h: 2, p: 0, b: 18, by: 4, m: 'grit', shut: 'squeeze'},
  dizzy: {w: 26, h: 30, p: 0, b: 0, by: -4, m: 'wob', shut: 'spiral'},
  faint: {w: 21, h: 2, p: 0, b: 0, by: 0, m: 'o', shut: 'x'},
};
const ear = (len: number, w: number, bend: number, inner = false) => {
  // the middle line turns a little more with every step, so an ear can droop, fold or stream
  const N = 12, L: P[] = [], Q: P[] = [];
  let x = 0, y = 0, g = 0;
  for (let i = 0; i <= N; i++) {
    const u = i / N, q = Math.sin((0.17 + u * 0.75) * Math.PI) ** 0.62 * w * (inner ? 0.52 : 1), c = Math.cos(g), s = Math.sin(g);
    L.push([x - q * c, y - q * s]);
    Q.push([x + q * c, y + q * s]);
    g += ((bend * Math.PI) / 180 / N) * (0.5 + u);
    x += (Math.sin(g) * len) / N;
    y -= (Math.cos(g) * len) / N;
  }
  const f = (p: P) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
  const a = [...L, ...Q.reverse()];
  return 'M' + a.map((p, i) => { const n = a[(i + 1) % a.length]; return `${i ? 'Q' : ''}${f(p)}${i ? ' ' + f([(p[0] + n[0]) / 2, (p[1] + n[1]) / 2]) : ''}`; }).join('') + 'Z';
};
const Ear: React.FC<{x: number; y: number; r: number; bend: number; len?: number; w?: number; back?: boolean}> = ({x, y, r, bend, len = 175, w = 27, back: bk}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} strokeLinejoin="round">
    <path d={ear(len, w, bend)} fill="url(#fur)" stroke={INK} strokeWidth={7} />
    {!bk && <g transform={`translate(0 -14)`}><path d={ear(len * 0.8, w, bend * 0.85, true)} fill="url(#earIn)" /></g>}
  </g>
);
const JEye: React.FC<{t: number; f: EyeSet; d: number; lx: number; ly: number; shut: number}> = ({t, f, d, lx, ly, shut}) => {
  const id = React.useId().replace(/\W/g, '');
  const st = {fill: 'none', stroke: INK, strokeWidth: 7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  if (f.shut === 'x') return <path d="M-14 -13L14 13M14 -13L-14 13" {...st} />;
  if (f.shut === 'up') return <path d="M-19 7Q0 -20 19 7" {...st} />;
  if (f.shut === 'down') return <path d="M-19 0Q0 15 19 0" {...st} />;
  if (f.shut === 'squeeze') return <path d={`M${-15 * d} -13L${14 * d} 1L${-15 * d} 14`} {...st} transform="scale(-1 1)" />;
  if (f.shut === 'spiral')
    return (
      <g>
        <ellipse rx={f.w} ry={f.h} fill="#fff" stroke={INK} strokeWidth={5.5} />
        <path transform={`rotate(${t * 620 * d})`} d="M0 0C4 -5 9 0 6 6C0 13 -11 8 -11 -1C-11 -13 5 -17 13 -9C19 -2 18 7 14 13" {...st} strokeWidth={4.5} />
      </g>
    );
  const h = f.h * (1 - shut * 0.93), far = Math.max(1, Math.hypot(lx, ly)), gx = (lx / far) * Math.max(0, f.w - f.p * 0.98 - 1), gy = (ly / far) * Math.max(0, f.h - f.p * 1.05 - 1);
  return shut > 0.85 ? (
    <path d="M-19 2Q0 13 19 2" {...st} strokeWidth={6} />
  ) : (
    <g>
      <clipPath id={id}><ellipse rx={f.w} ry={h} /></clipPath>
      <ellipse rx={f.w} ry={h} fill="#ffffff" />
      <g clipPath={`url(#${id})`}>
        <ellipse cx={gx} cy={gy} rx={f.p} ry={f.p * 1.12} fill="#33211f" />
        <circle cx={gx - f.p * 0.32} cy={gy - f.p * 0.42} r={f.p * 0.34} fill="#fff" />
        <circle cx={gx + f.p * 0.35} cy={gy + f.p * 0.45} r={f.p * 0.17} fill="#fff" opacity={0.8} />
      </g>
      <ellipse rx={f.w} ry={h} fill="none" stroke={INK} strokeWidth={5.5} />
    </g>
  );
};
/** Jaldi's face, centred on his head. turn = -1..1, chew = 0..1 */
export const JFace: React.FC<{t: number; feel: Feel; lx?: number; ly?: number; turn?: number; talk?: number; chew?: boolean; full?: number; seed?: number; press?: number}> = ({t, feel, lx = 0, ly = 0, turn = 0, talk = 0, chew, full = 0, seed = 0, press = 0}) => {
  const f = FEEL[feel], c = (t + seed * 1.37) % 2.9, bl = c < 0.15 ? Math.sin((c / 0.15) * Math.PI) : 0, X = turn * 24;
  const j = chew ? Math.abs(Math.sin(t * 19)) : 0, st = {fill: 'none', stroke: INK, strokeWidth: 5.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  const open = Math.max(talk, f.m === 'grin' ? 0.8 : f.m === 'o' ? 1 : 0) * (chew ? 0 : 1);
  return (
    <g transform={`translate(${X} 0)`}>
      {[-1, 1].map((d) => (
        <g key={d}>
          <ellipse cx={d * (62 + full * 10)} cy={24} rx={17 + full * 14} ry={12 + full * 14} fill="#ff9a9a" opacity={0.42} />
          <path d={`M${d * 54} 14L${d * (102 - d * X * 0.3)} ${4 + sn(t, 1.1, d * 0.2) * 3}M${d * 54} 24L${d * (104 - d * X * 0.3)} ${28 + sn(t, 1.3, d * 0.3) * 3}`} stroke={INK} strokeWidth={3} strokeLinecap="round" opacity={0.55} />
          <g transform={`translate(${d * (38 + (f.w - 21) * 0.5) * (1 - Math.max(0, turn * d) * 0.16)} -14)`}>
            <g transform={`scale(${1 - Math.max(0, turn * d) * 0.14} 1)`}><JEye t={t} f={f} d={d} lx={lx} ly={ly} shut={f.shut ? 0 : bl} /></g>
            <path d={`M${-15} 0Q0 -9 15 0`} transform={`translate(${-d * (6 + Math.max(0, turn * d) * 12)} ${-f.h - 13 + f.by}) rotate(${f.b * d})`} {...st} strokeWidth={7} />
          </g>
        </g>
      ))}
      {/* cheeks full of food */}
      {full > 0 && [-1, 1].map((d) => <ellipse key={d} cx={d * 52} cy={34 + (d > 0 ? j : 1 - j) * 5} rx={30 * full} ry={25 * full} fill="#fff" stroke={INK} strokeWidth={5} />)}
      {/* the open mouth hangs under the muzzle */}
      {open > 0.05 && (
        <g transform={`translate(0 ${36 + (f.m === 'o' ? 4 : 0)})`}>
          <path d={f.m === 'o' && !talk ? 'M-15 4C-15 -10 15 -10 15 4C15 34 -15 34 -15 4Z' : `M-27 0Q0 8 27 0C27 ${46 * open} -27 ${46 * open} -27 0Z`} fill="#7a2434" stroke={INK} strokeWidth={5.5} strokeLinejoin="round" />
          <ellipse cy={f.m === 'o' && !talk ? 20 : 27 * open} rx={13 * open} ry={7 * open} fill="#ff8b8b" />
        </g>
      )}
      <g transform={`translate(0 ${j * 4}) scale(${1 + press * 0.25} ${1 - press * 0.2})`}>
        {(f.m === 'smile' || f.m === 'grin' || open > 0) && <path d="M-11 32V52Q-11 56 -6 56H6Q11 56 11 52V32Z" fill="#fffdf2" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />}
        {(f.m === 'smile' || f.m === 'grin' || open > 0) && <path d="M0 36V55" stroke={INK} strokeWidth={3.2} />}
        {f.m === 'grit' && <g><rect x={-27} y={32} width={54} height={21} rx={9} fill="#fffdf2" stroke={INK} strokeWidth={5} /><path d="M-13 33V52M0 33V52M13 33V52M-26 42H26" stroke={INK} strokeWidth={3} /></g>}
        <ellipse cx={-17} cy={25} rx={23} ry={15} fill="#ffffff" /><ellipse cx={17} cy={25} rx={23} ry={15} fill="#ffffff" />
        {f.m !== 'grit' && f.m !== 'wob' && f.m !== 'flat' && f.m !== 'frown' && <path d="M-34 24Q-26 42 0 32Q26 42 34 24M0 32V16" {...st} />}
        {f.m === 'wob' && <path d={`M-28 38Q-20 ${28 + sn(t, 0.3) * 2} -12 37T4 37T20 36L28 34M0 28V16`} {...st} />}
        {f.m === 'flat' && <path d="M-24 37H24M0 34V16" {...st} />}
        {f.m === 'frown' && <path d="M-26 46Q0 26 26 46M0 32V16" {...st} />}
        <path d="M-14 4Q0 -4 14 4Q12 18 0 20Q-12 18 -14 4Z" fill="#f77f93" stroke={INK} strokeWidth={5} strokeLinejoin="round" transform={press ? `translate(0 8) scale(${1 + press * 0.7} ${1 + press * 0.15}) translate(0 -8)` : undefined} />
        <ellipse cx={-4} cy={6} rx={5} ry={2.6} fill="#fff" opacity={0.7} />
      </g>
    </g>
  );
};
const HEAD = 'M0 -80C46 -82 82 -52 88 -8C94 34 62 66 0 68C-62 66 -94 34 -88 -8C-82 -52 -46 -82 0 -80Z';
const body = (f: number) => `M0 -196C${40 + f * 14} -196 ${62 + f * 34} -150 ${74 + f * 52} -92C${84 + f * 56} -34 ${54 + f * 30} -8 0 -8C${-54 - f * 30} -8 ${-84 - f * 56} -34 ${-74 - f * 52} -92C${-62 - f * 34} -150 ${-40 - f * 14} -196 0 -196Z`;
const Arm: React.FC<{d: number; to: P; from?: P; low?: number}> = ({d, to, from = [d * 52, -148], low = 1}) => {
  const [a, b] = from, [x, y] = to, L = Math.hypot(x - a, y - b), out = Math.max(0, 74 - L * 0.5) * low, mx = (a + x) / 2 + d * out * 0.8, my = (b + y) / 2 + out * 0.6, q = `M${a} ${b}Q${mx} ${my} ${x} ${y}`;
  return (
    <g strokeLinecap="round" fill="none">
      <path d={q} stroke={INK} strokeWidth={37} /><circle cx={x} cy={y} r={22} fill={INK} />
      <path d={q} stroke="#f3f1f5" strokeWidth={25} /><circle cx={x} cy={y} r={16.5} fill="#ffffff" />
      <path d={`M${x - 6} ${y + 5}v7M${x + 5} ${y + 5}v7`} stroke={INK} strokeWidth={2.8} opacity={0.6} />
    </g>
  );
};
export type JaldiProps = {
  t: number; x: number; y: number; s?: number; a?: number; flip?: boolean; view?: 'front' | 'back';
  /** squash: over 0 flat and wide, under 0 tall and thin */ sq?: number;
  feel?: Feel; lx?: number; ly?: number; turn?: number; talk?: number; chew?: boolean; full?: number; press?: number;
  /** ears: degrees outwards, and how far they fold */ ears?: P; bend?: P;
  /** where the paws are, in his own drawing: feet at 0,0, shoulders at -148, chin at -170 */ L?: P; R?: P; armsBack?: boolean;
  head?: [number, number, number]; fat?: number; legs?: boolean; feet?: P; bib?: number; mid?: React.ReactNode; over?: React.ReactNode; hat?: React.ReactNode; print?: React.ReactNode; /** the back view, looking at us over his shoulder */ peek?: boolean; seed?: number; shade?: number;
};
/** x,y = the ground between his feet. He is 310 tall without his ears, 480 with them. */
export const Jaldi: React.FC<JaldiProps> = ({t, x, y, s = 1, a = 0, flip, view = 'front', sq = 0, feel = 'calm', lx = 0, ly = 0, turn = 0, talk = 0, chew, full = 0, press = 0, ears = [12, 12], bend = [10, 10], L = [-58, -78], R = [58, -78], armsBack, head = [0, 0, 0], fat = 0, legs = true, feet = [0, 0], bib = 0, mid, over, hat, print, peek, seed = 0, shade = 0.24}) => {
  const tw = ring((t + seed) % 3.7, 2.9, 4, 7) * 9, br = sn(t, 2.3, seed) * 0.012, bk = view === 'back';
  const arms = <g><Arm d={-1} to={L} from={[-(52 + fat * 18), -148]} /><Arm d={1} to={R} from={[52 + fat * 18, -148]} /></g>;
  const foot = (d: number) => (
    <g key={d} transform={`translate(${d * (42 + fat * 14)} ${-12 - (d < 0 ? feet[0] : feet[1])})`}>
      <ellipse rx={37} ry={19} fill="url(#fur)" stroke={INK} strokeWidth={6.5} />
      {bk ? <g fill="#f7a6ae"><ellipse cy={3} rx={15} ry={8} /></g> : <path d="M-9 4v10M7 4v10" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />}
    </g>
  );
  return (
    <g>
      {shade > 0 && <Shade x={x} y={y + 2} w={98 * s * (1 + fat * 0.4)} o={shade} />}
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -1 : 1) * s * (1 + sq * 0.55)} ${s * (1 - sq)})`}>
        {armsBack && !bk && arms}
        {bk && arms}
        {legs && !bk && [-1, 1].map(foot)}
        <g transform={`translate(0 0) scale(${1 - br} ${1 + br})`}>
          <path d={body(fat)} fill="url(#fur)" stroke={INK} strokeWidth={7} />
          {!bk && <ellipse cy={-78} rx={42 + fat * 44} ry={56} fill="#fff" opacity={0.85} />}
          {bk && <path d="M0 -92Q4 -50 0 -22" fill="none" stroke="#aab2cf" strokeWidth={5} strokeLinecap="round" opacity={0.7} />}
          {bk && print}
          {bk && <g transform="translate(0 -122)"><path d="M0 -26C14 -32 28 -20 26 -8C36 2 28 20 14 20C6 30 -10 28 -14 20C-30 18 -34 2 -26 -8C-28 -20 -14 -32 0 -26Z" fill="#fff" stroke={INK} strokeWidth={5.5} /><path d="M-12 -4q4 8 11 5M6 -12q8 4 6 12" stroke="#b9c0dc" strokeWidth={4} fill="none" strokeLinecap="round" /></g>}
        </g>
        {legs && bk && [-1, 1].map(foot)}
        <g transform={`translate(${head[0]} ${-232 + head[1]}) rotate(${head[2]} 0 60)`}>
          <Ear x={-34 + turn * 8} y={-62} r={-ears[0] + tw} bend={-bend[0] + sn(t, 3.1, seed) * 3} back={bk} />
          <Ear x={34 + turn * 8} y={-62} r={ears[1] - tw * 0.6} bend={bend[1] + sn(t, 3.4, seed) * 3} back={bk} />
          <path d={HEAD} fill="url(#fur)" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <path d="M-18 -78C-22 -96 -8 -102 -4 -88C0 -106 16 -104 13 -87C24 -98 34 -88 24 -77" fill="#fff" stroke={INK} strokeWidth={5.5} strokeLinejoin="round" />
          {(!bk || peek) && <JFace t={t} feel={feel} lx={lx} ly={ly} turn={turn} talk={talk} chew={chew} full={full} seed={seed} press={press} />}
          {hat}
        </g>
        {bib > 0 && !bk && (
          <g transform={`translate(${head[0] * 0.5} -168) scale(${bib})`} strokeLinejoin="round">
            <clipPath id="bibc"><path d="M-54 -4Q0 18 54 -4L6 84Q0 90 -6 84Z" /></clipPath>
            <path d="M-54 -4Q0 18 54 -4L6 84Q0 90 -6 84Z" fill="#fff" />
            <g clipPath="url(#bibc)" stroke="#ef5a48" strokeWidth={11} opacity={0.85}>{[-44, -22, 0, 22, 44].map((q) => <path key={q} d={`M${q} -10V92`} />)}{[8, 30, 52, 74].map((q) => <path key={q} d={`M-60 ${q}H60`} />)}</g>
            <path d="M-54 -4Q0 18 54 -4L6 84Q0 90 -6 84Z" fill="none" stroke={INK} strokeWidth={5.5} />
            <path d="M50 -8q26 -20 32 2q-12 12 -32 4q22 14 10 24q-16 0 -14 -22" fill="#fff" stroke={INK} strokeWidth={5} />
          </g>
        )}
        {mid}
        {!armsBack && !bk && arms}
        {over}
      </g>
    </g>
  );
};
/** Jaldi from the side, in a hurry: p = 0 gathered up .. 1 stretched out. x,y = the ground below him; he faces right. */
export const Dash: React.FC<{t: number; x: number; y: number; s?: number; a?: number; flip?: boolean; p?: number; feel?: Feel; sq?: number; lx?: number; shade?: number}> = ({t, x, y, s = 1, a = 0, flip, p = 0, feel = 'happy', sq = 0, lx = 0.5, shade = 0}) => {
  const f = FEEL[feel], leg = (hx: number, hy: number, ang: number, l: number, w: number) => (
    <g transform={`translate(${hx} ${hy}) rotate(${ang})`} strokeLinecap="round">
      <path d={`M0 0V${l}h${w}`} fill="none" stroke={INK} strokeWidth={34} strokeLinejoin="round" /><path d={`M0 0V${l}h${w}`} fill="none" stroke="#fbf9f8" strokeWidth={21} strokeLinejoin="round" />
    </g>
  );
  return (
    <g>
      {shade > 0 && <Shade x={x} y={y} w={105 * s} o={shade} />}
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -1 : 1) * s * (1 + sq * 0.5)} ${s * (1 - sq)})`}>
        <circle cx={-108 - p * 14} cy={-82} r={23} fill="#fff" stroke={INK} strokeWidth={6} />
        {leg(-46, -52, mix(8, 62, p), 40, 26)}{leg(48, -56, mix(4, -60, p), 42, 14)}
        <path d={`M${-104 - p * 12} -84C${-104 - p * 12} -134 -44 ${-140 + p * 14} 10 ${-134 + p * 10}C70 -128 96 -104 88 -74C80 -44 30 -38 -30 -36C-80 -34 ${-104 - p * 12} -48 ${-104 - p * 12} -84Z`} fill="url(#fur)" stroke={INK} strokeWidth={7} />
        {leg(-62, -56, mix(4, 78, p), 42, 34)}
        <path d="M-92 -72C-92 -110 -40 -116 -24 -84C-18 -58 -36 -40 -62 -40C-80 -42 -92 -54 -92 -72Z" fill="url(#fur)" stroke={INK} strokeWidth={5} />
        {leg(58, -58, mix(10, -74, p), 42, 14)}
        <g transform={`translate(92 -150) rotate(${mix(4, -6, p)})`}>
          <g transform="translate(-22 -48)"><Ear x={0} y={0} r={mix(-24, -74, p)} bend={mix(-10, -26, p)} len={150} w={22} /></g>
          <path d="M-54 -8C-54 -48 -18 -62 14 -58C48 -54 70 -26 76 0C82 24 50 46 10 46C-30 46 -54 26 -54 -8Z" fill="url(#fur)" stroke={INK} strokeWidth={7} />
          <g transform="translate(2 -46)"><Ear x={0} y={0} r={mix(-10, -64, p)} bend={mix(-8, -22, p)} len={158} w={23} /></g>
          <ellipse cx={18} cy={22} rx={15} ry={10} fill="#ff9a9a" opacity={0.45} />
          <g transform="translate(28 -14) scale(.82)"><JEye t={t} f={f} d={1} lx={lx} ly={0} shut={0} /></g>
          <path d="M66 -10Q82 -12 82 0Q78 10 66 8Z" fill="#f77f93" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M54 22V36Q60 40 66 34V20Z" fill="#fffdf2" stroke={INK} strokeWidth={4} /><path d="M70 10Q66 26 44 24" fill="none" stroke={INK} strokeWidth={5.5} strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
};

/* ==== the snail: never in a hurry, and always there first ==== */
export const Snail: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; lx?: number; ly?: number; feel?: 'calm' | 'shock' | 'sleep' | 'happy'; hide?: number; bib?: boolean; cap?: boolean; a?: number}> = ({t, x, y, s = 1, flip, lx = 0.4, ly = 0, feel = 'calm', hide = 0, bib, cap, a = 0}) => {
  const w = sn(t, 1.6) * 4, st = 1 - hide, bl = t % 4.3 < 0.16 || feel === 'sleep';
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={0} cy={0} rx={62} ry={8} fill="#2f2030" opacity={0.22} />
      <path d={`M${-66 - w} 0C-50 -14 -30 -18 0 -18C20 -18 ${26 * st + 10} -30 ${30 * st + 8} ${-46 * st - 12}C${36 * st + 8} ${-66 * st - 6} ${70 * st} ${-64 * st - 6} ${70 * st + 4} ${-40 * st - 6}C${72 * st + 4} -16 ${66 * st + 6} -2 ${52 * st + 6} 0Z`} fill="url(#snail)" stroke={INK} strokeWidth={5} />
      {st > 0.4 && (
        <g>
          {[[40, -52, -8], [58, -50, 10]].map(([q, r, g], i) => {
            const X = q + g + sn(t, 2.1, i * 0.2) * 3, Y = r - 40 * st - (feel === 'shock' ? 14 : 0);
            return (
              <g key={i}>
                <path d={`M${q} ${r}L${X} ${Y}`} stroke={INK} strokeWidth={11} /><path d={`M${q} ${r}L${X} ${Y}`} stroke="#e9c987" strokeWidth={5} />
                <circle cx={X} cy={Y} r={feel === 'shock' ? 15 : 12} fill={bl ? '#e9c987' : '#fff'} stroke={INK} strokeWidth={4} />
                {bl ? <path d={`M${X - 7} ${Y + 1}q7 5 14 0`} fill="none" stroke={INK} strokeWidth={3} /> : <circle cx={X + lx * 5} cy={Y + ly * 5} r={feel === 'shock' ? 4 : 6} fill="#33211f" />}
              </g>
            );
          })}
          {feel === 'shock' ? <ellipse cx={58} cy={-24} rx={4} ry={6} fill="#7a2434" /> : <path d={feel === 'happy' ? 'M46 -28Q56 -12 68 -28' : 'M48 -24Q57 -18 66 -25'} fill="none" stroke={INK} strokeWidth={4} />}
          <circle cx={46} cy={-32} r={5} fill="#ff9a7a" opacity={0.6} />
          {bib && <path d="M36 -18L74 -14L50 6Z" fill="#fff" stroke="#ef5a48" strokeWidth={4} />}
        </g>
      )}
      <circle cx={-10} cy={-50} r={43} fill="url(#shell)" stroke={INK} strokeWidth={5.5} />
      <path d="M-10 -50C-4 -58 8 -50 4 -40C-4 -28 -28 -34 -28 -52C-28 -74 0 -82 16 -68C30 -54 26 -30 10 -20" fill="none" stroke={INK} strokeWidth={5} opacity={0.75} />
      <path d="M-34 -72Q-26 -86 -10 -86" fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} />
      {cap && <g transform="translate(-12 -90)"><path d="M-30 6C-30 -26 26 -30 30 4Z" fill="#e4583f" stroke={INK} strokeWidth={5} /><path d="M-34 6H34" stroke="#fff" strokeWidth={13} /><circle cy={-24} r={10} fill="#fff" stroke={INK} strokeWidth={4} /></g>}
    </g>
  );
};

/* ==== the Sun: cannot be pushed ==== */
export const Sun: React.FC<{t: number; x: number; y: number; r?: number; feel?: Feel; lx?: number; ly?: number; o?: number; children?: any; rays?: boolean}> = ({t, x, y, r = 80, feel = 'calm', lx = 0, ly = 0, o = 1, children, rays = true}) => (
  <g opacity={o}>
    <Glow x={x} y={y} r={r * 2.6} c="#fff0a8" o={0.8} />
    <g transform={`translate(${x} ${y}) scale(${r / 80})`}>
      {rays && <g transform={`rotate(${t * 7})`}>{[...Array(12)].map((_, i) => <path key={i} transform={`rotate(${i * 30})`} d={`M-11 -92L0 ${-122 - (i % 2) * 12 - sn(t, 1.4, i * 0.2) * 4}L11 -92Z`} fill="#ffc93c" stroke="#c97a17" strokeWidth={4} strokeLinejoin="round" />)}</g>}
      <circle r={80} fill="url(#sun)" stroke="#c97a17" strokeWidth={5.5} />
      {children ?? (
        <g>
          {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 26} -10) scale(.72)`}><JEye t={t} f={FEEL[feel]} d={d} lx={lx} ly={ly} shut={t % 3.7 < 0.14 ? 1 : 0} /><path d="M-17 0Q0 -9 17 0" transform={`translate(0 ${-FEEL[feel].h - 13 + FEEL[feel].by}) rotate(${FEEL[feel].b * d})`} fill="none" stroke="#8a4a12" strokeWidth={8} strokeLinecap="round" /></g>)}
          <ellipse cx={-48} cy={18} rx={13} ry={9} fill="#ff8a5c" opacity={0.5} /><ellipse cx={48} cy={18} rx={13} ry={9} fill="#ff8a5c" opacity={0.5} />
          <path d={feel === 'flat' ? 'M-18 30H18' : feel === 'sly' ? 'M-20 26Q6 40 24 20' : 'M-22 22Q0 46 22 22'} fill="none" stroke="#8a4a12" strokeWidth={6} strokeLinecap="round" />
        </g>
      )}
    </g>
  </g>
);
export const Moon: React.FC<{t: number; x: number; y: number; r?: number; o?: number}> = ({t, x, y, r = 60, o = 1}) => (
  <g opacity={o}>
    <Glow x={x} y={y} r={r * 2.6} c="#fdfbe8" o={0.7} />
    <g transform={`translate(${x} ${y}) rotate(${sn(t, 6) * 4 - 14}) scale(${r / 60})`} strokeLinecap="round">
      <path d="M16 -58A60 60 0 1 0 16 58A46 46 0 0 1 16 -58Z" fill="#fdf3c4" stroke="#a9905a" strokeWidth={5} strokeLinejoin="round" />
      <path d="M-38 -6q7 6 14 0M-20 24q-8 6 -16 0" stroke="#7a6233" strokeWidth={4} fill="none" />
    </g>
  </g>
);
/** crumbs of soil thrown up at moment a */
export const Dirt: React.FC<{t: number; a: number; x: number; y: number; n?: number; v?: number; seed?: number; s?: number}> = ({t, a, x, y, n = 14, v = 420, seed = 0, s = 1}) => {
  const d = t - a;
  if (d < 0 || d > 1) return null;
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const g = -Math.PI * (0.12 + 0.76 * rnd(i * 3 + seed)), u = v * (0.45 + 0.65 * rnd(i * 7 + seed)), Y = Math.sin(g) * u * d + 1500 * d * d * 0.5;
        return Y > 40 ? null : <path key={i} d="M-9 3L-4 -8L7 -7L10 4L1 9Z" transform={`translate(${x + Math.cos(g) * u * d} ${y + Y}) rotate(${d * 500 * (rnd(i) - 0.5)}) scale(${s * (0.6 + rnd(i * 5) * 0.9)})`} fill={i % 3 ? '#7a4d30' : '#966341'} stroke="#4a2c1b" strokeWidth={2.5} />;
      })}
    </g>
  );
};
/** the white window bars of a painting again, in front of something that is outside */
export const Bars: React.FC<{id: 'inside' | 'bed'}> = ({id}) => {
  const c = React.useId().replace(/\W/g, '');
  const V = id === 'bed' ? [[92, 118], [238, 261], [384, 408], [538, 607], [756, 783], [950, 970], [1140, 1165], [1306, 1381], [1516, 1539], [1660, 1685], [1800, 1827]] : [[846, 859], [952, 967], [1064, 1077], [1156, 1204], [1280, 1294], [1388, 1404], [1474, 1522], [1595, 1607], [1707, 1720]];
  const H = id === 'bed' ? [[76, 108], [788, 850]] : [[360, 382], [760, 840]];
  return (
    <g>
      <clipPath id={c}>{V.map(([a, b], i) => <rect key={i} x={a} y={id === 'bed' ? 100 : 376} width={b - a} height={740} />)}{H.map(([a, b], i) => <rect key={'h' + i} x={-96} y={a} width={2112} height={b - a} />)}</clipPath>
      <g clipPath={`url(#${c})`}><Pic id={id} x={-96} y={-54} w={2112} /></g>
    </g>
  );
};
