// The cast, props and sets of "Is Work That Earns Zero Worth Zero?". People and places are painted (pictures.json);
// Mr Total, the sunflower, the hats, the cards and everything that flies is drawn here, so that it can act.
import React, {useId} from 'react';
import {PaintedFace, type Head} from './faces';
import {Pic, back, cl, eio, eo, ei, hOf, mix, mixc, pr, rnd, sc, sn, type Mood, type P, type View} from '@kit';
import {CREAM, Txt, widthOf} from './text';

export const LINE = '#4a2a18', RED = '#e2503f', GOLD = '#f6b93b';
export const lin = (x: number) => x;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const bump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));
/** a spring that rings and dies: 1 at a, wobbling to 0 */
export const boing = (t: number, a: number, f = 22, k = 6) => (t < a ? 0 : Math.cos((t - a) * f) * Math.exp(-(t - a) * k));
/** a throw from A to B, h high; p = 0..1 */
export const toss = (p: number, A: P, B: P, h: number): P => [mix(A[0], B[0], p), mix(A[1], B[1], p) - 4 * h * p * (1 - p)];
const uid = () => useId().replace(/[^a-zA-Z0-9]/g, '');

/* ==== MEASURED on the painted pictures (after "cut"). Measure again if the sheets are ever bought again. ==== */
const A = '#cb8a5c';
export const HEADS: Record<string, Head[]> = {
  anikatie: [{x: 424, y: 212, r: 86, nose: 38, lips: 60, turn: 28, tilt: 12, skin: A, build: 'child'}],
  anikadust: [{x: 270, y: 168, r: 84, nose: 35, lips: 54, turn: 30, skin: A, build: 'child'}],
  anikahanky: [{x: 368, y: 224, r: 80, nose: 36, lips: 57, skin: A, build: 'child'}],
  monusit: [{x: 217, y: 166, r: 82, nose: 35, lips: 53, turn: 30, skin: A, build: 'child'}],
  papaladle: [{x: 300, y: 134, r: 78, nose: 38, lips: 71, skin: A, build: 'man'}], // the mouth sits in the gap of the beard
  papapull: [{x: 150, y: 136, r: 76, nose: 36, lips: 65, turn: 38, skin: A, build: 'man'}],
  jayamend: [{x: 420, y: 160, r: 84, nose: 38, lips: 62, turn: 28, tilt: 8, skin: '#99603f', build: 'woman'}],
  grandpa: [{x: 489, y: 142, r: 80, nose: 42, lips: 70, skin: '#bd7a55', build: 'grandfather'}],
  customer: [{x: 392, y: 154, r: 82, nose: 35, lips: 54, turn: -30, skin: '#db9a66', build: 'woman'}],
  rider: [{x: 305, y: 142, r: 84, nose: 43, lips: 68, turn: 30, skin: '#cd8d62', build: 'man'}],
  neighbours: [
    {x: 132, y: 164, r: 82, nose: 36, lips: 55, turn: 30, skin: '#b4774d', build: 'man'},
    {x: 550, y: 216, r: 80, nose: 36, lips: 54, turn: 30, skin: '#c78559', build: 'lady'},
    {x: 890, y: 262, r: 76, nose: 34, lips: 53, turn: 30, skin: '#cf8c5c', build: 'child'},
  ],
};
/** for hats: the middle of the skull, the top of the hair, half the width of the head */
export const SKULL: Record<string, [number, number, number][]> = {
  anikatie: [[440, 52, 100]], anikadust: [[262, 22, 105]], anikahanky: [[368, 84, 98]], monusit: [[210, 12, 108]], papaladle: [[299, 12, 88]], papapull: [[136, 12, 90]],
  jayamend: [[405, 12, 125]], grandpa: [[489, 12, 92]], customer: [[400, 12, 112]], rider: [[298, 12, 96]], neighbours: [[122, 12, 94], [543, 90, 94], [883, 152, 90]],
};
/** the sheet drew everybody equally tall, sitting or standing; this makes them one family */
export const SIZE = {anikatie: 0.94, anikadust: 0.94, anikahanky: 0.94, monusit: 0.84, papaladle: 1, papapull: 1.02, jayamend: 0.94, grandpa: 0.9, customer: 0.88, rider: 1, neighbours: 1};
export type Id = keyof typeof SIZE;
const RULER = hOf('papaladle', 1 / sc('papaladle', 1));
/* ============================================================================================================ */
const skew = (l: number) => Math.tan((l * Math.PI) / 180);
export type HatOn = {kind: number; pull?: number; up?: number; a?: number; grin?: number};
/** x,y = between the feet; gh = how tall Papa would stand there. Nobody travels: they lean, dip, and change pose */
export const Kid: React.FC<{t: number; id: Id; x: number; y: number; gh: number; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; a?: number; lean?: number; dip?: number; seed?: number; flip?: boolean; hats?: (HatOn | null)[]; children?: any}> = ({t, id, x, y, gh, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0, a = 0, lean = 0, dip = 0, seed = 0.5, flip, hats, children}) => {
  const W = 1 / sc(id, 1), H = hOf(id, W), k = (gh / RULER) * SIZE[id];
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) skewX(${-lean}) scale(${(flip ? -k : k) * (1 + dip * 0.3)} ${k * (1 - dip) * (1 + sn(t, 2.8, seed) * 0.003)}) translate(${-W / 2} ${-H})`}>
      <Pic id={id} x={0} y={0} w={W} />
      {HEADS[id].map((h, i) => (
        <PaintedFace key={i} t={t} head={h} mood={mood} was={was} p={pr(t, since, since + 0.22, eio)} lx={flip ? -lx : lx} ly={ly} seed={(seed + i * 0.37) % 1} />
      ))}
      {hats?.map((h, i) => {
        if (!h) return null;
        const [cx, top, hw] = SKULL[id][i];
        return <Hat key={i} t={t} kind={h.kind} x={cx} y={top + hw * mix(0.8, 1.28, h.pull ?? 0) - (h.up ?? 0)} s={(hw / 100) * (1.36 + 0.2 * (h.pull ?? 0))} a={h.a ?? 0} sq={bump(h.pull ?? 0, 0, 1) * 0.2} face={h.grin} />;
      })}
      {children}
    </g>
  );
};
/** where a pixel of a person's picture lands: use it to put something exactly in a hand */
export const at = (id: Id, x: number, y: number, gh: number, px: number, py: number, flip = false, lean = 0): P => {
  const W = 1 / sc(id, 1), k = (gh / RULER) * SIZE[id], up = (hOf(id, W) - py) * k;
  return [x + (flip ? -1 : 1) * (px - W / 2) * k + up * skew(lean), y - up];
};

/* ---- colours ---- */
const G: React.FC<{id: string; c: string[]; h?: boolean}> = ({id, c, h}) => (
  <linearGradient id={id} x1="0" x2={h ? 1 : 0} y1="0" y2={h ? 0 : 1}>{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</linearGradient>
);
const R: React.FC<{id: string; c: string[]}> = ({id, c}) => (
  <radialGradient id={id} cx=".36" cy=".26" r=".9">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</radialGradient>
);
export const Paint: React.FC = () => (
  <defs>
    <G id="zBrass" c={['#ffe9a3', '#efb94c', '#b9742a']} /><G id="zBrassH" h c={['#ffe49a', '#f3c35a', '#c07f33']} />
    <R id="zRed" c={['#ff9076', '#e2503f', '#b9372f']} /><R id="zKey" c={['#ffffff', '#fbf3e2', '#d9c7a8']} />
    <G id="zGlass" c={['#e6fbff', '#fff9e2']} /><G id="zWood" c={['#dba066', '#b87641']} /><G id="zWoodD" c={['#c98647', '#97592a']} />
    <R id="zDust" c={['#f4f2f6', '#cbc7d3', '#a39db0']} /><R id="zPetal" c={['#fff07a', '#ffc928', '#f09b1c']} /><R id="zSeed" c={['#b9713a', '#8a4a22', '#6b3516']} />
    <G id="zPot" c={['#ff9f7b', '#dd6547']} /><R id="zSteel" c={['#ffffff', '#d5e1ea', '#93a9b9']} /><G id="zSteelH" h c={['#f6fbff', '#c9d7e2', '#8fa5b6']} />
    <G id="zPaper" c={['#fffdf4', '#fbefd3']} /><G id="zTin" c={['#8fd6ee', '#3fa0cf']} /><G id="zCopper" c={['#f3a173', '#c25f3a', '#98452b']} />
    <R id="zFrog" c={['#d3f07a', '#86c93e', '#4f9a34']} /><G id="zCloth" c={['#ffffff', '#f3f6ff']} /><R id="zSoup" c={['#ff9a55', '#e85a2c', '#c9401f']} />
    <G id="zBin" c={['#b7e3d6', '#5fb39c']} /><G id="zBowl" c={['#ffffff', '#dfe8f2']} /><R id="zSkin" c={['#e6aa7c', '#cb8a5c', '#a9693f']} />
    <R id="zBell" c={['#fffbe0', '#ffdc78', '#d8932f']} /><G id="zWater" c={['#8ed4ee', '#4aa6d3']} />
  </defs>
);

/* ---- places ---- */
export const COUNTER = 890; // the back edge of the counter after its strip is pulled up (the painting has it at 1010)
const pin = (v: View) => {
  const z = Math.max(1.02, v.z);
  return {z, cx: 960 + cl(v.cx - 960, -(1050 - 960 / z), 1050 - 960 / z), cy: 540 + cl(v.cy - 540, -(588 - 540 / z), 588 - 540 / z)};
};
/** a painted place with the action pinned to it, so feet and floors never slide apart. behind = people behind the café's counter */
export const Set: React.FC<{id: string; v: View; blur?: number; children?: any; behind?: any; tint?: string; to?: number}> = ({id, v, blur = 0, children, behind, tint, to = 0}) => {
  const f = pin(v);
  return (
    <g transform={`translate(960 540) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>
      {blur < 1 && <Pic id={id} x={-96} y={-54} w={2112} />}
      {blur > 0 && <Pic id={id + '_blur'} x={-96} y={-54} w={2112} op={blur} />}
      {tint && <rect x={-96} y={-54} width={2112} height={1188} fill={tint} opacity={to} />}
      {behind}
      {id === 'cafe' && <Slab />}
      {children}
    </g>
  );
};
export const Slab: React.FC = () => (
  <g>
    <clipPath id="zslab"><rect x={-96} y={1012} width={2112} height={122} /></clipPath>
    <g transform={`translate(0 ${COUNTER}) scale(1 2) translate(0 -1012)`}><g clipPath="url(#zslab)"><Pic id="cafe" x={-96} y={-54} w={2112} /></g></g>
    <path d={`M-96 ${COUNTER}H2016`} stroke="#7a4c28" strokeWidth={4} /><path d={`M-96 ${COUNTER + 7}H2016`} stroke="#ffe3ae" strokeWidth={8} opacity={0.75} />
  </g>
);
export const spot = (v: View, x: number, y: number): P => { const f = pin(v); return [960 + (x - f.cx) * f.z, 540 + (y - f.cy) * f.z]; };
/** a round window that opens on the next shot */
export const Iris: React.FC<{id: string; x?: number; y?: number; p: number; c?: string; children: any}> = ({id, x = 960, y = 540, p, c = '#ffffff', children}) =>
  p <= 0 ? null : p >= 1 ? <g>{children}</g> : (
    <g><clipPath id={id}><circle cx={x} cy={y} r={p * 2150} /></clipPath><g clipPath={`url(#${id})`}>{children}</g><circle cx={x} cy={y} r={p * 2150} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 8} /></g>
  );
export const Shade: React.FC<{x: number; y: number; rx: number; ry?: number; o?: number}> = ({x, y, rx, ry = rx * 0.16, o = 0.26}) => <ellipse cx={x} cy={y} rx={Math.max(0, rx)} ry={Math.max(0, ry)} fill="#5a4a6e" opacity={o} />;
export const Heart: React.FC<{x: number; y: number; s: number; c?: string; a?: number; o?: number; w?: number}> = ({x, y, s, c = '#f2606a', a = 0, o = 1, w = 4.5}) =>
  s <= 0 ? null : <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o}><path d="M0 34C-46 4 -44 -34 -20 -34C-8 -34 0 -24 0 -16C0 -24 8 -34 20 -34C44 -34 46 4 0 34Z" fill={c} stroke={LINE} strokeWidth={w} strokeLinejoin="round" /><path d="M-26 -18Q-24 -26 -16 -26" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} /></g>;

/* ---- fluff: dust ---- */
export const fluff = (r: number, n: number, t = 0, seed = 0, deep = 0.24, sx = 1, sy = 1) => {
  const p = (i: number, k: number) => { const g = (i / n) * Math.PI * 2 - Math.PI / 2, q = r * k * (1 + sn(t, 2.3, rnd((Math.floor(i) % n) + seed)) * 0.02); return `${(Math.cos(g) * q * sx).toFixed(1)} ${(Math.sin(g) * q * sy).toFixed(1)}`; };
  let d = 'M' + p(0, 1);
  for (let i = 0; i < n; i++) d += `Q${p(i + 0.5, 1 + deep + 0.1 * rnd(i + seed))} ${p((i + 1) % n, 1)}`;
  return d + 'Z';
};
/** a burst of dust that swells and thins */
export const Cloud: React.FC<{t: number; a: number; x: number; y: number; r: number; n?: number; dx?: number; dy?: number; life?: number; c?: string; seed?: number; o?: number}> = ({t, a, x, y, r, n = 14, dx = 0, dy = 0, life = 1.4, c = 'url(#zDust)', seed = 0, o = 0.92}) => {
  const p = (t - a) / life;
  if (p <= 0 || p >= 1) return null;
  const e = eo(p);
  return <g opacity={o * (1 - ei(p))}>{[...Array(n)].map((_, i) => { const g = rnd(i + seed) * 6.28, q = r * (0.3 + rnd(i * 3 + seed)) * e; return <path key={i} d={fluff(r * 0.34 * (0.6 + rnd(i * 7 + seed)) * (0.35 + 0.65 * e), 9, t, i)} transform={`translate(${x + Math.cos(g) * q + dx * e * (0.4 + rnd(i * 5 + seed))} ${y + Math.sin(g) * q * 0.75 + dy * e * (0.4 + rnd(i * 9 + seed))})`} fill={c} />; })}</g>;
};

/* ---- Mr Total ---- */
export type TM = 'proud' | 'grin' | 'glad' | 'shock' | 'sly' | 'worry' | 'warm' | 'innocent' | 'squeeze' | 'serene';
//            open lid tilt low  brow browTilt
const TL: Record<TM, [number, number, number, number, number, number]> = {
  proud: [1, 0.46, 0, 0, 0, 0], grin: [1, 0.24, -6, 0.2, 8, 6], glad: [0, 0, 0, 0, 8, 4], shock: [1.22, 0, 0, 0, 20, 0], sly: [1, 0.5, 9, 0.12, -3, 10], worry: [1.05, 0.1, -12, 0, 8, -16],
  warm: [1.05, 0.12, -9, 0.14, 9, -9], innocent: [1.08, 0.1, -14, 0, 17, -14], squeeze: [0, 0, 0, 0, -6, 16], serene: [0, 0, 0, 0, 5, -3],
};
const DIG = '3809527416';
export const Total: React.FC<{
  t: number; x: number; y: number; s?: number; a?: number; mood?: TM; was?: TM; since?: number; lx?: number; ly?: number; num?: string; spin?: number; mouth?: number; sq?: number; fat?: number; arm?: number;
  dust?: number; spring?: number; wipe?: number; drop?: number; tag?: number; lily?: boolean; frog?: number; ring?: number; blow?: number; shadow?: boolean; wet?: boolean; flip?: boolean; keys?: number; twitch?: number; mug?: boolean; children?: any;
}> = ({t, x, y, s = 1, a = 0, mood = 'proud', was = mood, since = 0, lx = 0, ly = 0, num = '', spin = 0, mouth = 0, sq = 0, fat = 0, arm = 0, dust = 0, spring = 0, wipe = 0, drop = 0, tag = 0, lily, frog = 0, ring = 0, blow = 0, shadow = true, wet, flip, keys = -1, twitch = 0, children}) => {
  const id = uid(), p = pr(t, since, since + 0.18), L = TL[mood].map((v, i) => mix(TL[was][i], v, p));
  const c = (t + 0.9) % 3.7, bl = c < 0.18 ? Math.sin((c / 0.18) * Math.PI) : 0, breathe = 1 + sn(t, 2.6) * 0.006;
  const open = L[0] * (1 - bl), arcUp = mood === 'glad' || (was === 'glad' && p < 0.5), M = mouth * 92, tw = twitch * Math.sin(t * 46) * 7;
  const eye = (d: number) => {
    const rx = 37, ry = 40 * Math.max(open, 0.001);
    if (open < 0.16) return <path key={d} d={mood === 'squeeze' ? `M${d * 64} -278L${d * 30} -262L${d * 64} -246` : arcUp ? `M${d * 48 - 30} -252Q${d * 48} -292 ${d * 48 + 30} -252` : `M${d * 48 - 30} -266Q${d * 48} -242 ${d * 48 + 30} -266`} fill="none" stroke={LINE} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />;
    return (
      <g key={d} transform={`translate(${d * 48} -262)`}>
        <clipPath id={id + (d > 0 ? 'r' : 'l')}><ellipse rx={rx} ry={ry} /></clipPath>
        <ellipse rx={rx} ry={ry} fill="#fffdf4" />
        <g clipPath={`url(#${id + (d > 0 ? 'r' : 'l')})`}>
          <circle cx={lx * 15 - d * 2} cy={ly * 15 + 3} r={mood === 'shock' ? 14 : 19} fill="#5a3417" /><circle cx={lx * 15 - d * 2} cy={ly * 15 + 3} r={mood === 'shock' ? 9 : 12} fill="#1c1210" /><circle cx={lx * 15 - d * 2 + 6} cy={ly * 15 - 4} r={6} fill="#fff" />
          <g transform={`rotate(${-d * L[2]})`}><rect x={-60} y={-130} width={120} height={90 + 80 * L[1]} fill="#eab54d" stroke={LINE} strokeWidth={6} /></g>
          {L[3] > 0.02 && <rect x={-60} y={40 - 80 * L[3]} width={120} height={80} fill="#eab54d" stroke={LINE} strokeWidth={5} />}
        </g>
        <ellipse rx={rx} ry={ry} fill="none" stroke={LINE} strokeWidth={6.5} />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y})`}>
      {shadow && <Shade x={0} y={4} rx={185 * s * (1 + fat * 0.3)} ry={20 * s} />}
      <g transform={`rotate(${a}) scale(${(flip ? -s : s) * (1 + sq * 0.55 + fat * 0.36)} ${s * (1 - sq) * (1 + fat * 0.14) * breathe})`} strokeLinejoin="round" strokeLinecap="round">
        {/* the handle is his arm */}
        <g transform={`translate(148 -118) rotate(${arm})`}><path d="M0 0H34V-86" fill="none" stroke={LINE} strokeWidth={24} /><path d="M0 0H34V-86" fill="none" stroke="#e9b24a" strokeWidth={13} /><circle cx={34} cy={-98} r={24} fill="url(#zRed)" stroke={LINE} strokeWidth={6} /><ellipse cx={27} cy={-106} rx={7} ry={5} fill="#fff" opacity={0.7} /></g>
        {spring !== 0 && <g transform={`translate(-128 -352) rotate(${-38 + spring * 16})`}><path d="M0 0q22 -9 0 -18q-22 -9 0 -18q22 -9 0 -18q-22 -9 0 -18q20 -8 4 -18" fill="none" stroke={LINE} strokeWidth={12} /><path d="M0 0q22 -9 0 -18q-22 -9 0 -18q22 -9 0 -18q-22 -9 0 -18q20 -8 4 -18" fill="none" stroke="#dfe8ee" strokeWidth={5} /></g>}
        {/* feet, body */}
        {[-108, 108].map((q) => <ellipse key={q} cx={q} cy={-8} rx={26} ry={13} fill="#8d5a24" stroke={LINE} strokeWidth={6} />)}
        <path d="M-166 -16C-184 -90 -170 -150 -146 -186C-150 -260 -146 -344 -122 -396Q-112 -412 -92 -412H92Q112 -412 122 -396C146 -344 150 -260 146 -186C170 -150 184 -90 166 -16Q0 2 -166 -16Z" fill="url(#zBrass)" stroke={LINE} strokeWidth={8} />
        <path d="M-126 -360C-146 -310 -148 -250 -140 -200" fill="none" stroke="#fff8d8" strokeWidth={9} opacity={0.75} />
        <path d="M128 -330C140 -290 142 -240 136 -196C160 -150 170 -90 156 -30" fill="none" stroke="#8c521c" strokeWidth={14} opacity={0.28} />
        {/* the waistcoat with its buttons */}
        <path d="M-150 -30C-164 -84 -154 -112 -138 -132Q0 -110 138 -132C154 -112 164 -84 150 -30Q0 -14 -150 -30Z" fill="url(#zRed)" stroke={LINE} strokeWidth={6} />
        <path d="M-138 -122Q0 -100 138 -122" fill="none" stroke="#ffb39c" strokeWidth={5} opacity={0.7} />
        {[...Array(8)].map((_, i) => { const r = i < 4 ? 0 : 1, q = (i % 4) - 1.5, dn = keys === i ? 4 : 0; return <g key={i} transform={`translate(${q * (r ? 68 : 62)} ${(r ? -50 : -88) + Math.abs(q) * -4 + dn})`}><ellipse cy={6 - dn} rx={22} ry={15} fill="#7c2a22" opacity={0.6} /><ellipse rx={21} ry={14.5} fill="url(#zKey)" stroke={LINE} strokeWidth={5} /><ellipse cx={-6} cy={-5} rx={7} ry={3} fill="#fff" />{keys === i && <circle r={34} fill="#fff6b8" opacity={0.55} />}</g>; })}
        {/* his number window */}
        <rect x={-112} y={-406} width={224} height={92} rx={16} fill="#b9742a" stroke={LINE} strokeWidth={7} /><rect x={-98} y={-395} width={196} height={70} rx={9} fill="url(#zGlass)" stroke={LINE} strokeWidth={4} />
        <clipPath id={id + 'w'}><rect x={-96} y={-393} width={192} height={66} rx={8} /></clipPath>
        <g clipPath={`url(#${id}w)`}>
          {spin > 0 ? [-1, 0, 1].map((q) => { const f = spin * (1 + 0.23 * (q + 1)), k = Math.floor(f), e = f - k; return [0, 1].map((j) => <Txt key={q + '' + j} x={q * 58} y={-339 + (e - j) * 74} s={60} c="#7a2f1c">{DIG[(k + j + q + 11) % 10]}</Txt>); }) : <Txt x={0} y={-338} s={64} c="#c23a28">{num}</Txt>}
        </g>
        {drop > 0 && <path d={`M-14 -366C8 -374 20 -352 8 -338C16 ${-330 + 8 * drop} 0 ${-318 + 8 * drop} -6 -334C-28 -328 -34 -358 -14 -366Z`} fill="#e85a2c" stroke="#a8341a" strokeWidth={4} transform={`translate(0 ${-4 + 0}) translate(-10 -350) scale(${drop * 1.5}) translate(10 350)`} />}{false && <path d={`M30 -366C52 -374 64 -352 52 -338C60 ${-330 + 8 * drop} 44 ${-318 + 8 * drop} 38 -334C16 -328 10 -358 30 -366Z`} fill="#e85a2c" stroke="#a8341a" strokeWidth={4} transform={`translate(0 -14) translate(34 -346) scale(${drop}) translate(-34 346)`} />}
        <path d="M-84 -350L-62 -384M-66 -344L-40 -384" stroke="#fff" strokeWidth={8} opacity={0.8} />
        {wipe !== 0 && <g transform={`translate(0 -322) rotate(${wipe})`}><path d="M0 0V-66" stroke={LINE} strokeWidth={13} /><path d="M0 0V-66" stroke="#7fa9c4" strokeWidth={5} /><circle r={9} fill="url(#zBrass)" stroke={LINE} strokeWidth={4} /></g>}
        {/* eyes, nose */}
        {[-1, 1].map(eye)}
        {[-1, 1].map((d) => <path key={d} d={`M${d * 78} ${-299 - L[4] * 0.3}Q${d * 50} ${-312 - L[4] * 0.35} ${d * 22} ${-301 - L[4] * 0.3 + L[5] * 0.7}`} fill="none" stroke={LINE} strokeWidth={11} />)}
        <g transform={`translate(${tw} ${-222 + Math.abs(tw) * 0.4}) scale(${1 + twitch * 0.25})`}><circle r={20} fill="url(#zBell)" stroke={LINE} strokeWidth={6} /><circle cx={-6} cy={-7} r={5} fill="#fff" opacity={0.9} /></g>
        {[-1, 1].map((d) => <ellipse key={d} cx={d * 100} cy={-218} rx={20 + blow * 18} ry={12 + blow * 16} fill="#f0705a" opacity={0.35 + blow * 0.3} />)}
        {/* the drawer is his mouth */}
        {blow > 0.3 ? <g><circle cy={-172} r={20} fill="#7c2a22" stroke={LINE} strokeWidth={8} /><circle cy={-172} r={26} fill="none" stroke="#d08c33" strokeWidth={7} /></g> : (
          <g>
            <path d={`M-104 -198H104V${-158 + M * 0.55}H-104Z`} fill="#6d2620" stroke={LINE} strokeWidth={7} />
            {mouth > 0.12 && <g><rect x={-90} y={-194} width={180} height={Math.min(22, M * 0.4)} fill="#fffaf0" stroke={LINE} strokeWidth={3} /><path d={`M-45 -194v${Math.min(22, M * 0.4)}M0 -194v${Math.min(22, M * 0.4)}M45 -194v${Math.min(22, M * 0.4)}`} stroke="#d9c7a8" strokeWidth={4} /></g>}
            {frog > 0 && <g transform={`translate(0 ${-150 + M * 0.4 - frog * 46})`}><Frog t={t} s={0.62} /></g>}
            <g transform={`translate(0 ${M})`}>
              <path d={`M-112 -188Q0 ${-188 + 16 * (mood === 'worry' ? -1 : 1)} 112 -188L116 -148Q0 ${-148 + 20 * (mood === 'worry' ? -1 : 1)} -116 -148Z`} fill="url(#zBrassH)" stroke={LINE} strokeWidth={7} />
              <path d={`M-20 ${-168 + (mood === 'worry' ? -9 : 9)}H20`} stroke={LINE} strokeWidth={14} /><path d={`M-20 ${-168 + (mood === 'worry' ? -9 : 9)}H20`} stroke="#fff0b8" strokeWidth={6} />
            </g>
          </g>
        )}
        {/* a bell for a hat */}
        <g transform={`translate(0 -416) rotate(${ring > 0 ? Math.sin(t * 44) * 13 * ring : 0})`}><path d="M-52 0C-52 -44 -26 -60 0 -60C26 -60 52 -44 52 0Z" fill="url(#zBell)" stroke={LINE} strokeWidth={7} /><path d="M-34 -14Q-32 -40 -12 -46" fill="none" stroke="#fff" strokeWidth={8} opacity={0.9} /><circle cy={-66} r={10} fill="url(#zBell)" stroke={LINE} strokeWidth={6} /><rect x={-64} y={-7} width={128} height={14} rx={7} fill="url(#zBrass)" stroke={LINE} strokeWidth={6} /></g>
        {ring > 0.05 && [-1, 1].map((d) => <path key={d} d={`M${d * 74} -470q${d * 14} 16 ${d * 4} 38M${d * 96} -482q${d * 22} 26 ${d * 6} 62`} fill="none" stroke="#fff6c2" strokeWidth={8} opacity={ring} />)}
        {dust > 0 && <Wig t={t} d={dust} />}
        {lily && <g transform="translate(4 -478) rotate(-8)"><Lily s={0.9} /></g>}
        {tag > 0 && <g transform={`translate(0 -304) rotate(-9) scale(${tag * 0.92})`}><ZeroTag /></g>}
        {wet && [...Array(6)].map((_, i) => { const q = (t * 0.7 + rnd(i * 3)) % 1; return <path key={i} d="M0 -9C5 -1 6 3 6 6A6 6 0 0 1 -6 6C-6 3 -5 -1 0 -9Z" transform={`translate(${-140 + i * 56} ${-250 + q * 240}) scale(1.3)`} fill="#bfeaff" stroke="#4aa6d3" strokeWidth={2} opacity={1 - q * q} />; })}
        {children}
      </g>
    </g>
  );
};
/** the dust that nobody wiped off: a cap, then a wig */
const Wig: React.FC<{t: number; d: number}> = ({t, d}) => (
  <g transform="translate(0 -424)">
    <g transform={`scale(${mix(0.4, 1, d)} ${mix(0.2, 1, d)})`} stroke="#7d768c" strokeWidth={6}>
      {[-1, 1].map((q) => <path key={q} d={fluff(46, 9, t, q + 5)} transform={`translate(${q * 138} 30)`} fill="url(#zDust)" />)}
      <path d={fluff(112, 17, t, 3, 0.2, 1.2, 0.66)} transform="translate(0 -50)" fill="url(#zDust)" />
      <g fill="none" stroke="#9a93a8" strokeWidth={5}>{[[-70, -56], [-20, -86], [36, -66], [78, -40], [-40, -26], [16, -30]].map(([a, b], i) => <path key={i} d={`M${a} ${b}q12 16 26 2`} />)}</g>
    </g>
  </g>
);
export const ZeroTag: React.FC<{q?: string; cord?: P}> = ({q = '0', cord}) => (
  <g strokeLinejoin="round">{cord ? <g fill="none"><path d={`M34 -16Q${40} ${cord[1] - 6} ${cord[0]} ${cord[1]}`} stroke={LINE} strokeWidth={9} /><path d={`M34 -16Q${40} ${cord[1] - 6} ${cord[0]} ${cord[1]}`} stroke="#ffe9bd" strokeWidth={4} /></g> : null}<path d="M-46 -34H34L52 -16V34H-46Z" transform="translate(3 7)" fill="#2b1a10" opacity={0.2} /><path d="M-46 -34H34L52 -16V34H-46Z" fill="url(#zPaper)" stroke={LINE} strokeWidth={5} /><circle cx={34} cy={-16} r={6} fill="#fff" stroke={LINE} strokeWidth={4} /><Txt x={-6} y={21} s={58} c="#c23a28">{q}</Txt></g>
);

/* ---- small actors ---- */
const Dots: React.FC<{t: number; d: number; r: number; lx?: number; ly?: number; seed?: number; shut?: boolean}> = ({t, d, r, lx = 0, ly = 0, seed = 0, shut}) => {
  const c = (t + seed * 1.7) % 2.9, k = shut || c < 0.14;
  return <g>{[-1, 1].map((q) => k ? <path key={q} d={`M${q * d - r * 0.8} 0Q${q * d} ${r * 0.7} ${q * d + r * 0.8} 0`} stroke={LINE} strokeWidth={r * 0.4} fill="none" strokeLinecap="round" /> : <g key={q}><circle cx={q * d} r={r} fill="#fff" stroke={LINE} strokeWidth={r * 0.32} /><circle cx={q * d + lx * r * 0.4} cy={ly * r * 0.4} r={r * 0.52} fill="#1c1210" /><circle cx={q * d + lx * r * 0.4 + r * 0.18} cy={ly * r * 0.4 - r * 0.2} r={r * 0.17} fill="#fff" /></g>)}</g>;
};
export const Frog: React.FC<{t: number; s?: number; lx?: number}> = ({t, s = 1, lx}) => (
  <g transform={`scale(${s})`} stroke={LINE} strokeWidth={6} strokeLinejoin="round">
    <path d="M-62 40C-76 -2 -52 -34 0 -34C52 -34 76 -2 62 40Z" fill="url(#zFrog)" /><circle cx={-32} cy={-36} r={24} fill="url(#zFrog)" /><circle cx={32} cy={-36} r={24} fill="url(#zFrog)" />
    <g transform="translate(0 -38)"><Dots t={t} d={32} r={14} lx={lx ?? sn(t, 2.2)} seed={2} /></g><path d="M-36 4Q0 34 36 4" fill="none" /><ellipse cx={-48} cy={6} rx={9} ry={6} fill="#f58f6c" stroke="none" /><ellipse cx={48} cy={6} rx={9} ry={6} fill="#f58f6c" stroke="none" />
  </g>
);
export const Bug: React.FC<{t: number; x: number; y: number; a?: number; s?: number}> = ({t, x, y, a = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={LINE} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
    <path d="M-40 6H34Q44 5 46 -4" fill="none" stroke={LINE} strokeWidth={8} /><path d="M-40 6H34Q44 5 46 -4" fill="none" stroke="#59b7e0" strokeWidth={4} /><path d="M-8 -12L-34 -18M6 -12L-16 4" />
    <path d="M-24 2C-26 -26 24 -30 24 2Z" fill="url(#zRed)" /><circle cx={24} cy={-8} r={11} fill="#3a2320" /><circle cx={-8} cy={-10} r={4} fill="#3a2320" stroke="none" /><circle cx={6} cy={-14} r={4} fill="#3a2320" stroke="none" />
    <circle cx={27} cy={-11} r={5} fill="#fff" stroke="none" /><circle cx={28.5} cy={-11} r={2.4} fill="#1c1210" stroke="none" /><path d={`M20 -4q-30 ${8 + sn(t, 0.3) * 4} -52 -4`} fill="none" stroke="#ffd23a" strokeWidth={7} />
  </g>
);
export const Lily: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`} stroke={LINE} strokeWidth={4.5} strokeLinejoin="round">{[-64, -38, 38, 64, -14, 14].map((a, i) => <path key={a} d="M0 8C-22 -14 -16 -44 0 -60C16 -44 22 -14 0 8Z" transform={`rotate(${a})`} fill={i < 2 || i === 3 ? '#ffb3cd' : '#ffd6e4'} />)}<circle cy={-8} r={10} fill="#ffd23a" /></g>;
export const Pad: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M10 0L96 -10A98 30 0 1 1 82 -18Z" fill="#7cb84f" stroke="#3f7a3a" strokeWidth={5} strokeLinejoin="round" /><path d="M0 2L-70 -8M0 2L-40 20M0 2L46 20" stroke="#a9d673" strokeWidth={4} fill="none" /></g>;
export const Spoon: React.FC<{t: number; x: number; y: number; a?: number; s?: number; eyes?: boolean; lx?: number}> = ({t, x, y, a = 0, s = 1, eyes, lx = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={LINE} strokeWidth={5} strokeLinejoin="round"><path d="M-7 -40L-9 118Q0 128 9 118L7 -40Z" fill="url(#zSteelH)" /><ellipse cy={-76} rx={34} ry={46} fill="url(#zSteel)" /><path d="M-16 -96Q-18 -74 -6 -58" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" />{eyes && <g transform="translate(0 -78)"><Dots t={t} d={13} r={10} lx={lx} /></g>}</g>
);
/** hats with a will of their own. The brim is at 0,0; 100 = half a head */
export const Hat: React.FC<{t: number; kind: number; x: number; y: number; s?: number; a?: number; sq?: number; face?: number}> = ({t, kind, x, y, s = 1, a = 0, sq = 0, face = 0}) => {
  const H = [
    <g key={0}><path d="M-70 4C-72 -78 -40 -96 0 -96C40 -96 72 -78 70 4Z" fill="#ffe29a" /><path d="M-72 -20Q0 -2 72 -20V8Q0 26 -72 8Z" fill="#ef6a4f" /><path d="M-134 4C-110 -14 110 -14 134 4C120 30 -120 30 -134 4Z" fill="#ffd977" /><path d="M-100 8Q0 24 100 8" fill="none" stroke="#d9a23c" strokeWidth={4} /></g>,
    <g key={1}><path d="M-98 6C-104 -76 -56 -108 0 -108C56 -108 104 -76 98 6Z" fill="#59b7e0" /><path d="M-60 -92Q-44 -40 -50 0M0 -108V0M60 -92Q44 -40 50 0" fill="none" stroke="#fff" strokeWidth={10} opacity={0.85} /><rect x={-108} y={-16} width={216} height={36} rx={18} fill="#fff6e4" /><circle cy={-118} r={24} fill="#fff6e4" /></g>,
    <g key={2}><path d="M-84 0C-88 -84 -44 -104 0 -104C44 -104 88 -84 84 0Z" fill="#8f6bd1" /><path d="M-86 -24Q0 -6 86 -24V2Q0 20 -86 2Z" fill="#ffd23a" /><path d="M-122 -4C-116 22 116 22 122 -4C100 10 -100 10 -122 -4Z" fill="#7a57bd" /></g>,
    <g key={3}><path d="M-78 2C-84 -60 -50 -106 -18 -92C-4 -86 6 -86 18 -92C50 -106 84 -60 78 2Z" fill="#4fae7c" /><path d="M-80 -22Q0 -4 80 -22V4Q0 22 -80 4Z" fill="#fff6e4" /><path d="M-126 -2C-112 26 112 26 126 -2C96 10 -96 10 -126 -2Z" fill="#3b9468" /><path d="M58 -14C64 -64 96 -88 122 -92C116 -58 98 -26 58 -14Z" fill="#ef6a4f" /></g>,
  ][kind];
  return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (1 + sq * 0.5)} ${s * (1 - sq)})`} stroke={LINE} strokeWidth={6} strokeLinejoin="round">{H}{face > 0 && <g transform={`translate(0 -52) scale(1 ${cl(face)})`}><Dots t={t} d={26} r={16} lx={sn(t, 1.7, kind * 0.2)} seed={kind} /></g>}</g>;
};
export const Shoe: React.FC<{t: number; x: number; y: number; s?: number; a?: number; flip?: boolean; eyes?: boolean; lx?: number; bow?: number; loose?: boolean}> = ({t, x, y, s = 1, a = 0, flip, eyes, lx = 0, bow = 0, loose}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} stroke={LINE} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-70 24C-78 -8 -74 -40 -66 -54L-14 -56C0 -30 22 -22 48 -16C78 -8 84 8 82 24Z" fill="#ffffff" /><path d="M-74 14H82Q86 30 76 34H-66Q-78 30 -74 14Z" fill="#e2503f" /><path d="M-66 -54Q-40 -42 -14 -56" fill="#c9d9ea" />
    <path d="M-8 -44L-34 -24M8 -32L-16 -10M26 -24L6 -2" stroke="#e2503f" strokeWidth={6} />
    {loose && <path d={`M-6 -44Q22 ${-70 + sn(t, 1.4) * 5} 40 -40T66 -46`} fill="none" stroke="#e2503f" strokeWidth={6} />}
    {bow > 0 && <g transform={`translate(-2 -46) scale(${bow})`} fill="#ff8a75" strokeWidth={4}><path d="M0 0C-20 -26 -42 -18 -36 -2C-32 10 -14 8 0 0ZM0 0C20 -26 42 -18 36 -2C32 10 14 8 0 0Z" /><circle r={7} /></g>}
    {eyes && <g transform="translate(48 -28)"><Dots t={t} d={14} r={12} lx={lx} /></g>}
  </g>
);
export const Flower: React.FC<{t: number; x: number; y: number; s?: number; droop?: number; to?: P; mood?: 'happy' | 'tired' | 'sleep' | 'wind' | 'shock'; pot?: boolean; a?: number; yawn?: number; headOnly?: boolean; tilt?: number}> = ({t, x, y, s = 1, droop = 0, to, mood = 'happy', pot = true, a = 0, yawn = 0, headOnly, tilt}) => {
  // the head hangs over to the left as it droops, or goes where "to" says (in its own units)
  const sway = sn(t, 3.1) * 8, H: P = to ?? [mix(sway, -165, droop), mix(-430, -205, droop) + (droop ? sn(t, 2.4) * 5 : 0)], wind = mood === 'wind', tl = tilt ?? mix(sway * 0.5, -58, droop), dull = cl(droop * 0.7);
  const petal = mixc('#ffc928', '#dba94a', dull);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round" stroke={LINE} strokeWidth={6}>
      {!headOnly && (
        <g>
          <path d={`M0 -88C${10 + H[0] * 0.1} ${mix(-260, -430, droop)} ${H[0] * 0.55} ${H[1] - 70 * droop} ${H[0]} ${H[1]}`} fill="none" strokeWidth={26} /><path d={`M0 -88C${10 + H[0] * 0.1} ${mix(-260, -430, droop)} ${H[0] * 0.55} ${H[1] - 70 * droop} ${H[0]} ${H[1]}`} fill="none" stroke={mixc('#6bb845', '#a7a84d', dull)} strokeWidth={15} />
          {[-1, 1].map((d) => <path key={d} d="M0 0C36 -42 92 -34 112 -4C76 26 30 22 0 0Z" transform={`translate(${2 + H[0] * 0.03} ${-190 - d * 26}) scale(${d} 1) rotate(${mix(-24, 52, droop) + sn(t, 2.6, d * 0.2) * 3})`} fill={mixc('#7ecb52', '#b6b25a', dull)} strokeWidth={5} />)}
          {pot && <g><path d="M-68 -92H68L52 0H-52Z" fill="url(#zPot)" /><rect x={-78} y={-112} width={156} height={30} rx={9} fill="#f2886a" /><path d="M-48 -70L-40 -14" stroke="#ffc9b3" strokeWidth={8} opacity={0.7} /></g>}
        </g>
      )}
      <g transform={`translate(${H[0]} ${H[1]}) rotate(${tl})`}>
        {[...Array(15)].map((_, i) => { const g = (i / 15) * 360 + 6, q = wind ? 180 + (g - 180) * 0.55 + sn(t, 0.22, i * 0.21) * 7 : g + sn(t, 2.8, i * 0.1) * 2, lay = mix(0, 1, droop); const rad = (g * Math.PI) / 180, b: P = [Math.cos(rad) * 52, Math.sin(rad) * 52]; return <path key={i} d="M-6 0C6 -26 46 -28 66 0C46 28 6 26 -6 0Z" transform={wind ? `translate(${b[0]} ${b[1]}) rotate(${q})` : `translate(${b[0]} ${b[1]}) rotate(${g + (g < 180 ? 1 : -1) * lay * 18}) scale(${1 - lay * 0.12} 1)`} fill={i % 2 ? petal : mixc(petal, '#ffe066', 0.5)} strokeWidth={5} />; })}
        <circle r={62} fill="url(#zSeed)" /><path d="M-40 -36Q-20 -54 6 -52" stroke="#e0a066" strokeWidth={6} fill="none" opacity={0.7} />
        {mood === 'happy' || mood === 'wind' ? <g><g transform="translate(0 -10)"><Dots t={t} d={23} r={15} lx={wind ? 0.7 : sn(t, 3.3)} seed={1} /></g><path d={wind ? 'M-22 16Q2 52 28 14Z' : 'M-20 18Q0 40 20 18'} fill={wind ? '#5c1d24' : 'none'} stroke="#fff3cf" strokeWidth={6} />{wind && <path d="M-4 32Q-18 58 -34 48Q-28 32 -10 30Z" fill="#f58f8f" strokeWidth={4} />}</g>
          : mood === 'shock' ? <g><g transform="translate(0 -10)"><Dots t={t} d={24} r={19} seed={1} /></g><ellipse cy={28} rx={9} ry={13} fill="#5c1d24" /></g>
          : <g stroke="#fff3cf" strokeWidth={7} fill="none">{[-1, 1].map((d) => <path key={d} d={`M${d * 24 - 14} -8Q${d * 24} ${mood === 'tired' && yawn < 0.3 ? -2 : 6} ${d * 24 + 14} -8`} />)}{yawn > 0.05 ? <ellipse cy={24} rx={8 + 10 * yawn} ry={4 + 20 * yawn} fill="#5c1d24" /> : mood === 'sleep' ? <path d="M-10 24Q0 32 10 24" /> : <path d="M-14 30Q0 20 14 30" />}</g>}
        {mood === 'sleep' && <circle cx={24 + 13 * Math.abs(sn(t, 2.2))} cy={34 + 9 * Math.abs(sn(t, 2.2))} r={7 + 15 * Math.abs(sn(t, 2.2))} fill="#dff5ff" opacity={0.85} stroke="#6fb4dc" strokeWidth={4} />}
      </g>
    </g>
  );
};
export const Can: React.FC<{x: number; y: number; s?: number; a?: number; c?: string; pour?: number; t: number; flip?: boolean; tag?: number}> = ({x, y, s = 1, a = 0, c = 'url(#zTin)', pour = 0, t, flip, tag = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <g transform={`scale(${flip ? -s : s} ${s})`} stroke={LINE} strokeWidth={6} strokeLinejoin="round"><path d="M56 -30L128 -92L140 -78L58 6Z" fill={c} /><path d="M116 -110L160 -70L146 -58L104 -98Z" fill={c} /><path d="M-54 -70C-120 -76 -118 20 -52 18" fill="none" strokeWidth={18} /><path d="M-54 -70C-120 -76 -118 20 -52 18" fill="none" stroke="#bfe9f7" strokeWidth={7} /><path d="M-56 -78H56L64 40H-64Z" fill={c} /><ellipse cy={-78} rx={56} ry={14} fill="#dff5ff" /><path d="M-38 -50L-42 24" stroke="#fff" strokeWidth={9} opacity={0.6} strokeLinecap="round" /></g>
    {tag > 0 && <g transform={`translate(0 ${-16 * s}) scale(${tag * s})`}><ZeroTag /></g>}
  </g>
);
export const Coin: React.FC<{x: number; y: number; r: number; a?: number; turn?: number; face?: boolean; t?: number; lx?: number; children?: any; edge?: number}> = ({x, y, r, a = 0, turn = 1, face, t = 0, lx = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${Math.max(0.12, Math.abs(turn)) * (r / 50)} ${r / 50})`}><circle cx={4} cy={4} r={50} fill="#a8641f" stroke={LINE} strokeWidth={5} /><circle r={50} fill="url(#zBell)" stroke={LINE} strokeWidth={5} /><circle r={39} fill="none" stroke="#d3902f" strokeWidth={4} /><path d="M-32 -18A38 38 0 0 1 -6 -36" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" />{face && <g transform="translate(0 -4)"><Dots t={t} d={14} r={10} lx={lx} seed={3} /><path d="M-10 18Q0 24 10 18" stroke={LINE} strokeWidth={5} fill="none" strokeLinecap="round" /></g>}{children}</g>
);

/* ---- food, furniture ---- */
/** the rim is at 0,-70; the foot at 0,0 */
export const Bowl: React.FC<{t: number; x: number; y: number; s?: number; c?: string; steam?: number; soup?: boolean; front?: boolean; blow?: number}> = ({t, x, y, s = 1, c = '#59b7e0', steam = 0, soup = true, blow = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={LINE} strokeWidth={6} strokeLinejoin="round">
    {steam > 0 && [-34, 0, 34].map((q, i) => <path key={q} d={`M${q} -96C${q - 22 + blow * 40} -126 ${q + 22 + blow * 90} -150 ${q + sn(t, 2, i * 0.3) * 8 + blow * 150} -186`} fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={steam * (0.5 + 0.3 * sn(t, 1.6, i * 0.3))} />)}
    <path d="M-104 -70C-98 -14 -56 0 0 0C56 0 98 -14 104 -70Z" fill="url(#zBowl)" /><path d="M-99 -48C-60 -34 60 -34 99 -48L95 -32C60 -18 -60 -18 -95 -32Z" fill={c} stroke="none" /><path d="M-104 -70C-98 -14 -56 0 0 0C56 0 98 -14 104 -70" fill="none" />
    <ellipse cy={-70} rx={104} ry={25} fill="#fff" />{soup && <g><ellipse cy={-67} rx={88} ry={18} fill="url(#zSoup)" strokeWidth={4} /><path d="M-54 -70Q-20 -78 6 -72" stroke="#ffd0a0" strokeWidth={5} fill="none" strokeLinecap="round" /><circle cx={34} cy={-66} r={6} fill="#7ecb52" stroke="none" /><circle cx={-16} cy={-60} r={5} fill="#7ecb52" stroke="none" /></g>}
  </g>
);
export const Pot: React.FC<{t: number; x: number; y: number; s?: number; steam?: number}> = ({t, x, y, s = 1, steam = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={LINE} strokeWidth={6} strokeLinejoin="round">
    {steam > 0 && [-112, 112].map((q, i) => <path key={q} d={`M${q} -226C${q - 26} -262 ${q + 26} -290 ${q + sn(t, 2, i * 0.4) * 10} -334`} fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={steam * (0.5 + 0.25 * sn(t, 1.7, i * 0.4))} />)}
    {[-1, 1].map((d) => <path key={d} d={`M${d * 146} -150h${d * 40}v44h${d * -40}`} fill="none" strokeWidth={22} />)}{[-1, 1].map((d) => <path key={d} d={`M${d * 146} -150h${d * 40}v44h${d * -40}`} fill="none" stroke="#c98647" strokeWidth={10} />)}
    <path d="M-150 -190V-34Q-148 0 -110 0H110Q148 0 150 -34V-190Z" fill="url(#zCopper)" /><path d="M-124 -160V-46" stroke="#ffd2b4" strokeWidth={14} strokeLinecap="round" opacity={0.7} /><ellipse cy={-190} rx={150} ry={32} fill="#f7b48b" /><ellipse cy={-186} rx={132} ry={24} fill="url(#zSoup)" />
    {[0, 1, 2].map((i) => { const k = (t * 0.9 + i * 0.37) % 1; return <circle key={i} cx={-70 + i * 66} cy={-186} r={12 * k} fill="none" stroke="#ffd0a0" strokeWidth={4} opacity={1 - k} />; })}
  </g>
);
/** the soup trolley: its floor is at 0,0. roll = degrees its wheels have turned */
export const Trolley: React.FC<{x: number; y: number; s?: number; roll?: number; children?: any; lace?: boolean}> = ({x, y, s = 1, roll = 0, children, lace}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={LINE} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-160 -330V-60M160 -330V-60M-160 -330H-214" fill="none" strokeWidth={22} /><path d="M-160 -330V-60M160 -330V-60M-160 -330H-214" fill="none" stroke="url(#zBrassH)" strokeWidth={10} />
    <rect x={-186} y={-104} width={372} height={28} rx={10} fill="url(#zWood)" /><rect x={-196} y={-322} width={392} height={32} rx={10} fill="url(#zWood)" /><path d="M-186 -290H186L176 -238Q132 -214 88 -238Q44 -214 0 -238Q-44 -214 -88 -238Q-132 -214 -176 -238Z" fill="#fff" />
    {[-130, 130].map((q) => <Wheel key={q} x={q} y={-46} r={46} a={roll} />)}
    {lace && <path d="M-130 -46m-20 0a20 14 0 1 0 40 0a20 14 0 1 0 -40 0m4 -8a18 14 0 1 0 34 4" fill="none" stroke="#e2503f" strokeWidth={6} />}
    {children}
  </g>
);
const Wheel: React.FC<{x: number; y: number; r: number; a: number}> = ({x, y, r, a}) => <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={LINE} strokeWidth={6}><circle r={r - 3} fill="#3e5570" /><circle r={r * 0.66} fill="url(#zSteel)" strokeWidth={4} />{[0, 60, 120].map((q) => <path key={q} d={`M${-r * 0.6} 0H${r * 0.6}`} transform={`rotate(${q})`} strokeWidth={4} />)}<circle r={r * 0.2} fill={RED} strokeWidth={4} /></g>;
export const Palm: React.FC<{t: number; x: number; y: number; s?: number; a?: number; big?: boolean}> = ({t, x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={LINE} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    {[-74, -52, -28, -8, 14, 36, 58, 78].map((q, i) => (
      <g key={q} transform={`translate(0 -96) rotate(${q + sn(t, 2.4, i * 0.13) * 3})`}><path d={`M0 0Q${q * 0.5} -160 ${q * 1.1} ${-300 + Math.abs(q) * 0.8}`} fill="none" stroke="#3d7a3c" strokeWidth={8} />{[...Array(7)].map((_, k) => { const p = 0.3 + k * 0.115, X = q * 1.1 * p * p + q * 0.25 * p, Y = -(300 - Math.abs(q) * 0.8) * p; return <g key={k}>{[-1, 1].map((d) => <path key={d} d="M0 0C24 -18 58 -20 84 -6C56 8 24 10 0 0Z" transform={`translate(${X} ${Y}) scale(${d * (1 - k * 0.09)} ${1 - k * 0.09}) rotate(${-28 - k * 4})`} fill={(k + i) % 2 ? '#6bb653' : '#4f9f49'} strokeWidth={3.5} stroke="#2f6a35" />)}</g>; })}</g>
    ))}
    <path d="M-66 -108H66L50 0H-50Z" fill="url(#zPot)" /><rect x={-76} y={-126} width={152} height={28} rx={9} fill="#f2886a" />
  </g>
);
export const Chair: React.FC<{x: number; y: number; s?: number; flip?: boolean}> = ({x, y, s = 1, flip}) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} fill="none" strokeLinecap="round" strokeLinejoin="round">{[[LINE, 30], ['#ffffff', 19]].map(([c, w]) => <path key={w} d="M88 -10Q110 -180 90 -286C112 -420 104 -566 6 -570C-92 -566 -100 -420 -78 -286M-44 -286C-60 -400 -44 -486 6 -490C56 -486 72 -400 56 -286M-70 0L-54 -270M60 0L70 -270M-64 -120H72" stroke={c as string} strokeWidth={w as number} />)}<ellipse cx={6} cy={-280} rx={104} ry={26} fill="#fff" stroke={LINE} strokeWidth={6} /></g>;
/** somebody who only ever shows us a newspaper and a hat. The table edge is at y */
export const Reader: React.FC<{t: number; x: number; y: number; s?: number; kind: number; peek?: number; paper?: string; seed?: number}> = ({t, x, y, s = 1, kind, peek = 0, paper = '#fffaf0', seed = 0}) => (
  <g transform={`translate(${x} ${y + sn(t, 3.2, seed) * 3}) scale(${s})`} stroke={LINE} strokeWidth={6} strokeLinejoin="round">
    <path d="M-120 20C-130 -120 -90 -180 0 -186C90 -180 130 -120 120 20Z" fill={kind === 2 ? '#f0a441' : '#5a8fd0'} /><path d="M-62 -196C-66 -300 66 -300 62 -196C60 -150 -60 -150 -62 -196Z" fill="url(#zSkin)" />
    <Hat t={t} kind={kind} x={0} y={-236 - peek * 14} s={0.78} />
    <g transform={`translate(0 ${peek * 46}) rotate(${sn(t, 2.7, seed) * 1.2})`}><path d="M-176 -236Q-88 -258 0 -234Q88 -258 176 -236V-10Q88 -32 0 -8Q-88 -32 -176 -10Z" fill={paper} /><path d="M0 -234V-8" /><g stroke="#b9b3ad" strokeWidth={8} strokeLinecap="round"><path d="M-150 -200H-34M-150 -176H-60M34 -200H150M34 -80H150M34 -56H120M-150 -60H-34" /></g><rect x={-150} y={-156} width={112} height={72} rx={6} fill="#a9d9ee" strokeWidth={4} /><path d="M-142 -92L-110 -126L-88 -104L-66 -134L-44 -92Z" fill="#7ecb52" strokeWidth={3} /><rect x={36} y={-180} width={112} height={78} rx={6} fill="#ffd9a0" strokeWidth={4} /><circle cx={92} cy={-140} r={22} fill="#ef6a4f" strokeWidth={3} />{[-1, 1].map((d) => <g key={d}>{[0, 1, 2].map((i) => <rect key={i} x={d * 176 - 14} y={-150 + i * 22} width={34} height={20} rx={10} fill="url(#zSkin)" strokeWidth={4} />)}</g>)}</g>
  </g>
);

/* ---- job cards and rails ---- */
export type Job = 'soup' | 'bike' | 'shoe' | 'story' | 'garden' | 'dust';
const SKY: Record<Job, string> = {soup: '#ffe2b8', bike: '#cdeefb', shoe: '#ffe0dc', story: '#e9ddff', garden: '#d9f3c4', dust: '#fff0b0'};
/** hangs from its string at 0,0 */
export const Card: React.FC<{t: number; job: Job; x: number; y: number; s?: number; a?: number; price?: string; back?: number; sx?: number; glow?: number; blank?: boolean}> = ({t, job, x, y, s = 1, a = 0, price, sx = 1, glow = 0, blank}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * sx} ${s})`} stroke={LINE} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    {glow > 0 && <rect x={-142} y={32} width={284} height={294} rx={34} fill="#fff3a8" stroke="none" opacity={glow} />}
    <path d="M0 0L-52 46M0 0L52 46" fill="none" strokeWidth={5} /><rect x={-122} y={50} width={252} height={270} rx={20} fill="#2b1a10" stroke="none" opacity={0.18} /><rect x={-126} y={42} width={252} height={268} rx={20} fill="url(#zPaper)" /><rect x={-108} y={60} width={216} height={186} rx={12} fill={SKY[job]} strokeWidth={4} />
    <g transform="translate(0 156)">
      {job === 'soup' && <g transform="translate(0 74)"><Pot t={t} x={0} y={0} s={0.5} steam={1} /><path d="M20 -96L64 -148" strokeWidth={13} /><path d="M20 -96L64 -148" stroke="#d5e1ea" strokeWidth={6} /></g>}
      {job === 'bike' && <g transform="translate(-52 80) scale(.142)"><Bicycle t={t} a={t * 60} /></g>}
      {job === 'shoe' && <g><Shoe t={t} x={-4} y={24} s={1.08} bow={1.2} /></g>}
      {job === 'story' && <g><path d="M0 58Q-46 30 -88 52V-20Q-46 -40 0 -14Q46 -40 88 -20V52Q46 30 0 58Z" fill="#fff" /><path d="M0 -14V58M-66 -2Q-42 -12 -20 2M-66 18Q-42 8 -20 22M66 -2Q42 -12 20 2M66 18Q42 8 20 22" fill="none" strokeWidth={4} /><path d="M-30 -44L-40 -78L-16 -62L0 -86L16 -62L40 -78L30 -44Z" fill={GOLD} strokeWidth={5} /></g>}
      {job === 'garden' && <g><Can t={t} x={-30} y={6} s={0.62} a={14} /><g transform="translate(70 80) scale(.3)"><Flower t={t} x={0} y={0} pot={false} /></g>{[0, 1, 2].map((i) => { const k = (t * 1.2 + i / 3) % 1; return <circle key={i} cx={56 + i * 8} cy={-16 + k * 40} r={5} fill="#59b7e0" stroke="none" opacity={1 - k} />; })}</g>}
      {job === 'dust' && <g><Total t={t} x={-34} y={80} s={0.3} mood="warm" shadow={false} /><g transform={`translate(58 -34) rotate(${-34 + sn(t, 0.9) * 9})`}><Duster s={0.62} /></g></g>}
    </g>
    {price ? <g transform="translate(0 282)"><circle cx={0} cy={4} r={68} fill="#a8641f" /><circle r={68} fill="url(#zBell)" /><circle r={58} fill="none" stroke="#d3902f" strokeWidth={3} /><g stroke="none"><Txt x={0} y={19} s={54} c="#7a2f1c">{price}</Txt></g></g> : blank ? null : <Heart x={0} y={280} s={0.52} />}
  </g>
);
export const Duster: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`} stroke={LINE} strokeWidth={6} strokeLinejoin="round"><rect x={-7} y={36} width={14} height={92} rx={7} fill="url(#zWood)" /><path d={fluff(44, 13, 0, 4, 0.3, 0.82, 1.5)} transform="translate(0 -24)" fill="url(#zPetal)" /><path d="M-14 -50Q-6 -20 -12 14M12 -56Q8 -20 12 16" fill="none" stroke="#d9891c" strokeWidth={5} strokeLinecap="round" /><rect x={-15} y={30} width={30} height={20} rx={7} fill={RED} /></g>;
/** a wooden rail with its name burnt in; pegs along its lower edge. x,y = its middle; hot = 0..1 how far the name has been burnt */
export const Plank: React.FC<{x: number; y: number; w: number; h?: number; name: string; hot?: number; s?: number; pegs?: number[]; ropes?: number; flash?: number}> = ({x, y, w, h = 104, name, hot = 1, s = 76, pegs = [], ropes = 0, flash = 0}) => {
  const id = uid(), W = widthOf(name, s);
  return (
    <g transform={`translate(${x} ${y})`} stroke={LINE} strokeWidth={6} strokeLinejoin="round">
      {ropes > 0 && [-1, 1].map((d) => <g key={d}><path d={`M${d * w * 0.44} ${-h / 2 + 8}V${-ropes}`} strokeWidth={13} /><path d={`M${d * w * 0.44} ${-h / 2 + 8}V${-ropes}`} stroke="#e6c48d" strokeWidth={6.5} strokeDasharray="13 4" /></g>)}
      <rect x={-w / 2 + 4} y={-h / 2 + 12} width={w} height={h} rx={20} fill="#2b1a10" stroke="none" opacity={0.2} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} fill="url(#zWood)" />
      <g fill="none" stroke="#8a5228" strokeWidth={3.5} opacity={0.45} strokeLinecap="round"><path d={`M${-w / 2 + 24} ${-h * 0.24}Q${-w * 0.2} ${-h * 0.36} ${w * 0.1} ${-h * 0.26}T${w / 2 - 30} ${-h * 0.28}M${-w / 2 + 26} ${h * 0.3}Q${-w * 0.1} ${h * 0.2} ${w * 0.15} ${h * 0.32}T${w / 2 - 24} ${h * 0.26}`} /></g>
      <path d={`M${-w / 2 + 18} ${-h / 2 + 11}H${w / 2 - 18}`} stroke="#ffdca6" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
      {pegs.map((q) => <g key={q}><rect x={q - 9} y={h / 2 - 12} width={18} height={34} rx={8} fill="url(#zBrass)" strokeWidth={5} /></g>)}
      {flash > 0 && <ellipse rx={Math.min(W * 0.62, w / 2 - 10)} ry={h * 0.46} fill="#fff2a0" stroke="none" opacity={flash * 0.6} />}
      {hot > 0 && <g stroke="none"><clipPath id={id}><rect x={-W / 2 - 14} y={-h} width={(W + 28) * hot} height={h * 2} /></clipPath><g clipPath={`url(#${id})`}><Txt x={0} y={s * 0.33 + 3} s={s} c="#ffe6bb">{name}</Txt><Txt x={0} y={s * 0.33} s={s} c="#4a1f0c">{name}</Txt></g>{hot < 1 && <g><circle cx={-W / 2 - 14 + (W + 28) * hot} r={26} fill="#ffb13d" opacity={0.6} /><circle cx={-W / 2 - 14 + (W + 28) * hot} r={12} fill="#fff6c2" /></g>}</g>}
    </g>
  );
};
export const Bin: React.FC<{t: number; x: number; y: number; s?: number; lid?: number; sq?: number; eyes?: boolean; lx?: number; front?: boolean; rear?: boolean}> = ({t, x, y, s = 1, lid = 0, sq = 0, lx = 0, front = true, rear = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + sq * 0.5)} ${s * (1 - sq)})`} stroke={LINE} strokeWidth={7} strokeLinejoin="round">
    {rear && <g><g transform={`translate(-118 -262) rotate(${-lid * 86})`}><path d="M-8 0H244Q236 -34 118 -36Q0 -34 -8 0Z" fill="#7cc9b3" /><rect x={96} y={-52} width={44} height={20} rx={8} fill="url(#zBrass)" /></g>{lid > 0.1 && <ellipse cy={-258} rx={116} ry={22} fill="#2f6b5c" />}</g>}
    {front && <g><path d={`M-118 -258Q0 ${lid > 0.1 ? -214 : -258} 118 -258L98 -8Q0 6 -98 -8Z`} fill="url(#zBin)" /><path d="M-88 -220L-76 -36M88 -220L76 -36" stroke="#3f8f7a" strokeWidth={6} opacity={0.6} strokeLinecap="round" /><g transform="translate(0 -160)"><Dots t={t} d={30} r={19} lx={lx} ly={lid > 0.1 ? -0.8 : 0} seed={5} /></g><path d={lid > 0.1 ? 'M-20 -112Q0 -96 20 -112' : 'M-24 -110H24'} fill="none" strokeWidth={7} strokeLinecap="round" /></g>}
  </g>
);

/* ---- the bicycle, in the rider's own pixels: the ground is y = 0 there, the crank at 310,-258 ---- */
export const Bicycle: React.FC<{t: number; a?: number; bent?: number; c?: string; basket?: any; dots?: boolean; only?: 'back' | 'front'}> = ({t, a = 0, bent = 0, c = '#3f9fd0', basket, dots}) => {
  const wheel = (x: number, w: number) => (
    <g transform={`translate(${x} -270) scale(1 ${1 - w * 0.12}) rotate(${a}) `} stroke={LINE} fill="none">
      {w > 0.01 ? <path d={[...Array(24)].map((_, i) => { const g = (i / 24) * 6.283, r = 258 * (1 + w * 0.16 * Math.sin(g * 3)); return (i ? 'L' : 'M') + (Math.cos(g) * r).toFixed(1) + ' ' + (Math.sin(g) * r).toFixed(1); }).join('') + 'Z'} strokeWidth={34} strokeLinejoin="round" /> : <circle r={258} strokeWidth={34} />}
      {w <= 0.01 && <circle r={232} stroke="#dfe8ee" strokeWidth={12} />}
      <g stroke="#8fa5b6" strokeWidth={6}>{[...Array(9)].map((_, i) => <path key={i} d="M-232 0H232" transform={`rotate(${i * 20}) scale(${1 - w * 0.12} 1)`} />)}</g><circle r={24} fill="url(#zBrass)" strokeWidth={9} />
    </g>
  );
  const tube = 'M-90 -270L310 -258L190 -640M310 -258L640 -700L200 -610M-90 -270L200 -610M810 -270L640 -700L618 -800';
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {wheel(-90, 0)}{wheel(810, bent)}
      <path d={tube} fill="none" stroke={LINE} strokeWidth={46} /><path d={tube} fill="none" stroke={c} strokeWidth={28} /><path d="M640 -700L618 -800" stroke="#dfe8ee" strokeWidth={24} />
      <path d="M618 -806Q560 -836 480 -806" fill="none" stroke={LINE} strokeWidth={40} /><path d="M618 -806Q560 -836 480 -806" fill="none" stroke="#dfe8ee" strokeWidth={20} />
      <path d="M190 -640L176 -690" stroke={LINE} strokeWidth={30} /><path d="M60 -700Q160 -740 300 -700Q300 -664 210 -664Q100 -650 60 -700Z" fill={dots ? '#e2503f' : '#8a4a22'} stroke={LINE} strokeWidth={14} />{dots && [[120, -696], [180, -704], [240, -692]].map(([p, q]) => <circle key={p} cx={p} cy={q} r={9} fill="#fff" />)}
      <circle cx={310} cy={-258} r={62} fill="url(#zSteel)" stroke={LINE} strokeWidth={14} /><path d="M310 -258L218 -190M310 -258L402 -326" stroke={LINE} strokeWidth={28} /><path d="M176 -184H262M360 -332H446" stroke={LINE} strokeWidth={34} />
      {basket !== undefined && <g>{basket}<path d="M660 -900H980L940 -690H700Z" fill="#e3b070" stroke={LINE} strokeWidth={14} /><path d="M680 -850H966M690 -790H956M698 -734H948M740 -896L752 -694M820 -896V-694M900 -896L888 -694" stroke="#a5672f" strokeWidth={9} fill="none" /></g>}
    </g>
  );
};
export const Mill: React.FC<{x: number; y: number; s?: number; a?: number; t: number; shock?: boolean}> = ({x, y, s = 1, a = 0, t, shock}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={LINE} strokeWidth={6} strokeLinejoin="round"><path d="M-46 0Q-52 -34 -34 -62Q-22 -84 -32 -112H32Q22 -84 34 -62Q52 -34 46 0Z" fill="url(#zWoodD)" /><path d="M-34 -112C-44 -160 44 -160 34 -112Z" fill="url(#zWood)" /><circle cy={-156} r={12} fill="url(#zBrass)" /><path d="M-30 -20Q-32 -40 -20 -56" stroke="#f3c08a" strokeWidth={7} fill="none" strokeLinecap="round" /><g transform="translate(0 -128)"><Dots t={t} d={13} r={shock ? 11 : 9} seed={4} /></g></g>
);
export const Rope: React.FC<{d: string; w?: number}> = ({d, w = 16}) => <g fill="none" strokeLinecap="round"><path d={d} stroke={LINE} strokeWidth={w} /><path d={d} stroke="#ecc98d" strokeWidth={w * 0.6} strokeDasharray={`${w} ${w * 0.35}`} /></g>;

/* ---- a cloth that moves ---- */
/** a big handkerchief hung from its top edge, from x0 to x1; puff = 0..1 blows it out towards us */
export const Hanky: React.FC<{t: number; x0: number; x1: number; y0: number; y1: number; puff?: number; children?: any; pinned?: P[]; wave?: number}> = ({t, x0, x1, y0, y1, puff = 0, children, wave = 1}) => {
  const n = 12, w = x1 - x0, h = y1 - y0, top = [...Array(n + 1)].map((_, i) => [x0 + (w * i) / n, y0 + Math.sin(i * 1.7 + t * 1.9) * 7 * wave + (i % 2 ? 9 : 0) * wave] as P), bot = [...Array(n + 1)].map((_, i) => [x0 + (w * i) / n + Math.sin(i + t * 1.6) * 8 * wave, y1 + Math.sin(i * 0.9 + t * 2.3) * 16 * wave + puff * 60 * Math.sin((i / n) * Math.PI)] as P);
  const side = puff * w * 0.05, d = (k: number) => 'M' + top.map(([a, b]) => `${mix((x0 + x1) / 2, a, k)} ${mix((y0 + y1) / 2, b, k)}`).join('L') + `Q${mix((x0 + x1) / 2, x1 + side * 2, k)} ${(y0 + y1) / 2} ` + [...bot].reverse().map(([a, b]) => `${mix((x0 + x1) / 2, a, k)} ${mix((y0 + y1) / 2, b, k)}`).join('L') + `Q${mix((x0 + x1) / 2, x0 - side * 2, k)} ${(y0 + y1) / 2} ${mix((x0 + x1) / 2, top[0][0], k)} ${mix((y0 + y1) / 2, top[0][1], k)}Z`;
  const m = Math.min(1 - 60 / w, 1 - 44 / h);
  return (
    <g strokeLinejoin="round">
      <path d={d(1)} fill="url(#zCloth)" stroke={LINE} strokeWidth={7} />
      {[0.16, 0.36, 0.6, 0.83].map((q, i) => <path key={q} d={`M${x0 + w * q} ${y0 + h * 0.03}Q${x0 + w * (q + 0.03 * sn(t, 3, i * 0.2)) + (q - 0.5) * puff * 120} ${(y0 + y1) / 2} ${x0 + w * q} ${y1 - h * 0.02}`} fill="none" stroke="#cfdcf2" strokeWidth={h * 0.035} opacity={0.42} />)}
      <path d={d(m)} fill="none" stroke="#ef6a4f" strokeWidth={11} /><path d={d(m - 26 / h)} fill="none" stroke="#59b7e0" strokeWidth={5} strokeDasharray="22 12" />
      {children}
    </g>
  );
};
/** stitched letters: a dark thread line under coloured writing with small stitches across it */
export const Stitched: React.FC<{x: number; y: number; s: number; c?: string; children: string}> = ({x, y, s, c = '#c9382b', children}) => {
  const id = uid(), w = widthOf(children, s) + s;
  return (
    <g>
      <pattern id={id} width={11} height={11} patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><rect width={11} height={11} fill={c} /><path d="M0 2H11" stroke="#fff" strokeWidth={2} opacity={0.32} /><path d="M0 8H11" stroke="#3a1010" strokeWidth={2} opacity={0.14} /></pattern>
      <g fill="none" stroke="#fff" strokeWidth={s * 0.14} strokeLinejoin="round"><Txt x={x} y={y + s * 0.35} s={s} c="#fff">{children}</Txt></g><Txt x={x} y={y + s * 0.35 + 5} s={s} c="#d9cfe0">{children}</Txt><Txt x={x} y={y + s * 0.35} s={s} c={`url(#${id})`}>{children}</Txt>
      <path d={`M${x - w / 2 + s * 0.4} ${y + s * 0.62}H${x + w / 2 - s * 0.4}`} stroke={c} strokeWidth={5} strokeDasharray="20 12" strokeLinecap="round" opacity={0.55} />
    </g>
  );
};

/* ---- the two big hands of line 15 ---- */
const finger = (d: string, w: number, k: number) => <g key={k} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={LINE} strokeWidth={w + 13} /><path d={d} stroke="#cf8f62" strokeWidth={w} /><path d={d} stroke="#e6ad82" strokeWidth={w * 0.3} opacity={0.7} transform={`translate(${-w * 0.16} ${-w * 0.16})`} /></g>;
/** where each coin comes to rest in the palm: three, then two, then one */
const PILE: [number, number][] = [[8, 0], [74, 2], [40, 17], [22, -13], [58, -11], [40, -29]];
/** the moment a coin lands in the palm */
export const landing = (a: number, i: number) => a + 0.3 + i * 0.24;
/** a coin lying flat, seen from slightly above */
const FlatCoin: React.FC<{x: number; y: number; sq?: number}> = ({x, y, sq = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${1 + sq * 0.12} ${1 - sq * 0.2})`} stroke={LINE} strokeWidth={5} strokeLinejoin="round"><path d="M-37 0V11C-37 32 37 32 37 11V0Z" fill="#d3902f" /><ellipse rx={37} ry={16} fill="url(#zBell)" /><ellipse rx={26} ry={9.5} fill="none" stroke="#d3902f" strokeWidth={3} /><path d="M-22 -5Q-14 -10 -3 -11" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" /></g>
);
/** an open palm, facing up, seen from slightly above. Coins drop into it from the moment `a` and make a small pile: "money" */
export const PalmHand: React.FC<{t: number; x: number; y: number; s?: number; a: number}> = ({t, x, y, s = 1, a}) => {
  const dip = PILE.reduce((q, _, i) => q + bump(t, landing(a, i), landing(a, i) + 0.2), 0);
  return (
    <g transform={`translate(${x} ${y + dip * 9}) scale(${s})`}>
      <path d="M-122 -44L-262 -26V84L-116 62Z" fill="#ffd23a" stroke={LINE} strokeWidth={8} strokeLinejoin="round" />
      {/* one clean outline: the palm's edge first, then the fingers, then the palm's skin over their roots */}
      <path d="M-124 -44C-96 -48 -84 -53 -62 -54C-20 -56 60 -55 104 -55C116 -24 112 30 88 55.5C44 58 -30 84 -118 62Q-134 8 -124 -44Z" fill={LINE} stroke={LINE} strokeWidth={14} strokeLinejoin="round" />
      {finger('M-90 -30Q-96 -80 -62 -112', 42, 9)}
      {finger('M90 -36Q148 -38 188 -54', 38, 0)}{finger('M94 -12Q158 -12 210 -30', 40, 1)}{finger('M92 14Q154 16 200 -2', 39, 2)}{finger('M82 38Q134 42 170 27', 35, 3)}
      <path d="M-124 -44C-96 -48 -84 -53 -62 -54C-20 -56 60 -55 104 -55C116 -24 112 30 88 55.5C44 58 -30 84 -118 62Q-134 8 -124 -44Z" fill="#cf8f62" />
      {([[90, -36, 122, -37, 38], [90, -12, 128, -13, 40], [88, 13, 124, 15, 39], [78, 37.5, 112, 39, 35]] as number[][]).map(([p, q, u, v, w]) => <path key={q} d={`M${p} ${q}L${u} ${v}`} stroke="#cf8f62" strokeWidth={w} strokeLinecap="round" />)}
      <path d="M-100 -14Q-58 -30 -44 8Q-38 34 -58 54" fill="none" stroke="#a9693f" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
      <g opacity={0.5}>{PILE.slice(0, 3).map(([px, py], i) => t > landing(a, i) - 0.1 && <ellipse key={i} cx={px - 4} cy={py + 19} rx={mix(20, 45, cl((t - landing(a, i) + 0.1) / 0.1))} ry={17} fill="#a9693f" />)}</g>
      {PILE.map(([px, py], i) => {
        const l = landing(a, i), p = (t - l + 0.42) / 0.42;
        return p < 0 ? null : p < 1 ? <g key={i} transform={`translate(${px} ${py - 620 * (1 - p * p)}) scale(1 ${mix(1, 0.45, cl((p - 0.7) / 0.3))})`}><Coin x={0} y={0} r={37} a={(1 - p) * (i % 2 ? 70 : -70)} turn={Math.cos((1 - p) * 9)} /></g> : <FlatCoin key={i} x={px} y={py} sq={bump(t, l, l + 0.18)} />;
      })}
    </g>
  );
};
/** an open hand on a big soft heart */
export const HeartHand: React.FC<{t: number; x: number; y: number; s?: number; beat?: number}> = ({t, x, y, s = 1, beat = 0}) => {
  const b = 1 + 0.045 * Math.max(0, sn(t, 1)) + beat * 0.12;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`scale(${b})`}><Heart x={0} y={-10} s={4.4} w={2} /></g>
      <g transform={`translate(16 40) rotate(-62) scale(${0.98 + beat * 0.04})`}>
        <path d="M-52 120L-48 250H62L64 120Z" fill="#ffd23a" stroke={LINE} strokeWidth={8} strokeLinejoin="round" />
        {finger('M-44 40Q-90 6 -94 -36', 40, 0)}
        {finger('M-30 10L-44 -104', 38, 1)}{finger('M0 0L0 -124', 40, 2)}{finger('M30 6L42 -112', 38, 3)}{finger('M54 28L78 -66', 34, 4)}
        <path d="M-54 124C-72 60 -62 8 -30 -4C0 -14 50 -10 66 22C80 56 78 90 66 124Q6 142 -54 124Z" fill="#cf8f62" stroke={LINE} strokeWidth={8} strokeLinejoin="round" />{([[-30, 26, -37, -50, 38], [0, 26, 0, -56, 40], [30, 26, 36, -50, 38], [48, 40, 66, -20, 34]] as number[][]).map(([a, b, c, d, w]) => <path key={a} d={`M${a} ${b}L${c} ${d}`} stroke="#cf8f62" strokeWidth={w} strokeLinecap="round" />)}<path d="M-20 40Q10 26 44 44" fill="none" stroke="#a9693f" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
      </g>
    </g>
  );
};

/* ---- small helpers for water, tables and writing on props ---- */
export const Splash: React.FC<{t: number; a: number; x: number; y: number; s?: number; c?: string; n?: number; seed?: number}> = ({t, a, x, y, s = 1, c = '#8ed4ee', n = 22, seed = 0}) => {
  const d = t - a;
  if (d < 0 || d > 1.3) return null;
  const h = bump(d, 0, 0.78), edge = mixc(c, '#1f3a5a', 0.55);
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    {d < 0.78 && [0, 1].map((top) => <g key={top} fill={top ? c : edge} stroke={top ? c : edge} strokeWidth={top ? 0 : 13} strokeLinejoin="round">
      <ellipse cy={8} rx={150 * Math.min(1, 0.6 + h)} ry={26 + 20 * h} />
      {[-3, -2, -1, 0, 1, 2, 3].map((q) => { const H = (470 - 34 * q * q + 70 * (rnd(q + 9 + seed) - 0.5)) * bump(d, 0.012 * Math.abs(q), 0.78), x0 = q * 34, x1 = q * (44 + 62 * cl(d / 0.5)) + 10 * sn(t, 0.5, q * 0.2), w = 34, n1 = 11, r = 15 + 9 * rnd(q + 20 + seed); return H < 24 ? null : <g key={q}><path d={`M${x0 - w} 12Q${x0 - n1 * 1.4 + (x1 - x0) * 0.12} ${-H * 0.5} ${x1 - n1} ${-H}L${x1 + n1} ${-H}Q${x0 + n1 * 1.4 + (x1 - x0) * 0.12} ${-H * 0.5} ${x0 + w} 12Z`} /><circle cx={x1} cy={-H} r={r} /></g>; })}
    </g>)}
    {d < 0.6 && <g fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.6}>{[-1, 1].map((q) => <path key={q} d={`M${q * 34 - 8} -30Q${q * 34 - 6} ${-170 * h} ${q * 60 - 6} ${-330 * h}`} />)}</g>}
    {[...Array(n)].map((_, i) => { const g = -Math.PI * (0.12 + 0.76 * rnd(i + seed)), v = 420 + 520 * rnd(i * 3 + seed), X = Math.cos(g) * v * d, Y = Math.sin(g) * v * d + 900 * d * d; return Y > 60 ? null : <circle key={i} cx={X} cy={Y} r={7 + 14 * rnd(i * 7 + seed)} fill={c} stroke={mixc(c, '#1f4a6a', 0.6)} strokeWidth={4} />; })}
  </g>;
};
export const Rings: React.FC<{t: number; x: number; y: number; r?: number; o?: number}> = ({t, x, y, r = 200, o = 1}) => <g fill="none" stroke="#e9fbff" opacity={o}>{[0, 1, 2].map((i) => { const k = (t * 0.45 + i / 3) % 1; return <ellipse key={i} cx={x} cy={y} rx={r * (0.55 + 0.7 * k)} ry={r * 0.2 * (0.55 + 0.7 * k)} strokeWidth={6 * (1 - k) + 1} opacity={(1 - k) * 0.9} />; })}</g>;
/** a paper price hanging from something, its hole at 0,0 */
export const Price: React.FC<{x: number; y: number; s?: number; a?: number; q: string}> = ({x, y, s = 1, a = 0, q}) => { const w = widthOf(q, 58) + 46; return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round"><path d="M0 -10V16" stroke={LINE} strokeWidth={5} /><path d={`M${-w / 2} 34L${-w / 2 + 24} 10H${w / 2 - 24}L${w / 2} 34V96H${-w / 2}Z`} transform="translate(3 7)" fill="#2b1a10" opacity={0.2} /><path d={`M${-w / 2} 34L${-w / 2 + 24} 10H${w / 2 - 24}L${w / 2} 34V96H${-w / 2}Z`} fill="url(#zPaper)" stroke={LINE} strokeWidth={5} /><circle cy={22} r={6} fill="#fff" stroke={LINE} strokeWidth={4} /><Txt x={0} y={82} s={58} c="#7a2f1c">{q}</Txt></g>; };
/** a table with a cloth. x = its middle, y = its top; the floor is h below */
export const Table: React.FC<{x: number; y: number; w: number; h?: number; c?: string}> = ({x, y, w, h = 230, c = '#ef6a4f'}) => { const n = Math.max(4, Math.round(w / 110)), sw = w / n; return <g transform={`translate(${x} ${y})`} stroke={LINE} strokeWidth={6} strokeLinejoin="round"><Shade x={0} y={h} rx={w * 0.52} ry={20} />{[-1, 1].map((d) => <rect key={d} x={d * w * 0.42 - 13} y={10} width={26} height={h - 10} rx={8} fill="url(#zWoodD)" />)}<path d={`M${-w / 2} 6H${w / 2}V84${[...Array(n)].map((_, i) => `q${-sw / 2} 34 ${-sw} 0`).join('')}Z`} fill="#fffaf0" /><path d={`M${-w / 2 + 4} 62H${w / 2 - 4}`} stroke={c} strokeWidth={12} /><rect x={-w / 2 - 12} y={-14} width={w + 24} height={28} rx={12} fill="url(#zWood)" /></g>; };
export const Big: React.FC<{t: number; x: number; y: number; s?: number; children?: any; a?: number}> = ({x, y, s = 1, children, a = 0}) => { const id = uid(); return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={LINE} strokeWidth={7} strokeLinejoin="round"><path d="M-15 0L-18 250H18L15 0Z" fill="url(#zSteelH)" /><ellipse cy={-90} rx={92} ry={124} fill="url(#zSteel)" /><clipPath id={id}><ellipse cy={-90} rx={78} ry={110} /></clipPath><g clipPath={`url(#${id})`}><rect x={-100} y={-220} width={200} height={260} fill="#d9f0fa" stroke="none" /><g strokeWidth={5}>{children}</g><path d="M-54 -150L-10 -196M-62 -120L20 -204" stroke="#fff" strokeWidth={12} opacity={0.65} /></g></g>; };
