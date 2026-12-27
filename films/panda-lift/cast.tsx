// The cast, the lift and the places of this film. Ira and the places are painted (pictures.json). The lift, the panda, the frogs,
// hens, elephant, ant and whale are drawn here, in the paintings' own manner: brown outline, light from the upper left, crisp shade.
import React from 'react';
import {PaintedFace, type Head} from './faces';
import {Pic, back, blink, cl, eio, eo, hOf, kf, mix, pr, rnd, sc, sn, type Mood, type P, type View} from '@kit';
import {Txt, fit} from './text';

export const INK = '#432824';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
/** 0 before a, up in the middle, 0 after b */
export const bump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));
/** a spring that is hit at a: starts at 1 and wobbles down to 0 */
export const boing = (t: number, a: number, f = 3, d = 5) => (t < a ? 0 : Math.cos((t - a) * f * Math.PI * 2) * Math.exp(-(t - a) * d));
const uid = () => React.useId().replace(/\W/g, '');

/* ==== MEASURED on the painted pictures at full size. Measure again if the sheets are ever bought again. ==== */
const SKIN = '#cf8c5e';
export const HEADS = {
  iracount: {x: 356, y: 388, r: 150, nose: 66, lips: 112, skin: SKIN, build: 'child'},
  irafive: {x: 571, y: 388, r: 150, nose: 66, lips: 112, tilt: 5, skin: SKIN, build: 'child'},
  iraup: {x: 524, y: 372, r: 146, nose: 60, lips: 106, turn: 24, tilt: -9, skin: SKIN, build: 'child'},
  iraears: {x: 440, y: 388, r: 144, nose: 66, lips: 112, skin: SKIN, build: 'child'},
  irathink: {x: 296, y: 376, r: 146, nose: 62, lips: 104, tilt: -6, skin: SKIN, build: 'child'},
  iracheer: {x: 572, y: 388, r: 146, nose: 66, lips: 112, skin: SKIN, build: 'child'},
} satisfies Record<string, Head>;
export type IraId = keyof typeof HEADS;
/** the pixel between the feet */
const FOOT: Record<IraId, number> = {iracount: 356, irafive: 552, iraup: 505, iraears: 440, irathink: 290, iracheer: 572};
/* ============================================================================================================ */
/** x,y = between the feet, h = her height. She never travels: she is always in her own small cabin and acts with lean, dip and poses */
export const Ira: React.FC<{t: number; id: IraId; x: number; y: number; h?: number; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; lean?: number; dip?: number}> = ({t, id, x, y, h = 430, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0, lean = 0, dip = 0}) => {
  const W = 1 / sc(id, 1), H = hOf(id, W), k = h / 2095;
  return (
    <g transform={`translate(${x} ${y}) skewX(${-lean}) scale(${k * (1 + dip * 0.4)} ${k * (1 - dip) * (1 + sn(t, 2.8) * 0.004)}) translate(${-FOOT[id]} ${-H})`}>
      <Pic id={id} x={0} y={0} w={W} />
      <PaintedFace t={t} head={HEADS[id]} mood={mood} was={was} p={pr(t, since, since + 0.2, eio)} lx={lx} ly={ly} seed={0.4} />
    </g>
  );
};

/* ---- colours; one <Paint/> in every scene ---- */
const G2: React.FC<{id: string; c: string[]}> = ({id, c}) => <radialGradient id={id} cx=".34" cy=".24" r=".95">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</radialGradient>;
const V2: React.FC<{id: string; c: string[]; h?: boolean}> = ({id, c, h}) => <linearGradient id={id} x1="0" x2={h ? 1 : 0} y1="0" y2={h ? 0 : 1}>{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</linearGradient>;
export const Paint: React.FC = () => (
  <defs>
    <V2 id="brass" c={['#fff3bd', '#efc055', '#c08a2b']} /><V2 id="brassH" h c={['#d09a35', '#fff0b0', '#c89030']} />
    <V2 id="coral" c={['#ff9480', '#ec6350', '#c64537']} /><V2 id="glass" c={['#d9f4fc', '#bfe8f7', '#e6f7ee']} />
    <V2 id="wains" c={['#fff6e2', '#ffe6bd', '#f4cf94']} /><V2 id="cream" c={['#fffdf4', '#f9ecd2']} />
    <G2 id="rust" c={['#f79a55', '#d9642c', '#a8421a']} /><G2 id="dark" c={['#7a4a3c', '#55302a', '#38201f']} /><G2 id="white" c={['#ffffff', '#fff6e6', '#ecd6bd']} />
    <G2 id="frog0" c={['#c6ee7c', '#7cc84a', '#4c9a35']} /><G2 id="frog1" c={['#a5ecb4', '#4fc08a', '#2b8d69']} /><G2 id="frog2" c={['#e0ee72', '#b1cc3c', '#7d9a26']} />
    <G2 id="hen0" c={['#ffffff', '#fbeedb', '#dfc5a6']} /><G2 id="hen1" c={['#f2b36e', '#cf7f3d', '#9c5325']} />
    <G2 id="ele" c={['#c9c6e6', '#a09cc9', '#7571a4']} /><G2 id="ele2" c={['#d7d3ef', '#b3afd8', '#8c88bb']} /><G2 id="ear" c={['#ffd0d6', '#f3a3b3', '#d98199']} />
    <G2 id="ant" c={['#e2664c', '#a8322c', '#6d1c22']} /><V2 id="whale" c={['#8fd4f5', '#4f9fe0', '#3577c4']} /><V2 id="wbelly" c={['#ffffff', '#dff2fb', '#b5dcf0']} />
    <V2 id="sky" c={['#5fb4ea', '#a5daf5', '#dff4fb']} /><V2 id="sea" c={['#3f9fd2', '#58c6d3', '#8fe0d8']} /><V2 id="shaft" h c={['#e6dccb', '#fffaf0', '#fffdf7', '#efe5d3']} />
    <linearGradient id="leg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#a39fce" stopOpacity="0" /><stop offset=".55" stopColor="#a5a1d0" /><stop offset="1" stopColor="#b7b3dc" /></linearGradient>
    <radialGradient id="spot"><stop offset="0" stopColor="#fffbd0" stopOpacity=".95" /><stop offset=".6" stopColor="#fff2a0" stopOpacity=".45" /><stop offset="1" stopColor="#fff2a0" stopOpacity="0" /></radialGradient>
    <linearGradient id="beam" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fffbd0" stopOpacity=".85" /><stop offset="1" stopColor="#fffbd0" stopOpacity=".12" /></linearGradient>
  </defs>
);
const S = {stroke: INK, strokeWidth: 5, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;

/* ---- arms, legs, trunks and tails ---- */
const Limb: React.FC<{a: P; b: P; k?: number; w: number; c: string}> = ({a, b, k = 0.2, w, c}) => {
  const d = `M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2 - (b[1] - a[1]) * k} ${(a[1] + b[1]) / 2 + (b[0] - a[0]) * k} ${b[0]} ${b[1]}`;
  return <g fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={w + 9} /><path d={d} stroke={c} strokeWidth={w} /></g>;
};
type Tube = {c: P[]; l: P[]; r: P[]; n: P[]; w: number[]};
const tube = (p0: P, c1: P, c2: P, p1: P, w0: number, w1: number, n = 22): Tube => {
  const o: Tube = {c: [], l: [], r: [], n: [], w: []};
  for (let i = 0; i <= n; i++) {
    const u = i / n, v = 1 - u, f = (k: 0 | 1) => v ** 3 * p0[k] + 3 * u * v * v * c1[k] + 3 * u * u * v * c2[k] + u ** 3 * p1[k];
    const g = (k: 0 | 1) => 3 * v * v * (c1[k] - p0[k]) + 6 * u * v * (c2[k] - c1[k]) + 3 * u * u * (p1[k] - c2[k]);
    const x = f(0), y = f(1), L = Math.hypot(g(0), g(1)) || 1, nx = -g(1) / L, ny = g(0) / L, w = mix(w0, w1, u) / 2;
    o.c.push([x, y]); o.l.push([x + nx * w, y + ny * w]); o.r.push([x - nx * w, y - ny * w]); o.n.push([nx, ny]); o.w.push(w);
  }
  return o;
};
const f1 = (p: P) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
const skinOf = (q: Tube, a = 0, b = q.c.length - 1) => 'M' + q.l.slice(a, b + 1).map(f1).join('L') + 'L' + q.r.slice(a, b + 1).reverse().map(f1).join('L') + 'Z';

/* ---- eyes for everything drawn here ---- */
export type Feel = 'calm' | 'happy' | 'laugh' | 'shock' | 'sly' | 'worry' | 'wink' | 'shut' | 'squint';
export const Eyes: React.FC<{t: number; x?: number; y: number; r: number; gap: number; lx?: number; ly?: number; feel?: Feel; skin: string; seed?: number; white?: string; steady?: boolean}> = ({t, steady, x = 0, y, r, gap, lx = 0, ly = 0, feel = 'calm', skin, seed = 0, white = '#fffdf6'}) => {
  const id = uid();
  return (
    <g transform={`translate(${x} ${y})`}>
      {[-1, 1].map((d) => {
        const arc = feel === 'laugh' || (feel === 'wink' && d > 0), line = feel === 'shut' || feel === 'squint', R = r * (feel === 'shock' ? 1.2 : 1), b = steady ? 0 : blink(t, seed);
        const lid = Math.max(feel === 'sly' || (feel === 'wink' && d < 0) ? 0.34 : feel === 'worry' ? 0.12 : 0, b), pu = R * (feel === 'shock' ? 0.36 : 0.62);
        const px = cl(lx, -1, 1) * R * 0.34, py = cl(ly, -1, 1) * R * 0.34;
        return (
          <g key={d} transform={`translate(${d * gap} 0)`}>
            {arc || line || b > 0.9 ? (
              feel === 'squint' ? <path d={`M${-d * R * 0.7} ${-R * 0.55}L${d * R * 0.55} 0L${-d * R * 0.7} ${R * 0.55}`} transform={`scale(-1 1)`} fill="none" {...S} strokeWidth={r * 0.3} />
              : <path d={arc ? `M${-R * 0.9} ${R * 0.35}Q0 ${-R * 0.95} ${R * 0.9} ${R * 0.35}` : `M${-R * 0.9} 0Q0 ${R * 0.7} ${R * 0.9} 0`} fill="none" {...S} strokeWidth={r * 0.3} />
            ) : (
              <g>
                <clipPath id={id + d}><circle r={R} /></clipPath>
                <circle r={R} fill={white} />
                <g clipPath={`url(#${id + d})`}>
                  <circle cx={px} cy={py} r={pu} fill="#2a1a1c" /><circle cx={px} cy={py + pu * 0.35} r={pu * 0.55} fill="#6a3b25" /><circle cx={px} cy={py} r={pu * 0.5} fill="#160d10" />
                  <circle cx={px - pu * 0.36} cy={py - pu * 0.4} r={pu * 0.32} fill="#fff" /><circle cx={px + pu * 0.38} cy={py + pu * 0.36} r={pu * 0.15} fill="#fff" />
                  <g transform={`rotate(${feel === 'worry' ? d * 14 : feel === 'sly' ? d * -10 : 0})`}><rect x={-2 * R} y={-3 * R} width={4 * R} height={2 * R + 2 * R * lid} fill={skin} />{lid > 0.05 && <path d={`M${-2 * R} ${-R + 2 * R * lid}H${2 * R}`} stroke={INK} strokeWidth={r * 0.2} />}</g>
                  {feel === 'happy' && <ellipse cy={R * 1.75} rx={R * 1.5} ry={R * 1.05} fill={skin} />}
                </g>
                <circle r={R} fill="none" stroke={INK} strokeWidth={r * 0.17} />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};
/** a mouth: curve (minus = sad), open 0..1 */
const Mouth: React.FC<{x?: number; y: number; w: number; c?: number; open?: number; teeth?: boolean; lw?: number}> = ({x = 0, y, w, c = 0.3, open = 0, teeth, lw = 5}) => {
  const id = uid(), up = `M${-w / 2} 0Q0 ${w * c} ${w / 2} 0`, low = `Q0 ${w * c + w * 1.25 * open} ${-w / 2} 0Z`;
  return (
    <g transform={`translate(${x} ${y})`} {...S} strokeWidth={lw}>
      {open > 0.04 ? (
        <g>
          <clipPath id={id}><path d={up + low} /></clipPath>
          <g clipPath={`url(#${id})`} stroke="none"><rect x={-w} y={-w} width={2 * w} height={3 * w} fill="#7d2236" /><ellipse cy={w * c * 0.5 + w * 0.68 * open} rx={w * 0.3} ry={w * 0.22 * open + 1} fill="#ff8a86" />{teeth && <path d={`M${-w / 2} -4Q0 ${w * c - 4} ${w / 2} -4V${w * 0.13}Q0 ${w * c + w * 0.17} ${-w / 2} ${w * 0.13}Z`} fill="#fffdf6" />}</g>
          <path d={up + low} fill="none" />
        </g>
      ) : <path d={up} fill="none" />}
    </g>
  );
};

/* ---- the red panda who runs the lift: rust-red, white marks, dark legs, a ringed tail. 0,0 = between his feet; about 245 high ---- */
export type PandaP = {x?: number; y?: number; s?: number; a?: number; flip?: boolean; l?: P; r?: P; feel?: Feel; talk?: number; grin?: number; sad?: number; lx?: number; ly?: number; head?: number; tail?: number; stretch?: number; hang?: boolean; hx?: number};
export const Panda: React.FC<PandaP & {t: number}> = ({t, x = 0, y = 0, s = 1, a = 0, flip, l = [-62, -52], r = [62, -52], feel = 'calm', talk = 0, grin = 0.3, sad = 0, lx = 0, ly = 0, head = 0, tail = 0, stretch = 0, hang, hx = 0}) => {
  const g = hang ? -1 : 1, tw = sn(t, 1.9) * 16 + tail * 60;
  const T = tube([36, -34], [120, -10], [150 + tw * 0.5, -60 - tail * 40], [128 + tw, -168 * (hang ? 0.7 : 1)], 34, 52, 24);
  const breathe = 1 + sn(t, 2.4) * 0.012;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s}) scale(${1 - stretch * 0.14} ${(1 + stretch * 0.22) * breathe})`}>
      <path d={skinOf(T)} fill={INK} stroke={INK} strokeWidth={9} strokeLinejoin="round" /><circle cx={T.c[24][0]} cy={T.c[24][1]} r={30} fill={INK} /><circle cx={T.c[24][0]} cy={T.c[24][1]} r={25.5} fill="#8a3a1c" />
      {[...Array(8)].map((_, i) => <path key={i} d={skinOf(T, i * 3, i * 3 + 3)} fill={i % 2 ? '#8a3a1c' : '#ee9250'} />)}
      {[-1, 1].map((d) => <g key={d}><path d={`M${d * 30} -46L${d * 32} -12`} stroke={INK} strokeWidth={45} strokeLinecap="round" /><path d={`M${d * 30} -46L${d * 32} -12`} stroke="#55302a" strokeWidth={36} strokeLinecap="round" /><ellipse cx={d * 36} cy={-6} rx={25} ry={12} fill="url(#dark)" {...S} strokeWidth={4.5} /></g>)}
      <path d="M-56 -46C-62 -96 -42 -128 0 -128C42 -128 62 -96 56 -46C50 -16 -50 -16 -56 -46Z" fill="url(#rust)" {...S} />
      <path d="M-32 -44C-36 -84 -22 -108 0 -108C22 -108 36 -84 32 -44C26 -24 -26 -24 -32 -44Z" fill="url(#dark)" opacity={0.92} />
      {/* a small navy waistcoat with gold buttons */}
      <path d="M-55 -58C-60 -98 -44 -126 -14 -127L-6 -52C-18 -36 -46 -38 -55 -58ZM55 -58C60 -98 44 -126 14 -127L6 -52C18 -36 46 -38 55 -58Z" fill="#23538f" {...S} strokeWidth={4} />{[-76, -58].map((q) => <circle key={q} cx={-15} cy={q} r={4.5} fill="#ffd65c" stroke={INK} strokeWidth={2} />)}
      {([[l, -1], [r, 1]] as [P, number][]).map(([h, d]) => <g key={d}><Limb a={[d * 46, -104]} b={h} k={d * (h[1] < -110 ? -0.18 : 0.22)} w={27} c="#55302a" /><circle cx={h[0]} cy={h[1]} r={17} fill="url(#dark)" {...S} strokeWidth={4.5} /></g>)}
      <g transform={`translate(${hx} -126) rotate(${head}) translate(0 -42)`}>
        {[-1, 1].map((d) => <g key={d} transform={`scale(${d} 1)`}><path d="M36 -40C40 -84 62 -98 80 -88C94 -72 90 -44 72 -20Z" fill="url(#white)" {...S} /><path d="M50 -42C54 -68 66 -78 75 -72C81 -60 78 -46 68 -32Z" fill="#55302a" /></g>)}
        <path d="M0 -62C50 -64 82 -34 86 2C92 34 54 56 0 56C-54 56 -92 34 -86 2C-82 -34 -50 -64 0 -62Z" fill="url(#rust)" {...S} />
        {[-1, 1].map((d) => <g key={d} transform={`scale(${d} 1)`}><path d="M84 0C90 32 58 52 34 48C48 36 60 14 58 -4C66 -14 80 -12 84 0Z" fill="url(#white)" /><ellipse cx={34} cy={-33} rx={17} ry={10} fill="url(#white)" transform="rotate(14 34 -33)" /></g>)}
        <path d="M0 6C28 4 42 20 38 36C32 52 16 55 0 55C-16 55 -32 52 -38 36C-42 20 -28 4 0 6Z" fill="url(#white)" />
        <Eyes t={t} y={-4} r={18} gap={34} lx={lx * g} ly={ly * g} feel={feel} skin="#d9642c" seed={0.7} />
        <path d="M-13 10Q0 4 13 10Q10 24 0 25Q-10 24 -13 10Z" fill="#2c1a1c" /><ellipse cx={-4} cy={12} rx={4} ry={2.2} fill="#fff" opacity={0.75} />
        <Mouth y={32} w={mix(30, 48, cl(grin))} c={mix(0.12, 0.34, cl(grin)) * (1 - sad * 1.9)} open={talk} teeth lw={4.5} />
        {[-1, 1].map((d) => <path key={d} d={`M${d * 62} 24l${d * 34} 5M${d * 60} 33l${d * 32} 12`} stroke={INK} strokeWidth={2.5} opacity={0.6} />)}
        <g transform="translate(0 -56) rotate(-7)"><path d="M-42 4C-44 -30 -26 -40 2 -40C30 -40 44 -28 42 4Z" fill="#23538f" {...S} /><path d="M-46 6Q0 -10 46 6L42 17Q0 4 -44 17Z" fill="url(#brass)" {...S} strokeWidth={4} /><circle cy={-18} r={8} fill="url(#brass)" stroke={INK} strokeWidth={3} /></g>
      </g>
    </g>
  );
};

/* ---- a frog. 0,0 = the seat under it; about 125 high, with its hat 165 ---- */
export const HATS = ['#e8523f', '#ffc62e', '#3f8fdb'];
export const Hat: React.FC<{i: number; t?: number; s?: number}> = ({i, t = 0, s = 1}) => (
  <g transform={`scale(${s})`} {...S} strokeWidth={4}>
    <path d="M-30 2C-30 -30 30 -30 30 2Q0 10 -30 2Z" fill={HATS[i]} /><path d="M-10 6C-12 -10 -8 -20 0 -22C8 -20 12 -10 10 6Z" fill="#fff8e4" strokeWidth={2.5} /><path d="M0 -22V-32" />
    <ellipse cx={0} cy={-34} rx={4 + 20 * Math.abs(Math.cos(t * 9 + i))} ry={5} fill="#fff8e4" strokeWidth={3} /><circle cy={-34} r={4.5} fill={HATS[i]} strokeWidth={2.5} />
  </g>
);
export type FrogP = {x: number; y: number; s?: number; rot?: number; sq?: number; jump?: number; arms?: number; feel?: Feel; open?: number; lx?: number; ly?: number; hat?: boolean; goggles?: boolean; wet?: boolean; water?: boolean; squash?: number};
export const Frog: React.FC<FrogP & {t: number; i: number; tag?: string}> = ({t, i, x, y, s = 1, rot = 0, sq = 0, jump = 0, arms = 0, feel = 'calm', open = 0, lx = 0, ly = 0, hat = true, goggles, wet, water, squash = 0, tag}) => {
  const id = uid(), sk = ['#7cc84a', '#4fc08a', '#b1cc3c'][i], belly = '#fbf6cf', br = 1 + sn(t, 1.9, i * 0.3) * 0.018;
  return (
    <g data-in={tag} transform={`translate(${x} ${y}) rotate(${rot} 0 -60) scale(${s * (1 + sq * 0.5)} ${s * (1 - sq)})`}>
      {water && <clipPath id={id}><rect x={-130} y={-260} width={260} height={215} /></clipPath>}
      <g clipPath={water ? `url(#${id})` : undefined}>
        {[-1, 1].map((d) => (jump > 0.1
          ? <g key={d}><Limb a={[d * 26, -28]} b={[d * (40 + 14 * jump), -20 + 62 * jump]} k={d * -0.3} w={20} c={sk} /><path d={`M${d * (40 + 14 * jump)} ${-20 + 62 * jump}l${d * 26} 6l${-d * 12} 5l${d * 8} 12l${-d * 24} -8Z`} fill={sk} {...S} strokeWidth={4} /></g>
          : <g key={d}><path d={`M${d * 18} -8C${d * 24} -56 ${d * 70} -56 ${d * 66} -14Q${d * 62} 0 ${d * 34} 0Z`} fill={`url(#frog${i})`} {...S} strokeWidth={4.5} /><path d={`M${d * 40} 0q${d * 18} -14 ${d * 40} 0Z`} fill={sk} {...S} strokeWidth={4} /></g>))}
        <path d="M-40 -10C-48 -58 -30 -82 0 -82C30 -82 48 -58 40 -10Q0 8 -40 -10Z" fill={`url(#frog${i})`} {...S} transform={`scale(${br} 1)`} /><path d="M-25 -8C-30 -44 -18 -62 0 -62C18 -62 30 -44 25 -8Q0 4 -25 -8Z" fill={belly} />
        {[-1, 1].map((d) => { const h: P = [d * mix(34, 64, arms), mix(-20, -118, arms)]; return <g key={d}><Limb a={[d * 34, -56]} b={h} k={d * 0.25} w={13} c={sk} /><circle cx={h[0]} cy={h[1]} r={9.5} fill={sk} stroke={INK} strokeWidth={4} /></g>; })}
        <g transform={`translate(0 -86) scale(${1 + squash * 0.22} ${1 - squash * 0.12})`}>
          {[-1, 1].map((d) => <circle key={d} cx={d * 30} cy={-26} r={22} fill={`url(#frog${i})`} {...S} />)}
          <path d="M0 -34C44 -34 60 -10 56 8C50 30 24 34 0 34C-24 34 -50 30 -56 8C-60 -10 -44 -34 0 -34Z" fill={`url(#frog${i})`} {...S} /><path d="M-46 -14C-38 -30 -18 -31 0 -31C18 -31 38 -30 46 -14Z" fill={sk} />
          <Eyes t={t} y={-28} r={15} gap={30} lx={lx} ly={ly} feel={feel} skin={sk} seed={i * 0.7 + 0.2} />
          {goggles && [-1, 1].map((d) => <circle key={d} cx={d * 30} cy={-28} r={21} fill="#8fe0ff" fillOpacity={0.35} stroke={HATS[i]} strokeWidth={8} />)}
          {goggles && <path d="M-9 -28H9" stroke={HATS[i]} strokeWidth={8} />}
          {[-1, 1].map((d) => <ellipse key={d} cx={d * 42} cy={6} rx={9} ry={6} fill="#ff8f8a" opacity={0.6} />)}
          <Mouth y={6} w={54} c={0.26} open={open} lw={4.5} />
          {hat && <g transform={`translate(0 -38)`}><Hat i={i} t={t} s={0.86} /></g>}
        </g>
        {wet && [0, 1, 2].map((k) => { const p = (t * 0.9 + k * 0.33 + i * 0.2) % 1; return <path key={k} d="M0 -9C5 -2 6 5 0 6C-6 5 -5 -2 0 -9Z" transform={`translate(${[-50, 48, 14][k]} ${-70 + p * 66})`} fill="#a9e4fb" stroke="#4f9fd0" strokeWidth={2} opacity={1 - p} />; })}
      </g>
    </g>
  );
};

/* ---- a hen who never stops knitting. 0,0 = the seat; about 130 high ---- */
export type HenP = {x: number; y: number; s?: number; rot?: number; sq?: number; flap?: number; umb?: number; feel?: Feel; lx?: number; ly?: number; wave?: number; open?: number; hat?: boolean; knit?: number; squash?: number};
export const Hen: React.FC<HenP & {t: number; i: number; tag?: string}> = ({t, i, x, y, s = 1, rot = 0, sq = 0, flap = 0, umb = 0, feel = 'calm', lx = 0, ly = 0, wave = 0, open = 0, hat = true, knit = 1, squash = 0, tag}) => {
  const c = i ? '#cf7f3d' : '#fbeedb', w1 = i ? '#a85c2a' : '#e8cfae', yarn = i ? '#7a5bd0' : '#e4578f', n = sn(t, 0.42, i * 0.4) * knit, fl = flap * Math.sin(t * 22 + i) * 26, u = umb;
  return (
    <g data-in={tag} transform={`translate(${x} ${y}) rotate(${rot} 0 -70) scale(${s * (1 + sq * 0.5)} ${s * (1 - sq)})`}>
      {u > 0.02 && <g><path d="M34 -52L40 -236" stroke={INK} strokeWidth={9} strokeLinecap="round" /><path d="M34 -52L40 -236" stroke="#f0c055" strokeWidth={4.5} strokeLinecap="round" />
        <g transform={`translate(40 -232) scale(${mix(0.12, 1, u)} ${mix(1.2, 1, u)}) rotate(${sn(t, 1.7, i * 0.5) * 3})`} {...S}><path d="M-92 24C-86 -34 -44 -58 0 -58C44 -58 86 -34 92 24Q76 8 61 24Q46 8 31 24Q15 8 0 24Q-15 8 -31 24Q-46 8 -61 24Q-76 8 -92 24Z" fill={i ? '#ffd24a' : '#ff8c7a'} /><path d="M-31 24C-30 -20 -14 -48 0 -58C14 -48 30 -20 31 24Q15 8 0 24Q-15 8 -31 24Z" fill="#fff8e4" strokeWidth={3.5} /><circle cy={-61} r={5} fill="#f0c055" strokeWidth={3} /></g></g>}
      <path d={`M-40 -50C-84 -66 -84 -100 -70 -112C-66 -92 -52 -88 -40 -84Z`} fill={w1} {...S} /><path d="M-44 -58C-72 -76 -68 -96 -58 -102" fill="none" stroke={INK} strokeWidth={3} opacity={0.5} />
      <path d="M-56 -36C-60 -76 -30 -84 0 -84C34 -84 58 -68 54 -34C50 -6 26 0 0 0C-28 0 -52 -8 -56 -36Z" fill={`url(#hen${i})`} {...S} />
      {[-1, 1].map((d) => <path key={d} d={`M${d * 16} 0v10m${-d * 9} 5l${d * 9} -5l${d * 10} 6`} fill="none" stroke="#e99a2c" strokeWidth={6} strokeLinecap="round" />)}
      <g transform={`translate(4 -84) scale(${1 + squash * 0.24} ${1 - squash * 0.1})`}>
        <path d="M-32 12C-40 -30 -24 -56 2 -56C30 -56 42 -30 36 12Z" fill={`url(#hen${i})`} {...S} /><path d="M-29 9C-34 -10 -30 -26 -24 -36L20 -50C36 -36 38 -12 33 9Z" fill={c} opacity={0.55} />
        <path d="M-14 -53C-26 -72 -8 -80 -4 -68C0 -86 18 -82 14 -66C28 -72 32 -56 20 -50Q2 -60 -14 -53Z" fill="url(#coral)" {...S} strokeWidth={4} />
        <Eyes t={t} x={3} y={-24} r={12.5} gap={17} lx={lx} ly={ly} feel={feel} skin={c} seed={i + 0.4} />
        <g fill="none" stroke="#7a4a9c" strokeWidth={4}><circle cx={-14} cy={-24} r={16} /><circle cx={20} cy={-24} r={16} /></g>
        <path d={`M-8 -12L3 ${-4 + open * 3}L14 -12Q3 -20 -8 -12Z`} fill="#f7b233" {...S} strokeWidth={3.5} />{open > 0.1 && <path d={`M-6 -8L3 ${4 + open * 10}L12 -8`} fill="#e08a1c" {...S} strokeWidth={3.5} />}
        <path d={`M-1 2C-9 12 -3 18 3 16C9 18 15 12 7 2Z`} fill="#ec6350" stroke={INK} strokeWidth={3} />
        {hat && <g transform="translate(6 -62) rotate(8)" {...S} strokeWidth={3.5}><ellipse cy={4} rx={27} ry={7} fill={yarn} /><path d="M-15 3C-15 -16 17 -16 17 3Z" fill={yarn} /><path d="M10 -8C26 -34 34 -24 24 -6" fill="#8fe0c8" /></g>}
      </g>
      {/* the knitting: it grows all through the film */}
      <g>
        <path d={`M-20 -26V${-26 + Math.min(58, 12 + t * 0.6)}q5 5 10 0t10 0t10 0t10 0V-26Z`} fill={yarn} {...S} strokeWidth={4} />{[-14, -2].map((q) => <path key={q} d={`M-18 ${q}H18`} stroke="#fff" strokeWidth={3.5} opacity={0.55} />)}
        <path d={`M-34 ${-54 + n * 7}L22 ${-24 - n * 4}M36 ${-54 - n * 7}L-20 ${-24 + n * 4}`} stroke={INK} strokeWidth={8} strokeLinecap="round" /><path d={`M-34 ${-54 + n * 7}L22 ${-24 - n * 4}M36 ${-54 - n * 7}L-20 ${-24 + n * 4}`} stroke="#ffe39a" strokeWidth={4} strokeLinecap="round" />
      </g>
      {[-1, 1].map((d) => { const up = d > 0 ? wave : 0; return <g key={d} transform={`translate(${d * 44} -56) rotate(${d * -fl + d * -up * (100 + 24 * Math.sin(t * 13))})`}><path d={`M${d * -6} -10C${d * 26} -14 ${d * 26} 22 ${d * -20} 34C${d * -24} 16 ${d * -20} -4 ${d * -6} -10Z`} fill={w1} {...S} strokeWidth={4.5} /></g>; })}
    </g>
  );
};

/* ---- the elephant. Everything in the lift's own coordinates: 0,0 is the middle of the lift floor ---- */
export type EleP = {hx: number; hy: number; bx: number; by?: number; rx: number; ry?: number; pinch?: number; legs?: number; walk?: number; tip: P; dir?: number; feel?: Feel; lx?: number; ly?: number; open?: number; ears?: number; puff?: number; a?: number; tailOut?: number; push?: number; stubs?: boolean; smile?: number; sway?: number};
/** where the trunk ends, and which way it points (degrees; 180 = to the left) */
export const Trunk: React.FC<{p0: P; tip: P; dir: number; w0?: number; w1?: number; sag?: number}> = ({p0, tip, dir, w0: wa = 78, w1: wb = 40, sag = 1}) => {
  const long = cl((Math.hypot(tip[0] - p0[0], tip[1] - p0[1]) - 260) / 300), w0 = wa + 16 * long, w1 = wb + 12 * long;
  const g = (dir * Math.PI) / 180, far = Math.hypot(tip[0] - p0[0], tip[1] - p0[1]), q = tube(p0, [p0[0] - 6, p0[1] + far * 0.5 * sag], [tip[0] - Math.cos(g) * far * 0.42, tip[1] - Math.sin(g) * far * 0.42], tip, w0, w1), N = q.c.length - 1;
  return (
    <g>
      <path d={skinOf(q)} fill={INK} stroke={INK} strokeWidth={10} strokeLinejoin="round" /><path d={skinOf(q)} fill="url(#ele2)" />
      {[5, 7, 9, 11, 13, 15, 17, 19].map((i) => <path key={i} d={`M${f1([q.c[i][0] - q.n[i][0] * q.w[i] * 0.75, q.c[i][1] - q.n[i][1] * q.w[i] * 0.75])}L${f1([q.c[i][0] + q.n[i][0] * q.w[i] * 0.2, q.c[i][1] + q.n[i][1] * q.w[i] * 0.2])}`} stroke="#6f6a9c" strokeWidth={3.5} strokeLinecap="round" opacity={0.7} />)}
      <g transform={`translate(${tip[0]} ${tip[1]}) rotate(${dir})`}><ellipse cx={2} rx={10} ry={w1 / 2 + 3} fill="#f3a3b3" {...S} /><circle cx={3} cy={-8} r={4} fill="#8c3f58" /><circle cx={3} cy={8} r={4} fill="#8c3f58" /></g>
      <path d={skinOf(q, 0, 2)} fill="url(#ele2)" />{void N}
    </g>
  );
};
export const Elephant: React.FC<EleP & {t: number; tag?: string}> = ({t, tag, hx, hy, bx, by = -232, rx, ry = 218, pinch = 0, legs = 0, walk = 0, tip, dir = 180, feel = 'calm', lx = 0, ly = 0, open = 0, ears = 0, puff = 0, a = 0, tailOut = 0, push = 0, stubs = true, smile = 0.3, sway = 0}) => {
  // the body is squeezed where it goes through the door, at x = 430
  const top: string[] = [], bot: string[] = [], N = 40, br = 1 + sn(t, 3.1) * 0.008 + puff * 0.12;
  for (let i = 0; i <= N; i++) {
    const g = Math.PI * (1 - i / N), x = bx + Math.cos(g) * rx * br, h0 = Math.pow(Math.sin(g), 0.86) * ry * br, h = h0 * (1 - pinch * 0.4 * Math.exp(-(((x - 440) / 62) ** 2)) + pinch * 0.12 * Math.exp(-(((x - 570) / 90) ** 2)));
    top.push(`${x.toFixed(1)} ${(by - h).toFixed(1)}`); bot.push(`${x.toFixed(1)} ${(by + h + (h0 - h) * 0.65).toFixed(1)}`);
  }
  const body = 'M' + top.join('L') + 'L' + bot.reverse().join('L') + 'Z', fl = sn(t, 2.3) * 5 + ears * 26;
  const leg = (x: number, k: number, far: number) => { const st = Math.sin(t * 7 + k * Math.PI) * walk, yy = Math.min(0, -Math.max(0, st) * 26); return <g key={x + '_' + k} opacity={cl(legs * 3)} transform={`translate(${x + st * 14} ${yy})`}><path d={`M-44 ${by + ry * (far ? 0.35 : 0.5)}Q-50 -60 -46 -14Q-44 0 0 0Q44 0 46 -14Q50 -60 44 ${by + ry * (far ? 0.35 : 0.5)}Z`} fill={far ? '#8480b4' : 'url(#leg)'} /><path d={`M-47 ${far ? by + ry * 0.4 : -84}Q-49 -50 -46 -14Q-44 0 0 0Q44 0 46 -14Q49 -50 47 ${far ? by + ry * 0.4 : -84}`} fill="none" {...S} />{[-22, 0, 22].map((q) => <path key={q} d={`M${q - 10} -3q10 -17 20 0Z`} fill="#fff3e0" stroke={INK} strokeWidth={3} />)}</g>; };
  return (
    <g data-in={tag}>
      {tailOut > 0.02 && <g transform={`translate(${bx + rx * br - 12} ${by - 40}) rotate(${sn(t, 0.7) * 22 * (1 + push)})`}><path d="M0 0Q50 6 62 62" fill="none" stroke={INK} strokeWidth={19} strokeLinecap="round" /><path d="M0 0Q50 6 62 62" fill="none" stroke="#a09cc9" strokeWidth={10} strokeLinecap="round" /><path d="M50 58Q66 100 80 60Z" fill="#4c4676" {...S} /></g>}
      {legs > 0 && leg(bx - rx * 0.42, 0, 1)}{legs > 0 && leg(bx + rx * 0.72, 1, 1)}
      <path d={body} fill="url(#ele)" {...S} strokeWidth={6} />
      <ellipse cx={bx - rx * 0.05} cy={by + ry * 0.35} rx={rx * 0.6} ry={ry * 0.5} fill="#cfcbea" opacity={0.35} />
      {pinch > 0.05 && [-1, 1].map((d) => <path key={d} d={`M404 ${by + d * ry * 0.4}q26 ${d * 26} 56 0`} fill="none" stroke="#6f6a9c" strokeWidth={5} strokeLinecap="round" opacity={pinch} />)}
      {legs > 0 && leg(bx - rx * 0.62, 1, 0)}{legs > 0 && leg(bx + rx * 0.5, 0, 0)}
      {stubs && legs < 0.5 && [-1, 1].map((d) => <g key={d} transform={`translate(${bx + d * 84} ${-46 + sn(t, 1.6, d * 0.2) * 4})`}><path d="M-46 -48C-52 10 -46 34 0 36C46 34 52 10 46 -48Q0 -66 -46 -48Z" fill="url(#leg)" /><path d="M-45 -52C-52 10 -46 34 0 36C46 34 52 10 45 -52" fill="none" {...S} /><ellipse cy={16} rx={26} ry={14} fill="#f3a3b3" opacity={0.75} />{[-26, 0, 26].map((q) => <path key={q} d={`M${q - 11} 33q11 -18 22 0Z`} fill="#fff3e0" stroke={INK} strokeWidth={3} />)}</g>)}
      <g transform={`translate(${hx} ${hy}) rotate(${a + sway})`}>
        {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 82} -24) scale(${d} 1) rotate(${fl * -1})`}><path d="M0 -52C44 -104 118 -84 124 -14C128 52 80 98 34 82C10 74 -8 40 -8 0Z" fill="url(#ele)" {...S} strokeWidth={6} /><path d="M18 -40C48 -76 98 -62 102 -10C104 38 70 72 38 60C20 52 10 24 10 -4Z" fill="url(#ear)" /></g>)}
        <path d="M0 -118C70 -120 112 -72 108 -12C104 44 64 78 0 78C-64 78 -104 44 -108 -12C-112 -72 -70 -120 0 -118Z" fill="url(#ele2)" {...S} strokeWidth={6} />
        {/* a festive cap, as elephants wear at a procession */}
        <path d="M-62 -92C-40 -122 40 -122 62 -92C46 -78 30 -80 22 -62Q0 -20 -22 -62C-30 -80 -46 -78 -62 -92Z" fill="url(#coral)" {...S} /><path d="M-48 -90C-30 -106 30 -106 48 -90C34 -84 24 -84 16 -68Q0 -40 -16 -68C-24 -84 -34 -84 -48 -90Z" fill="none" stroke="#ffd65c" strokeWidth={5} /><circle cy={-76} r={9} fill="#ffd65c" stroke={INK} strokeWidth={3} />
        <Eyes t={t} y={-26} r={21} gap={56} lx={lx} ly={ly} feel={feel} skin="#b3afd8" seed={0.3} />
        {[-1, 1].map((d) => <ellipse key={d} cx={d * 74} cy={16} rx={20} ry={13} fill="#ff9aa6" opacity={0.55} />)}
        <Mouth y={48} x={0} w={86} c={smile} open={open} />
        {[-1, 1].map((d) => <path key={d} d={`M${d * 40} 40Q${d * 52} 66 ${d * 66} 60Q${d * 60} 46 ${d * 56} 34Z`} fill="#fffaf0" {...S} strokeWidth={4} />)}
      </g>
      <Trunk p0={[hx, hy + 14]} tip={tip} dir={dir} />
    </g>
  );
};

/* ---- the ant, with a suitcase. 0,0 = under its feet; about 74 high ---- */
export type AntP = {x: number; y: number; s?: number; rot?: number; sq?: number; walk?: number; flip?: boolean; feel?: Feel; lx?: number; ly?: number; arms?: number; bag?: boolean; open?: number; crown?: number; sit?: boolean; chair?: boolean; duster?: number};
export const Ant: React.FC<AntP & {t: number; tag?: string}> = ({t, x, y, s = 1, rot = 0, sq = 0, walk = 0, flip, feel = 'calm', lx = 0, ly = 0, arms = 0, bag = true, open = 0, crown = 0, sit, chair, duster = 0, tag}) => {
  const c = '#a8322c';
  return (
    <g data-in={tag} transform={`translate(${x} ${y}) rotate(${rot} 0 -20) scale(${(flip ? -1 : 1) * s * (1 + sq * 0.5)} ${s * (1 - sq)})`}>
      {bag && <g transform={`translate(${sit ? 44 : 38} ${sit ? -12 : -16 - Math.abs(Math.sin(t * 14)) * 3 * walk})`} {...S} strokeWidth={3.5}><path d="M-7 -13V-20H7V-13" fill="none" /><rect x={-17} y={-13} width={34} height={25} rx={5} fill="#f2a53a" /><path d="M-9 -13V12M9 -13V12" stroke="#a8622a" strokeWidth={3.5} /></g>}
      <ellipse cx={24} cy={-20} rx={19} ry={14} fill="url(#ant)" {...S} strokeWidth={4} transform={`rotate(${-12 + sn(t, 1.5) * 3})`} />
      {[-9, 0, 10].map((q, i) => <g key={q} fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round"><path d={`M${q} -16l${-7 + i * 7 + Math.sin(t * 16 + i * 2.1) * 6 * walk} ${15 - Math.max(0, Math.cos(t * 16 + i * 2.1)) * 6 * walk}`} /><path d={`M${q + 3} -16l${2 + i * 5 - Math.sin(t * 16 + i * 2.1) * 6 * walk} ${15 - Math.max(0, -Math.cos(t * 16 + i * 2.1)) * 6 * walk}`} /></g>)}
      <ellipse cx={0} cy={-22} rx={13} ry={13} fill="url(#ant)" {...S} strokeWidth={4} />
      {[-1, 1].map((d) => <g key={d}><Limb a={[d * 8, -26]} b={[d * mix(17, 25, arms), mix(-14, -60, arms) + (duster && d < 0 ? Math.sin(t * 24) * 5 : 0)]} k={d * 0.25} w={3} c={c} /></g>)}
      {duster > 0 && <g transform={`translate(-22 -14) rotate(${Math.sin(t * 24) * 24})`}><path d="M0 0L-16 14" stroke="#7c4a26" strokeWidth={5} strokeLinecap="round" />{[0, 1, 2, 3, 4].map((k) => <ellipse key={k} cx={-22 - (k % 3) * 5} cy={18 + (k - 2) * 5} rx={12} ry={6} fill={k % 2 ? '#ff9dc0' : '#ffc3d9'} stroke={INK} strokeWidth={2} transform={`rotate(${k * 24 - 48} -22 18)`} />)}</g>}
      <path d="M-9 -31L0 -26L9 -31L8 -22L0 -26L-8 -22Z" fill="#ffd24a" stroke={INK} strokeWidth={2.5} />
      <g transform="translate(-1 -51)">
        {[-1, 1].map((d) => <g key={d}><path d={`M${d * 8} -17Q${d * 12} -34 ${d * (23 + sn(t, 0.9, d * 0.2) * 2)} -34`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" /><circle cx={d * 24} cy={-34} r={4.5} fill={c} stroke={INK} strokeWidth={2.5} /></g>)}
        <path d="M0 -21C20 -21 27 -8 25 4C22 16 12 20 0 20C-12 20 -22 16 -25 4C-27 -8 -20 -21 0 -21Z" fill="url(#ant)" {...S} strokeWidth={4} />
        <Eyes t={t} y={-4} r={8.5} gap={10.5} lx={lx} ly={ly} feel={feel} skin={c} seed={1.1} /><Mouth y={8} w={14} c={0.35} open={open} lw={3} />
        {crown > 0 && <g transform={`translate(0 -19) scale(${crown})`}><path d="M-15 2L-18 -17L-8 -8L0 -22L8 -8L18 -17L15 2Z" fill="#ffd24a" {...S} strokeWidth={3.5} /></g>}
      </g>
      {void chair}
    </g>
  );
};

/* ---- flags with the sums on them, held by the guests ---- */
export type FlagP = {q: string; hand: P; at: P; a: number; b?: number; w?: number; c?: string};
export const Flag: React.FC<FlagP & {t: number; s?: number}> = ({t, q, hand, at: [x, y], a, b = 1e9, w = 100, c = '#e8604c', s = 78}) => {
  if (t < a || t > b) return null;
  const k = popIn(t, a, 0.32) * (1 - pr(t, b - 0.2, b, eio)), h = 104, z = fit(q, s, w - 22), wv = (u: number) => sn(t, 1.4, u * 0.6 + x * 0.003) * 4, r = sn(t, 2.2, x * 0.01) * 2.2;
  const X = mix(hand[0], x, k), Y = mix(hand[1], y, k), d = `M${-w / 2} ${-h / 2 + wv(0)}Q0 ${-h / 2 - 5 + wv(0.5)} ${w / 2} ${-h / 2 + wv(1)}V${h / 2 + wv(1)}Q0 ${h / 2 - 5 + wv(0.5)} ${-w / 2} ${h / 2 + wv(0)}Z`;
  return (
    <g>
      <path d={`M${hand[0]} ${hand[1]}L${X} ${Y}`} stroke={INK} strokeWidth={12} strokeLinecap="round" /><path d={`M${hand[0]} ${hand[1]}L${X} ${Y}`} stroke="#f0c98d" strokeWidth={6} strokeLinecap="round" /><circle cx={hand[0]} cy={hand[1]} r={9} fill="#f0c98d" stroke={INK} strokeWidth={4} />
      <g data-word={q} transform={`translate(${X} ${Y}) rotate(${r}) scale(${Math.max(k, 0)})`}><path d={d} transform="translate(5 8)" fill="#2b1a10" opacity={0.18} /><path d={d} fill="#fffaec" {...S} /><path d={d} transform="scale(.89 .87)" fill="none" stroke={c} strokeWidth={5} /><Txt x={0} y={z * 0.35 + 1} s={z} c="#5a2a1c">{q}</Txt></g>
    </g>
  );
};

/* ---- the lift ---- */
export const W = 430, H = 580, ROOF = -625, DOOR = 450;
export const SEAT = [-330, -202, -74, 54, 182, 310], TOP = -94;
export const SEATC = ['#f0573f', '#ff9a2e', '#ffd33d', '#5cc46a', '#3fa4e8', '#a06be0'];
/** how the walls bend: b = the whole lift like a balloon (minus = it breathes in), br = only the door side */
export type Bend = {b?: number; br?: number};
const wallX = (d: number, y: number, {b = 0, br = 0}: Bend) => d * (W + (b * 95 + (d > 0 ? br * 70 : 0)) * Math.sin(Math.PI * cl(-y / H)));
const wall = (d: number, y0: number, y1: number, q: Bend, n = 14) => [...Array(n + 1)].map((_, i) => { const y = mix(y0, y1, i / n); return `${wallX(d, y, q).toFixed(1)} ${y.toFixed(1)}`; }).join('L');
export type WheelP = {n: number; was: number; p: number; roll?: number; foam?: number; slide?: number};
/** the big brass number wheel. n flips over was; foam hides it; slide = the foam slides off */
export const Wheel: React.FC<WheelP & {t: number}> = ({t, n, was, p, roll = 0, foam = 0, slide = 0}) => {
  const id = uid(), face = (q: any, k: number, o = 0) => <g transform={`translate(0 ${o}) scale(1 ${Math.max(0.001, k)})`}><rect x={-48} y={-48} width={96} height={96} rx={14} fill="#fffaec" stroke={INK} strokeWidth={5} /><path d="M-46 0H46" stroke="#d9c9a4" strokeWidth={3} />{q !== '' && <Txt x={0} y={34} s={94} c="#5a2a1c">{q}</Txt>}</g>;
  const shown = roll > 0 ? '' : p < 0.5 ? was : n, k = roll > 0 ? 0.55 + 0.45 * Math.abs(Math.sin(t * 34)) : p >= 1 ? 1 : p < 0.5 ? 1 - p * 2 : p * 2 - 1, z = 1 + 0.12 * bump(p, 0.5, 1);
  return (
    <g data-wheel={roll > 0 || (foam > 0 && slide < 0.6) ? '?' : n} transform={`translate(0 ${ROOF - 82}) scale(${z})`}>
      <path d="M-58 88L-34 40H34L58 88Z" fill="url(#coral)" {...S} />
      <g transform={`rotate(${(roll > 0 ? t * 420 : (n + (p < 1 ? p - 1 : 0)) * 36)})`}><circle r={86} fill="url(#brass)" {...S} strokeWidth={6} />{[...Array(10)].map((_, i) => <g key={i} transform={`rotate(${i * 36})`}><circle cy={-86} r={9} fill="url(#brass)" stroke={INK} strokeWidth={4} /></g>)}<circle r={73} fill="none" stroke="#fff3bd" strokeWidth={4} opacity={0.8} /></g>
      <circle r={70} fill="url(#coral)" stroke={INK} strokeWidth={4.5} />{[...Array(12)].map((_, i) => <circle key={i} cx={Math.cos(i * 0.5236 + 0.26) * 60} cy={Math.sin(i * 0.5236 + 0.26) * 60} r={3.4} fill="#ffe39a" />)}
      <g transform="scale(.92)">{face(shown, k)}</g>
      {foam > 0 && slide < 1 && <g opacity={cl((1 - slide) * 4)}><clipPath id={id}><rect x={-240} y={-240} width={480} height={700} /></clipPath><g clipPath={`url(#${id})`} transform={`translate(0 ${slide * 230}) scale(${1 - slide * 0.25} ${1 + slide * 0.5})`}>
        {[1, 0].map((o) => [...Array(20)].map((_, i) => { const g = i * 2.4, q = Math.sqrt(i / 20) * 74, r0 = (24 + rnd(i) * 17) * popIn(t, 0, 0.01) * cl(foam * 1.4 - rnd(i * 3) * 0.4); return <circle key={o + '' + i} cx={Math.cos(g) * q} cy={Math.sin(g) * q + sn(t, 3, rnd(i)) * 2} r={Math.max(0, r0 + (o ? 4.5 : 0))} fill={o ? '#6aaed0' : i % 3 ? '#ffffff' : '#e6f6fd'} />; }))}
        {[[-24, -22, 9], [22, 6, 13], [-8, 34, 7], [36, -34, 8]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" stroke="#b5dcf0" strokeWidth={3} />)}</g></g>}
    </g>
  );
};
export const Stool: React.FC<{i: number; k?: number; lit?: number; sq?: number}> = ({i, k = 1, lit = 0, sq = 0}) => k <= 0 ? null : (
  <g transform={`translate(${SEAT[i]} 0)`}>
    <ellipse cy={-3} rx={34 * Math.min(1, k)} ry={9} fill="url(#brass)" {...S} strokeWidth={4} /><path d={`M0 -6V${-62 * k}`} stroke={INK} strokeWidth={21} /><path d={`M0 -6V${-62 * k}`} stroke="url(#brassH)" strokeWidth={13} /><path d={`M-3 -8V${-60 * k}`} stroke="#fff0b0" strokeWidth={4} />
    <g transform={`translate(0 ${-62 * k + sq * 9}) scale(${1 + lit * 0.09 + sq * 0.08} ${(1 + lit * 0.09) * (1 - sq * 0.3)})`}>
      {lit > 0.02 && <circle cy={-14} r={96} fill="url(#spot)" opacity={lit} />}
      <path d="M-54 -14C-54 6 -36 12 0 12C36 12 54 6 54 -14Z" fill={SEATC[i]} {...S} /><path d="M-54 -14C-54 6 -36 12 0 12C36 12 54 6 54 -14Z" fill="#3a1030" opacity={0.18} /><ellipse cy={-16} rx={54} ry={17} fill={SEATC[i]} {...S} /><ellipse cx={-10} cy={-21} rx={32} ry={7} fill="#fff" opacity={0.42} />
    </g>
  </g>
);
export type LiftP = Bend & {t: number; x: number; y: number; s?: number; door?: number; wheel: WheelP; hatch?: number; lever?: number; seats?: (i: number) => {k?: number; lit?: number; sq?: number}; ira?: any; panda?: any; onRoof?: any; view?: any; guests?: any; front?: any; glow?: number; lamp?: number; rot?: number; cables?: boolean; shadow?: boolean; bounce?: number; drumBack?: boolean};
export const Lift: React.FC<LiftP> = ({t, x, y, s = 1, b = 0, br = 0, door = 0, wheel, hatch = 0, lever = 0, seats = () => ({}), ira, panda, onRoof, view, guests, front, glow = 0, lamp = 0, rot = 0, cables = true, shadow, bounce = 0, drumBack}) => {
  const id = uid(), q = {b, br}, up = (k: number) => -H - b * 34 * Math.cos((k * Math.PI) / 2), roof = [...Array(15)].map((_, i) => { const k = i / 7 - 1; return `${(k * W).toFixed(1)} ${up(k).toFixed(1)}`; });
  const room = `M${wall(-1, 0, -H, q)}L${roof.join('L')}L${wall(1, -H, 0, q)}Z`, R = up(0) + H;
  const side = (d: number) => [[INK, 32], ['#efc055', 21], ['#fff0b0', 6]].map(([c, w]) => <path key={w + '_' + d} fill="none" stroke={c as string} strokeWidth={w as number} strokeLinejoin="round" d={`M${d < 0 ? wall(-1, 4, -H, q) : wall(1, -DOOR, -H, q, 5)}`} />);
  const drum = <><g transform={`translate(${wallX(1, -DOOR, q)} ${-DOOR - 6}) rotate(${door * 500})`}><circle r={27} fill="url(#brass)" {...S} /><path d="M-13 0H13M0 -13V13" stroke={INK} strokeWidth={4.5} strokeLinecap="round" /></g>
    <g transform={`translate(${wallX(1, -DOOR - 60, q)} ${-DOOR - 62})`}><circle r={17} fill={lamp > 0.05 ? '#fff28a' : '#e9d9b0'} {...S} strokeWidth={4.5} />{lamp > 0.05 && <circle r={70} fill="url(#spot)" opacity={lamp} />}</g></>;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {shadow && <ellipse cx={-90} cy={48} rx={600} ry={24} fill="#7d6f8f" opacity={0.28} />}
      {cables && [-250, 250].map((c) => <g key={c}><path d={`M${c} ${ROOF + 6}V-2400`} stroke={INK} strokeWidth={13} /><path d={`M${c} ${ROOF + 6}V-2400`} stroke="#e8c065" strokeWidth={7} strokeDasharray="16 5" /></g>)}
      <clipPath id={id}><path d={room} /></clipPath>
      {/* the room: a wide window at the back, cream panels below */}
      <path d={room} fill="url(#wains)" />
      <g clipPath={`url(#${id})`}>
        <clipPath id={id + 'w'}><rect x={-376} y={-532} width={752} height={350} rx={26} /></clipPath>
        <rect x={-376} y={-532} width={752} height={350} rx={26} fill="url(#glass)" />
        <g clipPath={`url(#${id}w)`}>{view}<path d="M-330 -182L-190 -532H-110L-250 -182ZM-80 -182L60 -532H88L-52 -182Z" fill="#fff" opacity={0.4} /></g>
        <rect x={-376} y={-532} width={752} height={350} rx={26} fill="none" stroke={INK} strokeWidth={15} /><rect x={-376} y={-532} width={752} height={350} rx={26} fill="none" stroke="#f3cf72" strokeWidth={8} />
        {[-366, -221, -76, 69, 214].map((c) => <rect key={c} x={c} y={-150} width={129} height={122} rx={9} fill="none" stroke="#dba94c" strokeWidth={5} />)}
        <path d={`M-600 -14H600V20H-600Z`} fill="#e9b98c" /><path d="M-600 -14H600" stroke={INK} strokeWidth={4} />
        {glow > 0 && <path d={room} fill="#fff6c0" opacity={glow * 0.5} />}
      </g>
      {/* the edge of the doorway, seen when the shutter is up */}
      <g fill="none"><path d={`M${wall(1, 0, -H, q)}`} stroke={INK} strokeWidth={20} /><path d={`M${wall(1, 0, -H, q)}`} stroke="#d9a03c" strokeWidth={10} /></g>
      {[0, 1, 2, 3, 4, 5].map((i) => <Stool key={i} i={i} {...seats(i)} />)}
      {drumBack && <>{side(1)}{drum}</>}
      {guests}
      {/* the glass in front, very light */}
      <g clipPath={`url(#${id})`}><path d="M-420 -200L-250 -600H-190L-420 -60ZM250 0L500 -590V-430L320 0Z" fill="#fff" opacity={0.16} /></g>
      {/* floor slab */}
      <path d={`M${-W - 26} 2H${W + 26}V26Q${W + 26} 44 ${W + 4} 44H${-W - 4}Q${-W - 26} 44 ${-W - 26} 26Z`} fill="url(#coral)" {...S} strokeWidth={6} /><path d={`M${-W - 22} 9H${W + 22}`} stroke="#ffe39a" strokeWidth={6} />{[...Array(9)].map((_, i) => <circle key={i} cx={-400 + i * 100} cy={27} r={6.5} fill="url(#brass)" stroke={INK} strokeWidth={3} />)}
      {/* the frame: left wall, and the right wall above the door */}
      {side(-1)}{!drumBack && side(1)}
      {/* the door: a striped shutter that rolls up into a brass drum */}
      {door < 0.99 && <g fill="none"><path d={`M${wall(1, -DOOR, -DOOR * door, q)}`} stroke={INK} strokeWidth={34} /><path d={`M${wall(1, -DOOR, -DOOR * door, q)}`} stroke="#fff3e2" strokeWidth={23} /><path d={`M${wall(1, -DOOR, -DOOR * door, q)}`} stroke="#ec6350" strokeWidth={23} strokeDasharray="22 22" strokeDashoffset={DOOR * door} /></g>}
      {!drumBack && drum}
      {front}
      {/* the roof with its scalloped edge */}
      <g transform={`translate(0 ${R})`}>
        {onRoof?.back}
        <path d={`M${-W - 18} ${-H + 4}Q${-W - 14} ${ROOF} ${-W + 40} ${ROOF}H${W - 40}Q${W + 14} ${ROOF} ${W + 18} ${-H + 4}Z`} fill="url(#coral)" {...S} strokeWidth={6} /><path d={`M${-W + 30} ${ROOF + 9}H${W - 30}`} stroke="#ffc2b2" strokeWidth={6} strokeLinecap="round" />
        {[...Array(14)].map((_, i) => { const w = (2 * W + 40) / 14, a = -W - 20 + i * w; return <path key={i} d={`M${a} ${-H - 2}H${a + w}V${-H + 14}A${w / 2} 22 0 0 1 ${a} ${-H + 14}Z`} fill={i % 2 ? '#fff7e8' : '#f0705c'} {...S} strokeWidth={4.5} />; })}
        <g transform={`translate(-335 ${ROOF})`}><g transform={`rotate(${-hatch * 116})`}><path d="M-6 -3H146Q146 -22 122 -22H18Q-6 -22 -6 -3Z" fill="url(#brass)" {...S} /></g><circle r={8} fill="url(#brass)" stroke={INK} strokeWidth={4} /></g>
        <g transform={`translate(352 ${ROOF})`}><g transform={`rotate(${mix(-26, 40, lever)})`}><path d="M0 0V-92" stroke={INK} strokeWidth={17} strokeLinecap="round" /><path d="M0 0V-92" stroke="#efc055" strokeWidth={9} strokeLinecap="round" /><circle cy={-98} r={19} fill="url(#coral)" {...S} /><circle cx={-6} cy={-104} r={5} fill="#fff" opacity={0.7} /></g><path d="M-34 0Q-30 -26 0 -26Q30 -26 34 0Z" fill="url(#brass)" {...S} /></g>
        <Wheel t={t} {...wheel} />{panda}{onRoof?.front}
      </g>
      {/* Ira's own small cabin, on the outside */}
      <g transform="translate(-566 0)">
        {[-1, 1].map((d) => <g key={d}><path d={`M${d * 112} 6V-520`} stroke={INK} strokeWidth={17} /><path d={`M${d * 112} 6V-520`} stroke="url(#brassH)" strokeWidth={9} /><path d={`M${d * 112} 6V-520`} stroke="#efc055" strokeWidth={9} opacity={0.8} /></g>)}
        <path d="M-108 -150H108M-108 -80H108" stroke={INK} strokeWidth={11} /><path d="M-108 -150H108M-108 -80H108" stroke="#d9a945" strokeWidth={5} />
        {ira}
        <path d="M-126 2H126V24Q126 38 108 38H-108Q-126 38 -126 24Z" fill="url(#coral)" {...S} strokeWidth={6} /><path d="M-120 9H120" stroke="#ffe39a" strokeWidth={5} />
        {[...Array(9)].map((_, i) => <g key={i}><path d={`M${-96 + i * 24} 0V-118`} stroke={INK} strokeWidth={9} /><path d={`M${-96 + i * 24} 0V-118`} stroke="#efc055" strokeWidth={4.5} /></g>)}<path d="M-122 -122H122" stroke={INK} strokeWidth={21} strokeLinecap="round" /><path d="M-122 -122H122" stroke="#efc055" strokeWidth={12} strokeLinecap="round" /><path d="M-118 -125H118" stroke="#fff3bd" strokeWidth={4} strokeLinecap="round" />
        <path d="M-134 -500Q-120 -566 0 -570Q120 -566 134 -500Z" fill="#fff7e8" {...S} strokeWidth={6} />{[-1, 0, 1].map((k) => <path key={k} d={`M${k * 78 - 20} -500Q${k * 60 - 14} -556 ${k * 8 - 4} -568H${k * 8 + 4}Q${k * 60 + 14} -556 ${k * 78 + 20} -500Z`} fill="#f0705c" />)}<path d="M-134 -500Q-120 -566 0 -570Q120 -566 134 -500Z" fill="none" {...S} strokeWidth={6} />{[...Array(7)].map((_, i) => <path key={i} d={`M${-134 + i * 38.3} -500a19 17 0 0 0 38.3 0Z`} fill={i % 2 ? '#f0705c' : '#fff7e8'} {...S} strokeWidth={4} />)}
      </g>
    </g>
  );
};

/* ---- places ---- */
const pin = (v: View) => { const z = Math.max(1.02, v.z); return {z, cx: 960 + cl(v.cx - 960, -(1050 - 960 / z), 1050 - 960 / z), cy: 540 + cl(v.cy - 540, -(588 - 540 / z), 588 - 540 / z)}; };
/** a painted place with the action pinned to it. Close up, the painting goes softly out of focus like a real lens */
export const Set: React.FC<{id: string; v: View; blur?: number; r?: number; children?: any; behind?: any}> = ({id, v, blur, r = 0, children, behind}) => {
  const f = pin(v), b = blur ?? cl((f.z - 1.3) / 0.6);
  return (
    <g transform={`translate(960 540) rotate(${r}) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>
      {b < 1 && <Pic id={id} x={-96} y={-54} w={2112} />}{b > 0 && <Pic id={id + '_blur'} x={-96} y={-54} w={2112} op={b} />}
      {behind && <>{behind}<Pic id="rooffront" x={-96} y={-54} w={2112} /></>}
      {children}
    </g>
  );
};
const Puff: React.FC<{x: number; y: number; s: number; o?: number}> = ({x, y, s, o = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M-120 30C-170 28 -168 -22 -122 -22C-116 -66 -52 -76 -30 -44C-6 -92 76 -78 78 -30C128 -38 146 24 104 30Z" fill="#ffffff" stroke="#b9ddee" strokeWidth={5} /><path d="M-120 30C-140 28 -148 14 -146 4C-90 16 60 18 122 4C122 20 116 28 104 30Z" fill="#d6ecf7" /></g>;
/** the front of the hotel, going past as the lift rides up. d = how far it has gone, in pixels; blow = the sneeze sweeps the clouds away */
const PER = 0.277 * 1188;
export const Tower: React.FC<{t: number; v: View; d: number; blow?: number; r?: number; children?: any; over?: any}> = ({t, v, d, blow = 0, r = 0, children, over}) => {
  const id = uid(), f = pin(v), y0 = -54 + 0.4 * 1188, off = ((d % PER) + PER) % PER;
  return (
    <g transform={`translate(960 540) rotate(${r}) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>
      <rect x={-200} y={-200} width={2320} height={1500} fill="url(#sky)" /><g transform={`translate(0 ${Math.min(420, d * 0.045)})`}><rect x={-200} y={760} width={2320} height={900} fill="url(#sea)" /><path d="M-200 760H2120" stroke="#e8fbff" strokeWidth={5} opacity={0.7} />{[...Array(24)].map((_, i) => <path key={i} d={`M${rnd(i) * 2200 - 140} ${790 + rnd(i * 3) * 300}h${30 + rnd(i * 5) * 70}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.25 + 0.4 * Math.abs(sn(t, 2.5, rnd(i * 7)))} />)}</g>
      {[...Array(8)].map((_, i) => { const y = ((rnd(i * 3) * 1500 + d * (0.25 + rnd(i) * 0.2)) % 1500) - 190, side = i % 2; return <Puff key={i} x={(side ? 1810 : 110) + (rnd(i * 5) - 0.5) * 190 + sn(t, 9, rnd(i)) * 20 + (side ? 1 : -1) * blow * (900 + 500 * rnd(i))} y={y} s={0.7 + rnd(i * 9) * 0.6} />; })}
      <clipPath id={id}><rect x={0} y={0} width={1} height={1} transform={`translate(214 -80) scale(1492 1260)`} /></clipPath>
      <g clipPath={`url(#${id})`}>{[-1, 0, 1, 2, 3, 4].map((k) => { const Y = -80 + (k - 1) * PER + off; return Y > 1190 || Y + PER < -90 ? null : <Band key={k} id={id + 'b' + (k + 1)} y={Y} src={y0} />; })}</g>
      {[196, 1690].map((x) => <g key={x}><rect x={x} y={-90} width={34} height={1280} fill="url(#shaft)" stroke="#8d7462" strokeWidth={4} /><path d={`M${x + 11} -90V1190`} stroke="#e0ba6a" strokeWidth={4} /></g>)}
      {children}{over}
    </g>
  );
};
const Band: React.FC<{id: string; y: number; src: number}> = ({id, y, src}) => <g transform={`translate(0 ${y - src})`}><clipPath id={id}><rect x={150} y={src} width={1600} height={PER + 1.5} /></clipPath><g clipPath={`url(#${id})`}><Pic id="hotel" x={-96} y={-54} w={2112} /></g></g>;

/* ---- weather, water, light ---- */
export const Splash: React.FC<{t: number; a: number; x: number; y: number; s?: number; n?: number}> = ({t, a, x, y, s = 1, n = 16}) => {
  const p = t - a;
  if (p < 0 || p > 1.5) return null;
  const up = Math.sin(cl(p / 0.55) * Math.PI);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 0.16, 0.34].map((d) => { const q = cl((p - d) / 1.1); return q > 0 && q < 1 && <ellipse key={d} rx={40 + 190 * eo(q)} ry={(40 + 190 * eo(q)) * 0.22} fill="none" stroke="#fff" strokeWidth={8 * (1 - q)} opacity={0.9 * (1 - q)} />; })}
      {up > 0.01 && <path d={`M-92 6C-80 ${-90 * up} -74 ${-150 * up} -96 ${-176 * up}C-60 ${-160 * up} -46 ${-120 * up} -36 ${-90 * up}C-26 ${-190 * up} -10 ${-236 * up} 0 ${-262 * up}C10 ${-236 * up} 26 ${-190 * up} 36 ${-90 * up}C46 ${-120 * up} 60 ${-160 * up} 96 ${-176 * up}C74 ${-150 * up} 80 ${-90 * up} 92 6Z`} fill="#c9f2fb" stroke="#3f9cc4" strokeWidth={6} strokeLinejoin="round" />}
      {[...Array(n)].map((_, i) => { const g = -Math.PI * (0.12 + 0.76 * rnd(i + a)), v = 330 + 380 * rnd(i * 3 + a), X = Math.cos(g) * v * p, Y = Math.sin(g) * v * p + 620 * p * p, r = (7 + 13 * rnd(i * 7)) * cl(1.5 - p * 1.3); return Y > 20 || r <= 0 ? null : <circle key={i} cx={X} cy={Y} r={r} fill="#dff8ff" stroke="#3f9cc4" strokeWidth={4} />; })}
    </g>
  );
};
export const Streaks: React.FC<{t: number; o: number; seed?: number; n?: number; a?: number}> = ({t, o, seed = 0, n = 26, a = 0}) => o <= 0 ? null : (
  <g opacity={o} transform={`rotate(${a} 960 540)`}>{[...Array(n)].map((_, i) => { const w = 240 + 460 * rnd(i + seed), X = 2400 - ((rnd(i * 5) * 3000 + t * (3600 + 1800 * rnd(i * 3))) % 3000); return <path key={i} d={`M${X} ${rnd(i * 7 + seed) * 1200 - 60}q${-w / 2} ${20 * (rnd(i * 9) - 0.5)} ${-w} 0`} stroke="#fff" strokeWidth={5 + 11 * rnd(i * 2)} strokeLinecap="round" fill="none" />; })}</g>
);
export const Beam: React.FC<{x: number; y: number; w: number; top?: number; o: number}> = ({x, y, w, top = -900, o}) => o <= 0 ? null : <g opacity={o}><path d={`M${x - 30} ${top}L${x - w} ${y}A${w} ${w * 0.16} 0 0 0 ${x + w} ${y}L${x + 30} ${top}Z`} fill="url(#beam)" opacity={0.62} /><ellipse cx={x} cy={y} rx={w} ry={w * 0.16} fill="#fffbd0" opacity={0.55} /></g>;

/* ---- the whale. 0,0 = between its eyes; its face is about 1000 wide ---- */
export const Whale: React.FC<{t: number; x: number; y: number; s?: number; smile?: number; feel?: Feel; lx?: number; ly?: number; spout?: number; wave?: number; steady?: boolean}> = ({t, steady, x, y, s = 1, smile = 1, feel = 'calm', lx = 0, ly = 0, spout = 0, wave = 0}) => {
  const id = uid(), br = 1 + sn(t, 3.4) * 0.01, m = `M${mix(-150, -400, smile)} ${mix(210, 150, smile)}Q0 ${mix(220, 420, smile)} ${mix(150, 400, smile)} ${mix(210, 150, smile)}`, low = `Q0 ${mix(228, 640, smile)} ${mix(-150, -400, smile)} ${mix(210, 150, smile)}Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * br} ${s})`} strokeLinejoin="round">
      {spout > 0 && <g transform={`translate(0 -300) scale(1 ${spout})`}>{[-1, 1].map((d) => <path key={d} d={`M${d * 8} 0C${d * 4} -90 ${d * 20} -150 ${d * 92} -158C${d * 134} -160 ${d * 150} -120 ${d * 138} -84C${d * 122} -112 ${d * 92} -116 ${d * 74} -96C${d * 40} -70 ${d * 34} -30 ${d * 30} 0Z`} fill="#d9f6ff" stroke="#3f8cc0" strokeWidth={7} />)}</g>}
      {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 500} 330) rotate(${d * (sn(t, 1.2, d * 0.2) * 8 - (d > 0 ? wave * 62 : 0))})`}><path d={`M${-d * 60} -50C${d * 60} -110 ${d * 210} -80 ${d * 260} 40C${d * 170} 20 ${d * 60} 50 ${-d * 50} 90Z`} fill="url(#whale)" stroke="#23406e" strokeWidth={9} /></g>)}
      <path d="M0 -300C320 -300 540 -110 552 150C560 420 520 700 500 900H-500C-520 700 -560 420 -552 150C-540 -110 -320 -300 0 -300Z" fill="url(#whale)" stroke="#23406e" strokeWidth={10} />
      <path d="M-540 190C-380 330 380 330 540 190C552 430 520 700 500 900H-500C-520 700 -552 430 -540 190Z" fill="url(#wbelly)" />{[-330, -220, -110, 0, 110, 220, 330].map((q) => <path key={q} d={`M${q * 1.06} ${430 - Math.abs(q) * 0.16}Q${q * 1.1} 600 ${q} 900`} stroke="#9cc6de" strokeWidth={7} fill="none" />)}
      <path d="M-330 -210C-200 -268 -60 -276 40 -270" stroke="#d6f1ff" strokeWidth={26} strokeLinecap="round" fill="none" opacity={0.6} />
      {[[-120, -190, 13], [-60, -214, 9], [-160, -150, 8], [330, -120, 12], [372, -74, 8]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill="#b9e4fa" opacity={0.75} />)}
      <Eyes t={t} steady={steady} y={0} r={74} gap={270} lx={lx} ly={ly} feel={feel} skin="#4f9fe0" seed={0.9} />
      {[-1, 1].map((d) => <ellipse key={d} cx={d * 420} cy={96} rx={58} ry={34} fill="#ff9fb0" opacity={0.6} />)}
      <clipPath id={id}><path d={m + low} /></clipPath><path d={m + low} fill="#7d2236" stroke="#23406e" strokeWidth={11} />
      <g clipPath={`url(#${id})`}>{smile > 0.25 && <path d={`M-420 100Q0 ${mix(220, 420, smile) - 36} 420 100V${mix(170, 200, smile)}Q0 ${mix(240, 520, smile)} -420 ${mix(170, 200, smile)}Z`} fill="#fffdf6" stroke="#23406e" strokeWidth={5} />}{smile > 0.25 && [-300, -200, -100, 0, 100, 200, 300].map((q) => <path key={q} d={`M${q} 100V560`} stroke="#b5c8d8" strokeWidth={5} />)}</g><path d={m + low} fill="none" stroke="#23406e" strokeWidth={11} />
      <g transform="translate(150 -296) rotate(12)" {...S} strokeWidth={6}><path d="M-52 0C-52 -42 52 -42 52 0Z" fill="#fffdf6" /><rect x={-66} y={-8} width={132} height={26} rx={11} fill="#fffdf6" /><path d="M-60 6H60" stroke="#3f8fdb" strokeWidth={7} /></g>
    </g>
  );
};
export {kf};
