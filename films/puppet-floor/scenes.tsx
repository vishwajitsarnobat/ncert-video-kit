// The king, the rope and the thirty-six puppets. Every stage is drawn from the numbers in stage.ts.
import React from 'react';
import {Confetti, L, LE, Place, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type Scene, type View} from '@kit';
import * as C from './cast';
import {Paint, Set, Carpet, Floor, Loop, Rope, Brass, Silk, Drum, Puppet, King, Kid, Mirrors, popIn} from './cast';
import {INK, Txt} from './text';
import {KING, KINGS, MOVES, SIX, U, V, YOURS, along, curl, lands, loop, unroll, stageAt, type Pt} from './stage';

type S = React.FC<{t: number}>;
const still: View = {cx: 960, cy: 540, z: 1.02};
const TOP = 'floor';
/** the little dance everybody does while waiting: now and then a full turn */
const jig = (t: number, i: number) => { const beat = 2.6 + rnd(i) * 1.6, k = (t / beat + rnd(i * 5)) % 1; return 360 * eio(cl((k - 0.55) / 0.36)); };
const inside = (a: number, t: number, b: number) => t >= a && t < b;

/** the brass tag that hangs under the left end of the stage; x,y = its bottom left corner */
const Tag: React.FC<{t: number; x?: number; y?: number; hit?: number; k?: number}> = ({t, x = 960 - 5.5 * U, y = 540 + U / 2, hit, k = 1}) => <Brass t={t} k={k} x={x + 0.8 * U} y={y} dx={1} dy={Math.min(78, 974 - y)} hit={hit} s={54}>24 m</Brass>;

/* where the king waits, beside the stage */
const KX = 1702, KY = 470, KS = 2.3;

/** as close as the stage allows: king on the right, drum on the left, and everything written stays in the picture */
const frame = (t: number): View => ({cx: 960, cy: kf(t, [[MOVES[5].t0, 546], [MOVES[5].t1, 540], [MOVES[6].t0, 540], [MOVES[6].t1, 546]]), z: kf(t, [[MOVES[0].t0, 1.14], [MOVES[2].t0, 1.14], [MOVES[2].t1, 1.12], [MOVES[3].t0, 1.12], [MOVES[3].t1, 1.1], [MOVES[5].t0, 1.1], [MOVES[5].t1, 1.02], [MOVES[6].t0, 1.02], [MOVES[6].t1, 1.1]])});

/** thirty-six puppets squeezed on to eleven squares */
const SQUASH = [...Array(36)].map((_, i) => { const row = Math.floor(i / 12), c = i % 12, king = row === 2 && c === 6; return {i, row, x: 960 + (c - 5.5) * 97 + (row - 1) * 30, y: 540 + U / 2 - 40 + row * 15, king}; });

/* ---------------------------------------------------------------- 0 */
const Thin: React.FC<{t: number; dance?: number; cone?: number}> = ({t, dance = 1, cone = 1e9}) => (
  <g>{[...Array(11)].map((_, i) => <Puppet key={i} stand t={t} id={i + 3} x={960 + (i - 5) * U} y={540 + U / 2 - 10} s={0.94} turn={dance ? jig(t, i) : 0} arms={0.35} joy={0.5} cone={t > cone + i * 0.05} />)}</g>
);
const S0: S = ({t}) => {
  const stage = wd(0, 'There'), rope = wd(0, 'But') - 0.05, face = wd(0, 'So') - 0.12;
  if (t < stage) {
    const v = fly(t, [[0, 960, 560, 1.12], [stage, 960, 540, 1.03]]);
    return <g><Paint /><Set id="high" v={v}><Mirrors t={t} n={34} y1={560} /><King t={t} x={960 + sn(t, 3.4) * 16} y={905 + sn(t, 2.6) * 10} s={5.3} mood={t < wd(0, 'stuck') ? 'proud' : 'sulk'} was="proud" since={wd(0, 'stuck')} turn={360 * eio(cl((t - wd(0, 'in') + 0.1) / 1.25))} a={sn(t, 2.6) * 4} kick={0.8} ly={-0.4} /></Set></g>;
  }
  if (t < rope) {
    // he tries to come down between them, and is bounced back up
    const no = wd(0, 'no'), hit = wd(0, 'room') + 0.05, y = t < hit ? mix(120, 452, ei(cl((t - stage) / (hit - stage)))) : mix(452, 300, back(cl((t - hit) / 0.5))), v = knock(fly(t, [[stage, 960, 480, 1.16], [rope, 960, 480, 1.22]]), t, hit, 14);
    const bump = t > hit ? Math.exp(-(t - hit) * 5) * Math.sin((t - hit) * 24) : 0;
    return (
      <g><Paint /><Set id={TOP} v={v}><Carpet /><Floor w={11} h={1} />
        <g transform={`translate(0 ${594 + 0}) scale(1 ${1 - Math.abs(bump) * 0.2}) translate(0 -594)`}>{[...Array(11)].map((_, i) => <Puppet key={i} stand t={t} id={i + 3} x={960 + (i - 5) * U} y={584} s={0.94} arms={0.3} ly={-1} lx={(5 - i) * 0.3} oh={t > no} squash={i === 5 ? Math.abs(bump) * 0.5 : 0} />)}</g>
        <Loop t={t} w={11} h={1} /><Tag t={t} />
        <King t={t} x={960} y={y} s={2} mood={t < hit ? 'sly' : 'shock'} was="sly" since={hit} pose={t < hit ? 'hang' : 'up'} kick={1.6} a={bump * 9} squash={t > hit ? bump * 0.35 : -0.05} ly={0.8} />
      </Set></g>
    );
  }
  if (t < face) {
    const v = fly(t, [[rope, 1330, 520, 1.5], [wd(0, 'rope'), 1000, 505, 2.1], [wd(0, 'any'), 520, 575, 2.2], [face, 510, 580, 2.26]]);
    return <g><Paint /><Set id={TOP} v={v} blur={1}><Carpet /><Floor w={11} h={1} /><Thin t={t} /><Loop t={t} w={11} h={1} run={kf(t, [[rope, 0.36], [wd(0, 'any'), 0.0]])} /><Tag t={t} k={popIn(t, wd(0, 'any') - 0.2)} hit={wd(0, 'any') + 0.1} /></Set></g>;
  }
  const q = wd(0, 'room'), v = fly(t, [[face, 960, 540, 1.05], [LE(0) + 0.4, 960, 540, 1.16]]), up = wd(0, 'all');
  return <g><Paint /><Set id="high" v={v} blur={1}><Mirrors t={t} n={26} o={0.8} /><King t={t} x={960} y={1120} s={8.2} mood={t < up ? 'sulk' : 'hope'} was={t < up ? 'sulk' : 'sulk'} since={up} pose={t < up ? 'fold' : 'shrug'} lx={kf(t, [[face + 0.1, 0], [wd(0, 'where'), -1], [wd(0, 'did'), -1], [up, 1], [q - 0.15, 1], [q + 0.1, 0]])} ly={t > wd(0, 'go') - 0.1 ? 0 : 0.4} a={sn(t, 2.8) * 3} /></Set></g>;
};

/* ---------------------------------------------------------------- 1 */
const S1: S = ({t}) => {
  const edge = wd(1, 'The', 3) - 0.1;
  if (t < edge) {
    const a = L(1) - 0.3, lit = pr(t, wd(1, 'Palace') - 0.2, wd(1, 'Mirrors') + 0.35), v = fly(t, [[a, 960, 560, 1.03], [edge, 960, 590, 1.16]]);
    return (
      <g><Paint /><Set id="hall" v={v}>
        <g opacity={lit}><Place id="evening" v={{cx: 960, cy: 540, z: 1}} d={0} /></g>
        <Mirrors t={t} n={90} lit={lit} />
        {[0, 1, 2, 3, 4].map((i) => { const b = wd(1, 'puppet') - 0.2 + i * 0.12, k = t < b ? 0 : pr(t, b, b + 0.5, back); return <Puppet key={i} t={t} id={i + 1} x={745 + i * 135} y={mix(-60, 790 - (i % 2) * 45, k)} s={2.1} string={420} shadow={0} arms={t > wd(1, 'show') ? 0.5 + 0.4 * sn(t, 0.7, i * 0.2) : 0.1} joy={1} turn={360 * eio(cl((t - wd(1, 'Mirrors') - i * 0.07) / 0.7))} />; })}
        <Kid t={t} id="proud" x={400} y={1010} gh={610} mood="happy" lx={0.4} lean={sn(t, 3) * 1.2} /><Kid t={t} id="dadilaugh" x={1540} y={1005} gh={610} lean={sn(t, 3.6) * 0.8} />
      </Set><C.Curtains t={t} p={pr(t, a + 0.35, a + 1.7, eio)} /></g>
    );
  }
  const make = wd(1, 'rectangle') - 0.25, p = pr(t, make, make + 0.95, eio), slide = (1 - pr(t, edge, wd(1, 'long') + 0.2, eo)) * 2300, r = curl(24, 8, 4, p, U, 84), tie = along(r, mix(0.5, 1 - (4 + 0.8) / 24, p));
  return (
    <g><Paint /><Set id={TOP} v={fly(t, [[edge, 960, 540, 1.02], [LE(1), 960, 540, 1.05]], 0.4)}><Carpet />
      {p > 0.98 && <g opacity={pr(t, make + 0.93, make + 1.15)}><Floor w={8} h={4} /></g>}
      <Rope t={t} p={r} cx={960 + slide} metres={24} run={t > wd(1, 'Use') - 0.1 ? cl((t - wd(1, 'Use') + 0.1) / 1.1) : cl((t - edge) / 2.2)} />
      <Brass t={t} x={960 + slide + tie[0]} y={540 + tie[1]} dx={mix(105, 1, p)} dy={mix(112, 84, p)} k={popIn(t, wd(1, 'twenty-four'))} hit={wd(1, 'metres')} s={56}>24 m</Brass>
      <King t={t} x={1765} y={KY} s={KS} mood={t > make ? 'sly' : 'proud'} was="proud" since={make} lx={-0.9} ly={0.7} a={sn(t, 2.6) * 4} kick={0.6} />
    </Set></g>
  );
};

/* ---------------------------------------------------------------- 2 */
const BIG = 430;
/** two squares, and a king who would like both */
const TwoSquares: S = ({t}) => {
  const a = wd(2, 'The', 2) - 0.35, sit = wd(2, 'king') + 0.12, hook = wd(2, 'two') - 0.12, pull = hook + 0.24, p = pr(t, pull, pull + 0.4, eio), x = mix(960, 745, p), v = knock(fly(t, [[a, 960, 560, 1.02], [hook + 2, 960, 560, 1.08]]), t, sit, 12);
  const y = t < sit ? mix(-80, 700, ei(cl((t - a) / (sit - a)))) : 700, sq = t < sit ? -0.1 : 0.16 * Math.exp(-(t - sit) * 7) + 0.03, girl = pull + 0.52, gone = pr(t, pull + 0.45, pull + 0.8, ei);
  return (
    <g><Paint /><Set id={TOP} v={v} blur={1}><Carpet w={1500} h={900} /><Floor w={2} h={1} u={BIG} cy={560} />
      <King t={t} x={x} y={y} s={3.6} sx={mix(t < sit ? 1 : 1.42, 1, p)} squash={sq} string={t < sit ? 300 : 200} shadow={t > sit ? 1 : 0} mood={t < hook ? 'sly' : t < pull + 0.3 ? 'shock' : 'sulk'} was={t < pull + 0.3 ? 'sly' : 'shock'} since={t < pull + 0.3 ? hook : pull + 0.3} lx={t < hook ? 0 : -0.8} a={p > 0 && p < 1 ? 10 : 0} />
      {t > hook && <C.Hook x={mix(2100, x + 88, pr(t, hook, pull, eo)) - gone * 1700} y={560} d={-1} s={1.05} />}
      {t > girl && <Puppet t={t} id={4} x={1175} y={mix(-60, 740, 1 - (1 - cl((t - girl) / 0.24)) ** 2)} s={3.4} string={300} joy={1} arms={0.8} lx={-1} />}
    </Set></g>
  );
};
const S2: S = ({t}) => {
  const one = wd(2, 'one') - 0.12, king = wd(2, 'The', 2) - 0.35;
  if (t >= king) return <TwoSquares t={t} />;
  if (t < one)
    return (
      <g><Paint /><Set id="hall" v={fly(t, [[L(2) - 0.3, 960, 560, 1.1], [one, 960, 520, 1.03]])}><Mirrors t={t} n={30} />
        {[...Array(36)].map((_, i) => { const r = Math.floor(i / 12), c = i % 12, b = L(2) - 0.25 + c * 0.05 + r * 0.12; return i === 30 ? <King key={i} t={t} x={300 + c * 120 + r * 25} y={mix(-100, 480 + r * 205, pr(t, b, b + 0.5, back))} s={1.7} mood="proud" string={900} kick={0.5} /> : <Puppet key={i} t={t} id={i} x={275 + c * 120 + r * 25} y={mix(-100, 470 + r * 205, pr(t, b, b + 0.5, back)) + sn(t, 1.2, rnd(i)) * 12} s={1.75} string={600} shadow={0} arms={0.2 + 0.2 * rnd(i)} lx={sn(t, 2, rnd(i * 4))} />; })}
      </Set></g>
    );
  const land = one + 0.3, spin = wd(2, 'spin') - 0.1, turn = 1080 * eio(cl((t - spin) / 1.15)), wh = Math.sin(cl((t - spin) / 1.15) * Math.PI), v = knock(fly(t, [[one, 960, 560, 1.03], [spin, 960, 550, 1.16], [wd(2, 'square', 2), 960, 540, 1.16], [king, 960, 540, 1.1]]), t, land, 9), cy = 560;
  return (
    <g><Paint /><Set id={TOP} v={v} blur={1}><Carpet w={1500} h={900} /><Floor w={1} h={1} u={BIG + 40} cy={cy} glow={0.35 * pr(t, wd(2, 'square', 2) - 0.1, wd(2, 'square', 2) + 0.1) * (1 - pr(t, wd(2, 'square', 2) + 0.3, wd(2, 'square', 2) + 0.8))} />
      <Puppet t={t} id={1} x={960} y={t < land ? mix(-50, cy + 195, ei(cl((t - one) / 0.3))) : cy + 195} s={3.9} turn={turn} whirl={wh * 1.6} arms={0.25 + wh * 0.35} squash={t < land ? -0.1 : 0.22 * Math.exp(-(t - land) * 7) * Math.cos((t - land) * 16)} joy={1} string={300} />
      <Brass t={t} x={960} y={cy - 235} dx={1} dy={-46} s={58} k={popIn(t, wd(2, 'one', 2))}>1 m</Brass><Brass t={t} x={1195} y={cy} dx={104} dy={0} s={58} k={popIn(t, wd(2, 'each', 2))}>1 m</Brass>
      {[0, 1].map((i) => <Puppet key={i} t={t} id={i + 6} x={[430, 1490][i]} y={[620, 640][i] + sn(t, 1.8, i * 0.4) * 14} s={2} string={600} shadow={0} lx={[1, -1][i]} oh={wh > 0.3} arms={t > land + 1.6 ? 0.7 : 0.15} turn={i ? turn * 0.34 : 0} />)}
    </Set></g>
  );
};

/* ---------------------------------------------------------------- 3 */
const side = (t: number, a: number) => (t < a ? 0 : (1 - pr(t, a + 0.35, a + 0.75)) * popIn(t, a, 0.2));
const tight = (t: number) => pr(t, wd(3, 'longest') + 0.2, wd(3, 'longest') + 0.4);
const S3: S = ({t}) => {
  const mira = wd(2, 'two') + 1.32, so = wd(3, 'So') - 0.15;
  if (t < mira) return <TwoSquares t={t} />;
  if (t < so) {
    const big = pr(t, wd(3, 'longest') - 0.15, wd(3, 'longest') + 0.35, back);
    return (
      <g><Paint /><Set id="hall" v={fly(t, [[mira, 960, 580, 1.03], [so, 960, 610, 1.13]])}><Mirrors t={t} n={30} />
        {(() => {
          // one rope, always equally long: it hangs slack, then the two of them pull it tight
          const len = 1282, far = mix(400, 672, big), y = 742, lean = (15 * tight(t) * Math.PI) / 180, half = far - 78 * Math.cos(lean) + 153 * Math.sin(lean), hy = y - 153 * Math.cos(lean) - 78 * Math.sin(lean), sag = Math.sqrt(Math.max(0, 0.375 * 2 * half * (len - 2 * half))), taut = tight(t), q = Math.sin(t * 44) * 3 * taut;
          return <g><Rope t={t} p={[...Array(41)].map((_, i) => { const u = i / 20 - 1; return [960 + u * half, hy + (1 - u * u) * sag + q * Math.cos(u * 9)] as Pt; })} cx={0} cy={0} metres={11} s={1.25} run={taut ? (t * 0.9) % 1 : -1} />
            {[-1, 1].map((d) => <Puppet key={d} t={t} id={d < 0 ? 2 : 5} x={960 + d * far + q} y={y} s={2.3} string={700} shadow={0} arms={0.62} lx={-d} oh={big > 0.5} a={d * 15 * taut} />)}</g>;
        })()}
        <Kid t={t} id="proud" x={960} y={1010} gh={690} mood="happy" was="happy2" since={wd(3, 'longest')} lean={sn(t, 1.9) * 2} dip={0.02 * Math.sin(big * Math.PI)} />
      </Set></g>
    );
  }
  const w = mix(8, 11, t < so + 0.1 ? 0 : pr(t, so + 0.1, so + 0.75, back)), W = Math.min(w, 11.6), h = 12 - W, ws = ['Eleven', 'one', 'eleven', 'one'] as const, on = [side(t, wd(3, 'Eleven', 2) - 0.05), side(t, wd(3, 'one', 2) - 0.05), side(t, wd(3, 'eleven', 3) - 0.05), side(t, wd(3, 'one', 3) - 0.05)], x0 = 960 - (W * U) / 2, y0 = 540 - (h * U) / 2, end = wd(3, 'Twenty-four');
  const lines: [Pt, Pt][] = [[[x0, y0], [x0 + W * U, y0]], [[x0 + W * U, y0], [x0 + W * U, y0 + h * U]], [[x0 + W * U, y0 + h * U], [x0, y0 + h * U]], [[x0, y0 + h * U], [x0, y0]]];
  void ws;
  return (
    <g><Paint /><Set id={TOP} v={knock(fly(t, [[so, 960, 540, 1.02], [LE(3), 960, 540, 1.05]], 0.4), t, so + 0.5, 12)}><Carpet /><Floor w={W} h={h} />
      <Loop t={t} w={W} h={h} run={t > end - 0.1 ? cl((t - end + 0.1) / 0.5) : -1} />
      {lines.map(([a, b], i) => on[i] > 0.02 && <path key={i} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke="#ff4f6d" strokeWidth={20 * on[i]} strokeLinecap="round" opacity={0.85} />)}
      <Silk t={t} x={960} y={y0 - 66} k={popIn(t, wd(3, 'eleven') - 0.05)} hot={on[0] + on[2]} s={56}>11 m</Silk><Silk t={t} x={x0 + W * U + 88} y={540} c="#2f7fc4" k={popIn(t, wd(3, 'one') - 0.05)} hot={on[1] + on[3]} s={56}>1 m</Silk>
      <Tag t={t} x={x0} y={y0 + h * U} hit={end} />
      <King t={t} x={1750} y={KY - 60} s={2.1} mood={t > so + 0.5 ? 'happy' : 'proud'} was="proud" since={so + 0.5} pose={t > so + 0.5 ? 'point' : 'fold'} lx={-1} ly={0.6} a={sn(t, 2.2) * 5} kick={1} />
    </Set></g>
  );
};

/* ---------------------------------------------------------------- 4 and 5 */
const Crowd: React.FC<{t: number; look: number; whirl?: number; knot?: number}> = ({t, look, whirl = 0, knot = 0}) => {
  const from = wd(4, 'down') - 0.1;
  return <g>{SQUASH.map((q) => {
    const b = q.king ? from : from + 0.25 + rnd(q.i * 3) * 1.0, k = cl((t - b) / 0.3), y = q.y - (1 - k * k) * 700, e = Math.max(0, t - b - 0.3), push = Math.sin(t * 7 + q.i * 2) * 5 * (1 - look) * (1 - cl(whirl)), turn = whirl * whirl * (900 + rnd(q.i) * 500), g = knot * (3 + q.row);
    const X0 = q.x - 960 + push, Y0 = y - 540, k2 = 1 - knot * 0.93, X = 960 + (X0 * Math.cos(g) - Y0 * 2 * Math.sin(g)) * k2, Y = 540 + mix(Y0, (X0 * Math.sin(g) * 0.5 + Y0 * Math.cos(g)), knot) * k2, d = Math.sign(960 + 78 - q.x), near = Math.abs(q.x - 1038) < 60;
    const lands = t < b + 0.3 ? -0.08 : 0.3 * Math.exp(-e * 6) * Math.cos(e * 15);
    if (k <= 0) return null;
    return q.king ? <King key="k" t={t} x={X} y={Y} s={1.12} sx={mix(0.9, 1, look)} mood={look > 0.5 ? 'sly' : 'proud'} was="proud" since={wd(4, 'spin') - 0.4} squash={lands} turn={turn} whirl={cl(whirl)} string={260} lx={t > wd(4, 'spin') - 0.15 ? 0 : look > 0.3 ? 0.9 : 0} ly={t > wd(4, 'spin') - 0.15 ? 0 : -0.9 * look} pose={whirl > 0.3 ? 'up' : 'fold'} a={knot * 200} />
      : <Puppet key={q.i} t={t} id={q.i} x={X} y={Y} s={1} sx={0.86} squash={lands} arms={mix(0.05 + 0.5 * rnd(q.i * 8), 0.5, cl(whirl))} lx={near ? d * 0.6 : d * look} ly={0} oh={look < 0.2 && rnd(q.i) > 0.5} turn={turn + d * -28 * look * (near ? 0 : -1)} whirl={cl(whirl)} dizzy={whirl > 1.1} string={180} a={(1 - look) * Math.sin(t * 5 + q.i) * 3 + knot * 300 * (rnd(q.i) - 0.5)} />;
  })}</g>;
};
const Eleven = Tag;
const S4: S = ({t}) => {
  const down = wd(4, 'and') - 0.02;
  if (t < down) {
    const me = wd(4, 'Me') - 0.1, y = mix(-100, 985, pr(t, L(4) - 0.3, L(4) + 0.25, back));
    return (
      <g><Paint /><Set id="high" v={fly(t, [[L(4) - 0.3, 960, 560, 1.03], [down, 960, 560, 1.12]])} blur={1}>
        {[0, 1, 2, 3, 4, 5].map((i) => <Puppet key={i} t={t} id={i + 7} x={[230, 420, 610, 1330, 1510, 1700][i] + (t > me + 0.3 ? (i < 3 ? -40 : 40) : 0) * eo(cl((t - me - 0.3) * 4))} y={760 + (i % 2) * 90 + sn(t, 1.3, i * 0.2) * 12} s={3} string={900} shadow={0} arms={0.5} lx={i < 3 ? 1 : -1} oh a={(i < 3 ? -9 : 9) * pr(t, me + 0.3, me + 0.6)} />)}
        <King t={t} x={960} y={y} s={7} mood={inside(me, t, wd(4, 'says')) ? 'shout' : 'proud'} was={t < wd(4, 'says') ? 'proud' : 'shout'} since={t < wd(4, 'says') ? me : wd(4, 'says')} pose={inside(me, t, wd(4, 'king')) ? 'point' : 'fold'} ly={0} a={sn(t, 2.4) * 3} />
      </Set></g>
    );
  }
  const eleven = wd(4, 'Eleven'), what = wd(4, 'Whatever'), look = pr(t, wd(4, 'do', 1) - 0.1, wd(4, 'not') + 0.4), v = fly(t, [[down, 960, 540, 1.24], [eleven - 0.2, 960, 540, 1.24], [eleven + 0.2, 560, 520, 2.7], [what, 760, 520, 2.8], [wd(4, 'spin'), 1030, 520, 2.75], [LE(4) + 1, 1030, 520, 2.9]], 0.5);
  return (
    <g><Paint /><Set id={TOP} v={knock(v, t, wd(4, 'come'), 10, 0.6)} blur={0}><Carpet /><Floor w={11} h={1} glow={0.8 * Math.max(0, Math.sin(cl((t - eleven + 0.1) / 0.9) * Math.PI * 2))} /><Loop t={t} w={11} h={1} /><Eleven t={t} k={1 - pr(t, eleven - 0.35, eleven - 0.2)} /><Crowd t={t} look={look} /></Set></g>
  );
};
const S5: S = ({t}) => {
  const say = wd(5, 'Spin') - 0.05, go = wd(5, 'says') + 0.15, twang = wd(5, 'Twang') - 0.05, boing = wd(5, 'Boing') - 0.02, chase = wd(5, 'And') - 0.1;
  if (t < boing) {
    const whirl = t < go ? 0 : 0.15 + 1.6 * (t - go) / (boing - go), knot = pr(t, twang, boing, ei), v = fly(t, [[L(5) - 0.4, 1030, 520, 2.8], [say, 1030, 520, 3.05], [go, 1000, 530, 1.9], [wd(5, 'Whirr'), 960, 540, 1.24], [boing, 960, 540, 1.5]], 0.5);
    return (
      <g><Paint /><Set id={TOP} v={v}><Carpet /><Floor w={11} h={1} /><Loop t={t} w={11} h={1} /><Eleven t={t} k={popIn(t, wd(5, 'Whirr') - 0.15)} />
        {t < go ? <g>{SQUASH.map((q) => q.king ? <King key="k" t={t} x={q.x} y={q.y} s={1.12} mood={t < say ? 'sly' : 'shout'} was="sly" since={say} string={260} pose={t < say ? 'fold' : 'up'} squash={t < say ? 0.06 * cl((t - say + 0.4) / 0.4) : -0.08 * Math.exp(-(t - say) * 5)} /> : <Puppet key={q.i} t={t} id={q.i} x={q.x} y={q.y} s={1} sx={0.86} string={180} lx={Math.sign(1038 - q.x) * (Math.abs(q.x - 1038) < 60 ? 0.6 : 1)} oh={t > say} arms={t > say ? 0.75 : 0.1} turn={t < say + 0.05 ? Math.sign(1038 - q.x) * (Math.abs(q.x - 1038) < 60 ? 0 : 28) : 0} />)}</g> : <Crowd t={t} look={1} whirl={whirl} knot={knot} />}
      </Set></g>
    );
  }
  if (t < chase) {
    const e = t - boing, sq = 0.42 * Math.exp(-e * 3.4) * Math.cos(e * 15), hop = e < 1.5 ? Math.abs(Math.sin(e * 5.2)) * 90 * Math.exp(-e * 1.8) : 0, arms = wd(5, 'seventy-two');
    return (
      <g><Paint /><Set id="hall" v={knock(fly(t, [[boing, 960, 560, 1.12], [boing + 0.7, 960, 560, 1.03], [chase, 960, 560, 1.1]]), t, boing, 26, 0.6)} blur={0.6}>
        <ellipse cx={960} cy={1000} rx={300 - hop} ry={26} fill="#7a5a3a" opacity={0.3} />
        <C.Ball t={t} x={960} y={724 - hop * 0.75} r={mix(130, 246, pr(t, boing, boing + 0.4, back))} a={sn(e, 2.7) * 11 * (1 + 0.5 * cl(e - 1))} sq={sq} king={t < wd(5, 'one') ? 'shock' : t < arms ? 'sulk' : 'hope'} />
      </Set></g>
    );
  }
  const see = wd(5, 'rolling') - 0.25, bx = kf(t, [[chase, 230], [see, 470], [LE(5) + 0.4, 1420]], (x) => x), tx = t < see + 0.12 ? 1130 : mix(1130, 1990, Math.pow(cl((t - see - 0.12) / 1.45), 1.3)) , hop = Math.abs(Math.sin((bx - 230) / 95)) * 34;
  return (
    <g><Paint /><Set id="hall" v={fly(t, [[chase, 900, 600, 1.1], [LE(5) + 0.4, 1060, 600, 1.1]])}><Mirrors t={t} n={24} />
      <C.Trolley t={t} x={tx} y={985} s={1.05} roll={tx - 1130} fear={cl((t - see + 0.1) * 5)} />
      <ellipse cx={bx} cy={1000} rx={190 - hop} ry={18} fill="#7a5a3a" opacity={0.3} />
      <C.Ball t={t} x={bx} y={795 - hop} r={168} a={((bx - 230) / 168) * 57.3} sq={0.1 * Math.cos((bx - 230) / 47)} king="happy" />
      <ellipse cx={0} cy={0} rx={0.1} ry={0.1} fill="none" />
    </Set></g>
  );
};

/* ---------------------------------------------------------------- 6 */
/** Mira on her knees, the rope through her fists and away to the right. tug 0..1 */
const Pulling: React.FC<{t: number; tug: number; mood: any; was?: any; since?: number; post?: boolean; run?: number; x?: number; y?: number; gh?: number}> = ({t, tug, mood, was, since, post, run = -1, x = 640, y = 990, gh = 800}) => {
  const lean = -tug * 7, a = C.at('pull', x, y, gh, 700, 572, lean), b = C.at('pull', x, y, gh, 838, 532, lean), shake = Math.sin(t * 46) * 5 * tug, end: Pt = post ? [1560, 800] : [2150, 640];
  const N = 40, tail: Pt[] = [...Array(14)].map((_, i) => { const p = i / 13; return [a[0] - 40 + Math.sin(p * 5) * 60 - p * 130, mix(a[1] + 6, y - 6, Math.min(1, p * 1.5)) + (p > 0.66 ? Math.sin(p * 20) * 7 : 0)] as Pt; }).reverse();
  const main: Pt[] = [...Array(N)].map((_, i) => { const p = i / (N - 1); return [mix(b[0] - 4, end[0], p), mix(b[1], end[1], p) + Math.sin(p * Math.PI) * (46 * (1 - tug) + shake * Math.sin(p * 18))] as Pt; });
  const path = [...tail, a, b, ...main];
  return (
    <g>
      <Kid t={t} id="pull" x={x} y={y} gh={gh} mood={mood} was={was} since={since} lx={0.7} ly={0.2} lean={lean} />
      <g transform="translate(0 0)"><Rope t={t} p={path} cx={0} cy={0} metres={13} s={1.5} run={run} /></g>
      {/* her fingers close over the rope */}
      {[a, b].map(([hx, hy], i) => <g key={i} transform={`translate(${hx} ${hy}) rotate(${i ? 8 : 4}) scale(${gh / 800})`} strokeLinejoin="round">{[-17, 0, 17].map((q) => <rect key={q} x={q - 9} y={-17} width={18} height={35} rx={9} fill="#cf8a5e" stroke="#5a2a18" strokeWidth={3} />)}</g>)}
      {post && <g transform="translate(1560 990)" strokeLinejoin="round"><ellipse cy={0} rx={86} ry={14} fill="#7a5a3a" opacity={0.3} /><path d="M-56 0Q-50 -34 -28 -40V-230H28V-40Q50 -34 56 0Z" fill="url(#goldf)" stroke={INK} strokeWidth={6} /><circle cy={-250} r={36} fill="url(#gold)" stroke={INK} strokeWidth={6} />{[-205, -185, -165].map((q) => <path key={q} d={`M-34 ${q}Q0 ${q + 16} 34 ${q}`} stroke={INK} strokeWidth={19} fill="none" />)}{[-205, -185, -165].map((q) => <path key={'b' + q} d={`M-34 ${q}Q0 ${q + 16} 34 ${q}`} stroke="#2b7fb0" strokeWidth={12} fill="none" />)}</g>}
    </g>
  );
};
const WINDOWS: [number, number][] = [[422, 625], [836, 1080], [1296, 1492]];
const S6: S = ({t}) => {
  const no = wd(6, 'no') - 0.05, guests = wd(6, 'And') - 0.05;
  if (t < guests) {
    const beat = (a: number) => Math.exp(-(((t - a) * 5) ** 2)), tug = Math.min(1, beat(wd(6, 'need')) + beat(wd(6, 'more')) + beat(wd(6, 'rope')) + beat(no)) * 0.8 + 0.2;
    return (
      <g><Paint /><Set id="hall" v={fly(t, [[L(6) - 0.3, 960, 600, 1.12], [guests, 960, 590, 1.05]])}><Mirrors t={t} n={24} />
        <Pulling t={t} tug={tug} post mood={t < no ? 'shock' : 'worry'} was="shock" since={no} />
        <Brass t={t} x={1560} y={826} dx={1} dy={76} hit={no} s={60}>24 m</Brass>
        <King t={t} x={1210} y={560 + sn(t, 2) * 8 - tug * 30} s={2.7} string={700} mood={t < no ? 'proud' : 'hope'} was="proud" since={no} pose={t < no ? 'fold' : 'shrug'} lx={-0.8} ly={t < no ? 0.6 : 0} kick={0.7} a={sn(t, 2.7) * 4 + tug * 3} />
      </Set></g>
    );
  }
  const g = t - guests, mid = wd(6, 'guests') - 0.05;
  return (
    <g><Paint /><Set id="evening" v={knock(fly(t, [[guests, 960, 600, 1.14], [LE(6) + 0.4, 960, 570, 1.05]]), t, mid, 10)}><Mirrors t={t} n={30} />
      <clipPath id="panes">{WINDOWS.map(([a, b]) => <path key={a} d={`M${a} 690V430Q${(a + b) / 2} 180 ${b} 430V690Z`} />)}</clipPath>
      <g clipPath="url(#panes)" fill="#3a2a6a" opacity={0.62}>{[...Array(15)].map((_, i) => { const x = i * 150 - 150 + g * 95, y = 700 - Math.abs(Math.sin(t * 5 + i * 1.3)) * 12, s = 0.86 + 0.24 * rnd(i); return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-62 10Q-60 -96 0 -100Q60 -96 62 10Z" /><circle cy={-138} r={38} />{i % 3 === 0 ? <path d="M-44 -144Q-50 -200 0 -200Q50 -200 44 -144Z" /> : i % 3 === 1 ? <circle cx={30} cy={-164} r={18} /> : <path d="M-52 -164H52L30 -176V-206H-30V-176Z" />}</g>; })}</g>
      <Kid t={t} id="cheeks" x={960} y={990} gh={630} mood="shock" was="worry" since={mid} lx={0} lean={Math.sin(t * 24) * 0.7 * cl((t - mid) * 4)} />
    </Set></g>
  );
};

/* ---------------------------------------------------------------- 7 */
const Lamp: React.FC<{t: number; x: number; y: number; q: string; a: number; s: number}> = ({t, x, y, q, a, s}) => t < a ? null : (
  <g transform={`translate(${x} ${y})`} fontFamily="Baloo2Film" fontWeight={800} textAnchor="middle" fontSize={s * 1.135} strokeLinejoin="round" opacity={cl((t - a) / 0.12)}>
    <text y={s * 0.35} fill="#ffdc6a" stroke="#ffd34a" strokeWidth={34} opacity={0.4 + 0.08 * sn(t, 1.1)}>{q}</text><text y={s * 0.35} fill={INK} stroke={INK} strokeWidth={15}>{q}</text>
    <text y={s * 0.35} fill="#fff3b8" stroke="#ffb52e" strokeWidth={4}>{q}</text><text y={s * 0.35} fill="none" stroke="#fffef2" strokeWidth={5} strokeDasharray="0.1 13" strokeLinecap="round">{q}</text>
  </g>
);
const S7: S = ({t}) => {
  const top = wd(7, 'The', 2) - 0.15;
  if (t < top) {
    const p: Pt[] = [[230, 900], [800, 900], [860, 985], [150, 985], [230, 900]];
    return (
      <g><Paint /><Set id="evening" v={fly(t, [[L(7) - 0.3, 1060, 560, 1.14], [wd(7, 'points'), 960, 590, 1.12], [top, 850, 625, 1.24]])}><Mirrors t={t} n={30} />
        <path d="M230 900L800 900L860 985L150 985Z" fill="#fff3d8" stroke="#c8893a" strokeWidth={3} /><Rope t={t} p={p} cx={0} cy={0} metres={24} s={0.85} run={cl((t - wd(7, 'points')) / 1.3)} />
        <Kid t={t} id="wonder" x={480} y={880} gh={530} mood={t < wd(7, 'lights') ? 'worry' : 'happy2'} was="worry" since={wd(7, 'lights')} lx={0.8} ly={-0.4} />
        <Kid t={t} id="dadi" x={1230} y={1010} gh={640} lean={-2.5 * pr(t, wd(7, 'points') - 0.2, wd(7, 'points') + 0.2)} />
      </Set></g>
    );
  }
  const a = wd(7, 'distance'), per = wd(7, 'perimeter') - 0.05, but = wd(7, 'But'), edge = wd(7, 'edge', 2), sp = wd(7, 'space') - 0.05, area = wd(7, 'area') - 0.1;
  const fall = edge + 0.12, wob = Math.sin(t * 11) * 13 * cl((t - but) * 1.2), ky = t < but + 0.35 ? mix(-50, 486, ei(cl((t - but + 0.05) / 0.4))) : t < fall ? 486 : 486 - 700 * ei(cl((t - fall) / 0.5));
  return (
    <g><Paint /><Set id={TOP} v={fly(t, [[top, 960, 540, 1.1], [but, 960, 530, 1.16], [LE(7), 960, 540, 1.24]], 0.5)}><Carpet /><Floor w={11} h={1} glow={0.75 * pr(t, sp, sp + 0.7) + (t > area ? 0.12 * sn(t, 1) : 0)} />
      {t > area && <g transform={`translate(960 540) scale(${popIn(t, area)})`}><Txt x={0} y={31} s={88} c="#8f1d3f">area</Txt></g>}
      <Loop t={t} w={11} h={1} run={t < per + 0.2 ? cl((t - a) / (per - a)) * 1.02 : -1} lit={t > sp ? 1 : 1} /><Tag t={t} />
      <Lamp t={t} x={960} y={396} q="perimeter" a={per} s={104} />
      {t > but - 0.1 && t < fall + 0.6 && <King t={t} x={1390} y={ky} s={1.75} string={500} mood={t < but + 0.4 ? 'proud' : t < fall ? 'hope' : 'shock'} was="hope" since={t < fall ? but + 0.4 : fall} pose={t < but + 0.4 ? 'fold' : 'shrug'} a={t < fall ? wob : 70 * cl((t - fall) * 4)} lx={0} ly={1} kick={2} />}
    </Set></g>
  );
};

/* ---------------------------------------------------------------- 8 to 12: one stage, one rope */
const kingLand = MOVES[4].king!, kingBack = MOVES[6].king!, liftAt = wd(12, 'Up') - 0.02;
const Stage: React.FC<{t: number; v?: View; look?: number; flags?: boolean; at?: Pt; drumK?: number}> = ({t, v = frame(t), look = 0, flags = true, at, drumK = 1}) => {
  const s = stageAt(t), {w, h} = s, x0 = 960 - (w * U) / 2, y0 = 540 - (h * U) / 2, m = MOVES[Math.max(0, s.k)], moving = t > m.t0 && t < m.t1 ? 1 : 0, was = t < m.t0 + 0.14 || s.k < 0 ? MOVES[s.k - 1] || {w: 11, h: 1} : m, fold = s.k < 0 ? 1 : t < m.t0 + 0.14 ? 1 - cl((t - m.t0) / 0.13) : popIn(t, m.t1 - 0.2, 0.25);
  const hit = Math.min(...s.dolls.filter((d) => d.on).map((d) => d.hit), 9), drum = wd(8, 'But') - 0.3;
  // the king, whenever he is not on a square
  let king: React.ReactNode = null;
  const onStage = s.dolls.some((d) => d.id === KING), hang = (extra: Partial<React.ComponentProps<typeof King>>, y = KY) => <King t={t} x={KX} y={y} s={KS} lx={-0.8} ly={0.6} a={sn(t, 2.6) * 4} kick={0.6} {...extra} />;
  if (!onStage) {
    const n = MOVES.findIndex((q) => t < q.t1), last = MOVES[(n < 0 ? MOVES.length : n) - 1], joy = last && t < last.land1 + 0.3 && t > last.t1;
    if (t < kingLand - 0.9) hang({}), (king = hang(look ? {mood: 'sulk', was: 'proud', since: wd(10, 'Number'), lx: -0.6, ly: 0.9} : joy ? {mood: 'hope', pose: 'hang', kick: 1.8, ly: 0.9} : moving ? {mood: 'sly'} : {mood: 'sulk', was: 'hope', since: last ? last.land1 + 0.3 : 0}));
    else if (t < kingLand) king = hang({mood: 'happy', pose: 'up'}, KY - 900 * ei(cl((t - kingLand + 0.9) / 0.5)));
    else if (t > MOVES[5].t0 && t < kingBack) {
      const bare = MOVES[5].t1 - 0.25, big = pr(t, bare, bare + 0.35, back), X = x0 + (KINGS[0] + 0.5) * U + big * 152, Y = y0 + (KINGS[1] + 1) * U - 10, gone = ei(cl((t - liftAt) / 0.32)), back2 = liftAt + 0.75;
      king = t < liftAt + 0.4 ? <King t={t} x={X} y={Y - gone * 1000} s={mix(0.84, 1.6, big)} string={300} shadow={0} mood={t < bare ? 'proud' : 'shock'} was="proud" since={bare} pose={t < bare ? 'wave' : t > liftAt ? 'up' : 'hang'} ly={t > bare + 0.55 && t < liftAt ? 0 : t < bare ? 0 : 1} squash={t > liftAt ? -0.25 : 0} kick={t > bare ? 1.6 : 0} />
        : t > back2 && t < kingBack - 0.75 ? hang({mood: 'sulk', kick: 0.3, ly: 0}, mix(-60, KY, pr(t, back2, back2 + 0.4, back))) : t > kingBack - 0.75 && t < kingBack ? hang({mood: 'happy', pose: 'up'}, KY - 900 * ei(cl((t - kingBack + 0.75) / 0.36))) : null;
    }
  }
  return (
    <g><Paint /><Set id={TOP} v={v}><Carpet />
      <g data-stage={`${w},${h}`} data-steady={s.steady ? 1 : 0}><Floor w={w} h={h} />
        {t > MOVES[4].land1 + 0.2 && t < kingLand && <rect x={x0 + KINGS[0] * U + 6} y={y0 + KINGS[1] * U + 6} width={U - 12} height={U - 12} rx={10} fill="#ff9d2e" opacity={0.4 + 0.35 * sn(t, 0.5)} />}
        <Loop t={t} w={w} h={h} run={moving ? (t * 1.4) % 1 : -1} />
        {[...s.dolls].sort((a, b) => a.y - b.y || a.up - b.up || a.x - b.x).map((d) => {
          const X = x0 + d.x * U, Y = y0 + d.y * U - 9 - d.up * 1050, sq = d.on ? 0.3 * Math.exp(-d.hit * 7) * Math.cos(d.hit * 17) : -0.12, tx = (at ? at[0] : KX) - X, ty = (at ? at[1] : KY - 180) - Y + 60 * (at ? 1 : 0), n = Math.hypot(tx, ty) || 1;
          return d.id === KING ? <King key="k" t={t} x={X} y={Y} s={0.84} string={d.on ? 60 : 300} shadow={d.on ? 1 : 0} mood={t > wd(11, 'comes') ? 'happy' : 'proud'} pose={d.on ? 'wave' : 'up'} squash={sq} stand={d.on} turn={0} />
            : <Puppet key={d.id} t={t} id={d.id} x={X} y={Y} s={0.92} string={d.on ? 26 : 120} shadow={d.on ? 1 : 0} squash={sq} turn={d.on && !look ? jig(t, d.id) * cl((d.hit - 0.4) * 2) : 0} arms={d.on ? 0.3 + 0.2 * sn(t, 1.1, rnd(d.id)) : 0.9} joy={look ? 0 : 0.8} lx={look * (tx / n)} ly={look * (ty / n)} stand={d.on} />;
        })}
        {flags && <g>
        <Tag t={t} x={x0} y={y0 + h * U} hit={s.k === 0 ? wd(8, 'twenty-four') : m.t1 + 0.1} />
        {fold > 0.03 && <><g transform={`translate(960 ${y0 - 58}) scale(${fold})`}><Silk t={t} x={0} y={0}>{`${was.w} m`}</Silk></g>
        <g transform={`translate(${x0 + w * U + 82} 540) scale(${fold})`}><Silk t={t} x={0} y={0} c="#2f7fc4">{`${was.h} m`}</Silk></g></>}
        </g>}
      </g>
      <Drum t={t} x={262} y={790} n={s.count || null} hit={hit} k={popIn(t, drum) * drumK} />
      {t > wd(8, 'The', 2) - 0.1 && t < wd(8, 'But') + 0.4 && (() => {
        // one samosa got away. It tiptoes past, freezes on "still", and runs
        const a = wd(8, 'The', 2) - 0.1, stop = wd(8, 'still') - 0.05, off = wd(8, 'twenty-four') + 0.35, x = kf(t, [[a, 1530], [stop, 1240], [off, 1240], [wd(8, 'But') + 0.4, 560]], (q) => q), go = t < stop || t > off ? 1 : 0;
        return <C.Samosa t={t} x={x} y={940} s={0.95 * popIn(t, a, 0.2) * (1 - pr(t, wd(8, 'But') + 0.25, wd(8, 'But') + 0.4))} fear={go ? 0.9 : 0.25} a={go ? Math.sin(t * 18) * 9 : 0} />;
      })()}
      {king}
    </Set></g>
  );
};
const S8: S = ({t}) => {
  const top = wd(8, 'Ten') - 0.25, king = wd(8, 'The', 3) - 0.12;
  if (t < top) { const p = pr(t, wd(8, 'pulls') - 0.1, wd(8, 'apart'), eio); return <g><Paint /><Set id="hall" v={fly(t, [[L(8) - 0.3, 900, 640, 1.2], [top, 860, 640, 1.32]])}><Mirrors t={t} n={20} /><Pulling t={t} tug={0.15 + p * 0.85} mood="happy" was="happy2" since={wd(8, 'pulls')} run={1 - ((t * 0.8) % 1)} /></Set></g>; }
  if (t < king) return <Stage t={t} />;
  const cry = wd(8, 'And') - 0.02, shut = wd(8, 'no') + 0.12, reach = eo(cl((t - shut + 0.3) / 0.3)), bye = ei(cl((t - LE(8) + 0.02) / 0.35)), jaw = t < shut ? 0 : -26 * Math.exp(-(t - shut) * 9);
  return (
    <g><Paint /><Set id="high" v={knock(fly(t, [[king, 960, 540, 1.04], [LE(8), 960, 540, 1.12]]), t, shut, 8)} blur={1}><Mirrors t={t} n={20} o={0.8} />
      <King t={t} x={960} y={1125 + jaw - (inside(cry, t, shut) ? 22 : 0)} s={8} mood={t < cry ? 'sulk' : t < shut ? 'shout' : 'sulk'} was={t < cry ? 'proud' : t < shut ? 'sulk' : 'shout'} since={t < cry ? wd(8, 'must') : t < shut ? cry : shut} pose="fold" squash={inside(cry, t, shut) ? -0.05 : 0} lx={t < cry ? kf(t, [[king, 0], [wd(8, 'must'), -0.9], [wd(8, 'wait'), 0.9]]) : t > shut + 0.1 ? 0.9 : 0} ly={t > shut + 0.1 ? 0.9 : t < cry ? -0.5 : 0} blinky={t > shut + 0.3 || t < cry} a={sn(t, 2.8) * 2} />
      {t > shut - 0.32 && <C.Hook x={mix(2200, 1000, reach) + bye * 1300} y={632 + jaw} d={1} s={1.15} />}
    </Set></g>
  );
};
const S9: S = ({t}) => {
  const now = wd(9, 'Now') - 0.32, not = wd(9, 'Not') + 0.05;
  if (t < now) return <Stage t={t} v={fly(t, [[L(9) - 0.3, 960, 546, 1.14], [wd(9, 'Eight'), 960, 546, 1.14], [wd(9, 'four'), 960, 546, 1.12], [wd(9, 'Same') - 0.25, 960, 546, 1.12], [wd(9, 'rope') + 0.1, 934, 555, 1.42], [now, 934, 555, 1.42]], 0.3)} drumK={1 - pr(t, wd(9, 'Same') - 0.3, wd(9, 'Same') - 0.15)} />;
  const y = t < not ? mix(-900, -70, pr(t, now, now + 0.42, back)) : mix(-70, -1100, ei(cl((t - not) / 0.32)));
  return <g><Stage t={t} v={{cx: 934, cy: 555, z: 1.42}} drumK={0} /><rect width={1920} height={1080} fill="#fff3d3" opacity={0.42 * pr(t, now, now + 0.2) * (1 - pr(t, not, not + 0.3))} /><Paint /><King t={t} x={960} y={y} s={7} a={180 + sn(t, 1.9) * 4} string={0} mood={t < not ? 'hope' : 'shock'} was="hope" since={not} pose={t < not ? 'hang' : 'up'} lx={0} ly={0} /></g>;
};
const S10: S = ({t}) => {
  const face = wd(10, 'Do') - 0.12, yes = wd(10, 'Yes') - 0.25;
  if (inside(face, t, yes)) {
    const am = wd(10, 'am') + 0.25, i = wd(10, 'I') - 0.05;
    return <g><Paint /><Set id="high" v={fly(t, [[face, 960, 540, 1.03], [am, 960, 560, 1.2], [yes, 960, 560, 1.2]])} blur={1}><Mirrors t={t} n={26} o={0.8} /><King t={t} x={960} y={1130} s={8} mood={t < am ? (Math.sin(t * 19) > -0.3 ? 'shout' : 'proud') : 'proud'} was={t < am ? 'proud' : 'shout'} since={t < am ? face - 1 : am} pose={t < i ? 'fold' : t < am ? 'shrug' : 'fold'} a={sn(t, 2.2) * 3} /></Set></g>;
  }
  const look = pr(t, yes + 0.05, yes + 0.3);
  if (inside(yes, t, wd(10, 'Number') - 0.12)) return <Stage t={t} look={look} flags={false} v={fly(t, [[yes, 1500, 470, 1.9], [wd(10, 'Number'), 1530, 450, 2.05]])} drumK={0} />;
  return <Stage t={t} look={t > yes ? 1 : 0} />;
};
const S11: S = ({t}) => {
  const cut = wd(11, 'square') - 0.1, back1 = wd(11, 'Thirty-six') - 0.15, wave = wd(11, 'as') - 0.05;
  if (inside(cut, t, back1)) return (
    <g><Paint /><Set id="hall" v={fly(t, [[cut, 960, 560, 1.12], [back1, 960, 560, 1.2]])}><Mirrors t={t} n={50} /><Kid t={t} id="joy" x={760} y={1010 - Math.abs(Math.sin((t - cut) * 6.5)) * 26} gh={650} mood="laugh" lean={sn(t, 1) * 2} /><Kid t={t} id="dadilaugh" x={1270} y={1008} gh={620} lean={sn(t, 1.4) * 1.3} /></Set></g>
  );
  if (t < wave) return <Stage t={t} />;
  const X = 960 + (KINGS[0] + 0.5 - 3) * U, Y = 540 + (KINGS[1] + 0.5 - 3) * U;
  const v = {cx: X - 70, cy: Y - 62, z: mix(3.2, 3.9, pr(t, wave, LE(11) + 0.3))};
  return <g><Stage t={t} flags={false} look={1} at={[X, Y]} drumK={0} v={v} /><g transform={`translate(960 540) scale(${v.z}) translate(${-v.cx} ${-v.cy})`}><C.Petals t={t} a={wave + 0.1} x={X} y={Y + 44} w={190} h={210} /></g></g>;
};
const S12: S = ({t}) => <Stage t={t} />;

/* ---------------------------------------------------------------- 13 */
const Q = 44, ROWS: [number, number][] = [[432, 250], [1004, 250], [1532 - 24, 250], [500, 512], [960, 512], [1400, 512]], TINT = ['#e4583f', '#e08a1d', '#2f8f6b', '#3a7fc4', '#8a5cc9', '#c43f73'];
const S13: S = ({t}) => {
  const same = wd(13, 'same') - 0.1, p = 1 - pr(t, same, same + 1, eio), least = wd(13, 'Our'), most = wd(13, 'The', 3), line = pr(t, same + 0.95, same + 1.2) * 1, hop = wd(13, 'most') - 0.35, rows = (i: number): Pt => ROWS[i];
  return (
    <g><Paint /><Set id={TOP} v={fly(t, [[L(13) - 0.3, 960, 540, 1.02], [LE(13) + 0.3, 960, 540, 1.04]], 0.3)} blur={1}><Carpet w={1740} h={1000} />
      {SIX.map((q, i) => {
        const [x, y] = rows(i), b = L(13) - 0.1 + i * 0.09, k = popIn(t, b), star = i === 0 ? cl((t - least) * 5) * cl((most - t) * 5) : i === 5 ? cl((t - most) * 5) : 0, a = wd(13, 'areas') - 0.1 + i * 0.1, sway = 1 + star * (0.06 + 0.03 * Math.sin(t * 7));
        void a;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${k * sway})`} data-six={`${q.w},${q.h}`}>
            <rect x={(-q.w * Q) / 2 - 9} y={(-q.h * Q) / 2 - 9} width={q.w * Q + 18} height={q.h * Q + 18} rx={8} fill={TINT[i]} stroke={INK} strokeWidth={4} /><Floor w={q.w} h={q.h} u={Q} cx={0} cy={0} glow={star * 0.5} />
          </g>
        );
      })}
      {SIX.map((q, i) => { const [x, y] = rows(i), k = t < L(13) - 0.1 + i * 0.09 + 0.3 ? 0 : 1, u = 1 - p; return k ? <g key={i} data-sixrope={i}><Rope t={t} p={unroll(q.w, q.h, u, Q)} cx={mix(x, 960, u)} cy={mix(y, 712 + i * 49, u)} metres={24} s={0.75} c={TINT[i]} /></g> : null; })}
      {SIX.map((q, i) => { const a = wd(13, 'areas') - 0.1 + i * 0.1, n = popIn(t, a), [x, y] = rows(i), s = i === 0 ? 66 : 80, big = i === 0 ? cl((t - least) * 5) * cl((most - t) * 5) : i === 5 ? cl((t - most) * 5) : 0; return n > 0 && <g key={i} transform={`translate(${x} ${y}) scale(${n * (1 + big * 0.18)})`}><rect x={-s * 0.8} y={-s * 0.56} width={s * 1.6} height={s * 1.12} rx={14} fill="#fffaf0" stroke={TINT[i]} strokeWidth={6} /><Txt x={0} y={s * 0.355} s={s} c={TINT[i]}>{String(q.w * q.h)}</Txt></g>; })}
      {line > 0 && [-1, 1].map((d) => <path key={d} d={`M${960 + d * 12 * Q} 684V985`} stroke="#fff8e4" strokeWidth={7} strokeDasharray="4 16" strokeLinecap="round" opacity={line} />)}
      {t > hop - 0.4 && <King t={t} x={1712} y={mix(-60, 640, pr(t, hop - 0.3, hop + 0.2, back))} s={2.2} string={700} mood="happy" pose="wave" lx={-0.7} />}
      {inside(least, t, most + 0.2) && <Puppet t={t} id={3} x={250} y={mix(-60, 226, pr(t, least, least + 0.35, back) - pr(t, most, most + 0.2, ei))} s={1.35} string={400} arms={0.1} oh lx={0} />}
    </Set></g>
  );
};

/* ---------------------------------------------------------------- 14 and 15 */
const Yours: React.FC<{t: number}> = ({t}) => {
  const can = [wd(14, 'eight') - 0.15, wd(14, 'five') - 0.15], lay = wd(14, 'Another') - 0.1, x = (1 - pr(t, lay, lay + 0.8, eo)) * 2300, open = curl(20, 8, 2, 0, V, 62), sit = 300 + open.reduce((m, q) => (Math.abs(q[0] - 300) < Math.abs(m[0] - 300) ? q : m))[1], quiz = LE(14) + 0.05, ans = L(15) - 0.12, roll = t > wd(14, 'Which') && t < ans ? 1 : 0, win = wd(15, 'Twenty-five') + 0.3;
  const k5 = popIn(t, wd(14, 'Which') - 0.4);
  return (
    <g><Paint /><Set id={TOP} v={fly(t, [[L(14) - 0.3, 960, 540, 1.02], [ans, 960, 540, 1.05], [LE(15), 960, 540, 1.03]], 0.4)} blur={1}><Carpet w={1740} h={1000} />
      <Confetti t={t} a={win} x={1330} y={600} n={90} v={820} />
      {YOURS.map((q, i) => {
        const a = can[i], p = pr(t, a, a + 0.8, eio), r = curl(20, q.w, q.h, p, V, 62), tie = along(r, mix(0.5, q.w / 40, p)), cx = mix(960, q.cx, p) + x, cy = mix(300, q.cy, p) - (i ? 560 * (1 - pr(t, a - 0.4, a, eo)) : 0), all = lands(i), on = all.filter((d) => t >= d.land), label = 1 - pr(t, q.a + 0.1, q.a + 0.3), last = on.length ? t - on[on.length - 1].land : 9;
        if (i && t < a - 0.4) return null;
        return (
          <g key={i} data-yours={`${q.w},${q.h}`} data-steady={t > q.b ? 1 : 0}>
            {p > 0.99 && <Floor w={q.w} h={q.h} u={V} cx={q.cx} cy={q.cy} glow={i && t > win ? 0.25 + 0.15 * sn(t, 0.6) : 0} />}
            <Rope t={t} p={r} cx={cx} cy={cy} metres={20} s={0.9} c="#8a4bc0" run={roll ? (t * 0.7 + i * 0.5) % 1 : -1} />
            {p > 0.6 && label > 0 && <g opacity={label} transform={`translate(${q.cx} ${q.cy}) scale(${popIn(t, a + 0.55)})`}><Txt x={0} y={36} s={104} c="#8f1d3f">{`${q.w} × ${q.h}`}</Txt></g>}
            {all.map((d, j) => { const f = cl((t - d.land + 0.3) / 0.3), e = t - d.land; return f <= 0 ? null : <Puppet key={j} t={t} id={j + i * 3} x={q.cx + (d.c + 0.5 - q.w / 2) * V} y={q.cy + (d.r + 1 - q.h / 2) * V - 8 - (1 - f * f) * 900} s={0.76} string={f < 1 ? 120 : 18} shadow={f < 1 ? 0 : 1} squash={f < 1 ? -0.1 : 0.3 * Math.exp(-e * 7) * Math.cos(e * 17)} arms={i && t > win ? 0.75 + 0.2 * sn(t, 0.5, j * 0.1) : 0.3} joy={1} stand={f >= 1} tag={'y' + i} turn={f >= 1 ? jig(t, j) * cl(e - 0.4) : 0} />; })}
            <Brass t={t} x={cx + tie[0]} y={cy + tie[1]} dx={p > 0.5 ? 1 : 100} dy={p > 0.5 ? -82 : 112} k={(i ? 1 : popIn(t, wd(14, 'twenty'))) * (p < 0.5 ? cl(1 - p * 9) : cl((p - 0.86) * 8))} s={54}>20 m</Brass>
            <Drum t={t} x={q.cx} y={i ? 904 : 790} r={74} n={on.length || null} hit={last} k={k5} roll={roll} c={i ? '#2f7fc4' : '#d63f5c'} />
          </g>
        );
      })}
      {(() => { const come = wd(14, 'Which') - 0.3; return t < come ? null : <King t={t} x={990} y={mix(-60, 640, pr(t, come, come + 0.5, back))} s={1.65} string={700} mood={t < quiz + 0.9 ? 'proud' : t < ans ? 'hope' : t < win ? 'sly' : 'happy'} was={t < ans ? 'proud' : 'sly'} since={t < ans ? quiz + 0.9 : win} pose={t < quiz + 0.9 ? 'fold' : t < ans ? 'shrug' : 'up'} lx={kf(t, [[come, 0], [come + 0.5, -1], [quiz, -1], [quiz + 0.3, 1], [quiz + 0.8, 1], [quiz + 1, 0]])} ly={0.2} kick={0.8} />; })()}
      {t < can[0] + 0.3 && (() => { const big = wd(14, 'turn') + 0.3, hop = lay + 0.85, land = hop + 0.35, off = ei(cl((t - can[0] + 0.12) / 0.32)); return t < hop
        ? <King t={t} x={960} y={mix(-200, 900, pr(t, L(14) - 0.35, L(14) + 0.05, back)) - 1300 * ei(cl((t - big) / 0.35))} s={5} mood={t < big ? 'happy' : 'shock'} was="proud" since={t < big ? L(14) : big} pose="point" string={600} />
        : <King t={t} x={1260} y={mix(-60, sit - 9, ei(cl((t - hop) / 0.35))) - off * 900} s={1.85} string={400} mood={t < land + 0.4 ? 'proud' : 'hope'} was="proud" since={land + 0.4} pose={t < land ? 'fold' : 'shrug'} a={t > land ? Math.sin((t - land) * 8) * 11 * (1 - off) : 0} ly={0.9} lx={-0.5} squash={t > land ? 0.25 * Math.exp(-(t - land) * 7) : -0.1} />; })()}
    </Set></g>
  );
};

/* ---------------------------------------------------------------- 16 */
const S16: S = ({t}) => {
  const quiet = wd(16, 'Even') - 0.12, up = wd(16, 'lights') - 0.1, spin = wd(16, 'spin') - 0.55;
  if (t >= quiet) {
    const g = t - quiet, face = (x: number, y: number, s: number, o: number) => <King t={t} x={x} y={y} s={s} string={0} mood="hush" blinky={false} pose="shrug" turn={g * 62 - 30} a={sn(t, 3.6) * 5} whirl={0.5} shadow={o} />;
    return (
      <g><Paint /><Set id="evening" v={fly(t, [[quiet, 960, 540, 1.03], [LE(16) + 0.6, 960, 540, 1.1]])} blur={1}>
        {[...Array(12)].map((_, i) => { const x = [110, 300, 500, 1420, 1620, 1810][i % 6], y = i < 6 ? 290 + (i % 2) * 90 : 700 + (i % 2) * 90; return <g key={i} transform={`translate(${x} ${y})`}><clipPath id={`mir${i}`}><path d="M0 -118L84 0L0 118L-84 0Z" /></clipPath><path d="M0 -118L84 0L0 118L-84 0Z" fill="#fdf4dc" stroke="#d6a145" strokeWidth={9} /><g clipPath={`url(#mir${i})`} opacity={0.85}><g transform="scale(-1 1)">{face(0, 66, 1.05, 0)}</g><path d="M-60 -60L10 -130L40 -100L-60 10Z" fill="#fff" opacity={0.45} /></g></g>; })}
        <Mirrors t={t} n={40} y1={1000} /><King t={t} x={960} y={985} s={6.6} mood="hush" blinky={false} pose="shrug" turn={kf(t, [[quiet, -28], [LE(16) + 0.6, 26]], (x) => x)} a={sn(t, 3.6) * 4} whirl={0.4} string={300} />
      </Set></g>
    );
  }
  const near = 1270, far = 960, y1 = 1020, y0 = 748, row = (r: number) => { const p = r / 6, z = 1 / mix(1 / 0.62, 1, p), k = (z - 0.62) / 0.38; return {y: mix(y0, y1, k), w: mix(far * 0.86, near, k), k}; };
  const cor = [row(0), row(6)], rp: Pt[] = [[960 - cor[0].w / 2, y0], [960 + cor[0].w / 2, y0], [960 + near / 2, y1], [960 - near / 2, y1], [960 - cor[0].w / 2, y0]], lit = pr(t, up, up + 0.8), dance = Math.max(0, t - spin);
  return (
    <g><Paint /><Set id="evening" v={fly(t, [[L(16) - 0.3, 960, 540, 1.02], [spin, 960, 600, 1.03], [quiet, 960, 620, 1.05]])}><Mirrors t={t} n={110} lit={lit} y1={760} />
      <path d={'M' + rp.map((q) => q.join(' ')).join('L')} fill="#fff6e0" />
      {[...Array(6)].flatMap((_, r) => { const a = row(r), b = row(r + 1); return [...Array(6)].map((_, c) => <path key={r + '-' + c} d={`M${960 + (c / 6 - 0.5) * a.w} ${a.y}L${960 + ((c + 1) / 6 - 0.5) * a.w} ${a.y}L${960 + ((c + 1) / 6 - 0.5) * b.w} ${b.y}L${960 + (c / 6 - 0.5) * b.w} ${b.y}Z`} fill={(r + c) % 2 ? '#fde0a0' : '#fffaf0'} stroke="#c8893a" strokeWidth={2} />); })}
      <Rope t={t} p={rp} cx={0} cy={0} metres={24} s={0.9} lit={lit} />
      <Kid t={t} id="joy" x={262} y={1012} gh={540} mood="happy" lx={0.9} ly={0} lean={sn(t, 1.4) * 1.5} /><Kid t={t} id="dadilaugh" x={1715} y={1015} gh={560} lean={sn(t, 2.8) * 1.2} />
      {[...Array(6)].flatMap((_, r) => { const a = row(r), b = row(r + 1), k = (a.k + b.k) / 2; return [...Array(6)].map((_, c) => { const x = 960 + ((c + 0.5) / 6 - 0.5) * (a.w + b.w) / 2, y = mix(a.y, b.y, 0.72), s = mix(0.9, 1.5, k), q = r * 6 + c, wave = cl((dance - (Math.abs(c - 2.5) + r) * 0.05) * 1.2), turn = 360 * Math.max(0, dance - (Math.abs(c - 2.5) + r) * 0.05) * 0.62 * wave; return r === 5 && c === 3 ? <King key={q} t={t} x={x} y={y} s={s * 0.98} string={900} mood="happy" pose="shrug" turn={turn} whirl={wave * 0.8} shadow={1} /> : <Puppet key={q} t={t} id={q} x={x} y={y} s={s} string={800} turn={turn} whirl={wave * 0.8} arms={0.3 + 0.35 * wave} joy={1} />; }); })}
    </Set></g>
  );
};

/* ---------------------------------------------------------------- 17 */
const S17: S = ({t}) => {
  const top = wd(17, 'back') - 0.3;
  if (t < top) return <g><Paint /><Set id="evening" v={fly(t, [[L(17) - 0.3, 900, 640, 1.15], [top, 880, 640, 1.26]])}><Mirrors t={t} n={26} /><Pulling t={t} tug={0.2 + 0.8 * pr(t, wd(17, 'pulls') - 0.1, top, eio)} mood="happy" run={(t * 0.8) % 1} /><King t={t} x={1330} y={600 + sn(t, 2) * 8} s={2.6} mood={t < wd(17, 'pulls') ? 'proud' : 'hope'} was="proud" since={wd(17, 'pulls')} string={700} lx={-0.8} ly={0.5} kick={0.6} a={sn(t, 2.7) * 4} /></Set></g>;
  const p = pr(t, top + 0.1, wd(17, 'eleven') + 0.25, eio), w = mix(6, 11, p), h = 12 - w, x0 = 960 - (w * U) / 2, y0 = 540 - (h * U) / 2, bad = wd(17, 'terrible') - 0.05, but = wd(17, 'But') - 0.05, queue = wd(17, 'queue') - 0.35, ice = wd(17, 'ice'), eleven = wd(17, 'eleven', 2), king = wd(17, 'The', 3) - 0.15, twelve = wd(17, 'twelve') - 0.1, card = LE(17) + 0.1, gift = card + 1.7;
  const flags = popIn(t, wd(17, 'eleven') + 0.2) * (1 - pr(t, but, but + 0.25)), one = popIn(t, wd(17, 'one') - 0.1) * (1 - pr(t, but, but + 0.25)), roll = pr(t, but + 0.05, but + 1.15, eo), kx = 1694;
  // the king: he looks at the thin stage and is not pleased; then he is number twelve
  const kv = t < but + 0.3 ? {x: 1260, y: mix(-60, 440, pr(t, wd(17, 'one') + 0.15, bad + 0.15, back)) - 900 * ei(cl((t - but) / 0.3)), s: 2.2} : {x: kx, y: mix(-80, 560, pr(t, king, king + 0.7, eo)), s: 2.45};
  const coney = mix(-120, 338, pr(t, gift, gift + 0.8, back)), got = gift + 0.95;
  return (
    <g><Paint /><Set id={TOP} v={fly(t, [[top, 960, 540, 1.02], [wd(17, 'But'), 960, 540, 1.02], [wd(17, 'queue') + 1, 960, 545, 1.06], [LE(17) + 5.5, 960, 545, 1.065]], 0.4)}><Carpet />
      <g data-stage17={`${w},${h}`}><Floor w={w} h={h} /><Loop t={t} w={w} h={h} run={p < 1 ? (t * 1.4) % 1 : -1} /><Tag t={t} x={x0} y={y0 + h * U} /></g>
      <Silk t={t} x={960} y={y0 - 72} k={t < bad ? flags : flags} s={54}>11 m</Silk><Silk t={t} x={x0 + w * U + 86} y={540} c="#2f7fc4" k={one} s={54}>1 m</Silk>
      {t > but && <C.Cart t={t} x={mix(-260, 200, roll)} y={622} s={0.92} roll={roll * 900} />}
      {t > but && <C.Samosa t={t} x={mix(-260, 200, roll)} y={292 - 26 * Math.abs(Math.sin((t - but) * 5)) * (t < card ? 0.4 : 1)} s={0.8} fear={0} />}
      {[...Array(11)].map((_, i) => { const b = queue + i * 0.12, f = cl((t - b) / 0.3), e = t - b - 0.3, lick = Math.max(0, sn(t, 1.6, i * 0.13)); return f <= 0 ? null : <Puppet key={i} t={t} id={i + 3} x={960 + (i - 5) * U} y={584 - (1 - f * f) * 800} s={0.94} string={f < 1 ? 120 : 30} squash={f < 1 ? -0.1 : 0.3 * Math.exp(-e * 7) * Math.cos(e * 17)} stand={f >= 1} joy={1} arms={t > ice + 0.4 + i * 0.09 ? 0.35 + lick * 0.2 : 0.15} cone={t > ice + 0.4 + i * 0.09} lx={t > twelve && t < card + 1 ? 1 : -0.7} ly={t > twelve && t < card + 1 ? -0.5 : 0} />; })}
      {t > eleven - 0.1 && t < eleven + 0.7 && [...Array(11)].map((_, i) => <rect key={i} x={x0 + i * U + 5} y={491} width={U - 10} height={U - 10} rx={8} fill="none" stroke="#ff4f6d" strokeWidth={6} opacity={Math.max(0, Math.sin(cl((t - eleven + 0.1 - i * 0.04) / 0.36) * Math.PI))} />)}
      <King t={t} x={kv.x} y={kv.y} s={kv.s} string={600} mood={t < but + 0.3 ? 'sulk' : t < twelve ? 'proud' : t < gift + 0.3 ? 'sulk' : t < got ? 'shock' : 'happy'} was={t < but + 0.3 ? 'proud' : t < twelve ? 'proud' : t < gift + 0.3 ? 'proud' : t < got ? 'sulk' : 'shock'} since={t < but + 0.3 ? bad : t < gift + 0.3 ? twelve : t < got ? gift + 0.3 : got} pose={t < got ? 'fold' : 'point'} cone={t >= got} turn={t < but + 0.3 ? Math.sin((t - bad) * 9) * 38 * cl((t - bad) * 4) * cl((but - 0.2 - t) * 4) : 360 * eio(cl((t - card) / 1.5))} ly={t < but + 0.3 ? 1 : t > gift && t < got ? -0.7 : 0} lx={t > twelve && t < card ? -0.8 : 0} kick={0.8} a={sn(t, 2.6) * 4} />
      {t > gift && t < got && <g><path d={`M${kx + 113} ${coney}V-60`} stroke="#fff3c8" strokeWidth={3} /><C.Cone x={kx + 113} y={coney + 60} s={1.03} c={0} /></g>}
      <C.Runner t={t} a={card} x={960} y={856} w={1130} h={226} s={88} rows={[
        {q: 'Same perimeter,', pic: <g><rect x={-70} y={-27} width={140} height={54} rx={4} fill="none" stroke="#2b7fb0" strokeWidth={9} />{[...Array(14)].map((_, k) => { const [px, py] = along(loop(140, 54, 1), (k + 0.5) / 14); return <circle key={k} cx={px} cy={py} r={7} fill="#fff6c2" stroke="#a8641a" strokeWidth={2.5} />; })}</g>},
        {q: 'different areas.', pic: <g stroke="#a8641a" strokeWidth={2.5}>{[...Array(11)].map((_, k) => <rect key={k} x={-126 + k * 11} y={-6} width={11} height={11} fill={k % 2 ? '#fbd488' : '#fffaf0'} />)}{[...Array(36)].map((_, k) => <rect key={'q' + k} x={20 + (k % 6) * 11} y={-33 + Math.floor(k / 6) * 11} width={11} height={11} fill={(k + Math.floor(k / 6)) % 2 ? '#fbd488' : '#fffaf0'} />)}</g>},
      ]} />
    </Set></g>
  );
};

export const SCENES: Scene[] = [
  {C: S0}, {C: S1, from: ['#ef5f6b', 960, 540]}, {C: S2, from: ['#ffd45c', 960, 560]}, {C: S3, k: 'cut'}, {C: S4, from: ['#e0305c', 960, 500]}, {C: S5, k: 'cut'}, {C: S6, from: ['#f7a13d', 640, 620]},
  {C: S7, from: ['#ffd45c', 1230, 500]}, {C: S8, from: ['#7ad3dc', 640, 620]}, {C: S9, k: 'cut'}, {C: S10, k: 'cut'}, {C: S11, k: 'cut'}, {C: S12, k: 'cut'}, {C: S13, from: ['#7ad3dc', 960, 540]}, {C: Yours, from: ['#8a5cc9', 960, 300]}, {C: Yours, k: 'cut'},
  {C: S16, from: ['#ffd45c', 960, 700]}, {C: S17, from: ['#7ad3dc', 640, 620]},
];
