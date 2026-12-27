// "Why Did This Ship Eat Its Own Piano?"  One scene per line of script.txt.
import type {Scene} from '@kit';
import {S0, S1, S2, S3, S4, S5, S6, S7, S8, S9} from './scenes-a';
import {S10, S11, S12, S13, S14, S15, S16, S17, S18} from './scenes-b';

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffe9a0', 1060, 560]},
  {C: S2, k: 'cut'},
  {C: S3, k: 'cut'},
  {C: S4, from: ['#bfe6f5', 1300, 420]},
  {C: S5, from: ['#ffe3b0', 700, 700]},
  {C: S6, from: ['#e8935a', 1300, 420]},
  {C: S7, from: ['#ffd98a', 960, 600]},
  {C: S8, from: ['#ffe9a8', 960, 620]},
  {C: S9, from: ['#a5e08a', 1200, 560]},
  {C: S10, from: ['#bfe6f5', 730, 640]},
  {C: S11, from: ['#e8935a', 1100, 700]},
  {C: S12, from: ['#d8f3ff', 960, 300]},
  {C: S13, from: ['#d8f3ff', 560, 470]},
  {C: S14, from: ['#fa88a4', 960, 420]},
  {C: S15, from: ['#ffd34d', 960, 540]},
  {C: S16, k: 'cut'},
  {C: S17, from: ['#ffb347', 1100, 420]},
  {C: S18, from: ['#ffd98a', 560, 640]},
];
