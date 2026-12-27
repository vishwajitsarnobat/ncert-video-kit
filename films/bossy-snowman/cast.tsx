// The cast, props and places of this film. People and places are painted (pictures.json); Mister Thanda, his hat and sign,
// the tower, the Sun, every shadow, the mole and the clock's bird are drawn here, so they can act and stay the same.
import React from 'react';
import {Glow, Pic, back, cl, ei, eio, eo, hOf, kf, mix, pr, rnd, sc, sn, type Mood, type P, type View} from '@kit';
import {LensEyes, PaintedFace} from './faces';
import {HEADS, LENSES} from './heads';
import {CREAM, INK, Txt} from './text';
import {TB, TH, TT, TX, band, cast, handsAt, hull, shadeAt, sunAt, tipAt, type Pt} from './sky';

export const lin = (x: number) => x;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** 0 → 1 → 0 between a and b */
export const bump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));
/** a wobble that dies away after moment a */
export const boing = (t: number, a: number, size = 1, fast = 26) => (t < a ? 0 : Math.sin((t - a) * fast) * size * Math.exp(-(t - a) * 6));
export const COLD = '#4a6288', SHADE = '#23467e';
const poly = (p: Pt[]) => 'M' + p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L') + 'Z';

/* ---- colours, one <Paint/> in every scene ---- */
const G2: React.FC<{id: string; c: string[]}> = ({id, c}) => (
  <radialGradient id={id} cx=".36" cy=".26" r=".9">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</radialGradient>
);
const V2: React.FC<{id: string; c: string[]}> = ({id, c}) => (
  <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</linearGradient>
);
const H2: React.FC<{id: string; c: string[]}> = ({id, c}) => (
  <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</linearGradient>
);
export const Paint: React.FC = () => (
  <defs>
    <G2 id="cSnow" c={['#ffffff', '#f1f8ff', '#b7d1ee']} />
    <H2 id="cHat" c={['#4a5fa6', '#2f3f7c', '#1e2a58']} />
    <V2 id="cWood" c={['#e2a866', '#c07f42', '#95592b']} />
    <H2 id="cPole" c={['#d99a58', '#a86c36', '#7c4a22']} />
    <G2 id="cBoot" c={['#ffe27a', '#f5b52c', '#c97f12']} />
    <V2 id="cCarrot" c={['#ffb255', '#f28322', '#cc5d12']} />
    <G2 id="cPump" c={['#ffc06a', '#f28a26', '#c4570f']} />
    <H2 id="cGold" c={['#fff3b8', '#f8cd4e', '#c98a1c']} />
    <G2 id="cDrop" c={['#ffffff', '#a8e0fb', '#4aa3dc']} />
    <G2 id="cMole" c={['#a98b82', '#7d625c', '#54403e']} />
    <G2 id="cSoil" c={['#b98a5a', '#94653a', '#6b4424']} />
    <V2 id="cPan" c={['#e3ebf2', '#a9bac8', '#6d8193']} />
    <H2 id="cWall" c={['#fbe3b4', '#f1c98a', '#d29c5a']} />
    <H2 id="cWallE" c={['#d29c5a', '#f1c98a', '#fbe3b4']} />
    <V2 id="cRoof" c={['#f07b5c', '#d5523c', '#a93a2c']} />
    <G2 id="cSun" c={['#fffbd6', '#ffe066', '#ffb52e']} />
    <G2 id="cBird" c={['#6fc3e8', '#2f8cc4', '#1c5f94']} />
    <G2 id="cFace" c={['#ffffff', '#fff8e6', '#f0dfb8']} />
  </defs>
);

/* ---- painted places and painted people ---- */
const pin = (v: View) => {
  const z = Math.max(1.02, v.z);
  return {z, cx: 960 + cl(v.cx - 960, -(1050 - 960 / z), 1050 - 960 / z), cy: 540 + cl(v.cy - 540, -(588 - 540 / z), 588 - 540 / z)};
};
/** a painted place with the action pinned to it, so feet and floors never slide apart. blur = its soft copy, for close-ups */
export const Set: React.FC<{id: string; v: View; blur?: number; children?: any; flip?: boolean}> = ({id, v, blur = 0, children, flip}) => {
  const f = pin(v);
  return (
    <g transform={`translate(960 540) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>
      <g transform={flip ? 'translate(1920 0) scale(-1 1)' : undefined}>
        {blur < 1 && <Pic id={id} x={-96} y={-54} w={2112} />}
        {blur > 0 && <Pic id={id + '_blur'} x={-96} y={-54} w={2112} op={blur} />}
      </g>
      {children}
    </g>
  );
};
export const spot = (v: View, x: number, y: number): P => { const f = pin(v); return [960 + (x - f.cx) * f.z, 540 + (y - f.cy) * f.z]; };

export type Who = 'tired' | 'alarm' | 'hips' | 'think' | 'point' | 'hide' | 'laugh' | 'judge' | 'judgebend' | 'judgecup' | 'guesta' | 'guestb' | 'guestc' | 'guestd';
const FOOT: Record<Who, P> = {tired: [305, 1070], alarm: [425, 1194], hips: [298, 1233], think: [305, 1050], point: [440, 1091], hide: [182, 1232], laugh: [242, 1233], judge: [311, 1379], judgebend: [450, 1207], judgecup: [429, 1359], guesta: [250, 1249], guestb: [342, 1279], guestc: [245, 1211], guestd: [193, 1083]};
const SIZE = (id: Who) => (id.startsWith('judge') || /guest[abc]/.test(id) ? 1 : id === 'guestd' ? 0.85 : 0.8);
/** x,y = the ground between the feet; gh = how tall the judge would stand there, so everybody keeps their size.
 *  Nobody travels: they act with lean (degrees, the feet stay flat) and dip (0..1, the knees give). was, since = the mood before */
export const Kid: React.FC<{t: number; id: Who; x: number; y: number; gh: number; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; lean?: number; dip?: number; seed?: number; flip?: boolean; wide?: number; face?: boolean}> = ({t, id, x, y, gh, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0, lean = 0, dip = 0, seed = 0.5, flip, wide = 1}) => {
  const W = 1 / sc(id, 1), k = (gh / 1379) * SIZE(id), d = flip ? -1 : 1, [fx, fy] = FOOT[id];
  return (
    <g transform={`translate(${x} ${y}) skewX(${-lean}) scale(${d * k * (1 + dip * 0.3)} ${k * (1 - dip) * (1 + sn(t, 2.8, seed) * 0.003)}) translate(${-fx} ${-fy})`}>
      <Pic id={id} x={0} y={0} w={W} />
      {HEADS[id] ? <PaintedFace t={t} head={HEADS[id]} mood={mood} was={was} p={pr(t, since, since + 0.22, eio)} lx={lx * d} ly={ly} seed={seed} /> : <LensEyes t={t} {...LENSES[id]} lx={lx * d} ly={ly} wide={wide} seed={seed} />}
    </g>
  );
};
/** where a pixel of a person's picture lands */
export const at = (id: Who, x: number, y: number, gh: number, px: number, py: number, lean = 0, dip = 0, flip = false): P => {
  const k = (gh / 1379) * SIZE(id), [fx, fy] = FOOT[id], h = (fy - py) * k * (1 - dip);
  return [x + (flip ? -1 : 1) * (px - fx) * k * (1 + dip * 0.3) + h * Math.tan((lean * Math.PI) / 180), y - h];
};
/** a soft shadow right under something, for the shade and for midday */
export const Under: React.FC<{x: number; y: number; r: number; o?: number}> = ({x, y, r, o = 0.28}) => <ellipse cx={x} cy={y} rx={r} ry={r * 0.17} fill={SHADE} opacity={o} />;

/* ---- the hat: always the same size. 0,0 = the middle of the brim ---- */
export const Hat: React.FC<{t: number; a?: number; sq?: number; puff?: number}> = ({t, a = 0, sq = 0, puff = 0}) => (
  <g transform={`rotate(${a}) scale(${1 + sq * 0.5 + puff * 0.06} ${1 - sq + puff * 0.16})`} strokeLinejoin="round">
    <path d="M-62 2Q-58 -60 -70 -134Q0 -152 70 -134Q58 -60 62 2Q0 18 -62 2Z" fill="url(#cHat)" stroke="#17214a" strokeWidth={5.5} />
    <ellipse cx={0} cy={-137} rx={69} ry={11} fill="#5b70b8" stroke="#17214a" strokeWidth={4} />
    <path d="M-63 -14Q-61 -34 -62 -46Q0 -32 62 -46Q61 -34 63 -14Q0 2 -63 -14Z" fill="#ef6a52" stroke="#17214a" strokeWidth={4} />
    <path d="M-46 -60Q-46 -96 -52 -124" stroke="#8ea2e4" strokeWidth={8} opacity={0.6} fill="none" strokeLinecap="round" />
    <path d="M-106 4Q-60 -10 0 -8Q60 -10 106 4Q112 18 60 22Q0 28 -60 22Q-112 18 -106 4Z" fill="url(#cHat)" stroke="#17214a" strokeWidth={5.5} />
    <path d="M-94 6Q-50 -1 -10 -1" stroke="#8ea2e4" strokeWidth={5} opacity={0.6} fill="none" strokeLinecap="round" />
    {/* a flower that nods */}
    <g transform={`translate(44 -38) rotate(${sn(t, 1.9) * 7})`}>
      <path d="M0 0Q8 -24 4 -42" stroke="#4f9a4a" strokeWidth={5} fill="none" />
      {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={4} cy={-56} rx={8} ry={13} fill="#fff" stroke="#17214a" strokeWidth={2.4} transform={`rotate(${i * 72} 4 -44)`} />)}
      <circle cx={4} cy={-44} r={7} fill="#ffc93c" stroke="#17214a" strokeWidth={2.4} />
    </g>
  </g>
);
/** a drop of water, tip up. r = its size */
export const Drop: React.FC<{x: number; y: number; r: number; o?: number; face?: boolean}> = ({x, y, r, o = 1}) =>
  r <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${r / 20})`} opacity={o}>
      <path d="M0 -30Q18 -6 18 7A18 18 0 0 1 -18 7Q-18 -6 0 -30Z" fill="url(#cDrop)" stroke="#2f78ad" strokeWidth={3.5} />
      <ellipse cx={-6} cy={4} rx={4} ry={7} fill="#fff" opacity={0.9} />
    </g>
  );

/* ---- Mister Thanda ---- */
type Look = {lid: number; tilt: number; lift: number; odd?: number; mouth: 'smug' | 'flat' | 'o' | 'smile' | 'open' | 'wave' | 'grin'; shut?: 'down' | 'up'; dot?: number};
const FEEL = {
  smug: {lid: 0.36, tilt: 4, lift: 2, odd: 9, mouth: 'smug'},
  proud: {lid: 1, tilt: -4, lift: 9, mouth: 'smug', shut: 'down'},
  calm: {lid: 0.08, tilt: 0, lift: 2, mouth: 'smile'},
  shock: {lid: 0, tilt: -8, lift: 15, mouth: 'o', dot: 0.6},
  cross: {lid: 0.3, tilt: 20, lift: -3, mouth: 'flat'},
  worry: {lid: 0, tilt: -20, lift: 7, mouth: 'wave', dot: 0.8},
  shout: {lid: 0.12, tilt: 18, lift: 1, mouth: 'open'},
  bliss: {lid: 1, tilt: -10, lift: 9, mouth: 'grin', shut: 'up'},
  joy: {lid: 0, tilt: -6, lift: 9, mouth: 'grin'},
} satisfies Record<string, Look>;
export type Feel = keyof typeof FEEL;
/** sizes for a snowman of size k (1 = as big as he ever was). His feet stand on 0,0; boots and hat do not depend on k. */
export const geo = (k: number) => {
  const r1 = 130 * k, r2 = 94 * k ** 0.92, r3 = 86 * k ** 0.52, y1 = -26 - r1 * 0.92, y2 = y1 - r1 * 0.8 - r2 * 0.62, y3 = y2 - r2 * 0.72 - r3 * 0.72;
  return {r1, r2, r3, y1, y2, y3, brim: y3 - r3 * 0.55 - 25, sh: [r2 * 0.86, y2 - r2 * 0.2] as P};
};
/** how high the brim sits. hat: 0 = on top, 1 = down over his eyes, 1.2 = on his shoulders */
export const hatY = (k: number, hat: number) => { const g = geo(k); return g.brim + hat * (g.r3 * 1.1 + g.r2 * 0.3 + 22); };
type Arm = {to?: P; world?: P; el?: P};
export const Thanda: React.FC<{
  t: number; x: number; y: number; s?: number; k: number; feel?: Feel; lx?: number; ly?: number; dir?: number;
  L?: Arm; R?: Arm; fold?: number; hat?: number; hatA?: number; hatLift?: number; puff?: number; sq?: number; lean?: number; a?: number;
  shade?: number; lit?: number | null; side?: number; hang?: number; wet?: number; rise?: number | null; back?: boolean; seed?: number; cool?: number;
}> = ({t, x, y, s = 1, k, feel = 'smug', lx = 0, ly = 0, dir = 1, L = {}, R = {}, fold = 0, hat = 0, hatA = 0, hatLift = 0, puff = 0, sq = 0, lean = 0, a = 0, shade = 0, lit = null, side = -1, hang = 0, wet = 0, rise = null, back: away = false, seed = 0}) => {
  const id = React.useId().replace(/\W/g, ''), g = geo(k), f: Look = FEEL[feel], {r1, r2, r3, y1, y2, y3} = g, thick = 7 + 4 * k;
  const breath = 1 + sn(t, 2.6, seed) * 0.008;
  const local = (p: P): P => [((p[0] - x) / s + Math.tan((lean * Math.PI) / 180) * ((p[1] - y) / s)) / (1 + sq * 0.6), (p[1] - y) / s / (1 - sq)]; // undoes the lean and the squash, so a hand stays on what it holds
  const arm = (d: number, q: Arm, front: boolean) => {
    const from: P = [d * g.sh[0], g.sh[1]], rest: P = [d * (r2 + 52 * mix(0.6, 1, k)), y2 + r2 * 0.75 + 12], crossed: P = [-d * r2 * 0.5, y2 + r2 * 0.12 + (d > 0 ? 10 : -6)];
    const h0 = q.world ? local(q.world) : q.to || rest, h: P = [mix(h0[0], crossed[0], fold), mix(h0[1], crossed[1], fold)];
    const m: P = q.el || [mix(from[0], h[0], 0.5) + d * mix(26, 0, 0) * (0.5 + k * 0.5), mix(from[1], h[1], 0.5) + 20 * (0.4 + k)], e: P = [mix(m[0], d * r2 * 1.32, fold), mix(m[1], y2 + r2 * 0.62, fold)];
    const u = Math.atan2(h[1] - e[1], h[0] - e[0]), n = 15 + 9 * k, fan = [-0.62, 0, 0.62].map((w) => `M${h[0]} ${h[1]}l${Math.cos(u + w) * n} ${Math.sin(u + w) * n}`).join(''), path = `M${from[0]} ${from[1]}Q${e[0]} ${e[1]} ${h[0]} ${h[1]}${fan}`;
    return front === (fold > 0.5 || !!q.world || !!q.to) ? <g key={d} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={path} stroke={INK} strokeWidth={thick + 6} /><path d={path} stroke="#9a6638" strokeWidth={thick} /><path d={`M${from[0]} ${from[1] - 2}Q${e[0]} ${e[1] - 2} ${h[0]} ${h[1] - 2}`} stroke="#d09a62" strokeWidth={thick * 0.3} /></g> : null;
  };
  const boot = (d: number) => <path key={d} transform={`translate(${d * Math.max(31, r1 * 0.46)} 0) scale(${d} 1)`} d="M-20 -52H16V-30Q42 -28 44 -8Q44 1 34 1H-20Q-27 0 -26 -10Z" fill="url(#cBoot)" stroke={INK} strokeWidth={5.5} strokeLinejoin="round" />;
  const hy = hatY(k, hat) - hatLift, hx = Math.sin((lean * Math.PI) / 180) * 6;
  const ball = (cy: number, r: number, q: number) => <g key={cy}><ellipse cx={0} cy={cy} rx={r * breath} ry={r * 0.97} fill="url(#cSnow)" stroke={COLD} strokeWidth={5.5} /><path d={`M${-r * 0.62} ${cy + r * 0.52}Q0 ${cy + r * 0.98} ${r * 0.72} ${cy + r * 0.38}`} fill="none" stroke="#a9c6e6" strokeWidth={r * 0.13} opacity={0.55} strokeLinecap="round" />{q > 0 && <ellipse cx={-r * 0.42} cy={cy - r * 0.45} rx={r * 0.2} ry={r * 0.11} fill="#fff" transform={`rotate(-34 ${-r * 0.42} ${cy - r * 0.45})`} />}</g>;
  const e = r3 * 0.235, ex = r3 * 0.34, ey = y3 - r3 * 0.06, lw = 3 + 1.6 * k, nx = dir * r3 * 0.04, ny = y3 + r3 * 0.27, nl = r3 * 0.95, my = y3 + r3 * 0.62;
  const mouth = {
    smug: `M${-r3 * 0.26} ${my}Q${r3 * 0.06} ${my + r3 * 0.16} ${r3 * 0.32} ${my - r3 * 0.12}`, flat: `M${-r3 * 0.24} ${my + 2}Q0 ${my - r3 * 0.1} ${r3 * 0.24} ${my + 3}`,
    smile: `M${-r3 * 0.28} ${my - 2}Q0 ${my + r3 * 0.24} ${r3 * 0.28} ${my - 2}`, wave: `M${-r3 * 0.28} ${my + 3}q${r3 * 0.09} ${-r3 * 0.13} ${r3 * 0.19} 0t${r3 * 0.19} 0t${r3 * 0.18} 0`, o: '', open: '', grin: '',
  }[f.mouth];
  const cover = <g><ellipse cx={0} cy={y1} rx={r1 + 2} ry={r1} /><ellipse cx={0} cy={y2} rx={r2 + 2} ry={r2} /><circle cx={0} cy={y3} r={r3 + 2} /></g>;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a}) skewX(${-lean}) scale(${1 + sq * 0.6} ${1 - sq})`}>
      <clipPath id={`b${id}`}>{cover.props.children}</clipPath>
      {[-1, 1].map(boot)}
      {arm(-1, L, false)}{arm(1, R, false)}
      {ball(y1, r1, 1)}
      {!away && [0.1, -0.42].map((q, i) => <circle key={i} cx={2} cy={y1 + r1 * q} r={5 + 5 * k} fill="#2b3350" stroke="#131a30" strokeWidth={2} />)}
      {ball(y2, r2, 1)}
      {!away && [0.45, 0].map((q, i) => <circle key={i} cx={2} cy={y2 + r2 * q} r={4 + 5 * k} fill="#2b3350" stroke="#131a30" strokeWidth={2} />)}
      {ball(y3, r3, 0)}
      {/* the scarf */}
      <g stroke="#125a55" strokeWidth={4} strokeLinejoin="round">
        <path d={`M${r2 * 0.34} ${y3 + r3 * 0.95}q${16 + 12 * k + sn(t, 1.7) * 5} ${22 * (0.5 + k)} ${10 + sn(t, 1.7, 0.1) * 7} ${70 * (0.35 + k * 0.65)}l${-(20 + 10 * k)} ${-4}q4 ${-26 * (0.5 + k)} ${-14} ${-50 * (0.4 + k * 0.6)}Z`} fill="#24a196" />
        <path d={`M${-r2 * 0.72} ${y3 + r3 * 0.68}Q0 ${y3 + r3 * 1.12} ${r2 * 0.72} ${y3 + r3 * 0.68}L${r2 * 0.74} ${y3 + r3 * 0.98}Q0 ${y3 + r3 * 1.48} ${-r2 * 0.74} ${y3 + r3 * 0.98}Z`} fill="#35bdb0" />
      </g>
      {!away && (
        <g strokeLinecap="round" strokeLinejoin="round">
          {[-1, 1].map((d) => {
            const X = d * ex, dot = e * 0.55 * (f.dot ?? 1), c = `${id}${d > 0 ? 'r' : 'l'}`;
            const wink = f.shut ? 1 : Math.max(0, Math.sin(cl((((t + seed) % 3.7) - 3.5) / 0.2) * Math.PI));
            const lid = Math.max(f.lid, wink);
            return (
              <g key={d}>
                {lid > 0.93 ? (
                  <path d={f.shut === 'up' ? `M${X - e} ${ey + e * 0.4}Q${X} ${ey - e * 0.9} ${X + e} ${ey + e * 0.4}` : `M${X - e} ${ey}Q${X} ${ey + e * 0.9} ${X + e} ${ey}`} fill="none" stroke="#1c2440" strokeWidth={lw + 1.5} />
                ) : (
                  <g>
                    <clipPath id={`e${c}`}><ellipse cx={X} cy={ey} rx={e} ry={e * 1.3} /></clipPath>
                    <ellipse cx={X} cy={ey} rx={e} ry={e * 1.3} fill="#fffef8" stroke="#1c2440" strokeWidth={lw} />
                    <g clipPath={`url(#e${c})`}>
                      <circle cx={X + cl(lx, -1, 1) * e * 0.45} cy={ey + cl(ly, -1, 1) * e * 0.6} r={dot} fill="#1c2440" />
                      <circle cx={X + cl(lx, -1, 1) * e * 0.45 - dot * 0.3} cy={ey + cl(ly, -1, 1) * e * 0.6 - dot * 0.35} r={dot * 0.32} fill="#fff" />
                      {lid > 0.02 && <path d={`M${X - e * 1.3} ${ey - e * 1.6}H${X + e * 1.3}V${ey - e * 1.3 + e * 2.6 * lid}H${X - e * 1.3}Z`} fill="#d5e6f7" stroke="#1c2440" strokeWidth={lw} />}
                    </g>
                  </g>
                )}
                <path d={`M${-e * 1.15} ${e * 0.15}Q0 ${-e * 0.75} ${e * 1.15} 0l${d * 4} ${-e * 0.5}`} transform={`translate(${X} ${ey - e * 1.75 - (f.lift + (d > 0 ? f.odd || 0 : 0)) * r3 / 74}) rotate(${d * f.tilt * -1 * -1})`} fill="none" stroke={INK} strokeWidth={lw + 4.5} />
              </g>
            );
          })}
          {f.mouth === 'o' && <ellipse cx={0} cy={my + 3} rx={r3 * 0.12} ry={r3 * 0.17} fill="#5c2333" stroke="#1c2440" strokeWidth={lw} />}
          {f.mouth === 'open' && <path d={`M${-r3 * 0.3} ${my - r3 * 0.08}Q0 ${my} ${r3 * 0.3} ${my - r3 * 0.08}Q${r3 * 0.24} ${my + r3 * 0.36} 0 ${my + r3 * 0.36}T${-r3 * 0.3} ${my - r3 * 0.08}Z`} fill="#5c2333" stroke="#1c2440" strokeWidth={lw} />}
          {f.mouth === 'grin' && <path d={`M${-r3 * 0.32} ${my - r3 * 0.08}Q0 ${my + r3 * 0.06} ${r3 * 0.32} ${my - r3 * 0.08}Q${r3 * 0.18} ${my + r3 * 0.26} 0 ${my + r3 * 0.26}T${-r3 * 0.32} ${my - r3 * 0.08}Z`} fill="#fffef8" stroke="#1c2440" strokeWidth={lw} />}
          {mouth && <path d={mouth} fill="none" stroke="#1c2440" strokeWidth={lw + 1} />}
          {/* twig moustache */}
          {[-1, 1].map((d) => <path key={d} d={`M${d * 2} ${y3 + r3 * 0.44}Q${d * r3 * 0.3} ${y3 + r3 * 0.34} ${d * r3 * 0.5} ${y3 + r3 * 0.48}q${d * r3 * 0.16} ${-r3 * 0.02} ${d * r3 * 0.1} ${-r3 * 0.16}`} fill="none" stroke={INK} strokeWidth={lw + 3} />)}
          <path d={`M${nx - dir * r3 * 0.1} ${ny - r3 * 0.15}Q${nx + dir * nl * 0.5} ${ny - r3 * 0.14} ${nx + dir * nl} ${ny + r3 * 0.06}Q${nx + dir * nl * 0.4} ${ny + r3 * 0.16} ${nx - dir * r3 * 0.08} ${ny + r3 * 0.15}Q${nx - dir * r3 * 0.2} ${ny} ${nx - dir * r3 * 0.1} ${ny - r3 * 0.15}Z`} fill="url(#cCarrot)" stroke="#7c3a12" strokeWidth={lw} />
          <path d={`M${nx + dir * nl * 0.26} ${ny - r3 * 0.12}q${dir * 3} ${r3 * 0.1} 0 ${r3 * 0.14}M${nx + dir * nl * 0.5} ${ny + r3 * 0.12}q${dir * 3} ${-r3 * 0.06} 0 ${-r3 * 0.1}`} stroke="#b8551a" strokeWidth={lw * 0.8} fill="none" />
          {hang > 0 && <Drop x={nx + dir * nl * 0.97} y={ny + r3 * 0.06 + 22 * hang} r={(12 + 6 * k) * hang} />}
        </g>
      )}
      {/* blue where he is in the shade; the lit side is cut by the edge of the shade */}
      <g clipPath={`url(#b${id})`}>
        {rise !== null ? <g><rect x={-400} y={mix(0, y3 - r3 - 20, rise)} width={800} height={960} fill={SHADE} opacity={0.24} /><path d={`M-400 ${mix(0, y3 - r3 - 20, rise)}H400`} stroke="#fff4b0" strokeWidth={9} opacity={rise > 0.02 && rise < 0.97 ? 0.8 : 0} /></g> : lit === null ? <rect x={-400} y={-900} width={800} height={960} fill={SHADE} opacity={0.24 * shade} /> : <path d={side < 0 ? `M${lit - 40} -900L${lit + 30} 60H500V-900Z` : `M${lit + 40} -900L${lit - 30} 60H-500V-900Z`} fill={SHADE} opacity={0.26} />}
        {lit !== null && <path d={`M${lit - 40} -900L${lit + 30} 60`} stroke="#fff4b0" strokeWidth={14} opacity={0.75} />}
        {wet > 0 && [...Array(9)].map((_, i) => { const q = (t * (0.35 + rnd(i) * 0.3) + rnd(i * 3)) % 1, X = (rnd(i * 7) - 0.5) * r1 * 1.7; return <Drop key={i} x={X} y={mix(y3 + r3, -20, q)} r={(6 + 5 * k) * wet * Math.sin(q * Math.PI)} />; })}
      </g>
      <g transform={`translate(${hx} ${hy})`}><Hat t={t} a={hatA + lean * 0.4} puff={puff} />{(rise ?? shade) > 0.9 && <path d="M-62 2Q-58 -60 -70 -134Q0 -152 70 -134Q58 -60 62 2L106 4Q112 18 60 22Q0 28 -60 22Q-112 18 -106 4Z" transform={`rotate(${hatA + lean * 0.4})`} fill={SHADE} opacity={0.2} />}</g>
      {arm(-1, L, true)}{arm(1, R, true)}
    </g>
  );
};

/* ---- the wooden hammer, held at x,y; a = 0 points up ---- */
export const Mallet: React.FC<{x: number; y: number; a: number; s?: number}> = ({x, y, a, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <rect x={-8} y={-128} width={16} height={158} rx={7} fill="url(#cPole)" stroke={INK} strokeWidth={5} />
    <rect x={-50} y={-164} width={100} height={62} rx={12} fill="url(#cWood)" stroke={INK} strokeWidth={5.5} />
    <path d="M-32 -162V-104M32 -162V-104" stroke="#7c4a22" strokeWidth={6} /><path d="M-22 -150H20" stroke="#ffdca6" strokeWidth={5} opacity={0.7} strokeLinecap="round" />
  </g>
);
/** a blow: up slowly, a stop, down fast. Gives the hand and the angle so that the hammer's head lands on `top` exactly at `hit`. d = 1: the sign is to the right */
export const blow = (t: number, hit: number, top: P, d: number, s: number, low: P, high: P, sink = 0): {hand: P; a: number} => {
  const on: P = [top[0] - d * 133 * s, top[1] - 26 * s], p = pr(t, hit - 0.85, hit - 0.3, back), q = pr(t, hit - 0.12, hit, ei), z = pr(t, hit + 0.25, hit + 0.7);
  const A: P = [mix(low[0], high[0], p), mix(low[1], high[1], p)], B: P = [mix(A[0], on[0], q), mix(A[1], on[1], q) + (t > hit ? sink : 0)];
  return {hand: [mix(B[0], low[0], z), mix(B[1], low[1], z)], a: mix(mix(mix(d * 28, -d * 38, p), d * 90, q) + boing(t, hit, 9), d * 28, z)};
};

/* ---- his sign. x,y = where the post enters the grass; sink 0..1 ---- */
export const SIGN = {w: 430, h: 128, up: 250, down: 118};
export const Sign: React.FC<{t: number; x: number; y: number; s?: number; sink?: number; a?: number; hit?: number; shade?: number; blank?: boolean; glow?: number}> = ({t, x, y, s = 1, sink = 0, a = -3, hit = -9, shade = 0, blank, glow = 0}) => {
  const id = React.useId().replace(/\W/g, ''), drop = sink * SIGN.down, w = SIGN.w, h = SIGN.h;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <clipPath id={id}><rect x={-500} y={-900} width={1000} height={902} /></clipPath>
      {glow > 0 && <Glow x={0} y={-SIGN.up + drop + 60} r={330} c="#fff3a8" o={glow} />}
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(0 ${drop}) rotate(${a + boing(t, hit, 5)})`}>
          <rect x={-15} y={-SIGN.up - 24} width={30} height={420} rx={6} fill="url(#cPole)" stroke={INK} strokeWidth={5.5} />
          <path d={`M${-w / 2} ${-SIGN.up}L${w / 2 - 6} ${-SIGN.up - 7}L${w / 2} ${-SIGN.up + h}L${-w / 2 + 8} ${-SIGN.up + h + 6}Z`} fill="url(#cWood)" stroke={INK} strokeWidth={6} />
          <path d={`M${-w / 2 + 14} ${-SIGN.up + 12}L${w / 2 - 18} ${-SIGN.up + 6}`} stroke="#ffd9a0" strokeWidth={5.5} strokeLinecap="round" opacity={0.8} />
          <path d={`M${-w / 2 + 16} ${-SIGN.up + h - 12}Q-40 ${-SIGN.up + h - 22} 30 ${-SIGN.up + h - 12}T${w / 2 - 20} ${-SIGN.up + h - 16}`} stroke="#7c4a22" strokeWidth={4} fill="none" opacity={0.55} strokeLinecap="round" />
          {[-1, 1].map((d) => <circle key={d} cx={d * (w / 2 - 22)} cy={-SIGN.up + 24} r={6} fill="#7c4a22" />)}
          {!blank && <><Txt x={0} y={-SIGN.up + h / 2 + 28} s={76} c="#5c3315">My shade</Txt><Txt x={0} y={-SIGN.up + h / 2 + 24} s={76} c={CREAM}>My shade</Txt></>}
          {shade > 0 && <path d={`M${-w / 2} ${-SIGN.up}L${w / 2 - 6} ${-SIGN.up - 7}L${w / 2} ${-SIGN.up + h}L${-w / 2 + 8} ${-SIGN.up + h + 6}ZM-15 ${-SIGN.up + h}H15V400H-15Z`} fill={SHADE} opacity={0.2 * shade} />}
        </g>
      </g>
      {/* grass over the foot */}
      {[-34, -20, -6, 8, 22, 36].map((q, i) => <path key={i} d={`M${q} 7q${(i % 2 ? 4 : -5)} -16 ${(i % 2 ? 9 : -8)} -${22 + 9 * rnd(i)}q0 14 ${(i % 2 ? -1 : 2)} ${24}Z`} fill={i % 2 ? '#6fae3c' : '#83c24a'} stroke="#4d8a2c" strokeWidth={2.4} />)}
    </g>
  );
};
/** bits of earth and grass that fly when something is hit */
export const Clods: React.FC<{t: number; a: number; x: number; y: number; s?: number; n?: number}> = ({t, a, x, y, s = 1, n = 14}) => {
  const d = t - a;
  if (d < 0 || d > 1.1) return null;
  return <g>{[...Array(n)].map((_, i) => { const u = (rnd(i * 3) - 0.5) * 900, v = -(380 + rnd(i * 7) * 520), Y = v * d + 1300 * d * d; return Y > 30 ? null : <path key={i} d="M-9 3Q-4 -9 6 -6Q12 2 3 8Z" fill={i % 3 ? '#8a5a32' : '#7cbf45'} stroke={INK} strokeWidth={2.2} transform={`translate(${x + u * d * s} ${y + Y * s}) rotate(${d * 500 * (rnd(i) - 0.5)}) scale(${s * (0.9 + rnd(i * 5) * 0.9)})`} />; })}
    <g opacity={1 - d / 1.1}>{[-1, 1].map((q) => [0, 1, 2].map((i) => <circle key={`${q}${i}`} cx={x + q * (30 + eo(cl(d * 1.4)) * (90 + i * 44)) * s} cy={y - (6 + i * 9) * s} r={(26 - i * 4) * s * (0.6 + d * 0.6)} fill="#fbf0d2" opacity={0.75} />))}</g></g>;
};

/* ---- the mole who lives exactly under the sign ---- */
export const Mole: React.FC<{t: number; x: number; y: number; s?: number; up: number; hill?: number; pan?: number; egg?: number; lx?: number; ly?: number; sour?: boolean; stars?: number; shut?: boolean; a?: number}> = ({t, x, y, s = 1, up, hill = 1, pan = 0, egg = 0, lx = 0, ly = 0, sour, stars = 0, shut, a = 0}) => {
  const id = React.useId().replace(/\W/g, '');
  if (hill <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <g transform={`scale(${1 + (1 - hill) * 0.3} ${hill})`}>
        <ellipse cx={0} cy={4} rx={118} ry={17} fill={SHADE} opacity={0.22} />
        <path d="M-104 6Q-84 -20 -62 -30Q-52 -50 0 -52Q52 -50 62 -30Q86 -20 104 6Q0 20 -104 6Z" fill="url(#cSoil)" stroke={INK} strokeWidth={5.5} />
        <ellipse cx={0} cy={-46} rx={46} ry={10} fill="#4a2d18" />
      </g>
      <clipPath id={id}><path d="M-120 -400H120V-46H48Q0 -34 -48 -46H-120Z" /></clipPath>
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(0 ${mix(130, 0, cl(up))}) rotate(${a})`}>
          <path d="M-47 0Q-52 -118 0 -124Q52 -118 47 0Z" fill="url(#cMole)" stroke="#33211f" strokeWidth={5.5} />
          {[-1, 1].map((d) => (
            <g key={d} transform={`translate(${d * 19} -86)`}>
              {shut || stars > 0 ? <path d={shut ? 'M-10 0Q0 9 10 0' : 'M-8 -8L8 8M8 -8L-8 8'} stroke="#fff3ea" strokeWidth={4.5} fill="none" strokeLinecap="round" /> : <><circle r={13} fill="#fffdf5" stroke="#33211f" strokeWidth={3.5} /><circle cx={lx * 5.5} cy={ly * 5.5} r={5.6} fill="#1d1416" /></>}
              {sour && <path d={`M${-d * -15} -20L${-d * 13} -9`} stroke="#33211f" strokeWidth={6} strokeLinecap="round" />}
            </g>
          ))}
          <ellipse cx={0} cy={-58} rx={21} ry={14} fill="#c5a79b" /><ellipse cx={0} cy={-64} rx={11} ry={8} fill="#ff8f9c" stroke="#33211f" strokeWidth={3.5} />
          <path d={sour ? 'M-11 -44Q0 -52 11 -44' : 'M-10 -48Q0 -40 10 -48'} stroke="#33211f" strokeWidth={4} fill="none" strokeLinecap="round" />
          {stars === 0 && pan === 0 && <path d="M-6 -124q-6 -14 4 -20M4 -124q4 -12 12 -12" stroke="#33211f" strokeWidth={4} fill="none" strokeLinecap="round" />}
          {pan > 0 && (
            <g transform={`translate(0 ${-112 - (1 - pan) * 160}) rotate(${sn(t, 1.1) * 3})`}>
              <path d="M48 -18H112Q118 -12 112 -6H48Z" fill="#7a4b2a" stroke={INK} strokeWidth={4.5} />
              <path d="M-52 0Q-56 -58 0 -60Q56 -58 52 0Z" fill="url(#cPan)" stroke="#33414f" strokeWidth={5.5} /><path d="M-60 0H60" stroke="#33414f" strokeWidth={11} strokeLinecap="round" /><path d="M-60 -1H60" stroke="#cfdbe5" strokeWidth={4} strokeLinecap="round" />
              {egg > 0 && <g transform={`translate(0 -60) scale(${egg} ${egg * (1 + sn(t, 0.35) * 0.06)})`}><path d="M-46 2Q-50 -12 -24 -12Q0 -22 26 -13Q50 -12 44 3Q20 12 0 7Q-26 13 -46 2Z" fill="#fff" stroke={INK} strokeWidth={4} /><ellipse cx={2} cy={-10} rx={17} ry={11} fill="#ffb92e" stroke="#d98a13" strokeWidth={3} /></g>}
            </g>
          )}
        </g>
      </g>
      {stars > 0 && [0, 1, 2].map((i) => { const q = t * 5 + i * 2.1; return <path key={i} transform={`translate(${Math.cos(q) * 62} ${-140 + Math.sin(q) * 14}) scale(${0.8 * stars})`} d="M0 -15L4 -5L15 -4L7 3L9 14L0 8L-9 14L-7 3L-15 -4L-4 -5Z" fill="#ffd84a" stroke={INK} strokeWidth={3} />; })}
      {[-42, 44].map((q) => <g key={q} opacity={cl(up * 4 - 3)}><path d={`M${q - 14} -44q2 -18 14 -18t14 18Z`} fill="#c5a79b" stroke="#33211f" strokeWidth={4} /></g>)}
    </g>
  );
};

/* ---- the sledge on wheels. x,y = the ground under its middle; its deck is 72 above the ground ---- */
export const DECK = 74;
export const Cart: React.FC<{x: number; y: number; s?: number; roll?: number; tip?: number; children?: any}> = ({x, y, s = 1, roll = 0, tip = 0, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <g transform={`rotate(${tip} 200 0)`}>
      {children}
      <path d="M-270 -74H262Q318 -78 322 -122Q322 -146 300 -146Q284 -144 288 -128Q290 -106 262 -104H-270Z" fill="url(#cWood)" stroke={INK} strokeWidth={6} />
      <path d="M-256 -92H250" stroke="#ffd9a0" strokeWidth={5} opacity={0.7} strokeLinecap="round" />
      <path d="M-262 -74H250V-50H-262Z" fill="#3f8fd2" stroke={INK} strokeWidth={5.5} />{[-200, -100, 0, 100, 200].map((q) => <circle key={q} cx={q} cy={-62} r={6.5} fill="#ffe08a" />)}
    </g>
    {[-178, 178].map((q) => (
      <g key={q} transform={`translate(${q} -36)`}>
        <circle r={36} fill="#e4583f" stroke={INK} strokeWidth={6} /><circle r={23} fill="#ffe3a8" stroke={INK} strokeWidth={4} />
        <g transform={`rotate(${((roll / s / 36) * 180) / Math.PI})`}>{[0, 45, 90, 135].map((w) => <path key={w} d="M0 -22V22" stroke="#a86c36" strokeWidth={5.5} transform={`rotate(${w})`} />)}</g><circle r={7} fill="#e4583f" stroke={INK} strokeWidth={3} />
      </g>
    ))}
  </g>
);

/* ---- the clock tower. x,y = the middle of its foot; it is TH high at s = 1. sun = -1 light from the left .. 1 from the right ---- */
export const FACE: P = [0, -178]; // the middle of the clock, at s = 1
export const Tower: React.FC<{t: number; x?: number; y?: number; s?: number; h: number; sun?: number; digits?: boolean; bird?: any; spin?: number}> = ({t, x = TX, y = TB, s = 1, h, sun = 0, digits, bird, spin = 0}) => {
  const [hh, mm] = handsAt(h), k = 1 / 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * k})`} strokeLinejoin="round" stroke={INK} strokeWidth={9}>
      {/* stone foot */}
      <path d="M-168 36L-150 -120H150L168 36Z" fill="#cfd5de" />
      {[[-146, -30, 84], [-54, -30, 96], [50, -30, 92], [-138, -76, 120], [-10, -76, 134], [-150, 14, 126], [-16, 14, 96], [88, 14, 68]].map(([a, b, w], i) => <rect key={i} x={a} y={b - 22} width={w} height={38} rx={14} fill={['#e4e8ee', '#bfc7d3', '#d6dce4'][i % 3]} stroke="#8b94a5" strokeWidth={5} />)}
      <path d="M-46 36V-52Q-46 -100 0 -100Q46 -100 46 -52V36Z" fill="#8a5a34" /><circle cx={26} cy={-24} r={7} fill="#ffd772" stroke="none" />
      {/* carved wooden body */}
      <path d="M-130 -120H130V-700H-130Z" fill={sun > 0 ? 'url(#cWallE)' : 'url(#cWall)'} />
      <path d="M-130 -300H130M-130 -384H130" strokeWidth={8} /><path d="M-130 -342H130" stroke="#e4583f" strokeWidth={34} opacity={0.85} />{[-100, -60, -20, 20, 60, 100].map((q) => <path key={q} d={`M${q - 14} -342L${q} -356L${q + 14} -342L${q} -328Z`} fill="#fff1c9" stroke="none" />)}
      {[-62, 62].map((q) => <g key={q}><path d={`M${q - 30} -160V-240Q${q - 30} -272 ${q} -272Q${q + 30} -272 ${q + 30} -240V-160Z`} fill="#7fc4e6" strokeWidth={8} /><path d={`M${q} -270V-160M${q - 30} -214H${q + 30}`} strokeWidth={5} /></g>)}
      {[-116, 116].map((q) => <path key={q} d={`M${q} -124V-696`} stroke="#a86c36" strokeWidth={20} />)}
      {/* the side away from the Sun */}
      {sun !== 0 && <path d={sun < 0 ? 'M30 36V-690H134V-120L150 -120L168 36Z' : 'M-30 36V-690H-134V-120L-150 -120L-168 36Z'} fill={SHADE} stroke="none" opacity={0.2 * Math.min(1, Math.abs(sun))} />}
      {/* roof */}
      <path d="M-198 -664Q-120 -700 -86 -790Q-40 -860 0 -900Q40 -860 86 -790Q120 -700 198 -664Q100 -640 0 -640Q-100 -640 -198 -664Z" fill="url(#cRoof)" strokeWidth={10} />
      {[-720, -776, -828].map((q, i) => <path key={q} d={`M${-(128 - i * 38)} ${q}q${(128 - i * 38) / 2} 22 ${128 - i * 38} 0t${128 - i * 38} 0`} fill="none" stroke="#8f2f24" strokeWidth={7} opacity={0.75} />)}
      <circle cx={0} cy={-902} r={13} fill="#ffd350" />
      {/* clock */}
      <circle cx={0} cy={-534} r={116} fill="#d5523c" strokeWidth={10} /><circle cx={0} cy={-534} r={98} fill="url(#cFace)" strokeWidth={7} />
      <g transform="translate(0 -534)">
        {[...Array(12)].map((_, i) => digits && i % 3 === 0 ? null : <path key={i} d={i % 3 ? 'M0 -88V-76' : 'M0 -88V-68'} stroke="#3a4a6b" strokeWidth={i % 3 ? 5 : 9} transform={`rotate(${i * 30})`} strokeLinecap="round" />)}
        {digits && <g stroke="none"><Txt x={0} y={-62} s={34} c="#2c3a5c">12</Txt><Txt x={72} y={12} s={34} c="#2c3a5c">3</Txt><Txt x={0} y={84} s={34} c="#2c3a5c">6</Txt><Txt x={-72} y={12} s={34} c="#2c3a5c">9</Txt></g>}
        <path d="M0 12V-36" stroke="#1c2440" strokeWidth={15} strokeLinecap="round" transform={`rotate(${hh + spin / 12})`} /><path d="M0 16V-55" stroke="#e4583f" strokeWidth={9} strokeLinecap="round" transform={`rotate(${mm + spin})`} /><circle r={10} fill="#ffd350" strokeWidth={5} />
      </g>
      {bird && <g transform="translate(0 -902)">{bird}</g>}
    </g>
  );
};
/** the round bird on the tower. It does something else every time we look. Its feet are at 0,0 */
export const Bird: React.FC<{t: number; as?: 'sleep' | 'shade' | 'party' | 'look'; lx?: number; ly?: number; a?: number}> = ({t, as = 'look', lx = 0, ly = 0, a = 0}) => {
  const z = as === 'sleep' ? sn(t, 2.2) * 0.05 : sn(t, 1.4) * 0.02;
  return (
    <g strokeLinejoin="round" stroke="#173a5a" strokeWidth={5} transform={`rotate(${a})`}>
      {as === 'shade' && <g transform={`rotate(${sn(t, 2.4) * 3})`}><path d="M34 -30L48 -176" stroke={INK} strokeWidth={7} /><path d="M-56 -150Q-40 -238 54 -240Q146 -228 156 -136Q128 -156 104 -142Q78 -164 50 -150Q22 -168 -4 -152Q-30 -168 -56 -150Z" fill="#ffd350" /><path d="M50 -240Q14 -200 -4 -152M54 -240Q92 -200 104 -142" fill="none" strokeWidth={4} stroke="#d98a13" /></g>}
      <path d="M-14 -2V-14M12 -2V-14" stroke="#e08a1e" strokeWidth={7} strokeLinecap="round" />
      <path d="M44 -40L92 -62L84 -30Z" fill="#1c5f94" />
      <ellipse cx={0} cy={-54} rx={56} ry={48 * (1 + z)} fill="url(#cBird)" /><ellipse cx={-10} cy={-38} rx={34} ry={28} fill="#fff1d2" stroke="none" />
      <path d={`M10 -62Q52 -64 58 -34Q30 -20 10 -40Z`} fill="#1c5f94" transform={as === 'party' ? `rotate(${-40 + sn(t, 0.3) * 24} 14 -56)` : undefined} />
      <path d="M-56 -62L-88 -52L-54 -46Z" fill="#ffb02e" />
      {as === 'sleep' ? <path d="M-42 -72Q-32 -64 -22 -72" fill="none" strokeWidth={5.5} strokeLinecap="round" /> : as === 'shade' ? <><path d="M-60 -84H-10V-74Q-12 -60 -24 -60Q-34 -60 -36 -74Q-38 -60 -50 -60Q-60 -62 -60 -74Z" fill="#1c2440" /><path d="M-54 -80L-44 -80" stroke="#8fb6ff" strokeWidth={4} /></> : <><circle cx={-30} cy={-74} r={14} fill="#fff" /><circle cx={-30 + lx * 6} cy={-74 + ly * 6} r={6.5} fill="#173a5a" stroke="none" /></>}
      {as === 'sleep' ? <path d="M10 -100Q-20 -132 -62 -96Q-24 -104 10 -88Z" fill="#ef6a52" /> : null}
      {as === 'party' && <g><path d="M-36 -96L-14 -164L22 -100Z" fill="#ef6a52" /><path d="M-29 -116L10 -120M-22 -138L0 -140" stroke="#ffe08a" strokeWidth={6} /><circle cx={-14} cy={-166} r={9} fill="#ffe08a" /></g>}
    </g>
  );
};

/* ---- the Sun, its path, the painted posts ---- */
export const Sun: React.FC<{t: number; x: number; y: number; r?: number; mood?: 'happy' | 'cheeky'; lx?: number; ly?: number; glow?: number}> = ({t, x, y, r = 58, mood = 'happy', lx = 0, ly = 0.4, glow = 1}) => (
  <g>
    <Glow x={x} y={y} r={r * 4.2 * glow} c="#fff2a0" o={0.85} />
    <g transform={`translate(${x} ${y}) scale(${r / 60})`} strokeLinejoin="round">
      <g transform={`rotate(${t * 9})`}>{[...Array(12)].map((_, i) => <path key={i} d={`M-11 -68L0 ${-92 - (i % 2 ? 0 : 9) - sn(t, 1.3, i / 12) * 4}L11 -68Z`} transform={`rotate(${i * 30})`} fill="#ffc53d" stroke="#e08a14" strokeWidth={3.5} />)}</g>
      <circle r={60} fill="url(#cSun)" stroke="#e08a14" strokeWidth={4.5} />
      {[-1, 1].map((d) => { const b = Math.max(0, Math.sin(cl((((t + 1) % 4.1) - 3.9) / 0.2) * Math.PI)); return <g key={d} transform={`translate(${d * 20} -8)`}><ellipse rx={8} ry={11 * (1 - b * 0.9)} fill="#7c3f10" /><circle cx={-2.5 + lx * 3} cy={-4 + ly * 3} r={3.4 * (1 - b)} fill="#fff" /><ellipse cx={d * 11} cy={18} rx={9} ry={5.5} fill="#ff8f4a" opacity={0.6} /></g>; })}
      <path d={mood === 'happy' ? 'M-16 14Q0 32 16 14' : 'M-15 18Q4 28 19 10'} fill="none" stroke="#7c3f10" strokeWidth={5} strokeLinecap="round" />
    </g>
  </g>
);
/** the dotted path from hour a to hour b */
export const SunPath: React.FC<{a: number; b: number; o?: number; step?: number}> = ({a, b, o = 1, step = 0.25}) => (
  <g opacity={o}>{[...Array(Math.max(0, Math.floor((b - a) / step + 1e-6) + 1))].map((_, i) => { const [x, y] = sunAt(a + i * step); return <circle key={i} cx={x} cy={y} r={8.5} fill="#fffbe0" stroke="#e79a1f" strokeWidth={4} />; })}</g>
);
export const EP: P = [236, 902], WP: P = [1704, 902];
export const Post: React.FC<{t: number; at: P; ch: string; on?: number | number[]; s?: number}> = ({t, at: [x, y], ch, on: ons = -9, s = 1}) => {
  const on = Math.max(-9, ...[ons].flat().filter((q) => q <= t));
  const g = bump(t, on, on + 1.5);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (1 + 0.28 * g)}) rotate(${boing(t, on, 12, 18)})`} strokeLinejoin="round">
      {g > 0 && <Glow x={0} y={-104} r={150} c="#fffbd0" o={g} />}
      <rect x={-10} y={-70} width={20} height={76} rx={5} fill="url(#cPole)" stroke={INK} strokeWidth={5} />
      <rect x={-52} y={-150} width={104} height={92} rx={16} fill={ch === 'E' ? '#ffd350' : '#7cc7ee'} stroke={INK} strokeWidth={6} /><path d="M-38 -140H36" stroke="#fff" strokeWidth={5} opacity={0.6} strokeLinecap="round" />
      <Txt x={0} y={-80} s={66} c="#3a2412">{ch}</Txt>
    </g>
  );
};

/* ---- the whole meadow at hour h: Sun, tower and every shadow agree ---- */
type Low = {x: number; y: number; r: number; tall: number};
export const World: React.FC<{t: number; v: View; h: number; place?: 'meadow' | 'evening'; fade?: number; blur?: number; children?: any; behind?: any; ground?: any; things?: Low[]; dark?: number; grow?: number; sunO?: number; sunR?: number; path?: any; bird?: any; postsOn?: [number | number[], number | number[]]; posts?: boolean | 'E' | 'W'; postK?: number; over?: any; mood?: 'happy' | 'cheeky'; clock?: number; flat?: boolean}> = ({t, v, h, place = 'meadow', fade = 0, blur = 0, children, behind, ground, things = [], dark = 1, grow = 1, sunO = 1, sunR = 58, path, bird, postsOn = [-9, -9], posts = true, postK = 1, over, mood, clock = h, flat}) => {
  const [sx, sy] = sunAt(h), all: Low[] = [...things, ...(posts && posts !== 'W' ? [{x: EP[0], y: EP[1], r: 26 * postK, tall: 60 * postK}] : []), ...(posts && posts !== 'E' ? [{x: WP[0], y: WP[1], r: 26 * postK, tall: 60 * postK}] : [])];
  return (
    <Set id={place} v={v} blur={blur}>
      {fade > 0 && <Pic id="evening" x={-96} y={-54} w={2112} op={fade} />}
      {behind}
      {path}
      {sunO > 0 && <g opacity={sunO}><Sun t={t} x={sx} y={sy} r={sunR} mood={mood} /></g>}
      {!flat && <g opacity={0.42} fill={SHADE}>
        {dark > 0 && <path d={poly(band(h, grow))} opacity={dark} />}
        {all.map((q, i) => <path key={i} d={poly(cast(h, q.x, q.y, q.r, q.tall))} opacity={1 - shadeAt(h, q.x, q.y) * dark} />)}
      </g>}
      {ground}
      <Tower t={t} h={clock} sun={flat ? 0 : cl((sx - 960) / 500, -1, 1)} bird={bird} />
      {posts && posts !== 'W' && <Post t={t} at={EP} ch="E" on={postsOn[0]} s={postK} />}{posts && posts !== 'E' && <Post t={t} at={WP} ch="W" on={postsOn[1]} s={postK} />}
      {children}
      {over}
    </Set>
  );
};

/* ---- things at the fair ---- */
export const Pumpkin: React.FC<{x: number; y: number; s?: number; a?: number; sq?: number}> = ({x, y, s = 1, a = 0, sq = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (1 + sq)} ${s * (1 - sq)})`} strokeLinejoin="round" stroke="#7c3a12" strokeWidth={5}>
    <path d="M-6 -150Q-12 -184 14 -200L30 -190Q12 -176 16 -148Z" fill="#6fae3c" stroke="#3f6b1f" />
    {[-1, 1].map((d) => <ellipse key={d} cx={d * 62} cy={-74} rx={44} ry={70} fill="url(#cPump)" />)}{[-1, 1].map((d) => <ellipse key={d} cx={d * 32} cy={-77} rx={42} ry={75} fill="url(#cPump)" />)}
    <ellipse cx={0} cy={-78} rx={34} ry={77} fill="url(#cPump)" /><path d="M-62 -110Q-72 -90 -70 -64" stroke="#ffe0ad" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);
/** the cup: 0,0 = the middle of its foot. `mark` = what is engraved on it */
export const Cup: React.FC<{t: number; x: number; y: number; s?: number; mark?: string[]; a?: number; star?: boolean}> = ({t, x, y, s = 1, mark, a = 0, star}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" stroke="#7a4c0c">
    {[-1, 1].map((d) => <g key={d} fill="none"><path d={`M${d * 128} -300Q${d * 236} -312 ${d * 214} -214Q${d * 196} -146 ${d * 88} -140`} strokeWidth={34} /><path d={`M${d * 128} -300Q${d * 236} -312 ${d * 214} -214Q${d * 196} -146 ${d * 88} -140`} stroke="#f3c245" strokeWidth={22} /></g>)}
    <path d="M-34 -92H34L46 -44H-46Z" fill="url(#cGold)" strokeWidth={7} /><path d="M-96 0Q-92 -46 0 -46Q92 -46 96 0Z" fill="url(#cGold)" strokeWidth={7} />
    <path d="M-152 -340H152Q158 -86 0 -82Q-158 -86 -152 -340Z" fill="url(#cGold)" strokeWidth={8} /><ellipse cx={0} cy={-340} rx={153} ry={24} fill="#fff0ac" strokeWidth={8} /><ellipse cx={0} cy={-337} rx={128} ry={14} fill="#b9791a" stroke="none" />
    <path d="M-122 -300Q-124 -200 -88 -150" stroke="#fffbe2" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.85} />
    {mark && <g stroke="none">{mark.map((q, i) => <g key={i}><Txt x={0} y={-244 + i * 56} s={47} c="#fff6c9">{q}</Txt><Txt x={0} y={-247 + i * 56} s={47} c="#6b3f06">{q}</Txt></g>)}</g>}
    {star && <path transform="translate(0 -214) scale(3.6)" d="M0 -15L4 -5L15 -4L7 3L9 14L0 8L-9 14L-7 3L-15 -4L-4 -5Z" fill="#fff6c9" strokeWidth={1.6} />}
    <path transform={`translate(96 -300) scale(${26 * Math.abs(sn(t, 2.2))})`} d="M0-1Q.12-.12 1 0Q.12.12 0 1Q-.12.12-1 0Q-.12-.12 0-1Z" fill="#fff" stroke="none" />
  </g>
);
/** what is left of the other snowmen */
export const Puddle: React.FC<{t: number; x: number; y: number; s?: number; kind?: number; blub?: number}> = ({t, x, y, s = 1, kind = 0, blub = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-170 4Q-186 -26 -104 -30Q-60 -50 10 -38Q90 -52 136 -24Q196 -12 168 14Q110 40 20 32Q-120 42 -170 4Z" fill="#bfe6fa" stroke="#5a9fcb" strokeWidth={5.5} /><path d="M-120 -4Q-60 -26 20 -18M70 12Q110 14 134 2" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" />
    {[-1, 1].map((d) => <path key={d} d={`M${d * 96} 6L${d * 172} ${-34 - kind * 6}M${d * 140} ${-16 - kind * 3}l${d * 4} -26`} stroke="#8a5a34" strokeWidth={10} strokeLinecap="round" />)}
    <path d="M40 16Q80 4 96 20Q70 30 40 26Z" fill="url(#cCarrot)" stroke="#7c3a12" strokeWidth={4} />
    <g transform={`translate(-10 ${-10 + sn(t, 2.4, kind * 0.3) * 4 - blub * 22}) rotate(${sn(t, 3, kind * 0.2) * 5 + blub * 9})`}>
      {kind === 0 ? <g><path d="M-54 0Q-58 -66 0 -72Q58 -66 54 0Z" fill="#e4583f" stroke={INK} strokeWidth={5.5} /><rect x={-64} y={-20} width={128} height={28} rx={12} fill="#fff1d2" stroke={INK} strokeWidth={5} /><circle cy={-80} r={17} fill="#fff1d2" stroke={INK} strokeWidth={5} /></g> : kind === 1 ? <g><path d="M-50 0Q-46 -74 0 -74Q46 -74 50 0Z" fill="#ffd350" stroke={INK} strokeWidth={5.5} /><path d="M-96 4Q0 -26 96 4Q0 30 -96 4Z" fill="#f5b52c" stroke={INK} strokeWidth={5.5} /><path d="M-49 -14Q0 -32 49 -14" stroke="#24a196" strokeWidth={13} fill="none" /></g> : <g><path d="M-58 0Q-64 -52 -24 -62Q40 -74 58 -8Q88 -2 96 10Q40 18 -58 0Z" fill="#8a6fc9" stroke={INK} strokeWidth={5.5} /></g>}
    </g>
    {[0, 1, 2].map((i) => { const q = (t * 0.8 + i / 3) % 1; return <circle key={i} cx={-70 + i * 74} cy={-8} r={13 * q} fill="none" stroke="#fff" strokeWidth={3.5} opacity={1 - q} />; })}
  </g>
);
/** a ladder that stands on x,y and goes straight up */
export const Ladder: React.FC<{x: number; y: number; h: number; w?: number; a?: number}> = ({x, y, h, w = 104, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round">
    {[...Array(Math.floor((h - 40) / 74))].map((_, i) => <rect key={i} x={-w / 2} y={-60 - i * 74} width={w} height={17} rx={5} fill="#e2a866" stroke={INK} strokeWidth={4.5} />)}
    {[-1, 1].map((d) => <rect key={d} x={(d * w) / 2 - 11} y={-h} width={22} height={h} rx={7} fill="url(#cPole)" stroke={INK} strokeWidth={5} />)}
  </g>
);

/* ---- forty people on stools ---- */
const CAST4: Who[] = ['guestb', 'guestc', 'guesta', 'guestd'];
export const Crowd: React.FC<{t: number; mood: Mood; was?: Mood; since?: number; lx: number; ly?: number; laugh?: number; jolt?: number}> = ({t, mood, was, since = 0, lx, ly = 0.2, laugh = 0, jolt = -9}) => (
  <g>
    {[{y: 850, gh: 330, n: 12, dx: 178, x0: -20}, {y: 916, gh: 410, n: 10, dx: 214, x0: 0}, {y: 1010, gh: 520, n: 8, dx: 268, x0: 20}].map((r, j) =>
      [...Array(r.n)].map((_, i) => {
        const n = j * 13 + i, id = CAST4[(i + j * 2) % 4], hop = laugh * Math.abs(sn(t, 0.52 + rnd(n) * 0.2, rnd(n * 3))), sway = laugh * sn(t, 0.9, rnd(n * 5)) * 3;
        return (
          <g key={n}>
            <Under x={r.x0 + i * r.dx} y={r.y} r={r.gh * 0.2} />
            <Kid t={t} id={id} x={r.x0 + i * r.dx} y={r.y} gh={r.gh * (0.96 + rnd(n) * 0.08)} mood={mood} was={was} since={since + rnd(n * 7) * 0.12} lx={lx} ly={ly} seed={0.37} dip={hop * 0.035} lean={sway + 3.5 * pr(t, jolt, jolt + 0.25, back)} />
          </g>
        );
      }),
    )}
  </g>
);
/** the long shadow of something in a close shot: r = half its foot, len = how far it falls (minus = to the left) */
export const Slant: React.FC<{x: number; y: number; r: number; len: number; o?: number}> = ({x, y, r, len, o = 0.3}) => {
  const ring = (cx: number, cy: number, q: number): Pt[] => [...Array(14)].map((_, i) => [cx + Math.cos((i * Math.PI) / 7) * q, cy + Math.sin((i * Math.PI) / 7) * q * 0.2]);
  return <path d={poly(hull([...ring(x, y, r), ...ring(x + len, y + Math.abs(len) * 0.09, r * 0.72)]))} fill={SHADE} opacity={o} />;
};
/** a painted person in the shade is a little darker and cooler */
export const Dim: React.FC<{k: number; children: any}> = ({k, children}) => <g style={k > 0.02 ? {filter: `brightness(${1 - 0.1 * k}) saturate(${1 - 0.1 * k})`} : undefined}>{children}</g>;
export {TB, TH, TT, TX, band, cast, shadeAt, sunAt, tipAt, poly};
