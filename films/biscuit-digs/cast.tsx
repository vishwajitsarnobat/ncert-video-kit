// The cast, the props and the two ways of seeing the beach. The people and places are painted (pictures.json);
// Biscuit, the gull, the crab and all the props are drawn here so that they can act.
import React, {useId} from 'react';
import {PaintedFace, type Feel, type Head} from './faces';
import {Pic, back, blink, cl, ei, eio, eo, hOf, kf, mix, pr, rnd, sc, sn, type P} from '@kit';
import {CREAM, INK, Txt} from './text';
import {CHAIR, DEG, HOLES, ROPE, on, type XY} from './plan';

export const lin = (x: number) => x;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** 0, up to 1 in the middle, and back to 0 */
export const bump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));
/** a wobble that starts strong and dies down */
export const wob = (t: number, a: number, per = 0.22, d = 0.7) => (t < a || t > a + d ? 0 : Math.sin(((t - a) / per) * Math.PI * 2) * (1 - (t - a) / d) ** 2);
const uid = () => useId().replace(/[^a-zA-Z0-9]/g, '');
export const REDC = '#e4483a', BLUEC = '#2f7fd0', SANDL = '#c79a55';

/* ================= seen from the front: a real camera standing on the plan ================= */
/** x, y = where the camera stands (metres); h = its height; hy = the height of the horizon on the screen; f = lens */
export type Cam3 = {x: number; y: number; h: number; hy: number; f: number};
export const cam = (t: number, s: [number, number, number, number, number, number?][], drift = 1): Cam3 => {
  const g = (i: number) => kf(t, s.map((q) => [q[0], (q[i] ?? 1206) as number] as [number, number]));
  return {x: g(1) + sn(t, 7.3) * 0.02 * drift, y: g(2), h: g(3) + sn(t, 5.9, 0.3) * 0.008 * drift, hy: g(4), f: g(5)};
};
/** shake it when something lands */
export const jolt = (c: Cam3, t: number, a: number, size = 16, d = 0.45): Cam3 => {
  const k = t < a || t > a + d ? 0 : (1 - (t - a) / d) ** 2 * size;
  return {...c, hy: c.hy + Math.sin(t * 91) * k, x: c.x + Math.cos(t * 77) * k * 0.003};
};
/** a point of the plan, z metres above the sand: [screen x, screen y, pixels in a metre there] */
export const see = (c: Cam3, p: XY, z = 0): [number, number, number] => {
  const d = Math.max(0.35, p[1] - c.y), k = c.f / d;
  return [960 + (p[0] - c.x) * k, c.hy + (c.h - z) * k, k];
};
const SHORE = 0.672; // where the dry sand begins in them
const HZ = 0.5653; // where the horizon is in the two painted beaches
/** the painted beach behind the plan, its horizon kept on the camera's horizon */
export const Beach: React.FC<{c: Cam3; id?: string; soft?: number; big?: number; children?: any}> = ({c, id = 'beach', soft = 0, big = 1, children}) => {
  const S = Math.max(big, 1.02, c.hy / (HZ * 1188 - 8), (1080 - c.hy) / ((1 - HZ) * 1188 - 22)) * (1 + (c.y + 9) * 0.012), W = 2112 * S, slack = (W - 1920) / 2 - 4,
    x = 960 - W / 2 + cl(-c.x * 26, -slack, slack);
  // the far edge of the sand must lie behind the far edge of the plan: squeeze the painted sea, stretch the sand
  const u = uid(), top = c.hy - HZ * 1188 * S, shore = (SHORE - HZ) * 1188 * S, want = (c.f * c.h) / (5.9 - c.y), q = cl(want / shore, 0.2, 1), B = top + 1188 * S;
  const r = (B - c.hy - shore * q) / (B - c.hy - shore), art = (
    <g>
      {soft < 1 && <Pic id={id} x={x} y={top} w={W} />}
      {soft > 0 && <Pic id={id + '_blur'} x={x} y={top} w={W} op={soft} />}
    </g>
  );
  return (
    <g>
      {q > 0.99 ? art : (
        <g>
          <clipPath id={u + 'a'}><rect x={-60} y={-200} width={2040} height={c.hy + 201} /></clipPath>
          <clipPath id={u + 'b'}><rect x={-60} y={c.hy} width={2040} height={shore + 1} /></clipPath>
          <clipPath id={u + 'c'}><rect x={-60} y={c.hy + shore} width={2040} height={1600} /></clipPath>
          <g clipPath={`url(#${u}a)`}>{art}</g>
          <g transform={`translate(0 ${c.hy}) scale(1 ${q}) translate(0 ${-c.hy})`}><g clipPath={`url(#${u}b)`}>{art}</g></g>
          <g transform={`translate(0 ${c.hy + shore * q}) scale(1 ${r}) translate(0 ${-c.hy - shore})`}><g clipPath={`url(#${u}c)`}>{art}</g></g>
        </g>
      )}
      {children}
    </g>
  );
};
/** a line drawn on the sand, seen from the front */
export const ground = (c: Cam3, pts: XY[]) => {
  let d = '', up = true;
  for (const p of pts) {
    if (p[1] - c.y < 0.45) { up = true; continue; }
    const [x, y] = see(c, p);
    d += `${up ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
    up = false;
  }
  return d;
};
export const arcPts = (post: XY, a: number, b: number, r = ROPE, n = 90): XY[] => [...Array(n + 1)].map((_, i) => on(post, mix(a, b, i / n), r));
/** a band on the sand with its true width in metres, so that it gets thin as it goes away and never swells near the camera */
export const band = (c: Cam3, post: XY, a: number, b: number, w: number) => {
  const N = Math.max(4, Math.ceil(Math.abs(b - a) / 2.5));
  let d = '', run: number[] = [];
  const flush = () => {
    if (run.length > 1) {
      const e = (r: number) => run.map((g) => { const [x, y] = see(c, on(post, g, r)); return `${x.toFixed(1)} ${y.toFixed(1)}`; });
      d += `M${e(ROPE + w / 2).join('L')}L${e(ROPE - w / 2).reverse().join('L')}Z`;
    }
    run = [];
  };
  for (let i = 0; i <= N; i++) { const g = mix(a, b, i / N); if (on(post, g, ROPE)[1] - c.y < 0.6) flush(); else run.push(g); }
  flush();
  return d;
};
/** the circle in the sand: a soft groove with paw prints in it, from a to b degrees */
export const Trail: React.FC<{c: Cam3; post: XY; a: number; b: number; col: string; w?: number; o?: number}> = ({c, post, a, b, col, w = 1, o = 1}) => {
  if (Math.abs(b - a) < 1) return null;
  const n = Math.floor(Math.abs(b - a) / 4.4);
  return (
    <g opacity={o}>
      <path d={band(c, post, a, b, 0.17 * w)} fill="#b98a48" opacity={0.35} />
      <path d={band(c, post, a, b, 0.085 * w)} fill={col} stroke={col} strokeWidth={2.4} strokeLinejoin="round" opacity={0.88} />
      {[...Array(n)].map((_, i) => {
        const p = on(post, a + Math.sign(b - a) * (i + 0.5) * 4.4, ROPE + (i % 2 ? 0.14 : -0.14));
        if (p[1] - c.y < 0.5) return null;
        const [x, y, q] = see(c, p), f = c.h / (p[1] - c.y);
        return <ellipse key={i} cx={x} cy={y} rx={q * 0.055} ry={q * 0.055 * Math.max(0.25, f)} fill="#a87b3e" opacity={0.8} />;
      })}
    </g>
  );
};
/** a paw-deep hole seen from the front; the heap of dug sand lies behind it */
export const Hole: React.FC<{c: Cam3; p: XY; r?: number; k?: number; front?: boolean; heap?: boolean}> = ({c, p, r = 0.36, k = 1, front, heap = true}) => {
  if (p[1] - c.y < 0.75 || k <= 0) return null;
  const [x, y, q] = see(c, p), f = Math.min(0.62, Math.max(0.16, c.h / (p[1] - c.y))), R = r * q * k, e = R * f, w = Math.max(1.5, Math.min(6, q * 0.02));
  if (front) return <path d={`M${x - R * 1.2} ${y}A${R * 1.2} ${e * 1.25} 0 0 0 ${x + R * 1.2} ${y}L${x + R} ${y}A${R} ${e} 0 0 1 ${x - R} ${y}Z`} fill="#f0cf90" stroke={SANDL} strokeWidth={w * 0.7} />;
  return (
    <g>
      {heap && <path d={`M${x - R * 0.5} ${y - e * 0.7}Q${x + R * 0.1} ${y - e - R * 0.75} ${x + R * 0.62} ${y - e * 0.9}Q${x + R * 1.35} ${y - e - R * 0.42} ${x + R * 1.75} ${y - e * 0.1}Q${x + R} ${y + e * 0.4} ${x - R * 0.5} ${y - e * 0.7}Z`} fill="#f6d9a0" stroke={SANDL} strokeWidth={w * 0.8} strokeLinejoin="round" />}
      <ellipse cx={x} cy={y} rx={R * 1.2} ry={e * 1.25} fill="#f0cf90" stroke={SANDL} strokeWidth={w * 0.7} />
      <ellipse cx={x} cy={y} rx={R} ry={e} fill="#9a6a3a" stroke="#7b5029" strokeWidth={w} />
      <path d={`M${x - R * 0.93} ${y + e * 0.2}A${R} ${e} 0 0 0 ${x + R * 0.93} ${y + e * 0.2}Q${x} ${y + e * 0.55} ${x - R * 0.93} ${y + e * 0.2}Z`} fill="#c89657" />
    </g>
  );
};
export const Holes: React.FC<{c: Cam3; skip?: number; far?: boolean; near?: boolean}> = ({c, skip = -1}) => (
  <g>{HOLES.map((p, i) => ({p, i})).sort((a, b) => b.p[1] - a.p[1]).map(({p, i}) => i !== skip && <Hole key={i} c={c} p={p} />)}</g>
);
/** a post on the plan. red has a ball on top, blue is flat */
export const Post: React.FC<{c: Cam3; p: XY; red?: boolean; children?: any}> = ({c, p, red, children}) => {
  const [x, y, k] = see(c, p);
  return (
    <g transform={`translate(${x} ${y}) scale(${k / 300})`}>
      <PostArt red={red} />
      {children}
    </g>
  );
};
/** 300 px = 1 m; the foot is at 0,0 and the top at -300 */
export const PostArt: React.FC<{red?: boolean}> = ({red}) => {
  const id = uid(), A = red ? ['#ff8f7a', '#e4483a', '#a82a26'] : ['#8cc6ff', '#2f7fd0', '#1d5597'];
  return (
    <g strokeLinejoin="round">
      <linearGradient id={id}><stop offset="0" stopColor={A[0]} /><stop offset=".45" stopColor={A[1]} /><stop offset="1" stopColor={A[2]} /></linearGradient>
      <path d="M0 6Q90 2 190 26Q90 34 0 14Z" fill="#8a78b0" opacity={0.3} />
      <ellipse cy={4} rx={58} ry={17} fill="#eccb8c" stroke={SANDL} strokeWidth={4} />
      <path d={`M-27 -${red ? 290 : 300}V2Q0 14 27 2V-${red ? 290 : 300}Z`} fill={`url(#${id})`} stroke={INK} strokeWidth={8} />
      <path d="M-27 -200Q0 -190 27 -200V-160Q0 -150 -27 -160Z" fill="#fffaf0" stroke={INK} strokeWidth={5} />
      {red ? <><circle cy={-316} r={42} fill={`url(#${id})`} stroke={INK} strokeWidth={8} /><circle cx={-14} cy={-332} r={9} fill="#fff" opacity={0.75} /></>
        : <ellipse cy={-300} rx={34} ry={10} fill="#a9d6ff" stroke={INK} strokeWidth={7} />}
    </g>
  );
};

/* ================= the rope ================= */
export const ropeD = (a: P, b: P, sag = 0) => `M${a[0].toFixed(1)} ${a[1].toFixed(1)}Q${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2 + sag * 2).toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
export const RopeLine: React.FC<{d: string; w?: number; c?: string; o?: number}> = ({d, w = 9, c = '#f3dcab', o = 1}) => (
  <g fill="none" strokeLinecap="round" opacity={o}>
    <path d={d} stroke={INK} strokeWidth={w * 1.75} />
    <path d={d} stroke={c} strokeWidth={w} />
    <path d={d} stroke="#b98a48" strokeWidth={w * 0.55} strokeDasharray={`${w * 0.5} ${w * 1.3}`} strokeLinecap="butt" />
  </g>
);
/** a loop of rope round a post; s = its half width */
export const Loop: React.FC<{x: number; y: number; s: number; w: number; half?: 'front' | 'back'; a?: number}> = ({x, y, s, w, half, a = 0}) => {
  const d = half === 'front' ? `M${-s} 0A${s} ${s * 0.36} 0 0 0 ${s} 0` : half === 'back' ? `M${-s} 0A${s} ${s * 0.36} 0 0 1 ${s} 0` : `M${-s} 0A${s} ${s * 0.36} 0 0 0 ${s} 0A${s} ${s * 0.36} 0 0 0 ${-s} 0`;
  return <g transform={`translate(${x} ${y}) rotate(${a})`}><RopeLine d={d} w={w} /></g>;
};

/* ================= people ================= */
export const HEADS: Record<string, Head> = {
  juhithink: {x: 268, y: 196, r: 97, nose: 40, lips: 66, turn: 25, skin: '#cf9058', build: 'child'},
  juhirope: {x: 440, y: 232, r: 97, nose: 46, lips: 80, turn: 25, tilt: 12, skin: '#cf9058', build: 'child'},
  juhipoint: {x: 284, y: 206, r: 97, nose: 45, lips: 77, turn: 25, skin: '#cf9058', build: 'child'},
  juhijoy: {x: 425, y: 252, r: 100, nose: 46, lips: 80, skin: '#cf9058', build: 'child'},
  sahilsure: {x: 346, y: 214, r: 101, nose: 46, lips: 80, skin: '#a96b46', build: 'child'},
  sahiloops: {x: 297, y: 218, r: 99, nose: 46, lips: 80, skin: '#a96b46', build: 'child'},
  sahilturn: {x: 346, y: 212, r: 97, nose: 46, lips: 78, turn: -25, skin: '#a96b46', build: 'child'},
  leelacalm: {x: 383, y: 216, r: 80, nose: 41, lips: 69, turn: 25, skin: '#d09062', build: 'woman'},
  leelafeet: {x: 381, y: 216, r: 80, nose: 41, lips: 69, turn: 25, skin: '#d09062', build: 'woman'},
  leelashock: {x: 548, y: 220, r: 80, nose: 41, lips: 69, turn: 25, skin: '#d09062', build: 'woman'},
  leelahold: {x: 549, y: 226, r: 78, nose: 40, lips: 68, turn: 22, tilt: 9, skin: '#d09062', build: 'woman'},
};
/** the middle between the feet, in the picture's own pixels */
const FEET: Record<string, number> = {juhithink: 268, juhirope: 249, juhipoint: 243, juhijoy: 407, sahilsure: 330, sahiloops: 285, sahilturn: 386};
const KID = 965; // pixels of a child's picture in a metre: Anvi stands 1.34 m tall
type Act = {t: number; mood?: Feel; was?: Feel; since?: number; lx?: number; ly?: number; seed?: number};
/** x,y = between the feet on the screen; k = pixels in a metre there. They act with lean and dip; their feet never move */
export const Kid: React.FC<Act & {id: string; x: number; y: number; k: number; lean?: number; dip?: number; hop?: number; shadow?: boolean; children?: any}> = ({t, id, x, y, k, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0, seed = 0.5, lean = 0, dip = 0, hop = 0, shadow = true, children}) => {
  const W = 1 / sc(id, 1), H = hOf(id, W), z = k / KID;
  return (
    <g>
      {shadow && <path d={`M${x - 0.3 * k} ${y - 0.02 * k}Q${x + 0.2 * k} ${y - 0.1 * k} ${x + 0.75 * k} ${y + 0.04 * k}Q${x + 0.3 * k} ${y + 0.1 * k} ${x - 0.26 * k} ${y + 0.05 * k}Z`} fill="#8a78b0" opacity={0.32} />}
      <g transform={`translate(${x} ${y - hop}) skewX(${-lean}) scale(${z * (1 + dip * 0.3)} ${z * (1 - dip) * (1 + sn(t, 2.8, seed) * 0.004)}) translate(${-FEET[id]} ${-H + 12})`}>
        <Pic id={id} x={0} y={0} w={W} />
        <PaintedFace t={t} head={HEADS[id]} mood={mood} was={was} p={pr(t, since, since + 0.2, eio)} lx={lx} ly={ly} seed={seed} />
        {children}
      </g>
    </g>
  );
};
export type Pose = 'calm' | 'feet' | 'shock' | 'hold';
const LEG: Record<Pose, P> = {calm: [465, 1280], feet: [465, 1280], shock: [545, 1305], hold: [470, 1255]};
export const AUNT = 875; // pixels of her picture in a metre
/** where a pixel of her picture is on the screen */
export const auntAt = (pose: Pose, x: number, y: number, k: number, px: number, py: number): P => [x + ((px - LEG[pose][0] - 40) * k) / AUNT, y + ((py - LEG[pose][1] + 70) * k) / AUNT];
/** Aunt Meera in her chair. x,y = the middle under her chair. hat, lap = sand on her, 0..1 */
export const Aunt: React.FC<Act & {x: number; y: number; k: number; pose?: Pose; hop?: number; tip?: number; hat?: number; lap?: number; book?: number; page?: number; cup?: 'hand' | 'arm' | 'none'; shadow?: boolean; children?: any; under?: any}> = ({t, x, y, k, pose = 'calm', mood = 'calm', was = mood, since = 0, lx = 0.3, ly = 0, seed = 0.2, hop = 0, tip = 0, hat = 0, lap = 0, book = 1, page = 0, cup = 'hand', shadow = true, children, under}) => {
  const id = 'leela' + pose, W = 1 / sc(id, 1), z = k / AUNT, [ax, ay] = LEG[pose], hx = HEADS[id].x - 30 + (pose === 'hold' ? 20 : 0);
  return (
    <g>
      {shadow && <path d={`M${x - 0.55 * k} ${y - 0.06 * k}Q${x + 0.2 * k} ${y - 0.24 * k} ${x + 1.05 * k} ${y}Q${x + 0.5 * k} ${y + 0.17 * k} ${x - 0.3 * k} ${y + 0.12 * k}Z`} fill="#8a78b0" opacity={0.32} />}
      {under}
      <g transform={`translate(${x} ${y - hop}) rotate(${tip}) scale(${z} ${z * (1 + sn(t, 3.3, seed) * 0.003)}) translate(${-ax - 40} ${-ay + 70})`}>
        <Pic id={id} x={0} y={0} w={W} />
        <PaintedFace t={t} head={HEADS[id]} mood={mood} was={was} p={pr(t, since, since + 0.22, eio)} lx={lx} ly={ly} seed={seed} />
        {hat > 0 && (
          <g transform={`translate(${hx} ${pose === 'hold' ? 20 : 26}) scale(${0.35 + hat * 0.65} ${hat}) rotate(${pose === 'hold' ? 0 : -14})`}>
            <path d="M-128 34Q-104 -12 -70 -26Q-40 -92 8 -84Q50 -96 74 -40Q118 -20 132 30Q70 12 2 20Q-60 24 -128 34Z" fill="#f6d9a0" stroke="#a87b3e" strokeWidth={8} strokeLinejoin="round" />
            <path d="M-60 -10q18 -30 40 -34M20 -50q22 4 30 22M-20 2h8M40 0h8M70 -2h6" stroke="#cfa05a" strokeWidth={7} fill="none" strokeLinecap="round" />
          </g>
        )}
        {book > 0 && (pose === 'calm' || pose === 'feet') && <Book x={612} y={pose === 'calm' ? 668 : 704} s={book} page={page} />}
        {cup === 'hand' && pose === 'calm' && <Cup x={836} y={452} s={1.15} />}
        {cup === 'arm' && pose === 'feet' && <Cup x={870} y={640} s={1.0} />}
        {lap > 0 && (
          <g transform={`translate(${pose === 'shock' ? 640 : 600} ${pose === 'shock' ? 1330 : 1300}) scale(${0.5 + 0.5 * lap} ${lap})`}>
            <path d="M-520 14Q-480 -150 -380 -190Q-330 -330 -240 -400Q-180 -560 -40 -590Q60 -640 170 -560Q260 -520 300 -400Q400 -330 430 -210Q520 -140 560 14Q20 60 -520 14Z" fill="#f4d69b" stroke="#a87b3e" strokeWidth={10} strokeLinejoin="round" />
            <path d="M-380 -40Q-300 -220 -200 -260M-60 -440Q40 -520 130 -440M240 -220Q340 -160 390 -40M-160 -90q40 -40 90 -30M40 -240q50 -30 90 10" stroke="#d2a35c" strokeWidth={10} fill="none" strokeLinecap="round" />
            {[...Array(22)].map((_, i) => <circle key={i} cx={(rnd(i) - 0.5) * 760} cy={-rnd(i * 3) * 340 * (1 - Math.abs(rnd(i) - 0.5) * 1.4) - 16} r={5 + rnd(i * 5) * 5} fill={i % 2 ? '#d9ad68' : '#fff0c8'} />)}
          </g>
        )}
        {children}
      </g>
    </g>
  );
};
export const Book: React.FC<{x: number; y: number; s?: number; page?: number}> = ({x, y, s = 1, page = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(-5) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <path d="M-118 -168L0 -150L118 -168V-14L0 6L-118 -14Z" fill="#fff8e4" />
    {page > 0 && page < 1 && <path d={`M0 -154Q${mix(80, -80, page) * 0.6} ${-250} ${mix(112, -112, page)} ${-176 - Math.sin(page * 3.14) * 60}V${-60}L0 -10Z`} fill="#fffdf6" />}
    <path d="M-124 -156L-6 -138V16L-124 -2Z" fill="#8f62c4" /><path d="M124 -156L6 -138V16L124 -2Z" fill="#a679d8" />
    <path d="M-6 -138L6 -138V16H-6Z" fill="#74489f" />
    <g stroke="#ffd964" strokeWidth={7} fill="none" strokeLinecap="round"><path d="M64 -112V-46M44 -92H84M36 -66Q40 -38 64 -36Q88 -38 92 -66" /><circle cx={64} cy={-122} r={8} /></g>
    <path d="M-104 -130L-28 -118M-104 -26L-28 -14" stroke="#c9a6ee" strokeWidth={5} />
  </g>
);
/** her tea. face = it looks where it is going */
export const Cup: React.FC<{x: number; y: number; s?: number; a?: number; full?: number; face?: number; ly?: number; t?: number; worry?: number}> = ({x, y, s = 1, a = 0, full = 1, face = 0, ly = 0, t = 0, worry = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <path d="M-46 -52Q-86 -56 -82 -28Q-78 -4 -40 -8" fill="none" strokeWidth={17} /><path d="M-46 -52Q-86 -56 -82 -28Q-78 -4 -40 -8" fill="none" stroke="#fffdf6" strokeWidth={8} />
    <path d="M-52 -74Q-50 0 -22 14H22Q50 0 52 -74Z" fill="#fffdf6" />
    <path d="M-50 -48Q0 -34 50 -48L48 -30Q0 -16 -47 -30Z" fill="#ffc72e" stroke="none" />
    <ellipse cy={-74} rx={52} ry={13} fill="#fffdf6" />{full > 0 && <ellipse cy={-73} rx={42} ry={9} fill="#b8692e" stroke="none" />}
    {full > 0 && t > 0 && [-14, 12].map((q) => <path key={q} d={`M${q} -96q${8 * sn(t, 1.4, q)} -14 0 -28t0 -26`} stroke="#ffffff" strokeWidth={6} fill="none" opacity={0.7} strokeLinecap="round" />)}
    {face > 0 && (
      <g stroke="none" opacity={cl(face * 3)}>
        {[-17, 17].map((q) => <g key={q}><circle cx={q} cy={-22} r={13 * face} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={q} cy={-22 + ly * 5} r={6.5 * face} fill={INK} /></g>)}
        <path d={worry > 0.5 ? 'M-9 4Q0 -8 9 4' : 'M-7 -3Q0 3 7 -3'} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
    )}
  </g>
);

/* ================= Biscuit ================= */
export type DogMood = 'proud' | 'happy' | 'pant' | 'oh' | 'sheepish' | 'love' | 'think' | 'bliss' | 'calm' | 'run';
const FUR = '#d9954f', FURD = '#a8642c', FURL = '#fbe3b9';
export const Paint: React.FC = () => (
  <defs>
    <radialGradient id="dgF" cx=".36" cy=".24" r=".95"><stop offset="0" stopColor="#f3bd7c" /><stop offset=".55" stopColor={FUR} /><stop offset="1" stopColor="#b8743a" /></radialGradient>
    <linearGradient id="dgE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b56f33" /><stop offset="1" stopColor="#87491d" /></linearGradient>
    <radialGradient id="wht" cx=".36" cy=".24" r=".95"><stop offset="0" stopColor="#ffffff" /><stop offset=".6" stopColor="#f6f4f0" /><stop offset="1" stopColor="#c9d3e2" /></radialGradient>
    <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d99a55" /><stop offset="1" stopColor="#9d5e2c" /></linearGradient>
    <radialGradient id="yel" cx=".34" cy=".26" r=".9"><stop offset="0" stopColor="#fff9c4" /><stop offset=".5" stopColor="#ffd42e" /><stop offset="1" stopColor="#eb9d12" /></radialGradient>
    <radialGradient id="glo"><stop offset="0" stopColor="#fffbe0" stopOpacity=".95" /><stop offset=".45" stopColor="#fff3b8" stopOpacity=".5" /><stop offset="1" stopColor="#fff3b8" stopOpacity="0" /></radialGradient>
    <linearGradient id="slip" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9be3b4" /><stop offset="1" stopColor="#4bae85" /></linearGradient>
  </defs>
);
/** his head. turn -1..1 = where it points; lid 0..1 = the ear that flips shut; flap = ears and cheeks in the wind */
export const DogHead: React.FC<{t: number; mood?: DogMood; turn?: number; up?: number; lx?: number; ly?: number; lid?: number; flap?: number; sand?: number; shut?: number; hold?: 'slipper' | 'card' | 'ball' | 'rope' | 'none'; seed?: number; earL?: number}> = ({t, mood = 'happy', turn = 0, up = 0, lx = 0, ly = 0, lid = 0, flap = 0, sand = 1, shut = 0, hold = 'none', seed = 0.3, earL = 0}) => {
  const id = uid(), q = turn * 24, m = turn * 34, v = -up * 12, w = Math.sin(t * 34) * flap, closed = mood === 'bliss' ? 1 : Math.max(blink(t, seed), shut);
  const big = mood === 'love' ? 1.28 : mood === 'oh' ? 1.2 : 1, pup = mood === 'love' ? 14.5 : mood === 'oh' ? 7 : 10.5;
  const ear = (d: number) => {
    // the left ear hangs; the right one stands half up and can shut like a lid
    const shutK = d > 0 ? lid : 1, wind = flap * (d > 0 ? 70 : 74) + w * 12;
    const a = d > 0 ? mix(-62, 14, shutK) - wind * turn * (turn < 0 ? -1 : 1) : -12 + earL + wind * (turn < 0 ? -1 : 1) * -1 * turn;
    return (
      <g key={d} transform={`translate(${d * 50 + q * 0.5} ${-42}) rotate(${d > 0 ? a : a}) scale(${d} 1)`}>
        <path d="M-14 -14Q34 -26 46 22Q54 74 26 86Q-2 80 -6 40Q-22 12 -14 -14Z" fill="url(#dgE)" stroke={INK} strokeWidth={7} />
        {d > 0 && lid < 0.5 && <path d="M4 4Q26 2 30 28Q34 56 22 66Q8 56 8 34Q-2 18 4 4Z" fill="#f2b38c" opacity={1 - lid * 2} />}
      </g>
    );
  };
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {ear(-1)}
      <path d="M0 -76Q58 -76 70 -22Q82 32 46 56Q22 72 0 72Q-22 72 -46 56Q-82 32 -70 -22Q-58 -76 0 -76Z" fill="url(#dgF)" stroke={INK} strokeWidth={7} />
      <path d={`M${q * 1.2 - 13} -74Q${q * 1.4} -20 ${q * 1.4 + 1} 0L${q * 1.2 + 14} -73Z`} fill={FURL} opacity={0.9} />
      {ear(1)}
      {/* cheeks and muzzle */}
      {flap > 0 && [-1, 1].map((d) => <ellipse key={d} cx={m * 0.8 + d * 30 - turn * 12 * flap} cy={38 + v + w * 9 * d} rx={24 + 7 * flap} ry={19 + w * 6} fill={FURL} stroke={INK} strokeWidth={5} />)}
      <path d={`M${m - 42} ${22 + v}Q${m - 38} ${-8 + v} ${m} ${-8 + v}Q${m + 38} ${-8 + v} ${m + 42} ${22 + v}Q${m + 38} ${52 + v} ${m} ${54 + v}Q${m - 38} ${52 + v} ${m - 42} ${22 + v}Z`} fill={FURL} />
      {/* mouth */}
      <g transform={`translate(${m} ${28 + v})`}>
        {(mood === 'pant' || mood === 'happy' || mood === 'proud' || mood === 'run') && hold === 'none' ? (
          <g>
            <path d="M-26 -4Q0 8 26 -4Q24 32 0 34Q-24 32 -26 -4Z" fill="#7a2230" stroke={INK} strokeWidth={5} />
            <path d={`M-13 16Q0 8 13 16V${mood === 'pant' || mood === 'run' ? 44 + sn(t, 0.32) * 5 : 28}Q0 ${mood === 'pant' || mood === 'run' ? 62 + sn(t, 0.32) * 5 : 36} -13 ${mood === 'pant' || mood === 'run' ? 44 + sn(t, 0.32) * 5 : 28}Z`} fill="#ff8d94" stroke={INK} strokeWidth={4} />
            <path d="M-30 -6Q-14 8 0 -3Q14 8 30 -6" fill="none" stroke={INK} strokeWidth={5} />
          </g>
        ) : mood === 'oh' && hold === 'none' ? <ellipse cy={13} rx={10} ry={13} fill="#7a2230" stroke={INK} strokeWidth={5} />
          : mood === 'sheepish' ? <path d="M-26 6Q-18 -3 -10 5T6 5T26 2" fill="none" stroke={INK} strokeWidth={5.5} />
          : mood === 'think' ? <path d="M-14 8Q0 2 16 6" fill="none" stroke={INK} strokeWidth={5.5} />
          : <path d="M-24 0Q-12 14 0 2Q12 14 24 0" fill="none" stroke={INK} strokeWidth={5.5} />}
      </g>
      {/* nose, never clean */}
      <path d={`M${m - 21} ${2 + v}Q${m - 20} ${-15 + v} ${m} ${-15 + v}Q${m + 20} ${-15 + v} ${m + 21} ${2 + v}Q${m + 12} ${17 + v} ${m} ${18 + v}Q${m - 12} ${17 + v} ${m - 21} ${2 + v}Z`} fill="#3b2230" stroke={INK} strokeWidth={4} />
      <ellipse cx={m - 7} cy={-6 + v} rx={6} ry={3.6} fill="#fff" opacity={0.7} />
      {sand > 0 && (
        <g>
          <path d={`M${m - 15} ${-9 + v}Q${m - 2} ${-26 + v} ${m + 15} ${-10 + v}Q${m + 2} ${-3 + v} ${m - 15} ${-9 + v}Z`} fill="#f8dfa9" stroke="#c99d58" strokeWidth={2.5} />
          {[[-27, 12], [25, 16], [-20, 25], [30, 6], [16, 28]].map(([a, b], i) => <circle key={i} cx={m + a} cy={b + v} r={3.2} fill="#e3b872" />)}
        </g>
      )}
      {/* eyes */}
      {[-1, 1].map((d) => {
        const ex = q + d * 29 * (1 - Math.abs(turn) * 0.12), ey = -24 + v * 0.6, r = 18 * big;
        if (closed > 0.9) return <path key={d} d={mood === 'bliss' || mood === 'proud' ? `M${ex - 14} ${ey + 3}Q${ex} ${ey - 14} ${ex + 14} ${ey + 3}` : `M${ex - 14} ${ey}Q${ex} ${ey + 9} ${ex + 14} ${ey}`} fill="none" stroke={INK} strokeWidth={6} />;
        return (
          <g key={d}>
            <clipPath id={id + (d > 0 ? 'r' : 'l')}><ellipse cx={ex} cy={ey} rx={r * 0.92} ry={r * 1.08} /></clipPath>
            <g clipPath={`url(#${id + (d > 0 ? 'r' : 'l')})`}>
              <rect x={ex - 30} y={ey - 30} width={60} height={60} fill="#fffdf6" />
              <circle cx={ex + lx * 7} cy={ey + ly * 7} r={pup} fill="#2b1a10" />
              <circle cx={ex + lx * 7 + 4} cy={ey + ly * 7 - 5} r={pup * 0.36} fill="#fff" />
              {mood === 'love' && <circle cx={ex + lx * 7 - 5} cy={ey + ly * 7 + 6} r={3.5} fill="#ffd964" />}
              {(mood === 'proud' || mood === 'sheepish' || mood === 'think') && <rect x={ex - 30} y={ey - 34} width={60} height={mood === 'proud' ? 24 : 20} fill={FUR} transform={`rotate(${mood === 'sheepish' ? d * 14 : mood === 'think' && d > 0 ? -8 : d * -5} ${ex} ${ey})`} />}
              {closed > 0 && <rect x={ex - 30} y={ey - r * 1.2} width={60} height={r * 2.4 * closed} fill={FUR} />}
            </g>
            <ellipse cx={ex} cy={ey} rx={r * 0.92} ry={r * 1.08} fill="none" stroke={INK} strokeWidth={5} />
          </g>
        );
      })}
      {[-1, 1].map((d) => <ellipse key={d} cx={q + d * 30} cy={-55 + v * 0.5 - (mood === 'oh' || mood === 'love' ? 5 : 0) + (mood === 'sheepish' ? 1 : 0)} rx={10} ry={5.5} fill={FURL} transform={`rotate(${d * (mood === 'sheepish' || mood === 'think' ? 24 : -12)} ${q + d * 30} -55)`} />)}
      {hold === 'slipper' && <Slipper x={m + 2} y={50 + v} s={0.92} a={-8} />}
      {hold === 'ball' && <Ball x={m} y={46 + v} r={27} />}
      {hold === 'rope' && <path d={`M${m - 34} ${32 + v}Q${m} ${46 + v} ${m + 34} ${32 + v}`} stroke={INK} strokeWidth={17} fill="none" />}
      {hold === 'rope' && <path d={`M${m - 34} ${32 + v}Q${m} ${46 + v} ${m + 34} ${32 + v}`} stroke="#f3dcab" strokeWidth={10} fill="none" />}
      {hold === 'card' && <g transform={`translate(${m} ${46 + v}) rotate(-5)`}><rect x={-46} y={-8} width={92} height={62} rx={4} fill="#fff3d3" stroke={INK} strokeWidth={5} /><path d="M-46 -8L0 24L46 -8" stroke="#d6b27a" strokeWidth={4} fill="none" /></g>}
    </g>
  );
};
const Collar = () => <g><path d="M-44 0Q0 26 44 0" stroke={INK} strokeWidth={21} fill="none" strokeLinecap="round" /><path d="M-44 0Q0 26 44 0" stroke="#7b4fc0" strokeWidth={12} fill="none" strokeLinecap="round" /><circle cy={24} r={12} fill="url(#yel)" stroke={INK} strokeWidth={5} /></g>;
type HeadBits = Omit<React.ComponentProps<typeof DogHead>, 't'>;
type DogP = {t: number; x: number; y: number; s?: number; sq?: number; a?: number; up?: number; wag?: number; shadow?: boolean; slippers?: boolean; head?: HeadBits; tilt?: number};
/** sitting, facing us. y = the ground, 220 px tall at s = 1 */
export const DogSit: React.FC<DogP & {paw?: number; point?: number}> = ({t, x, y, s = 1, sq = 0, a = 0, up = 0, wag = 1, shadow = true, slippers, head = {}, tilt = 0, paw = 0, point = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    {shadow && <ellipse cx={16 * s} cy={2} rx={104 * s} ry={15 * s} fill="#8a78b0" opacity={0.34} />}
    <g transform={`translate(0 ${-up}) rotate(${a}) scale(${s * (1 + sq * 0.55)} ${s * (1 - sq)})`} strokeLinejoin="round" strokeLinecap="round">
      <g transform={`translate(56 -34) rotate(${sn(t, 0.34) * 26 * wag})`}><path d="M-8 8Q34 0 46 -40Q58 -64 74 -52Q78 -8 34 18Q8 30 -8 24Z" fill="url(#dgF)" stroke={INK} strokeWidth={7} /></g>
      <path d="M-62 -4Q-78 -44 -48 -84Q-40 -128 0 -128Q40 -128 48 -84Q78 -44 62 -4Q0 12 -62 -4Z" fill="url(#dgF)" stroke={INK} strokeWidth={7} />
      <path d="M-26 -108Q0 -122 26 -108Q38 -60 22 -24Q0 -12 -22 -24Q-38 -60 -26 -108Z" fill={FURL} />
      {[-1, 1].map((d) => <ellipse key={d} cx={d * 58} cy={-8} rx={25} ry={14} fill="url(#dgF)" stroke={INK} strokeWidth={6} />)}
      {[-1, 1].map((d) => {
        const lift = d > 0 ? Math.max(paw, point) : 0;
        return (
          <g key={d} transform={lift ? `translate(${d * 22} -78) rotate(${-lift * (point ? 112 : 128)}) translate(${-d * 22} 78)` : undefined}>
            <path d={`M${d * 22 - 13} -78L${d * 24 - 14} -8H${d * 24 + 14}L${d * 22 + 13} -78`} fill="url(#dgF)" stroke={INK} strokeWidth={6} />
            <ellipse cx={d * 25} cy={-5} rx={21} ry={13} fill={FURL} stroke={INK} strokeWidth={6} />
            {slippers && <Slipper x={d * 27} y={-4} s={0.62} a={d * 6} worn />}
          </g>
        );
      })}
      <g transform="translate(0 -110)"><Collar /></g>
      <g transform={`translate(0 -166) rotate(${tilt})`}><DogHead t={t} {...head} /></g>
    </g>
  </g>
);
/** the first picture of the film: his back end in a hole, the tail going round like a fan */
export const DogBum: React.FC<{t: number; x: number; y: number; s?: number; sq?: number; fan?: number; dig?: number; slippers?: boolean}> = ({t, x, y, s = 1, sq = 0, fan = 1, dig = 1, slippers}) => {
  const j = Math.sin(t * 40) * 4 * dig, spin = t * 1500;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={14 * s} cy={4 * s} rx={112 * s} ry={15 * s} fill="#8a78b0" opacity={0.32} />
      <g transform={`scale(${s * (1 + sq * 0.5)} ${s * (1 - sq)})`}>
        <g transform={`translate(${j} ${Math.abs(j)})`}>
          <path d="M-74 -10Q-104 -84 -62 -138Q0 -186 62 -138Q104 -84 74 -10Q0 8 -74 -10Z" fill="url(#dgF)" stroke={INK} strokeWidth={8} />
          <path d="M-34 -14Q-46 -76 -6 -98Q0 -90 6 -98Q46 -76 34 -14Q0 -4 -34 -14Z" fill={FURL} opacity={0.75} />
          <path d="M0 -92V-34" stroke={FURD} strokeWidth={6} opacity={0.6} />
          <g transform="translate(0 -128)">
            {fan > 0 && [0.55, 0.36, 0.2].map((o, i) => <g key={i} transform={`rotate(${spin - (i + 1) * 46})`} opacity={o * fan}><path d="M-9 0Q-22 -56 -4 -92Q14 -98 18 -78Q22 -40 9 0Z" fill={FUR} /></g>)}
            <g transform={`rotate(${fan > 0 ? spin * fan : sn(t, 0.5) * 24})`}><path d="M-11 6Q-24 -54 -4 -94Q14 -104 20 -80Q24 -38 11 6Z" fill="url(#dgF)" stroke={INK} strokeWidth={7} /></g>
            <circle r={12} fill={FUR} stroke={INK} strokeWidth={5} />
          </g>
          {[-1, 1].map((d) => (
            <g key={d} transform={`translate(${d * 54} ${-6 + d * j * 0.7})`}>
              <path d="M-26 6Q-30 -30 0 -34Q30 -30 26 6Q0 18 -26 6Z" fill="url(#dgF)" stroke={INK} strokeWidth={7} />
              <ellipse cy={-4} rx={12} ry={8} fill="#8a4a4a" /><circle cx={-13} cy={-18} r={4.6} fill="#8a4a4a" /><circle cy={-22} r={4.6} fill="#8a4a4a" /><circle cx={13} cy={-18} r={4.6} fill="#8a4a4a" />
            </g>
          ))}
          {slippers && [-1, 1].map((d) => <Slipper key={d} x={d * 118} y={-20 + Math.abs(Math.sin(t * 20 + d)) * -16} s={0.78} a={d * (60 + Math.sin(t * 20 + d) * 20)} />)}
        </g>
      </g>
    </g>
  );
};
/** from the side, running to the right (dir = 1) or left. ph = how far the gallop has gone */
export const DogRun: React.FC<{t: number; x: number; y: number; s?: number; dir?: number; ph: number; head?: HeadBits; stand?: number; dig?: number; a?: number; slippers?: boolean}> = ({t, x, y, s = 1, dir = 1, ph, head = {}, stand = 0, dig = 0, a = 0, slippers}) => {
  const g = 1 - stand, w = ph * Math.PI * 2, up = Math.max(0, Math.sin(w)) * 34 * g, bend = Math.cos(w) * 9 * g;
  const leg = (bx: number, back_: boolean, far: boolean) => {
    const r = Math.sin(w + (back_ ? Math.PI : 0) + (far ? 0.6 : 0)) * 58 * g + (dig && !back_ ? Math.sin(t * 38 + (far ? 3 : 0)) * 40 * dig + 20 * dig : 0);
    return (
      <g key={`${bx}${far}`} transform={`translate(${bx + (far ? 14 : 0)} -66) rotate(${-r})`}>
        <path d="M-15 0L-13 50Q-14 66 4 66Q26 66 22 52Q14 46 14 0Z" fill={far ? '#bb7839' : 'url(#dgF)'} stroke={INK} strokeWidth={6.5} />
        {slippers && !back_ && <Slipper x={6} y={58} s={0.6} a={4} worn />}
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={6 * s} cy={2} rx={(118 - up * 0.6) * s} ry={14 * s} fill="#8a78b0" opacity={0.34} />
      <g transform={`scale(${s * dir} ${s}) translate(0 ${-up}) rotate(${a + bend * 0.7})`} strokeLinejoin="round" strokeLinecap="round">
        {leg(-52, true, true)}{leg(44, false, true)}
        <g transform={`translate(-84 -112) rotate(${g > 0.5 ? -12 + sn(t, 0.2) * 12 : sn(t, 0.34) * 24})`}><path d="M10 -12Q-34 -14 -58 -46Q-76 -52 -78 -30Q-60 14 4 20Z" fill="url(#dgF)" stroke={INK} strokeWidth={7} /></g>
        <path d={`M-92 -96Q-90 -138 -30 ${-136 - bend}Q40 ${-140 - bend} 78 -128Q98 -92 76 -62Q20 -44 -50 -52Q-92 -58 -92 -96Z`} fill="url(#dgF)" stroke={INK} strokeWidth={7} />
        <path d="M70 -64Q20 -48 -44 -55Q-20 -78 40 -80Z" fill={FURL} opacity={0.85} />
        {leg(-62, true, false)}{leg(36, false, false)}
        <g transform="translate(76 -122) rotate(-52)"><Collar /></g>
        <g transform={`translate(94 -164) rotate(${-bend * 0.7 + (head.flap ? 8 : 0)})`}><DogHead t={t} turn={0.85} {...head} /></g>
      </g>
    </g>
  );
};
export const Slipper: React.FC<{x: number; y: number; s?: number; a?: number; worn?: boolean; o?: number}> = ({x, y, s = 1, a = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" opacity={o}>
    <path d="M-66 4Q-70 -10 -44 -10H40Q70 -10 68 6Q66 20 40 20H-46Q-64 18 -66 4Z" fill="#fff0c8" />
    <path d="M-64 6Q0 14 67 6Q64 20 40 20H-46Q-62 18 -64 6Z" fill="#f2a63c" />
    <path d="M-8 -8Q-2 -44 32 -42Q60 -38 62 -4Q28 2 -8 -8Z" fill="url(#slip)" />
    <rect x={14} y={-32} width={20} height={16} rx={3} fill="#ffd964" strokeWidth={4} transform="rotate(-8 24 -24)" /><path d="M10 -18l6 2M34 -34l4 -5M36 -20l6 0" strokeWidth={3} />
    <path d="M58 -12Q70 -18 64 -28" fill="#fff0c8" strokeWidth={5} />
  </g>
);
export const Ball: React.FC<{x: number; y: number; r: number; a?: number}> = ({x, y, r, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 40})`} stroke={INK} strokeWidth={5}>
    <circle r={40} fill="url(#yel)" /><path d="M-34 -20Q-4 -4 -14 37M34 20Q4 4 14 -37" stroke="#fffbe6" strokeWidth={6} fill="none" /><ellipse cx={-14} cy={-22} rx={9} ry={5} fill="#fff" stroke="none" opacity={0.9} transform="rotate(-30 -14 -22)" />
  </g>
);

/* ================= the gull and the crab ================= */
/** standing on 0,0; 150 px tall */
export const Gull: React.FC<{t: number; x: number; y: number; s?: number; dir?: number; lx?: number; ly?: number; flap?: number; oh?: number; a?: number; sq?: number; shut?: number; legs?: number; children?: any; o?: number; turn?: number}> = ({t, x, y, s = 1, dir = 1, lx = 0.5, ly = 0, flap = 0, oh = 0, a = 0, sq = 0, shut = 0, legs = 1, children, turn = 1}) => {
  const w = Math.sin(t * 30) * 46 * flap - 30 * flap, c = Math.max(shut, blink(t, 0.8));
  return (
    <g transform={`translate(${x} ${y}) scale(${s * dir} ${s}) rotate(${a})`} stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
      {legs > 0 && <path d="M-8 -34V-2M-8 -2H12M10 -34V-2M10 -2H28" stroke="#ef8a2c" strokeWidth={7} fill="none" />}
      <g transform={`scale(${1 + sq * 0.4} ${1 - sq})`}>
        <path d="M-88 -62Q-60 -100 -18 -96L30 -84Q46 -34 0 -28Q-50 -26 -88 -62Z" fill="url(#wht)" />
        <path d="M-108 -58L-60 -84L-52 -56Z" fill="#5b6b80" />
        <g transform={`rotate(${w} 4 -76)`}><path d={flap > 0.1 ? 'M10 -82Q-20 -150 -96 -164Q-78 -120 -44 -72Q-14 -56 10 -82Z' : 'M14 -78Q-20 -100 -82 -58Q-30 -34 8 -50Z'} fill="#a9b8cc" /></g>
        <g transform={`translate(${28 * turn} -112)`}>
          <path d="M-26 30Q-34 -26 6 -30Q38 -28 34 6Q32 34 8 44Z" fill="url(#wht)" />
          <g transform={`rotate(${oh * 14})`}><path d="M28 2Q58 0 68 12Q48 18 28 14Z" fill="#ffb52e" /></g>
          {oh > 0 && <path d={`M26 14Q46 ${18 + oh * 16} 56 ${18 + oh * 14}Q40 ${28 + oh * 14} 24 24Z`} fill="#ef8a2c" />}
          <path d="M24 24V19" />
          {c > 0.9 ? <path d="M2 -4Q12 4 22 -4" fill="none" /> : <g><circle cx={12} cy={-5} r={12 + oh * 4} fill="#fff" strokeWidth={4.5} /><circle cx={12 + lx * 4.5} cy={-5 + ly * 4.5} r={5.5} fill={INK} stroke="none" /></g>}
          <path d={`M2 ${-21 - oh * 7}L20 ${-23 - oh * 4}`} strokeWidth={5} />
        </g>
      </g>
      {children}
    </g>
  );
};
export const Crab: React.FC<{t: number; x: number; y: number; s?: number; up?: number; wave?: number; oh?: number; lx?: number}> = ({t, x, y, s = 1, up = 0, wave = 0, oh = 0, lx = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    {[-1, 1].map((d) => [0, 1, 2].map((i) => <path key={`${d}${i}`} d={`M${d * 30} -16Q${d * (54 + i * 4)} ${-34 + i * 12} ${d * (62 + i * 2)} ${i * 6 - 6 + Math.sin(t * 22 + i * 2 + d) * 4 * up}`} fill="none" stroke="#e8792e" strokeWidth={8} />))}
    {[-1, 1].map((d) => <g key={d} transform={`rotate(${d * (wave ? -30 * wave + Math.sin(t * 16 + d) * 16 * wave : 0)} ${d * 34} -30)`}><path d={`M${d * 34} -30Q${d * 62} -40 ${d * 58} -62`} fill="none" stroke="#e8792e" strokeWidth={9} /><path d={`M${d * 58} -58Q${d * 36} -78 ${d * 50} -96Q${d * 56} -80 ${d * 64} -84Q${d * 64} -98 ${d * 76} -92Q${d * 86} -68 ${d * 58} -58Z`} fill="#ff9a4a" /></g>)}
    <path d="M-46 -24Q-44 -56 0 -56Q44 -56 46 -24Q30 0 0 0Q-30 0 -46 -24Z" fill="#ff9a4a" />
    {[-1, 1].map((d) => <g key={d}><path d={`M${d * 14} -54V-70`} /><circle cx={d * 14} cy={-76} r={11} fill="#fff" /><circle cx={d * 14 + lx * 4} cy={-76} r={5} fill={INK} stroke="none" /></g>)}
    {oh > 0.5 ? <ellipse cy={-24} rx={7} ry={9} fill="#7a2230" /> : <path d="M-12 -26Q0 -14 12 -26" fill="none" />}
  </g>
);

/* ================= sand in the air ================= */
/** grains thrown from x,y between a and b (seconds); vx, vy = speed in px a second; g = gravity */
export const Spray: React.FC<{t: number; a: number; b: number; x: number; y: number; vx?: number; vy?: number; g?: number; n?: number; spread?: number; r?: number; seed?: number; floor?: number; life?: number}> = ({t, a, b, x, y, vx = 0, vy = -700, g = 1500, n = 46, spread = 0.35, r = 9, seed = 0, floor = 1200, life = 1.6}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const at = a + ((i + rnd(i + seed) * 0.8) / n) * (b - a), d = t - at;
      if (d < 0 || d > life) return null;
      const s = Math.hypot(vx, vy), p = x + (vx + (rnd(i * 3 + seed) - 0.5) * s * spread * 2) * d, q = y + (vy * (0.7 + 0.4 * rnd(i * 5 + seed)) + (g * d) / 2) * d;
      return q > floor ? null : <circle key={i} cx={p} cy={q} r={r * (0.45 + rnd(i * 7 + seed) * 0.9)} fill={['#f8dfa9', '#e9c384', '#d9ad68', '#fff0c8'][i % 4]} stroke="#b98a48" strokeWidth={r > 6 ? 1.6 : 0.8} opacity={cl((life - d) * 4)} />;
    })}
  </g>
);
/** a soft burst of dusty sand */
export const Dust: React.FC<{t: number; a: number; x: number; y: number; r?: number; n?: number; d?: number; seed?: number; c?: string}> = ({t, a, x, y, r = 90, n = 9, d = 0.7, seed = 0, c = '#fbe9c2'}) => {
  const p = (t - a) / d;
  if (p < 0 || p > 1) return null;
  const puff = [...Array(n)].map((_, i) => { const g = (i / n) * 6.28 + rnd(i + seed); return [x + Math.cos(g) * r * eo(p) * (0.5 + 0.5 * rnd(i * 5 + seed)), y + Math.sin(g) * r * eo(p) * 0.45, r * 0.5 * (0.55 + rnd(i * 3 + seed) * 0.5) * (1 - p * 0.3)]; });
  return <g opacity={(1 - p) ** 1.3 * 0.95}>{puff.map(([a, b, q], i) => <circle key={i} cx={a} cy={b + q * 0.16} r={q} fill="#e3c08a" />)}{puff.map(([a, b, q], i) => <circle key={'l' + i} cx={a - q * 0.06} cy={b - q * 0.04} r={q * 0.9} fill={c} />)}</g>;
};
/** sand on the lens: k = how much is there; wiped 0..1 from left to right */
export const LensSand: React.FC<{k: number; seed?: number; children?: any}> = ({k, seed = 0}) => k <= 0 ? null : (
  <g>
    <rect width={1920} height={1080} fill="#f4d69b" opacity={cl(k * 1.4 - 0.4)} />
    {[...Array(90)].map((_, i) => { const e = cl(k * 2 - rnd(i * 3 + seed)); return e <= 0 ? null : <circle key={i} cx={rnd(i + seed) * 1960 - 20} cy={rnd(i * 7 + seed) * 1120 - 20} r={(46 + rnd(i * 5 + seed) * 120) * e} fill={['#f8dfa9', '#efcd90', '#e3b872', '#fbe9c2'][i % 4]} />; })}
    {[...Array(120)].map((_, i) => <circle key={'g' + i} cx={rnd(i * 2 + seed) * 1920} cy={rnd(i * 9 + seed) * 1080} r={3 + rnd(i) * 6} fill={i % 2 ? '#c99d58' : '#fff6dc'} opacity={cl(k * 2 - 0.6)} />)}
  </g>
);
export const Glo: React.FC<{x: number; y: number; r: number; o?: number}> = ({x, y, r, o = 1}) => <circle cx={x} cy={y} r={r} fill="url(#glo)" stroke="none" opacity={cl(o)} />;

/** soft beams of light that fade away before they reach anything */
export const Rays: React.FC<{x: number; y: number; n?: number; r: number; c?: string; o?: number; a?: number}> = ({x, y, n = 12, r, c = '#fff6cf', o = 0.5, a = 0}) => {
  const id = uid();
  return o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={cl(o)} stroke="none">
      <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={0} cy={0} r={r}><stop offset="0" stopColor={c} stopOpacity={0.9} /><stop offset=".4" stopColor={c} stopOpacity={0.55} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient>
      <path d={[...Array(n)].map((_, i) => { const g = (i / n) * 6.283, w = (0.24 * 6.283) / n; return `M0 0L${Math.cos(g - w) * r} ${Math.sin(g - w) * r}L${Math.cos(g + w) * r} ${Math.sin(g + w) * r}Z`; }).join('')} fill={`url(#${id})`} />
    </g>
  );
};

/* ================= the postcard ================= */
/** 960 x 560, folded in the middle. open = 0 shut .. 1 flat; lit = which half shines */
export const Postcard: React.FC<{t: number; x: number; y: number; s?: number; a?: number; open?: number; l?: number; r?: number; tale?: number; since?: number}> = ({t, x, y, s = 1, a = 0, open = 1, l = 1, r = 1, tale = 0}) => {
  const paper = (d: number) => <><path d={d < 0 ? 'M-480 -272L-300 -280L0 -276V280L-250 276L-480 280Z' : 'M0 -276L260 -282L480 -274V276L200 282L0 280Z'} fill={d < 0 ? '#fff3d6' : '#fdeccb'} stroke={INK} strokeWidth={7} strokeLinejoin="round" /><path d={d < 0 ? 'M-456 -250H-20V254H-456Z' : 'M20 -250H456V254H20Z'} fill="none" stroke="#e3c58f" strokeWidth={4} /></>;
  const pen = {fill: 'none', stroke: '#54607c', strokeWidth: 6, strokeLinecap: 'round', strokeLinejoin: 'round'} as const;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <path d={`M-470 -262H${480 * open}V300H-470Z`} fill="#6d5b8f" opacity={0.18} transform="translate(12 16)" />
      {paper(-1)}
      {tale < 1 && (
        <g>
          <g opacity={0.3 + 0.7 * l}>
            {l > 0.01 && <rect x={-456} y={-250} width={436} height={504} fill="#fffbe0" opacity={0.8 * l} />}
            <path d="M-440 190Q-330 172 -220 192T-30 188" {...pen} opacity={0.6} />
            {/* the red post, a child's drawing */}
            <path d="M-372 180V-20Q-352 -28 -334 -20V182Z" fill="#f2897c" stroke="#b3362c" strokeWidth={6} strokeLinejoin="round" /><circle cx={-353} cy={-46} r={27} fill="#f2897c" stroke="#b3362c" strokeWidth={6} /><path d="M-366 0l28 26M-366 50l28 26M-366 100l28 26" stroke="#b3362c" strokeWidth={5} />
            <path d="M-316 132H-52" {...pen} strokeDasharray="18 14" /><path d="M-300 118L-318 132L-300 146M-68 118L-50 132L-68 146" {...pen} />
            <Txt x={-184} y={92} s={92} c="#3c4763">5 m</Txt>
          </g>
        </g>
      )}
      <g transform={`scale(${Math.max(0.02, open)} 1) skewY(${(1 - open) * -16})`}>
        {paper(1)}
        {tale < 1 && open > 0.3 && (
          <g opacity={0.3 + 0.7 * r}>
            {r > 0.01 && <rect x={20} y={-250} width={436} height={504} fill="#fffbe0" opacity={0.8 * r} />}
            <path d="M30 188Q130 172 240 192T450 186" {...pen} opacity={0.6} />
            <path d="M334 180V-60Q352 -68 372 -60V182Z" fill="#8fc0f0" stroke="#225c9c" strokeWidth={6} strokeLinejoin="round" /><path d="M340 -30l28 26M340 20l28 26M340 70l28 26M340 120l28 26" stroke="#225c9c" strokeWidth={5} />
            <path d="M326 -84q14 -22 30 -12l16 10l-14 6q-8 18 -28 8Z" {...pen} strokeWidth={5} /><path d="M344 -72v10M354 -72v10" {...pen} strokeWidth={4} />
            <path d="M52 132H316" {...pen} strokeDasharray="18 14" /><path d="M68 118L50 132L68 146M300 118L318 132L300 146" {...pen} />
            <Txt x={184} y={92} s={92} c="#3c4763">5 m</Txt>
          </g>
        )}
        <path d="M0 -276V280" stroke="#c9a468" strokeWidth={6} />
        <path d="M0 -276H46V280H0Z" fill="#9b7a48" opacity={0.16} />
      </g>
    </g>
  );
};
/** the treasure box; lid 0..1. 200 wide, stands on 0,0 */
export const Box: React.FC<{x: number; y: number; s?: number; lid?: number; o?: number; ghost?: boolean; children?: any}> = ({x, y, s = 1, lid = 0, o = 1, ghost, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} stroke={INK} strokeWidth={7} strokeLinejoin="round">
    {ghost && <path d="M-112 6V-100Q-112 -168 0 -168Q112 -168 112 -100V6Z" fill="#fffbe0" stroke="#fff" strokeWidth={22} />}
    {lid > 0 && <g><path d={`M-100 -84L${-100 + lid * 8} ${-84 - 88 * lid}Q0 ${-104 - 104 * lid} ${100 - lid * 8} ${-84 - 88 * lid}L100 -84Z`} fill="#8a4f24" /><path d={`M-80 -86L-74 ${-88 - 66 * lid}Q0 ${-104 - 78 * lid} 74 ${-88 - 66 * lid}L80 -86Z`} fill="#e9c1e8" strokeWidth={4} /></g>}
    {children}
    <path d="M-100 -84H100V-6Q0 4 -100 -6Z" fill="url(#wood)" />
    {lid <= 0 && <path d="M-104 -84Q-100 -146 0 -148Q100 -146 104 -84Z" fill="url(#wood)" />}
    <path d="M-66 -80V-4M66 -80V-4" stroke="#7a4a20" strokeWidth={5} /><path d="M-100 -48H100" stroke="#7a4a20" strokeWidth={4} opacity={0.6} />
    {lid <= 0 && <path d="M-66 -86Q-62 -136 -56 -142M66 -86Q62 -136 56 -142" stroke="#7a4a20" strokeWidth={5} fill="none" />}
    <rect x={-20} y={-96} width={40} height={38} rx={7} fill="#ffd042" /><circle cy={-79} r={6} fill={INK} stroke="none" /><path d="M0 -78V-66" strokeWidth={5} />
  </g>
);

/* ================= seen from above ================= */
/** the map: 80 px to a metre, the middle of the plan at 960,585. v = what the camera looks at (map pixels) and its zoom */
export const U = 80;
export const M = (p: XY): P => [960 + p[0] * U, 585 - p[1] * U];
export type MapView = {x: number; y: number; z: number};
export const mapView = (t: number, s: [number, number, number, number][], drift = 1): MapView => ({
  x: kf(t, s.map((q) => [q[0], q[1]] as [number, number])) + sn(t, 7.3) * 5 * drift, y: kf(t, s.map((q) => [q[0], q[2]] as [number, number])) + sn(t, 5.9, 0.3) * 4 * drift,
  z: Math.exp(kf(t, s.map((q) => [q[0], Math.log(q[3])] as [number, number]))),
});
export const mapAt = (v: MapView, p: XY): P => { const [x, y] = M(p); return [960 + (x - v.x) * v.z, 540 + (y - v.y) * v.z]; };
export const Map: React.FC<{v: MapView; t: number; children: any; warm?: number}> = ({v, t, children, warm = 0}) => (
  <g transform={`translate(960 540) scale(${v.z}) translate(${-v.x} ${-v.y})`}>
    {/* the sand from above, turned so that the sea is on the far side, as in the pictures from the front */}
    <g transform="rotate(180 960 490)"><Pic id="sand" x={-360} y={-252} w={2640} /></g>
    {[0, 1, 2].map((i) => <path key={i} d={`M-300 ${96 + i * 13}${[...Array(13)].map((_, k) => `Q${-300 + k * 200 + 50} ${96 + i * 13 + sn(t, 3.7, k * 0.31 + i * 0.2) * 16} ${-300 + k * 200 + 100} ${96 + i * 13 + sn(t, 4.3, k * 0.17) * 8}T${-300 + (k + 1) * 200} ${96 + i * 13}`).join('')}`} fill="none" stroke="#fff" strokeWidth={5 - i} opacity={0.5 - i * 0.13} />)}
    {warm > 0 && <rect x={-400} y={-300} width={2700} height={1700} fill="#ffb347" opacity={0.17 * warm} />}
    {children}
  </g>
);
export const mapArc = (post: XY, a: number, b: number, r = ROPE) => arcPts(post, a, b, r, 100).map((p, i) => `${i ? 'L' : 'M'}${M(p).map((q) => q.toFixed(1)).join(' ')}`).join('');
/** paw prints and the line of the circle, from a to b degrees */
export const MapTrail: React.FC<{post: XY; a: number; b: number; col: string; glow?: number}> = ({post, a, b, col, glow = 0}) => {
  if (Math.abs(b - a) < 0.5) return null;
  const d = mapArc(post, a, b), n = Math.floor(Math.abs(b - a) / 4);
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke="#b98a48" strokeWidth={17} opacity={0.3} />
      {glow > 0 && <path d={d} stroke="#fffbe0" strokeWidth={34} opacity={glow * 0.9} />}
      <path d={d} stroke={col} strokeWidth={8 + glow * 4} />
      {[...Array(n)].map((_, i) => { const g = a + Math.sign(b - a) * (i + 0.5) * 4, [x, y] = M(on(post, g, ROPE + (i % 2 ? 0.11 : -0.11))); return <g key={i} transform={`translate(${x} ${y}) rotate(${-g})`} fill="#8f6430"><ellipse rx={5.5} ry={6.5} /><circle cx={-6} cy={-8} r={2.4} /><circle cy={-10} r={2.4} /><circle cx={6} cy={-8} r={2.4} /></g>; })}
    </g>
  );
};
export const MapHole: React.FC<{p: XY; k?: number; s?: number}> = ({p, k = 1, s = 1}) => { const [x, y] = M(p); return k <= 0 ? null : <g data-hole={p.map((q) => q.toFixed(3)).join(' ')} transform={`translate(${x} ${y}) scale(${k * s})`}><path d="M-34 6Q-40 -30 -4 -36Q38 -38 40 0Q38 34 4 36Q-30 34 -34 6Z" fill="#f6d9a0" stroke={SANDL} strokeWidth={3.5} /><circle r={23} fill="#8f5f32" stroke="#6f4522" strokeWidth={4} /><path d="M-17 9A20 20 0 0 0 19 6A24 24 0 0 1 -17 9Z" fill="#c89657" /></g>; };
export const MapPost: React.FC<{red?: boolean; x?: number; y?: number; s?: number}> = ({red, x, y, s = 1}) => { const [a, b] = M(red ? [-4, 0] : [4, 0]); return (
  <g transform={`translate(${x ?? a} ${y ?? b}) scale(${s})`}><path d="M0 -14L64 10Q70 26 54 30L0 14Z" fill="#8a78b0" opacity={0.32} /><circle r={20} fill={red ? '#a82a26' : '#1d5597'} stroke={INK} strokeWidth={5} /><circle r={red ? 15 : 17} fill={red ? '#f2604f' : '#7fbdf5'} stroke={INK} strokeWidth={red ? 3.5 : 2.5} /><circle cx={-5} cy={-6} r={4.5} fill="#fff" opacity={0.85} /></g>); };
/** Aunt Meera from above: a big round straw hat, and the back of her chair */
export const MapHat: React.FC<{t: number; hop?: number; feet?: number; sand?: number; p?: XY; ball?: boolean}> = ({t, hop = 0, feet = 0, sand = 0, p = CHAIR}) => { const [x, y] = M(p), s = 1 + hop * 0.22; return (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <ellipse cx={18 + hop * 26} cy={14 + hop * 26} rx={48} ry={44} fill="#8a78b0" opacity={0.32} stroke="none" />
    <path d="M-42 -40H42V-24H-42Z" fill="#d99a55" /><path d="M-38 -24H38V46H-38Z" fill="#fffaf0" />
    {[-12, 12].map((q) => <g key={q}><path d={`M${q - 9} 20V${52 + feet * 14}H${q + 9}V20Z`} fill="#e9b440" /><ellipse cx={q} cy={60 + feet * 16} rx={9} ry={12} fill="#d8a878" /></g>)}
    <circle r={43} fill="#ecc985" /><circle r={34} fill="none" stroke="#c99d58" strokeWidth={2.5} /><circle r={22} fill="#ffc72e" /><circle r={17} fill="#f4d99e" /><path d="M-9 -7A12 12 0 0 1 4 -12" stroke="#fff6dc" strokeWidth={4} fill="none" strokeLinecap="round" />
    <g transform={`rotate(${sn(t, 4) * 2})`}><path d="M18 14l18 10l-4 -16Z" fill="#ffc72e" /></g>
    {sand > 0 && <path d="M-20 -8Q-14 -26 4 -24Q24 -22 22 -2Q26 16 6 20Q-20 20 -20 -8Z" fill="#f6d9a0" stroke="#a87b3e" transform={`scale(${sand})`} />}
  </g>); };
export const MapKid: React.FC<{t: number; p: XY; who: 'anvi' | 'sahil'; a?: number; arm?: number}> = ({t, p, who, a = 0, arm = 0}) => { const [x, y] = M(p), g = who === 'anvi'; return (
  <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 3, g ? 0 : 0.4) * 5})`} stroke={INK} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx={12} cy={12} rx={38} ry={26} fill="#8a78b0" opacity={0.32} stroke="none" />
    {arm > 0 && <><path d={`M26 4L${34} ${4 + 42 * arm}`} stroke={INK} strokeWidth={17} /><path d={`M26 4L${34} ${4 + 42 * arm}`} stroke={g ? '#cf9058' : '#a96b46'} strokeWidth={10} /></>}
    <ellipse rx={36} ry={17} fill={g ? '#a26bc4' : '#f58238'} />
    {g ? <><path d="M-6 -14Q-22 -44 -4 -58Q14 -46 8 -14Z" fill="#2b2222" /><circle r={23} fill="#332a2a" /><path d="M-9 -20H9" stroke="#ffc72e" strokeWidth={8} /><path d="M-10 -6Q-4 -12 6 -10" stroke="#6a5c5c" fill="none" /></> : <>{[...Array(8)].map((_, i) => <circle key={i} cx={Math.cos(i * 0.785) * 16} cy={Math.sin(i * 0.785) * 16} r={9} fill="#3f2a20" />)}<circle r={17} fill="#3f2a20" stroke="none" /><path d="M-8 -4q5 -6 9 0M2 6q5 -6 9 0" stroke="#6b4a38" fill="none" /></>}
  </g>); };
/** Biscuit from above; a = the way he faces, in degrees clockwise from the right of the screen */
export const MapDog: React.FC<{t: number; x: number; y: number; a?: number; run?: number; s?: number; wag?: number}> = ({t, x, y, a = 0, run = 0, s = 1, wag = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx={2} cy={10} rx={38} ry={20} fill="#8a78b0" opacity={0.3} stroke="none" />
    {[[-18, -1], [-18, 1], [14, -1], [14, 1]].map(([q, d], i) => <ellipse key={i} cx={q + Math.sin(t * 44 + i * 1.6) * 11 * run} cy={d * 17} rx={9} ry={6} fill={FUR} />)}
    <g transform={`translate(-28 0) rotate(${Math.sin(t * 24) * 32 * wag})`}><path d="M4 -5Q-26 -10 -30 0Q-26 10 4 5Z" fill={FUR} /></g>
    <ellipse rx={31} ry={18} fill="url(#dgF)" />
    <circle cx={30} r={17} fill="url(#dgF)" /><path d="M26 -14Q8 -30 8 -14Q12 -6 24 -8ZM26 14Q8 30 8 14Q12 6 24 8Z" fill="url(#dgE)" />
    <ellipse cx={43} rx={10} ry={8} fill={FURL} /><circle cx={50} r={5} fill="#3b2230" stroke="none" />
    <path d="M14 -13V13" stroke="#7b4fc0" strokeWidth={6} />
  </g>
);
export const MapGull: React.FC<{t: number; hop?: number}> = ({t, hop = 0}) => { const [x, y] = M([4, 0]); return (
  <g transform={`translate(${x} ${y - 6 - hop * 60}) rotate(${-24 + sn(t, 3.6) * 14}) scale(${1 + hop * 0.3})`} stroke={INK} strokeWidth={3.5} strokeLinejoin="round">
    <path d="M-24 0Q-10 -15 12 -9Q24 -6 24 0Q24 6 12 9Q-10 15 -24 0Z" fill="#a9b8cc" /><path d="M-24 0L-36 -6V6Z" fill="#5b6b80" /><circle cx={20} r={9} fill="#fff" /><path d="M28 -3L38 0L28 3Z" fill="#ffb52e" />
  </g>); };
/** a tight rope on the map */
export const MapRope: React.FC<{a: P; b: P; w?: number; c?: string}> = ({a, b, w = 7, c}) => <g data-metres={(Math.hypot(a[0] - b[0], a[1] - b[1]) / U).toFixed(3)}><RopeLine d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} w={w} c={c} /></g>;

/* ================= the paper ================= */
export const Paper: React.FC<{v: MapView; children?: any}> = ({v, children}) => (
  <g transform={`translate(960 540) scale(${v.z}) translate(${-v.x} ${-v.y})`}><Pic id="paper" x={-96} y={-54} w={2112} />{children}</g>
);
/** a pencil line that draws itself */
export const Pencil: React.FC<{d: string; p?: number; c?: string; w?: number; dash?: string; o?: number; fill?: string}> = ({d, p = 1, c = '#54607c', w = 8, dash, o = 1, fill = 'none'}) => p <= 0 ? null : (
  <g fill={fill} strokeLinecap="round" strokeLinejoin="round" opacity={o}>
    <path d={d} pathLength={dash ? undefined : 1} stroke={c} strokeWidth={w} strokeDasharray={dash || (p >= 1 ? undefined : `${p} 2`)} />
    <path d={d} pathLength={dash ? undefined : 1} stroke="#fff" strokeWidth={w * 0.25} strokeDasharray={dash || (p >= 1 ? undefined : `${p} 2`)} opacity={0.35} transform="translate(-1 -2)" fill="none" />
  </g>
);
/** the compass, standing on the paper. n = its sharp point, q = its pencil point. dog = the pencil turns into Biscuit */
export const Compass: React.FC<{t: number; n: P; q: P; h?: number; dog?: number; bark?: number; grip?: number; o?: number; flat?: boolean}> = ({t, n, q, h = 430, dog = 0, bark = 0, grip = 0, flat}) => {
  const nq = Math.hypot(q[0] - n[0], q[1] - n[1]) || 1, top: P = flat ? [(n[0] + q[0]) / 2 + ((q[1] - n[1]) / nq) * h, (n[1] + q[1]) / 2 - ((q[0] - n[0]) / nq) * h] : [(n[0] + q[0]) / 2 + 10, (n[1] + q[1]) / 2 - h], up = flat ? (Math.atan2(2 * top[0] - n[0] - q[0], n[1] + q[1] - 2 * top[1]) * 180) / Math.PI : 0, at = (a: P, b: P, k: number): P => [mix(a[0], b[0], k), mix(a[1], b[1], k)];
  const an = (a: P, b: P) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI, k1 = at(top, n, 0.86), k2 = at(top, q, 0.62), len = Math.hypot(q[0] - k2[0], q[1] - k2[1]), g = an(q, top) + 90;
  return (
    <g strokeLinejoin="round" strokeLinecap="round" data-opening={nq.toFixed(2)}>
      <path d={flat ? `M${n[0] + 6} ${n[1] + 8}L${top[0] + 26} ${top[1] + 34}L${q[0] + 6} ${q[1] + 8}` : `M${n[0]} ${n[1]}L${top[0] + 150} ${top[1] + h * 0.72}L${q[0]} ${q[1]}`} fill="none" stroke="#7f88b0" strokeWidth={24} opacity={0.18} />
      {/* the leg with the sharp point */}
      <path d={`M${top[0]} ${top[1]}L${k1[0]} ${k1[1]}`} stroke={INK} strokeWidth={36} /><path d={`M${top[0]} ${top[1]}L${k1[0]} ${k1[1]}`} stroke="#ffc72e" strokeWidth={23} /><path d={`M${top[0] - 5} ${top[1]}L${k1[0] - 5} ${k1[1]}`} stroke="#fff3b8" strokeWidth={6} />
      <path d={`M${k1[0] - 9} ${k1[1]}L${n[0]} ${n[1]}L${k1[0] + 9} ${k1[1]}Z`} fill="#dbe4ee" stroke={INK} strokeWidth={5} />
      {/* the leg that holds the pencil */}
      <path d={`M${top[0]} ${top[1]}L${k2[0]} ${k2[1]}`} stroke={INK} strokeWidth={36} /><path d={`M${top[0]} ${top[1]}L${k2[0]} ${k2[1]}`} stroke="#ffc72e" strokeWidth={23} /><path d={`M${top[0] - 5} ${top[1]}L${k2[0] - 5} ${k2[1]}`} stroke="#fff3b8" strokeWidth={6} />
      <g transform={`translate(${q[0]} ${q[1]}) rotate(${g}) translate(0 ${-bark * 10}) scale(${1 + bark * 0.12} ${1 - bark * 0.06})`}>
        {dog > 0 && <g transform={`translate(22 ${-len - 40}) rotate(${sn(t, 0.3) * 30}) scale(${dog})`}><path d="M-10 6Q30 -4 40 -44Q52 -66 66 -54Q70 -10 30 14Q8 24 -10 18Z" fill="url(#dgF)" stroke={INK} strokeWidth={6} /></g>}
        <path d={`M-24 -50L0 0L24 -50V${-len - 62}Q0 ${-len - 78} -24 ${-len - 62}Z`} fill="url(#dgF)" stroke={INK} strokeWidth={6} />
        <path d="M-23 -50L0 0L23 -50Q12 -40 0 -50Q-12 -40 -23 -50Z" fill={FURL} stroke={INK} strokeWidth={5} /><path d="M-8 -17L0 0L8 -17Z" fill={INK} />
        <path d={`M-24 ${-len - 40}H24V${-len - 62}Q0 ${-len - 78} -24 ${-len - 62}Z`} fill="#ff9fb0" stroke={INK} strokeWidth={6} />
        {dog > 0 && <g transform={`translate(0 ${-len * 0.56}) scale(${0.72 * dog}) rotate(${-g * 0.85})`}><DogHead t={t} mood={bark > 0.2 ? 'happy' : 'calm'} lid={1 - bark * 0.8} lx={-0.3} ly={0.7} sand={1} earL={bark * 26} /></g>}
      </g>
      <path d={`M${k2[0] - 25} ${k2[1] + 4}L${k2[0] + 25} ${k2[1] - 4}`} stroke={INK} strokeWidth={30} /><path d={`M${k2[0] - 25} ${k2[1] + 4}L${k2[0] + 25} ${k2[1] - 4}`} stroke="#c3cfdd" strokeWidth={19} />
      <circle cx={top[0]} cy={top[1]} r={37} fill="#ffc72e" stroke={INK} strokeWidth={7} /><g transform={`translate(${top[0]} ${top[1]}) rotate(${grip * 200})`}><circle r={16} fill="#dbe4ee" stroke={INK} strokeWidth={5} /><path d="M-9 0H9" stroke={INK} strokeWidth={5} /></g>
      <rect x={top[0] - 11} y={top[1] - 88} width={22} height={54} rx={8} transform={`rotate(${up} ${top[0]} ${top[1]})`} fill="#c3cfdd" stroke={INK} strokeWidth={6} />
    </g>
  );
};
export {CREAM, INK, eo, ei, DEG};
