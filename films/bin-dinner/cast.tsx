// The cast, props and sets of this film. People and places are painted (pictures.json). Both bins, all the waste, the flies, the
// roses and the underground are drawn here, in the paintings' own manner: brown outline, light from the upper left, crisp shade.
import React from 'react';
import {PaintedFace, type Head} from './faces';
import {Pic, back, blink, cl, eio, mix, pr, rnd, sc, sn, type Mood, type P, type View} from '@kit';
import {Txt, fit} from './text';

export const INK = '#43291c', NAVY = '#17324d';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
/** 0 before a, up in the middle, 0 after b */
export const bump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));
/** a springy wobble that starts at a and dies down */
export const ring = (t: number, a: number, size = 1, w = 16, die = 5) => (t < a ? 0 : Math.sin((t - a) * w) * Math.exp(-(t - a) * die) * size);
/** a throw: the point between two places at p = 0..1, h high */
export const arc = (a: P, b: P, h: number, p: number): P => [mix(a[0], b[0], p), mix(a[1], b[1], p) - 4 * h * p * (1 - p)];
/** food goes into a mouth from the side, never across the eyes: d = 1 from the right, -1 from the left */
export const into = (a: P, m: P, p: number, d = 1): P => { const q: P = [m[0] + d * 250, m[1] - 26], u = 1 - p; return [u * u * a[0] + 2 * u * p * q[0] + p * p * m[0], u * u * a[1] + 2 * u * p * q[1] + p * p * (m[1] + 14)]; };
/** a mouth that talks */
export const talk = (t: number, a: number, b: number) => (t < a || t > b ? 0 : (0.12 + 0.34 * Math.abs(Math.sin(t * 12.4) * Math.sin(t * 5.1 + 1))) * cl((t - a) / 0.08) * cl((b - t) / 0.08));

/* ==== the painted people, measured in ART-NOTES.md ==== */
export const HEADS: Record<string, Head> = {
  kavyatray: {x: 470, y: 242, r: 112, nose: 46, lips: 75, skin: '#d28a58', build: 'child'},
  kavyaduck: {x: 328, y: 248, r: 112, nose: 46, lips: 75, skin: '#d28a58', build: 'child'},
  kavyaask: {x: 303, y: 258, r: 100, nose: 46, lips: 74, turn: 22, tilt: 3, skin: '#d28a58', build: 'child'},
  kavyapoint: {x: 588, y: 242, r: 112, nose: 46, lips: 75, skin: '#d28a58', build: 'child'},
  kavyajoy: {x: 256, y: 240, r: 106, nose: 42, lips: 68, turn: 14, tilt: -4, skin: '#d28a58', build: 'child'},
  kavyathink: {x: 200, y: 240, r: 112, nose: 42, lips: 66, tilt: -8, skin: '#d28a58', build: 'child'},
  chefshock: {x: 510, y: 332, r: 104, nose: 40, lips: 108, skin: '#d08a5c', build: 'man', own: true},
  cheflaugh: {x: 243, y: 335, r: 104, nose: 40, lips: 108, turn: -20, skin: '#d08a5c', build: 'man', own: true},
};
const FEET = {kavyatray: [467, 1245], kavyaduck: [327, 1147], kavyaask: [200, 1227], kavyapoint: [586, 1245], kavyajoy: [323, 1233], kavyathink: [219, 1249], chefshock: [509, 1319], cheflaugh: [309, 1286]} as const;
export type Id = keyof typeof FEET;
export const KS = 0.42; // Kavya's size on the terrace; the chef is a grown man
const size = (id: Id) => (id.startsWith('chef') ? 1.43 : 1);
/** x,y = between the feet. Nobody walks: they act with lean, dip and hop. hat = things drawn on top, in the picture's own pixels */
export const Kid: React.FC<{t: number; id: Id; x: number; y: number; k?: number; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; lean?: number; dip?: number; seed?: number; flip?: boolean; shade?: number; children?: any}> = ({t, id, x, y, k: k0 = KS, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0, lean = 0, dip = 0, seed = 0.5, flip, shade = 0.26, children}) => {
  const W = 1 / sc(id, 1), k = k0 * size(id), f = flip ? -1 : 1, [fx, fy] = FEET[id];
  return (
    <g>
      <ellipse cx={x + 12} cy={y + 2} rx={(id.startsWith('chef') ? 190 : 150) * k} ry={30 * k} fill="#5b4a6b" opacity={shade} />
      <g transform={`translate(${x} ${y}) scale(${f} 1) skewX(${-lean}) scale(${k * (1 + dip * 0.3)} ${k * (1 - dip) * (1 + sn(t, 2.8, seed) * 0.003)}) translate(${-fx} ${-fy})`}>
        <Pic id={id} x={0} y={0} w={W} />
        <PaintedFace t={t} head={HEADS[id]} mood={mood} was={was} p={pr(t, since, since + 0.22, eio)} lx={lx * f} ly={ly} seed={seed} />
        {children}
      </g>
    </g>
  );
};
/** where a pixel of a person's picture lands */
export const at = (id: Id, x: number, y: number, [px, py]: P, flip = false, k0 = KS): P => {
  const k = k0 * size(id), [fx, fy] = FEET[id];
  return [x + (px - fx) * k * (flip ? -1 : 1), y - (fy - py) * k];
};

/* ---- colours; one <Paint/> in every scene ---- */
const G2: React.FC<{id: string; c: string[]}> = ({id, c}) => (
  <radialGradient id={id} cx=".34" cy=".24" r=".95">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</radialGradient>
);
const V2: React.FC<{id: string; c: string[]; h?: boolean}> = ({id, c, h}) => (
  <linearGradient id={id} x1="0" x2={h ? 1 : 0} y1="0" y2={h ? 0 : 1}>{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</linearGradient>
);
export const Paint: React.FC = () => (
  <defs>
    <V2 id="gBody" h c={['#7fd07a', '#4fb35c', '#3a9850', '#2b7a43']} />
    <V2 id="gLid" c={['#a5e08c', '#5fbd63', '#3c9a50']} />
    <V2 id="bBody" h c={['#86c6f7', '#4f9fe6', '#3a82cf', '#2a65ab']} />
    <V2 id="bLid" c={['#b5defd', '#64adee', '#3b84d1']} />
    <V2 id="brass" c={['#fff0b0', '#efc05a', '#b5802a']} />
    <V2 id="steel" c={['#ffffff', '#d3dde6', '#93a5b5']} />
    <V2 id="steelH" h c={['#aebdca', '#ffffff', '#d5dfe8', '#8c9eae']} />
    <V2 id="cloth" c={['#ffffff', '#f6f3f4', '#d9d5e2']} />
    <V2 id="wood" c={['#d9a566', '#b87b3f', '#8d5729']} />
    <V2 id="coral" c={['#f79a86', '#e8695a', '#bd443b']} />
    <G2 id="banana" c={['#fff19a', '#fbd23c', '#d99a1c']} />
    <G2 id="onion" c={['#f6c48a', '#d98549', '#a5542c']} />
    <G2 id="shell" c={['#fffaf0', '#f6e0c4', '#d5ae86']} />
    <G2 id="dry" c={['#eeb25a', '#cf8234', '#94521f']} />
    <V2 id="fresh" h c={['#69a944', '#a6cf5c', '#4d8a39']} />
    <V2 id="pet" h c={['#a8dcf2', '#effbff', '#c5eafa', '#7fbfdf']} />
    <V2 id="glass" h c={['#b9e6d6', '#f2fffa', '#cdeee2', '#8fcdb8']} />
    <G2 id="flyb" c={['#8d8fd0', '#54509a', '#322c66']} />
    <G2 id="rosec" c={['#ffb9a8', '#f4796d', '#cf4a4c']} />
    <G2 id="rosey" c={['#fff0a8', '#f9cd4a', '#d99a24']} />
    <V2 id="soil" c={['#9a6a42', '#7d5132', '#623c25']} />
    <V2 id="soil2" c={['#5b3a26', '#46291a', '#381f14']} />
    <V2 id="mach" c={['#ffe08a', '#f7c144', '#dc9a22']} />
    <G2 id="mess" c={['#c9b487', '#a08a5c', '#6f6440']} />
    <linearGradient id="sweep" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
    <V2 id="gold" c={['#ffe9a0', '#e9ae3c', '#a8701c']} />
  </defs>
);

/* ---- places ---- */
const pin = (v: View) => {
  const z = Math.max(1.02, v.z);
  return {z, cx: 960 + cl(v.cx - 960, -(1050 - 960 / z), 1050 - 960 / z), cy: 540 + cl(v.cy - 540, -(588 - 540 / z), 588 - 540 / z)};
};
/** a painted place with the action pinned to it. Close up, the painting goes softly out of focus like a real lens.
 *  to, p: a second painting of the same view that fades in (evening) */
export const Set: React.FC<{id: string; v: View; blur?: number; r?: number; over?: any; children?: any}> = ({id, v, blur, r = 0, over, children}) => {
  const f = pin(v), b = blur ?? cl((f.z - 1.4) / 0.6);
  return (
    <g transform={`translate(960 540) rotate(${r}) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>
      {b < 1 && <Pic id={id} x={-96} y={-54} w={2112} />}
      {b > 0 && <Pic id={id + '_blur'} x={-96} y={-54} w={2112} op={b} />}
      {over}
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
/** soft air in front of the camera: blurred rose leaves in the corners */
export const Front: React.FC<{t: number; o?: number}> = ({t, o = 1}) => (
  <g opacity={o}>
    {[[-20, 1100, 1.5, -20], [1950, 1110, 1.5, 22]].map(([x, y, s, a], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${a + sn(t, 4.2, i * 0.3) * 2}) scale(${s})`}>
        <Leaf x={-60} y={-30} s={1} a={-50} c="fresh" /><Leaf x={50} y={-40} s={1} a={40} c="fresh" />
        <Rose x={0} y={-60} r={50} t={t} />
      </g>
    ))}
  </g>
);

/* ==== a gloved hand ==== f = the fingers' directions in degrees (0 = up), th = the thumb */
export type Hand = {x: number; y: number; a?: number; f?: number[]; th?: number};
export const FIST: number[] = [], OPEN = [-34, -12, 11, 33], ONE = [-4], TWO = [-16, 12], THREE = [-26, 0, 26];
export const Glove: React.FC<Hand & {s?: number; flip?: boolean}> = ({x, y, a = 0, f = OPEN, th = 62, s = 1, flip}) => {
  const tuck = th > 360, fg = [...f.map((q) => [q, tuck ? 58 : 52, 17]), ...(tuck ? [] : [[th, 36, 17]])]; // tuck: the thumb lies folded on the palm, so a child counts only the fingers
  const line = ([q, l]: number[]) => `M0 0L${Math.sin((q * Math.PI) / 180) * l} ${-Math.cos((q * Math.PI) / 180) * l}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${a})`} strokeLinecap="round">
      <g stroke={INK} fill={INK}>{fg.map((q, i) => <path key={i} d={line(q)} strokeWidth={q[2] + 9} />)}<circle r={27} /></g>
      <g stroke="#fffdf8" fill="#fffdf8">{fg.map((q, i) => <path key={i} d={line(q)} strokeWidth={q[2]} />)}<circle r={22.5} /></g>
      {f.length < 3 && [-9, 3, 14].slice(f.length).map((q) => <path key={q} d={`M${q} -16q4 7 1 13`} stroke="#b9b2c4" strokeWidth={3.4} fill="none" />)}
      {tuck && <path d="M-17 8Q-4 -2 9 5" stroke="#b9b2c4" strokeWidth={5} fill="none" />}
      <path d="M-14 13Q0 23 15 12" stroke="#cfc8d8" strokeWidth={5} fill="none" />
    </g>
  );
};

/* ==== THE BINS ==== the lid is the upper jaw, the eyes sit on it. 0,0 = the ground between the wheels; about 515 high, 330 wide */
export const BS = 0.85, GX = 545, BX = 1375, BY = 1004; // their places on the terrace: green on the viewer's left, blue on the right
export type BinP = {t: number; kind: 'green' | 'blue'; x: number; y?: number; s?: number; open?: number; lx?: number; ly?: number; lid?: number; happy?: boolean; brow?: number; wide?: number; pup?: number; puff?: number; gulp?: number; lean?: number; sq?: number; hop?: number; smile?: number; hl?: Hand; hr?: Hand; plate?: boolean; napkin?: number; tongue?: number; food?: any; seed?: number; shadow?: boolean; sick?: number; gleam?: number};
export const Bin: React.FC<BinP> = ({t, kind, x, y = BY, s = BS, open = 0, lx = 0, ly = 0, lid = 0, happy, brow = 0, wide = 1, pup = 1, puff = 0, gulp = -1, lean = 0, sq = 0, hop = 0, smile = 0.6, hl, hr, plate = true, napkin = 1, tongue = 0, food, seed = 0, shadow = true, sick = 0, gleam = 0}) => {
  const id = React.useId().replace(/\W/g, ''), G = kind === 'green', o = cl(open, 0, 1.25), up = o * 150, ink = G ? '#1f4a2c' : '#1b3c69', dark = G ? '#2f7f47' : '#2c6ab0', B = `url(#${G ? 'gBody' : 'bBody'})`, LD = `url(#${G ? 'gLid' : 'bLid'})`;
  const breathe = sn(t, 2.6, seed) * 0.008, q = sq + breathe, yL = -372 - up + puff * 10, shut = Math.max(cl(lid), blink(t, seed + (G ? 0.3 : 1.1)) * (happy ? 0 : 1));
  const L: Hand = {x: -178, y: -168 + sn(t, 2.6, seed) * 4, a: -168, f: OPEN, th: -60, ...hl}, R: Hand = {x: 178, y: -168 + sn(t, 2.6, seed) * 4, a: 168, f: OPEN, th: 60, ...hr};
  const arm = (d: number, h: Hand) => {
    const sx = d * 132, sy = -272, ex = h.x, ey = h.y, far = Math.hypot(ex - sx, ey - sy), bend = Math.max(20, 150 - far * 0.45), mx = (sx + ex) / 2 + d * bend * 0.75, my = (sy + ey) / 2 + bend * 0.7;
    return `M${sx} ${sy}Q${mx.toFixed(1)} ${my.toFixed(1)} ${ex} ${ey}`;
  };
  const eye = (d: number) => {
    const ex = d * 54, ey = -88, r = 45 * wide, p = 0.56 * pup;
    return (
      <g key={d} transform={`translate(${ex} ${ey})`}>
        {happy ? (
          <g><circle r={r} fill={LD} stroke={ink} strokeWidth={7} /><path d={`M${-r * 0.58} ${r * 0.16}Q0 ${-r * 0.62} ${r * 0.58} ${r * 0.16}`} fill="none" stroke={ink} strokeWidth={10} strokeLinecap="round" /></g>
        ) : (
          <g>
            <clipPath id={`e${id}${d + 1}`}><circle r={r} /></clipPath>
            <circle r={r} fill="#fffef8" stroke={ink} strokeWidth={8} />
            <g clipPath={`url(#e${id}${d + 1})`}>
              <circle cx={lx * r * 0.42} cy={ly * r * 0.42} r={r * p} fill="#2a1a2e" />
              <circle cx={lx * r * 0.42 - r * p * 0.32} cy={ly * r * 0.42 - r * p * 0.36} r={r * p * 0.34} fill="#fff" />
              <circle cx={lx * r * 0.42 + r * p * 0.36} cy={ly * r * 0.42 + r * p * 0.38} r={r * p * 0.15} fill="#fff" />
              <path d={`M${-r - 6} ${-r - 6}H${r + 6}V${-r + 2 * r * shut * 1.02 - brow * d * -10}L${-r - 6} ${-r + 2 * r * shut * 1.02 + brow * d * -10}Z`} fill={LD} stroke={ink} strokeWidth={6} opacity={shut > 0.02 || brow ? 1 : 0} />
            </g>
            <circle r={r} fill="none" stroke={ink} strokeWidth={7} />
          </g>
        )}
        {G ? <path d={`M${-30} ${-r - 13 - (wide - 1) * 30}Q0 ${-r - 27 - (wide - 1) * 30} 30 ${-r - 13 - (wide - 1) * 30}`} transform={`rotate(${brow * d * 20})`} stroke="#1f5a30" strokeWidth={14} strokeLinecap="round" fill="none" />
          : <path d={`M${-26} ${-r - 14 - (wide - 1) * 30}Q0 ${-r - 25 - (wide - 1) * 30} 26 ${-r - 14 - (wide - 1) * 30}`} transform={`rotate(${brow * d * 20})`} stroke="#1c477f" strokeWidth={9} strokeLinecap="round" fill="none" />}
        {!G && d === 1 && <g fill="none"><circle r={r + 8} stroke={INK} strokeWidth={12} /><circle r={r + 8} stroke="#f2c65c" strokeWidth={6.5} /><path d={`M${-r * 0.5} ${-r * 0.6}l12 -10`} stroke="#fff" strokeWidth={6} strokeLinecap="round" /></g>}
      </g>
    );
  };
  return (
    <g>
      {shadow && <ellipse cx={x + 14} cy={y + 4} rx={175 * s * (1 - hop * 0.0015)} ry={24 * s} fill="#5b4a6b" opacity={0.28} />}
      <g transform={`translate(${x} ${y - hop}) scale(${s}) rotate(${lean}) scale(${1 - q * 0.7} ${1 + q})`} strokeLinejoin="round" strokeLinecap="round">
        {[-84, 84].map((w) => <g key={w} transform={`translate(${w} -20) rotate(${(x / 17) * 57.3})`}><circle r={20} fill="#3c3442" stroke={INK} strokeWidth={5} /><circle r={8} fill="url(#steel)" /><path d="M-13 0H13" stroke="#8d8398" strokeWidth={4} /></g>)}
        {gulp >= 0 && gulp < 1 && <ellipse cy={mix(-330, -90, gulp)} rx={mix(146, 126, gulp) + 34 * Math.sin(gulp * Math.PI)} ry={52} fill={B} stroke={ink} strokeWidth={7} />}
        <path d="M-142 -352H142L119 -38Q117 -20 100 -20H-100Q-117 -20 -119 -38Z" fill={B} stroke={ink} strokeWidth={8} />
        <path d="M-108 -336L-92 -40M108 -336L92 -40" stroke={dark} strokeWidth={7} opacity={0.55} />
        <path d="M-126 -330L-107 -50" stroke="#fff" strokeWidth={9} opacity={0.38} />
        {/* the mouth */}
        {(o > 0.015 || food) && (
          <g>
            <clipPath id={'m' + id}><path d={`M-146 -352L-150 ${yL + 6}H150L146 -352Z`} /></clipPath>
            <path d={`M-146 -352Q-136 ${(yL - 352) / 2} -150 ${yL + 6}H150Q136 ${(yL - 352) / 2} 146 -352Z`} fill={G ? '#6b2036' : '#5c2145'} stroke={ink} strokeWidth={8} />
            <g clipPath={`url(#m${id})`}>
              <ellipse cy={-352 - up * 0.35} rx={104} ry={Math.max(4, up * 0.5)} fill="#3d1024" opacity={0.75} />
              <ellipse cx={sn(t, 0.9) * 4} cy={-344 + 8 * (1 - o)} rx={92} ry={24 + 26 * o} fill="#f07f86" stroke="#b84a5c" strokeWidth={5} />
              <path d={`M0 ${-368 - 16 * o}V-340`} stroke="#c65b69" strokeWidth={5} />
            </g>
            {food}
          </g>
        )}
        <rect x={-160} y={-374} width={320} height={36} rx={17} fill={LD} stroke={ink} strokeWidth={8} />
        <path d="M-142 -365H120" stroke="#fff" strokeWidth={6} opacity={0.45} />
        {tongue > 0 && <path d={`M-34 -366V${-352 + 42 * tongue}Q0 ${-322 + 60 * tongue} 34 ${-352 + 42 * tongue}V-366Z`} transform={`translate(${sn(t, 0.7) * 50} 0)`} fill="#f07f86" stroke="#b84a5c" strokeWidth={6} />}
        {napkin > 0 && (
          <g transform={`translate(0 -338) scale(1 ${napkin})`}>
            {[-1, 1].map((d) => <path key={d} d={`M${d * 126} 6L${d * 172} ${-22 + sn(t, 1.9, d) * 3}Q${d * 184} 0 ${d * 168} 16ZM${d * 126} 8L${d * 160} 44Q${d * 142} 52 ${d * 128} 40Z`} fill="url(#cloth)" stroke={INK} strokeWidth={5} />)}
            <path d="M-130 -4H130Q128 16 112 22Q74 104 0 116Q-74 104 -112 22Q-128 16 -130 -4Z" fill="url(#cloth)" stroke={INK} strokeWidth={6} />
            <path d="M-94 30Q-58 88 0 98Q58 88 94 30" fill="none" stroke="#ee7a68" strokeWidth={6} />
            <path d="M-64 14Q-40 50 -26 82M58 14Q44 46 30 78M0 12V60" stroke="#c9c3d6" strokeWidth={4.5} fill="none" />
          </g>
        )}
        {plate && (
          <g transform="translate(0 -128)">
            <rect x={-113} y={-41} width={226} height={88} rx={16} fill={INK} opacity={0.25} />
            <rect x={-113} y={-46} width={226} height={88} rx={16} fill="url(#brass)" stroke={INK} strokeWidth={6} />
            <rect x={-102} y={-35} width={204} height={66} rx={10} fill="none" stroke="#a06d1e" strokeWidth={3} />
            {[-1, 1].map((d) => <circle key={d} cx={d * 94} cy={-2} r={4.5} fill="#8a5c18" />)}
            <Txt x={0} y={fit(G ? 'GREEN' : 'BLUE', 62, 166) * 0.35 - 2} s={fit(G ? 'GREEN' : 'BLUE', 62, 166)} c="#4a2a14">{G ? 'GREEN' : 'BLUE'}</Txt>
          </g>
        )}
        {/* the lid */}
        <g transform={`translate(0 ${yL}) rotate(${o > 0.02 ? 0 : sn(t, 3.7, seed) * 0.5})`}>
          {puff > 0 && [-1, 1].map((d) => <g key={d}><circle cx={d * 138} cy={14} r={62 * puff} fill={B} stroke={ink} strokeWidth={8} /><ellipse cx={d * 150} cy={8} rx={26 * puff} ry={18 * puff} fill="#ff8f8f" opacity={0.7} /></g>)}
          <path d="M-168 2Q-168 -28 -150 -36Q-118 -98 0 -100Q118 -98 150 -36Q168 -28 168 2Q168 14 154 14H-154Q-168 14 -168 2Z" fill={LD} stroke={ink} strokeWidth={8} />
          <path d="M-134 -34Q-104 -78 -40 -84" stroke="#fff" strokeWidth={9} fill="none" opacity={0.5} />
          <path d="M-150 -18H150" stroke={dark} strokeWidth={5} opacity={0.5} />
          {sick > 0 && <ellipse cy={-40} rx={120} ry={44} fill="#b6d44a" opacity={0.5 * sick} />}
          {[-1, 1].map(eye)}
          {o < 0.02 && !puff && <path d={`M-74 6Q0 ${6 + smile * 34} 74 6`} stroke={ink} strokeWidth={9} fill="none" />}
          {o < 0.02 && puff > 0 && <path d="M-22 4q22 -14 44 0" stroke={ink} strokeWidth={9} fill="none" />}
          {!G && <path d={`M104 -70Q170 -40 ${150} 40`} fill="none" stroke="#b5802a" strokeWidth={4} strokeDasharray="7 5" />}
        </g>
        {[[-1, L], [1, R]].map(([d, h]: any) => (
          <g key={d}>
            <path d={arm(d, h)} stroke={ink} strokeWidth={29} fill="none" /><path d={arm(d, h)} stroke={G ? '#4fb35c' : '#4f9fe6'} strokeWidth={17} fill="none" />
            <Glove {...h} s={0.92} />
          </g>
        ))}
        {gleam > 0 && <path d="M0 -1Q.12 -.12 1 0Q.12 .12 0 1Q-.12 .12 -1 0Q-.12 -.12 0 -1Z" transform={`translate(120 -372) scale(${52 * gleam})`} fill="#fff" />}
      </g>
    </g>
  );
};
/** where the middle of a bin's open mouth is, in the world */
export const mouth = (x: number, y = BY, s = BS, open = 0.9, lean = 0): P => {
  const h = (374 + open * 70) * s, r = (lean * Math.PI) / 180;
  return [x + Math.sin(r) * h, y - Math.cos(r) * h];
};

/* ==== WASTE ==== every piece is centred on 0,0 and about 130 big. No brands, nothing broken or sharp */
type It = {x?: number; y?: number; a?: number; s?: number};
const put = ({x = 0, y = 0, a = 0, s = 1}: It) => `translate(${x} ${y}) rotate(${a}) scale(${s})`;
const J = {strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
export const Paper: React.FC<It & {wet?: number}> = ({wet = 0, ...q}) => {
  const d = wet * 46, c = wet > 0 ? '#d6cda9' : '#f7f3e6';
  return (
    <g transform={put(q)} {...J} stroke={INK}>
      <path d={`M-70 -38Q-40 ${-46 + d * 0.2} 0 ${-40 - d * 0.1}T72 ${-38 + d * 0.5}Q${78 - d * 0.1} 6 ${74 - d * 0.2} ${36 + d}Q30 ${44 + d * 0.7} 0 ${40 + d * 0.1}T${-74 + d * 0.2} ${38 + d}Q-78 0 -70 -38Z`} fill={c} strokeWidth={6} />
      <path d={`M-52 -20H-6M12 -20H54`} stroke="#6d6a70" strokeWidth={9} opacity={1 - wet * 0.5} />
      <path d={`M12 -4H52M12 8H48M12 20H40M-52 24H-8`} stroke="#a7a3a4" strokeWidth={4.5} />
      <rect x={-52} y={-8} width={44} height={24} fill="#a9cfe0" stroke="#7b7a80" strokeWidth={3} opacity={1 - wet * 0.4} />
      <path d={`M2 -38Q-4 0 2 ${38 + d * 0.1}`} fill="none" strokeWidth={3} opacity={0.35} />
      {wet > 0 && <path d="M-40 10q14 14 30 2M20 26q16 10 30 0" stroke="#8fa9a0" strokeWidth={6} fill="none" opacity={wet * 0.7} />}
    </g>
  );
};
export const Can: React.FC<It & {t?: number; face?: 'hope' | 'happy' | 'worry' | null; lx?: number; shine?: number}> = ({t = 0, face, lx = 0, shine = 0, ...q}) => (
  <g transform={put(q)} {...J} stroke={INK} strokeWidth={6}>
    <path d="M-42 -54V50Q-42 66 0 68Q42 66 42 50V-54Z" fill="url(#steelH)" />
    <path d="M-42 -34Q0 -20 42 -34V36Q0 50 -42 36Z" fill="url(#coral)" strokeWidth={4} />
    <path d="M-42 -22Q0 -8 42 -22M-42 24Q0 38 42 24" stroke="#ffe3b0" strokeWidth={4} fill="none" />
    <ellipse cy={-54} rx={42} ry={14} fill="#77889a" /><ellipse cy={-52} rx={33} ry={9} fill="#4f5e6e" strokeWidth={3} />
    <path d="M-32 -24V30" stroke="#fff" strokeWidth={6} opacity={0.5} />
    {face && <g strokeWidth={3}>{[-15, 15].map((e) => <g key={e} transform={`translate(${e} 2) scale(1 ${1 - blink(t, 0.7)})`}><ellipse rx={11} ry={13} fill="#fff" stroke={INK} /><circle cx={lx * 4} cy={face === 'worry' ? 3 : 0} r={7} fill="#2a1a2e" stroke="none" /><circle cx={lx * 4 - 2} cy={-3} r={2.5} fill="#fff" stroke="none" /></g>)}
      <path d={face === 'worry' ? 'M-8 26Q0 19 8 26' : 'M-10 21Q0 33 10 21'} fill="none" strokeWidth={5} /></g>}
    {shine > 0 && <Glint x={28} y={-40} r={36 * shine} />}
  </g>
);
export const Bottle: React.FC<It> = (q) => (
  <g transform={put(q)} {...J} stroke="#3d6f8d" strokeWidth={6}>
    <path d="M-14 -66V-50Q-14 -40 -28 -28Q-36 -20 -36 -4V58Q-36 72 -22 72H22Q36 72 36 58V-4Q36 -20 28 -28Q14 -40 14 -50V-66Z" fill="url(#pet)" />
    <path d="M-36 6H36M-36 24H36M-36 42H36" strokeWidth={3} opacity={0.55} />
    <path d="M-22 -14V56" stroke="#fff" strokeWidth={8} opacity={0.85} />
    <rect x={-19} y={-84} width={38} height={22} rx={6} fill="#4d9fe4" stroke={INK} strokeWidth={5} />
  </g>
);
export const Jar: React.FC<It> = (q) => (
  <g transform={put(q)} {...J} stroke="#3f7d6d" strokeWidth={6}>
    <path d="M-34 -42Q-46 -34 -46 -18V48Q-46 64 -30 64H30Q46 64 46 48V-18Q46 -34 34 -42Z" fill="url(#glass)" />
    <path d="M-28 -14V44" stroke="#fff" strokeWidth={9} /><path d="M30 -10V30" stroke="#fff" strokeWidth={4} opacity={0.8} />
    <rect x={-40} y={-62} width={80} height={24} rx={7} fill="url(#gold)" stroke={INK} strokeWidth={5} />
  </g>
);
/** the banana peel. eyes makes it a sneaky actor: step = which leg is up, hush = a flap at its lips */
export const Peel: React.FC<It & {t?: number; eyes?: boolean; step?: number; lx?: number; ly?: number; old?: number; scared?: number}> = ({t = 0, eyes, step = 0, lx = 0, ly = 0, scared = 0, old = 0, ...q}) => {
  const L = Math.max(0, Math.sin(step)) * 26, R = Math.max(0, -Math.sin(step)) * 26;
  return (
    <g transform={put(q)} {...J} stroke={INK} strokeWidth={6}>
      <path d="M-6 -34C-60 -30 -92 -2 -98 36C-72 30 -50 10 -10 -6Z" fill="#fff1c0" /><path d="M6 -34C60 -30 92 -2 98 36C72 30 50 10 10 -6Z" fill="#fff1c0" />
      <path d="M-8 -38C-58 -40 -96 -8 -98 36C-82 20 -52 -4 -8 -10Z" fill="url(#banana)" /><path d="M8 -38C58 -40 96 -8 98 36C82 20 52 -4 8 -10Z" fill="url(#banana)" />
      <path d={`M-22 -30C-52 0 -56 ${40 - L} ${-46 - L * 0.3} ${74 - L}C-24 ${58 - L * 0.6} -6 30 0 -4Z`} fill="url(#banana)" />
      <path d={`M22 -30C52 0 56 ${40 - R} ${46 + R * 0.3} ${74 - R}C24 ${58 - R * 0.6} 6 30 0 -4Z`} fill="url(#banana)" />
      <path d="M-26 -36Q-26 -58 -12 -62L-10 -84Q0 -90 10 -84L12 -62Q26 -58 26 -36Q14 6 0 14Q-14 6 -26 -36Z" fill="url(#banana)" />
      <path d="M-10 -84Q0 -90 10 -84L9 -72H-9Z" fill="#7a5426" strokeWidth={4} />
      <path d="M-60 -14Q-78 0 -84 16M62 -12Q76 0 84 18M-38 24Q-42 40 -40 54M36 26Q42 40 38 54" stroke="#a8761c" strokeWidth={4} fill="none" opacity={0.6 + old * 0.4} />
      {eyes && (
        <g strokeWidth={4}>
          {[-13, 13].map((e) => <g key={e} transform={`translate(${e} -34) scale(1 ${1 - blink(t, 0.2) * (1 - scared)})`}><ellipse rx={13 + scared * 4} ry={15 + scared * 5} fill="#fff" /><circle cx={lx * 5} cy={ly * 5} r={7 - scared * 2} fill="#2a1a2e" stroke="none" /><circle cx={lx * 5 - 2} cy={ly * 5 - 3} r={2.6} fill="#fff" stroke="none" /></g>)}
          {scared > 0.5 ? <ellipse cy={-8} rx={7} ry={9} fill="#6b2036" /> : <path d="M-7 -11Q2 -5 9 -13" fill="none" />}
        </g>
      )}
    </g>
  );
};
export const Onion: React.FC<It> = (q) => (
  <g transform={put(q)} {...J} stroke="#6e3318" strokeWidth={6}>
    <path d="M-8 -78C-20 -46 -78 -34 -76 22C-72 62 -30 76 6 66C-14 40 -18 -10 4 -74Z" fill="url(#onion)" />
    <path d="M2 -76C16 -44 76 -30 72 24C66 62 36 72 6 66C28 34 26 -16 2 -76Z" fill="#f3c9a0" />
    <path d="M-10 -58C-36 -20 -44 20 -22 58M-26 -38C-60 -8 -66 22 -48 48M14 -44C44 -8 46 26 30 56M36 -20C58 4 60 24 52 42" fill="none" stroke="#a5542c" strokeWidth={3.5} opacity={0.7} />
    <path d="M-60 6Q-58 -14 -38 -28" stroke="#fff" strokeWidth={7} fill="none" opacity={0.6} />
    <path d="M-8 -78Q-14 -92 -22 -96M0 -78Q2 -94 -2 -102M4 -76Q12 -90 20 -92" fill="none" strokeWidth={5} />
  </g>
);
export const Egg: React.FC<It & {part?: 0 | 1 | 2}> = ({part = 0, ...q}) => (
  <g transform={put(q)} {...J} stroke="#8a5f3e" strokeWidth={6}>
    {part !== 2 && <g><path d="M-52 -4C-52 40 -30 62 0 62S52 40 52 -4L36 10L22 -8L6 12L-10 -8L-26 10L-38 -6Z" fill="url(#shell)" /><path d="M-36 18Q-30 42 -10 50" stroke="#fff" strokeWidth={8} fill="none" opacity={0.8} /></g>}
    {part === 2 && <g><path d="M-50 6C-50 -40 -26 -66 0 -66S50 -40 50 6L36 -8L22 10L6 -10L-10 10L-26 -8L-38 8Z" fill="url(#shell)" /><path d="M-34 -14Q-28 -42 -8 -52" stroke="#fff" strokeWidth={8} fill="none" opacity={0.8} /></g>}
  </g>
);
const LEAF = 'M0 -78C40 -58 62 -14 50 24C42 50 20 64 2 78C-18 66 -44 48 -52 22C-62 -16 -40 -58 0 -78Z';
export const Leaf: React.FC<It & {c?: 'dry' | 'fresh'}> = ({c = 'dry', ...q}) => (
  <g transform={put(q)} {...J}>
    <path d={LEAF} fill={`url(#${c})`} stroke={c === 'dry' ? '#6a3a18' : '#2f5226'} strokeWidth={6} />
    <path d="M0 -66Q6 10 2 96M2 -26L-26 -40M3 0L-34 -12M4 26L-28 22M3 -22L28 -38M4 4L34 -8M4 30L28 24" fill="none" stroke={c === 'dry' ? '#ffd88e' : '#dcee9d'} strokeWidth={4} opacity={0.85} />
  </g>
);
export const KIT = [Paper, Peel, Can, Leaf, Bottle, Onion, Jar, Egg] as React.FC<any>[];
export const GREENS = [Peel, Leaf, Onion, Egg] as React.FC<any>[], BLUES = [Paper, Can, Jar, Bottle] as React.FC<any>[];
export const Glint: React.FC<{x: number; y: number; r: number; c?: string}> = ({x, y, r, c = '#fff'}) => r <= 0.5 ? null : <path d="M0 -1Q.12 -.12 1 0Q.12 .12 0 1Q-.12 .12 -1 0Q-.12 -.12 0 -1Z" transform={`translate(${x} ${y}) scale(${r})`} fill={c} stroke="none" />;

/* the mountain: [kind, x, y, angle, size], from the bottom up; x,y from its foot */
export const PILE: [number, number, number, number, number][] = (() => {
  const out: [number, number, number, number, number][] = [], N = [9, 9, 8, 8, 7, 6, 5, 4, 3, 2, 1];
  let n = 0;
  N.forEach((c, r) => {
    const hw = 400 * (1 - r / 11.6);
    for (let i = 0; i < c; i++, n++) out.push([(n * 3 + r) % 8, (c === 1 ? 0 : -hw + (2 * hw * i) / (c - 1)) + (rnd(n * 3) - 0.5) * 34, -46 - r * 66 + (rnd(n * 7) - 0.5) * 18, (rnd(n * 5) - 0.5) * 90, 0.86 + rnd(n * 11) * 0.2]);
  });
  return out;
})();
export const PileBack: React.FC<{p: number}> = ({p}) => <path d="M-410 0C-380 -260 -170 -640 0 -720C170 -640 380 -260 410 0Z" transform={`scale(${0.6 + 0.4 * p} ${p})`} fill="#a38b6d" stroke={INK} strokeWidth={6} />;

/** the mixed mess, on a tray or in a bowl; 0,0 = the middle of its foot; about 270 wide, 210 high. wet, bites 0..1 */
export const Mess: React.FC<{t: number; x: number; y: number; s?: number; wet?: number; b1?: boolean; b2?: boolean; rose?: number; wilt?: number; a?: number; sq?: number}> = ({t, x, y, s = 1, wet = 0, b1, b2, rose = 0, wilt = 0, a = 0, sq = 0}) => {
  const id = React.useId().replace(/\W/g, '');
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (1 - sq)} ${s * (1 + sq)})`} {...J}>
      <mask id={'bt' + id} maskUnits="userSpaceOnUse" x={-300} y={-420} width={600} height={520}>
        <rect x={-300} y={-420} width={600} height={520} fill="#fff" />
        {b1 && [[-140, -130, 62], [-96, -168, 44], [-150, -62, 44], [-88, -104, 40]].map(([q, w, r], i) => <circle key={i} cx={q} cy={w} r={r} fill="#000" />)}
        {b2 && [[140, -120, 62], [98, -166, 42], [150, -56, 44], [90, -96, 40]].map(([q, w, r], i) => <circle key={i} cx={q} cy={w} r={r} fill="#000" />)}
      </mask>
      <g mask={`url(#bt${id})`}>
        <path d="M-136 0C-146 -80 -90 -190 0 -204C90 -190 146 -80 136 0Z" fill="url(#mess)" stroke={INK} strokeWidth={6} />
        <Leaf x={-104} y={-52} a={-50} s={0.6} /><Can x={104} y={-46} a={34} s={0.68} /><Bottle x={-70} y={-122} a={-40} s={0.7} /><Onion x={62} y={-128} a={24} s={0.56} />
        <Peel x={-34} y={-44} a={-12} s={0.72} /><Jar x={36} y={-34} a={-16} s={0.6} /><Egg x={96} y={-92} a={-20} s={0.52} /><Egg x={-112} y={-20} a={14} s={0.5} />
        <Paper x={2} y={-132} a={-10 + sn(t, 3) * wet} s={0.82} wet={wet} /><Leaf x={28} y={-86} a={70} s={0.5} /><Peel x={-6} y={-184} a={12} s={0.5} old={wet} />
        {wet > 0 && [-90, -30, 44, 100].map((q, i) => { const p = (t * 0.55 + i * 0.29) % 1; return <path key={i} d="M0 -14C7 -4 9 2 9 6A9 9 0 0 1 -9 6C-9 2 -7 -4 0 -14Z" transform={`translate(${q} ${mix(-90, -4, p * p)})`} fill="#9fb56a" stroke="#64763a" strokeWidth={3} opacity={wet * (1 - p)} />; })}
      </g>
      {rose > 0 && (
        <g transform={`translate(4 ${-214 - (1 - rose) * 260}) rotate(${wilt * 84})`}>
          <path d="M0 34Q4 10 0 -18" stroke="#3f7a35" strokeWidth={11} fill="none" /><path d="M2 14Q28 6 36 -10Q12 -12 2 14Z" fill="url(#fresh)" stroke="#2f5226" strokeWidth={4} />
          <Rose t={t} x={0} y={-46} r={40} wilt={wilt} />
        </g>
      )}
    </g>
  );
};
export const Tray: React.FC<It & {w?: number}> = ({w = 170, ...q}) => (
  <g transform={put(q)}><ellipse cy={9} rx={w} ry={17} fill="#7d8c9c" stroke={INK} strokeWidth={5} /><ellipse rx={w} ry={16} fill="url(#steel)" stroke={INK} strokeWidth={5} /><ellipse rx={w * 0.82} ry={9} fill="#eef4f8" /><path d={`M${-w * 0.7} -5Q${-w * 0.2} -13 ${w * 0.3} -11`} stroke="#fff" strokeWidth={5} fill="none" /></g>
);
export const Cloche: React.FC<It & {t?: number; w?: number}> = ({t = 0, w = 150, ...q}) => (
  <g transform={put(q)} {...J} stroke={INK} strokeWidth={6}>
    <circle cy={-w * 1.04} r={w * 0.12} fill="url(#gold)" />
    <path d={`M${-w} 0C${-w} ${-w * 1.24} ${w} ${-w * 1.24} ${w} 0Z`} fill="url(#steelH)" />
    <path d={`M${-w * 0.74} ${-w * 0.2}C${-w * 0.7} ${-w * 0.62} ${-w * 0.4} ${-w * 0.78} ${-w * 0.14} ${-w * 0.82}`} stroke="#fff" strokeWidth={w * 0.1} fill="none" />
    <path d={`M${w * 0.5} ${-w * 0.16}Q${w * 0.6} ${-w * 0.4} ${w * 0.44} ${-w * 0.58}`} stroke="#ffd9a0" strokeWidth={w * 0.07} fill="none" opacity={0.8} />
    <rect x={-w * 1.1} y={-9} width={w * 2.2} height={19} rx={9} fill="url(#gold)" />
    <Glint x={-w * 0.4} y={-w * 0.6} r={w * 0.26 * Math.max(0, sn(t, 2.1, 0.1))} />
  </g>
);
export const Bowl: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...J} stroke={INK} strokeWidth={6}>
    <path d="M-164 -96Q-156 20 -62 34H62Q156 20 164 -96Z" fill="url(#cloth)" /><path d="M-160 -74Q0 -46 160 -74L156 -52Q0 -24 -156 -52Z" fill="url(#coral)" strokeWidth={3} />
    <rect x={-60} y={30} width={120} height={16} rx={6} fill="url(#cloth)" /><rect x={-176} y={-108} width={352} height={24} rx={12} fill="url(#cloth)" /><path d="M-132 -30Q-110 6 -70 16" stroke="#fff" strokeWidth={9} fill="none" />
  </g>
);
/** the serving trolley. x,y = the ground under its middle; its top is 235 above */
export const TOP = 226;
export const Trolley: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 340}) => (
  <g transform={`translate(${x} ${y})`} {...J} stroke={INK} strokeWidth={6}>
    <ellipse cx={12} cy={4} rx={w * 0.56} ry={19} fill="#5b4a6b" stroke="none" opacity={0.26} />
    {[-1, 1].map((d) => <g key={d}><path d={`M${d * (w / 2 - 22)} -214V-26`} stroke={INK} strokeWidth={15} /><path d={`M${d * (w / 2 - 22)} -214V-26`} stroke="#efc05a" strokeWidth={8} /><g transform={`translate(${d * (w / 2 - 22)} -18) rotate(${(x / 18) * 57.3})`}><circle r={19} fill="#4b4252" /><circle r={7} fill="url(#brass)" strokeWidth={3} /><path d="M-13 0H13M0 -13V13" stroke="#e9d9b0" strokeWidth={3} /></g></g>)}
    <path d={`M${-w / 2 + 8} -212H${w / 2 - 8}V-72${[...Array(6)].map((_, i) => `Q${w / 2 - 8 - ((w - 16) / 6) * (i + 0.5)} -44 ${w / 2 - 8 - ((w - 16) / 6) * (i + 1)} -72`).join('')}Z`} fill="url(#cloth)" />
    <path d={`M${-w / 2 + 50} -200Q${-w / 2 + 42} -140 ${-w / 2 + 52} -76M${-w / 6} -200V-80M${w / 6} -200V-80M${w / 2 - 50} -200Q${w / 2 - 42} -140 ${w / 2 - 52} -76`} stroke="#c9c3d6" strokeWidth={5} fill="none" />
    <path d={`M${-w / 2 + 14} -92H${w / 2 - 14}`} stroke="#ee7a68" strokeWidth={7} />
    <rect x={-w / 2 - 10} y={-TOP} width={w + 20} height={20} rx={9} fill="url(#brass)" />
    <path d={`M${-w / 2} ${-TOP + 6}H${w / 2 - 20}`} stroke="#fff8dc" strokeWidth={4} />
  </g>
);
/** a restaurant table with a long white cloth. x = middle, y = floor, top = height */
export const Table: React.FC<{x: number; y: number; w: number; top: number; ink?: string}> = ({x, y, w, top}) => (
  <g transform={`translate(${x} ${y})`} {...J}>
    <ellipse cx={10} cy={2} rx={w * 0.52} ry={20} fill="#5b4a6b" opacity={0.26} />
    <path d={`M${-w / 2} ${-top}L${-w / 2 - 14} -8${[...Array(9)].map((_, i) => `Q${-w / 2 - 14 + ((w + 28) / 9) * (i + 0.5)} ${i % 2 ? 6 : -20} ${-w / 2 - 14 + ((w + 28) / 9) * (i + 1)} -8`).join('')}L${w / 2} ${-top}Z`} fill="url(#cloth)" stroke={INK} strokeWidth={6} />
    {[...Array(8)].map((_, i) => <path key={i} d={`M${-w / 2 + (w / 8) * (i + 0.5)} ${-top + 40}Q${-w / 2 + (w / 8) * (i + 0.5) + (i - 3.5) * 5} ${-top / 2} ${-w / 2 + (w / 8) * (i + 0.5) + (i - 3.5) * 3} -16`} stroke="#cfcadb" strokeWidth={6} fill="none" />)}
    {top > 100 && <g>{[...Array(9)].map((_, i) => { const x = -w / 2 + (w / 9) * (i + 0.5), y = -top + 92 + (i % 2) * 6; return <g key={i}><path d={`M${x - w / 18} ${y - 22}Q${x} ${y + 26} ${x + w / 18} ${y - 22}`} fill="none" stroke="#a9cf9a" strokeWidth={6} /><path d={`M${x - 24} ${y + 2}q-20 -4 -24 -20q22 0 24 20M${x + 24} ${y + 2}q20 -4 24 -20q-22 0 -24 20`} fill="#a9cf9a" stroke="none" /><Rose t={0} x={x} y={y + 2} r={17} c={i % 2 ? 'rosey' : 'rosec'} /></g>; })}<path d={`M${-w / 2 - 6} -46${[...Array(9)].map((_, i) => `Q${-w / 2 - 6 + ((w + 12) / 9) * (i + 0.5)} ${i % 2 ? -34 : -58} ${-w / 2 - 6 + ((w + 12) / 9) * (i + 1)} -46`).join('')}`} fill="none" stroke="#f3a596" strokeWidth={6} /></g>}
    <ellipse cy={-top} rx={w / 2 + 4} ry={34} fill="#ffffff" stroke={INK} strokeWidth={6} />
    <ellipse cy={-top + 1} rx={w / 2 - 22} ry={25} fill="none" stroke="#f3a596" strokeWidth={5} />
  </g>
);

/* ==== ROSES ==== */
export const Rose: React.FC<{t: number; x: number; y: number; r: number; c?: 'rosec' | 'rosey'; wilt?: number; a?: number; seed?: number}> = ({x, y, r, c = 'rosec', wilt = 0, a = 0}) => {
  const ink = c === 'rosec' ? '#8e2a34' : '#96620f', P1 = 'M0 0C-46 -14 -58 -66 -30 -92C-12 -104 12 -104 30 -92C58 -66 46 -14 0 0Z';
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 100})`} {...J} stroke={ink} strokeWidth={6}>
      {[0, 72, 144, 216, 288].map((q) => <path key={q} d={P1} transform={`rotate(${q + 180}) scale(${1.02 - wilt * 0.2})`} fill={`url(#${c})`} />)}
      {[36, 108, 180, 252, 324].map((q) => <path key={q} d={P1} transform={`rotate(${q + 180}) scale(.76)`} fill={`url(#${c})`} />)}
      <circle r={40} fill={`url(#${c})`} />
      <path d="M-26 6C-30 -22 -4 -36 14 -26C32 -14 28 14 8 20C-10 24 -20 8 -12 -6C-4 -16 12 -12 12 0C12 8 2 10 -2 4M-38 10C-30 40 10 46 32 26" fill="none" strokeWidth={6.5} />
      <path d="M-56 -52Q-44 -70 -26 -76M44 -66Q58 -56 64 -40" stroke="#fff" strokeWidth={7} opacity={0.55} fill="none" />
    </g>
  );
};
/** a rose on a stem that grows from the ground: h = how high, r = the flower */
export const Grow: React.FC<{t: number; x: number; y: number; h: number; r: number; bend?: number; c?: 'rosec' | 'rosey'; seed?: number; w?: number}> = ({t, x, y, h, r, bend = 0, c = 'rosec', seed = 0, w = 1}) => {
  if (h < 4) return null;
  const sw = sn(t, 3.6, seed) * h * 0.012, tx = bend + sw, d = `M0 0C${tx * 0.1} ${-h * 0.45} ${tx * 0.35} ${-h * 0.92} ${tx} ${-h + Math.abs(bend) * 0.18}`, g = 14 * w;
  const lv = (q: number, s: number, i: number) => { const px = tx * q * q * 0.8, py = -h * q; return <g key={i} transform={`translate(${px} ${py}) rotate(${s * 62}) scale(${cl(h / 300) * w * 0.86})`}><path d={LEAF} transform="translate(0 -84)" fill="url(#fresh)" stroke="#2f5226" strokeWidth={6} /><path d="M0 0V-146M0 -60L-26 -84M0 -60L26 -84M0 -92L-22 -114M0 -92L22 -114" stroke="#dcee9d" strokeWidth={4} fill="none" /></g>; };
  return (
    <g transform={`translate(${x} ${y})`} {...J}>
      <path d={d} stroke="#2f5226" strokeWidth={g + 8} fill="none" /><path d={d} stroke="#5b9a43" strokeWidth={g} fill="none" /><path d={d} stroke="#a6cf5c" strokeWidth={g * 0.28} fill="none" transform={`translate(${-g * 0.2} 0)`} />
      {lv(0.28, -1, 0)}{lv(0.42, 1, 1)}{lv(0.62, -1, 2)}
      <Rose t={t} x={tx} y={-h + Math.abs(bend) * 0.18} r={r} c={c} a={cl(bend / 300, -1, 1) * 40} />
    </g>
  );
};

/* ==== FLIES ==== posh ones, with bow ties. 0,0 = the middle of the body, about 120 high. Drawn as actors */
export const Fly: React.FC<{t: number; x: number; y: number; s?: number; a?: number; flip?: boolean; land?: number; nap?: number; mood?: 'greedy' | 'bliss' | 'cross' | 'sad'; seed?: number; lx?: number; ly?: number; tie?: string; hold?: any; talk?: number; leg?: boolean}> = ({t, x, y, s = 1, a = 0, flip, land = 0, nap = 0, mood = 'greedy', seed = 0, lx = 0, ly = 0, tie = '#e8695a', hold, talk: tk = 0, leg}) => {
  const b = land > 0.9 ? Math.sin(t * 60 + seed) * 4 : Math.sin(t * 74 + seed) * 26, shut = mood === 'bliss' ? 1 : blink(t, seed + 0.4), rub = Math.sin(t * 17 + seed) * 6 * (hold ? 0 : 1);
  return (
    <g transform={`translate(${x} ${y + (1 - land) * Math.sin(t * 9 + seed * 5) * 9}) scale(${flip ? -s : s} ${s}) rotate(${a})`} {...J} stroke={INK} strokeWidth={5}>
      {[-1, 1].map((d) => <path key={d} d="M0 0C-26 -46 -26 -92 0 -104C28 -92 26 -44 0 0Z" transform={`translate(${d * 16} -4) rotate(${d * (62 + b)})`} fill="#e9f7ff" fillOpacity={0.85} stroke="#7a86a8" strokeWidth={4} />)}
      <path d="M-20 28L-36 54L-46 56M20 28L36 54L46 56M-8 34L-14 60L-24 62M8 34L14 60L24 62" fill="none" strokeWidth={6} />
      <ellipse cy={16} rx={31} ry={34} fill="url(#flyb)" /><path d="M-26 26Q0 38 26 26M-20 38Q0 48 20 38" stroke="#b7b4ea" strokeWidth={4} fill="none" opacity={0.7} />
      {nap > 0 && !leg && <path d={`M-24 -4H24L${17 * nap} ${26 * nap + 6}Q0 ${50 * nap} ${-17 * nap} ${26 * nap + 6}Z`} fill="url(#cloth)" strokeWidth={4} />}
      {nap > 0 && leg && <g transform="translate(38 50)"><path d={`M-12 -8H14L10 ${26 * nap}Q0 ${34 * nap} -8 ${24 * nap}Z`} fill="url(#cloth)" strokeWidth={4} /></g>}
      <g transform="translate(0 -30)">
        <circle r={29} fill="url(#flyb)" />
        {[-1, 1].map((d) => <path key={d} d={`M${d * 8} -26Q${d * 12} -44 ${d * 24} -46`} fill="none" strokeWidth={4.5} />)}
        {[-1, 1].map((d) => (
          <g key={d} transform={`translate(${d * 17} -7)`}>
            {shut > 0.85 ? <><circle r={17} fill="#e5676a" /><path d="M-10 2Q0 -10 10 2" fill="none" strokeWidth={5.5} /></> : <><circle r={17} fill="#fff" stroke="#c4474f" strokeWidth={6} /><circle cx={lx * 6} cy={ly * 6} r={7.5} fill="#2a1a2e" stroke="none" /><circle cx={lx * 6 - 2.5} cy={ly * 6 - 3} r={2.7} fill="#fff" stroke="none" />
              {mood === 'cross' && <path d={`M${-d * 18} ${-10}L${d * 16} -24`} strokeWidth={7} />}{mood === 'sad' && <path d={`M${-d * 14} -26L${d * 16} -15`} strokeWidth={6} />}</>}
          </g>
        ))}
        {tk > 0.05 ? <ellipse cy={17} rx={9} ry={4 + tk * 14} fill="#6b2036" strokeWidth={4} /> : <path d={mood === 'cross' || mood === 'sad' ? 'M-9 20Q0 11 9 20' : 'M-11 14Q0 25 11 14'} fill="none" />}
      </g>
      <g transform="translate(0 2)" strokeWidth={4}><path d="M0 0L-19 -10V10ZM0 0L19 -10V10Z" fill={tie} /><circle r={5.5} fill={tie} /></g>
      {hold ? hold : <path d={`M-24 12Q-40 ${22 + rub} ${-9 + rub} ${26 - rub}M24 12Q40 ${22 - rub} ${9 + rub} ${26 + rub}`} fill="none" strokeWidth={6} />}
    </g>
  );
};
export const Purse: React.FC<It & {open?: number}> = ({open = 0, ...q}) => (
  <g transform={put(q)} {...J} stroke={INK} strokeWidth={5}>
    <path d="M-26 0Q-42 40 -22 48H22Q42 40 26 0Z" fill="url(#coral)" /><path d="M-24 20Q0 28 24 20" stroke="#ffc7ba" strokeWidth={4} fill="none" />
    <path d="M-26 0Q0 8 26 0" fill="none" strokeWidth={12} /><path d="M-26 0Q0 8 26 0" fill="none" stroke="#efc05a" strokeWidth={6} />
    <g transform={`rotate(${-open * 62} -26 0)`}><path d="M-26 0Q0 -8 26 0" fill="none" strokeWidth={12} /><path d="M-26 0Q0 -8 26 0" fill="none" stroke="#efc05a" strokeWidth={6} /><circle cy={-10} r={6} fill="url(#gold)" /></g>
  </g>
);
export const Suitcase: React.FC<It> = (q) => (
  <g transform={put(q)} {...J} stroke={INK} strokeWidth={5}><path d="M-12 -20V-30H12V-20" fill="none" strokeWidth={6} /><rect x={-28} y={-20} width={56} height={40} rx={7} fill="url(#wood)" /><path d="M-14 -20V20M14 -20V20" stroke="#f2d9a6" strokeWidth={5} /></g>
);
/** a ribbon of smell that curls up from 0,0 */
export const Smell: React.FC<{t: number; x: number; y: number; h: number; p: number; seed?: number; w?: number; o?: number}> = ({t, x, y, h, p, seed = 0, w = 30, o = 0.82}) => {
  if (p <= 0.02) return null;
  const pt = (q: number, d: number) => { const b = Math.sin(q * 7 - t * 2.4 + seed * 3) * 34 * (0.3 + q), wd = w * Math.sin(Math.PI * (0.08 + q * 0.92)) * 0.5; return `${(b + d * wd).toFixed(1)} ${(-q * h * p).toFixed(1)}`; };
  const n = 14, l = [...Array(n + 1)].map((_, i) => pt(i / n, -1)), r = [...Array(n + 1)].map((_, i) => pt(1 - i / n, 1));
  return <g transform={`translate(${x} ${y})`} opacity={o}><path d={`M${l.join('L')}L${r.join('L')}Z`} fill="#b9d64f" stroke="#6f8f2a" strokeWidth={5} strokeLinejoin="round" /><path d={`M${[...Array(n)].map((_, i) => pt(i / n + 0.02, -0.35)).join('L')}`} fill="none" stroke="#e9f7a6" strokeWidth={5} strokeLinecap="round" /></g>;
};
/** a puff of pale dust or water drops where something lands */
export const Burst: React.FC<{t: number; a: number; x: number; y: number; r?: number; c?: string; n?: number; d?: number; drop?: boolean}> = ({t, a, x, y, r = 90, c = '#fff7dc', n = 9, d = 0.5, drop}) => {
  const p = (t - a) / d;
  if (p <= 0 || p >= 1) return null;
  const e = 1 - (1 - p) ** 3;
  return <g transform={`translate(${x} ${y})`} opacity={(1 - p) ** 0.6}>{[...Array(n)].map((_, i) => { const g = (i / n) * Math.PI * 2 + rnd(i) * 0.5, q = r * (0.5 + 0.6 * rnd(i * 3)) * e; return <circle key={i} cx={Math.cos(g) * q} cy={Math.sin(g) * q * (drop ? 1 : 0.75) + (drop ? 160 * p * p : 0)} r={(drop ? 9 : 17) * (1 - p * 0.6)} fill={c} stroke={drop ? '#5d9fc4' : '#c9b48f'} strokeWidth={3} />; })}</g>;
};
/** short lines that fly out from a hit */
export const Whack: React.FC<{t: number; a: number; x: number; y: number; r?: number; c?: string}> = ({t, a, x, y, r = 90, c = '#ffd23a'}) => {
  const p = (t - a) / 0.35;
  if (p <= 0 || p >= 1) return null;
  return <g transform={`translate(${x} ${y})`} strokeLinecap="round">{[INK, c].map((q, k) => <path key={k} d={[...Array(10)].map((_, i) => { const g = (i / 10) * Math.PI * 2 + 0.3, u = r * (0.55 + 0.5 * p), w = r * (0.75 + 0.75 * p) * (i % 2 ? 1 : 0.86); return `M${Math.cos(g) * u} ${Math.sin(g) * u}L${Math.cos(g) * w} ${Math.sin(g) * w}`; }).join('')} stroke={q} strokeWidth={(k ? 9 : 17) * (1 - p * 0.7)} />)}</g>;
};
/** the wall clock that hangs in the middle arch; h = the hour, with a little rose where the six is */
export const Clock: React.FC<{t: number; x: number; y: number; r?: number; h: number; glint?: number; a?: number}> = ({x, y, r = 92, h, glint = 0, a = 0}) => (
  <g transform={`translate(${x} ${y})`} {...J}>
    <g transform={`rotate(${a} 0 ${-r * 2.4})`}>
      <path d={`M0 ${-r}V${-r * 2.5}`} stroke={INK} strokeWidth={13} /><path d={`M0 ${-r}V${-r * 2.5}`} stroke="#efc05a" strokeWidth={6} strokeDasharray="12 5" />
      <circle r={r + 14} fill="url(#brass)" stroke={INK} strokeWidth={6} /><circle r={r - 4} fill="#fffdf5" stroke={INK} strokeWidth={5} />
      {[...Array(12)].map((_, i) => i === 6 ? null : <path key={i} d={`M0 ${-r * 0.84}V${-r * (i % 3 ? 0.73 : 0.64)}`} transform={`rotate(${i * 30})`} stroke={INK} strokeWidth={i % 3 ? 5 : 9} />)}
      <Rose t={0} x={0} y={r * 0.7} r={17 + glint * 10} />
      <path d={`M0 10V${-r * 0.44}`} transform={`rotate(${h * 30})`} stroke={INK} strokeWidth={12} /><path d={`M0 14V${-r * 0.7}`} transform={`rotate(${(h % 1) * 360})`} stroke={INK} strokeWidth={7} />
      <circle r={9} fill="url(#gold)" stroke={INK} strokeWidth={4} />
    </g>
  </g>
);
/** a brass lantern exactly over the painted one, so that it can swing. x = 325 or 1593 on the terrace */
export const Lantern: React.FC<{x: number; a: number; b?: number}> = ({x, a, b = 0}) => (
  <g>
    <filter id="lpb" x="-50%" y="-30%" width="200%" height="160%"><feGaussianBlur stdDeviation="7" /></filter>
    <mask id={`lp${x}`} maskUnits="userSpaceOnUse" x={x - 60} y={176} width={120} height={240}><rect x={x - 43} y={212} width={86} height={186} rx={30} fill="#fff" filter="url(#lpb)" /></mask>
    <g mask={`url(#lp${x})`}>{b < 1 && <Pic id="terrace" x={-96 + (x < 900 ? 94 : -94)} y={-54} w={2112} />}{b > 0 && <Pic id="terrace_blur" x={-96 + (x < 900 ? 94 : -94)} y={-54} w={2112} op={b} />}</g>
  <g transform={`translate(${x} 166) rotate(${a}) scale(1.12)`} {...J} stroke={INK} strokeWidth={4.5}>
    <path d="M0 0V84" strokeWidth={9} /><path d="M0 0V84" stroke="#efc05a" strokeWidth={5} strokeDasharray="9 4" />
    <path d="M-34 104L0 76L34 104Z" fill="url(#gold)" /><circle cy={74} r={8} fill="url(#gold)" /><path d="M-32 106H32L22 178H-22Z" fill="#fff4c4" /><path d="M-11 106L-8 178M11 106L8 178" strokeWidth={4} /><rect x={-38} y={98} width={76} height={11} rx={5} fill="url(#gold)" /><path d="M-26 176H26L14 194H-14Z" fill="url(#gold)" /><circle cy={200} r={6} fill="url(#gold)" /><circle cy={142} r={11} fill="#ffd45a" stroke="none" />
  </g>
  </g>
);
export const Gong: React.FC<{t: number; x: number; y: number; hit: number}> = ({t, x, y, hit}) => {
  const w = ring(t, hit, 14, 24, 2.4);
  return (
    <g transform={`translate(${x} ${y})`} {...J} stroke={INK} strokeWidth={6}>
      <ellipse cx={8} cy={3} rx={128} ry={16} fill="#5b4a6b" stroke="none" opacity={0.26} />
      <path d="M-104 0V-292M104 0V-292" strokeWidth={24} /><path d="M-104 0V-292M104 0V-292" stroke="#c08446" strokeWidth={14} /><path d="M-126 -290H126" strokeWidth={26} /><path d="M-126 -290H126" stroke="#d9a566" strokeWidth={16} /><path d="M-134 0H-74M74 0H134" strokeWidth={18} />
      <g transform={`translate(0 -280) skewX(${w * 0.6}) scale(${1 - Math.abs(w) * 0.008} 1)`}><path d="M-40 0V54M40 0V54" strokeWidth={5} /><circle cy={122} r={82} fill="url(#gold)" /><circle cy={122} r={58} fill="none" stroke="#a8701c" strokeWidth={5} /><circle cy={122} r={25} fill="#ffe9a0" stroke="#a8701c" strokeWidth={4} /><path d="M-54 82Q-34 58 -8 54" stroke="#fff" strokeWidth={9} fill="none" opacity={0.8} /></g>
      {t > hit && t < hit + 0.8 && [0, 1, 2].map((i) => <circle key={i} cy={-158} r={90 + (t - hit) * 210 - i * 26} fill="none" stroke="#ffd45a" strokeWidth={8} opacity={cl(1 - (t - hit) / 0.8) * (1 - i * 0.25)} />)}
    </g>
  );
};
/** an ice bucket on a stand; in = something standing in it */
export const Bucket: React.FC<{x: number; y: number; wob?: number; children?: any}> = ({x, y, wob = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${wob})`} {...J} stroke={INK} strokeWidth={5.5}>
    <ellipse cx={6} cy={3} rx={58} ry={11} fill="#5b4a6b" stroke="none" opacity={0.26} />
    <path d="M0 -130V-40M0 -44L-42 0M0 -44L42 0M0 -44V0" strokeWidth={14} /><path d="M0 -130V-40M0 -44L-42 0M0 -44L42 0M0 -44V0" stroke="#d3dde6" strokeWidth={7} fill="none" />
    {children}
    {[-34, -10, 16, 36].map((q, i) => <rect key={q} x={q - 13} y={-262 + (i % 2) * 6} width={27} height={26} rx={6} fill="#e6f7ff" stroke="#7fb4cf" strokeWidth={4} transform={`rotate(${i * 17 - 20} ${q} -248)`} />)}
    <path d="M-62 -246H62L46 -132Q44 -122 32 -122H-32Q-44 -122 -46 -132Z" fill="url(#steelH)" /><rect x={-68} y={-254} width={136} height={16} rx={8} fill="url(#steel)" /><path d="M-38 -222L-28 -142" stroke="#fff" strokeWidth={8} opacity={0.9} />
  </g>
);
/** the chef's own counter, a white-clothed table with a bell */
export const Counter: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g><Table x={x} y={y} w={430} top={250} /><g transform={`translate(${x + 130} ${y - 262})`} stroke={INK} strokeWidth={5}><path d="M-34 0C-34 -44 34 -44 34 0Z" fill="url(#gold)" /><circle cy={-36} r={6} fill="url(#gold)" /><rect x={-42} y={-3} width={84} height={11} rx={5} fill="url(#wood)" /></g></g>
);
/** the menu card. nib = how much of a corner has been nibbled */
export const Menu: React.FC<It & {nib?: boolean}> = ({nib, ...q}) => (
  <g transform={put(q)} {...J}>
    <path d={nib ? 'M-116 -150H60Q58 -128 78 -124Q76 -100 98 -98Q98 -78 116 -78V150H-116Z' : 'M-116 -150H116V150H-116Z'} transform="translate(5 8)" fill="#2b1a10" opacity={0.2} />
    <path d={nib ? 'M-116 -150H60Q58 -128 78 -124Q76 -100 98 -98Q98 -78 116 -78V150H-116Z' : 'M-116 -150H116V150H-116Z'} fill="#fffaf0" stroke={INK} strokeWidth={6} />
    <path d="M-98 -132V132H98V-60" fill="none" stroke="#e8695a" strokeWidth={5} />
    <Txt x={-4} y={-22} s={fit('MENU', 74, 176)} c="#8e2a34">MENU</Txt>
    <path d="M-60 26H60M-44 56H44M-60 86H60" stroke="#c9b9a6" strokeWidth={8} strokeLinecap="round" /><Rose t={0} x={0} y={-104} r={22} />
  </g>
);

/* ==== UNDER THE SOIL ==== */
export const Worm: React.FC<{t: number; x: number; y: number; s?: number; seed?: number; wave?: number; flip?: boolean; happy?: boolean; bonk?: number; a?: number}> = ({t, x, y, s = 1, seed = 0, wave = 0, flip, happy, bonk = 0, a = 0}) => {
  const w = sn(t, 1.7, seed) * 12, d = `M-96 34Q-62 ${8 + w} -34 30T24 ${24 - w * 0.6}Q52 16 58 ${-24 + bonk * 14}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${a})`} {...J}>
      <path d={d} fill="none" stroke="#8e3f42" strokeWidth={42} /><path d={d} fill="none" stroke="#ef9a92" strokeWidth={32} /><path d={d} fill="none" stroke="#d97876" strokeWidth={32} strokeDasharray="3 15" strokeLinecap="butt" /><path d={d} fill="none" stroke="#ffc4ba" strokeWidth={7} transform="translate(-4 -7)" opacity={0.8} />
      <g transform={`translate(58 ${-34 + bonk * 14}) rotate(${sn(t, 1.4, seed) * 6})`} stroke={INK} strokeWidth={4}>
        <circle r={21} fill="#f3a69d" stroke="#8e3f42" strokeWidth={5} />
        {[-9, 9].map((e) => happy ? <path key={e} d={`M${e - 6} -3Q${e} -12 ${e + 6} -3`} fill="none" strokeWidth={5} /> : <g key={e} transform={`translate(${e} -5) scale(1 ${1 - blink(t, seed)})`}><circle r={7.5} fill="#fff" strokeWidth={3} /><circle r={4} fill="#2a1a2e" stroke="none" /></g>)}
        <path d={bonk ? 'M-6 10Q0 5 6 10' : 'M-7 6Q0 14 7 6'} fill="none" />
        {wave > 0 && <g transform={`translate(20 -12) rotate(${30 + Math.sin(t * 11) * 26})`}><path d="M0 0V-32" stroke="#8e3f42" strokeWidth={13} /><path d="M0 0V-32" stroke="#ef9a92" strokeWidth={7} /></g>}
      </g>
    </g>
  );
};
export const Beetle: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; carry?: any}> = ({t, x, y, s = 1, flip, carry}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} {...J} stroke={INK} strokeWidth={5}>
    {[-24, 0, 22].map((q, i) => <path key={q} d={`M${q} 14L${q + Math.sin(t * 14 + i * 2) * 9} 34`} strokeWidth={6} />)}
    <path d="M-44 16C-44 -30 30 -36 36 16Z" fill="#3f8f8a" /><path d="M-6 -20Q-2 0 -4 16" fill="none" strokeWidth={4} /><path d="M-30 -2Q-22 -14 -12 -16" stroke="#c6f2ea" strokeWidth={5} fill="none" />
    <circle cx={44} cy={6} r={16} fill="#2f6d70" /><circle cx={49} cy={2} r={6.5} fill="#fff" strokeWidth={3} /><circle cx={51} cy={2} r={3} fill="#2a1a2e" stroke="none" /><path d="M50 -9Q58 -24 68 -24" fill="none" strokeWidth={4} />{carry}
  </g>
);

/* ==== THE BICYCLE ==== points right; 0,0 = the ground between the wheels; about 330 high. bar = how the tin's part shines */
export const Bicycle: React.FC<{t: number; x: number; y: number; s?: number; roll?: number; bar?: number; ringing?: number; hop?: number; duck?: number}> = ({t, x, y, s = 1, roll = 0, bar = 0, ringing = 0, hop = 0, duck = 0}) => {
  const wheel = (cx: number) => <g transform={`translate(${cx} -92)`}><circle r={88} fill="none" stroke={INK} strokeWidth={20} /><circle r={79} fill="none" stroke="#e8e4ee" strokeWidth={6} /><g transform={`rotate(${roll})`} stroke="#93a5b5" strokeWidth={3}>{[...Array(10)].map((_, i) => <path key={i} d="M0 0V-78" transform={`rotate(${i * 36})`} />)}</g><circle r={12} fill="url(#steel)" stroke={INK} strokeWidth={5} /></g>;
  const tube = 'M-150 -92L-70 -236L104 -236L-22 -92ZM-22 -92L-78 -254M104 -236L128 -92M104 -236L98 -274';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...J}>
      <ellipse cx={0} cy={2} rx={240 - 50 * hop} ry={14 - 3 * hop} fill="#5b4a6b" opacity={0.25} />
      <g transform={`translate(0 ${-46 * hop}) rotate(${-13 * hop} -150 -4) scale(${1 + duck * 0.5} ${1 - duck})`}>
      {wheel(-150)}{wheel(128)}
      <g fill="none"><path d={tube} stroke={INK} strokeWidth={27} /><path d={tube} stroke="#f2675a" strokeWidth={17} /><path d="M-146 -98L-70 -232M-60 -240H92" stroke="#ffc1b4" strokeWidth={5} /></g>
      <path d="M-116 -262Q-76 -280 -38 -260Q-60 -244 -78 -246Q-104 -246 -116 -262Z" fill="#7a4a2a" stroke={INK} strokeWidth={6} />
      <circle cx={-22} cy={-92} r={26} fill="url(#gold)" stroke={INK} strokeWidth={5} /><g transform={`rotate(${roll} -22 -92)`}><path d="M-22 -92L-22 -44M-22 -92L-22 -140" stroke={INK} strokeWidth={9} /><path d="M-40 -42H-4M-40 -142H-4" stroke={INK} strokeWidth={13} /></g>
      {/* the handlebar: this was the tin */}
      <g><path d="M98 -276V-318Q100 -336 126 -336H158Q184 -336 182 -308Q178 -288 156 -290" fill="none" stroke={INK} strokeWidth={30} /><path d="M98 -276V-318Q100 -336 126 -336H158Q184 -336 182 -308Q178 -288 156 -290" fill="none" stroke="#dfe8ef" strokeWidth={19} /><path d="M94 -286V-318Q98 -342 126 -341H156" fill="none" stroke="#fff" strokeWidth={6} /><path d="M160 -290H142" stroke="#e8695a" strokeWidth={22} />
        <rect x={74} y={-322} width={46} height={44} rx={9} fill="#e8695a" stroke={INK} strokeWidth={5} />{[88, 106].map((e) => <g key={e} transform={`translate(${e} -304) scale(1 ${1 - blink(t, 0.7)})`}><circle r={8} fill="#fff" stroke={INK} strokeWidth={2.5} /><circle cx={1.5} r={4.5} fill="#2a1a2e" /></g>)}<path d="M88 -291Q97 -282 106 -291" fill="none" stroke={INK} strokeWidth={4} /></g>
      <g transform={`translate(112 -358) rotate(${ringing * Math.sin(t * 60) * 14})`} stroke={INK} strokeWidth={5}><path d="M-24 6C-24 -26 24 -26 24 6Z" fill="url(#gold)" /><rect x={-28} y={3} width={56} height={9} rx={4} fill="url(#gold)" /><circle cy={-20} r={5} fill="#fff" /></g>
      {bar > 0 && <><Glint x={170} y={-336} r={60 * bar} /><Glint x={100} y={-300} r={34 * bar} /></>}
      </g>
    </g>
  );
};
/** the friendly machine that stands over the belt: things go in on the left and come out new on the right */
export const Machine: React.FC<{t: number; x: number; y: number; melt?: number; work?: number; mood?: 'ok' | 'choke'; s?: number}> = ({t, x, y, melt = 0, work = 0, mood = 'ok', s = 1}) => {
  const w = Math.sin(t * 40) * 5 * work, sq = Math.sin(t * 17) * 0.035 * work, bad = mood === 'choke';
  return (
    <g transform={`translate(${x + w} ${y}) scale(${s * (1 - sq)} ${s * (1 + sq)})`} {...J} stroke={INK} strokeWidth={7}>
      <path d="M-120 -470V-560H-40V-470M60 -470V-530H130V-470" fill="url(#steel)" /><rect x={-132} y={-572} width={104} height={24} rx={8} fill="url(#steel)" /><rect x={50} y={-544} width={90} height={22} rx={8} fill="url(#steel)" />
      <path d="M-210 0V-420Q-210 -470 -160 -470H160Q210 -470 210 -420V0Z" fill="url(#mach)" /><path d="M-186 -30V-410Q-184 -442 -150 -446" stroke="#fff6cf" strokeWidth={12} fill="none" opacity={0.8} />
      {[-1, 1].map((d) => <path key={d} d={`M${d * 210} 0V-190H${d * 150}V0Z`} fill="#6b5a7a" />)}
      <rect x={-140} y={-404} width={280} height={150} rx={30} fill="#eaf6fb" />
      {[-62, 62].map((e) => <g key={e} transform={`translate(${e} -336)`}><circle r={34} fill="#fff" strokeWidth={6} />{work > 0.3 && !bad ? <path d="M-16 6Q0 -18 16 6" fill="none" strokeWidth={8} /> : bad ? <path d="M-14 -14L14 14M14 -14L-14 14" strokeWidth={8} /> : <g transform={`scale(1 ${1 - blink(t, 0.9)})`}><circle cx={sn(t, 3) * 8} r={17} fill="#2a1a2e" stroke="none" /><circle cx={sn(t, 3) * 8 - 6} cy={-6} r={6} fill="#fff" stroke="none" /></g>}</g>)}
      <path d={bad ? 'M-30 -274Q0 -296 30 -274' : 'M-34 -286Q0 -262 34 -286'} fill="none" strokeWidth={8} />
      <g transform="translate(0 -150)"><circle r={64} fill={melt > 0 ? '#ffd98a' : '#8fd0f0'} />{melt > 0 && <g><path d={`M${mix(-14, -20, melt)} ${mix(34, 42, melt)}V${mix(-20, -18, melt)}Q${mix(-14, -20, melt)} ${mix(-24, -38, melt)} ${mix(0, 6, melt)} ${mix(-24, -38, melt)}T${mix(14, 34, melt)} ${mix(-20, -14, melt)}`} fill="none" strokeWidth={mix(52, 24, melt)} /><path d={`M${mix(-14, -20, melt)} ${mix(34, 42, melt)}V${mix(-20, -18, melt)}Q${mix(-14, -20, melt)} ${mix(-24, -38, melt)} ${mix(0, 6, melt)} ${mix(-24, -38, melt)}T${mix(14, 34, melt)} ${mix(-20, -14, melt)}`} fill="none" stroke="#dfe8ef" strokeWidth={mix(42, 14, melt)} /></g>}<g opacity={melt > 0 ? 0 : 1} transform={`rotate(${t * (30 + 500 * work)})`}>{[0, 60, 120, 180, 240, 300].map((q) => <path key={q} d="M0 0C10 -20 8 -40 -4 -52C-22 -46 -18 -20 0 0Z" transform={`rotate(${q})`} fill="#fffef5" strokeWidth={3} />)}</g><circle r={64} fill="none" /></g>
      {[-60, 0, 60].map((q, i) => <circle key={q} cx={q} cy={-56} r={13} fill={(Math.floor(t * 6) + i) % 3 === 0 && work > 0.2 ? '#ff7a6a' : '#7fd07a'} strokeWidth={5} />)}
    </g>
  );
};
/** the helmet: made for a chef, so it has room for the hat. In the chef pictures' own pixels: 0,0 = the middle of the brim */
export const Helmet: React.FC<{x: number; y: number; hit?: number}> = ({x, y, hit = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${1 + hit * 0.06} ${1 - hit * 0.08})`} {...J} stroke={INK} strokeWidth={11}>
    <path d="M-142 -20C-164 -150 -160 -300 0 -312C160 -300 164 -150 142 -20Z" fill="url(#steelH)" />
    <path d="M-34 -308Q-46 -160 -40 -24H40Q46 -160 34 -308Z" fill="url(#coral)" strokeWidth={8} />
    <path d="M-110 -80C-122 -170 -108 -240 -66 -268" stroke="#fff" strokeWidth={18} fill="none" />
    <rect x={-166} y={-40} width={332} height={44} rx={20} fill="url(#steel)" />{[-120, 120].map((q) => <circle key={q} cx={q} cy={-18} r={9} fill="url(#gold)" strokeWidth={6} />)}
    <path d="M-138 6Q-132 170 -40 236M138 6Q132 170 40 236" stroke={INK} strokeWidth={17} fill="none" /><path d="M-138 6Q-132 170 -40 236M138 6Q132 170 40 236" stroke="#e8695a" strokeWidth={9} fill="none" />
  </g>
);
