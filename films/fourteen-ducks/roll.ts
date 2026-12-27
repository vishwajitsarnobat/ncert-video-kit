// The roll call: where each of the fourteen ducklings is at every moment. The scenes draw exactly this and count-check.mjs asserts it.
// Ducks 0-6 are the first seven in the red coach, 7-9 fill it, 10-12 go in the blue coach, 13 is the sleeper.
import {L, cl, eio, mix, pr, rnd, sn, wd} from '@kit';

export type Where = 'loose' | 'red' | 'blue' | 'hat' | 'nani' | 'cushion' | 'beside';
/** p = how far through a hop (0..1), from = where the hop began */
export type Spot = {k: Where; x: number; y: number; hop: number; p: number; face: 1 | -1; run: number; n: number};
export const N = 14, SLEEPY = 13;

/* ---- the platform, in the pixels of the painting ---- */
export const EDGE = 875; // the far edge of the platform
export const COACH = {w: 770, h: 395, red: 290, blue: 1090, top: 480, win: 112, hi: 118};
/** the middle of the sill of seat n (0-4 on top, 5-9 below), from the coach's top left corner */
export const seat = (n: number): [number, number] => [45 + 56 + (n % 5) * 132, 52 + (n > 4 ? 146 : 0) + 118];
const SPOTS: [number, number][] = [...[0, 1, 2, 3, 4, 5, 6].map((i): [number, number] => [330 + i * 165, 962]), ...[0, 1, 2, 3, 4, 5].map((i): [number, number] => [412 + i * 165, 1088])];
// which spot each duck stands on: at first, after "will not", after "Wait"
const PLACES = [
  [0, 1, 2, 3, 7, 8, 9, 4, 10, 11, 5, 6, 12],
  [1, 0, 2, 3, 8, 7, 9, 10, 4, 11, 5, 12, 6],
  [0, 2, 1, 7, 3, 9, 8, 4, 10, 11, 5, 12, 6],
];
export const MOVES = [wd(0, 'not') - 0.15, wd(1, 'wait') + 0.05];
const board = [
  ...[0, 1, 2, 3, 4, 5, 6].map((i) => mix(wd(4, 'in') + 0.42, wd(4, 'down') - 0.08, i / 6)),
  wd(4, 'eight'), wd(4, 'nine'), wd(4, 'ten'),
  wd(6, 'one'), wd(6, 'two'), wd(6, 'three'),
  wd(9, 'sleepy'),
]; // the moment each one lands on its seat
export const LANDS = (i: number) => board[i];
const FLIGHT = (i: number) => (i === SLEEPY ? 0.8 : 0.42);
/** how many sit in a coach */
export const inRed = (t: number) => board.slice(0, 10).filter((b) => t >= b).length;
export const inBlue = (t: number) => board.slice(10).filter((b) => t >= b).length;

const OUT = 1720; // the flower bed they come out of
const stand = (i: number, t: number): Spot => {
  const s0 = SPOTS[PLACES[0][i]];
  const start = 0.02 + (s0[0] - 330) / 165 * 0.17 + (s0[1] > 1000 ? 0.1 : 0) - 1.05,
    walked = OUT - 400 * (t - start);
  if (walked > s0[0]) return {k: 'loose', x: walked, y: s0[1] - cl((walked - 1560) / 100) * 10, hop: Math.abs(Math.sin(t * 13 + i)) * 12, p: 0, face: -1, run: 1, n: 0};
  let x = s0[0], y = s0[1], hop = 0, face: 1 | -1 = rnd(Math.floor(t * 0.7 + rnd(i) * 3) + i * 7) > 0.5 ? 1 : -1, run = 0;
  MOVES.forEach((m, k) => {
    const a = m + rnd(i * 3 + k) * 0.16, q = pr(t, a, a + 0.62, eio), to = SPOTS[PLACES[k + 1][i]];
    if (t < a) return;
    if (q < 1 && to[0] !== x) face = to[0] > x ? 1 : -1;
    const far = Math.hypot(to[0] - x, to[1] - y);
    x = mix(x, to[0], q); y = mix(y, to[1], q);
    if (q < 1 && far > 1) { run = 1; hop = Math.sin(Math.PI * q) * (i % 2 ? 150 : 22); }
  });
  // they never quite stand still: a sway, and now and then a hop
  const beat = 1.5 + rnd(i) * 0.9, u = (t / beat + rnd(i * 5)) % 1;
  if (!run) { x += sn(t, 1.7 + rnd(i * 2), rnd(i * 9)) * 9; hop = u < 0.24 ? Math.sin((u / 0.24) * Math.PI) * 22 : 0; }
  return {k: 'loose', x, y, hop, p: 0, face, run, n: 0};
};
/** hat = where the sleeper lies on Meera's hat, in the pixels of the platform */
export const platform = (i: number, t: number, hat: [number, number]): Spot => {
  const a = board[i] - FLIGHT(i), b = board[i], red = i < 10, n = red ? i : i - 10;
  const [sx, sy] = seat(n), to: [number, number] = [(red ? COACH.red : COACH.blue) + sx, COACH.top + sy + 8];
  if (t >= b) return {k: red ? 'red' : 'blue', x: to[0], y: to[1], hop: 0, p: 0, face: rnd(Math.floor(t * 0.6 + i * 0.37) + i) > 0.5 ? 1 : -1, run: 0, n};
  const s: Spot = i === SLEEPY ? {k: 'hat', x: hat[0], y: hat[1], hop: 0, p: 0, face: 1, run: 0, n: 0} : stand(i, a > t ? t : a);
  if (t < a) return s;
  const p = cl((t - a) / (b - a));
  return {...s, x: mix(s.x, to[0], p), y: mix(s.y, to[1], p), hop: Math.sin(Math.PI * p) * (i === SLEEPY ? 330 : 110) + s.hop * (1 - p), p: Math.max(0.001, p), face: to[0] > s.x ? 1 : -1, run: 0};
};

/* ---- the lake ---- */
export const CUSHION = (n: number): [number, number] => [500 + (n % 5) * 135, n > 4 ? 1046 : 908];
const REST: [number, number][] = [[1195, 990], [1318, 990], [1441, 990]];
const MEADOW: [number, number][] = [[440, 962], [575, 868], [705, 870], [835, 862], [1065, 872], [570, 1088], [710, 985], [838, 1092], [905, 955], [985, 1084]]; // each near its own cushion
export const SITS = (i: number) => mix(wd(10, 'make') - 0.35, wd(10, 'ten') - 0.02, i / 9);
export const lake = (i: number, t: number, hat: [number, number]): Spot => {
  const o = {p: 0, run: 0, n: i, hop: 0, face: (rnd(Math.floor(t * 0.8 + i * 0.4) + i) > 0.5 ? 1 : -1) as 1 | -1};
  if (i === SLEEPY) return {...o, k: 'nani', x: hat[0], y: hat[1], face: 1};
  const u = (t / (1.1 + rnd(i) * 0.6) + rnd(i * 5)) % 1, hop = u < 0.3 ? Math.sin((u / 0.3) * Math.PI) * 26 : 0, sway = sn(t, 1.5 + rnd(i), rnd(i * 9)) * 9;
  if (i > 9) return {...o, k: 'beside', x: REST[i - 10][0] + sway * 0.5, y: REST[i - 10][1], hop: hop * 0.6, n: i - 10};
  const b = SITS(i), a = b - 0.42, m = MEADOW[i], c = CUSHION(i);
  if (t >= b) return {...o, k: 'cushion', x: c[0], y: c[1] - 20};
  if (t < a) return {...o, k: 'loose', x: m[0] + sway, y: m[1], hop};
  const p = (t - a) / (b - a);
  return {...o, k: 'loose', x: mix(m[0] + sway, c[0], p), y: mix(m[1], c[1] - 20, p), hop: Math.sin(Math.PI * p) * 80, p: Math.max(0.001, p)};
};

/* ---- which place we are looking at ---- */
export type Shot = 'platform' | 'ride' | 'tea' | 'home' | 'lake' | 'end';
export const CUTS: [number, Shot][] = [
  [0, 'platform'],
  [L(2) - 0.32, 'ride'], // the empty train on its way
  [wd(2, 'train') - 0.1, 'platform'],
  [wd(7, 'is', 2) - 0.12, 'tea'],
  [L(9) - 0.32, 'platform'],
  [wd(9, 'toot') - 0.2, 'home'], // all fourteen on the bridge
  [wd(10, 'will') + 0.2, 'lake'],
  [wd(10, 'hat') + 2.5, 'end'],
];
export const shotAt = (t: number): Shot => CUTS.filter(([a]) => t >= a - 1e-6).at(-1)![1];
/** the roll at one moment, whatever the camera shows */
export const count = (t: number) => {
  const c: Record<Where, number> = {loose: 0, red: 0, blue: 0, hat: 0, nani: 0, cushion: 0, beside: 0}, s = shotAt(t);
  for (let i = 0; i < N; i++) c[(s === 'lake' ? lake : platform)(i, t, [0, 0]).k]++;
  return c;
};
