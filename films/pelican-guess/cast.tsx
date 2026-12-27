// The cast and the props of this film. People and places are painted (pictures.json); Potli the pelican, the Great Shuffler,
// the buoys, the foam and the beach balls are drawn here, so that everything can act.
import React from 'react';
import {PaintedFace, type Head} from './faces';
import {Pic, back, cl, eio, eo, hOf, mix, pr, rnd, sc, sn, type Mood, type P, type View} from '@kit';
import {Txt, widthOf} from './text';
import {order, turn, type Round} from './numbers';

export const LINE = '#3a2320', NAVY = '#1f3a5c', CORAL = '#f0604a', MANGO = '#ffcf3d';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const bump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));
/** a wobble that dies down */
export const boing = (t: number, a: number, hz = 3, die = 4) => (t < a ? 0 : Math.sin((t - a) * hz * 6.283) * Math.exp(-(t - a) * die));

/* ==== MEASURED on the cut pictures at full size: the middle of the face at the eyes. Measure again if the sheets change. ==== */
export const HEADS: Record<string, Head> = {
  sahilsad: {x: 226, y: 204, r: 80, nose: 42, lips: 67, turn: 26, tilt: 4, skin: '#cb8b5a', build: 'child'},
  sahilsure: {x: 293, y: 192, r: 80, nose: 42, lips: 68, turn: -26, skin: '#cc8b5b', build: 'child'},
  sahildrip: {x: 358, y: 212, r: 84, nose: 42, lips: 69, skin: '#cb8b5a', build: 'child'},
  sahilturn: {x: 260, y: 190, r: 80, nose: 42, lips: 67, turn: 28, tilt: -3, skin: '#cc8b5b', build: 'child'},
  sahilcheer: {x: 402, y: 240, r: 84, nose: 42, lips: 66, skin: '#cd8b5c', build: 'child'},
  pihuhips: {x: 121, y: 232, r: 80, nose: 40, lips: 64, turn: -26, tilt: -7, skin: '#dc9965', build: 'child'},
  pihupick: {x: 312, y: 174, r: 78, nose: 40, lips: 64, turn: 28, tilt: -3, skin: '#dc9a65', build: 'child'},
  pihudrip: {x: 349, y: 216, r: 85, nose: 41, lips: 68, skin: '#db9965', build: 'child'},
  pihuturn: {x: 338, y: 158, r: 70, nose: 40, lips: 64, turn: 25, tilt: -5, skin: '#dc9b67', build: 'child'},
  pihucheer: {x: 318, y: 214, r: 83, nose: 42, lips: 67, turn: -12, tilt: 2, skin: '#dd9b67', build: 'child'},
  keepershow: {x: 299, y: 184, r: 68, nose: 42, lips: 69, turn: 20, tilt: -4, skin: '#c6865b', build: 'woman'},
  keeperask: {x: 347, y: 186, r: 70, nose: 43, lips: 72, turn: -22, tilt: -3, skin: '#c7875d', build: 'woman'},
};
const RULER = 1354; // the keeper standing up; the children were drawn too tall beside her
const sizeOf = (id: string) => (id.startsWith('keeper') ? 1 : 0.84);
export type Act = {id: string; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; lean?: number; dip?: number; seed?: number; flip?: boolean};
/** x,y = between the feet; gh = how tall the keeper would stand there. Nobody travels: they lean, dip and change pose */
export const Kid: React.FC<Act & {t: number; x: number; y: number; gh: number; shadow?: boolean}> = ({t, id, x, y, gh, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0, lean = 0, dip = 0, seed = 0.5, flip, shadow = true}) => {
  const W = 1 / sc(id, 1), H = hOf(id, W), k = (gh / RULER) * sizeOf(id);
  return (
    <g>
      {shadow && <ellipse cx={x} cy={y - gh * 0.012} rx={gh * 0.17} ry={gh * 0.02} fill="#5b4a63" opacity={0.26} />}
      <g data-person={id} transform={`translate(${x} ${y}) skewX(${-lean}) scale(${(flip ? -1 : 1) * k * (1 + dip * 0.3)} ${k * (1 - dip) * (1 + sn(t, 2.8, seed) * 0.004)}) translate(${-W / 2} ${-H})`}>
        <Pic id={id} x={0} y={0} w={W} />
        {/* a sliver of the green sheet beside the hair band */}
        {id === 'pihupick' && <path d="M139 122Q134 148 148 174L156 168Q146 146 149 120Z" fill="#2c2729" />}
        <PaintedFace t={t} head={HEADS[id]} mood={mood} was={was} p={pr(t, since, since + 0.22, eio)} lx={flip ? -lx : lx} ly={ly} seed={seed} />
      </g>
    </g>
  );
};
/** where a pixel of a person's picture lands: to put something exactly into a hand or on a head */
export const at = (id: string, x: number, y: number, gh: number, px: number, py: number, lean = 0, dip = 0): P => {
  const W = 1 / sc(id, 1), k = (gh / RULER) * sizeOf(id), up = (hOf(id, W) - py) * k * (1 - dip);
  return [x + (px - W / 2) * k * (1 + dip * 0.3) + up * Math.tan((lean * Math.PI) / 180), y - up];
};

/* ---- colours ---- */
const G: React.FC<{id: string; c: string[]; h?: boolean}> = ({id, c, h}) => (
  <linearGradient id={id} x1="0" x2={h ? 1 : 0} y1="0" y2={h ? 0 : 1}>{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</linearGradient>
);
const R: React.FC<{id: string; c: string[]}> = ({id, c}) => (
  <radialGradient id={id} cx=".36" cy=".25" r=".9">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</radialGradient>
);
export const Paint: React.FC = () => (
  <defs>
    <G id="pBody" c={['#ffffff', '#fbf6ee', '#cfd9e6']} />
    <G id="pWing" c={['#ffffff', '#e9eef5', '#b9c7da']} />
    <G id="pBeak" c={['#ffc04a', '#fb9428', '#ea6f1c']} />
    <G id="pPouch" c={['#ffb23e', '#ff8a2b', '#e2601b']} />
    <G id="pIn" c={['#c93b45', '#e95a5c', '#f58277']} />
    <G id="pLeg" c={['#ffa63a', '#e8761d']} />
    <G id="mBrass" c={['#fff0b0', '#f0bf4e', '#b07a22']} />
    <G id="mBrassH" h c={['#b9822a', '#f7d272', '#fff0b4', '#eab94a', '#a56f1e']} />
    <G id="mCoral" c={['#ff9a83', '#f1674f', '#cf4a38']} />
    <G id="mCoralH" h c={['#d9543f', '#ff8c74', '#f46f57', '#cf4b39']} />
    <G id="mCream" c={['#fffdf4', '#fff3d8', '#f3deb4']} />
    <G id="mTeal" c={['#4fc6cf', '#2a9db0']} />
    <R id="mGlass" c={['rgba(255,255,255,.55)', 'rgba(214,245,252,.18)', 'rgba(150,215,235,.42)']} />
    <R id="mLamp" c={['#ffffff', '#fff3b8', '#ffd65a']} />
    <R id="fFoam" c={['#fff6bd', '#ffe06a', '#f8bf2f']} />
    <R id="bShade" c={['rgba(255,255,255,.5)', 'rgba(255,255,255,0)', 'rgba(70,30,60,.32)']} />
    <R id="bWood" c={['#fffdf2', '#fbeccb', '#eacb92']} />
    <G id="gSlate" c={['#4b6076', '#32455a']} />
    <R id="wIn" c={['#e8fbff', '#bfeaf6', '#93d3ea']} />
  </defs>
);

/* ---- places: the action is pinned to the painting, so feet and floors never slide apart ---- */
const pin = (v: View) => {
  const z = Math.max(1.02, v.z);
  return {z, cx: 960 + cl(v.cx - 960, -(1050 - 960 / z), 1050 - 960 / z), cy: 540 + cl(v.cy - 540, -(588 - 540 / z), 588 - 540 / z)};
};
/** blur = the soft copy, for close-ups */
export const Set: React.FC<{id: string; v: View; blur?: number; children?: any}> = ({id, v, blur = 0, children}) => {
  const f = pin(v);
  return (
    <g transform={`translate(960 540) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>
      {blur < 1 && <Pic id={id} x={-96} y={-54} w={2112} />}
      {blur > 0 && <Pic id={id + '_blur'} x={-96} y={-54} w={2112} op={blur} />}
      {children}
    </g>
  );
};
export const spot = (v: View, x: number, y: number): P => {
  const f = pin(v);
  return [960 + (x - f.cx) * f.z, 540 + (y - f.cy) * f.z];
};

/* ---- the cocktail umbrella: the tip of the stick is at 0,0 ---- */
export const Umbrella: React.FC<{o?: number; s?: number; a?: number; x?: number; y?: number}> = ({o = 1, s = 1, a = 0, x = 0, y = 0}) => {
  const w = mix(9, 62, o), h = mix(58, 34, o), top = -104, q = (u: number) => u * w;
  const C = ['#f0604a', '#fff3d3', '#2fa7b8', '#fff3d3', '#f0604a'];
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round" stroke={LINE}>
      <path d={`M0 0V${top}`} strokeWidth={9} /><path d={`M0 0V${top}`} stroke="#e8bf7d" strokeWidth={4.5} />
      <path d={`M${-w} ${top + h}Q${-w * 0.86} ${top} 0 ${top - 5}Q${w * 0.86} ${top} ${w} ${top + h}${[0.6, 0.2, -0.2, -0.6, -1].map((u) => `Q${q(u + 0.2)} ${top + h - 9 * o} ${q(u)} ${top + h}`).join('')}Z`} fill="#fff3d3" strokeWidth={5} />
      {[0, 1, 2, 3, 4].map((i) => C[i] !== '#fff3d3' && <path key={i} d={`M0 ${top - 3}Q${q(-0.94 + i * 0.4)} ${top + 6} ${q(-1 + i * 0.4)} ${top + h}Q${q(-0.8 + i * 0.4)} ${top + h - 9 * o} ${q(-0.6 + i * 0.4)} ${top + h}Q${q(-0.52 + i * 0.4)} ${top + 6} 0 ${top - 3}Z`} fill={C[i]} strokeWidth={2.5} />)}
      <circle cy={top - 7} r={6} fill="#f7c948" strokeWidth={4} />
    </g>
  );
};

/* ---- Potli. Feet at 0,0, looking to the right, about 390 high ---- */
export type PotliP = {
  t: number; x: number; y: number; s?: number; flip?: boolean; a?: number; up?: number; sq?: number; shadow?: boolean;
  open?: number; num?: number; beak?: number; neck?: number; lid?: number; lid2?: number; lx?: number; ly?: number; brow?: number;
  wing?: number; wing2?: number; front?: boolean; sit?: number; hold?: any; hold2?: any; puff?: number; gull?: any; seed?: number; legs?: boolean;
};
const WingShape: React.FC = () => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d="M-40 4C-54 52 -46 92 -26 116Q-20 132 -8 120Q0 140 12 122Q26 132 30 110C48 84 48 34 34 0C22 -26 -26 -26 -40 4Z" fill="url(#pWing)" stroke={LINE} strokeWidth={6} />
    <path d="M-26 116C-22 96 -20 84 -21 70M-8 120C-4 100 -2 88 -2 72M12 122C15 102 16 90 15 74" fill="none" stroke="#8fa1ba" strokeWidth={5} />
    <path d="M-27 116Q-20 131 -8 120Q0 140 12 122Q26 132 30 110L27 100Q18 112 9 104Q0 116 -8 103Q-18 110 -24 101Z" fill="#54667f" stroke="none" opacity={0.75} />
  </g>
);
export const Potli: React.FC<PotliP> = ({t, x, y, s = 1, flip, a = 0, up = 0, sq = 0, shadow = true, open = 0, num = 0, beak = 30, neck = 0, lid = 0.48, lid2 = lid, lx = 0, ly = 0, brow = 0, wing = 34, wing2 = 30, front, sit = 0, hold, hold2, puff = 0, gull, seed = 0, legs = true}) => {
  const br = sn(t, 3.2, seed) * 0.012 + puff * 0.1, o = open, LL = 262, drop = sit * 30, f = flip ? -1 : 1;
  const c = (t + seed * 2.1) % 3.7, bl = c < 0.18 ? Math.sin((c / 0.18) * Math.PI) : 0;
  const body = 'M-116 -104C-126 -188 -62 -236 4 -234C82 -231 120 -172 113 -102C106 -46 60 -26 0 -26C-62 -26 -110 -46 -116 -104Z';
  const neckP = 'M34 -186C66 -218 22 -262 56 -318';
  const eye = (ex: number, ey: number, r: number, l0: number) => {
    const l = Math.max(l0, bl), id = `pe${ex}`;
    return (
      <g transform={`translate(${ex} ${ey})`}>
        <circle r={r} fill="#fffdf6" stroke={LINE} strokeWidth={5} />
        <g transform={`translate(${f * lx * r * 0.42} ${ly * r * 0.4 + 2})`}><circle r={r * 0.5} fill="#2a1a1c" /><circle cx={-r * 0.16 * f} cy={-r * 0.2} r={r * 0.16} fill="#fff" /></g>
        <clipPath id={id}><rect x={-r - 6} y={-r - 6} width={2 * r + 12} height={(2 * r + 6) * l + 3} /></clipPath>
        {l > 0.92 && <circle r={r} fill="#ffd9a8" stroke={LINE} strokeWidth={4} />}{l > 0.02 && l <= 0.92 && <><circle r={r + 1} fill="#ffd9a8" clipPath={`url(#${id})`} stroke={LINE} strokeWidth={4} /><path d={`M${-r * Math.sqrt(Math.max(0, 1 - (2 * l - 1) ** 2)) - 1} ${(2 * l - 1) * r}H${r * Math.sqrt(Math.max(0, 1 - (2 * l - 1) ** 2)) + 1}`} stroke={LINE} strokeWidth={6} strokeLinecap="round" /></>}
        {l > 0.92 && <path d={`M${-r * 0.78} ${-r * 0.02}Q0 ${r * 0.85} ${r * 0.78} ${-r * 0.02}`} fill="none" stroke={LINE} strokeWidth={6.5} strokeLinecap="round" />}
        <path d={`M${-r * 0.9} ${-r - 9 - brow * 5}Q0 ${-r - 17 - brow * 9} ${r * 0.9} ${-r - 8 - brow * 5}`} fill="none" stroke={LINE} strokeWidth={6} strokeLinecap="round" />
      </g>
    );
  };
  const text = '6174';
  const head = (
    <g transform={`rotate(${neck} 20 -190)`}>
      <path d={neckP} fill="none" stroke={LINE} strokeWidth={86} strokeLinecap="round" />
      <circle cx={64} cy={-326} r={59} fill={LINE} />
      <path d="M44 -376Q26 -410 40 -420M58 -380Q54 -420 72 -424M70 -378Q82 -406 98 -404" fill="none" stroke={LINE} strokeWidth={8} strokeLinecap="round" />
      <path d={neckP} fill="none" stroke="url(#pBody)" strokeWidth={74} strokeLinecap="round" />
      <path d={neckP} fill="none" stroke="#fdf9f2" strokeWidth={74} strokeLinecap="round" />
      <path d="M18 -262Q16 -236 26 -214" fill="none" stroke="#c9d4e2" strokeWidth={12} strokeLinecap="round" />
      <circle cx={64} cy={-326} r={53} fill="#fffdf8" />
      <path d="M22 -304Q34 -276 62 -272" fill="none" stroke="#d3dce8" strokeWidth={9} strokeLinecap="round" />
      <ellipse cx={52} cy={-300} rx={15} ry={9} fill="#ff9d80" opacity={0.5} />
      {/* the beak: a suitcase with a hinge at 92,-312 */}
      <g transform={`translate(92 -312) rotate(${beak})`} stroke={LINE} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
        <g transform={`rotate(${o * 12})`}>
          <path d={`M-16 -8L${LL} -6Q${LL + 10} 4 ${LL - 8} 14C${LL * 0.78} ${34 + o * 76} ${LL * 0.3} ${62 + o * 84} -12 ${38 + o * 18}Q-26 14 -16 -8Z`} fill="url(#pPouch)" />
          <path d={`M22 ${44 + o * 40}Q${LL * 0.4} ${52 + o * 62} ${LL * 0.7} ${26 + o * 50}`} fill="none" stroke="#ffd27a" strokeWidth={7} opacity={0.6} />
          {o > 0.04 && (
            <g>
              <path d={`M-14 0C${20} ${-84 * o} ${LL - 30} ${-80 * o} ${LL} 0C${LL - 30} ${88 * o} ${20} ${92 * o} -14 0Z`} fill="url(#pIn)" stroke={LINE} strokeWidth={17} />
              <path d={`M-14 0C${20} ${-84 * o} ${LL - 30} ${-80 * o} ${LL} 0C${LL - 30} ${88 * o} ${20} ${92 * o} -14 0Z`} fill="url(#pIn)" stroke="#ffa838" strokeWidth={8} />
              {num > 0 && o > 0.6 && (
                <g transform={`translate(${LL * 0.485} 4) scale(${f} ${cl((o - 0.6) / 0.4)})`} data-beak={text.slice(0, Math.ceil(num))} stroke="none">
                  {[...text].map((ch, i) => {
                    const S = 82, w = [...text].map((q) => widthOf(q, S, 0) + 4), W = w.reduce((p, q) => p + q, 0), X = -W / 2 + w.slice(0, i).reduce((p, q) => p + q, 0) + w[i] / 2, k = cl(num - i);
                    return k <= 0 ? null : <g key={i} transform={`translate(${X} 0) scale(${back(k)})`}><Txt x={0} y={S * 0.35 + 4} s={S} c="#7d1c2c">{ch}</Txt><Txt x={0} y={S * 0.35} s={S} c="#fff8e4">{ch}</Txt></g>;
                  })}
                </g>
              )}
            </g>
          )}
        </g>
        <g transform={`rotate(${-o * 46})`}>
          <path d={`M-18 4C-12 -40 34 -46 90 -34L${LL - 20} -16Q${LL + 14} -14 ${LL + 14} 12Q${LL + 12} 26 ${LL} 20Q${LL - 4} 6 ${LL - 24} 6L-14 10Z`} fill="url(#pBeak)" />
          <path d={`M${LL - 22} -14Q${LL + 12} -12 ${LL + 13} 12Q${LL + 11} 24 ${LL + 1} 18Q${LL - 4} 5 ${LL - 24} 5Z`} fill="#e94f37" strokeWidth={4} />
          <path d={`M20 -26Q80 -28 ${LL - 60} -8`} fill="none" stroke="#ffe39a" strokeWidth={7} opacity={0.8} />
          <path d="M44 -22L60 -17" strokeWidth={5} />
        </g>
      </g>
      {eye(92, -354, 19, lid2)}
      {eye(50, -350, 22, lid)}
      {gull && <g transform="translate(58 -384)">{gull}</g>}
    </g>
  );
  const near = <g transform={`translate(${mix(-34, -16, cl(Math.abs(wing - 34) / 60))} -168) rotate(${wing})`}><WingShape />{hold && <g transform={`translate(0 112) rotate(${-wing}) scale(${f} 1)`}>{hold}</g>}</g>;
  return (
    <g data-potli="1" transform={`translate(${x} ${y})`}>
      {shadow && <ellipse cy={2} rx={Math.max(20, 112 * s - up * 0.15)} ry={Math.max(4, 14 * s - up * 0.02)} fill="#5b4a63" opacity={0.26} />}
      <g transform={`translate(0 ${-up}) rotate(${a}) scale(${f * s * (1 + sq * 0.5)} ${s * (1 - sq)})`} strokeLinejoin="round" strokeLinecap="round">
        {legs && (sit > 0.5 ? [-1, 1].map((d) => (
          <g key={d} transform={`translate(${26 + d * 40} ${-6})`}><path d="M0 0L30 -4" stroke={LINE} strokeWidth={20} /><path d="M0 0L30 -4" stroke="#f08a2a" strokeWidth={10} /><path d="M26 10Q24 -26 40 -40Q52 -32 58 -36Q56 -14 50 10Z" fill="url(#pLeg)" stroke={LINE} strokeWidth={5} /></g>
        )) : [-34, 34].map((d) => (
          <g key={d}><path d={`M${d} -44V-8`} stroke={LINE} strokeWidth={22} /><path d={`M${d} -44V-8`} stroke="#f08a2a" strokeWidth={12} /><path d={`M${d - 20} 2Q${d - 14} -16 ${d + 2} -18Q${d + 34} -16 ${d + 48} 0Q${d + 36} -2 ${d + 32} 4Q${d + 18} -2 ${d + 12} 5Q${d - 4} -1 ${d - 20} 2Z`} fill="url(#pLeg)" stroke={LINE} strokeWidth={5} /></g>
        )))}
        <g transform={`translate(0 ${drop - 26}) scale(${1 + br * 0.8} ${1 + br}) translate(0 26)`}>
          <g transform={`translate(66 -164) rotate(${-wing2})`}><WingShape />{hold2 && <g transform={`translate(0 112) rotate(${wing2}) scale(${f} 1)`}>{hold2}</g>}</g>
          <path d="M-100 -118Q-150 -120 -164 -92Q-146 -92 -140 -80Q-152 -72 -150 -60Q-112 -58 -88 -74Z" fill="url(#pWing)" stroke={LINE} strokeWidth={6} />
          <path d={body} fill="url(#pBody)" stroke={LINE} strokeWidth={12} />
          {!front && near}
          {head}
          {/* the chest covers the root of the neck, without a line */}
          <path d="M-20 -176Q0 -224 50 -214Q80 -190 74 -150Q30 -120 -14 -148Z" fill="#fdf9f2" stroke="none" transform={`rotate(${neck * 0.3} 20 -190)`} opacity={front ? 0 : 1} />
          {!front && near}
          {front && near}
        </g>
      </g>
    </g>
  );
};

/* ---- small actors ---- */
export const Gull: React.FC<{t: number; x?: number; y?: number; s?: number; fly?: boolean; flip?: boolean; a?: number; mood?: 'calm' | 'shock'; seed?: number}> = ({t, x = 0, y = 0, s = 1, fly, flip, a = 0, mood = 'calm', seed = 0}) => {
  const w = Math.sin((t + seed) * 13) * 34, bl = (t + seed) % 2.9 < 0.12;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} stroke={LINE} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
      {fly && <path d="M-4 -30Q-30 -66 -62 -52Q-44 -30 -18 -20Z" fill="#c6d3e2" transform={`rotate(${w} -6 -26)`} />}
      {!fly && <path d="M-8 -10V0M6 -10V0M-12 0H-2M2 0H12" stroke="#f08a2a" strokeWidth={5} />}
      <path d="M-46 -30Q-30 -34 -22 -40C-14 -56 6 -54 14 -58C10 -76 40 -82 42 -62C44 -40 26 -8 -4 -8C-22 -8 -30 -20 -46 -30Z" fill="#ffffff" />
      <path d="M40 -66L62 -60L40 -54Z" fill="#ffb02e" />
      {mood === 'shock' ? <><circle cx={27} cy={-66} r={8} fill="#fff" strokeWidth={3} /><circle cx={28} cy={-66} r={2.5} fill={LINE} stroke="none" /></> : bl ? <path d="M24 -65H33" /> : <circle cx={29} cy={-65} r={3.6} fill={LINE} stroke="none" />}
      {fly ? <path d="M-6 -34Q-22 -80 -64 -78Q-50 -44 -20 -24Z" fill="#aebfd3" transform={`rotate(${-w} -10 -30)`} /> : <path d="M-34 -30Q-10 -50 12 -36Q6 -14 -20 -18Z" fill="#aebfd3" />}
    </g>
  );
};
/** a fish that sits on the railing and disagrees. shake -1..1 */
export const Fish: React.FC<{t: number; x: number; y: number; s?: number; shake?: number}> = ({t, x, y, s = 1, shake = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 - Math.abs(shake) * 0.25)} ${s * (1 + sn(t, 2) * 0.02)}) rotate(${shake * 9})`} stroke={LINE} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-10 -8Q-46 6 -52 -16Q-34 -20 -26 -30M10 -8Q46 6 52 -16Q34 -20 26 -30" fill="#ff9f40" />
    <path d="M-44 -62C-48 -112 48 -112 44 -62C42 -26 22 -4 0 -4C-22 -4 -42 -26 -44 -62Z" fill="#3fa9d8" />
    <path d="M-24 -34C-20 -12 20 -12 24 -34C14 -46 -14 -46 -24 -34Z" fill="#ffe7a3" strokeWidth={3} />
    <path d="M0 -100Q-6 -130 14 -132Q10 -116 20 -98" fill="#ff9f40" />
    <path d="M-44 -56Q-72 -66 -70 -44Q-56 -46 -42 -42M44 -56Q72 -66 70 -44Q56 -46 42 -42" fill="#ff9f40" />
    {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 18 + shake * 14} -74)`}><circle r={13} fill="#fff" strokeWidth={4} /><circle cx={shake * 4} r={5.5} fill={LINE} stroke="none" /><path d={`M-13 -9H13`} strokeWidth={6} transform={`rotate(${d * 10})`} /></g>)}
    <path d={`M${-10 + shake * 14} -44Q${shake * 14} -52 ${10 + shake * 14} -44`} fill="none" />
  </g>
);

/* ---- beach balls ---- */
const WEDGE = ['#f0523d', '#fff8ea', '#ffc93c', '#fff8ea', '#2fa7d8', '#fff8ea'];
/** flat: 0 round .. 1 a pancake; its lowest point stays at y when `floor` */
export const BeachBall: React.FC<{x: number; y: number; r: number; a?: number; flat?: number; floor?: boolean; c?: number; sq?: number}> = ({x, y, r, a = 0, flat = 0, floor, c = 0, sq = 0}) => {
  const ky = mix(1, 0.1, flat) * (1 - sq), kx = mix(1, 1.32, flat) * (1 + sq * 0.5);
  const C = [WEDGE, ['#ff7a5c', '#fff8ea', '#38b6a8', '#fff8ea', '#ffc93c', '#fff8ea'], ['#2f7fd0', '#fff8ea', '#f0523d', '#fff8ea', '#38b6a8', '#fff8ea']][c % 3];
  return (
    <g transform={`translate(${x} ${floor ? y - r * ky : y}) scale(${kx} ${ky})`}>
      <g transform={`rotate(${a})`}>
        <circle r={r} fill="#fff8ea" />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const g = (k: number) => [Math.cos((k * Math.PI) / 3) * r, Math.sin((k * Math.PI) / 3) * r], [p, q] = [g(i), g(i + 1)], cx = r * 0.16, cy = -r * 0.14;
          return i % 2 ? null : <path key={i} d={`M${cx} ${cy}Q${(p[0] + cx) / 2 + p[1] * 0.16} ${(p[1] + cy) / 2 - p[0] * 0.16} ${p[0]} ${p[1]}A${r} ${r} 0 0 1 ${q[0]} ${q[1]}Q${(q[0] + cx) / 2 + q[1] * 0.16} ${(q[1] + cy) / 2 - q[0] * 0.16} ${cx} ${cy}Z`} fill={C[i]} />;
        })}
        <circle cx={r * 0.16} cy={-r * 0.14} r={r * 0.13} fill="#fff" stroke={LINE} strokeWidth={r * 0.035} />
      </g>
      <circle r={r} fill="url(#bShade)" stroke={LINE} strokeWidth={Math.max(3, r * 0.055)} vectorEffect="non-scaling-stroke" />
    </g>
  );
};
/** the sad skin of a ball that has lost its air; middle at 0,0, w wide */
export const FlatBall: React.FC<{x: number; y: number; w?: number; a?: number; droop?: number}> = ({x, y, w = 190, a = 0, droop = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${w / 190})`} stroke={LINE} strokeWidth={5} strokeLinejoin="round">
    <path d={`M-96 ${10 + 40 * droop}Q-104 -8 -60 -18Q0 -30 60 -18Q104 -8 96 ${10 + 40 * droop}Q88 ${24 + 44 * droop} 74 ${8 + 30 * droop}Q62 12 40 16Q22 ${24 + 14 * droop} 4 17Q-20 12 -44 17Q-64 12 -72 ${10 + 34 * droop}Q-88 ${22 + 40 * droop} -96 ${10 + 40 * droop}Z`} fill="#fff8ea" />
    <path d={`M-96 ${10 + 40 * droop}Q-104 -8 -60 -18L-24 -4L-44 17Q-64 12 -72 ${10 + 34 * droop}Q-88 ${22 + 40 * droop} -96 ${10 + 40 * droop}Z`} fill="#f0523d" strokeWidth={3} />
    <path d="M-28 -24Q0 -27 26 -24L8 -4L-24 -4Z" fill="#2fa7d8" strokeWidth={3} /><path d={`M8 -4L62 -18Q104 -8 96 ${10 + 40 * droop}Q88 ${24 + 44 * droop} 74 ${8 + 30 * droop}Q62 12 40 16Z`} fill="#ffc93c" strokeWidth={3} />
    <ellipse cx={-8} cy={-5} rx={13} ry={6} fill="#fff" strokeWidth={3.5} /><path d="M-60 -8Q-70 0 -78 14M66 -8Q76 2 82 18" fill="none" strokeWidth={3} opacity={0.5} />
  </g>
);

/* ---- foam ---- */
type Dot = [number, number, number];
export const Blob: React.FC<{t: number; d: Dot[]; seed?: number; line?: number}> = ({t, d, seed = 0, line = 5}) => {
  const w = (i: number, r: number) => r * (1 + sn(t, 1.6 + rnd(i + seed), rnd(i * 3 + seed)) * 0.035);
  return (
    <g>
      {d.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={w(i, r) + line} fill="#b77a14" />)}
      {d.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={w(i, r)} fill="url(#fFoam)" />)}
      {d.map(([x, y, r], i) => <g key={i}><circle cx={x - r * 0.34} cy={y - r * 0.36} r={r * 0.2} fill="#fff" opacity={0.85} />{i % 2 === 0 && <circle cx={x + r * 0.3} cy={y + r * 0.2} r={r * 0.13} fill="none" stroke="#fff" strokeWidth={r * 0.05} opacity={0.8} />}</g>)}
    </g>
  );
};
/** the whole screen full of foam. p: 0 nothing, 1 everything; it comes from the upper right and slides off downwards (off 0..1) */
export const FoamWall: React.FC<{t: number; p: number; off: number}> = ({t, p, off}) => {
  if (p <= 0 || off >= 1) return null;
  const d: Dot[] = [];
  for (let j = 0; j < 7; j++) for (let i = 0; i < 11; i++) {
    const k = i + j * 11, x = -60 + i * 205 + (j % 2) * 95, y0 = -30 + j * 185, far = Math.hypot(x - 1500, y0 - 200) / 1750, q = cl((p * 1.5 - far) / 0.4);
    const run = off * (1500 + rnd(k) * 500);
    if (q > 0) d.push([mix(1500, x, eo(q)), mix(200, y0, eo(q)) + run, (125 + rnd(k * 3) * 45) * (0.4 + 0.6 * q)]);
  }
  return <Blob t={t} d={d} line={8} />;
};
export const Cherry: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={LINE} strokeWidth={5} strokeLinecap="round">
    <path d="M2 -24Q6 -58 34 -66" fill="none" strokeWidth={7} /><circle r={27} fill="#e2283f" cy={-4} /><ellipse cx={-9} cy={-13} rx={7} ry={5} fill="#fff" stroke="none" opacity={0.85} />
  </g>
);
/** foam on somebody in the "drip" or "turn" pose. face: 0 the face is covered .. 1 it has slid off. x,y,gh as for Kid */
export const Pudding: React.FC<{t: number; id: string; x: number; y: number; gh: number; face?: number; cherry?: number; seed?: number; eyes?: number; lx?: number; flip?: boolean}> = ({t, id, x, y, gh, face = 1, cherry = 1, seed = 0, eyes = 0, lx = 0, flip}) => {
  const h = HEADS[id], k = (gh / RULER) * sizeOf(id), [hx, hy] = at(id, x, y, gh, h.x, h.y), u = h.r * k, sway = sn(t, 2.2, seed) * u * 0.03;
  const [, neck] = at(id, x, y, gh, h.x, h.y + h.lips + 62);
  const body: Dot[] = [
    [hx - u * 1.5, neck + u * 0.75, u * 0.75], [hx + u * 1.5, neck + u * 0.8, u * 0.72], [hx - u * 0.75, neck + u * 0.62, u * 0.62], [hx + u * 0.75, neck + u * 0.66, u * 0.62], [hx, neck + u * 0.95, u * 0.72],
    [hx - u * 1.25, neck + u * 2.0, u * 0.86], [hx + u * 1.25, neck + u * 2.05, u * 0.86], [hx, neck + u * 2.2, u * 1.0], [hx - u * 1.7, neck + u * 3.2, u * 0.86], [hx + u * 1.7, neck + u * 3.2, u * 0.86], [hx - u * 0.6, neck + u * 3.4, u * 0.95], [hx + u * 0.65, neck + u * 3.4, u * 0.95],
  ];
  const cap: Dot[] = [
    [hx - u * 1.15, hy - u * 0.85, u * 0.5], [hx + u * 1.15, hy - u * 0.85, u * 0.5], [hx - u * 0.72, hy - u * 1.35, u * 0.62], [hx + u * 0.72, hy - u * 1.35, u * 0.62], [hx, hy - u * 1.28, u * 0.6], [hx - u * 0.36, hy - u * 1.95, u * 0.56], [hx + u * 0.4 , hy - u * 1.92, u * 0.54], [hx + sway, hy - u * 2.4, u * 0.44],
  ];
  const mask: Dot[] = face >= 1 ? [] : ([[-0.6, -0.4, 0.75], [0.6, -0.4, 0.75], [0, 0.1, 0.85], [-0.65, 0.6, 0.7], [0.65, 0.6, 0.7], [0, 1.05, 0.75]] as Dot[]).map(([a, b, r]) => [hx + a * u, hy + b * u + face * u * 3, r * u * (1 - face * 0.4)] as Dot);
  return (
    <g transform={flip ? `translate(${2 * x} 0) scale(-1 1)` : undefined}>
      <Blob t={t} d={body} seed={seed} />
      <Blob t={t} d={cap} seed={seed + 5} />
      {mask.length > 0 && <Blob t={t} d={mask} seed={seed + 9} />}
      {eyes > 0 && face < 0.12 && [-1, 1].map((d) => { const c = (t * 1.0) % 0.62, b = c < 0.16 ? 1 - Math.sin((c / 0.16) * Math.PI) : 1; return <g key={d} transform={`translate(${hx + d * u * 0.42} ${hy}) scale(1 ${Math.max(0.08, b) * eyes})`}><ellipse rx={u * 0.3} ry={u * 0.36} fill="#fffaf0" stroke={LINE} strokeWidth={5} /><circle cx={lx * u * 0.1} r={u * 0.15} fill="#2a1a1c" /></g>; })}
      {cherry > 0 && <Cherry x={hx + sway * 1.4} y={hy - u * 2.95 - (1 - cherry) * 420} s={u / 58} a={sway * 2} />}
    </g>
  );
};
/** foam lying on the floor */
export const Puddle: React.FC<{t: number; x: number; y: number; w: number; seed?: number}> = ({t, x, y, w, seed = 0}) => (
  <Blob t={t} seed={seed} d={[...Array(9)].map((_, i) => [x + ((i - 4) / 4) * w * 0.5, y + (rnd(i + seed) - 0.5) * 16, w * (0.07 + 0.05 * rnd(i * 3 + seed)) * (1 - Math.abs(i - 4) * 0.09)] as Dot)} />
);

/* ---- buoys: a round of painted wood with one digit ---- */
const PAINT = ['#8a7bd8', '#ef6a4f', '#3fae7a', '#f2a81d', '#2f8fd0', '#e0578f', '#23a5a5', '#d9782a', '#6a9a2f', '#4a62c9'];
export const Buoy: React.FC<{x: number; y: number; r: number; d?: string; c?: number; a?: number; sq?: number; k?: number; glow?: number; children?: any; dim?: number}> = ({x, y, r, d, c, a = 0, sq = 0, k = 1, glow = 0, children, dim = 0}) =>
  k <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${k * (1 + sq * 0.5)} ${k * (1 - sq)})`} data-d={d}>
      {glow > 0 && <circle r={r * 1.45} fill="#fff3a0" opacity={glow * 0.75} />}
      <g transform={`rotate(${a})`}>
        <circle r={r} fill={d ? PAINT[+d] : c !== undefined ? PAINT[c] : '#6fb7d6'} stroke={LINE} strokeWidth={r * 0.09} />
        {[45, 135, 225, 315].map((q) => <path key={q} d={`M${-r * 0.17} ${-r * 0.95}L${r * 0.17} ${-r * 0.95}L${r * 0.14} ${-r * 0.74}L${-r * 0.14} ${-r * 0.74}Z`} fill="#fff6e0" transform={`rotate(${q})`} />)}
        <circle r={r * 0.75} fill="url(#bWood)" stroke={LINE} strokeWidth={r * 0.055} />
        <path d={`M${-r * 0.6} ${-r * 0.3}Q0 ${-r * 0.4} ${r * 0.62} ${-r * 0.26}M${-r * 0.66} ${r * 0.28}Q0 ${r * 0.18} ${r * 0.6} ${r * 0.34}`} fill="none" stroke="#d6ac6c" strokeWidth={r * 0.04} opacity={0.7} />
        {d && <Txt x={0} y={r * 0.44} s={r * 1.24} c="#1d2f4d">{d}</Txt>}
      </g>
      <path d={`M${-r * 0.8} ${-r * 0.42}A${r * 0.9} ${r * 0.9} 0 0 1 ${-r * 0.2} ${-r * 0.88}`} fill="none" stroke="#fff" strokeWidth={r * 0.09} strokeLinecap="round" opacity={0.7} />
      {dim > 0 && <circle r={r} fill="#fff3d8" opacity={dim} />}
      {children}
    </g>
  );

/* ---- the Great Shuffler ---- */
export const BX = [880, 1010, 1140, 1270], BR = 54, TOP = 530, LOW = 656, SEAT = 806;
/** all buoys of a shuffle at one moment, in the machine's own places */
export const Shuffle: React.FC<{t: number; rounds: Round[]; glow?: number; hide?: number}> = ({t, rounds, glow = 0, hide = 0}) => {
  const out: React.ReactNode[] = [], T = 0.26;
  if (hide >= 1) return null;
  let marks: Record<string, string> = {};
  rounds.forEach((R, i) => {
    const next = rounds[i + 1], land = i ? rounds[i - 1].out : R.land!, up = order(R.n, false), dn = order(R.n, true), {big, small} = turn(R.n);
    const p = bump(t, R.press - 0.12, R.press + 0.24), gone = next ? Math.min(next.top[0], next.low[0]) - 0.24 : 1e9;
    // in the seats
    for (let k = 0; k < 4; k++) {
      const leave = R.low[dn.indexOf(k)] - T;
      if (t < land[k] - (i ? 0.2 : 0.3) || t >= Math.max(leave, R.top[up.indexOf(k)] - T)) continue;
      const q = cl((t - land[k] + (i ? 0.2 : 0.3)) / (i ? 0.2 : 0.3)), y = i ? mix(LOW + 60, SEAT, q * q) : mix(SEAT - 520, SEAT, q * q), hop = bump(t, land[k] + 0.02, land[k] + 0.2) * 16;
      out.push(<Buoy key={`s${i}${k}`} x={BX[k]} y={y - hop} r={BR} d={R.n[k]} k={i ? 0.5 + 0.5 * q : 1} a={(1 - q) * 160} sq={bump(t, land[k] - 0.02, land[k] + 0.12) * 0.2} glow={glow} />);
    }
    if (t < gone + 0.14) {
      const shrink = 1 - pr(t, gone, gone + 0.14);
      up.forEach((k, j) => fly('t', i, j, k, R.top[j], R.n[k], TOP + p * 12, shrink, p));
      dn.forEach((k, j) => fly('l', i, j, k, R.low[j], R.n[k], LOW - p * 12, shrink, p));
    }
    function fly(row: string, i: number, j: number, k: number, a: number, d: string, y: number, shrink: number, p: number) {
      if (t < a - T) return;
      const q = cl((t - a + T) / T), e = eio(q), X = mix(BX[k], BX[j], e), Y = mix(SEAT, y, e) - Math.sin(q * Math.PI) * 40;
      out.push(<Buoy key={`${row}${i}${j}`} x={X} y={Y} r={BR} d={d} k={shrink} a={(1 - q) * -200} sq={q >= 1 ? bump(t, a, a + 0.16) * 0.2 + p * 0.1 : 0} />);
    }
    if (t >= Math.max(...R.top) && t < gone) marks.top = big;
    if (t >= Math.max(...R.low) && t < gone) marks.low = small;
    if (t >= Math.max(...land) && t < R.top[0] - T) marks.seat = R.n;
    if (i === rounds.length - 1 && t >= R.out[0] - 0.2) {
      const n = turn(R.n).out;
      if (t >= Math.max(...R.out)) marks.seat = n;
      for (let k = 0; k < 4; k++) if (t >= R.out[k] - 0.2) {
        const q = cl((t - R.out[k] + 0.2) / 0.2);
        out.push(<Buoy key={`e${k}`} x={BX[k]} y={mix(LOW + 60, SEAT, q * q) - bump(t, R.out[k] + 0.02, R.out[k] + 0.2) * 16} r={BR} d={n[k]} k={(0.5 + 0.5 * q) * (1 - hide)} a={(1 - q) * 160} sq={bump(t, R.out[k] - 0.02, R.out[k] + 0.12) * 0.2} glow={glow} />);
      }
    }
  });
  return <g data-top={marks.top} data-low={marks.low} data-seat={marks.seat}>{out}</g>;
};
/** the brass horn: from x,y the pipe bends to px,py and blows in the direction a (0 = right, 90 = down) */
export const Trumpet: React.FC<{x: number; y: number; px: number; py: number; a: number; s?: number; sq?: number}> = ({x, y, px, py, a, s = 1, sq = 0}) => {
  const g = (a * Math.PI) / 180, bx = px - Math.cos(g) * 90 * s, by = py - Math.sin(g) * 90 * s, d = `M${x} ${y}C${x + (bx > x ? 60 : -60) + 60} ${y - 40} ${bx - Math.cos(g) * 150} ${by - Math.sin(g) * 150 - 30} ${bx} ${by}`;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={d} fill="none" stroke={LINE} strokeWidth={38} /><path d={d} fill="none" stroke="#e2ab3e" strokeWidth={27} /><path d={d} fill="none" stroke="#fff0b0" strokeWidth={7} strokeDasharray="4 16" opacity={0.9} />
      <g transform={`translate(${px} ${py}) rotate(${a}) scale(${s * (1 + sq * 0.35)} ${s * (1 - sq * 0.35)})`}>
        <path d="M-104 -15C-50 -18 -26 -30 0 -66Q22 0 0 66C-26 30 -50 18 -104 15Z" fill="url(#mBrass)" stroke={LINE} strokeWidth={7} />
        <ellipse rx={20} ry={67} fill="#8a4a1c" stroke={LINE} strokeWidth={7} /><ellipse rx={20} ry={67} fill="none" stroke="#ffe08a" strokeWidth={3} />
        <path d="M-92 -7C-50 -9 -30 -16 -14 -38" fill="none" stroke="#fff6cf" strokeWidth={7} opacity={0.9} />
        <circle cx={-84} r={19} fill="url(#mBrass)" stroke={LINE} strokeWidth={6} />
      </g>
    </g>
  );
};
export const Hat: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={LINE} strokeWidth={6} strokeLinejoin="round">
    <path d="M-70 -20C-104 -66 -64 -92 0 -90C64 -92 104 -66 70 -20Z" fill="#ffffff" /><path d="M-70 -20C-90 -46 -82 -62 -66 -72Q-60 -40 -44 -22Z" fill="#d3deea" stroke="none" />
    <path d="M-72 -26Q0 -4 72 -26L70 4Q0 24 -70 4Z" fill="#23466f" /><path d="M-62 4Q0 44 62 4Q0 20 -62 4Z" fill="#16304f" /><path d="M-70 -8Q0 14 70 -8" fill="none" stroke="#f3c247" strokeWidth={5} /><circle cy={-26} r={17} fill="url(#mBrass)" strokeWidth={5} /><path d="M0 -37V-17M-7 -31H7M-9 -24Q0 -10 9 -24" fill="none" stroke="#7a4d12" strokeWidth={3.5} />
  </g>
);
const Enamel: React.FC<{x: number; y: number; children: string; lit?: number}> = ({x, y, children, lit = 0}) => {
  const s = 42, w = widthOf(children, s) + 28;
  return (
    <g transform={`translate(${x} ${y}) scale(${1 + lit * 0.08})`}>
      {lit > 0 && <rect x={-w / 2 - 12} y={-46} width={w + 24} height={92} rx={24} fill="#fff3a0" opacity={lit} />}
      <rect x={-w / 2} y={-34} width={w} height={68} rx={16} fill="#23699a" stroke={LINE} strokeWidth={6} /><rect x={-w / 2 + 8} y={-26} width={w - 16} height={52} rx={10} fill="none" stroke="#cfeefa" strokeWidth={3} />
      <path d={`M${-w / 2 + 18} -20H${w / 2 - 40}`} stroke="#fff" strokeWidth={4} opacity={0.45} strokeLinecap="round" />
      <Txt x={0} y={s * 0.33} s={s} c="#ffffff">{children}</Txt>
    </g>
  );
};
/** a brass button with a sign that is drawn, thick, so that nobody can miss it */
const Sign: React.FC<{x: number; y: number; eq?: boolean; on: number}> = ({x, y, eq, on}) => (
  <g transform={`translate(${x} ${y}) scale(${1 + on * 0.3})`} data-sign={eq ? '=' : '-'}>
    {on > 0 && <circle r={46} fill="#fff3a0" opacity={on * 0.9} />}
    <circle r={33} fill="url(#mBrass)" stroke={LINE} strokeWidth={6} />
    {eq ? <path d="M-15 -8H15M-15 8H15" stroke="#5c2a12" strokeWidth={8} strokeLinecap="round" /> : <path d="M-16 0H16" stroke="#5c2a12" strokeWidth={10} strokeLinecap="round" />}
  </g>
);
export type MachineP = {
  t: number; rounds?: Round[]; blanks?: number; eyes?: number; look?: P; brow?: number; brow2?: number; mouth?: 'calm' | 'smile' | 'o' | 'flat' | 'cross'; hat?: {x: number; y: number; a: number}; dome?: number; sq?: number; shake?: number;
  minus?: number; equal?: number; big?: number; small?: number; press?: number; glow?: number; horn?: {px: number; py: number; a: number; s?: number; sq?: number} | null; hornFront?: boolean; counter?: number; roof?: number; hide?: number; over?: any; inside?: any; balls?: number; shutter?: boolean;
};
export const Machine: React.FC<MachineP> = ({t, rounds, blanks = 0, eyes = 1, look = [0, 0], brow = 0, brow2 = brow, mouth = 'calm', hat = {x: 0, y: 0, a: 0}, sq = 0, shake = 0, minus = 0, equal = 0, big = 0, small = 0, press, glow = 0, horn = {px: 1560, py: 330, a: -20}, counter, roof = 0, hide = 0, over, inside, balls = 1, shutter}) => {
  const P = rounds ? Math.max(0, ...rounds.map((r) => bump(t, r.press - 0.12, r.press + 0.24))) : press || 0;
  const mi = Math.max(minus, ...(rounds || []).map((r) => bump(t, r.press - 0.25, r.press + 0.4))), eq = Math.max(equal, ...(rounds || []).map((r) => bump(t, r.out[0] - 0.2, r.out[3])));
  const jx = shake * Math.sin(t * 61) * 5;
  return (
    <g transform={`translate(${960 + jx} 966) scale(${1 + sq * 0.4} ${1 - sq}) translate(-960 -966)`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={960} cy={966} rx={470} ry={20} fill="#5b4a63" opacity={0.28} />
      {horn && <Trumpet x={1370} y={520} {...horn} />}
      {/* the glass dome, full of prizes */}
      <g>
        <path d="M740 345C736 220 830 150 960 150C1090 150 1184 220 1180 345Z" fill="#dff6fc" />
        <clipPath id="dome"><path d="M740 345C736 220 830 150 960 150C1090 150 1184 220 1180 345Z" /></clipPath>
        {balls > 0 && <g clipPath="url(#dome)">{[...Array(30)].map((_, i) => { const row = Math.floor(i / 8), X = 762 + (i % 8) * 58 + (row % 2) * 28, Y = 328 - row * 46 + (1 - balls) * 240; return <BeachBall key={i} x={X} y={Y + sn(t, 2 + rnd(i), rnd(i * 3)) * 2} r={34} a={rnd(i) * 360 + t * 8 * (rnd(i * 5) - 0.5)} c={i} />; })}</g>}
        <path d="M740 345C736 220 830 150 960 150C1090 150 1184 220 1180 345Z" fill="url(#mGlass)" stroke={LINE} strokeWidth={8} />
        <path d="M790 300C796 240 840 200 890 186" fill="none" stroke="#fff" strokeWidth={14} opacity={0.85} />
        {inside}
        <g transform={`rotate(${-roof * 115} 850 168)`}><path d="M846 174Q960 128 1074 174L1068 146Q960 104 852 146Z" fill="url(#mBrass)" stroke={LINE} strokeWidth={7} /><Hat x={960 + hat.x} y={128 + hat.y} a={hat.a} /></g>
      </g>
      {/* the face */}
      <path d="M716 340H1204L1262 446H658Z" fill="url(#mCoralH)" stroke={LINE} strokeWidth={8} /><path d="M724 342H1196" stroke="#ffe08a" strokeWidth={12} />
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${960 + d * 96} 394)`}>
          <circle r={43} fill="url(#mBrass)" stroke={LINE} strokeWidth={7} /><circle r={31} fill={eyes > 0.3 ? 'url(#mLamp)' : '#c9b58c'} stroke={LINE} strokeWidth={4} />
          {eyes > 0.1 && <circle cx={look[0] * 13} cy={look[1] * 12} r={12.5} fill="#4a2a14" />}{eyes > 0.1 && <circle cx={look[0] * 13 - 4} cy={look[1] * 12 - 5} r={4} fill="#fff" />}
          {eyes < 0.98 && <><clipPath id={`ml${d}`}><rect x={-40} y={-40} width={80} height={78 * (1 - eyes) + 2} /></clipPath><circle r={33} fill="#f0a08a" stroke={LINE} strokeWidth={4} clipPath={`url(#ml${d})`} /></>}
          <path d={`M-40 ${-46 - (d < 0 ? brow : brow2) * 16}Q0 ${-66 - (d < 0 ? brow : brow2) * 18} 40 ${-46 - (d < 0 ? brow : brow2) * 16}`} stroke={LINE} strokeWidth={19} fill="none" /><path d={`M-40 ${-46 - (d < 0 ? brow : brow2) * 16}Q0 ${-66 - (d < 0 ? brow : brow2) * 18} 40 ${-46 - (d < 0 ? brow : brow2) * 16}`} stroke="#f3c247" strokeWidth={9} fill="none" />
        </g>
      ))}
      <g transform="translate(960 414)">{mouth === 'o' ? <ellipse rx={14} ry={18} fill="#6b2230" stroke={LINE} strokeWidth={5} /> : mouth === 'cross' ? <path d="M-26 4L-13 -6L0 4L13 -6L26 4" fill="none" stroke={LINE} strokeWidth={8} /> : <path d={mouth === 'smile' ? 'M-30 -8Q0 26 30 -8' : mouth === 'flat' ? 'M-24 2H24' : 'M-24 -2Q0 12 24 -2'} fill="none" stroke={LINE} strokeWidth={8} />}</g>
      {/* the cabinet */}
      <path d="M570 940V966H650V940M1270 940V966H1350V940" fill="url(#mBrass)" stroke={LINE} strokeWidth={7} />
      <rect x={536} y={440} width={848} height={504} rx={34} fill="url(#mCoral)" stroke={LINE} strokeWidth={9} /><rect x={552} y={455} width={816} height={474} rx={24} fill="none" stroke="#ffe08a" strokeWidth={6} />
      <rect x={566} y={466} width={788} height={452} rx={18} fill="url(#mCream)" stroke={LINE} strokeWidth={6} />
      {/* rails */}
      {[TOP + P * 12, LOW - P * 12].map((y, i) => <g key={i}><path d={`M822 ${y + BR + 3}H1334`} stroke={LINE} strokeWidth={17} /><path d={`M822 ${y + BR + 3}H1334`} stroke="#e8b548" strokeWidth={9} /><path d={`M826 ${y + BR + 1}H1330`} stroke="#fff3c0" strokeWidth={3} /></g>)}
      <Enamel x={682} y={TOP} lit={big}>Biggest</Enamel><Enamel x={682} y={LOW} lit={small}>Smallest</Enamel>
      <Sign x={806} y={594} on={mi} /><Sign x={806} y={732} eq on={eq} />
      {/* glass seats */}
      {BX.map((x) => (
        <g key={x}>{glow > 0 && <circle cx={x} cy={SEAT} r={92} fill="#fff0a0" opacity={glow * 0.55} />}<path d={`M${x - 61} ${SEAT - 26}V${SEAT + 8}A61 61 0 0 0 ${x + 61} ${SEAT + 8}V${SEAT - 26}`} fill="#d8f3fa" stroke={LINE} strokeWidth={6} /><path d={`M${x - 26} ${SEAT + 68}H${x + 26}L${x + 40} ${SEAT + 96}H${x - 40}Z`} fill="url(#mBrass)" stroke={LINE} strokeWidth={5} /></g>
      ))}
      {[0, 1, 2, 3].map((i) => blanks > i && <Buoy key={i} x={BX[i]} y={mix(SEAT - 420, SEAT, cl(blanks - i) ** 2)} r={BR} k={cl(blanks - i) > 0 ? 1 : 0} />)}
      {rounds && <Shuffle t={t} rounds={rounds} glow={glow} hide={hide} />}
      {BX.map((x) => <g key={x}><path d={`M${x - 61} ${SEAT - 26}V${SEAT + 8}A61 61 0 0 0 ${x + 61} ${SEAT + 8}V${SEAT - 26}`} fill="none" stroke="#ffffff" strokeWidth={5} opacity={0.8} /><path d={`M${x - 48} ${SEAT + 6}A50 50 0 0 0 ${x - 26} ${SEAT + 44}`} fill="none" stroke="#fff" strokeWidth={7} opacity={0.9} /></g>)}
      {P > 0.05 && [0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${860 + i * 88} 580l${(i % 2 ? 1 : -1) * 8} ${-14 * P}l12 ${28 * P}`} fill="none" stroke="#ffb52e" strokeWidth={6} opacity={P} />)}
      <circle cx={690} cy={SEAT} r={52} fill="url(#mTeal)" stroke={LINE} strokeWidth={6} />
      <g transform={`translate(690 ${SEAT}) rotate(${t * 40 + P * 60})`}>{[0, 60, 120, 180, 240, 300].map((q) => <rect key={q} x={-7} y={-42} width={14} height={16} rx={4} fill="#ffe08a" stroke={LINE} strokeWidth={3.5} transform={`rotate(${q})`} />)}<circle r={27} fill="url(#mBrass)" stroke={LINE} strokeWidth={5} /><circle r={8} fill={LINE} /></g>
      {/* the shutter: the machine closes while it is busy with foam or with balls */}
      {shutter && <g>{[...Array(9)].map((_, i) => <rect key={i} x={566} y={466 + i * 50} width={788} height={52} fill={i % 2 ? '#fff6e4' : '#58bccb'} stroke={LINE} strokeWidth={4} />)}<rect x={566} y={466} width={788} height={452} rx={10} fill="none" stroke={LINE} strokeWidth={8} /><path d="M582 478V906" stroke="#fff" strokeWidth={10} opacity={0.5} /><rect x={900} y={878} width={120} height={24} rx={12} fill="url(#mBrass)" stroke={LINE} strokeWidth={5} /></g>}
      {counter !== undefined && <Counter n={counter} x={960} y={672} s={1.15} />}
      {over}
    </g>
  );
};
/** a brass counter with four windows */
export const Counter: React.FC<{n: number; x: number; y: number; s?: number}> = ({n, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} data-counter={Math.floor(n)}>
    <rect x={-290} y={-104} width={580} height={214} rx={36} fill="#2b1a10" opacity={0.22} />
    <rect x={-290} y={-112} width={580} height={214} rx={36} fill="url(#mBrass)" stroke={LINE} strokeWidth={8} /><rect x={-276} y={-98} width={552} height={186} rx={26} fill="none" stroke="#fff3c0" strokeWidth={5} />
    {[...String(Math.floor(n)).padStart(4, '0')].map((d, i) => <g key={i} transform={`translate(${-195 + i * 130} -5)`}><rect x={-56} y={-76} width={112} height={152} rx={16} fill="#fffaf0" stroke={LINE} strokeWidth={6} /><rect x={-53} y={-73} width={106} height={26} rx={10} fill="#cbb999" opacity={0.6} /><Txt x={0} y={44} s={124} c="#1d2f4d">{d}</Txt></g>)}
  </g>
);
/** the chalk slate on a rope; x,y = where it hangs from; a = swing; drop = how far it has fallen */
export const Slate: React.FC<{x: number; y: number; n?: string; p?: number; a?: number; drop?: number; s?: number}> = ({x, y, n, p = 1, a = 0, drop = 0, s = 1}) => (
  <g transform={`translate(${x} ${y + drop}) rotate(${a}) scale(${s})`} data-slate={n && p >= 1 ? n : undefined} strokeLinejoin="round">
    <path d="M0 0L-84 60M0 0L84 60" stroke={LINE} strokeWidth={9} /><path d="M0 0L-84 60M0 0L84 60" stroke="#e6c48d" strokeWidth={4.5} /><circle r={11} fill="url(#mBrass)" stroke={LINE} strokeWidth={5} />
    <rect x={-132} y={56} width={264} height={164} rx={16} fill="#c98647" stroke={LINE} strokeWidth={7} /><rect x={-112} y={76} width={224} height={124} rx={6} fill="url(#gSlate)" stroke={LINE} strokeWidth={4} />
    <path d="M-100 96Q-40 88 10 98M40 184Q80 190 104 180" stroke="#fff" strokeWidth={6} opacity={0.12} fill="none" />
    {n && <><clipPath id={`sl${n}`}><rect x={-112} y={70} width={224 * p} height={140} /></clipPath><g clipPath={`url(#sl${n})`}><Txt x={0} y={138 + 31} s={fitS(n)} c="#fffdf0">{n}</Txt></g>{p > 0 && p < 1 && <rect x={-104 + 210 * p} y={120 + Math.sin(p * 40) * 20} width={13} height={44} rx={4} fill="#fff" stroke={LINE} strokeWidth={3} transform={`rotate(24 ${-104 + 210 * p} 130)`} />}</>}
  </g>
);
const fitS = (n: string) => Math.min(84, (84 * 196) / widthOf(n, 84));
