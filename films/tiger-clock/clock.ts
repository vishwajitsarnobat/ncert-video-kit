// The one source of every minute, appearance and mark in the film.
// A key is [moment, minute, how long whoever comes out stays out]. The tiger is always 6; only the goat's number changes.
import {L, LE, cl, eio, mix, wd} from '@kit';
export const SIX = 6;
export type Key = [number, number, number?];
type Run = {g: number; keys: Key[]};
const Q = 0.13; // a quick look out of the door
/** equal slots for a list of minutes between two moments */
const race = (a: number, b: number, ms: number[], hold = Q, last = hold): Key[] => ms.map((m, i) => [a + ((b - a) * i) / (ms.length - 1), m, i === ms.length - 1 ? last : hold]);
/** every minute, up to `end`, at which somebody comes out */
export const calls = (g: number, end: number, from = 0) => [...Array(end + 1).keys()].filter((m) => m > from && (m % SIX === 0 || m % g === 0));
const s0 = (i: number) => L(i) - 0.4;
const w = wd;
const upTo = (at: number, word: number, plus = 0.32) => word + plus - at;
export const CRASH = {0: w(0, 'Clang'), 6: w(6, 'Clang'), 10: w(10, 'Clang')};
export const RUNS: Record<number, Run> = {
  1: {g: 8, keys: [[s0(1), 0]]},
  2: {g: 8, keys: [[s0(2), 0], [w(2, 'comes'), 6, w(2, 'roars') + 0.75 - w(2, 'comes')], [w(2, 'comes', 2), 8, 99]]},
  3: {g: 8, keys: [[s0(3), 0]]},
  4: {g: 8, keys: [[s0(4), 0], [w(4, 'Six'), 6, upTo(w(4, 'Six'), w(4, 'Roar'), 0.68)], [w(4, 'Eight'), 8, upTo(w(4, 'Eight'), w(4, 'Meh'), 0.46)], [w(4, 'Twelve'), 12, upTo(w(4, 'Twelve'), w(4, 'Roar', 2), 0.75)],
    [w(4, 'Sixteen'), 16, upTo(w(4, 'Sixteen'), w(4, 'Meh', 2), 0.56)], [w(4, 'Eighteen'), 18, upTo(w(4, 'Eighteen'), w(4, 'Roar', 3), 0.95)]]},
  5: {g: 8, keys: [[s0(5), 18], [L(5) + 0.6, 24, 0]]},
  6: {g: 8, keys: [[s0(6), 24, 0]]},
  10: {g: 9, keys: [[s0(10), 0], ...race(w(10, 'Minute') - 0.5, w(10, 'Minute') + 0.28, [6, 9, 12, 18], 0)]},
  11: {g: 7, keys: [[s0(11), 0], ...race(w(11, 'So') + 0.1, w(11, 'Forty-two') + 0.1, calls(7, 42), 0.1, 0)]},
  12: {g: 11, keys: [[s0(12), 0], ...race(w(12, 'Six', 2) - 0.6, w(12, 'sixty-six') - 0.45, calls(11, 60), 0), [w(12, 'sixty-six') + 0.1, 66, 0]]},
  13: {g: 11, keys: [[s0(13), 0], [w(13, 'Roar') - 0.28, 6, 0.86], [w(13, 'Meh') - 0.25, 11, 0.7], [w(13, 'Roar', 2) - 0.25, 12, 0.58], [mix(w(13, 'Roar', 2), w(13, 'Meh', 2), 0.62), 18, 0.12], [w(13, 'Meh', 2) - 0.12, 22, 0.52],
    ...race(w(13, 'Sixty') - 0.3, w(13, 'one') + 0.1, calls(11, 60, 22), 0.13)]},
  16: {g: 11, keys: [[s0(16), 60, 0], [w(16, 'stopped') - 0.1, 60, 0], [w(16, 'sixty-six') + 0.25, 66, 0]]},
};
/** the last entry of a race also keeps its key: 60 */
export const minute = (i: number, t: number) => {
  const k = RUNS[i].keys;
  let m = k[0][1];
  for (let j = 1; j < k.length; j++) {
    if (t >= k[j][0]) m = k[j][1];
    else { const a = Math.max(k[j - 1][0] + Math.min(k[j - 1][2] ?? 0, k[j][0] - k[j - 1][0]), k[j][0] - 1.5); m = Math.min(k[j][1] - 1, Math.floor(mix(k[j - 1][1], k[j][1], cl((t - a) / Math.max(0.001, k[j][0] - a)))));  m = Math.max(m, k[j - 1][1]); break; }
  }
  return m;
};
/** 0 inside .. 1 on the balcony */
export const outNow = (i: number, who: 'tiger' | 'goat', t: number) => {
  const n = who === 'tiger' ? SIX : RUNS[i].g;
  let o = 0;
  for (const [a, m, hold = 0] of RUNS[i].keys) {
    if (!m || !hold || m % n) continue;
    const e = hold < 0.3 ? 0.07 : 0.2;
    o = Math.max(o, eio(cl((t - a + 0.02) / e)) * (1 - eio(cl((t - a - hold + e * 0.5) / e))));
  }
  return o;
};
/** the brass strip: where a minute sits */
export const X0 = 262, STEP = 23;
export const at = (m: number) => X0 + m * STEP;
export const END = LE;
/** when the number m comes up in the window of line i (or -1) */
export const when = (i: number, m: number) => RUNS[i].keys.find((k) => k[1] === m)?.[0] ?? -1;
