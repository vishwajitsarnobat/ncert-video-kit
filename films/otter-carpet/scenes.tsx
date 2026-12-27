// "Why Did the Carpet Drop the Otters?"  One scene per line of script.txt.
import React from 'react';
import {Clouds, Glow, L, LE, Motes, Shimmer, Spark, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {Board, INK, Txt, widthOf} from './text';
import {
  Bits, Brass, Carpet, Things, Click, Cone, Cord, FlipBoard, Gull, Kid, LAYER, LINE, Otter, Paint, Patches, Set, Sir, Slots, Speed, Splash, Stall, Swimmer, Tags, Under,
  at, bump, deep, flat, inFrom, lin, popIn, ring, square, sumFlaps, type Cell, type Flap, type M, type OtterLook,
} from './cast';

type T = {t: number};
const LOOKUP: OtterLook = {ly: -0.8}, JOY: OtterLook = {eye: 'happy', mouth: 'open', al: 150, ar: 150}, SLEEP: OtterLook = {eye: 'shut', mouth: 'flat', al: 34, ar: 34}, FALL: OtterLook = {eye: 'wide', mouth: 'o', al: 160, ar: 160, feet: 1};
const NONE: OtterLook = {};
/** seven patches: two rows of three, and one below. The seventh comes first, so that it hangs from behind. */
const seven = (f: (i: number) => Partial<Cell> = () => ({})): Cell[] => ([[0, 2], [0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]] as P[]).map(([c, r], i) => ({c, r, tiny: i === 0, ...f(i)}));
/** four and a straight tail of five behind the lower row; the smallest is on the tip */
const tailed = (f: (i: number, c: number, r: number) => Partial<Cell> = () => ({})): Cell[] => ([[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1]] as P[]).map(([c, r], i) => ({c, r, n: i > 3 ? 2 : Math.max(c, r), tiny: i === 8, ...f(i, c, r)}));
const squeeze = (t: number, a: number, k = 0.05) => 1 + k * Math.sin((t - a) * 26) * (t < a ? 0 : Math.exp(-(t - a) * 7));
const GULL: P = [1385, 768];

/* 0  Splash! Seven otters have just fallen off a flying carpet. The carpet is not sorry. He did it on purpose. But why? */
const POOL: [number, number][] = [[600, 930], [1290, 950], [840, 1000], [1120, 905], [440, 985], [1480, 1000], [975, 950]];
const S0: React.FC<T> = ({t}) => {
  const a = wd(0, 'Splash'), hit = (i: number) => a + 0.02 + i * 0.19, bag = a + 1.98, up = wd(0, 'flying') - 0.3, sorry = wd(0, 'sorry') - 0.15, pur = wd(0, 'purpose') - 0.1, why = wd(0, 'But') - 0.1;
  const v = fly(t, [[0, 960, 700, 1.16], [bag, 960, 735, 1.24], [up, 960, 735, 1.27], [up + 0.55, 960, 300, 1.3], [pur - 0.5, 960, 290, 1.36], [pur + 0.2, 950, 260, 1.7], [why, 950, 250, 1.75], [why + 0.45, 862, 135, 2.9], [LE(0) + 0.7, 862, 135, 3.05]]);
  const m = flat(810, mix(-420, 210, pr(t, up, up + 0.6, eo)) + sn(t, 2.6) * 10, 100, {t, wave: 6, w: 3, h: 3, a: sn(t, 3.4) * 2});
  const dust = t > pur - 0.25 && t < why, q = Math.sin(t * 15) * 26;
  return (
    <g><Paint />
      <Set id="pool" v={v} blur={cl((v.z - 1.7) / 0.8)}>
        {/* his shadow: one patch sticks out */}
        <g transform={`translate(${mix(-140, 30, pr(t, 0, 2.6, lin))} 0)`} opacity={0.22 * (1 - pr(t, 2.2, 3))}><path d="M760 905H1130L1150 985H890L902 1020H740Z" fill="#17507a" /></g>
        <Shimmer t={t} y0={850} y1={1060} x0={250} x1={1700} n={26} c="#ffffff" o={0.5} />
        {POOL.map(([x, y], i) => i).sort((p, q2) => POOL[p][1] - POOL[q2][1]).map((i) => {
          const [x, y] = POOL[i], h = hit(i), p = (t - h + 0.64) / 0.64, head = popIn(t, h + 0.75 + i * 0.03, 0.35);
          return (
            <g key={i}>
              {p > 0 && p < 1 && <Otter t={t} x={x} y={mix(-160, y - 30, p * p)} s={1.75} a={sn(t, 0.5, i * 0.3) * 14} seed={i + 2} tiny={i === 6} k={{...FALL, al: 150 + sn(t, 0.16, i) * 18, ar: 150 - sn(t, 0.16, i) * 18}} />}
              {head > 0 && <Swimmer t={t} x={x} y={y} s={1.75} up={head} seed={i + 2} tiny={i === 6} k={i === 6 ? {eye: 'happy', mouth: 'open'} : t < h + 1.6 ? {eye: 'dizzy', mouth: 'open'} : {...LOOKUP, mouth: 'smile', lx: (960 - x) / 700}} />}
              <Splash t={t} a={h} x={x} y={y} s={i === 6 ? 0.8 : 1.35} seed={i * 3} />
            </g>
          );
        })}
        {/* a pause, and one more small plop: a suitcase */}
        {t > bag - 0.5 && (() => { const p = cl((t - bag + 0.5) / 0.5), y = t < bag ? mix(-160, 1000, p * p) : 1000 + Math.sin((t - bag) * 5) * 14 * Math.exp(-(t - bag)) ; return <g transform={`translate(705 ${y}) rotate(${sn(t, 2.2) * 8}) scale(2)`}><path d="M-6 -14v-7h12v7" fill="none" stroke={LINE} strokeWidth={3} /><rect x={-17} y={-14} width={34} height={t < bag ? 25 : 16} rx={4} fill="#e4583f" stroke={LINE} strokeWidth={2.6} /><path d={`M-8 -14v${t < bag ? 25 : 16}M8 -14v${t < bag ? 25 : 16}`} stroke="#fff8e4" strokeWidth={2.6} />{t > bag && <path d="M-24 3Q0 11 24 3" stroke="#f4fdff" strokeWidth={4} fill="none" />}</g>; })()}
        <Splash t={t} a={bag} x={705} y={1000} s={0.45} n={6} />
        {/* dry, high above, and not sorry */}
        <Carpet t={t} m={m} cells={seven(() => ({ot: null}))} w={3} h={2} fs={1.05} face={{
          lx: kf(t, [[up, 0.2], [sorry - 0.2, 0.2], [sorry, 0.95], [pur - 0.35, 0.95], [pur - 0.1, 0]]), ly: kf(t, [[up, 0.9], [sorry - 0.2, 0.9], [sorry, -0.7], [pur - 0.35, -0.6], [pur - 0.1, 0]]),
          stare: t > why, lid: kf(t, [[pur, 0.1], [pur + 0.3, 0.42], [why, 0.42], [why + 0.2, 0.2]]), brow: [0, pr(t, why + 0.12, why + 0.36, back) * 0.8], wag: bump(t, sorry, pur) + bump(t, pur, why), smile: pr(t, pur, pur + 0.3)}} />
        {t > up + 0.3 && <g>
          {(() => { const p0 = m(1.35, 2.02), p1 = m(2.85, 2.02), c: P = [1030, 482]; const k = pr(t, pur - 0.3, pur, eio) * (1 - pr(t, why, why + 0.25)); return <g>
            <Cord x={p0[0]} y={p0[1]} tx={mix(p0[0] - 26, c[0] - 26 + (dust ? q : 0), k)} ty={mix(p0[1] + 40, c[1] + 10, k)} a={mix(8, -70, k)} s={0.8} /><Cord x={p1[0]} y={p1[1]} tx={mix(p1[0] + 26, c[0] + 34 - (dust ? q : 0), k)} ty={mix(p1[1] + 40, c[1] + 6, k)} a={mix(-8, 70, k)} s={0.8} />
            {dust && [0, 1, 2, 3, 4].map((i) => { const e = (t * 1.7 + i / 5) % 1; return <circle key={i} cx={c[0] + (rnd(i) - 0.5) * 190 * e} cy={c[1] + 26 + e * 70} r={8 + 15 * e} fill="#fffdf2" stroke="#cbbf9f" strokeWidth={2} opacity={(1 - e) * 0.9} />; })}
          </g>; })()}
        </g>}
      </Set>
    </g>
  );
};

/* 1  This is Carpet Airport, this morning. Every otter brings one square patch. That is the ticket. The patches click together, and up goes Sir Fringe. */
const Ticket: React.FC<{x: number; y: number; s: number; l: number; a?: number; stamp?: number}> = ({x, y, s, l, a = 0, stamp = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s / 100})`} strokeLinejoin="round"><rect x={-50} y={-50} width={100} height={100} rx={7} fill={LAYER[l]} stroke={LINE} strokeWidth={4} /><rect x={-39} y={-39} width={78} height={78} rx={4} fill="#ffffff" fillOpacity={0.25} stroke="#fff8e4" strokeWidth={3.4} strokeDasharray="8 6" />{stamp > 0 && <g transform="rotate(-9)" opacity={0.95}><rect x={-21} y={-21} width={42} height={42} rx={5} fill="none" stroke="#b5301c" strokeWidth={6} /><path d="M-10 1l8 9l14 -19" fill="none" stroke="#b5301c" strokeWidth={6} strokeLinecap="round" /></g>}</g>
);
const S1: React.FC<T> = ({t}) => {
  const board = wd(1, 'Carpet') - 0.35, every = wd(1, 'Every') - 0.25, patch = wd(1, 'square') - 0.1, tick = wd(1, 'That') - 0.3, hit = wd(1, 'the') - 0.02, nose = wd(1, 'ticket') + 0.14, join = wd(1, 'click') - 0.36, click = wd(1, 'click') + 0.05, up = wd(1, 'up') - 0.15, bow = wd(1, 'Fringe') - 0.05;
  const v = fly(t, [[L(1) - 0.4, 960, 560, 1.1], [board + 0.5, 960, 540, 1.04], [every, 960, 560, 1.06], [every + 0.7, 1085, 800, 1.72], [tick, 1100, 800, 1.8]]);
  const mv = (t - 9) * 95;
  if (t < tick) return (
    <g><Paint />
      <Set id="terrace" v={v} blur={cl((v.z - 1.55) / 0.6)}>
        <Gull t={t} x={GULL[0]} y={GULL[1]} lx={-0.5} />
        <Kid t={t} id="leelaflags" x={330} y={985} gh={470} mood="happy" lx={0.5} lean={sn(t, 1.4) * 3} />
        <Board t={t} a={board} x={960} y={215} s={92}>Carpet Airport</Board>
        {/* the luggage belt: everybody has a patch and a tiny suitcase */}
        <rect x={-120} y={905} width={2200} height={66} rx={33} fill="url(#belt)" stroke={LINE} strokeWidth={6} />
        {[...Array(30)].map((_, i) => <path key={i} d={`M${((i * 80 + mv) % 2400) - 200} 909v26`} stroke="#8aa2b8" strokeWidth={5} />)}
        {[...Array(12)].map((_, i) => <circle key={i} cx={i * 180 - 30} cy={950} r={13} fill="#dfe7ee" stroke={LINE} strokeWidth={4.5} />)}
        {[-1, 0, 1, 2, 3, 4, 5, 6].map((i) => {
          const x = 100 + i * 245 + mv - 260, small = i === 3, lift = popIn(t, patch + (i % 3) * 0.12, 0.35), fall = small ? pr(t, patch + 0.45, patch + 0.8, ei) : 0, s = 1.55;
          return (
            <g key={i}>
              <Otter t={t} x={x} y={small ? 872 : 838 - bump(t, patch + (i % 3) * 0.12, patch + 0.4) * 12} s={s} seed={i + 4} tiny={small} a={small ? -28 * fall : 0} k={{bag: true, eye: small && fall > 0.5 ? 'wide' : i % 3 ? 'open' : 'happy', mouth: small && fall > 0.5 ? 'o' : 'smile', al: mix(35, 165, cl(lift)), ar: 35, lx: 0.5}} />
              <Ticket x={small ? mix(mix(x - 58, x - 24, cl(lift)), x - 62, fall) : x + mix(-38, -42, cl(lift))} y={small ? mix(mix(866, 792, cl(lift)), 872, fall) : mix(858, 770, cl(lift))} s={64} l={[0, 1, 2, 3, 4, 5, 1, 2][(i + 8) % 8]} a={small ? fall * -75 : sn(t, 1.6, i * 0.2) * 5} />
            </g>
          );
        })}
      </Set>
    </g>
  );
  if (t < join) { // a stamp on the ticket, and a stamp on the nose
    const w = knock(knock(fly(t, [[tick, 960, 540, 1.04], [join, 990, 520, 1.12]]), t, hit, 14), t, nose, 14);
    const sx = kf(t, [[tick, 900], [hit - 0.3, 745], [hit, 745], [hit + 0.07, 760], [nose - 0.09, 1040], [nose, 1040], [nose + 0.12, 1060], [join, 1500]]), sy = kf(t, [[tick, -60], [hit - 0.3, 190], [hit - 0.13, 190], [hit, 560], [hit + 0.07, 330], [nose - 0.09, 170], [nose, 425], [nose + 0.12, 120], [nose + 0.3, -120], [join, -300]]);
    return (
      <g><Paint />
        <Set id="terrace" v={w} blur={1}>
          <Glow x={1000} y={520} r={620} c="#fffbe0" o={0.7} />
          <Otter t={t} x={1040} y={600} s={8.4} seed={11} sy={1 - 0.1 * bump(t, nose, nose + 0.25)} k={{al: 62, ar: 28, eye: t > nose ? 'wide' : 'happy', lx: t > nose ? 0 : -0.7, ly: t > nose ? 0.9 : 0.5, mouth: t > nose ? 'o' : 'smile', stamp: t > nose ? 1 : 0}} />
          <Ticket x={745} y={680} s={300} l={0} a={-6 + bump(t, hit, hit + 0.25) * -5} stamp={t > hit ? 1 : 0} />
          <Cord x={1150} y={-420} tx={sx + 10} ty={sy - 104} s={2} a={t > hit + 0.05 && t < nose ? 14 : 4} sag={-60} />
          <g transform={`translate(${sx} ${sy})`} strokeLinejoin="round"><rect x={-20} y={-110} width={40} height={70} rx={14} fill="#c98034" stroke={LINE} strokeWidth={7} /><rect x={-70} y={-48} width={140} height={34} rx={10} fill="#e9a95a" stroke={LINE} strokeWidth={7} /><rect x={-60} y={-16} width={120} height={14} fill="#b5301c" stroke={LINE} strokeWidth={5} /></g>
          <Click t={t} a={hit} x={745} y={620} s={1.6} /><Click t={t} a={nose} x={1040} y={510} s={1.5} />
        </Set>
      </g>
    );
  }
  if (t < up - 0.35) { // two patches find each other
    const g = kf(t, [[join, 260], [click - 0.2, 320], [click, 0]], ei), w = knock(fly(t, [[join, 960, 540, 1.03], [up, 960, 540, 1.1]]), t, click, 20), q = squeeze(t, click, 0.06);
    return (
      <g><Paint />
        <Set id="floor" v={w} blur={0.6}>
          {[-1, 1].map((d) => <g key={d} transform={`translate(${960 + d * (g + 385 * q)} 560) scale(${q} ${2 - q})`}>
            <rect x={-375} y={-345} width={770} height={730} rx={30} fill="#5d4d7c" opacity={0.2} />
            <Patches t={t} m={flat(-385, -385, 770)} cells={[{c: 0, r: 0, n: d < 0 ? 0 : 1, ot: t > click ? {...JOY, al: d > 0 ? 100 : 30, ar: d > 0 ? 30 : 100} : {lx: -d, eye: 'open', al: d > 0 ? 80 : 30, ar: d > 0 ? 30 : 80, ly: 0}, seed: d < 0 ? 9 : 14}]} fringe={false} />
          </g>)}
          {t > click && [...Array(9)].map((_, i) => <path key={i} d={`M930 ${215 + i * 86}L990 ${250 + i * 86}M990 ${215 + i * 86}L930 ${250 + i * 86}`} stroke="#fff8e4" strokeWidth={11} strokeLinecap="round" opacity={pr(t, click + i * 0.03, click + 0.08 + i * 0.03)} />)}
          <Click t={t} a={click} x={960} y={400} s={2.4} n={16} /><Click t={t} a={click + 0.05} x={960} y={760} s={1.8} />
        </Set>
      </g>
    );
  }
  // up he goes, and bows
  const U = 230, y = kf(t, [[up - 0.35, 1150], [up, 1120], [bow - 0.1, 400], [bow + 0.2, 380]], eio), b = bump(t, bow, bow + 0.75);
  const w = fly(t, [[up - 0.4, 960, 560, 1.03], [LE(1) + 0.7, 960, 540, 1.1]]), m = flat(845, y, U, {t, wave: 4, a: b * 22, sy: 1 - b * 0.12});
  return (
    <g><Paint />
      <Set id="terrace" v={w}>
        <Gull t={t} x={GULL[0]} y={GULL[1]} lx={-0.5} />
        <Kid t={t} id="leelaflags" x={330} y={1000} gh={500} mood="happy" lx={0.7} ly={-0.3} lean={sn(t, 1.4) * 3} />
        <Under x={960} y={985} w={150} o={0.24 * pr(t, up, bow)} />
        <Carpet t={t} m={m} cells={[{c: 0, r: 0, ot: b > 0.3 ? {eye: 'wide', mouth: 'o', al: 95, ar: 95} : {eye: 'happy', al: 40, ar: 150}, seed: 11, oa: -b * 14}]} w={1} h={1} fs={1.35} face={{happy: b > 0.35 ? 1 : 0, smile: 1, wag: b, lx: 0, ly: 0.3}} />
      </Set>
    </g>
  );
};

/* 2  He has one rule. "No square, no sky!" One patch is a square. Up! Three more otters come. Four patches, two by two. A square again. Up! */
const S2: React.FC<T> = ({t}) => {
  const no = wd(2, 'No') - 0.05, sky = wd(2, 'sky') - 0.05, one = wd(2, 'One', 2) - 0.3, sq = wd(2, 'square', 2) - 0.1, up1 = wd(2, 'Up') - 0.05, three = wd(2, 'Three') - 0.12, four = wd(2, 'Four') - 0.08, two = wd(2, 'two') - 0.05, by = wd(2, 'two', 2) + 0.05, again = wd(2, 'again') - 0.1, up2 = wd(2, 'Up', 2) - 0.05;
  if (t < one) {
    const w = fly(t, [[L(2) - 0.4, 940, 540, 1.06], [no, 920, 500, 1.1], [one, 900, 480, 1.2]]), y = 380 + sn(t, 2.4) * 8, m = flat(845, y, 230, {t, wave: 4, shiver: 3 * bump(t, sky, sky + 0.4)});
    const f = pr(t, no - 0.4, no - 0.1, back), g = Math.sin((t - no) * 11) * 26 * (t > no && t < one ? 1 : 0), c = m(1, 0.1);
    return (
      <g><Paint />
        <Set id="terrace" v={w}>
          <Gull t={t} x={GULL[0]} y={GULL[1]} lx={-0.5} />
          <Kid t={t} id="leelaflags" x={330} y={1000} gh={500} mood={t > no ? 'calm' : 'happy'} was="happy" since={no} lx={0.8} ly={-0.2} />
          <Under x={960} y={985} w={150} />
          <Carpet t={t} m={m} cells={[{c: 0, r: 0, ot: t > no ? {lx: sn(t, 1.1) * 0.9, ly: -0.6, mouth: 'flat'} : NONE, seed: 11}]} w={1} h={1} fs={1.35} tassels={false} face={{lid: kf(t, [[no - 0.2, 0.1], [no, 0.42]]), la: 14 * pr(t, no - 0.2, no), wag: t > no && t < sky + 0.5 ? 1 : 0, brow: [0.3, 0.3]}} />
          {/* one tassel, wagged like a finger */}
          <Cord x={c[0]} y={c[1]} tx={mix(c[0] + 30, c[0] + 150 + g, f)} ty={mix(c[1] + 60, c[1] - 110 + Math.abs(g) * 0.3, f)} a={mix(0, 180 + g * 0.8, f)} s={1.1} />
        </Set>
      </g>
    );
  }
  if (t < three) { // the smallest airline in the world
    const g = t - up1, y = 392 - (g > 0 ? 9000 * g * g * 0.5 : -24 * pr(t, up1 - 0.3, up1)), w = fly(t, [[one, 960, 560, 1.05], [up1, 960, 545, 1.12]], 0.5), U = 500, m = flat(710, y, U, {t, wave: 3, sy: g > 0 ? 1.08 : 1 - 0.05 * pr(t, up1 - 0.3, up1)});
    const side = [0, 1, 2, 3].map((i) => pr(t, sq - 0.35 + i * 0.13, sq - 0.18 + i * 0.13)), e: [P, P][] = [[[0, 0], [1, 0]], [[1, 0], [1, 1]], [[1, 1], [0, 1]], [[0, 1], [0, 0]]];
    return (
      <g><Paint />
        <Set id="terrace" v={w} blur={0.8}>
          <Glow x={960} y={560} r={700} c="#fffbe0" o={0.6} />
          {g > 0 && <Speed t={t} up o={0.8} />}
          {y > -1500 && <g>
            <Carpet t={t} m={m} cells={[{c: 0, r: 0, ot: {eye: g > -0.1 ? 'happy' : 'open', ly: -0.5, mouth: g > -0.1 ? 'open' : 'smile', al: 28, ar: mix(28, 150, pr(t, sq, sq + 0.2, back))}, seed: 11}]} w={1} h={1} fs={1.95} face={{smile: 1, ly: 0.7, lx: 0.2, happy: t > sq ? 1 : 0}} />
            {e.map(([p, q], i) => { const A = m(...p), B = m(...q), k = side[i]; return k > 0 && g < 0 && <path key={i} d={`M${A[0]} ${A[1]}L${mix(A[0], B[0], k)} ${mix(A[1], B[1], k)}`} stroke="#ffffff" strokeWidth={20} strokeLinecap="round" opacity={0.95} />; })}
          </g>}
          {g > 0.05 && [0, 1, 2, 3, 4, 5].map((i) => { const e2 = cl(g * 2.2); return <circle key={i} cx={960 + (i - 2.5) * (90 + 130 * e2)} cy={960 - Math.sin(e2 * 3) * 40} r={(40 + 50 * e2) * (1 - e2)} fill="#fffdf2" stroke="#d9cba6" strokeWidth={3} />; })}
        </Set>
        <FlipBoard t={t} a={sq - 0.45} b={up1 + 0.35} x={1560} y={165} s={104} flaps={[{c: LAYER[0], v: [[sq, '1']]}]} />
      </g>
    );
  }
  const U = 190, g = t - up2, arrive = (i: number) => three + 0.35 + i * 0.33;
  const y0 = kf(t, [[three - 0.2, -500], [three + 0.32, 350]], back) + sn(t, 2.4) * 6, y = y0 - (g > 0 ? 6500 * g * g : -30 * pr(t, up2 - 0.3, up2));
  const m = flat(770, y, U, {t, wave: 4, w: 2, h: 2, sy: squeeze(t, arrive(2) + 0.3, 0.05)}), w = knock(fly(t, [[three, 960, 540, 1.04], [four, 960, 540, 1.1], [LE(2) + 0.6, 960, 530, 1.14]]), t, arrive(2) + 0.32, 10);
  const spots: P[] = [[1, 0], [0, 1], [1, 1]];
  const cells: Cell[] = [{c: 0, r: 0, ot: {eye: g > -0.1 ? 'happy' : 'open', lx: t < four ? 0.8 : 0}, seed: 11, glow: Math.max(bump(t, two, two + 0.55), 0), hop: bump(t, two, two + 0.4) * 0.5}, ...spots.map(([c, r], i): Cell => {
    const p = pr(t, arrive(i) - 0.12, arrive(i) + 0.3, eio), h = (1 - p) * 2.6; // each swings round the corner of the first patch
    return {c, r, tiny: i === 2, x: Math.sin(p * 3.14) * 0.9 + h * 2.2, y: (1 - p) * -1.6 * (i === 1 ? -1.1 : 1), a: (1 - p) * -150, ot: g > -0.1 ? JOY : {eye: p < 0.98 ? 'wide' : 'happy', mouth: p < 0.98 ? 'open' : 'smile', al: p < 1 ? 120 : 24, ar: p < 1 ? 120 : 24}, glow: Math.max(r === 0 ? bump(t, two, two + 0.55) : 0, c === 1 ? bump(t, by, by + 0.6) : 0), hop: Math.max(r === 0 ? bump(t, two, two + 0.4) : 0, c === 1 ? bump(t, by, by + 0.45) : 0) * 0.5};
  })];
  return (
    <g><Paint />
      <Set id="terrace" v={w}>
        <Gull t={t} x={GULL[0]} y={GULL[1]} lx={-0.5} shock={bump(t, up2 + 0.05, up2 + 0.7)} />
        <Kid t={t} id="leelaflags" x={330} y={1000} gh={500} mood="happy" lx={0.8} ly={t > up2 ? -1 : -0.2} lean={sn(t, 1.4) * 2 - 7 * bump(t, up2 + 0.05, up2 + 0.9)} />
        <Under x={960} y={985} w={g > 0 ? Math.max(0, 210 - g * 400) : 210} />
        {y > -1100 && <Carpet t={t} m={m} cells={cells} w={2} h={2} tassels={t > arrive(2) + 0.3} fs={1.35} face={{lx: t < four ? 0.8 : 0, ly: t < four ? 0.6 : 0.2, happy: t > again ? 1 : 0, smile: pr(t, four, four + 0.3), lid: 0.12}} />}
        {spots.map(([c, r], i) => { const p = m(c + (i === 0 ? 0 : 0.5), r + (i ? 0 : 0.5)); return <Click key={i} t={t} a={arrive(i) + 0.28} x={p[0]} y={p[1]} s={1} />; })}
        {g > 0 && <g opacity={0.9}><Speed t={t} up n={10} /></g>}
      </Set>
      <FlipBoard t={t} a={three} x={1520} y={165} s={92} flaps={sumFlaps(2, (l) => (l ? arrive(2) : 0), [[four, '4']])} />
    </g>
  );
};

/* 3  "Three worked," says Rohan. "So add three again!" Four and three is seven. But now one patch sticks out, like a tongue. "No square, no sky!" Splash! "Again!" says the smallest otter. */
const S3: React.FC<T> = ({t}) => {
  const so = wd(3, 'So') - 0.05, add = wd(3, 'three', 2) - 0.1, four = wd(3, 'Four') - 0.25, is7 = wd(3, 'seven') - 0.08, but = wd(3, 'But') - 0.2, out = wd(3, 'out') - 0.2, ton = wd(3, 'tongue') - 0.1, no = wd(3, 'No') - 0.05, sky = wd(3, 'no', 2) - 0.05, spl = wd(3, 'Splash'), ag = wd(3, 'Again', 2) - 0.05, says = wd(3, 'says', 2) - 0.1;
  if (t < four) {
    const w = fly(t, [[L(3) - 0.4, 1130, 580, 1.15], [so, 1140, 578, 1.18], [four, 1140, 575, 1.21]]), m = flat(690, 400 + sn(t, 2.4) * 8, 150, {t, wave: 4, w: 2, h: 2});
    return (
      <g><Paint />
        <Set id="terrace" v={w}>
          <Gull t={t} x={1210} y={768} lx={0.6} flip />
          <Under x={840} y={985} w={170} />
          <Carpet t={t} m={m} cells={square(2, () => ({ot: {lx: 0.9, ly: 0}}))} w={2} h={2} fs={1.15} face={{lx: 0.95, ly: 0.2, brow: [0, pr(t, add, add + 0.25, back)]}} />
          <Kid t={t} id="rohanthree" x={1470} y={1010} gh={590} mood="happy" was="happy2" since={so} lx={-0.6 + pr(t, so + 0.4, so + 0.6) * 0.6} lean={kf(t, [[L(3), 0], [L(3) + 0.25, -3], [so, 0], [add, -5], [add + 0.5, -1]])} dip={0.03 * bump(t, add - 0.1, add + 0.3)} />
        </Set>
      </g>
    );
  }
  const arr = (i: number) => four + 0.2 + [2, 0, 0, 0, 0, 0, 1][i] * 0.27;
  if (t < but) { // from straight above: rows of three, three and one
    const w = knock(fly(t, [[four, 960, 560, 1.03], [but, 960, 570, 1.12]]), t, arr(0) + 0.3, 9), m = flat(680, 370, 185, {t, wave: 3, w: 3, h: 3});
    const start: Record<number, P> = {0: [0, 4], 3: [6, 0], 6: [6, 1]};
    return (
      <g><Paint />
        <Set id="floor" v={w}>
          <Things t={t} />
          <Carpet t={t} m={m} shadow={[26, 40]} cells={seven((i) => { const s = start[i], a = i === 3 ? arr(1) : i === 6 ? arr(6) : arr(0), p = s ? pr(t, a - 0.1, a + 0.28, eio) : 1; return {x: s ? (1 - p) * s[0] : 0, y: s ? (1 - p) * s[1] : 0, ot: s && p < 1 ? {eye: 'wide', mouth: 'open', al: 110, ar: 110} : {lx: 0, ly: 0}, hop: bump(t, is7 + i * 0.03, is7 + 0.4 + i * 0.03) * 0.5}; })} w={3} h={2} tassels={t > arr(1) + 0.25} fs={1.2} face={{lx: 0.5, ly: 0.9, lid: 0.15}} />
          {[3, 6, 0].map((i) => { const p = m(i === 0 ? 0.5 : 2, i === 3 ? 0.5 : i === 6 ? 1.5 : 2); return <Click key={i} t={t} a={(i === 3 ? arr(1) : i === 6 ? arr(6) : arr(0)) + 0.26} x={p[0]} y={p[1]} />; })}
        </Set>
        <FlipBoard t={t} a={four - 0.5} b={1e9} x={1430} y={130} s={92} flaps={[{v: [[0, '4']]}, {op: true, v: [[arr(1), '+']]}, {c: LAYER[2], v: [[arr(1), '3']]}, {op: true, v: [[is7, '=']]}, {v: [[is7, '7']]}]} />
      </g>
    );
  }
  if (t < spl - 0.22) { // a carpet sticking its tongue out
    const w = fly(t, [[but, 1000, 540, 1.1], [out, 1000, 574, 1.13], [no, 1005, 574, 1.15], [sky, 1000, 574, 1.15], [spl, 1000, 572, 1.13]]);
    const y = kf(t, [[but, -0.8], [out, -0.8], [out + 0.16, 0.16], [out + 0.3, 0], [ton - 0.24, 0], [ton - 0.12, -0.82], [ton, -0.82], [ton + 0.14, 0.2], [ton + 0.3, 0]], eio);
    const m = flat(735, 330, 150, {t, wave: 4, w: 3, h: 2, shiver: 17 * pr(t, sky, sky + 0.2, eo), a: Math.sin(t * 38) * 3.5 * pr(t, sky, sky + 0.2)}), flop = Math.sin((t - ton) * 11) * 12 * Math.exp(-Math.max(0, t - ton) * 1.6) * (t > ton ? 1 : 0), deadly = t > no - 0.1;
    return (
      <g><Paint />
        <Set id="terrace" v={w}>
          <Gull t={t} x={450} y={GULL[1]} flip lx={-0.6} shock={bump(t, no, sky + 1.2)} />
          <Under x={960} y={985} w={230} />
          <Kid t={t} id="rohanshock" x={1560} y={1000} gh={500} flip mood={t > no ? 'shock' : 'worry'} was="worry" since={no} lx={0.6} lean={kf(t, [[but, -1], [out, -1], [out + 0.18, -7], [ton - 0.1, -3], [ton + 0.18, -9], [no, -5], [sky, -3], [sky + 0.3, -8]])} />
          <Carpet t={t} m={m} cells={seven((i) => ({...(i === 0 ? {y, a: flop, k: 1 + 0.12 * bump(t, ton, ton + 0.3)} : {}), ot: i === 0 ? {eye: 'happy', mouth: 'open', al: deadly ? 160 : 60, ar: deadly ? 160 : 60} : deadly ? {eye: 'wide', mouth: 'o', al: 90, ar: 90} : {ly: 0.9, lx: i % 3 === 1 ? 0 : -0.6}}))} w={3} h={2} fs={1.2} face={{lx: deadly ? 0 : -0.1, ly: deadly ? 0.1 : 1, wide: t > out && t < no - 0.1 ? 0.8 : 0, lid: deadly ? 0.45 : 0.05, la: deadly ? 20 : 0, brow: deadly ? [0, 0] : [0.8, 0.8], wag: deadly ? 1 : 0}} />
        </Set>
      </g>
    );
  }
  // seven otters, seven arcs, one fountain
  const w = knock(fly(t, [[spl - 0.3, 960, 620, 1.1], [spl + 0.6, 960, 660, 1.16], [ag - 0.15, 975, 860, 1.7], [ag + 0.15, 975, 840, 2.6], [says, 975, 830, 2.5], [says + 0.6, 960, 760, 1.4], [LE(3) + 0.7, 960, 750, 1.36]]), t, spl + 0.06, 24), jump = pr(t, ag + 0.22, ag + 0.5, back);
  return (
    <g><Paint />
      <Set id="pool" v={w} blur={cl((w.z - 1.8) / 0.8)}>
        <Shimmer t={t} y0={850} y1={1060} x0={250} x1={1700} n={26} c="#ffffff" o={0.5} />
        {POOL.map(([x, y], i) => i).sort((p, q) => POOL[p][1] - POOL[q][1]).map((i) => {
          const [x, y] = POOL[i], h = spl + 0.02 + i * 0.03, p = (t - h + 0.42) / 0.42, me = i === 6, head = me ? 0.74 * pr(t, spl + 0.34, spl + 0.58, eo) + 0.66 * jump : popIn(t, says + i * 0.06, 0.35);
          return (
            <g key={i}>
              {p > 0 && p < 1 && <Otter t={t} x={mix(960, x, p)} y={mix(-60, y - 30, p * p) - Math.sin(p * 3.14) * 160} s={1.75} a={(x - 960) * 0.05 + p * 30} seed={i + 2} tiny={me} k={FALL} />}
              {me && t > ag && <Splash t={t} a={ag + 0.2} x={x} y={y} s={0.7} n={8} />}
              {head > 0 && <Swimmer t={t} x={x} y={y} s={1.75} up={head} seed={i + 2} tiny={me} k={me ? (jump > 0.3 ? {...JOY, al: 160 + sn(t, 0.3) * 12, ar: 160 - sn(t, 0.3) * 12} : {eye: 'open', lx: sn(t, 1.4) * 0.6, ly: -0.2}) : {...JOY, eye: t < says + 0.5 + i * 0.06 ? 'dizzy' : 'happy', lx: (975 - x) / 600}} />}
              <Splash t={t} a={h} x={x} y={y} s={1.5} seed={i * 3} />
            </g>
          );
        })}
        <Splash t={t} a={spl + 0.05} x={960} y={985} s={3.6} n={34} seed={5} />
        {t > ag - 0.4 && t < ag + 0.3 && <g><Spark x={995} y={905} r={15 * bump(t, ag - 0.35, ag + 0.1)} c="#ffffff" /></g>}
      </Set>
    </g>
  );
};

/* 4  So they go back to four, and add five. All in a line. Oh, dear. Now Sir Fringe has a tail. And he wants to catch it. */
const S4: React.FC<T> = ({t}) => {
  const four = wd(4, 'four') - 0.05, add = wd(4, 'add') - 0.1, five = wd(4, 'five') + 0.12, line = wd(4, 'All') - 0.05, oh = wd(4, 'Oh') - 0.1, dear = wd(4, 'dear') + 0.1, now = wd(4, 'Now') - 0.15, tail = wd(4, 'tail') - 0.15, and = wd(4, 'And', 2) - 0.05, wants = wd(4, 'wants') - 0.1, cat = wd(4, 'catch') - 0.1;
  const U = 120, X = 480, Y = 680, wag = pr(t, oh, oh + 0.35) * mix(0.55, 1, pr(t, tail - 0.2, tail + 0.1));
  const v = fly(t, [[L(4) - 0.4, 965, 610, 1.03], [add, 965, 630, 1.06], [line, 970, 635, 1.08], [oh - 0.1, 970, 635, 1.08], [oh + 0.4, 700, 640, 1.75], [now + 0.4, 720, 650, 1.75], [tail + 0.1, 1040, 640, 1.13], [and + 0.4, 1030, 620, 1.12], [cat, 700, 620, 1.5], [LE(4) + 0.4, 960, 560, 1.05]]);
  const f0 = flat(X, Y, U, {t, wave: 4, w: 7, h: 2}), curl = pr(t, cat + 0.05, LE(4) + 0.35, eio), r0 = ring(900, 560, 116, -2.2 - curl * 3), crouch = bump(t, wants, cat + 0.15);
  const m: M = (u, q) => { const a = f0(u, q), b = r0(u, q); return [mix(a[0], b[0], curl), mix(a[1], b[1], curl) + crouch * 16]; };
  const slide = (1 - pr(t, add + 0.1, five, eio)) * 1.05, there = pr(t, add - 0.3, add - 0.05);
  const cells = tailed((i, c, r) => {
    const w0 = i > 3 ? (c - 1) * 0.13 * Math.sin(t * 10.5 - c * 0.55) * wag * (1 - curl) : 0, h = i > 3 ? line + 0.1 + (c - 2) * 0.13 : 0;
    return {x: i > 3 ? slide : 0, y: w0, a: i > 3 ? Math.cos(t * 10.5 - c * 0.55) * 9 * wag * (1 - curl) : 0, hop: Math.max(i > 3 ? bump(t, h, h + 0.35) * 0.6 : 0, i < 4 ? bump(t, four + i * 0.07, four + 0.35 + i * 0.07) * 0.5 : 0),
      ot: curl > 0.3 ? {eye: 'wide', mouth: 'o', al: 110, ar: 110} : t > oh ? (i === 8 ? {...JOY} : i > 3 ? {eye: 'wide', mouth: 'o', al: 100, ar: 100} : {lx: 0.9, mouth: 'flat'}) : i < 4 ? {mouth: 'flat', ly: -0.1} : {eye: 'happy'}};
  });
  const face = kf(t, [[oh + 0.25, 0], [dear + 0.2, 0.95], [now + 0.15, 0.95], [now + 0.35, 0], [now + 0.85, 0], [now + 1.1, 1]]);
  return (
    <g><Paint />
      <Set id="terrace" v={v}>
        <Gull t={t} x={345} y={GULL[1]} flip lx={-0.6 * Math.cos(t * 4)} shock={bump(t, cat, cat + 1.5)} />
        <Under x={mix(690, 900, cl(there))} y={990} w={mix(170, 440, there)} />
        <Carpet t={t} m={m} cells={there > 0 ? cells.filter((_, i) => i < 4 || t > add - 0.6) : cells.slice(0, 4)} w={2} h={2} fs={1.08} tassels={false} wet={1 - pr(t, add, oh)} face={{lx: t < oh ? 0.7 * pr(t, add - 0.2, add) : face, ly: t < oh ? 0.2 : face * 0.55, wide: t > now + 0.9 && t < wants ? 0.7 : 0, lid: t > wants ? 0.42 : 0.12, la: t > wants ? 12 : 0, brow: [0.7 * pr(t, dear, dear + 0.2), 0.7 * pr(t, dear, dear + 0.2)], wag: t > wants ? 1 : 0}} />
        <Click t={t} a={five} x={X + 2 * U} y={Y + 1.5 * U} s={1.2} />
        <Kid t={t} id={t < oh + 0.2 ? 'rohanplace' : 'rohanshock'} x={t < oh + 0.2 ? 1650 : 1690} y={1016} gh={560} flip={t >= oh + 0.2} mood={t < oh + 0.2 ? 'happy' : 'worry'} was={t < oh + 0.2 ? 'happy2' : 'happy'} since={t < oh ? add : oh + 0.2} lx={t < oh + 0.2 ? -0.5 : 0.7} ly={0.2} lean={t < oh + 0.2 ? kf(t, [[add - 0.35, 3], [add + 0.1, 3], [five - 0.1, -9], [five + 0.6, -3]]) : sn(t, 0.9) * 1.5} />
        {curl > 0.2 && <Speed t={t} o={curl * 0.5} n={8} />}
      </Set>
      <FlipBoard t={t} a={add - 0.5} b={oh} x={960} y={150} s={92} flaps={[{v: [[0, '4']]}, {op: true, v: [[five, '+']]}, {c: LAYER[2], v: [[five, '5']]}, {op: true, v: [[line + 0.75, '=']]}, {v: [[line + 0.75, '9']]}]} />
    </g>
  );
};

/* 5  Round and round he goes. Straight through the ice cream stall. Nine otters. Nine ice cream hats. "Again!" */
const S5: React.FC<T> = ({t}) => {
  const st = wd(5, 'Straight') - 0.3, hit = wd(5, 'ice') + 0.12, nine = wd(5, 'Nine') - 0.18, hats = wd(5, 'Nine', 2) - 0.02, ag = wd(5, 'Again') - 0.05;
  const spin = -(t - L(5)) * 11 - 5, dizzy = tailed((i) => ({ot: i === 8 ? JOY : {eye: i % 2 ? 'dizzy' : 'wide', mouth: 'o', al: 130, ar: 130}}));
  if (t < nine) {
    const run = t < st, X = run ? kf(t, [[L(5) - 0.4, 900], [L(5) + 0.5, 810], [L(5) + 1.1, 1160], [st - 0.2, 800], [st, 760]]) : kf(t, [[st, 420], [st + 0.25, 330], [hit, 1180], [hit + 0.42, 2300]], lin), Y = run ? 540 + sn(t, 1.1) * 50 : 610;
    const w = knock(run ? fly(t, [[L(5) - 0.4, 960, 560, 1.03], [st, 960, 560, 1.06]]) : fly(t, [[st, 940, 600, 1.05], [hit, 1080, 600, 1.16], [nine, 1100, 600, 1.12]]), t, hit, 40, 0.7), sq = 1 + bump(t, hit - 0.09, hit + 0.02) * 0.1;
    return (
      <g><Paint />
        <Set id="terrace" v={w} blur={run ? 0.5 : 0}>
          <Gull t={t} x={run ? GULL[0] : 700} y={GULL[1]} lx={sn(t, 0.57)} shock={0.4 + bump(t, hit - 0.1, hit + 0.8)} />
          {run && <g>
            <Kid t={t} id="leelalook" flip x={230} y={1010} gh={500} mood="shock" lx={cl((X - 900) / 400, -1, 1)} lean={sn(t, 0.57) * 4} />
            <Kid t={t} id="rohanshock" flip x={1700} y={1010} gh={510} mood="shock" lx={-cl((X - 900) / 400, -1, 1)} lean={-sn(t, 0.57) * 4} />
          </g>}
          {!run && t < hit && <g transform={`translate(1400 0) scale(${1 / sq} 1) translate(-1400 0)`}><Stall t={t} x={1400} y={985} s={0.98} /></g>}
          {!run && t >= hit && <g>
            <path d="M1200 985L1160 600M1600 985L1650 640" stroke={LINE} strokeWidth={21} /><path d="M1200 985L1160 600M1600 985L1650 640" stroke="#fffaf0" strokeWidth={13} />
            <path d="M1170 985L1190 870L1260 900L1330 840L1400 905L1480 850L1560 900L1626 860V985Z" fill="#ffb9c6" stroke={LINE} strokeWidth={6} strokeLinejoin="round" />
          </g>}
          <Under x={X} y={990} w={300} />
          {[0, 1, 2].map((i) => <path key={i} d={`M${X + Math.cos(spin + i * 2.1) * 370} ${Y + Math.sin(spin + i * 2.1) * 370}A370 370 0 0 1 ${X + Math.cos(spin + i * 2.1 + 1) * 370} ${Y + Math.sin(spin + i * 2.1 + 1) * 370}`} fill="none" stroke="#ffffff" strokeWidth={9} strokeLinecap="round" opacity={0.75} />)}
          <Carpet t={t} m={ring(X, Y, 116, spin)} cells={dizzy} w={2} h={2} fs={0.95} tassels={false} face={{lx: -0.9, ly: 0.2, wide: 0.6, lid: 0.05, wag: 1}} />
          <Bits t={t} a={hit} x={1370} y={700} />
        </Set>
      </g>
    );
  }
  // nine in a tidy row
  const w = knock(fly(t, [[nine, 960, 560, 1.03], [hats, 960, 560, 1.035], [ag - 0.42, 960, 565, 1.045], [ag - 0.12, 1428, 740, 1.65], [LE(5) + 0.8, 1428, 740, 1.7]]), t, nine + 0.02, 6), X = 600, Y = 420, m = flat(X, Y, 100, {t, wave: 5, w: 7, h: 2});
  const land = (i: number) => hats + 0.12 + (i < 8 ? i * 0.085 : 1.0);
  return (
    <g><Paint />
      <Set id="terrace" v={w}>
        {/* the hats fall from behind the board, never over its letters */}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
          const x = 328 + i * 158, me = i === 8, h = land(i), hop = me ? Math.abs(Math.sin(Math.max(0, t - ag) * 8)) * 34 * (t > ag ? 1 : 0) : 0, sq = 1 - 0.22 * bump(t, h, h + 0.2);
          return <g key={i}><ellipse cx={x} cy={me ? 962 : 974} rx={me ? 40 : 58} ry={9} fill="#6b5a86" opacity={0.25} />
            <Otter t={t} x={x} y={(me ? 928 : 912) - hop + (1 - sq) * 40} s={1.62} sy={sq} seed={i + 3} tiny={me} k={{al: me && t > ag ? 160 : 14, ar: me && t > ag ? 160 : 14, eye: t > h && t < h + 0.45 ? 'wide' : me && t > ag ? 'happy' : 'open', mouth: me && t > ag ? 'open' : 'flat', lx: t > ag + 0.1 && !me ? 0.95 : 0, ly: t > h - 0.25 && t < h ? -1 : 0, hat: t < h - 0.32 ? 0 : Math.max(0.0001, pr(t, h - 0.32, h, ei))}} />
          </g>;
        })}
        <g transform={`rotate(${-3 + sn(t, 3) * 0.6} 960 0)`}><Board t={t} a={-9} x={960} y={155} s={80}>Carpet Airport</Board>
          <path transform="translate(36 -14)" d="M1190 92C1196 60 1286 58 1296 92C1300 116 1284 124 1280 160C1276 176 1262 170 1262 150C1258 122 1246 118 1240 138C1236 150 1224 146 1222 130C1218 112 1190 116 1190 92Z" fill="url(#scoop0)" stroke={LINE} strokeWidth={5} /></g>
        <Gull t={t} x={GULL[0] + 60} y={GULL[1]} lx={-0.4} shock={bump(t, ag - 0.5, ag - 0.2)} hat={t > ag - 0.45} />
        <Under x={960} y={905} w={420} o={0.16} />
        <Carpet t={t} m={m} cells={tailed(() => ({ot: null}))} w={2} h={2} fs={0.98} tassels={false} face={{lx: 0.1, ly: 0.8, lid: 0.45, brow: [-0.2, 0.4]}} />
        {/* one on every corner */}
        {([[2, 0], [7, 1], [0.02, 0.1]] as P[]).map(([u, q], i) => { const p = m(u, q); return <Cone key={i} x={p[0]} y={p[1] - 14} s={0.8} up flavour={i} a={sn(t, 2, i * 0.3) * 4 + (i ? -10 : 8)} />; })}
      </Set>
    </g>
  );
};

/* 6  "Nine is the right number," says Leela, "but the wrong shape." So she bends the tail around the corner. Two down the side. Two along the bottom. One in the corner. Click! Three by three. Up! */
const S6: React.FC<T> = ({t}) => {
  const right = wd(6, 'right') - 0.2, wrong = wd(6, 'but') - 0.1, so = wd(6, 'So') - 0.1, bend = wd(6, 'bends') - 0.05, tail = wd(6, 'tail') - 0.2, round = wd(6, 'around') + 0.1, side = wd(6, 'Two') - 0.05, bot = wd(6, 'Two', 2) - 0.05, cor = wd(6, 'One') - 0.05, click = wd(6, 'Click'), tbt = wd(6, 'Three') - 0.1, up = wd(6, 'Up') - 0.05;
  const U = 112, X = 640, g = t - up, Y = 420 + sn(t, 2.6) * 6 - (g > 0 ? 6500 * g * g : 0);
  // the tail slides up one row, then folds twice, like on hinges: first down the side, then along the bottom
  const lift = pr(t, bend, bend + 0.35, eio), h1 = pr(t, tail, tail + 0.75, eio) * 90, h2 = pr(t, round, round + 0.8, eio) * 90, gap = 0.12 * (1 - pr(t, click - 0.1, click + 0.02, ei)) * pr(t, round + 0.8, side);
  const rot = (x: number, y: number, a: number): P => { const q = (a * Math.PI) / 180; return [x * Math.cos(q) - y * Math.sin(q), x * Math.sin(q) + y * Math.cos(q)]; };
  const place = (i: number): Partial<Cell> => { // i = 0..4 along the tail, measured from its first patch at column 2
    let p: P = rot(i, 0, h1), a = h1;
    if (i > 2) { const c = rot(2, 0, h1), d = rot(i - 2, 0, h1 + h2); p = [c[0] + d[0], c[1] + d[1]]; a = h1 + h2; }
    return {x: 2 + p[0] - (2 + i), y: mix(1, 0, lift) + p[1] - 1, a};
  };
  const m = flat(X, Y, U, {t, wave: 4, w: 3, h: 3, sx: squeeze(t, click, 0.07), sy: squeeze(t, click + 0.03, 0.07)}), wag = 0.6 * (1 - pr(t, so, bend)) * (1 - 0.6 * pr(t, right, right + 0.3));
  const lit = (i: number) => Math.max(i === 4 || i === 5 ? bump(t, side, side + 1.1) : 0, i === 7 || i === 8 ? bump(t, bot, bot + 1.4) : 0, i === 6 ? bump(t, cor, cor + 1.2) : 0, t > click ? 0.6 * bump(t, click, click + 0.6) : 0);
  const cells = tailed((i, c) => {
    const q = i > 3 ? place(i - 4) : {}, h = right + 0.05 + i * 0.1, w0 = i > 3 ? (c - 1) * 0.09 * Math.sin(t * 9 - c * 0.5) * wag : 0;
    // folded, the smallest is in the bottom row; she hops across to the corner when it is called
    return {...q, x: (q.x || 0) + (gap && i > 3 && i < 7 ? gap : 0), y: (q.y || 0) + w0 + (gap && i > 5 ? gap : 0), tiny: i === (t > cor ? 6 : 8), glow: lit(i), hop: Math.max(bump(t, h, h + 0.32) * 0.75, lit(i) * 0.45, i === 6 ? bump(t, cor, cor + 0.5) : 0),
      ot: t > click ? JOY : t > right && t < wrong ? {eye: 'happy'} : t > wrong && t < so ? {mouth: 'flat', lx: -0.7} : i > 3 && t > tail - 0.1 && t < side ? {eye: 'wide', mouth: 'open', al: 110, ar: 110} : {lx: i > 3 ? 0 : 0.7, ly: 0.3}};
  });
  const v = knock(fly(t, [[L(6) - 0.4, 960, 560, 1.03], [so, 960, 565, 1.05], [bend, 750, 610, 1.32], [cor, 740, 610, 1.33], [click + 0.1, 740, 605, 1.34], [click + 0.5, 960, 560, 1.03], [LE(6) + 0.5, 960, 555, 1.05]]), t, click, 16);
  const mir = pr(t, tbt - 0.2, tbt + 0.1, back) * (1 - pr(t, up - 0.2, up)), done = t > click, kneel = t > so && t < click, e = m(3, 0.05), hx = mix(e[0] + 20, e[0] + 125, mir), hy = mix(e[1] + 40, e[1] + 36, mir);
  return (
    <g><Paint />
      <Set id="terrace" v={v}>
        {(done || t < bend + 0.3) && <Gull t={t} x={done ? 1300 : 1505} y={GULL[1]} s={0.88} lx={-0.7} hat />}
        <Under x={840} y={1000} w={g > 0 ? Math.max(0, 260 - g * 500) : 260} />
        <Kid t={t} id={kneel ? 'leelabend' : done ? 'leelajoy' : 'leelapoint'} x={kneel ? 290 : done ? 228 : 270} y={1020} gh={560} mood={done ? 'laugh' : kneel ? 'happy2' : t > wrong ? 'worry' : 'happy'} was={done ? 'happy2' : 'happy'} since={done ? click : kneel ? so : wrong} lx={0.8} ly={kneel ? -0.2 : 0} lean={kneel ? kf(t, [[so, 0], [bend, -3], [tail + 0.4, 6], [round, -1], [round + 0.6, 6], [side + 0.3, 1]]) : done ? 3 * sn(t, 0.7) : kf(t, [[L(6), -2], [right, 3], [wrong, 0], [wrong + 0.3, 4]])} />
        <Kid t={t} id={done ? 'rohansee' : 'rohanshock'} flip={!done} x={1690} y={1020} gh={575} mood={done ? 'happy' : t > tail ? 'shock' : 'calm'} was={done ? 'shock' : 'calm'} since={done ? click : tail} lx={done ? -0.6 : 0.7} lean={done ? -3 : 0} />
        {Y > -900 && <g>
          <Carpet t={t} m={m} cells={cells} w={2} h={2} fs={1.05} tassels={false} face={{lx: done ? (mir > 0.5 ? 1 : kf(t, [[click, 0], [click + 0.2, -0.9], [click + 0.45, 0.9], [tbt, 1]])) : t > wrong && t < so ? -0.6 : 0.8, ly: done ? (mir > 0.5 ? 0.6 : 0.6) : 0.5, lid: done ? 0 : t > wrong ? 0.3 : 0.12, wide: bump(t, click, click + 0.8), smile: done ? 1 : t > wrong && t < so ? -0.7 : 0, brow: [bump(t, click, click + 1), pr(t, tbt, tbt + 0.2)]}} />
          {done && <Tags t={t} m={m} n={3} a={(l) => click + 0.2 + l * 0.12} r={42} bounce={(l) => bump(t, tbt + l * 0.1, tbt + 0.35 + l * 0.1)} />}
          {done && <g>
            {/* his mirror */}
            <Cord x={e[0]} y={e[1]} tx={hx} ty={hy + 72} a={0} s={0.8} />
            {mir > 0.05 && <g transform={`translate(${hx} ${hy}) scale(${mir})`}><circle r={52} fill="url(#brass)" stroke={LINE} strokeWidth={6} /><circle r={39} fill="#d9f3fb" stroke={LINE} strokeWidth={4} /><path d="M-22 -4L4 -30M-14 14L20 -20" stroke="#fff" strokeWidth={8} strokeLinecap="round" /><path d="M0 52v26" stroke={LINE} strokeWidth={16} /><path d="M0 52v26" stroke="#f6c64a" strokeWidth={9} /></g>}
            <Sparks t={t} n={8} x={X - 20} y={Y - 40} w={U * 3 + 40} h={U * 3 + 60} c="#ffffff" r={20} />
          </g>}
          <Click t={t} a={click} x={m(2, 1)[0]} y={m(2, 1)[1]} s={0.9} /><Click t={t} a={click + 0.03} x={m(1, 2)[0]} y={m(1, 2)[1]} s={0.9} /><Click t={t} a={click + 0.06} x={m(2, 2)[0]} y={m(2, 2)[1]} s={1.3} />
        </g>}
      </Set>
      <FlipBoard t={t} a={right - 0.6} b={so} x={1300} y={140} s={92} flaps={[{v: [[0, '4']]}, {op: true, v: [[0, '+']]}, {c: LAYER[2], v: [[0, '5']]}, {op: true, v: [[0, '=']]}, {v: [[0, '9']]}]} />
      <FlipBoard t={t} a={click} x={1330} y={140} s={92} flaps={sumFlaps(3, (l) => click + 0.2 + l * 0.12, [[tbt, '9']])} />
    </g>
  );
};

/* the arrival of a new layer L: the side arm on one word, the bottom arm on the next, the corner on the third */
const arrival = (l: number, s: number, b: number, c: number, step = 0.12) => (col: number, row: number) => (col === l && row === l ? c : col === l ? s + row * step : b + col * step);
const grow = (t: number, l: number, when: (c: number, r: number) => number, far = 6, d = 0.34) => (c: number, r: number, k: number): Partial<Cell> | null => {
  if (k < l) return {};
  const a = when(c, r), p = pr(t, a - d, a, eio);
  return t < a - d ? null : {...(p < 1 ? inFrom(c, r, k, p, far) : {}), ot: p < 1 ? {eye: 'wide', mouth: 'open', al: 125, ar: 125} : {eye: 'happy'}, hop: bump(t, a, a + 0.28) * 0.5};
};
const join = (c: number, r: number, l: number): P => (c === l && r === l ? [c, r] : c === l ? [c, r + 0.5] : [c + 0.5, r]);
const Joins: React.FC<T & {m: M; l: number; when: (c: number, r: number) => number}> = ({t, m, l, when}) => <g>{square(l + 1).filter((q) => Math.max(q.c, q.r) === l).map((q, i) => { const p = m(...join(q.c, q.r, l)); return <Click key={i} t={t} a={when(q.c, q.r)} x={p[0]} y={p[1]} s={0.75} n={8} />; })}</g>;

/* 7  "Now each side is three," says Rohan. "So we need three, and three, and one for the corner. Seven!" Sixteen patches. Four by four. */
const S7: React.FC<T> = ({t}) => {
  const each = wd(7, 'each') - 0.05, is3 = wd(7, 'three') - 0.05, so = wd(7, 'So') - 0.25, s1 = wd(7, 'three', 2), s2 = wd(7, 'three', 3), c1 = wd(7, 'corner') - 0.02, sev = wd(7, 'Seven') - 0.02, six = wd(7, 'Sixteen') - 0.05, f1 = wd(7, 'Four') - 0.05, f2 = wd(7, 'four', 2) + 0.05;
  if (t < so) {
    const w = fly(t, [[L(7) - 0.4, 1040, 560, 1.12], [so, 1080, 570, 1.26]]), m = flat(690, 390 + sn(t, 2.6) * 6, 135, {t, wave: 4, w: 3, h: 3});
    return (
      <g><Paint />
        <Set id="terrace" v={w}>
          <Gull t={t} x={450} y={768} flip lx={0.4} hat />
          <Under x={890} y={990} w={270} />
          <Carpet t={t} m={m} cells={square(3, (c, r) => ({tiny: false, glow: Math.max(c === 2 ? bump(t, each + r * 0.2, each + 0.55 + r * 0.2) : 0, r === 2 ? bump(t, is3 + c * 0.13, is3 + 0.5 + c * 0.13) : 0), hop: Math.max(c === 2 ? bump(t, each + r * 0.2, each + 0.4 + r * 0.2) : 0, r === 2 ? bump(t, is3 + c * 0.13, is3 + 0.4 + c * 0.13) : 0) * 0.7, ot: {lx: 0.7}}))} w={3} h={3} fs={1.15} face={{lx: 0.9, ly: 0.2, smile: 0.6}} />
          <Tags t={t} m={m} n={3} a={() => -9} r={44} />
          <Kid t={t} id="rohansee" x={1500} y={1012} gh={580} mood="happy" lx={-0.6} lean={kf(t, [[L(7), 2], [each, -4], [is3, -1], [is3 + 0.3, -5]])} />
          {/* the smallest is already waiting, with her new patch */}
          <Otter t={t} x={1195} y={962 - Math.abs(Math.sin(t * 6)) * 14} s={1.6} tiny seed={5} k={{eye: 'happy', mouth: 'open', al: 165, ar: 165}} /><Ticket x={1195} y={886 - Math.abs(Math.sin(t * 6)) * 14} s={74} l={3} a={sn(t, 1.05) * 6} />
        </Set>
      </g>
    );
  }
  const when = arrival(3, s1, s2, c1), v = knock(fly(t, [[so, 930, 580, 1.14], [s1, 960, 560, 1.12], [sev, 960, 570, 1.12], [six, 960, 560, 1.12], [six + 0.5, 960, 545, 1.03], [LE(7) + 0.6, 960, 545, 1.05]]), t, c1, 9);
  const m = flat(710, 390, 128, {t, wave: 3, w: 4, h: 4, sy: squeeze(t, c1, 0.035)}), add = grow(t, 3, when);
  const cells = square(4, (c, r, l) => { const q = add(c, r, l); if (!q) return null; const i = l === 3 ? (c === 3 ? r : 6 - c) : 0; return {...q, ot: t > sev ? (l === 3 ? JOY : {eye: 'happy'}) : l < 3 ? {lx: t < s2 ? 0.7 : 0, ly: t < s2 ? 0 : 0.8} : q.ot, hop: Math.max(q.hop || 0, l === 3 ? bump(t, sev + i * 0.03, sev + 0.42 + i * 0.03) : 0, bump(t, six + (c + r) * 0.05, six + 0.35 + (c + r) * 0.05) * 0.5), glow: Math.max(l === 3 ? bump(t, sev, sev + 0.7) * 0.8 : 0, r === 0 ? bump(t, f1, f1 + 0.6) : 0, c === 3 ? bump(t, f2, f2 + 0.8) : 0)}; });
  return (
    <g><Paint />
      <Set id="floor" v={v}>
        <Things t={t} steal={c1 - 0.2} />
        <Carpet t={t} m={m} cells={cells} shadow={[24, 36]} w={4} h={4} fs={1.1} tassels={false} face={{lx: t < s2 ? 0.95 : t < c1 ? 0.2 : 0.7, ly: t < s1 + 0.5 ? 0.3 : 0.9, happy: t > six ? 1 : 0, smile: pr(t, sev, sev + 0.3)}} />
        <Tags t={t} m={m} n={4} a={(l) => (l < 3 ? -9 : sev)} r={46} bounce={(l) => (l === 3 ? bump(t, sev + 0.1, sev + 0.5) : 0)} />
        <Joins t={t} m={m} l={3} when={when} />
      </Set>
      <FlipBoard t={t} a={so - 0.5} x={1300} y={124} s={92} flaps={sumFlaps(4, (l) => (l < 3 ? 0 : sev), [[0, '9'], [sev, ''], [six, '16']])} />
    </g>
  );
};

/* the open sky over the bay, with clouds that drift by so that he is flying */
const Sky: React.FC<T & {v: View; children?: any; fast?: number}> = ({t, v, children, fast = 60}) => (
  <Set id="coast" v={v} blur={cl((v.z - 1.5) / 0.6)}><Clouds t={t} y={330} n={4} c="#ffffff" o={0.55} v={-fast} s={0.9} /><Shimmer t={t} y0={800} y1={1080} n={34} c="#ffffff" o={0.55} />{children}</Set>
);
/** a gull on the wing, still in his ice cream hat */
const FlyGull: React.FC<T & {x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => <g transform={`translate(${x} ${y + sn(t, 0.7) * 10})`}><g transform={`translate(${4 * s} ${-40 * s}) scale(${s} ${s * sn(t, 0.7, 0.2)})`}><path d="M-14 0C-4 -60 40 -78 78 -74C56 -52 44 -20 22 2Z" fill="#dfe8f0" stroke={LINE} strokeWidth={5} strokeLinejoin="round" /></g><Gull t={t} x={0} y={0} s={s} hat /></g>;

/* 8  Four, and four, and one for the corner. Nine! Twenty-five patches. But look at what we added. One, three, five, seven, nine. The odd numbers! */
const S8: React.FC<T> = ({t}) => {
  const s1 = wd(8, 'Four') + 0.02, s2 = wd(8, 'four', 2), c1 = wd(8, 'corner'), nine = wd(8, 'Nine') - 0.02, tot = wd(8, 'Twenty-five') - 0.05, look = wd(8, 'look') - 0.1, odd = wd(8, 'odd') - 0.1;
  const say = ['One', 'three', 'five', 'seven', 'nine'].map((w, i) => wd(8, w, w === 'nine' ? 2 : 1) - 0.06 + (i === 0 ? wd(8, 'One', 2) - wd(8, 'One') : 0));
  const when = arrival(4, s1, s2, c1, 0.1), add = grow(t, 4, when, 8, 0.45), m = flat(715, 372 + sn(t, 3) * 7, 112, {t, wave: t > look ? 2 : 5, w: 5, h: 5, sy: squeeze(t, c1, 0.03)});
  const v = knock(fly(t, [[L(8) - 0.4, 960, 560, 1.05], [c1, 960, 560, 1.08], [tot + 0.4, 960, 550, 1.03], [look, 960, 550, 1.03], [look + 0.4, 930, 560, 1.1], [LE(8) + 0.7, 930, 560, 1.12]], t > look ? 0.3 : 1), t, c1, 9);
  const wave = (l: number) => bump(t, say[l], say[l] + 0.62);
  const cells = square(5, (c, r, l) => { const q = add(c, r, l); if (!q) return null; const w = wave(l); return {...q, hop: Math.max(q.hop || 0, w * 1.25, l === 4 ? bump(t, nine, nine + 0.45) : 0, t > odd ? bump(t, odd + l * 0.03, odd + 0.5) * 0.6 : 0), glow: Math.max(w, l === 4 ? bump(t, nine, nine + 0.6) * 0.8 : 0), ot: w > 0.05 || t > odd || (l === 4 && t > nine && t < look) ? JOY : t > look ? {ly: 0} : l < 4 ? {lx: t < s2 - 0.2 ? 0.8 : 0, ly: t < s2 - 0.2 ? 0 : 0.8} : q.ot}; });
  return (
    <g><Paint />
      <Sky t={Math.min(t, look + 0.2)} v={v}>
        {t < look + 3 && <FlyGull t={t} x={mix(1980, 1500, pr(t, L(8), c1))} y={470} />}
        <Carpet t={t} m={m} cells={cells} w={5} h={5} fs={1.05} tassels={false} face={{lx: t > look ? -0.3 : t < s2 ? 0.95 : 0.4, ly: t > look ? 0.9 : 0.6, happy: t > odd ? 1 : 0, smile: pr(t, nine, nine + 0.3), brow: [bump(t, look, look + 1.2), bump(t, look, look + 1.2)]}} />
        <Tags t={t} m={m} n={5} a={(l) => (l < 4 ? -9 : nine)} r={46} dx={0.66} spin={pr(t, odd, odd + 0.55, eio) * 2} bounce={(l) => Math.max(wave(l) * 0.5, l === 4 ? bump(t, nine + 0.1, nine + 0.5) * 0.5 : 0)} />
        <Joins t={t} m={m} l={4} when={when} />
      </Sky>
      <FlipBoard t={t} a={L(8) - 0.9} x={1335} y={112} s={86} flaps={sumFlaps(5, (l) => (l < 4 ? 0 : nine), [[0, '16'], [nine, ''], [tot, '25']])} />
    </g>
  );
};

/* 9  Why two more each time? Because the square grows on two sides. One more patch here. One more patch there. */
const S9: React.FC<T> = ({t}) => {
  const why = wd(9, 'two') - 0.15, time = wd(9, 'time'), bec = wd(9, 'Because') - 0.1, grows = wd(9, 'grows') - 0.05, two = wd(9, 'two', 2) - 0.1, one = wd(9, 'One') - 0.1, here = wd(9, 'here') - 0.02, there = wd(9, 'there') - 0.02;
  const U = 112, Y = 400, xs = [0, 285, 690, 1235], v = knock(knock(fly(t, [[L(9) - 0.4, 960, 560, 1.03], [bec, 960, 570, 1.04], [grows, 965, 580, 1.08], [one, 965, 585, 1.1], [LE(9) + 0.7, 965, 585, 1.12]]), t, here, 9), t, there, 9);
  const ell = (l: number, f: (q: Cell) => Partial<Cell> | null = () => ({})): Cell[] => square(l + 1).filter((q) => Math.max(q.c, q.r) === l).flatMap((q) => { const e = f(q); return e ? [{...q, tiny: false, ...e}] : []; });
  const arms = (q: Cell, l: number) => Math.max(q.c === l && q.r < l ? bump(t, grows, two + 0.25) : 0, q.r === l && q.c < l ? bump(t, two, two + 0.9) : 0);
  const inner = (l: number): P[] => square(l).map((q) => [q.c, q.r]);
  const M1 = flat(xs[1], Y, U, {t, wave: 2, w: 2, h: 2}), M2 = flat(xs[2], Y, U, {t, wave: 2, w: 3, h: 3}), M3 = flat(xs[3], Y, U, {t, wave: 2, w: 4, h: 4});
  // the layer of five, laid over the layer of seven: two places stay empty
  const k = pr(t, bec, grows + 0.2, eio), ghost = k * (1 - pr(t, grows + 0.35, two + 0.1)), G = flat(mix(xs[2], xs[3] + U, k), mix(Y, Y + U, k) - Math.sin(k * 3.14) * 130, U);
  const drop = (a: number): Partial<Cell> | null => (t < a - 0.4 ? null : {y: (1 - pr(t, a - 0.4, a, ei)) * -5, ot: t < a ? {eye: 'wide', mouth: 'open', al: 150, ar: 150} : JOY, hop: bump(t, a, a + 0.35) * 0.7, glow: bump(t, a, a + 0.9)});
  const layer7 = ell(3, (q) => (q.c === 3 && q.r === 0 ? drop(here) : q.r === 3 && q.c === 0 ? drop(there) : {tiny: q.c === 3 && q.r === 3, glow: arms(q, 3), hop: arms(q, 3) * 0.5, ot: {lx: t > one && t < there - 0.6 ? 0.3 : -0.3, ly: t > one && t < there - 0.6 ? -0.8 : 0.4}}));
  const tag = (m: M, l: number, a: number) => { const p = m(0.03, l + 0.5), q = m(-0.64, l + 0.5); return <Brass t={t} a={a} x={p[0]} y={p[1]} tx={q[0]} ty={q[1]} r={48} q={String(2 * l + 1)} bounce={bump(t, why + (l - 1) * 0.3, why + 0.4 + (l - 1) * 0.3) * 0.5} />; };
  const near = pr(t, here - 0.9, here - 0.6);
  return (
    <g><Paint />
      <Set id="floor" v={v}>
        {([[M1, 1], [M2, 2]] as [M, number][]).map(([m, l]) => <g key={l}>
          <Slots t={t} m={m} at={inner(l)} c="#b9a88a" o={0.75} />
          <Patches t={t} m={m} shadow={[14, 20]} cells={ell(l, (q) => ({glow: arms(q, l), hop: Math.max(arms(q, l) * 0.5, bump(t, why + (l - 1) * 0.3, why + 0.4 + (l - 1) * 0.3) * 0.6), ot: {lx: 0.8, ly: 0}}))} />
          {tag(m, l, -9)}
        </g>)}
        <Slots t={t} m={M3} at={inner(3)} c="#b9a88a" o={0.75} />
        <Slots t={t} m={M3} at={[...(t < here ? [[3, 0] as P] : []), ...(t < there ? [[0, 3] as P] : [])]} c="#3f8f2a" pulse={1} />
        <Patches t={t} m={M3} shadow={[14, 20]} cells={layer7} />
        {ghost > 0.02 && <g opacity={0.62 * cl(ghost * 3)}><Patches t={t} m={G} cells={ell(2, () => ({ot: null}))} fringe={false} /></g>}
        <Sir t={t} x={M3(0.5, 0.02)[0]} y={M3(0.5, 0.02)[1]} s={1.05} lx={t < one ? -0.8 : mix(1, 0.1, pr(t, here + 0.4, there - 0.5))} ly={t < one ? 0.3 : mix(0.1, 1, pr(t, here + 0.4, there - 0.5))} brow={[bump(t, why, time + 0.3), 0]} smile={pr(t, there, there + 0.2)} wag={bump(t, there, there + 0.6)} wide={0.5 * near * (1 - pr(t, there, there + 0.3))} />
        {tag(M3, 3, there + 0.1)}
        <Click t={t} a={here} x={M3(3.5, 1)[0]} y={M3(3.5, 1)[1]} s={1.3} /><Click t={t} a={there} x={M3(1, 3.5)[0]} y={M3(1, 3.5)[1]} s={1.3} />
      </Set>
    </g>
  );
};

/* 10  So start at one, and add the odd numbers in order. You always make a square. That is why one, four, nine, sixteen and twenty-five are square numbers. */
const ClothFlag: React.FC<T & {x: number; y: number; a: number; q: string; c: string}> = ({t, x, y, a, q, c}) => {
  const k = popIn(t, a, 0.4), s = 66, w = widthOf(q, s) + 44, f = (u: number) => Math.sin(u * 3 - t * 6) * 6 * u;
  if (k <= 0) return null;
  return (
    <g data-flag={q} transform={`translate(${x} ${y}) scale(${k})`} strokeLinejoin="round">
      <path d="M0 0V-112" stroke={LINE} strokeWidth={12} strokeLinecap="round" /><path d="M0 0V-112" stroke="#fbd669" strokeWidth={6} strokeLinecap="round" />
      <path d={`M3 -108Q${w * 0.5} ${-112 + f(0.6)} ${w} ${-106 + f(1)}V${-26 + f(1)}Q${w * 0.5} ${-34 + f(0.6)} 3 -28Z`} fill="#fffaf0" stroke={LINE} strokeWidth={5} /><path d={`M8 -36Q${w * 0.5} ${-42 + f(0.6)} ${w - 5} ${-34 + f(1)}`} stroke={c} strokeWidth={10} fill="none" />
      <Txt x={w / 2 + 2} y={-49 + f(0.6) * 0.6} s={s} c="#17324d">{q}</Txt>
    </g>
  );
};
const S10: React.FC<T> = ({t}) => {
  const start = wd(10, 'one') - 0.05, lay = [start, wd(10, 'add'), wd(10, 'odd'), wd(10, 'numbers'), wd(10, 'in'), ].map((x) => x + 0.05), you = wd(10, 'You') - 0.1, sq = wd(10, 'square') - 0.05, that = wd(10, 'That') - 0.15, ban = wd(10, 'are') - 0.4;
  const l5 = [lay[0], lay[1], lay[2] + 0.12, lay[3] + 0.3, lay[4] + 0.46];
  if (t < that) {
    const U = 104, m = flat(700, 360 + sn(t, 3) * 7, U, {t, wave: 5, w: 5, h: 5, sy: squeeze(t, l5[4], 0.03)}), v = fly(t, [[L(10) - 0.4, 800, 460, 1.4], [start + 0.3, 800, 470, 1.4], [l5[3], 930, 560, 1.1], [that, 940, 560, 1.07]]);
    const cells = square(5, (c, r, l) => { const a = l5[l], p = pr(t, a - 0.32, a, eio); return t < a - 0.32 ? null : {...(p < 1 && l ? inFrom(c, r, l, p, 7) : {}), k: l ? 1 : 1, tiny: c === 4 && r === 4, hop: Math.max(bump(t, a, a + 0.35) * 0.6, bump(t, sq + (c + r) * 0.03, sq + 0.45 + (c + r) * 0.03) * 0.8), glow: bump(t, a - 0.05, a + 0.4), ot: t > you ? JOY : p < 1 ? {eye: 'wide', mouth: 'open', al: 120, ar: 120} : {eye: 'happy'}}; });
    return (
      <g><Paint /><Sky t={t} v={v}>
        <Carpet t={t} m={m} cells={cells.length ? cells : [{c: 0, r: 0, ot: null, k: popIn(t, L(10), 0.3) || 0.01}]} w={1} h={1} fs={1} tassels={false} face={{lx: 0.7, ly: 0.7, happy: t > you ? 1 : 0, smile: 1, wag: bump(t, sq, sq + 0.6)}} />
        <Tags t={t} m={m} n={5} a={(l) => l5[l]} r={44} dx={0.66} />
        <Joins t={t} m={m} l={4} when={() => l5[4]} />
      </Sky></g>
    );
  }
  const U = 74, base = 830, xs = [95, 306, 562, 886, 1320], num = ['one', 'four', 'nine', 'sixteen', 'twenty-five'].map((w, i) => wd(10, w, i === 0 ? 2 : 1) - 0.08), v = fly(t, [[that, 960, 545, 1.03], [LE(10) + 0.8, 960, 545, 1.05]], 0.5);
  const kb = pr(t, ban, ban + 0.5, back), bw = widthOf('square numbers', 108) + 120, bx = 330, by = 215;
  const cloth = (e: number) => [...Array(13)].map((_, i) => { const u = i / 12; return `${bx + bw * u} ${by + e + Math.sin(u * 7 - t * 4) * 9 * u}`; });
  return (
    <g><Paint /><Sky t={t} v={v} fast={90}>
      {/* and so on: bigger and bigger ones, fainter and fainter, far behind */}
      {[[6, 1310, 600, 0.3], [7, 1500, 560, 0.2]].map(([n, x, y, o]) => <g key={n} opacity={o * pr(t, num[4] + 0.3, num[4] + 0.9)} transform={`translate(${mix(700, 0, pr(t, num[4], num[4] + 0.9, eo))} 0)`}>{square(n).map((q, i) => <rect key={i} x={x + q.c * 58} y={y - 330 + q.r * 58} width={55} height={55} rx={7} fill="#ffffff" />)}</g>)}
      {kb > 0 && <g opacity={cl(kb * 2)} transform={`translate(${(1 - kb) * 900} 0)`} strokeLinejoin="round">
        <path d={`M${bx} ${by - 62}Q240 ${by + 110} ${xs[0] + U} ${base - U + 6}M${bx} ${by + 62}Q250 ${by + 190} ${xs[0] + U} ${base - U + 14}`} fill="none" stroke={LINE} strokeWidth={5} />
        <path d={`M${cloth(-72).join('L')}L${bx + bw - 44} ${by + Math.sin(7 - t * 4) * 9}L${cloth(72).reverse().join('L')}Z`} fill="#e4583f" stroke={LINE} strokeWidth={6} />
        <path d={`M${cloth(-58).join('L')}`} fill="none" stroke="#ffb39f" strokeWidth={5} /><path d={`M${cloth(58).join('L')}`} fill="none" stroke="#a8361f" strokeWidth={5} opacity={0.6} />
        <Txt x={bx + bw / 2 - 12} y={by + 38 + Math.sin(3.5 - t * 4) * 5} s={108} c="#fff8e4">square numbers</Txt>
      </g>}
      {t < that + 1 && (() => { const e = Math.max(0, t - that); return <Carpet t={t} m={flat(700 + 2600 * e * e, 360 - 500 * e * e, 104, {t, wave: 5, w: 5, h: 5, a: 14 * e})} cells={square(5, () => ({ot: JOY}))} w={1} h={1} fs={1} tassels={false} face={{happy: 1, smile: 1}} />; })()}
      {[1, 2, 3, 4, 5].map((n, i) => {
        const a = num[i], x = mix(2300, xs[i], pr(t, a - 0.75, a + 0.05, eo)), m = flat(x, base - n * U + sn(t, 2.3, i * 0.2) * 5, U, {t, wave: 3, w: n, h: n, a: 9 * bump(t, a - 0.7, a + 0.2)}), p = m(n === 1 ? 1.3 : n - 0.1, 0);
        return t > a - 0.8 && <g key={n}><Carpet t={t} m={m} cells={square(n, (c, r) => ({ot: t > ban ? JOY : {eye: 'happy', lx: -0.5}, hop: bump(t, a + 0.05 + (c + r) * 0.02, a + 0.4 + (c + r) * 0.02) * 0.6}))} w={n} h={n} fs={0.66} tassels={false} face={{lx: -0.6, smile: 1, happy: t > ban ? 1 : 0}} /><ClothFlag t={t} x={p[0]} y={p[1]} a={a} q={String(n * n)} c={LAYER[i]} /></g>;
      })}
    </Sky></g>
  );
};

/* 11  Your turn. The carpet is five by five. How many more otters make the next square?   and 12 begins in the same place */
const QU = 98, QX = 690, QY = 360;
const Waiting: React.FC<T & {v: View; m: M; children?: any; leela: any; rohan: any; carpet: any}> = ({t, v, children, leela, rohan, carpet}) => (
  <Set id="terrace" v={v}><Gull t={t} x={1400} y={GULL[1]} s={0.82} lx={-0.4} hat /><Under x={980} y={1012} w={330} />{leela}{carpet}{children}{rohan}</Set>
);
const S11: React.FC<T> = ({t}) => {
  const f1 = wd(11, 'five') - 0.05, f2 = wd(11, 'five', 2) - 0.05, how = wd(11, 'How') - 0.1, more = wd(11, 'more') - 0.05, nxt = wd(11, 'next') - 0.1, q = wd(11, 'square') - 0.05, end = L(12) - 0.35, tick = (end - q - 0.8) / 3;
  const v = fly(t, [[L(11) - 0.4, 960, 540, 1.06], [how, 960, 560, 1.03], [q, 960, 560, 1.04], [end, 980, 560, 1.1]]), m = flat(QX, QY + sn(t, 3) * 5, QU, {t, wave: 3, w: 5, h: 5}), slot: P[] = [...[0, 1, 2, 3, 4].map((i): P => [5, i]), ...[0, 1, 2, 3, 4].map((i): P => [i, 5]), [5, 5]];
  const shown = pr(t, how, how + 0.35), qb = popIn(t, q, 0.4), Q = m(5.5, 5.5), jump = Math.abs(Math.sin(Math.max(0, t - q) * 5.5)) * 8, left = 3 - Math.floor(cl((t - q - 0.8) / tick, 0, 2.99) + (t > q + 0.8 ? 0 : 0));
  return (
    <g><Paint />
      <Waiting t={t} v={v} m={m}
        leela={<Kid t={t} id="leelalook" flip x={260} y={1024} gh={540} mood="happy2" lx={-0.5} ly={0.1} lean={sn(t, 3.1) * 1.5} />}
        rohan={<Kid t={t} id="rohansee" x={1720} y={1024} gh={560} mood={t > how ? 'calm' : 'happy'} was="happy" since={how} lx={-0.5} ly={0.2} lean={-2 + sn(t, 2.7) * 1.5} />}
        carpet={<g>
          {shown > 0 && <Slots t={t} m={m} at={slot} pulse={1} o={shown} />}
          <Carpet t={t} m={m} cells={square(5, (c, r) => ({tiny: false, glow: Math.max(r === 0 ? bump(t, f1, f1 + 0.6) : 0, c === 4 ? bump(t, f2, f2 + 0.7) : 0), hop: Math.max(r === 0 ? bump(t, f1 + c * 0.05, f1 + 0.4 + c * 0.05) : 0, c === 4 ? bump(t, f2 + r * 0.05, f2 + 0.4 + r * 0.05) : 0) * 0.6, ot: t > q ? {lx: 0, ly: 0, eye: 'open'} : t > how ? {lx: 0.6, ly: 0.5} : {ly: 0}}))} w={5} h={5} fs={0.98} tassels={false} face={{lx: t > q ? 0 : t > how ? 0.9 : 0, ly: t > q ? 0.1 : t > how ? 0.8 : 0, brow: [0, pr(t, q, q + 0.25, back) * 1.2], smile: 0.5}} />
          <Tags t={t} m={m} n={5} a={() => -9} r={42} dx={0.66} />
          {qb > 0 && <g transform={`translate(${Q[0]} ${Q[1] - jump}) scale(${qb})`}><Txt x={0} y={26} s={78} c="#6a3fb5">?</Txt></g>}
          {/* the smallest is ready */}
          <ellipse cx={1390} cy={1012} rx={42} ry={9} fill="#6b5a86" opacity={0.25} />
          <Otter t={t} x={1390} y={978 - jump * 2.4} s={1.75} tiny seed={5} k={{...(t > more ? {eye: 'happy', mouth: 'open', al: 160, ar: 160} : {lx: -0.7}), }} />
        </g>} />
      <FlipBoard t={t} a={how - 0.5} x={980} y={110} s={108} lamps={t > q ? left : 3} flaps={[{c: LAYER[5], v: [[nxt, '?']]}]} />
    </g>
  );
};

/* 12  Five, and five, and one for the corner. Eleven! Thirty-six patches. Six by six. */
const S12: React.FC<T> = ({t}) => {
  const s1 = wd(12, 'Five'), s2 = wd(12, 'five', 2) - 0.02, c1 = wd(12, 'corner'), el = wd(12, 'Eleven') - 0.02, tot = wd(12, 'Thirty-six') - 0.1, x1 = wd(12, 'Six') - 0.05, x2 = wd(12, 'six', 2) + 0.03;
  const when = arrival(5, s1 + 0.02, s2 + 0.02, c1, 0.09), above = t > tot, add = grow(t, 5, when, 6, 0.36);
  const cells = square(6, (c, r, l) => { const q = add(c, r, l); if (!q) return null; const i = l === 5 ? (c === 5 ? r : 10 - c) : 0; return {...q, hop: Math.max(q.hop || 0, l === 5 ? bump(t, el + i * 0.02, el + 0.42 + i * 0.02) : 0, above ? bump(t, tot + (c + r) * 0.035, tot + 0.35 + (c + r) * 0.035) * 0.6 : 0), glow: Math.max(l === 5 ? bump(t, el, el + 0.6) * 0.8 : 0, r === 0 ? bump(t, x1, x1 + 0.55) : 0, c === 5 ? bump(t, x2, x2 + 0.9) : 0), ot: t > el ? (l === 5 || above ? JOY : {eye: 'happy'}) : l < 5 ? {lx: t < s2 ? 0.8 : 0.1, ly: t < s2 ? 0 : 0.8} : q.ot}; });
  const F = (t > c1 ? 1 : 0), face = {lx: t < s2 ? 0.95 : t < c1 ? 0.2 : 0.6, ly: t < s2 ? 0.3 : 0.9, happy: t > el ? 1 : 0, smile: pr(t, el, el + 0.3)};
  if (!above) {
    const v = knock(fly(t, [[L(12) - 0.4, 980, 560, 1.1], [c1, 980, 560, 1.05], [tot, 960, 555, 1.03]]), t, c1, 11), m = flat(QX, QY, QU, {t, wave: 3, w: 6, h: 6, sy: squeeze(t, c1, 0.03)});
    return (
      <g><Paint />
        <Waiting t={t} v={v} m={m}
          leela={<Kid t={t} id={F ? 'leelajoy' : 'leelalook'} flip={!F} x={F ? 250 : 260} y={1024} gh={540} mood={F ? 'laugh' : 'happy'} was="happy" since={c1} lx={-0.5} lean={F ? sn(t, 0.8) * 3 : 2} />}
          rohan={<Kid t={t} id="rohansee" x={1720} y={1024} gh={560} mood={F ? 'laugh' : 'happy'} was="happy" since={c1} lx={-0.6} lean={kf(t, [[s1, -2], [s2, -5], [c1, -2], [el, -6]])} />}
          carpet={<g><Carpet t={t} m={m} cells={cells} w={5} h={5} fs={0.98} tassels={false} face={face} /><Tags t={t} m={m} n={6} a={(l) => (l < 5 ? -9 : el)} r={42} dx={0.66} /><Joins t={t} m={m} l={5} when={when} /></g>} />
      </g>
    );
  }
  const v = fly(t, [[tot, 960, 570, 1.16], [tot + 0.5, 960, 545, 1.03], [LE(12) + 0.7, 960, 545, 1.05]]), m = flat(675, 378, 104, {t, wave: 3, w: 6, h: 6});
  return (
    <g><Paint />
      <Set id="floor" v={v}>
        <Things t={t} steal={0} />
        <Carpet t={t} m={m} cells={cells} shadow={[24, 34]} w={6} h={6} fs={0.98} tassels={false} face={face} />
        <Tags t={t} m={m} n={6} a={() => -9} r={44} dx={0.68} />
      </Set>
      <FlipBoard t={t} a={tot - 0.45} x={1345} y={112} s={80} flaps={sumFlaps(6, () => 0, [[tot + 0.12, '36']])} />
    </g>
  );
};

/* 13  And off they go, low over the quiet sea. Thirty-six otters. Perfectly square. Perfectly smooth. */
const Zzz: React.FC<T & {x: number; y: number; s?: number; seed?: number}> = ({t, x, y, s = 1, seed = 0}) => <g>{[0, 1].map((i) => { const e = (t * 0.4 + i / 2 + seed) % 1; return <path key={i} d="M-9 -9H9L-9 9H9" transform={`translate(${x + e * 34 * s + sn(t, 1.6, i) * 5} ${y - e * 70 * s}) scale(${s * (0.6 + e * 0.6)})`} fill="none" stroke="#ffffff" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" opacity={Math.sin(e * 3.14)} />; })}</g>;
const Sea: React.FC<T & {n?: number}> = ({t, n = 22}) => <g>{[...Array(n)].map((_, i) => { const p = (t * 0.16 + rnd(i * 3)) % 1, y = 790 + p * p * 330; return <rect key={i} x={(rnd(i * 7) - 0.5) * 1700 * (0.5 + p) + 960} y={y} width={40 + p * 160} height={3 + p * 6} rx={4} fill="#ffffff" opacity={0.55 * Math.sin(p * 3.14)} />; })}</g>;
const DozeSir = {shut: 1, smile: 0.4};
const S13: React.FC<T> = ({t}) => {
  const low = wd(13, 'low') - 0.3, num = wd(13, 'Thirty-six') - 0.15, sq = wd(13, 'square') - 0.35, sm = wd(13, 'smooth') - 0.4;
  const close = pr(t, num - 0.35, num + 0.45, eio), U = kf(t, [[L(13) - 0.4, 40], [low + 0.6, 128], [num, 134]]) * mix(1, 1.18, close), X = kf(t, [[L(13) - 0.4, 420], [low + 0.6, 960], [num, 960]]), Y = kf(t, [[L(13) - 0.4, 520], [low + 0.8, 860], [num, 860]]) + close * 44 + sn(t, 4.2) * 7;
  const m = deep(X, Y, U, 6, t, 7, 0.86), sh = deep(X, 1010 + close * 50, U * 1.02, 6, t, 0, 0.16), v = fly(t, [[L(13) - 0.4, 960, 560, 1.03], [LE(13) + 1, 960, 560, 1.06]], 0.6);
  const p = (u: number, w: number) => m(u, w).map((n) => n.toFixed(1)).join(' '), edge = `M${p(0, 0)}L${p(6, 0)}L${p(6, 6)}L${p(0, 6)}Z`, e = pr(t, sq, sq + 0.95, eio), wake = t > LE(13) + 0.05, f = m(3, 6.06), s = U / 134;
  const gl = pr(t, sm, sm + 0.9, eio);
  return (
    <g><Paint />
      <Set id="coast" v={v}>
        <Glow x={1300} y={690} r={520} c="#fff3c4" o={0.6} /><Clouds t={t} y={250} n={3} c="#ffffff" o={0.5} v={-26} s={0.9} />
        <Sea t={t} />
        {/* his shadow on the water is a perfect square */}
        <path d={`M${sh(0, 0).join(' ')}L${sh(6, 0).join(' ')}L${sh(6, 6).join(' ')}L${sh(0, 6).join(' ')}Z`} fill="#17507a" opacity={0.24} />
        <Carpet t={t} m={m} sit cells={square(6, (c, r) => ({ot: c === 5 && r === 5 && wake ? {...SLEEP, one: pr(t, LE(13) + 0.05, LE(13) + 0.25)} : {...SLEEP, al: 30 + rnd(c * 3 + r) * 20}, oa: (rnd(c * 5 + r * 3) - 0.5) * 16}))} w={6} h={6} fs={(U / 128) * 0.8} tassels={false} face={DozeSir} />
        {e > 0 && e < 1 && <path d={edge} pathLength={100} fill="none" stroke="#ffffff" strokeWidth={14} strokeLinecap="round" strokeDasharray={`${e * 100} 200`} opacity={0.95} />}
        {e >= 1 && <path d={edge} fill="none" stroke="#ffffff" strokeWidth={14} strokeLinejoin="round" opacity={0.95 * (1 - pr(t, sq + 1, sq + 1.5))} />}
        {gl > 0 && gl < 1 && <path d={`M${p(gl * 6 - 0.0, 0)}L${p(Math.min(6, gl * 6 + 0.5), 0)}L${p(Math.min(6, gl * 6 + 0.5), 6)}L${p(gl * 6, 6)}Z`} fill="#ffffff" opacity={0.6} />}
        {[[1, 0], [3, 0], [5, 0]].map(([c, r], i) => { const q = m(c + 0.7, r + 0.1); return <Zzz key={i} t={t} x={q[0]} y={q[1] - 50 * s} s={0.9 * s} seed={i * 0.17} />; })}
        <Brass t={t} a={num} x={f[0]} y={f[1]} tx={f[0]} ty={f[1] + 62} r={48} q="36" />
        <FlyGull t={t} x={mix(-100, 330, pr(t, L(13), num, eo))} y={430} s={0.8} />
      </Set>
    </g>
  );
};

/* 14  A little too smooth, thinks the smallest otter. She looks at her patch. She looks at you. Oh, no. Click. */
const Clip: React.FC<{x: number; y: number; s?: number; open: number; a?: number}> = ({x, y, s = 1, open, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round"><rect x={-44} y={-22} width={88} height={44} rx={14} fill="url(#brass)" stroke={LINE} strokeWidth={6} /><circle cx={20} r={7} fill={LINE} /><g transform={`rotate(${-70 * open} 30 0)`}><rect x={-34} y={-13} width={66} height={26} rx={12} fill="#fff0b0" stroke={LINE} strokeWidth={5.5} /><path d="M-22 -4H6" stroke="#fff" strokeWidth={5} strokeLinecap="round" /></g></g>
);
const S14: React.FC<T> = ({t}) => {
  const sm = wd(14, 'smooth') - 0.1, th = wd(14, 'thinks') - 0.2, she = wd(14, 'She') - 0.2, patch = wd(14, 'her') - 0.1, you = wd(14, 'She', 2) + 0.15, oh = wd(14, 'Oh') - 0.1, no = wd(14, 'no') + 0.1, click = wd(14, 'Click') + 0.05;
  if (t > th && t < she) { // all asleep, and one pair of goggles
    const m = deep(960, 905 + sn(t, 4.2) * 6, 158, 6, t, 7, 0.86), v = fly(t, [[th, 960, 560, 1.03], [she, 1120, 640, 1.3]]), f = m(3, 6.06);
    return (
      <g><Paint /><Set id="coast" v={v} blur={0}><Glow x={1300} y={690} r={520} c="#fff3c4" o={0.6} /><Sea t={t} />
        <path d={(() => { const s = deep(960, 1060, 160, 6, t, 0, 0.16); return `M${s(0, 0).join(' ')}L${s(6, 0).join(' ')}L${s(6, 6).join(' ')}L${s(0, 6).join(' ')}Z`; })()} fill="#17507a" opacity={0.24} />
        <Carpet t={t} m={m} sit cells={square(6, (c, r) => ({ot: c === 5 && r === 5 ? {lx: sn(t, 1.3), al: 20, ar: 20, mouth: 'smile'} : {...SLEEP, al: 30 + rnd(c * 3 + r) * 20}, hop: c === 5 && r === 5 ? popIn(t, th + 0.1, 0.3) * 0.5 : 0, oa: c === 5 && r === 5 ? 0 : (rnd(c * 5 + r * 3) - 0.5) * 16}))} w={6} h={6} fs={0.98} tassels={false} face={DozeSir} />
        {[[1, 0], [3, 0], [5, 0]].map(([c, r], i) => { const q = m(c + 0.7, r + 0.1); return <Zzz key={i} t={t} x={q[0]} y={q[1] - 58} s={1} seed={i * 0.17} />; })}
        <Brass t={t} a={-9} x={f[0]} y={f[1]} tx={f[0]} ty={f[1] + 62} r={48} q="36" />
      </Set></g>
    );
  }
  const U = 640, shake = t > oh + 0.05 && t < no + 0.55 ? Math.sin((t - oh) * 13) * 62 * bump(t, oh, no + 0.6) : 0;
  const v = {...fly(t, [[L(14) - 0.4, 960, 540, 1.04], [th, 975, 500, 1.16], [she, 940, 560, 1.03], [patch + 0.3, 930, 580, 1.08], [you, 940, 560, 1.06], [you + 0.4, 965, 470, 1.35], [no + 0.6, 965, 470, 1.4], [click - 0.15, 930, 540, 1.08], [click + 0.7, 930, 540, 1.08]], 0.5)};
  const cx = v.cx + shake, m = flat(645 - 5 * U, 250 - 5 * U, U, {t, wave: 5}), wake = pr(t, sm, sm + 0.16, back), nod = t > no + 0.35 ? Math.abs(Math.sin((t - no - 0.35) * 9)) * 26 * bump(t, no + 0.35, click - 0.1) : 0;
  const lx = kf(t, [[sm + 0.3, 0], [th, 0.4], [she, 0], [patch - 0.05, 0], [patch + 0.12, -0.95], [you - 0.05, -0.95], [you + 0.12, 0], [click - 0.4, 0], [click - 0.25, -0.9], [click + 0.2, -0.9], [click + 0.35, 0]]), ly = kf(t, [[patch - 0.05, 0], [patch + 0.12, 0.7], [you - 0.05, 0.7], [you + 0.12, 0.05], [click - 0.4, 0.05], [click - 0.25, 0.8], [click + 0.2, 0.8], [click + 0.35, 0]]);
  const press = pr(t, click - 0.22, click, ei) * (1 - pr(t, click + 0.15, click + 0.35)), awake = t > th;
  return (
    <g><Paint />
      <Set id="coast" v={{...v, cx}} blur={0.9}>
        <Sea t={t} />
        <Patches t={t} m={m} cells={[{c: 4, r: 4, ot: null}, {c: 5, r: 4, ot: null}, {c: 4, r: 5, ot: null}, {c: 5, r: 5, ot: null, glow: 0.25 * pr(t, patch, patch + 0.3)}].filter((q) => q.c !== 4 || q.r !== 4 || true)} />
        {/* her neighbours, fast asleep */}
        <Otter t={t} x={m(4.5, 5.5)[0] + 60} y={m(4.5, 5.5)[1] + 30} s={5.6} seed={4} k={SLEEP} a={9} /><Otter t={t} x={m(5.5, 4.5)[0] + 40} y={m(5.5, 4.5)[1] - 20} s={5.6} seed={7} k={SLEEP} a={-6} />
        <Zzz t={t} x={420} y={330} s={2.2} />
        <Clip x={m(5.03, 5.72)[0]} y={m(5.03, 5.72)[1]} s={1.45} a={0} open={pr(t, click, click + 0.12, back)} />
        <Otter t={t} x={m(5.5, 5.5)[0] + 14 - press * 20} y={m(5.5, 5.5)[1] + 16 + nod} s={5.4} tiny big seed={5} a={-press * 5} k={awake ? {eye: t > you + 0.05 && t < oh ? 'wide' : 'open', lx, ly, al: mix(24, 58, press), ar: 22, mouth: t > you + 0.35 ? 'smile' : t > you ? 'o' : 'smile'} : {...SLEEP, one: wake, lx, al: 24, ar: 24}} />
        {press > 0.02 && <g strokeLinecap="round"><path d={`M${m(5.35, 5.6)[0]} ${m(5.35, 5.6)[1]}L${mix(m(5.35, 5.6)[0], m(5.06, 5.69)[0], press)} ${mix(m(5.35, 5.6)[1], m(5.06, 5.69)[1], press)}`} stroke={LINE} strokeWidth={62} /><path d={`M${m(5.35, 5.6)[0]} ${m(5.35, 5.6)[1]}L${mix(m(5.35, 5.6)[0], m(5.06, 5.69)[0], press)} ${mix(m(5.35, 5.6)[1], m(5.06, 5.69)[1], press)}`} stroke="#c68a57" strokeWidth={46} /></g>}
        <Click t={t} a={click} x={m(5.03, 5.72)[0]} y={m(5.03, 5.72)[1]} s={1.5} />
      </Set>
    </g>
  );
};

/* 15  Thirty-five. "No square, no sky," says Sir Fringe. But this time, he is smiling. Splash! "Again!" */
/** where the thirty-five come down: 7 across, 5 deep, and a place for the smallest in front */
const BAY: P[] = [...Array(35)].map((_, i) => { const c = i % 7, r = Math.floor(i / 7); return [232 + c * 236 + (r % 2 ? 60 : -30) + (rnd(i) - 0.5) * 36, 800 + r * 57]; });
/** his top left corner, seen close: the rest of the carpet goes on outside the picture */
const TOP: P[] = [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1]];
const End: React.FC<T & {a: number}> = ({t, a}) => {
  const s = 74, rows = [2, 3, 4, 5, 6], H = 122, top = 540 - 2 * H, W0 = 1240, k = pr(t, a, a + 0.45, back), num = (q: string) => Math.max(s * 0.86, widthOf(q, s) + s * 0.34);
  return (
    <g transform={`translate(0 ${(k - 1) * 1100})`}>
      {[-1, 1].map((d) => <g key={d}><path d={`M${960 + d * 430} 200V-700`} stroke={INK} strokeWidth={17} /><path d={`M${960 + d * 430} 200V-700`} stroke="#e6c48d" strokeWidth={9} strokeDasharray="15 5" /></g>)}
      <rect x={960 - W0 / 2} y={196} width={W0} height={712} rx={42} fill="#2b1a10" opacity={0.2} /><rect x={960 - W0 / 2} y={180} width={W0} height={712} rx={42} fill="#1f9d95" stroke={INK} strokeWidth={8} /><rect x={960 - W0 / 2 + 12} y={192} width={W0 - 24} height={688} rx={32} fill="none" stroke="#8fe3da" strokeWidth={5} />
      {rows.map((n, i) => {
        const y = top + i * H - 4, b = a + 0.38 + i * 0.09; let x = 545;
        const u = 88 / n;
        return (
          <g key={n}>
            {i > 0 && <path d={`M392 ${y - H / 2}H1528`} stroke="#8fe3da" strokeWidth={3} opacity={0.55} />}
            <g transform={`translate(${430 - 0} ${y})`}><rect x={-50} y={-50} width={100} height={100} rx={12} fill="#fffaf0" stroke={INK} strokeWidth={4} />{square(n).map((q) => <rect key={`${q.c}${q.r}`} x={-44 + q.c * u} y={-44 + q.r * u} width={u} height={u} fill={LAYER[Math.max(q.c, q.r)]} stroke="#fffaf0" strokeWidth={2.5} />)}</g>
            <g data-sum={n}>{[...Array(n)].map((_, l) => { const q = String(2 * l + 1), w = num(q), X = x + w / 2; x += w + (l < n - 1 ? s * 0.72 : 0); return <g key={l}><One x={X} y={y} w={w} s={s} q={q} c={LAYER[l]} t={t} a={b + l * 0.03} />{l < n - 1 && <Txt x={x - s * 0.36} y={y + s * 0.33} s={s * 0.86} c="#fffdf2">+</Txt>}</g>; })}</g>
            <Txt x={1340} y={y + s * 0.33} s={s * 0.86} c="#fffdf2">=</Txt><One x={1448} y={y} w={num('36')} s={s} q={String(n * n)} t={t} a={b + 0.2} />
          </g>
        );
      })}
    </g>
  );
};
const One: React.FC<{x: number; y: number; w: number; s: number; q: string; c?: string; t: number; a: number}> = ({x, y, w, s, q, c, t, a}) => { const k = pr(t, a, a + 0.22); return <g transform={`translate(${x} ${y}) scale(1 ${Math.max(0.05, k)})`}><rect x={-w / 2} y={-s * 0.64} width={w} height={s * 1.28} rx={9} fill="#fffaf0" stroke={INK} strokeWidth={4} />{c && <rect x={-w / 2 + 7} y={s * 0.64 - 16} width={w - 14} height={9} rx={4.5} fill={c} />}<Txt x={0} y={s * 0.33 - (c ? 4 : 0)} s={s} c="#17324d">{q}</Txt><path d={`M${-w / 2} 0H${w / 2}`} stroke={INK} strokeWidth={2} opacity={0.3} /></g>; };
const S15: React.FC<T> = ({t}) => {
  const n35 = wd(15, 'Thirty-five'), no = wd(15, 'No') - 0.05, but = wd(15, 'But') - 0.3, sm = wd(15, 'smiling') - 0.1, hang = wd(15, 'smiling') + 0.62, spl = wd(15, 'Splash'), ag = wd(15, 'Again') - 0.02, wet = 149.2, drop = wet + 0.75, end = drop + 0.42;
  const cells35 = square(6, (c, r) => (c === 5 && r === 5 ? null : {ot: {...SLEEP, al: 30 + rnd(c * 3 + r) * 20}, tiny: false}));
  if (t < but) { // from above: one corner is missing
    const v = knock(fly(t, [[L(15) - 0.4, 1100, 700, 1.4], [n35 + 0.3, 1060, 660, 1.3], [no, 960, 560, 1.05], [but, 960, 545, 1.05]]), t, n35 - 0.3, 6), m = flat(620, 270 + sn(t, 3) * 6, 104, {t, wave: 4, w: 6, h: 6, shiver: 2 * pr(t, no + 0.8, but)}), away = pr(t, L(15) - 0.6, n35 + 1, eo), f = m(2.6, 6.1), q = t < n35 - 0.14 ? '36' : '35';
    return (
      <g><Paint /><Set id="coast" v={v} blur={0.35}><Sea t={t} />
        <Carpet t={t} m={m} cells={cells35} w={5} h={5} fs={1} tassels={false} face={{shut: 1 - pr(t, n35 + 0.25, n35 + 0.4), lx: kf(t, [[no, 1], [no + 1.2, 1], [no + 1.5, 0]]), ly: kf(t, [[no, 1], [no + 1.2, 1], [no + 1.5, 0.1]]), wide: bump(t, n35 + 0.25, no + 0.2), lid: t > no ? 0.42 : 0.05, la: t > no ? 16 : 0, wag: t > no && t < but ? 1 : 0, brow: [0.8 * bump(t, n35 + 0.2, no + 0.4), 0.8 * bump(t, n35 + 0.2, no + 0.4)]}} />
        {/* one patch is a square: she may fly */}
        <Patches t={t} m={flat(mix(1140, 1330, away), mix(790, 806, away) + sn(t, 1.9) * 9, 104, {t, wave: 3, a: sn(t, 2.3) * 5})} cells={[{c: 0, r: 0, n: 5, tiny: true, ot: {eye: 'happy', mouth: 'open', al: 40, ar: 140 + sn(t, 0.45) * 28}}]} />
        <Brass t={t} a={-9} x={f[0]} y={f[1]} tx={f[0]} ty={f[1] + 66} r={50} q={q} spin={pr(t, n35 - 0.28, n35, lin)} />
        <Zzz t={t} x={885} y={246} s={1.1} /><Zzz t={t} x={1100} y={250} s={1.1} seed={0.4} />
      </Set></g>
    );
  }
  if (t < hang) { // and he is smiling
    const v = fly(t, [[but, 960, 540, 1.04], [sm, 960, 520, 1.12], [hang, 960, 510, 1.2]]), sml = pr(t, sm, sm + 0.35, back);
    return (
      <g><Paint /><Set id="coast" v={v} blur={1}>
        <Glow x={960} y={480} r={640} c="#fffbe0" o={0.6 * cl(sml)} />
        <Patches t={t} m={flat(795, 700, 330, {t, wave: 6, w: 2})} cells={TOP.map(([c, r]) => ({c, r, ot: SLEEP, seed: c + 3 + r * 5}))} />
        <Sir t={t} x={960} y={694} s={4.4} lx={t < sm ? kf(t, [[but, 0], [but + 0.3, -0.8], [but + 0.8, 0.8], [sm - 0.1, 0]]) : 0} ly={0} lid={mix(0.4, 0.14, cl(sml))} la={mix(14, 0, cl(sml))} smile={sml * 1.5} wag={bump(t, sm, hang)} brow={[0, sml * 0.4]} />
        {t > sm && <Sparks t={t} n={7} x={560} y={160} w={800} h={420} c="#ffffff" r={26} />}
      </Set></g>
    );
  }
  if (t < wet) { // thirty-five, in a wave from left to right; then thirty-six heads
    const v = knock(knock(fly(t, [[hang, 960, 560, 1.03], [spl, 960, 600, 1.05], [ag + 0.5, 960, 600, 1.06], [wet, 960, 600, 1.07]]), t, spl + 0.1, 20, 0.7), t, ag + 0.15, 8), order = BAY.map((p, i) => i).sort((a, b) => BAY[a][1] - BAY[b][1]), hitAt = (x: number) => spl - 0.04 + ((x - 170) / 1600) * 0.62, me: P = [1010, 1068], mh = ag + 0.12;
    return (
      <g><Paint /><Set id="coast" v={v}><Sea t={t} />
        <g transform={`translate(0 ${-pr(t, hang + 0.1, spl, ei) * 900})`}><Carpet t={t} m={deep(960, 330, 118, 6, t, 7, 0.6)} cells={square(6, (c, r) => (c === 5 && r === 5 ? null : {ot: null}))} w={5} h={5} tassels={false} fs={0.8} face={{happy: 1, smile: 1.3}} /></g>
        {order.map((i) => {
          const [x, y] = BAY[i], h = hitAt(x), z = 0.95 + (y - 800) / 620, sy = 430 + ((i * 37) % 5) * 46 + Math.floor(i / 7) * 14, f0 = Math.max(spl - 0.26, h - 0.34), p = cl((t - f0) / (h - f0)), up = popIn(t, h + 0.42 + rnd(i) * 0.14, 0.32);
          return (
            <g key={i}>
              {t < h && <Otter t={t} x={x} y={mix(sy, y - 20, p * p)} s={z} seed={i + 2} a={(rnd(i * 3) - 0.5) * 30} k={p > 0.35 ? FALL : {...SLEEP, al: 80, ar: 80}} />}
              {up > 0 && <Swimmer t={t} x={x} y={y} s={z} up={up} seed={i + 2} k={{eye: 'happy', mouth: 'open', al: 160 + sn(t, 0.36, rnd(i)) * 14, ar: 160 - sn(t, 0.36, rnd(i)) * 14}} />}
              <Splash t={t} a={h} x={x} y={y} s={z * 0.78} seed={i} n={6} />
            </g>
          );
        })}
        {(() => { const p = cl((t - mh + 0.5) / 0.5), up = popIn(t, mh + 0.4, 0.3); return <g>
          {t < mh && <Otter t={t} x={mix(1500, me[0], p)} y={mix(330, me[1] - 30, p) - Math.sin(p * 3.14) * 190} s={2} tiny seed={5} a={-p * 360} k={{...JOY}} />}
          {up > 0 && <Swimmer t={t} x={me[0]} y={me[1] - 8} s={2.1} tiny up={up * 1.05} seed={5} k={{...JOY, al: 160 + sn(t, 0.3) * 14, ar: 160 - sn(t, 0.3) * 14}} />}
          <Splash t={t} a={mh} x={me[0]} y={me[1]} s={1.1} seed={9} /></g>; })()}
      </Set></g>
    );
  }
  // wet, still smiling; one last drop, straight into the camera
  const q = pr(t, drop, end, ei), v = fly(t, [[wet, 960, 540, 1.04], [end, 960, 540, 1.1]]), pool = fly(t, [[end, 960, 560, 1.03], [156, 960, 560, 1.06]], 0.4);
  return (
    <g><Paint />
      {t < end + 0.05 && <Set id="coast" v={v} blur={0.8}><Sea t={t} />
        <Patches t={t} m={flat(795, 700, 330, {t, wave: 6, w: 2})} cells={TOP.map(([c, r]) => ({c, r, ot: null}))} />
        <Sir t={t} x={960} y={694} s={4.2} lx={0} ly={0} lid={0.3} smile={1.5} wet={1} brow={[0.3, 0.3]} wag={0.3} />
        <Cord x={1290} y={710} tx={1330} ty={470 + 26 * bump(t, wet, drop)} s={2.3} a={170 + sn(t, 1.1) * 5} />
      </Set>}
      {t > drop - 0.3 && t < end && <g transform={`translate(${mix(1330, 960, q)} ${mix(620, 540, q)}) scale(${mix(pr(t, drop - 0.3, drop), 62, q)})`}><path d="M0 -26C10 -8 16 0 16 10A16 16 0 0 1 -16 10C-16 0 -10 -8 0 -26Z" fill="#bfeefc" stroke="#3aa5cf" strokeWidth={3 * (1 - q * 0.8)} /><path d="M-8 8q0 8 7 10" fill="none" stroke="#fff" strokeWidth={3.4} strokeLinecap="round" /></g>}
      {t >= end && <g>
        <Set id="terrace" v={pool} blur={0.35}>
          <Gull t={t} x={1720} y={GULL[1]} lx={-0.5} hat s={1.1} />
          <Otter t={t} x={230} y={960 - Math.abs(Math.sin(t * 5)) * 16} s={2.6} tiny seed={5} k={{eye: 'happy', mouth: 'open', al: 40, ar: 150 + sn(t, 0.5) * 20}} />
        </Set>
        <End t={t} a={end - 0.12} />
        <rect width={1920} height={1080} fill="#d5f4fd" opacity={1 - pr(t, end, end + 0.3)} />
      </g>}
      <Motes t={t} n={0} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0}, {C: S1, from: ['#ffffff', 960, 420]}, {C: S2, k: 'cut'}, {C: S3, from: ['#f8923a', 960, 200]}, {C: S4, from: ['#48aeea', 960, 800]}, {C: S5, k: 'cut'}, {C: S6, from: ['#ff9fb4', 1500, 760]}, {C: S7, from: ['#f7bd2b', 900, 300]},
  {C: S8, from: ['#f8923a', 960, 560]}, {C: S9, from: ['#6cbb4c', 960, 620]}, {C: S10, from: ['#ffffff', 1200, 560]}, {C: S11, from: ['#9d72de', 960, 560]}, {C: S12, k: 'cut'}, {C: S13, from: ['#48aeea', 960, 640]}, {C: S14, k: 'dis'}, {C: S15, k: 'cut'},
];
