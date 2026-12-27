// The cast and the clock. Roshni, the crowd and the places are painted (pictures.json); the brass animals, cake, doors, wheels, tapes and strip are drawn here so they can act.
// Clock world: a 1920 x 1080 front of the tower. Tiger's door at x = DX.tiger, goat's door at DX.goat, balcony floor y = FLOOR.
import React from 'react';
import {PaintedFace, type Head} from './faces';
import {STEP, X0, at} from './clock';
import {Glow, Pic, Spark, back, cl, ei, eio, eo, hOf, mix, pr, rnd, sc, sn, type Mood} from '@kit';
import {CREAM, INK, Txt, widthOf} from './text';

export const NAVY = '#17324d', LINE = '#5b2c17', CORAL = '#ef5b43', TEAL = '#1c8f92', ORANGE = '#f08a24';
export type V = {cx: number; cy: number; z: number};
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const bump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));

/* ---- people. Heads measured on work/check/h2.jpg and h3.jpg ---- */
const S1 = '#d18b5e';
export const HEADS: Record<string, Head> = {
  slate: {x: 351, y: 304, r: 114, nose: 52, lips: 83, skin: S1, build: 'child'},
  oops: {x: 324, y: 306, r: 113, nose: 52, lips: 83, skin: S1, build: 'child'},
  cheer: {x: 455, y: 304, r: 114, nose: 52, lips: 83, skin: S1, build: 'child'},
  write: {x: 303, y: 250, r: 105, nose: 49, lips: 78, turn: 28, tilt: -3, skin: S1, build: 'child'},
  reach: {x: 356, y: 226, r: 104, nose: 48, lips: 77, turn: 28, tilt: -6, skin: S1, build: 'child'},
  ask: {x: 303, y: 292, r: 105, nose: 49, lips: 78, turn: 26, tilt: 0, skin: S1, build: 'child'},
};
const RULER = 1254;
export type Act = {id: string; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; lean?: number; dip?: number; seed?: number; flip?: boolean};
/** x,y = between the feet; gh = her height standing. children are drawn in the picture's own pixels */
export const Kid: React.FC<Act & {t: number; x: number; y: number; gh: number; children?: any; shadow?: boolean}> = ({t, id, x, y, gh, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0, lean = 0, dip = 0, seed = 0.5, flip, children, shadow = true}) => {
  const W = 1 / sc(id, 1), H = hOf(id, W), k = gh / RULER, f = flip ? -1 : 1;
  return (
    <g stroke="none">
      {shadow && <ellipse cx={x} cy={y - 4} rx={gh * 0.24} ry={gh * 0.026} fill={NAVY} opacity={0.17} />}
      <g transform={`translate(${x} ${y}) skewX(${-lean}) scale(${f * k * (1 + dip * 0.3)} ${k * (1 - dip) * (1 + sn(t, 2.8, seed) * 0.004)}) translate(${-W / 2} ${-H})`}>
        <Pic id={id} x={0} y={0} w={W} />
        {HEADS[id] && <PaintedFace t={t} head={HEADS[id]} mood={mood} was={was} p={pr(t, since, since + 0.22, eio)} lx={lx * f} ly={ly} seed={seed} />}
        {children}
      </g>
    </g>
  );
};
/** writing on the slate she holds: two short rows */
export const OnSlate: React.FC<{rows: string[]; ps?: number[]}> = ({rows, ps = [1, 1]}) => (
  <g transform="translate(630 646) rotate(7.6)">
    {rows.map((r, i) => <Txt key={i} x={0} y={(i - (rows.length - 1) / 2) * 138 + 38} s={104} c="#fffdf0" o={ps[i] ?? 1}>{r}</Txt>)}
  </g>
);
const CROWD: [Head, number][] = [
  [{x: 337, y: 138, r: 72, nose: 27, lips: 60, skin: '#c98658', build: 'grandfather'}, 0.2],
  [{x: 610, y: 283, r: 62, nose: 28, lips: 44, skin: S1, build: 'child'}, 0.45],
  [{x: 877, y: 163, r: 68, nose: 32, lips: 52, skin: S1, build: 'woman'}, 0.7],
  [{x: 1113, y: 248, r: 63, nose: 29, lips: 46, skin: S1, build: 'child'}, 0.9],
];
export const Crowd: React.FC<{t: number; x: number; y: number; w: number; mood?: Mood; lx?: number; ly?: number; hop?: number}> = ({t, x, y, w, mood = 'happy', lx = 0, ly = -0.5, hop = 0}) => {
  const k = w / 1400, H = 877;
  return (
    <g transform={`translate(${x - w / 2} ${y - H * k}) scale(${k} ${k * (1 + hop * 0.015 * Math.abs(sn(t, 0.7)))})`}>
      <ellipse cx={700} cy={866} rx={690} ry={22} fill={NAVY} opacity={0.16} />
      <Pic id="crowd" x={0} y={0} w={1400} />
      {CROWD.map(([h, seed], i) => <PaintedFace key={i} t={t} head={h} mood={mood} lx={lx} ly={ly} seed={seed} />)}
    </g>
  );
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
    <G id="cBrass" c={['#fff0a8', '#f2bf49', '#c08524']} /><G id="cBrassH" h c={['#c98c2a', '#ffeeb0', '#f0bb46', '#b0761c']} />
    <R id="cGoat" c={['#fffdf0', '#f7e3ae', '#d3a24e']} /><R id="cHorn" c={['#ffe9a8', '#d69a35', '#94591a']} />
    <R id="cTiger" c={['#ffd27a', '#f59a2c', '#cf6418']} /><R id="cWhite" c={['#ffffff', '#fff6e4', '#efd9b4']} />
    <G id="cDoor" h c={['#2f86a8', '#4fb0cf', '#2f86a8']} /><G id="cIn" c={['#7b3f5c', '#a85a5f']} /><R id="cEnamel" c={['#ffffff', '#fffdf4', '#e9e2cc']} />
    <G id="cStone" c={['#ffffff', '#fbf2dd', '#e2cfa4']} /><G id="cPink" h c={['#ff9fb4', '#ffc4d1', '#ff9fb4', '#f17e99']} /><G id="cCream" c={['#ffffff', '#fff4df']} /><R id="cRed" c={['#ff9d86', '#ee4a37', '#b72a23']} />
    <R id="cPeacock" c={['#8df0ea', '#1fa5b8', '#13607f']} /><R id="cEle" c={['#e9defc', '#b7a3e6', '#8069b8']} /><R id="cPigeon" c={['#ffffff', '#cfe3f5', '#8db2d6']} /><G id="cCloth" c={['#ff7d66', '#e94f3c', '#cf3c2f']} /><G id="cTape" c={['#fff4c2', '#f8d87c', '#e2ad3f']} />
  </defs>
);
const line = {stroke: LINE, strokeWidth: 4.5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

/* ---- brass toys ---- */
type EyeP = {x: number; y: number; r: number; lx: number; ly: number; lid: number; shut?: boolean; bar?: boolean; c?: string; wide?: number; skin: string};
const Eye: React.FC<EyeP> = ({x, y, r, lx, ly, lid, shut, bar, c = '#1c1a2a', wide = 0, skin}) => { const id = 'e' + React.useId().replace(/\W/g, ''); return shut || lid > 0.93 ? (
  <path d={`M${x - r} ${y - 1}Q${x} ${y + r * 0.8} ${x + r} ${y - 1}`} fill="none" {...line} />
) : (
  <g transform={`translate(${x} ${y})`}>
    <ellipse rx={r * (1 + wide * 0.12)} ry={r * (1.1 + wide * 0.25)} fill="#fff" {...line} strokeWidth={3.5} />
    <g transform={`translate(${lx * r * 0.42} ${ly * r * 0.45})`}>{bar ? <rect x={-r * 0.52} y={-r * 0.26} width={r * 1.04} height={r * 0.52} rx={r * 0.24} fill={c} /> : <circle r={r * (0.56 - wide * 0.18)} fill={c} />}<circle cx={-r * 0.2} cy={-r * 0.22} r={r * 0.17} fill="#fff" /></g>
    {lid > 0.03 && <path d={`M${-r * 1.12} ${-r * 1.18 + lid * 0.15 * r}H${r * 1.12}V${-r * 1.1 + lid * r * 2.1}Q0 ${-r * 1.1 + lid * r * 2.35} ${-r * 1.12} ${-r * 1.1 + lid * r * 2.1}Z`} fill={skin} {...line} strokeWidth={3.5} clipPath={`url(#${id})`} />}
    {lid > 0.03 && <><clipPath id={id}><ellipse rx={r * (1 + wide * 0.12)} ry={r * (1.1 + wide * 0.25)} /></clipPath><ellipse rx={r * (1 + wide * 0.12)} ry={r * (1.1 + wide * 0.25)} fill="none" {...line} strokeWidth={3.5} /></>}
  </g>
); };
const blinkOf = (t: number, s: number) => { const c = (t + s) % 3.3; return c < 0.2 ? Math.sin((c / 0.2) * Math.PI) : 0; };
const Cart: React.FC<{roll?: number; sq?: number}> = ({roll = 0, sq = 0}) => (
  <g {...line}>
    <path d={`M-22 -30L22 -${36 - sq * 6}L-22 -${42 - sq * 10}L22 -${50 - sq * 14}`} fill="none" stroke={LINE} strokeWidth={9} /><path d={`M-22 -30L22 -${36 - sq * 6}L-22 -${42 - sq * 10}L22 -${50 - sq * 14}`} fill="none" stroke="#dfe9f2" strokeWidth={4} />
    <rect x={-66} y={-32} width={132} height={15} rx={6} fill="url(#cBrass)" />
    {[-42, 42].map((x) => <g key={x} transform={`translate(${x} -13) rotate(${roll})`}><circle r={13} fill="url(#cRed)" /><path d="M-9 0H9M0 -9V9" stroke="#fff3d3" strokeWidth={3} /></g>)}
  </g>
);
const Arm: React.FC<{x: number; y: number; a: number; fill: string; hoof: string; l?: number}> = ({x, y, a, fill, hoof, l = 62}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} {...line}><path d={`M0 0V${l}`} stroke={LINE} strokeWidth={27} /><path d={`M0 0V${l}`} stroke={fill} strokeWidth={18} /><circle r={8} fill="url(#cBrass)" strokeWidth={3} /><ellipse cy={l + 5} rx={16} ry={14} fill={hoof} /></g>
);
export type Toy = {t: number; x: number; y: number; s?: number; rot?: number; sq?: number; lx?: number; ly?: number; roll?: number; seed?: number};
export type GoatP = {slip?: number; mood?: 'smug' | 'shock' | 'shut' | 'soft' | 'dizzy'; meh?: number; wave?: number; helmet?: number; cream?: number; armL?: number; armR?: number; cart?: boolean; turn?: number};
/** the vain goat: 0,0 = under his wheels. meh 0..1 opens the mouth, wave = -1..1 swings the raised hoof (undefined = both down) */
export const Goat: React.FC<Toy & GoatP> = ({t, x, y, s = 1, rot = 0, sq = 0, lx = 0, ly = 0, roll = 0, mood = 'smug', meh = 0, wave, helmet = 0, slip = 0, cream = 0, armL = 14, armR = -14, cart = true, turn = 0}) => {
  const shock = mood === 'shock', b = blinkOf(t, 0.7), lid = mood === 'smug' ? Math.max(0.36, b) : mood === 'soft' ? Math.max(0.22, b) : 0, br = shock ? -13 : mood === 'smug' ? 0 : -5, hx = turn * 8;
  return (
    <g data-toy="goat" transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * (1 + sq * 0.35)} ${s * (1 - sq)})`}>
      {cart && <Cart roll={roll} sq={sq} />}
      <g {...line}>
        <Arm x={-46} y={-122} a={armL} fill="#f3d58c" hoof="#6d3b1d" />
        <path d="M-56 -50C-70 -96 -46 -146 0 -146C46 -146 70 -96 56 -50Q0 -38 -56 -50Z" fill="url(#cGoat)" />
        <path d="M-32 -58C-38 -92 -24 -122 0 -122C24 -122 38 -92 32 -58Q0 -50 -32 -58Z" fill="#fff8e2" stroke="#c99643" strokeWidth={3} />
        {[-46, 46].map((q) => <circle key={q} cx={q} cy={-72} r={4.5} fill="#a86a20" stroke="none" />)}
        <path d="M-40 -118C-46 -104 -48 -92 -48 -82" stroke="#fffef4" strokeWidth={6} fill="none" />
        <Arm x={46} y={-122} a={wave === undefined ? armR : -148 + wave * 26} fill="#f3d58c" hoof="#6d3b1d" />
      </g>
      <g transform={`translate(${hx} ${-196 - meh * 5}) rotate(${turn * 6})`} {...line}>
        {/* horns */}
        {[-1, 1].map((d) => <g key={d} transform={`scale(${d} 1)`}><path d="M10 -40C14 -84 46 -112 88 -96C62 -92 48 -70 44 -34Z" fill="url(#cHorn)" /><path d="M22 -58L38 -50M34 -78L50 -64M54 -92L62 -80" stroke="#8a5218" strokeWidth={3.5} fill="none" /></g>)}
        {[-1, 1].map((d) => <g key={d} transform={`scale(${d} 1) rotate(${(shock ? -22 : 8) + sn(t, 3.7, d * 0.1) * 3} 38 -18)`}><path d="M36 -26C60 -40 88 -28 92 -8C74 0 52 -2 38 -8Z" fill="url(#cGoat)" /><path d="M48 -20C62 -28 76 -20 80 -11C68 -7 56 -8 48 -12Z" fill="#f4a79a" stroke="none" /></g>)}
        <path d="M-46 -20C-48 -50 -24 -60 0 -60C24 -60 48 -50 46 -20C45 2 36 14 34 32C30 54 -30 54 -34 32C-36 14 -45 2 -46 -20Z" fill="url(#cGoat)" />
        {/* beard */}
        <path d={`M-17 46Q-14 ${76 + meh * 8} ${3 + sn(t, 2.3) * 4} ${88 + meh * 10}Q16 ${70 + meh * 8} 17 46Z`} fill="#fffdf2" />
        <path d="M-32 30C-34 8 34 8 32 30C30 54 -30 54 -32 30Z" fill="#fff8e6" strokeWidth={3.5} />
        <path d="M-14 17Q0 12 14 17Q9 28 0 28Q-9 28 -14 17Z" fill="#c9665a" strokeWidth={3} />
        {meh > 0.05 ? <ellipse cx={0} cy={39} rx={13 + meh * 3} ry={2 + meh * 9} fill="#7a2530" strokeWidth={3.5} /> : shock ? <ellipse cx={0} cy={40} rx={8} ry={8} fill="#7a2530" strokeWidth={3.5} /> : <path d={mood === 'smug' ? 'M-15 38Q2 47 18 34' : mood === 'soft' ? 'M-15 37Q0 47 15 37' : 'M-14 41Q-7 36 0 41Q7 46 14 41'} fill="none" />}
        {[-1, 1].map((d) => mood === 'dizzy' ? <path key={d} d={`M${d * 21 - 9} -27L${d * 21 + 9} -9M${d * 21 + 9} -27L${d * 21 - 9} -9`} /> : <Eye key={d} x={d * 21} y={-17} r={15.5} lx={lx} ly={ly} lid={lid} shut={mood === 'shut'} bar wide={shock ? 1 : 0} skin="#ecc97e" />)}
        {[-1, 1].map((d) => <path key={'b' + d} d={mood === 'shut' ? `M${d * 9} -30L${d * 34} -40` : `M${d * 9} ${-40 + br + (shock ? 0 : 3)}Q${d * 22} ${-50 + br} ${d * 36} ${-40 + br}`} fill="none" strokeWidth={5.5} />)}
        {helmet > 0 && <g transform={`translate(0 ${-(1 - helmet) * 210 + slip * 30}) rotate(${(1 - helmet) * -20 + slip * 7})`}>
          <path d="M-52 -34C-50 10 -30 40 0 58C30 40 50 10 52 -34" fill="none" stroke={LINE} strokeWidth={10} /><path d="M-52 -34C-50 10 -30 40 0 58C30 40 50 10 52 -34" fill="none" stroke="#fff3d3" strokeWidth={4} />
          <path d="M-78 -28C-82 -96 -42 -124 0 -124C42 -124 82 -96 78 -28Q0 -44 -78 -28Z" fill="url(#cRed)" /><path d="M-86 -24Q0 -46 86 -24" fill="none" strokeWidth={16} /><path d="M-85 -24Q0 -46 85 -24" fill="none" stroke="#ffd76a" strokeWidth={8} />
          <path d="M-52 -84C-40 -104 -22 -110 -8 -111" stroke="#fff" strokeWidth={8} fill="none" opacity={0.75} /><path d="M0 -124V-46" stroke="#ffd76a" strokeWidth={10} />
        </g>}
      </g>
      <g {...line} transform="translate(0 -140)"><path d="M0 0L-30 -15V15ZM0 0L30 -15V15Z" fill="url(#cRed)" /><circle r={8} fill="#ffd76a" /></g>
      {cream > 0 && <g fill="url(#cCream)" stroke="#eab6a4" strokeWidth={3}><path d="M-52 -92Q-44 -112 -26 -98Q-10 -112 6 -96Q24 -108 34 -92Q56 -96 50 -74Q42 -58 30 -72Q18 -56 4 -72Q-10 -56 -24 -72Q-42 -56 -52 -92Z" /><path d={`M${hx - 24} -262Q${hx - 10} -284 ${hx + 6} -268Q${hx + 26} -278 ${hx + 24} -254Q${hx} -244 ${hx - 24} -262Z`} /><circle cx={hx + 2} cy={-280} r={12} fill="url(#cRed)" stroke={LINE} /></g>}
    </g>
  );
};
export type TigerP = {roar?: number; mood?: 'calm' | 'oops' | 'kind'; armL?: number; armR?: number};
export const Tiger: React.FC<Toy & TigerP> = ({t, x, y, s = 1, rot = 0, sq = 0, lx = 0, ly = 0, roll = 0, roar = 0, mood = 'calm', armL = 16, armR = -16}) => {
  const oops = mood === 'oops', b = blinkOf(t, 1.9), stripe = '#7a3212';
  return (
    <g data-toy="tiger" transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * (1 + sq * 0.35)} ${s * (1 - sq)})`}>
      <path d={`M54 -62C104 -58 118 -96 100 ${-128 + sn(t, 2.1) * 8}`} fill="none" stroke={LINE} strokeWidth={24} strokeLinecap="round" /><path d={`M54 -62C104 -58 118 -96 100 ${-128 + sn(t, 2.1) * 8}`} fill="none" stroke="#f08f28" strokeWidth={15} strokeLinecap="round" />
      <Cart roll={roll} sq={sq} />
      <g {...line}>
        <Arm x={-56} y={-116} a={armL} fill="#f29a34" hoof="url(#cWhite)" />
        <path d="M-64 -50C-78 -98 -56 -142 0 -142C56 -142 78 -98 64 -50Q0 -36 -64 -50Z" fill="url(#cTiger)" />
        <path d="M-34 -56C-40 -88 -26 -114 0 -114C26 -114 40 -88 34 -56Q0 -48 -34 -56Z" fill="url(#cWhite)" strokeWidth={3} />
        <path d="M-66 -96L-44 -90M-69 -74L-46 -70M66 -96L44 -90M69 -74L46 -70" stroke={stripe} strokeWidth={8} fill="none" />
        <Arm x={56} y={-116} a={armR} fill="#f29a34" hoof="url(#cWhite)" />
      </g>
      <g transform={`translate(0 ${-184 - roar * 8}) scale(${1 + roar * 0.12})`} {...line}>
        {[-1, 1].map((d) => <g key={d}><circle cx={d * 50} cy={-46} r={21} fill="url(#cTiger)" /><circle cx={d * 50} cy={-45} r={10} fill="#ffd9c2" strokeWidth={3} /></g>)}
        <path d="M-74 -4C-76 -46 -40 -66 0 -66C40 -66 76 -46 74 -4C72 38 40 54 0 54C-40 54 -72 38 -74 -4Z" fill="url(#cTiger)" />
        <path d="M0 -62V-38M-18 -60L-13 -42M18 -60L13 -42M-72 -14L-52 -9M-72 6L-54 6M72 -14L52 -9M72 6L54 6" stroke={stripe} strokeWidth={8} fill="none" />
        <ellipse cx={-19} cy={22} rx={27} ry={21} fill="url(#cWhite)" strokeWidth={3} /><ellipse cx={19} cy={22} rx={27} ry={21} fill="url(#cWhite)" strokeWidth={3} />
        {roar > 0.05 ? <g><path d={`M-36 ${20}Q0 ${6} 36 ${20}Q${40} ${30 + roar * 46} 0 ${34 + roar * 48}Q${-40} ${30 + roar * 46} -36 20Z`} fill="#8c2430" /><ellipse cx={0} cy={26 + roar * 36} rx={19} ry={11 * roar} fill="#ff8f86" stroke="none" /><path d="M-27 18L-20 36L-12 15ZM27 18L20 36L12 15Z" fill="#fff" strokeWidth={3} /></g>
          : <path d={oops ? 'M-13 36Q0 27 13 36' : 'M-17 28Q-8 38 0 28Q8 38 17 28'} fill="none" />}
        <path d="M-12 4H12L0 16Z" fill="#d9604f" strokeWidth={3.5} />
        {[-1, 1].map((d) => <Eye key={d} x={d * 27} y={-14 - roar * 3} r={14.5} lx={lx} ly={ly} lid={roar > 0.3 ? 0.42 : b} wide={oops ? 1 : 0} skin="#f39a34" />)}
        {[-1, 1].map((d) => <path key={'b' + d} d={roar > 0.2 ? `M${d * 10} -30L${d * 42} -42` : oops ? `M${d * 14} -46Q${d * 28} -52 ${d * 42} -38` : `M${d * 14} -36Q${d * 28} -44 ${d * 42} -36`} fill="none" strokeWidth={5.5} />)}
        <path d="M-40 22L-66 18M-40 29L-64 33M40 22L66 18M40 29L64 33" strokeWidth={2.2} opacity={0.6} />
      </g>
    </g>
  );
};
export const Pigeon: React.FC<{t: number; x: number; y: number; s?: number; face?: number; fly?: number; hat?: number; lid?: number; ly?: number}> = ({t, x, y, s = 1, face = 1, fly = 0, hat, lid = 0, ly = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s * face} ${s})`} {...line} strokeWidth={4}>
    {fly < 0.5 && <path d="M-6 -4V-16M10 -4V-16M-12 0H4M4 0H20" stroke="#e8694f" strokeWidth={5} fill="none" />}
    <path d="M-34 -30L-78 -20L-70 -40Z" fill="#8db2d6" /><path d="M-46 -34C-40 -64 6 -70 34 -58C52 -48 40 -14 6 -14C-22 -14 -40 -20 -46 -34Z" fill="url(#cPigeon)" />
    <path d={fly > 0.5 ? `M-22 -46Q-30 ${-46 - 66 * sn(t, 0.26)} 8 ${-46 - 70 * sn(t, 0.26)}Q18 -50 8 -38Z` : 'M-34 -42C-20 -58 10 -52 16 -36C0 -20 -24 -24 -46 -30Z'} fill="#a9c8e6" />
    <g transform={`rotate(${fly > 0.5 ? 0 : sn(t, 1.4) * 5} 32 -56)`}><path d="M18 -52C18 -96 66 -100 66 -68C66 -54 54 -44 40 -42Z" fill="url(#cPigeon)" /><path d="M22 -56Q36 -46 48 -48" stroke="#4fc0a8" strokeWidth={8} fill="none" /><path d="M64 -72L84 -64L63 -58Z" fill="#f6b23c" />
      <Eye x={50} y={-74} r={8.5} lx={0.4} ly={ly} lid={lid} skin="#dcebf8" />
      {hat !== undefined && <g transform={`translate(44 -91) scale(${Math.cos(hat * Math.PI) || 0.01} 1) rotate(-6)`}><path d="M-24 0H24L20 -16H-20Z" fill="#fff" /><path d="M-23 -3H23" stroke="#2f6fb8" strokeWidth={6} /><path d="M20 -2L38 8L34 -8Z" fill="#2f6fb8" strokeWidth={3} /></g>}</g>
  </g>
);
export const Peacock: React.FC<{t: number; x: number; y: number; s?: number; fan?: number; lx?: number; ly?: number; shock?: number}> = ({t, x, y, s = 1, fan = 1, lx = 0, ly = 0, shock = 0}) => (
  <g data-toy="peacock" transform={`translate(${x} ${y}) scale(${s})`} {...line}>
    {[...Array(9)].map((_, i) => { const a = (i - 4) * (3 + 19 * fan) + sn(t, 2.4, i * 0.1) * 1.5; return <g key={i} transform={`translate(0 -62) rotate(${a})`}><path d="M-10 0C-26 -80 -26 -140 0 -168C26 -140 26 -80 10 0Z" fill={i % 2 ? '#2fae7c' : '#46c795'} strokeWidth={3.5} /><circle cy={-132} r={15} fill="#ffd76a" strokeWidth={3} /><circle cy={-130} r={8} fill="#2466c4" stroke="none" /></g>; })}
    <Cart /><path d="M-40 -48C-46 -92 -22 -112 -14 -150C-10 -186 -28 -206 0 -210C28 -206 10 -186 14 -150C22 -112 46 -92 40 -48Q0 -38 -40 -48Z" fill="url(#cPeacock)" />
    <g transform="translate(0 -206)"><path d="M0 -26V-52M-10 -24L-18 -46M10 -24L18 -46" fill="none" />{[[0, -56], [-20, -50], [20, -50]].map(([a, b]) => <circle key={a} cx={a} cy={b} r={6} fill="#ffd76a" strokeWidth={3} />)}
      <circle r={31} fill="url(#cPeacock)" />{[-1, 1].map((d) => <Eye key={d} x={d * 13} y={-5} r={10.5} lx={lx} ly={ly} lid={shock ? 0 : Math.max(0.25, blinkOf(t, 0.4))} wide={shock} skin="#36b0bd" />)}<path d={`M-9 9H9L0 ${22 + shock * 5}Z`} fill="#f6b23c" strokeWidth={3.5} /></g>
  </g>
);
export const Elephant: React.FC<{t: number; x: number; y: number; s?: number; lx?: number; op?: number}> = ({t, x, y, s = 1, lx = 0}) => (
  <g data-toy="elephant" transform={`translate(${x} ${y}) scale(${s})`} {...line}>
    <Cart /><path d="M-84 -46C-100 -110 -66 -160 0 -160C66 -160 100 -110 84 -46Q0 -30 -84 -46Z" fill="url(#cEle)" />
    <g transform="translate(0 -190)">{[-1, 1].map((d) => <g key={d} transform={`scale(${d} 1) rotate(${sn(t, 2.2) * 5} 40 -10)`}><path d="M36 -44C90 -76 126 -30 112 20C98 54 58 44 40 22Z" fill="url(#cEle)" /><path d="M54 -28C84 -46 102 -18 94 12C84 30 64 26 54 14Z" fill="#ffc6d6" stroke="none" /></g>)}
      <path d="M-56 -8C-58 -52 -30 -66 0 -66C30 -66 58 -52 56 -8C54 28 30 38 0 38C-30 38 -54 28 -56 -8Z" fill="url(#cEle)" />
      <path d={`M0 6C-4 50 ${-8 + sn(t, 2) * 6} 74 ${14 + sn(t, 2) * 8} 92`} fill="none" stroke={LINE} strokeWidth={37} /><path d={`M0 6C-4 50 ${-8 + sn(t, 2) * 6} 74 ${14 + sn(t, 2) * 8} 92`} fill="none" stroke="#b7a3e6" strokeWidth={28} />
      {[-1, 1].map((d) => <Eye key={d} x={d * 27} y={-20} r={11} lx={lx} ly={0} lid={blinkOf(t, 1.2)} skin="#b7a3e6" />)}<path d="M-10 -56Q0 -70 10 -56L0 -40Z" fill="#ffd76a" /></g>
  </g>
);

/* ---- the cake: 0,0 = under the stand. left 2 = whole, 1 = the half that is left, 0 = crumbs ---- */
const Tier: React.FC<{y: number; w: number; h: number}> = ({y, w, h}) => (
  <g {...line}><path d={`M${-w / 2} ${y - h}V${y - 8}Q0 ${y + 14} ${w / 2} ${y - 8}V${y - h}Z`} fill="url(#cPink)" />
    <path d={`M${-w / 2} ${y - h}${[...Array(6)].map((_, i) => `q${w / 24} ${22 + rnd(i + w) * 20} ${w / 12} 6t${w / 12} -6`).join('')}V${y - h}Q0 ${y - h - 24} ${-w / 2} ${y - h}Z`} fill="url(#cCream)" strokeWidth={3.5} />
    {[...Array(5)].map((_, i) => <circle key={i} cx={(i - 2) * w * 0.19} cy={y - 16 + (2 - Math.abs(i - 2)) * 3} r={8} fill="#ffd76a" strokeWidth={3} />)}</g>
);
export const Cake: React.FC<{t: number; x: number; y: number; s?: number; left?: 0 | 1 | 2; goatIn?: number; meh?: number; wob?: number}> = ({t, x, y, s = 1, left = 2, goatIn = 0, meh = 0, wob = 0}) => {
  const id = 'half' + Math.round(x);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} data-cake={left}>
      <g {...line}><path d="M-26 0Q-16 -20 -14 -44H14Q16 -20 26 0Z" fill="url(#cStone)" /><ellipse cy={-46} rx={156} ry={17} fill="url(#cStone)" /></g>
      {left === 0 ? <g fill="#ff9fb4" {...line} strokeWidth={3}>{[...Array(9)].map((_, i) => <circle key={i} cx={(i - 4) * 29 + rnd(i) * 10} cy={-55 - rnd(i * 3) * 5} r={4 + rnd(i * 5) * 8} fill={i % 3 ? '#ffb4c4' : '#fff6e2'} />)}</g> : (
        <g transform={`translate(0 -48) rotate(${wob * 5}) scale(${1 + goatIn * 0.05} ${1 - goatIn * 0.05})`}>
          <clipPath id={id}><rect x={left === 1 ? 0 : -300} y={-500} width={600} height={560} /></clipPath>
          <g clipPath={`url(#${id})`}><Tier y={0} w={250} h={92} /><Tier y={-88} w={186} h={82} />{!goatIn && <><Tier y={-166} w={122} h={70} /><circle cy={-262} r={17} fill="url(#cRed)" {...line} /><path d="M0 -278Q6 -296 20 -300" fill="none" {...line} /></>}</g>
          {left === 1 && !goatIn && <g {...line}><path d="M0 6V-90H0V-236L-14 -228V-170L-22 -164V-86L-30 -80V4Z" fill="#ffe3a6" /><path d="M-28 -40H-2M-20 -124H-2M-12 -200H-2" stroke="#ff8fa8" strokeWidth={7} /></g>}
          {goatIn > 0 && <g {...line}>
            {[-1, 1].map((d) => <g key={d} transform={`translate(0 -186) scale(${d * 1.15} 1.15)`}><path d="M12 6C14 -44 46 -72 88 -56C62 -52 48 -30 44 6Z" fill="url(#cHorn)" /><path d="M24 -18L40 -10M36 -38L52 -24" stroke="#8a5218" strokeWidth={3.5} fill="none" /></g>)}
            <path d="M-108 -160Q-104 -196 -70 -186Q-56 -212 -22 -196Q0 -216 26 -196Q58 -210 70 -186Q106 -194 106 -158Q86 -138 62 -156Q40 -134 14 -154Q-12 -134 -38 -154Q-66 -134 -108 -160Z" fill="url(#cCream)" strokeWidth={4} />
            <circle cx={0} cy={-216 - meh * 7} r={18} fill="url(#cRed)" /><path d={`M0 ${-233 - meh * 7}q6 -18 20 -22`} fill="none" />
            {[-1, 1].map((d) => <Eye key={'e' + d} x={d * 26} y={-116} r={17} lx={0} ly={0} lid={Math.max(0.36, blinkOf(t, 0.7))} bar skin="#ffc4d1" />)}
            {meh > 0.05 ? <ellipse cy={-72} rx={18} ry={3 + meh * 13} fill="#7a2530" /> : <path d="M-15 -72H15" fill="none" />}
          </g>}
        </g>
      )}
    </g>
  );
};
export const Slice: React.FC<{x: number; y: number; s?: number; dome?: number; bite?: boolean}> = ({x, y, s = 1, dome = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...line}><ellipse cy={0} rx={82} ry={13} fill="url(#cStone)" />
    <path d="M-48 -6V-62L46 -44V-4Z" fill="#ffe3a6" /><path d="M-48 -34L46 -24" stroke="#ff8fa8" strokeWidth={9} /><path d="M-52 -60Q-44 -82 -20 -72Q10 -74 48 -44Q30 -34 14 -46Q0 -36 -14 -50Q-30 -40 -52 -60Z" fill="url(#cCream)" /><circle cx={-24} cy={-84} r={13} fill="url(#cRed)" />
    {dome > 0 && <g opacity={dome}><path d="M-74 -4C-80 -96 -40 -126 0 -126C40 -126 80 -96 74 -4Z" fill="#dff4ff" fillOpacity={0.4} /><path d="M-54 -40C-54 -76 -40 -96 -22 -104" stroke="#fff" strokeWidth={8} fill="none" /><circle cy={-134} r={10} fill="url(#cBrass)" /></g>}</g>
);
export const Table: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 620}) => (
  <g transform={`translate(${x} ${y})`} {...line}><path d={`M${-w / 2 + 40} 0L${-w / 2 + 26} 250M${w / 2 - 40} 0L${w / 2 - 26} 250`} stroke={LINE} strokeWidth={24} /><path d={`M${-w / 2 + 40} 0L${-w / 2 + 26} 250M${w / 2 - 40} 0L${w / 2 - 26} 250`} stroke="#fff6e2" strokeWidth={15} />
    <path d={`M${-w / 2} -10H${w / 2}L${w / 2 + 14} 92${[...Array(7)].map(() => `q${-(w + 28) / 28} 26 ${-(w + 28) / 14} 0t${-(w + 28) / 14} 0`).join('')}Z`} fill="#fffaf0" /><path d={`M${-w / 2 - 6} 62H${w / 2 + 6}`} stroke="#ffd15c" strokeWidth={9} /><ellipse cy={-8} rx={w / 2} ry={15} fill="#ffffff" /></g>
);

/* ---- the clock ---- */
export const DX = {tiger: 575, goat: 1345}, FLOOR = 690, BOX = 960, DIAL = {x: 960, y: 262, r: 158};
/** a white enamel number plate */
export const Plate: React.FC<{x: number; y: number; n: number | string; c?: string; k?: number; r?: number; s?: number}> = ({x, y, n, c = NAVY, k = 1, r = 0, s = 60}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`} data-plate={n}><circle r={s + 5} cy={6} fill={NAVY} opacity={0.2} /><circle r={s} fill="url(#cEnamel)" stroke={c} strokeWidth={9} /><circle r={s + 5} fill="none" stroke={LINE} strokeWidth={4} />{[-1, 1].map((d) => <circle key={d} cx={d * (s + 1)} r={5} fill="url(#cBrass)" stroke={LINE} strokeWidth={2.5} />)}<Txt x={0} y={s * 0.5} s={String(n).length > 1 ? s * 1.24 : s * 1.42} c={c}>{n}</Txt></g>
);
export const Door: React.FC<{x: number; open: number; c: string; knob?: number; children?: any}> = ({x, open, c, knob = 0, children}) => {
  const w = 122, h = 340, a = Math.cos(cl(open) * 1.35);
  const leaf = (d: number) => <g key={d} transform={`translate(${d * w} 0) scale(${a} 1) skewY(${d * open * 9})`}><path d={d < 0 ? `M0 0V${-h + 96}C4 ${-h + 40} 70 ${-h} ${w} ${-h}V0Z` : `M0 0V${-h + 96}C-4 ${-h + 40} -70 ${-h} ${-w} ${-h}V0Z`} fill={c} /><rect x={d < 0 ? 26 : -w + 18} y={-h * 0.62} width={w - 44} height={82} rx={10} fill="#fff" opacity={0.28} stroke="none" /><rect x={d < 0 ? 26 : -w + 18} y={-h * 0.3} width={w - 44} height={74} rx={10} fill="#fff" opacity={0.28} stroke="none" /><g transform={`translate(${-d * (w - 15)} ${-h * 0.42}) rotate(${knob * 70})`}><circle r={10} fill="url(#cBrass)" /><path d="M0 0H24" stroke={LINE} strokeWidth={13} /><path d="M0 0H24" stroke="#ffd76a" strokeWidth={7} /></g></g>;
  return (
    <g transform={`translate(${x} ${FLOOR})`} {...line}>
      <path d={`M${-w - 26} 0V${-h + 92}C${-w - 20} ${-h - 14} ${w + 20} ${-h - 14} ${w + 26} ${-h + 92}V0Z`} fill="url(#cStone)" /><path d={`M${-w} 0V${-h + 96}C${-w + 4} ${-h - 32} ${w - 4} ${-h - 32} ${w} ${-h + 96}V0Z`} fill="url(#cIn)" />
      {children}{[-1, 1].map(leaf)}<path d={`M${-w - 26} 0H${w + 26}`} stroke={LINE} strokeWidth={16} /><path d={`M${-w - 26} 0H${w + 26}`} stroke="#ffe9a8" strokeWidth={8} />
    </g>
  );
};
/** the split-flap window; the card falls when the number changes */
export const Flip: React.FC<{x: number; y: number; n: number | string; s?: number; drop?: number}> = ({x, y, n, s = 1, drop = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} data-min={n} {...line}><rect x={-88} y={-58} width={176} height={116} rx={20} fill="url(#cBrass)" /><rect x={-74} y={-46} width={148} height={92} rx={11} fill="#fffef6" strokeWidth={3.5} />
    <g transform={`translate(0 ${(1 - drop) * -8}) scale(1 ${0.6 + 0.4 * drop})`} stroke="none"><Txt x={0} y={35} s={98} c={NAVY}>{n}</Txt></g>{[-81, 81].map((q) => <circle key={q} cx={q} r={6} fill="#c08524" strokeWidth={3} />)}</g>
);
export const Dial: React.FC<{m: number; hot?: number; say?: string}> = ({m, hot = 0, say}) => (
  <g transform={`translate(${DIAL.x} ${DIAL.y})`} {...line}><circle r={DIAL.r + 10} cy={9} fill={NAVY} opacity={0.18} stroke="none" /><circle r={DIAL.r} fill="url(#cBrass)" /><circle r={DIAL.r - 17} fill="#fffaf0" />
    {[...Array(60)].map((_, i) => <path key={i} d={`M0 ${-DIAL.r + 25}V${-DIAL.r + (i % 5 ? 33 : 43)}`} transform={`rotate(${i * 6})`} stroke={i % 5 ? '#b98a3a' : NAVY} strokeWidth={i % 5 ? 3 : 6} />)}
    <g transform={`rotate(${m * 6})`}><path d="M-7 -56L0 -118L7 -56Z" fill={CORAL} strokeWidth={3.5} /></g><g transform={`scale(${1 + hot * 0.13})`}><Flip x={0} y={0} n={say ?? m} s={0.98} /></g></g>
);
/** a mark on the strip: a tiny tiger above, a tiny goat below */
const Mark: React.FC<{who: 'tiger' | 'goat'; m: number; k?: number; y: number; ghost?: boolean}> = ({who, m, k = 1, y}) => (
  <g data-mark={who + ' ' + m} transform={`translate(${at(m)} ${y})`}><g transform={`scale(${k})`} {...line} strokeWidth={3.5}>
    <path d={who === 'tiger' ? 'M0 32V20' : 'M0 -36V-22'} strokeWidth={5} />
    {who === 'tiger' ? <><circle cx={-13} cy={-14} r={7} fill="#f59a2c" /><circle cx={13} cy={-14} r={7} fill="#f59a2c" /><circle r={19} fill="url(#cTiger)" /><path d="M0 -18V-9M-7 -16L-5 -9M7 -16L5 -9" stroke="#7a3212" /><circle cx={-6} cy={-1} r={2.6} fill={LINE} stroke="none" /><circle cx={6} cy={-1} r={2.6} fill={LINE} stroke="none" /><path d="M-5 7Q0 12 5 7" fill="none" strokeWidth={3} /></>
      : <><path d="M-6 -13C-10 -28 -22 -30 -28 -25C-20 -23 -17 -16 -16 -9ZM6 -13C10 -28 22 -30 28 -25C20 -23 17 -16 16 -9Z" fill="url(#cHorn)" strokeWidth={3} /><path d="M-15 -8C-15 -20 15 -20 15 -8C15 8 9 19 0 19C-9 19 -15 8 -15 -8Z" fill="#f7e3ae" /><circle cx={-6} cy={-5} r={2.6} fill={LINE} stroke="none" /><circle cx={6} cy={-5} r={2.6} fill={LINE} stroke="none" /><path d="M-4 8H4" fill="none" strokeWidth={3} /></>}
  </g></g>
);
export const SY = 868;
/** the brass strip of minutes. upto = marks so far; k = how far it is unrolled */
export const Strip: React.FC<{t: number; g: number; upto?: number; k?: number; born?: (m: number) => number; star?: number; flags?: [number, number][]; rest?: number}> = ({t, g, upto = 0, k = 1, born = () => 1, star = 0, flags = [], rest = 0}) => {
  const e = at(0) - 34 + (at(60) + 46 - at(0) + 34) * k, ms = [...Array(Math.max(0, upto) + 1).keys()].filter((m) => m > 0);
  return (
    <g>
      <g {...line}><rect x={at(0) - 34} y={SY - 34} width={e - at(0) + 34} height={76} rx={14} fill={NAVY} opacity={0.18} stroke="none" /><rect x={at(0) - 34} y={SY - 38} width={e - at(0) + 34} height={76} rx={14} fill="url(#cTape)" />
        {rest > 0 && <rect x={at(42)} y={SY - 34} width={at(60) - at(42)} height={68} fill="#ff9d5c" opacity={0.6 * rest} stroke="none" />}
        {[...Array(61).keys()].filter((m) => at(m) < e - 20).map((m) => <path key={m} data-tick={m} d={`M${at(m)} ${SY - 34}V${SY - 34 + (m % 5 ? 11 : 20)}`} stroke="#8a5a1c" strokeWidth={m % 5 ? 3 : 5} />)}
        {k < 1 && <g><circle cx={e} cy={SY} r={52} fill="url(#cTape)" /><path d={`M${e - 24} ${SY}a24 24 0 1 1 24 24a14 14 0 1 1 0 -28`} fill="none" stroke="#a8701f" /></g>}</g>
      {k > 0.08 && <Txt x={at(0)} y={SY + 32} s={50} c="#6b3d12">0</Txt>}{k >= 1 && <Txt x={at(60) - 1} y={SY + 32} s={50 * (1 + 0.3 * bump(t, 0, 0))} c="#6b3d12">60</Txt>}
      {ms.filter((m) => m % 6 === 0).map((m) => <Mark key={'t' + m} who="tiger" m={m} y={SY - 70} k={born(m)} />)}
      {ms.filter((m) => m % g === 0).map((m) => <Mark key={'g' + m} who="goat" m={m} y={SY + 78} k={born(m)} />)}
      {star > 0 && <g transform={`translate(${at(star)} ${SY})`} data-star={star}>{star === 60 ? <circle cx={-1} cy={13} r={55 + 4 * sn(t, 0.8)} fill="none" stroke={CORAL} strokeWidth={11} /> : <><circle r={46 + 4 * sn(t, 0.8)} fill="none" stroke={CORAL} strokeWidth={10} /><Glow x={0} y={0} r={110} c="#fff2a8" o={0.7} /><Spark x={0} y={0} r={36 + 5 * sn(t, 0.6)} c="#fff" /></>}</g>}
      {flags.map(([m, q]) => q > 0 && <g key={m} transform={`translate(${at(m)} ${m > 60 ? SY - 112 : SY - 82}) scale(1 ${q})`} data-flag={m} {...line}><path d={`M0 ${m > 60 ? 20 : -10}V-92`} strokeWidth={8} /><g transform={`scale(${m > 60 || m < 30 ? -1 : 1} 1)`}><path d={`M0 -94H104L${88 + 4 * sn(t, 1)} -56L104 -18H0Z`} fill="url(#cRed)" /></g><Txt x={m > 60 || m < 30 ? -46 : 46} y={-35} s={60} c={CREAM}>{m}</Txt></g>)}
    </g>
  );
};
/** party flags across the wall; blow = -1..1 bends them */
export const Bunting: React.FC<{t: number; y?: number; blow?: number}> = ({t, y = 128, blow = 0}) => (
  <g {...line} strokeWidth={3.5}>{[-1, 1].map((d) => { const x0 = 960 + d * 178, x1 = 960 + d * 715, p = (u: number) => [mix(x0, x1, u), y - 4 + 4 * u * (1 - u) * 52]; return <g key={d}><path d={`M${x0} ${y - 4}Q${(x0 + x1) / 2} ${y + 100} ${x1} ${y - 4}`} fill="none" stroke={LINE} strokeWidth={4} />{[...Array(9)].map((_, i) => { const [a, b] = p((i + 0.5) / 9); return <path key={i} d="M-19 0H19L0 42Z" fill={['#e4583f', '#f2a81d', '#2f8f6b', '#3a7fc4'][i % 4]} transform={`translate(${a} ${b}) rotate(${sn(t, 2.2, i * 0.13) * 6 + blow * d * -78 + (blow ? sn(t, 0.16, i * 0.3) * 12 : 0)})`} />; })}</g>; })}</g>
);
type Side = {out: number; open?: number; knob?: number; x?: number; hide?: boolean};
export const Facade: React.FC<{t: number; g: number; m: number; hot?: number; tiger?: Side & Partial<Toy> & TigerP; goat?: Side & Partial<Toy> & GoatP; blow?: number; strip?: any; plate?: {k?: number; r?: number; hide?: boolean}; mid?: any; children?: any; crash?: boolean}> = ({t, g, m, hot = 0, tiger = {out: 0}, goat = {out: 0}, blow = 0, strip, plate = {}, mid, children}) => {
  const place = (who: 'tiger' | 'goat', o: Side, stop = BOX) => ({x: o.x ?? mix(DX[who], stop, o.out), y: FLOOR - 6, s: mix(0.82, 1.08, cl(o.out * 1.4)), roll: o.out * 500});
  const back4 = (who: 'tiger' | 'goat', o: number, q: any) => q && o < 0.3 ? <g transform={`translate(${-DX[who]} ${-FLOOR})`}>{q}</g> : null;
  const T = tiger.out > 0.01 && !tiger.hide && <g data-out={'tiger'} data-o={tiger.out.toFixed(2)}><Tiger t={t} {...place('tiger', tiger)} {...(({out, open, knob, x, hide, ...q}) => q)(tiger)} /></g>;
  const A = goat.out > 0.01 && !goat.hide && <g data-out={'goat'} data-o={goat.out.toFixed(2)}><Goat t={t} {...place('goat', goat)} {...(({out, open, knob, x, hide, ...q}) => q)(goat)} /></g>;
  return (
    <g>
      <Bunting t={t} blow={blow} /><Dial m={m} hot={hot} />
      <Door x={DX.tiger} open={Math.max(tiger.open ?? 0, cl(tiger.out * 3))} knob={tiger.knob} c="#ff9a55">{back4('tiger', tiger.out, T)}</Door><Door x={DX.goat} open={Math.max(goat.open ?? 0, cl(goat.out * 3))} knob={goat.knob} c="url(#cDoor)">{back4('goat', goat.out, A)}</Door>
      <Plate x={DX.tiger} y={298} n={6} c="#c4541a" />{!plate.hide && <Plate x={DX.goat} y={298} n={g} c="#17708a" k={plate.k ?? 1} r={plate.r ?? 0} />}
      {/* the balcony, with a rail to each door */}
      <g {...line}><path d={`M${DX.tiger + 120} ${FLOOR}H${DX.goat - 120}`} stroke={LINE} strokeWidth={18} /><path d={`M${DX.tiger + 120} ${FLOOR}H${DX.goat - 120}`} stroke="#ffd76a" strokeWidth={9} />
        <path d={`M${BOX - 178} ${FLOOR}H${BOX + 178}L${BOX + 150} ${FLOOR + 34}Q${BOX + 60} ${FLOOR + 52} ${BOX + 44} ${FLOOR + 96}H${BOX - 44}Q${BOX - 60} ${FLOOR + 52} ${BOX - 150} ${FLOOR + 34}Z`} fill="url(#cStone)" /></g>
      {tiger.out >= 0.3 && T}{goat.out >= 0.3 && A}{mid}
      <g {...line} strokeWidth={4}>{[...Array(9)].map((_, i) => <path key={i} d={`M${BOX - 168 + i * 42} ${FLOOR + 4}V${FLOOR - 30}`} stroke="#c08524" strokeWidth={8} />)}<rect x={BOX - 186} y={FLOOR - 40} width={372} height={13} rx={6} fill="url(#cBrassH)" /><rect x={BOX - 190} y={FLOOR + 2} width={380} height={15} rx={6} fill="url(#cStone)" /></g>
      {strip}{children}
    </g>
  );
};
/** the camera on the painted wall: never shows its edge */
export const Wall: React.FC<{v: V; id?: string; warm?: number; children?: any; over?: any}> = ({v, id = 'tower', warm = 0, children, over}) => {
  const z = Math.max(0.93, v.z), cx = cl(v.cx, -94 + 960 / z, 2014 - 960 / z), cy = cl(v.cy, -52 + 540 / z, 1132 - 540 / z);
  return (
    <g><Paint /><g transform={`translate(960 540) scale(${z}) translate(${-cx} ${-cy})`}><Pic id={id} x={-96} y={-54} w={2112} />{warm > 0 && <><linearGradient id="cDusk" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ff93a6" /><stop offset="1" stopColor="#ffbe5c" /></linearGradient><rect x={-96} y={-54} width={2112} height={1190} fill="url(#cDusk)" opacity={0.7} style={{mixBlendMode: 'color'}} /><rect x={-96} y={-54} width={2112} height={1190} fill="url(#cDusk)" opacity={warm * 0.5} /></>}{children}{warm > 0 && <rect x={-96} y={-54} width={2112} height={1190} fill="#ffe3c4" opacity={0.4} style={{mixBlendMode: 'multiply'}} />}</g>{over}</g>
  );
};
/** the impact: a star burst and flying bolts */
export const Bang: React.FC<{t: number; a: number; x: number; y: number; r?: number}> = ({t, a, x, y, r = 300}) => {
  const d = t - a;
  if (d < 0 || d > 0.9) return null;
  const k = eo(cl(d / 0.18)), o = 1 - cl((d - 0.35) / 0.4), pts = (q: number) => [...Array(28)].map((_, i) => { const R = (i % 2 ? 0.55 : 1) * q * (0.85 + rnd(i) * 0.3), g = (i / 28) * Math.PI * 2; return `${Math.cos(g) * R},${Math.sin(g) * R}`; }).join(' ');
  return (
    <g transform={`translate(${x} ${y})`}><g opacity={o}><polygon points={pts(r * k)} fill="#ffd23a" stroke={CORAL} strokeWidth={10} strokeLinejoin="round" /><polygon points={pts(r * 0.68 * k)} fill="#fffbe6" /></g>
      {[...Array(12)].map((_, i) => { const g = (i / 12) * Math.PI * 2 + rnd(i), q = 900 * d; return <g key={i} transform={`translate(${Math.cos(g) * q * (0.6 + rnd(i * 3) * 0.6)} ${Math.sin(g) * q * 0.7 + 700 * d * d}) rotate(${d * 900})`} opacity={1 - cl((d - 0.6) / 0.3)}><path d="M-9 -5L0 -10L9 -5V5L0 10L-9 5Z" fill="#ffd76a" stroke={LINE} strokeWidth={3} /></g>; })}</g>
  );
};
/** a cloth banner on two cords; the words are printed on it */
export const Cloth: React.FC<{t: number; x: number; y: number; rows: string[]; s?: number; k?: number; r?: number; cords?: boolean; c?: string}> = ({t, x, y, rows, s = 100, k = 1, r = 0, cords}) => {
  const w = Math.max(...rows.map((q) => widthOf(q, s))) + s * 1.3, h = s * (0.75 + rows.length * 1.12), f = (u: number) => sn(t, 2.4, u) * 7;
  return k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k} 1)`} {...line} strokeWidth={5.5}>
      <path d={`M${-w / 2} ${-h / 2}C${-w / 4} ${-h / 2 + 18 + f(0)} ${w / 4} ${-h / 2 - 14 + f(0.3)} ${w / 2} ${-h / 2}V${h / 2}C${w / 4} ${h / 2 - 14 + f(0.3)} ${-w / 4} ${h / 2 + 18 + f(0)} ${-w / 2} ${h / 2}Z`} transform="translate(0 13)" fill={NAVY} opacity={0.17} stroke="none" />
      <path d={`M${-w / 2} ${-h / 2}C${-w / 4} ${-h / 2 + 18 + f(0)} ${w / 4} ${-h / 2 - 14 + f(0.3)} ${w / 2} ${-h / 2}V${h / 2}C${w / 4} ${h / 2 - 14 + f(0.3)} ${-w / 4} ${h / 2 + 18 + f(0)} ${-w / 2} ${h / 2}Z`} fill="url(#cCloth)" />
      <path d={`M${-w / 2 + 14} ${-h / 2 + 18}C${-w / 4} ${-h / 2 + 36 + f(0)} ${w / 4} ${-h / 2 + 4 + f(0.3)} ${w / 2 - 14} ${-h / 2 + 18}M${-w / 2 + 14} ${h / 2 - 18}C${-w / 4} ${h / 2 + f(0)} ${w / 4} ${h / 2 - 32 + f(0.3)} ${w / 2 - 14} ${h / 2 - 18}`} fill="none" stroke="#ffd76a" strokeWidth={4} strokeDasharray="14 9" />
      {cords && [-1, 1].map((d) => <g key={'c' + d}><path d={`M${(d * w) / 2 - d * 16} ${-h / 2 + 18}V-1100`} strokeWidth={9} /><path d={`M${(d * w) / 2 - d * 16} ${-h / 2 + 18}V-1100`} stroke="#f0d9a6" strokeWidth={4} /></g>)}
      {[-1, 1].map((d) => <circle key={d} cx={(d * w) / 2 - d * 16} cy={-h / 2 + 18} r={8} fill="url(#cBrass)" strokeWidth={3} />)}
      {rows.map((q, i) => <Txt key={i} x={0} y={(i - (rows.length - 1) / 2) * s * 1.12 + s * 0.35} s={s} c={CREAM}>{q}</Txt>)}
    </g>
  );
};

/* ---- wheels inside the clock: n teeth, taken `by` at a time by a small gear ---- */
export const GROUP = ['#ef5b43', '#2f9ed0', '#f2a81d', '#8a5bd0'];
/** done = how many groups are caught so far (may be a fraction); left-over teeth turn pale and shiver */
export const Wheel: React.FC<{t: number; x: number; y: number; r: number; n: number; by: number; done: number; spin?: number; fail?: number}> = ({t, x, y, r, n, by, done, spin = 0, fail = 0}) => {
  const groups = Math.floor(n / by);
  return (
    <g transform={`translate(${x} ${y}) rotate(${spin})`} data-wheel={n} data-by={by} {...line}><circle r={r + 6} cy={10} fill={NAVY} opacity={0.14} stroke="none" />
      {[...Array(n)].map((_, i) => { const g = Math.floor(i / by), on = g < groups && done >= g + 0.6, over = g >= groups && fail > 0; return <g key={i} data-tooth={i} transform={`rotate(${(i + 0.5) * (360 / n)}) translate(${over ? sn(t, 0.18) * 5 * fail : 0} ${-r - 20 - (on ? 9 : 0)})`}><path d="M-30 40L-23 -24Q0 -38 23 -24L30 40Z" fill={over ? '#ffffff' : on ? GROUP[g % 4] : 'url(#cBrass)'} /><path d="M-13 -16L-17 26" stroke="#fff" strokeWidth={5} opacity={0.5} />{over && <><circle cx={-7} cy={-4} r={3.2} fill={LINE} stroke="none" /><circle cx={7} cy={-4} r={3.2} fill={LINE} stroke="none" /><path d="M-6 9Q0 4 6 9" fill="none" strokeWidth={3} /></>}</g>; })}
      <circle r={r} fill="url(#cBrass)" /><circle r={r - 26} fill="#fffaf0" />{[...Array(n)].map((_, i) => <circle key={i} cy={-r + 13} r={5} transform={`rotate(${(i + 0.5) * (360 / n)})`} fill="#a86a20" stroke="none" />)}
    </g>
  );
};
/** the small gear that carries a number and hops round a wheel */
export const Small: React.FC<{t: number; x: number; y: number; n: number; s?: number; r?: number; sad?: number}> = ({t, x, y, n, s = 1, r = 0, sad = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} data-small={n} {...line}><g transform={`rotate(${r})`}>{[...Array(10)].map((_, i) => <rect key={i} x={-10} y={-72} width={20} height={26} rx={5} fill="url(#cRed)" transform={`rotate(${i * 36})`} />)}<circle r={56} fill="url(#cRed)" /></g><circle r={43} fill="#fffaf0" /><Txt x={0} y={24 + sad * 2 * sn(t, 0.2)} s={70} c={NAVY}>{n}</Txt></g>
);
/** a brass tape with numbers stamped at their true distance: x = x0 + m * k */
export const Tape: React.FC<{t: number; y: number; x0: number; k: number; nums: [number, number][]; s: number; end: number; hot?: (m: number) => number; c: string; who: string}> = ({t, y, x0, k, nums, s, end, hot = () => 0, c, who}) => end < x0 + 24 ? null : (
  <g {...line}><rect x={x0 - 20} y={y - 72} width={Math.max(30, end - x0 + 20)} height={150} rx={10} fill={NAVY} opacity={0.15} stroke="none" /><path d={`M${x0 - 20} ${y - 75}H${end}q${14 + 3 * sn(t, 2)} 38 0 75t0 75H${x0 - 20}Z`} fill="url(#cTape)" /><path d={`M${x0} ${y - 58}H${end - 8}M${x0} ${y + 58}H${end - 8}`} stroke="#b9822c" strokeWidth={4} strokeDasharray="3 15" />
    {nums.map(([m, p]) => p > 0 && <g key={m} data-tape={who + ' ' + m} transform={`translate(${x0 + m * k} ${y}) scale(${p * (1 + 0.16 * hot(m))})`}>{hot(m) > 0 && <circle r={s * 0.86} fill="#fffef6" stroke={CORAL} strokeWidth={8} opacity={cl(hot(m) * 2)} />}<Txt x={0} y={s * 0.35} s={s} c={c}>{m}</Txt></g>)}</g>
);
void X0; void STEP; void ei; void INK;
