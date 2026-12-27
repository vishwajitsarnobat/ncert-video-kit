// The cast and props. Dev, Esha and the ice cream seller are painted; Chakri, the crab, the water and every object are drawn
// here, so they can act. Everything is a function of t.
import React from 'react';
import {PaintedFace, type Head} from './faces';
import {Pic, back, blink, cl, ei, eio, eo, hOf, mix, pr, rnd, sc, sn, type Mood, type P, type View} from '@kit';
import {CREAM, INK, Txt} from './text';
import {armPath, lidPath, shine, spine} from './lid';

export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
/** a wobble that starts at `a` and dies down */
export const ring = (t: number, a: number, f = 5, k = 3) => (t < a ? 0 : Math.sin((t - a) * f * Math.PI * 2) * Math.exp(-(t - a) * k));
const SEA = '#2b86ab';

/* ==== the painted people. HEADS measured on the cut-outs at full size (see Head in faces.tsx) ==== */
const SKIN = '#d28a5e';
export const HEADS: Record<string, Head> = {
  vikrameasy: {x: 462, y: 158, r: 84, nose: 42, lips: 78, turn: -28, skin: SKIN, build: 'man'},
  vikramshock: {x: 446, y: 158, r: 84, nose: 43, lips: 88, skin: SKIN, build: 'man'},
  vikrampuzzled: {x: 337, y: 164, r: 84, nose: 43, lips: 84, tilt: -11, skin: SKIN, build: 'man'},
  vikramlaugh: {x: 279, y: 157, r: 84, nose: 43, lips: 83, skin: SKIN, build: 'man'},
  eshalook: {x: 352, y: 196, r: 92, nose: 40, lips: 66, turn: -28, skin: SKIN, build: 'child'},
  eshapoint: {x: 282, y: 192, r: 90, nose: 40, lips: 64, turn: 28, tilt: -5, skin: SKIN, build: 'child'},
  eshaask: {x: 396, y: 194, r: 90, nose: 40, lips: 68, skin: SKIN, build: 'child'},
  eshatwo: {x: 300, y: 194, r: 90, nose: 40, lips: 68, skin: SKIN, build: 'child'},
  eshalaugh: {x: 182, y: 188, r: 88, nose: 38, lips: 62, turn: 14, tilt: -11, skin: SKIN, build: 'child'},
  seller: {x: 382, y: 166, r: 90, nose: 42, lips: 72, turn: -34, tilt: -4, skin: '#e8a273', build: 'woman'},
};
export const HAND = {vikrameasy: [58, 508], eshalook: [56, 425], eshapoint: [56, 676], finger: [676, 40], seller: [130, 615]} as const;
const ESHA = 0.87; // the sheet drew her a little tall for twelve
const SIZE = (id: string) => (id.startsWith('esha') ? ESHA : 1);
const RULER = 1340;
const skew = (lean: number) => Math.tan((lean * Math.PI) / 180);
export type Who = keyof typeof HEADS;
type KidP = {t: number; id: string; x: number; y: number; gh: number; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; a?: number; lean?: number; dip?: number; seed?: number; cap?: number; shade?: boolean; children?: any};
/** x,y = between the feet; gh = how tall Dev would stand there. Nobody travels: they act with lean (degrees, the feet stay on the floor) and dip (the knees give). cap = 0 visor in front .. 1 turned to the back */
export const Kid: React.FC<KidP> = ({t, id, x, y, gh, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0, a = 0, lean = 0, dip = 0, seed = 0.5, cap, shade = true, children}) => {
  const W = 1 / sc(id, 1), H = hOf(id, W), k = (gh / RULER) * SIZE(id), h = HEADS[id];
  return (
    <g>
      {shade && <ellipse cx={x} cy={y - gh * 0.012} rx={gh * 0.21} ry={gh * 0.03} fill="#5a5a86" opacity={0.3} />}
      <g transform={`translate(${x} ${y}) rotate(${a}) skewX(${-lean}) scale(${k * (1 + dip * 0.3)} ${k * (1 - dip) * (1 + sn(t, 2.8, seed) * 0.003)}) translate(${-W / 2} ${-H})`}>
        <Pic id={id} x={0} y={0} w={W} />
        <PaintedFace t={t} head={h} mood={mood} was={was} p={pr(t, since, since + 0.2, eio)} lx={lx} ly={ly} seed={seed} />
        {cap !== undefined && (
          <g transform={`translate(${h.x + (h.turn ? 0 : 1) + (h.tilt ? 16 : 0) + (h.turn ? -14 : 0)} ${h.y - 86}) rotate(${h.tilt || 0})`}>
            <Cap turn={cap} s={1.12} side={h.turn ? -0.3 : 0} />
          </g>
        )}
        {children}
      </g>
    </g>
  );
};
/** where a pixel of a person's picture lands: puts something exactly in a hand */
export const at = (id: string, x: number, y: number, gh: number, p: readonly [number, number], lean = 0, dip = 0): P => {
  const W = 1 / sc(id, 1), k = (gh / RULER) * SIZE(id), up = (hOf(id, W) - p[1]) * k * (1 - dip);
  return [x + (p[0] - W / 2) * k * (1 + dip * 0.3) + up * skew(lean), y - up];
};

/* ==== colours ==== */
const Rad: React.FC<{id: string; c: string[]}> = ({id, c}) => (
  <radialGradient id={id} cx=".36" cy=".26" r=".9">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</radialGradient>
);
const Ver: React.FC<{id: string; c: string[]; h?: boolean}> = ({id, c, h}) => (
  <linearGradient id={id} x1="0" x2={h ? 1 : 0} y1="0" y2={h ? 0 : 1}>{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</linearGradient>
);
export const Paint: React.FC = () => (
  <defs>
    <Rad id="cFur" c={['#b9794a', '#94592f', '#6f3f20']} />
    <Rad id="cCream" c={['#fff3dc', '#ffe2ba', '#f0bf8a']} />
    <Rad id="cYel" c={['#fff3a6', '#ffd23f', '#f2a81d']} />
    <Rad id="cBlue" c={['#8fd8ff', '#3f9fe0', '#2673bd']} />
    <Rad id="cCrab" c={['#ff9d82', '#f0603f', '#c63f2a']} />
    <Rad id="cJelly" c={['#ffd98a', '#ff9a2e', '#ee6a12']} />
    <Rad id="cDuck" c={['#fff6a8', '#ffd530', '#f0a516']} />
    <Ver id="cJet" h c={['#8fdcf2', '#e9fcff', '#c4f1fb', '#5fc3e4']} />
    <Ver id="cSteel" c={['#ffffff', '#d3e2ec', '#93aebf']} />
    <Ver id="cGold" c={['#ffe37a', '#fdbf2d', '#dd8e14']} />
    <Ver id="cCoral" c={['#ff9f8a', '#f2705c', '#cf4c3c']} />
    <Ver id="cWood" c={['#e2ab6a', '#b87a3e', '#94592a']} />
    <Ver id="cDeep" c={['#0f6d98', '#1f93bf', '#58c3df']} />
    <Ver id="cWhite" c={['#ffffff', '#f4f7ff', '#cfdcee']} />
  </defs>
);

/* ==== places ==== */
const pin = (v: View) => {
  const z = Math.max(1.02, v.z);
  return {z, cx: 960 + cl(v.cx - 960, -(1050 - 960 / z), 1050 - 960 / z), cy: 540 + cl(v.cy - 540, -(588 - 540 / z), 588 - 540 / z)};
};
/** a painted place with the action pinned to it, so feet and floors never slide apart. blur = its soft copy, for close-ups */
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
/** where a point of a <Set> is on the screen */
export const spot = (v: View, x: number, y: number): P => { const f = pin(v); return [960 + (x - f.cx) * f.z, 540 + (y - f.cy) * f.z]; };

/* ==== Chakri ==== a pose: head place and tilt, then every limb as [joint x, joint y, end x, end y]; 0,0 is where he sits */
type L4 = [number, number, number, number];
export type Pose = {rot: number; hx: number; hy: number; ht: number; al: L4; ar: L4; ll: L4; lr: L4};
export const POSE = {
  stand: {rot: 0, hx: 0, hy: -240, ht: 0, al: [-150, -110, -104, -40], ar: [150, -110, 104, -40], ll: [-52, 40, -50, 98], lr: [52, 40, 50, 98]},
  proud: {rot: 0, hx: 0, hy: -246, ht: 0, al: [-178, -96, -74, -46], ar: [178, -96, 74, -46], ll: [-58, 40, -60, 98], lr: [58, 40, 60, 98]},
  sit: {rot: 0, hx: 0, hy: -240, ht: 0, al: [-150, -90, -98, -14], ar: [150, -90, 98, -14], ll: [-170, -20, 34, 20], lr: [170, -20, -34, 20]},
  lie: {rot: -52, hx: 6, hy: -226, ht: 34, al: [-150, -230, -78, -262], ar: [150, -230, 80, -266], ll: [50, 40, 132, 72], lr: [150, 10, 96, 138]},
  star: {rot: 0, hx: 0, hy: -240, ht: 0, al: [-130, -170, -190, -190], ar: [130, -170, 190, -190], ll: [-80, 20, -110, 84], lr: [80, 20, 110, 84]},
  reach: {rot: 6, hx: 6, hy: -238, ht: -4, al: [-150, -110, -104, -40], ar: [140, -120, 210, -110], ll: [-52, 40, -50, 98], lr: [52, 40, 50, 98]},
} satisfies Record<string, Pose>;
const mixL = (a: L4, b: L4, p: number) => a.map((v, i) => mix(v, b[i], p)) as L4;
export const pose = (a: Pose, b: Pose, p: number): Pose => ({rot: mix(a.rot, b.rot, p), hx: mix(a.hx, b.hx, p), hy: mix(a.hy, b.hy, p), ht: mix(a.ht, b.ht, p), al: mixL(a.al, b.al, p), ar: mixL(a.ar, b.ar, p), ll: mixL(a.ll, b.ll, p), lr: mixL(a.lr, b.lr, p)});

const FUR = '#94592f', FURL = '#b0703f', OUT = '#3b2113', CR = '#ffdfb4';
export const Tube: React.FC<{d: string; w: number; c?: string; hi?: string; o?: string}> = ({d, w, c = FUR, hi = FURL, o = OUT}) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={o} strokeWidth={w + 11} /><path d={d} stroke={c} strokeWidth={w} /><path d={d} stroke={hi} strokeWidth={w * 0.34} transform={`translate(${-w * 0.16} ${-w * 0.14})`} opacity={0.8} />
  </g>
);
export type HandK = 'mitt' | 'open' | 'point' | 'thumb' | 'grab';
/** a cream hand at 0,0; the arm comes from below (0,+) */
export const Hand: React.FC<{k?: HandK; f?: number}> = ({k = 'mitt', f = 1}) => {
  const F: [number, number, number][] = k === 'open' ? [[-34, 20, -28], [-13, 32, -8], [10, 32, 8], [30, 24, 26]] : k === 'point' ? [[2, 44, 0]] : [];
  const th = k === 'thumb' ? <g><path d="M-6 -6L-6 -42" stroke={OUT} strokeWidth={27} strokeLinecap="round" /><path d="M-6 -6L-6 -42" stroke={CR} strokeWidth={17} strokeLinecap="round" /></g> : null;
  return (
    <g transform={`scale(${f} 1)`} strokeLinejoin="round">
      {F.map(([x, l, a], i) => <g key={i} transform={`translate(${x * 0.6} -8) rotate(${a})`}><path d={`M0 0V${-l}`} stroke={OUT} strokeWidth={23} strokeLinecap="round" /></g>)}
      {th}
      <path d="M-26 8C-30 -18 -16 -26 0 -26C18 -26 30 -14 27 8C25 24 12 28 0 28C-14 28 -24 22 -26 8Z" fill={CR} stroke={OUT} strokeWidth={5.5} />
      {F.map(([x, l, a], i) => <g key={i} transform={`translate(${x * 0.6} -8) rotate(${a})`}><path d={`M0 4V${-l}`} stroke={CR} strokeWidth={13.5} strokeLinecap="round" /></g>)}
      {k === 'thumb' ? <path d="M-6 -4V-42" stroke={CR} strokeWidth={16} strokeLinecap="round" /> : <path d="M20 10Q34 0 28 -14" fill="none" stroke={OUT} strokeWidth={5} strokeLinecap="round" />}
      {(k === 'grab' || k === 'thumb') && <path d="M-14 -10V6M-1 -12V7M12 -10V5" stroke="#b97d4c" strokeWidth={4.5} strokeLinecap="round" />}
    </g>
  );
};
export type MM = 'calm' | 'happy' | 'proud' | 'shock' | 'whistle' | 'grin' | 'sly' | 'innocent' | 'bliss' | 'blank' | 'worry' | 'laugh';
const M: Record<MM, {o: number; p: number; bi: number; bo: number; m: string}> = {
  calm: {o: 0.85, p: 1.1, bi: 8, bo: 3, m: 'smile'}, happy: {o: 1, p: 1.1, bi: 4, bo: 4, m: 'laugh'}, proud: {o: 0.55, p: 1, bi: 6, bo: 9, m: 'smirk'},
  shock: {o: 1.32, p: 0.5, bi: 20, bo: 14, m: 'o'}, whistle: {o: 1, p: 1, bi: 10, bo: 10, m: 'w'}, grin: {o: 0.95, p: 1, bi: 2, bo: 8, m: 'grin'}, sly: {o: 0.6, p: 1, bi: -7, bo: 7, m: 'smirk'},
  innocent: {o: 1.12, p: 1.4, bi: 14, bo: 3, m: 'smile'}, bliss: {o: 0, p: 1, bi: 6, bo: 6, m: 'smile'}, blank: {o: 1.15, p: 0.45, bi: 2, bo: 2, m: 'flat'}, worry: {o: 1.1, p: 0.8, bi: 16, bo: -6, m: 'wob'}, laugh: {o: 0, p: 1, bi: 10, bo: 9, m: 'laugh'},
};
const mouth = (m: string) => {
  switch (m) {
    case 'smile': return <path d="M-34 0Q0 28 34 0" fill="none" strokeWidth={6} />;
    case 'smirk': return <path d="M-30 6Q2 24 38 -6M38 -6q8 -3 7 -10" fill="none" strokeWidth={6} />;
    case 'laugh': return <g><path d="M-38 -4Q0 8 38 -4Q32 46 0 46Q-32 46 -38 -4Z" fill="#6d1f24" strokeWidth={5.5} /><path d="M-20 34Q0 20 20 34Q10 43 0 43Q-10 43 -20 34Z" fill="#ef7f78" stroke="none" /></g>;
    case 'grin': return <g><path d="M-44 -6Q0 10 44 -6Q40 34 0 34Q-40 34 -44 -6Z" fill="#fffdf4" strokeWidth={5.5} /><path d="M-41 12Q0 26 41 12M-22 0V29M0 3V33M22 0V29" fill="none" strokeWidth={3} opacity={0.55} /></g>;
    case 'o': return <ellipse cy={14} rx={17} ry={23} fill="#6d1f24" strokeWidth={5.5} />;
    case 'w': return <g><ellipse cy={10} rx={11} ry={11} fill="#6d1f24" strokeWidth={7} /><path d="M-20 0q-6 10 0 20M20 0q6 10 0 20" fill="none" strokeWidth={4} opacity={0.6} /></g>;
    case 'wob': return <path d="M-30 14q8 -16 16 -4t16 -2t14 -2t14 8" fill="none" strokeWidth={6} />;
    default: return <path d="M-22 10H22" fill="none" strokeWidth={6} />;
  }
};
type ChakP = {t: number; x: number; y: number; s?: number; p?: Pose; mood?: MM; lx?: number; ly?: number; a?: number; sx?: number; sy?: number; hl?: HandK; hr?: HandK; hla?: number; hra?: number; wag?: number; cap?: boolean | number; lag?: number; seed?: number; cross?: boolean; only?: 'head'; wet?: number; armsBack?: boolean};
export const Chakri: React.FC<ChakP> = ({t, x, y, s = 1, p = POSE.stand, mood = 'calm', lx = 0, ly = 0, a = 0, sx = 1, sy = 1, hl = 'mitt', hr = 'mitt', hla, hra, wag = 1, cap, lag = 0, seed = 0, cross, only, armsBack}) => {
  const m = M[mood], shut = blink(t, seed), open = m.o * (1 - shut), br = sn(t, 2.6) * 2.4;
  const arm = (q: L4, side: number, k: HandK, h?: number) => {
    const sh: P = [side * 58, -138 + br * 0.5], ang = h ?? (Math.atan2(q[3] - q[1], q[2] - q[0]) * 180) / Math.PI + 90;
    return <g><Tube d={`M${sh[0]} ${sh[1]}Q${q[0]} ${q[1]} ${q[2]} ${q[3]}`} w={29} /><g transform={`translate(${q[2]} ${q[3]}) rotate(${ang})`}><Hand k={k} f={-side} /></g></g>;
  };
  const leg = (q: L4, side: number) => {
    const an = (Math.atan2(q[3] - q[1], q[2] - q[0]) * 180) / Math.PI - 90;
    return <g><Tube d={`M${side * 38} -18Q${q[0]} ${q[1]} ${q[2]} ${q[3]}`} w={33} /><g transform={`translate(${q[2]} ${q[3]}) rotate(${an * 0.6}) scale(${side} 1)`}><path d="M-22 6C-24 -14 0 -20 18 -14C44 -8 52 10 44 18C34 24 -14 24 -22 6Z" fill={CR} stroke={OUT} strokeWidth={5.5} /><path d="M30 -2q8 4 8 12M18 -4q6 5 6 14" stroke="#b97d4c" strokeWidth={4} fill="none" strokeLinecap="round" /></g></g>;
  };
  const w1 = sn(t, 1.7) * 16 * wag, w2 = sn(t, 1.7, 0.2) * 22 * wag;
  const eye = (d: number) => {
    const ex = d * 35 + lx * 9, ey = -14 + ly * 6, ry = 31 * open, px = ex + lx * 11, py = ey + ly * 12;
    return (
      <g key={d}>
        {open > 0.12 ? (
          <g>
            <ellipse cx={ex} cy={ey} rx={25 * (1 + Math.max(0, open - 1) * 0.5)} ry={ry} fill="#fff" stroke={OUT} strokeWidth={5} />
            <g><circle cx={px} cy={cl(py, ey - ry * 0.45, ey + ry * 0.45)} r={Math.min(14 * m.p, ry * 0.86)} fill="#2a1408" /><circle cx={px - 4} cy={cl(py, ey - ry * 0.45, ey + ry * 0.45) - 5 * Math.min(1, open)} r={4.4 * Math.min(1, m.p)} fill="#fff" /></g>
            <path d={`M${ex - 27} ${ey - ry * 0.45}Q${ex} ${ey - ry * 1.5} ${ex + 27} ${ey - ry * 0.45}`} fill="none" stroke={OUT} strokeWidth={8} strokeLinecap="round" />
          </g>
        ) : (
          <path d={m.o === 0 ? `M${ex - 24} ${ey + 8}Q${ex} ${ey - 22} ${ex + 24} ${ey + 8}` : `M${ex - 24} ${ey}Q${ex} ${ey + 14} ${ex + 24} ${ey}`} fill="none" stroke={OUT} strokeWidth={8} strokeLinecap="round" />
        )}
        <path d={`M${d * 18 + lx * 9} ${-58 - m.bi + ly * 5}Q${d * 38 + lx * 9} ${-70 - (m.bi + m.bo) / 2 + ly * 5} ${d * 58 + lx * 9} ${-54 - m.bo + ly * 5}`} fill="none" stroke="#54301a" strokeWidth={9} strokeLinecap="round" />
      </g>
    );
  };
  const head = (
    <g transform={`translate(${p.hx} ${p.hy + lag + br}) rotate(${p.ht + sn(t, 3.7) * 1.4})`}>
      {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 99} -4) rotate(${d * sn(t, 2.1) * 3})`}><circle r={41} fill="url(#cFur)" stroke={OUT} strokeWidth={6} /><circle cx={-d * 4} cy={2} r={25} fill="#f5b38c" /></g>)}
      <path d="M-12 -86Q-22 -122 6 -124Q-4 -112 10 -106Q22 -118 34 -110Q18 -104 22 -82Z" fill={FUR} stroke={OUT} strokeWidth={5.5} strokeLinejoin="round" />
      <ellipse rx={101} ry={90} fill="url(#cFur)" stroke={OUT} strokeWidth={6} />
      <path d={`M${lx * 9} -50C${-30 + lx * 9} -84 ${-86 + lx * 8} -58 ${-76 + lx * 8} -8C${-96 + lx * 8} 30 ${-58 + lx * 8} 76 ${lx * 8} 76C${58 + lx * 8} 76 ${96 + lx * 8} 30 ${76 + lx * 8} -8C${86 + lx * 8} -58 ${30 + lx * 9} -84 ${lx * 9} -50Z`} fill="url(#cCream)" />
      {[-1, 1].map((d) => <ellipse key={d} cx={d * 60 + lx * 10} cy={26} rx={16} ry={11} fill="#f58d6e" opacity={0.45} />)}
      {eye(-1)}{eye(1)}
      <path d={`M${-9 + lx * 14} ${16 + ly * 6}q9 -6 18 0q-3 9 -9 10q-6 -1 -9 -10Z`} fill={OUT} />
      <g transform={`translate(${lx * 13} ${36 + ly * 5}) scale(0.92)`} stroke={OUT} strokeLinecap="round" strokeLinejoin="round">{mouth(m.m)}</g>
      {cap !== undefined && cap !== false && <g transform="translate(0 -74)"><Cap turn={cap === true ? 0 : (cap as number)} s={0.96} short /></g>}
    </g>
  );
  if (only) return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * sx} ${s * sy})`}><g transform={`translate(${-p.hx} ${-p.hy})`}>{head}</g></g>;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * sx} ${s * sy}) rotate(${p.rot})`}>
      <Tube d={`M-20 -22C${-120} ${20} ${-190 + w1} ${-30} ${-176 + w1} ${-120}C${-168 + w2} ${-190} ${-236 + w2} ${-196} ${-232 + w2} ${-140}C${-230 + w2} ${-116} ${-206 + w2} ${-116} ${-204 + w2} ${-136}`} w={17} />
      {armsBack && arm(p.al, -1, hl, hla)}{armsBack && arm(p.ar, 1, hr, hra)}
      {!cross && leg(p.ll, -1)}{!cross && leg(p.lr, 1)}
      <path d={`M0 ${-196}C62 ${-196} ${88 + br} -110 ${84 + br} -62C82 -8 44 8 0 8C-44 8 -82 -8 ${-84 - br} -62C${-88 - br} -110 -62 -196 0 -196Z`} fill="url(#cFur)" stroke={OUT} strokeWidth={6} />
      <ellipse cy={-76} rx={54 + br} ry={66} fill="url(#cCream)" /><path d="M-6 -44q6 6 12 0" stroke="#c98d5c" strokeWidth={4} fill="none" strokeLinecap="round" />
      {cross && leg(p.lr, 1)}{cross && leg(p.ll, -1)}
      {head}
      {!armsBack && arm(p.al, -1, hl, hla)}{!armsBack && arm(p.ar, 1, hr, hra)}
    </g>
  );
};
/** a long arm that comes in from outside the picture: from = where it starts, x,y = the hand */
export const Reach: React.FC<{x: number; y: number; from: P; bend?: number; k?: HandK; s?: number; ha?: number; f?: number}> = ({x, y, from, bend = 60, k = 'grab', s = 1.5, ha, f = 1}) => {
  const dx = x - from[0], dy = y - from[1], l = Math.hypot(dx, dy) || 1, qx = (x + from[0]) / 2 - (dy / l) * bend, qy = (y + from[1]) / 2 + (dx / l) * bend, an = ha ?? (Math.atan2(y - qy, x - qx) * 180) / Math.PI + 90;
  return <g><path d={`M${from[0]} ${from[1]}Q${qx} ${qy} ${x} ${y}`} transform="translate(16 24)" fill="none" stroke="#5a5a86" strokeWidth={36 * s} opacity={0.2} strokeLinecap="round" /><Tube d={`M${from[0]} ${from[1]}Q${qx} ${qy} ${x} ${y}`} w={30 * s} /><g transform={`translate(${x} ${y}) rotate(${an}) scale(${s})`}><Hand k={k} f={f} /></g></g>;
};

/* ==== small props ==== */
/** Dev's cap. 0,0 = the middle of its lower edge; about 220 wide. turn 0 = visor in front, 1 = at the back */
export const Cap: React.FC<{turn?: number; s?: number; side?: number; short?: boolean}> = ({turn = 0, s = 1, side = 0, short}) => {
  const f = turn * Math.PI, vx = Math.sin(f + side) * 104, front = Math.cos(f + side), vis = <path d={`M${vx - 84} 0Q${vx} ${-16} ${vx + 84} 0Q${vx + 70} ${10 + (short ? 12 : 20) * Math.abs(front)} ${vx} ${12 + (short ? 14 : 23) * Math.abs(front)}Q${vx - 70} ${10 + (short ? 12 : 20) * Math.abs(front)} ${vx - 84} 0Z`} fill="url(#cCoral)" stroke={OUT} strokeWidth={5.5} strokeLinejoin="round" />;
  return (
    <g transform={`scale(${s})`} strokeLinejoin="round">
      {front < 0 && front > -0.45 && vis}
      <path d="M-106 4C-108 -84 -54 -106 0 -106C54 -106 108 -84 106 4Q0 -20 -106 4Z" fill="url(#cYel)" stroke={OUT} strokeWidth={6} />
      <path d={`M${-vx * 0.3} -105Q${-vx * 0.7 - 34} -60 ${-vx * 0.7 - 40} -4M${-vx * 0.3} -105Q${-vx * 0.7 + 34} -60 ${-vx * 0.7 + 40} -4`} fill="none" stroke="#c9861a" strokeWidth={4} opacity={0.7} />
      {front < -0.2 && <path d="M-34 -4Q-32 -44 0 -44Q32 -44 34 -4Q0 -14 -34 -4Z" fill="#1d2b45" stroke={OUT} strokeWidth={5} />}
      <circle cy={-106} r={9} fill="#f2705c" stroke={OUT} strokeWidth={5} />
      {front >= 0 && vis}
    </g>
  );
};
export const Crab: React.FC<{t: number; x: number; y: number; s?: number; mood?: 'calm' | 'shock' | 'happy' | 'dizzy' | 'stare'; lx?: number; ly?: number; a?: number; up?: number; run?: number; sq?: number; shade?: boolean; children?: any}> = ({t, x, y, s = 1, mood = 'calm', lx = 0, ly = 0, a = 0, up = 0, run = 0, sq = 0, shade = true, children}) => {
  const b = blink(t, 0.7), big = mood === 'shock' ? 1.35 : mood === 'stare' ? 1.15 : 1, cr = up || (mood === 'happy' ? 0.7 + 0.3 * sn(t, 0.5) : 0.15 + 0.08 * sn(t, 2.2));
  return (
    <g transform={`translate(${x} ${y})`}>
      {shade && <ellipse rx={78 * s} ry={13 * s} cy={2} fill="#5a5a86" opacity={0.28} />}
      <g transform={`rotate(${a}) scale(${s * (1 + sq * 0.4)} ${s * (1 - sq)})`} stroke="#7a2114" strokeWidth={5.5} strokeLinejoin="round" strokeLinecap="round">
        {[-1, 1].map((d) => [0, 1, 2].map((i) => { const st = run ? Math.sin(t * 34 + i * 2 + d) * 10 : 0; return <path key={d + '' + i} d={`M${d * (34 + i * 10)} -30Q${d * (66 + i * 12)} ${-44 + i * 8 + st} ${d * (60 + i * 14)} ${-2 + Math.min(0, st)}`} fill="none" strokeWidth={9} stroke="#c63f2a" />; }))}
        {[-1, 1].map((d) => (
          <g key={d} transform={`translate(${d * 60} -46) rotate(${d * (30 - cr * 75)})`}><path d={`M0 0Q${d * 26} -8 ${d * 30} -30`} fill="none" strokeWidth={11} stroke="#c63f2a" /><path d={`M${d * 30} -28C${d * 2} -38 ${d * 4} -78 ${d * 34} -80L${d * 32} -56L${d * 50} -74C${d * 66} -50 ${d * 54} -30 ${d * 30} -28Z`} fill="url(#cCrab)" /></g>
        ))}
        {[-1, 1].map((d) => <path key={d} d={`M${d * 17} -62V-92`} strokeWidth={9} stroke="#c63f2a" fill="none" />)}
        <path d="M-66 -40C-66 -76 -30 -78 0 -78C30 -78 66 -76 66 -40C66 -14 30 -8 0 -8C-30 -8 -66 -14 -66 -40Z" fill="url(#cCrab)" />
        <path d="M-40 -64Q-20 -72 0 -71" fill="none" stroke="#ffd0bd" strokeWidth={6} opacity={0.8} />
        {[-1, 1].map((d) => (
          <g key={d} transform={`translate(${d * 18} -100) scale(${big})`}>
            <circle r={17} fill="#fff" strokeWidth={4.5} />
            {mood === 'dizzy' ? <path d="M-8 0a8 8 0 1 1 8 8a5 5 0 1 1 4 -8" fill="none" strokeWidth={3.5} transform={`rotate(${t * 400 * d})`} /> : b > 0.5 ? <path d="M-15 0H15" strokeWidth={6} /> : <circle cx={lx * 7} cy={ly * 7} r={mood === 'shock' || mood === 'stare' ? 5 : 8} fill="#2a1408" stroke="none" />}
          </g>
        ))}
        {mood === 'shock' ? <ellipse cy={-34} rx={9} ry={11} fill="#6d1f24" strokeWidth={4} /> : mood === 'happy' ? <path d="M-20 -42Q0 -30 20 -42Q14 -16 0 -16Q-14 -16 -20 -42Z" fill="#6d1f24" strokeWidth={4} /> : <path d={mood === 'stare' ? 'M-10 -34H10' : 'M-14 -36Q0 -26 14 -36'} fill="none" strokeWidth={4.5} />}
        {children}
      </g>
    </g>
  );
};

/* ==== the lid and its hole ==== */
/** ky = how much it lies back: 1 seen from above, 0.3 lying on the plaza. up = yellow on top (false: upside down, blue).
 *  flip = degrees it is being turned over in the air, on top of `up`. th = how thick it looks */
export const Lid: React.FC<{x: number; y: number; R: number; rot?: number; ky?: number; up?: boolean; flip?: number; th?: number; shadow?: number; goo?: boolean; tilt?: number; print?: number}> = ({x, y, R, rot = 0, ky = 1, up = true, flip = 0, th = R * 0.07, shadow = 0, goo, tilt = 0, print = 0}) => {
  const c = Math.cos((flip * Math.PI) / 180), face = c >= 0 ? up : !up, sy = Math.max(0.05, Math.abs(c)), mir = (up ? 1 : -1) * (c < 0 ? -1 : 1), d = lidPath(R);
  const T = `scale(1 ${ky * sy}) rotate(${rot}) scale(${mir} 1)`, side = face ? '#c57a12' : '#1d5b97', hi = face ? '#fff7bf' : '#c8ecff';
  return (
    <g data-lid={`${face ? 'yellow' : 'blue'} ${rot.toFixed(1)}`}>
      {shadow > 0 && <g transform={`translate(${x + shadow * 0.4} ${y + shadow}) scale(1 ${ky * sy}) rotate(${rot}) scale(${mir} 1)`}><path d={d} fill="#46467a" opacity={0.26} /></g>}
      <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
        {[1, 0.75, 0.5, 0.25].map((k) => <g key={k} transform={`translate(0 ${th * k}) ${T}`}><path d={d} fill={side} stroke={INK} strokeWidth={k === 1 ? 10 : 0} strokeLinejoin="round" /></g>)}
        <g transform={T}>
          <path d={d} fill={face ? 'url(#cYel)' : 'url(#cBlue)'} stroke={INK} strokeWidth={6.5} strokeLinejoin="round" />
          {[0, 1, 2, 3].map((k) => <path key={k} d={shine(R, k)} fill="none" stroke={hi} strokeWidth={R * 0.035} strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />)}
          {print > 0.01 && <g transform={`translate(${spine(R, 0, 0.72)[12].join(' ')}) rotate(20) scale(${R / 330})`} opacity={print}><g fill="#3f9fd0" opacity={0.85}><ellipse rx={19} ry={17} />{[-24, -8, 8, 24].map((q, i) => <ellipse key={i} cx={q * 0.9} cy={-28 + Math.abs(q) * 0.25} rx={7} ry={13} transform={`rotate(${q * 0.8} ${q * 0.9} -28)`} />)}</g></g>}
          {goo && [0.3, 1.4, 2.6, 3.5, 4.6, 5.6].map((q, i) => { const r = R * (0.12 + 0.2 * rnd(i + 3)); return <g key={i}><ellipse cx={Math.cos(q) * r * 1.6 * (i % 2 ? 0.6 : 1)} cy={Math.sin(q) * r} rx={R * 0.075} ry={R * 0.06} fill="#ff9a2e" stroke="#c45a10" strokeWidth={3.5} /><circle cx={Math.cos(q) * r * 1.6 * (i % 2 ? 0.6 : 1) - R * 0.02} cy={Math.sin(q) * r - R * 0.02} r={R * 0.017} fill="#fff1c9" /></g>; })}
        </g>
      </g>
    </g>
  );
};
/** the hole: exactly the lid's outline. water = how full of foam it is */
export const Hole: React.FC<{t: number; x: number; y: number; R: number; ky?: number; id: string; glow?: number; water?: number}> = ({t, x, y, R, ky = 1, id, glow = 0, water = 0}) => (
  <g transform={`translate(${x} ${y}) scale(1 ${ky})`}>
    <clipPath id={'hole' + id}><path d={lidPath(R)} /></clipPath>
    {glow > 0 && <path d={lidPath(R)} fill="none" stroke="#fff6b0" strokeWidth={34 * glow} opacity={0.9} strokeLinejoin="round" />}
    <path d={lidPath(R)} fill="#0b4f73" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <g clipPath={`url(#hole${id})`}>
      <path d={lidPath(R)} fill="#b9a98c" /><g transform={`translate(0 ${R * 0.09})`}><path d={lidPath(R)} fill="url(#cDeep)" stroke="#0b4f73" strokeWidth={5} /></g>
      {[...Array(9)].map((_, i) => <ellipse key={i} cx={Math.cos(i * 2.4) * R * (0.15 + 0.08 * i)} cy={Math.sin(i * 2.4) * R * (0.15 + 0.08 * i) + R * 0.06} rx={R * 0.09 * (1 + 0.3 * sn(t, 1.4, i * 0.3))} ry={R * 0.022} fill="#c9f4ff" opacity={0.6} />)}
      {water > 0 && [...Array(26)].map((_, i) => { const u = (t * 1.6 + rnd(i)) % 1, q = rnd(i * 3) * 6.28; return <circle key={i} cx={Math.cos(q) * R * u} cy={Math.sin(q) * R * u} r={R * 0.09 * (1 - u * 0.5)} fill="#fff" opacity={water * 0.85} />; })}
    </g>
  </g>
);
/** the ring of tiles round the hole, seen from above. on = which angle is lit; full = 0..1 the top tile turns over from 0° to 360°; mid = 0..1 the small 45° tile */
export const TILE = 398;
export const Tiles: React.FC<{t: number; x?: number; y?: number; lit?: Record<number, number>; full?: number; mid?: number; show?: number; part?: 'ring' | 'words'}> = ({t, x = 960, y = 540, lit = {}, full = 0, mid = 0, show = 1, part}) => (
  <g transform={`translate(${x} ${y})`} data-lit={part === 'ring' ? undefined : [0, 90, 180, 270].filter((d) => (lit[d] || 0) > 0.5).join('+')}>
    {part !== 'words' && <g><circle r={466} fill="#5a5a86" opacity={0.16} cy={8} /><circle r={460} fill="#fdfaf0" stroke={INK} strokeWidth={6} />
    {[...Array(32)].map((_, i) => { const a0 = ((i * 11.25 - 90) * Math.PI) / 180, a1 = a0 + 0.186, p = (r: number, a: number) => `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`; return <path key={i} d={`M${p(346, a0)}L${p(450, a0)}A450 450 0 0 1 ${p(450, a1)}L${p(346, a1)}A346 346 0 0 0 ${p(346, a0)}Z`} fill={i % 2 ? '#8fdde6' : '#4dbfd0'} stroke="#eafcff" strokeWidth={4} opacity={0.92} />; })}
    <circle r={338} fill="#fbf0d8" stroke="#c8b48c" strokeWidth={5} /></g>}
    {part !== 'ring' && show > 0 && [0, 90, 180, 270].map((d) => {
      const a = ((d - 90) * Math.PI) / 180, k = lit[d] || 0, turned = d === 0 ? full : 0, fl = Math.abs(Math.cos(turned * Math.PI)), word = d === 0 && turned > 0.5 ? '360°' : d + '°', big = 1 + 0.16 * k;
      return (
        <g key={d} transform={`translate(${Math.cos(a) * TILE} ${Math.sin(a) * TILE}) scale(${big} ${big * Math.max(0.04, fl) * show})`}>
          {k > 0 && <rect x={-104} y={-56} width={208} height={112} rx={34} fill="#fff6b0" opacity={0.8 * k} />}
          <rect x={-88} y={-39} width={176} height={86} rx={16} fill="#a1522d" opacity={0.35} />
          <rect x={-88} y={-44} width={176} height={86} rx={16} fill={k > 0.5 || (d === 0 && turned > 0.5) ? '#ffd23f' : CREAM} stroke={INK} strokeWidth={6} />
          <path d="M-72 -33H72" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
          <Txt x={-2} y={21} s={62} c={INK}>{word}</Txt>
        </g>
      );
    })}
    {part !== 'ring' && mid > 0 && (
      <g transform={`translate(${TILE * 0.7071} ${-TILE * 0.7071}) scale(${mid})`}>
        <rect x={-74} y={-42} width={148} height={84} rx={16} fill="#ff8f77" stroke={INK} strokeWidth={6} /><path d="M-60 -31H60" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.7} /><Txt x={-1} y={19} s={56} c={INK}>45°</Txt>
      </g>
    )}
  </g>
);
/** the slice of the turn already made: from 0° to `to` */
export const Sweep: React.FC<{x: number; y: number; r: number; to: number; from?: number; o?: number; c?: string; fill?: number}> = ({x, y, r, to, from = 0, o = 1, c = '#ff7a5c', fill = 0.17}) => {
  if (Math.abs(to - from) < 13 || o <= 0) return null;
  const p = (a: number, R = r): P => [x + R * Math.sin((a * Math.PI) / 180), y - R * Math.cos((a * Math.PI) / 180)], e = Math.max(from, Math.min(to, from + 359.9) - 11), [x0, y0] = p(from), [x1, y1] = p(e), big = e - from > 180 ? 1 : 0, h = p(e - 0), t1 = p(e - 8, r - 26), t2 = p(e - 8, r + 26);
  return (
    <g opacity={o} data-turn={to.toFixed(1)}>
      <path d={`M${x} ${y}L${x0} ${y0}A${r} ${r} 0 ${big} 1 ${x1} ${y1}Z`} fill={c} opacity={fill} />
      <path d={`M${x0} ${y0}A${r} ${r} 0 ${big} 1 ${x1} ${y1}`} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d={`M${t1.join(' ')}L${h.join(' ')}L${t2.join(' ')}`} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${x0} ${y0}A${r} ${r} 0 ${big} 1 ${x1} ${y1}`} fill="none" stroke={c} strokeWidth={12} strokeLinecap="round" /><path d={`M${t1.join(' ')}L${h.join(' ')}L${t2.join(' ')}`} fill="none" stroke={c} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};
/** arrows drawn along the four arms, to show which way they bend. Put it inside the lid's own transform (rot, mir) */
export const Bends: React.FC<{R: number; p: number; c?: string; one?: boolean}> = ({R, p, c = '#ffffff', one}) =>
  p <= 0.14 ? null : (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {(one ? [0] : [0, 1, 2, 3]).map((k) => {
        const q = spine(R, k, 0.12 + 0.72 * cl(p)), e = q[12], b = q[10], an = Math.atan2(e[1] - b[1], e[0] - b[0]), h = R * 0.13 * cl((p - 0.1) * 3.5), w = (d: number) => `${e[0] - Math.cos(an + d) * h} ${e[1] - Math.sin(an + d) * h}`, d = 'M' + q.map((z) => z.map((v) => v.toFixed(1)).join(' ')).join('L') + `M${w(0.7)}L${e.join(' ')}L${w(-0.7)}`;
        return <g key={k}><path d={d} stroke={INK} strokeWidth={R * 0.1} /><path d={d} stroke={c} strokeWidth={R * 0.055} /></g>;
      })}
    </g>
  );
/** Esha's paper windmill. rot = turning; turn = 0 its yellow front .. 1 its blue back (it turns round on its stick). sl = length of the stick */
export const Windmill: React.FC<{x: number; y: number; R: number; rot?: number; turn?: number; sl?: number; sa?: number; bends?: number; shadow?: boolean}> = ({x, y, R, rot = 0, turn = 0, sl = 0, sa = 0, bends = 0, shadow}) => {
  const c = Math.cos(turn * Math.PI), front = c >= 0, sxx = Math.max(0.05, Math.abs(c)) * (front ? 1 : -1), stick = sl > 0 && <g transform={`rotate(${sa})`}><path d={`M0 0V${sl}`} stroke={INK} strokeWidth={R * 0.13 + 6} strokeLinecap="round" /><path d={`M0 0V${sl}`} stroke="#fff4dc" strokeWidth={R * 0.13} strokeLinecap="round" /></g>;
  return (
    <g transform={`translate(${x} ${y})`}>
      {shadow && <g transform={`translate(12 20) scale(${sxx} 1) rotate(${rot})`}><path d={lidPath(R)} fill="#46467a" opacity={0.25} /></g>}
      {front && stick}
      <g transform={`scale(${sxx} 1) rotate(${rot})`}>
        <path d={lidPath(R)} fill={front ? 'url(#cYel)' : 'url(#cBlue)'} stroke={INK} strokeWidth={Math.max(4, R * 0.026)} strokeLinejoin="round" />
        {[0, 1, 2, 3].map((k) => { const q = spine(R, k, 0.96); return <path key={k} d={'M' + q.map((z) => z.map((v) => v.toFixed(1)).join(' ')).join('L')} fill="none" stroke={front ? '#fff8cf' : '#bfe6ff'} strokeWidth={R * 0.03} opacity={bends ? 0.25 : 0.8} strokeLinecap="round" />; })}
        <Bends R={R} p={bends} c={front ? '#e4583f' : '#ffffff'} />
      </g>
      {!front && stick}
      <circle r={R * 0.09} fill="#e4583f" stroke={INK} strokeWidth={Math.max(3.5, R * 0.022)} /><circle cx={-R * 0.025} cy={-R * 0.03} r={R * 0.025} fill="#fff" opacity={0.8} />
    </g>
  );
};

/* ==== water ==== */
/** a jet from the hole at x,y up to `top` */
export const Jet: React.FC<{t: number; x: number; y: number; top: number; w?: number; drops?: number; foam?: boolean}> = ({t, x, y, top, w = 96, drops = 26, foam = true}) => {
  const h = y - top;
  if (h < 12) return null;
  const n = 16, e = (d: number, i: number) => x + d * (w / 2) * (1 + 0.55 * Math.pow(1 - i / n, 5)) + Math.sin(i * 1.05 - t * 17 + d) * 6 * Math.min(1, h / 200), Y = (i: number) => y - (h * i) / n;
  const l = [...Array(n + 1)].map((_, i) => `${e(-1, i).toFixed(1)} ${Y(i).toFixed(1)}`), r = [...Array(n + 1)].map((_, i) => `${e(1, n - i).toFixed(1)} ${Y(n - i).toFixed(1)}`);
  const crown = [[-1.05, 10, 0.44], [1.05, 12, 0.44], [-0.62, -8, 0.5], [0.62, -6, 0.5], [0, -14, 0.56]] as const;
  return (
    <g>
      <path d={`M${l.join('L')}L${r.join('L')}Z`} fill="url(#cJet)" stroke={SEA} strokeWidth={5} strokeLinejoin="round" />
      {[-0.26, 0.04, 0.3].map((k, i) => <path key={i} d={`M${x + k * w} ${y - 8}V${top + 20}`} stroke="#fff" strokeWidth={[9, 5, 7][i]} strokeDasharray={['70 60', '34 80', '90 74'][i]} strokeDashoffset={t * [760, 900, 680][i]} strokeLinecap="round" opacity={0.85} />)}
      {[...Array(drops)].map((_, i) => { const u = (t * 0.95 + rnd(i * 1.7)) % 1, d = i % 2 ? 1 : -1, X = x + d * (w * 0.5 + (60 + 170 * rnd(i * 3)) * u), Yy = top - 90 * u * (1 - u) * 4 * rnd(i * 5) + Math.min(h, 900) * u * u; return Yy > y ? null : <ellipse key={i} cx={X} cy={Yy} rx={7 + 6 * rnd(i)} ry={9 + 9 * rnd(i) + 8 * u} fill="#d9f8ff" stroke={SEA} strokeWidth={3} opacity={0.95} />; })}
      {foam && <g stroke={SEA} strokeWidth={5}>{crown.map(([a, b, c], i) => <circle key={i} cx={x + a * w * 0.62} cy={top + b + sn(t, 0.5, i * 0.23) * 5} r={w * c * (1 + 0.06 * sn(t, 0.4, i * 0.3))} fill="#f3fdff" />)}</g>}
      {foam && <g>{crown.map(([a, b, c], i) => <circle key={i} cx={x + a * w * 0.62} cy={top + b + 5 + sn(t, 0.5, i * 0.23) * 5} r={w * c * 0.86} fill="#f3fdff" />)}</g>}
      <g fill="#f3fdff" stroke={SEA} strokeWidth={4}>{[-1.5, -0.8, 0, 0.8, 1.5].map((k, i) => <ellipse key={i} cx={x + k * w * 0.7} cy={y + 2 + 5 * sn(t, 0.36, i * 0.4)} rx={w * 0.36} ry={w * 0.17} />)}</g>
    </g>
  );
};
/** drops thrown out from one point at moment a. dir = degrees (0 = up), wide = spread */
export const Burst: React.FC<{t: number; a: number; x: number; y: number; n?: number; v?: number; dir?: number; wide?: number; r?: number; c?: string; o?: string; g?: number; life?: number; seed?: number}> = ({t, a, x, y, n = 26, v = 700, dir = 0, wide = 150, r = 12, c = '#d9f8ff', o = SEA, g = 1500, life = 1.1, seed = 0}) => {
  const d = t - a;
  if (d < 0 || d > life) return null;
  return <g>{[...Array(n)].map((_, i) => { const q = ((dir - 90 + (rnd(i + seed) - 0.5) * wide) * Math.PI) / 180, sp = v * (0.35 + 0.65 * rnd(i * 3 + seed)); return <circle key={i} cx={x + Math.cos(q) * sp * d} cy={y + Math.sin(q) * sp * d + (g * d * d) / 2} r={r * (0.5 + rnd(i * 7 + seed)) * (1 - d / life)} fill={c} stroke={o} strokeWidth={3} />; })}</g>;
};
/** rings and dust when the lid drops home */
export const Thud: React.FC<{t: number; a: number; x: number; y: number; R: number; ky?: number}> = ({t, a, x, y, R, ky = 1}) => {
  const d = t - a;
  if (d < 0 || d > 0.7) return null;
  const p = eo(d / 0.7);
  return <g transform={`translate(${x} ${y}) scale(1 ${ky})`} opacity={1 - d / 0.7}><circle r={R * (1 + 0.4 * p)} fill="none" stroke="#fff" strokeWidth={26 * (1 - p) + 3} />{[...Array(14)].map((_, i) => { const q = (i / 14) * 6.28, rr = R * (1.02 + 0.42 * p); return <g key={i} transform={`rotate(${(i / 14) * 360}) translate(${rr * 0 + R * (1.05 + 0.42 * p)} 0)`}><rect x={-18} y={-4.5} width={44 * (1 - p) + 8} height={9} rx={4.5} fill="#ff7a5c" stroke={INK} strokeWidth={q > -1 ? 3 : 3} /></g>; })}</g>;
};
/** water that shoots sideways: from p to q, k = 0..1 how far it has come, off = 0..1 how much of its tail has gone */
export const Squirt: React.FC<{t: number; p: P; q: P; k: number; off?: number; w?: number; up?: number}> = ({t, p, q, k, off = 0, w = 56, up = 150}) => {
  if (k <= 0 || off >= 1) return null;
  const at2 = (u: number): P => [mix(p[0], q[0], u), mix(p[1], q[1], u) - up * 4 * u * (1 - u) + Math.sin(u * 14 - t * 30) * 5], n = 18, pts = [...Array(n + 1)].map((_, i) => at2(mix(off, k, i / n)));
  const d = 'M' + pts.map((z) => z.map((v) => v.toFixed(1)).join(' ')).join('L');
  return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={SEA} strokeWidth={w + 10} /><path d={d} stroke="#a9e8f8" strokeWidth={w} /><path d={d} stroke="#eefcff" strokeWidth={w * 0.45} transform={`translate(0 ${-w * 0.14})`} /></g>;
};

/* ==== the crane ==== x = the trolley, hy = the hook; its lamp eyes look at lx,ly */
export const Crane: React.FC<{t: number; x: number; hy: number; mast?: number; floor?: number; lx?: number; ly?: number; shut?: number; end?: number}> = ({t, x, hy, mast = 1720, floor = 915, lx = -0.4, ly = 1, shut = 0, end = 1180}) => {
  const bar = (len: number) => { const n = Math.round(len / 62); return <g><rect x={0} y={-24} width={len} height={48} rx={6} fill="url(#cGold)" stroke={INK} strokeWidth={6} /><path d={[...Array(n)].map((_, i) => `M${(i * len) / n + 5} 18L${((i + 0.5) * len) / n} -18L${((i + 1) * len) / n - 5} 18`).join('')} fill="none" stroke="#a9660c" strokeWidth={6} strokeLinejoin="round" /></g>; };
  return (
    <g>
      <g transform={`translate(${mast} ${floor}) rotate(-90)`}>{bar(floor - 60)}</g>
      <rect x={mast - 74} y={floor - 16} width={148} height={30} rx={8} fill="#e08d18" stroke={INK} strokeWidth={6} />
      <g transform={`translate(${end} 82)`}>{bar(2060 - end)}</g>
      <path d={`M${x} 110V${hy - 26}`} stroke={INK} strokeWidth={9} /><path d={`M${x} 110V${hy - 26}`} stroke="#d8dfe8" strokeWidth={4} strokeDasharray="14 5" />
      <g transform={`translate(${x} 100)`}>
        <rect x={-64} y={-34} width={128} height={64} rx={18} fill="url(#cCoral)" stroke={INK} strokeWidth={6} />
        {[-28, 28].map((d) => <g key={d}><circle cx={d} cy={2} r={23} fill="#fffdf0" stroke={INK} strokeWidth={5} />{shut || blink(t, 0.3) > 0.5 ? <path d={`M${d - 20} 4Q${d} 14 ${d + 20} 4`} fill="none" stroke={INK} strokeWidth={6} /> : <circle cx={d + lx * 9} cy={2 + ly * 9} r={10} fill={INK} />}</g>)}
      </g>
      <g transform={`translate(${x} ${hy})`}><rect x={-17} y={-38} width={34} height={26} rx={7} fill="url(#cCoral)" stroke={INK} strokeWidth={5} /><path d="M0 -12V6A17 17 0 1 1 -17 22" fill="none" stroke={INK} strokeWidth={17} strokeLinecap="round" /><path d="M0 -12V6A17 17 0 1 1 -17 22" fill="none" stroke="#cfd9e4" strokeWidth={8} strokeLinecap="round" /></g>
    </g>
  );
};
/** the lid on three cords below the hook at hx,hy; y = the lid */
export const Hung: React.FC<{hx: number; hy: number; x: number; y: number; R: number; ky: number; rot?: number; up?: boolean; tilt?: number; goo?: boolean; flip?: number}> = ({hx, hy, x, y, R, ky, rot = 0, up = false, tilt = 0, goo, flip = 0}) => (
  <g>
    <Lid x={x} y={y} R={R} rot={rot} ky={ky} up={up} tilt={tilt} goo={goo} flip={flip} />
    {[0, 1, 2, 3].map((k) => { const [a, b] = spine(R, k, 0.8)[12], q = ((rot * Math.PI) / 180), X = up ? a : -a, px = X * Math.cos(q) - b * Math.sin(q), py = (X * Math.sin(q) + b * Math.cos(q)) * ky, c = Math.cos((tilt * Math.PI) / 180), s = Math.sin((tilt * Math.PI) / 180); return <g key={k}><path d={`M${hx} ${hy + 30}L${x + px * c - py * s} ${y + px * s + py * c}`} stroke={INK} strokeWidth={6.5} /><path d={`M${hx} ${hy + 30}L${x + px * c - py * s} ${y + px * s + py * c}`} stroke="#f4e3bd" strokeWidth={2.6} /></g>; })}
  </g>
);
/** the lever box; x,y = its foot, hand = where the fist is */
export const Lever: React.FC<{x: number; y: number; hand: P}> = ({x, y, hand}) => {
  const bx = x, by = y - 96, dx = hand[0] - bx, dy = hand[1] - by, l = Math.hypot(dx, dy), e: P = [bx + (dx * (l + 30)) / l, by + (dy * (l + 30)) / l];
  return (
    <g>
      <ellipse cx={x} cy={y} rx={74} ry={12} fill="#5a5a86" opacity={0.3} />
      <path d={`M${bx} ${by + 8}L${e[0]} ${e[1]}`} stroke={INK} strokeWidth={19} strokeLinecap="round" /><path d={`M${bx} ${by + 8}L${e[0]} ${e[1]}`} stroke="#d5dfe9" strokeWidth={9} strokeLinecap="round" /><circle cx={e[0]} cy={e[1]} r={17} fill="url(#cCoral)" stroke={INK} strokeWidth={5} />
      <path d={`M${x - 54} ${y}L${x - 44} ${y - 92}Q${x} ${y - 108} ${x + 44} ${y - 92}L${x + 54} ${y}Z`} fill="url(#cGold)" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><circle cx={x - 16} cy={y - 48} r={11} fill="#e4583f" stroke={INK} strokeWidth={4} /><circle cx={x + 18} cy={y - 48} r={11} fill="#3fb489" stroke={INK} strokeWidth={4} />
    </g>
  );
};

/* ==== food and furniture ==== */
/** the party jelly. wob = -1..1 how it leans, sq = -..+ squash, mood, lidIn = the lid lies in it (0..1), inside = things sunk in it (drawn behind the front) */
export const Jelly: React.FC<{t: number; x: number; y: number; s?: number; wob?: number; sq?: number; rot?: number; mood?: 'calm' | 'shock' | 'full' | 'happy'; dent?: number; inside?: any; cherry?: boolean; bubble?: number; op?: number}> = ({op = 0.93, t, x, y, s = 1, wob = 0, sq = 0, rot = 0, mood = 'calm', dent = 0, inside, cherry = true, bubble = -1}) => {
  const w = wob * 26, top = -222 * (1 - sq), W = 1 + sq * 0.45, fx = Math.sin((rot * Math.PI) / 180), fz = Math.cos((rot * Math.PI) / 180), d = `M${-172 * W} -14C${-178 * W} ${top * 0.5} ${-138 * W + w} ${top + dent * 26} ${-66 * W + w} ${top + 4 + dent * 6}Q${w} ${top - 10 + dent * 62} ${66 * W + w} ${top + 4 + dent * 6}C${138 * W + w} ${top + dent * 26} ${178 * W} ${top * 0.5} ${172 * W} -14Q0 26 ${-172 * W} -14Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={26} rx={262} ry={26} fill="#5a5a86" opacity={0.28} />
      <ellipse cy={10} rx={250} ry={34} fill="#cfdbe8" stroke={INK} strokeWidth={6} /><ellipse cy={0} rx={250} ry={32} fill="url(#cWhite)" stroke={INK} strokeWidth={6} /><ellipse cy={-2} rx={196} ry={20} fill="#dfe9f4" />
      {inside}
      <path d={d} fill="url(#cJelly)" stroke="#a64a0c" strokeWidth={6.5} opacity={op} />
      {[-0.66, -0.33, 0, 0.33, 0.66].map((k) => { const q = Math.sin(Math.asin(k) + ((rot % 23) * Math.PI) / 180); return <path key={k} d={`M${q * 166 * W} -12Q${q * 172 * W + w * 0.5} ${top * 0.5} ${q * 92 * W + w} ${top + 18 + dent * 30}`} fill="none" stroke="#d9600f" strokeWidth={5} opacity={0.5} />; })}
      <path d={`M${-122 * W + w * 0.6} ${top * 0.62}Q${-112 * W + w} ${top * 0.86} ${-78 * W + w} ${top * 0.92}`} fill="none" stroke="#fff3cf" strokeWidth={15} opacity={0.85} /><circle cx={-134 * W + w * 0.4} cy={top * 0.46} r={8} fill="#fff3cf" opacity={0.85} />
      {fz > -0.15 && (
        <g transform={`translate(${fx * 150 + w * 0.5} ${top * 0.46}) scale(${Math.max(0.2, fz)} 1)`} stroke="#7a2f08">
          {[-1, 1].map((k) => mood === 'full' ? <path key={k} d={`M${k * 44 - 15} -6Q${k * 44} -22 ${k * 44 + 15} -6`} fill="none" strokeWidth={7} /> : <g key={k}><ellipse cx={k * 44} cy={-10} rx={mood === 'shock' ? 21 : 16} ry={(mood === 'shock' ? 26 : 19) * (1 - 0.92 * blink(t, 0.9))} fill="#fff" strokeWidth={5} /><circle cx={k * 44} cy={mood === 'shock' ? -18 : -8} r={mood === 'shock' ? 7 : 9} fill="#4a1d05" stroke="none" opacity={blink(t, 0.9) > 0.6 ? 0 : 1} /></g>)}
          {mood === 'shock' ? <ellipse cy={34} rx={14} ry={18} fill="#7a2210" strokeWidth={5} /> : mood === 'happy' ? <path d="M-26 20Q0 32 26 20Q18 52 0 52Q-18 52 -26 20Z" fill="#7a2210" strokeWidth={5} /> : bubble > 0 && bubble < 0.5 ? <ellipse cy={30} rx={13} ry={12} fill="#7a2210" strokeWidth={5} /> : <path d="M-22 22Q0 42 22 22" fill="none" strokeWidth={6.5} />}
        </g>
      )}
      {cherry && <g transform={`translate(${w * 1.25} ${top - 20 + dent * 50})`}><path d="M2 -16Q8 -50 34 -56" fill="none" stroke="#4f7a2a" strokeWidth={6} /><circle r={25} fill="#e23b3b" stroke="#7a1414" strokeWidth={5.5} /><circle cx={-8} cy={-9} r={6} fill="#ffd2cb" /></g>}
      {bubble >= 0 && bubble < 1 && <g transform={`translate(${30 + 40 * bubble} ${top * 0.4 - 250 * eo(bubble)}) scale(${0.3 + 0.9 * eo(cl(bubble * 2))})`} opacity={1 - cl((bubble - 0.86) * 7)}><circle r={52} fill="#ffb45a" fillOpacity={0.5} stroke="#d9600f" strokeWidth={6} /><path d="M-30 -14Q-24 -34 -4 -36" fill="none" stroke="#fff" strokeWidth={9} /></g>}
    </g>
  );
};
export const Tap: React.FC<{t: number; x: number; y: number; s?: number; turn: number; off: number; flow: number}> = ({t, x, y, s = 1, turn, off, flow}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    {flow > 0 && <g><path d={`M86 40C${84} 120 ${92 + sn(t, 0.2) * 3} 200 88 ${40 + 420 * flow}L122 ${40 + 420 * flow}C126 200 118 120 122 40Z`} fill="url(#cJet)" stroke={SEA} /></g>}
    <rect x={-96} y={-30} width={36} height={76} rx={10} fill="url(#cSteel)" /><path d="M-62 -16H70Q128 -16 128 40H80Q80 30 66 30H-62Z" fill="url(#cGold)" /><path d="M-48 -4H66Q96 -4 106 14" fill="none" stroke="#fff3c0" strokeWidth={7} opacity={0.8} />
    <rect x={-6} y={-58} width={32} height={44} rx={6} fill="url(#cGold)" />
    <g transform={`translate(${10 + off * 180} ${-66 - off * 520 + off * off * 260}) rotate(${off * 900}) scale(${Math.max(0.2, Math.abs(Math.cos(turn)))} 1)`}><path d="M-70 0H70M0 0V12" strokeWidth={26} stroke={INK} /><path d="M-70 0H70" strokeWidth={15} stroke="#f2705c" /><circle r={17} fill="url(#cGold)" /></g>
  </g>
);
/** a deckchair in side view; open = 0 folded .. 1 open. 0,0 = where one sits */
export const Deckchair: React.FC<{x: number; y: number; s?: number; open?: number; a?: number}> = ({x, y, s = 1, open = 1, a = 0}) => {
  const leg = (x0: number, y0: number, x1: number, y1: number) => <g><path d={`M${x0} ${y0}L${x1} ${y1}`} stroke={INK} strokeWidth={25} strokeLinecap="round" /><path d={`M${x0} ${y0}L${x1} ${y1}`} stroke="#d39a58" strokeWidth={14} strokeLinecap="round" /></g>;
  const f = 1 - open, B: P = [mix(-250, -20, f), mix(-206, -260, f)], S: P = [mix(196, 40, f), mix(-36, 60, f)], c = `M${B[0]} ${B[1]}Q${mix(-120, 10, f)} ${mix(74, 0, f)} ${S[0]} ${S[1]}`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      {leg(mix(-150, 0, f), mix(110, 170, f), S[0], S[1])}{leg(B[0], B[1], mix(120, 30, f), mix(110, 170, f))}{leg(mix(-190, -10, f), mix(-110, -150, f), mix(-60, 20, f), mix(20, 60, f))}
      <path d={c} fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d={c} fill="none" stroke="#fffaf0" strokeWidth={23} strokeLinecap="round" /><path d={c} fill="none" stroke="#f2705c" strokeWidth={23} strokeDasharray="40 40" />
    </g>
  );
};
/** the giant rubber duck, looking left. sq = squeak (0..1 squeezed) */
export const Duck: React.FC<{t: number; x: number; y: number; s?: number; a?: number; sq?: number; ly?: number; lx?: number}> = ({t, x, y, s = 1, a = 0, sq = 0, lx = -0.6, ly = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (1 + sq * 0.22)} ${s * (1 - sq * 0.3)})`} stroke={INK} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-206 -120C-214 -20 -120 6 10 6C160 6 232 -50 262 -190C262 -206 246 -208 236 -196C206 -160 170 -160 100 -170C30 -178 -30 -180 -60 -210Z" fill="url(#cDuck)" />
    <path d="M-20 -110C10 -150 90 -156 160 -140C176 -96 120 -44 50 -48C6 -50 -26 -74 -20 -110Z" fill="#ffe25c" /><path d="M60 -72Q100 -76 124 -104M30 -86Q60 -86 80 -104" fill="none" strokeWidth={6} opacity={0.6} />
    <circle cx={-104} cy={-262} r={120} fill="url(#cDuck)" /><path d="M-120 -378Q-110 -424 -78 -412Q-92 -398 -84 -380" fill="#ffd530" />
    <path d={`M-196 -262C-250 -282 -286 -262 -292 -${240 + sq * 14}C-262 -${234 + sq * 6} -240 -230 -190 -224Z`} fill="#ff9a2e" /><path d={`M-196 -232C-236 -236 -262 -226 -272 -${206 - sq * 26}C-240 -${190 - sq * 20} -212 -196 -186 -210Z`} fill="#ee7d14" />
    <circle cx={-134} cy={-296} r={27} fill="#fff" strokeWidth={6} />{blink(t, 0.45) > 0.5 || sq > 0.5 ? <path d="M-158 -294H-110" strokeWidth={8} /> : <><circle cx={-134 + lx * 10} cy={-296 + ly * 10} r={14} fill="#2a1408" stroke="none" /><circle cx={-139 + lx * 10} cy={-301 + ly * 10} r={5} fill="#fff" stroke="none" /></>}
    <ellipse cx={-84} cy={-232} rx={24} ry={14} fill="#f7915c" stroke="none" opacity={0.6} /><path d="M-60 -346Q-10 -320 -8 -264" fill="none" stroke="#fffbd5" strokeWidth={14} opacity={0.8} />
  </g>
);
/** the ice cream shop on its round base; spin = how far it has turned (degrees) */
export const Shop: React.FC<{t: number; x: number; y: number; s?: number; spin: number; children?: any}> = ({t, x, y, s = 1, spin, children}) => {
  const n = 12, strip = (r: number, y0: number, y1: number, c0: string, c1: string, r2 = r) => [...Array(n)].map((_, i) => { const a = (i * 360) / n + (spin % 60), p = (q: number) => Math.sin((q * Math.PI) / 180), v = (q: number) => Math.cos((q * Math.PI) / 180) > 0; const m = ((a % 360) + 360) % 360, m1 = m + 30; if (!v(m) && !v(m1)) return null; const A = v(m) ? p(m) : -1, B = v(m1) ? p(m1) : 1, yo = (q: number) => 24 * Math.sqrt(Math.max(0, 1 - q * q)); return <path key={i} d={`M${A * r} ${y0 + yo(A) * 0.8}L${B * r} ${y0 + yo(B) * 0.8}L${B * r2} ${y1 + yo(B)}L${A * r2} ${y1 + yo(A)}Z`} fill={i % 2 ? c0 : c1} stroke={INK} strokeWidth={3} />; });
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <ellipse cy={20} rx={262} ry={34} fill="#5a5a86" opacity={0.3} /><ellipse cy={6} rx={248} ry={32} fill="#e9d6ae" stroke={INK} strokeWidth={6} />
      <path d="M-206 -330H206V-160H-206Z" fill="#cdeef4" /><path d="M-206 -330H206V-300H-206Z" fill="#7fb9c9" opacity={0.6} />
      {[-120, -40, 40, 120].map((k, i) => { const q = ((k + spin * 2.2) % 400 + 400) % 400 - 200; return <g key={i} transform={`translate(${q} -170)`}><path d="M-22 -44L0 0L22 -44Z" fill="#e8b36a" stroke={INK} strokeWidth={4} /><circle cy={-58} r={25} fill={['#ff9db0', '#9fe0c0', '#ffe08a', '#c9b0f5'][i]} stroke={INK} strokeWidth={4} /></g>; })}
      {[-206, 206].map((k) => <rect key={k} x={k - 9} y={-350} width={18} height={350} fill="url(#cWhite)" stroke={INK} strokeWidth={5} />)}
      {children}
      {strip(214, -160, 0, '#ffffff', '#59c7d4')}<path d="M-232 -176Q0 -140 232 -176V-154Q0 -114 -232 -154Z" fill="url(#cWood)" stroke={INK} strokeWidth={6} />
      {strip(110, -460, -330, '#ffffff', '#f2705c', 262)}
      <g transform={`translate(0 -460) rotate(${sn(t, 0.7) * 4})`}><path d="M-52 -84L0 16L52 -84Z" fill="#e8b36a" stroke={INK} strokeWidth={6} /><path d="M-30 -84L14 -8M0 -84L30 -34M30 -84L-14 -8M0 -84L-30 -34" stroke="#b87a3e" strokeWidth={4} /><circle cy={-118} r={62} fill="#ff9db0" stroke={INK} strokeWidth={6} /><path d="M-40 -140Q-26 -166 0 -166" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.8} /></g>
    </g>
  );
};
export const Scoop: React.FC<{x: number; y: number; r?: number; c: string; a?: number}> = ({x, y, r = 34, c, a = 0}) => <g transform={`translate(${x} ${y}) rotate(${a})`}><path d={`M${-r * 0.86} ${r * 0.2}L0 ${r * 2.5}L${r * 0.86} ${r * 0.2}Z`} fill="#e8b36a" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d={`M${-r * 0.4} ${r * 0.5}L${r * 0.36} ${r * 1.6}M${r * 0.4} ${r * 0.5}L${-r * 0.36} ${r * 1.6}`} stroke="#b87a3e" strokeWidth={4} /><path d={`M${-r} 4A${r} ${r} 0 1 1 ${r} 4Q${r * 0.8} ${r * 0.7} ${r * 0.4} ${r * 0.3}Q0 ${r * 0.9} ${-r * 0.4} ${r * 0.35}Q${-r * 0.8} ${r * 0.7} ${-r} 4Z`} fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d={`M${-r * 0.6} ${-r * 0.35}Q${-r * 0.3} ${-r * 0.75} 0 ${-r * 0.75}`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.8} /></g>;

/** a blown-up swim ring with a white floor: "order" and the number */
export const SwimRing: React.FC<{t: number; x: number; y: number; s?: number; n: number; word?: number; hop?: number; a?: number}> = ({t, x, y, s = 1, n, word = 0, hop = 0, a = 0}) => (
  <g data-ring={n} transform={`translate(${x} ${y}) rotate(${a + sn(t, 3.4) * 2}) scale(${s * (1 + 0.14 * hop)} ${s * (1 - 0.08 * hop)})`}>
    <circle r={206} cx={8} cy={18} fill="#46467a" opacity={0.22} /><circle r={150} fill="#fffdf4" />
    {[...Array(10)].map((_, i) => { const p = (r: number, q: number) => `${r * Math.cos(q)} ${r * Math.sin(q)}`, a0 = (i * 36 * Math.PI) / 180, a1 = a0 + (36 * Math.PI) / 180; return <path key={i} d={`M${p(142, a0)}L${p(200, a0)}A200 200 0 0 1 ${p(200, a1)}L${p(142, a1)}A142 142 0 0 0 ${p(142, a0)}Z`} fill={i % 2 ? '#fffaf0' : '#f2705c'} />; })}
    <circle r={200} fill="none" stroke={INK} strokeWidth={7} /><circle r={142} fill="none" stroke={INK} strokeWidth={6} /><circle r={180} fill="none" stroke="#fff" strokeWidth={11} strokeDasharray="230 900" strokeDashoffset={-560} strokeLinecap="round" opacity={0.8} />
    {word > 0 && <g transform={`translate(0 -58) scale(${word})`}><Txt x={0} y={22} s={70} c="#1f5f8e">order</Txt></g>}
    {n > 0 && <Txt x={0} y={word > 0 ? mix(56, 100, cl(word)) : 56} s={mix(170, 136, cl(word))} c="#d8432c">{n}</Txt>}
  </g>
);
/** a cloth banner tied between two palms, with one word group on it */
export const Banner: React.FC<{t: number; a: number; x0: number; x1: number; y: number; children: string; s?: number}> = ({t, a, x0, x1, y, children, s = 118}) => {
  if (t < a) return null;
  const p = pr(t, a, a + 0.55, eo), w = (x1 - x0) * 0.84, cx = (x0 + x1) / 2, h = 176, f = (k: number) => Math.sin(t * 3.2 + k * 5) * 6, T = -h / 2, d = `M${-w / 2} ${T}Q0 ${T + 34 + f(0)} ${w / 2} ${T}L${w / 2} ${-T}Q${w * 0.28} ${-T + 30 + f(1)} 0 ${-T + 30 + f(0.4)}T${-w / 2} ${-T}Z`;
  return (
    <g>
      {[[x0, cx - (w / 2) * p], [x1, cx + (w / 2) * p]].map(([q, e], i) => <g key={i} opacity={p}>{[-1, 1].map((k) => <path key={k} d={`M${q} ${y + k * 40}L${e} ${y + k * (h / 2 - 8)}`} stroke={INK} strokeWidth={8} />)}{[-1, 1].map((k) => <path key={k} d={`M${q} ${y + k * 40}L${e} ${y + k * (h / 2 - 8)}`} stroke="#e6c48d" strokeWidth={3.5} />)}</g>)}
      <g transform={`translate(${cx} ${y}) scale(${p} 1)`}>
        <path d={d} transform="translate(6 16)" fill="#46467a" opacity={0.2} /><path d={d} fill="#fffaf0" stroke={INK} strokeWidth={6.5} strokeLinejoin="round" />
        <path d={`M${-w / 2 + 16} ${T + 18}Q0 ${T + 50 + f(0)} ${w / 2 - 16} ${T + 18}M${-w / 2 + 16} ${-T - 14}Q${-w * 0.25} ${-T + 14} 0 ${-T + 14 + f(0.4)}T${w / 2 - 16} ${-T - 14}`} fill="none" stroke="#f2705c" strokeWidth={9} strokeLinecap="round" />
        <Txt x={0} y={49} s={s * 0.94} c="#1f5f8e">{children}</Txt>
      </g>
    </g>
  );
};

/* ==== the paper copy of the lid, which can be folded ==== */
/** line = the angle of the fold line (0 = upright); fold = 0..1; miss = 0..1 the parts that do not match glow */
export const PaperLid: React.FC<{t: number; x: number; y: number; R: number; line: number; fold: number; miss: number; crease?: number; mood?: 'proud' | 'oops' | 'calm'; id?: string}> = ({t, x, y, R, line, fold, miss, crease = 0, mood = 'calm', id = 'pl'}) => {
  const c = Math.cos(fold * Math.PI), d = lidPath(R), B = R * 1.3, over = c < 0;
  // the fold line is upright in the turned frame; the right half swings over onto the left half
  const half = <g transform={`scale(${Math.abs(c) < 0.04 ? 0.04 * (c < 0 ? -1 : 1) : c} 1)`}><g clipPath={`url(#${id}r)`}><g transform={`rotate(${-line})`}><path d={d} fill={over ? 'url(#cBlue)' : 'url(#cYel)'} stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g></g>{!over && <path d={`M0 ${-R * 0.24}V${R * 0.24}`} stroke="none" />}</g>;
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <clipPath id={id + 'l'}><rect x={-B} y={-B} width={B} height={2 * B} /></clipPath><clipPath id={id + 'r'}><rect x={0} y={-B} width={B} height={2 * B} /></clipPath>
        <mask id={id + 'm'} maskUnits="userSpaceOnUse" x={-B} y={-B} width={B} height={2 * B}><rect x={-B} y={-B} width={B} height={2 * B} fill="#fff" /><g transform={`rotate(${-line})`}><path d={d} fill="#000" /></g></mask>
        <mask id={id + 'n'} maskUnits="userSpaceOnUse" x={-B} y={-B} width={B} height={2 * B}><rect x={-B} y={-B} width={B} height={2 * B} fill="#fff" /><g transform={`scale(-1 1) rotate(${-line})`}><path d={d} fill="#000" /></g></mask>
      </defs>
      <g transform={`rotate(${line})`}>
        <g clipPath={`url(#${id}l)`}><g transform={`rotate(${-line})`}><path d={d} fill="url(#cYel)" stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g></g>
        {half}
        {miss > 0 && over && (
          <g opacity={miss}>
            <g mask={`url(#${id}m)`}><g transform={`scale(-1 1) rotate(${-line})`}><path d={d} fill="#ff5a3c" stroke={INK} strokeWidth={6} /></g></g>
            <g mask={`url(#${id}n)`}><g clipPath={`url(#${id}l)`}><g transform={`rotate(${-line})`}><path d={d} fill="#ff5a3c" stroke={INK} strokeWidth={6} /></g></g></g>
          </g>
        )}
        {crease > 0 && <g opacity={crease}><path d={`M0 ${-R * 1.12}V${R * 1.12}`} stroke="#fff" strokeWidth={11} strokeLinecap="round" /><path d={`M0 ${-R * 1.12}V${R * 1.12}`} stroke="#1f5f8e" strokeWidth={6} strokeDasharray="24 17" strokeLinecap="round" /></g>}
      </g>
      {fold < 0.02 && (
        <g stroke={INK} strokeLinecap="round">
          {[-1, 1].map((k) => mood === 'proud' ? <path key={k} d={`M${k * R * 0.11 - R * 0.055} ${-R * 0.02}Q${k * R * 0.11} ${-R * 0.1} ${k * R * 0.11 + R * 0.055} ${-R * 0.02}`} fill="none" strokeWidth={6} /> : <g key={k}><circle cx={k * R * 0.11} cy={-R * 0.05} r={R * 0.068} fill="#fff" strokeWidth={4.5} /><circle cx={k * R * 0.11 + (mood === 'oops' ? R * 0.03 : 0)} cy={-R * 0.05 + (mood === 'oops' ? R * 0.025 : 0)} r={R * 0.034} fill={INK} stroke="none" /></g>)}
          {mood === 'oops' && [-1, 1].map((k) => <ellipse key={k} cx={k * R * 0.17} cy={R * 0.055} rx={R * 0.04} ry={R * 0.026} fill="#ff6a5a" stroke="none" opacity={0.8} />)}
          <path d={mood === 'oops' ? `M${-R * 0.06} ${R * 0.1}q${R * 0.03} ${-R * 0.04} ${R * 0.06} 0t${R * 0.06} 0` : `M${-R * 0.07} ${R * 0.06}Q0 ${R * 0.14} ${R * 0.07} ${R * 0.06}`} fill="none" strokeWidth={6} />
        </g>
      )}
    </g>
  );
};

/* ==== the tiled wall with the screen's outline cut into it ==== */
export const OUTLINE = {x: 960, y: 540, w: 960, h: 540};
export const Wall: React.FC<{t: number; glow?: number; c?: string}> = ({t, glow = 0, c = '#fff3a0'}) => {
  const S = 96, {x, y, w, h} = OUTLINE;
  return (
    <g>
      <rect x={-200} y={-200} width={2320} height={1480} fill="#7cc6e6" />
      {[...Array(24)].map((_, i) => [...Array(15)].map((_, j) => { const q = rnd(i * 17 + j * 3); return <rect key={i + '_' + j} x={-192 + i * S + 4} y={-180 + j * S + 4} width={S - 8} height={S - 8} rx={9} fill={q < 0.33 ? '#8fd3ee' : q < 0.66 ? '#a3dff3' : q < 0.92 ? '#83cbea' : '#c4eef8'} />; }))}
      <g opacity={0.3} fill="#fff"><path d="M-200 700L700 -200H1000L-200 1000Z" /><path d="M-200 1160L1160 -200H1230L-200 1230Z" /><path d="M1100 1280L2120 260V560L1400 1280Z" /></g>
      {[[70, 60, 0], [1850, 70, 1], [60, 1000, 2], [1860, 1010, 3]].map(([X, Y, i]) => <g key={i} transform={`translate(${X} ${Y}) rotate(${sn(t, 4, i * 0.2) * 4})`}>{[...Array(7)].map((_, k) => <g key={k} transform={`rotate(${k * 51 + i * 20})`}><path d="M0 0Q34 -46 0 -118Q-34 -46 0 0Z" fill={k % 2 ? '#4fae5c' : '#74c765'} stroke="#2a6a3a" strokeWidth={4} /></g>)}{[...Array(5)].map((_, k) => <circle key={k} cx={Math.cos(k * 1.256) * 17} cy={Math.sin(k * 1.256) * 17} r={15} fill="#ffd23f" stroke="#b9780f" strokeWidth={3.5} />)}<circle r={11} fill="#f2705c" /></g>)}
      {glow > 0 && <rect x={x - w / 2 - 24} y={y - h / 2 - 24} width={w + 48} height={h + 48} rx={14} fill={c} opacity={0.9 * glow} />}
      <rect x={x - w / 2 - 10} y={y - h / 2 - 10} width={w + 20} height={h + 20} fill="#e9f9ff" stroke="#235f82" strokeWidth={5} />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} fill="#2f7fa8" /><path d={`M${x - w / 2} ${y + h / 2}V${y - h / 2}H${x + w / 2}L${x + w / 2 - 16} ${y - h / 2 + 22}H${x - w / 2 + 16}V${y + h / 2 - 8}Z`} fill="#1d5f84" />
    </g>
  );
};
export const Shades: React.FC = () => <g stroke={OUT} strokeWidth={5} strokeLinejoin="round"><path d="M-66 -34H-8Q-4 6 -36 6Q-68 6 -66 -34ZM8 -34H66Q68 6 36 6Q4 6 8 -34Z" fill="#22314f" /><path d="M-10 -28H10M-52 -26L-40 -26M22 -26H34" stroke="#fff" opacity={0.7} /></g>;
export {ei, eo, eio, armPath};
