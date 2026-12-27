// One world, eleven lines. roll.ts says where every duckling is; the camera and the people act around it.
import React from 'react';
import {Big, Coach, Cushion, Duck, ENGINE, Engine, HAT, Kid, NAVY, OnHat, PAPER, Paint, Planter, Roof, Set, Shade, Tag, Teapot, at, type Id} from './cast';
import {COACH, CUSHION, CUTS, EDGE, LANDS, MOVES, SITS, SLEEPY, lake, platform, shotAt, type Shot, type Spot} from './roll';
import {Confetti, L, LE, Motes, Shimmer, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, sn, wd, type Mood, type P, type Scene, type View} from '@kit';
import {K, Line, fontFamily} from './text';

const W = {x: 100, y: 1062, gh: 600}; // where Meera stands on the platform
const IDX = [...Array(14).keys()];
const pulse = (t: number, a: number, d = 0.4) => (t > a && t < a + d ? Math.sin(((t - a) / d) * Math.PI) : 0);

/* ---- what Meera does: [from when, picture, mood, where she looks] ---- */
type Act = [number, Id, Mood, number, number];
const ACTS: Act[] = [
  [-1, 'calm', 'happy2', 0.9, 0.2],
  [wd(0, 'how'), 'calm', 'worry', 0.9, 0.3],
  [L(1) - 0.3, 'count', 'happy2', 0.6, 0.4],
  [wd(1, 'wait'), 'count', 'shock', 0.6, 0.4],
  [wd(1, 'oh'), 'oh', 'worry', 0.5, 0.3],
  [L(2) + 0.2, 'calm', 'happy2', 0.9, -0.1],
  [wd(3, 'looks'), 'calm', 'happy', 0.9, -0.1],
  [wd(3, 'five'), 'count', 'happy2', 0.8, -0.2],
  [wd(3, 'ten'), 'calm', 'laugh', 0, 0],
  [L(4), 'count', 'happy', 0.7, 0],
  [wd(4, 'ten'), 'calm', 'laugh', 0, 0],
  [wd(4, 'seven', 2) - 0.2, 'calm', 'happy2', 0.8, -0.2],
  [wd(5, 'full'), 'calm', 'happy', 0.6, 0],
  [wd(5, 'need'), 'calm', 'happy2', 0, 0.9],
  [wd(5, 'full', 2), 'calm', 'laugh', 0, 0],
  [L(6) - 0.1, 'count', 'happy2', 0.8, 0],
  [wd(6, 'ten'), 'calm', 'happy', 0.8, -0.1],
  [L(7) - 0.05, 'calm', 'shock', 0.8, -0.2],
  [wd(7, 'one') - 0.1, 'oh', 'worry', 0.8, 0.1],
  [wd(7, 'is', 2) - 0.12, 'count', 'happy2', 0.9, 0.5], // the tea room
  [wd(7, 'no') - 0.05, 'up', 'worry', 0, 0.1],
  [wd(7, 'can'), 'up', 'worry', 0, 0],
  [wd(8, 'hat') - 0.1, 'up', 'shock', 0, -1],
  [wd(8, 'fast'), 'up', 'happy', 0, -1],
  [L(9) - 0.32, 'calm', 'happy', 0.4, -0.9],
  [wd(9, 'sleepy'), 'calm', 'laugh', 0.6, 0],
  [wd(9, 'ten'), 'calm', 'happy', 0.8, -0.1],
];
const act = (t: number) => {
  let k = 0;
  ACTS.forEach((a, i) => { if (t >= a[0]) k = i; });
  const [a, id, mood, lx, ly] = ACTS[k], was = k ? ACTS[k - 1] : ACTS[0], q = pr(t, a, a + 0.25, eio);
  // looking along while she counts the first four
  const scan = t > L(1) && t < wd(1, 'wait') ? mix(0.2, 0.9, cl((t - wd(1, 'one')) / 1.8)) : lx;
  return {id, mood, was: was[2], since: a, lx: mix(was[3], scan, q), ly: mix(was[4], ly, q), dip: was[1] !== id ? pulse(t, a - 0.02, 0.3) * 0.045 : 0};
};
const Meera: React.FC<{t: number; x?: number; y?: number; gh?: number; duck?: boolean; wake?: number; zz?: number; lean?: number; tick?: boolean}> = ({t, x = W.x, y = W.y, gh = W.gh, duck, wake, zz, lean = 0, tick}) => {
  const m = act(t), a = wd(5, 'again') - 0.1, p = pr(t, a, a + 0.35, eio);
  return (
    <Kid t={t} {...m} x={x} y={y} gh={gh} lean={lean} on={
      <g>
        {m.id === 'calm' && tick && t > wd(5, 'need') && (
          <g transform={`translate(${PAPER[0] - 4} ${PAPER[1] - 8})`}>
            <text textAnchor="middle" x={-34} y={0} fontFamily={fontFamily} fontWeight={800} fontSize={(88) * K} fill="#e8453c">10</text>
            <path d="M-76 44L-44 78L16 18" fill="none" stroke="#2f9a4a" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${p} 2`} opacity={p > 0 ? 1 : 0} />
          </g>
        )}
        {duck && <OnHat t={t} id={m.id} wake={wake} zz={zz} />}
      </g>
    } />
  );
};
const hatAt = (t: number): P => { const id = act(t).id, h = HAT[id]; return at(id, W.x, W.y, W.gh, h[0], h[1]); };

/* ---- the train ---- */
const HALT = 900;
/** how far to the right of its place the train still is */
const rail = (t: number) => kf(t, [[wd(2, 'train') - 0.1, 2100], [wd(2, 'nani', 2), HALT]], eo) - (t > L(3) - 0.3 ? HALT * pr(t, L(3) - 0.3, wd(3, 'coach')) : 0);
const DOOR = wd(5, 'full') - 0.05;
const blinkOn = (t: number, a: number, b: number) => (t > a && t < b ? 0.35 + 0.65 * Math.abs(Math.sin((t - a) * 5.2)) : 0);

const TOP = wd(3, 'five'), LOW = wd(3, 'five', 2);
const redGlow = (t: number, n: number) => {
  if (t < L(4) - 0.35) return pr(t, (n < 5 ? TOP : LOW) + (n % 5) * 0.13, (n < 5 ? TOP : LOW) + (n % 5) * 0.13 + 0.2) * (1 - pr(t, L(4) - 0.6, L(4) - 0.35));
  if (n > 6 && t < LANDS(n)) return blinkOn(t, wd(4, 'three'), LANDS(n));
  const a = wd(4, n < 7 ? 'seven' : 'three', 2);
  if (t > a - 0.05 && t < L(5)) return pr(t, a - 0.05, a + 0.15) * (1 - pr(t, L(5) - 0.4, L(5)));
  return pulse(t, wd(5, 'ten'), 0.9);
};
const redTone = (t: number, n: number) => (t > L(4) - 0.3 && t < L(5) && n > 6 ? 'url(#cCoral)' : 'url(#cLit)');
const Rider: React.FC<{t: number; i: number; cheer?: number; up?: number}> = ({t, i, cheer = 0, up = 0}) => {
  const sit = LANDS(i), sq = pulse(t, sit, 0.3);
  return <g transform={`translate(0 ${10 - cheer * 9 * Math.abs(sn(t, 0.5, i * 0.13)) + Math.abs(sn(t, 1.9, i * 0.21)) * -2}) scale(${0.78 * (1 + sq * 0.12)} ${0.78 * (1 - sq * 0.16)})`}><Duck t={t} i={i} cheer={cheer} up={up} bag={false} face={platform(i, Math.max(t, sit), [0, 0]).face} /></g>;
};
const cheers = (t: number) => Math.max(pulse(t, wd(4, 'ten'), 0.7), pulse(t, wd(4, 'ten', 2), 0.8), pulse(t, wd(5, 'ten'), 1.1), pulse(t, wd(9, 'fourteen'), 1.1)) > 0.05 ? 1 : 0;
const Train: React.FC<{t: number; x: number; y: number; nani?: Id; mood?: Mood; full?: boolean; toot?: number; pull?: number; roll?: number; joy?: number}> = ({t, x, y, nani = 'watch', mood = 'happy2', full, toot = 0, pull = 0, roll = x * 1.7, joy = cheers(t)}) => {
  const on = (i: number) => full || t >= LANDS(i), door = pr(t, DOOR - 0.16, DOOR, ei), door2 = full || t > wd(9, 'sleepy') + 0.5 ? pr(t, wd(9, 'sleepy') + 0.5, wd(9, 'sleepy') + 0.7, ei) : 0;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M${ENGINE - 30} ${COACH.h - 20}H${ENGINE + 24}M${ENGINE + 10 + COACH.w - 12} ${COACH.h - 20}H${ENGINE + 10 + COACH.w + 42}`} stroke={NAVY} strokeWidth={14} />
      <Engine t={t} x={0} y={0} nani={nani} mood={mood} toot={toot} pull={pull} roll={roll} />
      <Coach t={t} x={ENGINE + 10} y={0} red glow={(n) => (full ? 0 : redGlow(t, n))} tone={(n) => redTone(t, n)} door={full ? 1 : door} puff={full ? 0 : pulse(t, DOOR, 0.5) + pulse(t, wd(5, 'ten'), 0.5)} roll={roll} who={(n) => (on(n) ? <Rider t={t} i={n} cheer={joy} /> : null)} />
      <Coach t={t} x={ENGINE + 10 + COACH.w + 30} y={0} door={full ? 1 : door2} roll={roll} tone={() => 'url(#cLit)'}
        glow={(n) => (full ? 0 : n < 3 ? pulse(t, LANDS(10 + n), 0.5) : n === 3 ? Math.max(pulse(t, LANDS(13), 0.7), blinkOn(t, wd(7, 'one'), wd(7, 'is', 2))) : 0)}
        who={(n) => (n < 4 && on(10 + n) ? <Rider t={t} i={10 + n} cheer={joy} /> : null)}
        mark={(n) => (!full && n === 3 && t > wd(7, 'one') && t < wd(7, 'teapot') + 1 ? <Big t={t} a={wd(7, 'one')} x={0} y={-60} s={84} c="#e8453c">?</Big> : null)} />
    </g>
  );
};
const RED = COACH.red - ENGINE - 10; // the left end of the engine when the red coach is in its place

/* ---- the ducklings on the ground and in the air ---- */
const Loose: React.FC<{t: number; s: Spot; i: number}> = ({t, s, i}) => {
  const k = mix(1, 0.78, s.p), up = s.hop, sq = s.p ? 0 : cl(1 - up / 9) * (s.run ? 0 : 0.035) * (1 + sn(t, 0.9, i * 0.17));
  return <g transform={`translate(${s.x} ${s.y - up}) rotate(${s.p ? s.face * Math.sin(s.p * Math.PI) * -12 : 0}) scale(${k * (1 + sq)} ${k * (1 - sq)})`}><Duck t={t} i={i} face={s.face} run={s.run} fly={s.p > 0 ? 1 : cl((up - 40) / 40)} look={0} up={s.p ? 1 : 0} /></g>;
};
const Flock: React.FC<{t: number; at: (i: number) => Spot; low?: number; high?: number}> = ({t, at: f, low = -1e9, high = 1e9}) => {
  const all = IDX.map((i) => ({i, s: f(i)})).filter(({s}) => ((s.k === 'loose' || s.k === 'cushion' || s.k === 'beside') || ((s.k === 'hat') && s.p > 0)) && s.y >= low && s.y < high).sort((a, b) => a.s.p - b.s.p || a.s.y - b.s.y);
  return (
    <g>
      {all.map(({i, s}) => (s.k === 'cushion' || s.p > 0 ? null : <Shade key={i} x={s.x} y={s.y} r={42 - s.hop * 0.13} />))}
      {all.map(({i, s}) => <Loose key={i} t={t} i={i} s={s} />)}
    </g>
  );
};

/* ---- the platform ---- */
const cam = (t: number): View => {
  if (t < wd(0, 'how') - 0.1) return fly(t, [[0, 1190, 700, 1.42], [2.7, 640, 700, 1.3], [3.6, 640, 700, 1.27]]);
  if (t < L(1) - 0.32) return fly(t, [[wd(0, 'how') - 0.1, 664, 740, 1.2], [LE(0), 672, 730, 1.24]]);
  if (t < L(2)+0.5) return knock(fly(t, [[L(1) - 0.32, 660, 745, 1.24], [wd(1, 'you'), 650, 745, 1.28], [wd(1, 'poor') - 0.05, 650, 745, 1.28], [wd(1, 'again'), 655, 790, 1.33], [L(2) + 0.6, 655, 790, 1.33]]), t, wd(1, 'no'), 8);
  if (t < L(3) - 0.32) return fly(t, [[wd(2, 'train') - 0.1, 780, 700, 1.16], [wd(2, 'nani', 2), 800, 700, 1.18], [wd(2, 'never') - 0.1, 830, 478, 1.6], [L(3), 830, 478, 1.62]]);
  if (t < L(5) - 0.3) return fly(t, [[L(3) - 0.32, 760, 700, 1.18], [wd(3, 'coach'), 655, 700, 1.22], [wd(3, 'five'), 655, 700, 1.25], [LE(3), 655, 700, 1.27], [L(4), 655, 700, 1.24], [wd(4, 'three'), 655, 700, 1.25], [LE(4), 655, 700, 1.28]]);
  if (t < L(6) - 0.32) return knock(fly(t, [[L(5) - 0.3, 655, 700, 1.27], [wd(5, 'full') + 0.35, 655, 700, 1.27], [wd(5, 'count') - 0.05, 420, 745, 1.75], [wd(5, 'again') + 0.45, 420, 745, 1.78], [wd(5, 'full', 2) + 0.25, 655, 690, 1.24], [L(6), 655, 690, 1.24]]), t, wd(5, 'ten'), 10);
  if (t < L(7) - 0.32) return fly(t, [[L(6) - 0.32, 655, 690, 1.24], [wd(6, 'coach'), 1230, 700, 1.24], [wd(6, 'three') + 0.1, 1230, 700, 1.26], [wd(6, 'three', 2) - 0.1, 960, 588, 1.02], [L(7), 960, 588, 1.02]], 0.5);
  return fly(t, [[L(7) - 0.32, 960, 588, 1.02], [wd(7, 'missing'), 960, 588, 1.03], [L(9), 960, 588, 1.02]], 0.5);
};
const Counted: React.FC<{t: number}> = ({t}) => {
  if (t < L(1) - 0.3 || t > L(2) + 0.6) return null;
  const words = ['one', 'two', 'three', 'four'].map((w) => wd(1, w)), first = [1, 0, 2, 3]; // the ducks on the first four spots
  return (
    <g>
      {words.map((a, k) => {
        const s = platform(first[k], Math.min(t, MOVES[1]), [0, 0]), fall = wd(1, 'no') + k * 0.05, d = Math.max(0, t - fall), g = 1700, H = 1040 - (s.y - 196), T1 = Math.sqrt((2 * H) / g);
        const down = d < T1 ? (g * d * d) / 2 : H - Math.abs(Math.sin(cl((d - T1) / 0.4) * Math.PI)) * 46 * (d < T1 + 0.4 ? 1 : 0);
        const lone = t > MOVES[1] + 0.3 ? sn(t, 0.6, k * 0.2) * 9 : 0;
        return <Tag key={k} x={s.x + (d ? (k - 1.5) * 12 * cl(d) : 0)} y={s.y - 196 - Math.min(s.hop, 24) * 0.5 + down} r={lone * (d ? 0 : 1) + (d ? (k % 2 ? 1 : -1) * Math.min(d, T1) * 60 : 0)} s={(t < a ? 0 : pr(t, a, a + 0.25, back)) * (1 - pr(t, fall + 1.1, fall + 1.35))} c={['#e8453c', '#3a8fdc', '#37a862', '#f07f2a'][k]}>{k + 1}</Tag>;
      })}
      <Big t={t} a={wd(1, 'count')} b={wd(1, 'oh') - 0.02} x={650} y={600} s={170} c="#3a8fdc">?</Big>
    </g>
  );
};
const RX = COACH.red + COACH.w / 2, BX = COACH.blue + COACH.w / 2, MID = (COACH.red + COACH.blue + COACH.w) / 2, SKY = 388;
const slam = (t: number, a: number) => ({s: t < a - 0.04 ? 0 : 1, y: -(1 - pr(t, a - 0.04, a + 0.16, ei)) * 300, sq: pulse(t, a + 0.16, 0.32)});
const Numbers: React.FC<{t: number}> = ({t}) => {
  const RC = '#e8453c', BC = '#2f7fd6', GC = '#f08a1c';
  if (t < L(4) - 0.2) {
    const j = pr(t, LOW + 0.55, wd(3, 'ten') - 0.02, ei), e = wd(3, 'ten') - 0.02;
    return <g><Big t={t} a={TOP} b={e} x={mix(RX - 180, RX - 40, j)} y={SKY} c={GC}>5</Big><Big t={t} a={LOW} b={e} x={mix(RX + 180, RX + 40, j)} y={SKY} c={GC}>5</Big><Big t={t} a={LOW - 0.02} b={LOW + 0.6} x={RX} y={SKY + 8} s={78} c={NAVY}>and</Big><Big t={t} a={wd(3, 'ten')} b={L(4) - 0.2} x={RX} y={SKY} s={165} c={RC}>10</Big></g>;
  }
  if (t < L(5) - 0.1) {
    const e = wd(4, 'eight') - 0.1, ten = wd(4, 'ten', 2), j = pr(t, wd(4, 'make'), ten - 0.02, ei);
    return (
      <g>
        <Big t={t} a={wd(4, 'down')} b={e} x={RX - 130} y={SKY} c={GC}>7</Big>
        <Big t={t} a={wd(4, 'three')} b={e} x={RX + 130} y={SKY} c="#ff6f61">3</Big>
        <Big t={t} a={wd(4, 'eight')} b={wd(4, 'nine') - 0.04} x={RX} y={SKY} c={GC}>8</Big>
        <Big t={t} a={wd(4, 'nine')} b={wd(4, 'ten') - 0.04} x={RX} y={SKY} c={GC}>9</Big>
        <Big t={t} a={wd(4, 'ten')} b={wd(4, 'seven', 2) - 0.04} x={RX} y={SKY} s={165} c={RC}>10</Big>
        <Big t={t} a={wd(4, 'seven', 2)} b={ten} x={mix(RX - 180, RX - 40, j)} y={SKY} c={GC}>7</Big>
        <Big t={t} a={wd(4, 'and')} b={wd(4, 'make') + 0.05} x={RX} y={SKY + 8} s={78} c={NAVY}>and</Big>
        <Big t={t} a={wd(4, 'three', 2)} b={ten} x={mix(RX + 180, RX + 40, j)} y={SKY} c="#ff6f61">3</Big>
        <Big t={t} a={ten} b={L(5) - 0.1} x={RX} y={SKY} s={165} c={RC}>10</Big>
      </g>
    );
  }
  const r = slam(t, wd(5, 'ten')), three = wd(6, 'three', 2), four = wd(9, 'four'), b3 = slam(t, three), b4 = slam(t, four);
  const beat = (a: number) => 1 + pulse(t, a, 0.4) * 0.18, w13 = t > L(7) - 0.05 && t < wd(7, 'we') ? Math.sin((t - L(7)) * 26) * 9 * (1 - pr(t, L(7), wd(7, 'we'))) : 0, mv = pr(t, wd(7, 'we') - 0.1, wd(7, 'fourteen'));
  return (
    <g>
      <Roof x={RX} y={COACH.top - 6 + r.y} s={r.s * beat(wd(6, 'ten')) * beat(wd(9, 'ten'))} sq={r.sq}>10</Roof>
      {t < LANDS(13) && <Roof x={BX} y={COACH.top - 6 + b3.y} s={b3.s} sq={b3.sq} c={BC}>3</Roof>}
      {t >= LANDS(13) && <Roof x={BX} y={COACH.top - 6 + b4.y} s={b4.s} sq={b4.sq} c={BC}>4</Roof>}
      {['one', 'two', 'three'].map((w, k) => <Big key={w} t={t} a={wd(6, w)} b={[wd(6, 'two') - 0.03, wd(6, 'three') - 0.03, three - 0.04][k]} x={BX} y={SKY} c={BC}>{k + 1}</Big>)}
      <Big t={t} a={wd(6, 'and')} b={L(7) - 0.3} x={MID} y={SKY + 14} s={74} c={NAVY}>and</Big>
      <Big t={t} a={wd(6, 'thirteen')} b={L(9) - 0.4} x={mix(MID, MID - 230, mv)} y={210} s={210} r={w13} c={GC}>13</Big>
      {t > wd(7, 'fourteen') && t < L(9) - 0.4 && (
        <g transform={`translate(${MID + 190} 212) scale(${pr(t, wd(7, 'fourteen'), wd(7, 'fourteen') + 0.25, back)}) rotate(3)`}>
          <rect x={-190} y={-112} width={380} height={224} rx={20} fill="#b9773a" stroke={NAVY} strokeWidth={6} /><rect x={-166} y={-88} width={332} height={178} rx={8} fill="#fffdf6" /><rect x={-48} y={-130} width={96} height={36} rx={10} fill="#c8d2dc" stroke={NAVY} strokeWidth={5} />
          <text x={-54} y={54} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={(146) * K} fill="#2f9a4a">14</text>
          <rect x={64} y={-34} width={74} height={74} rx={12} fill="#fff" stroke={NAVY} strokeWidth={7} />
        </g>
      )}
      <Big t={t} a={wd(9, 'and')} b={wd(9, 'toot') + 1} x={MID} y={SKY + 14} s={74} c={NAVY}>and</Big>
      <Big t={t} a={wd(9, 'fourteen')} x={MID} y={205} s={220} c="#2f9a4a">14</Big>
    </g>
  );
};
const Platform: React.FC<{t: number}> = ({t}) => {
  const v = cam(t), x = rail(t), hat = hatAt(t), first = t > wd(2, 'train') - 0.2, at0 = (i: number) => platform(i, t, hat);
  const zoomed = pr(v.z, 1.35, 1.6, (q) => q) * 0.9, sl = at0(SLEEPY), late = t > wd(2, 'late') - 0.6 || t > wd(2, 'nani', 2);
  return (
    <g>
      <Set id="platform" v={v} blur={zoomed} edge={EDGE} behind={
        <g>
          {first && <Train t={t} x={RED + x} y={COACH.top} nani={late ? 'watch' : 'cord'} mood={late && t < L(3) ? 'sly' : 'happy2'} pull={0} roll={x * -1.7} />}
        </g>
      }>
        {t < L(2) + 0.6 && <Flock t={t} at={at0} high={1000} />}
        {t < 7 && <Planter t={t} x={1745} y={1004} />}
        <Shade x={W.x} y={W.y} r={84} />
        <Meera t={t} duck={sl.k === 'hat' && sl.p === 0} tick wake={t > L(9) - 0.4 ? 1 : 0} />
        <Flock t={t} at={at0} low={t < L(2) + 0.6 ? 1000 : undefined} />
        <Counted t={t} />
        <Confetti t={t} a={wd(9, 'fourteen')} x={MID} y={200} n={46} v={1100} life={2.4} />
        <Numbers t={t} />
      </Set>
    </g>
  );
};

/* ---- the empty train on its way; then the full one going to the lake ---- */
const Bridge: React.FC<{t: number; full?: boolean}> = ({t, full}) => {
  const a = full ? wd(9, 'toot') - 0.2 : L(2) - 0.32, t1 = full ? wd(9, 'toot') : wd(2, 'toot'), t2 = full ? wd(9, 'toot', 2) + 0.32 : wd(2, 'toot', 2) + 0.36, d = t - a;
  const s = full ? 0.55 : 0.66, x = full ? 420 - d * 55 : 690 - d * 170, puff = (q: number) => (t < q ? 0 : 1 - cl((t - q) / 0.75)), y = 588 - 430 * s + Math.sin(t * 15) * 0.8;
  const v = full ? fly(t, [[a, 1010, 500, 1.22], [a + 3, 960, 500, 1.26]]) : fly(t, [[a, 860, 470, 1.4], [a + 2.4, 660, 470, 1.55]]);
  return (
    <Set id="bridge" v={v} behind={<g><g transform={`translate(${x} ${y}) scale(${s})`}><Train t={t} x={0} y={0} full={full} nani="cord" mood="happy" toot={Math.max(puff(t1), puff(t2))} pull={Math.max(puff(t1), puff(t2))} roll={d * -330} joy={full ? pulse(t, t2, 1.2) > 0.1 ? 1 : 0 : 0} /></g></g>}>
      
    </Set>
  );
};

/* ---- the tea room ---- */
const TEA = {x: 740, y: 1290, gh: 1180};
const Tea: React.FC<{t: number}> = ({t}) => {
  const h = at('up', TEA.x, TEA.y, TEA.gh, HAT.up[0], HAT.up[1]), lid = pr(t, wd(7, 'teapot') - 0.05, wd(7, 'teapot') + 0.3, back) - pr(t, wd(7, 'can') - 0.1, wd(7, 'can') + 0.2, ei), a = wd(7, 'no');
  const v = fly(t, [[wd(7, 'is', 2) - 0.12, 960, 600, 1.12], [a, 950, 600, 1.14], [wd(7, 'see'), 850, 560, 1.2], [L(8) - 0.32, 840, 555, 1.22], [wd(8, 'hat') - 0.1, h[0] + 40, h[1] + 45, 2.0], [L(9), h[0] + 40, h[1] + 40, 2.12]], 0.5);
  return (
    <Set id="tearoom" v={v} blur={pr(t, L(8) - 0.3, wd(8, 'hat')) * 0.85} edge={941} behind={<Meera t={t} {...TEA} duck lean={t > a && t < a + 0.6 ? Math.sin((t - a) * 21) * 1.2 * (1 - (t - a) / 0.6) : t < a ? 2.5 : 0} zz={pr(t, wd(8, 'fast') - 0.1, wd(8, 'fast') + 0.2) * (1 - pr(t, wd(8, 'asleep') + 0.35, wd(8, 'asleep') + 0.5))} wake={pr(t, wd(8, 'asleep') + 0.42, wd(8, 'asleep') + 0.7)} />}>
      <Teapot t={t} x={1230} y={1016} s={0.95} lid={cl(lid, 0, 1.15)} />
    </Set>
  );
};

/* ---- the picnic ---- */
const NANI = {x: 1690, y: 1012, gh: 600};
const Lake: React.FC<{t: number}> = ({t}) => {
  const h = at('tea', NANI.x, NANI.y, NANI.gh, HAT.tea[0], HAT.tea[1]), ten = wd(10, 'ten'), who = wd(10, 'who'), a = wd(10, 'will') + 0.2, f = (i: number) => lake(i, t, h);
  const v = fly(t, [[a, 960, 588, 1.02], [who - 0.1, 960, 588, 1.04], [wd(10, "nani's") + 0.1, h[0] - 60, h[1] - 16, 1.74], [who + 6, h[0] - 60, h[1] - 16, 1.8]], 0.5);
  const rest = [wd(10, 'count'), wd(10, 'the'), wd(10, 'rest')], ring = pr(t, ten - 0.05, ten + 0.35, eo);
  return (
    <Set id="lake" v={v} blur={pr(t, who, who + 0.8) * 0.7}><Shimmer t={t} y0={630} y1={790} x0={250} x1={1600} n={40} c="#ffffff" o={0.55} />
      <path d="M424 1076Q408 800 456 756Q770 736 1084 756Q1130 800 1116 1076Q770 1104 424 1076Z" fill="#fffbe0" opacity={0.5 * ring * (1 - pr(t, who, who + 0.4))} stroke="#e8453c" strokeWidth={9} strokeLinejoin="round" pathLength={1} strokeDasharray={`${ring} 2`} />
      <Shade x={250} y={1012} r={84} /><Kid t={t} id={t > wd(10, "make") - 0.1 ? "joy" : "calm"} x={250} y={1012} gh={600} mood={t > ten ? "happy" : "happy2"} lx={0.8} ly={0.4} dip={pulse(t, wd(10, "make") - 0.12, 0.3) * 0.045} />
      <Shade x={NANI.x + 10} y={NANI.y - 4} r={150} /><Kid t={t} id="tea" {...NANI} mood="happy2" lx={-0.6} ly={0.3} seed={0.2} on={<OnHat t={t} id="tea" wake={pr(t, LE(10) + 0.9, LE(10) + 1.2)} />} />
      {IDX.slice(0, 10).map((n) => <Cushion key={n} x={CUSHION(n)[0]} y={CUSHION(n)[1]} n={n} sq={pulse(t, SITS(n), 0.35)} />)}
      <Flock t={t} at={f} />
      <Big t={t} a={ten} b={who + 0.3} x={770} y={652} s={150} c="#e8453c" beat={-9}>10</Big>
      {rest.map((q, k) => { const s = f(10 + k); return <Tag key={k} x={s.x} y={s.y - 172} s={(t < q ? 0 : pr(t, q, q + 0.25, back)) * (1 - pr(t, who, who + 0.3))} c="#3a8fdc">{k + 1}</Tag>; })}
    </Set>
  );
};
/* ---- the last picture: two coaches, ten and four ---- */
const End: React.FC<{t: number}> = ({t}) => {
  const a = CUTS.at(-1)![0], s = (d: number) => pr(t, a + d, a + d + 0.35, back) * (t < a + d ? 0 : 1);
  return (
    <Set id="platform" blur={0.6} v={fly(t, [[a, 960, 588, 1.06], [a + 5, 960, 588, 1.02]], 0.4)} edge={EDGE} behind={<Train t={t} x={RED} y={COACH.top} full nani="cord" mood="happy" joy={pulse(t, a + 1.6, 1.4) > 0.05 ? 1 : 0} roll={0} />}>
      <Shade x={W.x} y={W.y} r={84} /><Kid t={t} id="calm" {...W} mood="happy" lx={0.3} />
      <Roof x={RX} y={COACH.top - 6} s={s(0.2)}>10</Roof><Roof x={BX} y={COACH.top - 6} s={s(0.6)} c="#2f7fd6">4</Roof>
      <Line t={t} x={MID} y={200} s={176} halo space={0.32} room={1180} edge={NAVY} bits={[{q: '10', c: '#e8453c', a: a + 0.25}, {q: 'and', s: 96, c: NAVY, a: a + 0.5}, {q: '4', c: '#2f7fd6', a: a + 0.65}, {q: 'is', s: 96, c: NAVY, a: a + 1.1}, {q: '14', s: 206, c: '#2f9a4a', a: a + 1.5}]} />
    </Set>
  );
};

const PLACE: Record<Shot, React.FC<{t: number}>> = {platform: Platform, ride: (p) => <Bridge {...p} />, home: (p) => <Bridge {...p} full />, tea: Tea, lake: Lake, end: End};
const line = (i: number): React.FC<{t: number}> => ({t}) => {
  const stop = i < 10 ? L(i + 1) - 0.32 : 1e9, shot = shotAt(Math.min(t, stop - 0.02)), C = PLACE[shot];
  // a breath of light softens each jump to another place
  const last = CUTS.filter(([a]) => a > 0 && t >= a - 1e-6).at(-1)?.[0] ?? -9, veil = t >= stop ? 0 : 0.75 * (1 - cl((t - last) / 0.22));
  return (
    <g>
      <Paint />
      <C t={t} />
      <Motes t={t} n={14} c="#ffffff" o={0.5} r={3.5} />
      {veil > 0 && <rect width={1920} height={1080} fill="#ffffff" opacity={veil} />}
    </g>
  );
};
export const SCENES: Scene[] = IDX.slice(0, 11).map((i) => (i === 2 ? {C: line(i), from: ['#ffd24a', 960, 500]} : {C: line(i), k: 'cut'}));
