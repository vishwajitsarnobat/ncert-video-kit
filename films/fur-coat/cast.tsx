// The cast, props and sets of this film. People and places are painted (pictures.json); Mister Fuzz, the food and the
// hotel services are drawn here, so that he looks the same in every scene and everything can act.
import React from 'react';
import {PaintedFace, type Head} from './faces';
import {Eye, Face, Glow, Layer, Motes, Pic, back, cl, ei, eio, eo, hOf, mix, mixc, pr, rnd, sc, sn, type Mood, type P, type View} from '@kit';
import {K, Txt, fontFamily} from './text';

export const NAVY = '#17324d';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;

/* ==== MEASURED on the painted pictures ("cut", then "grid"). Measure again if the sheets are ever bought again. ====
   HEADS = where the blank faces are, measured on the pictures at full size (see Head in faces.tsx); HAND = the pixel of the hand;
   COUNTER = the back edge of the kitchen counter in work/check/place_kitchen.jpg.
   Floors start at: sitting 960, terrace 870, lobby 855, crumb 800, papadroom 930, jar 885, fridge 900. */
const GIRL = 0.8; // the sheet drew the girl as tall as her grandmother; she is about ten
export const HEADS: Record<string, Head> = {
  sneak: {x: 377, y: 216, r: 96, nose: 50, lips: 82, turn: 30, skin: '#cf895f', build: 'child'},
  check: {x: 395, y: 216, r: 96, nose: 50, lips: 82, turn: 30, skin: '#cd8b61', build: 'child'},
  stop: {x: 353, y: 212, r: 104, nose: 50, lips: 83, skin: '#cf895d', build: 'child'},
  cheer: {x: 425, y: 336, r: 96, nose: 50, lips: 82, turn: -30, tilt: 8, skin: '#ce885f', build: 'child'},
  dadi: {x: 280, y: 180, r: 91, nose: 48, lips: 84, skin: '#cc8c60', build: 'grandmother'},
  papa: {x: 566, y: 176, r: 86, nose: 52, lips: 91, skin: '#d28d60', build: 'man'}, // the mouth sits in the gap of the beard
}; // "pinch" has a painted face: eyes shut, hand over the nose
const SIZE = {sneak: GIRL, pinch: GIRL, stop: GIRL, check: GIRL, cheer: GIRL, dadi: 1, papa: 1};
export const HAND = {
  sneak: [660, 555], // between the two open palms
  pinch: [782, 285], // the fingertips
  check: [659, 262], // the middle of the magnifying glass
  dadi: [280, 765], // both palms
} satisfies Record<string, P>;
export const LENS = 72; // radius of the glass in the picture "check"
export const COUNTER = 832; // the back edge of the marble counter in the kitchen
/* =========================================================================================================== */
type Id = keyof typeof SIZE;
const RULER = hOf('dadi', 1 / sc('dadi', 1));
const skew = (lean: number) => Math.tan((lean * Math.PI) / 180);
/** x,y = between the feet; gh = how tall Grandmother would stand there, so everybody keeps their size.
 *  There is no walking picture, so nobody travels: they act with lean (degrees to the right, the feet stay flat on the floor) and
 *  dip (0..1, the knees give). was, since = the mood before, and when it changes: the face then moves from one to the other */
export const Kid: React.FC<{t: number; id: Id; x: number; y: number; gh: number; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; a?: number; lean?: number; dip?: number; seed?: number}> = ({t, id, x, y, gh, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0, a = 0, lean = 0, dip = 0, seed = 0.5}) => {
  const W = 1 / sc(id, 1),
    H = hOf(id, W),
    k = (gh / RULER) * SIZE[id];
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) skewX(${-lean}) scale(${k * (1 + dip * 0.3)} ${k * (1 - dip) * (1 + sn(t, 2.8, seed) * 0.003)}) translate(${-W / 2} ${-H})`}>
      <Pic id={id} x={0} y={0} w={W} />
      {HEADS[id] && <PaintedFace t={t} head={HEADS[id]} mood={mood} was={was} p={pr(t, since, since + 0.22, eio)} lx={lx} ly={ly} seed={seed} />}
    </g>
  );
};
/** where a pixel of a person's picture lands on the screen: use it to put something exactly in a hand */
export const at = (id: Id, x: number, y: number, gh: number, px: number, py: number, lean = 0, dip = 0): P => {
  const W = 1 / sc(id, 1),
    k = (gh / RULER) * SIZE[id],
    up = (hOf(id, W) - py) * k * (1 - dip);
  return [x + (px - W / 2) * k * (1 + dip * 0.3) + up * skew(lean), y - up];
};

/** colours that shade everything drawn here; one <Paint/> in every scene */
const G2: React.FC<{id: string; c: [string, string, string]}> = ({id, c}) => (
  <radialGradient id={id} cx=".36" cy=".26" r=".9">
    <stop offset="0" stopColor={c[0]} />
    <stop offset=".5" stopColor={c[1]} />
    <stop offset="1" stopColor={c[2]} />
  </radialGradient>
);
const V2: React.FC<{id: string; c: string[]}> = ({id, c}) => (
  <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
    {c.map((q, i) => (
      <stop key={i} offset={i / (c.length - 1)} stopColor={q} />
    ))}
  </linearGradient>
);
export const Paint: React.FC = () => (
  <defs>
    <G2 id="fMint" c={['#d8ffe6', '#86e6b4', '#3fb489']} />
    <G2 id="fIce" c={['#f2fdff', '#a9dff0', '#5fa9d6']} />
    <G2 id="fPink" c={['#ffe9f1', '#ffa9c4', '#e8739b']} />
    <G2 id="fSun" c={['#fff8c9', '#ffd964', '#f0a529']} />
    <G2 id="fLilac" c={['#f5ecff', '#c9b0f5', '#9478d8']} />
    <G2 id="fCoat" c={['#ffffff', '#f3efe2', '#bcd6cf']} />
    <V2 id="fBread" c={['#fff6dc', '#ffe6b0', '#f5cd86']} />
    <V2 id="fBrass" c={['#fff0b0', '#eab84a', '#a86c1c']} />
    <V2 id="fSteel" c={['#ffffff', '#d3e2ec', '#93aebf']} />
    <V2 id="fCoral" c={['#ff9f8a', '#f2705c', '#c9493b']} />
    <V2 id="fOil" c={['#ffe27a', '#ffc02e', '#ee9617']} />
    <V2 id="fCloth" c={['#ffffff', '#f7f3ff', '#dcdcf2']} />
    <V2 id="fFridge" c={['#e4fbff', '#a6e2f2', '#6fc0de']} />
    <G2 id="fMango" c={['#ffd873', '#f99b2a', '#d9661a']} />
    <G2 id="fPapad" c={['#fff3c4', '#ffd983', '#e5a63f']} />
  </defs>
);

/* ---- places ---- */
/** a painted place with the action pinned to it, so feet and floors never slide apart. blur = the soft copy, for close-ups */
export const Set: React.FC<{id: string; v: View; blur?: number; children?: any; tint?: string; to?: number}> = ({id, v, blur = 0, children, tint, to = 0}) => {
  const f = pin(v);
  return (
    <g transform={`translate(960 540) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>
      {blur < 1 && <Pic id={id} x={-96} y={-54} w={2112} />}
      {blur > 0 && <Pic id={id + '_blur'} x={-96} y={-54} w={2112} op={blur} />}
      {id === 'kitchen' && <Slab />}
      {tint && <rect x={-96} y={-54} width={2112} height={1188} fill={tint} opacity={to} />}
      {children}
    </g>
  );
};
/** the painting has drawers below its counter: its own strip of marble, pulled up over them, makes room for things to stand */
const Slab: React.FC = () => (
  <g>
    <clipPath id="slab">
      <rect x={-96} y={992} width={2112} height={142} />
    </clipPath>
    <g transform={`translate(0 ${COUNTER}) scale(1 ${302 / 142}) translate(0 -992)`}>
      <g clipPath="url(#slab)">
        <Pic id="kitchen" x={-96} y={-54} w={2112} />
      </g>
    </g>
    <path d={`M-96 ${COUNTER}H2016`} stroke="#8d8078" strokeWidth={5} />
    <path d={`M-96 ${COUNTER + 9}H2016`} stroke="#ffffff" strokeWidth={10} opacity={0.8} />
  </g>
);
const pin = (v: View) => {
  const z = Math.max(1.02, v.z);
  return {z, cx: 960 + cl(v.cx - 960, -(1050 - 960 / z), 1050 - 960 / z), cy: 540 + cl(v.cy - 540, -(588 - 540 / z), 588 - 540 / z)};
};
/** where a point of a <Set> is on the screen */
export const spot = (v: View, x: number, y: number): P => {
  const f = pin(v);
  return [960 + (x - f.cx) * f.z, 540 + (y - f.cy) * f.z];
};
/** a round window that opens on another place */
export const Iris: React.FC<{id: string; x: number; y: number; p: number; c?: string; children: any}> = ({id, x, y, p, c = '#ffffff', children}) =>
  p <= 0 ? null : p >= 1 ? (
    <g>{children}</g>
  ) : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2150} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={p * 2150} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 8} />
    </g>
  );
/** soft marigold leaves close to the camera */
export const Front: React.FC<{t: number; v: View; c?: string; side?: number}> = ({t, v, c = '#ffb62e', side = 0}) => (
  <Layer v={v} d={1.5}>
    {[-1, 1].map((d) =>
      side && side !== d ? null : (
        <g key={d} transform={`translate(${d < 0 ? -70 : 1990} 1120) rotate(${sn(t, 4.6, d * 0.2) * 3})`} opacity={0.95}>
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d="M0 0Q-60 -130 0 -300Q60 -130 0 0" fill={i % 2 ? '#7fcf8b' : '#5fbb7c'} transform={`rotate(${-d * (10 + i * 19) - 6})`} />
          ))}
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${-d * (30 + i * 58)} ${-190 + i * 56}) scale(${1 - i * 0.14})`}>
              {[...Array(9)].map((_, k) => (
                <circle key={k} cx={Math.cos(k * 0.7) * 34} cy={Math.sin(k * 0.7) * 34} r={21} fill={c} />
              ))}
              <circle r={26} fill="#ffe08a" />
            </g>
          ))}
        </g>
      ),
    )}
  </Layer>
);

/* ---- fluff ---- */
/** a puffy outline: n soft bumps around a circle, breathing a little */
export const fluff = (r: number, n: number, t = 0, seed = 0, deep = 0.24, sx = 1, sy = 1) => {
  const pt = (i: number, k: number) => {
    const g = (i / n) * Math.PI * 2 - Math.PI / 2,
      q = r * k * (1 + sn(t, 2.3, rnd((Math.floor(i) % n) + seed)) * 0.018);
    return `${(Math.cos(g) * q * sx).toFixed(1)} ${(Math.sin(g) * q * sy).toFixed(1)}`;
  };
  let d = 'M' + pt(0, 1);
  for (let i = 0; i < n; i++) d += `Q${pt(i + 0.5, 1 + deep + 0.1 * rnd(i + seed))} ${pt((i + 1) % n, 1)}`;
  return d + 'Z';
};
const Tufts: React.FC<{n: number; r: number; seed: number; c: string}> = ({n, r, seed, c}) => (
  <g fill="none" stroke={c} strokeWidth={r * 0.045} strokeLinecap="round">
    {[...Array(n)].map((_, i) => {
      const a = rnd(i + seed) * 6.28,
        q = r * (0.45 + 0.45 * rnd(i * 3 + seed));
      return <path key={i} d={`M${Math.cos(a) * q} ${Math.sin(a) * q}q${r * 0.05} ${r * 0.1} ${r * 0.13} ${r * 0.02}`} />;
    })}
  </g>
);

/* ---- Mister Fuzz ---- */
export type Wear = 'none' | 'coat' | 'beach' | 'towel';
export const Fuzz: React.FC<{
  t: number; x: number; y: number; s?: number; mood?: Mood; lx?: number; ly?: number; go?: number; pace?: number; wear?: Wear; l?: P; r?: P;
  bell?: number; bag?: boolean; a?: number; up?: number; sq?: number; flip?: boolean; cold?: number; shadow?: boolean; shut?: number;
}> = ({t, x, y, s = 1, mood = 'sly', lx = 0.4, ly = 0, go = 0, pace = 2, wear = 'none', l, r, bell = 0, bag, a = 0, up = 0, sq = 0, flip, cold = 0, shadow = true, shut = 0}) => {
  if (s <= 0.01) return null;
  const ph = t * pace * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 12 * go + sn(t, 2.1) * 2.4,
    jx = cold ? Math.sin(t * 47) * 3.2 * cold : 0,
    leg = (d: number): P => {
      const q = ph + (d > 0 ? Math.PI : 0);
      return [d * 36 + Math.sin(q) * 34 * go, 150 - Math.max(0, Math.cos(q)) * 24 * go];
    },
    hand = (d: number): P => (d < 0 ? l : r) || [d * (112 + sn(t, 2.4, d) * 3) + Math.sin(ph + (d > 0 ? 0 : Math.PI)) * 22 * go, 62 - Math.abs(Math.sin(ph)) * 8 * go],
    coat = wear === 'coat',
    skin = cold > 0.5 ? '#a9dff0' : '#86e6b4';
  return (
    <g transform={`translate(${x} ${y})`}>
      {shadow && <ellipse cy={3} rx={Math.max(10, 104 * s - up * 0.12)} ry={Math.max(3, 15 * s - up * 0.02)} fill="#6d7fb5" opacity={0.28} />}
      <g transform={`translate(${jx} ${-up}) rotate(${a}) scale(${(flip ? -s : s) * (1 + sq * 0.5)} ${s * (1 - sq)}) translate(0 -150)`} strokeLinejoin="round" strokeLinecap="round">
        {[-1, 1].map((d) => {
          const [fx, fy] = leg(d);
          return (
            <g key={d}>
              <path d={`M${d * 34} ${76 - bob}Q${(d * 34 + fx) / 2 + 12 * go} ${112} ${fx} ${fy - 12}`} stroke={NAVY} strokeWidth={13} fill="none" />
              {wear === 'beach' ? (
                <path d={`M${fx - 22} ${fy}H${fx + 34}M${fx - 6} ${fy - 6}L${fx + 12} ${fy - 20}L${fx + 24} ${fy - 4}`} stroke="#f2705c" strokeWidth={9} fill="none" />
              ) : (
                <path d={`M${fx - 18} ${fy + 2}Q${fx - 20} ${fy - 22} ${fx + 2} ${fy - 24}Q${fx + 38} ${fy - 20} ${fx + 38} ${fy + 2}Z`} fill={NAVY} stroke="#fff" strokeWidth={3} />
              )}
            </g>
          );
        })}
        <g transform={`translate(0 ${-bob})`}>
          {coat && <path d={fluff(116, 15, t, 9, 0.24, 1.08, 0.98)} transform="translate(0 34)" fill="url(#fCoat)" stroke={NAVY} strokeWidth={6} />}
          <path d={fluff(88, 17, t, 3)} fill={cold > 0.5 ? 'url(#fIce)' : 'url(#fMint)'} stroke={NAVY} strokeWidth={6} />
          <Tufts n={15} r={88} seed={3} c={cold > 0.5 ? '#6fb4dc' : '#4fc396'} />
          <ellipse cx={-36} cy={-56} rx={22} ry={11} fill="#fff" opacity={0.75} transform="rotate(-32 -36 -56)" />
          <path d="M-14 -96Q-24 -124 -6 -132M4 -98Q8 -128 26 -128" stroke={NAVY} strokeWidth={6} fill="none" />
          {/* the monocle side of a very fussy face */}
          <g transform="translate(6 -14)">
            <Face t={t} r={98} mood={mood} lx={lx} ly={ly} skin={skin} ink={NAVY} seed={0.7} shut={shut} />
            {[-1, 1].map((d) => (
              <ellipse key={d} cx={d * 56} cy={22} rx={12} ry={7} fill={cold > 0.5 ? '#ff9fb5' : '#ff9d9d'} opacity={0.6} />
            ))}
            {mood !== 'laugh' && mood !== 'shock' && <path d="M0 13Q-14 6 -28 15Q-30 5 -38 9M0 13Q14 6 28 15Q30 5 38 9" stroke={NAVY} strokeWidth={6} fill="none" />}
          </g>
          {coat ? (
            <g>
              <path d={fluff(100, 17, t, 21, 0.2, 1.12, 0.6)} transform="translate(0 90)" fill="url(#fCoat)" stroke={NAVY} strokeWidth={5} />
              {[-74, -48, 46, 72, -60, 60].map((x, i) => (
                <path key={x} d={`M${x} ${112 + (i % 3) * 12}q8 12 18 2`} stroke="#a9c7c0" strokeWidth={5} fill="none" />
              ))}
              <g transform="translate(0 58)">
                {[-76, -40, 0, 40, 76].map((q, i) => (
                  <path key={q} d={fluff(27, 8, t, i)} transform={`translate(${q} ${14 - Math.abs(q) * 0.2})`} fill="#ffffff" stroke="#9dbdb7" strokeWidth={3} />
                ))}
              </g>
              {[96, 124].map((q) => (
                <circle key={q} cy={q} r={8} fill="url(#fBrass)" stroke={NAVY} strokeWidth={3} />
              ))}
            </g>
          ) : wear === 'beach' ? (
            <g>
              <ellipse cy={58} rx={108} ry={30} fill="#fff" stroke={NAVY} strokeWidth={6} />
              {[-88, -44, 0, 44, 88].map((q) => (
                <ellipse key={q} cx={q} cy={62 + (1 - Math.abs(q) / 100) * 14} rx={15} ry={16} fill="#f2705c" />
              ))}
              <path d="M-84 48Q0 92 84 48" stroke={NAVY} strokeWidth={4} fill="none" opacity={0.35} />
            </g>
          ) : (
            <g transform="translate(4 62)">
              <path d="M0 0L-32 -17V17ZM0 0L32 -17V17Z" fill="url(#fCoral)" stroke={NAVY} strokeWidth={5} />
              <circle r={8} fill="#ffb09f" stroke={NAVY} strokeWidth={4} />
            </g>
          )}
          {wear === 'beach' && mood !== 'shock' && cold < 0.5 && (
            <g transform="translate(6 -22)">
              <path d="M-64 -14H64Q62 26 32 26Q8 26 4 0H-4Q-8 26 -32 26Q-62 26 -64 -14Z" fill={NAVY} />
              <path d="M-48 -4L-34 12M18 -4L32 12" stroke="#9fe0ff" strokeWidth={6} />
            </g>
          )}
          {wear === 'beach' && (
            <g transform="translate(0 -88) rotate(-6)">
              <ellipse rx={84} ry={17} fill="#ffe08a" stroke={NAVY} strokeWidth={5} />
              <path d="M-44 -4Q-40 -54 0 -54Q40 -54 44 -4Z" fill="#ffe9a8" stroke={NAVY} strokeWidth={5} />
              <path d="M-44 -10H44" stroke="#f2705c" strokeWidth={12} />
            </g>
          )}
        </g>
        {[-1, 1].map((d) => {
          const [hx, hy] = hand(d);
          return (
            <g key={d}>
              <path d={`M${d * 80} ${28 - bob}Q${d * 118} ${(30 + hy) / 2 + 14 - bob} ${hx} ${hy - bob}`} stroke={coat ? NAVY : NAVY} strokeWidth={coat ? 36 : 12} fill="none" />
              {coat && <path d={`M${d * 80} ${28 - bob}Q${d * 118} ${(30 + hy) / 2 + 14 - bob} ${hx} ${hy - bob}`} stroke="#f3efe2" strokeWidth={26} fill="none" />}
              <circle cx={hx} cy={hy - bob} r={15} fill="#fff" stroke={NAVY} strokeWidth={5} />
              {d > 0 && bell > 0 && <Bell t={t} x={hx} y={hy - bob + 6} s={0.62} ring={bell} />}
              {d < 0 && bag && <Bag x={hx} y={hy - bob} a={Math.sin(ph) * 7 * go} />}
            </g>
          );
        })}
        {cold > 0.4 &&
          [-1, 1].map((d) => (
            <path key={d} d={`M${d * 122} -60q${d * 14} 14 0 28t0 28`} stroke="#4f9fd6" strokeWidth={6} fill="none" opacity={0.5 + 0.5 * sn(t, 0.3, d * 0.2)} />
          ))}
      </g>
    </g>
  );
};
const Bag: React.FC<{x: number; y: number; a?: number}> = ({x, y, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={NAVY} strokeWidth={5}>
    <path d="M-18 22V6Q0 -10 18 6V22" fill="none" />
    <rect x={-48} y={20} width={96} height={66} rx={12} fill="url(#fCoral)" />
    <path d="M-24 20V86M24 20V86" stroke="#ffe08a" strokeWidth={8} />
    <circle cx={0} cy={52} r={11} fill="#fff" strokeWidth={3} />
  </g>
);
export const Bell: React.FC<{t: number; x: number; y: number; s?: number; ring?: number}> = ({t, x, y, s = 1, ring = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${ring > 0.01 ? Math.sin(t * 38) * 9 * ring : 0})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round">
    <rect x={-66} y={0} width={132} height={20} rx={10} fill="url(#fBrass)" />
    <path d="M-54 0Q-52 -62 0 -62Q52 -62 54 0Z" fill="url(#fBrass)" />
    <circle cy={-70} r={11} fill="url(#fBrass)" />
    <path d="M-34 -14Q-32 -44 -10 -50" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />
  </g>
);
/** one small member of the crowd, or a cousin. kind: 0 mint, 1 pink, 2 sun, 3 lilac */
const KIND = ['fMint', 'fPink', 'fSun', 'fLilac'];
export const Puff: React.FC<{t: number; x: number; y: number; r: number; seed?: number; kind?: number; hat?: boolean; joy?: boolean; o?: number}> = ({t, x, y, r, seed = 0, kind = 0, hat, joy, o = 1}) =>
  r <= 0.5 ? null : (
    <g transform={`translate(${x} ${y + Math.abs(sn(t, 1.1 + rnd(seed) * 0.6, rnd(seed * 3))) * -r * 0.16}) scale(${r / 30})`} opacity={o} strokeLinecap="round">
      <path d={fluff(24, 9, 0, seed)} fill={`url(#${KIND[kind]})`} stroke={NAVY} strokeWidth={2.6} />
      {[-8, 8].map((d) =>
        joy ? (
          <path key={d} d={`M${d - 4} -2q4 -6 8 0`} stroke={NAVY} strokeWidth={2.6} fill="none" />
        ) : (
          <g key={d}>
            <circle cx={d} cy={-3} r={5.4} fill="#fff" stroke={NAVY} strokeWidth={1.2} />
            <circle cx={d + sn(t, 3, rnd(seed)) * 1.6} cy={-2.4} r={2.8} fill={NAVY} />
          </g>
        ),
      )}
      <path d={joy ? 'M-6 6Q0 15 6 6Z' : 'M-5 7Q0 12 5 7'} stroke={NAVY} strokeWidth={2.4} fill={joy ? '#8f2440' : 'none'} strokeLinejoin="round" />
      {hat && (
        <g transform="translate(0 -22)" stroke={NAVY} strokeWidth={2.2}>
          <path d="M-13 0V-10Q-24 -14 -18 -24Q-10 -32 0 -27Q10 -32 18 -24Q24 -14 13 -10V0Z" fill="#fff" strokeLinejoin="round" />
        </g>
      )}
    </g>
  );

/* ---- the sandwich ---- */
export const Sandwich: React.FC<{t: number; x: number; y: number; s?: number; fur?: number; coat?: number; mood?: Mood | null; lx?: number; ly?: number; a?: number; hat?: number; shades?: boolean; shadow?: boolean; sq?: number; bite?: boolean}> = ({
  t, x, y, s = 1, fur = 0, coat = 0, mood = 'calm', lx = 0, ly = 0, a = 0, hat = 0, shades, shadow = true, sq = 0,
}) => {
  const slice = 'M-104 -10Q-140 -26 -130 -78Q-122 -128 -60 -128Q0 -140 60 -128Q122 -128 130 -78Q140 -26 104 -10V96Q104 118 82 118H-82Q-104 118 -104 96Z',
    toast = mixc('#d9964a', '#9db38c', fur * 0.6);
  return (
    <g transform={`translate(${x} ${y})`}>
      {shadow && <ellipse cx={14} cy={2} rx={150 * s} ry={17 * s} fill="#6d7fb5" opacity={0.3} />}
      <g transform={`rotate(${a}) scale(${s * (1 + sq * 0.5)} ${s * (1 - sq)}) translate(0 -118)`} strokeLinejoin="round">
        <path d={slice} transform="translate(44 -16)" fill="url(#fBread)" stroke={toast} strokeWidth={13} />
        <path d="M92 -120Q166 -96 142 -30Q160 10 128 30Q154 66 122 104Q104 120 70 110Z" fill="#7ccf62" stroke="#4d9d47" strokeWidth={5} />
        <path d="M96 -90Q142 -80 124 -26V72Q122 98 92 100Z" fill="#f0604f" stroke="#c43f38" strokeWidth={4} />
        <path d="M88 -60L132 -40L118 40L92 60Z" fill="#ffd24a" stroke="#dd9d1f" strokeWidth={4} />
        <path d={slice} fill={mixc('#ffecc0', '#e5ecd2', fur)} stroke={toast} strokeWidth={14} />
        <g fill="#f0cd8c" opacity={0.75}>
          {[...Array(13)].map((_, i) => (
            <ellipse key={i} cx={(rnd(i * 3) - 0.5) * 190} cy={(rnd(i * 7) - 0.45) * 180} rx={5 + rnd(i) * 6} ry={4 + rnd(i) * 4} />
          ))}
        </g>
        {/* the mould: patches that start small and join up */}
        {fur > 0 &&
          [[-84, -92, 44], [88, -84, 40], [-88, 62, 52], [84, 68, 56], [0, 96, 50], [-104, -14, 36], [108, -8, 38], [10, -118, 40]].map(([px, py, pr_], i) => {
            const k = cl(fur * 1.7 - i * 0.1);
            return k <= 0.02 ? null : (
              <g key={i} transform={`translate(${px} ${py}) scale(${k})`}>
                <path d={fluff(pr_, 11, t, i * 4, 0.34)} fill={['#cfe9dc', '#b4dcd0', '#e8f3ea'][i % 3]} stroke="#6fb0a0" strokeWidth={3.5} />
                <path d={fluff(pr_ * 0.5, 8, t, i, 0.34)} fill={['#7cc3ad', '#8fd0c0', '#a6d8c4'][i % 3]} />
                <Tufts n={9} r={pr_} seed={i} c="#5fa595" />
              </g>
            );
          })}
        {/* the same fur, seen as a very expensive coat */}
        {coat > 0 && (
          <g opacity={cl(coat * 3)} transform={`translate(0 ${(1 - coat) * 30})`}>
            {[-1, 1].map((d) => (
              <g key={d} transform={`scale(${d} 1)`}>
                <path d="M34 34Q92 0 146 22Q176 70 156 128Q90 146 22 128Z" fill="url(#fCoat)" stroke={NAVY} strokeWidth={5} />
                <path d="M136 30Q196 70 150 112" stroke={NAVY} strokeWidth={42} fill="none" strokeLinecap="round" />
                <path d="M136 30Q196 70 150 112" stroke="#f3efe2" strokeWidth={32} fill="none" strokeLinecap="round" />
              </g>
            ))}
            {[-118, -78, -40, 0, 40, 78, 118].map((q, i) => (
              <path key={q} d={fluff(34, 9, t, i, 0.3)} transform={`translate(${q} ${30 + (1 - (q / 118) ** 2) * 26})`} fill="#ffffff" stroke="#9dbdb7" strokeWidth={3.5} />
            ))}
            {[92, 116].map((q) => (
              <circle key={q} cy={q} r={7} fill="url(#fBrass)" stroke={NAVY} strokeWidth={3} />
            ))}
          </g>
        )}
        {mood && (
          <g transform="translate(0 -44)">
            <Face t={t} r={112} mood={mood} lx={lx} ly={ly} skin={mixc('#ffecc0', '#e5ecd2', fur)} ink={NAVY} seed={1.4} />
            {shades && (
              <g>
                <path d="M-74 -26H74Q72 20 38 20Q8 20 4 -8H-4Q-8 20 -38 20Q-72 20 -74 -26Z" fill={NAVY} />
                <path d="M-56 -16L-40 4M22 -16L38 4" stroke="#9fe0ff" strokeWidth={7} strokeLinecap="round" />
              </g>
            )}
          </g>
        )}
        {hat > 0 && (
          <g transform={`translate(0 ${-134}) scale(${hat}) rotate(-8)`} stroke={NAVY} strokeWidth={5}>
            <path d="M-46 0L0 -104L46 0Q0 16 -46 0Z" fill="url(#fCoral)" />
            <path d="M-32 -30L20 -56M-40 -6L36 -26" stroke="#ffe08a" strokeWidth={10} />
            <path d={fluff(15, 8, t, 2)} transform="translate(0 -106)" fill="#ffe08a" strokeWidth={4} />
          </g>
        )}
      </g>
    </g>
  );
};

/* ---- the three things he asks for ---- */
/** a brass tap; flow 0..1; x,y = the wall end; the mouth is at +96,+40 */
export const Tap: React.FC<{t: number; x: number; y: number; s?: number; flow?: number; turn?: number; fall?: number}> = ({t, x, y, s = 1, flow = 0, turn = 0, fall = 190}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    {flow > 0.02 && (
      <g>
        <path d={`M${96 - 17 * flow} 44Q${96 - 20 * flow + sn(t, 0.3) * 3} ${44 + fall / 2} ${96 - 22 * flow} ${44 + fall}H${96 + 22 * flow}Q${96 + 20 * flow + sn(t, 0.34) * 3} ${44 + fall / 2} ${96 + 17 * flow} 44Z`} fill="#6fcdf5" stroke="#2f8fc9" strokeWidth={4} />
        <path d={`M92 60V${30 + fall}`} stroke="#e4f8ff" strokeWidth={7} strokeDasharray="34 26" strokeDashoffset={-t * 420} />
      </g>
    )}
    <rect x={-26} y={-40} width={24} height={80} rx={9} fill="url(#fBrass)" />
    <path d="M-6 -20H70Q118 -20 118 26V42H74V30Q74 22 62 22H-6Z" fill="url(#fBrass)" />
    <rect x={32} y={-46} width={20} height={28} fill="url(#fBrass)" />
    <g transform={`translate(42 -52) scale(${Math.cos(turn * Math.PI * 2) * 0.55 + (Math.cos(turn * Math.PI * 2) < 0 ? -0.35 : 0.45)} 1)`}>
      <rect x={-48} y={-11} width={96} height={22} rx={11} fill="url(#fCoral)" />
    </g>
    <circle cx={42} cy={-56} r={9} fill="#fff" strokeWidth={4} />
  </g>
);
/** an arched window; open 0..1 swings the shutters, wind blows through it */
export const Win: React.FC<{t: number; x: number; y: number; s?: number; open?: number; wind?: number; oil?: number}> = ({t, x, y, s = 1, open = 1, wind = open, oil = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-76 90V-40Q-76 -112 0 -112Q76 -112 76 -40V90Z" fill="#8fdbff" />
    <path d="M-60 40Q-30 6 0 40T60 40V84H-60Z" fill="#8fd694" stroke="none" />
    <circle cx={34} cy={-54} r={17} fill="#fff3a0" stroke="none" />
    {oil > 0 && <path d={`M-76 90V${90 - 190 * oil}Q-38 ${80 - 190 * oil} 0 ${90 - 190 * oil}T76 ${90 - 190 * oil}V90Z`} fill="url(#fOil)" strokeWidth={4} />}
    {[-1, 1].map((d) => (
      <path key={d} d={`M${d * 76} 90V-40Q${d * 76} -112 ${d * mix(0, 100, open)} ${mix(-112, -124, open)}V${mix(90, 112, open)}Z`} fill="url(#fCoral)" />
    ))}
    <rect x={-92} y={88} width={184} height={20} rx={8} fill="url(#fBrass)" />
    {wind > 0.05 &&
      [0, 1, 2].map((i) => {
        const q = (t * 0.7 + i / 3) % 1;
        return <path key={i} d={`M${-20 + q * 170} ${-40 + i * 44}q26 -18 50 0t50 0q16 -12 6 -22`} stroke="#ffffff" strokeWidth={9} fill="none" opacity={Math.sin(q * Math.PI) * wind} />;
      })}
  </g>
);
/** a little room heater; on 0..1 */
export const Heater: React.FC<{t: number; x: number; y: number; s?: number; on?: number}> = ({t, x, y, s = 1, on = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    {on > 0.02 && (
      <g stroke="none">
        <Glow x={0} y={0} r={190} c="#ffb84d" o={on * (0.75 + 0.1 * sn(t, 0.9))} />
      </g>
    )}
    <rect x={-88} y={-62} width={176} height={130} rx={22} fill="url(#fBrass)" />
    <rect x={-70} y={-46} width={140} height={96} rx={12} fill={mixc('#dfeaf2', '#fff0b8', on)} strokeWidth={4} />
    {[-44, -15, 14, 43].map((q) => (
      <path key={q} d={`M${q} -32V36`} stroke={mixc('#a9bccb', '#ff6a3c', on)} strokeWidth={13} />
    ))}
    <path d="M-62 68V88M62 68V88" strokeWidth={12} />
    {on > 0.1 &&
      [-40, 0, 40].map((q, i) => {
        const p = (t * 0.6 + i / 3) % 1;
        return <path key={q} d={`M${q} ${-74 - p * 46}q12 -12 0 -24t0 -24`} stroke="#ff8a4a" strokeWidth={8} fill="none" opacity={Math.sin(p * Math.PI) * on} />;
      })}
  </g>
);
/** the three services in a row on brass badges. have = which ones there are; off = the moment one goes */
export const Services: React.FC<{t: number; x: number; y: number; s?: number; a: number; step?: number; miss?: number; off?: number}> = ({t, x, y, s = 1, a, step = 0.12, miss = -1, off = 1e9}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2].map((i) => {
      const k = popIn(t, a + i * step),
        gone = i === miss && t >= off,
        q = gone ? pr(t, off, off + 0.3, back) : 0;
      return k <= 0 ? null : (
        <g key={i} transform={`translate(${(i - 1) * 196} ${0}) scale(${k}) rotate(${gone ? Math.sin((t - off) * 26) * 9 * cl(1 - (t - off) * 2) : 0})`}>
          <circle r={86} fill={gone ? '#ffd9d3' : '#ffffff'} stroke={gone ? '#e5484d' : '#e0a83c'} strokeWidth={11} />
          {i === 0 && <Tap t={t} x={-46} y={-8} s={0.62} flow={gone ? 0 : 0.8} fall={56} />}
          {i === 1 && <Win t={t} x={0} y={6} s={0.52} open={gone ? 0 : 1} />}
          {i === 2 && <Heater t={t} x={0} y={2} s={0.58} on={gone ? 0 : 1} />}
          {q > 0 && <path d="M-58 -58L58 58M58 -58L-58 58" stroke="#e5484d" strokeWidth={19 * q} strokeLinecap="round" />}
        </g>
      );
    })}
  </g>
);

/* ---- hotel reviews ---- */
const STAR = [...Array(10)].map((_, i) => `${Math.cos((i * Math.PI) / 5 - Math.PI / 2) * (i % 2 ? 0.48 : 1)},${Math.sin((i * Math.PI) / 5 - Math.PI / 2) * (i % 2 ? 0.48 : 1)}`).join(' ');
export const Stars5: React.FC<{t: number; a: number; x: number; y: number; n: number; s?: number; step?: number}> = ({t, a, x, y, n, s = 46, step = 0.1}) =>
  t < a ? null : (
    <g>
      {[0, 1, 2, 3, 4].map((i) => {
        const k = i < n ? popIn(t, a + i * step, 0.4) : 1;
        return (
          <g key={i} transform={`translate(${x + (i - 2) * s * 2.25} ${y})`}>
            <polygon points={STAR} transform={`scale(${s})`} fill="#ffffff" stroke="#8fa9c4" strokeWidth={0.12} strokeLinejoin="round" />
            {i < n && <polygon points={STAR} transform={`scale(${s * k * (1 + 0.05 * sn(t, 1.3, i / 5))}) rotate(${(1 - k) * -90})`} fill="#ffc928" stroke={NAVY} strokeWidth={0.12} strokeLinejoin="round" />}
          </g>
        );
      })}
    </g>
  );
/** the card he leaves behind */
export const Review: React.FC<{t: number; a: number; x: number; y: number; n: number; title: string; s?: number; r?: number}> = ({t, a, x, y, n, title, s = 1, r = -4}) => {
  const k = pr(t, a, a + 0.32, back);
  return t < a ? null : (
    <g transform={`translate(${x} ${y - (1 - k) * 260}) rotate(${r + (1 - k) * 24 + sn(t, 3.7) * 0.8}) scale(${s * mix(1.5, 1, k)})`} opacity={cl(k * 3)}>
      <rect x={-322} y={-140} width={660} height={296} rx={34} fill="#5f7fb0" opacity={0.25} />
      <rect x={-330} y={-150} width={660} height={296} rx={34} fill="#fffdf6" stroke={NAVY} strokeWidth={8} />
      <rect x={-330} y={-150} width={660} height={104} rx={34} fill="url(#fCoral)" stroke={NAVY} strokeWidth={8} />
      <Txt x={0} y={-76} s={60}>
        {title}
      </Txt>
      <Stars5 t={t} a={a + 0.25} x={0} y={50} n={n} s={50} />
    </g>
  );
};
/** a hotel sign on a little post, planted on a dish. shut = the moment it flips to CLOSED */
export const Sign: React.FC<{t: number; x: number; y: number; s?: number; a?: number; shut?: number; h?: number}> = ({t, x, y, s = 1, a = -1, shut = 1e9, h = 110}) => {
  const k = a < 0 ? 1 : popIn(t, a),
    f = pr(t, shut, shut + 0.32),
    closed = f > 0.5,
    sy = Math.abs(Math.cos(f * Math.PI));
  return k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * k}) rotate(${sn(t, 3.2, x * 0.01) * 1.6})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round">
      <path d={`M0 0V${-h}`} stroke="#c98d2b" strokeWidth={14} strokeLinecap="round" />
      <g transform={`translate(0 ${-h - 44}) scale(1 ${Math.max(0.03, sy)})`}>
        <rect x={-150} y={-46} width={300} height={92} rx={22} fill={closed ? 'url(#fCoral)' : '#ffffff'} />
        <text textAnchor="middle" y={19} fontFamily={fontFamily} fontWeight={800} fontSize={(54) * K} fill={closed ? '#fff' : NAVY} stroke="none">
          {closed ? 'CLOSED' : 'HOTEL'}
        </text>
      </g>
    </g>
  );
};

/* ---- food ---- */
export const Papad: React.FC<{x: number; y: number; w?: number; n?: number; seed?: number}> = ({x, y, w = 190, n = 1, seed = 0}) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    {[...Array(n)].map((_, i) => {
      const q = (rnd(i + seed) - 0.5) * 22;
      return (
        <g key={i} transform={`translate(${q} ${-i * 17}) rotate(${(rnd(i * 3 + seed) - 0.5) * 3})`}>
          <path d={`M${-w} 0Q${-w * 0.9} ${-w * 0.26} ${-w * 0.3} ${-w * 0.22}Q0 ${-w * 0.32} ${w * 0.4} ${-w * 0.23}Q${w * 0.95} ${-w * 0.24} ${w} 0Q${w * 0.8} ${w * 0.2} ${w * 0.2} ${w * 0.18}Q${-w * 0.3} ${w * 0.24} ${-w * 0.8} ${w * 0.15}Q${-w} ${w * 0.1} ${-w} 0Z`} fill="url(#fPapad)" stroke="#c27f24" strokeWidth={5} />
          {i === n - 1 &&
            [...Array(26)].map((_, k) => {
              const a = rnd(k * 3.1 + seed) * 6.28,
                m = Math.sqrt(rnd(k * 5.7 + seed)) * 0.84;
              return k % 3 ? (
                <ellipse key={k} cx={Math.cos(a) * m * w} cy={Math.sin(a) * m * w * 0.17 - 4} rx={9 + rnd(k) * 8} ry={5 + rnd(k) * 3} fill="#fff6d2" stroke="#e0a13c" strokeWidth={2.5} />
              ) : (
                <circle key={k} cx={Math.cos(a) * m * w} cy={Math.sin(a) * m * w * 0.17 - 4} r={3.6} fill="#5d3b1c" />
              );
            })}
        </g>
      );
    })}
  </g>
);
/** the pickle jar, standing on y. oil 0..1 = how thick the golden layer on top is; lid lifts by `lid` px */
export const Jar: React.FC<{t: number; x: number; y: number; s?: number; oil?: number; lid?: number; mood?: Mood | null; lx?: number; hat?: number; a?: number; shadow?: boolean}> = ({t, x, y, s = 1, oil = 1, lid = 0, mood = null, lx = 0, hat = 0, a = 0, shadow = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {shadow && <ellipse cx={8} cy={2} rx={132} ry={16} fill="#6d7fb5" opacity={0.3} />}
    <path d="M-104 -210Q-126 -196 -126 -166V-34Q-126 0 -92 0H92Q126 0 126 -34V-166Q126 -196 104 -210Z" fill="#f59a2e" stroke={NAVY} strokeWidth={7} />
    {[...Array(15)].map((_, i) => (
      <g key={i} transform={`translate(${-88 + (i % 5) * 44 + (rnd(i) - 0.5) * 14} ${-26 - Math.floor(i / 5) * 40}) rotate(${rnd(i * 5) * 180})`}>
        <rect x={-23} y={-17} width={46} height={34} rx={11} fill="url(#fMango)" stroke="#b9551a" strokeWidth={3.5} />
        <path d="M-17 -15H17" stroke="#5f9d3b" strokeWidth={7} />
      </g>
    ))}
    {[...Array(14)].map((_, i) => (
      <circle key={i} cx={(rnd(i * 7) - 0.5) * 210} cy={-14 - rnd(i * 3) * 120} r={4.5} fill="#5d3b1c" />
    ))}
    {oil > 0 && (
      <g>
        <path d={`M-122 ${-140 - 6}Q-60 ${-138 + sn(t, 2.2) * 4} 0 -146T122 -146V-176Q122 ${-176 - 24 * oil} 104 ${-178 - 26 * oil}H-104Q-122 ${-176 - 24 * oil} -122 -176Z`} fill="url(#fOil)" stroke="#d68712" strokeWidth={4} opacity={0.96} />
        <path d={`M-92 ${-184}H-20`} stroke="#fff6c4" strokeWidth={9} />
      </g>
    )}
    <path d="M-106 -150V-40" stroke="#fff" strokeWidth={13} opacity={0.75} />
    <path d="M-100 -210H100" stroke="#eaf7ff" strokeWidth={14} />
    {mood && (
      <g transform="translate(0 -84)">
        <path d={fluff(1, 3)} fill="none" />
        <rect x={-76} y={-46} width={152} height={98} rx={30} fill="#fff6dc" stroke={NAVY} strokeWidth={5} />
        <g transform="translate(0 2)">
          <Face t={t} r={82} mood={mood} lx={lx} skin="#fff6dc" ink={NAVY} seed={2.2} />
        </g>
      </g>
    )}
    <g transform={`translate(0 ${-lid}) rotate(${lid * 0.12})`}>
      <path d="M-116 -214H116L132 -178Q100 -168 88 -186Q66 -164 44 -186Q22 -164 0 -186Q-22 -164 -44 -186Q-66 -164 -88 -186Q-100 -168 -132 -178Z" fill="url(#fCoral)" stroke={NAVY} strokeWidth={6} />
      <path d="M-108 -214Q-100 -252 0 -252Q100 -252 108 -214Z" fill="url(#fCoral)" stroke={NAVY} strokeWidth={6} />
      <rect x={-112} y={-222} width={224} height={15} rx={7} fill="#ffe08a" stroke={NAVY} strokeWidth={4} />
      {[-60, 0, 60].map((q) => (
        <circle key={q} cx={q} cy={-234} r={6} fill="#ffe9a8" />
      ))}
      {hat > 0 && (
        <g transform={`translate(0 -250) scale(${hat})`} stroke={NAVY} strokeWidth={5}>
          <path d="M-40 0L0 -92L40 0Q0 14 -40 0Z" fill="#6fb9ee" />
          <circle cy={-94} r={13} fill="#ffe08a" />
        </g>
      )}
    </g>
  </g>
);
export const Milk: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round">
    <ellipse cy={2} rx={82} ry={11} fill="#6d9fc5" opacity={0.3} stroke="none" />
    <path d="M-44 -250H44V-196Q78 -170 78 -128V-22Q78 0 56 0H-56Q-78 0 -78 -22V-128Q-78 -170 -44 -196Z" fill="#f3fbff" />
    <path d="M-72 -140H72V-24Q72 -6 54 -6H-54Q-72 -6 -72 -24Z" fill="#ffffff" stroke="none" />
    <path d="M-73 -142Q-36 -152 0 -142T73 -142" fill="none" stroke="#b6d9ea" />
    <rect x={-52} y={-276} width={104} height={34} rx={11} fill="url(#fCoral)" />
    <path d="M-54 -116V-34" stroke="#cfe9f7" strokeWidth={12} strokeLinecap="round" />
    <path d="M14 -100q26 -26 34 8q-4 34 -34 44q-30 -10 -34 -44q8 -34 34 -8Z" fill="#7fc6ef" strokeWidth={4} transform="translate(0 10)" />
  </g>
);
export const Cake: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round">
    <path d="M-150 -12H150L128 8H-128Z" fill="url(#fBrass)" />
    <path d="M-118 -120V-14H118V-120Z" fill="#ffd9a0" />
    <path d="M-118 -72H118V-50H-118Z" fill="#ff8fa8" stroke="none" />
    <path d="M-124 -134Q-124 -164 -92 -164H92Q124 -164 124 -134V-104Q106 -76 88 -104Q66 -70 44 -104Q22 -66 0 -104Q-22 -72 -44 -104Q-66 -66 -88 -104Q-106 -76 -124 -104Z" fill="#fff" />
    {[-74, 0, 74].map((q) => (
      <g key={q}>
        <circle cx={q} cy={-176} r={20} fill="#ee4f5f" strokeWidth={5} />
        <circle cx={q - 6} cy={-182} r={5} fill="#fff" stroke="none" />
      </g>
    ))}
  </g>
);
/** the fridge, standing on y. open 0..1; light spills out */
export const FRIDGE = {w: 400, h: 800};
export const Fridge: React.FC<{t: number; x: number; y: number; s?: number; open: number; children?: any}> = ({t, x, y, s = 1, open, children}) => {
  const {w, h} = FRIDGE,
    c = Math.cos(open * 1.9),
    dw = w * c;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={8} strokeLinejoin="round">
      <rect x={-w / 2} y={-h} width={w} height={h} rx={44} fill="url(#fFridge)" />
      <rect x={-w / 2 + 24} y={-h + 26} width={w - 48} height={h - 60} rx={24} fill="#f4fdff" strokeWidth={5} />
      <rect x={-w / 2 + 32} y={-h + 32} width={w - 64} height={26} rx={13} fill="#ffffff" stroke="#bfe6f5" strokeWidth={3} />
      {[0.38, 0.68].map((q) => (
        <rect key={q} x={-w / 2 + 26} y={-h * (1 - q)} width={w - 52} height={14} rx={4} fill="#bfe8f8" stroke="#7fbfdc" strokeWidth={3} />
      ))}
      {/* no outline is handed down: a fresh sandwich must not look spotty in here */}
      <g stroke="none">{children}</g>
      {open > 0.05 && (
        <g stroke="none">
          <Glow x={0} y={-h * 0.6} r={420} c="#dff8ff" o={0.45 * open} />
        </g>
      )}
      <g transform={`translate(${w / 2} 0)`}>
        <path d={`M0 ${-h}L${-dw} ${-h - 34 * Math.sin(open * 1.9)}V${30 * Math.sin(open * 1.9)}L0 0Z`} fill={c > 0 ? 'url(#fFridge)' : '#e9f9ff'} />
        {c > 0 && <path d={`M${-dw * 0.84} ${-h * 0.62}V${-h * 0.36}`} stroke="#eab84a" strokeWidth={18} strokeLinecap="round" />}
        {c > 0.3 && <path d={`M${-dw * 0.2} ${-h * 0.94}V${-h * 0.12}`} stroke="#ffffff" strokeWidth={14 * c} opacity={0.6} strokeLinecap="round" />}
      </g>
    </g>
  );
};
/** the inside of the shelf height, for putting things on a fridge shelf (k = 0, 1 or 2 from the top) */
export const shelfY = (k: number) => [-FRIDGE.h * 0.62, -FRIDGE.h * 0.32, -36][k];
export const Idli: React.FC<{t: number; x: number; y: number; puff: number; s?: number; face?: boolean}> = ({t, x, y, puff, s = 1, face}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d={`M-96 0Q-100 ${-20 - 66 * puff} 0 ${-24 - 78 * puff}Q100 ${-20 - 66 * puff} 96 0Q60 18 0 18Q-60 18 -96 0Z`} fill="url(#fCloth)" stroke={NAVY} strokeWidth={6} />
    <path d={`M-62 ${-14 - 40 * puff}Q-40 ${-22 - 60 * puff} -10 ${-24 - 62 * puff}`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={cl(puff * 2 - 1)} />
    {[...Array(8)].map((_, i) => (
      <circle key={i} cx={(rnd(i * 3) - 0.5) * 130} cy={-4 - rnd(i * 5) * 50 * puff} r={3 + rnd(i) * 2.5} fill="#cfd3ea" />
    ))}
    {face && puff > 0.6 && (
      <g transform={`translate(0 ${-34 * puff})`}>
        <Face t={t} r={64} mood="happy2" skin="#fbfaff" ink={NAVY} seed={x * 0.01} />
      </g>
    )}
  </g>
);
export const Steam: React.FC<{t: number; x: number; y: number; n?: number; w?: number; o?: number}> = ({t, x, y, n = 5, w = 200, o = 0.8}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const p = (t * 0.45 + i / n) % 1;
      return <path key={i} d={`M${x + (i / Math.max(1, n - 1) - 0.5) * w + sn(t, 3, i * 0.3) * 8} ${y - p * 130}q20 -22 0 -44t0 -44`} stroke="#fff" strokeWidth={14} strokeLinecap="round" fill="none" opacity={Math.sin(p * Math.PI) * o} />;
    })}
  </g>
);
/** a brass bowl or a covered dish */
export const Dish: React.FC<{x: number; y: number; s?: number; k: number; lift?: number}> = ({x, y, s = 1, k, lift = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
    <ellipse cy={4} rx={104} ry={12} fill="#8c8fc0" opacity={0.25} stroke="none" />
    {k === 0 && [...Array(7)].map((_, i) => <circle key={i} cx={-54 + i * 18} cy={-62 - (3 - Math.abs(i - 3)) * 9} r={21} fill={['#ffb02e', '#ffd05a'][i % 2]} strokeWidth={4} />)}
    {k === 1 && <path d="M-80 -56Q-60 -106 0 -106Q60 -106 80 -56Z" fill="#fff7dc" />}
    {k === 1 && [...Array(8)].map((_, i) => <circle key={i} cx={-48 + i * 14} cy={-74 - (i % 3) * 8} r={6} fill={['#5fb574', '#f2705c'][i % 2]} stroke="none" />)}
    {k === 2 && <path d="M-80 -56Q0 -82 80 -56Z" fill="#f2705c" />}
    <path d="M-92 -58H92Q88 0 40 0H-40Q-88 0 -92 -58Z" fill="url(#fBrass)" />
    <path d="M-70 -44Q-64 -18 -44 -12" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />
    {k === 3 && (
      <g transform={`translate(0 ${-lift}) rotate(${lift * 0.1})`}>
        <path d="M-94 -58Q-88 -142 0 -142Q88 -142 94 -58Z" fill="url(#fBrass)" />
        <circle cy={-150} r={12} fill="url(#fCoral)" />
        <path d="M-62 -76Q-54 -114 -20 -122" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" />
      </g>
    )}
  </g>
);
/** the long feast table: a white cloth with a gold edge. y = the table top */
export const Table: React.FC<{x0: number; x1: number; y: number; h?: number}> = ({x0, x1, y, h = 300}) => {
  const n = Math.round((x1 - x0) / 130),
    w = (x1 - x0) / n;
  return (
    <g strokeLinejoin="round">
      <ellipse cx={(x0 + x1) / 2} cy={y + h} rx={(x1 - x0) / 2} ry={24} fill="#6d7fb5" opacity={0.25} />
      <path d={`M${x0 + 20} ${y + 26}V${y + h}H${x1 - 20}V${y + 26}Z`} fill="#eceaf8" stroke={NAVY} strokeWidth={5} />
      <path d={`M${x0} ${y}` + [...Array(n)].map((_, i) => `M${x0 + i * w} ${y + 24}V${y + 104}Q${x0 + (i + 0.5) * w} ${y + 172} ${x0 + (i + 1) * w} ${y + 104}V${y + 24}Z`).join('')} fill="url(#fCloth)" stroke={NAVY} strokeWidth={4} />
      <path d={[...Array(n)].map((_, i) => `M${x0 + i * w + 6} ${y + 100}Q${x0 + (i + 0.5) * w} ${y + 158} ${x0 + (i + 1) * w - 6} ${y + 100}`).join('')} fill="none" stroke="#f0bc42" strokeWidth={9} />
      <rect x={x0 - 24} y={y - 14} width={x1 - x0 + 48} height={46} rx={20} fill="#ffffff" stroke={NAVY} strokeWidth={6} />
    </g>
  );
};
/** the sofa where it all began: the seat is at y, the floor at y + 190 */
export const Sofa: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round">
    <ellipse cy={192} rx={620} ry={26} fill="#7d7fb5" opacity={0.28} stroke="none" />
    {[-500, 500].map((q) => (
      <path key={q} d={`M${q - 22} 120H${q + 22}L${q + 10} 190H${q - 10}Z`} fill="url(#fBrass)" />
    ))}
    <path d="M-540 40V-210Q-540 -300 -430 -290Q-230 -350 0 -350Q230 -350 430 -290Q540 -300 540 -210V40Z" fill="#57b9d6" />
    <path d="M-470 20V-190Q-460 -236 -400 -236Q-220 -290 0 -290Q220 -290 400 -236Q460 -236 470 -190V20Z" fill="#7fd2e8" strokeWidth={4} />
    {[...Array(9)].map((_, i) => (
      <circle key={i} cx={-360 + i * 90} cy={-170 + Math.abs(i - 4) * 6} r={9} fill="#ffe08a" strokeWidth={3} />
    ))}
    <rect x={-520} y={-20} width={1040} height={76} rx={34} fill="#8fdcef" />
    <rect x={-540} y={50} width={1080} height={82} rx={22} fill="#48a9c9" />
    <path d="M-520 96H520" stroke="#f0bc42" strokeWidth={9} />
    {[-1, 1].map((d) => (
      <path key={d} d={`M${d * 480} 130V-60Q${d * 480} -120 ${d * 545} -120Q${d * 612} -120 ${d * 612} -56V104Q${d * 612} 130 ${d * 586} 130Z`} fill="#57b9d6" />
    ))}
  </g>
);
export const Cushion: React.FC<{x: number; y: number; s?: number; a?: number; c?: string; sq?: number}> = ({x, y, s = 1, a = 0, c = 'url(#fCoral)', sq = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (1 + sq * 0.4)} ${s * (1 - sq)})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round">
    <path d="M-146 -260Q0 -232 146 -260Q166 -264 162 -240Q136 -130 162 -20Q166 4 146 0Q0 -26 -146 0Q-166 4 -162 -20Q-136 -130 -162 -240Q-166 -264 -146 -260Z" fill={c} />
    <path d="M0 -206L62 -130L0 -54L-62 -130Z" fill="none" stroke="#ffe08a" strokeWidth={9} />
    <circle cy={-130} r={17} fill="#ffe08a" strokeWidth={4} />
    {[[-156, -254], [156, -254], [-156, -6], [156, -6]].map(([q, w], i) => (
      <circle key={i} cx={q} cy={w} r={13} fill="#ffe08a" strokeWidth={4} />
    ))}
  </g>
);
export const Bin: React.FC<{x: number; y: number; s?: number; open?: number; shake?: number}> = ({x, y, s = 1, open = 0, shake = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${shake}) scale(${s})`} stroke={NAVY} strokeWidth={7} strokeLinejoin="round">
    <ellipse cy={2} rx={128} ry={15} fill="#6d7fb5" opacity={0.3} stroke="none" />
    {open > 0.1 && <ellipse cy={-268} rx={104} ry={20} fill="#5b7f99" />}
    <path d="M-108 -268L-90 -14Q-88 0 -74 0H74Q88 0 90 -14L108 -268Q0 -240 -108 -268Z" fill="url(#fSteel)" />
    <path d="M-58 -230L-50 -34" stroke="#fff" strokeWidth={15} strokeLinecap="round" />
    <path d="M-30 -140L0 -176L30 -140M0 -172V-96" stroke="#5fb574" strokeWidth={13} fill="none" strokeLinecap="round" transform="rotate(180 0 -138)" />
    <g transform={`translate(108 -268) rotate(${open * 78})`}>
      <path d="M-222 0Q-214 -52 -108 -52Q-2 -52 6 0Z" fill="url(#fCoral)" />
      <rect x={-130} y={-70} width={44} height={20} rx={9} fill="url(#fBrass)" />
    </g>
  </g>
);
/** the round picture in a microscope, held by a brass ring */
export const Scope: React.FC<{id: string; x: number; y: number; r: number; children: any; bg?: string}> = ({id, x, y, r, children, bg = '#dff6ff'}) =>
  r <= 1 ? null : (
    <g transform={`translate(${x} ${y})`}>
      <clipPath id={id}>
        <circle r={r} />
      </clipPath>
      <circle cx={8} cy={12} r={r + 26} fill="#5f7fb0" opacity={0.25} />
      <circle r={r + 24} fill="url(#fBrass)" stroke={NAVY} strokeWidth={7} />
      <circle r={r} fill={bg} />
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle r={r} fill="none" stroke={NAVY} strokeWidth={6} />
      <path d={`M${-r * 0.78} ${-r * 0.34}A${r * 0.86} ${r * 0.86} 0 0 1 ${-r * 0.24} ${-r * 0.8}`} stroke="#fff" strokeWidth={r * 0.06} fill="none" strokeLinecap="round" opacity={0.85} />
    </g>
  );
export const Microscope: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={8} strokeLinejoin="round">
    <ellipse cy={4} rx={190} ry={18} fill="#6d7fb5" opacity={0.3} stroke="none" />
    <path d="M-150 0Q-150 -44 -100 -46H120Q160 -44 160 0Z" fill="url(#fBrass)" />
    <path d="M70 -46Q190 -200 60 -350L22 -318Q112 -200 20 -46Z" fill="url(#fSteel)" />
    <rect x={-130} y={-140} width={190} height={24} rx={10} fill={NAVY} />
    <g transform="translate(-10 -300) rotate(-24)">
      <rect x={-34} y={-130} width={68} height={210} rx={14} fill="url(#fSteel)" />
      <rect x={-24} y={76} width={48} height={52} rx={8} fill="url(#fBrass)" />
      <rect x={-46} y={-172} width={92} height={48} rx={14} fill="url(#fCoral)" />
    </g>
    <circle cx={84} cy={-196} r={30} fill="url(#fBrass)" />
  </g>
);
/** a page-a-day calendar: n = the number on it (it flips when the number changes) */
export const Calendar: React.FC<{x: number; y: number; s?: number; n: number; word: string; k?: number; flip?: number}> = ({x, y, s = 1, n, word, k = 1, flip = 0}) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * k})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round">
      <rect x={-100} y={-104} width={216} height={226} rx={24} fill="#5f7fb0" opacity={0.25} stroke="none" />
      <rect x={-108} y={-114} width={216} height={226} rx={24} fill="#fffdf6" />
      <path d="M-108 -58V-90Q-108 -114 -84 -114H84Q108 -114 108 -90V-58Z" fill="url(#fCoral)" />
      {[-56, 56].map((q) => (
        <rect key={q} x={q - 8} y={-132} width={16} height={38} rx={8} fill="url(#fBrass)" strokeWidth={4} />
      ))}
      <text textAnchor="middle" y={44} fontFamily={fontFamily} fontWeight={800} fontSize={(98) * K} fill={NAVY} stroke="none">
        {n}
      </text>
      <text textAnchor="middle" y={92} fontFamily={fontFamily} fontWeight={800} fontSize={(38) * K} fill="#d6503f" stroke="none">
        {word}
      </text>
      {flip > 0 && flip < 1 && <path d={`M-108 -56H108L${108 - 20 * flip} ${mix(110, -190, flip)}H${-108 + 20 * flip}Z`} fill="#f3eee0" strokeWidth={4} />}
    </g>
  );
/** a friendly Sun with a face */
export const Sol: React.FC<{t: number; x: number; y: number; r: number; mood?: Mood; lx?: number; ly?: number}> = ({t, x, y, r, mood = 'happy2', lx = 0, ly = 0}) => (
  <g>
    <Glow x={x} y={y} r={r * 3.2} c="#fff0a0" o={0.9} />
    <g transform={`translate(${x} ${y})`}>
      <g transform={`rotate(${t * 9})`}>
        {[...Array(12)].map((_, i) => (
          <path key={i} d={`M${-r * 0.17} ${-r * 1.14}L0 ${-r * (1.5 + 0.07 * sn(t, 1, i / 3))}L${r * 0.17} ${-r * 1.14}Z`} fill="#ffc22e" stroke="#ea9a1a" strokeWidth={r * 0.04} strokeLinejoin="round" transform={`rotate(${i * 30})`} />
        ))}
      </g>
      <circle r={r} fill="url(#fSun)" stroke="#e8951a" strokeWidth={r * 0.06} />
      <Face t={t} r={r} mood={mood} lx={lx} ly={ly} skin="#ffdf74" ink="#6b3a10" seed={3} />
    </g>
  </g>
);
/** a drop of water with a face */
export const Bead: React.FC<{t: number; x: number; y: number; r: number; o?: number; seed?: number}> = ({t, x, y, r, o = 1, seed = 0}) =>
  r <= 0.5 || o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${r / 30})`} opacity={cl(o)}>
      <path d="M0 -44Q30 -6 27 12Q22 34 0 34Q-22 34 -27 12Q-30 -6 0 -44Z" fill="#74cff7" stroke="#2477ad" strokeWidth={4} strokeLinejoin="round" />
      <path d="M-14 -4Q-18 12 -10 20" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />
      {[-8, 8].map((d) => (
        <circle key={d} cx={d} cy={6 + sn(t, 2, rnd(seed)) * 1} r={3.4} fill={NAVY} />
      ))}
      <path d="M-5 15Q0 20 5 15" stroke={NAVY} strokeWidth={3} fill="none" strokeLinecap="round" />
    </g>
  );
/** a tall thermometer; p 0 (cold) .. 1 (warm) */
export const Thermo: React.FC<{x: number; y: number; s?: number; p: number; k?: number}> = ({x, y, s = 1, p, k = 1}) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * k})`} stroke={NAVY} strokeWidth={7}>
      <path d="M-34 -190Q-34 -226 0 -226Q34 -226 34 -190V32Q62 52 62 88Q62 146 0 146Q-62 146 -62 88Q-62 52 -34 32Z" fill="#fff" />
      <path d={`M0 88V${mix(30, -170, p)}`} stroke={mixc('#3b9be0', '#f2583e', p)} strokeWidth={30} strokeLinecap="round" />
      <circle cy={90} r={40} fill={mixc('#3b9be0', '#f2583e', p)} stroke="none" />
      <circle cx={-14} cy={78} r={10} fill="#fff" stroke="none" opacity={0.8} />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M34 ${-160 + i * 42}H52`} strokeWidth={5} />
      ))}
    </g>
  );
/** drifting frost for the inside of the fridge */
export const Frost: React.FC<{t: number; n?: number; o?: number}> = ({t, n = 34, o = 0.9}) => (
  <g stroke="#ffffff" strokeWidth={4} strokeLinecap="round" opacity={o}>
    {[...Array(n)].map((_, i) => {
      const k = 0.5 + rnd(i * 3),
        y = (rnd(i * 7) * 1140 + t * 46 * k) % 1140,
        r = 7 + 9 * rnd(i * 5);
      return (
        <g key={i} transform={`translate(${rnd(i) * 1960 - 20 + sn(t, 4 + k, i) * 26} ${y - 30}) rotate(${t * 30 * (rnd(i) - 0.5) + i * 20})`}>
          <path d={`M${-r} 0H${r}M${-r / 2} ${-r * 0.86}L${r / 2} ${r * 0.86}M${r / 2} ${-r * 0.86}L${-r / 2} ${r * 0.86}`} />
        </g>
      );
    })}
  </g>
);
export const Air: React.FC<{t: number; n?: number; o?: number}> = ({t, n = 30, o = 0.6}) => <Motes t={t} n={n} c="#ffffff" o={o} r={4.5} />;
export {Eye, ei, eo, eio};
