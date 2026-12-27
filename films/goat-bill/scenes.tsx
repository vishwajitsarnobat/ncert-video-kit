// "The Goat Ate the Bill!"  The film is a list of shots (at the end of this file), each one tied to a spoken word.
// Paintings are only scenery; the butter tray, the goat and the balloon carry the lesson.
import React from 'react';
import {Confetti, Glow, L, LE, Motes, Pic, Rays, Shimmer, Spark, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {CREAM, INK, Line, Point, Pop, Recap, Txt} from './text';
import {
  Balloon, Bubble, Bucket, Bunting, Cam, Cloud, Dial, Drum, Dust, Eagle, Far, Fire, Flag, Goat, GoatHead, GoatHole, Hen, Kid, LINE, Moon, Paint, Paper, Rope, Set, Slate, Sock, at, bump, fluff, hic, lin, popIn, ring, spot,
} from './cast';
import {Ghost, PH, PW, Part, mid, type Cell} from './tray';

type T = {t: number};
const v0 = (cx: number, cy: number, z: number): View => ({cx, cy, z, r: 0});
const ALL = [0, 1, 2, 3], LEFT = [1, 2, 3]; // its socks, before and after it gives one to Jai

/* ---- the dairy hall with the big slanting packing table: everything about the tray happens here ---- */
const TX = 710, TY = 130, GH = 1250;
const Stage: React.FC<T & {cloth?: string; v: View; x0?: number; x1?: number; y0?: number; behind?: any; children: any}> = ({t, v, cloth = 'gBlue', x0 = 380, x1 = 1540, y0 = -200, behind, children}) => {
  const y1 = 1400, w = x1 - x0;
  return (
    <g>
      <Set id="dairy" v={v0(960 + (v.cx - 960) * 0.25, 468, 1.17 + (v.z - 1) * 0.15)} blur={1}><Glow x={960} y={420} r={760} c="#fff6d8" o={0.5} /></Set>
      <Cam v={v}>
        {behind}
        <rect x={x0 + 16} y={y0 + 20} width={w + 14} height={y1 - y0} rx={34} fill="#46617a" opacity={0.22} />
        <rect x={x0} y={y0} width={w} height={y1 - y0} rx={30} fill="url(#woodL)" stroke={LINE} strokeWidth={7} />
        {[1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${x0 + (w * i) / 6} ${y0 + 8}V${y1}`} stroke="#c99c5e" strokeWidth={4} opacity={0.55} />)}
        {[...Array(16)].map((_, i) => <path key={i} d={`M${x0 + 30 + rnd(i) * (w - 60)} ${y0 + 60 + rnd(i * 3) * 1300}q6 ${40 + rnd(i * 5) * 60} 0 ${100 + rnd(i * 5) * 90}`} fill="none" stroke="#c99c5e" strokeWidth={3} opacity={0.4} />)}
        <path d={`M${x0 + 12} ${y0 + 30}V${y1}`} stroke="#fff4d6" strokeWidth={8} opacity={0.8} />
        <g transform={`translate(${x0 + 54} 0)`}><rect x={6} y={y0 + 60} width={w - 108} height={y1} fill="#7d4a20" opacity={0.2} /><rect y={y0 + 50} width={w - 108} height={y1} fill={`url(#${cloth})`} stroke={LINE} strokeWidth={4} /><path d={`M13 ${y0 + 60}V${y1}M${w - 121} ${y0 + 60}V${y1}`} stroke="#fff" strokeWidth={14} /><path d={`M13 ${y0 + 60}V${y1}M${w - 121} ${y0 + 60}V${y1}`} stroke="#e4583f" strokeWidth={5} strokeDasharray="16 12" /></g>
        {children}
      </Cam>
      <Motes t={t} n={16} c="#fff3bf" o={0.5} r={3} />
    </g>
  );
};
/** writing on the wooden edge of a tray */
const Plate: React.FC<{x: number; y: number; s?: number; children: string; k?: number}> = ({x, y, s = 52, children, k = 1}) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}><Txt x={0} y={s * 0.35 + 3} s={s} c="#5c3315">{children}</Txt><Txt x={0} y={s * 0.35} s={s} c={CREAM}>{children}</Txt></g>
);
/** the two front hooves on the edge of the table, for a goat that looks over it */
const Hooves: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">{[-1, 1].map((d) => <g key={d} transform={`translate(${d * 105} 0)`}><path d="M-26 90V-4H26V90Z" fill="url(#wool)" stroke={LINE} strokeWidth={5} /><path d="M-28 6Q-28 -34 0 -34Q28 -34 28 6Z" fill="#5d4654" stroke={LINE} strokeWidth={5} /><path d="M0 -32V4" stroke={LINE} strokeWidth={4} /></g>)}</g>
);
const shimmer = (t: number, a: number, r: number, c: number, sp = 0.035) => bump(t, a + (r + c) * sp, a + (r + c) * sp + 0.4) * 9;
/** numbers on a slate */
const Sum: React.FC<T & {bits: [string, number, string?][]; s?: number; room?: number; b?: number}> = ({t, bits, s = 96, room = 460, b}) => <Line t={t} b={b} x={0} y={0} s={s} edge="#1f4650" room={room} space={0.26} bits={bits.map(([q, a, c]) => ({q, a, c: c ?? '#fffdf2'}))} />;
/** Jai's sum: a sheet of paper on a slate */
const SumPaper: React.FC<T & {a?: number}> = ({t, a = -9}) => <Paper w={500} h={210}><Line t={t} x={0} y={0} s={92} c="#ee5f4c" room={440} space={0.24} bits={[{q: '50', a}, {q: '+ 8', a: a + 0.12}, {q: '= 58', a: a + 0.3}]} /></Paper>;

/* 0a  Close on a chewing mouth. The last corner of paper goes in like a tongue. */
const S0: React.FC<T> = ({t}) => {
  const pap = wd(0, 'paper') - 0.05, sad = wd(0, 'Sadly') - 0.25, pk = wd(0, 'packets') - 0.2, so = wd(0, 'So') - 0.1, how = wd(0, 'how', 2);
  const v = fly(t, [[0, 1392, 868, 5.4], [1.2, 1392, 862, 5], [pap, 1392, 850, 4.4], [pap + 0.6, 1392, 770, 2.75], [sad, 1392, 770, 2.8], [sad + 1.1, 960, 540, 0.97], [so, 960, 540, 0.98], [so + 1.1, 960, 545, 1]], 0.6);
  const suck = pr(t, pap, pap + 0.4, ei), len = kf(t, [[0, 92], [0.9, 78], [1.6, 60], [pap, 52]]) * (1 - suck);
  const gulp = bump(t, pap + 0.4, pap + 0.75), us = t > pap + 0.62 && t < sad + 0.7, slow = t > so;
  return (
    <Stage t={t} v={v}>
      <Kid t={t} id="tenzinarms" x={70} y={1390} gh={GH} mood="worry" was="shock" since={sad + 1.6} lx={0.8} ly={0.3} seed={0.8} />
      <Kid t={t} id="noorpoint" x={322} y={1400} gh={GH} mood="shock" was="worry" since={sad + 1} lx={0.6} lean={2 * bump(t, pk - 0.2, pk + 0.6)} />
      <Part x={TX} y={TY} cell={(r, c) => ({h: shimmer(t, pk, r, c)})}><Plate x={960} y={TY - 31} k={popIn(t, how)}>?</Plate></Part>
      <Kid t={t} id="jaishock" x={1690} y={1420} gh={GH} mood="shock" lx={-0.6} ly={0.4} seed={0.3} lean={sn(t, 1.6) * 1.2} />
      <Goat t={t} x={1500} y={1085} s={1.25} chew={gulp > 0 ? 0 : us ? 0 : 1} lid={us ? 0.62 : slow ? 0.75 : 0.45} lx={slow ? -0.9 : us ? 0 : -0.1} cheek={gulp * 1.3} hy={gulp * 8} one={slow ? pr(t, how, how + 0.3) : us ? 1 : 0}
        bite={len > 1 && <g transform={`translate(${Math.sin(t * 7.2) * 9} 72) rotate(${Math.sin(t * 7.2) * 8 + 4})`}><path d={`M-26 0L-30 ${len}L${-6} ${len - 9}L10 ${len + 5}L28 ${len - 6}L25 0Z`} fill="#fffef8" stroke={LINE} strokeWidth={3.4} strokeLinejoin="round" />{[0.3, 0.6].map((q) => <path key={q} d={`M-23 ${len * q}H22`} stroke="#9cc6e6" strokeWidth={3.4} />)}</g>} />
    </Stage>
  );
};

/* 1a  The Sky Dairy: butter flies to town by balloon. */
const S1a: React.FC<T> = ({t}) => {
  const a = L(1), v = fly(t, [[a - 0.4, 760, 560, 1.32], [a + 2.2, 930, 540, 1.06], [LE(1), 960, 540, 1.04]]), up = (t - a);
  return (
    <g>
      <Set id="meadow" v={v}>
        <Cloud x={620 + up * 9} y={170} s={0.8} o={0.95} /><Cloud x={1500 + up * 6} y={110} s={0.6} o={0.9} />
        <Far t={t} x={1290 + up * 12} y={590 - up * 26} s={0.2} cs={['#3fa9c4', '#fff4dc', '#7cc46a', '#fff4dc', '#3fa9c4']} />
        <Far t={t} x={1560 + up * 14} y={700 - up * 44} s={0.3} cs={['#8a5bd0', '#fff4dc', '#f58ab0', '#fff4dc', '#8a5bd0']} />
        <Far t={t} x={1830 + up * 4} y={640 - up * 16} s={0.22} cs={['#ffc53d', '#fff4dc', '#ee5f4c', '#fff4dc', '#ffc53d']} />
        <Balloon t={t} x={950} y={960 - pr(t, wd(1, 'flies'), LE(1), ei) * 120} s={0.62} dial={92} pose="farahwave" mood="happy" lx={0.3} fire={0.5 + bump(t, wd(1, 'flies'), wd(1, 'flies') + 0.8) * 0.5} n={null} a={sn(t, 4) * 1.2} hop={1} />
        {/* the sign of the dairy, planted in the grass */}
        <g transform="translate(430 800)" strokeLinejoin="round"><path d="M-130 0V215M130 0V215" stroke={LINE} strokeWidth={26} /><path d="M-130 0V215M130 0V215" stroke="#b8743a" strokeWidth={15} /><rect x={-205} y={-62} width={410} height={118} rx={18} fill="url(#woodT)" stroke={LINE} strokeWidth={6} /><path d="M-188 -48H180" stroke="#f0bd7c" strokeWidth={5} strokeLinecap="round" /><Plate x={0} y={-4} s={70}>Sky Dairy</Plate></g>
        <Hen t={t} x={300 + 0} y={743} s={0.7} flap={bump(t, a + 0.6, a + 1.1)} />
        <Goat t={t} x={1290} y={1020} s={0.62} chew={1} lid={0.5} lx={-0.6} ly={-0.5} />
      </Set>
      <Motes t={t} n={18} c="#ffffff" o={0.5} r={3} />
    </g>
  );
};
/* 1b  Farah must know the number. Too little flame: she stays down. Too much: she meets the Moon. */
const Thought: React.FC<T & {a: number; x: number; y: number; from: P; children: any; id: string}> = ({t, a, x, y, from, children, id}) => {
  const k = popIn(t, a, 0.45), d = fluff(330, 262, 13, 0.11, t * 0.1);
  if (k <= 0) return null;
  return (
    <g>
      {[0.3, 0.52].map((q, i) => <circle key={i} cx={mix(from[0], x, q)} cy={mix(from[1], y, q) + 20} r={(15 + i * 12) * popIn(t, a - 0.15 + i * 0.07)} fill="#fff" stroke={LINE} strokeWidth={5} />)}
      <g transform={`translate(${x} ${y}) scale(${k})`}><path d={d} fill="#fff" stroke={LINE} strokeWidth={7} /><clipPath id={id}><path d={fluff(312, 244, 13, 0.11, t * 0.1)} /></clipPath><g clipPath={`url(#${id})`}>{children}</g></g>
    </g>
  );
};
const S1b: React.FC<T> = ({t}) => {
  const lit = wd(1, 'little') - 0.25, down = wd(1, 'down') - 0.05, much = wd(1, 'much') - 0.3, up = wd(1, 'she', 2) - 0.1, moon = wd(1, 'Moon') - 0.22, num = wd(1, 'number');
  const v = fly(t, [[wd(1, 'So') - 0.3, 960, 640, 1.2], [num, 960, 660, 1.3], [lit, 960, 540, 1.04], [LE(1) + 0.6, 960, 540, 1.06]]);
  const s = 1.18, X = 960, Y = 1090, flop = bump(t, down, down + 0.4), rise = pr(t, up, moon, ei);
  const small = {pilot: true, tray: true, s: 0.27, t};
  return (
    <g>
      <Set id="meadow" v={v} blur={0.6}>
        <Balloon t={t} x={X} y={Y} s={s} n={null} pose={t > lit ? 'farahhips' : 'farahflame'} mood={t > moon ? 'shock' : t > much ? 'happy2' : t > lit ? 'worry' : t > num ? 'worry' : 'happy2'} was={t > moon ? 'happy2' : 'worry'} since={t > moon ? moon : t > much ? much : num} lx={t > much ? 0.9 : t > lit ? -0.9 : 0} ly={t > lit ? -0.5 : t > num - 0.2 ? 0.6 : 0} fire={0.45} lean={sn(t, 3) * 0.8} />
        <Goat t={t} x={1500} y={1075} s={0.95} lx={-0.6} ly={-0.4} />
      </Set>
      <Thought t={t} a={lit} x={375} y={390} from={[800, 470]} id="th1">
        <rect x={-400} y={-300} width={800} height={600} fill="#c9ecff" /><path d="M-400 110Q-100 80 400 116V400H-400Z" fill="#9bd16c" />
        <Balloon {...small} x={-10} y={196} s={0.33} p={mix(1, 0.72, pr(t, down, down + 0.4, back))} sq={flop * 0.16} fire={0.1} n={-1} pose="farahhips" mood="worry" />
        <Dust t={t} a={down} x={-10} y={196} r={34} w={130} />
      </Thought>
      <Thought t={t} a={much} x={1545} y={390} from={[1120, 470]} id="th2">
        <rect x={-400} y={-300} width={800} height={600} fill="#a9d8fb" />{[0, 1, 2, 3, 4, 5].map((i) => <Spark key={i} x={-260 + i * 105} y={-150 + ((i * 71) % 170)} r={16 + 5 * sn(t, 1.4, i * 0.2)} c="#ffffff" />)}
        <Moon t={t} x={60} y={-118} r={92} hit={moon} />
        <Balloon {...small} x={60 + ring(t, moon, 24, 5) * 14} y={mix(620, 238, rise) + bump(t, moon, moon + 0.5) * 22} s={0.2} fire={1.4} n={-1} pose="farahhips" mood="shock" sq={bump(t, moon, moon + 0.25) * 0.14} />
        <Pop t={t} a={moon + 0.06} x={-170} y={-60} s={70} c="#ff7a5c" r={-10}>OUCH!</Pop>
      </Thought>
    </g>
  );
};

/* 2a  Eighteen rows, five packets in every row. Eighteen times five. */
const S2a: React.FC<T> = ({t}) => {
  const r0 = wd(2, 'eighteen') - 0.3, r1 = wd(2, 'rows') + 0.5, f = wd(2, 'five') - 0.3, ev = wd(2, 'every') - 0.05, tm = wd(2, 'Eighteen', 2) - 0.15;
  const n = Math.min(18, Math.floor(mix(0, 18.99, cl((t - r0) / (r1 - r0)))));
  const v = fly(t, [[r0 - 0.6, 960, 440, 1.2], [r0, 960, 470, 1.15], [r1, 960, 560, 1.02], [f - 0.1, 960, 540, 1.02], [f + 0.45, 960, 566, 2.05], [ev + 0.1, 960, 566, 2.1], [tm, 960, 535, 1], [wd(2, 'five', 2), 960, 490, 1.1]], 0.6);
  const cell = (r: number, c: number): Cell => {
    const row = t < f ? cl(n - r + 1) * 1 : 0, a = f + 0.12 + c * 0.13, e = ev + r * 0.022 + c * 0.03;
    return {g: Math.max(t < f && r === n ? 1 : row * 0.35, r === 10 && t > f ? cl((t - a) * 8) * (1 - pr(t, tm, tm + 0.3)) : 0, bump(t, e, e + 0.5)), h: r === 10 ? bump(t, a, a + 0.28) * 16 : t < f ? bump(t, mix(r0, r1, r / 19), mix(r0, r1, r / 19) + 0.3) * 8 : shimmer(t, tm + 0.6, r, c, 0.02), d: r !== 10 ? 0.55 * pr(t, f, f + 0.25) * (1 - pr(t, ev, ev + 0.3)) : 0};
  };
  const ny = TY + (Math.max(1, n) - 0.5) * PH;
  return (
    <Stage t={t} v={v}>
      <Kid t={t} id="tenzinarms" x={300} y={1390} gh={GH} mood="happy2" lx={0.8} ly={0.2} seed={0.8} />
      <Kid t={t} id="noorlaugh" x={1630} y={1400} gh={GH} mood="happy2" lx={-0.8} ly={0.2} />
      <Part x={TX} y={TY} cell={cell}>
        <Plate x={TX + 188} y={TY - 31} k={popIn(t, tm + 0.1)}>18</Plate><Plate x={TX + 250} y={TY - 31} k={popIn(t, wd(2, 'times') - 0.05)}>×</Plate><Plate x={TX + 296} y={TY - 31} k={popIn(t, wd(2, 'five', 2) - 0.05)}>5</Plate>
      </Part>
      {/* the counter slides down the edge of the tray with the rows */}
      {t > r0 && t < f + 0.2 && (
        <g transform={`translate(${TX - 22} ${ny}) scale(${1 - pr(t, f - 0.1, f + 0.2, ei)})`}>
          <path d="M0 0L-34 -44H-150Q-166 -44 -166 -28V28Q-166 44 -150 44H-34Z" fill="#e4583f" stroke={LINE} strokeWidth={6} strokeLinejoin="round" /><Txt x={-96} y={24} s={68} c={CREAM}>{n || 1}</Txt>
        </g>
      )}
      <Flag t={t} a={wd(2, 'five') + 0.1} b={tm} x={TX + 470} y={mid(TX, TY, 10, 5)[1] - 4} q="5" s={56} h={26} />
      <Goat t={t} x={1470} y={1160} s={0.95} lx={-0.8} ly={kf(t, [[r0, -0.9], [r1, 0.4]])} />
    </Stage>
  );
};
/* 2b  But the goat ate the eighteen times table last week. Hic! */
const S2b: React.FC<T> = ({t}) => {
  const a = wd(2, 'But') - 0.25, ate = wd(2, 'ate') - 0.1, h = wd(2, 'Hic'), look = wd(2, 'week') + 0.25, k = hic(t, h);
  const v = fly(t, [[a - 0.3, 960, 420, 1.35], [ate, 930, 440, 1.3], [wd(2, 'table'), 1040, 560, 1.16], [h - 0.1, 1080, 580, 1.2], [h + 1, 1100, 560, 1.24]]);
  return (
    <Set id="dairy" v={v} blur={0}>
      {/* the frame, with a goat-shaped bite in it */}
      <g transform={`translate(820 505) rotate(${ring(t, a, 9, 2) * 1.6 - 1})`} strokeLinejoin="round">
        <path d="M0 -330L-90 -262M0 -330L90 -262" stroke={LINE} strokeWidth={6} /><circle cy={-330} r={9} fill="url(#brass)" stroke={LINE} strokeWidth={4} />
        <path fillRule="evenodd" d="M-316 -262H316V262H-316ZM-280 -226V226H280V-226Z" fill="#3b5a72" opacity={0.25} transform="translate(9 14)" />
        <mask id="hole"><rect x={-300} y={-240} width={600} height={480} fill="#fff" /><g transform="translate(-10 212) scale(0.62)"><GoatHole fill="#000" /></g></mask>
        <g transform="translate(-10 212) scale(0.62)" opacity={0.55}><GoatHole fill="#9a7a4a" stroke="#9a7a4a" w={9} /></g><g mask="url(#hole)"><rect x={-284} y={-230} width={568} height={460} fill="url(#paperG)" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M-260 ${-20 + i * 66}H260`} stroke="#cfe0ec" strokeWidth={4} />)}</g>
        <Txt x={0} y={-150} s={64} c="#c9402c">18 times table</Txt><Txt x={0} y={-82} s={50} c={INK}>18 × 1 = 18</Txt>
        <path fillRule="evenodd" d="M-316 -262H316V262H-316ZM-280 -226V226H280V-226Z" fill="url(#woodT)" stroke={LINE} strokeWidth={6} />
      </g>
      <Goat t={t} x={1500} y={1046} s={0.98} {...k} chew={t > h - 0.4 ? 0 : 1} lx={t > look ? 0 : -0.8} ly={t > look ? 0 : -0.5} one={t > look ? 1 : 0} />
      <Hen t={t} x={470} y={1030} s={1.05} peck={Math.max(0, sn(t, 0.55)) * (t < h - 0.2 ? 1 : 0)} wide={t > h ? 1 : 0} jump={bump(t, h + 0.05, h + 0.4) * 60} flap={bump(t, h + 0.05, h + 0.6)} />
      {[0, 1, 2, 3].map((i) => <path key={i} d="M-9 -4L6 -8L10 3L-5 7Z" transform={`translate(${540 + i * 44} ${1030 + (i % 2) * 14}) rotate(${i * 50})`} fill="#fffef8" stroke={LINE} strokeWidth={2.4} />)}
      <Bubble t={t} a={h + 0.05} x={1340} y={800} dx={-120} dy={-170} q="18" s={66} />
    </Set>
  );
};

/* 3a  Jai is quick. His finger pops the hiccup: eighteen is ten and eight. */
const S3a: React.FC<T> = ({t}) => {
  const a = wd(3, 'Jai'), hit = wd(3, 'Eighteen') + 0.12, ten = wd(3, 'ten') - 0.12, eight = wd(3, 'eight') - 0.1;
  const X = 700, Y = 1440, gh = 1420, lean = kf(t, [[a, -7], [a + 0.25, 3], [a + 0.5, 0], [hit - 0.2, 3], [hit, -4], [hit + 0.25, 0]]), dip = 0.05 * bump(t, a, a + 0.3), [fx, fy] = at('jaisure', X, Y, gh, 95, 135, lean, dip);
  const v = fly(t, [[a - 0.3, 960, 540, 1.1], [hit, 930, 520, 1.12], [eight + 0.6, 1010, 520, 1.1]]);
  const from: P = [fx - 14, fy - 118], cs = '#e4583f';
  return (
    <g>
      <Set id="dairy" v={v0(1000, 460, 1.16)} blur={0.75} />
      <Cam v={v}>
        <g transform="translate(1480 640)"><Goat t={t} x={60} y={520} s={1.5} chew={1} lx={-0.8} ly={-0.6} hy={-10} /></g>
        <Kid t={t} id="jaisure" x={X} y={Y} gh={gh} mood={t > hit ? 'happy' : 'sly'} was="sly" since={hit} lx={t < hit ? -0.8 : 0.7} ly={-0.6} lean={lean} dip={dip} />
        <Bubble t={t} a={a - 1.4} b={hit} x={from[0] - 330} y={from[1] + 90} dx={330 * pr(t, a - 0.3, hit, eo) || 0.01} dy={-90 - 0} q="18" s={84} />
        <Pop t={t} a={hit + 0.02} b={hit + 0.5} x={fx + 40} y={fy - 150} s={84} c="#ffd23a" r={-6}>POP!</Pop>
        <Bubble t={t} a={ten} x={from[0] + 560} y={from[1] + 40} dx={80} dy={30} q="10" s={132} c={cs} />
        <Bubble t={t} a={eight} x={from[0] + 760} y={from[1] + 60} dx={250} dy={10} q="8" s={132} c="#3a7fc4" />
      </Cam>
      <Motes t={t} n={14} c="#fff3bf" o={0.5} r={3} />
    </g>
  );
};
/* 3b  Ten fives are fifty. Add eight. Fifty-eight! */
const S3b: React.FC<T> = ({t}) => {
  const t1 = wd(3, 'Ten', 2) - 0.1, fif = wd(3, 'fifty') - 0.08, add = wd(3, 'Add') - 0.05, e = wd(3, 'eight', 2), hit = wd(3, 'Fifty-eight');
  const v = knock(fly(t, [[t1 - 0.3, 960, 480, 1.08], [fif, 960, 480, 1.1], [add, 960, 545, 1.03], [hit, 990, 540, 0.98], [hit + 1, 1000, 540, 1]]), t, hit, 10);
  const cell = (r: number, c: number): Cell => r <= 10 ? {g: pr(t, t1 + r * 0.06, t1 + r * 0.06 + 0.12) * (t > add ? 0.4 : 1), h: bump(t, t1 + r * 0.06, t1 + r * 0.06 + 0.3) * 10} : c === 1 ? {g: pr(t, add + (r - 11) * 0.05, add + (r - 11) * 0.05 + 0.1), h: bump(t, add + (r - 11) * 0.05, add + (r - 11) * 0.05 + 0.3) * 12} : {d: 0.5 * pr(t, add, add + 0.3)};
  return (
    <Stage t={t} v={v} x1={1620}>
      <Kid t={t} id="jaisure" x={280} y={1400} gh={GH} mood={t > hit ? 'happy' : 'sly'} was="sly" since={hit} lx={0.8} ly={t > hit ? 0 : 0.2} lean={kf(t, [[hit - 0.25, 0], [hit - 0.05, -4], [hit + 0.1, 5], [hit + 0.4, 2]])} dip={0.04 * bump(t, hit - 0.25, hit + 0.1)} />
      <Part x={TX} y={TY} cell={cell}><Plate x={960} y={TY - 31}>18 × 5</Plate></Part>
      <Flag t={t} a={fif} x={TX + 450} y={mid(TX, TY, 5, 5)[1]} q="50" s={66} h={60} />
      <Flag t={t} a={e} x={TX + 50} y={mid(TX, TY, 14, 1)[1]} q="8" s={66} h={50} c="#3a7fc4" flip />
      <Slate x={1560} y={440} w={560} h={270} k={popIn(t, hit - 0.12)} stand><SumPaper t={t} a={hit - 0.02} /></Slate>
      <Goat t={t} x={1610} y={1130} s={1} lx={t > hit ? -0.1 : -0.8} ly={t > hit ? -0.9 : 0} lid={t > hit + 0.2 ? 0.8 : 0.5} tongue={pr(t, hit + 0.4, hit + 0.7)} />
    </Stage>
  );
};
/* Farah at her burner: the dial turns to the number she was given */
const Burner: React.FC<T & {a: number; b: number; from: number; to: number; hit: number; f0: number; f1: number; mood?: any; after?: any; x?: number; z?: number; socks?: boolean; calm?: boolean}> = ({t, a, b, from, to, hit, f0, f1, mood = 'happy2', after = 'happy', x = 960, z = 1.5, socks, calm}) => {
  const p = pr(t, a + 0.35, hit, eio), n = Math.round(mix(from, to, p)), k = pr(t, hit - 0.1, hit + 0.25, calm ? eio : back), shake = calm ? 0 : cl(f1 - 0.9) * 3;
  const v = fly(t, [[a - 0.3, 960, 590, 1.04], [hit, 960, 640, 1.14], [b + 0.3, 960, 600, 1.1]]);
  return (
    <g>
      <Set id="meadow" v={v0(760 + (x - 960) * 0.2, 560, 1.5)} blur={1} />
      <Cam v={v}>
        <Cloud x={260} y={180} s={0.9} o={0.9} /><Cloud x={1690} y={260} s={0.8} o={0.9} />
        <Balloon t={t} x={x + Math.sin(t * 60) * shake * k} y={1110} s={z} n={n} hit={hit} fire={mix(f0, f1, k)} pose="farahflame" mood={t > hit ? after : mood} was={mood} since={hit} lx={t > hit - 0.1 ? -0.4 : 0.1} ly={t > hit - 0.1 ? -0.9 : 0.8} lean={kf(t, [[hit - 0.35, 0], [hit - 0.1, 3], [hit + 0.05, -4], [hit + 0.35, -1]])} hop={k} />
        <Hen t={t} x={x + 440} y={1120} s={1.5} flip wide={t > hit ? 1 : 0} jump={bump(t, hit, hit + 0.35) * 70} flap={bump(t, hit, hit + 0.7)} />
        <Goat t={t} x={x - 560} y={1150} s={1.45} flip hat={socks ? 1 : 0} shirt={socks} socks={socks ? LEFT : []} lx={0.6} ly={-0.4} lid={t > hit ? 0.8 : 0.5} />
      </Cam>
    </g>
  );
};
const S3c: React.FC<T> = ({t}) => <Burner t={t} a={wd(3, 'So') - 0.2} b={LE(3)} from={0} to={58} hit={wd(3, 'fifty-eight', 2) + 0.1} f0={0.15} f1={0.5} x={960} />;

/* 4a  Up goes the balloon, as high as the goat's nose. Flump. */
const S4a: React.FC<T> = ({t}) => {
  const up = wd(4, 'Up'), nose = wd(4, "goat's") - 0.1, fl = wd(4, 'Flump'), heavy = wd(4, 'heavy');
  const v = knock(fly(t, [[up - 0.5, 1040, 540, 1.03], [nose - 0.7, 960, 560, 1.1], [nose + 0.1, 775, 755, 1.86], [fl - 0.2, 770, 755, 1.9], [fl + 0.35, 1000, 600, 1.1], [heavy + 0.7, 990, 610, 1.14]]), t, fl + 0.12, 26, 0.5);
  const lift = kf(t, [[up, 0], [nose - 0.1, 176], [fl - 0.35, 184]], eio) + (t > nose && t < fl ? sn(t, 0.16) * 3 : 0), h = t < fl ? lift : mix(184, 0, pr(t, fl - 0.04, fl + 0.14, (x) => x * x));
  const sit = pr(t, fl + 0.12, fl + 0.75, eio), boop = bump(t, nose, nose + 0.35), party = t < fl, wave = party ? 1 : 0;
  const drum = party ? Math.max(0, sn(t, 0.36)) : 0;
  return (
    <Set id="meadow" v={v}>
      <Cloud x={700} y={150} s={0.7} o={0.95} /><Cloud x={1600} y={210} s={0.7} o={0.9} />
      <path d="M400 905V420M1840 905V400" stroke={LINE} strokeWidth={13} /><path d="M400 905V420M1840 905V400" stroke="#f3dca8" strokeWidth={6} />
      <Bunting t={t} x0={400} y0={425} x1={1840} y1={405} sag={62} n={17} s={1.15} />
      <Kid t={t} id="tenzinarms" x={1755} y={985} gh={440} mood={party ? 'happy' : 'worry'} was="happy" since={fl} lx={-0.8} lean={wave * sn(t, 0.7) * 3} seed={0.9} shade />
      <Kid t={t} id="noorlaugh" x={1600} y={1000} gh={440} mood={party ? 'happy' : 'shock'} was="happy" since={fl} lx={-0.8} lean={wave * sn(t, 0.7, 0.3) * 3} shade />
      <Kid t={t} id="jaishock" x={1425} y={1015} gh={440} mood={party ? 'happy' : 'shock'} was="happy" since={fl} lx={-0.8} lean={wave * sn(t, 0.5) * 5} dip={wave * 0.02 * (1 + sn(t, 0.5))} seed={0.3} shade />
      <ellipse cx={900} cy={990} rx={150 + 60 * sit} ry={16} fill="#2f5a4a" opacity={0.3 - h / 1600} />
      <Goat t={t} x={640} y={1004} s={0.98} flip chew={t > nose && t < fl + 0.4 ? 0 : 1} lx={0.8} ly={kf(t, [[up, 0.4], [nose, -0.1], [fl, 0.5]])} lid={t > nose - 0.05 && t < fl ? 0.9 : 0.5} cheek={boop} hx={-boop * 16} jump={bump(t, fl + 0.12, fl + 0.45) * 46} one={t > heavy ? 1 : 0} />
      <Balloon t={t} x={900} y={990 - h} s={0.62} dial={92} p={1 - sit} fire={t < fl ? 0.55 + 0.4 * pr(t, nose, fl - 0.3) : 0.55 * (1 - pr(t, fl, fl + 0.2))} n={58} pose={t > nose + 0.2 ? 'farahhips' : 'farahwave'} mood={t > nose + 0.2 ? 'worry' : 'happy'} was="happy" since={nose + 0.2} lx={t > nose + 0.2 ? -0.9 : 0.5} ly={t > nose + 0.2 ? 0.7 : 0} a={t < fl ? sn(t, 2.2) * 2 : sn(t, 3) * 0.5} sq={bump(t, fl + 0.1, fl + 0.45) * 0.22 + ring(t, fl + 0.75, 14, 5) * 0.04} hop={t < fl ? 0.4 : 0} />
      <Dust t={t} a={fl + 0.12} x={900} y={990} r={90} w={330} c="#fffbe8" d={1} /><Dust t={t} a={fl + 0.7} x={900} y={990} r={60} w={280} c="#fffbe8" d={0.9} />
      <Drum x={1205} y={1055} s={0.75} k={drum} /><Hen t={t} x={1150} y={1055} s={0.95} a={t > fl + 0.3 ? -88 * pr(t, fl + 0.3, fl + 0.55, ei) : 0} peck={drum * 0.8} wide={t > fl ? 1 : 0} flap={bump(t, fl + 0.1, fl + 0.6)} jump={bump(t, fl + 0.12, fl + 0.4) * 50} />
      <Pop t={t} a={fl + 0.02} b={wd(4, 'Far') + 0.75} x={930} y={420} s={150} c="#ffd23a" r={-4}>FLUMP!</Pop>
    </Set>
  );
};
/* 4b  So the goat eats Jai's sum. Hic! */
const S4b: React.FC<T> = ({t}) => {
  const a = wd(4, 'So') - 0.15, eat = wd(4, 'eats'), sum = wd(4, 'sum') - 0.1, h = wd(4, 'Hic'), k = hic(t, h);
  const v = fly(t, [[a - 0.3, 900, 560, 1.1], [eat, 960, 540, 1.13], [sum + 0.2, 985, 540, 1.12], [h + 0.6, 1000, 535, 1.13]]);
  const gx = kf(t, [[a - 0.2, 2080], [eat - 0.05, 1480], [eat + 0.55, 1500], [sum + 0.3, 1590]]), pull = pr(t, eat + 0.05, sum + 0.15, ei), mouth: P = [gx - 130, 1150 - 375 + 105];
  const Sl: P = [930, 470], open = bump(t, eat - 0.35, eat + 0.1);
  return (
    <g>
      <Set id="meadow" v={v0(900, 560, 1.25)} blur={0.85} />
      <Cam v={v}>
        <Slate x={Sl[0]} y={Sl[1]} w={560} h={270} stand />
        <Kid t={t} id={t > sum - 0.15 ? 'jaishock' : 'jaisure'} x={t > sum - 0.15 ? 452 : 440} y={1420} gh={1300} mood={t > sum - 0.15 ? 'shock' : 'happy2'} was="happy2" since={sum - 0.15} lx={0.8} ly={0} lean={t > sum - 0.15 ? -5 * Math.exp(-(t - sum + 0.15) * 3) : 0} />
        <Goat t={t} x={gx} y={1150} s={1.5} {...(t > h - 0.4 ? k : {})} hx={-120 * bump(t, eat - 0.4, sum + 0.2)} hy={-40 * bump(t, eat - 0.4, sum + 0.2)} ha={-8 * bump(t, eat - 0.4, sum + 0.2)} open={t > h - 0.4 ? k.open : open} chew={t > h - 0.4 ? 0 : t > eat ? 1.5 : 0.6} lx={t > sum + 0.35 ? 0 : -0.9} ly={t > sum + 0.35 ? 0 : -0.5} one={t > sum + 0.35 ? 1 : 0} />
        {pull < 1 && <g transform={`translate(${mix(Sl[0], mouth[0], pull)} ${mix(Sl[1], mouth[1], pull) - bump(t, eat, sum + 0.2) * 30}) rotate(${pull * 40 + sn(t, 0.2) * pull * 8}) scale(${mix(1, 0.1, pull ** 1.4)} ${mix(1, 0.24, pull)})`}><SumPaper t={t} /></g>}
        {t > h && [0, 1, 2].map((i) => { const d = t - h; return <path key={i} d="M-26 -14L18 -22L28 10L-14 20Z" fill="#fffef8" stroke={LINE} strokeWidth={4} transform={`translate(${mouth[0] - d * (260 + i * 130)} ${mouth[1] - d * (620 - i * 90) + d * d * 820}) rotate(${d * 300 + i * 80}) scale(${1 - i * 0.18})`} />; })}
      </Cam>
    </g>
  );
};

/* the two rows of nothing, under the tray */
const GY = TY + 18 * PH + 18 + 24 + 6;
/* 5a  Eighteen is nearly twenty. Twenty fives are a hundred! */
const S5a: React.FC<T> = ({t}) => {
  const a = L(5), tw = wd(5, 'twenty') - 0.2, tf = wd(5, 'Twenty', 2) - 0.1, hun = wd(5, 'hundred') - 0.05;
  const v = fly(t, [[a - 0.4, 960, 535, 1], [tw, 960, 575, 0.98], [tw + 0.6, 960, 560, 0.93], [LE(5), 960, 555, 0.95]]);
  const cell = (r: number, c: number): Cell => ({g: bump(t, tf + r * 0.045, tf + r * 0.045 + 0.55), h: bump(t, tf + r * 0.045, tf + r * 0.045 + 0.3) * 8});
  return (
    <Stage t={t} v={v} x0={330} x1={1590}>
      <Kid t={t} id="jaisure" x={215} y={1430} gh={GH} mood={t > hun ? 'happy' : 'sly'} was="sly" since={hun} lx={0.8} ly={0.3} lean={kf(t, [[tw - 0.2, 0], [tw, 4], [tw + 0.4, 1], [hun - 0.1, -2], [hun + 0.1, 4], [hun + 0.4, 1]])} />
      <Part x={TX} y={TY} cell={cell}><Plate x={960} y={TY - 31}>18 × 5</Plate></Part>
      {[0, 1].map((r) => [1, 2, 3, 4, 5].map((c) => { const b = tw + r * 0.22 + (5 - c) * 0.03, k = pr(t, b, b + 0.35, back); return t < b ? null : <Ghost key={r + '-' + c} x={mix(1900, TX + (c - 0.5) * PW, k)} y={GY + r * PH - bump(t, tf + (19 + r) * 0.045, tf + (19 + r) * 0.045 + 0.3) * 8} />; }))}
      <Point t={t} a={wd(5, 'twenty') + 0.12} x={TX + 510} y={GY + 24} dx={196} dy={-430} s={64}>20 rows</Point>
      <Flag t={t} a={hun} x={TX + 460} y={mid(TX, TY, 6, 5)[1]} q="100" s={92} h={50} />
      <Goat t={t} x={1745} y={1130} s={1.05} lx={-0.9} ly={0.5} lid={t > tw ? 0.85 : 0.5} tongue={pr(t, tw + 0.5, tw + 0.8) * (0.8 + 0.2 * sn(t, 0.5))} />
    </Stage>
  );
};
const S5b: React.FC<T> = ({t}) => <Burner t={t} a={wd(5, 'Up') - 0.45} b={wd(5, 'But')} from={58} to={100} hit={wd(5, 'flame')} f0={0.45} f1={1.25} x={990} z={1.42} mood="happy2" />;
/* 5c  But wait. Who is holding the rope? We saw it first. */
const S5c: React.FC<T> = ({t}) => {
  const a = wd(5, 'But') - 0.15, who = wd(5, 'Who') - 0.15, rope = wd(5, 'rope'), tug = rope + 0.45;
  const v = fly(t, [[a - 0.3, 1010, 590, 1.1], [who, 960, 590, 1.14], [who + 0.75, 420, 740, 2.1], [LE(5) + 0.5, 420, 740, 2.35]]);
  const G: P = [340, 965], s = 0.98, m: P = [G[0] + 84, G[1] - 176], pull = pr(t, tug, tug + 0.25, ei), B: P = [1500, 960 - pull * 60 - 14 + sn(t, 0.5) * 4];
  return (
    <Set id="meadow" v={v}>
      <Cloud x={560} y={160} s={0.7} o={0.95} />
      <Goat t={t} x={G[0]} y={G[1]} s={s} flip chew={t > rope - 0.15 ? 0 : 1} lx={t > rope - 0.1 ? 0 : 0.9} ly={t > rope - 0.1 ? 0 : -0.5} lid={t > rope - 0.1 ? 0.62 : 0.5} one={t > rope ? 1 : 0} hy={-pull * 26} ha={pull * -10} ear={pull * 20} />
      <Rope a={m} b={[B[0] - 100, B[1] - 60]} sag={mix(150, 6, pr(t, rope, tug + 0.2, eio))} w={13} />
      <path d={`M${m[0] - 34} ${m[1] - 4}q34 14 60 0`} stroke={LINE} strokeWidth={16} strokeLinecap="round" fill="none" /><path d={`M${m[0] - 34} ${m[1] - 4}q34 14 60 0`} stroke="#e6c48d" strokeWidth={8} strokeLinecap="round" fill="none" />
      <Balloon t={t} x={B[0]} y={B[1]} s={0.74} dial={92} n={100} fire={1.25} pose="farahflame" mood="happy" lx={-0.4} ly={-1} a={sn(t, 1.4) * 1.5} hop={1} />
      <Kid t={t} id="jaishock" x={1160} y={1100} gh={560} mood="happy" lx={0.7} ly={-1} lean={sn(t, 1.3) * 2} shade seed={0.3} />
      <Kid t={t} id="noorlaugh" x={945} y={1090} gh={560} mood="happy2" lx={0.8} ly={-1} lean={2 + sn(t, 2) * 1} shade />
      <Kid t={t} id="tenzinarms" x={700} y={1100} gh={560} mood="happy2" lx={0.8} ly={-1} lean={2} shade seed={0.8} />
      <Hen t={t} x={560} y={1010} s={0.8} flip wide={1} peck={0} jump={bump(t, rope, rope + 0.35) * 30} flap={bump(t, rope, rope + 0.6)} />
    </Set>
  );
};

/** the goat in the air, hanging by its mouth from the rope. x,y = its mouth */
const Flying: React.FC<T & {x: number; y: number; s: number; dressed?: boolean; run?: number; sway?: number; lx?: number; ly?: number; lid?: number; top?: P; chew?: number; flip?: boolean}> = ({t, x, y, s, dressed, run = 0, sway = 14, lx = 0, ly = 0, lid = 0.5, top, chew = 0.35, flip}) => {
  const f = flip ? -1 : 1, gx = x + 86 * s * f, gy = y + 176 * s;
  return (
    <g>
      {top && <Rope a={[x + 34 * s, y + 2 * s]} b={top} sag={0} w={13 * Math.max(0.7, s)} />}
      <g transform={`rotate(${sn(t, 1.5) * sway * 0.4} ${x} ${y})`}>
        <Goat t={t} x={gx} y={gy} s={s} flip={flip} shade={false} a={0} legs={(i) => (run ? Math.sin(t * 24 + i * 1.7) * 38 * run : 8 + sn(t, 0.9, i * 0.24) * 16)} lx={lx} ly={ly} lid={lid} chew={chew} ear={-10} shirt={dressed} hat={dressed ? 1 : 0} socks={dressed ? ALL : []} tail={30} />
      </g>
      <path d={`M${x - 36 * s} ${y + 1 * s}q${36 * s} ${16 * s} ${72 * s} 0`} stroke={LINE} strokeWidth={17 * s} strokeLinecap="round" fill="none" /><path d={`M${x - 36 * s} ${y + 1 * s}q${36 * s} ${16 * s} ${72 * s} 0`} stroke="#e6c48d" strokeWidth={9 * s} strokeLinecap="round" fill="none" />
    </g>
  );
};
const Speed: React.FC<T & {n?: number; vy?: number; vx?: number; o?: number}> = ({t, n = 22, vy = 2600, vx = 0, o = 0.75}) => (
  <g stroke="#fff" strokeLinecap="round" opacity={o}>{[...Array(n)].map((_, i) => { const k = 0.7 + rnd(i) * 0.6, W = 2300, H = 1500, x = ((((rnd(i * 3) * W + vx * k * t) % W) + W) % W) - 190, y = ((((rnd(i * 7) * H + vy * k * t) % H) + H) % H) - 210; return <path key={i} d={vx ? `M${x} ${y}h${-Math.sign(vx) * 170 * k}` : `M${x} ${y}v${-170 * k}`} strokeWidth={4 + 5 * rnd(i * 5)} />; })}</g>
);
/* 6a  Whoosh! Its face, very calm. Behind it the ground gets small, very fast. */
const S6a: React.FC<T> = ({t}) => {
  const a = wd(6, 'Whoosh') - 0.12, p = pr(t, a, a + 1.1, (x) => 1 - (1 - x) ** 2), z = mix(3, 1.03, p), q = cl((t - a - 0.12) / 0.25);
  return (
    <g>
      <Set id="meadow" v={v0(960, 760 - p * 200, mix(1.6, 1.03, p))} blur={0} />
      <g opacity={q}><Set id="roofs" v={v0(960, 700, z)} blur={0} /></g>
      {[0, 1, 2, 3].map((i) => { const u = ((t - a) * 1.5 + i * 0.27) % 1; return t > a ? <Cloud key={i} x={960 + (i % 2 ? 1 : -1) * (420 + u * 900 + i * 50)} y={-200 + u * 1500} s={0.6 + u * 1.7} o={0.95} /> : null; })}
      <Speed t={t} />
      <g transform={`translate(${960 + Math.sin(t * 70) * 5} ${560 + bump(t, a, a + 0.4) * -40}) scale(${1.95 * (1 - ring(t, a, 16, 5) * 0.05)} ${1.95 * (1 + ring(t, a, 16, 5) * 0.09)})`}>
        <g transform="translate(0 0)"><path d={fluff(150, 96, 12, 0.13)} transform="translate(56 220)" fill="url(#wool)" stroke={LINE} strokeWidth={6} /></g>
        <path d="M34 72L200 -420" fill="none" stroke={LINE} strokeWidth={15} strokeLinecap="round" /><path d="M34 72L200 -420" fill="none" stroke="#e6c48d" strokeWidth={8} strokeDasharray="13 4" />
        <GoatHead t={t} chew={0.25} lid={0.46} ear={36 + sn(t, 0.13) * 9} />
        <path d="M-38 70q38 18 76 0" stroke={LINE} strokeWidth={18} strokeLinecap="round" fill="none" /><path d="M-38 70q38 18 76 0" stroke="#e6c48d" strokeWidth={9} strokeLinecap="round" fill="none" />
      </g>
    </g>
  );
};
/* 6b  Over the roof: it runs along the tiles without noticing */
const S6b: React.FC<T> = ({t}) => {
  const a = wd(6, 'Over') - 0.1, b = wd(6, 'Through'), u = cl((t - a) / (b - a)), x = mix(120, 1330, u), y = 796 - Math.sin(u * 3.1) * 14 + Math.abs(sn(t, 0.22)) * 10;
  const v = fly(t, [[a - 0.2, 800, 620, 1.16], [b + 0.2, 1120, 620, 1.16]]);
  return (
    <g>
      <Set id="roofs" v={v}>
        <Balloon t={t} x={x + 190} y={y - 250} s={0.4} n={-1} fire={1.3} pose="farahhips" mood="shock" lx={-0.8} ly={0.9} a={11 + sn(t, 0.5) * 3} />
        <Flying t={t} x={x} y={y} s={0.62} run={1} lx={0.3} top={[x + 150, y - 264]} flip />
        {[0, 1, 2, 3, 4].map((i) => { const at0 = a + 0.1 + i * 0.16, w = mix(120, 1330, cl((at0 - a) / (b - a))); return <Dust key={i} t={t} a={at0} x={w - 40} y={905} r={34} w={50} n={5} d={0.5} />; })}
      </Set>
      <Speed t={t} vx={-2600} vy={0} n={14} o={0.6} />
    </g>
  );
};
/* 6c  Through the washing: in at one side, out at the other with a wardrobe */
const S6c: React.FC<T> = ({t}) => {
  const a = wd(6, 'Through') - 0.12, hit = wd(6, 'washing') + 0.12, b = wd(6, 'Past');
  const x = kf(t, [[a - 0.1, -260], [hit, 860], [hit + 0.5, 1120], [b + 0.02, 2380]], lin), y = 520 + sn(t, 1.4) * 16, on = t > hit, lx = (q: number) => 150 + q * 1620, LY = (q: number) => 330 + 4 * q * (1 - q) * 46 + bump(t, hit - 0.05, hit + 0.4) * 60 * Math.sin(q * 3.1) + ring(t, hit + 0.3, 20, 5) * 12;
  const peg = (q: number, i: number) => <g key={i} transform={`translate(${lx(q)} ${LY(q)})`}><rect x={-5} y={-16} width={10} height={30} rx={3} fill="#f3cf7a" stroke={LINE} strokeWidth={3} /></g>;
  const v = fly(t, [[a - 0.2, 960, 540, 1.06], [hit, 960, 540, 1.08], [b + 0.2, 1010, 540, 1.1]]), f = (i: number) => sn(t, 0.9, i * 0.2) * 7;
  return (
    <g>
      <Set id="roofs" v={v}>
        <path d="M150 1130V300M1770 1130V300" stroke={LINE} strokeWidth={24} /><path d="M150 1130V300M1770 1130V300" stroke="#c98647" strokeWidth={14} />
        <path d={`M150 330Q960 ${2 * LY(0.5) - 330} 1770 330`} fill="none" stroke={LINE} strokeWidth={6} />
        {[0.08, 0.2, 0.86, 0.95].map(peg)}
        <g transform={`translate(${lx(0.14)} ${LY(0.14)}) rotate(${f(1)})`}><path d="M-100 0H100V190H-100Z" fill="#fff" stroke={LINE} strokeWidth={5} /><path d="M-100 140H100M-100 160H100" stroke="#f58ab0" strokeWidth={8} /></g>
        <g transform={`translate(${lx(0.9)} ${LY(0.9)}) rotate(${f(2)})`}><path d="M-76 0H76L96 220H-96Z" fill="#ffc53d" stroke={LINE} strokeWidth={5} /><path d="M-88 150H88" stroke="#e4583f" strokeWidth={12} /></g>
        {!on && <g>
          <g transform={`translate(${lx(0.36)} ${LY(0.36)}) rotate(${f(3)})`}><path d="M-60 0L-128 60L-92 108L-62 80V200H62V80L92 108L128 60L60 0Q0 34 -60 0Z" fill="#4fb3c8" stroke={LINE} strokeWidth={5} strokeLinejoin="round" />{[[-30, 60], [30, 60], [0, 100], [-34, 140], [34, 140], [0, 176]].map(([p, q], i) => <circle key={i} cx={p} cy={q} r={10} fill="#fff7d6" />)}</g>
          {[0.5, 0.56, 0.62, 0.68].map((q, i) => <Sock key={i} i={i} x={lx(q)} y={LY(q) + 6} a={f(i + 4)} s={1.35} />)}
          <g transform={`translate(${lx(0.77)} ${LY(0.77) + 60}) rotate(${f(8)}) scale(1)`}><ellipse rx={104} ry={24} fill="#f3cf7a" stroke={LINE} strokeWidth={5} /><path d="M-54 -6Q-52 -66 0 -66Q52 -66 54 -6Q0 12 -54 -6Z" fill="#f8dc94" stroke={LINE} strokeWidth={5} /><path d="M-55 -18Q0 2 55 -18L54 -4Q0 16 -54 -4Z" fill="#e4583f" /></g>
        </g>}
        {[0.34, 0.38, 0.5, 0.56, 0.62, 0.68, 0.77].map(peg)}
        <Flying t={t} x={x} y={y} s={1.22} dressed={on} lx={on ? 0 : 0.8} lid={on ? 0.62 : 0.5} top={[x + 260, -300]} flip chew={on ? 1 : 0.3} />
        {on && [...Array(9)].map((_, i) => { const d = t - hit; return <g key={i} transform={`translate(${900 + Math.cos(i * 0.7) * d * 900} ${480 + Math.sin(i * 0.7) * d * 700})`} opacity={cl(1 - d * 2)}><circle r={70 * cl(1 - d)} fill="#fff" /></g>; })}
      </Set>
      <Speed t={t} vx={-3000} vy={0} n={10} o={0.5} />
    </g>
  );
};
/* 6d  Past a very surprised eagle, which forgets to flap */
const S6d: React.FC<T> = ({t}) => {
  const a = wd(6, 'Past') - 0.15, v1 = wd(6, 'very') - 0.05, sur = wd(6, 'surprised'), eg = wd(6, 'eagle'), drop = eg + 0.12;
  const x = kf(t, [[a - 0.2, -200], [a + 0.55, 620], [eg + 1, 700]], eo), fall = t < drop ? 0 : (t - drop) ** 2 * 2900, wide = pr(t, sur, sur + 0.12), turn = t < v1 - 0.12 ? 1 : t < v1 + 0.22 ? 1 : t < sur - 0.05 ? -0.4 : 1;
  const sc0 = mix(1.12, 1.02, cl((t - a) / 2));
  return (
    <g>
      <Set id="roofs" v={v0(960, 330, 1.25 * sc0)} blur={0} />
      {[0, 1, 2, 3].map((i) => <Cloud key={i} x={((2500 - (t - a) * 520 + i * 660) % 2700) - 320} y={i % 2 ? 940 : 160 + i * 30} s={i % 2 ? 1.3 : 0.8} o={0.95} />)}
      <Flying t={t} x={1330} y={470 + sn(t, 1.3) * 22} s={1.3} dressed lx={t > sur ? -0.9 : 0} ly={0} top={[1560, -400]} chew={0.8} sway={18} />
      <Eagle t={t} x={x} y={500 + sn(t, 0.7) * 14 * (t < sur ? 1 : 0) + fall} s={1.35} flap={1 - wide} turn={turn} wide={wide} beak={wide} droop={pr(t, drop - 0.15, drop + 0.1)} a={t > drop ? (t - drop) * 40 : 0} />
      {t > drop && [0, 1, 2].map((i) => <path key={i} d="M0 -26Q16 0 0 26Q-16 0 0 -26Z" fill="#b07a45" stroke={LINE} strokeWidth={3.5} transform={`translate(${620 + i * 90 + sn(t, 0.8, i * 0.3) * 40} ${430 + i * 40 + (t - drop) * 130}) rotate(${sn(t, 0.8, i * 0.3) * 50})`} />)}
      <Speed t={t} vx={-2200} vy={0} n={9} o={0.5} />
    </g>
  );
};
/* 6e  When they come down, the goat is wearing four socks. */
const S6e: React.FC<T> = ({t}) => {
  const a = wd(6, 'When') - 0.2, dn = wd(6, 'down') + 0.05, g = wd(6, 'goat') - 0.1, four = wd(6, 'four') - 0.12, sk = wd(6, 'socks');
  const fall = pr(t, a, dn, (x) => x * x * (3 - 2 * x) * 0.6 + x * x * 0.4), y = mix(-560, 0, fall), K = (i: number) => bump(t, four + i * 0.17, four + i * 0.17 + 0.3);
  const v = knock(fly(t, [[a - 0.2, 965, 540, 1.01], [dn, 960, 545, 1.02], [g, 940, 590, 1.1], [four, 900, 795, 1.95], [sk + 0.25, 900, 795, 1.98], [sk + 0.6, 925, 590, 1.07], [LE(6) + 0.5, 925, 590, 1.09]]), t, dn, 16);
  const close = t > four + 0.02 && t < sk + 0.36; // only the goat is in the picture
  return (
    <Set id="meadow" v={v}>
      <Cloud x={640} y={150} s={0.8} o={0.95} />
      {!close && <Balloon t={t} x={1480} y={985 + y} s={0.7} dial={92} n={100} fire={0.3} pose={t > g ? 'farahhips' : 'farahflame'} mood={t > g ? 'sour' : 'shock'} was="shock" since={g} lx={-0.9} ly={0.2} a={sn(t, 2) * 2} sq={bump(t, dn, dn + 0.3) * 0.08} />}
      <Kid t={t} id={t > g ? 'jailaugh' : 'jaishock'} x={160} y={1010} gh={600} mood={t > g ? 'laugh' : 'shock'} lx={0.6} ly={t < dn ? -0.8 : 0} a={0} lean={t > g ? sn(t, 0.35) * 2 : 0} shade seed={0.3} />
      {!close && <Kid t={t} id="noorlaugh" x={322} y={985} gh={600} mood={t > g ? 'laugh' : 'happy2'} was="happy2" since={g} lx={0.7} ly={t < dn ? -0.8 : 0.2} lean={t > g ? sn(t, 0.4) * 1.5 : 0} shade />}
      <Goat t={t} x={890} y={1006 + y} s={1.02} shirt hat={1} socks={ALL} lx={t > four && t < sk + 0.2 ? -0.2 : 0} ly={t > four && t < sk + 0.2 ? 0.9 : 0} chew={t > dn ? 1 : 0.3} sq={bump(t, dn, dn + 0.25) * 0.16} legs={(i) => (t < dn ? 14 * Math.sin(t * 12 + i) : K(i) * (i < 2 ? 26 : -26))} one={t > sk + 0.3 ? 1 : 0} smile={pr(t, sk + 0.4, sk + 0.6) * 0.6} />
      {t < dn && <Rope a={[804, 830 + y]} b={[1390, 940 + y]} sag={60} />}
      <Dust t={t} a={dn} x={890} y={1006} r={60} w={220} c="#fffbe8" /><Dust t={t} a={dn} x={1480} y={985} r={60} w={220} c="#fffbe8" />
      {t > g - 0.05 && t < four && <Sparks t={t} n={10} x={680} y={640} w={480} h={360} r={24} c="#fff" />}
    </Set>
  );
};

/** the pretend rows as a loose pair of strips */
const Ghosts: React.FC<{x: number; y: number; dx?: number; a?: number; o?: number; jig?: (c: number, r: number) => number}> = ({x, y, dx = 0, o = 1, jig}) => <g>{[0, 1].map((r) => [1, 2, 3, 4, 5].map((c) => <Ghost key={r + '-' + c} x={x + (c - 0.5) * PW + dx} y={y + r * PH + (jig?.(c, r) || 0)} a={(jig?.(c, r) || 0) * 0.5} o={o} />))}</g>;
/* 7a  Two of Jai's rows are pretend. Take away ten. Ninety! */
const S7a: React.FC<T> = ({t}) => {
  const pre = wd(7, 'pretend'), ten = wd(7, 'ten') - 0.1, not = wd(7, 'not'), away = wd(7, 'away') - 0.05, nin = wd(7, 'Ninety') - 0.05;
  const v = fly(t, [[L(7) - 0.4, 960, 600, 1.1], [pre, 960, 740, 1.28], [ten + 1.4, 990, 730, 1.24], [away - 0.3, 1010, 555, 0.95], [LE(7), 1020, 555, 0.96]]);
  const tap = bump(t, wd(7, 'rows') - 0.1, wd(7, 'rows') + 0.12) + bump(t, pre, pre + 0.22), lean = 1.5 + tap * 2, X = 322, Y = 1450, [fx, fy] = at('noorpoint', X, Y, GH, 712, 512, lean), tip: P = [TX - 26, GY + 14 - tap * 14];
  const go = pr(t, away + 0.05, away + 0.6, ei);
  return (
    <Stage t={t} v={v} x0={330} x1={1620}>
      <Part x={TX} y={TY} cell={(r, c) => ({g: bump(t, nin + r * 0.03, nin + r * 0.03 + 0.6), h: shimmer(t, nin, r, c, 0.025)})}><Plate x={960} y={TY - 31}>18 × 5</Plate></Part>
      <Ghosts x={TX} y={GY} dx={go * 1300} jig={(c, r) => (t > pre && t < pre + 1.2 ? Math.sin((t - pre) * 24 + c + r) * 12 * Math.exp(-(t - pre) * 3) : 0) + (t > not ? Math.sin((t - not) * 20 + c) * 8 * Math.exp(-(t - not) * 4) : 0)} />
      <Kid t={t} id="noorpoint" x={X} y={Y} gh={GH} mood={t > nin ? 'happy' : t > pre ? 'sly' : 'happy2'} was={t > nin ? 'sly' : 'happy2'} since={t > nin ? nin : pre} lx={0.8} ly={0.4} lean={lean} />
      {/* her pointer */}
      <path d={`M${fx - 40} ${fy - 52}L${tip[0]} ${tip[1]}`} stroke={LINE} strokeWidth={15} strokeLinecap="round" /><path d={`M${fx - 40} ${fy - 52}L${tip[0]} ${tip[1]}`} stroke="#e8b36a" strokeWidth={8} strokeLinecap="round" /><circle cx={tip[0]} cy={tip[1]} r={12} fill="#e4583f" stroke={LINE} strokeWidth={4} />
      <Point t={t} a={ten} b={away + 0.35} x={TX + 510} y={GY + 24} dx={150} dy={-190} s={72}>10</Point>
      <Slate x={1568} y={330} w={520} h={190} k={popIn(t, wd(7, 'So') - 0.35)}><Sum t={t} bits={[['100', wd(7, 'So') - 0.1], ['− 10', wd(7, 'ten', 2) - 0.05], ['= 90', nin, '#ffe07a']]} /></Slate>
      <Goat t={t} x={1800} y={1135} s={1.05} shirt hat={1} socks={ALL} lx={t < away ? -0.9 : 0.3} ly={0.5} lid={t > away ? 0.95 : 0.5} jump={bump(t, away + 0.2, away + 0.5) * 30} />
    </Stage>
  );
};
/* 7b  The goat tries to eat a pretend packet. Very odd. */
const S7b: React.FC<T> = ({t}) => {
  const a = wd(7, 'The') - 0.15, tr = wd(7, 'tries'), eat = wd(7, 'eat') + 0.05, pk = wd(7, 'packet'), vo = wd(7, 'Very'), odd = wd(7, 'odd');
  const dn = bump(t, tr - 0.1, eat + 0.5), peep = pr(t, pk + 0.15, pk + 0.5) * (1 - pr(t, vo - 0.1, vo + 0.2)), gone = t > eat + 0.12;
  const v = fly(t, [[a - 0.3, 960, 560, 1.1], [eat, 960, 600, 1.22], [vo, 960, 560, 1.14], [odd + 0.6, 960, 500, 1.3]]);
  return (
    <g>
      <Set id="dairy" v={v0(960, 440, 1.25)} blur={1} />
      <Cam v={v}>
        <g transform={`translate(${960 + peep * 250} ${430 + dn * 250 + peep * 270}) rotate(${peep * 24 - dn * 4}) scale(1.72)`}>
          <path d={fluff(170, 100, 12, 0.13)} transform="translate(30 250)" fill="#4fb3c8" stroke={LINE} strokeWidth={6} />
          <GoatHead t={t} hat={1} open={bump(t, tr, eat + 0.14)} chew={gone && t < pk + 0.05 ? 1.7 : 0} lid={t > vo ? 0.85 : peep > 0.2 ? 0.9 : 0.55} lx={peep > 0.2 ? 0.3 : t > vo - 0.05 ? 0 : 0} ly={dn > 0.2 || peep > 0.2 ? 0.9 : 0} one={t > odd - 0.1 ? 1.3 : 0} ear={t > vo ? 14 : 0} />
        </g>
        <path d="M-300 800H2220V1500H-300Z" fill="url(#woodL)" stroke={LINE} strokeWidth={8} /><path d="M-300 822H2220" stroke="#fff4d6" strokeWidth={10} opacity={0.8} /><path d="M-300 930H2220" stroke="#c99c5e" strokeWidth={5} opacity={0.6} />
        {!gone && <Ghost x={960} y={mix(884, 730, pr(t, eat - 0.1, eat + 0.12, ei))} s={mix(1.9, 0.9, pr(t, eat - 0.02, eat + 0.12))} a={sn(t, 0.7) * 3} />}
        {/* it lifts the next one with its nose: nothing underneath either */}
        <Ghost x={1240} y={884 - peep * 74} s={1.9} a={-26 * peep} /><Ghost x={640} y={888} s={1.9} a={2} /><Ghost x={1500} y={950} s={1.9} a={-5} />
        <Hen t={t} x={330} y={902} s={1.7} peck={Math.max(0, sn(t, 0.7)) * (t < vo ? 1 : 0)} wide={t > vo ? 1 : 0} />
        {t > odd && [0, 1, 2].map((i) => <circle key={i} cx={960 + (i - 1) * 60} cy={106 - Math.abs(sn(t, 1, i * 0.15)) * 10} r={0} />)}
      </Cam>
    </g>
  );
};

/* 8a  But what was wrong with fifty-eight? It comes back up. */
const S8a: React.FC<T> = ({t}) => {
  const a = L(8), h = a + 0.05, k = hic(t, h), w = wd(8, 'wrong');
  const v = fly(t, [[a - 0.4, 960, 560, 1.05], [w, 960, 520, 1.12], [wd(8, 'Noor'), 960, 500, 1.2]]);
  return (
    <g>
      <Set id="dairy" v={v0(960, 455, 1.2)} blur={0.8} />
      <Cam v={v}>
        <Kid t={t} id="jaishock" x={490} y={1430} gh={1340} mood={t > w - 0.2 ? 'worry' : 'shock'} was="shock" since={w - 0.2} lx={0.8} ly={-0.1} lean={sn(t, 1.4) * 1.5} />
        <Goat t={t} x={1500} y={1130} s={1.5} {...k} chew={t > h + 0.7 ? 1 : 0} shirt hat={1} socks={ALL} lx={-0.6} ly={-0.7} />
        <Bubble t={t} a={h + 0.05} b={wd(8, 'Noor') - 0.35} x={1250} y={760} dx={-250} dy={-370} q="58" s={150} />
      </Cam>
    </g>
  );
};
/* rows 11 to 18 after they slide down: how far, and where the camera is */
const GAP = 110, Y2 = TY + 10 * PH;
const slide8 = (t: number) => pr(t, wd(8, 'slides') + 0.2, wd(8, 'apart') + 0.35, back) * (1 - pr(t, wd(9, 'and'), wd(9, 'forty', 2) + 0.2, ei));
const cam8 = (t: number) => knock(fly(t, [[wd(8, 'Noor') - 0.4, 960, 560, 1.05], [wd(8, 'slides'), 960, 590, 0.98], [wd(8, 'after'), 960, 600, 0.9], [wd(8, 'fifty') + 0.5, 960, 595, 0.9], [wd(8, 'But', 2) + 0.4, 940, 632, 1.06], [LE(8), 940, 636, 1.08], [wd(9, 'forty') + 0.4, 940, 630, 1.06], [wd(9, 'Fifty') + 0.3, 1010, 570, 0.93], [wd(9, 'ninety') + 0.3, 1010, 560, 0.96], [wd(9, 'thirty-two') - 0.2, 1000, 580, 1], [LE(9), 1000, 580, 1.02]]), t, wd(9, 'forty', 2) + 0.2, 10);
/* 8b, 9a  The tray comes apart after ten rows; and not eight packets, but eight rows of five. */
const S8b: React.FC<T> = ({t}) => {
  const sl = wd(8, 'slides') + 0.2, ten = wd(8, 'ten') - 0.1, tf = wd(8, 'Ten', 2) - 0.1, fif = wd(8, 'fifty') - 0.08, but = wd(8, 'But', 2), not = wd(8, 'not'), it = wd(8, 'eight', 2) - 0.1, five = wd(8, 'five');
  const ef = wd(9, 'Eight') - 0.1, forty = wd(9, 'forty') - 0.08, click = wd(9, 'forty', 2) + 0.2, nin = wd(9, 'ninety') - 0.05, lost = wd(9, 'lost'), tt = wd(9, 'thirty-two') - 0.12;
  const g = slide8(t) * GAP, y1 = TY - g * 0.12, y2 = Y2 + g * 0.88, open = cl(g / 40), v = cam8(t);
  const top = (r: number, c: number): Cell => ({g: Math.max(bump(t, tf + r * 0.05, tf + r * 0.05 + 0.6), bump(t, nin + r * 0.02, nin + r * 0.02 + 0.5)), h: bump(t, tf + r * 0.05, tf + r * 0.05 + 0.3) * 8 + shimmer(t, nin, r, c, 0.02), d: 0.6 * pr(t, but, but + 0.4) * (1 - pr(t, wd(9, 'Fifty') - 0.3, wd(9, 'Fifty')))});
  const low = (r: number, c: number): Cell => {
    const q = r - 11, lit = it + q * 0.09, one = c === 1 ? pr(t, but + 0.35 + q * 0.04, but + 0.5 + q * 0.04) * (1 - pr(t, it - 0.1, it)) : 0, full = pr(t, lit, lit + 0.12) * (1 - pr(t, wd(9, 'Fifty') - 0.2, wd(9, 'Fifty') + 0.1));
    const gone = c > 1 ? cl((t - tt + 0.05 - q * 0.02) * 6) : 0;
    return {g: Math.max(one, full, gone, bump(t, nin + r * 0.02, nin + r * 0.02 + 0.5) * (t < lost ? 1 : 0)), h: (c === 1 ? bump(t, but + 0.35 + q * 0.04, but + 0.65 + q * 0.04) * 10 : 0) + bump(t, lit + c * 0.02, lit + 0.3 + c * 0.02) * 10 + bump(t, ef + (q + c) * 0.03, ef + (q + c) * 0.03 + 0.3) * 8 + (c > 1 ? Math.abs(sn(t, 0.7, (q + c) * 0.08)) * 9 * cl((t - tt) * 3) : 0), d: c > 1 ? 0.75 * pr(t, but + 0.2, but + 0.5) * (1 - pr(t, lit, lit + 0.12)) : 0};
  };
  const push = bump(t, sl - 0.2, wd(8, 'apart') + 0.5), NX = 322, no = bump(t, not - 0.1, not + 0.7) * Math.sin((t - not) * 17) * 3;
  return (
    <Stage t={t} v={v} x0={330} x1={1700}>
      <Kid t={t} id="noorpoint" x={NX} y={1268} gh={GH} mood={t > nin ? 'happy' : t > it ? 'happy' : 'happy2'} was="happy2" since={it} lx={0.9} ly={0.2} lean={push * 5 + no + 1} dip={push * 0.02} />
      {/* until the parts have really come apart they are one tray */}
      <Part x={TX} y={y1} r1={10} bot={mix(0, 16, open)} cell={top}><Plate x={960} y={y1 - 31}>18 × 5</Plate></Part>
      <Part x={TX} y={y2} r0={11} top={mix(0, 16, open)} cell={low} />
      {t > sl && t < sl + 1.4 && <Dust t={t} a={wd(8, 'apart') + 0.2} x={960} y={Y2 + 40} r={34} w={290} d={0.6} />}
      <Point t={t} a={ten} b={but + 0.1} x={TX + 516} y={y1 + 60} dx={200} dy={-60} s={62}>10 rows</Point>
      <Flag t={t} a={fif} b={lost - 0.1} x={TX + 420} y={mid(TX, y1, 9, 5)[1]} q="50" s={72} h={50} />
      <Point t={t} a={it + 0.15} b={wd(9, 'Fifty') - 0.15} x={TX + 516} y={y2 + 200} dx={216} dy={-150} s={56}>8 rows of 5</Point>
      <Flag t={t} a={forty} b={lost - 0.1} x={TX + 50} y={mid(TX, y2, 16, 1, 11)[1]} q="40" s={72} h={60} c="#3a7fc4" flip />
      <Slate x={1600} y={262} w={560} h={190} k={popIn(t, wd(9, 'Fifty') - 0.25)}><Sum t={t} room={500} bits={[['50', wd(9, 'Fifty') - 0.05], ['+ 40', wd(9, 'forty', 2) - 0.05], ['= 90', nin, '#ffe07a']]} /></Slate>
      <Point t={t} a={tt} x={TX + 460} y={mid(TX, y2, 14, 5, 11)[1]} dx={230} dy={-60} s={84}>32</Point>
      <Goat t={t} x={1935} y={1150} s={1.05} shirt hat={1} socks={ALL} lx={-0.9} ly={0} ha={no * 3} lid={t > tt ? 0.95 : 0.5} chew={1} />
      <Dust t={t} a={click} x={960} y={Y2} r={36} w={300} d={0.6} />
    </Stage>
  );
};
/* 9b  The goat looks at him with respect: the prize for the biggest mistake is a sock. */
const S9b: React.FC<T> = ({t}) => {
  const a = wd(9, 'The') - 0.15, lk = wd(9, 'looks'), him = wd(9, 'him') - 0.1, re = wd(9, 'respect');
  const dn = bump(t, lk - 0.25, him + 0.25), off = t > lk + 0.12, give = pr(t, him, re - 0.05, eo), G: P = [1270, 1030], s = 1.2, hx = -34 * dn - give * 66, hy = dn * 150 - give * 10, m: P = [G[0] + (-86 + hx) * s, G[1] + (-250 + hy + 78) * s];
  const v = fly(t, [[a - 0.2, 960, 620, 1.12], [him, 930, 640, 1.2], [LE(9) + 0.6, 880, 600, 1.42]]);
  return (
    <Set id="meadow" v={v} blur={0.3}>
      <Glow x={1100} y={640} r={460} c="#fff6cf" o={0.7 * give} />{give > 0.6 && <Rays x={m[0]} y={m[1] + 30} n={14} r={900} c="#fff3b8" o={0.35} a={t * 10} />}
      <Kid t={t} id="jaishock" x={640} y={1050} gh={840} mood={t > re - 0.15 ? 'happy' : 'worry'} was="worry" since={re - 0.15} lx={0.8} ly={t > him ? 0.1 : 0.4} lean={kf(t, [[a, 0], [re - 0.2, 0], [re + 0.1, 3]])} shade seed={0.3} />
      <Goat t={t} x={G[0]} y={G[1]} s={s} shirt hat={1} socks={off ? LEFT : ALL} hx={hx} hy={hy} ha={dn * -12} chew={0} lx={-0.9} ly={t > him ? -0.2 : 0.8} lid={0.62} smile={give * 0.8} legs={(i) => (i === 0 ? dn * 24 : 0)} />
      {off && <g><Sock i={0} x={m[0] - 6} y={m[1] + 2} a={sn(t, 0.8) * 10} s={1.25} /><path d={`M${m[0] - 28} ${m[1] - 2}q26 12 48 0`} stroke={LINE} strokeWidth={6} fill="none" strokeLinecap="round" /></g>}
      {t > re - 0.1 && <Sparks t={t} n={7} x={m[0] - 110} y={m[1] - 60} w={220} h={200} r={24} c="#fff" />}
      <Hen t={t} x={1610} y={1020} s={1} flip wide={0.6} flap={t > re ? Math.max(0, sn(t, 0.3)) : 0} />
    </Set>
  );
};

/* 10a  But Tenzin has another way. */
const S10a: React.FC<T> = ({t}) => {
  const a = L(10), way = wd(10, 'way') - 0.1, v = fly(t, [[a - 0.4, 960, 530, 1.02], [a + 0.6, 960, 500, 1.1], [way + 0.9, 960, 480, 1.2]]), nod = bump(t, way, way + 0.35);
  const X = 960, Y = 1500, gh = 1420, dip = nod * 0.02, [hx, hy] = at('tenzinarms', X, Y, gh, 205, 18, 0, dip);
  return (
    <g>
      <Set id="dairy" v={v0(960, 440, 1.3)} blur={0.7} />
      <Cam v={v}>
        <Glow x={960} y={520} r={620} c="#fff6d8" o={0.6} />
        <Goat t={t} x={1590} y={1200} s={1.35} shirt hat={1} socks={LEFT} lx={-0.8} ly={-0.4} />
        <Kid t={t} id="noorlaugh" x={330} y={1470} gh={1290} mood="happy2" lx={0.9} ly={0} />
        <Kid t={t} id="tenzinarms" x={X} y={Y} gh={gh} mood={t > way ? 'sly' : 'calm'} was="calm" since={way} lx={0} ly={0} dip={dip} />
        <Hen t={t} x={hx + 6} y={hy + 26} s={1.25} jump={nod * 26} flap={nod} wide={0} />
      </Cam>
      <Motes t={t} n={14} c="#fff3bf" o={0.5} r={3} />
    </g>
  );
};
/* 10b  He cuts the tray in half and slides the halves side by side. Nine tens. Ninety again! */
const FX = 340, FYT = 250; // where the two halves end up
const S10b: React.FC<T> = ({t}) => {
  const line = wd(10, 'cuts') - 0.05, cut = wd(10, 'half') + 0.02, mv = wd(10, 'and') + 0.05, side = wd(10, 'side') - 0.15, click = wd(10, 'side', 2) + 0.1, hr = wd(10, 'Half', 2), rows = wd(10, 'rows') + 0.1, dbl = wd(10, 'double') - 0.05, nt = wd(10, 'Nine') - 0.05, nin = wd(10, 'Ninety') - 0.05;
  const apart = pr(t, cut, cut + 0.18, back) * 34, u = pr(t, mv, side, eio), w = pr(t, side, click, eio);
  const GHT = 1250, TXX = 1756, TYY = 1150, lean = t < click + 0.5 ? mix(7.6, 0, w) : 0, palm = at('tenzinslide', TXX, TYY, GHT, 62, 465, lean);
  // the lower half swings out to the right, and he pushes it home with both palms
  const ax = mix(TX, FX, u), ay = mix(TY - apart * 0.4, FYT, u), bx = mix(TX, palm[0] - 18 - 5 * PW + 4, u), by = mix(TY + 9 * PH + apart * 0.6, FYT, pr(t, mv + 0.15, side, eio)) + bump(t, mv, side) * 60, cap = t < cut ? 0 : mix(14, 62, u);
  const v = knock(knock(fly(t, [[line - 0.4, 1040, 545, 0.93], [cut, 1040, 550, 0.97], [mv + 0.3, 1000, 540, 0.9], [click, 990, 540, 0.9], [hr + 0.4, 960, 520, 0.96], [nt, 960, 480, 0.98], [LE(10) + 0.6, 950, 470, 1]]), t, cut, 14), t, click, 14);
  const cell = (r: number, c: number): Cell => ({g: Math.max(bump(t, nin + (r % 9) * 0.03, nin + (r % 9) * 0.03 + 0.7), t > dbl && r <= 9 === false ? bump(t, dbl, dbl + 0.7) : 0, bump(t, rows + (r > 9 ? r - 9 : r) * 0.04, rows + (r > 9 ? r - 9 : r) * 0.04 + 0.35)), h: shimmer(t, nin, r % 9, c + (r > 9 ? 5 : 0), 0.025)});
  const arms = t > nt - 0.5, one = t >= click, small = popIn(t, nt);
  const wag = Math.sin(t * 40) * 3;
  return (
    <Stage t={t} v={v} x0={230} x1={1660}>
      {t < click && <Part x={bx} y={by} r0={10} top={cap} bot={18} cell={cell} />}
      {t < click && <Part x={ax} y={ay} r1={9} bot={t < cut ? 0 : mix(12, 18, u)} cell={cell}>{t < cut + 0.2 && <Plate x={ax + 250} y={ay - 31}>18 × 5</Plate>}</Part>}
      {one && <g><Part x={FX} y={FYT} r1={9} cell={cell} /><Part x={FX + 500} y={FYT} r0={10} cell={cell} /><rect x={FX + 484} y={FYT - 58} width={32} height={54} fill="#c07d3f" /><path d={`M${FX + 480} ${FYT - 53}h40`} stroke="#f0bd7c" strokeWidth={5} opacity={0.8} /><Plate x={FX + 500} y={FYT - 31} s={54} k={small}>9 × 10</Plate></g>}
      {t > line && t < cut + 0.05 && <path d={`M${TX - 40} ${TY + 9 * PH}H${mix(TX - 40, TX + 540, pr(t, line, cut - 0.15, eio))}`} stroke="#e4583f" strokeWidth={8} strokeDasharray="20 13" strokeLinecap="round" />}
      {t > cut - 0.06 && t < cut + 0.2 && <path d={`M${TX - 90} ${TY + 9 * PH + 6}L${TX + 590} ${TY + 9 * PH - 6}`} stroke="#fff" strokeWidth={26 * (1 - (t - cut + 0.06) / 0.26)} strokeLinecap="round" />}
      <Dust t={t} a={click} x={FX + 500} y={FYT + 200} r={50} w={90} d={0.6} />
      <Kid t={t} id={arms ? 'tenzinarms' : 'tenzinslide'} x={arms ? 1700 : TXX} y={TYY + (arms ? 60 : 0)} gh={GHT} mood={arms ? 'happy' : t > click ? 'happy' : 'happy2'} was="happy2" since={arms ? nin : click} lx={-0.8} ly={arms ? 0 : 0.1} lean={lean + (t < side && t > mv ? 0 : 0)} />
      {/* half the rows, double the packets in each row */}
      <Point t={t} a={rows} x={FX - 18} y={FYT + 206} dx={-60} dy={330} s={66}>9 rows</Point>
      <Point t={t} a={wd(10, 'packets') - 0.05} x={FX + 750} y={FYT + 414 + 10} dx={-230} dy={150} s={66}>10 in a row</Point>
      <Flag t={t} a={nin} x={FX + 830} y={mid(FX, FYT, 1, 1)[1] + 4} q="90" s={100} h={86} />
      {t > hr && <g transform={`translate(${1330} ${mix(1250, 915, popIn(t, hr, 0.4))})`}><g transform={`rotate(${t > nin ? wag * 0.6 : 0})`}><GoatHead t={t} hat={1} lx={t > nin ? 0 : -0.8} ly={t > nin ? 0 : -0.8} lid={t > nin ? 0.9 : 0.55} smile={t > nin ? 0.8 : 0} /></g><Hooves x={0} y={210} s={0.9} /></g>}
    </Stage>
  );
};

/* the children behind the long table: used for the three ways and for the last tray */
const Row: React.FC<T & {cloth: string; v: View; top?: number; kids: any; children: any}> = ({t, v, cloth, top = 432, kids, children}) => (
  <g>
    <Set id="dairy" v={v0(960 + (v.cx - 960) * 0.3, 420, 1.3)} blur={0.75}><Glow x={960} y={360} r={760} c="#fff6d8" o={0.5} /></Set>
    <Cam v={v}>
      {kids}
      <rect x={-260} y={top + 8} width={2440} height={900} fill="#46617a" opacity={0.18} />
      <rect x={-260} y={top} width={2440} height={900} rx={16} fill="url(#woodL)" stroke={LINE} strokeWidth={7} />
      <rect x={-260} y={top + 36} width={2440} height={900} fill={`url(#${cloth})`} stroke={LINE} strokeWidth={4} /><path d={`M-250 ${top + 50}H2170`} stroke="#fff" strokeWidth={15} /><path d={`M-250 ${top + 50}H2170`} stroke="#e4583f" strokeWidth={5} strokeDasharray="16 12" /><path d={`M-250 ${top + 14}H2170`} stroke="#fff4d6" strokeWidth={9} opacity={0.85} />
      {children}
    </Cam>
    <Motes t={t} n={14} c="#fff3bf" o={0.5} r={3} />
  </g>
);
const Mini: React.FC<{x: number; y: number; s: number; children: any}> = ({x, y, s, children}) => <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>;
/* 11a  Three ways, one answer. Split it, move it, or add some and take it away. */
const S11a: React.FC<T> = ({t}) => {
  const a = wd(11, 'Three') - 0.1, ans = wd(11, 'answer') - 0.05, same = wd(11, 'same') - 0.1, sp = wd(11, 'Split') - 0.05, mv = wd(11, 'move') - 0.1, add = wd(11, 'add') - 0.1, tk = wd(11, 'take') - 0.05, fold = wd(11, 'Just') - 0.55;
  const v = fly(t, [[a - 0.4, 960, 560, 1.12], [a + 0.6, 960, 545, 1.02], [sp, 940, 548, 1.03], [mv, 960, 550, 1.04], [add, 980, 552, 1.05], [tk + 0.4, 980, 550, 1.04], [fold + 0.3, 960, 560, 1.03]], 0.6);
  const S = 0.56, F = pr(t, fold, fold + 0.55, eio), drop = (i: number) => mix(-700, 0, t < a + i * 0.13 ? 0 : pr(t, a + i * 0.13, a + i * 0.13 + 0.4, back)), hop = (r: number, c: number) => ({h: shimmer(t, same, r, c, 0.02), g: bump(t, ans + r * 0.015, ans + r * 0.015 + 0.6)}), g = pr(t, sp, sp + 0.35, back) * 70 * (1 - F), m1 = pr(t, mv, mv + 0.5, eio) * (1 - F), gh = popIn(t, add) * (1 - pr(t, tk + 0.1, tk + 0.45, ei));
  const x = [mix(330, 960, F), 960, mix(1590, 960, F)], y = 512;
  const lean = (q: number) => 3 * bump(t, q - 0.1, q + 0.6);
  return (
    <Row t={t} v={v} cloth="gMint" kids={<g>
      <Kid t={t} id="noorlaugh" x={330} y={1010} gh={1000} mood={t > sp ? 'happy' : 'happy2'} was="happy2" since={sp} ly={0.5} lx={0.1} lean={lean(sp)} dip={0.03 * bump(t, sp, sp + 0.4)} />
      <Kid t={t} id="tenzinarms" x={960} y={1010} gh={1000} mood={t > mv ? 'happy' : 'happy2'} was="happy2" since={mv} ly={0.5} lean={-lean(mv)} dip={0.03 * bump(t, mv, mv + 0.4)} seed={0.8} />
      <Kid t={t} id="jaishock" x={1590} y={1010} gh={1000} mood={t > add ? 'happy' : 'happy2'} was="happy2" since={add} ly={0.5} lx={-0.2} lean={lean(add) - lean(tk)} dip={0.03 * bump(t, add, add + 0.4)} seed={0.3} />
    </g>}>
      <g transform={`translate(0 ${drop(0)})`}><Mini x={x[0]} y={y} s={S}><Part k="split" x={-250} y={0} r1={10} bot={cl(g / 20) * 16} cell={hop} /><Part k="split" x={-250} y={10 * PH + g} r0={11} top={cl(g / 20) * 16} cell={hop} /></Mini></g>
      <g transform={`translate(0 ${drop(2)})`}><Mini x={x[2]} y={y} s={S}><Part k="add" x={-250} y={0} cell={hop} />{gh > 0 && <g transform={`translate(${pr(t, tk + 0.1, tk + 0.45, ei) * 700} 0)`}><Ghosts x={-250} y={18 * PH + 46} o={cl(gh * 1.5)} /></g>}</Mini></g>
      <g transform={`translate(0 ${drop(1)})`}><Mini x={x[1]} y={y} s={S}><Part k="move" x={mix(-250, 2, m1)} y={mix(9 * PH, 0, m1)} r0={10} top={m1 * 62} cell={hop} /><Part k="move" x={mix(-250, -500, m1)} y={0} r1={9} bot={m1 * 18} cell={hop} /></Mini></g>
      {[0, 1, 2].map((i) => <Flag key={i} t={t} a={ans + i * 0.07} b={sp - 0.1} x={x[i] + 60} y={y + 130} q="90" s={74} h={40} c={['#e4583f', '#3a7fc4', '#37a862'][i]} />)}
      <g transform={`translate(${kf(t, [[sp, 640], [mv + 0.3, 640], [add, 1290]])} ${mix(1250, 1000, popIn(t, same, 0.4))}) scale(0.8)`}><GoatHead t={t} hat={1} lx={t < mv ? -0.9 : t < add ? (sn(t, 1) > 0 ? 0.8 : -0.8) : 0.9} ly={-0.5} lid={0.6} tongue={gh > 0.5 ? 0.9 : 0} /></g>
    </Row>
  );
};
/* 11b  Just count every real packet once. */
const S11b: React.FC<T> = ({t}) => {
  const a = wd(11, 'Just') - 0.05, b = wd(11, 'once') - 0.05, n = Math.floor(90 * cl((t - a) / (b - a))), v = fly(t, [[a - 0.2, 960, 540, 0.9], [b, 960, 540, 0.98], [b + 1, 960, 540, 1]], 0.5);
  const cur = Math.max(1, n), r0 = Math.ceil(cur / 5), c0 = cur - (r0 - 1) * 5, [px, py] = mid(TX, TY, r0, c0), done = t > b, w = done ? sn(t, 0.5) : 0;
  return (
    <Stage t={t} v={v} x0={330} x1={1620}>
      <Kid t={t} id="tenzinarms" x={88} y={1380} gh={GH} mood="happy2" lx={0.8} ly={0.1} seed={0.8} />
      <Kid t={t} id="noorpoint" x={322} y={1400} gh={GH} mood={done ? 'happy' : 'happy2'} was="happy2" since={b} lx={0.8} ly={kf(t, [[a, -0.6], [b, 0.6]], lin)} />
      <Part x={TX} y={TY} cell={(r, c) => { const i = (r - 1) * 5 + c, q = a + (i / 90) * (b - a); return {g: t > q ? Math.max(0.35, 1 - (t - q) * 3) : 0, h: bump(t, q - 0.03, q + 0.22) * 18}; }}><Plate x={960} y={TY - 31}>18 × 5</Plate></Part>
      {!done && t > a && <Spark x={px} y={py - 16} r={64} c="#ffffff" />}
      <Slate x={1420} y={300} w={300} h={210}><Txt x={0} y={52} s={150} c={done ? '#ffe07a' : '#fffdf2'}>{n}</Txt></Slate>
      <g transform={`rotate(${w * 9} 1520 1000)`}><Goat t={t} x={1560} y={1100} s={1.2} shirt hat={1} socks={LEFT} chew={0} lx={done ? sn(t, 0.42) : (px - 960) / 230} ly={done ? sn(t, 0.42, 0.25) : (py - 560) / 440} lid={0.95} /></g>
      {done && [0, 1, 2, 3].map((i) => <Spark key={i} x={1450 + Math.cos(t * 5 + i * 1.57) * 130} y={690 + Math.sin(t * 5 + i * 1.57) * 34} r={22} c="#ffd23a" />)}
      <Kid t={t} id="jaisure" x={1790} y={1420} gh={GH} mood="happy2" lx={-0.8} seed={0.3} />
    </Stage>
  );
};

/* 12a  So Farah sets the flame for ninety. */
const S12a: React.FC<T> = ({t}) => <Burner t={t} a={wd(12, 'So') - 0.1} b={wd(12, 'Everybody')} from={100} to={90} hit={wd(12, 'ninety') + 0.05} f0={0.5} f1={0.85} x={930} z={1.46} mood="calm" after="happy2" socks calm />;
/* 12b  Everybody waits. Nobody breathes. It cannot look. */
const S12b: React.FC<T> = ({t}) => {
  const a = wd(12, 'Everybody') - 0.2, w = wd(12, 'waits'), up = wd(12, 'And') - 0.1, dn = pr(t, w - 0.2, w + 0.65, eio), rise = pr(t, up, up + 2.2, (x) => x * x), hap = up + 0.55;
  const v = fly(t, [[a - 0.2, 960, 560, 1.16], [up, 900, 600, 1.24], [up + 1.6, 960, 540, 1.06]], 0.4);
  const G: P = [470, 1050], s = 1.2, B: P = [G[0] - 86 * s - 10, 1075];
  return (
    <Set id="meadow" v={v}>
      <Balloon t={t} x={1510 - rise * 60} y={965 - rise * 660} s={0.64} dial={92} n={90} fire={0.8} pose="farahflame" mood={t > hap ? 'happy' : 'calm'} was="calm" since={hap} ly={-0.8} a={rise * -2} />
      <Kid t={t} id="jaishock" x={1190} y={1075} gh={680} mood={t > hap ? 'happy' : 'worry'} was="worry" since={hap} lx={0.8} ly={-0.2 - rise} seed={0.31} shade />
      <Kid t={t} id="noorlaugh" x={945} y={1070} gh={680} mood={t > hap ? 'happy' : 'worry'} was="worry" since={hap} lx={0.8} ly={-0.2 - rise} seed={0.72} shade />
      <Kid t={t} id="tenzinarms" x={730} y={1060} gh={680} mood={t > hap ? 'happy' : 'worry'} was="worry" since={hap} lx={0.8} ly={-0.2 - rise} seed={0.15} shade />
      <ellipse cx={B[0]} cy={1080} rx={120} ry={16} fill="#2f5a4a" opacity={0.3} />
      <g transform="translate(0 0)"><Bucket x={B[0]} y={B[1]} s={1.25} /></g>
      <Goat t={t} x={G[0]} y={G[1]} s={s} shirt hat={dn > 0.55 ? 0 : 1} socks={LEFT} chew={0} lid={mix(1, 0.2, dn)} lx={0.8} ly={0.3} hy={dn * 128} hx={dn * -8} ha={0} />
      <Bucket x={B[0]} y={B[1]} s={1.25} front />
      {dn > 0.5 && <g transform={`translate(${B[0] + 8} ${mix(690, 905, pr(t, w + 0.25, w + 0.5, ei))}) rotate(${-14 + ring(t, w + 0.5, 18, 5) * 8})`}><ellipse rx={146} ry={31} fill="#f3cf7a" stroke={LINE} strokeWidth={6} /><path d="M-77 -7Q-74 -91 0 -94Q74 -91 77 -7Q0 17 -77 -7Z" fill="#f8dc94" stroke={LINE} strokeWidth={6} /><path d="M-78 -22Q0 5 78 -22L77 -2Q0 22 -77 -2Z" fill="#e4583f" stroke={LINE} strokeWidth={3.6} /></g>}
    </Set>
  );
};
/* 12c  And up she goes, as smooth as butter: the quiet moment over the lake. */
const S12c: React.FC<T> = ({t}) => {
  const a = wd(12, 'she') - 0.2, b = LE(12) + 0.4, u = (t - a) / (b - a), v = fly(t, [[a - 0.3, 900, 600, 1.16], [b, 980, 520, 1.03]], 1);
  return (
    <g>
      <Set id="lake" v={v}>
        <Glow x={1560} y={520} r={520} c="#fff2c0" o={0.6} />
        <Shimmer t={t} y0={890} y1={1060} x0={420} x1={1500} n={46} c="#ffffff" o={0.55} />
        <Cloud x={380 + u * 40} y={260} s={1} o={0.9} /><Cloud x={1540 + u * 30} y={190} s={0.8} o={0.9} />
        <Far t={t} x={1610} y={520 - u * 24} s={0.17} cs={['#8a5bd0', '#fff4dc', '#f58ab0', '#fff4dc', '#8a5bd0']} /><Far t={t} x={330} y={620 - u * 24} s={0.15} cs={['#3fa9c4', '#fff4dc', '#7cc46a', '#fff4dc', '#3fa9c4']} />
        <Balloon t={t} x={860 + u * 130} y={960 - u * 90} s={0.66} dial={92} n={90} fire={0.6} pose="farahwave" mood="happy" lx={0.2} a={sn(t, 5) * 1.6} />
        {[0, 1, 2].map((i) => <path key={i} d={`M-26 ${-8 + sn(t, 0.7, i * 0.3) * 9}Q-12 -12 0 0Q12 -12 26 ${-8 + sn(t, 0.7, i * 0.3) * 9}`} fill="none" stroke="#4b5f7a" strokeWidth={5} strokeLinecap="round" transform={`translate(${1290 + i * 76 + u * 70} ${360 + (i % 2) * 46})`} />)}
      </Set>
      <Motes t={t} n={24} c="#fffbe0" o={0.7} r={4} />
    </g>
  );
};

/* 13, 14  Your turn: four rows, nineteen in each. Nineteen is nearly twenty. */
const QS = 0.78, QX = -1000 * QS + 960, QY = 640;
const S13: React.FC<T> = ({t}) => {
  const a = L(13), four = wd(13, 'four') - 0.1, nt = wd(13, 'nineteen') - 0.1, each = wd(13, 'each') - 0.1, can = wd(13, 'Can') - 0.1, tick = LE(13) + 0.1;
  const near = wd(14, 'nearly') - 0.1, tw = wd(14, 'twenty') - 0.12, ft = wd(14, 'Four') - 0.05, eighty = wd(14, 'eighty') - 0.05, one = wd(14, 'Take') - 0.05, s76 = wd(14, 'Seventy-six') - 0.05;
  const v = knock(fly(t, [[a - 0.4, 960, 560, 1.16], [a + 0.7, 960, 545, 1.03], [four, 960, 600, 1.08], [each + 0.6, 960, 600, 1.08], [can, 960, 545, 1.02], [L(14) - 0.2, 960, 560, 1.07], [near + 0.3, 1010, 580, 1.08], [eighty, 960, 570, 1.04], [LE(14) + 0.5, 960, 560, 1.03]], 0.6), t, s76, 8);
  const n19 = Math.min(19, Math.floor(19.99 * cl((t - nt) / 0.75))), cell = (r: number, c: number): Cell => {
    const rowOn = bump(t, four + r * 0.1, four + r * 0.1 + 0.55), run = r === 1 ? (t > nt && c <= n19 ? 1 - pr(t, each + 0.5, each + 0.9) : 0) : bump(t, each + r * 0.08, each + r * 0.08 + 0.7), e = ft + (r - 1) * 0.12;
    return {g: Math.max(rowOn, run, bump(t, e, e + 0.6), bump(t, s76 + c * 0.02, s76 + c * 0.02 + 0.6)), h: bump(t, four + r * 0.1, four + r * 0.1 + 0.3) * 8 + (r === 1 ? bump(t, nt + c * 0.039, nt + c * 0.039 + 0.2) * 9 : 0) + shimmer(t, s76, r * 2, c, 0.02) * 1.4};
  };
  const beat = t > tick - 0.1 && t < L(14) - 0.1, sw = beat ? Math.sin(((t - tick) / 0.5) * Math.PI) : 0, win = t > s76, drop = t < a - 0.05 ? 0 : pr(t, a - 0.05, a + 0.4, back);
  const ask = t > can && t < L(14) - 0.1;
  return (
    <Row t={t} v={v} cloth="gRose" kids={<g>
      <Kid t={t} id="noorlaugh" x={420} y={985} gh={990} mood={win ? 'laugh' : ask ? 'sly' : 'happy2'} was="happy2" since={win ? s76 : can} lx={ask ? 0 : 0.3} ly={ask ? 0 : 0.7} lean={ask ? sw * 1.5 : 0} dip={win ? 0.03 * Math.abs(sn(t, 0.6)) : 0} />
      <Kid t={t} id="tenzinarms" x={960} y={985} gh={990} mood={win ? 'happy' : 'happy2'} was="happy2" since={s76} lx={0} ly={ask ? 0 : 0.7} lean={ask ? sw * 1.5 : 0} seed={0.8} />
      <Kid t={t} id={win ? 'jaishock' : 'jaisure'} x={1500} y={985} gh={990} mood={win ? 'happy' : t > near ? 'happy' : ask ? 'sly' : 'happy2'} was="happy2" since={win ? s76 : near} lx={ask ? 0 : -0.3} ly={ask ? 0 : 0.7} lean={ask ? sw * 1.5 : 3 * bump(t, near, near + 0.4)} dip={win ? 0.03 * Math.abs(sn(t, 0.6, 0.3)) : 0} seed={0.3} />
    </g>}>
      <g transform={`translate(${QX} ${QY + (1 - drop) * 700}) scale(${QS})`}>
        <Part k="four" x={0} y={0} r1={4} cols={19} top={66} cell={cell}><Plate x={950} y={-33} s={62} k={popIn(t, wd(13, 'nineteen'))}>4 × 19</Plate></Part>
        {[1, 2, 3, 4].map((r) => { const b = near + (r - 1) * 0.09, q = one + 0.12 + (r - 1) * 0.24, k = popIn(t, b), out = pr(t, q, q + 0.2, ei); return t < b || out >= 1 ? null : <Ghost key={r} x={1972 + (1 - k) * 160} y={(r - 0.5) * PH - out * 90} o={1 - out} s={k * (1 + out * 0.5) * (1 + 0.1 * bump(t, ft + (r - 1) * 0.12, ft + (r - 1) * 0.12 + 0.3))} />; })}
      </g>
      <Point t={t} a={wd(13, 'nineteen') + 0.5} b={can + 0.1} x={QX + 1850 * QS} y={QY + 10} dx={-190} dy={-120} s={62}>19 in a row</Point>
      <Point t={t} a={tw} b={one} x={QX + 1972 * QS} y={QY + 12} dx={-200} dy={-120} s={62}>20 in a row</Point>
      <Slate x={760} y={940} w={620} h={150} k={popIn(t, eighty - 0.25)}><Sum t={t} s={100} room={560} bits={[['80', eighty], ['− 4', wd(14, 'one') - 0.05], ['= 76', s76, '#ffe07a']]} /></Slate>
      {/* the goat is the clock */}
      <g transform={`translate(${kf(t, [[LE(13) + 1.9, 960], [near, 1420]])} ${mix(1260, 958, popIn(t, a + 0.7, 0.4))}) rotate(${sw * 17}) scale(0.92)`}><GoatHead t={t} hat={1} chew={ask ? 0 : 1} lid={win ? 0.9 : ask ? 0.7 : 0.55} lx={ask ? 0 : t > one && t < s76 ? 0.9 : -0.2} ly={ask ? 0 : -0.8} one={ask ? 1 : 0} open={t > one && t < s76 - 0.1 ? Math.max(0, sn(t - one, 0.24)) * 0.7 : 0} smile={win ? 1 : 0} /></g>
      <g transform="translate(1690 1010)"><Drum x={70} y={30} s={0.85} k={beat ? Math.max(0, Math.cos(((t - tick) / 0.25) * Math.PI)) : 0} /><Hen t={t} x={0} y={30} s={1.05} peck={beat ? Math.max(0, Math.cos(((t - tick) / 0.25) * Math.PI)) * 0.8 : 0} flap={win ? Math.abs(sn(t, 0.4)) : 0} jump={win ? Math.abs(sn(t, 0.6)) * 26 : 0} /></g>
      <Confetti t={t} a={s76 + 0.05} x={690} y={300} n={34} v={700} /><Confetti t={t} a={s76 + 0.15} x={1230} y={300} n={34} v={700} seed={7} />
    </Row>
  );
};

/** the new bill */
const Bill: React.FC<T & {a1: number; a2: number; g: number; blank?: boolean}> = ({t, a1, a2, g, blank}) => (
  <Paper w={680} h={820}>
    <rect x={-306} y={-376} width={612} height={752} rx={16} fill="none" stroke="#e0a52e" strokeWidth={10} pathLength={1} strokeDasharray={`${g} 1.01`} /><rect x={-286} y={-356} width={572} height={712} rx={10} fill="none" stroke="#e0a52e" strokeWidth={4} pathLength={1} strokeDasharray={`${cl(g * 1.3 - 0.3)} 1.01`} />
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([p, q], i) => <g key={i} transform={`translate(${p * 258} ${q * 328}) scale(${popIn(t, 0) * cl(g * 4 - i * 0.7)})`}><path d="M0 -26Q12 -12 0 0Q-12 -12 0 -26M0 26Q12 12 0 0Q-12 12 0 26M-26 0Q-12 -12 0 0Q-12 12 -26 0M26 0Q12 -12 0 0Q12 12 26 0" fill="#3f86c9" /></g>)}
    {!blank && <Txt x={0} y={-236} s={82} c="#3a7fc4">Sky Dairy</Txt>}<path d="M-190 -196Q0 -172 190 -196" fill="none" stroke="#e0a52e" strokeWidth={7} strokeLinecap="round" />
    <g transform={`translate(0 -90) scale(${1.9 * cl(g * 3 - 1.6)})`}><use href="#pk" /></g>
    <Line t={t} a={a1} x={0} y={90} s={118} c="#ee5f4c" room={490} space={0.24} bits={[{q: '90', a: a1}, {q: 'packets', a: a1 + 0.14}]} />
    <Line t={t} x={0} y={230} s={88} c="#ee5f4c" room={490} space={0.26} bits={[{q: 'of', a: a2}, {q: 'butter', a: a2 + 0.16}]} />
  </Paper>
);
const GG = (t: number) => pr(t, wd(15, 'writes') - 0.6, wd(15, 'bill') + 0.2, lin);
/* 15a  Then Noor writes a beautiful new bill. */
const S15a: React.FC<T> = ({t}) => {
  const a = L(15), bill = wd(15, 'bill'), v = fly(t, [[a - 0.4, 960, 560, 1.08], [bill, 1030, 600, 1.24], [bill + 0.6, 1050, 640, 1.36]]);
  const X = 640, Y = 1400, gh = 1330, wr = t > wd(15, 'writes') - 0.6 && t < bill + 0.3 ? sn(t, 0.42) * 1.1 : 0, [px, py] = at('noorwrite', X, Y, gh, 454, 631, wr);
  return (
    <g>
      <Set id="dairy" v={v0(900, 450, 1.22)} blur={0.7} />
      <Cam v={v}>
        <Goat t={t} x={1600} y={1090} s={1.35} shirt hat={1} socks={LEFT} lx={-0.8} ly={0.4} lid={t > bill - 0.3 ? 0.95 : 0.5} tongue={pr(t, bill - 0.2, bill + 0.1)} />
        {/* a slanting writing desk; the bill lies on it, under her pencil */}
        <path d={`M${px - 330} ${py + 170}V1500M${px + 520} ${py + 170}V1500`} stroke={LINE} strokeWidth={50} /><path d={`M${px - 330} ${py + 170}V1500M${px + 520} ${py + 170}V1500`} stroke="#b8743a" strokeWidth={38} />
        <path d={`M${px - 250} ${py - 120}H${px + 560}L${px + 610} ${py + 190}H${px - 400}Z`} fill="url(#woodL)" stroke={LINE} strokeWidth={7} strokeLinejoin="round" /><path d={`M${px - 240} ${py - 108}H${px + 548}`} stroke="#fff4d6" strokeWidth={8} strokeLinecap="round" />
        <path d={`M${px - 400} ${py + 190}H${px + 610}V${py + 236}H${px - 400}Z`} fill="url(#woodT)" stroke={LINE} strokeWidth={7} strokeLinejoin="round" />
        <g transform={`translate(${px + 90} ${py + 34}) matrix(0.62 0 -0.16 0.32 0 0)`}><Bill t={t} a1={1e6} a2={1e6} g={GG(t)} blank /></g>
        <Kid t={t} id="noorwrite" x={X} y={Y} gh={gh} mood="happy2" lx={0.5} ly={0.9} lean={wr} />
      </Cam>
    </g>
  );
};
/* 15b  Ninety packets of butter. She puts it down, just for one second. Oh, dear. */
const S15b: React.FC<T> = ({t}) => {
  const a = wd(15, 'Ninety') - 0.35, dn = wd(15, 'down'), just = wd(15, 'just'), oh = wd(15, 'Oh'), put = pr(t, wd(15, 'puts') - 0.1, dn, ei), sh = pr(t, just - 0.05, oh + 0.3, eio), face = pr(t, oh - 0.05, oh + 0.75, eio);
  const v = knock(fly(t, [[a - 0.2, 960, 540, 1.1], [dn, 960, 540, 1.02], [just, 960, 545, 1], [LE(15) + 0.9, 960, 520, 1.05]], 0.5), t, dn, 9, 0.3);
  return (
    <g>
      <Cam v={v}>
        <rect x={-200} y={-200} width={2320} height={1500} fill="url(#woodL)" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M-200 ${-60 + i * 190}H2120`} stroke="#c99c5e" strokeWidth={5} opacity={0.55} />)}
        {[...Array(18)].map((_, i) => <path key={i} d={`M${rnd(i) * 1900} ${rnd(i * 3) * 1080}q${60 + rnd(i * 5) * 60} 6 ${140 + rnd(i * 5) * 90} 0`} fill="none" stroke="#c99c5e" strokeWidth={3} opacity={0.4} />)}
        {/* what else lies on the table */}
        <g transform="translate(310 260) rotate(-14)">{[0, 1, 2].map((i) => <g key={i} transform={`translate(${i * 26} ${i * 78}) scale(2)`}><use href="#pk" /></g>)}</g>
        <g transform="translate(1610 250) rotate(24)"><rect x={-190} y={-17} width={330} height={34} rx={8} fill="#ffc53d" stroke={LINE} strokeWidth={5} /><path d="M140 -17L200 0L140 17Z" fill="#f3dca8" stroke={LINE} strokeWidth={5} strokeLinejoin="round" /><path d="M182 -6L200 0L182 6Z" fill={LINE} /><rect x={-214} y={-17} width={40} height={34} rx={8} fill="#f58a90" stroke={LINE} strokeWidth={5} /></g>
        <g transform={`translate(960 ${mix(500, 540, put)}) rotate(${mix(-3, 2, put) + ring(t, dn, 22, 6) * 1.5}) scale(${mix(1.12, 1, put)})`}><rect x={-330 + 40 * (1 - put)} y={-396 + 60 * (1 - put)} width={680} height={820} rx={10} fill="#5a3416" opacity={0.2} /><Bill t={t} a1={wd(15, 'Ninety') - 0.05} a2={wd(15, 'of') - 0.05} g={1} /></g>
        {/* a shadow with two horns: it falls from the top and grows */}
        <g transform={`translate(${mix(1500, 1010, sh)} ${mix(-420, 330, sh)}) scale(${mix(1.6, 3.1, sh)}) rotate(${sn(t, 2) * 2})`} opacity={0.42 * cl(sh * 4)} style={{mixBlendMode: 'multiply'}} fill="#4a5f9a"><path d="M-62 -70Q0 -100 62 -70Q74 -20 56 40Q50 90 0 130Q-50 90 -56 40Q-74 -20 -62 -70Z" /><path d="M-56 -84Q-58 -136 -88 -156Q-92 -170 -76 -168Q-26 -146 -20 -88ZM56 -84Q58 -136 88 -156Q92 -170 76 -168Q26 -146 20 -88Z" /><path d="M-66 -60Q-130 -60 -174 -24Q-150 10 -66 -20ZM66 -60Q130 -60 174 -24Q150 10 66 -20Z" /></g>
        <Hen t={t} x={400} y={980} s={1.9} wide={t > just + 0.4 ? 1 : 0} jump={bump(t, oh, oh + 0.35) * 60} flap={bump(t, oh, oh + 0.8)} />
        {face > 0 && <g transform={`translate(1640 ${mix(1400, 690, face)}) rotate(-6) scale(1.45)`}><path d={fluff(170, 100, 12, 0.13)} transform="translate(30 240)" fill="#4fb3c8" stroke={LINE} strokeWidth={6} /><GoatHead t={t} hat={1} chew={0} lid={0.55} lx={t > oh + 0.62 ? 0 : -1} ly={t > oh + 0.62 ? 0 : -0.3} tongue={pr(t, oh + 0.7, oh + 0.95)} one={t > oh + 0.62 ? 1 : 0} /></g>}
      </Cam>
    </g>
  );
};

/* 16a  Nobody minds. The paper is gone, but now they know three ways to get the number back. */
const Way: React.FC<T & {a: number; x: number; y: number; from: P; children: any}> = ({t, a, x, y, from, children}) => {
  const k = popIn(t, a, 0.4);
  return k <= 0 ? null : <g>{[0.25, 0.5].map((q, i) => <circle key={i} cx={mix(from[0], x, q)} cy={mix(from[1], y + 150, q)} r={9 + i * 7} fill="#fff" stroke={LINE} strokeWidth={4} />)}<g transform={`translate(${x} ${y}) scale(${k})`}><path d={fluff(196, 158, 11, 0.11, t * 0.12)} fill="#fff" stroke={LINE} strokeWidth={6} />{children}</g></g>;
};
const S16a: React.FC<T> = ({t}) => {
  const a = L(16), min = wd(16, 'minds'), gone = wd(16, 'gone') - 0.1, kn = wd(16, 'know') - 0.1, th = wd(16, 'three') - 0.15, shrug = bump(t, a - 0.1, a + 0.55);
  const v = fly(t, [[a - 0.4, 960, 560, 1.18], [min + 0.6, 960, 560, 1.12], [gone, 940, 600, 1.18], [kn, 960, 540, 1.04], [LE(16), 960, 540, 1.03]]);
  const suck = pr(t, gone - 0.05, gone + 0.35, ei), len = 74 * (1 - suck), G: P = [1040, 1050], gulp = bump(t, gone + 0.3, gone + 0.6), S = 0.29;
  return (
    <Set id="meadow" v={v}>
      <Kid t={t} id="farahhips" x={1600} y={1040} gh={760} mood={t > min ? 'happy' : 'happy2'} was="happy2" since={min} lx={-0.6} ly={0.2} lean={shrug * -2} dip={shrug * 0.015} seed={0.2} shade />
      <Kid t={t} id="tenzinarms" x={1320} y={1035} gh={760} mood="happy" lx={-0.5} ly={t > th ? -0.5 : 0.3} lean={shrug * 3} seed={0.8} shade />
      <Kid t={t} id="noorlaugh" x={310} y={1035} gh={760} mood={t > min ? 'laugh' : 'happy2'} was="happy2" since={min} lx={0.6} ly={0.2} lean={shrug * -3} shade />
      <Kid t={t} id="jaishock" x={640} y={1045} gh={760} mood="happy" lx={t < a + 0.7 ? 0 : 0.4} ly={0} dip={shrug * 0.05} seed={0.3} shade />
      <Goat t={t} x={G[0]} y={G[1]} s={0.98} shirt hat={1} socks={LEFT} chew={gulp > 0 ? 0 : 1} lid={t > gone + 0.4 && t < kn ? 0.75 : 0.5} cheek={gulp} smile={pr(t, gone + 0.6, gone + 0.9) * 0.8}
        bite={len > 1 && <g transform={`translate(${Math.sin(t * 7.2) * 9} 72) rotate(${Math.sin(t * 7.2) * 8 + 4})`}><path d={`M-26 0L-30 ${len}L${-6} ${len - 9}L10 ${len + 5}L28 ${len - 6}L25 0Z`} fill="#fffef8" stroke={LINE} strokeWidth={3.4} strokeLinejoin="round" /><path d={`M-24 ${len * 0.62}H24`} stroke="#e0a52e" strokeWidth={6} /></g>} />
      <Hen t={t} x={1810} y={1030} s={0.95} flip scarf={1} />
      <Way t={t} a={th} x={300} y={228} from={[320, 420]}><Mini x={0} y={-118} s={S}><Part k="split" x={-250} y={0} r1={10} bot={16} top={30} /><Part k="split" x={-250} y={10 * PH + 74} r0={11} top={16} /></Mini></Way>
      <Way t={t} a={th + 0.2} x={1300} y={228} from={[1310, 400]}><Mini x={0} y={-58} s={S}><Part k="move" x={-500} y={0} r1={9} top={30} /><Part k="move" x={2} y={0} r0={10} top={30} /></Mini></Way>
      <Way t={t} a={th + 0.4} x={800} y={228} from={[700, 420]}><Mini x={0} y={-125} s={S}><Part k="add" x={-250} y={0} top={30} /><Ghosts x={-250} y={18 * PH + 46} /></Mini></Way>
    </Set>
  );
};
/* 16b  And the goat knows what ninety tastes like. Hic! */
const S16b: React.FC<T> = ({t}) => {
  const a = wd(16, 'And') - 0.2, ta = wd(16, 'tastes') - 0.15, h = wd(16, 'Hic'), k = hic(t, h), rec = h + 1.02, bite = rec + 2.1;
  const v = fly(t, [[a - 0.2, 960, 560, 1.05], [ta, 960, 500, 1.2], [h - 0.2, 960, 480, 1.24], [h + 0.5, 960, 480, 1.1]]);
  const lick = t > ta && t < h - 0.5 ? 0.55 + 0.45 * sn(t, 0.5) : 0, s = 1.95, X = 960 + 86 * s, Y = 1190, peek = pr(t, rec + 0.95, rec + 1.4, back), chomp = t > bite, nose = bump(t, bite - 0.25, bite + 0.25);
  const mini = (q: any) => <g transform="scale(1)">{q}</g>;
  return (
    <g>
      <Set id="meadow" v={v0(1020, 470, 1.35)} blur={0.9} />
      <Rays x={960} y={600} n={18} r={1800} c="#fff6cf" o={0.35} a={t * 6} />
      <Cam v={v}>
        <Goat t={t} x={X} y={Y} s={s} shirt hat={1} socks={LEFT} {...(t > h - 0.4 ? k : {})} lid={t > h - 0.4 ? k.lid : t > ta ? 0.3 : 0.55} chew={t > h - 0.4 ? 0 : t > ta ? 0 : 1} tongue={lick} smile={t > ta && t < h - 0.4 ? 1 : 0} ly={t > h + 0.35 ? -0.9 : 0} lx={t > h + 0.35 ? 0.5 : 0} />
        <Hen t={t} x={470} y={1010} s={1.6} scarf={1} wide={t > h ? 1 : 0} jump={bump(t, h + 0.05, h + 0.4) * 60} flap={bump(t, h, h + 0.6)} />
        {t > h && <Glow x={1330} y={330} r={300 * pr(t, h, h + 0.6)} c="#ffe27a" o={0.7} />}
        <Bubble t={t} a={h + 0.04} x={1010} y={830} dx={385} dy={-515} q="90" s={130} c="#e8a417" />
      </Cam>
      {t > rec && (
        <g>
          <mask id="nibble" maskUnits="userSpaceOnUse" x={0} y={-1200} width={1920} height={2400}><rect y={-1200} width={1920} height={2400} fill="#fff" />{chomp && [[1700, 1010, 118], [1570, 1030, 78], [1800, 950, 120]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#000" />)}</mask>
          <g mask="url(#nibble)">
            <Recap t={t} a={rec} title="18 × 5 = 90" veil="#fff1cf" rows={[
              {q: 'Split it: 50 + 40 = 90', pic: mini(<Mini x={0} y={-58} s={0.14}><Part k="r1" x={-250} y={0} r1={10} bot={16} /><Part k="r1" x={-250} y={10 * PH + 90} r0={11} top={16} /></Mini>)},
              {q: 'Move it: 9 × 10 = 90', pic: mini(<Mini x={0} y={-28} s={0.145}><Part k="r2" x={-500} y={0} r1={9} /><Part k="r2" x={2} y={0} r0={10} /></Mini>)},
              {q: 'Add some, take it away: 100 − 10 = 90', pic: mini(<Mini x={0} y={-62} s={0.14}><Part k="r3" x={-250} y={0} /><Ghosts x={-250} y={18 * PH + 46} /></Mini>)},
            ]} />
          </g>
          {/* and it is hungry again */}
          <g transform={`translate(${mix(2200, 1830, peek) - nose * 90 + pr(t, bite + 0.1, bite + 0.5) * 10} ${mix(1010, 860, peek) + nose * 60 - pr(t, bite + 0.1, bite + 0.5) * 90}) rotate(${-12 - nose * 8}) scale(1.05)`}><GoatHead t={t} hat={1} open={bump(t, bite - 0.3, bite + 0.05)} chew={chomp ? 1.4 : 0} lid={chomp ? 0.5 : 0.85} lx={chomp && t > bite + 0.5 ? -0.1 : -1} ly={chomp && t > bite + 0.5 ? 0 : -0.1} one={chomp && t > bite + 0.5 ? 1 : 0} /></g>
        </g>
      )}
    </g>
  );
};

/* ================= the shots ================= */
type Shot = {a: number; C: React.FC<T>; tr?: 'cut' | 'iris' | 'bite' | 'whip' | 'zoom'; x?: number; y?: number; c?: string};
export const SHOTS: Shot[] = [
  {a: 0, C: S0},
  {a: L(1) - 0.32, C: S1a, tr: 'bite'},
  {a: wd(1, 'So') - 0.12, C: S1b, tr: 'zoom'},
  {a: L(2) - 0.05, C: S2a, tr: 'iris', x: 1545, y: 300, c: '#fff6c9'},
  {a: wd(2, 'But') - 0.2, C: S2b, tr: 'whip'},
  {a: wd(3, 'Jai') - 0.02, C: S3a, tr: 'whip'},
  {a: wd(3, 'Ten', 2) - 0.12, C: S3b, tr: 'zoom'},
  {a: wd(3, 'So') - 0.14, C: S3c, tr: 'iris', x: 960, y: 800, c: '#ffd23a'},
  {a: L(4) - 0.3, C: S4a, tr: 'cut'},
  {a: wd(4, 'So') - 0.15, C: S4b, tr: 'whip'},
  {a: L(5) - 0.12, C: S5a, tr: 'bite'},
  {a: wd(5, 'Up') - 0.36, C: S5b, tr: 'iris', x: 960, y: 500, c: '#ffb52e'},
  {a: wd(5, 'But') - 0.14, C: S5c, tr: 'cut'},
  {a: wd(6, 'Whoosh') - 0.14, C: S6a, tr: 'zoom'},
  {a: wd(6, 'Over') - 0.1, C: S6b, tr: 'whip'},
  {a: wd(6, 'Through') - 0.12, C: S6c, tr: 'whip'},
  {a: wd(6, 'Past') - 0.12, C: S6d, tr: 'whip'},
  {a: wd(6, 'When') - 0.18, C: S6e, tr: 'cut'},
  {a: L(7) - 0.3, C: S7a, tr: 'bite'},
  {a: wd(7, 'The') - 0.16, C: S7b, tr: 'whip'},
  {a: L(8) - 0.3, C: S8a, tr: 'cut'},
  {a: wd(8, 'Noor') - 0.18, C: S8b, tr: 'iris', x: 960, y: 420, c: '#ffffff'},
  {a: wd(9, 'The') - 0.2, C: S9b, tr: 'whip'},
  {a: L(10) - 0.3, C: S10a, tr: 'cut'},
  {a: wd(10, 'He') - 0.16, C: S10b, tr: 'zoom'},
  {a: L(11) - 0.28, C: S11a, tr: 'whip'},
  {a: wd(11, 'Just') - 0.08, C: S11b, tr: 'zoom'},
  {a: L(12) - 0.3, C: S12a, tr: 'iris', x: 960, y: 400, c: '#ffe07a'},
  {a: wd(12, 'Everybody') - 0.16, C: S12b, tr: 'cut'},
  {a: wd(12, 'she') - 0.02, C: S12c, tr: 'iris', x: 1300, y: 420, c: '#ffffff'},
  {a: L(13) - 0.3, C: S13, tr: 'bite'},
  {a: L(15) - 0.3, C: S15a, tr: 'whip'},
  {a: wd(15, 'Ninety') - 0.3, C: S15b, tr: 'zoom'},
  {a: L(16) - 0.3, C: S16a, tr: 'bite'},
  {a: wd(16, 'And') - 0.18, C: S16b, tr: 'zoom'},
];
const DUR = {cut: 0, iris: 0.46, bite: 0.5, whip: 0.3, zoom: 0.26};
/** the goat eats the old picture: three bites, from the right */
const Bite: React.FC<{p: number; children: any}> = ({p, children}) => {
  const n = p < 0.3 ? 1 : p < 0.62 ? 2 : 3, x = [1240, 560, -200][n - 1], hole = (d: number) => <g><rect x={x + d} y={-10} width={2600} height={1100} fill="#000" />{[...Array(6)].map((_, i) => <circle key={i} cx={x + d + (i % 2 ? 34 : 0)} cy={60 + i * 200} r={132} fill="#000" />)}</g>;
  return (
    <g>
      <mask id="bA" maskUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}><rect width={1920} height={1080} fill="#fff" />{hole(30)}</mask><mask id="bB" maskUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}><rect width={1920} height={1080} fill="#fff" />{hole(0)}</mask>
      <rect width={1920} height={1080} fill="#fffaf0" mask="url(#bA)" /><g mask="url(#bB)">{children}</g>
    </g>
  );
};
const Movie: React.FC<T> = ({t}) => {
  let i = 0;
  SHOTS.forEach((s, k) => { if (t >= s.a) i = k; });
  const s = SHOTS[i], tr = s.tr || 'cut', d = DUR[tr], p = d ? (t - s.a) / d : 1, C = s.C;
  if (p >= 1 || !i) return <g><Paint /><C t={t} /></g>;
  const B = SHOTS[i - 1].C, e = eio(cl(p));
  if (tr === 'whip') return <g><Paint /><g transform={`translate(${-1920 * e} 0)`}><B t={t} /></g><svg x={1920 * (1 - e)} y={0} width={1920} height={1080} viewBox="0 0 1920 1080" overflow="hidden"><C t={t} /></svg></g>;
  if (tr === 'zoom') return p < 0.45 ? <g><Paint /><g transform={`translate(960 540) scale(${1 + ei(p / 0.45) * 0.35}) translate(-960 -540)`}><B t={t} /></g></g> : <g><Paint /><g transform={`translate(960 540) scale(${1 + (1 - eo((p - 0.45) / 0.55)) * 0.3}) translate(-960 -540)`}><C t={t} /></g></g>;
  if (tr === 'bite') return <g><Paint /><C t={t} /><Bite p={p}><B t={t} /></Bite></g>;
  const X = s.x ?? 960, Y = s.y ?? 540;
  return (
    <g>
      <Paint /><B t={t} />
      <circle cx={X} cy={Y} r={eio(cl(p * 1.25)) * 2000} fill={s.c || '#fff'} />
      <clipPath id="iris"><circle cx={X} cy={Y} r={eio(cl(p * 1.25 - 0.25)) * 2000} /></clipPath><g clipPath="url(#iris)"><C t={t} /></g>
    </g>
  );
};
export const SCENES: Scene[] = [...Array(17)].map(() => ({C: Movie, k: 'cut'}));
void [Pic, Dial, Fire, Cam];
