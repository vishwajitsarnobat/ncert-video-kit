// The cast, props and sets of this film. People and places are painted (pictures.json). Mr Honk, the three hats, the frog and
// all the props are drawn here, so that he looks the same in every scene and everything can act.
import React from 'react';
import {PaintedFace, type Head} from './faces';
import {Glow, Motes, Pic, back, blink, cl, ei, eio, eo, hOf, mix, pr, rnd, sc, sn, type Mood, type P, type View} from '@kit';
import {K, Txt, fit, widthOf} from './text';

export const LINE = '#33283a';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
/** up and down once between a and b */
export const bump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));
/** a spring that is hit at `a` and dies down: 0 before */
export const boing = (t: number, a: number, f = 5, d = 5) => (t < a ? 0 : Math.sin((t - a) * f * 6.283) * Math.exp(-(t - a) * d));
/** a parabola from A to B, h high */
export const arc = (p: number, A: P, B: P, h: number): P => [mix(A[0], B[0], p), mix(A[1], B[1], p) - 4 * h * p * (1 - p)];

/* ==== MEASURED on the painted pictures. Measure again if the sheets are ever bought again. ==== */
export const HEADS: Record<string, Head[]> = {
  riyacross: [{x: 300, y: 208, r: 95, nose: 47, lips: 78, turn: 28, skin: '#d8986a', build: 'child'}],
  riyathink: [{x: 189, y: 196, r: 104, nose: 43, lips: 66, tilt: -6, skin: '#d8986a', build: 'child'}],
  riyalaugh: [{x: 338, y: 216, r: 100, nose: 49, lips: 80, turn: 22, tilt: 5, skin: '#d8986a', build: 'child'}],
  zubinready: [{x: 352, y: 213, r: 106, nose: 48, lips: 80, skin: '#c98558', build: 'child'}],
  zubinspoon: [{x: 408, y: 290, r: 96, nose: 48, lips: 80, turn: -28, tilt: 3, skin: '#c98558', build: 'child'}],
  meenalready: [{x: 364, y: 199, r: 116, nose: 54, lips: 90, skin: '#cd8a5e', build: 'specs'}],
  meenallisten: [{x: 178, y: 197, r: 104, nose: 50, lips: 84, turn: 29, tilt: -8, skin: '#cd8a5e', build: 'specs'}],
  meenaltip: [{x: 282, y: 198, r: 106, nose: 50, lips: 84, turn: 28, tilt: -1, skin: '#cd8a5e', build: 'specs'}],
  officer: [{x: 322, y: 172, r: 84, nose: 48, lips: 78, skin: '#c98558', build: 'man'}],
  lift: [
    {x: 316, y: 172, r: 84, nose: 48, lips: 78, turn: 8, skin: '#cf8e61', build: 'man'},
    {x: 661, y: 232, r: 92, nose: 50, lips: 84, skin: '#d19266', build: 'grandfather'},
    {x: 984, y: 242, r: 84, nose: 46, lips: 76, turn: -14, tilt: 2, skin: '#cf8e61', build: 'woman'},
  ],
  team: [
    {x: 186, y: 196, r: 88, nose: 42, lips: 68, turn: 6, tilt: -4, skin: '#d08f62', build: 'child'},
    {x: 455, y: 216, r: 88, nose: 42, lips: 68, skin: '#d08f62', build: 'child'},
    {x: 733, y: 186, r: 92, nose: 42, lips: 68, skin: '#d08f62', build: 'child'},
    {x: 998, y: 208, r: 88, nose: 42, lips: 68, turn: -3, skin: '#d08f62', build: 'child'},
  ],
};
/** where a hat's brim sits on a head, in the picture's own pixels: [x, y, degrees, scale] */
export const CROWN: Record<string, [number, number, number, number]> = {
  zubinready: [352, 104, 0, 1.92], zubinspoon: [446, 176, 5, 1.92], meenalready: [364, 92, 0, 1.86], meenallisten: [176, 104, -9, 1.86], meenaltip: [276, 100, -4, 1.86], officer: [322, 100, 0, 1.6],
};
/* ---- the grandfather in the lift is an ordinary neighbour: a long buttoned cardigan, a woolly cap and round glasses, drawn in the picture's own
   pixels so that they lean, dip and stretch with him ---- */
const INK = '#4c2a14', WOOL = '#e2a22f', WOOL2 = '#bf7d1e', WOOL3 = '#f3c262', TEAL = '#2b8f92', TEAL2 = '#1d6a70', TEAL3 = '#5cb9b6';
const SLEEVES = ['M534 378C494 398 474 440 454 482C436 520 396 556 352 584L376 668C430 650 478 616 520 570Z', 'M788 378C828 398 850 440 870 482C888 520 926 556 970 584L944 668C892 650 844 616 802 570Z'];
const BODY = 'M598 346C572 360 540 366 516 384C510 450 508 520 500 590C494 660 490 780 486 906Q660 944 836 906C832 780 828 660 818 590C812 520 808 450 804 384C780 366 748 360 722 346C718 380 704 400 690 424C680 462 672 498 661 530C650 498 642 462 632 424C618 400 602 380 598 346Z';
const Cardigan: React.FC = () => (
  <g stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    {SLEEVES.map((d, i) => (
      <g key={i}>
        <path d={d} fill={WOOL} />
        <g transform={i ? 'translate(1322 0) scale(-1 1)' : undefined}>
          <path d="M384 660C436 640 480 608 515 566L516 520C478 570 430 606 374 632Z" fill={WOOL2} stroke="none" opacity={0.75} />
          <path d="M500 420C484 444 474 470 462 494" stroke={WOOL3} strokeWidth={9} fill="none" /><path d="M436 540Q452 542 464 556M470 508Q486 514 494 528" stroke={WOOL2} strokeWidth={5} fill="none" />
          {/* the ribbed cuff, turned back */}
          <path d="M385 563L350 582Q354 630 372 672L410 657Q392 612 385 563Z" fill={WOOL} /><path d="M362 582Q366 626 383 662M374 575Q378 620 396 658" stroke={WOOL2} strokeWidth={4} fill="none" />
        </g>
      </g>
    ))}
    <path d={BODY} fill={WOOL} />
    <g stroke="none"><path d="M513 420C510 500 506 560 502 600C496 680 493 790 490 902L540 911C536 780 540 640 528 560Z" fill={WOOL2} opacity={0.75} /><path d="M807 420C810 500 812 560 816 600C824 680 828 790 832 902L776 912C784 780 782 640 794 560Z" fill={WOOL2} opacity={0.75} /></g>
    {/* the knit: rows of small stitches */}
    <g stroke={WOOL2} strokeWidth={4} fill="none" opacity={0.7}>
      {[0, 1, 2, 3, 4, 5, 6].map((j) => [560, 600, 730, 770].map((x) => <path key={j + '-' + x} d={`M${x - 9 + (j % 2) * 12} ${450 + j * 52}l9 11l9 -11`} opacity={j < 2 && (x === 600 || x === 730) ? 0 : 1} />))}
    </g>
    {/* pockets */}
    {[540, 714].map((x) => <g key={x}><path d={`M${x} 726H${x + 72}V806Q${x + 36} 818 ${x} 806Z`} fill={WOOL} strokeWidth={5} /><path d={`M${x} 726H${x + 72}V746H${x}Z`} fill={TEAL} strokeWidth={5} /></g>)}
    {/* the ribbed hem with a teal stripe */}
    <path d="M487 868Q660 906 835 868L836 906Q660 944 486 906Z" fill={TEAL} /><g stroke={TEAL2} strokeWidth={4}>{Array.from({length: 14}, (_, i) => { const x = 510 + i * 23, b = 38 * (1 - ((x - 661) / 175) ** 2) * 0.5; return <path key={i} d={`M${x} ${877 + b}V${901 + b}`} />; })}</g>
    {/* the button band goes round the neck; four big buttons keep it closed */}
    <path d="M598 346C602 380 618 400 632 424C642 462 650 498 661 530C672 498 680 462 690 424C704 400 718 380 722 346L748 357C742 440 716 510 682 560V925Q661 927 640 925V560C606 510 580 440 574 357Z" fill={WOOL3} /><path d="M661 540V922" stroke={WOOL2} strokeWidth={4} />
    {[584, 658, 732, 806].map((y) => <g key={y}><circle cx={661} cy={y} r={14} fill={TEAL} strokeWidth={5} /><path d={`M656 ${y}h1M665 ${y}h1`} stroke="#eafaf6" strokeWidth={5} /></g>)}
  </g>
);
const WoolCap: React.FC = () => (
  <g stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <path d="M543 176C536 92 596 52 661 52C726 52 786 92 779 176Q661 100 543 176Z" fill={TEAL} />
    <path d="M722 66C772 88 786 126 779 170L742 160C750 120 742 90 722 66Z" fill={TEAL2} stroke="none" opacity={0.7} /><path d="M574 104Q590 76 622 68" stroke={TEAL3} strokeWidth={9} fill="none" />
    <path d="M548 132L570 108L592 124L615 98L638 114L661 92L684 114L707 98L730 124L752 108L774 132" stroke={WOOL} strokeWidth={13} fill="none" />
    <path d="M541 152Q661 84 781 152Q788 178 780 204Q661 132 542 204Q534 178 541 152Z" fill={WOOL} />
    <g stroke={WOOL2} strokeWidth={4}>{Array.from({length: 13}, (_, i) => { const x = 559 + i * 17, d = 34 * (1 - ((x - 661) / 120) ** 2); return <path key={i} d={`M${x} ${160 - d}V${193 - d * 1.05}`} />; })}</g>
    <path d="M661 12l11 7l13 -3l5 12l12 6l-4 13l5 12l-11 8l-4 12l-14 -1l-13 6l-11 -7l-14 1l-4 -12l-11 -8l5 -12l-4 -13l12 -6l5 -12l13 3Z" fill={WOOL} /><path d="M650 28l4 10M674 28l-4 10M642 48l10 2M680 48l-10 2M661 56v8" stroke={WOOL2} strokeWidth={4} />
  </g>
);
const RoundGlasses: React.FC = () => (
  <g fill="none" stroke={TEAL2} strokeWidth={8} strokeLinecap="round">
    {[616, 706].map((x) => <g key={x}><circle cx={x} cy={233} r={39} fill="#f4fdff" fillOpacity={0.16} /><path d={`M${x - 25} ${222}Q${x - 21} ${210} ${x - 10} ${206}`} stroke="#ffffff" strokeWidth={6} opacity={0.85} /></g>)}
    <path d="M654 228Q661 221 668 228M577 229L562 224M745 229L760 224" />
  </g>
);
const CHILD = 0.8;
export const SIZE: Record<string, number> = {riyacross: CHILD, riyathink: CHILD, riyalaugh: CHILD, zubinready: CHILD, zubinspoon: CHILD, meenalready: CHILD, meenallisten: CHILD, meenaltip: CHILD, officer: 1, lift: 1, team: 0.93};
const RULER = 1310; // the officer, in his own pixels
export type Act = {mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number};
/** x,y = between the feet; gh = how tall a grown-up would stand there, so everybody keeps their size. Nobody travels: they act with
 *  lean (degrees to the right, feet flat on the floor) and dip (0..1, the knees give). faces = one act for each head in the picture */
export const Kid: React.FC<Act & {t: number; id: string; x: number; y: number; gh: number; lean?: number; dip?: number; flip?: boolean; seed?: number; faces?: Act[]; hat?: HatId; hatUp?: number; hatR?: number; hatFace?: Act; shadow?: boolean; children?: any}> = ({
  t, id, x, y, gh, lean = 0, dip = 0, flip, seed = 0.5, faces, hat, hatUp = 0, hatR = 0, shadow = true, children, ...act}) => {
  const W = 1 / sc(id, 1), H = hOf(id, W), k = (gh / RULER) * SIZE[id], c = CROWN[id];
  return (
    <g>
      {shadow && <ellipse cx={x} cy={y - 6 * k} rx={W * k * (id === 'team' || id === 'lift' ? 0.5 : 0.36)} ry={26 * k} fill="#6b6a98" opacity={0.26} />}
      <g transform={`translate(${x} ${y}) skewX(${-lean}) scale(${(flip ? -1 : 1) * k * (1 + dip * 0.3)} ${k * (1 - dip) * (1 + sn(t, 2.8, seed) * 0.003)}) translate(${-W / 2} ${-H + 14})`}>
        <Pic id={id} x={0} y={0} w={W} />
        {id === 'lift' && <g><Cardigan /><WoolCap /></g>}
        {(HEADS[id] || []).map((h, i) => {
          const a = faces?.[i] || act, m = a.mood || 'calm';
          return <PaintedFace key={i} t={t} head={h} mood={m} was={a.was || m} p={pr(t, a.since || 0, (a.since || 0) + 0.22, eio)} lx={(a.lx || 0) * (flip ? -1 : 1)} ly={a.ly || 0} seed={seed + i * 0.37} />;
        })}
        {id === 'lift' && <RoundGlasses />}
        {hat && c && <g transform={`translate(${c[0]} ${c[1] - hatUp}) rotate(${c[2] + hatR}) scale(${id === 'zubinspoon' ? -c[3] : c[3]} ${c[3]})`}><Hat t={t} id={hat} sw={3.4} /></g>}
        {children}
      </g>
    </g>
  );
};
/** where a pixel of a person's picture lands on the screen: use it to put something exactly in a hand */
export const at = (id: string, x: number, y: number, gh: number, px: number, py: number, lean = 0, dip = 0, flip = false): P => {
  const W = 1 / sc(id, 1), k = (gh / RULER) * SIZE[id], up = (hOf(id, W) - 14 - py) * k * (1 - dip);
  return [x + (flip ? -1 : 1) * (px - W / 2) * k * (1 + dip * 0.3) + up * Math.tan((lean * Math.PI) / 180), y - up];
};

/* ---- colours ---- */
const R2: React.FC<{id: string; c: [string, string, string]}> = ({id, c}) => (
  <radialGradient id={id} cx=".36" cy=".24" r=".95"><stop offset="0" stopColor={c[0]} /><stop offset=".5" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></radialGradient>
);
const V2: React.FC<{id: string; c: string[]}> = ({id, c}) => (
  <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</linearGradient>
);
/** one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <R2 id="tGoose" c={['#ffffff', '#fbfaff', '#cfd3ec']} /><V2 id="tNeck" c={['#ffffff', '#f3f3fd']} /><R2 id="tBeak" c={['#ffc861', '#f99a2b', '#e0701a']} />
    <R2 id="tYel" c={['#fff3a3', '#ffd02e', '#eda31a']} /><R2 id="tBlu" c={['#8fc6ff', '#2f7fe0', '#1c56ad']} /><R2 id="tPur" c={['#d9aef8', '#9a56d6', '#6a30a6']} />
    <R2 id="tFrog" c={['#d6f58e', '#8fd04a', '#4f9c35']} /><V2 id="tWood" c={['#e2a463', '#c07c40', '#9c5f2c']} /><V2 id="tBrass" c={['#fff0b0', '#eab84a', '#a86c1c']} />
    <V2 id="tSteel" c={['#ffffff', '#d3e2ec', '#8fa7ba']} /><V2 id="tCream" c={['#ffffff', '#fff5e6', '#f1dcc4']} /><V2 id="tSponge" c={['#f8d79b', '#e6b56d']} /><V2 id="tCoral" c={['#ff9f8a', '#f2705c', '#c9493b']} />
    <V2 id="tPlate" c={['#ffffff', '#cfe0ee']} /><V2 id="tRoad" c={['#a9acbf', '#8c90a8']} /><R2 id="tCar" c={['#ffb3a1', '#f2654f', '#b93b2e']} /><V2 id="tGlass" c={['#e9fbff', '#a9dcf0']} />
  </defs>
);

/* ---- places ---- */
const pin = (v: View) => {
  const z = Math.max(1.02, v.z);
  return {z, cx: 960 + cl(v.cx - 960, -(1050 - 960 / z), 1050 - 960 / z), cy: 540 + cl(v.cy - 540, -(588 - 540 / z), 588 - 540 / z)};
};
/** a painted place with the action pinned to it, so feet and floors never slide apart. blur = the soft copy, for close-ups */
export const Set: React.FC<{id: string; v: View; blur?: number; children?: any; tint?: string; to?: number}> = ({id, v, blur = 0, children, tint, to = 0}) => {
  const f = pin(v);
  return (
    <g transform={`translate(960 540) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>
      <g style={id === 'hall' ? {filter: 'saturate(1.5) brightness(1.04)'} : undefined}>
        {blur < 1 && <Pic id={id} x={-96} y={-54} w={2112} />}
        {blur > 0 && <Pic id={id + '_blur'} x={-96} y={-54} w={2112} op={blur} />}
      </g>
      {tint && <rect x={-96} y={-54} width={2112} height={1188} fill={tint} opacity={to} />}
      {children}
    </g>
  );
};
/** where a point of a <Set> is on the screen */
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
export const Air: React.FC<{t: number; n?: number}> = ({t, n = 24}) => <Motes t={t} n={n} c="#fff6d6" o={0.65} r={3.4} />;
/** the painted fountain once more, cut out, so that somebody can run behind it */
export const FountainFront: React.FC<{hall?: string}> = ({hall = 'hall'}) => (
  <g>
    <clipPath id="fount">
      <path d="M715 858A243 27 0 0 1 1201 858L1198 880L1207 915A249 35 0 0 1 711 915L719 880ZM878 776A81 9 0 0 1 1040 776Q1030 800 985 808L980 835L993 858H924L938 835L933 808Q888 800 878 776ZM946 766A12 11 0 0 1 970 766V776H946Z" />
    </clipPath>
    <g clipPath="url(#fount)"><Pic id={hall} x={-96} y={-54} w={2112} /></g>
  </g>
);
/** living water on the painted fountain. big = 0..1, a surge */
export const Water: React.FC<{t: number; big?: number}> = ({t, big = 0}) => (
  <g>
    {[...Array(26)].map((_, i) => {
      const p = (t * 0.85 + rnd(i * 3.7)) % 1, d = (rnd(i * 5.1) - 0.5) * 2, h = 78 + 130 * big;
      return <ellipse key={i} cx={958 + d * (30 + 60 * big) * p * 1.6} cy={756 - 4 * h * p * (1 - p) * (0.7 + 0.3 * rnd(i)) + p * p * 20} rx={3.2} ry={5} fill="#fdffff" stroke="#8fd0ee" strokeWidth={1} opacity={0.95 * Math.sin(p * 3.14)} />;
    })}
    {[0, 1, 2].map((i) => {
      const p = (t * 0.4 + i / 3) % 1;
      return <ellipse key={i} cx={958} cy={858} rx={60 + 130 * p} ry={5 + 10 * p} fill="none" stroke="#e8fbff" strokeWidth={2.4} opacity={(1 - p) * 0.8} />;
    })}
  </g>
);
/** the island in the painted kitchen, once more, in front of whoever stands behind it */
export const Island: React.FC = () => (
  <g>
    <clipPath id="isl"><path d="M-96 853H1424L1590 955V992H1550V1140H-96Z" /></clipPath>
    <g clipPath="url(#isl)"><Pic id="kitchen" x={-96} y={-54} w={2112} /></g>
  </g>
);
/** the painted table, once more, in front of whoever stands behind it */
export const TableFront: React.FC = () => (
  <g>
    <clipPath id="tab"><path d="M507 765H1434L1531 797L1559 936L1539 974L1505 941L1497 1034H1470L1466 941H1437V983H1415V941H525V983H503V941H468V1035H443V941H432L402 973L380 940L409 797Z" /></clipPath>
    <g clipPath="url(#tab)"><Pic id="roof" x={-96} y={-54} w={2112} /></g>
  </g>
);
/** the painted tower gliding down past a lift that goes up: `y` = how far, in pixels */
export const Climb: React.FC<{y: number; soft?: number}> = ({y, soft = 0}) => {
  const A = 286, H = 556, off = ((y % H) + H) % H;
  return (
    <g>
      {[-1, 0, 1, 2].map((i) => (
        <g key={i} transform={`translate(0 ${-54 + i * H + off - A})`}>
          <clipPath id={`cl${i}`}><rect x={-96} y={A - 1} width={2112} height={H + 2} /></clipPath>
          <g clipPath={`url(#cl${i})`}>
            {soft < 1 && <Pic id="tower" x={-96} y={-54} w={2112} />}
            {soft > 0 && <Pic id="tower_blur" x={-96} y={-54} w={2112} op={soft} />}
          </g>
        </g>
      ))}
    </g>
  );
};

/* ---- the three hats ---- brim at 0,0; about 156 wide */
export type HatId = 'yellow' | 'blue' | 'purple';
export type HMood = 'calm' | 'proud' | 'shock' | 'joy' | 'worry';
export const HATH: Record<HatId, number> = {blue: 62, yellow: 82, purple: 64};
const Eyes: React.FC<{t: number; x?: number; y: number; r: number; gap: number; lx?: number; ly?: number; mood?: HMood; seed?: number}> = ({t, x = 0, y, r, gap, lx = 0, ly = 0, mood = 'calm', seed = 0}) => {
  const id = React.useId().replace(/\W/g, ''), joy = mood === 'joy', b = mood === 'shock' ? 0 : blink(t, seed), lid = Math.max(b, mood === 'proud' ? 0.42 : 0), R = mood === 'shock' ? r * 1.2 : r;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinecap="round">
      {[-1, 1].map((d) => joy || b > 0.85 ? <path key={d} d={`M${d * gap - r * 0.8} ${joy ? r * 0.35 : 0}q${r * 0.8} ${joy ? -r * 1.3 : r * 0.5} ${r * 1.6} 0`} fill="none" stroke={LINE} strokeWidth={r * 0.34} /> : (
        <g key={d} transform={`translate(${d * gap} 0)`}>
          <clipPath id={id + (d > 0 ? 'r' : 'l')}><ellipse rx={R} ry={R * 1.12} /></clipPath>
          <ellipse rx={R} ry={R * 1.12} fill="#fffdf6" />
          <g clipPath={`url(#${id + (d > 0 ? 'r' : 'l')})`}>
            <circle cx={lx * R * 0.45} cy={ly * R * 0.45} r={R * (mood === 'shock' ? 0.36 : 0.54)} fill="#2a1f3c" stroke="none" /><circle stroke="none" cx={lx * R * 0.45 + R * 0.2} cy={ly * R * 0.45 - R * 0.22} r={R * 0.17} fill="#fff" />
            {lid > 0 && <rect x={-R * 1.2} y={-R * 1.3} width={R * 2.4} height={R * 2.4 * lid} fill={LINE} opacity={0.32} />}
          </g>
          <ellipse rx={R} ry={R * 1.12} fill="none" stroke={LINE} strokeWidth={R * 0.17} />
        </g>
      ))}
      {mood === 'worry' && [-1, 1].map((d) => <path key={d} d={`M${d * (gap - r)} ${-r * 1.9}L${d * (gap + r)} ${-r * 1.45}`} stroke={LINE} strokeWidth={r * 0.3} />)}
    </g>
  );
};
export const Hat: React.FC<{t: number; id: HatId; face?: HMood; lx?: number; ly?: number; w?: number; sw?: number; glow?: number; talk?: number}> = ({t, id, face, lx = 0, ly = 0, w = 1, sw = 5, glow = 0, talk = 0}) => {
  const mouth = (y: number) => face && (talk > 0.05 || face === 'shock' ? <ellipse cy={y + 2} rx={7} ry={3 + 7 * (face === 'shock' ? 1 : talk)} fill="#5c1d3a" stroke={LINE} strokeWidth={2.4} /> : <path d={face === 'worry' ? `M-9 ${y + 4}Q0 ${y - 4} 9 ${y + 4}` : `M-10 ${y}Q0 ${y + (face === 'joy' ? 13 : 8)} 10 ${y}`} fill="none" stroke={LINE} strokeWidth={4} strokeLinecap="round" />);
  const W = 78 * w, B = 47 * w, T = 53 * w;
  return (
    <g data-hat={id} strokeLinejoin="round" strokeLinecap="round" stroke={LINE} strokeWidth={sw}>
      {glow > 0 && <g stroke="none"><Glow x={0} y={-44} r={170} c={id === 'yellow' ? '#fff1a0' : id === 'blue' ? '#a9d8ff' : '#e6c1ff'} o={glow} /></g>}
      {id === 'yellow' && (
        <g>
          <ellipse rx={W} ry={14} fill="#e09a17" />
          <path d={`M${-B} -5Q${-B - 1} -50 ${-T} -88Q0 -104 ${T} -88Q${B + 1} -50 ${B} -5Q0 10 ${-B} -5Z`} fill="url(#tYel)" />
          <path d={`M${-T} -88Q0 -76 ${T} -88Q0 -104 ${-T} -88Z`} fill="#fff0a0" strokeWidth={sw * 0.7} />
          <path d={`M${-B} -5L${-B - 1} -27Q0 -14 ${B + 1} -27L${B} -5Q0 10 ${-B} -5Z`} fill="#f2705c" strokeWidth={sw * 0.8} />
          <path d={`M${B - 4} -22Q${B + 34} -60 ${B + 22} -118Q${B - 6} -84 ${B - 8} -24Z`} fill="#ffffff" strokeWidth={sw * 0.75} /><path d={`M${B - 4} -20Q${B + 12} -66 ${B + 19} -106`} fill="none" stroke="#a9b3d2" strokeWidth={sw * 0.5} />
          <path d={`M${-T + 13} -76Q${-B + 8} -56 ${-B + 10} -38`} fill="none" stroke="#fffbe0" strokeWidth={6} opacity={0.85} />
        </g>
      )}
      {id === 'blue' && (
        <g>
          <path d="M-58 -20Q-92 -62 -44 -76Q0 -90 44 -76Q92 -62 58 -20Z" fill="url(#tBlu)" />
          <path d="M-66 -56Q0 -34 66 -56" fill="none" stroke="#174a94" strokeWidth={sw * 0.6} opacity={0.7} />
          <path d="M-59 -4L-58 -24Q0 -12 58 -24L59 -4Q0 12 -59 -4Z" fill="#17407f" />
          <path d="M-52 -3Q0 9 60 -5Q82 2 84 12Q40 24 -8 14Q-46 8 -52 -3Z" fill="#132a55" /><path d="M10 10Q48 12 70 6" fill="none" stroke="#7fa8e4" strokeWidth={sw * 0.7} opacity={0.8} />
          <circle cy={-13} r={8} fill="url(#tBrass)" strokeWidth={sw * 0.6} />
          <path d="M-60 -58Q-46 -70 -26 -73" fill="none" stroke="#d8ecff" strokeWidth={6} opacity={0.85} />
        </g>
      )}
      {id === 'purple' && (
        <g>
          <ellipse rx={76} ry={13} fill="#5a2791" />
          <path d="M-52 -8Q-94 -40 -58 -64Q-34 -84 0 -78Q34 -84 58 -64Q94 -40 52 -8Q0 8 -52 -8Z" fill="url(#tPur)" />
          <path d="M-32 -18Q-46 -44 -32 -66M0 -14V-62M32 -18Q46 -44 32 -66" fill="none" stroke="#5a2791" strokeWidth={sw * 0.6} opacity={face ? 0 : 0.55} />
          <path d="M-53 -6L-55 -19Q0 -4 55 -19L53 -6Q0 10 -53 -6Z" fill="url(#tBrass)" strokeWidth={sw * 0.8} />
          <circle cy={-79} r={7} fill="url(#tBrass)" strokeWidth={sw * 0.6} />
          <path d={`M0 -79Q50 -92 72 -56L${76 + sn(t, 1.9) * 4} -28`} fill="none" stroke={LINE} strokeWidth={sw * 1.5} /><path d={`M0 -79Q50 -92 72 -56L${76 + sn(t, 1.9) * 4} -28`} fill="none" stroke="#f4c84f" strokeWidth={sw * 0.8} />
          <path d={`M${70 + sn(t, 1.9) * 4} -30L${64 + sn(t, 1.9) * 7} 2H${90 + sn(t, 1.9) * 7}L${82 + sn(t, 1.9) * 4} -30Z`} fill="url(#tBrass)" strokeWidth={sw * 0.7} />
          <path d="M-62 -42Q-56 -60 -36 -68" fill="none" stroke="#f3defF" strokeWidth={6} opacity={0.8} />
        </g>
      )}
      {face && <g><Eyes t={t} y={id === 'yellow' ? -62 : id === 'blue' ? -56 : -52} r={13} gap={17} lx={lx} ly={ly} mood={face} seed={id.length * 0.31} />{mouth(id === 'yellow' ? -38 : id === 'blue' ? -34 : -29)}</g>}
    </g>
  );
};
/** a hat standing on the ground as an actor: x,y = under the brim. sq = squash */
export const HatGuy: React.FC<{t: number; id: HatId; x: number; y: number; s?: number; r?: number; sq?: number; face?: HMood; lx?: number; ly?: number; glow?: number; up?: number; talk?: number; shadow?: boolean}> = ({t, id, x, y, s = 1, r = 0, sq = 0, up = 0, shadow = true, face = 'calm', ...q}) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y})`}>
      {shadow && <ellipse cy={6 * s} rx={Math.max(8, 78 * s - up * 0.12)} ry={11 * s} fill="#5a5a8c" opacity={0.28} />}
      <g transform={`translate(0 ${-up}) rotate(${r}) scale(${s * (1 + sq * 0.6)} ${s * (1 - sq + sn(t, 1.7, id.length * 0.2) * 0.012)})`}><Hat t={t} id={id} face={face} {...q} /></g>
    </g>
  );
/** a white glove on a thin arm, for a hat that has to hold something */
export const Glove: React.FC<{from: P; to: P; bend?: number; s?: number; children?: any; r?: number}> = ({from, to, bend = 30, s = 1, children, r = 0}) => (
  <g strokeLinecap="round">
    <path d={`M${from[0]} ${from[1]}Q${(from[0] + to[0]) / 2} ${(from[1] + to[1]) / 2 + bend} ${to[0]} ${to[1]}`} fill="none" stroke={LINE} strokeWidth={9 * s} />
    <g transform={`translate(${to[0]} ${to[1]}) rotate(${r}) scale(${s})`}>
      {children}
      <path d="M-15 -8Q-16 -20 -4 -19Q10 -22 15 -10Q21 6 10 14Q-4 20 -13 11Q-24 6 -15 -8Z" fill="#fffdf8" stroke={LINE} strokeWidth={4} /><path d="M14 -6Q4 -4 0 -7M15 2Q6 4 1 1" fill="none" stroke={LINE} strokeWidth={3} />
    </g>
  </g>
);

/* ---- Mr Honk ---- */
export type GMood = 'proud' | 'calm' | 'stern' | 'shock' | 'sly' | 'sad' | 'joy' | 'dizzy' | 'strain';
export type On = {id: HatId; dx?: number; dy?: number; r?: number; glow?: number};
const LID: Record<GMood, [number, number, number]> = {proud: [0.5, 0, 0.1], calm: [0.16, 0, 0], stern: [0.36, -15, 0.12], shock: [0, 0, 0], sly: [0.46, -5, 0.22], sad: [0.26, 17, 0], joy: [1, 0, 0], dizzy: [0, 0, 0], strain: [0.3, -12, 0.3]};
/** his head, 0,0 = its middle. turn 1 = looks along the beak, 0 = looks straight at us */
export const GHead: React.FC<{t: number; mood?: GMood; turn?: number; lx?: number; ly?: number; talk?: number; full?: number; cream?: number; crumbs?: number; hats?: On[]; lean?: number; seed?: number; shut?: number; tongue?: P; hatS?: number; bald?: boolean}> = ({t, mood = 'proud', turn = 1, lx = 0.3, ly = 0, talk = 0, full = 0, cream = 0, crumbs = 0, hats = [], lean = 0, seed = 0.2, shut = 0, tongue, hatS = 0.74, bald}) => {
  const uid = React.useId().replace(/\W/g, ''), a = Math.abs(turn) >= 0.5 ? 1 : 0, f = 1 - a, [L0, tilt, low] = LID[mood], lid = Math.max(L0, shut, mood === 'shock' || mood === 'dizzy' ? 0 : blink(t, seed)), o = talk;
  const tip: P = [96 * a, 9 * a + 40 * f], ltip: P = [84 * a, (17 + o * 40) * a + (42 + o * 34) * f];
  let hy = -36;
  return (
    <g transform={turn < 0 ? 'scale(-1 1)' : undefined} strokeLinejoin="round" strokeLinecap="round">
      <ellipse rx={45 + full * 4} ry={43} fill="url(#tGoose)" stroke={LINE} strokeWidth={6} />
      {full > 0 && [-1, 1].map((d) => (d < 0 && a > 0.6 ? null : <circle key={d} cx={d * 36 * f + 14 * a} cy={20} r={27 * full} fill="#ffffff" stroke={LINE} strokeWidth={5} />))}
      {full > 0 && <ellipse cx={10 * a} cy={8} rx={30} ry={22} fill="#ffffff" />}
      <ellipse cx={-8 * a - 24 * f} cy={18} rx={11} ry={7} fill="#ffb3b0" opacity={0.7} />{f > 0.4 && <ellipse cx={26} cy={18} rx={11} ry={7} fill="#ffb3b0" opacity={0.7} />}
      {/* the beak: inside, lower half, upper half */}
      {o > 0.03 && <path d={`M${28 * a - 20 * f} 12Q${40 * a - 26 * f} ${30 + o * 20} ${ltip[0]} ${ltip[1]}L${tip[0]} ${tip[1]}Z M${28 * a + 20 * f} 12Q${40 * a + 26 * f} ${30 + o * 20} ${ltip[0]} ${ltip[1]}L${tip[0]} ${tip[1]}Z`} fill="#7c2230" stroke={LINE} strokeWidth={4} />}
      {o > 0.35 && <ellipse cx={52 * a} cy={(20 + o * 18) * a + (34 + o * 14) * f} rx={16} ry={7 * o} fill="#f07a86" />}
      <path d={`M${26 * a - 20 * f} ${14}Q${46 * a - 22 * f} ${26 + o * 34} ${ltip[0]} ${ltip[1]}Q${50 * a + 22 * f} ${36 + o * 40} ${22 * a + 20 * f} ${26 * a + 14 * f}Q${20 * a} ${26 * a + 24 * f + o * 26 * f} ${26 * a - 20 * f} ${14}Z`} fill="#ee8420" stroke={LINE} strokeWidth={5} />
      <path d={`M${28 * a - 27 * f} ${-10 * a}Q${64 * a - 24 * f} ${-14 * a + 26 * f} ${tip[0]} ${tip[1]}Q${60 * a + 24 * f} ${22 * a + 26 * f} ${28 * a + 27 * f} ${19 * a}Q${20 * a} ${5 * a - 20 * f} ${28 * a - 27 * f} ${-10 * a}Z`} fill="url(#tBeak)" stroke={LINE} strokeWidth={5.5} />
      {f > 0.5 ? [-1, 1].map((d) => <ellipse key={d} cx={d * 7} cy={6} rx={3} ry={2} fill={LINE} />) : <ellipse cx={48} cy={0} rx={4.5} ry={2.6} fill={LINE} />}
      {(mood === 'sly' || mood === 'proud') && a > 0.5 && o < 0.05 && <path d="M30 18Q44 26 52 21" fill="none" stroke={LINE} strokeWidth={3.5} />}
      {/* cream on the beak */}
      {cream > 0 && <g transform={`translate(${mix(4, 72, a)} ${mix(20, -1, a)}) scale(${cream})`}><path d="M-15 4Q-22 -8 -9 -11Q-6 -24 5 -18Q18 -18 15 -6Q24 4 11 9Q0 15 -15 4Z" fill="#ffffff" stroke={LINE} strokeWidth={3.4 / Math.max(0.6, cream)} /><path d="M-6 -6Q0 -12 7 -9" fill="none" stroke="#ffc6d4" strokeWidth={4} /></g>}
      {tongue && <path d={`M${40 * a} ${26 + o * 16}Q${60 * a + 20} ${40 + o * 16} ${tongue[0]} ${tongue[1]}`} fill="none" stroke={LINE} strokeWidth={20} />}
      {tongue && <path d={`M${40 * a} ${26 + o * 16}Q${60 * a + 20} ${40 + o * 16} ${tongue[0]} ${tongue[1]}`} fill="none" stroke="#f07a86" strokeWidth={12} />}
      {/* eyes */}
      {[-1, 1].map((d) => {
        const ex = 17 * a + d * 18.5, ey = -19, sh = mood === 'shock', R = sh ? 20 : 17, RY = sh ? 25 : 20.5;
        return (
          <g key={d} transform={`translate(${ex} ${ey})`}>
            {mood === 'joy' || (lid > 0.93 && mood !== 'dizzy') ? (
              <g><ellipse rx={R} ry={RY * 0.9} fill="#fbfaff" /><path d={`M-13 ${mood === 'joy' ? 5 : 2}Q0 ${mood === 'joy' ? -16 : 11} 13 ${mood === 'joy' ? 5 : 2}`} fill="none" stroke={LINE} strokeWidth={5.5} /></g>
            ) : (
              <g>
                <clipPath id={`${uid}${d > 0 ? 'r' : 'l'}`}><ellipse rx={R} ry={RY} /></clipPath>
                <ellipse rx={R} ry={RY} fill="#ffffff" />
                <g clipPath={`url(#${uid}${d > 0 ? 'r' : 'l'})`}>
                  {mood === 'dizzy' ? <path d="M0 0Q5 -5 7 1Q7 9 -1 9Q-11 7 -10 -3Q-7 -14 5 -13Q16 -9 15 5" transform={`rotate(${t * 420 * d})`} fill="none" stroke={LINE} strokeWidth={3.6} /> : (
                    <g stroke="none"><circle cx={lx * 8} cy={ly * 9} r={sh ? 6 : 9.5} fill="#221a35" /><circle cx={lx * 8 + 3} cy={ly * 9 - 3.5} r={sh ? 2 : 3} fill="#fff" /></g>)}
                  <g transform={`rotate(${tilt * d})`}><rect x={-40} y={-RY - 40} width={80} height={40 + RY * 2 * lid} fill="#dcdcf3" stroke={LINE} strokeWidth={4} /></g>
                  {low > 0 && <rect x={-40} y={RY - RY * 2 * low} width={80} height={40} fill="#eeeefb" stroke={LINE} strokeWidth={3} />}
                </g>
                <ellipse rx={R} ry={RY} fill="none" stroke={LINE} strokeWidth={4.6} />
              </g>
            )}
          </g>
        );
      })}
      {crumbs > 0 && [[62, 26], [44, 34], [74, 18], [30, 36]].map(([x, y], i) => <circle key={i} cx={x * a + (x - 50) * f} cy={y} r={3.6} fill="#e6b56d" stroke={LINE} strokeWidth={1.6} opacity={crumbs} />)}
      {/* a tuft, or the hats */}
      {hats.length === 0 && !bald && <path d="M-10 -38Q-22 -62 -34 -62M-4 -41Q-6 -68 -14 -74M4 -41Q10 -62 4 -70" fill="none" stroke={LINE} strokeWidth={6} />}
      {hats.map((h, i) => {
        const y = hy;
        hy -= HATH[h.id] * hatS;
        return <g key={h.id} transform={`translate(${(h.dx || 0) + lean * i * i * 3} ${y + (h.dy || 0)}) rotate(${(h.r || 0) + lean * i * 1.4}) scale(${hatS})`}><Hat t={t + i} id={h.id} glow={h.glow} /></g>;
      })}
    </g>
  );
};
type GooseP = {t: number; x: number; y: number; s?: number; flip?: boolean; head?: P; tilt?: number; go?: number; pace?: number; a?: number; up?: number; sq?: number; w1?: P; w2?: P; sit?: boolean; bow?: boolean; apron?: boolean; flour?: number; stone?: number; shadow?: boolean; legs?: number; path?: string; under?: any; held?: any; breathe?: number} & Omit<React.ComponentProps<typeof GHead>, 't'>;
const ROOT: P = [74, -168];
/** where his head is when he stands and thinks well of himself */
export const HEAD: P = [98, -330];
export const Goose: React.FC<GooseP> = ({t, x, y, s = 1, flip, head = HEAD, tilt = 0, go = 0, pace = 2.6, a = 0, up = 0, sq = 0, w1, w2, sit, bow = true, apron, flour = 0, stone = 0, shadow = true, legs = 1, path, under, held, breathe = 1, ...h}) => {
  const ph = t * pace * Math.PI * 2, bob = Math.abs(Math.sin(ph)) * 13 * go, br = sn(t, 2.6) * 3 * breathe * (1 - stone), [hx, hy] = [head[0], head[1] - bob * 0.5 + br],
    d = Math.hypot(hx - ROOT[0], hy - ROOT[1]), k = d / 164, nw = 47 * cl(Math.sqrt(1 / Math.max(0.2, k)), 0.72, 1.28),
    neck = path || `M${ROOT[0] - 16} ${ROOT[1] + 46}C${ROOT[0] + 26 * Math.min(1, k)} ${ROOT[1] - 8 - 26 * k} ${mix(ROOT[0], hx, 0.75) + 12 * Math.min(1, k)} ${mix(ROOT[1], hy, 0.5)} ${hx - 4} ${hy + 14}`;
  const body = 'M-134 -186Q-100 -152 -70 -178Q-22 -216 48 -204Q124 -186 122 -116Q116 -42 26 -36Q-74 -30 -108 -88Q-128 -124 -134 -186Z';
  const arm = (S: P, H: P) => {
    const an = (Math.atan2(H[1] - S[1], H[0] - S[0]) * 180) / Math.PI, p = `M${S[0]} ${S[1]}Q${(S[0] + H[0]) / 2} ${(S[1] + H[1]) / 2 + 24} ${H[0]} ${H[1]}`;
    return (
      <g>
        <g transform={`translate(${H[0]} ${H[1]}) rotate(${an})`}>{[-34, 34, 0].map((q) => <path key={q} d="M-8 -11Q36 -17 46 0Q36 17 -8 11Z" transform={`rotate(${q})`} fill="#fbfaff" stroke={LINE} strokeWidth={5} />)}</g>
        <path d={p} fill="none" stroke={LINE} strokeWidth={46} /><path d={p} fill="none" stroke="#f6f5ff" strokeWidth={35} /><path d={p} fill="none" stroke="#cfd3ec" strokeWidth={6} transform="translate(2 13)" opacity={0.8} />
        <g transform={`translate(${H[0]} ${H[1]}) rotate(${an})`}><circle cx={3} r={16} fill="#f6f5ff" /></g>
        <circle cx={S[0]} cy={S[1]} r={25} fill="#fbfaff" />
      </g>
    );
  };
  const st: any = flour > 0 || stone > 0 ? {filter: `grayscale(${stone}) contrast(${1 - flour * 0.42}) brightness(${1 + flour * 0.5 - stone * 0.1}) saturate(${1 - flour * 0.5})`} : undefined;
  return (
    <g transform={`translate(${x} ${y})`}>
      {shadow && <ellipse cy={2} rx={Math.max(12, (104 - up * 0.1) * s)} ry={14 * s} fill="#5a5a8c" opacity={0.28} />}
      <g transform={`translate(0 ${-up}) rotate(${a}) scale(${(flip ? -s : s) * (1 + sq * 0.5)} ${s * (1 - sq)})`} strokeLinejoin="round" strokeLinecap="round" style={st}>
        {under}
        {!sit && [-1, 1].map((q) => {
          const p = ph + (q > 0 ? Math.PI : 0), fx = q * 26 + 8 + Math.sin(p) * 46 * go, fy = -Math.max(0, Math.cos(p)) * 34 * go;
          return (
            <g key={q} opacity={legs}>
              <path d={`M${q * 24 + 6} ${-52 - bob}Q${(q * 24 + fx) / 2 + 12 * go} ${-24 - bob * 0.4} ${fx} ${fy - 8}`} fill="none" stroke={LINE} strokeWidth={19} /><path d={`M${q * 24 + 6} ${-52 - bob}Q${(q * 24 + fx) / 2 + 12 * go} ${-24 - bob * 0.4} ${fx} ${fy - 8}`} fill="none" stroke="#f3912b" strokeWidth={10} />
              <path d={`M${fx - 12} ${fy - 12}Q${fx + 4} ${fy - 20} ${fx + 42} ${fy - 4}Q${fx + 34} ${fy + 3} ${fx + 24} ${fy - 1}Q${fx + 14} ${fy + 6} ${fx + 4} ${fy}Q${fx - 10} ${fy + 4} ${fx - 12} ${fy - 12}Z`} fill="#f99a2b" stroke={LINE} strokeWidth={5} />
            </g>
          );
        })}
        <g transform={`translate(0 ${-bob})`}>
          {w2 && arm([70, -146], w2)}
          <path d="M-118 -150Q-150 -196 -166 -188Q-160 -160 -122 -128ZM-122 -132Q-164 -156 -178 -138Q-164 -116 -118 -110Z" fill="#ffffff" stroke={LINE} strokeWidth={6} />
          <path d={body} fill={LINE} stroke={LINE} strokeWidth={12} /><path d={neck} fill="none" stroke={LINE} strokeWidth={nw + 12} />
          <path d={body} fill="url(#tGoose)" />
          <path d={neck} fill="none" stroke="#fbfaff" strokeWidth={nw} /><path d={neck} fill="none" stroke="#d5d8f0" strokeWidth={nw * 0.2} transform={`translate(${-nw * 0.32} 2)`} opacity={0.9} />
          <path d="M-96 -92Q-50 -44 30 -46Q86 -52 108 -92" fill="none" stroke="#b9bfe2" strokeWidth={9} opacity={0.55} />
          {apron && <g><path d="M18 -176Q70 -186 104 -150Q128 -100 100 -58Q50 -34 2 -48Q-10 -120 18 -176Z" fill="#4fbfc6" stroke={LINE} strokeWidth={5} /><path d="M36 -104Q62 -96 92 -106Q92 -72 66 -70Q38 -74 36 -104Z" fill="#ffd6c9" stroke={LINE} strokeWidth={4} /><path d="M18 -176Q-60 -140 -112 -108" fill="none" stroke="#f2705c" strokeWidth={8} /></g>}
          {bow && !apron && <g transform={`translate(${ROOT[0] + 10} ${ROOT[1] + 12}) rotate(8)`}><path d="M0 0L-34 -19Q-40 0 -34 19ZM0 0L34 -19Q40 0 34 19Z" fill="url(#tCoral)" stroke={LINE} strokeWidth={5} /><circle r={9} fill="#ffb09f" stroke={LINE} strokeWidth={4} /></g>}
          {w1 ? <g>{held}{arm([0, -140], w1)}</g> : <path d="M-74 -160Q-14 -190 34 -146Q30 -92 -34 -84Q-88 -78 -132 -112Q-112 -118 -108 -126Q-122 -128 -128 -138Q-92 -136 -74 -160Z" fill="#ffffff" stroke={LINE} strokeWidth={5.5} />}
          {!w1 && <path d="M-70 -122Q-26 -116 8 -138M-84 -104Q-40 -98 0 -112" fill="none" stroke="#b9bfe2" strokeWidth={5} />}
        </g>
        <g transform={`translate(${hx} ${hy}) rotate(${tilt})`}><GHead t={t} {...h} /></g>
      </g>
    </g>
  );
};
/** the three hats on his head; `on` = which one is at work and glows */
export const three = (on?: HatId, glow = 1, more: Partial<Record<HatId, Partial<On>>> = {}): On[] => (['blue', 'yellow', 'purple'] as HatId[]).map((id) => ({id, glow: id === on ? glow : 0, ...more[id]}));

/* ---- the frog, who saw everything ---- */
export const Frog: React.FC<{t: number; x: number; y: number; s?: number; mood?: HMood; lx?: number; ly?: number; up?: number; sq?: number; wet?: number; flip?: boolean; no?: number; party?: boolean; r?: number; shut?: boolean}> = ({t, x, y, s = 1, mood = 'calm', lx = 0, ly = 0, up = 0, sq = 0, wet = 0, flip, no = 0, party, r = 0, shut}) => {
  const j = cl(up / 60), hx = Math.sin(t * 22) * 7 * no;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cy={2} rx={46 * s} ry={8 * s} fill="#5a5a8c" opacity={0.26} />
      {wet > 0 && <path d={`M${-70 * s} 2Q${-40 * s} ${-9 * s} 0 ${-5 * s}Q${50 * s} ${-9 * s} ${74 * s} 3Q${40 * s} ${16 * s} 0 ${13 * s}Q${-50 * s} ${16 * s} ${-70 * s} 2Z`} fill="#bfe9f8" stroke="#6fb7d8" strokeWidth={2.5} opacity={wet} />}
      <g transform={`translate(0 ${-up}) rotate(${r}) scale(${(flip ? -s : s) * (1 + sq * 0.5)} ${s * (1 - sq)})`} stroke={LINE} strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round">
        {[-1, 1].map((d) => <g key={d}><path d={j > 0.1 ? `M${d * 26} -14Q${d * 44} ${6 + j * 14} ${d * 34} ${12 + 26 * j}l${d * 14} 6` : `M${d * 22} -16Q${d * 62} -34 ${d * 50} -4L${d * 58} 0H${d * 28}Z`} fill={j > 0.1 ? 'none' : 'url(#tFrog)'} stroke={j > 0.1 ? '#5aa53a' : LINE} strokeWidth={j > 0.1 ? 11 : 4.5} /></g>)}
        <path d="M-40 -26Q-44 -62 0 -62Q44 -62 40 -26Q36 0 0 0Q-36 0 -40 -26Z" fill="url(#tFrog)" /><path d="M-24 -20Q0 -34 24 -20Q22 -4 0 -4Q-22 -4 -24 -20Z" fill="#eefac4" stroke="none" />
        <g transform={`translate(${hx} 0)`}>
          <path d="M-42 -58Q-44 -86 -22 -88Q-12 -88 -8 -78H8Q12 -88 22 -88Q44 -86 42 -58Q30 -36 0 -36Q-30 -36 -42 -58Z" fill="url(#tFrog)" />
          <Eyes t={shut ? 0.08 : t} y={-73} r={11} gap={22} lx={flip ? -lx : lx} ly={ly} mood={mood} seed={0.6} />
          <path d={mood === 'shock' ? 'M-7 -50a7 6 0 1 0 14 0a7 6 0 1 0 -14 0' : mood === 'worry' || no ? 'M-18 -46Q0 -56 18 -46' : 'M-22 -54Q0 -38 22 -54'} fill={mood === 'shock' ? '#5c1d3a' : 'none'} strokeWidth={4} />
          {party && <g><path d="M-15 -84L2 -128L18 -82Q2 -76 -15 -84Z" fill="url(#tCoral)" /><circle cx={2} cy={-128} r={7} fill="#ffd02e" /><path d="M-9 -98Q2 -92 12 -99" fill="none" stroke="#fff4d8" /></g>}
        </g>
        <path d="M-18 -14Q-22 0 -30 0H-10M18 -14Q22 0 30 0H10" fill="none" />
        {wet > 0 && [-30, 0, 30].map((q, i) => { const p = (t * 1.2 + i * 0.33) % 1; return <path key={q} d="M0 -8Q7 2 0 6Q-7 2 0 -8Z" transform={`translate(${q} ${-50 + p * 50})`} fill="#bfe9f8" stroke="#5fa8cc" strokeWidth={2} opacity={wet * (1 - p)} />; })}
      </g>
    </g>
  );
};
/** a small round sparrow */
export const Sparrow: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; flap?: number; shock?: boolean; r?: number}> = ({t, x, y, s = 1, flip, flap = 0, shock, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`} stroke={LINE} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-6 0V-9M8 0V-9" stroke="#c2702c" /><path d="M-26 -22L-56 -34L-50 -20L-24 -12Z" fill="#8a5a36" />
    <path d="M-32 -22Q-30 -52 4 -54Q36 -54 34 -28Q30 -6 0 -6Q-28 -6 -32 -22Z" fill="#c8915b" /><path d="M-10 -10Q6 -34 32 -26Q26 -6 0 -6Z" fill="#fbead0" stroke="none" />
    <path d="M32 -40L48 -34L32 -28Z" fill="#f3b13b" /><path d="M-6 -52Q12 -62 26 -48Q10 -44 -6 -52Z" fill="#8a5a36" />
    <circle cx={18} cy={-38} r={shock ? 8 : 6.4} fill="#fff" strokeWidth={2.6} /><circle cx={19.5} cy={-38} r={shock ? 2.4 : 3.4} fill={LINE} stroke="none" />
    <path d={`M-20 -30Q-4 ${-34 - 40 * flap * Math.sin(t * 50)} 6 -20Q-8 -10 -20 -30Z`} fill="#a06a3f" />
  </g>
);

/* ---- props ---- */
export const Spoon: React.FC<{x: number; y: number; s?: number; r?: number; gleam?: number; cream?: number}> = ({x, y, s = 1, r = 0, gleam = 0, cream = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={LINE} strokeWidth={5} strokeLinejoin="round">
    <path d="M-6 0L-5 -112H5L6 0Q0 12 -6 0Z" fill="url(#tSteel)" /><ellipse cy={-142} rx={27} ry={38} fill="url(#tSteel)" /><ellipse cy={-140} rx={18} ry={28} fill="#c3d3df" stroke="#8fa7ba" strokeWidth={2.5} />
    <path d="M10 -156Q14 -142 9 -130" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
    {cream > 0 && <path d="M-16 -126Q-22 -146 -8 -152Q0 -168 10 -154Q22 -146 15 -128Q0 -116 -16 -126Z" fill="#fff" strokeWidth={3} opacity={cream} />}
    {gleam > 0 && <path d="M0 -44Q4 -4 44 0Q4 4 0 44Q-4 4 -44 0Q-4 -4 0 -44Z" transform={`translate(12 -160) scale(${gleam}) rotate(${gleam * 40})`} fill="#fff" stroke="none" />}
  </g>
);
/** the birthday cake; x,y = the middle of its plate on the table */
export const Cake: React.FC<{t: number; x: number; y: number; s?: number; k?: number; flames?: number; wob?: number; c?: string}> = ({t, x, y, s = 1, k = 1, flames = 1, wob = 0, c = '#ff9fb5'}) => (
  <g transform={`translate(${x} ${y}) scale(${s * k}) skewX(${wob})`} stroke={LINE} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={10} rx={158} ry={14} fill="#5a5a8c" opacity={0.22} stroke="none" />
    <ellipse rx={150} ry={20} fill="url(#tPlate)" />
    <path d="M-116 -4V-88Q0 -68 116 -88V-4Q0 20 -116 -4Z" fill="url(#tSponge)" /><path d="M-116 -46Q0 -24 116 -46" fill="none" stroke="#f2705c" strokeWidth={10} />
    <path d="M-118 -90Q0 -124 118 -90V-66Q108 -44 96 -66Q84 -34 70 -60Q56 -36 42 -56Q26 -22 10 -54Q-6 -34 -20 -54Q-36 -26 -52 -58Q-66 -36 -80 -62Q-98 -42 -118 -66Z" fill="url(#tCream)" />
    <path d="M-70 -100V-162Q0 -146 70 -162V-100Q0 -82 -70 -100Z" fill={c} /><path d="M-72 -164Q0 -188 72 -164V-146Q60 -128 48 -146Q34 -122 20 -142Q6 -124 -8 -142Q-24 -120 -38 -144Q-54 -128 -72 -146Z" fill="url(#tCream)" />
    {[-92, -46, 0, 46, 92].map((q) => <g key={q} transform={`translate(${q} ${-92 + Math.abs(q) * -0.02 + (Math.abs(q) < 60 ? 8 : 0)})`}><path d="M-12 -8Q0 -18 12 -8Q10 10 0 14Q-10 10 -12 -8Z" fill="#ef4b4f" strokeWidth={3.5} /></g>)}
    {[-36, 0, 36].map((q, i) => (
      <g key={q}>
        <path d={`M${q} -170V-212`} stroke={LINE} strokeWidth={14} /><path d={`M${q} -170V-212`} stroke={['#7fc4ff', '#ffd02e', '#c79cf0'][i]} strokeWidth={7} />
        {flames > 0 && <path d="M0 -26Q12 -8 0 0Q-12 -8 0 -26Z" transform={`translate(${q} -216) scale(${flames * (1 + 0.12 * sn(t, 0.31, i * 0.3))}) rotate(${sn(t, 0.7, i * 0.4) * 9})`} fill="#ffb21f" strokeWidth={3} />}
      </g>
    ))}
  </g>
);
/** what is left of it: a plate, a smear of cream as wide as a spoon, one crumb */
export const Plate: React.FC<{x: number; y: number; s?: number; t: number; crumb?: number}> = ({x, y, s = 1, t, crumb = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={LINE} strokeWidth={5} strokeLinejoin="round">
    <ellipse cy={10} rx={158} ry={14} fill="#5a5a8c" opacity={0.22} stroke="none" /><ellipse rx={150} ry={26} fill="url(#tPlate)" /><ellipse cy={-3} rx={112} ry={16} fill="#f4faff" stroke="#a9bfd2" strokeWidth={3} />
    <path d="M-66 -4Q-40 -14 -8 -8Q10 -4 36 -9Q20 4 -10 2Q-44 6 -66 -4Z" fill="#fff" stroke="#e7a9b6" strokeWidth={3} />
    <g transform={`translate(70 ${-10 - crumb}) rotate(${sn(t, 1.4) * 5})`}><path d="M-13 6Q-16 -8 -3 -12Q12 -13 14 1Q12 12 0 11Q-8 12 -13 6Z" fill="url(#tSponge)" strokeWidth={4} /><circle cx={3} cy={-3} r={2.4} fill="#c08a42" stroke="none" /></g>
  </g>
);
/** words painted on wood, each on its own moment */
const Words: React.FC<{t: number; y: number; q: string; times?: number[]; s: number; c: string; room: number}> = ({t, y, q, times, s, c, room}) => {
  const z = fit(q, s, room), W = q.split(' ');
  let X = -widthOf(q, z) / 2;
  return (
    <g data-say={q}>
      {W.map((w, i) => {
        const x = X, a = times?.[i] ?? -1, p = pr(t, a, a + 0.2, eo);
        X += widthOf(w + ' ', z);
        return t < a ? null : <g key={i} data-w={w} opacity={cl(p * 2)} transform={`translate(0 ${(1 - p) * -14})`}><Txt x={x} y={y + z * 0.35 + 3} s={z} c="#4a2a14" anchor="start">{w}</Txt><Txt x={x} y={y + z * 0.35} s={z} c={c} anchor="start">{w}</Txt></g>;
      })}
    </g>
  );
};
const Plank: React.FC<{w: number; h: number; c?: string}> = ({w, h, c = 'url(#tWood)'}) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill={c} stroke={LINE} strokeWidth={6} /><path d={`M${-w / 2 + 16} ${-h / 2 + 11}H${w / 2 - 16}`} stroke="#ffd9a3" strokeWidth={6} opacity={0.8} />
    <path d={`M${-w / 2 + 20} ${h * 0.3}Q${-w * 0.2} ${h * 0.22} ${w * 0.06} ${h * 0.33}T${w / 2 - 20} ${h * 0.27}`} fill="none" stroke="#7d4a20" strokeWidth={4} opacity={0.5} />
    {[-1, 1].map((d) => <circle key={d} cx={d * (w / 2 - 20)} cy={0} r={7} fill="url(#tBrass)" stroke={LINE} strokeWidth={3} />)}
  </g>
);
export const BW = 720;
export const RuleTwo: React.FC<{t: number; times?: number[]}> = ({t, times}) => <g><Plank w={BW} h={128} c="#b8433a" /><Words t={t} y={0} q="Geese can do anything" times={times} s={66} c="#fff8e4" room={BW - 92} /></g>;
/** the plain back of plank two */
export const PlankBack: React.FC = () => <g><rect x={-BW / 2} y={-64} width={BW} height={128} rx={18} fill="#9b372f" stroke={LINE} strokeWidth={6} /><path d="M-320 -20H300M-300 24H320" stroke="#7a2821" strokeWidth={5} opacity={0.6} /></g>;
/** the rule board on two posts; x,y = the middle of its foot. one, two = when each word is painted. two undefined = no second plank */
export const Rules: React.FC<{t: number; x: number; y: number; s?: number; one?: number[]; two?: number[]; second?: boolean; drop?: number; wob?: number; blank?: boolean}> = ({t, x, y, s = 1, one, two, second, drop = 1, wob = 0, blank}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${wob})`}>
    <ellipse cy={2} rx={330} ry={16} fill="#5a5a8c" opacity={0.25} />
    {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 270} 0)`}><rect x={-15} y={-540} width={30} height={540} rx={8} fill="url(#tWood)" stroke={LINE} strokeWidth={6} /><path d="M-44 0H44L30 -24H-30Z" fill="url(#tWood)" stroke={LINE} strokeWidth={6} strokeLinejoin="round" /><circle cy={-544} r={17} fill="url(#tBrass)" stroke={LINE} strokeWidth={5} /></g>)}
    {second && <g transform={`translate(0 ${-300 - (1 - drop) * 800})`}><RuleTwo t={t} times={two} /></g>}
    <g transform="translate(0 -440)"><Plank w={BW} h={128} />{!blank && <Words t={t} y={0} q="No cake before 6" times={one} s={76} c="#fff8e4" room={BW - 92} />}</g>
  </g>
);
/** a flip clock on little feet, with eyes that watch the room */
export const Clock: React.FC<{t: number; x: number; y: number; s?: number; time: string; lx?: number; ly?: number; ring?: number; mood?: HMood}> = ({t, x, y, s = 1, time, lx = 0, ly = 0, ring = 0, mood = 'calm'}) => {
  const [h, m] = time.split(':');
  return (
    <g data-clock={time} transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t * 60) * 4 * ring})`} stroke={LINE} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={3} rx={190} ry={13} fill="#5a5a8c" opacity={0.25} stroke="none" /><path d="M-110 -16L-126 0M110 -16L126 0" strokeWidth={14} />
      <path d="M-60 -276Q-66 -312 -34 -312Q-8 -310 -14 -276ZM60 -276Q66 -312 34 -312Q8 -310 14 -276Z" fill="url(#tBrass)" />
      <rect x={-184} y={-282} width={368} height={270} rx={42} fill="url(#tCoral)" /><path d="M-150 -262H110" stroke="#ffd6c9" strokeWidth={8} opacity={0.8} />
      <Eyes t={t} y={-236} r={20} gap={30} lx={lx} ly={ly} mood={mood} seed={0.8} />
      {[[-104, h, 108], [66, m, 184]].map(([cx, q, w]: any) => (
        <g key={cx}><rect x={cx - w / 2} y={-194} width={w} height={152} rx={16} fill="#fffaf0" /><path d={`M${cx - w / 2} -118H${cx + w / 2}`} stroke="#d9cdbd" strokeWidth={4} /><g stroke="none"><Txt x={cx} y={-74} s={118} c="#33283a">{q}</Txt></g></g>
      ))}
      <circle cx={-38} cy={-138} r={8} fill="#fffaf0" strokeWidth={4} /><circle cx={-38} cy={-96} r={8} fill="#fffaf0" strokeWidth={4} />
    </g>
  );
};
/** the glass lift; 0,0 = the middle of its floor; inside 372 wide */
export const Lift: React.FC<{t: number; x: number; y: number; floor: number; children?: any; sq?: number; over?: any}> = ({t, x, y, floor, children, sq = 0, over}) => (
  <g data-floor={floor} transform={`translate(${x} ${y}) scale(${1 + sq * 0.12} ${1 - sq * 0.12})`} strokeLinejoin="round">
    <path d="M-30 -520V-1700M30 -520V-1700" stroke="#5e6b80" strokeWidth={6} />
    <rect x={-198} y={-420} width={396} height={420} fill="#eefaff" opacity={0.92} /><path d="M-198 -420H198L160 -396H-160ZM-160 -396V-20M160 -396V-20" fill="#cfe6f2" stroke="#9cbacb" strokeWidth={4} /><path d="M-160 -150H160" stroke="#d6a748" strokeWidth={8} />
    {children}
    <path d="M-150 -30L30 -400H96L-84 -30ZM90 -30L198 -260V-180L124 -30Z" fill="#ffffff" opacity={0.2} />
    <rect x={-198} y={-420} width={396} height={420} fill="none" stroke={LINE} strokeWidth={7} /><path d="M-198 -420V0M198 -420V0" stroke="#fdfdfd" strokeWidth={9} />
    <rect x={-216} y={-8} width={432} height={34} rx={10} fill="url(#tBrass)" stroke={LINE} strokeWidth={6} />
    <path d="M-216 -420V-448Q-216 -500 -150 -504H150Q216 -500 216 -448V-420Z" fill="url(#tBrass)" stroke={LINE} strokeWidth={6} /><path d="M-190 -462Q-184 -486 -148 -488H60" stroke="#fffbe0" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.8} />
    <rect x={-58} y={-494} width={116} height={66} rx={14} fill="#33283a" stroke="#fff0b0" strokeWidth={5} /><Txt x={0} y={-443} s={54} c="#ffe27a">{String(floor)}</Txt>
    {over}
  </g>
);
/** a brass horn with a rubber bulb. k = the squeeze */
export const Horn: React.FC<{x: number; y: number; s?: number; r?: number; k?: number}> = ({x, y, s = 1, r = 0, k = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={LINE} strokeWidth={5} strokeLinejoin="round">
    <path d="M-20 -7Q50 -7 92 -44Q104 0 92 44Q50 7 -20 7Z" fill="url(#tBrass)" /><ellipse cx={93} rx={13} ry={45} fill="#8a5a1c" /><path d="M0 -4Q46 -8 80 -32" fill="none" stroke="#fff8d0" strokeWidth={5} />
    <ellipse cx={-48} rx={36 * (1 - k * 0.35)} ry={27 * (1 + k * 0.2)} fill="url(#tCoral)" /><path d="M-66 -10Q-56 -20 -42 -18" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />
    {k > 0.2 && [-34, 0, 34].map((q) => <path key={q} d={`M${122 + k * 12} ${q}L${152 + k * 26} ${q * 1.5}`} stroke="#f2705c" strokeWidth={9} strokeLinecap="round" />)}
  </g>
);
/** the judge's hammer: 0,0 = the end of its handle; r = degrees, 0 = lying flat to the left, ready to strike */
export const Hammer: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={LINE} strokeWidth={6} strokeLinejoin="round">
    <rect x={-190} y={-10} width={196} height={20} rx={9} fill="url(#tWood)" /><rect x={-226} y={-58} width={72} height={116} rx={14} fill="#a8612f" /><path d="M-226 -34H-154M-226 34H-154" stroke="#eab84a" strokeWidth={9} /><path d="M-212 -46V46" stroke="#e2a463" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
  </g>
);
export const Block: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={LINE} strokeWidth={6}><path d="M-78 -14V6Q0 34 78 6V-14Z" fill="#8e5126" /><ellipse cy={-14} rx={78} ry={18} fill="#c07c40" /><ellipse cy={-15} rx={52} ry={10} fill="none" stroke="#e2a463" strokeWidth={4} /></g>
);
/** a biscuit that has to stand in for the block. b = broken */
export const Biscuit: React.FC<{x: number; y: number; s?: number; b?: number}> = ({x, y, s = 1, b = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={LINE} strokeWidth={5} strokeLinejoin="round">
    {b <= 0 ? <g><path d="M0 -17Q-60 -20 -62 -4Q-62 12 0 12Q62 12 62 -4Q60 -20 0 -17Z" fill="#e8b468" />{[-34, -14, 12, 34].map((x, i) => <circle key={i} cx={x} cy={-4 - (i % 2) * 4} r={4} fill="#a8682c" stroke="none" />)}</g> : [-1, 1].map((d) => <g key={d} transform={`translate(${d * b * 46} ${-Math.sin(cl(b) * 3.14) * 60}) rotate(${d * b * 34})`}><path d={d < 0 ? 'M2 -14Q-60 -20 -62 -4Q-62 12 2 12L-8 4L6 -4Z' : 'M2 -14Q60 -20 62 -4Q62 12 2 12L-8 4L6 -4Z'} fill="#e8b468" /><circle cx={d * 34} cy={-4} r={4} fill="#a8682c" stroke="none" /><circle cx={d * 18} cy={-8} r={3} fill="#a8682c" stroke="none" /></g>)}
  </g>
);
/** a goose's wet foot, printed on the floor */
export const Print: React.FC<{x: number; y: number; s?: number; r?: number; c?: string; o?: number; flat?: number}> = ({x, y, s = 1, r = 0, c = '#6fb4d6', o = 0.85, flat = 0.5}) => (
  <g transform={`translate(${x} ${y}) scale(${s} ${s * flat}) rotate(${r})`} opacity={o}><path d="M0 22Q-10 10 -26 -20Q-20 -26 -12 -14Q-8 -34 0 -38Q8 -34 12 -14Q20 -26 26 -20Q10 10 0 22Z" fill={c} /></g>
);
/** a small person with a round head: for crowds in the far, and inside the hats */
export const Peg: React.FC<{t: number; x: number; y: number; s?: number; c?: string; skin?: string; hair?: string; up?: number; bun?: boolean; lx?: number; joy?: boolean; seed?: number}> = ({t, x, y, s = 1, c = '#f2705c', skin = '#cf8e61', hair = '#2a2238', up = 0, bun, lx = 0, joy, seed = 0}) => (
  <g transform={`translate(${x} ${y + sn(t, 1.6, seed) * 1.5}) scale(${s})`} stroke={LINE} strokeWidth={3.6} strokeLinejoin="round" strokeLinecap="round">
    {up > 0 && <g><path d={`M20 -34Q34 -50 32 ${-44 - 46 * up}`} fill="none" strokeWidth={14} /><path d={`M20 -34Q34 -50 32 ${-44 - 46 * up}`} fill="none" stroke={c} strokeWidth={8} /><circle cx={32} cy={-50 - 46 * up} r={8} fill={skin} /></g>}
    <path d="M-24 0Q-26 -46 0 -48Q26 -46 24 0Z" fill={c} />{bun && <circle cy={-98} r={10} fill={hair} />}
    <circle cy={-68} r={23} fill={skin} /><path d="M-24 -68Q-26 -96 0 -96Q26 -96 24 -68Q14 -84 0 -83Q-14 -84 -24 -68Z" fill={hair} />
    <Eyes t={t} y={-66} r={4.6} gap={8} lx={lx} mood={joy ? 'joy' : 'calm'} seed={seed} /><path d="M-6 -55Q0 -50 6 -55" fill="none" strokeWidth={2.8} />
  </g>
);
/** a paper scroll with lines on it: a law */
export const Scroll: React.FC<{x: number; y: number; s?: number; r?: number; k?: number}> = ({x, y, s = 1, r = 0, k = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={LINE} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <rect x={-46} y={-60} width={92} height={120} fill="#fff8e2" /><rect x={-56} y={-72} width={112} height={20} rx={10} fill="#f3dba4" /><rect x={-56} y={52} width={112} height={20} rx={10} fill="#f3dba4" />
    {[0, 1, 2].map((i) => <path key={i} d={`M-30 ${-34 + i * 22}H${mix(-30, [30, 22, 28][i], cl(k * 3 - i))}`} stroke="#7b86b8" strokeWidth={6} opacity={k * 3 > i ? 1 : 0} />)}
    <circle cx={24} cy={36} r={12} fill="#f2705c" strokeWidth={3.5} opacity={cl(k * 6 - 5)} />
  </g>
);
export const Car: React.FC<{t: number; x: number; y: number; s?: number; go?: number; sq?: number; lx?: number; ly?: number; mood?: HMood; arms?: boolean; no?: number}> = ({t, x, y, s = 1, go = 0, sq = 0, lx = 0.6, ly = 0, mood = 'calm', no = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={LINE} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={2} rx={236} ry={18} fill="#4a4a78" opacity={0.3} stroke="none" />
    <g transform={`translate(0 ${-Math.abs(Math.sin(t * 24)) * 4 * go}) translate(150 0) scale(${1 - sq * 0.3} ${1 + sq * 0.16}) rotate(${sq * 7}) translate(-150 0)`}>
      <path d="M-128 -112Q-108 -196 -40 -200H30Q84 -198 116 -112Z" fill="url(#tGlass)" />
      {/* the driver */}
      <g transform={`translate(${18 + Math.sin(t * 20) * 6 * no} -112)`}><path d="M-34 2Q-32 -30 0 -32Q32 -30 34 2Z" fill="#fff0c2" /><circle cy={-52} r={27} fill="#cf8e61" /><path d="M-28 -54Q-30 -84 0 -84Q30 -82 28 -58Q12 -70 -28 -54Z" fill="#2a2238" />{/* small dark eyes and brows */}{[-9, 12].map((q) => <g key={q}><ellipse cx={q + 6 + lx * 3} cy={-51 + ly * 2} rx={3.6} ry={mood === 'joy' ? 1.6 : (t * 0.27 + 0.4) % 1 < 0.035 ? 0.6 : mood === 'shock' ? 6 : 4.8} fill="#2a2238" stroke="none" /><path d={`M${q + (mood === 'worry' ? (q < 0 ? -1 : 2) : 0)} ${mood === 'shock' ? -65 : mood === 'worry' && q > 0 ? -63 : -61}L${q + 11} ${mood === 'shock' ? -65 : mood === 'worry' && q < 0 ? -63 : -61}`} strokeWidth={3} /></g>)}<path d={mood === 'worry' || no ? 'M0 -35Q7 -41 14 -36' : mood === 'shock' ? 'M4 -36a4 4 0 1 0 8 0a4 4 0 1 0 -8 0' : 'M-2 -40Q6 -33 14 -40'} fill="none" strokeWidth={3.6} /></g>
      <path d="M-26 -200V-112" /><path d="M52 -112L74 -140" strokeWidth={10} />
      <path d="M-222 -58Q-224 -108 -176 -114H150Q214 -108 222 -62V-34Q222 -24 210 -24H-208Q-222 -24 -222 -38Z" fill="url(#tCar)" /><path d="M-196 -92Q-180 -102 -150 -102H110" stroke="#ffe0d6" strokeWidth={8} opacity={0.85} fill="none" />
      <path d="M-26 -112V-28" strokeWidth={4} opacity={0.6} /><path d="M-62 -84H-42" stroke="#ffe9c0" strokeWidth={8} />
      <ellipse cx={202} cy={-78} rx={15} ry={20} fill="#fff6c4" /><path d="M194 -42H222" stroke="#f3f3fa" strokeWidth={12} /><rect x={-224} y={-88} width={16} height={26} rx={5} fill="#ffd02e" />
    </g>
    {[-128, 128].map((q) => <g key={q} transform={`translate(${q} -28)`}><circle r={41} fill="#4a4560" /><circle r={20} fill="#e6edf5" /><path d="M0 -16V16M-16 0H16" transform={`rotate(${x * 1.4})`} strokeWidth={5} /></g>)}
  </g>
);
/** a traffic light, red */
export const Signal: React.FC<{t: number; x: number; y: number; s?: number; on?: number; lx?: number}> = ({t, x, y, s = 1, on = 1, lx = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={LINE} strokeWidth={6} strokeLinejoin="round">
    <ellipse cy={3} rx={56} ry={10} fill="#4a4a78" opacity={0.3} stroke="none" /><rect x={-11} y={-330} width={22} height={330} fill="#6a7390" /><path d="M-40 0H40L26 -26H-26Z" fill="#6a7390" />
    <rect x={-58} y={-560} width={116} height={246} rx={34} fill="#3d4560" /><path d="M-40 -544H16" stroke="#8d97b8" strokeWidth={7} strokeLinecap="round" />
    {['#ff4f45', '#6b5a2c', '#2f5a45'].map((c, i) => <g key={c}>{i === 0 && <g stroke="none"><Glow x={0} y={-510} r={150 * on} c="#ff8a80" o={0.9 * on} /></g>}<circle cy={-510 + i * 74} r={30} fill={c} /></g>)}
    <Eyes t={t} y={-512} r={9} gap={12} lx={lx} mood="proud" />
  </g>
);
/** a coil from A to B, n turns, r wide */
export const Spring: React.FC<{A: P; B: P; n?: number; r?: number; c?: string}> = ({A, B, n = 9, r = 24, c = '#8fa7ba'}) => {
  const dx = B[0] - A[0], dy = B[1] - A[1], d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d, N = n * 16;
  let q = '';
  for (let i = 0; i <= N; i++) {
    const p = i / N, g = p * n * 6.283, e = Math.min(1, p * 8, (1 - p) * 8), a = d * p + Math.cos(g) * 12 * e, b = Math.sin(g) * r * e;
    q += `${i ? 'L' : 'M'}${(A[0] + ux * a - uy * b).toFixed(1)} ${(A[1] + uy * a + ux * b).toFixed(1)}`;
  }
  return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={q} stroke={LINE} strokeWidth={13} /><path d={q} stroke={c} strokeWidth={7} /><path d={q} stroke="#fff" strokeWidth={2} transform="translate(-1 -2)" opacity={0.8} /></g>;
};
/** a cloth banner on a rope, tied at both ends */
export const Cloth: React.FC<{t: number; a: number; x: number; y: number; s?: number; w: number; children: string; c?: string}> = ({t, a, x, y, s = 80, w, children, c = '#e4583f'}) => {
  if (t < a) return null;
  const p = pr(t, a, a + 0.55, back), z = fit(children, s, w - 90), h = z * 1.75, f = (u: number) => Math.sin(t * 2.4 + u * 5) * 5, wave = Array.from({length: 13}, (_, i) => i / 12), top = (u: number) => 26 * (1 - (2 * u - 1) ** 2);
  const up = wave.map((u) => `${(-w / 2 + u * w).toFixed(1)} ${top(u).toFixed(1)}`), lo = wave.map((u) => `${(-w / 2 + u * w).toFixed(1)} ${(top(u) + h * p + f(u)).toFixed(1)}`).reverse();
  return (
    <g data-say={children} transform={`translate(${x} ${y})`} strokeLinejoin="round" strokeLinecap="round">
      <path d={`M${-w / 2 - 700} -190L${-w / 2} 0M${w / 2} 0L${w / 2 + 700} -190`} stroke={LINE} strokeWidth={10} /><path d={`M${-w / 2 - 700} -190L${-w / 2} 0M${w / 2} 0L${w / 2 + 700} -190`} stroke="#f0d9a6" strokeWidth={4.5} />
      <path d={`M${up.join('L')}L${lo.join('L')}Z`} transform="translate(8 14)" fill="#2b1a10" opacity={0.18} /><path d={`M${up.join('L')}L${lo.join('L')}Z`} fill={c} stroke={LINE} strokeWidth={6} />
      <path d={`M${up.join('L')}`} transform="translate(0 13)" fill="none" stroke="#ffd6c9" strokeWidth={5} strokeDasharray="16 11" /><path d={`M${lo.join('L')}`} transform="translate(0 -13)" fill="none" stroke="#ffd6c9" strokeWidth={5} strokeDasharray="16 11" />
      <g opacity={cl(p * 3 - 2)}>{(() => { let X = -widthOf(children, z) / 2; return [...children].map((ch, i) => { const cw = widthOf(ch, z), cx = X + cw / 2, u = (cx + w / 2) / w; X += cw; return <g key={i} transform={`translate(${cx} ${top(u) + (h + f(u) * 0.5) / 2 + z * 0.35}) rotate(${(0.5 - u) * 5})`}><Txt x={0} y={4} s={z} c="rgba(43,26,16,.4)">{ch}</Txt><Txt x={0} y={0} s={z} c="#fff8e4">{ch}</Txt></g>; }); })()}</g>
      {[-1, 1].map((d) => <circle key={d} cx={(d * w) / 2} r={11} fill="url(#tBrass)" stroke={LINE} strokeWidth={5} />)}
    </g>
  );
};
/** a pot with a flower. tip = degrees it leans */
export const Pot: React.FC<{t: number; x: number; y: number; s?: number; tip?: number; flower?: boolean}> = ({t, x, y, s = 1, tip = 0, flower = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={LINE} strokeWidth={5.5} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={3} rx={66} ry={11} fill="#5a5a8c" opacity={0.27} stroke="none" />
    <g transform={`rotate(${tip} ${tip > 0 ? 44 : -44} 0)`}>
      {[-34, -12, 14, 36].map((q, i) => <path key={q} d={`M0 -96Q${q * 0.8} ${-150 - (i % 2) * 20} ${q * 1.9} ${-176 - (i % 2) * 34}Q${q * 1.6 + 14} -140 0 -96Z`} fill={i % 2 ? '#7cc465' : '#5aa850'} />)}
      {flower && <Bloom t={t} x={2} y={-214} />}
      <path d="M-48 -92L-38 0H38L48 -92Z" fill="url(#tCoral)" /><rect x={-58} y={-112} width={116} height={28} rx={9} fill="#f58a75" /><path d="M-36 -76L-31 -20" stroke="#ffd0c4" strokeWidth={7} opacity={0.8} />
    </g>
  </g>
);
export const Bloom: React.FC<{t: number; x: number; y: number; s?: number; r?: number}> = ({t, x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${r + sn(t, 3) * 4})`} stroke={LINE} strokeWidth={4}>{[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cy={-24} rx={14} ry={20} fill="#ff8fb0" transform={`rotate(${i * 60})`} />)}<circle r={14} fill="#ffd02e" /></g>
);
/** drops thrown up from a point at moment a */
export const Splash: React.FC<{t: number; a: number; x: number; y: number; n?: number; v?: number; r?: number; c?: string; g?: number}> = ({t, a, x, y, n = 34, v = 900, r = 14, c = '#c9effb', g = 2200}) => {
  const d = t - a;
  if (d < 0 || d > 1.5) return null;
  return <g>{[...Array(n)].map((_, i) => { const an = -Math.PI / 2 + (rnd(i * 2.3) - 0.5) * 2.5, sp = v * (0.35 + 0.65 * rnd(i * 5.1)), X = x + Math.cos(an) * sp * d, Y = y + Math.sin(an) * sp * d + (g * d * d) / 2; return Y > y + 60 ? null : <circle key={i} cx={X} cy={Y} r={r * (0.4 + 0.8 * rnd(i * 7))} fill={c} stroke="#6fb7d8" strokeWidth={2.5} opacity={cl(3 - d * 2)} />; })}</g>;
};
/** stars that circle a bumped head */
export const Dizzy: React.FC<{t: number; x: number; y: number; r?: number; o?: number}> = ({t, x, y, r = 80, o = 1}) => o <= 0 ? null : (
  <g opacity={o}>{[0, 1, 2, 3].map((i) => { const g = t * 5 + (i * 6.283) / 4; return <path key={i} d="M0 -14L4 -4L15 -4L6 3L9 14L0 7L-9 14L-6 3L-15 -4L-4 -4Z" transform={`translate(${x + Math.cos(g) * r} ${y + Math.sin(g) * r * 0.3}) scale(${1.2 + 0.4 * Math.sin(g)})`} fill="#ffd84a" stroke={LINE} strokeWidth={2.5} strokeLinejoin="round" />; })}</g>
);
/** short lines that burst from a point: a hit */
export const Bang: React.FC<{t: number; a: number; x: number; y: number; r?: number; n?: number; c?: string}> = ({t, a, x, y, r = 120, n = 10, c = '#fffdf2'}) => {
  const p = (t - a) / 0.4;
  if (p < 0 || p > 1) return null;
  return <g strokeLinecap="round">{[LINE, c].map((q, j) => [...Array(n)].map((_, i) => { const g = (i / n) * 6.283 + 0.3, e = eo(p); return <path key={i + '-' + j} d={`M${x + Math.cos(g) * r * mix(0.4, 1, e)} ${y + Math.sin(g) * r * mix(0.4, 1, e)}L${x + Math.cos(g) * r * mix(0.7, 1.12, e)} ${y + Math.sin(g) * r * mix(0.7, 1.12, e)}`} stroke={q} strokeWidth={(j ? 8 : 16) * (1 - p)} />; }))}</g>;
};
export {ei, K};

/** the near lip of the painted fountain, for somebody who sits in the water */
export const Rim: React.FC = () => (
  <g>
    <clipPath id="rim"><path d="M700 858H752A206 18 0 0 0 1164 856H1210V960H700Z" /></clipPath>
    <clipPath id="rim2"><path d="M715 858A243 27 0 0 0 1201 858L1198 880L1207 915A249 35 0 0 1 711 915L719 880ZM752 855A206 18 0 0 0 1164 855L1201 858L1198 890H718L715 858Z" /></clipPath>
    <g clipPath="url(#rim)"><g clipPath="url(#rim2)"><Pic id="hall" x={-96} y={-54} w={2112} /></g></g>
  </g>
);
/** a coat stand with three arms; hats[i] = 0..1, how far that hat has dropped onto its hook */
export const Stand: React.FC<{t: number; x: number; y: number; s?: number; hats: number[]; face?: HMood; lx?: number; hop?: number[]}> = ({t, x, y, s = 1, hats, face, lx = 0, hop = []}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={LINE} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={4} rx={120} ry={14} fill="#5a5a8c" opacity={0.27} stroke="none" />
    <path d="M0 -30L-84 0M0 -30L84 0" strokeWidth={20} /><path d="M0 -30L-84 0M0 -30L84 0" stroke="#d9a441" strokeWidth={9} />
    <rect x={-12} y={-430} width={24} height={414} rx={9} fill="url(#tBrass)" /><path d="M-240 -372Q-240 -330 -180 -330H180Q240 -330 240 -372" fill="none" strokeWidth={24} /><path d="M-240 -372Q-240 -330 -180 -330H180Q240 -330 240 -372" fill="none" stroke="#e8b64c" strokeWidth={12} />
    {[-240, 0, 240].map((q, i) => <circle key={q} cx={q} cy={i === 1 ? -436 : -380} r={15} fill="url(#tBrass)" />)}
    {(['yellow', 'blue', 'purple'] as HatId[]).map((id, i) => hats[i] > 0 && (
      <g key={id} transform={`translate(${[-240, 0, 240][i]} ${(i === 1 ? -420 : -364) - (1 - hats[i]) * 620 - (hop[i] || 0)}) rotate(${(1 - hats[i]) * -260 + sn(t, 3, i * 0.3) * 1.5}) scale(1.18)`}><Hat t={t + i} id={id} face={face} lx={lx} /></g>
    ))}
  </g>
);
/** the judge's desk and the box for the one who is judged */
export const Desk: React.FC<{x: number; y: number; s?: number; kind?: 'judge' | 'dock'}> = ({x, y, s = 1, kind = 'judge'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={LINE} strokeWidth={6} strokeLinejoin="round">
    <ellipse cy={3} rx={250} ry={16} fill="#5a5a8c" opacity={0.27} stroke="none" />
    {kind === 'judge' ? (
      <g><rect x={-210} y={-210} width={420} height={210} rx={10} fill="url(#tWood)" /><rect x={-178} y={-166} width={164} height={132} rx={10} fill="#b5733a" strokeWidth={4} /><rect x={14} y={-166} width={164} height={132} rx={10} fill="#b5733a" strokeWidth={4} /><rect x={-236} y={-244} width={472} height={42} rx={12} fill="#d99a58" /><path d="M-216 -232H190" stroke="#ffd9a3" strokeWidth={6} strokeLinecap="round" /></g>
    ) : (
      <g><path d="M-160 0V-190M-80 0V-190M0 0V-190M80 0V-190M160 0V-190" strokeWidth={32} /><path d="M-160 0V-190M-80 0V-190M0 0V-190M80 0V-190M160 0V-190" stroke="#d99a58" strokeWidth={20} /><rect x={-196} y={-216} width={392} height={38} rx={14} fill="#d99a58" /><rect x={-190} y={-34} width={380} height={34} rx={8} fill="#b5733a" /><path d="M-176 -204H150" stroke="#ffd9a3" strokeWidth={6} strokeLinecap="round" /></g>
    )}
  </g>
);
/** a long wooden box with a clipped hedge: a good place for a goose to hide */
export const Hedge: React.FC<{t: number; x: number; y: number; w: number; h?: number; rustle?: number}> = ({t, x, y, w, h = 190, rustle = 0}) => (
  <g transform={`translate(${x} ${y})`} stroke={LINE} strokeWidth={6} strokeLinejoin="round">
    <ellipse cy={3} rx={w * 0.54} ry={18} fill="#5a5a8c" opacity={0.27} stroke="none" />
    <path d={(() => { const n = Math.round(w / 62); let d = `M${-w / 2 + 6} ${-h + 40}`; for (let i = 0; i <= n; i++) { const a = -w / 2 + 6 + (i / n) * (w - 12), q = -h - 34 - 14 * rnd(i) + Math.sin(t * 40 + i) * 4 * rustle; d += i ? `Q${a - (w - 12) / n / 2} ${q - 34} ${a} ${q + 12}` : `L${a} ${q + 12}`; } return d + `L${w / 2 - 6} ${-h + 50}Z`; })()} fill="#74bd5c" />
    {[...Array(Math.round(w / 34))].map((_, i) => <path key={i} d="M-9 0Q0 -13 9 0Q0 8 -9 0Z" transform={`translate(${-w / 2 + 34 + rnd(i * 3) * (w - 68)} ${-h - 24 + rnd(i * 7) * 46}) rotate(${rnd(i) * 180})`} fill={i % 3 ? '#a2dd7c' : '#4f9c46'} stroke="none" />)}
    {[...Array(Math.round(w / 120))].map((_, i) => <circle key={i} cx={-w / 2 + 50 + (i * (w - 130)) / (Math.round(w / 120) - 1) + rnd(i) * 30} cy={-h - 14 + rnd(i * 5) * 30} r={9} fill={i % 2 ? '#ff9fb5' : '#fff2f6'} strokeWidth={3} />)}
    <rect x={-w / 2} y={-h + 30} width={w} height={h - 30} rx={12} fill="url(#tWood)" /><path d={`M${-w / 2 + 14} ${-h + 44}H${w / 2 - 14}`} stroke="#ffd9a3" strokeWidth={6} strokeLinecap="round" /><path d={`M${-w / 2 + 8} ${-h * 0.42}H${w / 2 - 8}`} strokeWidth={4} opacity={0.5} />
  </g>
);
/** an arm that goes up to vote */
export const Vote: React.FC<{x: number; y: number; s?: number; c: string; skin?: string; r?: number; flip?: boolean}> = ({x, y, s = 1, c, skin = '#cf8e61', r = 0, flip}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`} stroke={LINE} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-20 0L-17 -150H17L20 0Z" fill={skin} /><path d="M-46 80L-30 -60Q0 -74 30 -60L46 80Z" fill={c} />
    <path d="M-20 -144Q-34 -186 -30 -212Q-26 -224 -18 -214L-12 -186Q-16 -238 -10 -252Q0 -262 4 -248L6 -190Q8 -238 16 -244Q26 -246 24 -232L20 -186Q28 -212 34 -210Q42 -206 36 -188Q32 -160 18 -142Z" fill={skin} /><path d="M-20 -150Q-46 -166 -50 -182Q-48 -194 -38 -186L-22 -174" fill={skin} />
  </g>
);
/** a law-making, law-running or law-judging hall, built into a hat. open = the curtain, p = how far its work has gone */
export const HatHouse: React.FC<{t: number; id: HatId; x: number; y: number; s: number; open: number; p: number; glow?: number}> = ({t, id, x, y, s, open, p, glow = 0}) => {
  if (s <= 0.01) return null;
  const shape = id === 'yellow' ? 'M-38 -34V-66Q-38 -84 0 -84Q38 -84 38 -66V-34Q0 -22 -38 -34Z' : id === 'blue' ? 'M-52 -28Q-72 -58 -40 -68Q0 -78 40 -68Q72 -58 52 -28Q0 -14 -52 -28Z' : 'M-46 -22Q-72 -44 -46 -60Q-28 -74 0 -70Q28 -74 46 -60Q72 -44 46 -22Q0 -8 -46 -22Z', n = 'hh' + id;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cy={5 * s} rx={76 * s} ry={9 * s} fill="#5a5a8c" opacity={0.25} />
      <g transform={`scale(${s})`}>
        <Hat t={t} id={id} sw={2.6} glow={glow} />
        {id === 'yellow' && p > 0.55 && <Scroll x={0} y={-92 - 26 * pr(p, 0.55, 0.8, back)} s={0.3} k={1} />}
        <clipPath id={n}><path d={shape} /></clipPath>
        <g clipPath={`url(#${n})`}>
          <rect x={-80} y={-90} width={160} height={90} fill={id === 'yellow' ? '#fff6cf' : id === 'blue' ? '#dff1ff' : '#f3e6ff'} />
          {id === 'yellow' && (
            <g>
              {[0, 1].map((r) => [...Array(r ? 5 : 4)].map((_, i) => <Peg key={r + '-' + i} t={t} x={(i - (r ? 2 : 1.5)) * 15.5} y={-42 + r * 13} s={0.22} c={['#f2705c', '#5fa8e0', '#8fd04a', '#c79cf0', '#ff9fb5'][(i + r * 2) % 5]} bun={(i + r) % 2 === 0} skin={['#cf8e61', '#a9683f', '#e0a77c'][(i + r) % 3]} up={popIn(p, 0.12 + 0.05 * (i + r * 4), 0.1)} seed={i * 0.2} joy={p > 0.6} />))}
            </g>
          )}
          {id === 'blue' && (
            <g>
              <rect x={-80} y={-36} width={160} height={40} fill="#9ea3ba" /><rect x={-80} y={-40} width={160} height={5} fill="#e9e4f4" />
              {[0, 1, 2, 3].map((i) => <rect key={i} x={-6 + i * 9} y={-34} width={5} height={24} fill="#fffdf6" />)}
              <Signal t={t} x={-14} y={-37} s={0.055} />
              <Car t={t} x={mix(-92, -36, pr(p, 0.05, 0.4, eo))} y={-21} s={0.098} go={p < 0.4 ? 1 : 0} mood="joy" />
              {[0, 1, 2].map((i) => <Peg key={i} t={t} x={mix(-4, 78, cl(p * 1.35 - 0.42 - i * 0.12)) + i * 1.5} y={-24 + i * 4 - Math.abs(Math.sin(p * 40 + i)) * 1.6} s={0.21} c={['#ffd02e', '#f2705c', '#8fd04a'][i]} bun={i === 1} skin={['#cf8e61', '#a9683f', '#e0a77c'][i]} joy lx={1} />)}
            </g>
          )}
          {id === 'purple' && (
            <g>
              <Peg t={t} x={0} y={-36} s={0.26} c="#6a30a6" bun hair="#dfe1ea" /><rect x={-20} y={-41} width={40} height={24} rx={2} fill="url(#tWood)" stroke={LINE} strokeWidth={1.8} />
              <Peg t={t} x={-38} y={-18} s={0.23} c="#5fa8e0" lx={1} /><Peg t={t} x={38} y={-18} s={0.23} c="#f2a81d" lx={-1} skin="#a9683f" />
              <Hammer x={40} y={-49} s={0.13} r={mix(38, -2, pr(p, 0.6, 0.7, ei))} />
              {(() => { const g = p < 0.35 ? sn(t, 1.1) * 9 : mix(sn(t, 1.1) * 9, 15, pr(p, 0.35, 0.65)); return <g stroke={LINE} strokeWidth={1.8} strokeLinecap="round"><path d="M0 -20V-36M-6 -20H6" /><g transform={`rotate(${g} 0 -36)`}><path d="M-13 -36H13M-13 -36V-30M13 -36V-30" /><path d="M-18 -30H-8Q-13 -25 -18 -30ZM8 -30H18Q13 -25 8 -30Z" fill="#ffd02e" /></g></g>; })()}
            </g>
          )}
          {open < 1 && [-1, 1].map((d) => <rect key={d} x={d < 0 ? -80 - 80 * open : 80 * open} y={-92} width={80} height={92} fill={id === 'yellow' ? '#f7bd2a' : id === 'blue' ? '#2f7fe0' : '#9a56d6'} stroke={LINE} strokeWidth={1.6} />)}
        </g>
        <path d={shape} fill="none" stroke={LINE} strokeWidth={2.6} opacity={open > 0 ? 1 : 0} /><path d={shape} fill="none" stroke="#fff3c0" strokeWidth={1} opacity={open > 0 ? 0.9 : 0} />
      </g>
    </g>
  );
};
/** a street below the tower: road, crossing, stop line */
export const Street: React.FC<{t: number; v: View; blur?: number; children?: any}> = ({t, v, blur = 0, children}) => (
  <Set id="tower" v={v} blur={blur}>
    <path d="M-120 742Q60 690 200 726Q330 684 470 722Q620 686 760 726Q900 690 1050 724Q1190 684 1330 726Q1490 690 1620 722Q1800 690 2040 734V860H-120Z" fill="#74bd5c" stroke={LINE} strokeWidth={5} />
    {[...Array(60)].map((_, i) => <path key={i} d="M-13 0Q0 -18 13 0Q0 11 -13 0Z" transform={`translate(${-80 + rnd(i * 3) * 2080} ${736 + rnd(i * 7) * 66}) rotate(${rnd(i) * 180})`} fill={i % 3 ? '#a2dd7c' : '#4f9c46'} />)}
    <rect x={-120} y={808} width={2160} height={40} fill="#f1ecf6" stroke={LINE} strokeWidth={5} /><rect x={-120} y={846} width={2160} height={16} fill="#c9c4da" />
    <rect x={-120} y={860} width={2160} height={300} fill="url(#tRoad)" /><path d="M-120 862H2040" stroke={LINE} strokeWidth={5} />
    {[...Array(14)].map((_, i) => <rect key={i} x={-90 + i * 170} y={1086} width={96} height={12} rx={5} fill="#fdf6d8" opacity={i * 170 > 1130 && i * 170 < 1700 ? 0 : 0.85} />)}
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${1240 + i * 86} 872H${1292 + i * 86}L${1322 + i * 98} 1140H${1254 + i * 98}Z`} fill="#fffdf6" opacity={0.95} />)}
    <path d="M690 872H716L700 1140H666Z" fill="#fffdf6" />
    {children}
  </Set>
);
