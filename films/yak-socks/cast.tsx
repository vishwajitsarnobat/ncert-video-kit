// The cast, props and sets of this film. People and places are painted (pictures.json); the yaks, the socks, the machine,
// the spiders, the snowman and the bird are drawn here, so that everything can fall over, blink and overact.
import React, {useId} from 'react';
import {PaintedFace, type Head} from './faces';
import {Pic, back, cl, ei, eio, eo, hOf, kf, mix, pr, rnd, sc, sn, type Mood, type P, type View} from '@kit';
import {CREAM, INK, K, Txt, fontFamily} from './text';

export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
/** up and down again between a and b */
export const bump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));
/** a knock that rings out: 1 at a, then a wobble that dies */
export const ring = (t: number, a: number, f = 5, d = 5) => (t < a ? 0 : Math.exp(-(t - a) * d) * Math.cos((t - a) * f * 6.283));
const uid = () => useId().replace(/\W/g, '');

/* ---- people. Measured in ART-NOTES.md ---- */
export const HEADS: Record<string, Head> = {
  proud: {x: 388, y: 312, r: 134, nose: 52, lips: 88, skin: '#eaa671', build: 'child'},
  lever: {x: 505, y: 312, r: 122, nose: 52, lips: 86, turn: 22, skin: '#eaa671', build: 'child'},
  hide: {x: 356, y: 318, r: 134, nose: 52, lips: 95, skin: '#eaa671', build: 'child', mouthOnly: true},
  count: {x: 290, y: 314, r: 134, nose: 52, lips: 88, skin: '#eaa671', build: 'child'},
  closer: {x: 446, y: 342, r: 116, nose: 50, lips: 80, turn: 20, tilt: 8, skin: '#eaa671', build: 'child'},
  cheer: {x: 514, y: 312, r: 134, nose: 52, lips: 88, skin: '#eaa671', build: 'child'},
  stare: {x: 349, y: 312, r: 134, nose: 52, lips: 88, skin: '#eaa671', build: 'child'},
  grandmother: {x: 368, y: 268, r: 66, nose: 35, lips: 60, turn: 16, skin: '#c98a5e', build: 'grandmother'},
  man: {x: 671, y: 172, r: 77, nose: 38, lips: 66, skin: '#eaa671', build: 'man'},
  woman: {x: 975, y: 244, r: 67, nose: 35, lips: 58, turn: -6, tilt: 4, skin: '#eaa671', build: 'woman'},
};
/** the point between the feet, in the picture's own pixels */
const FEET = {proud: [389, 1305], lever: [394, 1299], hide: [354, 1305], count: [290, 1301], closer: [259, 1217], cheer: [514, 1298], stare: [348, 1297], grownups: [657, 1255]} satisfies Record<string, P>;
type Id = keyof typeof FEET;
export const FIST: P = [921, 502];
const skew = (lean: number) => Math.tan((lean * Math.PI) / 180);
/** x,y = between the feet; gh = how tall Norbu stands. Nobody travels: they act with lean (degrees to the right, feet stay flat) and dip (0..1, the knees give) */
export const Kid: React.FC<{t: number; id: Exclude<Id, 'grownups'>; x: number; y: number; gh: number; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; lean?: number; dip?: number; seed?: number; sh?: number}> = ({t, id, x, y, gh, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0, lean = 0, dip = 0, seed = 0.5, sh = 0.22}) => {
  const W = 1 / sc(id, 1), k = gh / 1305, [fx, fy] = FEET[id];
  return (
    <g data-kid={id} transform={`translate(${x} ${y})`}>
      <ellipse cx={6} cy={-2} rx={gh * 0.24} ry={gh * 0.035} fill="#2c3f66" opacity={sh} />
      <g transform={`skewX(${-lean}) scale(${k * (1 + dip * 0.3)} ${k * (1 - dip) * (1 + sn(t, 2.8, seed) * 0.003)}) translate(${-fx} ${-fy})`}>
        <Pic id={id} x={0} y={0} w={W} />
        <PaintedFace t={t} head={HEADS[id]} mood={mood} was={was} p={pr(t, since, since + 0.22, eio)} lx={lx} ly={ly} seed={seed} />
      </g>
    </g>
  );
};
/** where a pixel of Norbu's picture lands: use it to put something exactly in his hand */
export const at = (id: Id, x: number, y: number, gh: number, [px, py]: P, lean = 0, dip = 0): P => {
  const k = gh / 1305, [fx, fy] = FEET[id], up = (fy - py) * k * (1 - dip);
  return [x + (px - fx) * k * (1 + dip * 0.3) + up * skew(lean), y - up];
};
/** the three grown-ups at their railing; gh = how tall Norbu would stand there (the sheet drew them too small: x 1.4) */
export const Grown: React.FC<{t: number; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; hop?: number}> = ({t, x, y, gh, mood = 'happy2', lx = 0, ly = 0, hop = 0}) => {
  const k = (gh / 1305) * 1.4, [fx, fy] = FEET.grownups;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cy={0} rx={k * 660} ry={k * 60} fill="#2c3f66" opacity={0.2} />
      <g transform={`skewX(${hop * 1.6}) scale(${k} ${k * (1 + sn(t, 2.6) * 0.003)}) translate(${-fx} ${-fy})`}>
        <Pic id="grownups" x={0} y={0} w={1 / sc('grownups', 1)} />
        {(['grandmother', 'man', 'woman'] as const).map((q, i) => <PaintedFace key={q} t={t} head={HEADS[q]} mood={mood} lx={lx} ly={ly} seed={0.2 + i * 0.3} />)}
      </g>
    </g>
  );
};

/* ---- colours; one <Paint/> in every scene ---- */
export type Who = 'snow' | 'gola' | 'coal';
export const COAT: Record<Who, {c: string[]; hair: string; lite: string; muzzle: string; ink: string}> = {
  snow: {c: ['#ffffff', '#f6eee4', '#d8c9c2'], hair: '#bfaea8', lite: '#ffffff', muzzle: '#ffd9c4', ink: '#6b5148'},
  gola: {c: ['#d8924f', '#ad6831', '#7d4620'], hair: '#64361a', lite: '#edb272', muzzle: '#f8dcb4', ink: '#43230f'},
  coal: {c: ['#7a7494', '#565070', '#3a3551'], hair: '#2a263d', lite: '#9d97b8', muzzle: '#ddd0dc', ink: '#211c33'},
};
/** each yak has its own colour of sock: three groups that can be seen at a glance */
export const SOCK: Record<string, [string, string, string]> = {
  snow: ['#e8463c', '#ffffff', '#b52d2b'],
  gola: ['#2f74d8', '#ffd23a', '#1f4f9e'],
  coal: ['#ffc52e', '#ec6a24', '#d2911a'],
  gold: ['#ffcf3a', '#ff7a3c', '#e09a18'],
};
const V2: React.FC<{id: string; c: string[]; h?: boolean}> = ({id, c, h}) => (
  <linearGradient id={id} x1="0" x2={h ? 1 : 0} y1="0" y2={h ? 0 : 1}>{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</linearGradient>
);
const G2: React.FC<{id: string; c: string[]}> = ({id, c}) => (
  <radialGradient id={id} cx=".36" cy=".26" r=".9">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</radialGradient>
);
export const Paint: React.FC = () => (
  <defs>
    {(Object.keys(COAT) as Who[]).map((k) => <React.Fragment key={k}><V2 id={'coat-' + k} c={COAT[k].c} /><G2 id={'head-' + k} c={COAT[k].c} /></React.Fragment>)}
    <V2 id="ivory" c={['#fffbe9', '#f3dfb4', '#c9a36a']} />
    <V2 id="wood" c={['#d9a566', '#b87b3f', '#8d5729']} />
    <V2 id="plank" c={['#e2b276', '#c78d4f']} />
    <V2 id="brass" c={['#fff0b0', '#eab94c', '#a4701f']} />
    <V2 id="enamel" c={['#5fd3cf', '#2fb0b4', '#1c7f8e']} />
    <V2 id="enamelR" c={['#f47a62', '#dc4a3d', '#a93230']} />
    <V2 id="snowy" c={['#ffffff', '#f4f3fb', '#cfdcf0']} />
    <G2 id="snowball" c={['#ffffff', '#f3f5fc', '#c3d3ea']} />
    <G2 id="fuzz" c={['#b48cf0', '#8457cf', '#5a369c']} />
    <G2 id="woolR" c={['#ff9a86', '#e8463c', '#b52d2b']} />
    <G2 id="woolB" c={['#7fb2f5', '#2f74d8', '#1f4f9e']} />
    <G2 id="woolY" c={['#ffe68a', '#ffc52e', '#d2911a']} />
    <radialGradient id="glowY"><stop offset="0" stopColor="#fff6b8" /><stop offset=".55" stopColor="#ffe04a" stopOpacity=".75" /><stop offset="1" stopColor="#ffd23a" stopOpacity="0" /></radialGradient>
    <V2 id="cloth" c={['#fffaf0', '#fbeed3']} />
    <V2 id="slate" c={['#3f6b67', '#2f5450']} />
    <V2 id="doorway" c={['#bfe6ff', '#eef9ff', '#ffffff']} />
  </defs>
);

/* ---- socks ---- */
const SOCKPATH = 'M-25 -80V-34C-25 -24 -28 -18 -28 -10Q-28 0 -16 0H40Q58 -2 56 -16Q54 -28 38 -30Q25 -32 25 -44V-80Z';
/** a warm sock, sole on 0,0, toe to the right, with rubber dots below. n = its place in the count (for count-check.mjs) */
export const Sock: React.FC<{c?: string; x?: number; y?: number; s?: number; a?: number; flip?: boolean; dots?: number; kind?: string; sy?: number}> = ({c = 'gold', x = 0, y = 0, s = 1, a = 0, flip, dots = 1, kind = 'on', sy = 1}) => {
  const [m, w, d] = SOCK[c], id = uid();
  return (
    <g data-sock={kind} transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s * sy})`} strokeLinejoin="round" strokeLinecap="round">
      {[-14, 4, 22, 40].map((q) => <circle key={q} cx={q} cy={1} r={5.4} fill={dots > 1 ? '#ffffff' : '#fff3c4'} stroke={INK} strokeWidth={2.6} />)}
      <clipPath id={id}><path d={SOCKPATH} /></clipPath>
      <path d={SOCKPATH} fill={m} stroke={INK} strokeWidth={9} />
      <g clipPath={`url(#${id})`}>
        <path d={SOCKPATH} fill={m} />
        <path d="M-40 -56H40M-40 -39H40" stroke={w} strokeWidth={8.5} />
        <path d="M40 -40Q30 -14 44 6H80V-40Z" fill={w} /><path d="M-40 -26Q-8 -26 -10 6H-40Z" fill={w} />
        <path d="M8 -90V-46C8 -26 26 -22 70 -20V-90Z" fill="#fff" opacity={0.14} />
        <path d="M-40 6V-12H70V6Z" fill={d} opacity={0.35} />
      </g>
      <rect x={-30} y={-91} width={60} height={20} rx={9} fill={w} stroke={INK} strokeWidth={4.5} />
      <path d="M-17 -87V-75M-5.500 -87V-75M6 -87V-75M17 -87V-75" stroke={d} strokeWidth={3.6} opacity={0.75} />
    </g>
  );
};
/** the outline of a sock that is only wished for */
const Wish: React.FC<{x: number; y: number; s: number; a: number; flip?: boolean; o: number; t: number}> = ({x, y, s, a, flip, o, t}) =>
  o <= 0 ? null : (
    <g data-wish="" opacity={cl(o)} transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={4} cy={-42} rx={74} ry={68} fill="url(#glowY)" opacity={0.42 + 0.14 * sn(t, 0.8)} />
      <path d="M-28 -90V-34C-28 -24 -30 -18 -30 -10Q-30 2 -16 2H40Q60 0 58 -16Q56 -30 40 -32Q28 -34 28 -46V-90Z" fill="#ffffff" fillOpacity={0.9} stroke="#c8501a" strokeWidth={6.5} strokeDasharray="13 8" strokeDashoffset={-t * 24} strokeLinejoin="round" />
    </g>
  );
/** a sock in the air from A to B, from moment a to moment b */
export const Flying: React.FC<{t: number; a: number; b: number; from: P; to: P; c: string; h?: number; s?: number; turns?: number; keep?: boolean}> = ({t, a, b, from, to, c, h = 220, s = 0.8, turns = 1, keep}) => {
  if (t < a || (t >= b && !keep)) return null;
  const p = cl((t - a) / (b - a)), g = Math.sin(Math.PI * p);
  return <Sock kind="fly" c={c} x={mix(from[0], to[0], p)} y={mix(from[1], to[1], p) - g * h} s={s * mix(0.7, 1, Math.min(1, p * 4))} a={turns * 360 * (1 - eo(p)) * (to[0] < from[0] ? -1 : 1)} />;
};

/* ---- the yak ---- */
export type Foot = {dx?: number; up?: number; a?: number};
/** where the four feet stand, left to right, before anything moves */
const FX = [-116, -40, 44, 120], FY = [0, -11, 0, -11];
export type YakLook = 'happy' | 'grin' | 'oh' | 'worry' | 'smug' | 'calm' | 'dizzy' | 'joy' | 'flat' | 'ouch';
export type YakProps = {
  t: number; who: Who; x: number; y: number; s?: number; flip?: boolean; a?: number; sq?: number; sx?: number; low?: number;
  feet?: Foot[]; socks?: boolean[]; horns?: boolean[]; ears?: boolean[]; wish?: number; mood?: YakLook; lx?: number; ly?: number; shut?: number;
  head?: number; hx?: number; hy?: number; cloth?: boolean; num?: string; numK?: number; scarf?: number; wind?: number; lights?: number[]; hornLights?: number[]; seed?: number; sh?: number; tail?: number; droop?: number;
};
const HX = 112, HY = -258; // the middle of the head
/** a hoof-shaped light: two halves, never a paw */
const HoofLight: React.FC<{x: number; y: number; k: number; t: number}> = ({x, y, k, t}) =>
  k <= 0 ? null : (
    <g data-light="hoof" transform={`translate(${x} ${y}) scale(${k})`}>
      <ellipse rx={54} ry={30} fill="url(#glowY)" opacity={0.9 + 0.1 * sn(t, 0.9)} />
      {[-1, 1].map((d) => <path key={d} d={`M${d * 3} 13Q${d * 1} -12 ${d * 13} -15Q${d * 28} -12 ${d * 29} 3Q${d * 28} 14 ${d * 14} 15Z`} fill="#fff27a" stroke="#e08a12" strokeWidth={4.5} strokeLinejoin="round" />)}
    </g>
  );
/** hair that hangs in points along a line from x0 to x1 */
const fringe = (x0: number, x1: number, y0: number, y1: number, n: number, deep: number, t: number, seed: number, wind = 0) => {
  let d = '';
  for (let i = 0; i < n; i++) {
    const p = (i + 1) / n, xa = mix(x0, x1, i / n), xb = mix(x0, x1, p), yb = mix(y0, y1, p) - (i % 2) * 5, k = deep * (0.75 + 0.5 * rnd(i + seed)), sw = sn(t, 2.3, i * 0.11 + seed) * 4 + wind * 16;
    d += `Q${(xa + xb) / 2 + (xb < xa ? -1 : 1) * -6 + sw} ${mix(y0, y1, p - 0.5 / n) + k * 1.5} ${xb} ${yb}`;
  }
  return d;
};
export const Yak: React.FC<YakProps> = ({t, who, x, y, s = 1, flip, a = 0, sq = 0, sx = 1, low = 0, feet = [], socks = [], horns = [], ears = [], wish = 0, mood = 'happy', lx = 0, ly = 0, shut = 0, head = 0, hx = 0, hy = 0, cloth, num, numK = 1, scarf = 0, wind = 0, lights = [], hornLights = [], seed = 0, sh = 1, tail = 0, droop = 0}) => {
  const c = COAT[who], f = (flip ? -1 : 1) * sx, br = sn(t, 2.7, seed) * 2.4, U = low + br, id = uid();
  const spots = FX.map((q, i) => ({x: q + (feet[i]?.dx || 0), y: FY[i] - (feet[i]?.up || 0), a: feet[i]?.a || 0, far: i % 2 === 1, up: feet[i]?.up || 0}));
  const leg = (i: number) => {
    const p = spots[i], hipX = FX[i] * 0.86, hipY = -132 + U, far = p.far;
    return (
      <g key={i}>
        <path d={`M${hipX} ${hipY}Q${mix(hipX, p.x, 0.35)} ${mix(hipY, p.y - 26, 0.6)} ${p.x} ${p.y - 26}`} fill="none" stroke={c.ink} strokeWidth={49} strokeLinecap="round" />
        <path d={`M${hipX} ${hipY}Q${mix(hipX, p.x, 0.35)} ${mix(hipY, p.y - 26, 0.6)} ${p.x} ${p.y - 26}`} fill="none" stroke={far ? c.c[2] : c.c[1]} strokeWidth={39} strokeLinecap="round" />
        <g data-foot={i} transform={`translate(${p.x} ${p.y}) rotate(${p.a})`}>
          {socks[i] ? <Sock c={who} s={0.92} /> : (
            <g strokeLinejoin="round">
              <path d="M-27 -30Q0 -38 27 -30L33 -5Q32 1 24 1H4L0 -7L-4 1H-24Q-32 1 -33 -5Z" fill={who === 'coal' ? '#8d86a5' : '#5a4650'} stroke={c.ink} strokeWidth={5.500} />
              <path d="M0 -7V-29" stroke={c.ink} strokeWidth={4.5} /><path d="M-21 -23L-25 -8M12 -24L14 -10" stroke="#fff" strokeWidth={4} opacity={0.35} strokeLinecap="round" />
              <path d={`M-29 -28${fringe(-29, 29, -30, -30, 5, 9, t, i)}V-44H-29Z`} fill={far ? c.c[2] : c.c[1]} stroke={c.ink} strokeWidth={3.5} />
            </g>
          )}
        </g>
      </g>
    );
  };
  const body = `M-150 ${-214}C-168 -292 -96 -322 -30 -306C14 -336 92 -324 122 -262C146 -214 150 -160 142 -104${fringe(142, -164, -104, -100, 9, 27, t, seed, wind)}C-178 -146 -166 -180 -150 -214Z`;
  const tl = tail + sn(t, 1.9, seed) * 7;
  /* ---- the face ---- */
  const blink = (() => { const k = (t + seed * 1.7) % 3.4; return k < 0.16 ? Math.sin((k / 0.16) * Math.PI) : 0; })();
  const smile = mood === 'joy', E = mood === 'oh' ? 1.2 : mood === 'worry' ? 1.08 : 1, lid = Math.max(shut, blink, mood === 'smug' ? 0.5 : mood === 'flat' ? 0.45 : 0);
  const brow = {happy: [0, 0], grin: [-5, 0], oh: [-12, 4], worry: [-4, 17], smug: [-3, -7], calm: [0, 3], dizzy: [-5, 12], joy: [-5, 0], flat: [5, 0], ouch: [3, -15]}[mood];
  const eye = (d: number) => {
    const ex = d * 32 + 5, ey = -6, rx = 20 * E, ry = 24 * E, cid = `y${id}${d > 0 ? 'r' : 'l'}`;
    if (mood === 'dizzy') return <g key={d} transform={`translate(${ex} ${ey}) rotate(${d * t * 420})`}><circle r={21} fill="#fff" stroke={c.ink} strokeWidth={4.5} /><path d="M0 0Q5 -6 9 0Q10 10 -1 10Q-13 8 -12 -3Q-10 -15 3 -15" fill="none" stroke={c.ink} strokeWidth={4.5} strokeLinecap="round" /></g>;
    if (mood === 'ouch') return <path key={d} d={`M${ex - d * -13} ${ey - 12}L${ex - d * 12} ${ey}L${ex - d * -13} ${ey + 12}`} fill="none" stroke={c.ink} strokeWidth={7.500} strokeLinecap="round" strokeLinejoin="round" />;
    if (smile || lid > 0.93) return <path key={d} d={`M${ex - 17} ${ey + (smile ? 6 : 0)}Q${ex} ${ey + (smile ? -19 : 13)} ${ex + 17} ${ey + (smile ? 6 : 0)}`} fill="none" stroke={c.ink} strokeWidth={7} strokeLinecap="round" />;
    const px = ex + cl(lx, -1, 1) * 8.500, py = ey + cl(ly, -1, 1) * 10;
    return (
      <g key={d}>
        <clipPath id={cid}><ellipse cx={ex} cy={ey} rx={rx} ry={ry} /></clipPath>
        <ellipse cx={ex} cy={ey} rx={rx} ry={ry} fill="#fff" stroke={c.ink} strokeWidth={3.4} />
        <g clipPath={`url(#${cid})`}>
          <ellipse cx={px} cy={py} rx={12 / Math.sqrt(E)} ry={13.500 / Math.sqrt(E)} fill="#2a1a22" /><circle cx={px - 4} cy={py - 5} r={4.6} fill="#fff" /><circle cx={px + 4} cy={py + 5} r={2.2} fill="#fff" opacity={0.7} />
          {lid > 0.02 && <><rect x={ex - 30} y={ey - ry - 6} width={60} height={6 + 2 * ry * lid} fill={c.c[1]} /><path d={`M${ex - 30} ${ey - ry + 2 * ry * lid}h60`} stroke={c.ink} strokeWidth={5} /></>}
        </g>
      </g>
    );
  };
  const mouth = {
    happy: <path d="M-17 47Q6 65 29 47" fill="none" />,
    calm: <path d="M-10 49Q6 58 22 49" fill="none" />,
    smug: <path d="M-12 52Q12 62 34 42" fill="none" />,
    flat: <path d="M-12 53H26" fill="none" />,
    worry: <path d="M-18 55q8 -9 16 0t16 0t16 0" fill="none" />,
    dizzy: <path d="M-18 52q8 9 16 0t16 0t16 0" fill="none" />,
    grin: <g><path d="M-26 40Q6 52 38 40Q34 78 6 79Q-22 78 -26 40Z" fill="#7a2430" /><path d="M-8 72Q6 58 22 71Q14 79 6 79Q-2 79 -8 72Z" fill="#f08a8a" stroke="none" /></g>,
    joy: <g><path d="M-26 40Q6 52 38 40Q34 78 6 79Q-22 78 -26 40Z" fill="#7a2430" /><path d="M-8 72Q6 58 22 71Q14 79 6 79Q-2 79 -8 72Z" fill="#f08a8a" stroke="none" /></g>,
    oh: <ellipse cx={6} cy={58} rx={13} ry={17} fill="#7a2430" />,
    ouch: <path d="M-18 60Q6 40 30 60" fill="none" />,
  }[mood];
  const horn = (d: number) => <path key={d} d={`M${d * 38} -62C${d * 84} -58 ${d * 112} -84 ${d * 104} -128Q${d * 100} -152 ${d * 86} -166Q${d * 84} -130 ${d * 70} -108Q${d * 54} -88 ${d * 30} -88Z`} fill="url(#ivory)" stroke={c.ink} strokeWidth={6} strokeLinejoin="round" />;
  const ear = (d: number) => (
    <g key={d} transform={`translate(${d * 74} -30) rotate(${d * (16 + sn(t, 3.1, seed + d * 0.2) * 5 + (mood === 'worry' ? 22 : 0) + (mood === 'oh' ? -22 : 0) + (ears[d < 0 ? 0 : 1] ? 24 : 0))}) scale(${d} 1)`}>
      <path d="M-4 -13C22 -30 56 -20 66 4C48 20 16 22 -4 13Z" fill={c.c[1]} stroke={c.ink} strokeWidth={6} strokeLinejoin="round" /><path d="M8 -6C26 -14 42 -10 52 3C38 11 20 11 8 6Z" fill={c.muzzle} opacity={0.9} />
    </g>
  );
  const cl0 = 'M-124 -294Q-52 -326 20 -306L28 -176Q-48 -158 -128 -176Z';
  return (
    <g data-yak={who} transform={`translate(${x} ${y})`}>
      {sh > 0 && <ellipse cx={0} cy={4} rx={176 * s * Math.max(0.35, Math.abs(sx))} ry={21 * s} fill="#1f5f7e" opacity={0.2 * sh} />}
      <g transform={`rotate(${a}) scale(${s * f * (1 + sq * 0.6)} ${s * (1 - sq)})`}>
        {lights.map((k, i) => <HoofLight key={'L' + i} t={t} x={spots[i].x} y={spots[i].y + 25} k={k * 1.12} />)}
        {/* tail */}
        <g transform={`translate(-150 ${-232 + U}) rotate(${tl})`} strokeLinejoin="round">
          <path d="M8 0Q-34 -14 -46 24" fill="none" stroke={c.ink} strokeWidth={22} strokeLinecap="round" /><path d="M8 0Q-34 -14 -46 24" fill="none" stroke={c.c[1]} strokeWidth={12} strokeLinecap="round" />
          <path d={`M-62 18Q-46 4 -30 20Q-14 60 -26 104${fringe(-26, -72, 104, 100, 4, 14, t, 3 + seed)}Q-86 62 -62 18Z`} fill={`url(#coat-${who})`} stroke={c.ink} strokeWidth={6} />
          <path d="M-52 34Q-60 66 -58 94M-40 36Q-40 66 -42 94" stroke={c.hair} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.6} />
        </g>
        {[1, 3, 0, 2].map(leg)}
        <g transform={`translate(0 ${U})`}>
          <path d={body} fill={`url(#coat-${who})`} stroke={c.ink} strokeWidth={7} strokeLinejoin="round" />
          <g fill="none" stroke={c.hair} strokeWidth={5} strokeLinecap="round" opacity={0.5}>
            {[-140, -108, -72, -36, 0, 36, 74, 108].map((q, i) => <path key={q} d={`M${q} ${-168 - (i % 3) * 14}q${-7 + sn(t, 2.3, i * 0.13) * 2} 26 ${-2} 46`} />)}
          </g>
          <path d="M-132 -240Q-120 -290 -60 -298M-10 -304Q30 -318 66 -304" stroke={c.lite} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.75} />
          {cloth && (
            <g strokeLinejoin="round">
              <path d={cl0} fill="url(#cloth)" stroke={INK} strokeWidth={6} />
              <path d="M-116 -284Q-52 -310 12 -294M-120 -188Q-48 -172 20 -188" stroke={SOCK[who][0]} strokeWidth={11} fill="none" />
              {[-118, -94, -70, -46, -22, 2, 22].map((q) => <path key={q} d={`M${q} ${-176 + 11 * (1 - ((q + 48) / 78) ** 2)}v17`} stroke={SOCK[who][0]} strokeWidth={8} strokeLinecap="round" />)}
              {num && numK > 0 && <g data-cloth={num} transform={`translate(-50 -238) scale(${(flip ? -1 : 1) * numK} ${numK})`}><Stitched x={0} y={0} s={96} c="#c22f2a">{num}</Stitched></g>}
            </g>
          )}
        </g>
        {/* scarf, then the head on top of it */}
        <g transform={`translate(${HX + hx} ${HY + hy + U * 1.15}) rotate(${head})`}>
          {scarf > 0 && (
            <g strokeLinejoin="round" stroke={INK} strokeWidth={5.500}>
              <path d={`M-28 70Q${-60 - wind * 60} ${110 + sn(t, 1.1, seed) * 8 - wind * 40} ${-74 - wind * 90} ${150 + sn(t, 0.9, seed) * 14 - wind * 74}L${-34 - wind * 84} ${164 + sn(t, 0.9, seed + 0.1) * 14 - wind * 60}Q${-20 - wind * 40} 118 4 82Z`} fill={SOCK[who][2]} />
              <path d="M-72 44Q0 108 74 44L70 74Q0 132 -66 76Z" fill={SOCK[who][0]} /><path d="M-40 70L-34 96M-6 80V108M30 72L26 100" stroke={SOCK[who][1]} strokeWidth={8} />
            </g>
          )}
          {[-1, 1].map(horn)}
          {[-1, 1].map(ear)}
          {[-1, 1].map((d) => ears[d < 0 ? 0 : 1] && <g key={'e' + d} transform={`translate(${d * 121} -8) rotate(${d * -7 + sn(t, 1.2, seed + d * 0.1) * 7})`}><Sock c={who} s={0.95} y={74} flip={d < 0} /></g>)}
          <path d={`M-84 -18C-88 -74 -46 -96 0 -96C48 -96 90 -74 88 -18C94 20 82 46 66 62${fringe(66, -62, 62, 62, 6, 18, t, 7 + seed)}C-84 46 -90 20 -84 -18Z`} fill={`url(#head-${who})`} stroke={c.ink} strokeWidth={7} strokeLinejoin="round" />
          <ellipse cx={6} cy={48} rx={60} ry={39} fill={c.muzzle} stroke={c.ink} strokeWidth={4} />
          <path d="M-40 34Q-22 18 4 17" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />
          <path d="M-15 31q-7 -7 -12 0q3 8 12 0ZM27 31q7 -7 12 0q-3 8 -12 0Z" fill={c.ink} />
          <g stroke={c.ink} strokeWidth={5.500} strokeLinecap="round" strokeLinejoin="round" transform="translate(0 4)">{mouth}</g>
          {[-1, 1].map(eye)}
          {/* the fringe on the forehead; Gola has a curl on top */}
          <path d={`M-62 -58Q-34 -100 6 -100Q48 -98 74 -56${fringe(74, -62, -60, -60, 6, 11, t, 5 + seed, wind)}Z`} fill={c.c[0]} stroke={c.ink} strokeWidth={5.500} strokeLinejoin="round" />
          {mood !== 'joy' && [-1, 1].map((d) => <path key={d} d={`M${d * 32 - 11} ${-41 + brow[0]}Q${d * 32 + 5} ${-47 + brow[0]} ${d * 32 + 21} ${-41 + brow[0]}`} fill="none" transform={`rotate(${d * brow[1]} ${d * 32 + 5} ${-41 + brow[0]})`} stroke={c.ink} strokeWidth={8} strokeLinecap="round" />)}
          {who === 'gola' && <g transform={`rotate(${sn(t, 1.6) * 5} 6 -96)`}><path d="M0 -92C-20 -128 6 -150 26 -140C46 -128 36 -104 20 -108C10 -112 14 -124 22 -122" fill="none" stroke={c.ink} strokeWidth={21} strokeLinecap="round" /><path d="M0 -92C-20 -128 6 -150 26 -140C46 -128 36 -104 20 -108C10 -112 14 -124 22 -122" fill="none" stroke="#f0ad5c" strokeWidth={11} strokeLinecap="round" /></g>}
          {[-1, 1].map((d) => { const i = d < 0 ? 0 : 1; return (
            <g key={d}>
              {hornLights[i] > 0 && <g data-light="horn"><circle cx={d * 92} cy={-138} r={66 * hornLights[i]} fill="url(#glowY)" /><circle cx={d * 92} cy={-138} r={40 * hornLights[i]} fill="none" stroke="#e08a12" strokeWidth={6} strokeDasharray="12 8" /></g>}
              <Wish t={t} o={wish} x={d * 93} y={-206} s={0.86} a={180 + d * 6} flip={d > 0} />
              {horns[i] && <g transform={`rotate(${d * droop} ${d * 95} -130)`}><Sock c={who} x={d * 93} y={-206 + droop * 0.3} s={0.94} a={180 + d * 6 + sn(t, 1.4, i * 0.3) * 3} flip={d > 0} /></g>}
            </g>
          ); })}
        </g>
      </g>
    </g>
  );
};
/** where a foot (0..3, left to right) or a horn (0, 1) of a yak standing still is on the painting: the end of a sock's flight */
export const footOf = (x: number, y: number, s: number, i: number): P => [x + FX[i] * s, y + FY[i] * s];
export const hornOf = (x: number, y: number, s: number, i: number): P => [x + (HX + (i ? 93 : -93)) * s, y + (HY - 206) * s];
/** feet for one-legged spinning: everything tucked up but the near front foot, which stands under the middle */
export const TOP: Foot[] = [{dx: 40, up: 58, a: 24}, {dx: 26, up: 66, a: 20}, {dx: -48, up: 0}, {dx: -16, up: 70, a: -26}];
/** flat on the ice */
export const SPLAT: Foot[] = [{dx: -62, up: 0, a: -14}, {dx: -48, up: 14, a: -20}, {dx: 58, up: 0, a: 14}, {dx: 62, up: 14, a: 20}];

/** the wrong end of a yak in a snow heap: x,y = where it goes in */
export const Rump: React.FC<{t: number; who: Who; x: number; y: number; s?: number; a?: number; wag?: number; k?: number; seed?: number}> = ({t, who, x, y, s = 1, a = 0, wag = 1, k = 1, seed = 0}) => {
  const c = COAT[who], w = Math.sin((t + seed) * 8) * 22 * wag;
  return (
    <g data-rump={who} transform={`translate(${x} ${y}) rotate(${a}) scale(${s} ${s * k})`} strokeLinejoin="round">
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${d * 74} -96) rotate(${d * (24 + Math.sin((t + seed) * 9 + d) * 13 * wag)})`}>
          <path d="M0 40V-46" stroke={c.ink} strokeWidth={49} strokeLinecap="round" /><path d="M0 40V-46" stroke={c.c[1]} strokeWidth={39} strokeLinecap="round" />
          <path d="M-27 -54Q0 -46 27 -54L31 -80Q30 -86 22 -86H4L0 -78L-4 -86H-22Q-30 -86 -31 -80Z" fill={who === 'coal' ? '#8d86a5' : '#5a4650'} stroke={c.ink} strokeWidth={5.500} />
        </g>
      ))}
      <path d={`M-118 60C-140 -70 -80 -140 0 -140C80 -140 140 -70 118 60Z`} fill={`url(#coat-${who})`} stroke={c.ink} strokeWidth={7} />
      <g fill="none" stroke={c.hair} strokeWidth={5} strokeLinecap="round" opacity={0.5}>{[-84, -50, -18, 20, 54, 86].map((q, i) => <path key={q} d={`M${q} ${-70 + (i % 2) * 18}q${q * 0.06} 26 ${q * 0.05} 44`} />)}</g>
      <path d="M-84 -82Q-54 -120 -8 -124" stroke={c.lite} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} />
      <g transform={`translate(0 -122) rotate(${w})`}>
        <path d="M0 14Q-6 -34 0 -60" fill="none" stroke={c.ink} strokeWidth={24} strokeLinecap="round" /><path d="M0 14Q-6 -34 0 -60" fill="none" stroke={c.c[1]} strokeWidth={13} strokeLinecap="round" />
        <path d="M-20 -52Q-46 -96 -22 -128Q-10 -118 -4 -138Q10 -122 22 -134Q48 -92 18 -52Q0 -40 -20 -52Z" fill={`url(#coat-${who})`} stroke={c.ink} strokeWidth={6} />
        <path d="M-12 -66Q-20 -92 -12 -112M8 -66Q18 -90 12 -114" stroke={c.hair} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.6} />
      </g>
    </g>
  );
};

/* ---- the sock machine ---- */
export type MLook = 'sleep' | 'idle' | 'work' | 'burp' | 'ask' | 'faint' | 'happy' | 'oh';
/** the number on the dial, on a drum that rolls when it changes; spin = it runs and nobody can read it */
const Dial: React.FC<{t: number; n: string; na: number; spin: number}> = ({t, n, na, spin}) => {
  const id = uid(), p = t < na ? 1 : cl((t - na) / 0.3), roll = back(p);
  return (
    <g data-dial={spin ? 'spin' : n || 'blank'}>
      <circle r={86} fill={INK} opacity={0.25} cy={7} /><circle r={84} fill="url(#brass)" stroke={INK} strokeWidth={6} />
      <circle r={66} fill="#fffaec" stroke={INK} strokeWidth={5} />
      {[...Array(12)].map((_, i) => <circle key={i} cx={Math.cos((i * Math.PI) / 6 + spin * t * 3) * 75} cy={Math.sin((i * Math.PI) / 6 + spin * t * 3) * 75} r={4} fill={INK} opacity={0.7} />)}
      <clipPath id={id}><circle r={63} /></clipPath>
      <g clipPath={`url(#${id})`}>
        {spin ? [0, 1, 2, 3, 4, 5].map((i) => { const y = ((i * 40 + t * 900) % 240) - 120; return <rect key={i} x={-40 + (i % 3) * 8} y={y} width={80 - (i % 3) * 16} height={13} rx={6} fill="#c22f2a" opacity={0.5 + 0.12 * (i % 3)} />; })
          : n ? <Txt x={0} y={30 + (1 - roll) * 120} s={86} c="#c22f2a">{n}</Txt>
          : <g><path d="M-20 0H20" stroke="#d9c7a4" strokeWidth={9} strokeLinecap="round" transform={`rotate(${sn(t, 1.1) * 26})`} /></g>}
      </g>
      <path d="M-46 -34Q-26 -56 4 -56" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} />
    </g>
  );
};
const Gear: React.FC<{x: number; y: number; r: number; a: number}> = ({x, y, r, a}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    {[...Array(8)].map((_, i) => <rect key={i} x={-r * 0.17} y={-r * 1.22} width={r * 0.34} height={r * 0.5} rx={3} fill="url(#brass)" transform={`rotate(${i * 45})`} />)}
    <circle r={r} fill="url(#brass)" /><circle r={r * 0.36} fill="#fff3d3" />
  </g>
);
/** x,y = the middle of its runners on the floor. aim = which way its trumpet points. fist = where Norbu's hand is, for the lever */
export const Machine: React.FC<{t: number; x: number; y: number; s?: number; n?: string; na?: number; spin?: number; look?: MLook; lx?: number; ly?: number; aim?: number; work?: number; hop?: number; a?: number; fist?: P; sq?: number; burp?: number; o?: number}> = ({t, x, y, s = 1, n = '', na = -9, spin = 0, look = 'idle', lx = 0, ly = 0, aim = 1, work = 0, hop = 0, a = 0, fist, sq = 0, burp = 0}) => {
  const id = uid(), sh = work * Math.sin(t * 74) * 5, ry = work * Math.cos(t * 61) * 4, eyeOpen = look === 'faint' ? 0 : look === 'oh' ? 1.18 : 1;
  const blink = (() => { const k = (t + 0.9) % 3.7; return k < 0.18 ? Math.sin((k / 0.18) * Math.PI) : 0; })();
  const g = t * (30 + work * 320);
  const lev = fist ? [(fist[0] - x) / s, (fist[1] - y) / s] : [-262, -300];
  const len = Math.hypot(lev[0] + 206, lev[1] + 190), ux = (lev[0] + 206) / len, uy = (lev[1] + 190) / len, kx = lev[0] + ux * 34, ky = lev[1] + uy * 34;
  return (
    <g data-machine="" transform={`translate(${x} ${y})`}>
      <ellipse rx={236 * s} ry={24 * s} fill="#2c3f66" opacity={0.24} />
      {/* the lever does not hop with the machine: it stays in the hand */}
      <g transform={`scale(${s})`} strokeLinecap="round"><path d={`M-196 -190L${kx} ${ky}`} stroke={INK} strokeWidth={25} /><path d={`M-196 -190L${kx} ${ky}`} stroke="url(#brass)" strokeWidth={14} /><path d={`M-196 -190L${kx} ${ky}`} stroke="#eab94c" strokeWidth={14} /><circle cx={kx} cy={ky} r={24} fill="url(#enamelR)" stroke={INK} strokeWidth={6} /><circle cx={kx - 7} cy={ky - 8} r={6} fill="#fff" opacity={0.7} /></g>
      <g transform={`translate(${sh * s} ${(-hop + ry) * s}) rotate(${a}) scale(${s * (1 + sq * 0.5)} ${s * (1 - sq)})`} strokeLinejoin="round">
        <Gear x={-aim * 196} y={-330} r={44} a={g} /><Gear x={-aim * 214} y={-108} r={36} a={-g * 1.2} />
        {/* chimney */}
        <path d={`M${-aim * 118} -400V-486`} stroke={INK} strokeWidth={46} /><path d={`M${-aim * 118} -400V-486`} stroke="#eab94c" strokeWidth={34} /><rect x={-aim * 118 - 32} y={-504} width={64} height={24} rx={8} fill="url(#brass)" stroke={INK} strokeWidth={6} />
        {/* wool in the hopper */}
        <circle cx={-34 + sh} cy={-446} r={42} fill="url(#woolR)" stroke={INK} strokeWidth={5.500} /><circle cx={96 - sh} cy={-446} r={42} fill="url(#woolY)" stroke={INK} strokeWidth={5.500} /><circle cx={32} cy={-478 + ry * 2} r={42} fill="url(#woolB)" stroke={INK} strokeWidth={5.500} />
        <g fill="none" stroke="#fff" strokeWidth={4} opacity={0.45} strokeLinecap="round"><path d={`M${-60 + sh} -462q28 -22 52 6M${-62 + sh} -442q28 -18 56 6M70 -462q28 -22 52 6M4 -494q28 -22 52 6M2 -474q28 -18 58 6`} /></g>
        {/* the trumpet that throws the socks */}
        <g transform={`translate(${aim * 188} -236) scale(${aim} 1)`}>
          <path d="M-14 40Q52 40 54 -38L104 -38Q100 88 -14 92Z" fill="url(#brass)" stroke={INK} strokeWidth={6.500} />
          <g transform={`translate(79 -40) scale(${1 + burp * 0.35} ${1 + burp * 0.2})`}><path d="M-26 6L-52 -44H52L26 6Z" fill="url(#brass)" stroke={INK} strokeWidth={6.500} /><ellipse cy={-44} rx={53} ry={15} fill="#8a4f20" stroke={INK} strokeWidth={6} /></g>
        </g>
        <rect x={-206} y={-412} width={412} height={386} rx={58} fill="url(#enamel)" stroke={INK} strokeWidth={8} />
        <path d="M-182 -96V-350Q-180 -388 -140 -390" stroke="#c8fff8" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.75} />
        <rect x={-206} y={-62} width={412} height={22} fill="url(#brass)" stroke={INK} strokeWidth={5} />
        {[-176, 176].map((q) => <g key={q}><circle cx={q} cy={-376} r={9} fill="#eab94c" stroke={INK} strokeWidth={4} /><circle cx={q} cy={-90} r={9} fill="#eab94c" stroke={INK} strokeWidth={4} /></g>)}
        {[-120, 120].map((q) => <rect key={q} x={q - 34} y={-30} width={68} height={22} rx={6} fill="url(#wood)" stroke={INK} strokeWidth={5} />)}
        <path d="M-232 -28Q-222 0 -180 0H196Q236 0 240 -34" stroke={INK} strokeWidth={19} fill="none" strokeLinecap="round" /><path d="M-232 -28Q-222 0 -180 0H196Q236 0 240 -34" stroke="#d98a4a" strokeWidth={9} fill="none" strokeLinecap="round" />
        {/* its name */}
        <rect x={-128} y={-436} width={256} height={76} rx={16} fill="#fff3d3" stroke={INK} strokeWidth={6} /><rect x={-118} y={-426} width={236} height={56} rx={10} fill="none" stroke="#eab94c" strokeWidth={4} />
        <Txt x={0} y={-378} s={56} c="#c22f2a">SOCKS</Txt>
        {/* eyes like portholes */}
        {[-1, 1].map((d) => {
          const cid = `m${id}${d > 0 ? 'r' : 'l'}`, lid = look === 'faint' || look === 'sleep' ? 1 : look === 'idle' ? Math.max(0.16, blink) : look === 'work' ? 0.3 : blink, R = 40;
          return (
            <g key={d} transform={`translate(${d * 112} -296)`}>
              <circle r={R + 11} fill="url(#brass)" stroke={INK} strokeWidth={5.500} />
              <clipPath id={cid}><circle r={R} /></clipPath>
              <g clipPath={`url(#${cid})`}>
                <circle r={R} fill="#fffef6" />
                {look === 'faint' ? <path d="M-17 -17L17 17M17 -17L-17 17" stroke={INK} strokeWidth={10} strokeLinecap="round" /> : <>
                  <g transform={`translate(${cl(lx, -1, 1) * 16} ${cl(ly, -1, 1) * 14})`}><circle r={19 / eyeOpen} fill="#2a1a22" /><circle cx={-6} cy={-7} r={6.500} fill="#fff" /></g>
                  {look === 'happy' ? <path d={`M-44 ${R}V12Q0 -16 44 12V${R}Z`} fill="#2fb0b4" stroke={INK} strokeWidth={5} /> : <><rect x={-R - 4} y={-R - 4} width={2 * R + 8} height={4 + 2 * R * lid} fill="#2fb0b4" /><path d={`M${-R} ${-R + 2 * R * lid}H${R}`} stroke={INK} strokeWidth={5} /></>}
                </>}
              </g>
              <circle r={R} fill="none" stroke={INK} strokeWidth={5} />
            </g>
          );
        })}
        <g transform="translate(0 -190)"><Dial t={t} n={n} na={na} spin={spin} /></g>
        <g stroke={INK} strokeWidth={6.500} strokeLinecap="round">
          {look === 'happy' ? <path d="M-150 -120Q-128 -88 -98 -106M150 -120Q128 -88 98 -106" fill="none" stroke="none" /> : null}
          {look === 'faint' ? <path d="M-30 -84q10 -10 20 0t20 0t20 0" fill="none" /> : look === 'burp' || look === 'oh' ? <ellipse cx={0} cy={-84} rx={24} ry={15} fill="#7a2430" /> : look === 'ask' ? <path d="M-24 -82Q4 -94 26 -80" fill="none" /> : <path d="M-46 -94Q0 -66 46 -94" fill="none" />}
        </g>
      </g>
      {/* steam */}
      {[0, 1, 2, 3].map((i) => { const k = (t * (0.45 + work * 0.6) + i / 4) % 1; return <circle key={i} cx={(-aim * 118 + sn(t, 3, i) * 10 - aim * k * 50) * s} cy={(-518 - k * 130) * s} r={(12 + k * 30) * s} fill="#ffffff" opacity={(1 - k) * (0.35 + work * 0.5)} />; })}
    </g>
  );
};
/** the mouth of its trumpet */
export const trumpet = (x: number, y: number, s: number, aim = 1): P => [x + aim * 267 * s, y - 330 * s];

/* ---- small parts ---- */
/** letters sewn on cloth */
export const Stitched: React.FC<{x: number; y: number; s: number; c?: string; children: string; o?: number}> = ({x, y, s, c = '#c22f2a', children, o = 1}) => (
  <g opacity={o} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s * K} strokeLinejoin="round">
    <text x={x + 2} y={y + s * 0.35 + 5} fill="#7a4a20" stroke="#7a4a20" strokeWidth={s * 0.09} opacity={0.22}>{children}</text>
    <text x={x} y={y + s * 0.35} fill={c} stroke={c} strokeWidth={s * 0.11}>{children}</text>
    <text x={x} y={y + s * 0.35} fill="none" stroke="#fff3cf" strokeWidth={s * 0.022} strokeDasharray={`${s * 0.05} ${s * 0.04}`}>{children}</text>
  </g>
);
/** a balloon tied to something at tx,ty, with the count so far */
export const Balloon: React.FC<{t: number; a: number; b?: number; x: number; y: number; tx: number; ty: number; c: string; children: string; r?: number}> = ({t, a, b = 1e9, x, y, tx, ty, c, children, r = 60}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a, 0.4) * (1 - pr(t, b - 0.2, b, ei)), X = mix(tx, x, p) + sn(t, 3.3, x) * 5, Y = mix(ty, y, p) + sn(t, 2.7, x) * 5;
  return (
    <g data-balloon={children}>
      <path d={`M${tx} ${ty}Q${(tx + X) / 2 + 14} ${(ty + Y + r) / 2 + 12} ${X} ${Y + r * p}`} stroke={INK} strokeWidth={4.5} fill="none" />
      <g transform={`translate(${X} ${Y}) scale(${p}) rotate(${sn(t, 3.1, x) * 3})`}>
        <path d={`M-11 ${r + 12}L0 ${r - 6}L11 ${r + 12}Z`} fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <ellipse rx={r} ry={r * 1.06} fill={c} stroke={INK} strokeWidth={6} /><path d={`M${-r * 0.62} ${-r * 0.2}Q${-r * 0.5} ${-r * 0.72} ${-r * 0.05} ${-r * 0.78}`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.65} />
        <Txt x={0} y={r * 0.42} s={r * 1.2} c={INK}>{children}</Txt><Txt x={0} y={r * 0.42 - 3} s={r * 1.2} c={CREAM}>{children}</Txt>
      </g>
    </g>
  );
};
/** a ring of light on the ice round one group. front = the half that passes before the feet */
export const Ring: React.FC<{t: number; a: number; b?: number; x: number; y: number; rx?: number; front?: boolean; beat?: number}> = ({t, a, b = 1e9, x, y, rx = 186, front, beat = 0}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.55, eio), o = 1 - pr(t, b - 0.3, b), k = 1 + beat * 0.07, R = rx * k, r = rx * 0.235 * k, d = front ? `M${-R} 0A${R} ${r} 0 0 0 ${R} 0` : `M${R} 0A${R} ${r} 0 0 0 ${-R} 0`, q = front ? cl(p * 2) : cl(p * 2 - 1);
  return (
    <g data-ring={front ? 'front' : 'back'} transform={`translate(${x} ${y})`} opacity={o} fill="none" strokeLinecap="round">
      {!front && <ellipse rx={R} ry={r} fill="#fff3a0" opacity={0.35 * p + 0.25 * beat} />}
      {q > 0 && <><path d={d} stroke="#ffb01f" strokeWidth={19 + beat * 8} opacity={0.55} pathLength={1} strokeDasharray={`${q} 2`} /><path d={d} stroke="#fff27a" strokeWidth={9 + beat * 5} pathLength={1} strokeDasharray={`${q} 2`} /></>}
    </g>
  );
};
/** snow thrown up by something heavy */
export const Burst: React.FC<{t: number; a: number; x: number; y: number; n?: number; v?: number; r?: number; seed?: number}> = ({t, a, x, y, n = 34, v = 900, r = 22, seed = 0}) => {
  const d = t - a;
  if (d < 0 || d > 1.3) return null;
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const g = -Math.PI * (0.06 + 0.88 * rnd(i + seed)), q = v * (0.35 + 0.65 * rnd(i * 3 + seed)), k = 1 - d / 1.3;
        return <circle key={i} cx={x + Math.cos(g) * q * d * 0.85 + (rnd(i * 7) - 0.5) * 120} cy={y + Math.sin(g) * q * d + 1100 * d * d} r={r * (0.35 + rnd(i * 5 + seed)) * Math.min(1, k * 2)} fill={i % 3 ? '#ffffff' : '#e3ecfa'} />;
      })}
      {d < 0.55 && [...Array(9)].map((_, i) => <circle key={'c' + i} cx={x + (i - 4) * 62 * eo(d / 0.55)} cy={y - 20 - rnd(i + seed) * 70 * eo(d / 0.55)} r={70 * (1 - d / 0.55) * (0.7 + rnd(i))} fill="#ffffff" opacity={0.95} />)}
    </g>
  );
};
/** scratches and dust behind something that slides on ice. dir = where it is going */
export const Skid: React.FC<{t: number; x: number; y: number; w?: number; dir?: number; o?: number}> = ({t, x, y, w = 300, dir = 1, o = 1}) =>
  o <= 0 ? null : (
    <g opacity={o} strokeLinecap="round" fill="none">
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${x - dir * (90 + rnd(i) * 50)} ${y - 8 - i * 46 + (i ? -20 : 0)}h${-dir * w * (0.5 + 0.6 * rnd(i * 3 + Math.floor(t * 14)))}`} stroke="#ffffff" strokeWidth={9 - i} opacity={0.9 - i * 0.12} />)}
    </g>
  );
/** a smooth snow heap to hide in, in the colours of the painting */
export const Heap: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M${-w / 2 - 40} 6C${-w / 2} ${-h * 0.2} ${-w * 0.42} ${-h * 0.8} ${-w * 0.26} ${-h * 0.82}C${-w * 0.16} ${-h * 0.84} ${-w * 0.12} ${-h * 1.05} 0 ${-h}C${w * 0.12} ${-h * 0.95} ${w * 0.16} ${-h * 0.78} ${w * 0.27} ${-h * 0.8}C${w * 0.42} ${-h * 0.8} ${w / 2} ${-h * 0.2} ${w / 2 + 40} 6Q0 34 ${-w / 2 - 40} 6Z`} fill="url(#snowy)" stroke="#9db6d8" strokeWidth={5} strokeLinejoin="round" />
    <path d={`M${-w * 0.36} ${-h * 0.42}Q${-w * 0.26} ${-h * 0.68} ${-w * 0.14} ${-h * 0.62}M${w * 0.1} ${-h * 0.5}Q${w * 0.24} ${-h * 0.62} ${w * 0.36} ${-h * 0.34}`} stroke="#efdfee" strokeWidth={h * 0.2} fill="none" strokeLinecap="round" opacity={0.45} />
    <path d={`M${-w * 0.3} ${-h * 0.18}Q0 ${-h * 0.02} ${w * 0.32} ${-h * 0.2}`} stroke="#cfdcf2" strokeWidth={h * 0.22} fill="none" strokeLinecap="round" opacity={0.4} />
  </g>
);
export const Hat: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={6}>
    <path d="M-44 0L-38 -66Q0 -80 38 -66L44 0Z" fill="#6a4bb0" /><path d="M-43 -10Q0 4 43 -10L41 -30Q0 -16 -41 -30Z" fill="#ffd23a" /><path d="M-70 0Q0 18 70 0Q72 -14 44 -10Q0 4 -44 -10Q-72 -14 -70 0Z" fill="#5a3da0" />
  </g>
);
/** x,y = where it stands. lx, ly = where its coal eyes roll */
export const Snowman: React.FC<{t: number; x: number; y: number; s?: number; lx?: number; ly?: number; hat?: boolean; oh?: number; a?: number; hatUp?: number}> = ({t, x, y, s = 1, lx = 0, ly = 0, hat = true, oh = 0, a = 0, hatUp = 0}) => {
  const b = (t + 0.5) % 4.1 < 0.14;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={2} rx={110} ry={16} fill="#6f93c4" opacity={0.3} />
      <path d="M78 -128L150 -196M126 -174l26 2M-78 -128L-146 -176M-124 -160l-22 8" stroke="#6b4526" strokeWidth={10} fill="none" />
      <circle cy={-82} r={88} fill="url(#snowball)" stroke="#7f9cc6" strokeWidth={6} /><circle cy={-206} r={64} fill="url(#snowball)" stroke="#7f9cc6" strokeWidth={6} />
      {[-104, -70].map((q) => <circle key={q} cx={4} cy={q} r={8} fill="#3b3148" />)}
      <path d="M-56 -160Q0 -128 58 -160L56 -140Q0 -106 -56 -140Z" fill="#e4583f" stroke={INK} strokeWidth={5} /><path d="M30 -142L52 -84L24 -80L12 -132Z" fill="#c9432f" stroke={INK} strokeWidth={5} />
      {[-23, 23].map((d) => b ? <path key={d} d={`M${d - 11} -218H${d + 11}`} stroke="#3b3148" strokeWidth={6} /> : <g key={d}><circle cx={d} cy={-218} r={15 + oh * 4} fill="#fff" stroke="#3b3148" strokeWidth={5} /><circle cx={d + lx * 6} cy={-218 + ly * 6} r={7.500} fill="#3b3148" /></g>)}
      <path d="M-2 -204L54 -192Q26 -184 -2 -188Z" fill="#f58a2c" stroke={INK} strokeWidth={5} />
      {oh > 0.3 ? <ellipse cx={0} cy={-170} rx={9} ry={11} fill="#3b3148" /> : <path d="M-18 -174Q0 -162 16 -172" stroke="#3b3148" strokeWidth={6} fill="none" />}
      {hat && <Hat x={0} y={-262 - hatUp} s={1} a={-6 - hatUp * 0.1} />}
    </g>
  );
};
/** a small mountain bird with a yellow beak. It has its own opinion about everything. flap 0..1 */
export const Bird: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; a?: number; lx?: number; flap?: number; oh?: number; hat?: boolean; shut?: number}> = ({t, x, y, s = 1, flip, a = 0, lx = 0.5, flap = 0, oh = 0, hat, shut = 0}) => {
  const w = flap ? Math.sin(t * 38) * 50 * flap - 20 : 12 + sn(t, 2.2) * 3, bl = (t + 1.1) % 2.9 < 0.13 ? 1 : shut;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round" stroke="#1c1a33" strokeWidth={5}>
      <path d="M-10 -8V0M-10 0l-8 5M-10 0l10 5M12 -8V0M12 0l-8 5M12 0l10 5" stroke="#ef6a30" strokeWidth={5.500} fill="none" />
      <path d="M-34 -34L-74 -24L-66 -42L-30 -52Z" fill="#2c2850" />
      <path d="M-38 -38C-40 -74 -14 -96 12 -94C42 -92 52 -66 42 -38C34 -10 -28 -8 -38 -38Z" fill="#4a4478" />
      <path d="M44 -72L78 -62L44 -54Z" fill="#ffc52e" />{oh > 0.2 && <path d="M44 -58L70 -44L42 -46Z" fill="#ffc52e" />}
      {bl ? <path d="M14 -68h16" /> : <><circle cx={22} cy={-68} r={13} fill="#fff" /><circle cx={22 + lx * 5} cy={-67} r={6} fill="#1c1a33" stroke="none" /></>}
      <path d="M-14 -50Q-46 -52 -48 -22Q-18 -14 4 -34Q4 -48 -14 -50Z" fill="#37325f" transform={`rotate(${w} -4 -46)`} />
      {hat && <Hat x={12} y={-88} s={0.62} a={-8} />}
    </g>
  );
};
/** a spider in ear muffs: eight legs, four on each side. k = how many of its boots of light are on (0..8) */
export const Spider: React.FC<{t: number; x: number; y: number; s?: number; c?: number; lights?: number; wave?: number; seed?: number; lx?: number; look?: number; thread?: number}> = ({t, x, y, s = 1, c = 0, lights = 0, wave = 1, seed = 0, lx = 0, look = 1, thread = 0}) => {
  const hop = Math.abs(sn(t, 0.7, seed)) * 10 * wave, bl = (t + seed * 3) % 2.7 < 0.14;
  const legs = [...Array(8)].map((_, i) => {
    const d = i < 4 ? -1 : 1, j = i < 4 ? i : 7 - i; // 0..3 from the outside in, so that they count left to right
    const lift = wave * (0.5 + 0.5 * Math.sin(t * 9 + i * 0.9 + seed * 5)) * (j < 2 ? 1 : 0.32);
    const foot: P = [d * [214, 160, 104, 50][j], [-34, -8, 2, 6][j] - lift * [150, 96, 60, 40][j]], knee: P = [d * [150, 122, 88, 46][j], [-196, -168, -138, -104][j] - lift * [36, 30, 20, 10][j]];
    return {i, d, foot, knee, hip: [d * [52, 50, 42, 26][j], [-118, -100, -84, -72][j] - hop] as P};
  });
  return (
    <g data-spider="" transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      {thread > 0 ? <path d={`M0 -190V${-190 - thread}`} stroke="#ffffff" strokeWidth={5} /> : <ellipse cy={8} rx={190} ry={20} fill="#2c1f4a" opacity={0.22} />}
      {legs.map((l) => (
        <g key={l.i} data-leg={l.i} fill="none"><path d={`M${l.hip}Q${l.knee} ${l.foot}`} stroke={INK} strokeWidth={21} /><path d={`M${l.hip}Q${l.knee} ${l.foot}`} stroke={c ? '#ff9f43' : '#a37be6'} strokeWidth={11} /></g>
      ))}
      {legs.map((l) => { const on = popIn(lights, l.i, 1); return (
        <g key={l.i} transform={`translate(${l.foot[0]} ${l.foot[1]})`}>
          <circle r={11} fill={c ? '#d9702a' : '#5a369c'} stroke={INK} strokeWidth={5} />
          {lights > l.i && <g data-boot="" transform={`scale(${on * (l.d < 0 ? -1 : 1)} ${on})`}><circle cy={-6} r={36} fill="url(#glowY)" /><path d="M-13 -30V-6Q-16 10 -4 11H22Q30 9 27 0Q22 -7 12 -8V-30Z" fill="#fff27a" stroke="#e08a12" strokeWidth={5} /></g>}
        </g>
      ); })}
      <g transform={`translate(0 ${-hop})`}>
        <ellipse cy={-122} rx={70} ry={64} fill={c ? '#f58a2c' : 'url(#fuzz)'} stroke={INK} strokeWidth={7} />
        <path d="M-60 -92l-13 8M60 -92l13 8M-30 -66l-6 12M30 -66l6 12M0 -58v12" stroke={INK} strokeWidth={5} />
        <path d="M-44 -156Q-20 -178 10 -176" stroke="#fff" strokeWidth={8} fill="none" opacity={0.5} />
        {[-1, 1].map((d) => bl ? <path key={d} d={`M${d * 24 - 14} -126h28`} stroke={INK} strokeWidth={7} /> : <g key={d}><circle cx={d * 24} cy={-128} r={21 * look} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={d * 24 + lx * 8} cy={-126} r={11} fill="#2a1a22" /><circle cx={d * 24 + lx * 8 - 4} cy={-131} r={4} fill="#fff" /></g>)}
        <path d="M-20 -94Q0 -74 20 -94Q12 -80 0 -80Q-12 -80 -20 -94Z" fill="#7a2430" stroke={INK} strokeWidth={5} />
        <path d="M-68 -134C-70 -206 70 -206 68 -134" fill="none" stroke={INK} strokeWidth={17} /><path d="M-68 -134C-70 -206 70 -206 68 -134" fill="none" stroke={c ? '#2fb0b4' : '#e4583f'} strokeWidth={8} />
        {[-1, 1].map((d) => <circle key={d} cx={d * 72} cy={-126} r={24} fill={c ? '#5fd3cf' : '#ff8d72'} stroke={INK} strokeWidth={6} />)}
      </g>
    </g>
  );
};

/* ---- places ---- */
const pin = (v: View) => {
  const z = Math.max(1.02, v.z);
  return {z, cx: 960 + cl(v.cx - 960, -(1050 - 960 / z), 1050 - 960 / z), cy: 540 + cl(v.cy - 540, -(588 - 540 / z), 588 - 540 / z)};
};
/** a painted place with the action pinned to it. Close up, the painting goes softly out of focus like a real lens */
export const Set: React.FC<{id: string; v: View; blur?: number; r?: number; wash?: string; washO?: number; children?: any}> = ({id, v, blur, r = 0, wash, washO = 0.2, children}) => {
  const f = pin(v), b = blur ?? cl((f.z - 1.5) / 0.7);
  return (
    <g transform={`translate(960 540) rotate(${r}) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>
      {b < 1 && <Pic id={id} x={-96} y={-54} w={2112} />}
      {b > 0 && <Pic id={id + '_blur'} x={-96} y={-54} w={2112} op={b} />}
      {wash && <rect x={-100} y={-60} width={2120} height={1200} fill={wash} opacity={washO} />}
      {children}
    </g>
  );
};
/** where a point of the painting is on the screen */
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
/** the wooden deck beside the lake, where Norbu stands safely off the ice */
export const Deck: React.FC = () => (
  <g strokeLinejoin="round" stroke={INK} strokeWidth={6}>
    <ellipse cx={120} cy={1062} rx={300} ry={26} fill="#1f5f7e" opacity={0.25} stroke="none" />
    {[30, 296].map((q) => <rect key={q} x={q} y={960} width={38} height={104} fill="url(#wood)" />)}
    <path d="M-120 902H306L356 984H-120Z" fill="url(#plank)" />
    <path d="M-120 928H322M-120 955H339" stroke="#8d5729" strokeWidth={4} /><path d="M60 902L52 928M220 928L228 955M130 955L128 984" stroke="#8d5729" strokeWidth={4} />
    <rect x={-120} y={984} width={478} height={38} fill="url(#wood)" />
    <path d="M-120 986H360Q366 1004 346 1002Q330 1000 322 1006Q302 1016 286 1002Q250 992 212 1006Q180 1016 154 1002Q100 992 60 1008Q20 1014 -20 1002L-120 1004Z" fill="#ffffff" stroke="#9db6d8" strokeWidth={4} />
  </g>
);
/** falling snow, far apart and slow */
export const Snow: React.FC<{t: number; n?: number; o?: number; c?: string}> = ({t, n = 34, o = 0.85, c = '#ffffff'}) => (
  <g>{[...Array(n)].map((_, i) => { const q = 0.5 + rnd(i * 3.1), y = (rnd(i * 7.7) * 1140 + t * 46 * q) % 1140; return <circle key={i} cx={((rnd(i) * 2000 + sn(t, 5 + q * 2, i) * 34) % 2000) - 40} cy={y - 30} r={3 + q * 3} fill={c} opacity={o * (0.4 + 0.6 * rnd(i * 5))} />; })}</g>
);
export {INK, CREAM, Txt, kf};
