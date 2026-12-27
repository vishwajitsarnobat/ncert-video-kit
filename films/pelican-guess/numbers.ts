// Every number of the film comes from here, worked out and never typed: see number-check.mjs and screen-check.mjs.
import {L, wd} from '@kit';

export const MAGIC = '6174';
const four = (n: number) => String(n).padStart(4, '0');
/** which seat goes to which place on the upper rail (biggest first) and on the lower rail (smallest first) */
export const order = (s: string, up: boolean) => [0, 1, 2, 3].sort((a, b) => (up ? 1 : -1) * (+s[a] - +s[b]) || a - b);
/** one turn: biggest number, smallest number, answer; a zero always keeps its seat */
export const turn = (s: string) => {
  const big = order(s, false).map((k) => s[k]).join(''),
    small = order(s, true).map((k) => s[k]).join('');
  return {big, small, out: four(+big - +small)};
};
export const turnsLeft = (s: string) => {
  let n = 0;
  for (; s !== MAGIC; n++) s = turn(s).out;
  return n;
};
export const after = (s: string, k: number) => {
  for (; k > 0; k--) s = turn(s).out;
  return s;
};

/** one turn of the machine. n = what sits in the seats; land = when each buoy lands there (first round only);
 *  top, low = when each buoy lands on a rail; press = the rails press together; out = when each new buoy is in its seat */
export type Round = {n: string; land?: number[]; top: number[]; low: number[]; press: number; out: number[]};
const seq = (a: number, step: number) => [0, 1, 2, 3].map((i) => a + i * step);
const say = (line: number, words: string[], nth = 1) => {
  const seen: Record<string, number> = {};
  return words.map((w) => wd(line, w, (seen[w] = (seen[w] || nth - 1) + 1)));
};
const W = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
const digits = (s: string) => [...s].map((d) => W[+d]);
const never = [1e9, 1e9, 1e9, 1e9];

/** lines 3 to 6: 8935 > 6264 > 4176 > 6174 > 6174 */
const n0 = '8935', n1 = turn(n0).out, n2 = turn(n1).out, n3 = turn(n2).out;
const again1 = wd(5, 'Again'), again2 = wd(5, 'Again', 2);
export const FIRST: Round[] = [
  {n: n0, land: say(3, digits(n0)), top: say(4, digits(turn(n0).big)), low: say(4, digits(turn(n0).small), 1).map((_, i) => [wd(4, 'three', 2), wd(4, 'five', 2), wd(4, 'eight', 2), wd(4, 'nine', 2)][i]), press: wd(4, 'away'), out: [wd(4, 'six'), wd(4, 'two'), wd(4, 'six', 2), wd(4, 'four')]},
  {n: n1, top: seq(L(5) + 0.42, 0.13), low: seq(L(5) + 0.92, 0.12), press: wd(5, 'way') + 0.12, out: say(5, digits(turn(n1).out))},
  {n: n2, top: seq(again1 + 0.05, 0.08), low: seq(again1 + 0.26, 0.08), press: again1 + 0.6, out: [wd(5, 'six', 2), wd(5, 'one', 2), wd(5, 'seven', 2), wd(5, 'four', 2)]},
  {n: n3, top: seq(again2 + 0.02, 0.06), low: seq(again2 + 0.16, 0.06), press: again2 + 0.42, out: [wd(5, 'six', 3), wd(5, 'one', 3), wd(5, 'seven', 3), wd(5, 'four', 3)]},
];
/** lines 8 and 9: 1135 > 4176 > 6174 > 6174 */
const p0 = '1135', p1 = turn(p0).out, p2 = turn(p1).out;
export const SECOND: Round[] = [
  {n: p0, land: [wd(8, 'one'), wd(8, 'one', 2), wd(8, 'three'), wd(8, 'five')], top: seq(L(9) - 1.2, 0.08), low: seq(L(9) - 0.8, 0.08), press: L(9) - 0.1, out: say(9, digits(p1))},
  {n: p1, top: seq(wd(9, 'six') + 0.24, 0.04), low: seq(wd(9, 'six') + 0.36, 0.04), press: wd(9, 'six') + 0.58, out: [wd(9, 'six', 2), wd(9, 'one', 2), wd(9, 'seven', 2), wd(9, 'four', 2)]},
  {n: p2, top: seq(wd(9, 'Stuck') - 0.3, 0.04), low: seq(wd(9, 'Stuck') - 0.16, 0.04), press: wd(9, 'Stuck') + 0.08, out: seq(wd(9, 'Stuck') + 0.18, 0.06)},
];
/** line 12: 7777 > 0000 */
const f4 = wd(12, 'four'), bg = wd(12, 'Biggest'), sm = wd(12, 'smallest');
export const SEVENS: Round[] = [{n: '7777', land: seq(f4, 0.24), top: seq(bg, 0.08), low: seq(sm, 0.08), press: wd(12, 'nothing') - 0.1, out: seq(wd(12, 'nothing') + 0.12, 0.09)}];
/** line 13: 2111 > 0999, the zero keeps its seat */
const k0 = wd(13, 'Keep');
export const ZERO: Round[] = [{n: '2111', land: seq(k0 - 2, 0), top: seq(k0 - 1.6, 0.02), low: seq(k0 - 1.4, 0.02), press: k0 - 0.1, out: seq(k0 + 0.1, 0.1)}];
/** lines 15 and 16: 3579, a long think, then 6174 */
const s1 = wd(16, 'Six');
export const LAST: Round[] = [{n: '3579', land: [wd(15, 'three'), wd(15, 'five'), wd(15, 'seven'), wd(15, 'nine')], top: seq(s1 - 0.36, 0.05), low: seq(s1 - 0.24, 0.05), press: s1 - 0.03, out: [s1 + 0.04, wd(16, 'one') + 0.06, wd(16, 'seven'), wd(16, 'four')]}];
export const NEVER: Round[] = [{n: '3579', land: LAST[0].land, top: never, low: never, press: 1e9, out: never}];
/** line 13: the boats. A boat starts in the ring that tells how many turns it still needs */
export const BOATS = ['5200', '2026', '2111', '5355', '4321', '2246', '2358'];
export const BALLS = 6174;
