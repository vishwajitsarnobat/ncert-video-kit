// The numbers of the lesson, in one place: how far each hand and the door have turned, as parts of a full turn, clockwise.
// angle-check.mjs proves that they follow the table in brief.md.
import {L, eio, kf, pr, mix, wd} from '@kit';
/** the long hand is exactly 4 times as long as the short one */
export const LONG = 168, SHORT = LONG / 4;
const steps = (): [number, number, number][] => [
  // [starts, arrives, how far]
  [wd(11, 'opens') - 0.1, wd(11, 'by') + 0.55, 1 / 8],
  [wd(12, 'Open') + 0.25, wd(12, 'quarter') + 0.3, 1 / 4],
  [L(13) + 0.05, wd(13, 'wider') + 0.35, 3 / 8],
];
export const openAt = (t: number) => {
  let q = 0, from = 0;
  for (const [a, b, to] of steps()) { if (t >= a) q = mix(from, to, pr(t, a, b, eio)); from = to; }
  return q;
};
export const long = {a: () => wd(3, 'turns') - 0.05, b: () => wd(3, 'and') - 0.1};
export const short = {a: () => wd(3, 'turns', 2) + 0.1, b: () => wd(3, 'far', 2) - 0.1};
export const longAt = (t: number) => Math.max(openAt(t), pr(t, long.a(), long.b()) / 8);
export const shortAt = (t: number) => {
  const a = wd(10, 'comes') - 0.15, b = wd(10, 'one-eighth') - 0.1;
  if (t > wd(11, 'Click') - 0.4) return Math.max(1 / 8, openAt(t));
  return t < a ? pr(t, short.a(), short.b()) / 2 : kf(t, [[a, 1 / 2], [b, 1 / 8]]);
};
/** the broom is tied on during line 4 and falls off at the click */
export const tied = (t: number) => t > wd(4, 'hand') - 0.05 && t < wd(11, 'Click');
/** Zoya's turn on the rug: 0 facing the door, 1/2 facing us, 1 facing the door again */
export const zoyaAt = (t: number) => kf(t, [[wd(5, 'turns') - 0.05, 0], [wd(5, 'back') + 0.15, 1 / 2], [wd(6, 'keeps') - 0.05, 1 / 2], [wd(6, 'again') - 0.05, 1]]);
