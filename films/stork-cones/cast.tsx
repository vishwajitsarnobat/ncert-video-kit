// The cast, the props and the sets. People and places are painted (pictures.json); Bablu the stork, his coconut, the ferry,
// every hat, cone and board are drawn here, so that they can act and so that they can be counted.
import React, {useId} from 'react';
import {PaintedFace, type Head} from './faces';
import {Glow, Pic, back, cl, ei, eio, eo, hOf, mix, pr, rnd, sc, sn, type Mood, type P, type View} from '@kit';
import {CREAM, Txt, widthOf} from './text';
import {pics, type Flavour, type RowData} from './numbers';

export const INK = '#4a3226', NAVY = '#1c3558', ORANGE = '#f58a2c';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const bump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));
export const lin = (x: number) => x;
const D = Math.PI / 180;

/* ==== people, measured on the cut pictures at full size (see Head in faces.tsx) ==== */
export const HEADS: Record<string, Head> = {
  juhishout: {x: 430, y: 199, r: 90, nose: 38, lips: 61, turn: 30, skin: '#c87f52', build: 'child'},
  juhidraw: {x: 325, y: 198, r: 90, nose: 38, lips: 61, turn: 30, skin: '#c87f52', build: 'child'},
  juhishock: {x: 291, y: 212, r: 93, nose: 41, lips: 69, skin: '#c87f52', build: 'child'},
  juhipoint: {x: 264, y: 202, r: 90, nose: 38, lips: 61, turn: 30, skin: '#c87f52', build: 'child'},
  juhipin: {x: 238, y: 192, r: 90, nose: 38, lips: 61, turn: 30, tilt: -4, skin: '#c87f52', build: 'child'},
  juhihappy: {x: 188, y: 206, r: 93, nose: 41, lips: 68, tilt: -9, skin: '#c87f52', build: 'child'},
  cookstiff: {x: 401, y: 190, r: 86, nose: 42, lips: 69, skin: '#90593a', build: 'man'},
  cookserve: {x: 333, y: 193, r: 86, nose: 42, lips: 69, turn: -28, tilt: 3, skin: '#90593a', build: 'man'},
  cookshock: {x: 362, y: 194, r: 86, nose: 42, lips: 67, turn: 28, tilt: -6, skin: '#90593a', build: 'man'},
  cooklaugh: {x: 284, y: 196, r: 86, nose: 42, lips: 69, turn: -28, tilt: 3, skin: '#90593a', build: 'man'},
  captainwave: {x: 226, y: 215, r: 80, nose: 38, lips: 62, turn: 26, skin: '#dc9a66', build: 'woman'},
  captainwait: {x: 416, y: 215, r: 80, nose: 38, lips: 62, turn: -26, skin: '#dc9a66', build: 'woman'},
};
export type Who = keyof typeof HEADS;
/** the sheet drew the girl nearly as tall as the grown-ups; she is eleven */
const size = (id: string) => (id.startsWith('juhi') ? 0.85 : 1);
const RULER = 1340;
/** x,y = between the feet; gh = how tall a grown-up is there. lean = degrees to the right, dip = the knees give. Nobody ever travels. */
export type Act = {id: Who; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; lean?: number; dip?: number; seed?: number; flip?: boolean; shade?: number};
export const Kid: React.FC<Act & {t: number; x: number; y: number; gh: number; children?: any}> = ({t, id, x, y, gh, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0, lean = 0, dip = 0, seed = 0.5, flip, shade = 0.2, children}) => {
  const W = 1 / sc(id, 1), H = hOf(id, W), k = (gh / RULER) * size(id);
  return (
    <g transform={`translate(${x} ${y})`}>
      {shade > 0 && <ellipse cx={0} cy={-4} rx={250 * k} ry={26 * k} fill="#5a4a66" opacity={shade} />}
      <g transform={`skewX(${-lean}) scale(${k * (1 + dip * 0.3) * (flip ? -1 : 1)} ${k * (1 - dip) * (1 + sn(t, 2.8, seed) * 0.004)}) translate(${-W / 2} ${-H})`}>
        <Pic id={id} x={0} y={0} w={W} />
        <PaintedFace t={t} head={HEADS[id]} mood={mood} was={was} p={pr(t, since, since + 0.22, eio)} lx={flip ? -lx : lx} ly={ly} seed={seed} />
        {children}
      </g>
    </g>
  );
};
/** where a pixel of a person's picture lands: to put a thing exactly in a hand */
export const at = (id: Who, x: number, y: number, gh: number, px: number, py: number, lean = 0, flip = false): P => {
  const W = 1 / sc(id, 1), k = (gh / RULER) * size(id), up = (hOf(id, W) - py) * k;
  return [x + (px - W / 2) * k * (flip ? -1 : 1) + up * Math.tan(lean * D), y - up];
};

/* ==== paint ==== */
const G: React.FC<{id: string; c: string[]; h?: boolean}> = ({id, c, h}) => (
  <linearGradient id={id} x1="0" x2={h ? 1 : 0} y1="0" y2={h ? 0 : 1}>{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</linearGradient>
);
const R: React.FC<{id: string; c: string[]}> = ({id, c}) => (
  <radialGradient id={id} cx=".36" cy=".26" r=".85">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</radialGradient>
);
const ICE: Record<Flavour, [string, string, string]> = {mango: ['#ffe27a', '#ffb92e', '#ee8f1c'], coconut: ['#ffffff', '#fdf6e6', '#d9cdbb'], choco: ['#b9794f', '#7d4526', '#532a16']};
const FL: Flavour[] = ['mango', 'coconut', 'choco'];
const SCOOP = 'M-29 -57C-37 -62 -34 -98 0 -101C34 -98 37 -62 29 -57C24 -50 17 -60 11 -54C5 -46 -3 -58 -10 -54C-17 -48 -24 -50 -29 -57Z', WAFER = 'M-24 -58H24L3 -3Q0 1 -3 -3Z';
const ConeArt: React.FC<{f: Flavour}> = ({f}) => (
  <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d={WAFER} fill="url(#sWafer)" />
    <path d="M-15 -52L7 -14M0 -54L13 -30M15 -52L-7 -14M0 -54L-13 -30" stroke="#b56a25" strokeWidth={2.4} fill="none" />
    <path d={SCOOP} fill={`url(#s-${f})`} />
    <path d="M-21 -78Q-17 -92 -4 -94" stroke="#fff" strokeWidth={5} opacity={f === 'choco' ? 0.4 : 0.8} fill="none" strokeLinecap="round" />
    {f === 'coconut' && <path d="M8 -84l8 3M-6 -74l7 -4M14 -70l6 -5M-20 -66l7 2" stroke="#c9b08c" strokeWidth={3} strokeLinecap="round" />}
    {f === 'choco' && <path d="M8 -84l6 4M-6 -72l5 -5M14 -68l5 -5" stroke="#ffd36b" strokeWidth={3.4} strokeLinecap="round" />}
  </g>
);
/** the same cone as a picture: flat poster paint and a navy brush line */
const PaintArt: React.FC<{f: Flavour}> = ({f}) => (
  <g stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
    <path d={WAFER} fill="#e9a659" />
    <path d="M-13 -50L6 -17M13 -50L-6 -17" stroke={NAVY} strokeWidth={2.6} fill="none" opacity={0.7} />
    <path d={SCOOP} fill={{mango: '#ffb92e', coconut: '#ffffff', choco: '#8a4f2e'}[f]} />
  </g>
);
const RIB: Record<string, [string, string]> = {plain: ['#8fcbe6', '#5a9dbd'], mango: ['#ff9d0a', '#d97608'], coconut: ['#ffffff', '#b9c7d6'], choco: ['#7a4326', '#4f2814']};
const SHIRT = ['#f6b7a8', '#a9dcc3', '#c9bdf0', '#ffe09a', '#a8d5f2'];
/** one <Paint/> in every scene. Cones and hats are symbols, so that seventy-five of them stay light */
export const Paint: React.FC = () => (
  <defs>
    <R id="sBody" c={['#ffffff', '#fbfcff', '#cfdceb']} /><G id="sWing" c={['#ffffff', '#e3ebf5', '#b9c9dc']} />
    <G id="sBeak" c={['#ffb24a', '#f58a2c', '#d9681a']} /><G id="sCap" c={['#3d6296', '#23426e', '#1a3154']} />
    <G id="sWafer" h c={['#f8c57d', '#e8a04b', '#c97b2c']} />
    {FL.map((f) => <R key={f} id={'s-' + f} c={ICE[f]} />)}
    <G id="sWood" c={['#dca063', '#c08244', '#9a6230']} /><G id="sPaper" c={['#fffdf4', '#fff6de']} /><G id="sHull" c={['#ffffff', '#f7fbff', '#cfe0ec']} /><G id="sDeck" c={['#ffe9c0', '#eec384']} />
    <R id="sNut" c={['#a8703f', '#7b4a26', '#4f2c15']} /><G id="sSteel" c={['#ffffff', '#d3e2ec', '#8fa9bd']} /><R id="sStraw" c={['#fff6d8', '#f5dda4', '#dcb878']} />
    <G id="sCoral" c={['#ff9a83', '#f2705c', '#cf4d3c']} /><G id="sSkyT" c={['#a9e2fb', '#5fbbe6', '#3b93c6']} /><R id="sCherry" c={['#ff9a9a', '#e52f45', '#9f1330']} />
    <G id="sWaveY" c={['#fff0a6', '#ffc53c', '#f59a22']} />
    <clipPath id="sHalf"><rect x={-60} y={-130} width={60} height={150} /></clipPath><clipPath id="sHalfR"><rect x={0} y={-130} width={60} height={150} /></clipPath>
    {FL.map((f) => (
      <g key={f}>
        <g id={'c-' + f}><ConeArt f={f} /></g><g id={'p-' + f}><PaintArt f={f} /></g>
        <g id={'ch-' + f}><g clipPath="url(#sHalf)"><ConeArt f={f} /></g><path d={`M0 -101V-3`} stroke={INK} strokeWidth={4.5} strokeLinecap="round" /></g>
        <g id={'ph-' + f}><g clipPath="url(#sHalf)"><PaintArt f={f} /></g><path d="M0 -101V-3" stroke={NAVY} strokeWidth={5} strokeLinecap="round" /></g>
        <g id={'pr-' + f}><g clipPath="url(#sHalfR)"><PaintArt f={f} /></g></g>
        <g id={'cr-' + f}><g clipPath="url(#sHalfR)"><ConeArt f={f} /></g></g>
      </g>
    ))}
    {SHIRT.map((c, i) => <path key={c} id={'sh-' + i} d="M-8 18V26C-26 28 -33 38 -34 62H34C33 38 26 28 8 26V18Z" fill={c} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />)}
    {Object.entries(RIB).map(([k, [a, b]]) => (
      <g key={k}>
        <g id={'ht-' + k} stroke={INK} strokeWidth={3.5}>
          <ellipse cx={5} cy={9} rx={46} ry={44} fill="#5a4a66" opacity={0.22} stroke="none" />
          <circle r={45} fill="url(#sStraw)" /><g fill="none" stroke="#c4964a" strokeWidth={1.8} opacity={0.75}><circle r={39} /><circle r={33} /></g>
          <circle r={29} fill={a} /><circle cx={-1.5} cy={-2} r={16} fill="url(#sStraw)" strokeWidth={3} />
          <path d="M20 16L40 22L35 34L16 23Z" fill={a} strokeWidth={3} /><path d="M-11 -8Q-6 -15 3 -15" fill="none" stroke="#fffbe6" strokeWidth={4} strokeLinecap="round" />
        </g>
        <g id={'hs-' + k} stroke={INK} strokeWidth={3.2} strokeLinejoin="round">
          <path d="M-15 -2C-19 12 -14 24 0 25C14 24 19 12 15 -2Z" fill="#3a2a2c" strokeWidth={2.6} />
          <ellipse cx={0} cy={0} rx={38} ry={9} fill="url(#sStraw)" />
          <path d="M-21 -2C-21 -26 -12 -33 0 -33C12 -33 21 -26 21 -2Q0 5 -21 -2Z" fill="url(#sStraw)" /><path d="M-20.5 -19V-2Q0 5 20.5 -2V-19Q0 -12 -20.5 -19Z" fill={a} /><path d="M-12 -23Q-10 -28 -4 -29" stroke="#fffbe6" strokeWidth={3.5} fill="none" strokeLinecap="round" />
        </g>
      </g>
    ))}
  </defs>
);
/** a cone; its tip is at x,y, it is 100 high. art 'c' = real, 'p' = painted. half = the left half, cut straight down */
export const Cone: React.FC<{x: number; y: number; s?: number; f: Flavour; half?: boolean; art?: 'c' | 'p'; a?: number; o?: number; sy?: number}> = ({x, y, s = 1, f, half, art = 'c', a = 0, o = 1, sy = 1}) =>
  s <= 0.01 || o <= 0 ? null : <use href={`#${art}${half ? 'h' : ''}-${f}`} data-cone={`${art}:${f}:${half ? 0.5 : 1}`} transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${n3(s)} ${n3(s * sy)})`} opacity={o} />;
const n1 = (v: number) => Math.round(v * 10) / 10, n3 = (v: number) => Math.round(v * 1000) / 1000;
/** a sun hat: from above, or from the side */
export const Hat: React.FC<{x: number; y: number; s?: number; f?: Flavour | 'plain'; top?: boolean; a?: number}> = ({x, y, s = 1, f = 'plain', top, a = 0}) =>
  s <= 0.01 ? null : <g>{!top && <use href={`#sh-${(Math.round(x * 7) + 7000) % 5}`} transform={`translate(${n1(x)} ${n1(y)}) scale(${n3(s)})`} />}<use href={`#h${top ? 't' : 's'}-${f}`} data-hat={f} transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${n3(s)})`} /></g>;

/* ==== places ==== */
export const pin = (v: View) => {
  const z = Math.max(1.02, v.z);
  return {z, cx: 960 + cl(v.cx - 960, -(1050 - 960 / z), 1050 - 960 / z), cy: 540 + cl(v.cy - 540, -(588 - 540 / z), 588 - 540 / z)};
};
export const spot = (v: View, x: number, y: number): P => {
  const f = pin(v);
  return [960 + (x - f.cx) * f.z, 540 + (y - f.cy) * f.z];
};
/** a painted place with the action pinned to it, so that feet and floors never slide apart */
export const Set: React.FC<{id: string; v: View; blur?: number; children?: any; tint?: number}> = ({id, v, blur = 0, children, tint = 0}) => {
  const f = pin(v);
  return (
    <g transform={`translate(960 540) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>
      {blur < 1 && <Pic id={id} x={-96} y={-54} w={2112} />}
      {blur > 0 && <Pic id={id + '_blur'} x={-96} y={-54} w={2112} op={blur} />}
      {children}
      {tint > 0 && <rect x={-96} y={-54} width={2112} height={1188} fill="#ffb27a" opacity={tint} style={{mixBlendMode: 'multiply'}} />}
    </g>
  );
};
/** a round window that opens on another shot */
export const Iris: React.FC<{x: number; y: number; p: number; c?: string; children: any}> = ({x, y, p, c = '#fffaf0', children}) => {
  const id = useId().replace(/\W/g, '');
  return p <= 0 ? null : p >= 1 ? <g>{children}</g> : (
    <g><clipPath id={id}><circle cx={x} cy={y} r={p * 2150} /></clipPath><g clipPath={`url(#${id})`}>{children}</g><circle cx={x} cy={y} r={p * 2150} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 8} /></g>
  );
};
/** the pier's own posts and boards again, in front of a boat */
export const PierFront: React.FC = () => (
  <g>
    <clipPath id="pierfront"><path d="M-96 830H2016V1140H-96ZM288 752Q290 741 321 740Q352 741 354 752L355 846H287ZM705 752Q707 741 737 740Q768 741 770 752L771 846H704ZM1131 752Q1133 741 1164 740Q1195 741 1197 752L1198 846H1130ZM1561 752Q1563 741 1595 740Q1626 741 1628 752L1629 800L1634 806V846H1556V806L1561 800Z" /></clipPath>
    <g clipPath="url(#pierfront)"><Pic id="pier" x={-96} y={-54} w={2112} /></g>
  </g>
);
/** the kitchen's cook, standing inside the window behind the counter */
export const InWindow: React.FC<{children: any}> = ({children}) => (
  <g><clipPath id="inwin"><path d="M148 352H552V626H148Z" /></clipPath><g clipPath="url(#inwin)">{children}</g></g>
);

/* ==== Bablu the stork ==== */
/** a navy cap; 0,0 = the middle of its lower edge */
export const Cap: React.FC<{x?: number; y?: number; s?: number; a?: number; sx?: number}> = ({x = 0, y = 0, s = 1, a = 0, sx = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * sx} ${s})`} stroke={INK} strokeWidth={4.5} strokeLinejoin="round">
    <path d="M-52 -12C-78 -34 -58 -64 0 -66C60 -66 80 -36 54 -12Z" fill="url(#sCap)" /><path d="M-48 -38Q-34 -54 -10 -57" fill="none" stroke="#8fb0dc" strokeWidth={6} strokeLinecap="round" />
    <path d="M-52 -16Q0 0 54 -16L50 4Q0 18 -48 4Z" fill="#fffdf4" /><path d="M10 6Q50 0 78 12Q56 26 14 16Z" fill="#14294a" />
    <g transform="translate(6 -6)"><circle r={9.5} fill="#ffcf4a" strokeWidth={3} /></g>
  </g>
);
export type BabluP = {
  t: number; x: number; y: number; s?: number; flip?: boolean; a?: number; sq?: number; lx?: number; ly?: number; lid?: number; beak?: number; head?: number; up?: number; neck?: number;
  wf?: number; wb?: number; cap?: boolean; capA?: number; fl?: P; fr?: P; nut?: number; napkin?: boolean; brow?: number; shut?: boolean; seed?: number; shade?: boolean; scarf?: string; tail?: number; held?: React.ReactNode; blush?: number; sweat?: number; onCap?: React.ReactNode;
};
/** x,y = the ground under him. a = the whole bird turns about its middle; up = how high the body sits (0 = standing);
 *  wf, wb = where the near and the far wing point (degrees: 0 right, 90 down, -90 up); lid = 0 wide awake, 0.45 proud, 1 shut;
 *  fl, fr = where the feet are; the legs bend by themselves. nut = coconut on the beak; sq = squash */
export const Bablu: React.FC<BabluP> = ({t, x, y, s = 1, flip, a = 0, sq = 0, lx = 0, ly = 0, lid = 0.42, beak = 0, head = 0, up = 0, neck = 0, wf = 150, wb = 150, cap = true, capA = 0, fl = [-26, 0], fr = [30, 0], nut = 0, napkin, brow = 0, shut, seed = 0, shade = true, scarf, tail = 0, held, blush = 0.4, sweat = 0, onCap}) => {
  const br = sn(t, 2.6, seed) * 2.2, by = -up + br, blinkT = (t + seed * 1.7) % 3.3, bl = shut ? 1 : blinkT < 0.16 ? Math.sin((blinkT / 0.16) * Math.PI) : 0, L = Math.max(lid, bl);
  if (flip) lx = -lx;
  const leg = ([fx, fy]: P, hx: number, far: boolean) => {
    const hy = -148 + by, dx = fx - hx, dy = fy - hy, d = Math.max(20, Math.hypot(dx, dy)), h = Math.sqrt(Math.max(0, 79 * 79 - (d / 2) ** 2)), kx = hx + dx / 2 - (dy / d) * -h * -1, ky = hy + dy / 2 - (dx / d) * h;
    return (
      <g strokeLinecap="round" strokeLinejoin="round">
        <path d={`M${hx} ${hy}L${kx} ${ky}L${fx} ${fy - 4}`} fill="none" stroke={INK} strokeWidth={17} /><path d={`M${fx - 14} ${fy}L${fx} ${fy - 9}L${fx + 34} ${fy}M${fx} ${fy - 9}L${fx + 18} ${fy + 7}`} fill="none" stroke={INK} strokeWidth={14} />
        <path d={`M${hx} ${hy}L${kx} ${ky}L${fx} ${fy - 4}`} fill="none" stroke={far ? '#e27a26' : ORANGE} strokeWidth={9} /><path d={`M${fx - 14} ${fy}L${fx} ${fy - 9}L${fx + 34} ${fy}M${fx} ${fy - 9}L${fx + 18} ${fy + 7}`} fill="none" stroke={far ? '#e27a26' : ORANGE} strokeWidth={7} />
        <circle cx={kx} cy={ky} r={7} fill={far ? '#e27a26' : ORANGE} stroke={INK} strokeWidth={4} />
      </g>
    );
  };
  const wing = (deg: number, far: boolean) => (
    <g transform={`translate(${far ? 34 : 2} ${-262 + by}) rotate(${deg}) scale(1 ${Math.abs(deg) > 90 ? -1 : 1})`}>
      <path d="M-14 -20C30 -40 92 -30 132 -12Q150 -4 138 6Q146 14 128 20Q134 30 114 32Q60 42 4 26C-22 18 -28 -8 -14 -20Z" fill={far ? '#d3deea' : 'url(#sWing)'} /><path d="M138 6Q116 6 98 0M128 20Q106 18 90 12" fill="none" strokeWidth={3.5} />
      <path d="M132 -12Q150 -4 138 6L104 0Q116 -8 132 -12Z" fill="#39404e" strokeWidth={3} />
    </g>
  );
  const hx = 66, hy = -372 - neck + by;
  const eye = (ex: number, ey: number, r: number) => L > 0.86 ? <path d={shut ? `M${ex - r * 0.9} ${ey + 6}Q${ex} ${ey - r * 1.15} ${ex + r * 0.9} ${ey + 6}` : `M${ex - r * 0.9} ${ey}Q${ex} ${ey + r * 0.95} ${ex + r * 0.9} ${ey}`} fill="none" strokeWidth={6} strokeLinecap="round" /> : (
    <g>
      <ellipse cx={ex} cy={ey} rx={r} ry={r * 1.12} fill="#fff" strokeWidth={4} />
      <ellipse cx={ex + lx * r * 0.42 + 1.5} cy={ey + ly * r * 0.42 + L * r * 0.28} rx={r * 0.5} ry={r * 0.56} fill="#22304a" stroke="none" /><circle cx={ex + lx * r * 0.42 - r * 0.12} cy={ey + ly * r * 0.42 - r * 0.2 + L * r * 0.28} r={r * 0.17} fill="#fff" stroke="none" />
      {L > 0.03 && (() => { const ry = r * 1.12, k = Math.min(0.96, L), yl = ey - ry + 2 * ry * k, h = r * Math.sqrt(Math.max(0, 1 - ((yl - ey) / ry) ** 2)); return <path d={`M${ex - h} ${yl}A${r} ${ry} 0 ${k > 0.5 ? 1 : 0} 1 ${ex + h} ${yl}Q${ex} ${yl + 3 + 4 * k} ${ex - h} ${yl}Z`} fill="#dfe8f3" strokeWidth={3.6} />; })()}
      <path d={`M${ex - r * 0.7} ${ey - r * 1.4 - brow * 10}Q${ex} ${ey - r * 1.62 - brow * 13} ${ex + r * 0.7} ${ey - r * 1.42 - brow * 8}`} strokeWidth={5} strokeLinecap="round" fill="none" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y})`} data-bablu="1">
      {shade && <ellipse cx={0} cy={2} rx={92 * s} ry={11 * s} fill="#5a4a66" opacity={0.22} />}
      <g transform={`scale(${flip ? -s : s} ${s}) translate(0 -210) rotate(${a}) translate(0 210) scale(${1 + sq * 0.5} ${1 - sq})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
        {leg(fr, 20, true)}
        {wing(wb, true)}
        {leg(fl, -14, false)}
        <g transform={`rotate(${tail} -60 ${-190 + by})`}><path d={`M-52 ${-216 + by}C-96 ${-222 + by} -126 ${-206 + by} -150 ${-184 + by}L-128 ${-184 + by}L-140 ${-168 + by}L-112 ${-172 + by}L-116 ${-156 + by}Q-80 ${-158 + by} -48 ${-176 + by}Z`} fill="#39404e" /></g>
        <path d={`M-78 ${-206 + by}C-80 ${-262 + by} -26 ${-284 + by} 14 ${-276 + by}C22 ${-300 + by} 26 ${-326 + by - neck} 30 ${-358 + by - neck}L98 ${-350 + by - neck}C94 ${-318 + by - neck} 78 ${-300 + by} 74 ${-262 + by}C86 ${-226 + by} 76 ${-160 + by} 10 ${-142 + by}C-44 ${-136 + by} -76 ${-168 + by} -78 ${-206 + by}Z`} fill="url(#sBody)" />
        <path d={`M34 ${-176 + by}q9 9 18 0M12 ${-162 + by}q9 9 18 0M44 ${-206 + by}q8 8 16 0`} fill="none" stroke="#b6c6d8" strokeWidth={4} strokeLinecap="round" />
        {scarf && <path d={`M24 ${-300 + by}Q54 ${-282 + by} 88 ${-298 + by}L84 ${-276 + by}Q50 ${-262 + by} 20 ${-280 + by}ZM30 ${-280 + by}L8 ${-236 + by}L36 ${-240 + by}L48 ${-272 + by}Z`} fill={scarf} strokeWidth={4} />}
        {napkin && <path d={`M22 ${-306 + by}Q54 ${-290 + by} 92 ${-304 + by}L96 ${-226 + by}L58 ${-196 + by}L18 ${-232 + by}Z`} fill="#fff" strokeWidth={4} />}
        {napkin && <path d={`M30 ${-282 + by}L88 ${-280 + by}M28 ${-256 + by}L90 ${-252 + by}M46 ${-296 + by}L42 ${-216 + by}M72 ${-296 + by}L72 ${-212 + by}`} stroke="#f2705c" strokeWidth={5} fill="none" />}
        <g transform={`rotate(${head} 58 ${-330 + by - neck})`}>
          {/* the beak: the lower half drops open */}
          <g transform={`rotate(${beak} 92 ${hy + 24})`}><path d={`M88 ${hy + 14}L232 ${hy + 30}Q238 ${hy + 35} 230 ${hy + 37}Q140 ${hy + 48} 88 ${hy + 38}Z`} fill="#d9681a" />{beak > 6 && <path d={`M98 ${hy + 20}Q150 ${hy + 20} 190 ${hy + 28}Q140 ${hy + 36} 98 ${hy + 32}Z`} fill="#e8606a" stroke="none" />}</g>
          <path d={`M22 ${hy + 6}C20 ${hy - 34} 48 ${hy - 46} 72 ${hy - 44}C104 ${hy - 42} 120 ${hy - 16} 114 ${hy + 12}C108 ${hy + 40} 40 ${hy + 48} 26 ${hy + 24}Z`} fill="url(#sBody)" />
          <path d={`M100 ${hy - 8}Q180 ${hy + 4} 246 ${hy + 28}Q250 ${hy + 34} 240 ${hy + 34}Q160 ${hy + 36} 96 ${hy + 28}Q88 ${hy + 8} 100 ${hy - 8}Z`} fill="url(#sBeak)" transform={`rotate(${-beak * 0.35} 100 ${hy + 14})`} />
          <path d={`M112 ${hy + 2}Q160 ${hy + 8} 196 ${hy + 18}`} stroke="#ffe0a8" strokeWidth={5} fill="none" strokeLinecap="round" transform={`rotate(${-beak * 0.35} 100 ${hy + 14})`} />
          {blush > 0 && <ellipse cx={62} cy={hy + 22} rx={14} ry={8} fill="#ff7f74" opacity={blush} stroke="none" />}
          {nut > 0 && (
            <g opacity={nut}>
              <path d={`M178 ${hy + 10}Q190 ${hy + 0} 206 ${hy + 10}Q222 ${hy + 6} 232 ${hy + 18}Q250 ${hy + 20} 250 ${hy + 32}Q240 ${hy + 46} 224 ${hy + 38}Q212 ${hy + 50} 200 ${hy + 38}Q184 ${hy + 44} 180 ${hy + 32}Q168 ${hy + 24} 178 ${hy + 10}Z`} fill="#fffef9" strokeWidth={3.6} />
              <path d={`M190 ${hy + 18}l8 3M210 ${hy + 24}l8 -4M222 ${hy + 30}l7 3M196 ${hy + 30}l7 -3`} stroke="#c9b08c" strokeWidth={3} />
              <circle cx={132} cy={hy + 6} r={6} fill="#fffef9" strokeWidth={3} /><circle cx={148} cy={hy + 22} r={4.5} fill="#fffef9" strokeWidth={3} />
            </g>
          )}
          {eye(97, hy - 14, 15.5)}{eye(61, hy - 13, 18.5)}
          {sweat > 0 && <path d={`M20 ${hy - 34 + sweat * 30}q-9 14 0 18q9 -4 0 -18Z`} fill="#8fd8f5" strokeWidth={3} opacity={sweat > 0.9 ? (1 - sweat) * 10 : 1} />}
          {cap && <g><Cap x={62} y={hy - 38} s={0.92} a={-4 + capA} />{onCap && <g transform={`translate(62 ${hy - 96})`}>{onCap}</g>}</g>}
          {!cap && <path d={`M52 ${hy - 44}Q40 ${hy - 66} 24 ${hy - 70}M60 ${hy - 45}Q56 ${hy - 72} 44 ${hy - 82}M70 ${hy - 44}Q72 ${hy - 68} 66 ${hy - 80}`} fill="none" strokeWidth={6} strokeLinecap="round" />}
        </g>
        {held}
        {wing(wf, false)}
      </g>
    </g>
  );
};
/** the tip of his wing, on the scene */
export const tipOf = (x: number, y: number, s: number, deg: number, o: {flip?: boolean; far?: boolean; up?: number} = {}): P => [x + (o.flip ? -s : s) * ((o.far ? 34 : 2) + Math.cos(deg * D) * 136), y + s * (-262 - (o.up || 0) + Math.sin(deg * D) * 136)];
/** Bablu from above: cap, beak and wings */
export const BabluTop: React.FC<{t: number; x: number; y: number; s?: number; a?: number; w?: number; head?: number}> = ({t, x, y, s = 1, a = 0, w = 0, head = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cx={8} cy={18} rx={64} ry={92} fill="#5a4a66" opacity={0.22} stroke="none" />
    <path d="M-20 70L-34 122L-12 108L0 130L12 108L34 122L20 70Z" fill="#39404e" />
    {[-1, 1].map((d) => <g key={d} transform={`scale(${d} 1) translate(38 -20) rotate(${mix(72, 4, w)})`}><path d="M-10 -20C40 -36 100 -26 142 -4Q150 8 134 12Q136 24 114 24Q50 40 -4 24Z" fill="url(#sWing)" /><path d="M142 -4Q150 8 134 12L104 4Z" fill="#39404e" strokeWidth={3} /></g>)}
    <path d="M0 -62C46 -60 60 -10 52 34C44 78 -44 78 -52 34C-60 -10 -46 -60 0 -62Z" fill="url(#sBody)" />
    <g transform={`rotate(${head} 0 -40)`}><path d="M-13 -92L0 -210L13 -92Z" fill="url(#sBeak)" /><circle cy={-76} r={34} fill="url(#sBody)" /><path d="M-26 -92Q0 -122 26 -92Q0 -82 -26 -92Z" fill="#14294a" /><circle cy={-70} r={31} fill="url(#sCap)" /><circle cy={-70} r={5} fill="#ffcf4a" strokeWidth={3} /></g>
  </g>
);

/* ==== the coconut, his only pupil. 0,0 = where it rests ==== */
export const Coconut: React.FC<{t: number; x: number; y: number; s?: number; lx?: number; ly?: number; cap?: number; a?: number; stool?: boolean; shine?: number}> = ({t, x, y, s = 1, lx = 0, ly = 0, cap = 0, a = 0, stool, shine = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" data-nut="1">
    <ellipse cx={0} cy={stool ? 92 : 1} rx={62} ry={9} fill="#5a4a66" opacity={0.24} stroke="none" />
    {stool && <g><path d="M-36 10L-48 92M36 10L48 92M0 10V96" stroke={INK} strokeWidth={15} /><path d="M-36 10L-48 92M36 10L48 92M0 10V96" stroke="#c08244" strokeWidth={7} /><rect x={-58} y={0} width={116} height={18} rx={9} fill="url(#sWood)" /></g>}
    <g transform={`rotate(${a})`}>
      <path d="M-54 -46C-54 -82 -30 -100 0 -100C32 -100 56 -80 55 -46C54 -14 32 1 0 1C-32 1 -54 -14 -54 -46Z" fill="url(#sNut)" />
      <g stroke="#c4905a" strokeWidth={3.4} fill="none" opacity={0.75}><path d="M-40 -70l12 -9M-46 -48l10 -10M-38 -18l12 6M34 -78l-12 -8M45 -52l-9 -10M40 -20l-13 7M-14 -90l12 -3M10 -10l12 -2" /></g>
      <g transform={`translate(${lx * 10} ${ly * 8})`} fill="#2f180b" strokeWidth={3}><ellipse cx={-17} cy={-58} rx={8.5} ry={10} /><ellipse cx={17} cy={-58} rx={8.5} ry={10} /><ellipse cx={0} cy={-33} rx={7.5} ry={8.5} /><g fill="#fff" stroke="none" opacity={0.75}><circle cx={-20} cy={-62} r={2.6} /><circle cx={14} cy={-62} r={2.6} /></g></g>
      <path d="M-34 -80Q-22 -91 -6 -92" stroke="#e6b98a" strokeWidth={6} fill="none" opacity={0.7} />
      {cap > 0 && <Cap y={-88} x={2} s={0.62 * cap} a={-6} />}
    </g>
    {shine > 0 && <g stroke="#ffcf4a" strokeWidth={7} opacity={shine}>{[...Array(9)].map((_, i) => { const g = (-170 + i * 20) * D; return <path key={i} d={`M${Math.cos(g) * 84} ${-48 + Math.sin(g) * 84}L${Math.cos(g) * (108 + 8 * sn(t, 0.8, i / 3))} ${-48 + Math.sin(g) * (108 + 8 * sn(t, 0.8, i / 3))}`} />; })}</g>}
  </g>
);
/** a seagull; 0,0 = its feet */
export const Gull: React.FC<{t: number; x: number; y: number; s?: number; w?: number; w2?: number; flip?: boolean; ly?: number}> = ({t, x, y, s = 1, w = 0, w2 = 0, flip, ly = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-8 -16V0M10 -16V0" stroke="#f0a02c" strokeWidth={6} />
    <g transform={`translate(14 -62) rotate(${-120 * w2 + 60 * (1 - w2)})`} opacity={w2 > 0.02 ? 1 : 0}><path d="M-8 -12C20 -26 62 -18 84 0Q60 18 -4 12Z" fill="#c5d0dc" /></g>
    <path d="M-66 -40Q-40 -62 -14 -66C-12 -96 6 -110 26 -108C48 -106 56 -88 50 -70C46 -40 34 -14 0 -14C-26 -14 -40 -30 -66 -40Z" fill="url(#sBody)" />
    <path d="M48 -92Q72 -90 76 -78Q58 -74 48 -78Z" fill="#ffc53c" /><circle cx={30} cy={-88} r={9} fill="#fff" strokeWidth={3.5} /><circle cx={33} cy={-88 + ly * 3} r={4.6} fill="#22304a" stroke="none" />
    <g transform={`translate(-6 -56) rotate(${mix(165, -78, w) + (w > 0.9 ? sn(t, 0.36) * 9 : 0)}) scale(1 ${w < 0.35 ? -1 : 1})`}><path d="M-10 -12C20 -28 66 -20 92 -2Q66 20 -4 14Z" fill="#c9d5e1" /><path d="M66 -16Q84 -12 92 -2Q80 8 64 10Z" fill="#39404e" strokeWidth={3} /></g>
  </g>
);

/* ==== boards and keys ==== */
/** the key: a luggage tag, "1 [cone] = 10 people". 0,0 = its middle; about 262 x 150 */
export const KeyTag: React.FC<{x: number; y: number; n: number; s?: number; a?: number; f?: Flavour; glow?: number; pinned?: boolean; turn?: number}> = ({x, y, n, s = 1, a = 0, f = 'mango', glow = 0, pinned = true, turn = 1}) => {
  const c = n === 10 ? 'url(#sWood)' : n === 2 ? 'url(#sCoral)' : 'url(#sSkyT)', S = 47, w1 = widthOf('1', S), gap = 12, w2 = widthOf('=', S), all = w1 + gap + 42 + gap + w2, X = -all / 2 + 10;
  return s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * turn} ${s})`} strokeLinejoin="round" data-key={turn > 0 ? n : undefined}>
      {glow > 0 && <Glow x={0} y={0} r={260} c="#fff3b0" o={glow} />}
      <path d="M-108 -80H154V80H-108L-140 48V-48Z" transform="translate(5 9)" fill="#2b1a10" opacity={0.24} />
      <path d="M-108 -80H154V80H-108L-140 48V-48Z" fill={c} stroke={INK} strokeWidth={6} />
      <path d="M-98 -67H141V67H-98L-125 41V-41Z" fill="url(#sPaper)" stroke={INK} strokeWidth={3} />
      {turn > 0 && <g><Txt x={X + w1 / 2} y={-13} s={S} c={INK}>1</Txt><Cone x={X + w1 + gap + 21} y={-3} s={0.56} f={f} art="p" /><Txt x={X + w1 + gap + 42 + gap + w2 / 2} y={-13} s={S} c={INK}>=</Txt>
        <Txt x={11} y={50} s={S} c={INK}>{`${n} people`}</Txt></g>}
      {pinned && <g><circle cx={-92} cy={-38} r={11} fill="#e4583f" stroke={INK} strokeWidth={4.5} /><circle cx={-95} cy={-41} r={3.4} fill="#ffd0c4" /></g>}
    </g>
  );
};
const NAMES: Record<string, string> = {mango: 'Mango', coconut: 'Coconut', choco: 'Chocolate'};
export const COL = [-140, 30, 200, 370], SLOT = 158;
/** where picture i of row r stands on a board (its tip), and where the key hangs */
export const cell = (r: number, i: number, slots = 4): P => [COL[i], (r - (slots - 1) / 2) * SLOT + 58 + (slots === 4 ? 14 : 14)];
export const keyAt = (slots = 4): P => [322, ((slots - 1) / 2) * SLOT + (slots === 4 ? -15 : -6)];
export type BoardP = {
  t: number; x: number; y: number; s?: number; rows: RowData[]; slots?: number; n?: number; tag?: number; tagS?: number; tagTurn?: number; tagGlow?: number; title?: number; titleGlow?: number;
  k?: (r: number, i: number) => number; lit?: (r: number, i: number) => number; names?: (r: number) => number; easel?: number; children?: any; dy?: (r: number, i: number) => number;
};
/** the painted board: a name and a row of pictures each; the key hangs at the lower right. k = how far a picture has arrived; lit = a light behind it */
export const Menu: React.FC<BoardP> = ({t, x, y, s = 1, rows, slots = 4, n, tag = 1, tagS = 1.2, tagTurn = 1, tagGlow = 0, title = 0, titleGlow = 0, k = () => 1, lit = () => 0, names = () => 1, easel = 0, children, dy = () => 0}) => {
  const H = slots * SLOT + 66, W = 1080, [kx, ky] = keyAt(slots);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" data-board={n}>
      {easel > 0 && <g strokeLinecap="round"><path d={`M-330 ${H / 2 - 20}L-400 ${H / 2 + easel}M330 ${H / 2 - 20}L400 ${H / 2 + easel}`} stroke={INK} strokeWidth={36} /><path d={`M-330 ${H / 2 - 20}L-400 ${H / 2 + easel}M330 ${H / 2 - 20}L400 ${H / 2 + easel}`} stroke="#c08244" strokeWidth={25} /></g>}
      <rect x={-W / 2 + 8} y={-H / 2 + 16} width={W} height={H} rx={26} fill="#5a4a66" opacity={0.25} />
      {titleGlow > 0 && <Glow x={0} y={-H / 2 - 54} r={420} c="#ffe27a" o={titleGlow} />}
      <path d={`M-250 ${-H / 2 + 6}Q-236 ${-H / 2 - 104} 0 ${-H / 2 - 108}Q236 ${-H / 2 - 104} 250 ${-H / 2 + 6}Z`} fill="url(#sWood)" stroke={INK} strokeWidth={7} />
      {title === 0 && <g transform={`translate(0 ${-H / 2 - 36})`} stroke="#8a5628" strokeWidth={6} fill="none" strokeLinecap="round"><path d="M-110 16Q-60 -26 0 6Q60 -26 110 16M-14 -14Q0 -30 14 -14" /></g>}
      {title > 0 && <g transform={`translate(0 ${-H / 2 - 50})`} opacity={cl(title * 3)}><Txt x={0} y={24} s={64} c="#5c3315">Pictograph</Txt><Txt x={0} y={20} s={64} c={CREAM}>Pictograph</Txt></g>}
      <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={26} fill="url(#sWood)" stroke={INK} strokeWidth={7} />
      <rect x={-W / 2 + 22} y={-H / 2 + 22} width={W - 44} height={H - 44} rx={12} fill="url(#sPaper)" stroke={INK} strokeWidth={5} />
      <path d={`M-202 ${-H / 2 + 44}V${H / 2 - 44}`} stroke="#8fc6de" strokeWidth={6} strokeLinecap="round" />
      {rows.map((r, j) => {
        const cy = cell(j, 0, slots)[1] - 50, nk = r.f === 'bablu' ? 0 : names(j);
        return (
          <g key={j}>
            {nk > 0 && <g transform={`translate(-361 ${cy}) scale(${nk}) rotate(${j % 2 ? 1.2 : -1.2})`}><rect x={-151} y={-44} width={302} height={94} rx={16} fill="#2b1a10" opacity={0.2} /><rect x={-151} y={-50} width={302} height={94} rx={16} fill="url(#sWood)" stroke={INK} strokeWidth={5} /><path d="M-138 -38H138" stroke="#f3c88c" strokeWidth={5} strokeLinecap="round" opacity={0.8} />{[-141, 141].map((q) => <circle key={q} cx={q} cy={33} r={4.5} fill="#f3d08a" stroke={INK} strokeWidth={3} />)}
              <Txt x={0} y={18} s={54} c="#5c3315">{NAMES[r.f]}</Txt><Txt x={0} y={14} s={54} c={CREAM}>{NAMES[r.f]}</Txt></g>}
            {pics(r.n).map((q, i) => {
              const [cx, ty] = cell(j, i, slots), p = k(j, i), g = lit(j, i);
              return p <= 0.01 ? null : (
                <g key={i}>
                  {g > 0 && <circle cx={cx} cy={ty - 52} r={74} fill="#ffe27a" opacity={0.85 * g} />}
                  {r.f === 'bablu' ? <Portrait t={t} x={cx} y={ty} s={p} /> : <Cone x={cx} y={ty + dy(j, i)} s={1.28 * p} f={r.f} half={q === 0.5} art="p" />}
                </g>
              );
            })}
          </g>
        );
      })}
      {n && tag > 0 && <KeyTag x={kx} y={ky} n={n} s={tagS * tag} turn={tagTurn} a={sn(t, 4.4) * 0.8 - 1.5} glow={tagGlow} />}
      {children}
    </g>
  );
};
/** from a board's own drawing to the scene */
export const onB = (x: number, y: number, s: number, [px, py]: P): P => [x + px * s, y + py * s];
/** the picture of Bablu, as big as one cone */
export const Portrait: React.FC<{t: number; x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => s <= 0.01 ? null : (
  <g transform={`translate(${x} ${y - 64}) rotate(${a}) scale(${s})`} strokeLinejoin="round" data-portrait="1">
    <rect x={-54} y={-68} width={108} height={136} rx={8} fill="#bfe6f7" stroke={NAVY} strokeWidth={5} />
    <g transform="translate(-12 60) scale(0.262)"><g stroke={NAVY} strokeWidth={16} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-14 -140V0M20 -140V0M-24 0H14M12 0H50" stroke={ORANGE} strokeWidth={18} fill="none" />
      <path d="M-78 -206C-80 -262 -26 -284 14 -276C22 -300 26 -326 30 -358L98 -350C94 -318 78 -300 74 -262C86 -226 76 -160 10 -142C-44 -136 -76 -168 -78 -206Z" fill="#fff" /><path d="M-70 -200Q-20 -250 30 -210Q0 -160 -60 -172Z" fill="#dbe6f1" />
      <circle cx={68} cy={-370} r={46} fill="#fff" /><path d="M104 -386L226 -346L100 -344Z" fill="#f58a2c" /><circle cx={78} cy={-378} r={9} fill={NAVY} /><path d="M14 -398Q10 -456 68 -458Q124 -454 122 -398Z" fill="#23426e" />
    </g></g>
    <circle cx={-41} cy={-55} r={7} fill="#e4583f" stroke={NAVY} strokeWidth={4} />
  </g>
);
/** a paper ice-cream flag on a stick. 0,0 = the foot of the stick */
export const NumFlag: React.FC<{t: number; x: number; y: number; k: number; s?: number; c?: string; children: string}> = ({t, x, y, k, s = 1, c = '#e4583f', children}) => {
  const w = widthOf(children, 84) + 62, f = sn(t, 1.8) * 5;
  return k <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * k}) rotate(${sn(t, 3.1) * 1.2})`} strokeLinejoin="round" data-flag={children}>
      <path d="M0 0V-250" stroke={INK} strokeWidth={13} strokeLinecap="round" /><path d="M0 0V-250" stroke="#f0d9a6" strokeWidth={6} strokeLinecap="round" />
      <path d={`M4 -248Q${w * 0.5} ${-262 + f} ${w + 18} ${-246 - f}L${w - 6} ${-192}L${w + 18} ${-136 - f}Q${w * 0.5} ${-124 + f} 4 -138Z`} fill={c} stroke={INK} strokeWidth={6} />
      <path d={`M14 -234Q${w * 0.5} ${-248 + f} ${w - 8} ${-236 - f}`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.5} strokeLinecap="round" />
      <Txt x={w / 2 + 1} y={-160} s={84} c="rgba(43,26,16,.4)">{children}</Txt><Txt x={w / 2 + 1} y={-164} s={84} c="#fff">{children}</Txt>
      <circle cy={-254} r={10} fill="#ffcf4a" stroke={INK} strokeWidth={4} />
    </g>
  );
};

/* ==== boats ==== */
/** the ferry. x = its middle, y = the water line. hats stand behind the rail, column by column */
export const Ferry: React.FC<{t: number; x: number; y: number; s?: number; hats: (Flavour | 'plain')[]; rows?: number; tip?: number; hop?: (i: number) => number; aboard?: any; onRail?: any; num?: string; numK?: number; span?: P}> = ({t, x, y, s = 1, hats, span = [-690, 690], rows = 3, tip = 0, hop = () => 0, aboard, onRail, num, numK = 0}) => {
  const cols = Math.ceil(hats.length / rows), bob = sn(t, 3.6) * 5, dx = (span[1] - span[0]) / cols;
  return (
    <g transform={`translate(${x} ${y + bob}) rotate(${sn(t, 5.1) * 0.35}) scale(${s})`} strokeLinejoin="round" data-ferry="1">
      <g stroke={INK} strokeWidth={6}>
        <path d="M-740 -300V-560M740 -300V-560M-250 -300V-560M250 -300V-560" stroke={INK} strokeWidth={20} /><path d="M-740 -300V-560M740 -300V-560M-250 -300V-560M250 -300V-560" stroke="#fff" strokeWidth={9} />
        <rect x={-790} y={-330} width={1580} height={110} fill="#bfe3f2" />
        <path d="M-830 -556L-790 -640H790L830 -556Z" fill="#fff" />
        {[...Array(10)].map((_, i) => <path key={i} d={`M${-790 + i * 158} -640h79l${(i - 4.7) * 0.9 + 2} 84h-83Z`} fill="#f2705c" stroke="none" />)}
        <path d="M-830 -556L-790 -640H790L830 -556Z" fill="none" />
        {[...Array(20)].map((_, i) => <path key={i} d={`M${-830 + i * 83} -556h83v12q-41.5 34 -83 0Z`} fill={i % 2 ? '#fff' : '#f2705c'} strokeWidth={4} />)}
      </g>
      {[...Array(rows)].map((_, r) => (
        <g key={r}>{hats.map((f, i) => i % rows !== r ? null : <Hat key={i} f={f} x={span[0] + dx * 0.4 + Math.floor(i / rows) * dx + (r % 2 ? dx * 0.28 : 0)} y={-392 + r * 58 - hop(i) * 26 + sn(t, 2.2, rnd(i)) * 2} s={Math.min(1.25, dx / 58)} a={tip * (12 + rnd(i) * 8) + sn(t, 2.7, rnd(i + 5)) * 3} />)}</g>
      ))}
      {aboard}
      <g stroke={INK} strokeWidth={6}>
        <path d="M-860 -232H860Q850 -70 760 30H-740Q-836 -60 -860 -232Z" fill="url(#sHull)" /><path d="M-852 -176H852Q846 -140 836 -112H-834Q-846 -140 -852 -176Z" fill="#5fbbe6" /><path d="M-790 -46H794Q780 0 760 30H-740Q-770 0 -790 -46Z" fill="#23426e" />
        <rect x={-880} y={-252} width={1760} height={26} rx={12} fill="url(#sWood)" />
        {[...Array(6)].map((_, i) => num && (i === 2 || i === 3) ? null : <g key={i}><circle cx={-600 + i * 240} cy={-78} r={24} fill="#dff4fb" /><path d={`M${-612 + i * 240} -86q8 -10 20 -8`} stroke="#fff" strokeWidth={5} fill="none" /></g>)}
      </g>
      {num && numK > 0 && <g transform={`translate(0 -104) scale(${numK})`} data-num={num}><rect x={-168} y={-104} width={336} height={208} rx={46} fill="#fffdf4" stroke={INK} strokeWidth={7} /><rect x={-150} y={-86} width={300} height={172} rx={32} fill="#23426e" /><Txt x={0} y={52} s={150} c="#fff">{num}</Txt></g>}
      {onRail}
    </g>
  );
};
/** the small boat. x = its middle, y = the water line; eight hats in one row */
export const SmallBoat: React.FC<{t: number; x: number; y: number; s?: number; hats: Flavour[]; tip?: number; hop?: (i: number) => number; num?: string; numK?: number; lit?: number; cones?: (i: number) => number}> = ({t, x, y, s = 1, hats, tip = 0, hop = () => 0, num, numK = 0, cones}) => (
  <g transform={`translate(${x} ${y + sn(t, 2.8) * 5}) rotate(${sn(t, 3.7) * 0.8}) scale(${s})`} strokeLinejoin="round" data-boat="1">
    <g stroke={INK} strokeWidth={6}><path d="M-330 -130V-330M330 -130V-330" stroke={INK} strokeWidth={17} /><path d="M-330 -130V-330M330 -130V-330" stroke="#fff" strokeWidth={7} /><path d="M-380 -322Q0 -420 380 -322Q0 -356 -380 -322Z" fill="#ffd25c" /></g>
    {hats.map((f, i) => <g key={i}><Hat f={f} x={-294 + i * 84} y={-172 - hop(i) * 26 + sn(t, 2.2, rnd(i)) * 2} s={1.12} a={tip * 14 + sn(t, 2.7, rnd(i + 5)) * 3} />{cones && <Cone x={-294 + i * 84 + 36} y={-120} s={0.7 * cones(i)} f={f} a={8} />}</g>)}
    <g stroke={INK} strokeWidth={6}><path d="M-420 -146H420Q400 -20 320 34H-310Q-396 -14 -420 -146Z" fill="url(#sCoral)" /><path d="M-416 -110H416Q412 -84 404 -62H-402Q-411 -84 -416 -110Z" fill="#fff" /><rect x={-436} y={-162} width={872} height={22} rx={11} fill="url(#sWood)" /></g>
    {num && numK > 0 && <g transform={`translate(0 -52) scale(${numK})`} stroke="none" data-num={num}><circle r={66} fill="#fffdf4" stroke={INK} strokeWidth={6} /><Txt x={0} y={33} s={96} c="#d9472f">{num}</Txt></g>}
  </g>
);

/* ==== small things ==== */
/** a tray seen from the side, w wide; 0,0 = the middle of its top */
export const Tray: React.FC<{x: number; y: number; w?: number; a?: number; children?: any}> = ({x, y, w = 300, a = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeWidth={4.5} strokeLinejoin="round">
    {children}
    <path d={`M${-w / 2} -14H${w / 2}Q${w / 2 - 8} 14 ${w / 2 - 34} 16H${-w / 2 + 34}Q${-w / 2 + 8} 14 ${-w / 2} -14Z`} fill="url(#sSteel)" /><path d={`M${-w / 2 + 22} -4H${w / 2 - 60}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
  </g>
);
export const TrayTop: React.FC<{x: number; y: number; w: number; h: number; children?: any}> = ({x, y, w, h, children}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5}><rect x={-w / 2 + 7} y={-h / 2 + 12} width={w} height={h} rx={34} fill="#5a4a66" opacity={0.25} stroke="none" /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={34} fill="url(#sSteel)" /><rect x={-w / 2 + 15} y={-h / 2 + 15} width={w - 30} height={h - 30} rx={22} fill="#eef6fb" strokeWidth={3} />{children}</g>
);
export const Spoon: React.FC<{x: number; y: number; a?: number; s?: number; o?: number}> = ({x, y, a = 0, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o} stroke={INK} strokeWidth={4.5}><path d="M-6 -12L-4 80Q0 88 4 80L6 -12Z" fill="url(#sSteel)" /><ellipse cy={-36} rx={21} ry={30} fill="url(#sSteel)" /><ellipse cx={-2} cy={-38} rx={12} ry={20} fill="#eef6fb" strokeWidth={2.5} /></g>
);
/** a burst of small stars and drops when something pops */
export const Burst: React.FC<{t: number; a: number; x: number; y: number; r?: number; c?: string; n?: number; d?: number}> = ({t, a, x, y, r = 120, c = '#ffcf4a', n = 10, d = 0.45}) => {
  const p = (t - a) / d;
  return p <= 0 || p >= 1 ? null : <g stroke={c} strokeWidth={10 * (1 - p) + 1} strokeLinecap="round">{[...Array(n)].map((_, i) => { const g = (i / n) * Math.PI * 2 + 0.2, q = eo(p); return <path key={i} d={`M${n1(x + Math.cos(g) * r * q * 0.72)} ${n1(y + Math.sin(g) * r * q * 0.72)}L${n1(x + Math.cos(g) * r * q)} ${n1(y + Math.sin(g) * r * q)}`} />; })}</g>;
};
/** rings on the water */
export const Rings: React.FC<{t: number; a: number; x: number; y: number; r?: number; f?: number}> = ({t, a, x, y, r = 150, f = 0.5}) => (
  <g fill="none" stroke="#fff">{[0, 1, 2].map((i) => { const p = (t - a - i * 0.22) / 1.5; return p <= 0 || p >= 1 ? null : <ellipse key={i} cx={x} cy={y} rx={r * eo(p)} ry={r * f * eo(p)} strokeWidth={9 * (1 - p) + 1} opacity={1 - p} />; })}</g>
);
/** drops of melted ice cream thrown up from a point */
export const Drops: React.FC<{t: number; a: number; x: number; y: number; n?: number; v?: number; cs?: string[]; d?: number; r?: number; floor?: number}> = ({t, a, x, y, n = 18, v = 700, cs = ['#ffc53c', '#fff8ea', '#ff9fb2'], d = 1, r = 15, floor = 1e9}) => {
  const q = t - a;
  return q <= 0 || q > d ? null : <g stroke={INK} strokeWidth={3}>{[...Array(n)].map((_, i) => { const g = (-160 + 140 * rnd(i + 3)) * D, V = v * (0.4 + 0.6 * rnd(i * 3)), X = x + Math.cos(g) * V * q, Y = Math.min(floor, y + Math.sin(g) * V * q + 950 * q * q); return <circle key={i} cx={n1(X)} cy={n1(Y)} r={r * (0.5 + 0.7 * rnd(i * 7)) * cl((d - q) * 4)} fill={cs[i % cs.length]} />; })}</g>;
};
/** speed lines that rush past */
export const Rush: React.FC<{t: number; o: number; n?: number; dir?: number}> = ({t, o, n = 16, dir = 1}) => o <= 0 ? null : (
  <g fill="#fff" opacity={o * 0.75}>{[...Array(n)].map((_, i) => { const p = (t * (1.6 + rnd(i)) + rnd(i * 3)) % 1, w = 200 + 300 * rnd(i * 5); return <rect key={i} x={dir > 0 ? mix(1980, -600, p) : mix(-600, 1980, p)} y={90 + rnd(i * 7) * 860} width={w} height={5 + 5 * rnd(i * 9)} rx={4} />; })}</g>
);
export {ei, eo, eio, back, mix, cl, pr, rnd, sn};
