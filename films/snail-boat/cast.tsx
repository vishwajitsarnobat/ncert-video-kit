// The cast, props and water of this film. Meher, her uncle and the places are painted (pictures.json);
// Captain Zoom, the frog, the pumpkin, the ants, the boats and the water are drawn here, so that they can act.
import React, {useId} from 'react';
import {PaintedFace, blinks, type Head} from './faces';
import {Pic, back, cl, ei, eio, eo, hOf, mix, pr, rnd, sc, sn, type Mood, type P, type View} from '@kit';
import {CREAM, Txt, widthOf} from './text';

export const OUT = '#3b2618';
export const lin = (x: number) => x;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** 1 at a, dying away like a struck spring */
export const boing = (t: number, a: number, per = 0.34, fade = 4) => (t < a ? 0 : Math.cos(((t - a) / per) * Math.PI * 2) * Math.exp(-(t - a) * fade));
/** a throw from p to q between a and b, h high */
export const arc = (t: number, a: number, b: number, p: P, q: P, h: number): P => {
  const k = cl((t - a) / (b - a));
  return [mix(p[0], q[0], k), mix(p[1], q[1], k) - 4 * h * k * (1 - k)];
};
const uid = () => useId().replace(/[^a-zA-Z0-9]/g, '');

/* ==== MEASURED on the painted pictures. Measure again if the sheets are ever bought again. ==== */
export const HEADS: Record<string, Head> = {
  explain: {x: 304, y: 280, r: 98, nose: 44, lips: 76, turn: 28, tilt: 2, skin: '#d08a5a', build: 'child'},
  drop: {x: 382, y: 292, r: 97, nose: 44, lips: 76, turn: 28, tilt: 5, skin: '#d08a5a', build: 'child'},
  squeeze: {x: 342, y: 294, r: 97, nose: 44, lips: 76, turn: 28, tilt: 5, skin: '#d08a5a', build: 'child'},
  bend: {x: 287, y: 322, r: 106, nose: 46, lips: 80, skin: '#d08a5a', build: 'child'},
  delight: {x: 204, y: 302, r: 97, nose: 44, lips: 76, turn: -28, tilt: -9, skin: '#d08a5a', build: 'child'},
  fist: {x: 316, y: 276, r: 97, nose: 44, lips: 76, turn: 28, tilt: 2, skin: '#d08a5a', build: 'child'},
  bowl: {x: 208, y: 312, r: 104, nose: 46, lips: 80, skin: '#d08a5a', build: 'child'},
  laugh: {x: 219, y: 312, r: 100, nose: 44, lips: 77, skin: '#d08a5a', build: 'child'},
  uncle: {x: 244, y: 140, r: 74, nose: 44, lips: 86, turn: -26, tilt: 2, skin: '#cd8659', build: 'man'},
  unclewow: {x: 484, y: 140, r: 74, nose: 42, lips: 84, turn: -26, tilt: 4, skin: '#cd8659', build: 'man'},
};
export const HAND = {
  drop: [748, 408], // between thumb and finger
  squeeze: [396, 478],
  bend: [287, 705], // the middle of the gap between the palms
  fist: [745, 450],
  bowl: [208, 726], // the palms
  explain: [578, 330],
} satisfies Record<string, P>;
const GIRL = 0.74; // nine years old, next to a grown man
const SIZE = {explain: GIRL, drop: GIRL, squeeze: GIRL, bend: GIRL, delight: GIRL, fist: GIRL, bowl: GIRL, laugh: GIRL, uncle: 1, unclewow: 1};
type Id = keyof typeof SIZE;
const RULER = hOf('uncle', 1 / sc('uncle', 1));
/** x,y = between the feet; gh = how tall Uncle would stand there, so everybody keeps their size. Nobody travels: they lean and dip. */
export const Kid: React.FC<{t: number; id: Id; x: number; y: number; gh: number; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; lean?: number; dip?: number; seed?: number; flip?: boolean; a?: number}> = ({t, id, x, y, gh, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0, lean = 0, dip = 0, seed = 0.5, flip, a = 0}) => {
  const W = 1 / sc(id, 1),
    H = hOf(id, W),
    k = (gh / RULER) * SIZE[id];
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) skewX(${-lean}) scale(${(flip ? -1 : 1) * k * (1 + dip * 0.3)} ${k * (1 - dip) * (1 + sn(t, 2.8, seed) * 0.003)}) translate(${-W / 2} ${-H})`}>
      <Pic id={id} x={0} y={0} w={W} />
      <PaintedFace t={t} head={HEADS[id]} mood={mood} was={was} p={pr(t, since, since + 0.22, eio)} lx={flip ? -lx : lx} ly={ly} seed={seed} />
    </g>
  );
};
/** where a pixel of a person's picture lands: use it to put something exactly in a hand */
export const at = (id: Id, x: number, y: number, gh: number, px: number, py: number, lean = 0, dip = 0): P => {
  const W = 1 / sc(id, 1),
    k = (gh / RULER) * SIZE[id],
    up = (hOf(id, W) - py) * k * (1 - dip);
  return [x + (px - W / 2) * k * (1 + dip * 0.3) + up * Math.tan((lean * Math.PI) / 180), y - up];
};

/* ---- paint ---- */
const G2: React.FC<{id: string; c: string[]}> = ({id, c}) => (
  <radialGradient id={id} cx=".36" cy=".26" r=".9">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</radialGradient>
);
const V2: React.FC<{id: string; c: string[]; h?: boolean}> = ({id, c, h}) => (
  <linearGradient id={id} x1="0" x2={h ? 1 : 0} y1="0" y2={h ? 0 : 1}>{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</linearGradient>
);
export const Paint: React.FC = () => (
  <defs>
    <G2 id="cShell" c={['#ffb08c', '#f2694a', '#b93a34']} />
    <V2 id="cBody" c={['#fff0b8', '#f6cf74', '#d99a45']} />
    <V2 id="cWhite" c={['#ffffff', '#f4f1ea', '#cfd6e2']} />
    <V2 id="cBrass" c={['#fff0a8', '#eebd4b', '#a86c1c']} />
    <V2 id="cBrassH" c={['#c58a2c', '#fff0a8', '#c58a2c']} h />
    <V2 id="cFoil" c={['#ffffff', '#d7e1ea', '#9fb0c0']} />
    <G2 id="cFoilB" c={['#ffffff', '#cfdae4', '#8496a8']} />
    <V2 id="cFoilIn" c={['#8fa1b3', '#c4d0db']} />
    <V2 id="cSteel" c={['#ffffff', '#c3d2de', '#7f95a8']} />
    <G2 id="cPump" c={['#ffc65c', '#fb9328', '#d2611a']} />
    <G2 id="cPumpS" c={['#ffb145', '#ee7f20', '#b9500f']} />
    <V2 id="cFrog" c={['#b9ec6c', '#6fc046', '#3f8f3c']} />
    <V2 id="cFrogB" c={['#fdfbd0', '#e3ecA0']} />
    <G2 id="cPeb" c={['#eef1ee', '#b7bfc4', '#7d8791']} />
    <V2 id="cLeaf" c={['#a6dc62', '#5cae3f']} />
    <V2 id="cMarble" c={['#ffffff', '#f3eee6', '#d9d2c8']} />
    <G2 id="cDrop" c={['#d6f3ff', '#58b8f2', '#2478cf']} />
    <V2 id="cTint" c={['#4cc6da', '#2a9fc4']} />
    <linearGradient id="cSpl" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#f4fdff" stopOpacity={0.95} /><stop offset="0.6" stopColor="#9fe2f3" stopOpacity={0.75} /><stop offset="1" stopColor="#6fcfe6" stopOpacity={0.35} /></linearGradient>
    <linearGradient id="cPour" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#7fd6e6" stopOpacity={0} /><stop offset="0.5" stopColor="#7fd6e6" stopOpacity={0.8} /><stop offset="0.75" stopColor="#4fb8dd" /><stop offset="1" stopColor="#4fb8dd" /></linearGradient>
    <V2 id="cCloth" c={['#fffdf4', '#fff3d2', '#f2dfae']} />
    <V2 id="cArrow" c={['#ffe27a', '#ff9a2e']} />
    <V2 id="cWood" c={['#e2aa66', '#a9683a']} />
  </defs>
);

/* ---- the world ---- */
/** the camera never shows the edge of the paintings: x0..x1, y0..y1 is what is painted */
export type Box = [number, number, number, number];
export const FLAT: Box = [-96, 2016, -54, 1134];
export const WL = 960; // the water line of the pond seen from the side
export const FLOOR = 1955; // where things come to rest on the bottom
export const DEEP: Box = [-96, 2016, -54, 2130];
const pin = (v: View, b: Box) => {
  const z = Math.max(0.915, v.z), w = 960 / z, h = 540 / z;
  return {z, cx: cl(v.cx, b[0] + w, b[1] - w), cy: cl(v.cy, b[2] + h, b[3] - h)};
};
export const World: React.FC<{v: View; box?: Box; children?: any}> = ({v, box = FLAT, children}) => {
  const f = pin(v, box);
  return <g transform={`translate(960 540) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>{children}</g>;
};
export const spot = (v: View, x: number, y: number, box: Box = FLAT): P => {
  const f = pin(v, box);
  return [960 + (x - f.cx) * f.z, 540 + (y - f.cy) * f.z];
};
/** a painted place at its own size */
export const Scene2: React.FC<{id: string; blur?: number; flip?: boolean}> = ({id, blur = 0, flip}) => (
  <g transform={flip ? 'translate(1920 0) scale(-1 1)' : undefined}>
    {blur < 1 && <Pic id={id} x={-96} y={-54} w={2112} />}
    {blur > 0 && <Pic id={id + '_blur'} x={-96} y={-54} w={2112} op={blur} />}
  </g>
);
/** the height of the water at x. amp = how rough it is */
export const wave = (t: number, x: number, amp = 6) => WL + amp * (Math.sin(x / 130 + t * 1.9) * 0.6 + Math.sin(x / 71 - t * 2.6) * 0.4);
const surf = (t: number, amp: number, dy = 0) => {
  let d = `M-120 ${wave(t, -120, amp) + dy}`;
  for (let x = -90; x <= 2040; x += 30) d += `L${x} ${(wave(t, x, amp) + dy).toFixed(1)}`;
  return d;
};
/** the pond cut open: air above, water below. back = behind the water (people at the edge), over = clear things in front of it */
export const Deep: React.FC<{t: number; v: View; air?: 'edge' | 'finish'; flip?: boolean; blur?: number; amp?: number; back?: any; over?: any; children?: any; tint?: number}> = ({t, v, air = 'edge', flip, blur = 0, amp = 6, back: behind, over, children, tint = 0.11}) => {
  const id = uid(), low = surf(t, amp) + 'L2040 2200L-120 2200Z';
  return (
    <World v={v} box={DEEP}>
      <Scene2 id={air} blur={blur} flip={flip} />
      {behind}
      <clipPath id={id}><path d={low} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <Pic id={blur > 0.6 ? 'under_blur' : 'under'} x={-96} y={946} w={2112} />
        <Beams t={t} />
      </g>
      {children}
      <path d={low} fill="url(#cTint)" opacity={tint} />
      <path d={surf(t, amp, 7)} fill="none" stroke="#ffffff" strokeWidth={9} opacity={0.35} />
      <path d={surf(t, amp)} fill="none" stroke="#eafcff" strokeWidth={6} opacity={0.95} />
      {over}
    </World>
  );
};
const Beams: React.FC<{t: number}> = ({t}) => (
  <g>
    {[0, 1, 2, 3, 4].map((i) => {
      const x = 380 + i * 280 + sn(t, 7 + i, i * 0.3) * 40;
      return <path key={i} d={`M${x} 950h${70 + i * 9}L${x + (i - 2) * 130 + 170} 1900h-210Z`} fill="#fff" opacity={0.06 + 0.05 * sn(t, 4 + i * 0.7, i * 0.21)} />;
    })}
  </g>
);
/** the back edge of the marble rim in "edge": people behind it are cut off there */
export const RIM = (x: number) => 814 + ((x - 960) / 960) ** 2 * (x < 960 ? 50 : 26);
export const Behind: React.FC<{children: any}> = ({children}) => {
  const id = uid();
  let d = 'M-100 -200';
  for (let x = -100; x <= 2020; x += 60) d += `L${x} ${RIM(x)}`;
  return (
    <g>
      <clipPath id={id}><path d={d + 'L2020 -200Z'} /></clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
    </g>
  );
};
/** something floating in water seen from above: its lower part fades under y, with rings around it */
export const Dip: React.FC<{t: number; x: number; y: number; w: number; children: any; o?: number}> = ({t, x, y, w, children, o = 0.25}) => {
  const id = uid(), b = w * 0.09;
  return (
    <g>
      <clipPath id={id}><path d={`M-400 -900H2400V${y}H${x + w}Q${x} ${y + b * 2} ${x - w} ${y}H-400Z`} /></clipPath>
      <clipPath id={id + 'b'}><path d={`M-400 1500H2400V${y}H${x + w}Q${x} ${y + b * 2} ${x - w} ${y}H-400Z`} /></clipPath>
      {o > 0 && <g clipPath={`url(#${id}b)`} opacity={o}>{children}</g>}
      <g clipPath={`url(#${id})`}>{children}</g>
      {[0, 0.5].map((q) => { const k = (t * 0.45 + q) % 1; return <ellipse key={q} cx={x} cy={y + 2} rx={w * (1 + k * 0.5)} ry={b * 1.6 * (1 + k * 0.5)} fill="none" stroke="#fff" strokeWidth={5 * (1 - k)} opacity={0.8 * (1 - k)} />; })}
    </g>
  );
};

/* ---- water in motion ---- */
export const Bubbles: React.FC<{t: number; x: number; y: number; n?: number; w?: number; h?: number; r?: number; v?: number; seed?: number; a?: number; b?: number}> = ({t, x, y, n = 8, w = 60, h = 500, r = 16, v = 260, seed = 0, a = -1e9, b = 1e9}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const sp = v * (0.7 + 0.6 * rnd(i * 3 + seed)), life = h / sp, k0 = (t / life + rnd(i + seed)) , k = k0 % 1, born = t - k * life;
      if (born < a || born > b) return null;
      const R = r * (0.35 + 0.9 * rnd(i * 7 + seed)) * cl(k * 6) * (1 - cl((k - 0.9) * 10));
      return <Bub key={i} x={x + (rnd(i * 5 + seed) - 0.5) * w + Math.sin(t * 4 + i * 2) * 8} y={y - k * h} r={R} />;
    })}
  </g>
);
export const Bub: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => r < 0.5 ? null : (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#e6fbff" fillOpacity={0.35} stroke="#ffffff" strokeWidth={Math.max(2, r * 0.13)} />
    <path d={`M${-r * 0.55} ${-r * 0.2}Q${-r * 0.4} ${-r * 0.6} 0 ${-r * 0.62}`} fill="none" stroke="#fff" strokeWidth={r * 0.2} strokeLinecap="round" />
  </g>
);
export const Drip: React.FC<{x: number; y: number; r: number; a?: number; o?: number}> = ({x, y, r, a = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r})`} opacity={o}>
    <path d="M0-1.5C.5-.5 .85 0 .85.35A.85.85 0 0 1-.85.35C-.85 0-.5-.5 0-1.5Z" fill="url(#cDrop)" stroke="#1f6fb8" strokeWidth={0.12} />
    <ellipse cx={-0.3} cy={0.25} rx={0.16} ry={0.28} fill="#fff" opacity={0.9} />
  </g>
);
/** water thrown up at moment a: a crown and flying drops */
export const Splash: React.FC<{t: number; a: number; x: number; y: number; s?: number; n?: number; seed?: number; d?: number}> = ({t, a, x, y, s = 1, n = 18, seed = 0, d = 1.1}) => {
  const q = t - a;
  if (q < 0 || q > d) return null;
  const k = q / d, up = Math.sin(Math.min(1, 0.1 + k * 1.5) * Math.PI) * 215 * s, w = (95 + 75 * eo(k)) * s;
  /** a crown of fat, round-headed fingers of water */
  const crown = (N: number, h: number, wide: number, sd: number) => {
    let p = `M${x - w * wide} ${y + 14}`;
    const step = (2 * w * wide) / N, r = step * 0.27;
    for (let i = 0; i < N; i++) {
      const c = x - w * wide + step * (i + 0.5), u = (c - x) / (w * wide), tx = c + u * w * 0.42 * eo(k), ty = y - up * h * (1 - 0.5 * u * u) * (0.7 + 0.4 * rnd(i * 3 + sd)), vx = x - w * wide + step * (i + 1), vy = y - up * h * 0.26 * (1 - u * u * 0.6);
      p += `C${c - step * 0.3} ${mix(y, ty, 0.4)} ${tx - r * 0.75} ${mix(y, ty, 0.6)} ${tx - r} ${ty}A${r} ${r} 0 1 1 ${tx + r} ${ty}C${tx + r * 0.75} ${mix(y, ty, 0.6)} ${c + step * 0.3} ${mix(y, ty, 0.4)} ${i < N - 1 ? vx : x + w * wide} ${i < N - 1 ? vy : y + 14}`;
    }
    return p + `Q${x} ${y + 34 * s} ${x - w * wide} ${y + 14}Z`;
  };
  return (
    <g>
      {up > 6 && <g strokeLinejoin="round" stroke="#ffffff" opacity={1 - cl((k - 0.5) * 6)}>
        <path d={crown(6, 1, 1.25, seed)} fill="url(#cSpl)" strokeWidth={4.5 * Math.sqrt(s)} />
        <path d={crown(5, 0.62, 1, seed + 40)} fill="url(#cSpl)" strokeWidth={4 * Math.sqrt(s)} />
      </g>}
      {[...Array(n)].map((_, i) => {
        const g = (rnd(i + seed) - 0.5) * 1.7, sp = (420 + 620 * rnd(i * 3 + seed)) * Math.sqrt(s), X = x + Math.sin(g) * sp * q * 1.1, Y = y - Math.cos(g) * sp * q + 950 * q * q;
        return Y > y + 20 ? null : <Drip key={i} x={X} y={Y} r={(8 + 15 * rnd(i * 7 + seed)) * Math.sqrt(s)} a={g * 50} />;
      })}
    </g>
  );
};

/* ---- eyes for creatures ---- */
export type Look2 = 'calm' | 'stern' | 'shout' | 'glare' | 'shock' | 'joy' | 'sad' | 'smug' | 'sleep';
const Orb: React.FC<{x: number; y: number; r: number; lx: number; ly: number; lid: number; tilt?: number; low?: number; skin: string; big?: number; cry?: number}> = ({x, y, r, lx, ly, lid, tilt = 0, low = 0, skin, big = 1, cry = 0}) => {
  const id = uid(), R = r * big;
  return (
    <g transform={`translate(${x} ${y})`}>
      <clipPath id={id}><circle r={R} /></clipPath>
      <circle r={R} fill="#fffdf6" stroke={OUT} strokeWidth={r * 0.2} />
      <g clipPath={`url(#${id})`}>
        <circle cx={lx * R * 0.46} cy={ly * R * 0.46} r={R * (big > 1.1 ? 0.34 : 0.5)} fill="#2a1712" />
        <circle cx={lx * R * 0.46 + R * 0.17} cy={ly * R * 0.46 - R * 0.2} r={R * 0.16} fill="#fff" />
        {cry > 0 && <path d={`M${-R} ${R * (1 - 0.7 * cry)}Q0 ${R * (0.75 - 0.7 * cry)} ${R} ${R * (1 - 0.7 * cry)}V${R}H${-R}Z`} fill="#9fdcff" opacity={0.9} />}
        {lid > 0.02 && <g transform={`rotate(${tilt})`}><rect x={-R * 2} y={-R * 3} width={R * 4} height={R * 2 + R * 2 * lid} fill={skin} stroke={OUT} strokeWidth={r * 0.2} /></g>}
        {low > 0.02 && <rect x={-R * 2} y={R - R * 2 * low} width={R * 4} height={R * 3} fill={skin} stroke={OUT} strokeWidth={r * 0.16} />}
      </g>
    </g>
  );
};
const LID: Record<Look2, [number, number, number, number]> = { // lid, tilt towards the nose, lower lid, size
  calm: [0.16, 0, 0, 1], stern: [0.33, 9, 0, 1], shout: [0.2, 14, 0, 1.06], glare: [0.47, 15, 0.12, 1], shock: [0, 0, 0, 1.28], joy: [0, 0, 0.26, 1.08], sad: [0.26, -16, 0, 1.05], smug: [0.42, 0, 0.16, 1], sleep: [1, 0, 0, 1],
};

/* ---- Captain Zoom ---- origin: the middle of his foot; about 330 wide and 280 tall at s = 1 */
const spiral = (() => {
  let d = '';
  for (let i = 0; i <= 70; i++) { const k = i / 70, r = 78 * (1 - k * 0.93), g = -0.4 + k * Math.PI * 4.4; d += `${i ? 'L' : 'M'}${(-34 + Math.cos(g) * r + k * 3).toFixed(1)} ${(-104 + Math.sin(g) * r).toFixed(1)}`; }
  return d;
})();
export const Zoom: React.FC<{
  t: number; x: number; y: number; s?: number; flip?: boolean; r?: number; mood?: Look2; lx?: number; ly?: number;
  arm?: number | null; salute?: number; sway?: number; sq?: number; hat?: P | null; hatR?: number; tears?: number; medal?: boolean; rub?: number; seed?: number; shadow?: boolean; knot?: number; talk?: number;
}> = ({t, x, y, s = 1, flip, r = 0, mood = 'stern', lx = 0.4, ly = 0, arm = null, salute = 0, sway = 0, sq = 0, hat = [0, 0], hatR = 0, tears = 0, medal, rub, seed = 0.3, shadow, knot = 0, talk = 0}) => {
  const [lid, tilt, low, big] = LID[mood], shut = blinks(t, seed), tall = mood === 'shock' ? 26 : mood === 'glare' ? -8 : 0,
    b = sn(t, 2.4, seed) * 3, w = sway + sn(t, 3.3, seed) * 4,
    E: P[] = [[86 + w + knot * 46, -212 - tall + b], [150 + w * 1.1 - knot * 46, -210 - tall + b * 0.8]],
    skin = '#f0c264';
  const [hx, hy] = [(E[0][0] + E[1][0]) / 2, Math.min(E[0][1], E[1][1]) - 24 * big];
  const g = ((arm ?? 0) * Math.PI) / 180, A: P = [104, -78],
    H: P = salute > 0 ? [mix(150, 188, salute), mix(-60, -226, salute)] : rub !== undefined ? [132 + Math.sin(rub * 15) * 13, -66 + Math.cos(rub * 15) * 7] : arm === null ? (medal ? [70, -30 + b] : [132, -46 + b]) : [A[0] + Math.cos(g) * 122, A[1] - Math.sin(g) * 122];
  const pts = arm !== null && !salute && rub === undefined;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${(flip ? -s : s) * (1 + sq * 0.55)} ${s * (1 - sq)})`} strokeLinejoin="round" strokeLinecap="round">
      {shadow && <ellipse cy={2} rx={165} ry={14} fill="#1d5a6b" opacity={0.28} />}
      {/* foot and neck */}
      <path d="M-178 0C-150 -26 -112 -42 -60 -46L38 -48C76 -56 82 -90 84 -124C82 -176 162 -178 164 -122C166 -92 152 -58 152 -32C154 -8 142 0 122 0Z" fill="url(#cBody)" stroke={OUT} strokeWidth={7} />
      <path d="M-140 -10H118" stroke="#c78a3a" strokeWidth={5} opacity={0.6} strokeDasharray="16 15" />
      <path d="M97 -128C98 -152 116 -160 132 -158" stroke="#fff8dc" strokeWidth={7} fill="none" opacity={0.8} />
      {/* shell */}
      <circle cx={-34} cy={-104} r={88} fill="url(#cShell)" stroke={OUT} strokeWidth={7.5} />
      <path d={spiral} fill="none" stroke="#8f2b2b" strokeWidth={8} opacity={0.75} />
      <path d={spiral} fill="none" stroke="#ffd9b0" strokeWidth={5} transform="translate(-3 -5)" opacity={0.85} />
      <path d="M-102 -138Q-88 -172 -54 -180" stroke="#fff" strokeWidth={11} fill="none" opacity={0.75} />
      {medal && (
        <g transform="translate(120 -62) scale(1.25)">
          <path d="M-13 -20L0 8L13 -20Z" fill="#3a7fc4" stroke={OUT} strokeWidth={4} />
          <circle cy={18} r={19} fill="url(#cBrass)" stroke={OUT} strokeWidth={4.5} /><path d="M0 7L3.5 14.500L11.500 15L5.500 20.500L7.500 28L0 24L-7.500 28L-5.500 20.500L-11.500 15L-3.500 14.500Z" fill="#fff6cf" />
        </g>
      )}
      {/* stalks and eyes */}
      {E.map((e, i) => <path key={i} d={`M${106 + i * 36} -146Q${106 + i * 36 + (i ? 6 : -6)} -178 ${e[0]} ${e[1]}`} fill="none" stroke={OUT} strokeWidth={21} />)}
      {E.map((e, i) => <path key={i} d={`M${106 + i * 36} -140Q${106 + i * 36 + (i ? 6 : -6)} -178 ${e[0]} ${e[1]}`} fill="none" stroke="#f3cb70" strokeWidth={10} />)}
      {E.map((e, i) => mood === 'sleep' || shut > 0.85 && mood !== 'shock' ? (
        <g key={i} transform={`translate(${e[0]} ${e[1]})`}><circle r={27} fill={skin} stroke={OUT} strokeWidth={5.5} /><path d="M-17 3Q0 14 17 3" fill="none" stroke={OUT} strokeWidth={5.5} /></g>
      ) : <Orb key={i} x={e[0]} y={e[1]} r={27} lx={lx} ly={ly} lid={Math.max(lid, mood === 'shock' ? 0 : shut)} tilt={(i ? -1 : 1) * tilt} low={low} skin={skin} big={big} cry={tears} />)}
      {/* a very serious mouth under a very small moustache */}
      <g transform="translate(136 -112)">
        {mood === 'shout' || mood === 'shock' ? (
          <g><path d={`M-20 0Q2 -9 24 0Q26 ${26 + talk * 14} 2 ${28 + talk * 14}Q-22 ${26 + talk * 14} -20 0Z`} fill="#6b1d25" stroke={OUT} strokeWidth={5} /><ellipse cx={2} cy={20 + talk * 11} rx={12} ry={7} fill="#e56a62" /></g>
        ) : mood === 'joy' ? (
          <path d="M-22 -3Q2 9 26 -5Q24 25 2 25Q-18 24 -22 -3Z" fill="#6b1d25" stroke={OUT} strokeWidth={5} />
        ) : <path d={mood === 'sad' ? 'M-16 14Q3 1 22 13' : mood === 'smug' ? 'M-15 8Q6 17 24 3' : 'M-15 9Q3 5 21 9'} fill="none" stroke={OUT} strokeWidth={6} />}
        <path d="M2 -9Q-8 -17 -18 -8Q-27 0 -34 -11Q-32 5 -19 4Q-6 3 2 -5Q10 3 23 3Q36 4 38 -12Q31 -1 22 -9Q12 -17 2 -9Z" fill="#5a3420" stroke={OUT} strokeWidth={3} />
      </g>
      {hat && <Hat x={hx + hat[0]} y={hy + hat[1]} r={hatR + w * 0.35} />}
      {/* the arm that gives the orders */}
      <path d={`M${A[0]} ${A[1]}Q${mix(A[0], H[0], 0.5) + (salute ? 34 : 0)} ${mix(A[1], H[1], 0.5) + (pts ? 9 : 16)} ${H[0]} ${H[1]}`} fill="none" stroke={OUT} strokeWidth={20} />
      <path d={`M${A[0]} ${A[1]}Q${mix(A[0], H[0], 0.5) + (salute ? 34 : 0)} ${mix(A[1], H[1], 0.5) + (pts ? 9 : 16)} ${H[0]} ${H[1]}`} fill="none" stroke="#f3cb70" strokeWidth={10} />
      <g transform={`translate(${H[0]} ${H[1]}) rotate(${salute ? -50 : pts ? -(arm || 0) : 60})`}>
        {pts && <rect x={6} y={-15} width={34} height={13} rx={6.500} fill="#fff" stroke={OUT} strokeWidth={4.500} />}
        <circle r={17} fill="#fff" stroke={OUT} strokeWidth={5} />
        {rub !== undefined && <path d="M-22 -4Q-4 -20 20 -8Q26 14 6 24Q-20 20 -22 -4Z" fill="#7fd0ef" stroke={OUT} strokeWidth={4.500} />}
      </g>
      {tears > 0 && E.map((e, i) => [0, 1].map((k) => { const q = (t * 0.7 + i * 0.4 + k * 0.5) % 1; return <Drip key={i + '-' + k} x={e[0] + (i ? 24 : -24) + (i ? 1 : -1) * q * 24} y={e[1] + 14 + q * q * 130} r={9 * tears * Math.sin(Math.min(1, q * 4) * 1.57)} o={1 - cl((q - 0.8) * 5)} />; }))}
    </g>
  );
};
/** the captain's hat: its lower edge is at x,y */
export const Hat: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <path d="M-56 -20C-74 -62 -34 -74 2 -72C44 -74 76 -58 56 -20Z" fill="url(#cWhite)" stroke={OUT} strokeWidth={6} />
    <path d="M-58 -28Q0 -18 58 -28V-4Q0 8 -58 -4Z" fill="#24457a" stroke={OUT} strokeWidth={5.500} />
    <path d="M-10 0Q44 6 60 -8Q88 2 80 14Q42 22 -2 8Z" fill="#1b2f52" stroke={OUT} strokeWidth={5} />
    <g transform="translate(6 -42)" fill="none" stroke="#e2a52c" strokeWidth={6} strokeLinecap="round"><path d="M0 -14V13M-9 -6H9M-14 4Q-10 14 0 14Q10 14 14 4" /></g>
  </g>
);

/* ---- the frog nobody invited ---- origin: between the feet, about 270 wide */
export const Frog: React.FC<{t: number; x: number; y: number; s?: number; r?: number; crouch?: number; leap?: number; lx?: number; ly?: number; grin?: number; flip?: boolean; shut?: number; seed?: number; sheepish?: number}> = ({t, x, y, s = 1, r = 0, crouch = 0, leap = 0, lx = 0, ly = 0, grin = 1, flip, shut = 0, seed = 0.7, sheepish = 0}) => {
  const br = sn(t, 1.9, seed) * 0.015, k = Math.max(shut, blinks(t, seed));
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${(flip ? -s : s) * (1 + crouch * 0.16)} ${s * (1 - crouch * 0.24 + br)})`} strokeLinejoin="round" strokeLinecap="round">
      {[-1, 1].map((d) => (
        <g key={d}>
          {leap > 0.05 ? (
            <g>
              <path d={`M${d * 70} -46Q${d * 130} ${-10 + leap * 40} ${d * (105 + leap * 30)} ${30 + leap * 90}`} fill="none" stroke={OUT} strokeWidth={46} /><path d={`M${d * 70} -46Q${d * 130} ${-10 + leap * 40} ${d * (105 + leap * 30)} ${30 + leap * 90}`} fill="none" stroke="#5fb043" strokeWidth={33} />
              <path d={`M${d * (105 + leap * 30)} ${30 + leap * 90}l${d * 34} 26m${-d * 34} -26l${d * 4} 40m${-d * 4} -40l${-d * 24} 30`} stroke={OUT} strokeWidth={20} fill="none" /><path d={`M${d * (105 + leap * 30)} ${30 + leap * 90}l${d * 34} 26m${-d * 34} -26l${d * 4} 40m${-d * 4} -40l${-d * 24} 30`} stroke="#8fd057" strokeWidth={10} fill="none" />
            </g>
          ) : (
            <g>
              <ellipse cx={d * 108} cy={-46} rx={48} ry={44} fill="url(#cFrog)" stroke={OUT} strokeWidth={7} />
              <path d={`M${d * 74} 0Q${d * 90} -24 ${d * 122} -20Q${d * 158} -16 ${d * 164} 0Z`} fill="#8fd057" stroke={OUT} strokeWidth={6} />
            </g>
          )}
        </g>
      ))}
      <path d="M0 -190C78 -190 122 -132 118 -78C114 -22 66 -6 0 -6C-66 -6 -114 -22 -118 -78C-122 -132 -78 -190 0 -190Z" fill="url(#cFrog)" stroke={OUT} strokeWidth={7.500} />
      <path d="M0 -92C52 -92 84 -70 80 -44C76 -16 44 -10 0 -10C-44 -10 -76 -16 -80 -44C-84 -70 -52 -92 0 -92Z" fill="url(#cFrogB)" />
      {[-1, 1].map((d) => <path key={d} d={leap > 0.05 ? `M${d * 66} -70Q${d * 112} -96 ${d * 128} ${-120 - leap * 44}` : `M${d * 62} -66Q${d * 70} -28 ${d * 46} -4`} fill="none" stroke={OUT} strokeWidth={28} />)}
      {[-1, 1].map((d) => <path key={d} d={leap > 0.05 ? `M${d * 66} -70Q${d * 112} -96 ${d * 128} ${-120 - leap * 44}` : `M${d * 62} -66Q${d * 70} -28 ${d * 46} -4`} fill="none" stroke="#84cc52" strokeWidth={16} />)}
      {[[-74, -118], [-60, -148], [78, -122], [30, -176]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={i % 2 ? 7 : 10} fill="#3f8f3c" opacity={0.5} />)}
      <path d={grin > 0.5 ? 'M-72 -124Q0 -78 72 -124' : 'M-58 -112Q0 -118 58 -112'} fill="none" stroke={OUT} strokeWidth={7} />
      {grin > 1.5 && <path d="M-66 -120Q0 -80 66 -120Q46 -66 0 -66Q-46 -66 -66 -120Z" fill="#7a2130" stroke={OUT} strokeWidth={6} />}
      <path d="M-86 -120q-10 -6 -6 -14M86 -120q10 -6 6 -14" fill="none" stroke={OUT} strokeWidth={5} />
      <ellipse cx={-88} cy={-104} rx={15} ry={9} fill="#ff9a7a" opacity={0.6} /><ellipse cx={88} cy={-104} rx={15} ry={9} fill="#ff9a7a" opacity={0.6} />
      {[-1, 1].map((d) => (
        <g key={d}>
          <circle cx={d * 56} cy={-186} r={38} fill="#8ed256" stroke={OUT} strokeWidth={7} />
          {k > 0.85 ? <path d={`M${d * 56 - 20} -186Q${d * 56} -172 ${d * 56 + 20} -186`} fill="none" stroke={OUT} strokeWidth={6} /> : <Orb x={d * 56} y={-188} r={27} lx={lx} ly={ly} lid={Math.max(k, sheepish * 0.28)} tilt={-d * 14 * sheepish} skin="#8ed256" />}
        </g>
      ))}
    </g>
  );
};

/* ---- the pumpkin ---- origin: its middle, 620 wide and 440 tall. face: 0 none .. */
export const PUMP_WL = 52; // how far below its middle the water stands
export const Pumpkin: React.FC<{t: number; x: number; y: number; s?: number; r?: number; mood?: 'sleep' | 'peek' | 'oops' | 'none'; name?: boolean; zz?: boolean; lx?: number}> = ({t, x, y, s = 1, r = 0, mood = 'sleep', name, zz, lx = 0}) => {
  const q = (t * 0.45) % 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-26 -196C-30 -244 -66 -262 -84 -272L-52 -304C-10 -292 26 -254 30 -196Z" fill="#6da544" stroke={OUT} strokeWidth={8} />
      <path d="M-6 -206C-8 -246 -34 -270 -54 -284" fill="none" stroke="#a9d56e" strokeWidth={8} />
      <path d="M26 -206C90 -262 120 -196 86 -186C64 -182 72 -218 100 -214" fill="none" stroke={OUT} strokeWidth={13} /><path d="M26 -206C90 -262 120 -196 86 -186C64 -182 72 -218 100 -214" fill="none" stroke="#8cc55a" strokeWidth={6} />
      {([[-216, 96, 160], [216, 96, 160], [-122, 126, 200], [122, 126, 200], [0, 134, 212]] as const).map(([cx, rx, ry], i) => (
        <g key={i}><ellipse cx={cx} rx={rx} ry={ry} fill={i < 2 ? 'url(#cPumpS)' : 'url(#cPump)'} stroke={OUT} strokeWidth={7.500} /><path d={`M${cx - rx * 0.5} ${-ry * 0.58}Q${cx - rx * 0.76} ${-ry * 0.2} ${cx - rx * 0.72} ${ry * 0.16}`} fill="none" stroke="#ffe19a" strokeWidth={10} opacity={0.55} /></g>
      ))}
      {mood !== 'none' && (
        <g transform="translate(0 -84)">
          {mood === 'sleep' ? [-1, 1].map((d) => <path key={d} d={`M${d * 78 - 34} 0Q${d * 78} 26 ${d * 78 + 34} 0`} fill="none" stroke={OUT} strokeWidth={10} />) : [-1, 1].map((d) => <Orb key={d} x={d * 76} y={-4} r={mood === 'oops' ? 36 : 32} lx={lx} ly={mood === 'oops' ? -0.3 : 0} lid={mood === 'peek' ? (d < 0 ? 0.62 : 0.86) : 0} skin="#fba03a" />)}
          {mood === 'oops' ? <ellipse cy={52} rx={16} ry={20} fill="#7a2a16" stroke={OUT} strokeWidth={6} /> : <path d="M-34 38Q0 62 34 38" fill="none" stroke={OUT} strokeWidth={9} />}
          {[-1, 1].map((d) => <ellipse key={d} cx={d * 138} cy={30} rx={26} ry={15} fill="#ff6a4a" opacity={0.5} />)}
          {zz && <Bub x={52 + q * 6} y={30 - q * 12} r={8 + 32 * Math.sin(q * 3.14)} />}
        </g>
      )}
      {name && <Zname x={0} y={29} s={70} c="#fff6dc" edge="#8f3d10" />}
    </g>
  );
};
/** the captain's name, painted by hand on whatever he is sailing today */
export const Zname: React.FC<{x: number; y: number; s: number; c?: string; edge?: string; r?: number}> = ({x, y, s, c = '#24457a', edge, r = -3}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    {edge && <g transform="translate(0 4)" opacity={0.9}><Txt x={0} y={0} s={s} c={edge}>ZOOM</Txt></g>}
    <Txt x={0} y={0} s={s} c={c}>ZOOM</Txt>
  </g>
);

/* ---- things that float and sink ---- */
export const Pebble: React.FC<{x: number; y: number; s?: number; r?: number; name?: boolean}> = ({x, y, s = 1, r = 0, name}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-120 -58C-118 -112 -52 -128 6 -126C76 -128 124 -100 122 -52C122 -14 74 0 0 0C-76 0 -122 -12 -120 -58Z" fill="url(#cPeb)" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-92 -72Q-78 -104 -28 -109" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.85} /><path d="M52 -112Q84 -76 70 -8" stroke="#8d979f" strokeWidth={5} fill="none" opacity={0.7} />
    {name && <Zname x={0} y={-40} s={54} />}
  </g>
);
const facets = (n: number, w: number, h: number, seed: number, x = 0, y = 0) => [...Array(n)].map((_, i) => {
  const a = x + (rnd(i * 3.1 + seed) - 0.5) * w, b = y + (rnd(i * 5.7 + seed) - 0.5) * h, q = 0.16 * (w + h) * 0.5, p = (k: number) => `${(a + (rnd(i * 7 + k + seed) - 0.5) * q * 2).toFixed(1)},${(b + (rnd(i * 11 + k * 3 + seed) - 0.5) * q * 1.6).toFixed(1)}`;
  return <polygon key={i} points={`${p(1)} ${p(2)} ${p(3)}`} fill={i % 3 ? '#ffffff' : '#7288a0'} opacity={i % 3 ? 0.5 : 0.3} />;
});
/** foil pressed tight. r = 100: about a quarter of what the water line lets the cup push away */
export const FoilBall: React.FC<{x: number; y: number; s?: number; r?: number; name?: boolean; seed?: number}> = ({x, y, s = 1, r = 0, name, seed = 4}) => {
  const id = uid(), P0 = [...Array(16)].map((_, i) => { const g = (i / 16) * 6.283, q = 96 + rnd(i + seed) * 9; return `${(Math.cos(g) * q).toFixed(1)},${(Math.sin(g) * q).toFixed(1)}`; }).join(' ');
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
      <clipPath id={id}><polygon points={P0} /></clipPath>
      <polygon points={P0} fill="url(#cFoilB)" stroke={OUT} strokeWidth={7} />
      <g clipPath={`url(#${id})`}>{facets(26, 190, 190, seed)}<path d="M-70 -20L-20 -60L30 -30L74 -64M-60 44L-6 62L40 34L80 52M-20 -60L-34 -96M30 -30L40 34" fill="none" stroke="#6d8196" strokeWidth={4} opacity={0.55} /></g>
      {name && <g><rect x={-86} y={-32} width={172} height={64} rx={26} fill="#eaf1f7" opacity={0.85} /><Zname x={0} y={20} s={56} /></g>}
    </g>
  );
};
/** the foil from flat sheet (up = 0) to hollow cup (up = 1). Origin: the middle of its bottom. cut = sliced open, so the hollow shows; fill = water inside, 0..1 */
export const CUP = {rim: 232, bot: 158, h: 176};
export const Cup: React.FC<{t: number; x: number; y: number; s?: number; r?: number; up?: number; name?: boolean; cut?: boolean; fill?: number; children?: any; seed?: number; bowl?: boolean}> = ({t, x, y, s = 1, r = 0, up = 1, name, cut, fill = 0, children, seed = 9, bowl}) => {
  const id = uid(), T = CUP.rim, B = mix(T, CUP.bot, up), h = mix(9, CUP.h, up), ry = mix(62, 34, up), n = mix(5, 2.3, up);
  const rim = [...Array(48)].map((_, i) => { const g = (i / 48) * 6.283, c = Math.cos(g), z = Math.sin(g), f = (v: number) => Math.sign(v) * Math.abs(v) ** (2 / n), q = 1 + (bowl ? 0 : (rnd(i + seed) - 0.5) * 0.018); return [f(c) * T * q * (z < 0 ? mix(0.9, 1, up) : 1), -h + f(z) * ry * q] as P; });
  const line = (a: P[]) => a.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('');
  const front = rim.slice(0, 25), k = mix(0.12, 0.62, up);
  const wall = `${line(front)}C${-T * 0.98} ${-h * k} ${-B * 1.05} ${ry * 0.9} ${-B * 0.72} ${ry * 0.9 * (1 - up) + up * 0}Q0 ${ry * (1 - up) + 6} ${B * 0.72} ${ry * 0.9 * (1 - up)}C${B * 1.05} ${ry * 0.9} ${T * 0.98} ${-h * k} ${front[0][0]} ${front[0][1]}Z`;
  const U = `M${-T} ${-h}C${-T * 0.98} ${-h * 0.5} ${-B * 1.08} 0 ${-B * 0.72} 0H${B * 0.72}C${B * 1.08} 0 ${T * 0.98} ${-h * 0.5} ${T} ${-h}`;
  const steel = bowl ? 'url(#cSteel)' : 'url(#cFoil)', lev = -mix(8, h - 4, cl(fill));
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      {cut ? (
        <g>
          <clipPath id={id}><path d={U + 'Z'} /></clipPath>
          <path d={U + 'Z'} fill="#eef4fa" />
          <g clipPath={`url(#${id})`}>{!bowl && facets(16, 440, 170, seed, 0, -90)}<path d={`M${-T} ${-h}H${T}V${-h + 60}H${-T}Z`} fill="#8fa1b3" opacity={0.18} /></g>
          <clipPath id={id + 'in'}><path d={`M-900 -1500H900V${-h}H-900Z`} /><path d={U + 'Z'} /></clipPath>
          <g clipPath={`url(#${id}in)`}>{children}</g>
          {fill > 0.01 && <g clipPath={`url(#${id})`}><path d={`M${-T} ${lev + Math.sin(t * 7) * 3}Q${-T / 2} ${lev - 9} 0 ${lev}T${T} ${lev - Math.sin(t * 7) * 3}V20H${-T}Z`} fill="#38b3dc" opacity={0.72} stroke="#eafcff" strokeWidth={5} /></g>}
          <path d={U} fill="none" stroke={OUT} strokeWidth={22} /><path d={U} fill="none" stroke={bowl ? '#b9cad8' : '#e3ebf2'} strokeWidth={11} />
        </g>
      ) : (
        <g>
          <path d={line(rim) + 'Z'} fill={up < 0.15 ? 'url(#cFoilB)' : 'url(#cFoilIn)'} stroke={OUT} strokeWidth={6.500} />
          <clipPath id={id}><path d={wall} /></clipPath>
          <clipPath id={id + 'in'}><path d={`M-900 -1500H900V${-h}H-900Z`} /><path d={line(rim) + 'Z'} /><path d={wall} /></clipPath>
          {up > 0.5 && <g clipPath={`url(#${id}in)`}>{children}</g>}
          <path d={wall} fill={steel} stroke={OUT} strokeWidth={6.500} />
          <g clipPath={`url(#${id})`}>{bowl ? <g><path d={`M${-T * 0.8} ${-h * 0.75}Q${-T * 0.62} ${-h * 0.2} ${-B * 0.5} -14`} stroke="#fff" strokeWidth={18} fill="none" opacity={0.9} /><path d={`M${T * 0.74} ${-h * 0.7}Q${T * 0.6} ${-h * 0.2} ${B * 0.6} -16`} stroke="#6f8598" strokeWidth={12} fill="none" opacity={0.5} /></g> : facets(22, 460, 200, seed, 0, -70)}</g>
          {up < 0.35 && <g opacity={1 - up * 2.5}><clipPath id={id + 's'}><path d={line(rim) + 'Z'} /></clipPath><g clipPath={`url(#${id}s)`}>{facets(18, 460, 120, seed, 0, -h)}</g></g>}
          <path d={line(front)} fill="none" stroke="#ffffff" strokeWidth={7} transform="translate(0 7)" opacity={0.85} />
          {name && up > 0.9 && <Zname x={0} y={-83} s={60} r={-2} />}
        </g>
      )}
    </g>
  );
};
export const Spoon: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <path d="M-9 0Q-13 -120 -17 -196Q0 -216 17 -196Q13 -120 9 0Z" fill="url(#cSteel)" stroke={OUT} strokeWidth={6} />
    <path d="M0 -14C38 -14 50 34 44 66C38 104 16 116 0 116C-16 116 -38 104 -44 66C-50 34 -38 -14 0 -14Z" fill="url(#cSteel)" stroke={OUT} strokeWidth={6.500} />
    <path d="M0 8C22 8 28 40 25 60C20 88 10 94 0 94C-10 94 -20 88 -25 60C-28 40 -22 8 0 8Z" fill="#8fa4b6" opacity={0.6} /><path d="M-22 26Q-30 54 -18 80" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" />
  </g>
);

/* ---- small parts ---- */
export const Ant: React.FC<{t: number; x: number; y: number; s?: number; seed?: number; jump?: number; flag?: string | null; flip?: boolean; lx?: number; ly?: number; shock?: boolean; bored?: boolean}> = ({t, x, y, s = 1, seed = 0, jump = 0, flag = null, flip, lx = 0, ly = 0, shock, bored}) => {
  const j = jump * Math.abs(Math.sin(t * (6 + rnd(seed) * 2.500) + seed * 2)) * 34, w = Math.sin(t * 9 + seed * 3) * 14 * jump, c = ['#9a3b2c', '#7d3140', '#a4532a'][Math.floor(rnd(seed * 3) * 3)];
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse rx={30} ry={6} fill="#2d5b33" opacity={0.25} />
      <g transform={`translate(0 ${-j})`}>
        <path d="M-12 -20L-20 0M2 -20L6 0" stroke={OUT} strokeWidth={6} fill="none" />
        <ellipse cx={-18} cy={-30} rx={21} ry={17} fill={c} stroke={OUT} strokeWidth={4.500} /><ellipse cx={5} cy={-42} rx={15} ry={17} fill={c} stroke={OUT} strokeWidth={4.500} />
        <path d={`M14 -48L${34 + w * 0.3} ${-70 - j * 0.2}M-4 -50L${-22 + w * 0.3} ${bored ? -36 : -74}`} stroke={OUT} strokeWidth={6} fill="none" />
        {flag && <g transform={`translate(${34 + w * 0.3} -70) rotate(${w})`}><path d="M0 14V-52" stroke={OUT} strokeWidth={5} /><path d={`M2 -50L40 ${-40 + w * 0.2}L2 -26Z`} fill={flag} stroke={OUT} strokeWidth={4} /></g>}
        <path d={`M4 -92Q-4 -112 -16 -114M22 -92Q28 -112 40 -112`} stroke={OUT} strokeWidth={4.500} fill="none" />
        <circle cx={13} cy={-76} r={23} fill={c} stroke={OUT} strokeWidth={4.500} />
        {[5, 23].map((q) => <g key={q}><circle cx={q} cy={-80} r={shock ? 9.500 : 7.500} fill="#fff" stroke={OUT} strokeWidth={2.500} /><circle cx={q + lx * 3} cy={-80 + ly * 3} r={shock ? 3.500 : 4} fill="#1b1010" /></g>)}
        {shock ? <ellipse cx={14} cy={-64} rx={4} ry={5} fill="#2d0f0f" /> : bored ? <path d="M7 -64H21" stroke="#2d0f0f" strokeWidth={3.500} /> : <path d="M4 -68Q14 -54 24 -68Z" fill="#5d1420" stroke="#2d0f0f" strokeWidth={2.500} />}
      </g>
    </g>
  );
};
/** a lily pad to stand on, lying in the water. y = its top */
export const Pad: React.FC<{x: number; y: number; w?: number; r?: number}> = ({x, y, w = 200, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} strokeLinejoin="round">
    <path d={`M${-w} 0Q${-w * 0.98} ${-w * 0.13} 0 ${-w * 0.13}Q${w * 0.6} ${-w * 0.13} ${w * 0.86} ${-w * 0.06}L${w * 0.3} 0L${w} ${w * 0.03}Q${w * 0.8} ${w * 0.17} 0 ${w * 0.17}Q${-w * 0.98} ${w * 0.17} ${-w} 0Z`} fill="url(#cLeaf)" stroke="#2d5b33" strokeWidth={6} />
    <path d={`M${w * 0.3} 0L${-w * 0.7} ${-w * 0.03}M${w * 0.3} 0L${-w * 0.3} ${w * 0.1}M${w * 0.3} 0L${-w * 0.1} ${-w * 0.09}`} stroke="#d5f09a" strokeWidth={4} opacity={0.7} fill="none" />
  </g>
);
/** a banner of cloth between two stems, with a word sewn on */
export const Cloth: React.FC<{t: number; x0: number; x1: number; y: number; h?: number; q: string; s?: number; c?: string; wob?: number}> = ({t, x0, x1, y, h = 150, q, s = 104, c = '#d8452f', wob = 1}) => {
  const N = 24, top = (u: number) => y + 34 * (1 - (u * 2 - 1) ** 2) + Math.sin(u * 9 + t * 2.6) * 5 * wob, W = x1 - x0, a = 0.1, X = (u: number) => x0 + W * u;
  let d = '', e = '', r = '', r2 = '';
  for (let i = 0; i <= N; i++) { const u = a + ((1 - 2 * a) * i) / N, u2 = 1 - u; d += `${i ? 'L' : 'M'}${X(u)} ${top(u)}`; e += `L${X(u2)} ${top(u2) + h + Math.sin(u2 * 12 + t * 3.1) * 6 * wob}`; r += `${i ? 'L' : 'M'}${X(u)} ${top(u) + 18}`; r2 += `${i ? 'L' : 'M'}${X(u)} ${top(u) + h - 18}`; }
  const all = widthOf(q, s, 0.09);
  let cx = -all / 2;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={`M${x0} ${y - 12}L${X(a)} ${top(a)}M${x1} ${y - 12}L${X(1 - a)} ${top(1 - a)}M${x0} ${y + h * 0.8}L${X(a)} ${top(a) + h - 8}M${x1} ${y + h * 0.8}L${X(1 - a)} ${top(1 - a) + h - 8}`} stroke={OUT} strokeWidth={11} fill="none" /><path d={`M${x0} ${y - 12}L${X(a)} ${top(a)}M${x1} ${y - 12}L${X(1 - a)} ${top(1 - a)}M${x0} ${y + h * 0.8}L${X(a)} ${top(a) + h - 8}M${x1} ${y + h * 0.8}L${X(1 - a)} ${top(1 - a) + h - 8}`} stroke="#e6c48d" strokeWidth={5} fill="none" />
      {[x0, x1].map((k) => <g key={k}><ellipse cx={k} cy={y - 12} rx={19} ry={9} fill="#e6c48d" stroke={OUT} strokeWidth={4} /><ellipse cx={k + 8} cy={y + h * 0.8} rx={19} ry={9} fill="#e6c48d" stroke={OUT} strokeWidth={4} /></g>)}
      <path d={d + e + 'Z'} fill="url(#cCloth)" stroke={OUT} strokeWidth={7} />
      <path d={r} fill="none" stroke={c} strokeWidth={12} /><path d={r2} fill="none" stroke={c} strokeWidth={12} />
      {[...q].map((ch, i) => { const w = widthOf(ch, s), mid = cx + w / 2, u = 0.5 + mid / W; cx += w + 0.09 * s; return <g key={i} transform={`translate(${X(u)} ${top(u) + h / 2 + s * 0.35}) rotate(${Math.cos(u * 9 + t * 2.6) * 1.5})`}><Txt x={0} y={0} s={s} c={c}>{ch}</Txt></g>; })}
    </g>
  );
};
/** water that has a job: it holds things up */
export const Blob: React.FC<{t: number; x: number; y: number; s?: number; r?: number; mood?: 'push' | 'happy' | 'hey' | 'tired'; seed?: number; reach?: number; o?: number}> = ({t, x, y, s = 1, r = 0, mood = 'happy', seed = 0, reach = 0, o = 1}) => {
  const w = sn(t, 1.300, seed) * 0.04 + (mood === 'push' ? 0.05 + Math.sin(t * 26 + seed * 9) * 0.012 : 0), push = mood === 'push' || mood === 'tired';
  return s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o} strokeLinejoin="round" strokeLinecap="round">
      {[-1, 1].map((d) => <path key={d} d={push ? `M${d * 52} -34Q${d * 74} -62 ${d * 52} ${-92 - reach}` : `M${d * 70} 4Q${d * 100} ${-14 + Math.sin(t * 8 + seed + d) * 12} ${d * 104} ${-44 + Math.sin(t * 8 + seed + d) * 12}`} fill="none" stroke="#1b62ad" strokeWidth={27} />)}
      {[-1, 1].map((d) => <path key={d} d={push ? `M${d * 52} -34Q${d * 74} -62 ${d * 52} ${-92 - reach}` : `M${d * 70} 4Q${d * 100} ${-14 + Math.sin(t * 8 + seed + d) * 12} ${d * 104} ${-44 + Math.sin(t * 8 + seed + d) * 12}`} fill="none" stroke="#6cc2f5" strokeWidth={15} />)}
      <g transform={`scale(${1 + w} ${1 - w})`}>
        <path d="M0 -78C52 -80 84 -44 80 6C78 56 40 74 0 74C-40 74 -78 56 -80 6C-84 -44 -52 -80 0 -78Z" fill="url(#cDrop)" stroke="#1b62ad" strokeWidth={7} />
        <path d="M-52 -26Q-44 -52 -16 -58" stroke="#fff" strokeWidth={11} fill="none" opacity={0.9} />
      </g>
      {[-1, 1].map((d) => mood === 'happy' ? <path key={d} d={`M${d * 26 - 12} 0Q${d * 26} -15 ${d * 26 + 12} 0`} fill="none" stroke="#10284a" strokeWidth={7} /> : <g key={d}><ellipse cx={d * 26} cy={-4} rx={mood === 'hey' ? 14 : 11} ry={mood === 'hey' ? 17 : 13} fill="#fff" stroke="#10284a" strokeWidth={4} /><circle cx={d * 26 + (mood === 'hey' ? d * -3 : 0)} cy={push ? -9 : -4} r={6.500} fill="#10284a" /></g>)}
      {push && <path d="M-38 -26L-16 -20M38 -26L16 -20" stroke="#10284a" strokeWidth={6} />}
      {mood === 'happy' ? <path d="M-18 16Q0 40 18 16Z" fill="#103a72" stroke="#10284a" strokeWidth={5} /> : mood === 'hey' ? <ellipse cy={28} rx={9} ry={12} fill="#103a72" /> : <path d="M-14 28Q-7 20 0 28T14 28" fill="none" stroke="#10284a" strokeWidth={6} />}
    </g>
  );
};
/** the push of the water: its tail at x,y, h long, always up */
export const Up: React.FC<{t: number; a: number; x: number; y: number; h: number; w?: number}> = ({t, a, x, y, h, w = 62}) => {
  const k = popIn(t, a, 0.45);
  if (k <= 0) return null;
  const H = h * k * (1 + sn(t, 0.9) * 0.02), q = w * 0.5, m = Math.min(H * 0.6, w * 1.05);
  return <path d={`M${x - q} ${y}V${y - H + m}H${x - w} L${x} ${y - H}L${x + w} ${y - H + m}H${x + q}V${y}Z`} fill="url(#cArrow)" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />;
};
export const Speed: React.FC<{t: number; x: number; y: number; w?: number; o?: number; droop?: number}> = ({t, x, y, w = 420, o = 1, droop = 0}) => (
  <g stroke="#ffffff" strokeLinecap="round" opacity={o}>
    {[0, 1, 2, 3, 4].map((i) => { const k = (t * 2.6 + i * 0.37) % 1, L = w * (0.35 + 0.3 * rnd(i)); return <path key={i} d={`M${x - (droop ? 0.4 : k) * w * 0.7} ${y + i * 44 - 88 + droop * droop * (260 + i * 30)}h${-L}`} strokeWidth={13 - i} opacity={droop ? 1 : Math.sin(k * 3.14)} transform={droop ? `rotate(${droop * (i % 2 ? 24 : -20)} ${x - w * 0.5} ${y + i * 44 - 88 + droop * droop * 260})` : undefined} />; })}
  </g>
);
export const Table: React.FC<{y: number}> = ({y}) => (
  <g><rect x={-120} y={y + 270} width={2160} height={500} fill="#dcd3c5" /><rect x={-120} y={y} width={2160} height={284} fill="url(#cMarble)" stroke="#a99c8a" strokeWidth={6} /><path d={`M-120 ${y + 284}H2040`} stroke="#fff" strokeWidth={14} /><path d={`M80 ${y + 60}Q300 ${y + 40} 420 ${y + 120}T760 ${y + 170}M1320 ${y + 40}Q1480 ${y + 110} 1700 ${y + 80}T1990 ${y + 150}`} fill="none" stroke="#cfc6bb" strokeWidth={6} opacity={0.8} /></g>
);
