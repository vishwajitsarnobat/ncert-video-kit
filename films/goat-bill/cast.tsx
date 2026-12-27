// The cast, props and sets of this film. People and places are painted (pictures.json); the goat, the hen, the balloon,
// the eagle, the Moon and every prop are drawn here so that they can act.
import React, {useId} from 'react';
import {PaintedFace, type Head} from './faces';
import {Glow, Pic, back, cl, ei, eio, eo, hOf, mix, pr, rnd, sc, sn, type Mood, type P, type View} from '@kit';
import {CREAM, INK, Txt, fit} from './text';

export const LINE = '#4b3340';
export const bump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
const uid = () => useId().replace(/\W/g, '');
/** a wobble that starts at `a` and dies down */
export const ring = (t: number, a: number, f = 26, d = 5) => (t < a ? 0 : Math.sin((t - a) * f) * Math.exp(-(t - a) * d));

/* ==== MEASURED on the painted pictures, see ART-NOTES.md ==== */
export const HEADS: Record<string, Head> = {
  farahflame: {x: 338, y: 182, r: 73, nose: 40, lips: 66, skin: '#cf8357', build: 'woman'},
  farahwave: {x: 412, y: 187, r: 73, nose: 40, lips: 66, skin: '#cf8357', build: 'woman'},
  farahhips: {x: 302, y: 182, r: 73, nose: 40, lips: 66, skin: '#cf8357', build: 'woman'},
  jaisure: {x: 305, y: 192, r: 84, nose: 42, lips: 68, skin: '#cf8651', build: 'child'},
  jaishock: {x: 381, y: 197, r: 84, nose: 42, lips: 68, turn: 12, tilt: -3, skin: '#d18a55', build: 'child'},
  jailaugh: {x: 143, y: 215, r: 84, nose: 42, lips: 66, turn: -10, tilt: -12, skin: '#d18a55', build: 'child'},
  noorpoint: {x: 286, y: 190, r: 76, nose: 42, lips: 66, turn: 25, skin: '#d9945f', build: 'child'},
  noorwrite: {x: 302, y: 202, r: 76, nose: 42, lips: 66, turn: 25, tilt: 8, skin: '#d9945f', build: 'child'},
  noorlaugh: {x: 215, y: 196, r: 86, nose: 43, lips: 70, skin: '#d9945f', build: 'child'},
  tenzinslide: {x: 402, y: 205, r: 78, nose: 43, lips: 67, turn: -25, skin: '#f5c08a', build: 'child'},
  tenzinarms: {x: 210, y: 203, r: 86, nose: 43, lips: 70, skin: '#f5c08a', build: 'child'},
};
const FEET: Record<string, P> = {farahflame: [371, 1360], farahwave: [449, 1365], farahhips: [340, 1361], jaisure: [304, 1214], jaishock: [395, 1228], jailaugh: [212, 1189], noorpoint: [272, 1270], noorwrite: [209, 1251], noorlaugh: [237, 1274], tenzinslide: [523, 1257], tenzinarms: [197, 1296]};
const SIZE = (id: string) => (id[0] === 'f' ? 1 : id[0] === 'n' ? 0.92 : 0.94);
const RULER = 1360;
export type Id = keyof typeof FEET;
const skew = (lean: number) => Math.tan((lean * Math.PI) / 180);
type KidP = {t: number; id: string; x: number; y: number; gh: number; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; a?: number; lean?: number; dip?: number; seed?: number; cut?: number; flip?: boolean; shade?: boolean};
/** x,y = between the feet; gh = how tall Farah would stand there, so everybody keeps their size. Nobody travels: they act with
 *  lean (degrees, the feet stay flat) and dip (0..1, the knees give). cut = hide the picture below this pixel (a basket or table is in front) */
export const Kid: React.FC<KidP> = ({t, id, x, y, gh, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0, a = 0, lean = 0, dip = 0, seed = 0.5, cut, flip, shade}) => {
  const W = 1 / sc(id, 1), k = (gh / RULER) * SIZE(id), [fx, fy] = FEET[id], q = uid(), f = flip ? -1 : 1;
  return (
    <g>
      {shade && <ellipse cx={x} cy={y + 2} rx={k * 250} ry={k * 34} fill="#2f5a4a" opacity={0.28} />}
      <g transform={`translate(${x} ${y}) rotate(${a}) skewX(${-lean}) scale(${f * k * (1 + dip * 0.3)} ${k * (1 - dip) * (1 + sn(t, 2.8, seed) * 0.003)}) translate(${-fx} ${-fy})`}>
        {cut ? <clipPath id={q}><rect x={-200} y={-300} width={W + 400} height={300 + cut} /></clipPath> : null}
        <g clipPath={cut ? `url(#${q})` : undefined}>
          <Pic id={id} x={0} y={0} w={W} />
          <PaintedFace t={t} head={HEADS[id]} mood={mood} was={was} p={pr(t, since, since + 0.22, eio)} lx={lx * f} ly={ly} seed={seed} />
        </g>
      </g>
    </g>
  );
};
/** where a pixel of a person's picture lands: use it to put something exactly in a hand */
export const at = (id: string, x: number, y: number, gh: number, px: number, py: number, lean = 0, dip = 0): P => {
  const k = (gh / RULER) * SIZE(id), [fx, fy] = FEET[id], up = (fy - py) * k * (1 - dip);
  return [x + (px - fx) * k * (1 + dip * 0.3) + up * skew(lean), y - up];
};

/* ---- colours: one <Paint/> on every screen ---- */
const G2: React.FC<{id: string; c: string[]; x?: number; y?: number}> = ({id, c, x = 0.36, y = 0.26}) => (
  <radialGradient id={id} cx={x} cy={y} r=".9">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</radialGradient>
);
const V2: React.FC<{id: string; c: string[]; h?: boolean}> = ({id, c, h}) => (
  <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</linearGradient>
);
export const Paint: React.FC = () => (
  <defs>
    <G2 id="wool" c={['#ffffff', '#fbf7f0', '#d9d3e4']} />
    <G2 id="woolB" c={['#e9e4ef', '#d6cfe0', '#b9b1cc']} />
    <G2 id="snout" c={['#fff1e6', '#ffd9c8', '#eeb3a4']} y={0.15} />
    <G2 id="hornG" c={['#f1dcb4', '#c9a06a', '#8f683e']} />
    <G2 id="amber" c={['#ffe9a0', '#ffcf4a', '#e59b1c']} />
    <G2 id="moonG" c={['#fffdf0', '#fdf1c4', '#e6cf8c']} />
    <G2 id="eagleG" c={['#b07a45', '#8a5a30', '#5f3b20']} />
    <V2 id="gold" c={['#fff3b0', '#ffd34d', '#eda420']} />
    <V2 id="goldHi" c={['#fffde6', '#fff08a', '#ffd23a']} />
    <V2 id="brass" c={['#fff0b0', '#eab84a', '#a86c1c']} />
    <V2 id="woodT" c={['#d1924f', '#b8743a', '#97592a']} />
    <V2 id="woodL" c={['#f5dcae', '#ecca92', '#dcb273']} />
    <V2 id="wicker" c={['#e6b56c', '#cf9448', '#a86c2d']} />
    <V2 id="steel" c={['#ffffff', '#cddbe6', '#8ea6b8']} h />
    <V2 id="fireO" c={['#ff6a2b', '#ff8a1f', '#ffb52e']} />
    <V2 id="fireI" c={['#ffd23a', '#fff3a0', '#ffffff']} />
    <V2 id="shadeH" c={['#ffffff55', '#ffffff00', '#7a305055']} h />
    <V2 id="paperG" c={['#fffef8', '#fdf4dc']} />
    <pattern id="gBlue" width={72} height={72} patternUnits="userSpaceOnUse"><rect width={72} height={72} fill="#f4fbff" /><path d="M0 0H36V72H0Z" fill="#8fcbf0" opacity={0.42} /><path d="M0 0H72V36H0Z" fill="#8fcbf0" opacity={0.42} /></pattern>
    <pattern id="gMint" width={72} height={72} patternUnits="userSpaceOnUse"><rect width={72} height={72} fill="#f5fff8" /><path d="M0 0H36V72H0Z" fill="#8edcb4" opacity={0.42} /><path d="M0 0H72V36H0Z" fill="#8edcb4" opacity={0.42} /></pattern>
    <pattern id="gRose" width={72} height={72} patternUnits="userSpaceOnUse"><rect width={72} height={72} fill="#fff8f6" /><path d="M0 0H36V72H0Z" fill="#ffab9c" opacity={0.4} /><path d="M0 0H72V36H0Z" fill="#ffab9c" opacity={0.4} /></pattern>
    <g id="pk">
      <rect x={-43} y={-16} width={90} height={38} rx={7} fill="#6b3a10" opacity={0.28} />
      <rect x={-45} y={-20} width={90} height={38} rx={7} fill="url(#gold)" stroke="#9a5f14" strokeWidth={3} />
      <path d="M-45 -8L-34 0L-45 8M45 -8L34 0L45 8" fill="none" stroke="#c98a1c" strokeWidth={2.4} />
      <rect x={-17} y={-19} width={34} height={36} fill="#fffaf0" stroke="#d9b25a" strokeWidth={1.6} />
      <path d="M0 -9Q4 -5 0 -1Q-4 -5 0 -9M0 7Q4 3 0 -1Q-4 3 0 7M-8 -1Q-4 -5 0 -1Q-4 3 -8 -1M8 -1Q4 -5 0 -1Q4 3 8 -1" fill="#3f86c9" />
      <path d="M-38 -14H-22M22 -14H38" stroke="#fffbe0" strokeWidth={3.4} strokeLinecap="round" opacity={0.9} />
    </g>
  </defs>
);

/* ---- places ---- */
const pin = (v: View) => {
  const z = Math.max(1.02, v.z);
  return {z, cx: 960 + cl(v.cx - 960, -(1050 - 960 / z), 1050 - 960 / z), cy: 540 + cl(v.cy - 540, -(588 - 540 / z), 588 - 540 / z)};
};
/** a painted place with the action pinned to it, so feet and floors never slide apart */
export const Set: React.FC<{id: string; v: View; blur?: number; r?: number; children?: any}> = ({id, v, blur, r = 0, children}) => {
  const f = pin(v), b = blur ?? cl((f.z - 1.5) / 0.7);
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
/** free camera for things that are not pinned to a painting (it may also pull back) */
export const Cam: React.FC<{v: View; children: any}> = ({v, children}) => <g transform={`translate(960 540) rotate(${v.r || 0}) scale(${v.z}) translate(${-v.cx} ${-v.cy})`}>{children}</g>;

/** a fluffy cloud outline */
export const fluff = (rx: number, ry: number, n: number, d = 0.16, ph = 0) => {
  let p = '';
  for (let i = 0; i <= n; i++) {
    const g = (i / n) * Math.PI * 2 + ph, x = Math.cos(g) * rx, y = Math.sin(g) * ry;
    if (!i) { p = `M${x.toFixed(1)} ${y.toFixed(1)}`; continue; }
    const m = ((i - 0.5) / n) * Math.PI * 2 + ph;
    p += `Q${(Math.cos(m) * rx * (1 + d * 1.6)).toFixed(1)} ${(Math.sin(m) * ry * (1 + d * 1.6)).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return p + 'Z';
};

/* ================= THE GOAT ================= */
export type GoatHeadP = {t: number; chew?: number; lid?: number; lx?: number; ly?: number; open?: number; cheek?: number; hat?: number; shine?: number; ear?: number; one?: number; smile?: number; tongue?: number; bite?: any; seed?: number; bell?: boolean};
/** the head, 0,0 = between the eyes, about 300 tall. lid 0 = shut, 0.5 = its usual bored look, 1.1 = astonished. one = raises one eyebrow */
export const GoatHead: React.FC<GoatHeadP> = ({t, chew = 1, lid = 0.5, lx = 0, ly = 0, open = 0, cheek = 0, hat = 0, ear = 0, one = 0, smile = 0, tongue = 0, bite, bell = true}) => {
  const id = uid(), c = t * 7.2, jx = Math.sin(c) * 13 * chew, jy = (0.5 + 0.5 * Math.cos(c * 2)) * 9 * chew + open * 46, cy = 1 + cheek * 0.18;
  const bl = t % 3.7, shut = bl < 0.16 ? Math.sin((bl / 0.16) * Math.PI) : 0;
  const eye = (d: number) => {
    const L = cl(lid * (1 - shut), 0, 1.15), lidY = mix(24, -40, L);
    return (
      <g key={d} transform={`translate(${d * 44} -14)`}>
        <ellipse cx={0} cy={4} rx={36} ry={33} fill="#e5dced" opacity={0.6} />
        <clipPath id={`${id}e${d}`}><ellipse rx={29} ry={25} /></clipPath>
        <ellipse rx={29} ry={25} fill="url(#amber)" />
        <g clipPath={`url(#${id}e${d})`}>
          <rect x={-15 + lx * 11} y={-4 + ly * 9} width={30} height={14} rx={5} fill="#2a1a26" />
          <circle cx={-7 + lx * 11} cy={-1 + ly * 9} r={4.4} fill="#fff" />
          <path d={`M-40 -40H40V${lidY}Q0 ${lidY + 9} -40 ${lidY}Z`} fill="#efe6f0" />
          <path d={`M-40 ${lidY}Q0 ${lidY + 9} 40 ${lidY}`} fill="none" stroke={LINE} strokeWidth={6} />
          {smile > 0 && <path d={`M-40 40H40V${mix(30, 8, smile)}Q0 ${mix(24, 0, smile)} -40 ${mix(30, 8, smile)}Z`} fill="#f7f0f6" stroke={LINE} strokeWidth={3} />}
        </g>
        <ellipse rx={29} ry={25} fill="none" stroke={LINE} strokeWidth={5} />
        <path d={`M${d * 27} ${-10}l${d * 12} -8M${d * 29} 0l${d * 13} -2`} stroke={LINE} strokeWidth={4} strokeLinecap="round" />
        <path d={`M${-24} ${-38 - (d > 0 ? one * 22 : -one * 4) - Math.max(0, lid - 0.7) * 26}q24 -12 48 0`} fill="none" stroke="#b9adc6" strokeWidth={8} strokeLinecap="round" />
      </g>
    );
  };
  const flap = sn(t, 2.3) * 4 + ear;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${d * 66} -48) rotate(${d * (18 + flap + sn(t, 1.9, d * 0.2) * 3)}) scale(${d} 1)`}>
          <path d="M-6 -16Q60 -34 112 6Q90 38 40 30Q8 26 -6 14Z" fill="url(#wool)" stroke={LINE} strokeWidth={5} />
          <path d="M20 -6Q62 -16 94 8Q70 22 34 16Z" fill="#ffc4bb" />
        </g>
      ))}
      {[-1, 1].map((d) => (
        <g key={d} transform={`scale(${d} 1)`}>
          <path d="M20 -88Q26 -146 76 -168Q92 -170 88 -156Q58 -136 56 -84Z" fill="url(#hornG)" stroke={LINE} strokeWidth={5} />
          <path d="M31 -112l25 7M40 -132l22 9M55 -149l14 11" stroke="#8f683e" strokeWidth={4} opacity={0.7} />
        </g>
      ))}
      {/* the jaw goes round and round behind the muzzle */}
      <g transform={`translate(${jx} ${jy})`}>
        <path d={`M-24 104Q${-18 + jx * 0.4} 150 ${jx * 0.9 + sn(t, 1.3) * 4} 178Q${20 + jx * 0.3} 148 26 104Z`} fill="url(#wool)" stroke={LINE} strokeWidth={5} />
        <path d="M-50 66Q-52 116 0 118Q52 116 50 66Z" fill="url(#snout)" stroke={LINE} strokeWidth={5} />
      </g>
      {open > 0.05 && <path d={`M-42 72Q0 60 42 72L${36 + jx} ${80 + jy * 0.95}Q${jx} ${98 + jy} ${-36 + jx} ${80 + jy * 0.95}Z`} fill="#6b2334" stroke={LINE} strokeWidth={4} />}
      {open > 0.25 && <g><ellipse cx={jx} cy={84 + jy * 0.8} rx={24} ry={11 * open} fill="#ef7f86" /><rect x={-15 + jx} y={70 + jy * 0.86} width={14} height={13} rx={3} fill="#fffdf2" stroke={LINE} strokeWidth={2.5} /><rect x={1 + jx} y={70 + jy * 0.86} width={14} height={13} rx={3} fill="#fffdf2" stroke={LINE} strokeWidth={2.5} /></g>}
      <path d={`M-70 -62Q-40 -100 0 -100Q40 -100 70 -62Q84 -14 ${60 * cy} 34Q50 74 0 76Q-50 74 ${-60 * cy} 34Q-84 -14 -70 -62Z`} fill="url(#wool)" stroke={LINE} strokeWidth={6} />
      <path d="M56 -70Q74 -20 54 30Q44 62 8 70Q62 74 68 24Q80 -20 66 -58Z" fill="#cfc6de" opacity={0.5} />
      <ellipse cx={0} cy={52} rx={60 * cy} ry={39 + cheek * 4} fill="url(#snout)" stroke={LINE} strokeWidth={5} />
      <path d="M-30 34q9 -10 17 0q-7 7 -17 0M30 34q-9 -10 -17 0q7 7 17 0" fill="#8d4750" />
      <path d={`M0 44V60`} stroke="#b06a6a" strokeWidth={4} />
      <path d={`M-34 ${70 - smile * 8}Q-14 ${80 + smile * 4} 0 68Q14 ${80 + smile * 4} 34 ${70 - smile * 8}`} fill="none" stroke={LINE} strokeWidth={5} />
      {tongue > 0 && <path d={`M-14 74Q-16 ${74 + 46 * tongue} 2 ${78 + 50 * tongue}Q18 ${74 + 46 * tongue} 16 74Z`} fill="#f58a90" stroke={LINE} strokeWidth={4} />}
      {bite}
      {[-1, 1].map(eye)}
      <path d="M-34 -96Q-22 -126 -6 -112Q0 -136 14 -114Q32 -124 34 -94Q20 -74 12 -88Q0 -66 -10 -86Q-24 -74 -34 -96Z" fill="#ffffff" stroke={LINE} strokeWidth={5} />
      {hat > 0 && (
        <g transform={`translate(4 -108) rotate(${-7 + sn(t, 2.1) * 2}) scale(${hat})`}>
          <ellipse rx={122} ry={26} fill="#f3cf7a" stroke={LINE} strokeWidth={5} /><path d="M-64 -6Q-62 -76 0 -78Q62 -76 64 -6Q0 14 -64 -6Z" fill="#f8dc94" stroke={LINE} strokeWidth={5} />
          <path d="M-65 -18Q0 4 65 -18L64 -2Q0 18 -64 -2Z" fill="#e4583f" stroke={LINE} strokeWidth={3} />
        </g>
      )}
      {bell && false}
    </g>
  );
};
const SOCK = [['#e4583f', '#fff2c4'], ['#3a8fdc', '#ffffff'], ['#37a862', '#ffd84a'], ['#8a5bd0', '#ffb3d1']];
/** a sock standing on its toe, hung or worn; 0,0 = its open top, about 74 tall */
export const Sock: React.FC<{i: number; x?: number; y?: number; a?: number; s?: number}> = ({i, x = 0, y = 0, a = 0, s = 1}) => {
  const [c, d] = SOCK[i % 4], id = uid();
  const p = 'M-19 0H19V42Q20 54 6 60L-24 68Q-44 70 -42 54Q-38 44 -19 40Z';
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
      <clipPath id={id}><path d={p} /></clipPath><path d={p} fill={c} />
      <g clipPath={`url(#${id})`}>{i % 2 ? [14, 30, 46, 62].map((q) => <path key={q} d={`M-50 ${q}H30`} stroke={d} strokeWidth={6} />) : [[-8, 22], [9, 30], [-10, 42], [6, 50], [-26, 56]].map(([a1, b1], k) => <circle key={k} cx={a1} cy={b1} r={4.6} fill={d} />)}<path d="M8 0V60" stroke="#00000022" strokeWidth={10} /></g>
      <path d={p} fill="none" stroke={LINE} strokeWidth={4.5} /><rect x={-22} y={-7} width={44} height={14} rx={6} fill={d} stroke={LINE} strokeWidth={4} />
    </g>
  );
};
export type GoatP = GoatHeadP & {x: number; y: number; s?: number; flip?: boolean; socks?: number[]; shirt?: boolean; legs?: (i: number) => number; jump?: number; sq?: number; a?: number; hx?: number; hy?: number; ha?: number; shade?: boolean; dangle?: boolean; hold?: any; tail?: number};
/** the whole goat: x,y = the ground between its feet; it looks at us, its body goes off to the right (flip = left). 340 tall at s = 1. sq = squash (0.1) or stretch (-0.1) */
export const Goat: React.FC<GoatP> = ({t, x, y, s = 1, flip, socks = [], shirt, legs, jump = 0, sq = 0, a = 0, hx = 0, hy = 0, ha = 0, shade = true, hold, tail = 0, ...h}) => {
  const br = sn(t, 2.7) * 0.012, leg = (i: number) => (legs ? legs(i) : 0);
  const Leg = (i: number, lx: number, far?: boolean) => (
    <g key={i} transform={`translate(${lx} -92) rotate(${leg(i)})`}>
      <path d="M-15 -10H15L12 70H-12Z" fill={far ? 'url(#woolB)' : 'url(#wool)'} stroke={LINE} strokeWidth={5} />
      {socks.includes(i) ? <g><path d="M-16 26H16V66Q18 92 -2 92H-26Q-34 80 -16 72Z" fill={SOCK[i][0]} stroke={LINE} strokeWidth={5} />{i % 2 ? [40, 54, 68].map((q) => <path key={q} d={`M-14 ${q}H14`} stroke={SOCK[i][1]} strokeWidth={5} />) : [[-6, 40], [7, 50], [-6, 60], [4, 72], [-14, 82]].map(([a1, b1], k) => <circle key={k} cx={a1} cy={b1} r={4} fill={SOCK[i][1]} />)}<rect x={-20} y={20} width={40} height={12} rx={5} fill={SOCK[i][1]} stroke={LINE} strokeWidth={4} /></g>
        : <path d="M-14 66H14L17 92H-18Z" fill="#5d4654" stroke={LINE} strokeWidth={5} />}
    </g>
  );
  return (
    <g>
      {shade && <ellipse cx={x + (flip ? -1 : 1) * 10 * s} cy={y + 2} rx={170 * s * (1 - jump / 500)} ry={20 * s} fill="#2b3a5a" opacity={0.25 * (1 - jump / 300)} />}
      <g transform={`translate(${x} ${y - jump * s}) rotate(${a}) scale(${(flip ? -1 : 1) * s * (1 + sq * 0.7)} ${s * (1 - sq)})`} strokeLinejoin="round" strokeLinecap="round">
        {Leg(3, 118, true)}{Leg(1, -34, true)}
        <g transform={`translate(172 -196) rotate(${sn(t, 0.7) * 10 + tail})`}><path d="M-10 14Q-4 -34 26 -44Q42 -30 28 -14Q26 6 8 20Z" fill="url(#wool)" stroke={LINE} strokeWidth={5} /></g>
        <g transform={`translate(44 -152) scale(${1 + br} ${1 + br * 2})`}>
          <path d={fluff(132, 82, 13, 0.13)} fill="url(#wool)" stroke={LINE} strokeWidth={6} />
          <path d="M-20 -46q16 14 32 0M40 -22q16 14 32 0M-34 10q16 14 32 0M30 34q16 14 32 0" fill="none" stroke="#cfc4dc" strokeWidth={5} />
          {shirt && <g><path d="M-86 -66Q0 -112 98 -62Q112 0 94 62Q0 104 -84 66Q-104 0 -86 -66Z" fill="#4fb3c8" stroke={LINE} strokeWidth={5} />{[[-50, -44], [0, -64], [52, -44], [-60, 6], [-6, -8], [48, 8], [-36, 50], [22, 54], [78, 34], [82, -20]].map(([a1, b1], k) => <circle key={k} cx={a1} cy={b1} r={10} fill="#fff7d6" />)}<path d="M-90 -50Q-70 0 -88 52" fill="none" stroke="#2f8ca3" strokeWidth={6} /></g>}
        </g>
        {Leg(2, 92)}{Leg(0, -62)}
        <g fill="none"><path d={`M-20 -168Q${-50 + hx * 0.4} ${-190 + hy * 0.4} ${-86 + hx} ${-236 + hy}`} stroke={LINE} strokeWidth={98} /><path d={`M${shirt ? -16 : 14} ${shirt ? -166 : -160}Q${-50 + hx * 0.4} ${-190 + hy * 0.4} ${-86 + hx} ${-236 + hy}`} stroke="#f6f1f3" strokeWidth={87} /></g>
        <g transform={`translate(${-86 + hx} ${-250 + hy}) rotate(${ha})`}>
          <GoatHead t={t} {...h} />
        </g>
        {hold}
      </g>
    </g>
  );
};
/** the outline of the same goat, for the hole it left in the times table: 340 wide, 0,0 = the ground under it */
export const GoatHole: React.FC<{fill: string; stroke?: string; w?: number}> = ({fill, stroke, w = 0}) => (
  <g fill={fill} stroke={stroke} strokeWidth={w} strokeLinejoin="round">
    {[118, -34, 92, -62].map((q) => <path key={q} d={`M${q - 17} -110H${q + 17}L${q + 18} 0H${q - 18}Z`} />)}
    <path d={fluff(132, 82, 13, 0.13)} transform="translate(44 -152)" /><path d="M162 -182Q168 -230 198 -240Q214 -226 200 -210Q198 -190 180 -176Z" />
    <g transform="translate(-86 -250)"><path d="M-70 -62Q-40 -100 0 -100Q40 -100 70 -62Q84 -14 60 34Q56 100 0 118Q-56 100 -60 34Q-84 -14 -70 -62Z" /><path d="M-24 104Q-18 150 0 170Q20 148 26 104Z" />
      {[-1, 1].map((d) => <g key={d} transform={`scale(${d} 1)`}><path d="M20 -88Q26 -146 76 -168Q92 -170 88 -156Q58 -136 56 -84Z" /><path d="M58 -64Q124 -66 172 -18Q146 8 98 -8Q66 -20 58 -40Z" /></g>)}
    </g>
  </g>
);
/** one hiccup: it swells, jumps, and looks surprised at itself. Spread into <Goat> */
export const hic = (t: number, a: number) => {
  const wind = bump(t, a - 0.34, a + 0.06), up = bump(t, a, a + 0.3), k = cl((t - a) / 0.08) * (1 - cl((t - a - 0.55) / 0.3));
  return {jump: up * 46, sq: wind * 0.12 - up * 0.13 + ring(t, a + 0.3, 24, 7) * 0.07, cheek: wind * 1.5, open: k * 0.75 * (1 - cl((t - a - 0.25) / 0.2)), lid: 0.5 + k * 0.6 + wind * 0.25, ear: up * -34};
};
/** a number that floats out of the goat in a soap bubble */
export const Bubble: React.FC<{t: number; a: number; b?: number; x: number; y: number; dx?: number; dy?: number; q: string; c?: string; s?: number}> = ({t, a, b = 1e9, x, y, dx = 60, dy = -200, q, c = '#e4583f', s = 62}) => {
  if (t < a || t > b + 0.2) return null;
  const p = pr(t, a, a + 1.1, eo), k = pr(t, a, a + 0.4, back), r = s * 1.12, X = x + dx * p + sn(t, 1.7) * 7 * p, Y = y + dy * p + sn(t, 2.3) * 6 * p, burst = cl((t - b) / 0.2);
  return burst > 0 ? (
    <g>{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <circle key={i} cx={X + Math.cos(i * 0.785) * r * (1 + burst * 0.6)} cy={Y + Math.sin(i * 0.785) * r * (1 + burst * 0.6)} r={7 * (1 - burst)} fill="#fff" stroke="#8cc7e8" strokeWidth={2} />)}</g>
  ) : (
    <g transform={`translate(${X} ${Y}) scale(${k * (1 + sn(t, 0.9) * 0.02)} ${k * (1 - sn(t, 0.9) * 0.02)})`}>
      <circle r={r} fill="#ffffff" opacity={0.82} /><circle r={r} fill="none" stroke="#7fc3ea" strokeWidth={5} /><path d={`M${-r * 0.7} ${-r * 0.3}A${r * 0.78} ${r * 0.78} 0 0 1 ${-r * 0.2} ${-r * 0.74}`} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" /><path d={`M${r * 0.6} ${r * 0.5}A${r * 0.8} ${r * 0.8} 0 0 1 ${r * 0.2} ${r * 0.76}`} fill="none" stroke="#ffc6dd" strokeWidth={6} strokeLinecap="round" />
      <Txt x={0} y={s * 0.35} s={s} c={INK}>{q}</Txt><Txt x={0} y={s * 0.35 - 3} s={s} c={c}>{q}</Txt>
    </g>
  );
};

/* ================= A HEN with ideas of her own ================= */
export const Hen: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; peck?: number; flap?: number; wide?: number; a?: number; jump?: number; scarf?: number}> = ({t, x, y, s = 1, flip, peck = 0, flap = 0, wide = 0, a = 0, jump = 0, scarf = 0}) => {
  const bl = (t + 1.1) % 2.6 < 0.14;
  return (
    <g transform={`translate(${x} ${y - jump}) rotate(${a}) scale(${(flip ? -1 : 1) * s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={0} cy={2 + jump / s} rx={52} ry={8} fill="#2b3a5a" opacity={0.22} />
      <path d="M-10 -26L-14 0M12 -26L10 0M-26 0H-6M-2 0H20" stroke="#e58a1f" strokeWidth={6} />
      <path d="M-58 -96Q-74 -60 -40 -34Q0 -12 36 -34Q56 -54 44 -90Q10 -70 -20 -80Q-44 -84 -58 -96Z" fill="url(#wool)" stroke={LINE} strokeWidth={5} />
      <path transform={`rotate(${-flap * 50} -6 -66)`} d="M-6 -72Q-40 -70 -40 -44Q-18 -36 12 -52Q18 -66 -6 -72Z" fill="#efe6f0" stroke={LINE} strokeWidth={4} />
      <g transform={`rotate(${peck * 62} 30 -76)`}>
        <path d="M24 -124Q20 -146 34 -138Q38 -154 50 -140Q64 -146 60 -124Z" fill="#e8453c" stroke={LINE} strokeWidth={4} />
        <path d="M20 -84Q14 -130 44 -130Q72 -128 66 -84Q44 -66 20 -84Z" fill="url(#wool)" stroke={LINE} strokeWidth={5} />
        <path d="M64 -112L88 -102L64 -94Z" fill="#ffb02e" stroke={LINE} strokeWidth={4} /><path d="M62 -92Q74 -84 66 -74Q56 -78 62 -92Z" fill="#e8453c" stroke={LINE} strokeWidth={3} />
        <circle cx={50} cy={-108} r={bl ? 1 : 7 + wide * 4} fill="#fff" stroke={LINE} strokeWidth={3.4} /><circle cx={51} cy={-108} r={bl ? 0 : 3.6} fill="#2a1a26" />
        {scarf > 0 && <path d="M18 -88Q42 -70 68 -88L68 -74Q42 -58 16 -76Z" fill="#8a5bd0" stroke={LINE} strokeWidth={4} />}
      </g>
    </g>
  );
};

/* ================= THE BALLOON ================= */
const STRIPE = ['#ee5f4c', '#fff4dc', '#ffc53d', '#fff4dc', '#3fa9c4', '#fff4dc', '#ee5f4c'];
/** the edge of a stripe at q (-1..1), from the mouth (u = 0) to the crown (u = 1). p = 1 full of air, 0 lying over the basket */
const rib = (q: number, p: number, t: number): P[] => [...Array(13)].map((_, i) => {
  const u = i / 12, ang = q * (Math.PI / 2) * 0.98, w = Math.sin(ang);
  const R = u < 0.6 ? mix(70, 338, Math.sin((u / 0.6) * (Math.PI / 2)) ** 0.92) : 338 * Math.sqrt(Math.max(0, 1 - ((u - 0.6) / 0.4) ** 2));
  const fx = w * R + sn(t, 3.1, u * 0.3) * 4 * u, fy = mix(-640, -1300, u) + (u > 0.97 ? 0 : (1 - Math.abs(w)) * -4);
  const v = 1 - u, sag = Math.sin(u * 9 + q * 7) * 13 + Math.sin(u * 17 - q * 5) * 6;
  const dx = w * (64 + 74 * cl((1 - u) * 3) + 150 * v ** 1.9) * (u > 0.99 ? 0.25 : 1) + 14 + sn(t, 1.9) * 26 * u ** 2 + sag * 1.35 * v, dy = -96 - 476 * Math.sin((u * Math.PI) / 2) ** 0.8 + Math.abs(w) ** 3 * 34 * u + (u < 0.05 ? Math.sin(q * 11) * 16 : 0);
  return [mix(dx, fx, p), mix(dy, fy, p)];
});
const curve = (pts: P[], start = true) => {
  let d = start ? `M${pts[0].map((v) => v.toFixed(1)).join(' ')}` : `L${pts[0].map((v) => v.toFixed(1)).join(' ')}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    d += `C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
};
export const Envelope: React.FC<{t: number; p?: number; cs?: string[]}> = ({t, p = 1, cs = STRIPE}) => {
  const n = cs.length, ribs = [...Array(n + 1)].map((_, i) => rib(-1 + (2 * i) / n, p, t)), all = curve(ribs[0]) + curve([...ribs[n]].reverse(), false) + 'Z', id = uid();
  return (
    <g strokeLinejoin="round">
      <path d={all} fill="#fff4dc" stroke={LINE} strokeWidth={8} />
      {cs.map((c, i) => <path key={i} d={curve(ribs[i]) + curve([...ribs[i + 1]].reverse(), false) + 'Z'} fill={c} stroke={c} strokeWidth={1.5} />)}
      {ribs.slice(1, -1).map((r, i) => <path key={i} d={curve(r)} fill="none" stroke="#8a4a3c" strokeWidth={2.6} opacity={0.4} />)}
      <clipPath id={id}><path d={all} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={-420} y={-1360} width={840} height={1400} fill="url(#shadeH)" />
        {p > 0.8 && <ellipse cx={-150} cy={-1090} rx={46} ry={120} fill="#fff" opacity={0.4} transform="rotate(16 -150 -1090)" />}
      </g>
      <path d={all} fill="none" stroke={LINE} strokeWidth={7} />
      <circle cx={ribs[3][12][0]} cy={ribs[3][12][1] - 8} r={15} fill="#ffc53d" stroke={LINE} strokeWidth={5} />
    </g>
  );
};
export const Fire: React.FC<{t: number; x: number; y: number; h: number; w?: number}> = ({t, x, y, h, w = 44}) => {
  if (h <= 2) return null;
  const f = (k: number, W: number, ph: number) => {
    const H = h * k * (1 + sn(t, 0.17, ph) * 0.07 + sn(t, 0.11, ph) * 0.05), s = sn(t, 0.29, ph) * W * 0.25;
    return `M${-W} 0Q${-W * 1.25} ${-H * 0.4} ${-W * 0.35 + s * 0.5} ${-H * 0.62}Q${s * 0.6} ${-H * 0.8} ${s} ${-H}Q${W * 0.35 + s} ${-H * 0.72} ${W * 0.6} ${-H * 0.52}Q${W * 1.3} ${-H * 0.28} ${W} 0Q0 ${W * 0.4} ${-W} 0Z`;
  };
  return <g transform={`translate(${x} ${y})`}><Glow x={0} y={-h * 0.4} r={h * 0.95 + 40} c="#ffcf5a" o={0.55} /><path d={f(1, w, 0)} fill="url(#fireO)" stroke="#e2531c" strokeWidth={4} /><path d={f(0.62, w * 0.62, 0.3)} fill="url(#fireI)" /></g>;
};
/** the brass flame dial. n = the number it shows, null = still empty */
export const Dial: React.FC<{t: number; x: number; y: number; r: number; n: number | null; hit?: number}> = ({t, x, y, r, n, hit = -9}) => {
  const k = n === null ? 0 : cl(n / 110), a = mix(-118, 118, k) + ring(t, hit, 40, 6) * 16, pop = 1 + bump(t, hit, hit + 0.35) * 0.22;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx={3} cy={7} r={r * 1.06} fill="#4a2a14" opacity={0.3} /><circle r={r * 1.05} fill="url(#brass)" stroke={LINE} strokeWidth={r * 0.06} /><circle r={r * 0.86} fill="#fffaf0" stroke="#a86c1c" strokeWidth={r * 0.04} />
      <path d={`M${Math.sin(-2.06) * r * 0.7} ${-Math.cos(-2.06) * r * 0.7}A${r * 0.7} ${r * 0.7} 0 0 1 0 ${-r * 0.7}`} fill="none" stroke="#7cc4e6" strokeWidth={r * 0.13} /><path d={`M0 ${-r * 0.7}A${r * 0.7} ${r * 0.7} 0 0 1 ${Math.sin(2.06) * r * 0.7} ${-Math.cos(2.06) * r * 0.7}`} fill="none" stroke="#ffb35a" strokeWidth={r * 0.13} />
      {[-118, -79, -39, 0, 39, 79, 118].map((q) => <path key={q} d={`M0 ${-r * 0.82}V${-r * 0.66}`} stroke={LINE} strokeWidth={r * 0.035} transform={`rotate(${q})`} />)}
      <g transform={`rotate(${a})`}><path d={`M${-r * 0.15} ${-r * 0.6}L0 ${-r * 0.92}L${r * 0.15} ${-r * 0.6}Z`} fill="#d8402f" stroke={LINE} strokeWidth={r * 0.035} strokeLinejoin="round" /></g>
      <circle r={r * 0.5} fill="#fffaf0" />
      <g transform={`scale(${pop})`}><Txt x={0} y={r * 0.25} s={r * (n !== null && n > 99 ? 0.56 : 0.8)} c={INK}>{n === null ? '?' : n < 0 ? '' : n}</Txt></g>
    </g>
  );
};
export type BalloonP = {t: number; x: number; y: number; s?: number; p?: number; fire?: number; n?: number | null; hit?: number; a?: number; pose?: string; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; lean?: number; cs?: string[]; load?: number; sq?: number; pilot?: boolean; tray?: boolean; hop?: number; dial?: number};
export const RIM = -226;
export const FK = 0.44;
/** Farah's balloon. x,y = the ground under the tray it carries. p = air in the balloon (0 = lying over everybody), fire 0..1.3 */
export const Balloon: React.FC<BalloonP> = ({t, x, y, s = 1, p = 1, fire = 0.5, n = null, hit, a = 0, pose = 'farahhips', mood = 'happy2', was, since, lx = 0, ly = 0, lean = 0, cs, sq = 0, pilot = true, tray = true, hop = 0, dial = 62}) => {
  const waist = pose === 'farahwave' ? 625 : 690, gh = RULER * FK, up = p > 0.62;
  const fy = RIM + (FEET[pose][1] - waist) * FK, X0 = pose === 'farahwave' ? 14 : pose === 'farahflame' ? 12 : 0, hand = at('farahflame', X0, fy, gh, 105, 150, lean);
  const rope = `M-158 ${RIM + 8}L${-mix(120, 74, p)} ${mix(-420, -636, p)}M158 ${RIM + 8}L${mix(120, 74, p)} ${mix(-420, -636, p)}`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (1 + sq * 0.6)} ${s * (1 - sq)})`} strokeLinejoin="round" strokeLinecap="round">
      <path d={`M-120 ${RIM + 8}L-40 -640M120 ${RIM + 8}L40 -640`} stroke="#a98254" strokeWidth={5} opacity={p} />
      {up && <Envelope t={t} p={p} cs={cs} />}
      {up && <Fire t={t} x={0} y={-612} h={fire * 210} />}
      {p > 0.3 && (
        <g opacity={cl((p - 0.3) * 4)}>
          <path d="M-88 -640Q0 -622 88 -640" fill="none" stroke={LINE} strokeWidth={12} /><path d="M-88 -640Q0 -622 88 -640" fill="none" stroke="url(#brass)" strokeWidth={6} />
          <path d="M-74 -632L-44 -598H44L74 -632" fill="none" stroke={LINE} strokeWidth={7} /><rect x={-46} y={-616} width={92} height={30} rx={10} fill="url(#steel)" stroke={LINE} strokeWidth={5} /><path d="M-34 -604H34" stroke="#7a93a6" strokeWidth={4} />
        </g>
      )}
      {pilot && <Kid t={t} id={pose} x={X0} y={fy} gh={gh} mood={mood} was={was} since={since} lx={lx} ly={ly} lean={lean} cut={waist + 70} seed={0.2} />}
      {pilot && pose === 'farahflame' && up && <g><path d={`M-40 -590Q${mix(-40, hand[0], 0.4)} ${mix(-590, hand[1], 0.6)} ${hand[0]} ${hand[1] + 6}`} fill="none" stroke={LINE} strokeWidth={7} /><path d={`M-40 -590Q${mix(-40, hand[0], 0.4)} ${mix(-590, hand[1], 0.6)} ${hand[0]} ${hand[1] - 10}`} fill="none" stroke="#e4583f" strokeWidth={3.5} /><path d={`M${hand[0]} ${hand[1] + 12}v26`} stroke={LINE} strokeWidth={7} /><circle cx={hand[0]} cy={hand[1] + 44} r={11} fill="#e4583f" stroke={LINE} strokeWidth={4} /></g>}
      <path d={rope} stroke={LINE} strokeWidth={9} fill="none" opacity={cl((p - 0.2) * 3)} /><path d={rope} stroke="#e6c48d" strokeWidth={4.5} fill="none" opacity={cl((p - 0.2) * 3)} />
      {tray && (
        <g>
          <path d="M-204 -34H204L194 0H-194Z" fill="url(#woodT)" stroke={LINE} strokeWidth={5} />
          {[-2, -1, 0, 1, 2].map((i) => <g key={i} transform={`translate(${i * 78} ${-50 - Math.abs(Math.sin(hop * 9 + i)) * hop * 10}) scale(0.82)`}><use href="#pk" /></g>)}
          <path d="M-208 -38H208V-24H-208Z" fill="#d1924f" stroke={LINE} strokeWidth={4} />
        </g>
      )}
      <g>
        <path d={`M-164 ${RIM}H164L146 -66H-146Z`} fill="url(#wicker)" stroke={LINE} strokeWidth={6} />
        {[0, 1, 2, 3, 4, 5].map((r) => [...Array(11)].map((_, i) => <path key={r + '-' + i} d={`M${-146 + i * 28 + (r % 2) * 13} ${RIM + 32 + r * 20}q10 -9 20 0`} fill="none" stroke="#8a5521" strokeWidth={3.4} opacity={0.55} />))}
        <rect x={-174} y={RIM - 12} width={348} height={26} rx={13} fill="#8d4b2a" stroke={LINE} strokeWidth={5} /><path d={`M-160 ${RIM - 5}H150`} stroke="#d08a5a" strokeWidth={5} />
        <Dial t={t} x={0} y={dial > 62 ? -140 : -134} r={dial} n={n} hit={hit} />
      </g>
      {!up && <Envelope t={t} p={p} cs={cs} />}
    </g>
  );
};
/** small balloons that keep the sky busy */
export const Far: React.FC<{t: number; x: number; y: number; s: number; cs: string[]}> = ({t, x, y, s, cs}) => <Balloon t={t} x={x} y={y} s={s} cs={cs} pilot={false} a={sn(t, 5, x) * 2} fire={0.4} n={-1} />;

/* ================= SKY FOLK ================= */
export const Eagle: React.FC<{t: number; x: number; y: number; s?: number; flap?: number; turn?: number; wide?: number; a?: number; beak?: number; droop?: number}> = ({t, x, y, s = 1, flap = 1, turn = 1, wide = 0, a = 0, beak = 0, droop = 0}) => {
  const w = Math.sin(t * 9) * 30 * flap + droop * 40;
  const wing = (d: number) => (
    <g transform={`translate(${d * 52} -14) scale(${d} 1) rotate(${w})`}>
      <path d="M-20 -26Q70 -96 190 -76Q250 -62 286 -14Q250 -28 236 -18Q250 -2 246 16Q220 -8 200 4Q210 18 202 34Q176 8 156 20Q160 34 148 46Q110 22 60 40Q10 46 -20 26Z" fill="url(#eagleG)" stroke={LINE} strokeWidth={6} />
      <path d="M20 -20Q90 -62 180 -50M16 4Q80 -26 150 -18" fill="none" stroke="#5f3b20" strokeWidth={5} opacity={0.6} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      {[-1, 1].map((d) => <g key={d}>{wing(d)}</g>)}
      <path d="M-34 60L-52 128L-18 112L0 138L18 112L52 128L34 60Z" fill="#fff" stroke={LINE} strokeWidth={6} />
      <path d="M-60 -20Q-66 60 0 92Q66 60 60 -20Q0 -60 -60 -20Z" fill="url(#eagleG)" stroke={LINE} strokeWidth={6} />
      <path d="M-24 20q10 12 20 0M6 22q10 12 20 0M-10 46q10 12 20 0" fill="none" stroke="#5f3b20" strokeWidth={5} />
      <path d="M-22 88l-6 22M22 88l6 22" stroke="#f0a529" strokeWidth={9} />
      <g transform={`translate(0 -66) rotate(${turn * 4})`}>
        <path d="M-62 30Q-74 -58 0 -66Q74 -58 62 30L44 20L30 42L12 26L0 46L-12 26L-30 42L-44 20Z" fill="url(#wool)" stroke={LINE} strokeWidth={6} />
        {[-1, 1].map((d) => { const r = 19 + wide * 10; return <g key={d} transform={`translate(${d * 27 + turn * 13} -18)`}><circle r={r} fill="#fff" stroke={LINE} strokeWidth={5} /><circle cx={turn * 7 * (1 - wide * 0.4)} cy={2} r={8 - wide * 3} fill="#2a1a26" /><path d={`M${-r - 3} ${-r + 3 - wide * 14}l${2 * r + 4} ${-d * (wide > 0.4 ? -2 : 9)}`} stroke={LINE} strokeWidth={8} opacity={1} /></g>; })}
        <path d={`M${turn * 14 - 20} 6Q${turn * 30} -10 ${turn * 14 + 22} 6Q${turn * 44} 20 ${turn * 26} ${44}Q${turn * 20} 30 ${turn * 14 - 12} 28Z`} fill="#ffbe3a" stroke={LINE} strokeWidth={5} />
        {beak > 0 && <path d={`M${turn * 14 - 14} 26Q${turn * 14} ${40 + beak * 34} ${turn * 14 + 18} 28Z`} fill="#c9452f" stroke={LINE} strokeWidth={5} />}
      </g>
    </g>
  );
};
export const Moon: React.FC<{t: number; x: number; y: number; r: number; hit: number}> = ({t, x, y, r, hit}) => {
  const k = t < hit ? 0 : 1, w = ring(t, hit, 30, 5);
  return (
    <g transform={`translate(${x + w * r * 0.12} ${y - bump(t, hit, hit + 0.3) * r * 0.16}) rotate(${w * 9}) scale(${r / 100})`} strokeLinecap="round" strokeLinejoin="round">
      <circle r={132} fill="#fff6c9" opacity={0.5} /><circle r={100} fill="url(#moonG)" stroke="#b99a4a" strokeWidth={6} />
      <circle cx={-56} cy={-46} r={16} fill="#e6d08e" /><circle cx={62} cy={36} r={12} fill="#e6d08e" /><circle cx={-60} cy={46} r={10} fill="#e6d08e" /><circle cx={30} cy={-70} r={9} fill="#e6d08e" />
      {k ? <path d="M-50 -22L-22 -10L-50 4M50 -22L22 -10L50 4" fill="none" stroke={LINE} strokeWidth={9} /> : <path d="M-52 -10Q-36 6 -20 -10M20 -10Q36 6 52 -10" fill="none" stroke={LINE} strokeWidth={8} />}
      {k ? <ellipse cx={0} cy={40} rx={19} ry={22} fill="#7a2436" stroke={LINE} strokeWidth={6} /> : <path d="M-22 30Q0 46 22 30" fill="none" stroke={LINE} strokeWidth={8} />}
      <ellipse cx={-48} cy={20} rx={13} ry={8} fill="#ffa98a" opacity={0.6} /><ellipse cx={48} cy={20} rx={13} ry={8} fill="#ffa98a" opacity={0.6} />
      {k ? <g transform="translate(-14 96)"><path d="M-22 0Q-22 24 0 24Q22 24 22 0Z" fill="#ffb7a0" stroke="#b99a4a" strokeWidth={5} /></g> : null}
    </g>
  );
};
export const Cloud: React.FC<{x: number; y: number; s?: number; o?: number; c?: string}> = ({x, y, s = 1, o = 1, c = '#ffffff'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M-190 34Q-240 30 -226 -10Q-206 -46 -160 -34Q-140 -96 -70 -84Q-30 -130 34 -98Q92 -110 108 -56Q170 -66 184 -16Q216 28 160 34Z" fill={c} /><path d="M-190 34Q-216 32 -224 10Q-120 30 188 6Q190 32 160 34Z" fill="#cfe4f6" opacity={0.8} /></g>
);

/* ================= PROPS ================= */
/** a small paper flag on a stick, stuck in the butter: x,y = where the stick goes in */
export const Flag: React.FC<{t: number; a: number; b?: number; x: number; y: number; q: string; s?: number; c?: string; h?: number; flip?: boolean}> = ({t, a, b = 1e9, x, y, q, s = 60, c = '#e4583f', h = 118, flip}) => {
  if (t < a || t > b) return null;
  const k = pr(t, a, a + 0.34, back) * (1 - pr(t, b - 0.2, b, ei)), w = Math.max(s * 1.9, q.length * s * 0.66 + s * 0.9), z = fit(q, s, w - s * 0.4), f = flip ? -1 : 1, wv = sn(t, 1.5) * 5, H = s * 1.36;
  return (
    <g transform={`translate(${x} ${y}) rotate(${ring(t, a + 0.2, 20, 4) * 12}) scale(${k})`} strokeLinejoin="round" strokeLinecap="round">
      <path d={`M0 0V${-h - H}`} stroke={LINE} strokeWidth={13} /><path d={`M0 0V${-h - H}`} stroke="#f3dca8" strokeWidth={6.5} /><ellipse cx={0} cy={0} rx={13} ry={5} fill="#8a5a12" opacity={0.6} />
      <path d={`M0 ${-h - H}Q${f * w * 0.5} ${-h - H - 12 + wv} ${f * w} ${-h - H + wv * 0.4}L${f * (w - 18)} ${-h - H / 2 + wv * 0.4}L${f * w} ${-h + wv * 0.4}Q${f * w * 0.5} ${-h - 12 + wv} 0 ${-h}Z`} fill={c} stroke={LINE} strokeWidth={5} />
      <Txt x={(f * (w - 10)) / 2} y={-h - H / 2 + z * 0.35 - 6 + wv * 0.5} s={z} c={CREAM}>{q}</Txt>
    </g>
  );
};
/** a school slate in a wooden frame; children are drawn from its middle */
export const Slate: React.FC<{x: number; y: number; w: number; h: number; k?: number; a?: number; children?: any; stand?: boolean}> = ({x, y, w, h, k = 1, a = 0, children, stand}) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`} strokeLinejoin="round" strokeLinecap="round">
    {stand && <path d={`M${-w * 0.28} ${h * 0.4}L${-w * 0.4} ${h * 0.5 + 330}M${w * 0.28} ${h * 0.4}L${w * 0.4} ${h * 0.5 + 330}`} stroke={LINE} strokeWidth={24} />}{stand && <path d={`M${-w * 0.28} ${h * 0.4}L${-w * 0.4} ${h * 0.5 + 330}M${w * 0.28} ${h * 0.4}L${w * 0.4} ${h * 0.5 + 330}`} stroke="#c98647" strokeWidth={14} />}
    <rect x={-w / 2 - 14} y={-h / 2 - 6} width={w + 28} height={h + 28} rx={20} fill="#2b1a10" opacity={0.25} />
    <rect x={-w / 2 - 20} y={-h / 2 - 20} width={w + 40} height={h + 40} rx={20} fill="url(#woodT)" stroke={LINE} strokeWidth={6} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill="#2f6470" stroke={LINE} strokeWidth={5} /><path d={`M${-w / 2 + 16} ${-h / 2 + 22}L${-w / 2 + 70} ${-h / 2 + 12}M${w / 2 - 90} ${h / 2 - 16}L${w / 2 - 20} ${h / 2 - 28}`} stroke="#fff" strokeWidth={7} opacity={0.16} />
    {children}
  </g>
);
/** a sheet of paper whose lower corner may be gone: eaten 0..1 */
export const Paper: React.FC<{w: number; h: number; id?: string; eaten?: number; children?: any; lines?: boolean}> = ({w, h, eaten = 0, children, lines}) => {
  const id = uid();
  return (
    <g>
      <mask id={id} maskUnits="userSpaceOnUse" x={-w} y={-h} width={w * 2} height={h * 2}><rect x={-w} y={-h} width={w * 2} height={h * 2} fill="#fff" />{[...Array(Math.floor(eaten * 9))].map((_, i) => <circle key={i} cx={w / 2 - (i % 3) * w * 0.36} cy={h / 2 - Math.floor(i / 3) * h * 0.36} r={w * 0.25} fill="#000" />)}</mask>
      <g mask={eaten > 0 ? `url(#${id})` : undefined}>
        <rect x={-w / 2 + 6} y={-h / 2 + 10} width={w} height={h} rx={6} fill="#2b1a10" opacity={0.18} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill="url(#paperG)" stroke={LINE} strokeWidth={4.5} />
        {lines && [-0.25, 0, 0.25].map((q) => <path key={q} d={`M${-w * 0.4} ${h * q}H${w * 0.4}`} stroke="#a9cbe6" strokeWidth={5} />)}
        {children}
      </g>
    </g>
  );
};
export const Bucket: React.FC<{x: number; y: number; s?: number; front?: boolean}> = ({x, y, s = 1, front}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {front ? <g><path d="M-108 -150L-84 0Q0 22 84 0L108 -150Q0 -118 -108 -150Z" fill="url(#steel)" stroke={LINE} strokeWidth={6} /><path d="M-99 -96Q0 -66 99 -96M-90 -42Q0 -14 90 -42" fill="none" stroke="#7a93a6" strokeWidth={6} /></g>
      : <g><path d="M-104 -158Q-80 -270 0 -272Q80 -270 104 -158" fill="none" stroke={LINE} strokeWidth={9} opacity={0} /><ellipse cx={0} cy={-150} rx={108} ry={30} fill="#5c7486" stroke={LINE} strokeWidth={6} /></g>}
  </g>
);
export const Bunting: React.FC<{t: number; x0: number; y0: number; x1: number; y1: number; sag?: number; n?: number; s?: number}> = ({t, x0, y0, x1, y1, sag = 70, n = 12, s = 1}) => {
  const f = (u: number): P => [mix(x0, x1, u), mix(y0, y1, u) + sag * 4 * u * (1 - u)], cs = ['#e4583f', '#ffc53d', '#3fa9c4', '#7cc46a', '#f58ab0'];
  return <g strokeLinejoin="round"><path d={`M${x0} ${y0}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + sag * 2} ${x1} ${y1}`} fill="none" stroke={LINE} strokeWidth={4} />{[...Array(n)].map((_, i) => { const [x, y] = f((i + 0.5) / n); return <path key={i} transform={`translate(${x} ${y}) rotate(${sn(t, 1.1, i * 0.17) * 9}) scale(${s})`} d="M-20 0H20L0 46Z" fill={cs[i % 5]} stroke={LINE} strokeWidth={3.5} />; })}</g>;
};
export const Drum: React.FC<{x: number; y: number; s?: number; k?: number}> = ({x, y, s = 1, k = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + k * 0.05)} ${s * (1 - k * 0.08)})`} strokeLinejoin="round"><path d="M-70 -84V-10Q0 24 70 -10V-84Z" fill="#e4583f" stroke={LINE} strokeWidth={5} /><path d="M-70 -70L-44 -4L-20 -66L0 6L22 -66L46 -4L70 -70" fill="none" stroke="#ffd84a" strokeWidth={5} /><ellipse cx={0} cy={-84} rx={70} ry={20} fill="#fff6e0" stroke={LINE} strokeWidth={5} /></g>
);
/** dust, or a puff of air */
export const Dust: React.FC<{t: number; a: number; x: number; y: number; r?: number; n?: number; c?: string; d?: number; w?: number}> = ({t, a, x, y, r = 60, n = 9, c = '#fff8e6', d = 0.8, w = 260}) => {
  const p = (t - a) / d;
  if (p <= 0 || p >= 1) return null;
  return <g>{[...Array(n)].map((_, i) => { const q = (i / (n - 1)) * 2 - 1; return <circle key={i} cx={x + q * w * eo(p)} cy={y - (1 - q * q) * r * 0.7 * eo(p) - rnd(i) * 18} r={r * (0.4 + rnd(i * 3) * 0.5) * (1 - p) * (0.5 + p)} fill={c} opacity={0.9 * (1 - p)} />; })}</g>;
};
/** rope between two points, with slack */
export const Rope: React.FC<{a: P; b: P; sag?: number; w?: number}> = ({a, b, sag = 0, w = 12}) => {
  const d = `M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + sag} ${b[0]} ${b[1]}`;
  return <g fill="none" strokeLinecap="round"><path d={d} stroke={LINE} strokeWidth={w} /><path d={d} stroke="#e6c48d" strokeWidth={w * 0.55} strokeDasharray={`${w} ${w * 0.35}`} /></g>;
};
