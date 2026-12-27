// Who is in the lift at every moment, where they are and what the brass wheel says. Every time comes from a spoken word.
// Places are in the lift's own coordinates: 0,0 is the middle of its floor, the door is at x = 430.
import React from 'react';
import {L, LE, back, cl, ei, eio, eo, kf, mix, pr, rnd, sn, wd, type Mood, type P} from '@kit';
import {Ant, Elephant, Flag, Frog, Hen, Ira, Lift, Panda, ROOF, SEAT, TOP, boing, bump, lin, popIn, type AntP, type EleP, type FlagP, type FrogP, type HenP, type IraId, type PandaP, type WheelP} from './cast';

/* ---- the moments ---- */
export const LAND = [wd(2, 'hop', 1) + 0.1, wd(2, 'hop', 2) + 0.12, wd(2, 'hop', 3) + 0.14]; // each frog sits down
export const SIT = [wd(3, 'two', 2) + 0.05, wd(3, 'five', 1)]; // each hen sits down
export const OH = wd(4, 'Oh'), POPIN = wd(4, 'six'), ANTIN = wd(6, 'seven'), NOSE = wd(6, 'nose');
export const AH = [wd(7, 'Ah', 1), wd(7, 'Ah', 2), wd(7, 'Ah', 3)], CHOO = wd(7, 'Choo');
export const FLY = [wd(8, 'Out') + 0.12, wd(8, 'fly') + 0.3];
export const SPL = [wd(9, 'splash', 1), wd(9, 'splash', 2), wd(9, 'splash', 3)], LEAP = [SPL[0] - 0.62, SPL[1] - 0.62, SPL[2] - 0.62];
export const TWO = wd(10, 'Two'), OUTANT = wd(12, 'the') - 0.02, OUTELE = wd(12, 'is') - 0.04;
const MORE = [wd(4, 'more'), wd(5, 'more'), wd(12, 'more')], FOAM = SPL[2] + 0.12;
/** in (+1) and out (-1). A guest counts from the moment it sits down until the moment it goes through the door */
export const EVENTS: [number, number][] = [...LAND, ...SIT, POPIN, ANTIN].map((t) => [t, 1] as [number, number]).concat([...FLY, ...LEAP, OUTANT, OUTELE].map((t) => [t, -1] as [number, number])).sort((a, b) => a[0] - b[0]);
export const count = (t: number) => EVENTS.reduce((n, [a, d]) => n + (t >= a ? d : 0), 0);
export const wheelAt = (t: number): WheelP => {
  const e = [...EVENTS].reverse().find(([a]) => t >= a), n = count(t);
  return {n, was: e ? n - e[1] : 0, p: e ? cl((t - e[0]) / 0.2) : 1, roll: t >= LEAP[2] && t < FOAM ? 1 : 0, foam: t >= FOAM && t < TWO + 1 ? popIn(t, FOAM, 0.3) : 0, slide: pr(t, TWO - 0.16, TWO + 0.42, ei)};
};

/* ---- the lift itself ---- */
const gate = (t: number, a: number, da: number, b: number, db: number) => pr(t, a, a + da, eio) * (1 - pr(t, b, b + db, eio));
export const doorAt = (t: number) => Math.max(gate(t, L(2) - 0.5, 0.3, wd(3, 'altogether') + 0.1, 0.4), gate(t, MORE[0] + 0.2, 0.4, POPIN + 0.5, 0.3), gate(t, L(6) + 0.05, 0.75, NOSE + 0.2, 0.4), gate(t, wd(9, 'Ding') + 0.2, 0.4, L(11) - 0.3, 0.3), gate(t, wd(11, 'Ding') + 0.25, 0.35, wd(12, 'But') + 0.2, 0.5), pr(t, MORE[2] + 0.2, MORE[2] + 0.55));
export const ahAt = (t: number) => t > CHOO ? 0 : kf(t, [[AH[0] - 0.1, 0], [AH[0] + 0.22, 0.34], [AH[1] - 0.05, 0.26], [AH[1] + 0.25, 0.64], [AH[2] - 0.05, 0.56], [CHOO - 0.12, 1]]);
const full = (t: number) => pr(t, POPIN, POPIN + 0.1) * (1 - pr(t, OUTELE - 0.2, OUTELE));
export const bendAt = (t: number) => ({
  b: full(t) * 0.42 + 0.95 * boing(t, POPIN + 0.05, 2.2, 3.2) - ahAt(t) * 0.95 + (t > CHOO ? 1.35 * boing(t, CHOO, 2.1, 2.3) : 0) - 0.4 * boing(t, OUTELE, 2.4, 4),
  br: pr(t, wd(4, 'very'), wd(4, 'very') + 0.8) * (1 - pr(t, POPIN, POPIN + 0.1)) * (0.5 + 0.3 * Math.abs(sn(t, 0.7))),
});
const leverAt = (t: number) => Math.max(...MORE.map((m) => pr(t, m - 0.02, m + 0.14) * (1 - pr(t, m + 0.55, m + 1))));
const hatchAt = (t: number) => Math.max(0.16 * Math.abs(Math.sin(t * 40)) * (t > CHOO && t < FLY[0] ? 1 : 0), pr(t, FLY[0] - 0.08, FLY[0] + 0.04, eo) * (1 - pr(t, FLY[1] + 0.55, FLY[1] + 0.85, ei)));
export const seatsAt = (t: number) => (i: number) => {
  const a = wd(1, 'Six') + i * 0.09, b = wd(1, 'One') + i * 0.21, who = [LAND[0], LAND[1], LAND[2], SIT[0], SIT[1], POPIN][i];
  const one = i === 5 ? pr(t, POPIN, POPIN + 0.1) * (1 - pr(t, OUTELE - 0.3, OUTELE)) : 0;
  return {k: popIn(t, a, 0.45), lit: bump(t, b - 0.05, b + 0.55) + 0.5 * bump(t, wd(5, 'All') + i * 0.12, wd(5, 'All') + i * 0.12 + 0.5), sq: Math.max(0, 0.9 * boing(t, who, 2.5, 7)) + one * 0.8};
};

/* ---- arcs ---- */
const arc = (t: number, a: number, b: number, p: P, q: P, h: number): P => { const k = cl((t - a) / (b - a)); return [mix(p[0], q[0], k), mix(p[1], q[1], k) - h * 4 * k * (1 - k)]; };
const seatP = (i: number): P => [SEAT[i], TOP];

/* ---- three frogs ---- */
const QUEUE = [388, 310, 232], up9 = [wd(9, 'Three'), wd(9, 'frogs'), wd(9, 'jump')];
const FROM = [-1.02, -1.12, -1.22];
export const frogAt = (i: number, t: number): (FrogP & {inn: boolean}) | null => {
  const a = LAND[i], s = seatP(i);
  if (t < a + FROM[i] || t >= LEAP[i]) return null;
  if (t < a) { // over the floor, through the door, off the wall, plop
    const b = a - 0.6, c = a - 0.26, wallHit: P = [-398, -350 + i * 40], p = t < b ? arc(t, a + FROM[i], b, [1240, -10], [610, 0], 190) : t < c ? arc(t, b, c, [610, 0], wallHit, 60) : arc(t, c, a, wallHit, s, 40);
    const k = t < b ? 0 : t < c ? -300 * cl((t - b) / (c - b)) : -300 - 60 * cl((t - c) / (a - c));
    return {x: p[0], y: p[1], rot: k, jump: 1, arms: 1, feel: 'laugh', open: 0.6, sq: 0.3 * bump(t, b - 0.05, b + 0.08) + 0.35 * bump(t, c - 0.05, c + 0.07), inn: false};
  }
  const q: FrogP = {x: s[0], y: s[1], feel: 'happy', lx: 0.2, sq: 0.36 * boing(t, a, 2.6, 6), arms: 0};
  const n = wd(2, 'Three') + i * 0.2, hop = (at: number, h = 26) => { const k = bump(t, at, at + 0.34); q.y -= h * k; q.sq = (q.sq || 0) + 0.14 * bump(t, at - 0.1, at + 0.03) + 0.18 * bump(t, at + 0.32, at + 0.48); };
  if (t > n - 0.12 && t < L(3)) { hop(n); q.arms = pr(t, n, n + 0.15) * (1 - pr(t, LE(2), LE(2) + 0.25)); q.feel = 'laugh'; q.open = 0.5; }
  if (t > wd(3, 'Here')) { q.lx = 1; q.feel = 'happy'; }
  if (t > wd(3, 'five', 2) - 0.1 && t < LE(3) + 0.2) { hop(wd(3, 'five', 2) + i * 0.07, 30); q.feel = 'laugh'; q.open = 0.5; q.lx = 0; }
  if (t > MORE[0]) { q.feel = t > OH ? 'shock' : 'calm'; q.lx = 1; q.ly = -0.2; q.open = t > OH && t < OH + 1.2 ? 0.35 : 0; }
  const press = pr(t, wd(4, 'very'), wd(4, 'very') + 1.4) * (1 - pr(t, LE(5), LE(5) + 0.3)); // the elephant takes up the room
  if (t > wd(4, 'very')) { q.x -= press * (10 + i * 5); q.squash = press * 0.6 + 0.5 * pr(t, POPIN, POPIN + 0.1) * press; q.rot = -press * 4 + (t > POPIN ? 9 * boing(t, POPIN, 2, 4) : 0); }
  if (t > wd(4, 'But')) { q.feel = 'calm'; q.lx = 0.9; }
  if (t > POPIN) q.feel = t < L(5) ? 'shock' : 'squint';
  if (t > L(5) - 0.3 && t < LE(5) + 0.3) { q.squash = 1; q.feel = i === 1 ? 'squint' : 'shock'; q.lx = 0; q.ly = 0; }
  if (t > LE(5) + 0.2) { q.feel = 'calm'; q.lx = 1; q.ly = t > wd(6, 'small') ? 0.7 : 0; }
  if (t > wd(6, 'Six')) { q.feel = 'happy'; q.ly = 0; q.lx = 0.3; }
  if (t > wd(6, 'No')) { q.ly = 0.9; q.lx = 1; q.feel = 'worry'; if (i === 2) q.rot = 6 * sn(t, 0.5) * bump(t, wd(6, 'seat'), wd(6, 'ant', 3) + 0.6); }
  if (t > wd(6, 'So')) { q.ly = -0.3; q.feel = 'calm'; }
  if (t > L(7) - 0.2) { const h = ahAt(t); q.feel = t > AH[0] ? 'shock' : 'worry'; q.lx = 1; q.ly = -0.4; q.rot = 20 * h; q.x += 20 * h; q.open = t > AH[0] ? 0.3 : 0; q.arms = h; }
  if (t > CHOO) { const k = 1 - pr(t, CHOO + 0.9, CHOO + 1.4); q.x = mix(s[0], -372 + i * 62, k); q.y = s[1] - k * (70 + i * 46 + 10 * Math.sin(t * 30 + i)); q.rot = -76 * k; q.jump = k; q.arms = k; q.feel = k > 0.1 ? 'squint' : 'shock'; q.open = k * 0.5; q.sq = k * 0.1; }
  if (t > L(8)) { q.feel = t < wd(8, 'Seven') ? 'shock' : 'happy'; q.lx = t < wd(8, 'Seven') ? 0 : 0.5; q.ly = t < wd(8, 'Seven') ? -1 : 0; q.open = t < wd(8, 'hens') ? 0.3 : 0; }
  if (t > L(8) + 0.1) q.arms = 0;
  if (t > wd(9, 'pool')) { q.goggles = true; q.feel = 'happy'; q.lx = 1; }
  if (t > wd(9, 'pool') - 0.05 && t < up9[i]) { hop(wd(9, 'pool') + i * 0.09, 34); hop(wd(9, 'pool') + 0.4 + i * 0.09, 34); q.arms = 1; q.feel = 'laugh'; q.open = 0.5; }
  if (t > up9[i]) {
    const b = up9[i] + 0.5, p = arc(t, up9[i], b, s, [QUEUE[i], 0], 110); q.x = p[0]; q.y = p[1]; q.jump = t < b ? 1 : 0; q.arms = t < b ? 1 : 0.5; q.feel = 'laugh'; q.open = 0.4; q.sq = 0.3 * boing(t, b, 2.6, 6);
    if (t > b + 0.1 && t < LEAP[i] - 0.25) { q.y -= 13 * Math.abs(Math.sin((t - b) * 9 + i)); } q.sq += 0.34 * bump(t, LEAP[i] - 0.3, LEAP[i] + 0.12);
    if (i) q.x += 74 * [0, pr(t, LEAP[0], LEAP[0] + 0.2), pr(t, LEAP[0], LEAP[0] + 0.2) + pr(t, LEAP[1], LEAP[1] + 0.2)][i];
  }
  q.hat = t < CHOO + 0.06;
  return {...q, inn: true};
};

/* ---- two hens ---- */
export const henAt = (j: number, t: number): (HenP & {inn: boolean; out?: boolean}) | null => {
  const a = SIT[j], s = seatP(3 + j), come = L(3) - 0.45 + j * 0.16;
  if (t < come || t > FLY[j] + 2.4) return null;
  if (t < a) {
    const b = a - 0.42, hx = 640 + j * 190, hy = -190 - j * 22 + sn(t, 0.9, j * 0.5) * 12, go = pr(t, come, come + 1.05, eo);
    if (t < b) return {x: mix(1330, hx, go), y: mix(-420, hy, go), flap: 1, rot: -8 * (1 - go) + sn(t, 1.3, j * 0.4) * 3, feel: 'happy', lx: -0.8, inn: false};
    const p = arc(t, b, a, [hx, hy], s, 40); return {x: p[0], y: p[1], flap: 1, feel: 'happy', lx: -0.6, inn: false};
  }
  const q: HenP = {x: s[0], y: s[1], feel: 'happy', lx: -0.2, ly: 0.5, sq: 0.36 * boing(t, a, 2.6, 6), flap: bump(t, a - 0.1, a + 0.3)};
  if (t > wd(3, 'five', 2) - 0.05 && t < LE(3) + 0.2) { q.y -= 26 * bump(t, wd(3, 'five', 2) + 0.2 + j * 0.07, wd(3, 'five', 2) + 0.55 + j * 0.07); q.feel = 'laugh'; q.wave = pr(t, wd(3, 'five', 2), wd(3, 'five', 2) + 0.2) * (1 - pr(t, LE(3), LE(3) + 0.3)); }
  if (t > OH) { q.feel = 'shock'; q.lx = 1; q.ly = -0.4; q.open = t < OH + 1.3 ? 1 : 0; q.knit = t < OH + 0.8 ? 0 : 1; q.sq = 0.22 * bump(t, OH + 0.24 + (1 - j) * 0.24, OH + 0.5 + (1 - j) * 0.24); }
  const press = pr(t, wd(4, 'very'), wd(4, 'very') + 1.4) * (1 - pr(t, LE(5), LE(5) + 0.3));
  if (t > wd(4, 'very')) { q.x -= press * (18 + j * 10); q.squash = press * 0.8; q.rot = -press * 7 + (t > POPIN ? 10 * boing(t, POPIN, 2, 4) : 0); q.open = 0; }
  if (t > wd(4, 'But')) { q.feel = 'calm'; q.ly = 0.5; q.lx = 0; }
  if (t > POPIN) q.feel = 'shock';
  if (t > L(5) - 0.3 && t < LE(5) + 0.3) { q.squash = 1.2; q.feel = j ? 'shut' : 'shock'; q.lx = 0; q.ly = 0; }
  if (t > LE(5) + 0.2) { q.feel = 'calm'; q.lx = 0.9; q.ly = t > wd(6, 'small') ? 0.7 : 0; }
  if (t > wd(6, 'Six')) { q.feel = 'happy'; q.ly = 0.5; q.lx = 0; }
  if (t > wd(6, 'No')) { q.feel = 'worry'; q.lx = 0.2; q.ly = 0.9; q.rot = 7 * sn(t, 0.55, j * 0.5) * bump(t, wd(6, 'No'), wd(6, 'ant', 3) + 0.6); }
  if (t > wd(6, 'So')) { q.feel = 'calm'; q.ly = -0.6; q.lx = 0; }
  if (t > L(7) - 0.2) { const h = ahAt(t); q.feel = t > AH[0] ? 'shock' : 'worry'; q.rot = 16 * h; q.x += 14 * h; q.ly = -0.6; }
  if (t > CHOO) { const k = pr(t, CHOO, CHOO + 0.25, eo), g = t * 7 + j * 3.1; q.x = mix(s[0], -190 + Math.cos(g) * 120, k); q.y = mix(s[1], -330 + Math.sin(g) * 70, k); q.rot = -((t - CHOO) * 420) % 360; q.flap = 1; q.feel = 'calm'; q.ly = 0.5; q.s = 0.92; }
  q.hat = t < CHOO + 0.1;
  if (t >= FLY[j]) { const d = t - FLY[j], u = popIn(t, FLY[j] + 0.38, 0.35); q.x = -262 - (j ? -60 : 170) * eo(cl(d / 1.6)) + sn(t, 2.2, j * 0.5) * 20 * u; q.y = -560 - 560 * eo(cl(d / 0.75)) + 26 * Math.max(0, d - 0.75); q.rot = 8 * sn(t, 1.6, j * 0.4); q.umb = u; q.flap = 1 - u; q.feel = 'happy'; q.wave = u * (j ? 1 : 0); q.lx = 0.2; q.ly = 0.4; return {...q, inn: false, out: true}; }
  return {...q, inn: true};
};

/* ---- one elephant ---- */
export const sprawl = (t: number) => pr(t, wd(9, 'left') + 0.85, wd(9, 'left') + 1.7, back) * (1 - pr(t, L(11) + 0.6, L(11) + 0.8));
export const eleAt = (t: number): (EleP & {inn: boolean}) | null => {
  if (t < MORE[0] + 0.35) return null;
  const very = wd(4, 'very'), but = wd(4, 'But'), only = wd(4, 'Only'), gone = t > OUTELE - 0.6;
  if (t < POPIN + 0.45 || gone) {
    const q = gone ? 1 - pr(t, OUTELE - 0.55, OUTELE - 0.1, eio) : pr(t, POPIN - 0.14, POPIN + 0.26, back);
    let fx = kf(t, [[MORE[0] + 0.35, 1180], [OH, 790], [wd(4, 'elephant') + 0.1, 640], [very - 0.1, 400], [wd(4, 'big') + 0.4, 290], [but - 0.2, 262]]);
    if (gone) fx = kf(t, [[OUTELE - 0.5, 262], [OUTELE, 450], [OUTELE + 1, 1010]]);
    const push = t > very && t < but + 0.3 ? Math.max(0, sn(t, 0.55)) : t > wd(4, 'Five') && t < POPIN ? Math.max(0, sn(t, 0.42)) : 0, pinch = gone ? bump(t, OUTELE - 0.5, OUTELE + 0.45) : pr(t, very - 0.3, very + 0.5) * (1 - q);
    fx -= push * 12;
    const walk = gone ? bump(t, OUTELE - 0.4, OUTELE + 1.1) : 1 - pr(t, wd(4, 'big'), but);
    const tip: P = gone ? [kf(t, [[OUTELE - 0.6, 150], [OUTELE + 1, 860]]), -190] : [kf(t, [[MORE[0] + 0.35, 900], [OH, 430], [OH + 0.26, 322], [OH + 0.52, 212], [OH + 0.8, 300], [very, 170], [but, 96], [only, 96], [only + 0.45, 120], [wd(4, 'Five') - 0.35, 120], [wd(4, 'Five'), 170]]), kf(t, [[OH, -230], [OH + 0.26, -116], [OH + 0.52, -286], [OH + 0.8, -130], [very, -205], [but, -190], [only, -190], [only + 0.45, -520], [wd(4, 'Five') - 0.35, -520], [wd(4, 'Five'), -176]])];
    const proud = bump(t, only, wd(4, 'Five') + 0.1);
    return {hx: mix(fx, 270, gone ? 0 : q), hy: mix(-392 - 16 * push, -424, q), bx: mix(fx + 232, 290, q), rx: mix(262, 216, q), pinch, legs: 1 - cl(q * 1.3), walk, tip, dir: t > only && t < wd(4, 'Five') && !gone ? 180 + 70 * proud : 180, feel: gone ? 'happy' : t > only ? 'laugh' : t > but ? 'worry' : t > very ? 'squint' : 'happy', lx: -0.7, ly: t > but && t < only ? -0.2 : 0.2, ears: pinch * -0.5 + proud * Math.abs(sn(t, 0.5)), tailOut: 1 - cl(q * 1.4), push, puff: 0.5 * push * pinch, open: t > only && !gone ? 0.35 : 0, smile: t > very && t < only ? 0.05 : 0.3, sway: gone ? 0 : 4 * boing(t, POPIN, 2, 4), inn: gone ? t < OUTELE : t >= POPIN, stubs: q > 0.6};
  }
  const e: EleP = {hx: 270, hy: -424, bx: 290, rx: 216, tip: [150, -178], dir: 180, feel: 'happy', lx: -0.5, sway: 8 * boing(t, POPIN, 2, 3)};
  if (t > L(5)) { e.feel = 'worry'; e.lx = 0; e.ly = 0; }
  if (t > LE(5) + 0.2) { e.feel = 'calm'; e.lx = 0.9; e.ly = t > wd(6, 'small') ? 0.9 : 0; }
  if (t > wd(6, 'one', 2) - 0.1) e.feel = 'happy';
  if (t > wd(6, 'Six')) { e.lx = -0.5; e.ly = 0.3; }
  const so = wd(6, 'So');
  if (t > wd(6, 'No')) { e.lx = -0.6; e.ly = 0.9; e.feel = 'calm'; }
  if (t > so - 0.7) { const p = pr(t, so - 0.6, so - 0.05), u = pr(t, wd(6, 'sits'), NOSE); e.tip = [mix(mix(150, 22, p), 16, u), mix(mix(-178, -26, p), -318, u)]; e.dir = mix(180, 184, u); e.ly = mix(0.9, 0.1, u); e.lx = -0.9; e.feel = 'happy'; }
  if (t > L(7) - 0.3) { const h = ahAt(t), tick = t > wd(7, 'Do') && t < AH[0] ? 1 : 0, tw = tick * pr(t, wd(7, 'not'), wd(7, 'nose')) * 7; e.tip = [16 + 74 * h + Math.sin(t * 47) * tw, -318 - 116 * h + Math.sin(t * 39) * tw]; e.dir = 184 + 26 * h; e.a = 17 * h; e.feel = t < wd(7, 'tickle') ? 'worry' : t < AH[0] ? 'shock' : 'shut'; e.lx = -0.9; e.ly = 0; e.puff = h; e.ears = h; e.open = t > AH[0] ? 0.25 + 0.35 * h : 0; e.smile = 0; }
  if (t > CHOO) { const k = pr(t, CHOO, CHOO + 0.07, eo) * (1 - pr(t, CHOO + 0.75, CHOO + 1.25)); e.tip = [mix(120, -120 + Math.sin(t * 60) * 8, k), mix(-196, -262, k)]; e.dir = 180; e.a = -16 * k; e.feel = 'squint'; e.open = 0.8 * k; e.ears = -0.6 * k; e.puff = -0.3 * k; e.hx = 270 - 30 * k; }
  if (t > L(8)) { e.feel = t < wd(8, 'Seven') ? 'shock' : 'happy'; e.lx = -0.4; e.ly = t < wd(8, 'Seven') ? -0.9 : 0.4; e.open = 0; }
  const now = wd(8, 'Now');
  if (t > now) { const p = pr(t, now, now + 0.7), r = pr(t, now + 1.15, now + 1.7); e.tip = [mix(mix(120, 92, p), 150, r), mix(mix(-196, -124, p), -182, r)]; e.ly = 0.7; }
  if (t > L(9)) { e.feel = 'happy'; e.lx = 0.3; e.ly = 0.6; }
  if (t > SPL[0] - 0.2) { e.lx = 1; e.ly = 0.2; e.feel = t < SPL[2] + 0.5 ? 'laugh' : 'happy'; }
  if (t > wd(9, 'How')) { e.feel = 'calm'; e.lx = -0.2; }
  const z = sprawl(t);
  if (z > 0) { e.hx = mix(270, -40, z); e.hy = mix(-424, -322, z); e.bx = mix(290, 118, z); e.by = mix(-232, -196, z); e.rx = mix(216, 330, z); e.ry = mix(218, 104, z); e.tip = [mix(150, -176, z), mix(-182, -200 + sn(t, 2.4) * 5, z)]; e.stubs = z < 0.4; e.lx = -0.9; e.ly = 0.3; e.feel = t > TWO ? 'happy' : 'shut'; e.a = -6 * z; e.ears = 0.3 * z; }
  if (t > L(11) + 0.8) { e.lx = 0.2; e.ly = 0; e.feel = 'laugh'; e.open = 0.3; e.tip = [130, mix(-190, -500, pr(t, wd(11, 'Ding'), wd(11, 'top')))]; e.dir = 180 + 62 * pr(t, wd(11, 'Ding'), wd(11, 'top')); e.sway = 4 * sn(t, 0.7); }
  return {...e, inn: true};
};

/* ---- one ant ---- */
export const AS = 0.74;
export const antAt = (t: number): (AntP & {inn: boolean}) | null => {
  if (t < L(6) - 0.4) return null;
  const e = eleAt(t)!, six = wd(6, 'Six'), no = wd(6, 'No'), so = wd(6, 'So'), now = wd(8, 'Now');
  const q: AntP = {x: 640, y: 0, s: AS, feel: 'happy', lx: -0.4, ly: -0.3};
  if (t < six) { q.lx = t < wd(6, 'But') ? 0 : -0.6; q.ly = t < wd(6, 'But') ? 0 : -0.7; q.arms = Math.max(pr(t, wd(6, 'ant', 1), wd(6, 'ant', 1) + 0.2) * (1 - pr(t, wd(6, 'But'), wd(6, 'But') + 0.2)), pr(t, wd(6, 'one', 2), wd(6, 'one', 2) + 0.15) * (1 - pr(t, six - 0.3, six))); q.sq = 0.2 * boing(t, wd(6, 'ant', 1), 2.6, 5); }
  else if (t < ANTIN) { const k = pr(t, six, ANTIN - 0.3, lin); q.x = mix(640, 470, k); q.walk = 1; if (t > ANTIN - 0.3) { const p = arc(t, ANTIN - 0.3, ANTIN, [470, 0], [392, 0], 46); q.x = p[0]; q.y = p[1]; } }
  else if (t < so) { const k = pr(t, no, so - 0.35, lin); q.x = mix(392, 40, k); q.walk = t > no && t < so - 0.35 ? 1 : 0; q.sq = 0.3 * boing(t, ANTIN, 2.6, 6); q.ly = -1; q.lx = Math.floor((t - no) * 4) % 2 ? 0.7 : -0.7; q.feel = t > no ? 'worry' : 'happy'; }
  else if (t < now) {
    const h = ahAt(t), on: P = [e.tip[0] + 30, e.tip[1] - 21]; q.x = on[0]; q.y = on[1]; const hop = arc(t, so, so + 0.18, [40, 0], on, 26); if (t < so + 0.18) { q.x = hop[0]; q.y = hop[1]; }
    q.feel = 'happy'; q.lx = 0; q.ly = 0; q.sit = true; q.rot = h * 26; q.arms = h;
    if (t > wd(7, 'Do') - 0.2 && t < AH[0]) { q.duster = popIn(t, wd(7, 'Do') - 0.2); q.lx = -0.5; q.ly = 0.8; q.feel = 'happy'; }
    if (t > AH[0]) { q.feel = 'shock'; q.lx = 1; }
    if (t > CHOO) { const k = 1 - pr(t, CHOO + 0.8, CHOO + 1.2); q.rot = -62 * k + 6 * Math.sin(t * 40) * k; q.feel = k > 0.05 ? 'squint' : 'calm'; q.arms = k; q.x += 6 * k; }
    if (t > wd(8, 'Seven') - 0.2) { q.feel = 'happy'; q.sit = false; q.arms = 0.6; }
  } else if (t < OUTANT + 1.5 && t >= OUTANT - 0.42) { const k = pr(t, OUTANT - 0.4, OUTANT + 0.45, lin); q.x = mix(-250, 850, k); q.walk = 2; q.flip = true; q.y = 0; q.feel = 'laugh'; q.arms = 0.7; q.open = 0.5; if (k >= 1) { q.walk = 0; q.flip = false; } }
  else if (t >= OUTANT + 1.5) { q.x = 850; q.feel = t > wd(12, 'Who') ? 'shock' : 'happy'; q.lx = 0; q.ly = t > wd(12, 'Who') ? -1 : 0; q.arms = 0; }
  else {
    const p = pr(t, now, now + 0.7), sit = arc(t, now + 0.72, wd(8, 'seat') - 0.02, [e.tip[0] + 30, e.tip[1] - 21], seatP(3), 58), hop0 = wd(9, 'left') + 0.25;
    q.lx = 0.3; q.ly = 0; q.sit = true; void p;
    if (t < now + 0.72) { q.x = eleAt(t)!.tip[0] + 30; q.y = eleAt(t)!.tip[1] - 21; } else { q.x = sit[0]; q.y = sit[1] - 2; }
    if (t > wd(8, 'seat')) { const k = Math.abs(Math.sin((t - wd(8, 'seat')) * 7)) * cl(1.2 - (t - wd(8, 'seat'))); q.y -= 34 * k; q.feel = 'laugh'; q.arms = 1; q.open = 0.6; q.sq = 0.3 * boing(t, wd(8, 'seat'), 2.6, 5); }
    if (t > L(9) + 0.4) { q.feel = 'happy'; q.arms = 0; q.open = 0; q.lx = 0.9; }
    for (let k = 0; k < 3; k++) { const a = hop0 + k * 0.42; if (t >= a) { const r = arc(t, a, a + 0.26, seatP(3 - k), seatP(2 - k), 70); q.x = r[0]; q.y = r[1] - 2; q.feel = 'laugh'; q.arms = 1; q.open = 0.6; q.sq = 0.3 * boing(t, a + 0.26, 2.6, 7); q.lx = 0; } }
    if (t > TWO) { q.arms = 0; q.open = 0; q.feel = 'happy'; q.lx = t < wd(10, 'and') ? 0.9 : 0; q.crown = popIn(t, wd(10, 'small')); if (t > wd(10, 'small')) { q.feel = 'sly'; q.arms = 0.25; } }
    if (t > L(11)) { q.feel = 'laugh'; q.lx = 0; q.arms = 1; q.open = 0.5; q.sq = 0.1 * sn(t, 0.5); }
  }
  return {...q, inn: t >= ANTIN && t < OUTANT};
};

/* ---- the sums on little flags ---- */
const FX = [-368, -270, -172, -74, 24], FY = -352;
const row = (q: string[], at: number[], b: number, hands: P[], y = FY): FlagP[] => q.map((s, i) => ({q: s, hand: hands[i], at: [FX[i], y], a: at[i], b, w: 92, c: i % 2 ? '#3f8fdb' : '#e8604c'}));
const antHand = (t: number): P => { const a = antAt(t); return a ? [a.x - 14, a.y - 44] : [128, -262]; };
const SH: P[] = [0, 1, 2, 3, 4].map((i) => [SEAT[i] + (i < 3 ? -44 : -46), TOP - 62] as P);
export const flagsAt = (t: number): FlagP[] => [
  ...row(['3', '+', '2', '=', '5'], [wd(3, 'Three'), wd(3, 'and'), wd(3, 'two', 2), wd(3, 'make'), wd(3, 'five', 1)], L(4) - 0.12, SH),
  ...row(['5', '+', '1', '=', '6'], [wd(4, 'Five'), wd(4, 'and'), wd(4, 'one', 3), wd(4, 'make'), wd(4, 'six')], wd(5, 'six') + 0.35, SH.map((p, i) => [p[0] - [10, 15, 20, 18, 28][i], p[1]] as P)),
  ...row(['6', '+', '1', '=', '7'], [wd(6, 'Six'), wd(6, 'and'), wd(6, 'one', 3), wd(6, 'make'), wd(6, 'seven')], wd(6, 'the', 1) + 0.05, SH),
  ...(t < L(8) ? [] : row(['7', '−', '2', '=', '5'], [wd(8, 'Seven'), wd(8, 'take'), wd(8, 'two', 2), wd(8, 'Five'), wd(8, 'Five') + 0.08], wd(8, 'Now') + 0.4, [SH[0], SH[1], SH[2], [SEAT[2] + 42, TOP - 58], antHand(t)])),
];

/* ---- the panda ---- */
const talks = (t: number, words: number[]) => Math.max(0, ...words.map((a) => bump(t, a - 0.03, a + 0.36))) * (0.65 + 0.35 * Math.abs(Math.sin(t * 17)));
export const SAY = [[wd(0, 'one', 1), wd(0, 'more', 1)], [wd(0, 'one', 2), wd(0, 'more', 2)], [wd(4, 'One'), wd(4, 'more')], [wd(5, 'one'), wd(5, 'more')], [wd(12, 'one'), wd(12, 'more')]];
export const PX = 226;
/** his usual place: on the roof, one paw on the lever */
export const pandaAt = (t: number): PandaP => {
  const g = (mix(-26, 40, leverAt(t)) * Math.PI) / 180, knob: P = [352 + 98 * Math.sin(g) - PX, -98 * Math.cos(g)], talk = Math.max(...SAY.map((q) => talks(t, q)));
  const p: PandaP = {x: PX, y: ROOF, r: knob, l: [-60, -58], feel: 'happy', grin: 0.6, talk: talk * 0.55, lx: -0.3, stretch: 0.5 * bump(t, MORE[0] - 0.2, MORE[0] + 0.5) + 0.5 * bump(t, MORE[1] - 0.2, MORE[1] + 0.5) + 0.5 * bump(t, MORE[2] - 0.2, MORE[2] + 0.5)};
  if (t > OH - 0.1 && t < wd(5, 'But')) { p.lx = 0.8; p.ly = 0.9; p.feel = t < POPIN ? 'shock' : 'sly'; p.head = 10; }
  if (t > L(6) && t < L(7)) { p.lx = 0.8; p.ly = 0.9; p.head = 9; p.feel = t < wd(6, 'ant') ? 'happy' : 'calm'; }
  if (t > L(7) - 0.2 && t < CHOO) { p.feel = 'worry'; p.ly = 0.9; p.lx = 0; p.grin = 0; p.stretch = -0.5 * ahAt(t); }
  if (t >= CHOO && t < CHOO + 1.35) { const k = pr(t, CHOO, CHOO + 0.14, eo) * (1 - pr(t, CHOO + 0.95, CHOO + 1.35)); p.a = 180 * k; p.x = mix(PX, 352 + 98 * Math.sin(g), k); p.y = ROOF - 330 * k; if (k > 0.5) { p.l = [-16, -232]; p.r = [16, -232]; p.a = 180 + 13 * Math.sin(t * 14); } p.feel = 'shock'; p.talk = 0.5; p.tail = 1; }
  if (t > L(8) + 0.3 && t < wd(8, 'Seven')) { p.lx = -1; p.ly = -0.8; p.feel = 'shock'; p.l = [-70, -150 + 12 * Math.sin(t * 14)]; }
  if (t > SPL[2] && t < TWO) { p.feel = 'sly'; p.lx = -0.9; p.ly = 0; }
  if (t > TWO && t < L(11)) { p.feel = 'laugh'; }
  return p;
};

/* ---- Ira, six. She counts. One pose follows another on a spoken word ---- */
type Pose = [number, IraId, Mood, number?, number?];
const IRA: Pose[] = [
  [0, 'iraup', 'happy', 0.3, -0.8], [L(1) - 0.32, 'iracheer', 'happy'], [wd(1, 'Ira') - 0.12, 'iracount', 'calm', 0.7, 0.1], [wd(2, 'Three'), 'iracount', 'happy2', 0.9, 0.2], [L(3), 'iraup', 'happy', 0.9, 0.1], [wd(3, 'Three') - 0.1, 'iracount', 'happy2', 0.8, 0.1],
  [wd(3, 'Five', 2) - 0.08, 'irafive', 'laugh'], [L(4), 'iracount', 'calm', 0.6, -0.4], [OH, 'iraup', 'shock', 0.9, -0.2], [wd(4, 'But') - 0.05, 'irathink', 'calm', 0.7, -0.1], [wd(4, 'Only'), 'irathink', 'happy2', 0], [wd(4, 'Five') - 0.05, 'iracount', 'happy2', 0.7], [POPIN + 0.02, 'iraup', 'shock', 0.9],
  [wd(5, 'Stop') - 0.1, 'irafive', 'sour', 0.7, -0.8], [L(6) - 0.2, 'irathink', 'calm', 0.9], [wd(6, 'ant', 1), 'iraup', 'happy2', 0.9, 0.6], [wd(6, 'Six') - 0.05, 'iracount', 'happy2', 0.7], [wd(6, 'So'), 'iraup', 'shock', 0.9, 0], [wd(7, 'oh') + 0.5, 'iraup', 'worry', 0.9], [AH[0] + 0.1, 'iraears', 'worry', 0.8], [CHOO - 0.02, 'iraears', 'sour'],
  [L(8) - 0.1, 'iraup', 'shock', 0.4, -0.9], [wd(8, 'Seven') - 0.1, 'iracount', 'calm', 0.7], [wd(8, 'Five') - 0.03, 'irafive', 'happy'], [L(9) - 0.2, 'iracheer', 'happy', 0.6], [wd(9, 'Three') - 0.05, 'iraup', 'happy', 0.9, 0.3], [SPL[2] + 0.4, 'iracount', 'calm', 0.8, 0.2], [wd(9, 'How') - 0.05, 'irathink', 'calm'],
  [TWO - 0.03, 'iracheer', 'laugh'], [L(11) - 0.2, 'iracheer', 'laugh'], [wd(12, 'Now') - 0.1, 'iracount', 'happy2', 0.8], [wd(12, 'Who') - 0.02, 'iraup', 'shock', 0.6, -0.9], [wd(12, 'Well'), 'irathink', 'happy2', 0], [wd(12, 'only') - 0.02, 'iracheer', 'laugh'],
];
export const IraAt: React.FC<{t: number}> = ({t}) => {
  let i = 0; IRA.forEach((q, k) => { if (t >= q[0]) i = k; });
  const [a, id, mood, lx = 0, ly = 0] = IRA[i], same = i > 0 && IRA[i - 1][1] === id, sigh = ahAt(t), shake = t > CHOO && t < CHOO + 1 ? Math.sin(t * 50) * 1.6 : 0;
  return <Ira t={t} id={id} x={0} y={0} mood={mood} was={i ? IRA[i - 1][2] : mood} since={a} lx={lx} ly={ly} dip={same ? 0 : 0.07 * bump(t, a - 0.01, a + 0.24)} lean={3.4 * sigh + shake + (t > CHOO && t < CHOO + 1.2 ? -6 * (1 - pr(t, CHOO + 0.7, CHOO + 1.2)) : 0) + sn(t, 3.7) * 0.7} />;
};

/* ---- all together ---- */
export type Spot = {x: number; y: number; s: number};
export const at = (q: Spot, x: number, y: number): P => [q.x + x * q.s, q.y + y * q.s];
export const Ride: React.FC<{t: number; q: Spot; panda?: PandaP | null; hanging?: PandaP | null; seats?: boolean; view?: any; cables?: boolean; shadow?: boolean; rot?: number; extra?: any; flags?: boolean; glow?: number; topFront?: any; noIra?: boolean; drumBack?: boolean}> = ({t, q, panda, hanging, seats = true, view, cables, shadow, rot = 0, extra, flags = true, glow, topFront, drumBack}) => {
  const hens = [0, 1].map((j) => henAt(j, t)), frogs = [0, 1, 2].map((i) => frogAt(i, t)), e = eleAt(t), a = antAt(t), shy = ahAt(t), w = wheelAt(t);
  const pack = (o: any) => { const {inn, out, ...r} = o; void inn; void out; return r; };
  const early = (f: any) => f && f.x > 430; // still outside: in front of the frame
  const F = (i: number) => frogs[i] && <Frog key={'f' + i} t={t} i={i} {...pack(frogs[i])} tag={frogs[i]!.inn ? 'frog' + i : undefined} />, Hn = (j: number) => hens[j] && !hens[j]!.out && <Hen key={'h' + j} t={t} i={j} {...pack(hens[j])} tag={hens[j]!.inn ? 'hen' + j : undefined} />;
  const El = e && <Elephant t={t} {...pack(e)} tag={e.inn ? 'elephant' : undefined} />, antFront = a && <Ant t={t} {...pack(a)} tag={a.inn ? 'ant' : undefined} />;
  return (
    <Lift t={t} x={q.x} y={q.y} s={q.s} rot={rot + shy * 1.2 * Math.sin(t * 30) * 0.3} {...bendAt(t)} door={doorAt(t)} wheel={w} hatch={hatchAt(t)} lever={leverAt(t)} seats={seats ? seatsAt(t) : () => ({k: 0})} view={view} cables={cables} shadow={shadow} glow={glow} drumBack={drumBack}
      lamp={Math.max(bump(t, wd(9, 'Ding') - 0.05, wd(9, 'Ding') + 1), bump(t, wd(11, 'Ding') - 0.05, wd(11, 'Ding') + 1), bump(t, L(2) - 0.35, L(2) + 0.6))}
      ira={<IraAt t={t} />}
      guests={<>{El}{[0, 1, 2].map((i) => !early(frogs[i]) && F(i))}{[0, 1].map((j) => !early(hens[j]) && Hn(j))}{flags && flagsAt(t).map((f, i) => <Flag key={i} t={t} {...f} />)}{!early(a) && antFront}{extra}</>}
      front={<>{[0, 1, 2].map((i) => early(frogs[i]) && F(i))}{[0, 1].map((j) => early(hens[j]) && Hn(j))}{early(a) && antFront}{hanging && <Panda t={t} hang {...hanging} />}</>}
      onRoof={{back: hens.map((h, j) => h?.out && <Hen key={j} t={t} i={j} {...pack(h)} />), front: topFront}}
      panda={panda === null ? null : <Panda t={t} {...pandaAt(t)} {...panda} />} />
  );
};
void rnd;
