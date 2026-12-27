// The one source of every height and every number in the film. A platform is drawn at -score * STEP and its sign shows shown(score).
import {cl, eio, wd} from '@kit';
export const STEP = 130;
export type Who = 'tara' | 'kabir' | 'cat';
/** one tick of the scoreboard after another: [moment it lands, new score] */
type Track = [number, number][];
const DUR = 0.13;
const run = (t: number, k: Track) => k.reduce((s, [at, v]) => s + (v - s) * eio(cl((t - at + DUR) / DUR)), 0);
const w = wd;
export const TRACKS: Record<Who, Track> = {
  tara: [
    [w(4, 'two') - 0.02, 1], [w(4, 'two') + 0.3, 2],
    [w(4, 'plus') + 0.15, 1], [w(4, 'zero') + 0.1, 0], [w(4, 'minus') + 0.15, -1],
    [w(7, 'rises') + 0.25, 0], [w(7, 'plus') + 0.15, 1],
    [w(7, 'sinks') + 0.1, 0], [w(7, 'to', 2) + 0.12, -1], [w(7, 'minus') + 0.2, -2],
  ],
  kabir: [
    [w(6, 'three') - 0.2, -1], [w(6, 'three') + 0.02, -2], [w(6, 'three') + 0.24, -3],
    [w(6, 'six') - 0.2, -4], [w(6, 'six') + 0.02, -5], [w(6, 'six') + 0.24, -6],
    [w(6, 'nine') - 0.2, -7], [w(6, 'nine') + 0.02, -8], [w(6, 'nine') + 0.24, -9],
  ],
  cat: [],
};
/** the empty platform that shows the rules in line 2 */
export const TRIAL: Track = [
  [w(2, 'up') + 0.05, 1], [w(2, 'two') + 0.25, 2],
  [w(2, 'drops') + 0.15, 1], [w(2, 'you', 2) + 0.12, 0], [w(2, 'three') + 0.15, -1],
];
export const score = (who: Who, t: number) => run(t, TRACKS[who]);
export const trial = (t: number) => run(t, TRIAL);
export const END = {tara: -2, kabir: -9, cat: 0};
export const shown = (s: number) => Math.round(s) + 0;
