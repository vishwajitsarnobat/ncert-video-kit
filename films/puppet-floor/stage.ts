// The stage, in numbers only. Everything on screen that shows a stage is drawn from here, and count-check.mjs proves it.
// A stage is w by h metres. Its rope is a closed loop of fixed length: when one side grows, the other shrinks.
import {cl, eio, eo, mix, pr, wd, L} from '@kit';

export const U = 108; // pixels to a metre in the shots from above
export type Pt = [number, number];
export type Shape = {w: number; h: number};
const STEP = 10; // rope pieces to a metre

/** headings of a rope laid round a w by h rectangle, starting at the top left corner, clockwise */
const round = (w: number, h: number, n: number) => {
  const total = 2 * (w + h);
  return [...Array(n)].map((_, i) => {
    const s = ((i + 0.5) / n) * total;
    return s < w ? 0 : s < w + h ? 90 : s < 2 * w + h ? 180 : 270;
  });
};
/** a rope of `len` metres made of equal pieces. p = 0: lying open (wave = how curly), p = 1: closed round w by h.
 *  Only the headings are blended, so the rope can never stretch. Pixels, centred on 0,0. */
export const curl = (len: number, w: number, h: number, p: number, u: number, wave = 0): Pt[] => {
  const n = len * STEP,
    q = round(w, h, n),
    out: Pt[] = [[0, 0]];
  let x = 0,
    y = 0;
  for (let i = 0; i < n; i++) {
    const g = (mix(wave * Math.cos((i / n) * Math.PI * 6), q[i], p) * Math.PI) / 180;
    x += (Math.cos(g) * u) / STEP;
    y += (Math.sin(g) * u) / STEP;
    out.push([x, y]);
  }
  const xs = out.map((a) => a[0]),
    ys = out.map((a) => a[1]),
    cx = (Math.min(...xs) + Math.max(...xs)) / 2,
    cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  return out.map(([a, b]) => [a - cx, b - cy]);
};
/** the corners of a w by h loop, centred on 0,0 */
export const loop = (w: number, h: number, u: number): Pt[] => [[-w, -h], [w, -h], [w, h], [-w, h], [-w, -h]].map(([a, b]) => [(a * u) / 2, (b * u) / 2] as Pt);
/** the same rope pressed flat and drawn out straight, without a tangle: p = 0 closed round w by h .. 0.45 folded in two .. 1 one straight line */
export const unroll = (w: number, h: number, p: number, u: number): Pt[] => {
  const all = 2 * (w + h), flat = cl(p / 0.45), out = cl((p - 0.45) / 0.55);
  if (!out) return loop(mix(w, all / 2, flat), mix(h, 0, flat), u);
  const a = -(all / 4) * (1 + out), f = a + (all / 2) * (1 + out);
  return [[a, 0], [f, 0], [2 * f - a - all, 0]].map(([x, y]) => [x * u, y * u] as Pt);
};
export const lengthOf = (p: Pt[]) => p.slice(1).reduce((n, [x, y], i) => n + Math.hypot(x - p[i][0], y - p[i][1]), 0);
/** the point s (0..1) of the way along */
export const along = (p: Pt[], s: number): Pt => {
  let d = cl(s) * lengthOf(p);
  for (let i = 1; i < p.length; i++) {
    const k = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
    if (d <= k) return [mix(p[i - 1][0], p[i][0], k ? d / k : 0), mix(p[i - 1][1], p[i][1], k ? d / k : 0)];
    d -= k;
  }
  return p[p.length - 1];
};

/* ---- lines 8 to 12: one stage, pulled into six shapes ---- */
export const KING = 35; // the thirty-sixth puppet
type Move = Shape & {t0: number; t1: number; land0: number; land1: number; king?: number};
export const MOVES: Move[] = [
  {w: 10, h: 2, t0: wd(8, 'Ten') - 0.1, t1: wd(8, 'two') + 0.1, land0: wd(8, 'But'), land1: wd(8, 'twenty') + 0.1},
  {w: 9, h: 3, t0: L(9) - 0.2, t1: wd(9, 'three') + 0.05, land0: wd(9, 'three') + 0.1, land1: wd(9, 'Twenty-seven') + 0.25},
  {w: 8, h: 4, t0: wd(9, 'Eight') - 0.1, t1: wd(9, 'four') + 0.05, land0: wd(9, 'four') + 0.1, land1: wd(9, 'Thirty-two') + 0.15},
  {w: 7, h: 5, t0: L(10) - 0.05, t1: wd(10, 'five') + 0.05, land0: wd(10, 'five') + 0.1, land1: wd(10, 'Thirty-five') + 0.15},
  {w: 6, h: 6, t0: wd(11, 'pull') - 0.1, t1: wd(11, 'six', 2) + 0.05, land0: wd(11, 'six', 2) + 0.1, land1: wd(11, 'Thirty-six') - 0.15, king: wd(11, 'Down') + 0.75},
  {w: 5, h: 7, t0: wd(12, 'keep') - 0.15, t1: wd(12, 'seven') + 0.05, land0: wd(12, 'seven') + 0.08, land1: wd(12, 'Thirty-five') + 0.1},
  {w: 6, h: 6, t0: wd(12, 'Back') - 0.2, t1: wd(12, 'square'), land0: wd(12, 'square') + 0.02, land1: wd(12, 'square') + 0.14, king: wd(12, 'square') + 0.24},
];
type Slot = [number, number];
type Home = {slot: Slot; land: number; stay: boolean};
/** who stands where after each move: those whose square survives keep it; the others, and the new ones, fill the new row */
export const PLAN: Map<number, Home>[] = [];
MOVES.forEach((m, k) => {
  const old = PLAN[k - 1],
    now = new Map<number, Home>(),
    used = new Set<string>();
  old?.forEach((o, id) => {
    if (o.slot[0] < m.w && o.slot[1] < m.h) {
      now.set(id, {slot: o.slot, land: -1, stay: true});
      used.add(o.slot.join());
    }
  });
  const free: Slot[] = [];
  for (let r = 0; r < m.h; r++) for (let c = 0; c < m.w; c++) if (!used.has([c, r].join())) free.push([c, r]);
  const who = [...Array(36).keys()].filter((id) => !now.has(id)).slice(0, free.length);
  who.forEach((id, j) => now.set(id, {slot: free[j], land: id === KING ? m.king! : mix(m.land0, m.land1, who.length > 1 ? j / (who.length - 1) : 1), stay: false}));
  PLAN.push(now);
});
export type Doll = {id: number; x: number; y: number; up: number; on: boolean; hit: number; slot: Slot | null};
/** the whole stage at a moment. x,y = metres from the top left corner to the middle of the bottom edge of a square; up = 0 on the floor .. 1 out of sight;
 *  on = standing on the floor; hit = seconds since it landed */
export const stageAt = (t: number): Shape & {steady: boolean; k: number; dolls: Doll[]; count: number} => {
  let k = -1;
  MOVES.forEach((m, i) => {
    if (t >= m.t0) k = i;
  });
  if (k < 0) return {w: 11, h: 1, steady: true, k, dolls: [], count: 0};
  const m = MOVES[k],
    before = k ? MOVES[k - 1] : {w: 11, h: 1},
    p = pr(t, m.t0, m.t1, eio),
    w = mix(before.w, m.w, p),
    dolls: Doll[] = [];
  for (let id = 0; id < 36; id++) {
    const a = PLAN[k - 1]?.get(id),
      b = PLAN[k].get(id);
    if (b?.stay) dolls.push({id, x: b.slot[0] + 0.5, y: b.slot[1] + 1, up: 0, on: true, hit: 9, slot: b.slot});
    else {
      const off = m.t0 + 0.02,
        fall = b ? b.land - 0.34 : 1e9;
      if (a && t < fall && id !== KING) dolls.push({id, x: a.slot[0] + 0.5, y: a.slot[1] + 1, up: t < off ? 0 : Math.max(0.02, pr(t, off, off + 0.4, eio)), on: t < off, hit: 9, slot: t < off ? a.slot : null});
      if (b && t >= fall) dolls.push({id, x: b.slot[0] + 0.5, y: b.slot[1] + 1, up: t >= b.land ? 0 : 1 - cl((t - fall) / 0.34) ** 2, on: t >= b.land, hit: t - b.land, slot: t >= b.land ? b.slot : null});
    }
  }
  const last = Math.max(m.t1, ...[...PLAN[k].values()].map((q) => q.land));
  return {w, h: 12 - w, steady: t >= last, k, dolls, count: dolls.filter((d) => d.on).length};
};
/** where the king's square is in a 6 by 6 */
export const KINGS: Slot = PLAN[4].get(KING)!.slot;

/* ---- lines 14 and 15: your turn ---- */
export const V = 88;
export const YOURS = [
  {w: 8, h: 2, cx: 520, cy: 560, a: wd(15, 'Eight'), b: wd(15, 'sixteen') + 0.1},
  {w: 5, h: 5, cx: 1330, cy: 560, a: wd(15, 'Five') - 0.1, b: wd(15, 'Twenty-five') + 0.2},
];
/** when each puppet lands on "your turn" stage i */
export const lands = (i: number) => {
  const q = YOURS[i],
    n = q.w * q.h;
  return [...Array(n)].map((_, j) => ({c: j % q.w, r: Math.floor(j / q.w), land: mix(q.a + 0.3, q.b, j / (n - 1))}));
};
/* ---- line 13 ---- */
export const SIX: Shape[] = [11, 10, 9, 8, 7, 6].map((w) => ({w, h: 12 - w}));
export {eo};
