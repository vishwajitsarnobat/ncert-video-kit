// Measured on the cut-out pictures in public/art, in each picture's own pixels, and tried out with PaintedFace. See ART-NOTES.md.
import type {Head} from './faces';

export const HEADS: Record<string, Head> = {
  tired: {x: 388, y: 262, r: 100, nose: 44, lips: 72, turn: 22, tilt: 8, skin: '#d08a5b', build: 'rosy'},
  alarm: {x: 337, y: 222, r: 104, nose: 45, lips: 75, turn: 17, skin: '#cf8e61', build: 'rosy'},
  hips: {x: 302, y: 240, r: 102, nose: 45, lips: 75, turn: 20, skin: '#d18b5e', build: 'rosy'},
  think: {x: 393, y: 246, r: 102, nose: 44, lips: 70, turn: 20, skin: '#cd8b5b', build: 'rosy'},
  point: {x: 450, y: 242, r: 103, nose: 45, lips: 75, turn: -21, skin: '#d18b5c', build: 'rosy'},
  hide: {x: 183, y: 234, r: 102, nose: 45, lips: 75, turn: -21, skin: '#cf8d5d', build: 'rosy'},
  laugh: {x: 249, y: 222, r: 100, nose: 45, lips: 75, turn: -14, tilt: 3, skin: '#d08f61', build: 'rosy'},
  guesta: {x: 249, y: 188, r: 82, nose: 40, lips: 66, skin: '#d08c5a', build: 'woman'},
  guestb: {x: 381, y: 162, r: 88, nose: 38, lips: 90, turn: -22, skin: '#d29469', build: 'youngman'},
  guestc: {x: 334, y: 182, r: 85, nose: 40, lips: 66, turn: -22, skin: '#c18761', build: 'grandmother'},
  guestd: {x: 166, y: 192, r: 92, nose: 40, lips: 66, turn: -20, skin: '#cf8f63', build: 'child'},
};

/** the judge: brows, nose, moustache and mouth are painted, so draw only <LensEyes t={t} {...LENSES.judge} /> */
export const LENSES: Record<string, {lens: [[number, number], [number, number]]; r: number; tilt: number}> = {
  judge: {lens: [[273, 160], [354, 158]], r: 27, tilt: 0},
  judgebend: {lens: [[143, 213], [207, 183]], r: 25, tilt: -25},
  judgecup: {lens: [[350, 168], [427, 164]], r: 27, tilt: 0},
};
