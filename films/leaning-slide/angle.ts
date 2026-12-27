// One truth for the whole film: how far the slide is turned and how many pieces it has, at every moment.
// Everything that shows an angle (slide, golden fan, round board, flags) reads it from here; angle-check.mjs proves it.
import {L, back, cl, eio, kf, pr, wd, type P} from '@kit';

export const M = 100; // one metre
export const PIECE = 3 * M; // one piece of the slide
export const FAN = 162; // the golden fan is always this big
const lin = (x: number) => x;
const soft = (x: number) => (x < 0.5 ? 2 * x * x : 1 - 2 * (1 - x) * (1 - x));
export const cutOf = (line: number) => L(line) - 0.32; // the moment a scene starts

/** the angle of the slide in degrees, measured from the ground on the right of the hinge, anticlockwise */
export const TH = (t: number) => {
  if (t < cutOf(1) + 1) return 120;
  if (t < cutOf(5)) return kf(t, [[wd(4, 'twice', 2) - 0.1, 30], [wd(4, 'Sixty'), 60]], eio);
  if (t < cutOf(6)) return 60;
  if (t < wd(7, 'Stop')) return kf(t, [[wd(6, 'Up'), 30], [wd(6, 'Less'), 40], [wd(6, 'acute'), 68], [wd(7, 'Ninety'), 90]], lin);
  if (t < cutOf(12)) return kf(t, [[wd(7, 'Stop') + 0.05, 90], [wd(7, 'twenty'), 120]], soft);
  if (t < cutOf(16)) return kf(t, [[wd(12, 'turns'), 120], [wd(12, 'thirty'), 30]], eio);
  return kf(t, [[wd(16, 'somebody') + 0.2, 30], [wd(16, 'Ninety'), 90], [wd(16, 'Ninety') + 0.35, 90], [wd(16, 'twenty'), 120]], lin);
};
/** the pieces of the slide: how far each one has clicked into place, 0..1. The wheel never turns while a piece is moving. */
export const PIECES = (t: number): number[] => {
  const click = (a: number) => (t < a - 0.4 ? 0 : pr(t, a - 0.4, a, (x) => x * x));
  if (t < cutOf(1) + 1) return [1, 1, 1, 1];
  if (t < cutOf(5)) return [1, click(wd(4, 'long')), 0, 0];
  if (t < cutOf(6)) return [1, 1, 0, 0];
  if (t < cutOf(7)) return [1, 1, click(wd(6, 'times')), click(wd(6, 'long'))];
  return [1, 1, 1, 1];
};
export const LEN = (t: number) => PIECES(t).filter((p) => p >= 1).length * PIECE;
export const D = Math.PI / 180;
/** the end of a slide of this length at this angle; the hinge is at 0,0 and y grows downwards */
export const tip = (len: number, th: number): P => [len * Math.cos(th * D), -len * Math.sin(th * D)];
export const pop = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const bump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin((cl((t - a) / (b - a))) * Math.PI));
