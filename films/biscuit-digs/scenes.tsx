// "Why Are All Twelve Holes Empty?"  One scene per line of script.txt. Every moment hangs on a spoken word (wd).
import React from 'react';
import {L, LE, Motes, Spark, Sparks, back, cl, ei, eio, eo, kf, mix, pr, rnd, sn, wd, type P, type Scene} from '@kit';
import {Flags, Point, Txt, widthOf} from './text';
import {BLUE, CHAIR, CHAIR_BLUE, CHAIR_RED, DEG, FREE, HOLES, HOLE_A, MID, RED, ROPE, between, on, type XY} from './plan';
import {
  Aunt, BLUEC, Ball, Beach, Book, Box, CREAM, Compass, Crab, Cup, DogBum, DogHead, DogRun, DogSit, Dust, Glo, Gull, Hole, Holes, INK, Kid, LensSand, Loop, M, Map, MapDog, MapGull, MapHat, MapHole, MapKid, MapPost, MapRope, MapTrail,
  Paint, Paper, Pencil, Post, Postcard, REDC, Rays, RopeLine, SANDL, Slipper, Spray, Trail, arcPts, auntAt, bump, cam, ground, jolt, lin, mapAt, mapView, popIn, ropeD, see, wob, type Cam3,
} from './cast';

type T = {t: number};
const DS = 0.003; // Biscuit's drawing: 220 px are 0.66 m
const Air: React.FC<T & {n?: number}> = ({t, n = 18}) => <Motes t={t} n={n} c="#fffbe6" o={0.55} r={3} />;
/** which of several shots is on: the last one that has started */
const shot = (t: number, ...a: number[]) => a.reduce((n, s, i) => (t >= s ? i + 1 : n), 0);
/** a gull on the blue post */
const PostGull: React.FC<T & {c: Cam3; up?: number; flap?: number; oh?: number; lx?: number; dir?: number; sq?: number; ly?: number}> = ({t, c, up = 0, ...g}) => {
  const [x, y, k] = see(c, BLUE, 1.02);
  return <Gull t={t} x={x} y={y - up * k * 0.4} s={k * 0.0026} dir={-1} {...g} />;
};
/** the hands of the clock: how far round Biscuit has run, for each circle */
const runR = (t: number) => kf(t, [[wd(4, 'Run') + 0.05, -50], [wd(4, 'chair'), -14], [wd(4, 'Feet') + 0.2, CHAIR_RED], [L(5) - 0.1, 120], [wd(5, 'circle') + 0.5, 310]], lin);
const runB = (t: number) => kf(t, [[wd(8, 'radius') + 0.3, 230], [wd(8, 'Feet') + 0.35, CHAIR_BLUE], [wd(8, 'tea') - 0.1, 60], [wd(9, 'box') + 0.15, -130]], lin);
/** Biscuit running along a circle, seen from the front */
const Runner: React.FC<T & {c: Cam3; post: XY; a: number; cw?: boolean}> = ({t, c, post, a, cw}) => {
  const p = on(post, a);
  if (p[1] - c.y < 0.6) return null;
  const [x, y, k] = see(c, p), vx = -Math.sin(a * DEG) * (cw ? -1 : 1);
  return (
    <g>
      {[1, 2, 3].map((i) => { const q = on(post, a - (cw ? -1 : 1) * i * 5); if (q[1] - c.y < 0.6) return null; const [u, w, z] = see(c, q); return <circle key={i} cx={u} cy={w - 6 - i * 5} r={z * (0.05 + i * 0.03)} fill="#fbe9c2" stroke="#d9ad68" strokeWidth={2} opacity={0.75 - i * 0.18} />; })}
      <DogRun t={t} x={x} y={y} s={k * DS} dir={vx >= 0 ? 1 : -1} ph={t * 3.4} head={{mood: 'run', flap: 1, lx: 0.6}} />
    </g>
  );
};
const collar = (c: Cam3, p: XY, dir: number): P => { const [x, y, k] = see(c, p); return [x + 62 * dir * k * DS, y - 118 * k * DS]; };

/* 0  This dog has dug twelve holes. All just where the clue told him. All empty. What went wrong? */
const H10 = HOLES[10];
const Front0: React.FC<T & {c: Cam3; children?: any; aunt?: boolean}> = ({t, c, children, aunt = true}) => {
  const [ax, ay, ak] = see(c, CHAIR);
  return (
    <g>
      {aunt && <Aunt t={t} x={ax} y={ay} k={ak} page={((t * 0.5) % 1) * 2 - 1} />}
      <Holes c={c} skip={10} />
      <Post c={c} p={RED} red /><Post c={c} p={BLUE} /><PostGull t={t} c={c} />
      {children}
    </g>
  );
};
const S0: React.FC<T> = ({t}) => {
  const up = wd(0, 'dug') - 0.22, wide = wd(0, 'twelve') + 0.05, clue = wd(0, 'clue') - 0.2, empty = wd(0, 'empty') - 0.1, what = wd(0, 'What') - 0.2;
  const c = cam(t, [[0, -2.6, -6.95, 0.76, 440], [wide, -2.6, -7, 0.76, 440], [wide + 1.35, -1.75, -11, 2.2, 385], [empty + 0.7, -1.75, -11.1, 2.25, 385], [what + 0.1, -1.75, -11.1, 2.25, 385], [what + 0.95, -2.6, -7.1, 0.8, 435], [LE(0) + 1, -2.6, -6.95, 0.76, 440]]);
  const [x, y0, k] = see(c, H10), y = y0 + 0.13 * k, s = k * DS, sq = -wob(t, up, 0.26, 0.6) * 0.22 + 0.25 * bump(t, up - 0.14, up + 0.06);
  const [cx, cy, ck] = see(c, HOLES[8]), crab = popIn(t, empty + 0.15, 0.3) * (1 - pr(t, what - 0.05, what + 0.15));
  return (
    <g>
      <Paint />
      <Beach c={c} soft={1 - cl((c.h - 0.9) / 0.6)} />
      <Front0 t={t} c={c}>
        {crab > 0 && <Crab t={t} x={cx} y={cy + (1 - crab) * 30} s={ck * 0.0024} wave={bump(t, empty + 0.3, what)} up={1} />}
        <Hole c={c} p={H10} />
        {t < up ? <DogBum t={t} x={x} y={y} s={s} sq={0.25 * bump(t, up - 0.16, up + 0.02)} /> : (
          <DogSit t={t} x={x} y={y} s={s} sq={sq} up={70 * bump(t, up, up + 0.28)} tilt={kf(t, [[what, 0], [what + 0.3, 14], [what + 0.8, 14], [what + 0.95, -14]])} wag={t > what ? 0.2 : 1}
            head={{mood: t > what ? 'think' : 'proud', hold: t > clue && t < what ? 'card' : 'none', lx: t > what ? 0 : t > empty ? sn(t, 0.9) : 0, shut: t > clue && t < clue + 0.5 ? 1 : 0}} />
        )}
        {t < up && [0, 1, 2, 3].map((i) => <Spray key={i} t={t} a={0.05 + i * 0.34} b={0.3 + i * 0.34} x={x + (i % 2 ? 60 : -60) * s} y={y - 40} vx={(i % 2 ? 1 : -1) * 260} vy={-900} n={26} seed={i * 9} r={9} floor={y + 40} />)}
        <Dust t={t} a={up} x={x} y={y - 20} r={200} />
      </Front0>
      {/* a small puff of nothing out of every hole */}
      {HOLES.map((p, i) => { const [a, b, z] = see(c, p); return p[1] - c.y > 1 && <Dust key={i} t={t} a={empty + 0.05 + i * 0.06} x={a} y={b - z * 0.18} r={z * 0.3} n={6} d={0.6} seed={i} />; })}
      <Air t={t} />
    </g>
  );
};

/* 1  When Aunt Meera was ten, she hid a box here. Her clue says, "Five metres from the red post, and five metres from the blue post." */
const Sketch: React.FC<T & {a: number; hide: number; gone: number}> = ({t, a, hide, gone}) => {
  // a pencil girl of ten and her box, drawn on the back of the card
  const p = pr(t, a, a + 0.5, lin), d = pr(t, hide, gone, eio), sh = pr(t, gone + 0.15, gone + 0.35), col = '#54607c';
  return (
    <g>
      <Pencil d="M-440 170Q-200 156 0 172T440 164" p={p} />
      <g transform={`translate(${mix(-150, -96, d)} 0) rotate(${d * 6 - 9 * bump(t, gone, gone + 0.5)} 0 166)`}>
        <Pencil d="M0 -96A52 52 0 1 1 1 -96M-30 -176Q-104 -206 -92 -110M26 -166q8 4 4 10" p={p} fill="#fffaf0" />
        <Pencil d="M0 -94L-46 62H46ZM-20 62V164M20 62V164M-20 164H-38M20 164H40" p={p} fill="#e6d3f5" />
        <Pencil d={sh > 0.2 ? 'M-22 -54L-70 6M22 -54L58 -80L14 -108' : 'M-18 -50L70 -6M20 -50L78 6'} p={p} />
        <Pencil d={sh > 0.2 ? 'M-20 -156v2M20 -156q6 -6 12 0M2 -128v12' : 'M-20 -156v3M20 -156v3M-14 -128Q2 -112 18 -130'} p={p} />
      </g>
      <g transform={`translate(${mix(-26, 66, d)} ${mix(26, 208, d)}) rotate(${d * 10})`} opacity={1 - pr(t, gone - 0.12, gone)}>
        <Pencil d="M-48 -44H48V30H-48ZM-48 -44Q0 -84 48 -44M-8 -32h16v18h-16z" p={p} fill="#f3d9a4" />
      </g>
      {t > gone && <Pencil d="M4 166Q66 92 134 166" p={sh} fill="#f3dcab" />}
      <Dust t={t} a={gone - 0.05} x={66} y={140} r={90} />
      {sh > 0.3 && <g stroke={col} strokeWidth={6} strokeLinecap="round">{[-1, 0, 1].map((i) => <path key={i} d={`M${66 + i * 60} ${70 - Math.abs(i) * -14}v-26`} transform={`rotate(${i * 24} ${66 + i * 60} 70)`} />)}</g>}
    </g>
  );
};
const Ghostly: React.FC<{x: number; y: number; s: number; k: number}> = ({x, y, s, k}) => k >= 1 ? null : (
  // where Biscuit was a moment ago: his shape, in sand
  <g transform={`translate(${x} ${y}) scale(${s * (1 + k * 0.22)} ${s * (1 - k * 0.1)})`} opacity={1 - k * k}>
    {[[0, -30, 72], [0, -84, 56], [0, -170, 74], [-60, -150, 34], [-66, -120, 26], [62, -222, 30], [50, -196, 34], [74, -60, 24], [92, -86, 18], [-56, -8, 28], [56, -8, 28]].map(([a, b, r], i) => <circle key={i} cx={a * (1 + k * 0.5)} cy={b * (1 + k * 0.25)} r={r * (1 - k * 0.35)} fill="#f3d49a" stroke="#c99d58" strokeWidth={5} />)}
    {[[0, -30, 68], [0, -84, 52], [0, -170, 70], [-60, -150, 30], [-66, -120, 22], [62, -222, 26], [50, -196, 30], [74, -60, 20], [92, -86, 14], [-56, -8, 24], [56, -8, 24]].map(([a, b, r], i) => <circle key={i} cx={a * (1 + k * 0.5)} cy={b * (1 + k * 0.25)} r={r * (1 - k * 0.35)} fill="#f6dba6" />)}
    {[...Array(40)].map((_, i) => <circle key={i} cx={(rnd(i) - 0.5) * 190 * (1 + k)} cy={-rnd(i * 3) * 250 * (1 + k * 0.4)} r={4 + rnd(i * 7) * 5} fill={i % 2 ? '#d9ad68' : '#fff0c8'} />)}
  </g>
);
const S1: React.FC<T> = ({t}) => {
  const card = wd(1, 'she') - 0.15, gone = wd(1, 'here') - 0.05, flip = wd(1, 'Her') - 0.2, red = wd(1, 'Five') - 0.1, dog = wd(1, 'post') - 0.12, lid = wd(1, 'post') + 0.14, dash = lid + 0.3, blue = wd(1, 'five', 2) - 0.05, melt = wd(1, 'blue') - 0.1;
  const n = shot(t, card, dog, blue);
  if (n === 0) {
    const c = cam(t, [[L(1) - 0.4, 0.1, -0.1, 1.25, 400], [card, 0.12, 0.15, 1.2, 405]]), [ax, ay, ak] = see(c, CHAIR), [hx, hy] = auntAt('calm', ax, ay, ak, 770, 390);
    const [jx, jy, jk] = see(c, [-1.2, 3.1]), [sx, sy, sk] = see(c, [1.62, 3.4]), [dx, dy, dk] = see(c, [-0.52, 2.72]);
    return (
      <g>
        <Paint /><Beach c={c} soft={0.8} />
        <Kid t={t} id="juhithink" x={jx} y={jy} k={jk} mood="happy2" lx={0.9} lean={2} />
        <Kid t={t} id="sahilturn" x={sx} y={sy} k={sk} mood="happy2" lx={-0.8} seed={0.8} />
        <Aunt t={t} x={ax} y={ay} k={ak} book={0} cup="none" mood="happy2" lx={0.9} ly={-0.1} />
        <Postcard t={t} x={hx + 34} y={hy - 34} s={0.2} a={-6 + sn(t, 2.4) * 3} open={0.12 + 0.88 * pr(t, card - 0.55, card - 0.1, back)} tale={1} />
        <DogSit t={t} x={dx} y={dy} s={dk * DS} head={{mood: 'pant', turn: 0.35, lx: 0.9, ly: -0.9, up: 0.6}} />
        <Air t={t} />
      </g>
    );
  }
  if (n === 2) {
    const c = cam(t, [[dog, -0.5, 0.9, 0.8, 420], [blue, -0.5, 1, 0.8, 420]]), [x, y, k] = see(c, [-0.5, 2.72]), out = t > dash;
    const [ax, ay, ak] = see(c, [1.1, 4.3]);
    return (
      <g>
        <Paint /><Beach c={c} soft={1} />
        <Aunt t={t} x={ax} y={ay} k={ak} book={0} cup="none" lx={0.9} ly={-0.1} />
        <Postcard t={t} x={auntAt('calm', ax, ay, ak, 770, 390)[0] + 0.05 * ak} y={auntAt('calm', ax, ay, ak, 770, 390)[1] - 0.05 * ak} s={ak * 0.00047} a={-4} open={1} />
        {!out && <DogSit t={t} x={x} y={y} s={k * DS} sq={0.2 * bump(t, lid, lid + 0.16) + 0.32 * pr(t, dash - 0.14, dash)} tilt={-8 * pr(t, lid - 0.02, lid + 0.1)} head={{mood: t > lid ? 'bliss' : 'pant', lid: t < lid ? 0 : cl((t - lid) / 0.07) + 0.15 * wob(t, lid + 0.07, 0.14, 0.3), lx: 0.6, ly: -0.6}} />}
        {out && <Ghostly x={x} y={y} s={k * DS} k={pr(t, dash + 0.12, dash + 0.95, lin)} />}
        {out && <g stroke="#fffaf0" strokeWidth={12} strokeLinecap="round" opacity={1 - pr(t, dash, dash + 0.35)}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${x - 150 - i * 30} ${y - 60 - i * 95}H${x - 900}`} />)}</g>}
        <Dust t={t} a={dash} x={x} y={y - 20} r={260} n={12} />
        {t > lid && t < lid + 0.22 && [0, 1, 2].map((i) => <path key={i} d="M0 -34V-64" transform={`translate(${x + 190} ${y - 440}) rotate(${20 + i * 34})`} stroke="#fffdf5" strokeWidth={10} strokeLinecap="round" />)}
      </g>
    );
  }
  const turn = t < flip ? 1 : t < flip + 0.17 ? 1 - (t - flip) / 0.17 : pr(t, flip + 0.17, flip + 0.42, back), m = pr(t, melt, melt + 0.6, eio);
  const c = cam(t, [[card, 0, -10.6, 2, 565], [melt, 0, -10.6, 2, 565], [LE(1) + 0.5, 0, -10.1, 2, 565]]), [ax, ay, ak] = see(c, CHAIR);
  const drop = pr(t, card, card + 0.4, back);
  return (
    <g>
      <Paint /><Beach c={c} soft={1 - m} />
      {m > 0 && <g opacity={m}><Aunt t={t} x={ax} y={ay} k={ak} /><Holes c={c} /><Post c={c} p={RED} red /><Post c={c} p={BLUE} /><PostGull t={t} c={c} flap={bump(t, melt + 0.35, melt + 0.9)} /></g>}
      {m < 1 && (
        <g opacity={1 - cl(m * 1.6 - 0.5)} transform={`translate(960 ${560 + (1 - drop) * 900}) scale(${Math.max(0.01, turn) * (1 + m * 0.12)} ${1 + m * 0.12}) translate(-960 -560)`}>
          <Postcard t={t} x={960} y={556} s={1.36} a={(t < flip ? -2 : 1) + sn(t, 5) * 0.7} open={1} tale={t < flip + 0.17 ? 1 : 0} l={pr(t, red, red + 0.25) * (1 - 0.6 * pr(t, blue + 0.02, blue + 0.25))} r={pr(t, blue + 0.02, blue + 0.25)} />
          {t < flip + 0.17 && <g transform={`translate(960 556) rotate(${-2 + sn(t, 5) * 0.7}) scale(1.36)`}><Sketch t={t} a={card + 0.15} hide={wd(1, 'hid')} gone={gone} /></g>}
        </g>
      )}
      <Air t={t} />
    </g>
  );
};

/* 2  But Biscuit only heard the first half. He digs first. He thinks later. And the sand always lands on Aunt Meera. */
const Scrap: React.FC<{x: number; y: number; s: number; a: number; red?: boolean; sq?: number}> = ({x, y, s, a, red, sq = 0}) => s <= 0.02 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (1 - sq)} ${s * (1 + sq * 0.6)})`} strokeLinejoin="round">
    <path d="M-110 -128L108 -134L112 126L-108 132Z" fill="#fff3d6" stroke={INK} strokeWidth={8} /><path d="M-92 -112H92V112H-92Z" fill="none" stroke="#e3c58f" strokeWidth={4} />
    <path d="M-26 88V-46Q0 -56 26 -46V88Z" fill={red ? '#f2897c' : '#8fc0f0'} stroke={red ? '#b3362c' : '#225c9c'} strokeWidth={8} />{red && <circle cy={-66} r={26} fill="#f2897c" stroke="#b3362c" strokeWidth={8} />}
    <path d="M-80 94Q0 80 80 96" stroke="#54607c" strokeWidth={7} fill="none" strokeLinecap="round" />
  </g>
);
const S2: React.FC<T> = ({t}) => {
  const only = wd(2, 'only') - 0.1, inn = wd(2, 'the') + 0.02, lid = wd(2, 'first') + 0.02, hit = wd(2, 'half') + 0.02, dig = wd(2, 'He') - 0.05, think = wd(2, 'He', 2) - 0.12, sand = wd(2, 'And') - 0.12, land = wd(2, 'lands') + 0.02, close = wd(2, 'lands') - 0.3, page = wd(2, 'Meera') - 0.1;
  const n = shot(t, dig, think, sand, close);
  if (n === 0) {
    const c = cam(t, [[L(2) - 0.4, -3, -7.4, 0.8, 470], [dig, -2.9, -7.3, 0.8, 470]]), ear: P = [1262, 520];
    const p = pr(t, only, inn, ei), b = pr(t, inn, hit, ei), f = cl((t - hit) / 0.6), nod = 9 * bump(t, inn - 0.02, inn + 0.22) + 5 * wob(t, hit, 0.2, 0.5);
    return (
      <g>
        <Paint /><Beach c={c} soft={1} />
        <g transform={`translate(900 640) rotate(${-nod}) scale(${4.3 + 0.12 * pr(t, L(2), dig)} ${4.3 * (1 - 0.06 * bump(t, lid, lid + 0.14))})`}>
          <path d="M-40 40Q-86 130 -100 200H100Q88 130 40 40Z" fill="url(#dgF)" stroke={INK} strokeWidth={7} /><path d="M-60 86Q0 120 60 86" stroke={INK} strokeWidth={22} fill="none" /><path d="M-60 86Q0 120 60 86" stroke="#7b4fc0" strokeWidth={14} fill="none" />
          <DogHead t={t} mood={t > lid ? 'bliss' : t > only ? 'oh' : 'pant'} lx={t > only ? 0.9 : 0} ly={t > only ? -0.4 : 0} turn={t > only ? 0.18 : 0} lid={t < lid ? 0 : cl((t - lid) / 0.08) + 0.16 * wob(t, lid + 0.08, 0.16, 0.4)} />
        </g>
        {t < inn && <Scrap red x={mix(1960, ear[0], p)} y={mix(170, ear[1], p) - 130 * Math.sin(p * 3.14)} s={mix(1.3, 0.12, p * p)} a={p * 340} />}
        {t > inn - 0.15 && <Scrap x={f > 0 ? mix(1300, 1560, eo(f)) : mix(2050, 1370, b)} y={f > 0 ? 520 - 190 * f + 1150 * f * f : mix(130, 500, b)} s={1.05} a={f > 0 ? f * 200 : b * -30} sq={0.45 * bump(t, hit - 0.03, hit + 0.14)} />}
        {t > hit && t < hit + 0.25 && [0, 1, 2, 3].map((i) => <path key={i} d="M0 -40V-92" transform={`translate(1310 520) rotate(${10 + i * 38})`} stroke="#fffdf5" strokeWidth={13} strokeLinecap="round" />)}
      </g>
    );
  }
  if (n === 1) {
    // three holes in one breath: here, here, here
    const c = cam(t, [[dig, -5, -8.3, 1.35, 420], [think, -5.1, -8.1, 1.35, 420]]), at = [10, 9, 8], beat = [dig, dig + 0.48, dig + 0.94, think + 0.2], i = shot(t, beat[1], beat[2]), k0 = cl((t - beat[i]) / 0.16);
    const A = see(c, HOLES[at[i]]), B = see(c, HOLES[at[Math.max(0, i - 1)]]), hop = i > 0 && k0 < 1;
    return (
      <g>
        <Paint /><Beach c={c} /><Holes c={c} />
        <Post c={c} p={RED} red />
        {hop ? <DogRun t={t} x={mix(B[0], A[0], k0)} y={mix(B[1], A[1], k0) + 20 - 120 * Math.sin(k0 * 3.14)} s={A[2] * DS} dir={-1} ph={0.3} head={{mood: 'run', flap: 0.8}} /> : <DogBum t={t} x={A[0]} y={A[1] + A[2] * 0.12} s={A[2] * DS} sq={-0.2 * wob(t, beat[i] + 0.16, 0.2, 0.3)} />}
        {[0, 1, 2].map((j) => { const Q = see(c, HOLES[at[j]]); return <g key={j}><Spray t={t} a={beat[j] + (j ? 0.16 : 0)} b={beat[j + 1] - 0.06} x={Q[0]} y={Q[1] - 60} vx={360} vy={-1050} n={44} r={10} seed={j * 11} floor={Q[1] + 60} /></g>; })}
        <Air t={t} />
      </g>
    );
  }
  if (n === 2) {
    const c = cam(t, [[think, -6.75, -6.1, 0.82, 410], [sand, -6.75, -6, 0.82, 410]]), [x, y, k] = see(c, [-6.95, -4.35]), q = popIn(t, think + 0.3), [hx, hy, hk] = see(c, HOLES[8]);
    return (
      <g>
        <Paint /><Beach c={c} soft={1} /><Hole c={c} p={HOLES[8]} />
        <DogSit t={t} x={x - 210} y={y + 10} s={k * DS} tilt={-10} paw={pr(t, think + 0.1, think + 0.35, back)} wag={0.15} head={{mood: 'think', lx: 0.8, ly: -0.8, lid: 1}} />
        <Crab t={t} x={hx + 40} y={hy + 40 - 60 * popIn(t, think + 0.55)} s={hk * 0.0032} lx={-0.9} wave={bump(t, think + 0.8, sand)} />
        <g fill="#ffffff" stroke={INK} strokeWidth={7} transform={`translate(1310 330) scale(${q})`}>
          <circle cx={-330} cy={150} r={15} /><circle cx={-280} cy={110} r={25} />
          <path d="M-190 60Q-260 -10 -180 -60Q-170 -150 -70 -130Q0 -200 80 -140Q180 -150 190 -60Q260 0 180 60Q150 130 60 100Q0 150 -70 104Q-160 130 -190 60Z" />
          <g transform={`rotate(${-14 + sn(t, 1.2) * 10}) scale(1.25)`}><path d="M-62 -14Q-92 -46 -98 -12Q-120 6 -96 20Q-84 46 -60 14H60Q84 46 96 20Q120 6 98 -12Q92 -46 62 -14Z" fill="#fff6dd" strokeWidth={6} /></g>
        </g>
      </g>
    );
  }
  if (n === 3) {
    // over the whole beach, and always to the same hat
    const c = cam(t, [[sand, -1.75, -9.1, 1.7, 430], [close, -1.6, -8.9, 1.75, 430]]), [x, y, k] = see(c, H10), [ax, ay, ak] = see(c, CHAIR), p = (t - sand - 0.12) / 0.72, X0 = x + 30, Y0 = y - 150;
    return (
      <g>
        <Paint /><Beach c={c} /><Aunt t={t} x={ax} y={ay} k={ak} /><Holes c={c} /><Post c={c} p={RED} red /><Post c={c} p={BLUE} /><PostGull t={t} c={c} lx={0.3} ly={-0.9} />
        <DogBum t={t} x={x} y={y + k * 0.12} s={k * DS} sq={0.18 * bump(t, sand, sand + 0.2)} />
        {[...Array(70)].map((_, i) => { const q = p - (i / 70) * 0.3 - rnd(i) * 0.05; if (q < 0 || q > 1) return null; const z = mix(1, 0.32, q); return <circle key={i} cx={mix(X0, ax - 10, q) + (rnd(i * 3) - 0.5) * 70 * z} cy={mix(Y0, ay - ak * 1.45, q) - 470 * 4 * q * (1 - q) * 0.62 + (rnd(i * 5) - 0.5) * 60 * z} r={(13 + rnd(i * 7) * 11) * z} fill={['#f8dfa9', '#e9c384', '#d9ad68'][i % 3]} stroke="#a87b3e" strokeWidth={1.8} />; })}
        <Spray t={t} a={sand} b={close} x={x} y={y - 40} vx={-240} vy={-700} n={30} floor={y + 30} />
        <Air t={t} />
      </g>
    );
  }
  const c = cam(t, [[close, 0.15, 0.55, 1.05, 440], [LE(2) + 0.7, 0.15, 0.8, 1.02, 440]]), [ax, ay, ak] = see(c, CHAIR), [hx, hy] = auntAt('calm', ax, ay, ak, 340, 20), p = cl((t - close - 0.02) / (land - close));
  return (
    <g>
      <Paint /><Beach c={c} soft={0.85} />
      <Spray t={t} a={land} b={land + 0.1} x={hx} y={hy - 10} vx={0} vy={-330} spread={1.4} n={26} r={8} floor={ay + 20} life={1.1} />
      <Aunt t={t} x={ax} y={ay} k={ak} lx={0.2} ly={0.75} hat={popIn(t, land, 0.3) * 0.62} page={pr(t, page, page + 0.45, eio)} mood="calm" tip={-1.6 * wob(t, land, 0.24, 0.5)} />
      {t < land + 0.02 && [...Array(34)].map((_, i) => <circle key={i} cx={mix(-120, hx, p) + (rnd(i) - 0.5) * 130 - i * 4 * (1 - p)} cy={mix(-160, hy, p) - 60 * Math.sin(p * 3.14) + (rnd(i * 3) - 0.5) * 100} r={8 + rnd(i * 5) * 13} fill={['#f8dfa9', '#e9c384', '#d9ad68'][i % 3]} stroke="#a87b3e" strokeWidth={2.4} />)}
      <Dust t={t} a={land} x={hx} y={hy} r={170} n={10} />
      <Air t={t} />
    </g>
  );
};

/* ---- the map ---- */
type World = {t: number; red?: [number, number]; blue?: [number, number]; glowR?: number; glowB?: number; hop?: number; feet?: number; hat?: number; mid?: boolean; free?: boolean; holes?: (i: number) => number; anvi?: XY | null; sahil?: XY | null; gull?: number; chair?: XY; children?: any; box?: boolean};
const Plan: React.FC<World> = ({t, red, blue, glowR = 0, glowB = 0, hop = 0, feet = 0, hat = 0.6, mid, free, holes, anvi = [-5.3, 0.5], sahil = [1.9, 1.1], gull = 0, chair = CHAIR, children}) => (
  <g>
    {red && <MapTrail post={RED} a={red[0]} b={red[1]} col={REDC} glow={glowR} />}
    {blue && <MapTrail post={BLUE} a={blue[0]} b={blue[1]} col={BLUEC} glow={glowB} />}
    {HOLES.map((p, i) => <MapHole key={i} p={p} s={1 + (holes ? holes(i) : 0)} />)}
    {mid && <><MapHole p={MID} /><MapSlipper p={[0.42, 0.62]} a={30} /></>}
    {free && <><MapHole p={FREE} /><MapSlipper p={[0.72, -3.55]} a={-24} /></>}
    <MapHat t={t} hop={hop} feet={feet} sand={hat} p={chair} />
    {children}
    <MapPost red /><MapPost /><MapGull t={t} hop={gull} />
    {anvi && <MapKid t={t} who="anvi" p={anvi} a={-40} />}
    {sahil && <MapKid t={t} who="sahil" p={sahil} a={20} />}
  </g>
);
const MapSlipper: React.FC<{p: XY; a: number}> = ({p, a}) => { const [x, y] = M(p); return <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeWidth={3} strokeLinejoin="round"><path d="M-24 -9Q-6 -13 8 -10Q26 -12 26 0Q26 12 8 10Q-6 13 -24 9Q-32 0 -24 -9Z" fill="#fff0c8" /><path d="M2 -12Q28 -14 27 0Q28 14 2 12Q8 0 2 -12Z" fill="#6cc79a" /></g>; };

/* 3  Look from above. Twelve holes, all the same distance from the post. What shape are they starting to make? */
const S3: React.FC<T> = ({t}) => {
  const above = wd(3, 'above'), all = wd(3, 'all') - 0.05, shape = wd(3, 'What') + 0.25, stop = wd(3, 'make') + 0.1, [hx, hy] = M(H10);
  const v = mapView(t, [[L(3) - 0.4, hx, hy, 3.4], [wd(3, 'Look') + 0.1, hx, hy, 3.2], [above + 0.6, 880, 570, 1.04], [all, 850, 570, 1.08], [LE(3) + 0.7, 820, 570, 1.13]]);
  const step = (i: number) => all + i * 0.125, dots = pr(t, shape, stop, eio), last = mix(HOLE_A[0], HOLE_A[11], dots), g = t * 300;
  const [dx, dy] = t < above + 0.4 ? [hx + 4, hy + 34] : [M([-2.4, -1.6])[0] + Math.cos((g * Math.PI) / 180) * 26, M([-2.4, -1.6])[1] + Math.sin((g * Math.PI) / 180) * 26];
  return (
    <g>
      <Paint />
      <Map v={v} t={t}>
        <Plan t={t} anvi={[2.4, -1.3]} holes={(i) => 0.35 * bump(t, step(i) + 0.05, step(i) + 0.4) + 0.3 * bump(t, wd(3, 'Twelve') + i * 0.045, wd(3, 'Twelve') + 0.25 + i * 0.045)}>
          {HOLES.map((p, i) => { const k = pr(t, step(i), step(i) + 0.22, eo), [a, b] = M(RED), [x, y] = M(p), z = 1 - 27 / (ROPE * 80); return k > 0 && <g key={i} strokeLinecap="round"><path d={`M${a} ${b}L${mix(a, x, k * z)} ${mix(b, y, k * z)}`} stroke={INK} strokeWidth={8} opacity={0.85} /><path d={`M${a} ${b}L${mix(a, x, k * z)} ${mix(b, y, k * z)}`} stroke={t < step(i) + 0.4 ? '#fffbe0' : '#ffe08a'} strokeWidth={4.5} /></g>; })}
          {dots > 0 && <path d={arcPts(RED, HOLE_A[0], last).map((p, i) => (i ? 'L' : 'M') + M(p).join(' ')).join('')} fill="none" stroke="#fffdf5" strokeWidth={22} strokeLinecap="round" strokeDasharray="1 32" />}
          {dots > 0 && <path d={arcPts(RED, HOLE_A[0], last).map((p, i) => (i ? 'L' : 'M') + M(p).join(' ')).join('')} fill="none" stroke={REDC} strokeWidth={15} strokeLinecap="round" strokeDasharray="1 32" />}
          {HOLES.map((p, i) => dots > 0 && <MapHole key={i} p={p} />)}
          <MapDog t={t} x={dx} y={dy} a={t < above + 0.4 ? -90 : g + 90} run={t < above + 0.4 ? 0.4 : 1} />
        </Plan>
      </Map>
    </g>
  );
};

/* 4  Anvi loops a rope over the red post. Five metres, pulled tight. Run, Biscuit! Under the chair. "Feet up, Aunt Meera!" */
/** Aunt Meera lifts her feet while a dog goes under her: used for both circles */
const S4: React.FC<T> = ({t}) => {
  const lo = wd(4, 'loops') - 0.12, on_ = wd(4, 'over') + 0.25, wide = wd(4, 'Five') - 0.35, tag = wd(4, 'Five') - 0.05, tight = wd(4, 'tight') - 0.02, run = wd(4, 'Run') + 0.05, feet = wd(4, 'Feet') - 0.12, close = wd(4, 'chair') + 0.35;
  const n = shot(t, wide, run + 0.12, close), a = runR(t);
  if (n === 0) {
    const c = cam(t, [[L(4) - 0.4, -3.45, -2.75, 1, 480], [wide, -3.55, -2.5, 1, 480]]), [px, py, pk] = see(c, RED), [jx, jy, jk] = see(c, [-4.37, -0.05]), [dx, dy, dk] = see(c, [-2.6, -0.2]), [ax, ay, ak] = see(c, CHAIR);
    const z = kf(t, [[lo, 0.34], [lo + 0.3, 1.5], [on_ - 0.1, 1.4], [on_ + 0.2, 0.3]]), lx = px + kf(t, [[lo, -20], [lo + 0.3, -90], [on_ - 0.1, 0]]), ly = py - z * pk, mouth: P = [dx - 62 * dk * DS, dy - 118 * dk * DS], inside = t > on_ - 0.08;
    return (
      <g>
        <Paint /><Beach c={c} soft={0.55} /><Hole c={c} p={HOLES[0]} />
        <Aunt t={t} x={ax} y={ay} k={ak} hat={0.62} ly={0.7} page={pr(t, lo + 1.4, lo + 1.9)} />
        <Trail c={c} post={RED} a={-50} b={-49} col={REDC} />
        {inside && <Loop x={px} y={ly} s={pk * 0.15} w={11} half="back" />}
        <Post c={c} p={RED} red />
        {inside ? <Loop x={px} y={ly} s={pk * 0.15} w={11} half="front" /> : <Loop x={lx} y={ly} s={pk * 0.17} w={11} a={wob(t, lo, 0.3, 1) * 16} />}
        <RopeLine d={ropeD([lx + pk * 0.14, ly], mouth, 74 + 20 * sn(t, 1.3))} w={11} />
        <Kid t={t} id="juhirope" x={jx} y={jy} k={jk} mood="happy2" lx={0.7} ly={t > lo && t < on_ + 0.2 ? -0.7 : 0.4} dip={0.02 * bump(t, on_ + 0.15, on_ + 0.4)} />
        <Dust t={t} a={on_ + 0.18} x={px} y={py - pk * 0.28} r={70} />
        <DogRun t={t} x={dx} y={dy} s={dk * DS} dir={-1} ph={0} stand={1} head={{mood: 'pant', lx: 0.6, ly: t > lo && t < on_ + 0.1 ? -0.9 : 0}} />
        <Air t={t} />
      </g>
    );
  }
  if (n === 1) {
    const c = cam(t, [[wide, -2.05, -7.6, 1.6, 395], [run + 0.2, -2, -7.3, 1.55, 395]]), p = on(RED, -50), [px, py, pk] = see(c, RED), [dx, dy, dk] = see(c, p), [jx, jy, jk] = see(c, [-4.37, -0.05]), [ax, ay, ak] = see(c, CHAIR);
    const pull = pr(t, tight - 0.4, tight, ei), tw = wob(t, tight, 0.07, 0.5) * 13, A: P = [px + pk * 0.12, py - pk * 0.3], B = collar(c, p, 1), mid: P = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + (1 - pull) * 90 + tw];
    return (
      <g>
        <Paint /><Beach c={c} /><Aunt t={t} x={ax} y={ay} k={ak} hat={0.62} /><Holes c={c} />
        <Loop x={px} y={A[1]} s={pk * 0.15} w={6} half="back" /><Post c={c} p={RED} red /><Post c={c} p={BLUE} /><PostGull t={t} c={c} />
        <Kid t={t} id="juhirope" x={jx} y={jy} k={jk} mood="happy" lx={0.8} />
        <Loop x={px} y={A[1]} s={pk * 0.15} w={6} half="front" />
        <RopeLine d={ropeD(A, B, (1 - pull) * 90 + tw)} w={9} />
        <DogRun t={t} x={dx} y={dy} s={dk * DS} dir={1} ph={0} stand={1} a={-7 * pull + (t > run - 0.3 ? -8 * pr(t, run - 0.3, run) : 0)} dig={bump(t, tight - 0.5, tight + 0.2) * 0.6} head={{mood: pull > 0.3 && t < tight + 0.3 ? 'oh' : 'happy', lx: 0.8}} />
        <Point t={t} a={tag} x={mid[0]} y={mid[1]} dx={-110} dy={-230} s={84}>5 m</Point>
        <Air t={t} />
      </g>
    );
  }
  if (n === 2) {
    const p = on(RED, a), c = cam(t, [[run, -1.4, -7.1, 1.2, 430], [close, -0.2, -3.4, 1.05, 440]]), [px, py, pk] = see(c, RED), [ax, ay, ak] = see(c, CHAIR);
    return (
      <g>
        <Paint /><Beach c={c} soft={0.5} /><Aunt t={t} x={ax} y={ay} k={ak} hat={0.62} /><Holes c={c} />
        <Trail c={c} post={RED} a={-50} b={a - 4} col={REDC} />
        <Post c={c} p={RED} red /><Post c={c} p={BLUE} /><PostGull t={t} c={c} lx={0.9} oh={1} />
        <RopeLine d={ropeD([px + pk * 0.12, py - pk * 0.3], collar(c, p, a < 0 ? 1 : -1), 0)} w={9} />
        <Runner t={t} c={c} post={RED} a={a} />
        <g stroke="#fffdf5" strokeWidth={8} strokeLinecap="round" opacity={0.6}>{[...Array(9)].map((_, i) => { const y = 150 + i * 100 + rnd(i) * 40, x = 1920 - ((t * 2600 + rnd(i * 3) * 2400) % 2600); return <path key={i} d={`M${x} ${y}h${130 + rnd(i) * 160}`} />; })}</g>
      </g>
    );
  }
  return <FeetUp t={t} post={RED} from={-50} a={a} close={close} feet={feet} down={wd(4, 'Meera') + 0.35} />;
};
const FeetUp: React.FC<T & {post: XY; from: number; a: number; close: number; feet: number; down: number; tea?: {drop: number; splash: number; look: number}}> = ({t, post, from, a, close, feet, down, tea}) => {
  const left = post === BLUE, pass = (left ? wd(8, 'Feet') + 0.35 : wd(4, 'Feet') + 0.2);
  const c = jolt(cam(t, [[close, 0.12, 0.25, 1.15, 425], [feet, 0.2, 0.42, 1.12, 425], [down + 2.6, 0.25, tea ? 0.75 : 0.5, tea ? 1.02 : 1.1, 425]]), t, pass, 10);
  const [ax, ay, ak] = see(c, CHAIR), p = on(post, a), front = p[1] < CHAIR[1] - 0.15, hop = 120 * bump(t, pass - 0.12, pass + 0.34), up = t > feet && t < down;
  const post_ = see(c, [post[0], Math.max(post[1], c.y + 0.8)]);
  const RopeBit = () => <RopeLine d={ropeD([post_[0], post_[1] - 60], collar(c, p, left ? 1 : -1), 0)} w={11} />;
  const at = (x: number, y: number) => auntAt('feet', ax, ay, ak, x, y);
  // the tea: stays where it was, looks down, falls, slides along her shin and hangs on her toe
  let cup: React.ReactNode = null;
  if (tea && t > feet) {
    const {drop, splash, look} = tea, f = cl((t - drop) / (splash - drop)), [x0, y0] = at(836, 452), [x1, y1] = at(850, 700), [x2, y2] = at(1236, 742), s = pr(t, splash + 0.12, splash + 0.75, ei), sw = t > splash + 0.75 ? wob(t, splash + 0.75, 0.5, 1.6) * 24 : 0;
    const X = s > 0 ? mix(x1, x2, s) : x0 + (x1 - x0) * f, Y = s > 0 ? mix(y1, y2, s) : mix(y0, y1, f * f) - 26 * bump(t, feet, feet + 0.35) + (t < drop ? sn(t, 0.8) * 5 : 0);
    cup = (
      <g>
        <Cup t={t} x={X} y={Y} s={1.15 * ak / 875 * (f > 0 && f < 1 ? 1 : 1)} a={s > 0 ? mix(96, 172, s) + sw : f * 70} full={t < splash ? 1 : 0} face={pr(t, feet + 0.45, feet + 0.6)} ly={t > drop - 0.55 ? 1 : -0.2} worry={t > drop - 0.5 ? 1 : 0} />
        {t > splash && <Splash t={t} a={splash} x={x1} y={y1} />}
        {t > look && [0, 1].map((i) => { const q = ((t - look) * 0.9 + i * 0.5) % 1; return <path key={i} d="M0 -14C6 -4 9 2 9 7A9 9 0 0 1 -9 7C-9 2 -6 -4 0 -14Z" fill="#b8692e" stroke={INK} strokeWidth={3} transform={`translate(${at(1236, 0)[0] + 10} ${Y + 60 + q * q * 260})`} opacity={1 - q * q} />; })}
      </g>
    );
  }
  return (
    <g>
      <Paint /><Beach c={c} soft={0.8} />
      <Trail c={c} post={RED} a={-50} b={left ? 310 : Math.max(-49, Math.min(a, 310) - 2)} col={REDC} />
      {left && <Trail c={c} post={BLUE} a={from} b={a + 2} col={BLUEC} />}
      {!front && t < pass + 0.5 && <><RopeBit /><Runner t={t} c={c} post={post} a={a} cw={left} /></>}
      <Aunt t={t} x={ax} y={ay} k={ak} pose={up || tea && t > feet ? 'feet' : 'calm'} hop={hop} tip={hop * -0.03 + 1.5 * wob(t, pass + 0.34, 0.2, 0.4)} hat={0.62}
        cup={tea && t > feet ? 'none' : up ? 'arm' : 'hand'} mood={tea && t > tea.splash ? 'sour' : 'calm'} was="calm" since={tea ? tea.splash + 0.7 : 0} lx={tea && t > tea.look ? -0.35 : 0.2} ly={tea && t > tea.look ? 0 : tea && t > tea.splash ? 0.9 : 0.75} />
      {cup}
      {front && <><RopeBit /><Runner t={t} c={c} post={post} a={a} cw={left} /></>}
      <Dust t={t} a={pass + 0.3} x={ax} y={ay} r={240} n={12} />
      <Air t={t} />
    </g>
  );
};
const Splash: React.FC<T & {a: number; x: number; y: number}> = ({t, a, x, y}) => {
  const d = t - a;
  return d > 0.9 ? null : <g>{[...Array(26)].map((_, i) => { const g = -Math.PI * (0.08 + 0.84 * rnd(i)), v = 330 + rnd(i * 3) * 520; return <circle key={i} cx={x + Math.cos(g) * v * d} cy={y + Math.sin(g) * v * d + 1100 * d * d} r={(7 + rnd(i * 5) * 13) * (1 - d * 0.6)} fill={i % 3 ? '#c6783a' : '#e0a468'} stroke={INK} strokeWidth={3} />; })}</g>;
};

/* 5  A circle! The post is the centre. The rope is the radius. Every point on the circle is five metres from the post. But where is the box? */
const Plaque: React.FC<{t: number; a: number; x: number; y: number; s: number; children: string}> = ({t, a, x, y, s, children}) => {
  const w = widthOf(children, s) + s * 1.1, h = s * 1.55, k = popIn(t, a), r = wob(t, a, 0.7, 2.2) * 15 + sn(t, 3.4) * 0.8;
  return k <= 0 ? null : (
    <g transform={`translate(${x} ${y - h * 1.05}) rotate(${r}) scale(${k})`} strokeLinejoin="round">
      <path d={`M0 0L${-w * 0.34} ${h * 0.62}M0 0L${w * 0.34} ${h * 0.62}`} stroke={INK} strokeWidth={11} /><path d={`M0 0L${-w * 0.34} ${h * 0.62}M0 0L${w * 0.34} ${h * 0.62}`} stroke="#e6c48d" strokeWidth={5} />
      <rect x={-w / 2} y={h * 0.55 + 9} width={w} height={h} rx={s * 0.22} fill="#2b1a10" opacity={0.2} /><rect x={-w / 2} y={h * 0.55} width={w} height={h} rx={s * 0.22} fill="url(#wood)" stroke={INK} strokeWidth={6} />
      <path d={`M${-w / 2 + 16} ${h * 0.55 + 11}H${w / 2 - 16}`} stroke="#f4c98f" strokeWidth={5} opacity={0.8} strokeLinecap="round" />
      <circle r={9} fill="#dbe4ee" stroke={INK} strokeWidth={5} />
      <Txt x={0} y={h * 1.05 + s * 0.35 + 4} s={s} c="#5c3315">{children}</Txt><Txt x={0} y={h * 1.05 + s * 0.35} s={s} c={CREAM}>{children}</Txt>
    </g>
  );
};
const Cloth: React.FC<{t: number; a: number; x: number; y: number; s: number; children: string}> = ({t, a, x, y, s, children}) => {
  const w = widthOf(children, s) + s * 1.1, h = s * 1.65, k = popIn(t, a), f = (q: number) => sn(t, 1.7, q) * 7;
  return k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(1 ${k})`} strokeLinejoin="round">
      <path d={`M${-w / 2} 6H${w / 2}L${w / 2 + f(0.2)} ${h}Q${w * 0.25} ${h + 12 + f(0.4)} 0 ${h + f(0.6)}T${-w / 2 + f(0)} ${h}Z`} transform="translate(6 12)" fill="#2b1a10" opacity={0.18} />
      <path d={`M${-w / 2} 0H${w / 2}L${w / 2 + f(0.2)} ${h}Q${w * 0.25} ${h + 12 + f(0.4)} 0 ${h + f(0.6)}T${-w / 2 + f(0)} ${h}Z`} fill="#8a55c4" stroke={INK} strokeWidth={6} />
      <path d={`M${-w / 2 + 12} 14H${w / 2 - 12}`} stroke="#fff" strokeWidth={5} opacity={0.4} />
      {[-0.4, 0.4].map((q) => <g key={q} transform={`translate(${w * q} 0)`}><rect x={-9} y={-24} width={18} height={44} rx={5} fill="#ffd042" stroke={INK} strokeWidth={5} /><path d="M-9 -4H9" stroke={INK} strokeWidth={4} /></g>)}
      <Txt x={0} y={h * 0.55 + s * 0.35} s={s} c={CREAM}>{children}</Txt>
    </g>
  );
};
const S5: React.FC<T> = ({t}) => {
  const shut = wd(5, 'circle') + 0.5, post = wd(5, 'The') - 0.1, cen = wd(5, 'centre') - 0.15, rope = wd(5, 'rope') - 0.3, rad = wd(5, 'radius') - 0.15, every = wd(5, 'Every') + 0.02, sweep = wd(5, 'Every') + 0.16, swept = wd(5, 'post', 2) + 0.05, where = wd(5, 'But') - 0.1;
  const n = shot(t, post, rope, every);
  if (n === 0) {
    const a = runR(t), v = mapView(t, [[L(5) - 0.4, 700, 575, 1.2], [post + 0.2, 690, 580, 1.12]]), [x, y] = M(on(RED, a)), [px, py] = M(RED), done = t > shut, hop = bump(t, L(5) - 0.35, L(5));
    return (
      <g>
        <Paint />
        <Map v={v} t={t}>
          <Plan t={t} anvi={[1.9, -1.1]} red={[-50, Math.min(310, a)]} glowR={bump(t, shut - 0.05, shut + 0.7)} hop={hop} feet={hop} hat={0.6}>
            <MapRope a={[px, py]} b={[x, y]} />
            <MapDog t={t} x={x} y={y} a={-a - 90} run={done ? 0 : 1} />
          </Plan>
          {done && <Sparks t={t} n={14} x={240} y={190} w={800} h={790} c="#fffdf0" r={26} />}
        </Map>
      </g>
    );
  }
  if (n === 1) {
    const c = cam(t, [[post - 0.1, -3.85, -2.35, 0.95, 380], [rope + 0.3, -3.8, -2.05, 0.95, 380]]), [px, py, pk] = see(c, RED), [dx, dy, dk] = see(c, [-2.72, -0.1]), [ax, ay, ak] = see(c, CHAIR), z = t * 5;
    return (
      <g>
        <Paint /><Beach c={c} soft={0.85} /><Trail c={c} post={RED} a={-50} b={310} col={REDC} />
        <Loop x={px} y={py - pk * 0.2} s={pk * 0.15} w={11} half="back" /><Post c={c} p={RED} red /><Loop x={px} y={py - pk * 0.2} s={pk * 0.15} w={11} half="front" />
        <Crab t={t} x={px - 330} y={py + 20} s={1.7} lx={0.8} wave={bump(t, cen + 0.2, cen + 1)} />
        <RopeLine d={ropeD([px + pk * 0.14, py - pk * 0.2], [dx - 30, dy - 118 * dk * DS], 70)} w={11} />
        {/* a dog who has just run round in a circle */}
        <DogSit t={t} x={dx + Math.cos(z) * 8} y={dy} s={dk * DS} a={Math.sin(z) * 5} tilt={Math.cos(z) * 14} wag={0.3} head={{mood: 'pant', lx: Math.cos(z * 2), ly: Math.sin(z * 2), turn: Math.cos(z) * 0.3}} />
        {[0, 1, 2].map((i) => <Spark key={i} x={dx + Math.cos(z + i * 2.1) * 130} y={dy - 700 * dk * DS * 0.42 + Math.sin(z + i * 2.1) * 26 - 30} r={20} c="#ffd042" />)}
        <Plaque t={t} a={cen} x={px} y={py - pk * 0.62} s={96}>centre</Plaque>
        <Air t={t} />
      </g>
    );
  }
  if (n === 2) {
    const c = cam(t, [[rope, -1.6, -5.1, 1.5, 400], [every + 0.2, -1.5, -4.9, 1.45, 400]]), p: XY = [1, 0], [px, py, pk] = see(c, RED), [dx, dy, dk] = see(c, p), [jx, jy, jk] = see(c, [-5.05, 0.35]), [ax, ay, ak] = see(c, CHAIR);
    const A: P = [px + pk * 0.14, py - pk * 0.3], B = collar(c, p, 1), draw = pr(t, rope + 0.1, rad - 0.3), mx = mix(A[0], B[0], 0.5), my = mix(A[1], B[1], 0.5);
    return (
      <g>
        <Paint /><Beach c={c} soft={0.2} /><Holes c={c} /><Trail c={c} post={RED} a={-50} b={310} col={REDC} />
        <Aunt t={t} x={ax} y={ay} k={ak} hat={0.62} />
        <Loop x={px} y={A[1]} s={pk * 0.15} w={8} half="back" />
        <Kid t={t} id="juhipoint" x={jx} y={jy} k={jk} mood="happy2" lx={0.9} ly={0.3} />
        <Post c={c} p={RED} red /><Loop x={px} y={A[1]} s={pk * 0.15} w={8} half="front" />
        <RopeLine d={ropeD(A, B, 0)} w={11} />
        {draw > 0 && draw < 1 && <Glo x={mix(A[0], B[0], draw)} y={mix(A[1], B[1], draw)} r={95} />}
        <DogRun t={t} x={dx} y={dy} s={dk * DS} dir={1} ph={0} stand={1} a={-6} head={{mood: 'happy', lx: -0.4}} />
        <Cloth t={t} a={rad - 0.25} x={mx} y={my + 4} s={96}>radius</Cloth>
        <Air t={t} />
      </g>
    );
  }
  const a = kf(t, [[sweep, -20], [swept, 340]], eio), box = t > where, v = mapView(t, [[every, 730, 580, 1.12], [where, 730, 580, 1.12], [LE(5) + 0.7, 750, 580, 1.16]]), [x, y] = M(on(RED, a)), [px, py] = M(RED), m = mapAt(v, on(RED, a, 2.1)), ga = kf(t, [[where, 330], [where + 0.45, 250], [where + 0.85, 160], [LE(5) + 0.1, 90], [LE(5) + 0.5, 75]], eio), [bx, by] = M(on(RED, ga)), hop = Math.abs(Math.sin((t - where) * 9)) * 20;
  const nr = on(RED, a);
  return (
    <g>
      <Paint />
      <Map v={v} t={t}>
        <Plan t={t} anvi={[1.9, -1.1]} red={[-50, 310]} glowR={0.5 * bump(t, where, LE(5) + 0.6)} holes={(i) => 0.4 * cl(1 - Math.hypot(HOLES[i][0] - nr[0], HOLES[i][1] - nr[1]) / 1.1) * (t < swept + 0.1 ? 1 : 0)} hop={0.6 * bump(a, 28, 46)} feet={bump(a, 26, 48)}>
          {!box && <><MapRope a={[px, py]} b={[x, y]} w={8} /><MapDog t={t} x={x} y={y} a={-a - 90} run={t > sweep && t < swept ? 1 : 0} /></>}
          {box && <MapDog t={t} x={M([-3.3, -1.1])[0]} y={M([-3.3, -1.1])[1]} a={(Math.atan2(by - M([-3.3, -1.1])[1], bx - M([-3.3, -1.1])[0]) * 180) / Math.PI} />}
          {/* the box nobody can see: it could be anywhere on the line */}
          {box && <Box x={bx} y={by + 26 - hop} s={0.44 * popIn(t, where, 0.3)} o={0.86} ghost />}
        </Plan>
      </Map>
      {!box && <Point t={t} a={every + 0.1} b={where} x={m[0]} y={m[1]} dx={-0.1 - 165 * Math.sin(a * DEG)} dy={-150 * Math.cos(a * DEG)} s={74}>5 m</Point>}
    </g>
  );
};

/* 6  "Same distance from both posts?" says Sahil. "Easy. The middle!" Whoosh! Flump. One old slipper. One very sandy aunt. */
const S6: React.FC<T> = ({t}) => {
  const near = wd(6, 'says') + 0.1, easy = wd(6, 'Easy') - 0.1, midd = wd(6, 'middle'), leap = midd + 0.12, drill = leap + 0.26, who = wd(6, 'Whoosh') - 0.05, clear = wd(6, 'Flump') - 0.3, fl = wd(6, 'Flump') + 0.02, aunt = wd(6, 'One', 2) - 0.12;
  const n = shot(t, near, clear, aunt), lens = Math.min(pr(t, who, who + 0.32, ei), 1 - pr(t, clear - 0.02, clear + 0.22, ei));
  if (n === 0) {
    const c = cam(t, [[L(6) - 0.4, 0.05, -6.5, 1.35, 420], [near, 0, -6.1, 1.3, 420]]), [sx, sy, sk] = see(c, [-1.15, 0.2]), [ax, ay, ak] = see(c, CHAIR), look = sn(t - L(6), 1.5), [dx, dy, dk] = see(c, [1.5, -1.6]);
    return (
      <g>
        <Paint /><Beach c={c} soft={0.1} /><Aunt t={t} x={ax} y={ay} k={ak} hat={0.62} />
        <Trail c={c} post={RED} a={-50} b={310} col={REDC} /><Holes c={c} />
        <Post c={c} p={RED} red /><Post c={c} p={BLUE} /><PostGull t={t} c={c} lx={0.8} dir={-1} />
        <Kid t={t} id="sahilsure" x={sx} y={sy} k={sk} mood="sly" lx={cl(look * 2, -1, 1)} lean={look * 3} seed={0.8} />
        <DogRun t={t} x={dx} y={dy} s={dk * DS} dir={-1} ph={0} stand={1} head={{mood: 'pant', lx: 0.5}} />
        <Air t={t} />
      </g>
    );
  }
  if (n === 1) {
    const c = jolt(cam(t, [[near, 0.6, -2.85, 1.1, 430], [easy, 0.55, -2.6, 1.08, 430], [clear, 0.5, -2.5, 1.06, 430]]), t, drill, 22, 0.6), [sx, sy, sk] = see(c, [-0.6, 0.72]), [ax, ay, ak] = see(c, CHAIR), [hx, hy, hk] = see(c, MID), W = see(c, [1.6, 0.6]), p = cl((t - leap) / 0.26);
    return (
      <g>
        <Paint /><Beach c={c} soft={0.5} /><Aunt t={t} x={ax} y={ay} k={ak} hat={0.62} lx={0.2} ly={0.7} />
        <Kid t={t} id="sahilsure" x={sx} y={sy} k={sk} mood={t > easy ? 'happy' : 'sly'} was="sly" since={easy} lx={t > leap ? 0.5 : 0} ly={t > midd - 0.3 ? 0.8 : 0} seed={0.8} dip={0.04 * bump(t, easy, easy + 0.3) + 0.05 * bump(t, midd - 0.12, midd + 0.2)} hop={24 * bump(t, easy + 0.1, easy + 0.35)} />
        {/* presented like a magician */}
        {t > easy + 0.2 && t < drill && <g><ellipse cx={hx} cy={hy} rx={150} ry={48} fill="#fffbe0" opacity={0.75 * pr(t, easy + 0.2, easy + 0.5)} /><Sparks t={t} n={11} x={hx - 170} y={hy - 190} w={340} h={200} c="#ffffff" r={24} /></g>}
        {t > drill && <Hole c={c} p={MID} k={pr(t, drill, drill + 0.2)} />}
        {t < leap && <DogRun t={t} x={W[0]} y={W[1]} s={W[2] * DS} dir={-1} ph={0} stand={1} a={14 * pr(t, leap - 0.3, leap)} head={{mood: t > easy ? 'love' : 'pant', lx: 0.6, ly: 0.3}} />}
        {t >= leap && t < drill && <DogRun t={t} x={mix(W[0], hx, p)} y={mix(W[1], hy, p) - 260 * Math.sin(p * 3.14)} s={W[2] * DS} dir={-1} ph={0.25} a={-46 * p} head={{mood: 'run', flap: 1}} />}
        {t >= drill && <g transform={`rotate(${sn(t, 0.16) * 5} ${hx} ${hy})`}><DogBum t={t} x={hx} y={hy + 26} s={hk * DS} dig={2.4} /></g>}
        {t >= drill && [0, 1, 2, 3].map((i) => <Spray key={i} t={t} a={drill + i * 0.03} b={drill + 1.4} x={hx} y={hy - 40} vx={(i - 1.5) * 380} vy={-1500} g={1900} n={60} r={16} seed={i * 7} spread={0.3} life={1.3} />)}
        <LensSand k={lens} />
      </g>
    );
  }
  if (n === 2) {
    const c = jolt(cam(t, [[clear, 0.05, -1.75, 0.98, 410], [aunt + 0.2, 0.03, -1.6, 0.98, 410]]), t, fl, 14), [sx, sy, sk] = see(c, [-0.6, 0.72]), [dx, dy, dk] = see(c, [0.8, 0.9]), top = sy - 1.29 * sk, f = cl((t - clear - 0.02) / (fl - clear - 0.02)), sl = t < fl ? mix(-140, top + 6, f * f) : top + 6 - 34 * bump(t, fl, fl + 0.2), sq = 0.06 * bump(t, fl, fl + 0.18);
    return (
      <g>
        <Paint /><Beach c={c} soft={1} />
        <Spray t={t} a={clear - 0.3} b={fl + 0.5} x={960} y={-60} vx={0} vy={60} g={900} spread={9} n={50} r={9} life={1.6} />
        <Dust t={t} a={fl} x={sx} y={top - 10} r={190} n={12} />
        <Kid t={t} id="sahiloops" x={sx} y={sy} k={sk} mood={t > fl ? 'worry' : 'shock'} was="shock" since={fl + 0.35} lx={0} ly={t < fl + 0.3 ? -0.9 : -0.2} dip={sq} seed={0.8} />
        <Slipper x={sx + 0.012 * sk} y={sl + sq * 700} s={sk * 0.0025} a={t < fl ? f * 330 : 330 + 30 + wob(t, fl, 0.24, 0.6) * 12} />
        <DogSit t={t} x={dx} y={dy + (1 - popIn(t, fl + 0.12)) * 500} s={dk * DS} tilt={8} head={{mood: t > fl + 0.6 ? 'sheepish' : 'oh', turn: -0.3, lx: -0.8, ly: -0.6, sand: 1}} />
        <LensSand k={lens} />
      </g>
    );
  }
  const c = cam(t, [[aunt, 0.2, 0.05, 1.18, 440], [LE(6) + 0.6, 0.2, 0.55, 1.05, 440]]), [ax, ay, ak] = see(c, CHAIR), deep = wd(6, 'sandy') - 0.05;
  return (
    <g>
      <Paint /><Beach c={c} soft={0.85} />
      <Spray t={t} a={aunt - 0.2} b={aunt + 0.7} x={auntAt('shock', ax, ay, ak, 640, -20)[0]} y={auntAt('shock', ax, ay, ak, 0, 0)[1] - 200} vx={0} vy={30} g={900} spread={3} n={36} r={7} floor={ay} />
      <Aunt t={t} x={ax} y={ay} k={ak} pose="shock" lap={1} hat={1} book={0} mood="sour" was="shock" since={aunt + 0.4} lx={t > deep ? -0.45 : 0.4} />
      <Crab t={t} x={auntAt('shock', ax, ay, ak, 640, 0)[0]} y={auntAt('shock', ax, ay, ak, 0, 790 - 50 * popIn(t, deep))[1]} s={(1.6 * ak) / 700 * popIn(t, deep, 0.25)} wave={bump(t, deep + 0.15, deep + 1)} up={1} />
      <Air t={t} />
    </g>
  );
};

/* 7  But the posts are eight metres apart. So the middle is four metres from each. The same distance, yes. But not five. */
const Tape: React.FC<{t: number; a: number; fold: number; four: number}> = ({t, a, fold, four}) => {
  const [x0, y] = M(RED), [x1] = M(BLUE), p = pr(t, a, a + 0.75, eio), X = mix(x0, x1, p), xm = (x0 + x1) / 2, h = 54, f = t > fold ? Math.max(0, wob(t, fold, 0.5, 0.9)) * 26 + 10 * pr(t, fold, fold + 0.1) : 0;
  if (p <= 0) return null;
  const half = (A: number, B: number, c: string) => <path d={`M${A} ${y - h / 2}L${B} ${y - h / 2 - (B === xm ? f : 0)}V${y + h / 2 - (B === xm ? f : 0)}L${A} ${y + h / 2}Z`} fill={c} stroke={INK} strokeWidth={4} strokeLinejoin="round" />;
  return (
    <g>
      <path d={`M${x0} ${y - h / 2 + 8}H${X}V${y + h / 2 + 8}H${x0}Z`} fill="#6d5b8f" opacity={0.2} />
      {t < fold ? <rect x={x0} y={y - h / 2} width={X - x0} height={h} fill="#ffd964" stroke={INK} strokeWidth={4} /> : <>{half(x0, xm, '#ffe08a')}{half(x1, xm, '#ffd042')}<path d={`M${xm} ${y - h / 2 - f}V${y + h / 2 - f}`} stroke={INK} strokeWidth={5} /></>}
      {[...Array(8 * 4 + 1)].map((_, i) => { const x = x0 + i * 20; return x > X - 4 || i === 0 || i === 32 ? null : <path key={i} d={`M${x} ${y - h / 2 + 2 - (f * (1 - Math.abs(x - xm) / 320))}v${i % 4 ? 7 : 13}`} stroke={INK} strokeWidth={i % 4 ? 2 : 3.4} />; })}
      {p < 1 && <g transform={`translate(${X} ${y}) rotate(${p * 900})`} stroke={INK} strokeWidth={4}><circle r={36} fill="#ffd964" /><circle r={24} fill="none" stroke="#c99a2e" /><circle r={12} fill="#fffaf0" /></g>}
      {t > a + 0.55 && t < fold && <g transform={`translate(${xm} ${y + 6}) scale(${popIn(t, a + 0.55)})`}><Txt x={0} y={15} s={46} c={INK}>8 m</Txt></g>}
      {[xm - 160, xm + 160].map((x, i) => t > four + i * 0.3 && <g key={i} transform={`translate(${x} ${y + 6 - f / 2}) scale(${popIn(t, four + i * 0.3)})`}><Txt x={0} y={15} s={46} c={INK}>4 m</Txt></g>)}
    </g>
  );
};
const S7: React.FC<T> = ({t}) => {
  const roll = wd(7, 'are') - 0.05, fold = wd(7, 'middle') - 0.05, four = wd(7, 'four') - 0.1, oops = wd(7, 'same') - 0.3, nod = wd(7, 'yes') - 0.1, not = wd(7, 'But', 2) - 0.12, lay = not + 0.05;
  if (shot(t, oops, not) === 1) {
    const c = cam(t, [[oops, 0.65, -2.6, 1.1, 420], [not, 0.65, -2.4, 1.08, 420]]), [sx, sy, sk] = see(c, [-0.6, 0.72]), [dx, dy, dk] = see(c, [1.45, 0.5]), [ax, ay, ak] = see(c, CHAIR), top = sy - 1.29 * sk, d = 0.035 * bump(t, nod, nod + 0.22) + 0.035 * bump(t, nod + 0.24, nod + 0.46);
    return (
      <g>
        <Paint /><Beach c={c} soft={0.8} /><Aunt t={t} x={ax} y={ay} k={ak} hat={1} />
        <Kid t={t} id="sahiloops" x={sx} y={sy} k={sk} mood={t > nod ? 'happy2' : 'worry'} was="worry" since={nod - 0.1} lx={0} dip={d} seed={0.8} lean={sn(t, 2.6)} />
        <Slipper x={sx + 0.012 * sk} y={top + 6 + d * 1.29 * sk} s={sk * 0.0025} />
        <DogSit t={t} x={dx} y={dy} s={dk * DS} tilt={-6 + 12 * bump(t, nod, nod + 0.5)} head={{mood: 'happy', turn: -0.35, lx: -0.8, ly: -0.5, lid: 1}} />
        <Air t={t} />
      </g>
    );
  }
  const v = mapView(t, [[L(7) - 0.4, 960, 560, 1.12], [roll, 960, 575, 1.5], [oops, 960, 580, 1.62], [not, 960, 590, 1.62], [LE(7) + 0.7, 960, 595, 1.68]]);
  const [x0, y0] = M(RED), k = pr(t, lay, lay + 0.4, eo), xe = x0 + 5 * 80 * k, Y = y0 + 62, [mx] = M(MID), tip = [960 + (x0 + 400 - v.x) * v.z, 540 + (Y - v.y) * v.z];
  return (
    <g>
      <Paint />
      <Map v={v} t={t}>
        <Plan t={t} red={[-50, 310]} hat={1} sahil={[-0.95, 0.95]} anvi={[-5.3, 0.6]} mid>
          <Tape t={t} a={roll} fold={fold} four={four} />
          {t > lay && (
            <g>
              <path d={`M${x0} ${y0}V${Y}`} stroke={INK} strokeWidth={4} strokeDasharray="5 6" />
              <path d={`M${mx} ${y0 + 32}V${Y + 30}`} stroke={INK} strokeWidth={5} strokeDasharray="8 7" />
              {k > 0.85 && <path d={`M${mx} ${Y}H${xe}`} stroke="#ff8f7a" strokeWidth={30} opacity={0.75} strokeLinecap="round" />}
              <RopeLine d={`M${x0} ${Y}H${xe}`} w={10} />
            </g>
          )}
          <MapDog t={t} x={M([2.9, 1.7])[0]} y={M([2.9, 1.7])[1]} a={kf(t, [[roll, 160], [roll + 0.75, 70], [fold, 140]])} />
        </Plan>
      </Map>
      <Point t={t} a={lay + 0.12} x={tip[0]} y={tip[1]} dx={120} dy={170} s={76}>5 m</Point>
    </g>
  );
};

/* 8  So the rope goes over the blue post. Same rope, same radius. "Feet up, Aunt Meera!" Splash. That was her tea. */
const S8: React.FC<T> = ({t}) => {
  const go = wd(8, 'goes') - 0.15, on_ = wd(8, 'blue') - 0.05, wide = wd(8, 'Same') - 0.3, tag = wd(8, 'rope', 2) - 0.05, tight = wd(8, 'same', 2) - 0.05, run = wd(8, 'radius') + 0.3, close = wd(8, 'Feet') - 0.4, feet = wd(8, 'Feet') - 0.02, splash = wd(8, 'Splash'), look = wd(8, 'That') - 0.1;
  const n = shot(t, wide, run + 0.1, close), a = runB(t);
  if (n === 0) {
    const c = cam(t, [[L(8) - 0.4, 3.85, -3, 1.05, 470], [wide, 3.8, -2.75, 1.05, 470]]), [px, py, pk] = see(c, BLUE), [jx, jy, jk] = see(c, [3.63, -0.05]), p = pr(t, go, on_, lin), q = cl((t - on_) / 0.2), lx = mix(px - 1050, px, p), z = p < 1 ? mix(0.7, 1.35, p) + 0.5 * Math.sin(p * 3.14) : mix(1.35, 0.3, q * q), ly = py - z * pk, up = bump(t, on_ - 0.38, on_ + 0.6), [ax, ay, ak] = see(c, CHAIR), [dx, dy, dk] = see(c, [5.15, 0.1]);
    return (
      <g>
        <Paint /><Beach c={c} soft={0.55} /><Aunt t={t} x={ax} y={ay} k={ak} hat={0.62} />
        {p >= 1 && <Loop x={px} y={ly} s={pk * 0.15} w={11} half="back" />}
        <Post c={c} p={BLUE} />
        <PostGull t={t} c={c} up={up * 1.7} flap={up} oh={t > go && t < on_ + 0.7 ? 1 : 0} lx={t < on_ ? 0.9 : 0.2} ly={t < on_ ? -0.5 : 0.9} dir={-1} sq={0.25 * bump(t, on_ + 0.58, on_ + 0.8)} />
        <Kid t={t} id="juhirope" x={jx} y={jy} k={jk} mood="happy2" lx={0.6} ly={-0.7} />
        {p >= 1 ? <Loop x={px} y={ly} s={pk * 0.15} w={11} half="front" /> : t > go - 0.1 && <Loop x={lx} y={ly} s={pk * 0.19} w={11} a={-p * 380} />}
        <RopeLine d={p < 1 ? `M${lx} ${ly + 20}Q${lx - 300} ${ly + 320} -80 ${py - 60}` : ropeD([px + pk * 0.14, ly], collar(c, [5.15, 0.1], -1), 70)} w={11} o={t > go - 0.1 ? 1 : 0} />
        <DogRun t={t} x={dx} y={dy} s={dk * DS} dir={-1} ph={0} stand={1} head={{mood: 'pant', lx: 0.6, ly: -0.7}} />
        <Air t={t} />
      </g>
    );
  }
  if (n === 1 || n === 2) {
    const c = n === 1 ? cam(t, [[wide, 2.05, -7.6, 1.6, 395], [run + 0.2, 2, -7.3, 1.55, 395]]) : cam(t, [[run, 1.4, -7.1, 1.2, 430], [close, 0.4, -4, 1.05, 440]]), p = on(BLUE, n === 1 ? 230 : a), [px, py, pk] = see(c, BLUE), [dx, dy, dk] = see(c, p), [jx, jy, jk] = see(c, [3.63, -0.05]), [ax, ay, ak] = see(c, CHAIR);
    const pull = pr(t, tight - 0.45, tight - 0.1, ei), tw = wob(t, tight - 0.1, 0.07, 0.5) * 13, A: P = [px - pk * 0.12, py - pk * 0.3], B = collar(c, p, -1), sag = n === 1 ? (1 - pull) * 90 + tw : 0, m: P = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + sag];
    return (
      <g>
        <Paint /><Beach c={c} soft={n === 2 ? 0.5 : 0} /><Aunt t={t} x={ax} y={ay} k={ak} hat={0.62} /><Trail c={c} post={RED} a={-50} b={310} col={REDC} />{n === 2 && <Trail c={c} post={BLUE} a={230} b={a + 4} col={BLUEC} />}<Holes c={c} /><Hole c={c} p={MID} />
        <Loop x={px} y={A[1]} s={pk * 0.15} w={6} half="back" /><Post c={c} p={RED} red /><Post c={c} p={BLUE} /><PostGull t={t} c={c} lx={0.7} ly={0.5} />
        {n === 1 && <Kid t={t} id="juhirope" x={jx} y={jy} k={jk} mood="happy" lx={0.3} />}
        <Loop x={px} y={A[1]} s={pk * 0.15} w={6} half="front" />
        <RopeLine d={ropeD(A, B, sag)} w={9} />
        {n === 1 ? <DogRun t={t} x={dx} y={dy} s={dk * DS} dir={-1} ph={0} stand={1} a={-7 * pull} dig={bump(t, tight - 0.5, tight + 0.1) * 0.6} head={{mood: 'happy', lx: 0.6}} /> : <Runner t={t} c={c} post={BLUE} a={a} cw />}
        {n === 1 && <Point t={t} a={tag} x={m[0]} y={m[1]} dx={110} dy={-230} s={84}>5 m</Point>}
        {n === 2 && <g stroke="#fffdf5" strokeWidth={8} strokeLinecap="round" opacity={0.6}>{[...Array(9)].map((_, i) => { const y = 150 + i * 100 + rnd(i) * 40, x = ((t * 2600 + rnd(i * 3) * 2400) % 2600) - 300; return <path key={i} d={`M${x} ${y}h${130 + rnd(i) * 160}`} />; })}</g>}
        <Air t={t} />
      </g>
    );
  }
  return <FeetUp t={t} post={BLUE} from={230} a={a} close={close} feet={feet} down={splash + 9} tea={{drop: splash - 0.3, splash, look}} />;
};

/* 9  The box must be on both circles. So where can it be? Point to it! */
const S9: React.FC<T> = ({t}) => {
  const shut = wd(9, 'box') + 0.15, both = wd(9, 'both'), circ = wd(9, 'circles'), so = wd(9, 'So') - 0.1, pt = wd(9, 'Point') - 0.35, a = runB(t), [x, y] = M(on(BLUE, a)), [px, py] = M(BLUE);
  const v = mapView(t, [[L(9) - 0.4, 960, 556, 1], [so, 960, 556, 1], [L(10), 960, 562, 1.035]]), up = popIn(t, pt, 0.4), tick = (i: number) => LE(9) + 0.12 + i * 0.45;
  const beat = [0, 1, 2].reduce((n, i) => n + bump(t, tick(i) - 0.03, tick(i) + 0.3), 0), side = t < tick(0) ? sn(t, 0.5) : kf(t, [[tick(0) - 0.05, 1], [tick(0) + 0.1, -1], [tick(1) - 0.05, -1], [tick(1) + 0.1, 1], [tick(2) - 0.05, 1], [tick(2) + 0.1, -1]]);
  return (
    <g>
      <Paint />
      <Map v={v} t={t}>
        <Plan t={t} red={[-50, 310]} blue={[230, Math.max(-130, a)]} glowR={Math.max(bump(t, shut + 0.05, shut + 0.75), bump(t, both, circ + 0.9), beat * 0.45)} glowB={Math.max(bump(t, shut + 0.35, shut + 1.05), bump(t, both, circ + 0.9), beat * 0.45)} mid anvi={[-5.3, 0.6]} sahil={[5.6, 1]} hat={0.6}>
          {t < shut + 0.05 ? <><MapRope a={[px, py]} b={[x, y]} /><MapDog t={t} x={x} y={y} a={90 - a} run={1} /></> : t < pt && <MapDog t={t} x={M([4.6, -1.2])[0]} y={M([4.6, -1.2])[1]} a={t * 200} run={1} />}
          {t < shut + 0.05 ? null : <g opacity={1 - pr(t, so + 0.2, so + 0.5)}>{[0, 1].map((i) => { const g = i ? 60 - (t - shut) * 34 : 200 + (t - shut) * 34, [bx, by] = M(on(i ? BLUE : RED, g)); return <Box key={i} x={bx} y={by + 24 - Math.abs(Math.sin(t * 9 + i)) * 16} s={0.4 * popIn(t, shut + 0.1 + i * 0.3, 0.3)} o={0.86} ghost />; })}</g>}
        </Plan>
      </Map>
      {up > 0 && <DogSit t={t} x={128} y={1085 + (1 - up) * 420} s={1.12} wag={0} tilt={side * 11} shadow={false} point={bump(t, pt + 0.2, LE(9) + 0.05)} head={{mood: t > LE(9) ? 'think' : 'happy', lx: t > LE(9) ? side * 0.4 : 0, ly: 0, lid: t > LE(9) ? 0 : 0.4}} />}
    </g>
  );
};

/* 10  Where the circles cross! Five metres from red, five from blue. Equidistant. That means the same distance from both. */
const Cross: React.FC<{p: XY; k: number; t: number}> = ({p, k, t}) => { const [x, y] = M(p); return k <= 0 ? null : <g><Rays x={x} y={y} n={12} r={260} c="#ffffff" o={0.5 * cl(k)} a={t * 20} /><circle cx={x} cy={y} r={62 * k + 4 * sn(t, 0.7)} fill="none" stroke={INK} strokeWidth={13} /><circle cx={x} cy={y} r={62 * k + 4 * sn(t, 0.7)} fill="none" stroke="#ffd42e" strokeWidth={7} /></g>; };
const S10: React.FC<T> = ({t}) => {
  const cr = wd(10, 'cross') - 0.12, zoom = wd(10, 'Five') - 0.5, red = wd(10, 'Five') - 0.05, blue = wd(10, 'five', 2) - 0.45, eq = wd(10, 'Equidistant') - 0.12, that = wd(10, 'That') - 0.1, both = wd(10, 'both') - 0.1;
  if (t < eq) {
    const v = mapView(t, [[L(10) - 0.4, 960, 562, 1.03], [zoom, 960, 562, 1.03], [red + 0.15, 960, 700, 1.72], [eq, 960, 700, 1.76]]), [fx, fy] = M(FREE), [rx, ry] = M(RED), [bx, by] = M(BLUE), kr = pr(t, red, red + 0.45, eo), kb = pr(t, blue, blue + 0.35, eo), A = mapAt(v, between(RED, FREE, 0.5)), B = mapAt(v, between(BLUE, FREE, 0.5));
    return (
      <g>
        <Paint />
        <Map v={v} t={t}>
          <Plan t={t} red={[-50, 310]} blue={[230, -130]} glowR={0.35} glowB={0.35} mid anvi={[-5.3, 0.6]} sahil={[5.6, 1]} hat={0.6}>
            <Cross t={t} p={FREE} k={popIn(t, cr)} />
            <g opacity={1 - pr(t, zoom, zoom + 0.4)}><Cross t={t} p={CHAIR} k={popIn(t, cr + 0.12)} /></g>
            {kr > 0 && <MapRope a={[rx, ry]} b={[mix(rx, fx, kr), mix(ry, fy, kr)]} w={9} c="#ff9a88" />}
            {kb > 0 && <MapRope a={[bx, by]} b={[mix(bx, fx, kb), mix(by, fy, kb)]} w={9} c="#8cc6ff" />}
            <MapDog t={t} x={fx + mix(170, 60, pr(t, zoom, zoom + 0.5))} y={fy + 60} a={215} />
          </Plan>
        </Map>
        <Point t={t} a={red + 0.25} x={A[0]} y={A[1]} dx={-150} dy={150} s={76}>5 m</Point>
        <Point t={t} a={blue + 0.05} x={B[0]} y={B[1]} dx={150} dy={150} s={76}>5 m</Point>
      </g>
    );
  }
  // the same crossing from the sand: party flags from post to post, a rope from each post to the same spot
  const c = cam(t, [[eq, 0, -10.7, 4.45, 215, 1300], [LE(10) + 0.6, 0, -10.4, 4.4, 215, 1300]], 0.5), [rx, ry, rk] = see(c, RED), [bx, by] = see(c, BLUE), [fx, fy, fk] = see(c, FREE), [ax, ay, ak] = see(c, CHAIR), glow = bump(t, that, both + 0.7), w = see(c, RED, 1.0)[1], hop = 60 * bump(t, both, both + 0.3) + 60 * bump(t, both + 0.3, both + 0.55), [dx, dy, dk] = see(c, [0.78, -3.6]);
  return (
    <g>
      <Paint /><Beach c={c} soft={0.35} />
      <Trail c={c} post={RED} a={-50} b={310} col={REDC} /><Trail c={c} post={BLUE} a={230} b={-130} col={BLUEC} /><Holes c={c} skip={11} /><Hole c={c} p={HOLES[11]} heap={false} /><Hole c={c} p={MID} />
      <Aunt t={t} x={ax} y={ay} k={ak} hat={0.62} lx={0.3} ly={0.7} />
      <Post c={c} p={RED} red /><Post c={c} p={BLUE} />
      <ellipse cx={fx} cy={fy} rx={fk * 0.42} ry={fk * 0.15} fill="#fffbe0" opacity={0.85} /><ellipse cx={fx} cy={fy} rx={fk * 0.42} ry={fk * 0.15} fill="none" stroke="#e8a81d" strokeWidth={8} />
      {[[rx, '#ff9a88', 1], [bx, '#8cc6ff', -1]].map(([x, col, d], i) => { const p = pr(t, i ? both - 0.85 : that, i ? both - 0.25 : that + 0.6, lin), e = p > 0 && p < 1; return <g key={i}><RopeLine d={ropeD([(x as number) + (d as number) * rk * 0.12, ry - rk * 0.12], [fx, fy], 0)} w={11} c={col as string} />{e && <Glo x={mix(x as number, fx, p)} y={mix(ry - rk * 0.12, fy, p)} r={90} />}</g>; })}
      <PostGull t={t} c={c} lx={0.7} ly={0.7} />
      <DogSit t={t} x={dx} y={dy} s={dk * DS * 0.95} up={hop * 0.8} head={{mood: 'pant', turn: -0.2, lx: -0.7, ly: 0.7}} />
      <clipPath id="flg"><rect x={rx} y={0} width={bx - rx} height={1080} /></clipPath>
      <g clipPath="url(#flg)"><Flags t={t} a={eq + 0.02} x={960} y={w + 88} s={73} sag={12}>equidistant</Flags></g>
      <Air t={t} />
    </g>
  );
};

/* 11  But they cross twice. Here, and... Biscuit! Whoosh! No box. Only the other slipper. */
const Arrow: React.FC<{x: number; y: number; s?: number; k: number}> = ({x, y, s = 1, k}) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`} strokeLinejoin="round"><path d="M0 0L-92 -104H-42V-300H42V-104H92Z" fill="url(#wood)" stroke={INK} strokeWidth={8} /><path d="M-24 -286V-96M20 -280V-200M22 -170V-92" stroke="#6f3f1c" strokeWidth={5} opacity={0.5} strokeLinecap="round" /><path d="M-30 -290H30" stroke="#f4c98f" strokeWidth={7} strokeLinecap="round" /></g>
);
const S11: React.FC<T> = ({t}) => {
  const tw = wd(11, 'twice') - 0.15, here = wd(11, 'Here') - 0.25, and = wd(11, 'and'), bis = wd(11, 'Biscuit') - 0.02, who = wd(11, 'Whoosh') - 0.12, wipe = wd(11, 'No') - 0.05, only = wd(11, 'Only') - 0.35, sad = wd(11, 'slipper') - 0.05;
  if (t < here) {
    const v = mapView(t, [[L(11) - 0.4, 960, 600, 1.2], [tw, 960, 565, 1.05], [here, 960, 572, 1.09]]), [fx, fy] = M(FREE);
    return (
      <g><Paint /><Map v={v} t={t}><Plan t={t} red={[-50, 310]} blue={[230, -130]} mid glowR={0.3} glowB={0.3} anvi={[-5.3, 0.6]} sahil={[5.6, 1]} hat={0.6}><Cross t={t} p={FREE} k={popIn(t, tw - 0.05)} /><Cross t={t} p={CHAIR} k={popIn(t, tw + 0.15)} /><MapDog t={t} x={fx + 90} y={fy + 44} a={200} /></Plan></Map></g>
    );
  }
  const lens = pr(t, who, who + 0.28, ei), wp = pr(t, wipe, wipe + 0.62, lin);
  // the voice points, and turns to the other crossing; behind its back somebody digs; the camera whips round
  const c = jolt(cam(t, [[here, 0.25, -5.9, 0.95, 425], [and, 0.25, -5.8, 0.95, 425], [bis - 0.12, 0.1, -3.4, 1.0, 430], [bis + 0.12, 0.25, -5.8, 0.95, 425], [LE(11) + 0.7, 0.2, -5.55, 0.95, 425]]), t, bis + 0.12, 18), [hx, hy, hk] = see(c, FREE), W = see(c, [0.95, -2.95]), [jx, jy, jk] = see(c, [-1.55, -2.55]), [ax, ay, ak] = see(c, CHAIR), digging = t > bis - 0.1, back_ = t > wipe - 0.1, k = popIn(t, only, 0.35);
  const wide = c.y < -4.2, D = see(c, [0.62, -3.05]);
  return (
    <g>
      <Paint /><Beach c={c} soft={0.7} />
      <Trail c={c} post={RED} a={-50} b={310} col={REDC} /><Trail c={c} post={BLUE} a={230} b={-130} col={BLUEC} />
      <Aunt t={t} x={ax} y={ay} k={ak} hat={0.62} ly={0.7} /><Hole c={c} p={MID} />
      {wide && <Kid t={t} id={t > bis ? 'juhithink' : 'juhipoint'} x={jx} y={jy} k={jk} mood={t > sad ? 'happy2' : t > bis ? 'shock' : 'happy'} was={t > sad ? 'shock' : 'happy'} since={t > sad ? sad : bis + 0.05} lx={0.9} ly={0.4} />}
      {wide && !digging && <><ellipse cx={hx} cy={hy} rx={hk * 0.4} ry={hk * 0.13} fill="#fffbe0" opacity={0.8} /><DogRun t={t} x={W[0]} y={W[1]} s={W[2] * DS} dir={-1} ph={0} stand={1} a={12 * pr(t, and - 0.2, and + 0.1)} head={{mood: 'love', lx: 0.7, ly: 0.5}} /><Arrow x={hx} y={hy - 40 - Math.abs(sn(t, 0.7)) * 46} s={1.15} k={t > and + 0.12 ? 0 : popIn(t, here + 0.12, 0.3)} /></>}
      {wide && digging && <Hole c={c} p={FREE} />}
      {wide && digging && !back_ && <><DogBum t={t} x={hx} y={hy + 30} s={hk * DS} dig={2} />{[0, 1, 2].map((i) => <Spray key={i} t={t} a={bis} b={wipe} x={hx} y={hy - 60} vx={(i - 1) * 420} vy={-1350} g={1700} n={56} r={13} seed={i * 5} life={1.3} />)}</>}
      {wide && back_ && (
        <g>
          {t > only && <Rays x={D[0]} y={D[1] - 260} n={12} r={620} c="#fff6cf" o={0.8 * bump(t, only, sad + 0.05)} a={t * 24} />}
          <DogSit t={t} x={D[0]} y={D[1] + 10} s={D[2] * DS} sq={0.12 * wob(t, only, 0.24, 0.5)} wag={t > sad ? 0.25 : 1} tilt={t > sad ? 9 : 0} head={{mood: t > sad ? 'sheepish' : t > only ? 'proud' : 'oh', hold: t > only ? 'slipper' : 'none', turn: t > sad ? 0.16 : 0, lx: t > sad ? 0.9 * sn(t, 1.1) : 0, ly: 0}} />
          {k > 0 && <Slipper x={hx - 0.62 * hk} y={hy + 34} s={hk * 0.0023} a={-7} />}
        </g>
      )}
      {lens > 0 && wp < 1 && (
        <g>
          <mask id="wipe11" maskUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}><rect width={1920} height={1080} fill="#fff" /><path d={WIPE} fill="none" stroke="#000" strokeWidth={430} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${wp * 1.02} 2`} opacity={wp > 0 ? 1 : 0} /></mask>
          <g mask="url(#wipe11)"><LensSand k={lens} seed={4} /></g>
          {t > wipe - 0.12 && <Paw p={wp} />}
        </g>
      )}
      <Air t={t} />
    </g>
  );
};
const WIPE = 'M-100 180Q1000 60 2020 200Q1000 380 -100 520Q1000 520 2020 560Q1000 760 -100 860Q1000 900 2100 940';
/** where a wiping paw is, for p along the path above (three sweeps and two returns, each about a fifth) */
const Paw: React.FC<{p: number}> = ({p}) => {
  const q = p * 5, i = Math.min(4, Math.floor(q)), f = q - i, Y = [180, 200, 520, 560, 860, 940], C = [60, 380, 520, 760, 900], x0 = i % 2 ? 2020 : -100, x1 = i % 2 ? -100 : 2020, u = 1 - f, x = u * u * x0 + 2 * u * f * 1000 + f * f * x1, y = u * u * Y[i] + 2 * u * f * C[i] + f * f * Y[i + 1];
  return (
    <g transform={`translate(${x} ${y}) rotate(${(x - 960) * 0.014})`} stroke={INK} strokeWidth={11} strokeLinejoin="round">
      <path d="M-120 60L-150 1400H150L120 60Z" fill="url(#dgF)" /><path d="M-170 -10Q-180 -150 -70 -170Q0 -200 70 -170Q180 -150 170 -10Q140 110 0 110Q-140 110 -170 -10Z" fill="url(#dgF)" />
      <path d="M-62 30Q-60 -34 0 -38Q60 -34 62 30Q30 62 0 48Q-30 62 -62 30Z" fill="#8a4a4a" /><ellipse cx={-96} cy={-54} rx={27} ry={34} fill="#8a4a4a" /><ellipse cx={-34} cy={-102} rx={27} ry={34} fill="#8a4a4a" /><ellipse cx={34} cy={-102} rx={27} ry={34} fill="#8a4a4a" /><ellipse cx={96} cy={-54} rx={27} ry={34} fill="#8a4a4a" />
    </g>
  );
};

/* 12  So, one place left. Slowly, everybody turns round. */
const Lighthouse: React.FC<T & {turn: number}> = ({t, turn}) => {
  // the same slim white lighthouse, and it has an opinion too
  const q = mix(-62, 62, turn), e = (o: number) => Math.sin((q + o) * DEG), z = (o: number) => Math.cos((q + o) * DEG);
  return (
    <g stroke={INK} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" transform={`rotate(${mix(-1.5, 2.5, turn)} 960 1100)`}>
      <linearGradient id="lhs"><stop offset="0" stopColor="#ffffff" /><stop offset=".6" stopColor="#f2f1f4" /><stop offset="1" stopColor="#bfcbe0" /></linearGradient>
      <path d="M800 1180L836 470H1084L1120 1180Z" fill="url(#lhs)" />
      <path d="M940 640h40v76q-20 10 -40 0zM938 860h44v80q-22 10 -44 0z" fill="#6f86a6" />
      <path d="M790 470H1130L1104 520H816Z" fill="#dfe6f0" />
      {[...Array(9)].map((_, i) => <path key={i} d={`M${800 + i * 40} 470V400`} strokeWidth={6} />)}<path d="M794 402H1126" />
      <path d="M850 400V236H1070V400Z" fill="#fff3b8" /><Glo x={960} y={318} r={260} o={0.9} />
      {[-22, 22].map((o) => { const x = 960 + e(o) * 104, w = Math.max(0.12, z(o)); return z(o) < 0.05 ? null : <g key={o}><ellipse cx={x} cy={318} rx={36 * w} ry={44} fill="#ffffff" /><circle cx={x + 9 * w} cy={322} r={18 * Math.sqrt(w)} fill={INK} stroke="none" /><circle cx={x + 14 * w} cy={314} r={6 * w} fill="#fff" stroke="none" /><path d={`M${x - 30 * w} 262L${x + 28 * w} ${250}`} strokeWidth={9} /></g>; })}
      <path d="M836 236H1084L960 118Z" fill="#6b7a94" /><path d="M960 118V74" /><circle cx={960} cy={66} r={13} fill="#ffd042" />
      <path d="M868 222L950 142" stroke="#a9b8cc" strokeWidth={9} />
    </g>
  );
};
const S12: React.FC<T> = ({t}) => {
  const slow = wd(12, 'Slowly') - 0.3, D = (wd(12, 'round') + 0.42 - slow) / 5, at = (i: number) => slow + i * D, n = shot(t, slow, at(1), at(2), at(3), at(4), at(5)), k = n ? pr(t, at(n - 1) + 0.1, at(n - 1) + 0.3, eio) : 0;
  if (n === 0) {
    const v = mapView(t, [[L(12) - 0.4, 960, 600, 1.05], [wd(12, 'one') - 0.1, 960, 590, 1.08], [slow, 960, 400, 2.15]]), look = pr(t, wd(12, 'place') - 0.2, slow);
    return (
      <g><Paint /><Map v={v} t={t}><Plan t={t} red={[-50, 310]} blue={[230, -130]} mid free glowR={0.7 * look} glowB={0.7 * look} anvi={[-5.3, 0.6]} sahil={[5.6, 1]} hat={0.6}><MapDog t={t} x={M([1.2, -2.6])[0]} y={M([1.2, -2.6])[1]} a={mix(120, 235, look)} wag={1 - look} /></Plan></Map></g>
    );
  }
  const c = cam(t, [[slow, 0, -4, 1, 430], [LE(12) + 1, 0, -3.9, 1, 430]]);
  const push = 1 + 0.05 * k;
  if (n === 6) {
    const c2 = cam(t, [[at(5), -0.1, 0.75, 1.02, 470], [LE(12) + 1, -0.12, 0.85, 1.0, 470]]), [ax, ay, ak] = see(c2, CHAIR), e = at(5);
    return (
      <g><Paint /><Beach c={c2} soft={0.6} />
        <Trail c={c2} post={RED} a={-50} b={310} col={REDC} w={1.3} /><Trail c={c2} post={BLUE} a={230} b={-130} col={BLUEC} w={1.3} />
        <Aunt t={t} x={ax} y={ay} k={ak} hat={0.62} mood={t > e + 0.55 ? 'worry' : 'calm'} was="calm" since={e + 0.55} lx={kf(t, [[e + 0.12, 0.9], [e + 0.3, -1], [e + 0.55, -1], [e + 0.75, 0]])} ly={0} />
      </g>
    );
  }
  return (
    <g>
      <Paint />
      <Beach c={c} soft={1} />
      <g transform={`translate(960 600) scale(${push}) translate(-960 -600)`}>
        {n === 1 && <Kid t={t} id="juhithink" x={900} y={1560} k={1010} mood={k > 0.5 ? 'shock' : 'calm'} was="calm" since={at(0) + 0.22} lx={mix(-1, 1, k)} ly={0} lean={mix(-3, 5, k)} shadow={false} />}
        {n === 2 && <Kid t={t} id={k > 0.4 ? 'sahilturn' : 'sahiloops'} x={k > 0.4 ? 1000 : 960} y={1540} k={1010} mood={k > 0.4 ? 'shock' : 'calm'} lx={k > 0.4 ? -0.9 : 0.4} seed={0.8} lean={mix(3, -4, k)} shadow={false} />}
        {n === 3 && <g transform="translate(960 640) scale(4)"><path d="M-40 40Q-82 130 -96 200H96Q84 130 40 40Z" fill="url(#dgF)" stroke={INK} strokeWidth={7} /><path d="M-54 78Q0 110 54 78" stroke={INK} strokeWidth={21} fill="none" /><path d="M-54 78Q0 110 54 78" stroke="#7b4fc0" strokeWidth={13} fill="none" /><DogHead t={t} mood="oh" turn={mix(-0.95, 0.95, k)} lx={mix(-0.8, 0.9, k)} lid={1 - k} /></g>}
        {n === 4 && <Gull t={t} x={960} y={1130} s={4.6} dir={k < 0.5 ? -1 : 1} turn={1} oh={k > 0.5 ? 1 : 0} lx={0.8} sq={0.1 * bump(t, at(3) + 0.12, at(3) + 0.3)} />}
        {n === 5 && <Lighthouse t={t} turn={pr(t, at(4) + 0.04, at(4) + 0.42, eio)} />}
      </g>
    </g>
  );
};

/* 13  "Feet up, Aunt Meera." She has been sitting on it all day. */
const S13: React.FC<T> = ({t}) => {
  const feet = wd(13, 'up') + 0.05, slide = wd(13, 'has') - 0.15, faint = wd(13, 'on') - 0.2, dig = wd(13, 'all') - 0.12, box = wd(13, 'day') - 0.02, n = shot(t, slide - 0.05, faint, dig);
  if (n === 2) {
    const k = pr(t, faint + 0.18, faint + 0.5, ei);
    return (
      <g><Paint /><Beach c={cam(t, [[faint, 4, -3, 1, 520], [dig, 4, -3, 1, 520]])} soft={1} />
        <g transform="translate(960 1500) scale(3)"><g><path d="M-27 -290V60H27V-290Z" fill="#2f7fd0" stroke={INK} strokeWidth={8} /><path d="M-18 -290V60" stroke="#8cc6ff" strokeWidth={9} /><path d="M-27 -200Q0 -190 27 -200V-160Q0 -150 -27 -160Z" fill="#fffaf0" stroke={INK} strokeWidth={5} /><ellipse cy={-300} rx={34} ry={10} fill="#a9d6ff" stroke={INK} strokeWidth={7} /></g></g>
        <g transform={`translate(${960 + k * 250} ${600 + k * k * 640}) rotate(${k * 128})`}><Gull t={t} x={0} y={0} s={3} dir={1} oh={k < 0.1 ? 1 : 0.4} shut={t > faint + 0.16 ? 1 : 0} lx={0.8} ly={0.4} /></g>
        {k > 0.05 && [0, 1, 2].map((i) => <g key={i} transform={`translate(${760 + i * 60 - k * 60} ${300 - i * 46 + k * 260}) rotate(${k * 200 + i * 60})`}><path d="M0 -40Q20 0 0 40Q-20 0 0 -40Z" fill="#fff" stroke={INK} strokeWidth={5} /></g>)}
      </g>
    );
  }
  if (n < 2) {
    const c = n === 0 ? cam(t, [[L(13) - 0.4, 0.12, 0.35, 1.12, 435], [slide, 0.16, 0.6, 1.08, 435]]) : cam(t, [[slide - 0.05, 0.75, -0.35, 1.2, 435], [faint, 0.85, -0.25, 1.2, 435]]);
    const x = kf(t, [[slide, 0], [faint - 0.05, 1.7]], eio), [ax, ay, ak] = see(c, [x, 3]), [ox, oy, ok] = see(c, CHAIR), up = t > feet, D = see(c, [-1.0, 2.7]);
    return (
      <g><Paint /><Beach c={c} soft={0.7} />
        <Trail c={c} post={RED} a={-50} b={310} col={REDC} w={1.3} /><Trail c={c} post={BLUE} a={230} b={-130} col={BLUEC} w={1.3} />
        {x > 0.02 && <g fill="none" stroke="#b98a48" strokeWidth={13} opacity={0.6} strokeLinecap="round"><path d={`M${ox - 0.3 * ok} ${oy - 0.06 * ok}L${ax - 0.3 * ak} ${ay - 0.06 * ak}M${ox + 0.02 * ok} ${oy + 0.08 * ok}L${ax} ${ay + 0.08 * ak}`} /></g>}
        <Aunt t={t} x={ax} y={ay} k={ak} pose={up ? 'feet' : 'calm'} cup={up ? 'arm' : 'hand'} hat={0.62} mood={n === 1 ? 'worry' : 'calm'} was="calm" since={slide} lx={n === 1 ? -0.9 : up ? -0.35 : 0.1} ly={n === 1 ? 0.5 : 0} tip={up ? -1.6 * wob(t, feet, 0.5, 1) + (n === 1 ? 2 * bump(t, slide, faint) : 0) : 0} hop={12 * bump(t, feet - 0.05, feet + 0.45)} />
        <DogSit t={t} x={D[0]} y={D[1]} s={D[2] * DS} wag={0} head={{mood: 'oh', turn: 0.5, lx: 0.9, ly: 0.3}} />
        {n === 1 && <Dust t={t} a={faint - 0.2} x={ax + 90} y={ay + 20} r={130} />}
      </g>
    );
  }
  const c = cam(t, [[dig, 0.15, -0.35, 1.0, 420], [LE(13) + 0.8, 0.15, 0, 0.98, 420]]), [hx, hy, hk] = see(c, CHAIR), D = see(c, [-0.72, 2.85]), J = see(c, [0.98, 3.2]), S = see(c, [-1.75, 3.7]), sc = [0, 1, 2].map((i) => dig + 0.02 + i * 0.13), r = pr(t, dig + 0.05, box), b = popIn(t, box - 0.05, 0.3);
  return (
    <g><Paint /><Beach c={c} soft={0.8} />
      <Trail c={c} post={RED} a={-50} b={310} col={REDC} w={1.3} /><Trail c={c} post={BLUE} a={230} b={-130} col={BLUEC} w={1.3} />
      {b > 0 && <Rays x={hx} y={hy - 60} n={14} r={760} c="#fff6cf" o={0.85} a={t * 16} />}
      <Kid t={t} id="sahiloops" x={S[0]} y={S[1]} k={S[2]} mood={b > 0 ? 'happy' : 'shock'} was="shock" since={box} lx={0.8} ly={0.6} seed={0.8} />
      <Kid t={t} id={t > box ? 'juhijoy' : 'juhithink'} x={J[0]} y={J[1]} k={J[2]} mood={t > box ? 'laugh' : 'shock'} was={t > box ? 'happy' : 'shock'} since={box} lx={-0.6} ly={0.6} hop={50 * bump(t, box, box + 0.3) + 34 * bump(t, box + 0.32, box + 0.6)} />
      <Hole c={c} p={CHAIR} r={0.46} k={0.3 + 0.7 * r} heap={false} />
      {b > 0 && <><clipPath id="boxhole"><path d={`M0 0H1920V${hy + 6}Q${hx + 200} ${hy + 60} ${hx} ${hy + 62}Q${hx - 200} ${hy + 60} 0 ${hy + 6}Z`} /></clipPath><g clipPath="url(#boxhole)"><Box x={hx} y={hy + 40 + (1 - b) * 130} s={hk * 0.0024} /></g></>}
      <DogRun t={t} x={D[0]} y={D[1]} s={D[2] * DS} dir={1} ph={0} stand={1} dig={sc.some((q) => t > q && t < q + 0.09) ? 0.35 : 0} a={t < box ? 6 : -4} head={{mood: t > box ? 'love' : 'think', lx: 0.6, ly: 0.8}} />
      {sc.map((q, i) => <Spray key={i} t={t} a={q} b={q + 0.05} x={hx - 60} y={hy - 10} vx={-150} vy={-330} n={6} r={8} seed={i * 4} floor={hy + 30} life={0.7} />)}
      {t > box && <Sparks t={t} n={10} x={hx - 200} y={hy - 300} w={400} h={260} c="#ffffff" r={26} />}
    </g>
  );
};

/* 14  Your compass works like this too. The sharp point is the post. The opening is the rope. Keep it the same. And the pencil is Biscuit. */
const N14: P = [905, 705], R14 = 300;
const Yelps: React.FC<{x: number; y: number; k: number; a?: number}> = ({x, y, k, a = 0}) => k <= 0 ? null : <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeWidth={9} strokeLinecap="round" opacity={k}>{[-32, 0, 32].map((g) => <path key={g} d={`M0 ${-34 - 20 * k}V${-70 - 30 * k}`} transform={`rotate(${g})`} />)}</g>;
const S14: React.FC<T> = ({t}) => {
  const shrink = L(14) - 0.05, land = wd(14, 'compass') + 0.3, sharp = wd(14, 'sharp') - 0.1, post = wd(14, 'post') - 0.1, open = wd(14, 'opening') - 0.15, rope = wd(14, 'rope') - 0.1, keep = wd(14, 'Keep') - 0.05, same = wd(14, 'same'), pen = wd(14, 'pencil') - 0.1, bis = wd(14, 'Biscuit') - 0.12;
  const p = pr(t, shrink, land + 0.35, eio), v = {x: 960 + sn(t, 7) * 4, y: 540, z: kf(t, [[land, 1.02], [sharp, 1.06], [bis, 1.06], [LE(14) + 0.6, 1.04]])}, s = mix(1, R14 / 400, p), fade = 1 - pr(t, sharp - 0.2, sharp + 0.5);
  const [mx, my] = M(RED), tx = mix(mx, N14[0], p), ty = mix(my, N14[1], p), clip = [mix(0, 285, p), mix(0, 60, p), mix(1920, 1640, p), mix(1080, 1040, p)];
  const come = pr(t, sharp - 0.25, sharp + 0.3, back), R = R14 * kf(t, [[sharp, 0.42], [open, 0.42], [rope, 1]], back), a = kf(t, [[pen + 0.45, 0], [LE(14) + 0.3, 360]], eio), q: P = [N14[0] + R * Math.cos(-a * DEG), N14[1] + R * Math.sin(-a * DEG)], bark = [0.02, 0.24, 0.62].reduce((n, d) => n + bump(t, bis + d, bis + d + 0.17), 0), press = 12 * bump(t, post - 0.05, post + 0.25);
  const sheet = p > 0.001;
  return (
    <g>
      <Paint />
      {sheet && <Paper v={v} />}
      <g transform={`translate(960 540) scale(${sheet ? mix(1, v.z, p) : 1}) translate(${-mix(960, v.x, p)} -540)`}>
        {fade > 0 && (
          <g opacity={fade}>
            <clipPath id="onpaper"><rect x={clip[0]} y={clip[1]} width={clip[2] - clip[0]} height={clip[3] - clip[1]} rx={p * 16} /></clipPath>
            <g clipPath="url(#onpaper)"><g transform={`translate(${tx} ${ty}) scale(${s}) translate(${-mx} ${-my})`}><Map v={{x: 960, y: 540, z: 1}} t={t}><Plan t={t} red={[-50, 310]} mid free anvi={[-5.3, 0.6]} sahil={[1.9, 1.3]} chair={[1.7, 3]} hat={0.6}><MapRope a={M(RED)} b={M([1, 0])} /><MapDog t={t} x={M([1, 0])[0]} y={M([1, 0])[1]} a={-90} /></Plan></Map></g></g>
            <rect x={clip[0]} y={clip[1]} width={clip[2] - clip[0]} height={clip[3] - clip[1]} rx={p * 16} fill="none" stroke="#fffdf6" strokeWidth={22 * p} />
          </g>
        )}
        {/* the line it has drawn so far */}
        {a > 0.5 && <Pencil d={[...Array(101)].map((_, i) => `${i ? 'L' : 'M'}${(N14[0] + R14 * Math.cos((-a * i * DEG) / 100)).toFixed(1)} ${(N14[1] + R14 * Math.sin((-a * i * DEG) / 100)).toFixed(1)}`).join('')} w={11} c="#4b5675" />}
        {/* what the post and the rope have become */}
        {t > sharp && <g opacity={1 - 0.75 * pr(t, open + 0.1, open + 0.5)}><g transform={`translate(${N14[0]} ${N14[1]}) scale(${popIn(t, post - 0.05)})`}><MapPost red x={0} y={0} s={1.5} /></g></g>}
        {t > rope - 0.1 && <g opacity={1 - pr(t, pen + 0.2, pen + 0.5)}><RopeLine d={`M${N14[0]} ${N14[1]}L${mix(N14[0], q[0], pr(t, rope - 0.1, rope + 0.25, eo))} ${mix(N14[1], q[1], pr(t, rope - 0.1, rope + 0.25, eo))}`} w={12} /></g>}
        {come > 0 && <g transform={`translate(0 ${(1 - come) * -900})`}><Compass t={t} n={[N14[0], N14[1] + press * 0]} q={q} h={400} grip={pr(t, keep, same + 0.1, eio)} dog={popIn(t, pen + 0.1, 0.4)} bark={cl(bark)} /></g>}
        {t > keep && t < bis && [0, 1, 2].map((i) => <path key={i} d="M0 -64V-104" transform={`translate(${(N14[0] + q[0]) / 2 + 10} ${(N14[1] + q[1]) / 2 - 400}) rotate(${-70 + i * 70})`} stroke="#e8a81d" strokeWidth={12} strokeLinecap="round" opacity={bump(t, same - 0.25, same + 0.35)} />)}
        <Yelps x={q[0] + 40} y={q[1] - 130} k={cl(bark)} a={64} />
      </g>
    </g>
  );
};

/* 15  Your turn. This little house needs a roof. The tip must be five centimetres from both corners. How do you find it? */
/** 100 px to a centimetre on the paper. The corners are 6 cm apart, so the tip is 4 cm above them */
const CM = 100, CA: P = [660, 610], CB: P = [660 + 6 * CM, 610], TIP: P = [660 + 3 * CM, 610 - 4 * CM], FLOOR = 900;
const House: React.FC<T & {a?: number; dots?: number; tint?: number}> = ({t, a = -9, dots = 0, tint = 1}) => {
  const p = pr(t, a, a + 0.7, lin);
  return (
    <g>
      <path d={`M${CA[0]} ${CA[1]}V${FLOOR}H${CB[0]}V${CB[1]}`} fill="#fff1c4" stroke="none" opacity={0.75 * p * tint} />
      <Pencil d={`M${CA[0]} ${CA[1]}L${CA[0] - 2} ${FLOOR}H${CB[0] + 2}L${CB[0]} ${CB[1]}`} p={p} w={13} />
      <Pencil d={`M${CB[0] - 150} ${FLOOR}V${FLOOR - 170}Q${CB[0] - 105} ${FLOOR - 196} ${CB[0] - 60} ${FLOOR - 170}V${FLOOR}M${CB[0] - 80} ${FLOOR - 84}v8`} p={p} w={8} fill="#bfe3f7" />
      <Pencil d={`M${CA[0] + 50} ${CA[1] + 70}h100v100h-100zM${CA[0] + 100} ${CA[1] + 70}v100M${CA[0] + 50} ${CA[1] + 120}h100`} p={p} w={8} fill="#bfe3f7" />
      <Pencil d={`M${CA[0] - 110} ${FLOOR}q20 -70 34 0q12 -50 24 0M${CB[0] + 40} ${FLOOR}q14 -60 28 0q14 -80 30 0`} p={p} w={8} c="#4f9d6a" />
      {dots > 0 && [CA, CB].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={40 * (1 + 0.15 * sn(t, 0.8)) * dots} fill="#ffd42e" opacity={0.5} /><circle cx={x} cy={y} r={17 * dots} fill={REDC} stroke={INK} strokeWidth={6} /></g>)}
    </g>
  );
};
const Umbrella: React.FC<{open: number; t: number}> = ({open, t}) => { const w = mix(16, 118, open), h = mix(130, 74, open); return (
  <g transform={`translate(-34 -58) rotate(${-4 + sn(t, 2.3) * 3}) scale(${mix(0.6, 0.85, open)})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 40V-120M0 40Q0 58 14 56" fill="none" strokeWidth={6} />
    <path d={`M${-w} -100Q${-w} ${-100 - h} 0 ${-104 - h}Q${w} ${-100 - h} ${w} -100Q${w * 0.75} -116 ${w * 0.5} -100Q${w * 0.25} -116 0 -100Q${-w * 0.25} -116 ${-w * 0.5} -100Q${-w * 0.75} -116 ${-w} -100Z`} fill="#ff8f7a" /><path d={`M${-w * 0.5} -100Q${-w * 0.45} ${-100 - h * 0.8} 0 ${-104 - h}Q${w * 0.45} ${-100 - h * 0.8} ${w * 0.5} -100Q${w * 0.25} -116 0 -100Q${-w * 0.25} -116 ${-w * 0.5} -100Z`} fill="#ffe08a" />
  </g>); };
const Rainy: React.FC<T & {k: number; x?: number}> = ({t, k, x = 0}) => k <= 0 ? null : (
  <g transform={`translate(${x} 0)`} opacity={cl(k * 2)}>
    {[...Array(22)].map((_, i) => { const q = (t * (1.1 + rnd(i) * 0.5) + rnd(i * 3)) % 1, X = 770 + rnd(i * 5) * 380, umb = X > 830 && X < 1120, y = 180 + q * (umb ? 420 : 690); return <path key={i} d={`M${X} ${y}l-5 30`} stroke="#5fa9de" strokeWidth={7} strokeLinecap="round" opacity={k * (1 - q * q * 0.5)} />; })}
    <g transform={`translate(960 ${130 + sn(t, 3) * 4})`}><path d="M-190 40Q-250 30 -230 -16Q-210 -50 -160 -36Q-130 -92 -60 -70Q0 -110 60 -70Q130 -90 158 -36Q220 -46 230 0Q240 42 180 42Z" fill="#dbe9f6" stroke="#54607c" strokeWidth={9} strokeLinejoin="round" /><path d="M-38 -10v3M38 -10v3M-20 16Q0 4 20 16" stroke="#54607c" strokeWidth={9} fill="none" strokeLinecap="round" /></g>
  </g>
);
/** a dotted pencil line of exactly 5 cm from a corner, g degrees, with its length written along it */
const Stick: React.FC<{c: P; g: number; k: number; side: number; label?: number}> = ({c, g, k, side, label = 1}) => { const L5 = 5 * CM * k, x = Math.cos(g * DEG), y = -Math.sin(g * DEG); return k <= 0 ? null : (
  <g><Pencil d={`M${c[0]} ${c[1]}L${c[0] + x * L5} ${c[1] + y * L5}`} dash="26 20" w={11} c="#c2453a" />{k > 0.95 && <circle cx={c[0] + x * L5} cy={c[1] + y * L5} r={11} fill="#c2453a" />}
    {label > 0 && k > 0.6 && <g opacity={label} transform={`translate(${c[0] + x * L5 * (0.55 - 0.1 * Math.abs(x) ** 4) + side * 100 * Math.abs(y)} ${c[1] + y * L5 * 0.55 - 76 * Math.abs(x)}) rotate(${side * -2})`}><Txt x={0} y={22} s={64} c="#c2453a">5 cm</Txt></g>}</g>); };
const S15: React.FC<T> = ({t}) => {
  const turn = wd(15, 'turn'), house = wd(15, 'This') - 0.25, roof = wd(15, 'roof') - 0.4, five = wd(15, 'five') - 0.15, both = wd(15, 'both') - 0.1, how = wd(15, 'How') - 0.1, tick = (i: number) => LE(15) + 0.2 + i * 0.45, k = pr(t, five, five + 0.45, eo);
  const v = {x: 960 + sn(t, 7) * 4, y: 540, z: kf(t, [[L(15) - 0.4, 1.02], [how, 1.02], [L(16), 1.05]])}, nod = [0, 1, 2].reduce((n, i) => n + bump(t, tick(i) - 0.03, tick(i) + 0.25), 0);
  // each roof line is 5 cm long and wags about its own corner: neither knows where to stop
  const gl = 104 + sn(t, 2.3) * 8, gr = 76 + sn(t, 1.9, 0.3) * 8;
  return (
    <g>
      <Paint />
      <Paper v={v}>
        <Rainy t={t} k={pr(t, roof, roof + 0.3)} />
        <House t={t} a={L(15) - 0.1} dots={popIn(t, both)} />
        {t > house && <Gull t={t} x={930} y={FLOOR - 8 + (1 - popIn(t, house, 0.4)) * -900} s={1.45} lx={t > how ? 0 : 0.2} ly={t > how ? 0 : t > roof ? -0.9 : 0.2} oh={bump(t, roof + 0.1, roof + 0.7)} sq={0.12 * nod + 0.2 * bump(t, house + 0.25, house + 0.45)}><Umbrella open={popIn(t, roof + 0.35, 0.3)} t={t} /></Gull>}
        <Stick c={CA} g={gl} k={k} side={-1.55} /><Stick c={CB} g={gr} k={k} side={1.55} />
        {t < turn + 0.8 && <g transform={`translate(${mix(1500, 1350, pr(t, L(15) - 0.2, turn + 0.2))} ${mix(1000, 860, pr(t, L(15) - 0.2, turn + 0.2))})`} opacity={1 - pr(t, turn + 0.4, turn + 0.7)}><g transform="rotate(38)" stroke={INK} strokeWidth={7} strokeLinejoin="round"><path d="M0 0L-22 -52V-300H22V-52Z" fill="#ffc72e" /><path d="M0 0L-22 -52H22Z" fill="#fbe3b9" /><path d="M-8 -18L0 0L8 -18Z" fill={INK} /></g></g>}
      </Paper>
    </g>
  );
};

/* 16  Open your compass to five centimetres. From each corner, draw an arc, a piece of a circle. They cross at the tip! */
const S16: React.FC<T> = ({t}) => {
  const op = wd(16, 'Open') + 0.15, set = wd(16, 'centimetres') - 0.05, from = wd(16, 'each') - 0.1, a1 = wd(16, 'draw') - 0.3, a1e = wd(16, 'arc') + 0.05, piece = wd(16, 'piece') - 0.15, hop = piece + 0.35, a2 = wd(16, 'circle') - 0.15, a2e = wd(16, 'cross') + 0.02, tip = wd(16, 'cross') + 0.1, roof = wd(16, 'tip') - 0.25;
  const R = 5 * CM, open = kf(t, [[op, 0.25], [set - 0.35, 1]], eio), lay = pr(t, L(16) - 0.3, op + 0.35, eio), h = kf(t, [[hop, 0], [hop + 0.22, 1], [hop + 0.45, 0]]), m = pr(t, hop + 0.14, hop + 0.45, eio);
  const g = kf(t, [[from, 0], [a1, 32], [a1e, 78], [hop, 78], [hop + 0.2, 18], [hop + 0.45, 32], [a2, 32], [a2e, 78]], eio), n: P = [CA[0], CA[1] - h * 50], q: P = [n[0] + R * open * Math.cos(g * DEG), n[1] - R * open * Math.sin(g * DEG)], away = pr(t, a2e + 0.15, a2e + 0.55, ei);
  const arc = (c: P, A: number, B: number) => [...Array(41)].map((_, i) => `${i ? 'L' : 'M'}${(c[0] + R * Math.cos(mix(A, B, i / 40) * DEG)).toFixed(1)} ${(c[1] - R * Math.sin(mix(A, B, i / 40) * DEG)).toFixed(1)}`).join('');
  const k1 = pr(t, a1, a1e, eio), k2 = pr(t, a2, a2e, eio), rp = pr(t, roof, roof + 0.35, eio), done = t > roof + 0.3, v = {x: 960 + sn(t, 7) * 4, y: 540, z: 0.965};
  return (
    <g>
      <Paint />
      <Paper v={v}>
        <Rainy t={t} k={1 - pr(t, L(16) - 0.1, op + 0.4)} x={pr(t, L(16) - 0.2, op + 0.4, ei) * 700} />
        {t > tip && <Glo x={TIP[0]} y={TIP[1]} r={190} o={0.9 * bump(t, tip, tip + 1.6)} />}
        {rp > 0 && <path d={`M${CA[0]} ${CA[1]}L${TIP[0]} ${TIP[1]}L${CB[0]} ${CB[1]}Z`} fill="#ff9f8a" opacity={0.8 * pr(t, roof + 0.25, roof + 0.5)} />}
        <House t={t} dots={1} />
        {/* the whole circle, very faint: the arc is a piece of it */}
        <g opacity={0.75 * pr(t, piece, piece + 0.3) * (1 - pr(t, tip + 0.1, tip + 0.4))}><clipPath id="page"><path d="M275 50H1655V1062H275Z" /></clipPath><circle cx={CA[0]} cy={CA[1]} r={R} clipPath="url(#page)" fill="none" stroke="#7fb4e6" strokeWidth={9} strokeDasharray="4 24" strokeLinecap="round" /></g>
        <Stick c={CA} g={mix(104, 0, lay)} k={1 - pr(t, from + 0.1, from + 0.35)} side={-1.55 * (1 - lay)} label={1 - pr(t, L(16) - 0.2, L(16)) + pr(t, set - 0.3, set - 0.1) - pr(t, from - 0.05, from + 0.1)} />
        <Stick c={CB} g={76} k={1 - pr(t, L(16) - 0.1, op)} side={1.55} label={1 - pr(t, L(16) - 0.2, L(16))} />
        <Pencil d={arc(CA, 32, 32 + 46 * k1)} p={k1 > 0 ? 1 : 0} w={12} c="#2f62a8" />
        <Pencil d={arc(CB, 148, 148 - 46 * k2)} p={k2 > 0 ? 1 : 0} w={12} c="#2f62a8" />
        {t > a1e - 0.12 && <g transform={`translate(960 114) scale(${popIn(t, a1e - 0.12)}) rotate(-3)`}><Txt x={0} y={24} s={72} c="#2f62a8">arc</Txt></g>}
        {rp > 0 && <Pencil d={`M${CA[0]} ${CA[1]}L${TIP[0]} ${TIP[1]}`} p={rp} w={15} c="#b3362c" />}{rp > 0 && <Pencil d={`M${CB[0]} ${CB[1]}L${TIP[0]} ${TIP[1]}`} p={rp} w={15} c="#b3362c" />}
        {t > tip && <><circle cx={TIP[0]} cy={TIP[1]} r={20 * popIn(t, tip)} fill="#ffd42e" stroke={INK} strokeWidth={7} /></>}
        <Gull t={t} x={930} y={FLOOR - 8} s={1.45} lx={0.3} ly={t > a1 ? -0.8 : 0.2} oh={bump(t, tip, tip + 0.5)} shut={done && t < roof + 1 ? 1 : 0} sq={0.14 * bump(t, roof + 0.3, roof + 0.5)}><Umbrella open={1 - 0.94 * pr(t, roof + 0.15, roof + 0.4, back)} t={t} /></Gull>
        {away < 1 && <g transform={`translate(${away * 900} ${-away * 500}) translate(960 0) scale(${Math.abs(mix(1, -1, m)) < 0.06 ? 0.06 : mix(1, -1, m)} 1) translate(-960 0)`}><Compass flat t={t} n={n} q={q} h={262} dog={1} grip={open} bark={bump(t, a1e, a1e + 0.2) + bump(t, a2e - 0.05, a2e + 0.12)} /></g>}
      </Paper>
    </g>
  );
};

/* 17  And in the box? One yellow ball. Aunt Meera holds it for a moment. Then she throws it. */
const SEAT: XY = [1.7, 3];
const GirlShade: React.FC<{x: number; y: number; k: number; o: number}> = ({x, y, k, o}) => (
  // her own shadow on the evening sand: a girl of ten with a ponytail, a ball in her hands
  <g transform={`matrix(${k / 300} 0 ${(0.78 * k) / 300} ${(0.37 * k) / 300} ${x} ${y})`} opacity={o} fill="#7d6aa8">
    <circle cy={-352} r={52} /><path d="M-30 -388Q-120 -420 -128 -300Q-104 -262 -84 -300Q-92 -350 -40 -350Z" /><path d="M-18 -310H18L62 -120H-62Z" /><path d="M-52 -126H52L44 -60H6V0H40V8H-6V-56H-14V0H20V8H-46V-60Z" /><path d="M-24 -290L70 -216L96 -224L92 -200L64 -190L-34 -250ZM20 -290L84 -222L70 -204L10 -260Z" /><circle cx={100} cy={-240} r={26} />
  </g>
);
const S17: React.FC<T> = ({t}) => {
  const lid = wd(17, 'box') - 0.12, one = wd(17, 'One') - 0.1, ball = wd(17, 'ball') - 0.15, hold = wd(17, 'Aunt') - 0.2, then = wd(17, 'Then') - 0.15, thr = wd(17, 'throws') + 0.05, n = shot(t, hold, then);
  if (n === 0) {
    const c = cam(t, [[L(17) - 0.4, 0.05, 1.0, 0.84, 365], [hold, 0.05, 1.25, 0.82, 365]]), [x, y, k] = see(c, [0, 2.85]), D = see(c, [-0.68, 3.1]), l = pr(t, lid, lid + 0.55, back), up = t < one ? 0 : pr(t, one, one + 0.5, eo), by = y - 0.2 * k - up * 0.42 * k - 14 * sn(t, 1.4) * up, S = see(c, [1.15, 3.75]);
    return (
      <g><Paint /><Beach c={c} id="golden" soft={0.7} />
        {l > 0.2 && <Rays x={x} y={y - 0.3 * k} n={14} r={1000} c="#fff6cf" o={0.75 * l} a={t * 12} />}<Glo x={x} y={y - 0.3 * k} r={560 * l} o={0.95} />
        <Kid t={t} id="juhijoy" x={S[0]} y={S[1]} k={S[2]} mood={t > one ? 'laugh' : 'happy2'} was="happy2" since={one} lx={-0.6} ly={0.5} />
        <Box x={x} y={y} s={k * 0.0026} lid={cl(l)}><g>{t > one - 0.3 && <Ball x={0} y={(by - y) / (k * 0.0026)} r={42 * pr(t, one - 0.1, one + 0.2)} a={t * 60} />}</g></Box>
        <DogSit t={t} x={D[0]} y={D[1]} s={D[2] * DS} slippers tilt={6} sq={0.1 * wob(t, ball, 0.3, 0.7)} head={{mood: t > one ? 'love' : 'oh', turn: 0.5, lx: 0.8, ly: t > one ? -0.1 : 0.5}} />
        {t > one && <Sparks t={t} n={12} x={x - 230} y={y - 0.95 * k} w={460} h={330} c="#ffffff" r={24} />}
        <Air t={t} />
      </g>
    );
  }
  if (n === 1) {
    const c = cam(t, [[hold, 1.35, -0.1, 1.2, 400], [then + 0.1, 1.42, 0.45, 1.1, 400]]), [ax, ay, ak] = see(c, SEAT), [bx, by] = auntAt('hold', ax, ay, ak, 712, 432);
    return (
      <g><Paint /><Beach c={c} id="golden" soft={0.65} />
        <GirlShade x={ax - 0.42 * ak} y={ay + 0.02 * ak} k={ak * 1.3} o={0.62 * pr(t, hold + 0.35, hold + 0.95)} />
        <Glo x={bx} y={by} r={210} o={0.75} />
        <Aunt t={t} x={ax} y={ay} k={ak} pose="hold" hat={0.3} mood="bliss" was="happy2" since={wd(17, 'moment') - 0.15} lx={0.3} ly={0.8} shadow={false} />
        <Ball x={bx} y={by + sn(t, 2.6) * 2} r={0.052 * ak} a={-14} />
        <Motes t={t} n={34} c="#fff3c4" o={0.8} r={4} vy={-10} />
      </g>
    );
  }
  const c = cam(t, [[then, 0.65, -0.7, 1.25, 420], [thr, 0.6, -0.7, 1.25, 420], [LE(17) + 0.7, -0.3, -1.4, 1.35, 520]]), [ax, ay, ak] = see(c, SEAT), out = t > thr, [bx, by] = auntAt('hold', ax, ay, ak, 712, 432), [sx, sy] = auntAt('shock', ax, ay, ak, 1030, 600), f = cl((t - thr) / 1.25), J = see(c, [-0.55, 3.3]), S = see(c, [-1.6, 3.7]);
  const fx = mix(sx, 300, f) + 210 * Math.sin(Math.PI * Math.min(1, f * 2.5)), fy = mix(sy, 420, f) - 520 * 4 * f * (1 - f) * 0.78;
  return (
    <g><Paint /><Beach c={c} id="golden" soft={0.4} />
      <Kid t={t} id="sahilturn" x={S[0]} y={S[1]} k={S[2]} mood="happy" lx={-0.2} ly={-0.8} seed={0.8} />
      <Kid t={t} id="juhijoy" x={J[0]} y={J[1]} k={J[2]} mood="laugh" hop={30 * bump(t, thr + 0.2, thr + 0.5)} />
      <Aunt t={t} x={ax} y={ay} k={ak} pose={out ? 'shock' : 'hold'} hat={out ? 0.3 : 0.3} mood={out ? 'laugh' : 'happy2'} lx={0.5} ly={-0.6} tip={out ? 3 * wob(t, thr, 0.4, 0.8) : -3 * pr(t, then, thr - 0.05)} book={0} />
      {out && [...Array(9)].map((_, i) => { const q = f - (i + 1) * 0.022; return q > 0 && <circle key={i} cx={mix(sx, 300, q)} cy={mix(sy, 420, q) - 520 * 4 * q * (1 - q) * 0.78} r={26 - i * 2.4} fill="#ffe58a" opacity={0.5 - i * 0.05} />; })}
      <Ball x={out ? fx : bx} y={out ? fy : by} r={out ? 34 : 0.052 * ak} a={t * 300 * (out ? 1 : 0)} />
      <Air t={t} />
    </g>
  );
};

/* 18  Biscuit loves it. So he buries it. Where? Five metres from the red post. That is all he says. Oh, no. */
const MiniFlag: React.FC<{x: number; y: number; s: number; t: number; i: number; k: number}> = ({x, y, s, t, i, k}) => k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${s * k})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round"><path d="M0 0V-64" /><path d={`M0 -64Q18 ${-70 + sn(t, 0.9, i * 0.2) * 5} 44 -50Q18 ${-44 + sn(t, 0.9, i * 0.2) * 4} 0 -38Z`} fill={REDC} /></g>;
const Heart: React.FC<{x: number; y: number; s: number; o: number}> = ({x, y, s, o}) => <path d="M0 26C-44 -6 -26 -36 0 -16C26 -36 44 -6 0 26Z" fill="#ff7f8f" stroke={INK} strokeWidth={5} transform={`translate(${x} ${y}) scale(${s})`} opacity={o} />;
const S18: React.FC<T> = ({t}) => {
  const love = wd(18, 'loves') - 0.05, bury = wd(18, 'So') - 0.12, where = wd(18, 'Where') - 0.15, five = wd(18, 'Five') - 0.15, that = wd(18, 'That') - 0.12, oh = wd(18, 'Oh') - 0.1, last = wd(18, 'no') + 1.35, n = shot(t, bury, five, that, last);
  if (n === 0) {
    const c = cam(t, [[L(18) - 0.4, -3.3, -7.6, 0.86, 420], [bury, -2.6, -6.95, 0.76, 440]]), [x, y0, k] = see(c, H10), y = y0 + 0.13 * k, f = cl((t - love + 0.55) / 0.5), up = 330 * bump(t, love - 0.3, love + 0.3), s = k * DS, got = t > love;
    return (
      <g><Paint /><Beach c={c} id="golden" soft={1} /><Holes c={c} skip={10} /><Hole c={c} p={H10} />
        <DogSit t={t} x={x} y={y} s={s} up={up} slippers sq={-0.12 * bump(t, love - 0.3, love) + 0.14 * bump(t, love + 0.3, love + 0.5)} tilt={got ? sn(t, 0.9) * 7 : 0} head={{mood: 'love', hold: got ? 'ball' : 'none', lx: got ? 0 : 0.6, ly: got ? 0.35 : -0.9, up: got ? 0 : 0.6}} />
        {!got && <Ball x={mix(1980, x, f)} y={mix(-60, y - up - 126 * s, f)} r={27 * s} a={t * 400} />}
        {got && [0, 1, 2, 3, 4].map((i) => { const q = cl((t - love - i * 0.13) / 0.9); return q > 0 && q < 1 && <Heart key={i} x={x + (i - 2) * 120 + sn(t, 1.1, i * 0.3) * 24} y={y - 420 - q * 260} s={1 + (i % 2) * 0.5} o={Math.sin(q * 3.14)} />; })}
        <Air t={t} />
      </g>
    );
  }
  if (n === 1) {
    // the first picture of the film once more, now with slippers
    const c = cam(t, [[bury, -2.6, -6.95, 0.76, 440], [five, -2.6, -7, 0.76, 440]]), [x, y0, k] = see(c, H10), y = y0 + 0.13 * k, s = k * DS;
    return (
      <g><Paint /><Beach c={c} id="golden" soft={1} /><Holes c={c} skip={10} /><Hole c={c} p={H10} />
        {t < where ? <DogBum t={t} x={x} y={y} s={s} slippers sq={0.25 * bump(t, where - 0.16, where + 0.02) + 0.14 * wob(t, bury, 0.2, 0.3)} /> : <DogSit t={t} x={x} y={y} s={s} slippers up={70 * bump(t, where, where + 0.28)} sq={-wob(t, where, 0.26, 0.6) * 0.22} head={{mood: 'proud'}} />}
        {t < where && [0, 1, 2, 3].map((i) => <Spray key={i} t={t} a={bury + i * 0.27} b={bury + 0.24 + i * 0.27} x={x + (i % 2 ? 60 : -60) * s} y={y - 40} vx={(i % 2 ? 1 : -1) * 260} vy={-900} n={26} seed={i * 9} r={9} floor={y + 40} />)}
        <Dust t={t} a={where} x={x} y={y - 20} r={200} /><Air t={t} />
      </g>
    );
  }
  if (n === 2) {
    const v = mapView(t, [[five, 640, 590, 1.55], [five + 0.6, 660, 580, 1.14], [that, 670, 580, 1.12]]), [dx, dy] = M([-4, -1]);
    return (
      <g><Paint /><Map v={v} t={t} warm={1}>
        <Plan t={t} red={[-50, 310]} glowR={pr(t, five + 0.1, five + 0.6) * (0.65 + 0.35 * sn(t, 0.8))} mid free anvi={[1.9, -0.9]} sahil={[2.7, 0.6]} chair={[1.7, 3]} hat={0.4} holes={() => 0}>
          {[...Array(30)].map((_, i) => { const [x, y] = M(on(RED, 90 + i * 12)); return <MiniFlag key={i} t={t} i={i} x={x} y={y} s={0.95} k={popIn(t, five + 0.1 + i * 0.035, 0.3)} />; })}
          <MapDog t={t} x={dx} y={dy} a={90} s={1.25} wag={1.4} />
        </Plan>
      </Map></g>
    );
  }
  if (n === 3) {
    // three faces, one rope
    const no = t > oh, c = cam(t, [[that, 0.95, 0.05, 1.2, 420], [last, 0.95, 0.3, 1.16, 420]]), [ax, ay, ak] = see(c, [0.95, 3.1]), J = see(c, [-0.62, 3.2]), S = see(c, [2.55, 3.3]), r = see(c, [0.02, 2.62]);
    const roll = (i: number) => pr(t, that + 0.45 + i * 0.22, that + 0.7 + i * 0.22);
    return (
      <g><Paint /><Beach c={c} id="golden" soft={0.65} />
        <Kid t={t} id="juhithink" x={J[0]} y={J[1]} k={J[2]} mood={no ? 'worry' : 'calm'} was="calm" since={oh + 0.05} lx={mix(0.9, 0.2, roll(0))} ly={mix(0, 0.9, roll(0))} lean={no ? -2 : 0} />
        <Aunt t={t} x={ax} y={ay} k={ak} pose="calm" hat={0.3} mood={no ? 'worry' : 'happy2'} was="happy2" since={oh + 0.12} lx={mix(0.4, -0.7, roll(1))} ly={mix(0, 0.9, roll(1))} book={0} />
        <Kid t={t} id="sahiloops" x={S[0]} y={S[1]} k={S[2]} mood={no ? 'shock' : 'calm'} was="calm" since={oh + 0.18} lx={mix(-0.6, -0.8, roll(2))} ly={mix(0, 0.9, roll(2))} seed={0.8} />
        <g transform={`translate(${r[0]} ${r[1]})`}><ellipse cy={10} rx={150} ry={26} fill="#8a78b0" opacity={0.32} />{[2, 1, 0].map((i) => <Loop key={i} x={i * 5} y={-i * 17} s={126 - i * 9} w={16} />)}<RopeLine d="M120 -20Q210 10 250 -14T330 14" w={16} /></g>
        <Glo x={r[0]} y={r[1] - 20} r={250} o={0.35 + 0.35 * bump(t, that + 0.5, oh)} />
        <Air t={t} />
      </g>
    );
  }
  // the circle, and the rope is for you
  const c = cam(t, [[last, -4, -9.3, 2.05, 330], [last + 0.9, -4, -9.2, 2.1, 330], [153, -4, -9, 2.05, 330]]), F = [...Array(30)].map((_, i) => on(RED, 90 + i * 12)).map((p, i) => ({p, i})).filter(({p}) => p[1] - c.y > 1.6).sort((a, b) => b.p[1] - a.p[1]), J = see(c, [1.9, 0.6]), S = see(c, [2.9, 0.9]), A = see(c, [1.7, 3]), give = pr(t, last + 0.35, last + 0.85, back);
  return (
    <g><Paint /><Beach c={c} id="golden" /><path d="M0 0" />
      <Aunt t={t} x={A[0]} y={A[1]} k={A[2]} hat={0.3} book={0} mood="worry" />
      <Trail c={c} post={RED} a={-50} b={310} col={REDC} w={1.5} />
      <Holes c={c} /><Post c={c} p={RED} red />
      <Kid t={t} id="juhithink" x={J[0]} y={J[1]} k={J[2]} mood="worry" lx={-0.6} /><Kid t={t} id="sahiloops" x={S[0]} y={S[1]} k={S[2]} mood="worry" lx={-0.7} seed={0.8} />
      {F.map(({p, i}) => { const [x, y, k] = see(c, p); return <MiniFlag key={i} t={t} i={i} x={x} y={y} s={k * 0.0062} k={1} />; })}
      <DogSit t={t} x={960} y={1010} s={1.55} slippers wag={1.2} tilt={sn(t, 1.8) * 5} sq={0.1 * wob(t, last + 0.35, 0.3, 0.6)} head={{mood: 'proud', hold: 'rope', shut: bump(t, last + 1.6, last + 2) > 0.2 ? 1 : 0}} />
      <RopeLine d={`M918 ${806}Q800 ${930} ${mix(860, 700, give)} ${mix(860, 930, give)}`} w={17} />
      <g transform={`translate(${mix(860, 610, give)} ${mix(850, 935, give)}) scale(${mix(0.3, 1, give)}) rotate(${sn(t, 2.1) * 4})`}><Loop x={0} y={0} s={118} w={20} /></g>
      <Air t={t} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffd964', 960, 620]},
  {C: S2, k: 'dis'},
  {C: S3, k: 'zoom'},
  {C: S4, from: [REDC, 640, 590]},
  {C: S5, k: 'cut'},
  {C: S6, from: ['#f58238', 760, 640]},
  {C: S7, from: ['#ffd964', 960, 560]},
  {C: S8, from: [BLUEC, 960, 560]},
  {C: S9, k: 'zoom'},
  {C: S10, k: 'dis'},
  {C: S11, from: ['#ffd42e', 960, 820]},
  {C: S12, k: 'dis'},
  {C: S13, k: 'cut'},
  {C: S14, from: ['#fffbe0', 960, 800]},
  {C: S15, k: 'dis'},
  {C: S16, k: 'cut'},
  {C: S17, from: ['#ffb347', 960, 700]},
  {C: S18, k: 'cut'},
];
