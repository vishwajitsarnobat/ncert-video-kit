// "Why Did This Ship Eat Its Own Piano?"  One scene per line of script.txt.
import {L, type Scene} from '@kit';
import {S0, S1, S2, S3, S4, S5, S6, S7, S8, S9} from './scenes-a';
const X: any = () => null;
export const SCENES: Scene[] = [
  {C: S0}, {C: S1, from: ['#ffe9a0', 1060, 560]}, {C: S2, k: 'cut'}, {C: S3, k: 'cut'}, {C: S4, from: ['#bfe6f5', 1300, 420]}, {C: S5, from: ['#ffe3b0', 700, 700]}, {C: S6, k: 'dis'}, {C: S7, from: ['#ffd98a', 960, 600]}, {C: S8, k: 'dis'}, {C: S9, from: ['#a5e08a', 1200, 560]},
  ...[...Array(9)].map(() => ({C: X, k: 'cut' as const})),
];
