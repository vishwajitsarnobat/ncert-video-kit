// The cast and props of "Why Did the Biggest Number Get the Smallest Piece?"
// People and places are painted (pictures.json). Bunty, the ant, the guests, the dosa and everything that is counted or measured is drawn here.
// The dosa is always 2 m = LEN pixels long, so every piece on screen is to scale: 1 cm = CM pixels.
import React from 'react';
import {PaintedFace, type Head} from './faces';
import {Pic, back, cl, ei, eio, eo, hOf, mix, pr, rnd, sc, sn, type Mood, type P} from '@kit';
import {CREAM, INK, Txt, fit, widthOf} from './text';

export const CORAL = '#e4583f', TEAL = '#1f8f86', GOLD = '#f2a81d', NAVY = '#1f3658', PLUM = '#a94a96'; // each number keeps its colour: 5 teal, 9 coral, 100 plum
export const DX = 210, LEN = 1500, CM = LEN / 200, TY = 752; // the dosa starts at DX and rests on y = TY
export const popIn = (t: number, a: number, d = 0.36) => (t < a ? 0 : pr(t, a, a + d, back));
export const bump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));
/** a hop from one place to another: 0..1 and the height of the arc */
export const hop = (t: number, a: number, d: number, h: number) => { const p = pr(t, a, a + d, eio); return {p, up: -Math.sin(p * Math.PI) * h}; };
const uid = () => React.useId().replace(/\W/g, '');

export const Paint: React.FC = () => (
  <defs>
    {([['gFur', '#c98a52', '#a4652f', '#7f4a20'], ['gCream', '#fff6e2', '#f6dfb8', '#e2bd88'], ['gDosa', '#ffdf93', '#eeae4a', '#b96f1f'], ['gHot', '#fff3a8', '#ffc93a', '#e88a12'], ['gBrass', '#fff0ac', '#eebb45', '#b27a1b'], ['gWood', '#e3a765', '#c48143', '#935626'],
      ['gPlate', '#ffffff', '#f7fbff', '#cfe0f0'], ['gCoral', '#ff8f76', '#e4583f', '#b8382a'], ['gTeal', '#5cc9b8', '#1f8f86', '#13635f'], ['gBlue', '#7fc3f2', '#3a86cf', '#235c9b'], ['gHat', '#4f6fa8', '#2b4678', '#1c2f55'], ['gCloud', '#ffffff', '#ffffff', '#cfe6f8'], ['gAnt', '#e0704a', '#b8432c', '#7e2a1f'], ['gSilver', '#ffffff', '#d3e0ec', '#8fa6bd'], ['gSeat', '#ff9a83', '#e4583f', '#c2402e']] as string[][]).map(([id, a, b, c]) => (
      <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="0.5" stopColor={b} /><stop offset="1" stopColor={c} /></linearGradient>
    ))}
    <radialGradient id="rFur" cx=".4" cy=".28" r=".85"><stop offset="0" stopColor="#d79a60" /><stop offset=".55" stopColor="#ad6d36" /><stop offset="1" stopColor="#7f4a20" /></radialGradient>
    <radialGradient id="rGlow"><stop offset="0" stopColor="#fffbe0" stopOpacity=".95" /><stop offset="1" stopColor="#fffbe0" stopOpacity="0" /></radialGradient>
  </defs>
);

/* ---------------- painted people ---------------- */
export const HEADS: Record<string, Head> = {
  diya: {x: 251, y: 248, r: 116, nose: 55, lips: 86, skin: '#cd895c', build: 'child'},
  diyawrite: {x: 346, y: 246, r: 112, nose: 54, lips: 86, turn: 28, tilt: 8, skin: '#cd895c', build: 'child'},
  diyapoint: {x: 336, y: 248, r: 111, nose: 53, lips: 84, turn: 25, tilt: 3, skin: '#cd895e', build: 'child'},
  diyacheer: {x: 483, y: 240, r: 116, nose: 55, lips: 86, tilt: 2, skin: '#cc8a5e', build: 'child'},
  chefup: {x: 462, y: 258, r: 96, nose: 50, lips: 80, turn: 28, skin: '#c78559', build: 'chef'},
  chefdown: {x: 374, y: 258, r: 96, nose: 50, lips: 80, turn: 28, skin: '#c9885c', build: 'chef'},
  chefshow: {x: 499, y: 258, r: 93, nose: 48, lips: 79, skin: '#c78456', build: 'chef'},
  granny: {x: 520, y: 128, r: 84, nose: 46, lips: 76, turn: -30, skin: '#c78559', build: 'grandmother'},
};
const TALL: Record<string, number> = {chefup: 1.3, chefdown: 1.3, chefshow: 1.3, granny: 1.16};
/* where the feet stand, in the picture (the arms push some pictures off centre) */
const FOOT: Record<string, number> = {diya: 251, diyawrite: 240, diyapoint: 325, diyacheer: 490, chefup: 455, chefdown: 365, chefshow: 495, granny: 480};
export type Act = {id: string; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; lean?: number; dip?: number; seed?: number; flip?: boolean; still?: boolean};
/** x,y = between the feet; gh = how tall Diya would be there */
export const Kid: React.FC<Act & {t: number; x: number; y: number; gh: number}> = ({t, id, x, y, gh, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0, lean = 0, dip = 0, seed = 0.5, flip, still}) => {
  const W = 1 / sc(id, 1), H = hOf(id, W), k = (gh / 1316) * (TALL[id] || 1);
  return (
    <g transform={`translate(${x} ${y}) skewX(${-lean}) scale(${k * (flip ? -1 : 1) * (1 + dip * 0.3)} ${k * (1 - dip) * (1 + (still ? 0 : sn(t, 2.8, seed) * 0.004))}) translate(${-FOOT[id]} ${-H})`}>
      <Pic id={id} x={0} y={0} w={W} />
      <PaintedFace t={still ? 0.2 : t} head={HEADS[id]} mood={mood} was={was} p={pr(t, since, since + 0.22, eio)} lx={flip ? -lx : lx} ly={ly} seed={seed} mute={id === 'granny'} />
    </g>
  );
};
/** the chef at work: up and down with the knife; `hits` are the moments the blade lands */
export const Chef: React.FC<{t: number; x: number; y: number; gh: number; hits?: number[]; mood?: Mood; rest?: 'chefshow' | 'chefup'; ly?: number; lx?: number; fast?: [number, number]; still?: boolean; flip?: boolean}> = ({t, x, y, gh, hits = [], mood = 'calm', rest = 'chefshow', lx = 0.4, ly = 0.5, fast, still, flip}) => {
  let id: string = rest, dip = 0;
  if (hits.length && t > hits[0] - 0.45 && t < hits[hits.length - 1] + 0.42) id = 'chefup';
  for (const h of hits) if (t > h - 0.07 && t < h + 0.2) { id = 'chefdown'; dip = 0.05 * (1 - cl((t - h) / 0.2)); }
  if (fast && t > fast[0] && t < fast[1]) { const k = Math.floor((t - fast[0]) * 15); id = k % 2 ? 'chefdown' : 'chefup'; dip = k % 2 ? 0.03 : 0; }
  return <Kid t={t} id={id} x={x} y={y} gh={gh} mood={mood} lx={flip ? -lx : lx} ly={ly} dip={dip} seed={0.27} still={still} flip={flip} />;
};
/** the path of the blade, for one chop */
export const Swish: React.FC<{t: number; a: number; x: number; y: number; s?: number}> = ({t, a, x, y, s = 1}) => {
  const p = (t - a + 0.09) / 0.26;
  return p <= 0 || p >= 1 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - p} strokeLinecap="round" fill="none">
      <path d="M-46 -330Q34 -210 4 0" stroke="#fff" strokeWidth={26 * (1 - p)} /><path d="M-46 -330Q34 -210 4 0" stroke="#9cc7ea" strokeWidth={8 * (1 - p)} />
      {[-1, 1].map((d) => <path key={d} d={`M${d * 18} -8L${d * (40 + 40 * p)} ${-34 - 30 * p}M${d * 26} 2L${d * (60 + 44 * p)} -4`} stroke="#fff6cf" strokeWidth={9} />)}
    </g>
  );
};

/* ---------------- Bunty ---------------- */
export type Bm = 'smile' | 'grin' | 'sly' | 'flat' | 'sad' | 'shock' | 'inhale' | 'sneeze' | 'sorry' | 'joy' | 'soft';
type BF = {eye: number; shut?: number; brow: number; tilt: number; mouth: string; fill?: string; tongue?: number};
const BF: Record<Bm, BF> = {
  smile: {eye: 1, brow: 0, tilt: 0, mouth: 'M-46 52Q0 86 46 52'},
  grin: {eye: 0.86, brow: 5, tilt: 0, mouth: 'M-60 46Q0 66 60 46Q50 100 0 102Q-50 100 -60 46Z', fill: '#fff8ec'},
  sly: {eye: 0.58, brow: 4, tilt: -8, mouth: 'M-40 58Q8 82 54 44'},
  flat: {eye: 0.72, brow: -2, tilt: 0, mouth: 'M-34 66H34'},
  sad: {eye: 1, brow: 8, tilt: 15, mouth: 'M-36 76Q0 50 36 76'},
  shock: {eye: 1.16, brow: 16, tilt: 4, mouth: 'M-20 70A20 24 0 1 0 20 70A20 24 0 1 0 -20 70Z', fill: '#6b1f22'},
  inhale: {eye: 0.34, brow: 14, tilt: 13, mouth: 'M-38 62Q0 40 38 62Q46 116 0 120Q-46 116 -38 62Z', fill: '#6b1f22', tongue: 1},
  sneeze: {eye: 0, shut: 1, brow: -8, tilt: -14, mouth: 'M-52 52Q0 30 52 52Q62 128 0 132Q-62 128 -52 52Z', fill: '#6b1f22', tongue: 1},
  sorry: {eye: 0.9, brow: 8, tilt: 12, mouth: 'M-44 62Q-22 78 0 64T44 60'},
  joy: {eye: 0, shut: -1, brow: 10, tilt: 0, mouth: 'M-58 46Q0 62 58 46Q50 116 0 118Q-50 116 -58 46Z', fill: '#6b1f22', tongue: 1},
  soft: {eye: 0.8, brow: 4, tilt: 5, mouth: 'M-30 58Q0 76 30 58'},
};
const bl = (t: number, s = 0) => { const c = (t + s) % 3.7; return c < 0.17 ? Math.sin((c / 0.17) * Math.PI) : 0; };
export const TopHat: React.FC<{h?: number; a?: number}> = ({h = 1, a = 0}) => (
  <g transform={`rotate(${a})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
    <path d={`M-62 0L-72 ${-150 * h}Q0 ${-172 * h} 72 ${-150 * h}L62 0Z`} fill="url(#gHat)" />
    <path d={`M-64 -8L-66.5 -46Q0 -34 66.5 -46L64 -8Q0 4 -64 -8Z`} fill={GOLD} />
    <path d={`M-48 -56L-54 ${-138 * h}`} stroke="#8fabd9" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
    <ellipse cx={0} cy={0} rx={116} ry={20} fill="url(#gHat)" />
  </g>
);
export const BearHead: React.FC<{t: number; mood?: Bm; lx?: number; ly?: number; hat?: number; twitch?: number; still?: boolean}> = ({t, mood = 'smile', lx = 0, ly = 0, hat = 1, twitch = 0, still}) => {
  const f = BF[mood], b = still ? 0 : bl(t, 0.8), e = f.eye * (1 - b), id = uid(), nx = Math.sin(t * 46) * 7 * twitch, ny = Math.cos(t * 39) * 4 * twitch;
  return (
    <g stroke={INK} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
      {[-1, 1].map((d) => <g key={d}><circle cx={d * 118} cy={-98} r={46} fill="url(#rFur)" /><circle cx={d * 116} cy={-94} r={25} fill="#f0b98c" stroke="none" /></g>)}
      <path d="M-166 8C-168 -92 -96 -138 0 -138C96 -138 168 -92 166 8C166 98 92 136 0 136C-92 136 -166 98 -166 8Z" fill="url(#rFur)" />
      <path d="M-124 -62Q-88 -112 -26 -118" stroke="#e9b27c" strokeWidth={9} fill="none" opacity={0.6} />
      <ellipse cx={0} cy={58} rx={92} ry={70} fill="url(#gCream)" strokeWidth={5} />
      {[-1, 1].map((d) => <ellipse key={d} cx={d * 118} cy={42} rx={26} ry={17} fill="#ee6e55" opacity={0.42} stroke="none" />)}
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${d * 64} -24)`}>
          {f.shut || e < 0.12 ? <path d={f.shut === -1 ? 'M-28 8Q0 -26 28 8' : f.shut ? `M${-26 * d} -14L${22 * d} 2L${-26 * d} 16` : 'M-26 4Q0 18 26 4'} fill="none" strokeWidth={9} /> : (
            <g>
              <clipPath id={id + (d > 0 ? 'r' : 'l')}><path d={`M-31 ${34 - 68 * cl(e, 0, 1.2)}H31V40H-31Z`} /></clipPath>
              <ellipse rx={30} ry={35} fill="#8a5427" stroke="none" />
              <g clipPath={`url(#${id + (d > 0 ? 'r' : 'l')})`}>
                <ellipse rx={29} ry={34} fill="#fffdf4" stroke="none" />
                <ellipse cx={lx * 11} cy={ly * 13} rx={18.5} ry={21} fill="#2a1710" stroke="none" />
                <circle cx={lx * 11 - 6} cy={ly * 13 - 8} r={6.5} fill="#fff" stroke="none" /><circle cx={lx * 11 + 6} cy={ly * 13 + 8} r={3} fill="#fff" stroke="none" />
              </g>
              <ellipse rx={30} ry={35} fill="none" strokeWidth={5.5} />
              {e < 0.95 && <path d={`M-29 ${34 - 68 * cl(e)}H29`} strokeWidth={7} />}
            </g>
          )}
          <path d="M-26 0Q0 -13 26 0" transform={`translate(0 ${-50 - f.brow}) rotate(${d * f.tilt})`} fill="none" stroke="#5c3215" strokeWidth={13} />
        </g>
      ))}
      <g transform={`translate(${nx} ${ny})`}>
        <path d={f.mouth} fill={f.fill || 'none'} strokeWidth={7} />
        {mood === 'grin' && <path d="M-56 70Q0 88 56 70M-22 58V96M22 58V96" fill="none" strokeWidth={3.5} />}
        {f.tongue && <ellipse cx={0} cy={106} rx={25} ry={12} fill="#ea7c78" stroke="none" />}
        <path d="M-32 12Q0 -4 32 12Q28 42 0 44Q-28 42 -32 12Z" fill="#3a2016" /><path d="M-15 14Q-3 8 8 12" stroke="#a97e69" strokeWidth={6} fill="none" />
      </g>
      {hat > 0 && <g transform="translate(10 -124) rotate(5)"><TopHat h={hat} /></g>}
    </g>
  );
};
export type Bear = {t: number; x: number; y: number; s?: number; mood?: Bm; lx?: number; ly?: number; L?: P; R?: P; hx?: number; hy?: number; hr?: number; hat?: number; sq?: number; twitch?: number; still?: boolean; lean?: number; front?: React.ReactNode; legs?: boolean};
/** x,y = between his feet. He is about 580 tall without the hat at s = 1. L, R = where his paws are (from x,y, before scaling). */
export const Bunty: React.FC<Bear> = ({t, x, y, s = 1, mood, lx, ly, L = [-205, -170], R = [205, -170], hx = 0, hy = 0, hr = 0, hat = 1, sq = 0, twitch, still, lean = 0, front, legs = true}) => {
  const b = still ? 0 : sn(t, 2.6) * 0.012;
  const arm = (d: number, [px, py]: P) => {
    const ax = d * 142, ay = -302, far = Math.hypot(px - ax, py - ay), bend = Math.max(0, 200 - far) * 0.55 + 26, mx = (ax + px) / 2 + d * bend, my = (ay + py) / 2 + bend * 0.45, q = `M${ax} ${ay}Q${mx} ${my} ${px} ${py}`;
    return <g key={d} fill="none" strokeLinecap="round"><path d={q} stroke={INK} strokeWidth={74} /><path d={q} stroke="#a9692f" strokeWidth={60} /><path d={`M${ax - 8} ${ay - 12}Q${mx - 8} ${my - 12} ${px - 6} ${py - 12}`} stroke="#cf955b" strokeWidth={14} opacity={0.8} /><circle cx={px} cy={py} r={41} fill="url(#rFur)" stroke={INK} strokeWidth={7} /><path d={`M${px - 14} ${py + 20}v14M${px + 12} ${py + 20}v14`} stroke={INK} strokeWidth={5} /></g>;
  };
  return (
    <g transform={`translate(${x} ${y}) skewX(${-lean}) scale(${s * (1 + sq * 0.5 + b * 0.4)} ${s * (1 - sq + b)})`} strokeLinejoin="round">
      {legs && [-1, 1].map((d) => <g key={d} stroke={INK} strokeWidth={7}><ellipse cx={d * 82} cy={-28} rx={74} ry={36} fill="url(#rFur)" /><ellipse cx={d * 92} cy={-24} rx={30} ry={18} fill="#e9b88a" strokeWidth={4} /></g>)}
      <path d="M-190 -168C-194 -300 -118 -372 0 -372C118 -372 194 -300 190 -168C188 -62 108 -16 0 -16C-108 -16 -188 -62 -190 -168Z" fill="url(#rFur)" stroke={INK} strokeWidth={7} />
      <ellipse cx={0} cy={-158} rx={112} ry={122} fill="url(#gCream)" />
      {/* a waistcoat that gave up two dosas ago */}
      {[-1, 1].map((d) => <path key={d} d={`M${d * 72} -352Q${d * 160} -322 ${d * 176} -220Q${d * 176} -168 ${d * 158} -132Q${d * 116} -138 ${d * 92} -164Q${d * 44} -262 ${d * 72} -352Z`} fill="url(#gCoral)" stroke={INK} strokeWidth={6} />)}
      <path d="M-74 -224Q0 -206 74 -224" stroke={GOLD} strokeWidth={7} fill="none" /><circle cx={-84} cy={-226} r={10} fill={GOLD} stroke={INK} strokeWidth={4} /><circle cx={84} cy={-226} r={10} fill={GOLD} stroke={INK} strokeWidth={4} />
      <g transform={`translate(${hx} ${-440 + hy}) rotate(${hr})`}><BearHead t={t} mood={mood} lx={lx} ly={ly} hat={hat} twitch={twitch} still={still} /></g>
      <g transform="translate(0 -318)" stroke={INK} strokeWidth={6}><path d="M0 0L-52 -25Q-62 0 -52 25ZM0 0L52 -25Q62 0 52 25Z" fill="url(#gTeal)" /><circle r={13} fill={TEAL} /></g>
      {front}
      {arm(-1, L)}{arm(1, R)}
    </g>
  );
};

/* ---------------- the ant ---------------- */
/** y = the ground. About 150 tall. ring = a slice of dosa worn like a lifebelt. */
export const Ant: React.FC<{t: number; x: number; y: number; s?: number; ring?: boolean; mood?: 'happy' | 'bow' | 'shy'; lx?: number; ly?: number; face?: number; bow?: number; arm?: P; seed?: number; children?: any}> = ({t, x, y, s = 1, ring, mood = 'happy', lx = 0, ly = 0, face = 1, bow = 0, arm, seed = 0, children}) => {
  const b = bl(t, seed * 2.1), w = sn(t, 1.1, seed) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * face} ${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-14 -34L-28 0M12 -34L26 0M-2 -32L0 0" fill="none" strokeWidth={8} />
      <g transform={`rotate(${bow * 46} 0 -30)`}>
        <ellipse cx={0} cy={-42} rx={31} ry={25} fill="url(#gAnt)" />
        {ring && <g transform="translate(0 -52) rotate(-5)"><Ring r={44} /></g>}
        <ellipse cx={0} cy={-68} rx={20} ry={16} fill="url(#gAnt)" />
        {ring && <g transform="translate(0 -52) rotate(-5)"><Ring r={44} front /></g>}
        <path d={arm ? `M18 -72Q34 -76 ${arm[0]} ${arm[1]}` : `M18 -70Q38 -70 ${46 + w * 0.4} ${-86 - w}`} fill="none" strokeWidth={8} /><path d="M-18 -70Q-40 -66 -46 -50" fill="none" strokeWidth={8} />
        <g transform={`translate(0 -112) rotate(${w * 0.3})`}>
          <path d={`M-12 -28Q-22 -54 ${-36 + w * 0.6} -60M12 -28Q22 -54 ${36 + w * 0.6} -60`} fill="none" /><circle cx={-36 + w * 0.6} cy={-60} r={6} fill="#b8432c" /><circle cx={36 + w * 0.6} cy={-60} r={6} fill="#b8432c" />
          <ellipse rx={43} ry={35} fill="url(#gAnt)" /><path d="M-26 -16Q-14 -28 4 -28" stroke="#f3a483" fill="none" opacity={0.8} />
          {[-1, 1].map((d) => b > 0.6 || bow > 0.5 ? <path key={d} d={`M${d * 17 - 10} -2Q${d * 17} 7 ${d * 17 + 10} -2`} fill="none" /> : <g key={d}><ellipse cx={d * 17} cy={-3} rx={13} ry={15} fill="#fffdf4" strokeWidth={3.5} /><circle cx={d * 17 + lx * 5} cy={-2 + ly * 5} r={7} fill="#2a1710" stroke="none" /><circle cx={d * 17 + lx * 5 - 2.5} cy={-5 + ly * 5} r={2.5} fill="#fff" stroke="none" /></g>)}
          <path d={mood === 'shy' ? 'M-8 19Q0 14 8 19' : 'M-12 15Q0 28 12 15'} fill="none" />
        </g>
      </g>
      {children}
    </g>
  );
};
/** a slice of rolled dosa seen from its end, worn or flying */
export const Ring: React.FC<{r: number; front?: boolean; flat?: number}> = ({r, front, flat = 0.36}) => (
  <g stroke={INK} strokeWidth={Math.min(5, r * 0.11)} strokeLinejoin="round">
    {!front && <><ellipse rx={r} ry={r * flat} fill="#c57f2b" /><ellipse rx={r * 0.56} ry={r * flat * 0.5} fill="#8a4f1b" /></>}
    {front && <path d={`M${-r} 0A${r} ${r * flat} 0 0 0 ${r} 0L${r * 0.97} ${r * 0.24}A${r} ${r * flat} 0 0 1 ${-r * 0.97} ${r * 0.24}ZM${-r} 0A${r} ${r * flat} 0 0 0 ${r} 0L${r * 0.56} 0A${r * 0.56} ${r * flat * 0.5} 0 0 1 ${-r * 0.56} 0Z`} fill="url(#gDosa)" />}
  </g>
);
export const Slice: React.FC<{r: number}> = ({r}) => (
  <g stroke={INK} strokeWidth={Math.max(2, r * 0.09)}><circle r={r} fill="#f0b452" /><path d={`M0 0C${r * 0.2} ${-r * 0.26} ${r * 0.44} 0 ${r * 0.24} ${r * 0.3}C0 ${r * 0.56} ${-r * 0.52} ${r * 0.3} ${-r * 0.5} ${-r * 0.1}C${-r * 0.44} ${-r * 0.62} ${r * 0.3} ${-r * 0.7} ${r * 0.62} ${-r * 0.3}`} fill="none" stroke="#a7631f" strokeWidth={r * 0.13} strokeLinecap="round" /></g>
);
export const Umbrella: React.FC<{open: number}> = ({open}) => {
  const w = mix(14, 150, open), h = mix(20, 84, open);
  return (
    <g stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      <path d="M0 0V-128" strokeWidth={8} fill="none" /><path d="M0 0V-128" stroke={GOLD} strokeWidth={3} fill="none" />
      <path d={`M${-w} -100C${-w} ${-100 - h * 1.25} ${w} ${-100 - h * 1.25} ${w} -100Q${w * 0.83} -116 ${w * 0.66} -100Q${w * 0.5} -118 ${w * 0.33} -100Q${w * 0.17} -118 0 -100Q${-w * 0.17} -118 ${-w * 0.33} -100Q${-w * 0.5} -118 ${-w * 0.66} -100Q${-w * 0.83} -116 ${-w} -100Z`} fill="url(#gCoral)" />
      <path d={`M${-w * 0.33} -100Q${-w * 0.3} ${-100 - h * 0.7} 0 ${-100 - h * 0.93}Q${w * 0.3} ${-100 - h * 0.7} ${w * 0.33} -100Q${w * 0.17} -118 0 -100Q${-w * 0.17} -118 ${-w * 0.33} -100Z`} fill={CREAM} />
      <path d={`M0 ${-100 - h * 0.94}v-14`} strokeWidth={7} />
    </g>
  );
};

/* ---------------- the guests: small animals in good hats, each with a plate ---------------- */
const SKIN: [string, string][] = [['#f3c08a', '#fbe3c4'], ['#fff4ea', '#ffd9d2'], ['#8ccf6a', '#d9f2b4'], ['#ffd95e', '#fff2b8'], ['#f08a4b', '#ffe6cf'], ['#7db9ea', '#d6ecfb'], ['#c79be0', '#f0def8']];
const COAT = ['#e4583f', '#1f8f86', '#3a7fc4', '#b0569b', '#f2a81d', '#2f8f6b'];
export const Hat: React.FC<{k: number; s?: number}> = ({k, s = 1}) => (
  <g transform={`scale(${s})`} stroke={INK} strokeWidth={4.5} strokeLinejoin="round">
    {k % 4 === 0 && <><path d="M-24 0V-40H24V0Z" fill={COAT[(k * 3 + 1) % 6]} /><path d="M-24 -8H24V-17H-24Z" fill={CREAM} strokeWidth={3} /><ellipse cx={0} cy={0} rx={42} ry={8} fill={COAT[(k * 3 + 1) % 6]} /></>}
    {k % 4 === 1 && <><ellipse cx={0} cy={0} rx={48} ry={10} fill="#ffe08a" /><path d="M-25 -2C-25 -34 25 -34 25 -2Q0 8 -25 -2Z" fill="#ffd05a" /><path d="M-25 -5Q0 4 25 -5V-12Q0 -3 -25 -12Z" fill={COAT[(k * 5) % 6]} strokeWidth={3} /></>}
    {k % 4 === 2 && <><path d="M-36 2C-44 -20 -20 -40 0 -38C22 -40 46 -20 36 2Q0 14 -36 2Z" fill={COAT[(k * 7 + 2) % 6]} /><path d="M-30 -10Q0 -26 34 -4M-22 -26Q8 -28 30 -14" fill="none" strokeWidth={3.5} /><circle cx={0} cy={-34} r={7} fill={GOLD} /></>}
    {k % 4 === 3 && <><path d="M-30 0L0 -58L30 0Q0 9 -30 0Z" fill={COAT[(k * 5 + 3) % 6]} /><circle cx={0} cy={-59} r={8} fill={GOLD} /><path d="M-19 -18Q0 -10 20 -20" fill="none" stroke={CREAM} strokeWidth={6} /></>}
  </g>
);
export const Plate: React.FC<{r: number; f?: number; k?: number}> = ({r, f = 0.2, k = 0}) => (
  <g stroke={INK} strokeWidth={Math.min(7, 2.5 + r * 0.02)}><ellipse cx={0} cy={r * 0.06} rx={r} ry={r * f} fill="#b9cfe4" /><ellipse rx={r} ry={r * f} fill="url(#gPlate)" /><ellipse rx={r * 0.86} ry={r * f * 0.84} fill="none" stroke={[CORAL, '#3a7fc4', TEAL, GOLD][k % 4]} strokeWidth={Math.max(3, r * 0.04)} /><ellipse rx={r * 0.62} ry={r * f * 0.58} fill="#fbfdff" stroke="#b9cfe4" strokeWidth={2.5} /></g>
);
/** x,y = its feet; about 150 tall with the hat. up = 0..1 how high the plate is held */
export const Guest: React.FC<{t: number; k: number; x: number; y: number; s?: number; up?: number; look?: number; mood?: 'happy' | 'gasp' | 'wow'; hat?: boolean; plate?: boolean; food?: number; still?: boolean; legs?: boolean}> = ({t, k, x, y, s = 1, up = 1, look = 0, mood = 'happy', hat = true, plate = true, food = 0, still, legs = true}) => {
  const [c, belly] = SKIN[k % 7], b = still ? 0 : sn(t, 0.9 + rnd(k) * 0.5, rnd(k * 3)), kind = k % 7, e = still ? 0 : bl(t, rnd(k * 9) * 3.6), px = 34 + b * 2, py = mix(-52, -146, up) - b * 3;
  return (
    <g data-guest={k} transform={`translate(${x} ${y + (still ? 0 : -Math.abs(b) * 4 * up)}) scale(${s})`} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round">
      {legs && <path d="M-13 -8V0M13 -8V0" strokeWidth={10} />}
      {kind === 0 && <><circle cx={-27} cy={-100} r={17} fill={c} /><circle cx={27} cy={-100} r={17} fill={c} /></>}
      {kind === 1 && <><path d="M-20 -96C-38 -146 -16 -154 -8 -100Z" fill={c} /><path d="M20 -96C38 -146 16 -154 8 -100Z" fill={c} /></>}
      {(kind === 4 || kind === 6) && <><path d="M-31 -90L-32 -124L-8 -106Z" fill={c} /><path d="M31 -90L32 -124L8 -106Z" fill={c} /></>}
      {kind === 5 && <><path d="M-26 -96C-64 -112 -66 -60 -30 -66Z" fill={c} /><path d="M26 -96C64 -112 66 -60 30 -66Z" fill={c} /></>}
      <path d="M-31 -6C-37 -50 -20 -62 0 -62C20 -62 37 -50 31 -6Q0 4 -31 -6Z" fill={COAT[(k * 5 + 1) % 6]} /><path d="M-9 -59L0 -40L9 -59Z" fill={CREAM} strokeWidth={3} />
      {plate && <path d={`M22 -42Q${px + 16} ${py * 0.6 - 14} ${px} ${py + 6}`} fill="none" stroke={INK} strokeWidth={15} />}{plate && <path d={`M22 -42Q${px + 16} ${py * 0.6 - 14} ${px} ${py + 6}`} fill="none" stroke={c} strokeWidth={8} />}
      <ellipse cx={0} cy={-80} rx={38} ry={33} fill={c} />
      {kind === 2 && [-1, 1].map((d) => <circle key={d} cx={d * 19} cy={-106} r={13} fill={c} />)}
      <ellipse cx={0} cy={-67} rx={22} ry={14} fill={belly} stroke="none" />
      {[-1, 1].map((d) => { const ey = kind === 2 ? -106 : -86; return mood === 'happy' && e > 0.5 ? <path key={d} d={`M${d * 16 - 7} ${ey}Q${d * 16} ${ey + 6} ${d * 16 + 7} ${ey}`} fill="none" /> : <g key={d} stroke="none"><circle cx={d * 16} cy={ey} r={mood === 'happy' ? 7.5 : 10} fill={mood === 'happy' ? '#2a1710' : '#fffdf4'} />{mood !== 'happy' && <circle cx={d * 16 + look * 4} cy={ey} r={5} fill="#2a1710" />}<circle cx={d * 16 - 2 + look * 4} cy={ey - 2.5} r={2.2} fill="#fff" /></g>; })}
      {kind === 3 ? <path d="M-9 -74H9L0 -62Z" fill="#f08a2b" strokeWidth={3} /> : kind === 5 ? <path d="M0 -74Q-3 -52 11 -48" fill="none" stroke={INK} strokeWidth={14} /> : <ellipse cx={0} cy={-74} rx={5.5} ry={4} fill="#4a2a1c" stroke="none" />}
      {kind === 5 && <path d="M0 -74Q-3 -52 11 -48" fill="none" stroke={c} strokeWidth={7} />}
      {kind !== 3 && kind !== 5 && (mood === 'gasp' ? <ellipse cx={0} cy={-61} rx={5} ry={6} fill="#6b1f22" strokeWidth={2} /> : <path d="M-10 -65Q0 -54 10 -65" fill="none" strokeWidth={3.5} />)}
      {hat && <g transform={`translate(${kind === 5 ? 0 : 2} ${kind === 2 ? -116 : -106}) rotate(${(k % 3) * 4 - 4})`}><Hat k={k} s={0.82} /></g>}
      {plate && <g transform={`translate(${px} ${py})`}><Plate r={37} k={k} />{food > 0 && <g transform={`translate(0 -7) scale(${food})`}><ellipse rx={15} ry={5.5} fill="#eeae4a" strokeWidth={3} /></g>}</g>}
    </g>
  );
};

/* ---------------- cable cars ---------------- */
/** x,y = where it hangs on the cable. 300 wide, floor 330 below. */
export const Car: React.FC<{t: number; x: number; y: number; s?: number; c?: number; seed?: number; up?: number; n?: number; swing?: number; mood?: 'happy' | 'gasp' | 'wow'; children?: any}> = ({t, x, y, s = 1, c = 0, seed = 0, up = 1, n = 3, swing = 0, mood, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 3.1, seed * 0.37) * 2 + swing})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <path d="M0 0V62" strokeWidth={15} /><path d="M0 0V62" stroke="#eebb45" strokeWidth={7} /><circle r={15} fill="url(#gBrass)" /><rect x={-34} y={-10} width={68} height={15} rx={7} fill="url(#gSilver)" />
    <path d="M-132 132V330M132 132V330" strokeWidth={14} /><path d="M-132 132V330M132 132V330" stroke="#eebb45" strokeWidth={6} />
    <path d="M-126 128H126V236H-126Z" fill="#dff3ff" opacity={0.55} stroke="none" />
    {[...Array(n)].map((_, i) => <Guest key={i} t={t} k={seed * 3 + i * 2} x={(i - (n - 1) / 2) * 84} y={322} s={0.96} up={up} mood={mood} legs={false} />)}
    {children}
    <path d="M-160 236H160L146 338Q0 352 -146 338Z" fill={c ? 'url(#gCoral)' : '#ffc83d'} /><path d="M-150 262H150" stroke={CREAM} strokeWidth={12} /><path d="M-160 236H160" strokeWidth={12} stroke={INK} /><path d="M-157 235H157" strokeWidth={5} stroke="#fff3c0" />
    <path d="M-172 132Q-150 62 0 58Q150 62 172 132Z" fill={c ? 'url(#gCoral)' : '#ffc83d'} /><path d="M-172 132H172" strokeWidth={8} />
    <path d="M-128 100Q-86 76 -20 74" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.6} fill="none" />
  </g>
);
export const Cable: React.FC<{a: P; b: P; sag?: number}> = ({a, b, sag = 30}) => { const d = `M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + sag * 2} ${b[0]} ${b[1]}`; return <g fill="none"><path d={d} stroke={INK} strokeWidth={9} /><path d={d} stroke="#aebfd0" strokeWidth={3.5} /></g>; };
/** a cloud with feelings */
export const Cloud: React.FC<{t: number; x: number; y: number; s?: number; mood?: 'calm' | 'shock' | 'cross'; lx?: number}> = ({t, x, y, s = 1, mood = 'calm', lx = 0}) => (
  <g transform={`translate(${x} ${y + sn(t, 4) * 6}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
    <path d="M-150 60C-214 60 -214 -22 -150 -26C-152 -92 -62 -118 -26 -72C10 -132 112 -110 112 -38C186 -44 200 60 128 60Z" fill="url(#gCloud)" />
    {mood === 'cross' && <path d="M-74 -34L-34 -18M46 -34L6 -18" strokeWidth={9} fill="none" />}
    {[-1, 1].map((d) => mood === 'calm' ? <path key={d} d={`M${d * 38 - 26} -6Q${d * 38 - 14} 6 ${d * 38 - 2} -6`} fill="none" /> : <g key={d}><ellipse cx={d * 38 - 14} cy={-2} rx={14} ry={mood === 'cross' ? 12 : 18} fill="#fff" strokeWidth={4} /><circle cx={d * 38 - 14 + lx * 6} cy={-1} r={7} fill="#2a1710" stroke="none" /></g>)}
    {mood === 'calm' ? <path d="M-26 20Q-14 30 -2 20" fill="none" /> : mood === 'cross' ? <path d="M-34 34Q-14 18 8 34" fill="none" /> : <ellipse cx={-14} cy={33} rx={9} ry={11} fill="#6b1f22" strokeWidth={4} />}
    <ellipse cx={-74} cy={16} rx={15} ry={8} fill="#ffb7a8" opacity={0.7} stroke="none" /><ellipse cx={48} cy={16} rx={15} ry={8} fill="#ffb7a8" opacity={0.7} stroke="none" />
  </g>
);

/* ---------------- the dosa ---------------- */
export type Bit = {dx?: number; dy?: number; r?: number; o?: number; hot?: number; s?: number};
/** x = its left end, y = what it lies on, n = equal parts. Each part can be moved on its own. from/to: draw only these parts. */
export const Dosa: React.FC<{x?: number; y?: number; w?: number; h?: number; n?: number; bit?: (i: number) => Bit | null; end?: boolean}> = ({x = DX, y = TY, w = LEN, h = 64, n = 1, bit, end = true}) => {
  const p = w / n, thin = p < 40, sw = thin ? 2 : 6;
  return (
    <g strokeLinejoin="round" data-dosa={n} data-long={w}>
      {[...Array(n)].map((_, i) => {
        const b = bit ? bit(i) : {};
        if (!b || (b.o ?? 1) <= 0) return null;
        const X = x + i * p, spots = thin ? [] : [...Array(Math.ceil(w / 52))].map((_, k) => ({cx: (k + 0.5) * 52 + (rnd(k * 3) - 0.5) * 24, k})).filter((q) => q.cx > i * p + 20 && q.cx < (i + 1) * p - 20), rx = thin ? 1.5 : 13;
        return (
          <g key={i} data-part={(b.hot || 0) > 0.3 ? 'hot' : 'plain'} transform={`translate(${X + p / 2 + (b.dx || 0)} ${y - h / 2 + (b.dy || 0)}) rotate(${b.r || 0}) scale(${b.s ?? 1})`} opacity={b.o ?? 1}>
            <rect x={-p / 2} y={-h / 2} width={p} height={h} rx={rx} fill="url(#gDosa)" stroke={INK} strokeWidth={sw} />
            {spots.map(({cx, k}) => <ellipse key={k} cx={cx - i * p - p / 2} cy={(rnd(k * 7) - 0.45) * h * 0.55} rx={9 + rnd(k) * 9} ry={4 + rnd(k * 5) * 5} fill="#b8691f" opacity={0.42} />)}
            {!thin && <><path d={`M${-p / 2 + 16} ${-h * 0.31}H${p / 2 - 16}`} stroke="#fff0bd" strokeWidth={h * 0.075} strokeLinecap="round" opacity={0.85} /><path d={`M${-p / 2 + 12} ${h * 0.16}Q0 ${h * 0.25} ${p / 2 - 12} ${h * 0.14}`} stroke="#a7631f" strokeWidth={3.5} fill="none" opacity={0.6} /></>}
            {(b.hot || 0) > 0 && <rect x={-p / 2} y={-h / 2} width={p} height={h} rx={rx} fill="#fff27a" stroke={CORAL} strokeWidth={thin ? 3 : 9} opacity={(b.hot || 0) * 0.62} />}
            {(b.hot || 0) > 0 && <rect x={-p / 2} y={-h / 2} width={p} height={h} rx={rx} fill="none" stroke={CORAL} strokeWidth={thin ? 3 : 8} opacity={b.hot} />}
          </g>
        );
      })}
      {end && !thin && n === 1 && <g transform={`translate(${x + w - 5} ${y - h / 2}) scale(.34 1)`}><Slice r={h / 2 - 3} /></g>}
    </g>
  );
};
export const Steam: React.FC<{t: number; x: number; y: number; n?: number; w?: number}> = ({t, x, y, n = 3, w = 90}) => (
  <g fill="none" stroke="#fff" strokeLinecap="round" strokeWidth={9}>{[...Array(n)].map((_, i) => { const p = (t * 0.45 + i / n) % 1, X = x + (i - (n - 1) / 2) * w; return <path key={i} d={`M${X} ${y - p * 80}q-16 -20 0 -40t0 -40`} opacity={Math.sin(p * Math.PI) * 0.7} />; })}</g>
);

/* ---------------- the table: its edge is a brass ruler, exactly as long as the dosa ---------------- */
export const RY = 769, RH = 62;
/** what the camera sees, so that a number on the ruler is never cut by the edge of the frame */
export const Seen = React.createContext<{cx: number; cy: number; z: number} | null>(null);
export const Table: React.FC<{cloth?: Bit; nums?: number; y1?: number}> = ({cloth = {}, nums = 1, y1 = 1030}) => (
  <g stroke={INK} strokeLinejoin="round">
    <ellipse cx={960} cy={y1} rx={830} ry={22} fill="#24415f" opacity={0.16} stroke="none" />
    {[240, 1680].map((x) => <path key={x} d={`M${x - 30} 826L${x - 20} ${y1}H${x + 20}L${x + 30} 826Z`} fill="url(#gWood)" strokeWidth={6} />)}
    {(cloth.o ?? 1) > 0 && <g transform={`translate(${cloth.dx || 0} ${cloth.dy || 0}) rotate(${cloth.r || 0} 960 850)`}>
      <path d={`M150 820H1770V986${[...Array(12)].map(() => 'q-67.5 58 -135 0').join('')}Z`} fill="#fffdf6" strokeWidth={6} /><path d={`M1770 968${[...Array(12)].map(() => 'q-67.5 58 -135 0').join('')}`} fill="none" stroke={CORAL} strokeWidth={9} />
      {[...Array(12)].map((_, i) => <circle key={i} cx={217 + i * 135} cy={936} r={9} fill={i % 2 ? GOLD : TEAL} stroke="none" />)}
    </g>}
    <path d="M168 688H1752L1812 772H108Z" fill="url(#gWood)" strokeWidth={7} /><path d="M190 702H1730M168 728H1752" stroke="#f1c48a" strokeWidth={4} opacity={0.7} />
    <Ruler nums={nums} />
  </g>
);
export const Ruler: React.FC<{nums?: number}> = ({nums = 1}) => {
  const v = React.useContext(Seen);
  const sees = (x: number) => { if (!v) return 1; const X = 960 + (x - v.cx) * v.z, h = 52 * v.z, Y = 540 + (RY + 40 - v.cy) * v.z; return cl((X - h - 40) / 4) * cl((1880 - h - X) / 4) * cl((1050 - Y) / 20); };
  return (
  <g>
    <rect x={108} y={RY} width={1704} height={RH} rx={9} fill="url(#gBrass)" stroke={INK} strokeWidth={6.5} /><path d={`M122 ${RY + 8}H1798`} stroke="#fff8d2" strokeWidth={4} opacity={0.9} />
    {[...Array(201)].map((_, i) => i % 2 ? null : <path key={i} d={`M${DX + i * CM} ${RY + 3}v${i % 100 === 0 ? 26 : i % 20 === 0 ? 21 : i % 10 === 0 ? 15 : 7}`} stroke={INK} strokeWidth={i % 10 ? 1.6 : 4} />)}
    {nums > 0 && [['0', DX - 32], ['1 m', DX + LEN / 2 + 62], ['2 m', DX + LEN + 54]].map(([q, x]) => <Txt key={q} x={x as number} y={RY + 49} s={44} c={INK} o={nums * sees(x as number)}>{q as string}</Txt>)}
  </g>
);
};
/** the length of a piece, read off the ruler: a coral band on the brass, and a tag that hangs from it */
export const Measure: React.FC<{t: number; a: number; b?: number; w: number; x?: number; children: string; s?: number; dx?: number}> = ({t, a, b = 1e9, w, x = DX, children, s = 78, dx = 0}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.4, eo), k = popIn(t, a + 0.25), W = widthOf(children, s) + s * 1.1, H = s * 1.5, cx = x + w / 2 + dx, sw = Math.sin((t - a) * 6) * 9 * Math.exp(-(t - a) * 1.7);
  return (
    <g strokeLinejoin="round" data-measure={(w * p) / CM}>
      <rect x={x} y={RY + 30} width={Math.max(3, w * p)} height={RH - 34} fill={CORAL} stroke={INK} strokeWidth={4} /><path d={`M${x} ${RY - 8}V${RY + RH + 6}M${x + w * p} ${RY - 8}V${RY + RH + 6}`} stroke={INK} strokeWidth={9} strokeLinecap="round" /><path d={`M${x} ${RY - 8}V${RY + RH + 6}M${x + w * p} ${RY - 8}V${RY + RH + 6}`} stroke="#fff6cf" strokeWidth={3.5} strokeLinecap="round" />
      {k > 0 && <g transform={`translate(${cx} ${RY + RH}) rotate(${sw + sn(t, 4) * 0.8}) scale(${k})`}>
        <path d={`M${-W * 0.3} 0V34M${W * 0.3} 0V34`} stroke={INK} strokeWidth={8} /><path d={`M${-W * 0.3} 0V34M${W * 0.3} 0V34`} stroke="#eebb45" strokeWidth={3.5} />
        <rect x={-W / 2 + 5} y={42} width={W} height={H} rx={20} fill="#2b1a10" opacity={0.2} /><rect x={-W / 2} y={30} width={W} height={H} rx={20} fill={CREAM} stroke={INK} strokeWidth={7} /><rect x={-W / 2 + 10} y={40} width={W - 20} height={H - 20} rx={12} fill="none" stroke={CORAL} strokeWidth={4} />
        <Txt x={0} y={30 + H / 2 + s * 0.35} s={s} c={INK}>{children}</Txt>
      </g>}
    </g>
  );
};

/* ---------------- order cards ---------------- */
/** a cream order card on a brass clip; its middle is at x,y. 270 x 372 at s = 1. top, bot: the two numbers; a missing bot is an empty box */
export const Card: React.FC<{x: number; y: number; s?: number; r?: number; top?: string; bot?: string; topK?: number; botK?: number; bar?: number; box?: number; boxFace?: number; t?: number; c?: string; stand?: boolean; k?: number; children?: any}> = ({x, y, k: grow = 1, s = 1, r = 0, top = '1', bot, topK = 1, botK = 1, bar = 1, box = 1, boxFace = 0, t = 0, c = bot === '100' ? PLUM : CORAL, stand, children}) => {
  const pop = (k: number, X: number, Y: number) => `translate(${X} ${Y}) scale(${k})`, z = bot ? fit(bot, 142, 196) : 0, b = bl(t * 1.6, 0.4);
  return grow <= 0 ? null : (
    <g transform={`translate(${x} ${y + 206 * s * (1 - grow)}) rotate(${r}) scale(${s * grow})`} strokeLinejoin="round">
      {stand && <path d="M-72 176L-96 206H-40L-46 176ZM72 176L96 206H40L46 176Z" fill="url(#gBrass)" stroke={INK} strokeWidth={6} />}
      <rect x={-129} y={-174} width={270} height={372} rx={24} fill="#2b1a10" opacity={0.18} />
      <rect x={-135} y={-186} width={270} height={372} rx={24} fill={CREAM} stroke={INK} strokeWidth={7} /><rect x={-121} y={-172} width={242} height={344} rx={15} fill="none" stroke={c} strokeWidth={5} />
      {!stand && <g><rect x={-42} y={-216} width={84} height={50} rx={12} fill="url(#gBrass)" stroke={INK} strokeWidth={6} /><circle cx={0} cy={-192} r={8} fill="#8a5a14" /></g>}
      {topK > 0 && <g transform={pop(topK, 0, -76)}><Txt x={0} y={49} s={142} c={INK}>{top}</Txt></g>}
      {bar > 0 && <rect x={-92} y={0} width={184 * bar} height={13} rx={6.5} fill={INK} />}
      {!bot && box > 0 && <g transform={pop(box, 0, 92)}><rect x={-66} y={-56} width={132} height={112} rx={16} fill="#fffdf6" stroke={c} strokeWidth={7} strokeDasharray="17 11" />
        {boxFace > 0 && <g opacity={boxFace}>{[-1, 1].map((d) => <g key={d} transform={`translate(${d * 24} -4) scale(1 ${1 - b * 0.9})`}><ellipse rx={14} ry={17} fill="#fff" stroke={INK} strokeWidth={4.5} /><circle cx={sn(t, 1.9) * 5} cy={-2} r={7.5} fill="#2a1710" /></g>)}<path d="M-9 30Q0 37 9 30" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" /></g>}
      </g>}
      {bot && botK > 0 && <g transform={pop(botK, 0, 96)}><Txt x={0} y={z * 0.35} s={z} c={c}>{bot}</Txt></g>}
      {children}
    </g>
  );
};
export const Rail: React.FC<{y: number}> = ({y}) => <g><path d={`M-200 ${y}H2120`} stroke={INK} strokeWidth={27} /><path d={`M-200 ${y}H2120`} stroke="#e2ab3a" strokeWidth={16} /><path d={`M-200 ${y - 4}H2120`} stroke="#fff3b8" strokeWidth={5} opacity={0.9} /></g>;
/** a fork bent into a "less than" sign; d = -1 turns it round */
export const Fork: React.FC<{x: number; y: number; s?: number; d?: number; k?: number; r?: number}> = ({x, y, s = 1, d = 1, k = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * d * k} ${s * k})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
    {[[INK, 13], ['#dbe6f0', 0]].map(([c, w]) => <g key={c as string} stroke={c as string}><path d="M92 92L-78 0L38 -62" strokeWidth={24 + (w as number)} /><path d="M40 -90Q24 -58 54 -34M56 -72L104 -97M50 -90L92 -118M62 -46L116 -72" strokeWidth={11 + (w as number)} /></g>)}
    <path d="M78 78L-62 2" stroke="#fff" strokeWidth={7} opacity={0.9} />
  </g>
);
export const Pencil: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round"><path d="M0 0L-17 -42H17Z" fill="#ffe2b8" /><path d="M0 0L-6 -15H6Z" fill={INK} /><rect x={-17} y={-206} width={34} height={164} fill="#ffc83d" /><path d="M-5 -204V-44" stroke="#fff0b0" strokeWidth={6} /><rect x={-17} y={-226} width={34} height={22} fill="url(#gSilver)" /><path d="M-17 -226V-244Q0 -260 17 -244V-226Z" fill="#f58b7a" /></g>
);

/* ---------------- Bunty's big things ---------------- */
export const Spoon: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeWidth={8} strokeLinejoin="round"><path d="M-15 330L-11 -210H11L15 330Q0 350 -15 330Z" fill="url(#gBrass)" /><path d="M0 -430C78 -430 90 -196 0 -196C-90 -196 -78 -430 0 -430Z" fill="url(#gBrass)" /><path d="M0 -408C52 -408 60 -224 0 -224C-60 -224 -52 -408 0 -408Z" fill="#d79a2c" strokeWidth={4} /><path d="M-30 -370Q-40 -310 -26 -262" stroke="#fff6c8" strokeWidth={10} fill="none" strokeLinecap="round" /></g>
);
/** a throne of a chair. x = middle, y = the floor; the seat is 330 above it */
export const Throne: React.FC<{x: number; y: number; s?: number; part?: 'back' | 'front'}> = ({x, y, s = 1, part}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={8} strokeLinejoin="round">
    {part !== 'front' && <><path d="M-300 -40V-800Q-300 -960 0 -1000Q300 -960 300 -800V-40Z" fill="url(#gBrass)" /><path d="M-250 -300V-780Q-246 -900 0 -940Q246 -900 250 -780V-300Z" fill="url(#gSeat)" strokeWidth={6} />
      {[-150, 0, 150].map((X) => [-760, -620, -480].map((Y) => <circle key={X + '' + Y} cx={X + (Y === -620 ? 75 : 0)} cy={Y} r={11} fill="#ffd35c" strokeWidth={4} />))}
      <circle cx={-300} cy={-846} r={38} fill="url(#gBrass)" /><circle cx={300} cy={-846} r={38} fill="url(#gBrass)" /><path d="M0 -1082L30 -1030L84 -1044L62 -976H-62L-84 -1044L-30 -1030Z" fill="#ffd35c" /></>}
    {part !== 'back' && <><path d="M-330 -330H330V-240H-330Z" fill="url(#gSeat)" /><path d="M-330 -240H330V-190H-330Z" fill="url(#gBrass)" /><path d="M-316 -190H-256L-268 0H-304ZM316 -190H256L268 0H304Z" fill="url(#gBrass)" /></>}
  </g>
);
export const Napkin: React.FC<{x: number; y: number; s?: number; r?: number; c?: string}> = ({x, y, s = 1, r = 0, c = '#fffdf6'}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeWidth={4.5} strokeLinejoin="round"><path d="M-44 -34Q0 -50 44 -30Q34 4 46 36Q0 24 -42 40Q-32 0 -44 -34Z" fill={c} /><path d="M-32 -22Q0 -34 32 -18M-32 26Q0 14 34 24" fill="none" stroke={CORAL} strokeWidth={4} /></g>;
export const Bell: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round"><circle cx={0} cy={-6} r={11} fill="none" strokeWidth={8} /><circle cx={0} cy={92} r={13} fill="#c98a1c" /><path d="M-52 84C-34 62 -40 8 0 6C40 8 34 62 52 84Z" fill="url(#gBrass)" /><path d="M-22 60Q-18 28 -4 20" stroke="#fff6c8" strokeWidth={7} fill="none" strokeLinecap="round" /></g>;
/** the sneeze: fast air, from left to right */
export const Gust: React.FC<{t: number; a: number; d?: number; n?: number; y0?: number; y1?: number}> = ({t, a, d = 1.1, n = 26, y0 = 60, y1 = 1000}) => (t < a || t > a + d ? null : (
  <g strokeLinecap="round" fill="none">{[...Array(n)].map((_, i) => { const p = ((t - a) * (1.6 + rnd(i)) + rnd(i * 7)) % 1, y = mix(y0, y1, rnd(i * 3)), x = p * 2700 - 500; return <path key={i} d={`M${x} ${y}q90 -${18 + 20 * rnd(i)} 190 0t190 0`} stroke="#fff" strokeWidth={6 + 9 * rnd(i * 5)} opacity={0.85 * cl((a + d - t) * 3)} />; })}</g>
));
/** blown away to the right: how far, how high, how turned */
export const blown = (t: number, a: number, k: number, d = 1): Bit => { const p = cl((t - a) / d); return p <= 0 ? {dx: 0, dy: 0, r: 0} : {dx: 2500 * p * p + 160 * p, dy: -(260 + 260 * rnd(k)) * Math.sin(p * 2.2), r: 900 * p * (rnd(k * 3) - 0.35)}; };
export const Halo: React.FC<{x: number; y: number; r: number; o?: number}> = ({x, y, r, o = 1}) => (o <= 0 ? null : <circle cx={x} cy={y} r={r} fill="url(#rGlow)" opacity={cl(o)} />);
export {ei, eo};
