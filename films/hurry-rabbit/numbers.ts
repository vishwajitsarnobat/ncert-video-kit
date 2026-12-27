// Every number the lesson counts, as a function of time. The scenes draw these, and count-check.mjs proves them against brief.md.
import {cl, eio, wd} from '@kit';
/** minutes that have passed on the wall clock while he is in the bath: ten small marks */
export const bathMinutes = (t: number) => 10 * cl((t - wd(2, 'Splish')) / (wd(2, 'minutes', 2) + 0.3 - wd(2, 'Splish')));
const NUM = ['One', 'two', 'three', 'four', 'five'];
/** when the n-th sun (0..4) stands in the sky */
export const sunAt = (n: number) => wd(4, NUM[n]);
/** sunrises so far over the radish seed */
export const sunrises = (t: number) => NUM.filter((_, n) => t >= sunAt(n)).length;
/** squares of the first row that are filled in line 7 */
export const weekDays = (t: number) => (t < wd(7, 'Seven') ? (t >= wd(7, 'square') ? 1 : 0) : Math.max(1, Math.min(7, 1 + Math.floor((t - wd(7, 'Seven')) / 0.13))));
/** line 8, three rows of seven hops: [first hop starts, last hop lands] */
export const ROWS = () => [
  [wd(8, 'Hop') - 0.25, wd(8, 'One') + 0.12],
  [wd(8, 'Two') - 0.18, wd(8, 'weeks', 2) + 0.32],
  [wd(8, 'Three', 2) - 0.12, wd(8, 'weeks', 3) + 0.42],
];
/** how many squares he has landed on: 7, 14, 21 */
export const hops = (t: number) => ROWS().reduce((n, [a, b]) => n + Math.floor(7 * cl((t - a) / (b - a)) + 1e-6), 0);
/** rows of seven that are coloured in line 9: a month is about four */
export const monthRows = (t: number) => {
  const a = wd(9, 'One') + 0.1, b = wd(9, 'four') + 0.1;
  return Math.floor(4 * cl((t - a) / (b - a)) + 1e-6);
};
/** minutes on the clock while he eats: three marks */
export const eatMinutes = (t: number) => 3 * eio(cl((t - (wd(14, 'Three', 2) - 0.1)) / (wd(14, 'eat') + 0.3 - wd(14, 'Three', 2))));
export const DAYS_IN_MONTH = 30;
