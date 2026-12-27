// "What Do You Feed a Dustbin?"  One scene per line of script.txt.
import React from 'react';
import {Glow, L, LE, Motes, Pic, Rays, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene} from '@kit';
import {Txt, fit} from './text';
import {
  BS, BX, BY, Beetle, Bicycle, Bin, Bottle, Bowl, Bucket, Burst, Can, Clock, Cloche, Counter, Egg, FIST, Fly, Front, GX, Glint, Glove, Gong, Grow, Helmet, INK, Iris, KIT, Kid, Lantern, Leaf, Machine, Menu, Mess, ONE, OPEN, Onion, PILE, Paint, Paper, Peel, PileBack, Purse, Rose,
  Jar, Set, Smell, Suitcase, TOP, THREE, TWO, Table, Tray, Trolley, Whack, Worm, arc, at, bump, into, lin, mouth, popIn, ring, spot, talk, type BinP, type Hand,
} from './cast';

type T = {t: number};
const KX = 960, KY = 978; // where Kavya stands on the terrace
const Air: React.FC<T & {n?: number}> = ({t, n = 26}) => <Motes t={t} n={n} c="#fff3bf" o={0.55} r={3.2} />;
/** a place in the world, as a bin's own hand position */
const hand = (bx: number, wx: number, wy: number, o: Partial<Hand> = {}, y = BY, s = BS): Hand => ({x: (wx - bx) / s, y: (wy - y) / s, ...o});
/** eyes that beg: the begging look of both bins */
const beg = (t: number, p: number, side: number): Partial<BinP> => ({open: 0.75 * p, pup: 1 + 0.42 * p, wide: 1 + 0.14 * p, brow: -0.55 * p, tongue: p, lean: side * 5 * p, sq: 0.03 * p + sn(t, 0.28) * 0.006 * p});
/** the spit: puff up, fire at a, recoil */
const spit = (t: number, a: number, wind = 0.42): Partial<BinP> => t < a - wind || t > a + 0.75 ? {} : t < a
  ? {puff: pr(t, a - wind, a - 0.1, back), sq: -0.1 * pr(t, a - wind, a - 0.05), wide: 1.12, pup: 0.7, sick: pr(t, a - wind, a)}
  : {open: kf(t, [[a, 0.7], [a + 0.07, 1.2], [a + 0.32, 0.9], [a + 0.6, 0]], lin), sq: 0.12 * Math.exp(-(t - a) * 6) * Math.cos((t - a) * 22), brow: 0.6};
/** two or three quick bites */
const chew = (t: number, a: number, b: number, w = 15) => (t < a || t > b ? 0 : 0.16 * Math.abs(Math.sin((t - a) * w)));
/** open wide, then snap shut at the moment `snap` */
const gape = (t: number, a: number, snap: number, m = 1) => (t < a || t > snap ? 0 : m * pr(t, a, snap - 0.12, back) * (1 - pr(t, snap - 0.06, snap, lin)));
const swallow = (t: number, a: number, d = 0.5) => (t < a || t > a + d ? -1 : (t - a) / d);
const jolt = (t: number, a: number, k = 0.08) => (t < a ? 0 : -k * Math.exp(-(t - a) * 7) * Math.cos((t - a) * 24));

/* 0  Two customers have come for dinner. They are hungry. They are fussy. And they are dustbins. So, what do you feed a dustbin? */
const TY = 742, G0 = 560, B0 = 1360, Y0 = 968; // the dinner table's top; the bins sit behind it
const Setting: React.FC<{x: number; t: number; fork?: number; napkin?: boolean}> = ({x, t, fork = 0, napkin = true}) => (
  <g stroke={INK} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    <g transform={`translate(${x - 128} ${TY + 6}) rotate(${-8 + fork}) `}><path d="M0 26V-18M-9 -44V-26Q-9 -16 0 -16T9 -26V-44M0 -44V-20" fill="none" strokeWidth={10} /><path d="M0 26V-18M-9 -44V-26Q-9 -16 0 -16T9 -26V-44M0 -44V-20" fill="none" stroke="#dfe7ee" strokeWidth={4.5} /></g>
    <path d={`M${x + 126} ${TY + 30}V${TY - 2}Q${x + 146} ${TY - 20} ${x + 128} ${TY - 46}Q${x + 120} ${TY - 20} ${x + 126} ${TY - 2}`} fill="url(#steel)" />
    {napkin && <g transform={`translate(${x < 960 ? x - 215 : x + 215} ${TY + 12}) scale(1 ${1 + sn(t, 3) * 0.01})`}><path d="M-46 0L0 -96L46 0Q0 18 -46 0Z" fill="url(#cloth)" strokeWidth={5} /><path d="M0 -96L-8 8M0 -96L18 7" stroke="#c9c3d6" fill="none" /><path d="M-38 -4Q0 12 38 -4" stroke="#ee7a68" strokeWidth={5} fill="none" /></g>}
  </g>
);
const Vase: React.FC<{x: number; t: number}> = ({x, t}) => (
  <g transform={`translate(${x} ${TY + 10})`} stroke={INK} strokeWidth={5} strokeLinejoin="round"><Rose t={t} x={0} y={-46} r={32} /><path d="M-26 4Q-46 -22 -34 -36H34Q46 -22 26 4Z" fill="url(#glass)" /><path d="M-26 -24Q-30 -12 -20 -4" stroke="#fff" fill="none" /></g>
);
const S0: React.FC<T> = ({t}) => {
  const hun = wd(0, 'hungry'), fus = wd(0, 'fussy'), pop = wd(0, 'dustbins') - 0.06, cut = wd(0, 'So') - 0.2, feed = wd(0, 'feed'), end = wd(0, 'dustbin');
  const yank = wd(0, 'And'), A = t < cut;
  const v = A ? knock(fly(t, [[0, 770, 690, 2.9], [1.0, 800, 690, 2.7], [2.6, 1130, 690, 2.7], [hun, 960, 690, 1.75], [yank + 0.3, 960, 690, 1.8], [pop + 0.35, 960, 600, 1.5]], 0.4), t, pop, 10) : fly(t, [[cut, 960, 620, 1.34], [end, 960, 610, 1.5], [LE(0) + 1, 960, 605, 1.62]], 0.4);
  const rise = pr(t, pop - 0.12, pop + 0.22, back), ahem = kf(t, [[pop, 0], [pop + 0.16, 0.85], [pop + 0.5, 0.75], [pop + 0.7, 0]], lin);
  const lift = pr(t, feed - 0.15, feed + 0.3, back), see = t > feed + 0.35, look = t > end + 0.05;
  const rattle = t > hun - 0.1 && t < hun + 0.75 ? Math.sin(t * 60) * 2.2 : 0;
  const drum = (q: number) => (t > hun - 0.15 && t < fus - 0.1 ? Math.max(0, Math.sin(t * 19 + q)) * 11 : 0);
  const paw = (x: number, c: string, ink: string, d: number, show: number, o: Partial<Hand> = {}) => show <= 0 ? null : (
    <g transform={`translate(0 ${(1 - show) * 130 - 26})`}>
      <path d={`M${x - d * 26} ${TY + 40}Q${x - d * 34} ${TY - 50} ${x} ${TY - 18 - drum(d)}`} stroke={ink} strokeWidth={27} fill="none" strokeLinecap="round" /><path d={`M${x - d * 26} ${TY + 40}Q${x - d * 34} ${TY - 50} ${x} ${TY - 18 - drum(d)}`} stroke={c} strokeWidth={16} fill="none" strokeLinecap="round" />
      <Glove x={x} y={TY - 14 - drum(d)} a={d * 24} f={OPEN} s={0.8} flip={d < 0} {...o} />
    </g>
  );
  const show = A ? pr(t, hun - 0.5, hun - 0.2, back) * (1 - pr(t, yank, yank + 0.2, ei)) : 0;
  const cy = (d: number) => (A ? 0 : lift * -112), cx = (d: number) => (A ? 0 : lift * d * 10);
  const eyes: Partial<BinP> = look ? {lx: 0, ly: 0.1, ...beg(t, pr(t, end + 0.05, end + 0.35, back), 0), tongue: 0} : see ? {ly: 0.9, wide: 1.1, pup: 0.75} : {ly: 0.2};
  const bin = (kind: 'green' | 'blue', x: number, d: number) => (
    <Bin t={t} kind={kind} x={x} y={Y0 + (A ? (1 - rise) * 330 : 0)} seed={d} open={A ? ahem : 0} napkin={A ? pr(t, pop + 0.12, pop + 0.4, back) : 1} sq={A ? ring(t, pop, 0.09, 18, 6) : 0} lx={A ? kf(t, [[pop + 0.6, 0], [pop + 0.75, -d * 0.9], [cut, -d * 0.9]]) : -d * 0.7} shadow={false} smile={0.8}
      hl={d < 0 ? undefined : hand(x, 1120 + cx(1), TY - 118 + cy(1), {f: FIST, a: 0}, Y0)} hr={d < 0 ? hand(x, 800 + cx(-1), TY - 118 + cy(-1), {f: FIST, a: 0}, Y0) : undefined} {...(A ? {hl: undefined, hr: undefined} : eyes)} />
  );
  return (
    <g>
      <Paint />
      <Set id="terrace" v={v}>
        {t > pop - 0.15 && <>{bin('green', G0, -1)}{bin('blue', B0, 1)}</>}
        {!A && <Kid t={t} id="kavyathink" x={KX} y={968} mood={look ? 'worry' : 'calm'} lx={kf(t, [[cut, -0.8], [wd(0, 'do'), -0.8], [wd(0, 'you'), 0.8], [feed, 0.8], [end, 0]])} ly={0.1} lean={sn(t, 3) * 0.6} />}
        {A && <>{paw(480, '#4fb35c', '#1f4a2c', -1, show)}{paw(660, '#4fb35c', '#1f4a2c', 1, show)}{paw(t > fus - 0.2 ? mix(1262, 1256, bump(t, fus - 0.2, yank + 0.1)) : 1262, '#4f9fe6', '#1b3c69', -1, show)}{paw(1440, '#4f9fe6', '#1b3c69', 1, show)}</>}
        <Table x={960} y={1052} w={1420} top={1052 - TY} />
        <Setting x={800} t={t} napkin={A && t < yank + 0.05} /><Setting x={1120} t={t} napkin={A && t < yank + 0.05} fork={kf(t, [[fus - 0.1, 9], [fus + 0.2, -3], [fus + 0.35, 0]])} />
        {A && t >= yank + 0.05 && [745 - 160, 1335].map((x, i) => <g key={x} transform={`translate(${x} ${TY - 40 + 300 * pr(t, yank + 0.05, yank + 0.35, ei) - 130 * bump(t, yank, yank + 0.4)}) rotate(${(t - yank) * 300 * (i ? 1 : -1)})`} opacity={t > yank + 0.33 ? 0 : 1}><path d="M-46 0L0 -96L46 0Q0 18 -46 0Z" fill="url(#cloth)" stroke={INK} strokeWidth={5} /></g>)}
        {[800, 1120].map((x) => <g key={x}><ellipse cx={x} cy={TY + 6} rx={118} ry={22} fill="#fff" stroke={INK} strokeWidth={5} /><ellipse cx={x} cy={TY + 4} rx={84} ry={13} fill="none" stroke="#9fc6e4" strokeWidth={4} /></g>)}
        {see && [800, 1120].map((x, i) => <Glint key={x} x={x + 40} y={TY - 2} r={26 * bump(t, feed + 0.35 + i * 0.15, feed + 1 + i * 0.15)} />)}
        <Vase x={960} t={t} />
        {[800, 1120].map((x, i) => <Cloche key={x} t={t + i * 0.7} x={x + cx(i * 2 - 1)} y={TY + 4 + cy(1) - Math.abs(rattle)} a={rattle + (A ? 0 : (i ? 1 : -1) * lift * 10)} w={92} />)}
        {!A && [[G0, 800, -1], [B0, 1120, 1]].map(([b, x, d]) => <Glove key={b} x={x + cx(d) + d * lift * 18} y={TY - 104 + cy(1)} a={0} f={FIST} th={d * -60} s={0.75} />)}
        <Burst t={t} a={pop + 0.02} x={G0} y={TY - 20} r={150} /><Burst t={t} a={pop + 0.02} x={B0} y={TY - 20} r={150} />
      </Set>
      <Air t={t} />
    </g>
  );
};

/* 1  The restaurant in the rose garden opens at six. But lunch has left a mountain of waste. Kavya must clear it, fast. */
const PX = 985, PF = 1002;
/** the mountain: `up` = when each piece lands, `off` = when it flies away */
const Mountain: React.FC<{t: number; from: number; to: number; sag?: number}> = ({t, from, to, sag = 0}) => (
  <g transform={`translate(${PX} ${PF}) skewX(${sag})`}>
    <ellipse cx={10} cy={2} rx={450 * pr(t, from, from + 0.4)} ry={30} fill="#5b4a6b" opacity={0.28} />
    {t > from + 0.1 && <PileBack p={Math.pow(pr(t, from + 0.35, to + 0.12, lin), 1.7) * 0.97} />}
    {PILE.map(([k, x, y, a, s], i) => {
      const land = mix(from, to, (i / PILE.length) ** 0.9), p = cl((t - land + 0.3) / 0.3), C = KIT[k];
      return p <= 0 ? null : <C key={i} x={x} y={y - (1 - p * p) * 620} a={a + (1 - p) * 160} s={s * (1 + ring(t, land, 0.14, 26, 9))} />;
    })}
  </g>
);
const S1: React.FC<T> = ({t}) => {
  const open = wd(1, 'opens') - 0.35, six = wd(1, 'six'), but = wd(1, 'But') - 0.1, up = wd(1, 'left') - 0.1, top = wd(1, 'waste') + 0.25, kav = wd(1, 'Kavya') - 0.15, fast = wd(1, 'fast') - 0.15;
  const q = pr(t, open, open + 0.55, ei), v = fly(t, [[L(1) - 0.4, 960, 760, 1.75], [open + 0.4, 960, 500, 1.12]]);
  let w = fly(t, [[open, 960, 330, 1.95], [but - 0.02, 960, 330, 2.1], [but, 930, 560, 1.06], [but + 0.75, 930, 560, 1.03], [kav + 0.1, 960, 560, 1.05], [kav + 0.12, 648, 640, 1.42], [kav + 0.7, 640, 640, 1.5], [LE(1) + 0.7, 650, 640, 1.56]], 0.5);
  if (t > up && t < top + 0.2) w = knock(w, t, up + Math.floor((t - up) / 0.18) * 0.18, 5, 0.18);
  w = knock(w, t, fast + 0.05, 12);
  const duck = t > fast, shock = wd(1, 'mountain'), last = cl((t - fast + 0.45) / 0.45);
  return (
    <g>
      <Paint />
      {q < 1 && <><Set id="roses" v={v}><Sparks t={t} n={10} x={260} y={300} w={1400} h={500} c="#fff" r={15} /></Set><g transform={`translate(960 540) scale(${1.02 + (t - L(1) + 0.4) * 0.16}) translate(-960 -540)`}><Front t={t} />{[[120, 60, 118, 0], [330, -20, 92, 1], [1800, 70, 122, 0], [1590, -16, 94, 1], [960, -60, 86, 0]].map(([x, y, r, k], i) => <g key={i} transform={`rotate(${sn(t, 3.8, i * 0.3) * 1.6} ${x} -300)`}><Leaf x={x - r * 0.9} y={y + r * 0.5} a={-130} s={r / 90} c="fresh" /><Leaf x={x + r * 0.9} y={y + r * 0.5} a={130} s={r / 90} c="fresh" /><Rose t={t} x={x} y={y} r={r} c={k ? 'rosey' : 'rosec'} /></g>)}</g></>}
      <Iris id="i1" x={960} y={560} p={q} c="#ffd98a">
        <Set id="terrace" v={w}>
          <Clock t={t} x={960} y={345} h={5} r={96} glint={bump(t, six - 0.1, six + 0.7)} a={sn(t, 3.2) * 1.2 + (t > up ? ring(t, top - 0.4, 5) : 0)} />
          {bump(t, six - 0.1, six + 0.8) > 0 && <Rays x={960} y={412} n={10} r={90} c="#ff9d86" o={0.7 * bump(t, six - 0.1, six + 0.8)} a={t * 40} />}
          <Bin t={t} kind="green" x={176} y={985} lx={0.8} ly={t > up ? -0.7 : 0.1} seed={0.2} wide={t > shock ? 1.12 : 1} open={t > shock ? 0.35 : 0} tongue={t > top ? 1 : 0} />
          <Bin t={t} kind="blue" x={1660} y={985} lx={-0.8} ly={t > up ? -0.7 : 0.1} seed={0.8} wide={t > shock ? 1.12 : 1} open={t > shock ? 0.25 : 0} brow={t > top ? 0.5 : 0} />
          {t > but && t > up - 0.3 && <Mountain t={t} from={up} to={top} sag={sn(t, 1.9) * 0.9 + ring(t, top, 3, 9, 2)} />}
          {t > but && <Kid t={t} id={duck ? 'kavyaduck' : t > shock ? 'kavyathink' : 'kavyajoy'} x={478} y={990} mood={duck ? 'shock' : t > shock ? 'worry' : 'happy2'} lx={duck ? 0.3 : 0.9} ly={t > up ? -0.75 : -0.2} dip={duck ? 0.05 * Math.exp(-(t - fast) * 5) : jolt(t, shock, 0.03) * -1} seed={0.2} />}
          {t > fast - 0.45 && <Can t={t} {...((): any => { const p = arc([900, 560], [510, 470], 190, last * last * 0.2 + last * 0.8), b = cl((t - fast) / 0.75), e = arc([510, 470], [700, 985], 230, b); return t < fast ? {x: p[0], y: p[1]} : {x: e[0], y: e[1] - 30}; })()} a={-t * 420 * (t < fast + 0.75 ? 1 : 0) + 90} s={0.72} />}
          <Whack t={t} a={fast} x={505} y={475} r={80} />
        </Set>
        <Air t={t} />
      </Iris>
    </g>
  );
};

/* 2  Waste is waste, she thinks. So she mixes it all together, and serves it with a flower on top. */
const TX = 800, TF = 1022, BWY = TF - TOP - 42; // the trolley that brings the bowl
const S2: React.FC<T> = ({t}) => {
  const mixs = wd(2, 'So') - 0.1, all = wd(2, 'all'), done = wd(2, 'together') + 0.25, serve = wd(2, 'and') - 0.05, lift = wd(2, 'with') - 0.3, fl = wd(2, 'flower') - 0.1, top = wd(2, 'top') - 0.05, think = wd(2, 'thinks');
  const C = t >= serve, nod = wd(2, 'waste', 2);
  const v = C ? knock(fly(t, [[serve, 880, 610, 1.75], [lift, 875, 600, 1.9], [top, 870, 565, 2.15], [LE(2) + 0.7, 870, 560, 2.2]], 0.4), t, top, 5) : fly(t, [[L(2) - 0.4, 620, 660, 1.55], [think, 600, 640, 1.7], [mixs, 610, 640, 1.7], [mixs + 0.5, 880, 600, 1.18], [serve, 870, 610, 1.28]], 0.5);
  const fill = pr(t, mixs + 0.4, done, lin), shake = t > mixs + 0.3 && t < done + 0.1 ? Math.sin(t * 34) * 3 : 0;
  const palm = at('kavyatray', KX, KY, [101, 385]), sagm = ring(t, top, 0.12, 15, 4);
  const cl0 = pr(t, lift, lift + 0.45, eo);
  return (
    <g>
      <Paint />
      <Set id="terrace" v={v}>
        {!C ? (
          <g>
            {(() => { const left = 1 - pr(t, mixs + 0.2, done - 0.1, lin); return left > 0.02 && <g transform={`translate(${PX} ${PF})`}><ellipse cx={10} cy={2} rx={450} ry={30} fill="#5b4a6b" opacity={0.28 * left} />{left > 0.3 && <PileBack p={cl(left * 1.25 - 0.27)} />}</g>; })()}
            {PILE.map(([k, x, y, a, s], i) => {
              const K = KIT[k], go = mix(mixs + 0.15, done - 0.4, 1 - i / PILE.length) + rnd(i) * 0.12, p = cl((t - go) / 0.42);
              if (p >= 1) return null;
              const e = arc([PX + x, PF + y], [TX + (rnd(i * 5) - 0.5) * 120, BWY - 100], 170 + rnd(i * 3) * 150, p * p * 0.5 + p * 0.5);
              return <K key={i} x={e[0]} y={e[1]} a={a + p * 420} s={s * mix(1, 0.6, p)} />;
            })}
            <Kid t={t} id={t > mixs ? 'kavyajoy' : 'kavyathink'} x={478} y={990} mood={t > mixs ? 'happy' : 'sly'} was="calm" since={think - 0.2} lx={t > mixs ? 0.8 : kf(t, [[think - 0.4, 0.7], [think - 0.1, 0]])} ly={t > mixs ? 0.1 : -0.1} dip={0.02 * bump(t, nod + 0.3, nod + 0.6) + 0.02 * bump(t, L(2) + 0.32, L(2) + 0.6)} lean={t > mixs ? sn(t, 0.5) * 1.5 : 0} seed={0.2} />
            <Trolley x={TX} y={TF} w={400} />
            {[[wd(2, 'Waste') + 0.32, 0], [nod + 0.32, 1]].map(([a, i]) => { const p = cl((t - a + 0.62) / 0.62), K: any = i ? Bottle : Peel, e = arc([TX + 330, 300], [TX + (i ? 26 : -30), BWY - 96], 130, p); return p <= 0 || t > mixs + 0.5 ? null : <K key={i} x={e[0]} y={e[1] + 6 * Math.abs(Math.sin((t - a) * 14)) * Math.exp(-(t - a) * 5) * (p >= 1 ? -4 : 0)} a={p * (i ? 384 : -340)} s={0.86} />; })}
            <g transform={`rotate(${shake * 0.7 + ring(t, wd(2, 'Waste') + 0.32, 3, 18, 5) - ring(t, nod + 0.32, 3, 18, 5)} ${TX} ${BWY + 40})`}>
              {fill > 0.03 && <Mess t={t} x={TX} y={BWY - 78} s={mix(0.35, 1.02, fill)} a={shake * 2} sq={shake * 0.015} />}
              <Bowl x={TX} y={BWY} />
            </g>
            {t > all - 0.4 && t < done && <Burst t={t} a={mixs + 0.4 + Math.floor((t - mixs - 0.4) / 0.4) * 0.4} x={TX} y={BWY - 120} r={170} d={0.4} />}
          </g>
        ) : (
          <g>
            <Kid t={t} id="kavyatray" x={KX} y={KY} mood={t > top + 0.1 ? 'happy' : 'happy2'} was="happy2" since={top + 0.1} lx={t > top + 0.25 ? 0 : -0.8} ly={t > top + 0.25 ? 0 : -0.4} lean={sn(t, 2.4) * 0.8} dip={0.02 * bump(t, top, top + 0.3)} />
            <g transform={`rotate(${sn(t, 1.1) * 1.6 + sagm * 30} ${palm[0]} ${palm[1]})`}>
              <Mess t={t} x={palm[0]} y={palm[1] - 18} s={0.74} rose={pr(t, fl - 0.15, top, ei)} sq={-sagm} a={sn(t, 0.9) * 1.5} wilt={ring(t, top, 0.3, 14, 5)} />
              <Tray x={palm[0]} y={palm[1] - 12} w={122} />
              {cl0 < 1 && <Cloche t={t} x={palm[0] + 260 * cl0 * cl0 - 4} y={palm[1] - 74 - cl0 * 420 - Math.abs(Math.sin(t * 24)) * 7 * (1 - cl0)} a={8 + Math.sin(t * 24) * 5 + cl0 * 80} w={104} />}
            </g>
            {t > top + 0.25 && <Egg {...((): any => { const p = cl((t - top - 0.25) / 0.7), e = arc([palm[0] - 60, palm[1] - 90], [palm[0] - 200, 1000], 60, p); return {x: e[0], y: e[1]}; })()} a={-t * 200} s={0.42} />}
            <Burst t={t} a={top} x={palm[0]} y={palm[1] - 176} r={80} c="#ffc2b5" />
          </g>
        )}
      </Set>
      <Air t={t} />
    </g>
  );
};

/* 3  The green bin takes a bite. It stops. Ptooey! Out flies a plastic bottle. The blue bin takes a bite. Ptooey! Now the chef is wearing a banana peel. */
const CX = 215, CY = 965, GOX = 1748, LMP: P = [1593, 330];
const S3: React.FC<T> = ({t}) => {
  const b1 = wd(3, 'bite'), stop = wd(3, 'stops'), p1 = wd(3, 'Ptooey'), blue = wd(3, 'The', 2) - 0.2, b2 = wd(3, 'bite', 2), p2 = wd(3, 'Ptooey', 2), chef = wd(3, 'chef') - 0.1, slide = wd(3, 'wearing'), ban = wd(3, 'banana');
  const h1 = p1 + 0.42, h2 = p1 + 0.85, h3 = wd(3, 'plastic') + 0.12;
  const wide = t > p1 - 0.03 && t < blue, B = t >= blue && t < p2 - 0.02, D = t >= p2 - 0.02, close = t > chef - 0.41;
  let v = t < p1 - 0.03 ? fly(t, [[L(3) - 0.4, 690, 655, 1.68], [b1 + 0.2, 690, 650, 1.72], [stop + 0.28, 690, 648, 1.74], [stop + 0.3, 612, 598, 2.12], [p1 - 0.45, 600, 598, 2.18], [p1 - 0.1, 590, 600, 2.3]], 0.4)
    : wide ? fly(t, [[p1, 960, 560, 1.03], [h3, 960, 560, 1.03], [h3 + 0.45, 1150, 650, 1.35], [blue, 1150, 650, 1.4]], 0.3)
      : B ? fly(t, [[blue, 1318, 650, 1.52], [p2, 1326, 642, 1.66]], 0.4)
        : fly(t, [[p2, 1000, 520, 1.03], [chef - 0.42, 930, 520, 1.05], [chef - 0.4, 380, 336, 1.92], [chef, 374, 330, 1.96], [slide, 372, 330, 1.99], [LE(3) + 0.8, 366, 340, 2.08]], 0.4);
  for (const [a, k] of [[p1, 14], [h1, 8], [h2, 14], [p2, 12], [chef + 0.1, 9]]) v = knock(v, t, a, k);
  // green: rolls up, jumps, bites; rolls home chewing; freezes
  const gx = kf(t, [[b1 - 0.9, GX], [b1 - 0.35, 655], [b1 + 0.15, 655], [b1 + 0.6, GX]]), jump = 78 * bump(t, b1 - 0.34, b1 + 0.12);
  const slow = pr(t, stop + 0.15, stop + 0.5), g: Partial<BinP> = t < b1 + 0.02 ? {open: gape(t, b1 - 0.75, b1, 1.05), lean: 13 * pr(t, b1 - 0.6, b1 - 0.1) * 1, lx: 0.9, ly: -0.4}
    : t < stop ? {open: chew(t, b1 + 0.1, stop), happy: t > b1 + 0.2, lean: 13 * (1 - pr(t, b1, b1 + 0.4)), sq: 0.03 * Math.sin(t * 30)}
      : t < p1 - 0.42 ? {wide: 1 + 0.2 * pr(t, stop, stop + 0.12, back), pup: 0.55, lx: mix(0.8, 0, slow), smile: -0.5} : {smile: -0.4, lx: t > h3 ? 0.9 : 0.4, lid: t > blue ? 0.3 : 0, ...spit(t, p1)};
  const bx = kf(t, [[b2 - 0.75, BX], [b2 - 0.32, 1262], [b2 + 0.1, 1262], [b2 + 0.4, BX]]), bj = 78 * bump(t, b2 - 0.32, b2 + 0.12);
  const b: Partial<BinP> = t < b2 + 0.02 ? {open: gape(t, b2 - 0.6, b2, 1.05), lean: -13 * pr(t, b2 - 0.5, b2 - 0.1), lx: -0.9, ly: t > blue ? -0.4 : 0} : t < p2 - 0.42 ? {open: chew(t, b2 + 0.05, p2 - 0.42), lean: -13 * (1 - pr(t, b2, b2 + 0.3)), lx: -0.3} : t < p2 + 0.75 ? {...spit(t, p2, 0.36)} : {lx: -0.9, ly: -0.3, smile: -0.3};
  // the bottle: lamp, gong, ice bucket
  const m1 = mouth(GX, BY, BS, 1), bot: P = t < h1 ? arc(m1, LMP, 90, cl((t - p1) / (h1 - p1))) : t < h2 ? arc(LMP, [GOX, 850], 20, cl((t - h1) / (h2 - h1))) : arc([GOX, 850], [1172, 742], 330, cl((t - h2) / (h3 - h2)));
  const flying = t > p1 && t < h3, m2 = mouth(BX, BY, BS, 1), hat = at('chefshock', CX, CY, [510, 40]), pf = cl((t - p2) / (chef + 0.1 - p2)), pl = arc([m2[0] - 130, m2[1] - 10], hat, 330, pf);
  const flip = t >= blue - 0.02 && !(t > p2), palm = at('kavyatray', KX, KY, [101, 385], flip), duck = wide || D;
  const s1 = pr(t, slide - 0.05, ban + 0.05, eio), eaten1 = t > b1 - 0.02, eaten2 = t > b2 - 0.02, wob = ring(t, h3, 9, 20, 3.4);
  return (
    <g>
      <Paint />
      <Set id="terrace" v={v} over={<><Lantern b={cl((v.z - 1.4) / 0.6)} x={1593} a={ring(t, h1, 34, 7, 0.9)} /><Lantern b={cl((v.z - 1.4) / 0.6)} x={325} a={sn(t, 4) * 0.6} /></>}>
        {(wide || D) && <Kid t={t} id={t > chef + 0.1 ? 'chefshock' : 'cheflaugh'} x={CX} y={CY} mood={t > ban + 0.35 ? 'sour' : t > chef + 0.1 ? 'shock' : t > p1 ? 'laugh' : 'calm'} was="shock" since={ban + 0.35} lx={t > ban + 0.35 ? 0 : t > chef ? 0 : 0.6} ly={t > chef + 0.1 && t < ban + 0.35 ? -0.9 : 0} dip={0.05 * bump(t, chef + 0.1, chef + 0.35) + (t < chef ? Math.abs(Math.sin(t * 9)) * 0.012 : 0)} seed={0.8}>
          {t > chef + 0.1 && <Peel t={t} x={510} y={mix(-34, 196, s1)} s={mix(1.25, 1.4, s1)} a={mix(-14, 0, s1) + ring(t, chef + 0.1, 16, 18, 4) + ring(t, ban + 0.05, 7, 20, 4)} />}
        </Kid>}
        {(wide || D) && <Counter x={CX} y={1010} />}
        <Gong t={t} x={GOX} y={1000} hit={h2} />
        <Bucket x={1172} y={1030} wob={wob * 0.5}>{t >= h3 && <Bottle x={0} y={-262} a={14 + wob * 2} s={0.95} />}</Bucket>
        {!close && <Kid t={t} id={duck ? 'kavyaduck' : 'kavyatray'} x={KX} y={KY} flip={flip && !duck} mood={duck ? (t > h3 + 0.15 && t < blue ? 'happy' : 'shock') : t > stop + 0.5 && t < p1 ? 'worry' : 'happy2'} was={duck ? 'shock' : 'happy2'} since={duck ? h3 + 0.15 : stop + 0.5} lx={duck ? (t < h2 ? 0.8 : D ? -0.8 : 0.8) : flip ? 0.8 : -0.8} ly={duck ? -0.5 : 0.1} dip={duck ? 0.06 * Math.exp(-(t - (D ? p2 : p1)) * 6) : 0} />}
        {!duck && <g><Mess t={t} x={palm[0]} y={palm[1] - 18} s={0.74} b1={eaten1} b2={eaten2} rose={1} a={ring(t, flip ? b2 : b1, 7)} wilt={flip ? 0.25 : 0} /><Tray x={palm[0]} y={palm[1] - 12} w={122} /></g>}
        {duck && <g><Tray x={duck && D ? 1085 : 835} y={1012} w={122} /><Mess t={t} x={D ? 1085 : 835} y={1006} s={0.7} b1 b2={D} a={D ? 9 : -9} /></g>}
        <Bin t={t} kind="green" x={gx} hop={jump} seed={0.1} {...g} />
        <Bin t={t} kind="blue" x={bx} hop={bj} seed={0.6} {...b} />
        {flying && <Bottle x={bot[0]} y={bot[1]} a={(t - p1) * 900} s={0.95} />}
        <Whack t={t} a={h1} x={LMP[0]} y={LMP[1]} r={95} /><Whack t={t} a={h2} x={GOX} y={845} r={130} /><Burst t={t} a={h3} x={1172} y={766} r={150} c="#dff4ff" n={12} drop d={0.7} />
        <Burst t={t} a={p1} x={m1[0] + 60} y={m1[1]} r={230} c="#e3f7c4" n={8} drop /><Burst t={t} a={p2} x={m2[0] - 60} y={m2[1]} r={230} c="#d8efff" n={8} drop />
        {D && t < chef + 0.1 && <Peel t={t} x={pl[0]} y={pl[1]} a={-(t - p2) * 640} s={0.85} />}
        <Whack t={t} a={chef + 0.1} x={hat[0]} y={hat[1]} r={90} />
      </Set>
      <Air t={t} />
    </g>
  );
};

/* 4  The mixed waste sits in the sun. The paper goes soggy. The smell gets worse. Here come the flies, with tiny napkins. "Delicious!" */
const Sun: React.FC<{t: number; x: number; y: number; r: number}> = ({t, x, y, r}) => (
  <g><Glow x={x} y={y} r={r * 3.4} c="#fff3a6" o={0.95} />
    <g transform={`translate(${x} ${y}) rotate(${t * 14})`}>{[...Array(12)].map((_, i) => <path key={i} d={`M${-r * 0.17} ${-r * 1.14}L0 ${-r * (1.55 + 0.1 * Math.sin(t * 6 + i))}L${r * 0.17} ${-r * 1.14}Z`} transform={`rotate(${i * 30})`} fill="#ffc832" stroke="#c9801c" strokeWidth={4} strokeLinejoin="round" />)}</g>
    <g transform={`translate(${x} ${y})`} stroke="#8a4c12" strokeWidth={5} strokeLinecap="round"><circle r={r} fill="#ffdc4a" stroke="#c9801c" /><circle cx={-r * 0.3} cy={-r * 0.3} r={r * 0.42} fill="#fff3a0" stroke="none" opacity={0.7} />{[-1, 1].map((d) => <g key={d}><path d={`M${d * r * 0.34 - r * 0.16} ${-r * 0.06}Q${d * r * 0.34} ${-r * 0.3} ${d * r * 0.34 + r * 0.16} ${-r * 0.06}`} fill="none" /><ellipse cx={d * r * 0.6} cy={r * 0.2} rx={r * 0.15} ry={r * 0.1} fill="#ff9a5a" stroke="none" /></g>)}<path d={`M${-r * 0.3} ${r * 0.18}Q0 ${r * 0.56} ${r * 0.3} ${r * 0.18}Z`} fill="#8e2a1c" /></g></g>
);
const S4: React.FC<T> = ({t}) => {
  const sun = wd(4, 'sun'), pap = wd(4, 'paper') - 0.2, sog = wd(4, 'soggy'), sm = wd(4, 'smell') - 0.1, wor = wd(4, 'worse'), here = wd(4, 'Here') - 0.15, land = wd(4, 'tiny') - 0.1, nap = wd(4, 'napkins') - 0.1, del = wd(4, 'Delicious');
  const M = 960, F = 1022, top = F - TOP, bw = top - 42, rim = bw - 108;
  const v = fly(t, [[L(4) - 0.4, 900, 280, 2], [wd(4, 'waste'), 890, 300, 1.9], [sun + 0.1, 960, 545, 1.9], [pap, 960, 545, 1.96], [sog, 960, 545, 2.15], [sm + 0.1, 960, 548, 2.2], [sm + 0.12, 960, 560, 1.16], [wor, 960, 556, 1.13], [land - 0.3, 960, 540, 1.1], [land - 0.28, 975, 584, 2.1], [land + 0.3, 985, 590, 2.3], [del, 1000, 600, 2.5], [LE(4) + 0.8, 1000, 600, 2.6]], 0.5);
  const wet = pr(t, pap + 0.1, sog + 0.7), wilt = pr(t, sog, sog + 0.8, back), st = pr(t, sm, wor + 0.6), ill = pr(t, sm + 0.3, wor + 0.2);
  const seats: [number, number, number, number][] = [[M - 118, rim - 48, 0, 0.86], [M + 8, bw - 268, 1, 0.92], [M + 128, rim - 48, 2, 0.86], [M + 196, top - 50, 3, 0.7], [M - 226, top - 50, 4, 0.7]];
  return (
    <g>
      <Paint />
      <Set id="terrace" v={v} over={<Sun t={t} x={850} y={250} r={64} />}>
        <Bin t={t} kind="green" x={GX - 45} seed={0.1} sick={ill} lean={-9 * ill} lx={0.8} smile={-0.7 * ill} brow={-0.5 * ill} lid={0.25 * ill} hr={ill > 0.3 ? {x: 44, y: -352, a: -24, f: OPEN} : undefined} />
        <Bin t={t} kind="blue" x={BX + 45} seed={0.6} sick={ill} lean={9 * ill} lx={-0.8} smile={-0.7 * ill} brow={-0.5 * ill} lid={0.25 * ill} hl={ill > 0.3 ? {x: -44, y: -352, a: 24, f: OPEN} : undefined} />
        <Trolley x={M} y={F} w={560} />
        <Mess t={t} x={M} y={bw - 74} s={1.08} wet={wet} rose={1} wilt={wilt} sq={-0.07 * wet + jolt(t, sog, 0.05)} />
        <Bowl x={M} y={bw} />
        {[-104, -30, 48, 116].map((q, i) => <Smell key={q} t={t} o={mix(0.82, 0.4, pr(t, land - 0.3, land))} x={M + q} y={bw - 170 - (i % 2) * 40} h={230 + (i % 3) * 60} p={cl(st * 1.5 - i * 0.14)} seed={i} w={34} />)}
        {t > pap - 0.6 && t < sm + 0.5 && [0, 1, 2].map((i) => <path key={i} d={`M${M - 60 + i * 60} ${bw - 330}q${Math.sin(t * 5 + i) * 14} -22 0 -44t0 -44`} fill="none" stroke="#ffb23e" strokeWidth={7} strokeLinecap="round" opacity={0.75 * bump(t, pap - 0.6, sm + 0.5)} />)}
        {/* the flies' own table */}
        <g transform={`translate(${M + 214} ${top}) scale(1.15)`} opacity={t > here ? 1 : 0}><g transform={`translate(0 ${-300 * (1 - pr(t, land - 0.2, land + 0.15, ei))})`} stroke={INK} strokeWidth={3.5}><path d="M34 0V-24" strokeWidth={6} /><path d="M10 -24H58L62 -10Q34 -2 6 -10Z" fill="url(#cloth)" /><path d="M34 -25V-38" stroke="#f79a86" strokeWidth={6} /><path d="M34 -40q-6 -7 0 -15q6 8 0 15Z" fill="#ffd23a" strokeWidth={2} /></g></g>
        {t > here && seats.map(([x, y, i, s]) => {
          const go = here + 0.1 + i * 0.13, p = pr(t, go, land + i * 0.06, eio), st0: P = [1500 + i * 70, 200 + i * 40], c: P = [mix(st0[0], x, p) + Math.sin(p * 9 + i) * 70 * (1 - p), mix(st0[1], y, p) - 60 * Math.sin(p * Math.PI)], nk = popIn(t, nap + i * 0.09, 0.25), yes = t > del - 0.1;
          return <Fly key={i} t={t} x={c[0]} y={c[1] - 9 * bump(t, del + i * 0.05, del + 0.3 + i * 0.05)} s={s} land={p > 0.97 ? 1 : 0} nap={nk} leg={i === 2} seed={i * 1.7} mood={yes ? 'bliss' : 'greedy'} lx={p < 1 ? -0.7 : i === 2 ? 0.6 : sn(t, 1.4, i)} ly={i === 2 && nk > 0 ? 0.9 : p < 1 ? 0.4 : 0.7} tie={['#e8695a', '#efb93c', '#4fb35c', '#4f9fe6', '#b0569b'][i]} talk={i === 1 || i === 3 ? talk(t, del, LE(4)) : 0} a={p < 0.97 ? -12 : sn(t, 0.8, i) * 3} />;
        })}
        {[0, 1, 2].map((i) => <Glint key={i} x={M + 12 + (i - 1) * 50} y={bw - 350 - (i % 2) * 14} r={20 * bump(t, del + 0.05 + i * 0.1, del + 0.6 + i * 0.1)} c="#fff" />)}
      </Set>
      <Air t={t} />
    </g>
  );
};

/* 5  So Kavya asks them. "I eat things that rot easily," says the green bin. To rot is to go soft, break down, and mix with the soil. */
const S5: React.FC<T> = ({t}) => {
  const ask = wd(5, 'asks'), I = wd(5, 'I'), rot = wd(5, 'rot'), says = wd(5, 'says'), dive = wd(5, 'To') - 0.12, soft = wd(5, 'soft') - 0.15, brk = wd(5, 'break') - 0.05, mx = wd(5, 'mix') - 0.05, soil = wd(5, 'soil');
  const v = t < I - 0.15 ? fly(t, [[L(5) - 0.4, 960, 620, 1.22], [ask, 900, 630, 1.35], [I, 860, 635, 1.42]], 0.4) : fly(t, [[I - 0.15, 690, 655, 1.7], [dive + 0.6, 675, 655, 1.78]], 0.4);
  const q = pr(t, dive, dive + 0.5, ei), w = fly(t, [[dive, 960, 760, 1.9], [soil, 960, 800, 2.3], [LE(5) + 0.8, 960, 800, 2.35]], 0.4);
  const A = t < I - 0.15, sf = pr(t, soft, soft + 0.55), hold = popIn(t, wd(5, 'things') - 0.1);
  const gr = 868, br = pr(t, brk, brk + 0.5, ei), sink = pr(t, mx, soil + 0.15);
  const sulk = A ? 1 - pr(t, ask, ask + 0.3) : 0;
  return (
    <g>
      <Paint />
      {q < 1 && (
        <Set id="terrace" v={v}>
          <Bin t={t} kind="green" x={GX} seed={0.1} open={talk(t, I, says - 0.15)} lx={A ? 0.8 : t > rot - 0.2 && t < rot + 0.6 ? 0.9 : t > rot + 0.6 ? 0 : 0.7} ly={A ? -0.1 : t > rot - 0.2 && t < rot + 0.6 ? -0.1 : 0} lid={0.4 * sulk} smile={A ? mix(0.6, -0.5, sulk) : 0.9} happy={t > rot + 0.65 && t < says + 0.4} sq={jolt(t, ask, 0.04)}
            hl={A ? undefined : {x: -60, y: -236 + Math.sin(t * 9) * 5 * cl(talk(t, I, says) * 9), a: 35, f: OPEN}} hr={hold > 0 && !A ? {x: 205, y: -350 - hold * 40, a: -4, f: ONE, th: -30} : undefined} />
          <Bin t={t} kind="blue" x={BX} seed={0.6} lx={A ? -0.8 : -0.9} lid={0.35} smile={-0.3} brow={0.2} />
          <Kid t={t} id="kavyaask" flip x={915} y={KY} mood={t > ask ? 'happy' : 'calm'} was="calm" since={ask} lx={-0.8} lean={-4 * pr(t, ask - 0.3, ask + 0.1, back)} dip={0.03 * pr(t, ask - 0.3, ask + 0.1)} />
          {hold > 0 && !A && <Leaf x={GX + 205 * BS} y={BY - 455 * BS - hold * 40} s={0.9 * hold} a={8 + sn(t, 1.6) * 7} c={t > rot + 0.2 ? 'dry' : 'fresh'} />}
          {t > rot && !A && <Glint x={GX + 235 * BS} y={BY - 520 * BS} r={26 * bump(t, rot + 0.1, rot + 0.8)} />}
        </Set>
      )}
      <Iris id="i5" x={spot(v, GX + 175, BY - 420)[0]} y={spot(v, GX + 175, BY - 420)[1]} p={q} c="#c9e58c">
        <Set id="roses" v={w} blur={0}>
          <radialGradient id="rich"><stop offset="0.3" stopColor="#3a2113" /><stop offset="1" stopColor="#3a2113" stopOpacity="0" /></radialGradient><ellipse cx={960} cy={gr + mix(34, 72, sink)} rx={mix(170, 330, sink)} ry={mix(20, 74, sink)} fill="url(#rich)" opacity={0.35 + 0.5 * sink} />
          {/* one leaf in three beats: soft, broken, gone into the soil */}
          <g transform={`translate(960 ${gr + 26})`}>
            {br <= 0 ? (
              <g transform={`rotate(${sf * 16 + ring(t, soft + 0.35, 6, 14, 4) + sn(t, 2.2) * 2 * (1 - sf)}) scale(${1 + sf * 0.22} ${1 - sf * 0.34}) skewX(${sf * -16})`}>
                <Leaf y={-134} s={1.4} c="fresh" /><g opacity={cl(sf * 1.3)}><Leaf y={-134} s={1.4} c="dry" /></g>
                {sf > 0.4 && [[-34, -170], [30, -110], [-10, -78], [36, -186]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11 * cl(sf * 2 - 0.8)} fill="#6a3a18" opacity={0.7} />)}
              </g>
            ) : [...Array(30)].map((_, i) => {
              // the same leaf, now in thirty pieces
              const col = i % 5, r = Math.floor(i / 5), cx0 = (col - 2) * 34, cy0 = -226 + r * 38, a0 = 16, p = cl(br * 1.3 - (5 - r) * 0.05), x1 = cx0 * 1.5 + (rnd(i * 5) - 0.5) * 70, y1 = -14 - (2.6 - Math.abs(col - 2)) * 13 * rnd(i * 3), X = mix(mix(cx0 + 40, x1, p), x1 * 1.6, sink), Y = mix(mix(cy0 * 0.66, y1, p * p), 30 + rnd(i * 9) * 80, sink), k = mix(mix(1, 0.72, p), 0.5, sink);
              return (
                <g key={i} transform={`translate(${X} ${Y}) rotate(${a0 + p * (rnd(i * 7) - 0.5) * 260}) scale(${k * 1.22} ${k * mix(0.66, 0.9, p)})`} opacity={1 - sink * 0.55}>
                  <clipPath id={`lf${i}`}><path d={`M${-17 - rnd(i) * 4} -19L${rnd(i * 2) * 8} -21L18 -17L${17 + rnd(i * 3) * 4} 18L${-rnd(i * 4) * 8} 21L-17 18Z`} /></clipPath>
                  <g clipPath={`url(#lf${i})`}><g transform={`translate(${-cx0} ${-cy0})`}><Leaf y={-134} s={1.4} c="dry" /></g></g>
                </g>
              );
            })}
          </g>
          {t > soil - 0.35 && <g><clipPath id="wup"><rect x={600} y={500} width={800} height={gr - 500 + 52} /></clipPath><g clipPath="url(#wup)"><Worm t={t} x={1160} y={mix(gr + 130, gr + 32, pr(t, soil - 0.35, soil, back))} s={1.05} flip wave={1} happy={t > soil + 0.15} /></g><path d={`M1040 ${gr + 56}Q1070 ${gr + 34} 1110 ${gr + 46}T1200 ${gr + 42}T1290 ${gr + 58}Q1160 ${gr + 74} 1040 ${gr + 56}Z`} fill="#6b4326" stroke="#4a2a16" strokeWidth={4} /></g>}
          <Burst t={t} a={brk + 0.35} x={960} y={gr + 10} r={130} c="#e0b27a" />
        </Set>
      </Iris>
      <Air t={t} n={16} />
    </g>
  );
};

/* 6  Fruit peels? Gulp. Dry leaves? Crunch, crunch. Eggshells? "Ooh. Crispy." */
const S6: React.FC<T> = ({t}) => {
  const peel = wd(6, 'peels') - 0.15, g1 = wd(6, 'Gulp'), dry = wd(6, 'Dry') - 0.05, c1 = wd(6, 'Crunch'), c2 = wd(6, 'crunch', 2) + 0.16, egg = wd(6, 'Eggshells') - 0.1, ooh = wd(6, 'Ooh'), cri = wd(6, 'Crispy') + 0.08;
  let v = fly(t, [[L(6) - 0.4, 720, 615, 1.45], [g1, 705, 630, 1.55], [c1, 700, 640, 1.6], [egg, 690, 642, 1.62], [ooh - 0.42, 690, 644, 1.64], [ooh - 0.4, 635, 602, 2.05], [ooh, 630, 602, 2.12], [LE(6) + 0.8, 625, 600, 2.2]], 0.4);
  for (const a of [c1, c2]) v = knock(v, t, a, 7, 0.3);
  const M = mouth(GX, BY, BS, 0.9), drop = g1 - 0.28, pp = cl((t - peel) / 0.55), pd = cl((t - drop) / 0.18);
  const e = kf(t, [[egg, 0], [egg + 0.35, 1]], back), near = pr(t, ooh - 0.5, ooh - 0.05), bite = pr(t, cri - 0.1, cri, lin);
  const ex = mix(150, 96, near), ey = mix(-300, -362, near) - (1 - e) * -160;
  const g: Partial<BinP> = t < egg - 0.05 ? {open: gape(t, peel + 0.25, g1, 1.05) + gape(t, dry + 0.35, c1, 1.05) + gape(t, c1 + 0.03, c2, 0.5), gulp: swallow(t, g1), lx: t < g1 ? 0.6 : t < c1 ? -0.5 : 0, ly: -0.7, happy: (t > g1 + 0.05 && t < g1 + 0.5) || t > c2, sq: jolt(t, g1, 0.1) + jolt(t, c1, 0.09) + jolt(t, c2, 0.09)}
    : t < ooh - 0.35 ? {lx: 0.7, ly: -0.1, wide: 1.08, smile: 1} : t < cri ? {happy: true, open: kf(t, [[ooh - 0.35, 0], [ooh, 0.34], [ooh + 0.3, 0.26], [cri - 0.05, 0.3], [cri, 0]], lin)} : {happy: true, smile: 1.1, sq: Math.sin(t * 46) * 0.014 * Math.exp(-(t - cri) * 3) + jolt(t, cri, 0.06), open: chew(t, cri + 0.12, cri + 0.5, 20) * 0.6};
  return (
    <g>
      <Paint />
      <Set id="terrace" v={v}>
        <Kid t={t} id={t > c2 ? 'kavyajoy' : 'kavyaask'} flip x={930} y={KY} mood={t > g1 ? 'happy' : 'happy2'} lx={-0.8} dip={0.02 * (bump(t, g1, g1 + 0.3) + bump(t, c2, c2 + 0.3))} />
        <Bin t={t} kind="green" x={GX} seed={0.1} {...g}
          hl={t > egg + 0.2 ? {x: -205, y: -420, a: 0, f: ONE, th: 50} : t > g1 && t < g1 + 0.5 ? {x: -60, y: -190, a: 30} : undefined}
          hr={t > egg - 0.05 ? {x: ex + 26, y: ey + 30, a: -50, f: TWO, th: 30} : undefined} />
        {/* peel, leaves, shell: one for each word */}
        {t > peel && pd < 1 && <Peel t={t} x={t < drop ? mix(700, 745, eo(pp)) : into([745, 430], M, pd)[0]} y={t < drop ? mix(40, 430, eo(pp)) - Math.sin(pp * Math.PI) * 30 + sn(t, 0.8) * 8 : into([745, 430], M, pd)[1]} a={t < drop ? pp * 380 : 20 - pd * 90} s={0.9 * (1 - pd * 0.35)} />}
        {t > dry && t < c1 - 0.02 && [0, 1, 2, 3, 4].map((i) => { const a = dry + i * 0.07, p = pr(t, a, a + 0.75, eio), f = cl((t - (c1 - 0.5) - i * 0.045) / 0.2), g_ = p * 5 + i * 1.3, R = 150 * (1 - p * 0.35); const w0: P = [mix(120, 350, p) + Math.cos(g_) * R * 0.6, mix(230, 430, p) + Math.sin(g_) * R * 0.5], w1 = into(w0, M, f, -1); return t < a || f >= 1 ? null : <Leaf key={i} x={w1[0]} y={w1[1]} a={g_ * 80} s={0.72 * (1 - 0.3 * f)} c="dry" />; })}
        {[c1, c2].map((a) => <g key={a}>{t > a && t < a + 0.6 && [...Array(9)].map((_, i) => { const p = (t - a) / 0.6; return <path key={i} d="M-9 -5L6 -9L10 5L-5 9Z" fill={i % 2 ? '#cf8234' : '#eeb25a'} stroke="#6a3a18" strokeWidth={3} transform={`translate(${M[0] + (rnd(i) - 0.5) * 420 * p} ${M[1] + 62 - Math.sin(p * 3) * 50 * rnd(i * 3) + 190 * p * p}) rotate(${i * 50 + p * 300})`} opacity={1 - p * 0.6} />; })}</g>)}
        {t > egg - 0.05 && t < cri + 0.02 && <Egg x={GX + ex * BS} y={BY + (ey - 8) * BS} a={-14 + sn(t, 1.2) * 3} s={0.62 * e} />}
        {t > cri && t < cri + 0.65 && [...Array(8)].map((_, i) => { const p = (t - cri) / 0.65; return <path key={i} d="M-10 -7L8 -10L11 5L-6 10Z" fill="#fbe9d2" stroke="#8a5f3e" strokeWidth={3} transform={`translate(${GX + 60 + (rnd(i + 3) - 0.4) * 330 * p} ${BY - 308 - Math.sin(p * 3) * 60 * rnd(i * 5) + 150 * p * p}) rotate(${p * 280 + i * 40})`} opacity={1 - p * 0.7} />; })}
        <Whack t={t} a={cri} x={GX + 84} y={BY - 312} r={62} c="#fff" />
        {[0, 1, 2, 3].map((i) => <Glint key={i} x={GX - 150 + i * 98} y={BY - 500 - (i % 2) * 34} r={30 * bump(t, cri + 0.1 + i * 0.07, cri + 0.8 + i * 0.07)} c="#fffbe0" />)}
      </Set>
      <Air t={t} n={16} />
    </g>
  );
};

/* 7  "I like paper, metal, glass and plastic," says the blue bin. "Clean and dry, please." Newspaper? Gulp. Tin can? Clang! But what is that, behind you? Ptooey! */
const S7: React.FC<T> = ({t}) => {
  const W = [wd(7, 'paper'), wd(7, 'metal'), wd(7, 'glass'), wd(7, 'plastic')], says = wd(7, 'says'), clean = wd(7, 'Clean') - 0.1, dryw = wd(7, 'dry'), news = wd(7, 'Newspaper'), g1 = wd(7, 'Gulp'), tin = wd(7, 'Tin') - 0.05, clang = wd(7, 'Clang'), but = wd(7, 'But') - 0.3, that = wd(7, 'that'), beh = wd(7, 'behind'), you = wd(7, 'you'), pt = wd(7, 'Ptooey');
  const eat = pt - 0.34, hopT = eat - 0.32, TT = 1062, TFY = 1016, up = pr(t, pt + 0.02, pt + 1.15, lin);
  let v = fly(t, [[L(7) - 0.4, 1290, 595, 1.46], [says, 1280, 602, 1.5], [clean - 0.1, 1290, 600, 1.55], [clean - 0.08, 1420, 572, 1.96], [news - 0.22, 1420, 570, 2.04], [news - 0.2, 1262, 620, 1.48], [news, 1250, 620, 1.5], [clang, 1240, 622, 1.52], [clang + 0.35, 1250, 622, 1.5], [but + 0.15, 1330, 640, 1.38], [that, 1350, 640, 1.36], [you, 1370, 640, 1.42], [pt, 1360, 630, 1.42], [pt + 0.24, 1360, 630, 1.44], [pt + 0.26, 1335, 415, 1.26], [pt + 0.8, 1330, 410, 1.24], [LE(7) + 0.8, 1320, 400, 1.22]], 0.4);
  v = knock(knock(v, t, clang, 18, 0.6), t, pt, 14);
  const M = mouth(BX, BY, BS, 0.9), items = [Paper, Can, Jar, Bottle] as React.FC<any>[], spin = 2.3;
  // juggled in the order he names them, then set down in a neat row
  const juggle = (i: number): P => { const g = t * spin * 2 + i * (Math.PI / 2); return [BX + Math.cos(g) * 215, 388 + Math.sin(g) * 78]; };
  const row = (i: number): P => [[TT - 112, TFY - TOP - 40], [TT - 24, TFY - TOP - 50], [TT + 58, TFY - TOP - 47], [TT + 132, TFY - TOP - 54]][i] as P;
  const clangW = ring(t, clang, 1, 60, 4.5), sneak = pr(t, but, beh + 0.02, lin), hop = cl((t - hopT) / (eat - hopT));
  const px = mix(1880, 1610, sneak), hush = bump(t, that - 0.15, that + 0.45);
  const b: Partial<BinP> = t < says + 0.55 ? {open: talk(t, L(7), says - 0.1), lx: Math.sin(t * spin * 2) * 0.4, ly: -0.6, smile: 1}
    : t < news - 0.2 ? {open: talk(t, clean + 0.1, wd(7, 'please') + 0.45), lx: t > wd(7, 'please') ? 0 : -0.7, ly: t > wd(7, 'please') ? 0 : 0.2, lid: 0.28, lean: 4 * bump(t, wd(7, 'please'), wd(7, 'please') + 0.6)}
      : t < tin ? {open: gape(t, news + 0.15, g1, 1), gulp: swallow(t, g1), lx: t < g1 ? -0.6 : 0, ly: t < g1 ? -0.5 : 0, happy: t > g1 + 0.03 && t < tin - 0.05, sq: jolt(t, g1, 0.09)}
        : t < but + 0.5 ? {open: gape(t, tin + 0.15, clang - 0.1, 1), lx: t < clang ? -0.5 : clangW * 2, ly: t < clang ? -0.6 : clangW, wide: t > clang ? 1.16 : 1, pup: t > clang ? 0.6 : 1, sq: jolt(t, clang, 0.12), lean: clangW * 6}
          : t < eat ? {lx: kf(t, [[beh + 0.05, -0.2], [beh + 0.4, 1]]), open: 0.95 * pr(t, hopT - 0.12, hopT + 0.1, back), smile: 0.7, pup: 1, brow: 0} : t < pt + 0.75 ? {...spit(t, pt, 0.32)} : {ly: -0.9};
  const py = mix(M[1] - 10, -150, up), sx7 = (u: number) => BX - 190 * eo(cl(u * 5)); // out to the side, then up: never over the eyes
  const things = (behind: boolean) => items.map((C, i) => {
          const a = W[i] - 0.12;
          if (t < a || behind !== t < says + 0.3) return null;
          const p = popIn(t, a), dn = pr(t, says + 0.1 + i * 0.08, says + 0.55 + i * 0.08, eio), j = juggle(i), r = row(i), pop = p > 1 ? p : p;
          let X = mix(j[0], r[0], dn), Y = mix(j[1], r[1], dn) - Math.sin(dn * Math.PI) * 90, A = (1 - dn) * Math.sin(t * 6 + i) * 24, S = pop * mix(0.92, 0.72, dn);
          if (i === 0 && t > news) { const q = cl((t - news) / (g1 - 0.13 - news)); if (q >= 1) return null; const e = into([r[0], r[1] - 170 * Math.sin(q * 2.4)], M, q, -1); X = e[0]; Y = e[1]; A = q * 360; }
          if (i === 1 && t > clean && t < news - 0.1) { const q = pr(t, clean, clean + 0.2) * (1 - pr(t, news - 0.3, news - 0.1)); X = mix(X, BX - 122, q); Y = mix(Y, BY - 330, q) ; S = mix(0.72, 0.8, q); }
          if (i === 1 && t > tin) { const q = cl((t - tin) / (clang - 0.14 - tin)); if (q >= 1) return null; const e = into([r[0], r[1] - 190 * Math.sin(q * 2.4)], M, q, -1); X = e[0]; Y = e[1]; A = q * 720; }
          return <C key={i} x={X} y={Y} a={A} s={S} shine={i === 1 ? bump(t, dryw, dryw + 0.7) : undefined} />;
        });
  return (
    <g>
      <Paint />
      <Set id="terrace" v={v} over={<><Lantern b={cl((v.z - 1.4) / 0.6)} x={1593} a={ring(t, clang, 13, 11, 1.6)} />{t > pt + 0.05 && <g opacity={cl((pt + 1.4 - t) * 2)}>{[...Array(16)].map((_, i) => <Glint key={i} x={sx7((up * i) / 16) + sn(t + i, 0.9) * 13} y={mix(M[1] - 10, py, i / 16)} r={(12 + 16 * rnd(i)) * cl(up * 16 - i)} c={i % 2 ? '#ffd23a' : '#fff'} />)}</g>}</>}>
        {t < but + 0.6 && <Kid t={t} id={t > clang ? 'kavyaduck' : 'kavyajoy'} x={820} y={KY} mood={t > clang ? 'shock' : 'happy'} lx={0.8} dip={t > clang ? 0.05 * Math.exp(-(t - clang) * 6) : 0} />}
        {t >= but + 0.6 && <Kid t={t} id="kavyaduck" x={820} y={KY} mood="shock" lx={0.9} />}
        <Trolley x={TT} y={TFY} w={330} />
        {things(true)}
        <Whack t={t} a={clang} x={BX} y={BY - 230} r={270} />{t > clang && t < clang + 0.7 && [0, 1, 2].map((i) => <ellipse key={i} cx={BX} cy={BY - 190} rx={150 + (t - clang) * 330 - i * 44} ry={130 + (t - clang) * 260 - i * 36} fill="none" stroke="#fff" strokeWidth={8} opacity={cl(1 - (t - clang) / 0.7) * 0.8} />)}
        <Bin t={t} kind="blue" x={BX} seed={0.6} {...b} gleam={bump(t, dryw, dryw + 0.6)}
          hl={t < says + 0.4 ? {x: -150 + Math.cos(t * 9) * 26, y: -430 + Math.sin(t * 9) * 24, a: -10} : t > clean && t < news - 0.15 ? {x: -140, y: -300, a: -8, f: TWO} : t > g1 && t < tin ? {x: 60, y: -190, a: -30} : undefined}
          hr={t < says + 0.4 ? {x: 150 + Math.cos(t * 9 + 2) * 26, y: -430 + Math.sin(t * 9 + 2) * 24, a: 10} : t > clean && t < news - 0.15 ? {x: -92 + Math.sin(t * 17) * 22, y: -336 + Math.cos(t * 17) * 14, a: -40, f: OPEN} : undefined} />
        {things(false)}
        {t > clean && t < news - 0.15 && <path d="M-34 -22Q0 -34 32 -20Q42 6 26 26Q-4 36 -32 22Q-42 0 -34 -22Z" transform={`translate(${BX - 92 * BS + Math.sin(t * 17) * 19 - 6} ${BY - 322 * BS + Math.cos(t * 17) * 12}) scale(.8)`} fill="url(#cloth)" stroke={INK} strokeWidth={5} />}
        {/* look behind you! */}
        {t > but && t < eat && <Peel t={t} eyes {...(hop > 0 ? {x: into([px, 925 - 330 * Math.sin(hop * 2.2)], M, hop)[0], y: into([px, 925 - 330 * Math.sin(hop * 2.2)], M, hop)[1], a: -hop * 300} : {x: px, y: 918 - Math.abs(Math.sin(sneak * 15)) * 15, a: Math.sin(sneak * 15) * 6})} s={1.1 - 0.35 * hop} step={sneak * 15} lx={hush > 0.2 ? 0 : -1} scared={t > beh + 0.35 ? 1 : 0} />}
        {hush > 0.25 && <g><Glove x={px + 4} y={900} a={-6} f={ONE} th={-60} s={0.5} /></g>}
        {t > pt && t < pt + 1.3 && <g transform={`translate(${sx7(up) + Math.sin(t * 40) * 5} ${py}) scale(${mix(1, 0.6, up)})`}><Peel t={t} eyes scared={1} a={180 + Math.sin(t * 30) * 6} s={0.95} ly={1} /></g>}
        <Burst t={t} a={pt} x={M[0]} y={M[1] - 10} r={260} c="#d8efff" n={9} drop />
      </Set>
      <Air t={t} n={16} />
    </g>
  );
};

/* 8 + 9: the game. Green is on the viewer's left, blue on the right */
const Peg: React.FC<{t: number; a: number; x: number; y: number; swing: number; children: any}> = ({t, a, x, y, swing, children}) => {
  const d = (1 - pr(t, a, a + 0.45, back)) * -420;
  return <g transform={`translate(${x} ${y - 420 + d}) rotate(${swing})`}><path d="M0 -500V352" stroke={INK} strokeWidth={9} /><path d="M0 -500V352" stroke="#e6c48d" strokeWidth={4.5} strokeDasharray="10 4" />{children}<g transform="translate(0 336)"><rect x={-9} y={-20} width={18} height={46} rx={5} fill="url(#wood)" stroke={INK} strokeWidth={4} /></g></g>;
};
const count = (t: number, w: number[]) => (t < w[0] - 0.08 ? null : t < w[1] - 0.08 ? THREE : t < w[2] - 0.08 ? TWO : ONE);
const nudge = (t: number, w: number[]) => w.reduce((s, a) => s + Math.exp(-Math.max(0, t - a) * 9) * (t > a ? 1 : 0), 0);
const S8: React.FC<T> = ({t}) => {
  const pt = wd(8, 'Point') - 0.12, left = wd(8, 'left'), gr = wd(8, 'green'), right = wd(8, 'right'), bl = wd(8, 'blue'), an = wd(8, 'An') - 0.1, W = [wd(8, 'Three'), wd(8, 'two'), wd(8, 'one')];
  const v = fly(t, [[L(8) - 0.4, 960, 560, 1.32], [pt, 960, 580, 1.12], [an, 960, 575, 1.14], [an + 0.5, 960, 545, 1.27], [W[2], 960, 540, 1.33], [LE(8) + 2.2, 960, 540, 1.37]], 0.4);
  const f = count(t, W), n = nudge(t, W), b = pr(t, W[0] - 0.1, W[2] + 0.1, eio), sw = Math.sin((t - an) * 3.1) * 21, ox = Math.sin((sw * Math.PI) / 180) * -1;
  const who = (g: number, on: number): Partial<BinP> => ({hop: 34 * Math.abs(Math.sin((t - on) * 11)) * (t > on - 0.05 && t < on + 0.55 ? 1 : 0), happy: t > on - 0.05 && t < on + 0.6});
  const L8 = (d: number, on: number): Partial<BinP> => t < an ? {lx: 0, ...who(d, on), hl: d > 0 && t > on - 0.05 && t < on + 0.6 ? {x: -190, y: -470 + Math.sin(t * 20) * 14, a: -14} : undefined, hr: d < 0 && t > on - 0.05 && t < on + 0.6 ? {x: 190, y: -470 + Math.sin(t * 20) * 14, a: 14} : undefined}
    : {lx: t > W[2] + 0.05 ? 0 : cl(-d * 0.7 + ox, -1, 1), ly: t > W[2] + 0.05 ? 0.1 : -0.55, ...beg(t, b, -d), sq: 0.045 * n + sn(t, 0.3) * 0.006 * b, hop: n * 22, hl: d > 0 && f ? {x: -196, y: -470, a: -6, f, th: 999} : undefined, hr: d < 0 && f ? {x: 196, y: -470, a: 6, f, th: 999} : undefined};
  return (
    <g>
      <Paint />
      <Set id="terrace" v={v} blur={0.25}>
        <Kid t={t} id={t < pt ? 'kavyathink' : t < an ? 'kavyapoint' : 'kavyathink'} x={KX} y={KY} mood={t < pt ? 'happy2' : t < an ? 'happy' : 'happy2'} lx={t < pt ? 0 : kf(t, [[left - 0.15, 0], [left, -0.9], [gr + 0.3, -0.9], [right - 0.1, 0.9], [bl + 0.3, 0.9], [an, 0]])} ly={t > an ? -0.4 : 0} lean={kf(t, [[left - 0.1, 0], [left + 0.1, 3.5], [gr + 0.3, 3.5], [right, -3.5], [bl + 0.3, -3.5], [an, 0]])} dip={0.02 * n} />
        <Bin t={t} kind="green" x={GX} seed={0.1} {...L8(-1, gr)} />
        <Bin t={t} kind="blue" x={BX} seed={0.6} {...L8(1, bl)} />
        {t > an && <Peg t={t} a={an} x={960} y={330} swing={sw}><Onion y={420} s={1.02} /></Peg>}
      </Set>
      <Air t={t} />
    </g>
  );
};
const S9: React.FC<T> = ({t}) => {
  const g = wd(9, 'Green'), an = wd(9, 'an') - 0.25, W = [wd(9, 'Three'), wd(9, 'two'), wd(9, 'one')], b = wd(9, 'Blue');
  const v = knock(knock(fly(t, [[L(9) - 0.4, 960, 540, 1.37], [g + 0.2, 900, 560, 1.42], [an, 940, 550, 1.36], [W[2], 960, 540, 1.38], [b + 0.2, 1010, 555, 1.44], [LE(9) + 1, 960, 560, 1.22]], 0.4), t, g + 0.24, 8), t, b + 0.24, 8);
  const Mg = mouth(GX, BY, BS, 0.9), Mb = mouth(BX, BY, BS, 0.9), swA = Math.sin((L(9) - 0.32 - (wd(8, 'An') - 0.1)) * 3.1) * 21, sw = Math.sin((t - an) * 3.1 + 2.6) * 21;
  const o0: P = [960 + Math.sin((-swA * Math.PI) / 180) * 420, -90 + Math.cos((swA * Math.PI) / 180) * 420], p1 = cl((t - g + 0.2) / 0.33), p2 = cl((t - b + 0.18) / 0.31), swB = Math.sin((b - 0.18 - an) * 3.1 + 2.6) * 21, o1: P = [960 + Math.sin((-swB * Math.PI) / 180) * 420, -90 + Math.cos((swB * Math.PI) / 180) * 420];
  const e1 = into(o0, Mg, p1, 1), e2 = into(o1, Mb, p2, -1), g1 = g + 0.24, g2 = b + 0.24, f = count(t, W), n = nudge(t, W), bg = pr(t, W[0] - 0.1, W[2] + 0.05), won = t > g2;
  const base = (d: number): Partial<BinP> => ({lx: cl(-d * 0.6 - Math.sin((sw * Math.PI) / 180), -1, 1), ly: -0.5, ...(t > W[0] - 0.1 ? beg(t, bg, -d) : {}), hop: n * 22, hl: d > 0 && f ? {x: -196, y: -470, a: -6, f, th: 999} : undefined, hr: d < 0 && f ? {x: 196, y: -470, a: 6, f, th: 999} : undefined});
  const green: Partial<BinP> = t < g1 ? {...beg(t, 1, 1), open: 1 - pr(t, g1 - 0.06, g1, lin)} : t < an + 0.35 ? {happy: true, gulp: swallow(t, g1), sq: jolt(t, g1, 0.1), hop: 30 * Math.abs(Math.sin((t - g1) * 9)) * cl((an - t) * 3), hr: {x: 190, y: -440 + Math.sin(t * 18) * 16, a: 6, f: FIST}} : t < b - 0.1 ? base(-1) : won ? {happy: true, hop: 26 * Math.abs(Math.sin((t - g2) * 9)), lx: 0.9, hl: {x: -60 + Math.sin(t * 22) * 22, y: -240, a: 50}, hr: {x: 60 - Math.sin(t * 22) * 22, y: -240, a: -50}} : {lx: 0.9, open: 0.2};
  const blue: Partial<BinP> = t < g1 ? {...beg(t, 1 - pr(t, g, g + 0.2), -1), lx: -0.9} : t < an + 0.35 ? {lx: -0.9, lid: 0.3, smile: 0.5, hl: {x: -30 + Math.sin(t * 20) * 18, y: -240, a: 50}, hr: {x: 40 - Math.sin(t * 20) * 18, y: -240, a: -50}} : t < b - 0.1 ? base(1) : t < g2 ? {open: 1.05 * (1 - pr(t, g2 - 0.06, g2, lin)), lx: -0.6, ly: -0.7} : {happy: true, gulp: swallow(t, g2), sq: jolt(t, g2, 0.1), hop: 30 * Math.abs(Math.sin((t - g2) * 9)), hl: {x: -190, y: -440 + Math.sin(t * 18) * 16, a: -6, f: FIST}};
  return (
    <g>
      <Paint />
      <Set id="terrace" v={v} blur={0.25}>
        {[[g1, GX], [g2, BX]].map(([a, x]) => <Whack key={a} t={t} a={a} x={x} y={BY - 330} r={250} />)}
        <Kid t={t} id={t < g1 ? 'kavyathink' : t < an + 0.35 ? 'kavyajoy' : t < g2 ? 'kavyathink' : 'kavyajoy'} x={KX} y={KY} mood={(t > g1 && t < an + 0.35) || won ? 'happy' : 'happy2'} lx={t < an ? -0.7 : t > b - 0.1 ? 0.7 : 0} ly={t > an + 0.35 && t < g2 ? -0.4 : 0} dip={0.03 * (bump(t, g1, g1 + 0.3) + bump(t, g2, g2 + 0.3))} />
        <Bin t={t} kind="green" x={GX} seed={0.1} {...green} />
        <Bin t={t} kind="blue" x={BX} seed={0.6} {...blue} />
        {t < g - 0.2 && <Peg t={99} a={0} x={960} y={330} swing={Math.sin((t - (wd(8, 'An') - 0.1)) * 3.1) * 21}><Onion y={420} s={1.02} /></Peg>}
        {t >= g - 0.2 && p1 < 1 && <Onion x={e1[0]} y={e1[1]} a={-p1 * 300} s={mix(1.02, 0.62, p1)} />}
        {t > an && t < b - 0.18 && <Peg t={t} a={an} x={960} y={330} swing={sw}><Bottle y={426} s={1.06} /></Peg>}
        {t >= b - 0.18 && p2 < 1 && <Bottle x={e2[0]} y={e2[1]} a={p2 * 330} s={mix(1.06, 0.62, p2)} />}
        {[[g1, GX], [g2, BX]].map(([a, x]) => <g key={a}>{[...Array(12)].map((_, i) => { const p = (t - a) / 1.2; return p <= 0 || p >= 1 ? null : <path key={i} d="M0 -13C12 -8 13 8 0 14C-13 8 -12 -8 0 -13Z" fill={i % 2 ? '#f4796d' : '#ffd23a'} stroke="#8e2a34" strokeWidth={2.5} transform={`translate(${x + (rnd(i) - 0.5) * 520 * eo(p)} ${BY - 480 - 230 * rnd(i * 3) * Math.sin(p * 2.6) + 260 * p * p}) rotate(${i * 40 + p * 400})`} opacity={cl((1 - p) * 3)} />; })}</g>)}
      </Set>
      <Air t={t} />
    </g>
  );
};

/* 10  But why so fussy? The green bin's food rots, and turns into compost. Compost is food for plants. */
const SOIL = 872;
const Ground: React.FC<T & {dark: number; feed: number; bloom: number}> = ({t, dark, feed, bloom}) => {
  const bits = React.useMemo(() => [...Array(150)].map((_, i) => [rnd(i * 3 + 2) * 2100 - 90, 910 + rnd(i * 7 + 1) * 720, 5 + rnd(i * 5) * 11, i]), []);
  const kinds: any[] = [Peel, Leaf, Onion, Leaf, Egg, Leaf];
  return (
    <g>
      <path d={`M-150 ${SOIL}${[...Array(30)].map((_, i) => `q37 ${i % 2 ? 9 : -9} 74 0`).join('')}V1800H-150Z`} fill="url(#soil)" stroke="#4f2f1b" strokeWidth={7} />
      <path d="M-150 1250Q300 1210 700 1260T1500 1240T2100 1260V1800H-150Z" fill="#5b3a26" opacity={0.6} />
      {bits.map(([x, y, r, i]) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.66} fill={i % 3 ? '#5e3a24' : '#c39a6c'} opacity={0.7} transform={`rotate(${i * 40} ${x} ${y})`} />)}
      <path d={`M-150 ${SOIL + 12}V${SOIL - 10}${[...Array(92)].map((_, i) => { const x = -150 + i * 25; return `L${x + 7 + rnd(i) * 5} ${SOIL - 26 - rnd(i * 3) * 20}L${x + 14 + rnd(i * 2) * 5} ${SOIL - 9}`; }).join('')}V${SOIL + 12}Q1500 ${SOIL + 22} 960 ${SOIL + 12}T-150 ${SOIL + 12}Z`} fill="#7fbf4d" stroke="#3f7a35" strokeWidth={5} strokeLinejoin="round" />
      {/* the pit */}
      <path d="M560 868C566 1080 590 1290 700 1336H1150C1262 1290 1284 1080 1290 868Z" fill="url(#soil2)" stroke="#33190d" strokeWidth={9} />
      <clipPath id="pit"><path d="M560 868C566 1080 590 1290 700 1336H1150C1262 1290 1284 1080 1290 868Z" /></clipPath>
      <g clipPath="url(#pit)">
        <path d={`M540 ${mix(905, 1000, dark)}Q700 ${mix(885, 985, dark)} 925 ${mix(902, 1004, dark)}T1310 ${mix(900, 992, dark)}V1360H540Z`} fill="#6b4526" /><path d={`M540 ${mix(905, 1000, dark)}Q700 ${mix(885, 985, dark)} 925 ${mix(902, 1004, dark)}T1310 ${mix(900, 992, dark)}V1360H540Z`} fill="#2f1a10" opacity={dark} />
        {[...Array(46)].map((_, i) => {
          const r = Math.floor(i / 9), K = kinds[i % 6], x = 604 + (i % 9) * 80 + (r % 2) * 30 + (rnd(i) - 0.5) * 30, y0 = 948 + r * 74, y = mix(y0, 1046 + r * 60, dark), k = cl(dark * 1.35 - (4 - r) * 0.06 - rnd(i * 5) * 0.16);
          return k >= 1 ? null : <g key={i} opacity={1 - k * k} transform={`translate(${x} ${y}) scale(${1 - 0.35 * k} ${1 - 0.6 * k})`}><K a={rnd(i * 3) * 300} s={0.66} /><ellipse rx={60} ry={52} fill="#4a2a16" opacity={k * 0.8} /></g>;
        })}
        {[...Array(130)].map((_, i) => <path key={i} d="M-9 -5L4 -9L10 3L-3 8Z" transform={`translate(${560 + rnd(i * 3) * 730} ${1012 + rnd(i * 7) * 320}) rotate(${i * 47}) scale(${(0.7 + rnd(i) * 0.9) * cl(dark * 2 - 0.8 - rnd(i * 9) * 0.3)})`} fill={['#6b4326', '#8a5a34', '#4a2a16', '#a3713f'][i % 4]} />)}
      </g>
      {/* the rose and its roots, which drink */}
      {[['M1420 876C1412 980 1380 1040 1300 1086C1240 1118 1180 1112 1130 1150', 17], ['M1420 880C1424 1010 1400 1120 1330 1190C1300 1216 1262 1220 1210 1250', 14], ['M1424 880C1440 1000 1500 1060 1560 1160', 13], ['M1392 1006C1350 1000 1300 990 1236 1030', 10]].map(([d, w]: any, i) => (
        <g key={i} fill="none" strokeLinecap="round"><path d={d} stroke="#5f3b1d" strokeWidth={w + 8} /><path d={d} stroke="#e7c795" strokeWidth={w} />
          {feed > 0 && i !== 2 && <path d={d} stroke="#ffe15a" strokeWidth={w + 5} strokeDasharray="3 78" strokeDashoffset={t * 190} opacity={feed} />}</g>
      ))}
      <Grow t={t} x={1420} y={SOIL + 4} h={mix(210, 300, bloom)} r={mix(24, 82, bloom)} seed={0.3} />
    </g>
  );
};
const S10: React.FC<T> = ({t}) => {
  const fus = wd(10, 'fussy'), dive = wd(10, 'The') - 0.3, rots = wd(10, 'rots'), turns = wd(10, 'turns'), comp = wd(10, 'compost'), C2 = wd(10, 'Compost', 2), food = wd(10, 'food', 2), pl = wd(10, 'plants');
  const v = fly(t, [[L(10) - 0.4, 960, 580, 1.2], [fus, 960, 590, 1.29], [dive + 0.3, 930, 600, 1.36]], 0.4), q = pr(t, dive, dive + 0.45, ei);
  const w = fly(t, [[dive, 930, 560, 1.15], [dive + 0.35, 930, 580, 1.15], [rots, 930, 1080, 1.3], [turns, 930, 1090, 1.42], [comp, 980, 960, 1.05], [C2, 985, 955, 1.06], [food, 1050, 930, 1.12], [LE(10) + 0.8, 1060, 925, 1.15]], 0.5);
  const sh = pr(t, L(10) + 0.05, fus - 0.1, back) * (1 - pr(t, fus + 0.6, fus + 0.8)), fall = cl((t - dive - 0.1) / (rots - dive - 0.25)), dark = pr(t, rots - 0.1, comp + 0.2, eio), stake = popIn(t, comp - 0.18, 0.4), bloom = pr(t, food, pl + 0.35, back);
  const s = fit('compost', 82, 330);
  return (
    <g>
      <Paint />
      {q < 1 && (
        <Set id="terrace" v={v}>
          <Kid t={t} id="kavyaask" x={KX - 20} y={KY} mood={t > fus ? 'happy' : 'calm'} lx={0.7} lean={2} />
          <Bin t={t} kind="green" x={GX} seed={0.1} lx={0.9} brow={-0.3} hop={10 * sh} hl={{x: mix(-178, -230, sh), y: mix(-168, -300, sh), a: mix(-168, -60, sh)}} hr={{x: mix(178, 230, sh), y: mix(-168, -300, sh), a: mix(168, 60, sh)}} smile={0.2} />
          <Bin t={t} kind="blue" x={BX} seed={0.6} lx={-0.9} brow={-0.3} hop={10 * sh} hl={{x: mix(-178, -230, sh), y: mix(-168, -300, sh), a: mix(-168, -60, sh)}} hr={{x: mix(178, 230, sh), y: mix(-168, -300, sh), a: mix(168, 60, sh)}} smile={0.2} />
        </Set>
      )}
      <Iris id="i10" x={spot(v, GX, 640)[0]} y={spot(v, GX, 640)[1]} p={q} c="#b8e08a">
        <g transform={`translate(960 540) scale(${w.z}) translate(${-w.cx} ${-w.cy})`}>
          <Pic id="roses" x={-96} y={-54} w={2112} />
          <Ground t={t} dark={dark} feed={pr(t, C2 + 0.1, food)} bloom={bloom} />
          {fall < 1 && [Peel, Leaf, Egg, Onion].map((K: any, i) => <K key={i} x={860 + i * 62 + sn(t, 1, i * 0.2) * 14} y={mix(120 - i * 90, 940 + (i % 2) * 26, fall * fall)} a={fall * 420 * (i % 2 ? -1 : 1)} s={0.8} />)}
          {t > rots - 0.1 && <><Beetle t={t} x={mix(650, 800, pr(t, rots, C2 + 1.5, lin))} y={1300} s={0.95} carry={<Leaf x={-10} y={-52} s={0.34} a={70} />} /><Worm t={t} x={1035} y={mix(1290, 1150, pr(t, turns, comp, eio))} s={0.95} wave={t > comp ? 1 : 0} happy={t > comp} /><Worm t={t} x={760} y={1180} s={0.72} seed={0.4} flip happy={t > turns} /></>}
          {/* the stake that names it */}
          {stake > 0 && (
            <g transform={`translate(742 ${SOIL + 30}) rotate(${ring(t, comp + 0.1, 4, 16, 4)}) translate(0 60) scale(${stake}) translate(0 -60)`} strokeLinejoin="round">
              <path d="M-15 -200V60L0 92L15 60V-200Z" fill="url(#wood)" stroke={INK} strokeWidth={6} />
              <path d="M-196 -262L176 -268L204 -206L178 -142L-196 -148Z" transform="translate(5 9)" fill="#2b1a10" opacity={0.22} /><path d="M-196 -262L176 -268L204 -206L178 -142L-196 -148Z" fill="#f3d9a4" stroke={INK} strokeWidth={7} />
              <path d="M-178 -240Q-60 -250 60 -242M-170 -166Q20 -156 160 -164" stroke="#c99a5c" strokeWidth={4.5} fill="none" />
              <Txt x={-6} y={-206 + s * 0.24} s={s} c="#4a2a14">compost</Txt>
            </g>
          )}
          <Burst t={t} a={comp + 0.1} x={742} y={SOIL} r={110} c="#c39a6c" />
          {bloom > 0.3 && <Sparks t={t} n={8} x={1290} y={490} w={280} h={260} c="#fff" r={18} />}
        </g>
      </Iris>
      <Air t={t} n={14} />
    </g>
  );
};

/* 11  The blue bin's food is made into new things. An old tin can become part of a bicycle. That is called recycling. */
const BELT = 850, MX = 940;
const Belt: React.FC<{off: number}> = ({off}) => (
  <g><rect x={-100} y={806} width={2120} height={72} fill="#8b8797" />{[...Array(37)].map((_, i) => { const x = ((((i * 60 + off) % 2220) + 2220) % 2220) - 130; return <path key={i} d={`M${x} 806L${x - 16} 878`} stroke="#6b6678" strokeWidth={6} />; })}<path d="M-100 806H2020" stroke="#5d5868" strokeWidth={5} /><rect x={-100} y={806} width={2120} height={10} fill="#a8a4b4" opacity={0.7} /><path d="M-100 878H2020" stroke="#57515f" strokeWidth={5} /></g>
);
const Notebook: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round"><rect x={-46} y={-62} width={92} height={124} rx={9} fill="url(#coral)" /><rect x={-26} y={-40} width={54} height={34} rx={5} fill="#fffaf0" strokeWidth={4} />{[-44, -16, 12, 40].map((q) => <path key={q} d={`M-56 ${q}H-38`} strokeWidth={8} />)}<path d="M36 -52V52" stroke="#ffc7ba" strokeWidth={5} /></g>;
const S11: React.FC<T> = ({t}) => {
  const made = wd(11, 'made'), nw = wd(11, 'new'), tin = wd(11, 'An') - 0.2, can = wd(11, 'can'), part = wd(11, 'part'), bike = wd(11, 'bicycle') - 0.05, that = wd(11, 'That') - 0.05, rec = wd(11, 'called') - 0.42;
  const speed = 215, off = (t - L(11)) * speed;
  const v0 = fly(t, [[L(11) - 0.4, 800, 600, 1.3], [made, 900, 610, 1.22], [nw + 0.4, 1080, 610, 1.25], [tin, 1060, 620, 1.25]], 0.4), v1 = fly(t, [[tin, 333, 712, 2.26], [can - 0.25, 335, 712, 2.26], [can + 0.35, 720, 620, 1.4], [part, 800, 610, 1.36], [bike, 1080, 600, 1.25], [bike + 0.5, 1400, 600, 1.55], [that - 0.1, 1410, 600, 1.6], [that + 0.35, 1070, 720, 1.38], [LE(11) + 0.8, 1070, 735, 1.42], [LE(11) + 2.3, 1070, 738, 1.44]], 0.4);
  const v = knock(t < tin ? v0 : v1, t, bike, 14), inn = part - 0.05; // the tin rides in at `inn`
  // the word is painted: the bicycle ducks, jumps for joy on its back wheel, rings, and lands with a bounce; then all is calm, so the word can be read
  const h = LE(11) + 0.35, land = h + 0.5, hop = t > h && t < land ? Math.sin(((t - h) / 0.5) * Math.PI) : 0, duck = 0.1 * bump(t, h - 0.25, h + 0.05) + (t > land ? 0.1 * Math.exp(-(t - land) * 7) * Math.cos((t - land) * 22) : 0);
  const cx = MX - 150 - (inn - t) * speed, work = t < tin ? pr(t, made - 0.3, made) * (1 - pr(t, nw + 0.3, nw + 0.5)) * 0.8 : Math.max(pr(t, inn, inn + 0.1) * (1 - pr(t, bike, bike + 0.15)), 0.5 * bump(t, land - 0.02, land + 0.4));
  const bx = mix(MX + 60, 1440, pr(t, bike - 0.05, bike + 0.55, eo)), rolled = ((bx - MX) / 70) * 57, pw = pr(t, rec, rec + 0.62, lin), sz = fit('recycling', 104, 440), rx = mix(728, 1200, pw);
  return (
    <g>
      <Paint />
      <Set id="recycling" v={v} blur={0} over={<Belt off={off} />}>
        {t < tin && [[Paper, 0], [Bottle, 0.62], [Jar, 1.24], [Can, 1.86], [Paper, 2.48]].map(([K, d]: any, i) => { const x = 330 + off - d * speed + 160; return x > MX - 120 || x < -150 ? null : <K key={i} x={x} y={BELT - 62 - (i === 0 || i === 4 ? -12 : 0)} s={0.92} a={sn(t, 0.7, i * 0.3) * 3} />; })}
        {t < tin && ([[Notebook, nw - 0.35], [Jar, nw + 0.15]] as any).map(([K, a]: any, i: number) => t < a ? null : <g key={i}><K x={MX + 120 + (t - a) * speed * 1.35} y={BELT - 62 - 90 * bump(t, a, a + 0.35)} s={0.95 * popIn(t, a)} /><Glint x={MX + 160 + (t - a) * speed * 1.35} y={BELT - 130} r={34 * bump(t, a + 0.1, a + 0.7)} /></g>)}
        {t >= tin && t < bike + 0.02 && cx < MX - 100 && <g transform={`translate(${cx} ${BELT - 78 - Math.abs(Math.sin(t * 8)) * 9})`}><Can t={t} s={1.25 - 0.45 * pr(t, inn - 0.1, inn + 0.1)} face={t > can ? 'hope' : 'worry'} lx={t > can ? 1 : -0.2} a={Math.sin(t * 8) * 5} /></g>}
        {t > bike - 0.06 && <Bicycle t={t} x={bx} y={BELT + 12} s={1.02 * popIn(t, bike - 0.06, 0.3)} roll={rolled} bar={bump(t, bike + 0.45, bike + 1.2)} ringing={(t > bike + 0.5 && t < bike + 1.1) || (t > h && t < h + 0.75) ? 1 : 0} hop={hop} duck={duck} />}
        <Machine t={t} x={MX} y={BELT + 16} work={work} melt={t > inn && t < bike + 0.1 ? 0.001 + pr(t, inn + 0.1, bike - 0.1) : 0} />
        <Burst t={t} a={bike - 0.02} x={MX + 230} y={BELT - 140} r={200} c="#fff" n={13} />
        {t > inn && t < bike && [0, 1, 2].map((i) => <Glint key={i} x={MX - 110 + i * 105} y={BELT - 600 - ((t * 200 + i * 40) % 90)} r={24} c="#fff" />)}
        {/* painted on the belt's side by a roller */}
        <clipPath id="paintw"><rect x={700} y={930} width={Math.max(0, rx - 700)} height={160} /></clipPath>
        {pw > 0 && <g clipPath="url(#paintw)"><Txt x={965} y={1010 + sz * 0.27} s={sz} c="#1f5fa8">recycling</Txt></g>}
        {pw > 0 && t < rec + 1.0 && <g transform={`translate(${rx + 12} ${mix(1008, 1008, 0) + Math.sin(t * 26) * (pw < 1 ? 12 : 0)}) translate(${pr(t, rec + 0.66, rec + 1, ei) * 300} ${pr(t, rec + 0.66, rec + 1, ei) * 260})`} stroke={INK} strokeWidth={5} strokeLinejoin="round"><path d="M0 0H44V60L30 96" fill="none" strokeWidth={9} /><rect x={-17} y={-52} width={34} height={104} rx={12} fill="#3a82cf" /><path d="M-7 -40V34" stroke="#a9d3f7" strokeWidth={6} /></g>}
        {t > rec + 0.7 && [0, 1, 2].map((i) => <Glint key={i} x={790 + i * 180} y={960 + (i % 2) * 14} r={24 * bump(t, rec + 0.7 + i * 0.12, rec + 1.3 + i * 0.12)} />)}
      </Set>
      <Air t={t} n={16} />
    </g>
  );
};

/* 12  Mix them up, and both jobs get much harder. Keep them apart, and look. No mountain. No smell. The flies want their money back. */
const S12: React.FC<T> = ({t}) => {
  const split = wd(12, 'and') - 0.12, jobs = wd(12, 'jobs'), hard = wd(12, 'harder'), keep = wd(12, 'Keep') - 0.15, ap = wd(12, 'apart'), look = wd(12, 'look') - 0.15, mo = wd(12, 'mountain'), sm = wd(12, 'No', 2) - 0.1, smell = wd(12, 'smell'), fl = wd(12, 'The') - 0.12, want = wd(12, 'want'), mon = wd(12, 'money'), bk = wd(12, 'back');
  const M = 960, F = 1022, bw = F - TOP - 42, A = t < split, B = t >= split && t < keep, D = t >= keep && t < fl;
  const swirl = pr(t, L(12) - 0.1, split, lin), hit = jobs - 0.05, hit2 = hard - 0.05, hx = 700 + 0;
  const v = A ? fly(t, [[L(12) - 0.4, 960, 600, 1.7], [split, 960, 590, 1.95]], 0.4) : t < look ? fly(t, [[keep, 960, 590, 1.36], [look, 960, 600, 1.42]], 0.4) : fly(t, [[look, 960, 540, 1.03], [mo + 0.3, 960, 548, 1.04], [fl, 960, 552, 1.09]], 0.4);
  const u = fly(t, [[fl, 960, 470, 1.75], [mon, 940, 470, 2], [bk, 960, 470, 1.8], [LE(12) + 0.8, 1000, 470, 1.7]], 0.5);
  const W2 = t >= look, nIt = 14, sniff = bump(t, sm, smell + 0.7), shake = t > want + 0.1 && t < mon + 0.45 ? Math.sin(t * 34) * 9 : 0, turn = pr(t, want - 0.05, want + 0.2, back);
  return (
    <g>
      <Paint />
      {A && (
        <Set id="terrace" v={v}>
          <Trolley x={M} y={F} w={420} />
          {[...Array(9)].map((_, i) => { const g = t * 9 + i * 0.7, K = KIT[i % 8]; return <K key={i} x={M + Math.cos(g) * 170 * (1 - swirl * 0.3)} y={bw - 230 + Math.sin(g) * 66} a={g * 60} s={0.72} />; })}
          <Mess t={t} x={M} y={bw - 74} s={1.02} wet={0.6} a={Math.sin(t * 30) * 3} /><Bowl x={M} y={bw} a={Math.sin(t * 30) * 2} />
        </Set>
      )}
      {B && (
        <g>
          <clipPath id="hl"><path d="M0 0H1020L900 1080H0Z" /></clipPath><clipPath id="hr"><path d="M1020 0H1920V1080H900Z" /></clipPath>
          <g clipPath="url(#hl)"><g transform={`translate(480 540) scale(1.25) translate(${-hx - 40} -1130)`}>
            <Ground t={t} dark={1} feed={0} bloom={0} />
            <Worm t={t} x={600} y={1190} s={1.5} bonk={bump(t, hit, hit + 0.3) + bump(t, hit2, hit2 + 0.3)} /><Worm t={t} x={900} y={1290} s={0.9} flip seed={0.5} />
            <Bottle x={792 + ring(t, hit, 9, 40, 8)} y={1128} a={-24} s={1.45} /><Can x={930} y={1010} a={40} s={1} />
            <Whack t={t} a={hit} x={735} y={1140} r={70} /><Whack t={t} a={hit2} x={735} y={1140} r={70} />
          </g></g>
          <g clipPath="url(#hr)"><g transform={`translate(1440 560) scale(1.12) translate(${-MX} -610)`}>
            <Pic id="recycling" x={-96} y={-54} w={2112} /><Belt off={t < hit ? (t - split) * 200 : Math.sin(t * 40) * 5} />
            <Machine t={t} x={MX} y={BELT + 16} work={t > hit ? 0.9 : 0.3} mood={t > hit ? 'choke' : 'ok'} />
            <g transform={`translate(${MX - 190} ${BELT - 70}) rotate(${Math.sin(t * 30) * 7 * (t > hit ? 1 : 0)})`}><Paper wet={0.8} s={1.05} a={-20} /></g><Peel x={MX + 14} y={BELT - 118 + ring(t, hit, 12, 30, 5)} s={1.1} a={8} t={t} old={1} />
            {t > hit && [0, 1, 2, 3].map((i) => <path key={i} d="M0 -14C7 -4 9 2 9 6A9 9 0 0 1 -9 6C-9 2 -7 -4 0 -14Z" transform={`translate(${MX - 200 + i * 130} ${BELT - 480 + ((t * 260 + i * 70) % 190)}) scale(1.3)`} fill="#bfe6ff" stroke="#5d9fc4" strokeWidth={3} />)}
          </g></g>
          <path d="M1020 0L900 1080" stroke="#fff" strokeWidth={20} />
        </g>
      )}
      {D && (
        <Set id="terrace" v={v}>
          {W2 && <Clock t={t} x={960} y={345} h={5.94} r={78} a={sn(t, 3.2)} />}
          {W2 && <><Kid t={t} id="cheflaugh" x={CX} y={CY} mood={t > sm ? 'happy' : 'laugh'} was="laugh" since={sm} lx={0.5} dip={0.012 * Math.abs(Math.sin(t * 8)) - 0.02 * sniff} seed={0.8} /><Counter x={CX} y={1010} /></>}
          {t > sm - 0.2 && <g transform={`translate(${CX + 122} 748) scale(${popIn(t, sm - 0.2)})`}><Bouquet t={t} /></g>}
          {W2 && <Kid t={t} id="kavyajoy" x={KX} y={KY} mood={t > look ? 'happy' : 'happy2'} lx={kf(t, [[keep, -0.6], [ap, 0.6], [look, 0]])} dip={0.03 * bump(t, look, look + 0.3)} />}
          {!W2 && <Trolley x={M} y={F} w={420} />}
          {!W2 && <Mess t={t} x={M} y={bw - 74} s={1.02 * (1 - pr(t, keep, look - 0.1, lin))} />}
          {!W2 && <Bowl x={M} y={bw} />}
          <Bin t={t} kind="green" x={GX} seed={0.1} open={t < look ? 0.8 : 0} happy={t > look && !(sniff > 0.1)} lx={0.6} lid={sniff * 0.9} sq={0.03 * sniff + (t < look ? Math.sin(t * 26) * 0.02 : 0)} smile={1} />
          <Bin t={t} kind="blue" x={BX} seed={0.6} open={t < look ? 0.8 : 0} happy={t > look && !(sniff > 0.1)} lx={-0.6} lid={sniff * 0.9} sq={0.03 * sniff + (t < look ? Math.sin(t * 26 + 1) * 0.02 : 0)} smile={1} />
          {/* two neat streams: what rots to the left, what can be made new to the right */}
          {[...Array(nIt)].map((_, i) => { const g = i % 2 === 0, n = i >> 1, K: any = g ? [Peel, Leaf, Onion, Egg][n % 4] : [Paper, Can, Jar, Bottle][n % 4], a = keep + 0.1 + n * 0.12, p = cl((t - a) / 0.42), m0 = mouth(g ? GX : BX, BY, BS, 0.8), e = into([mix(M, m0[0], p * 0.3), bw - 150 - Math.sin(p * 2.6) * 150], m0, p, g ? 1 : -1); return p <= 0 || p >= 1 || t >= look ? null : <K key={i} x={e[0]} y={e[1]} a={p * (g ? -300 : 300)} s={mix(0.76, 0.52, p)} />; })}
          {t > look && <><Sparks t={t} n={9} x={420} y={90} w={1100} h={330} c="#fff" r={24} /><Sparks t={t} n={7} x={420} y={1015} w={1150} h={40} c="#fff" r={20} /></>}
          {t > look && t < look + 1.1 && <rect x={-400 + pr(t, look, look + 1.1, lin) * 2700} y={-60} width={190} height={1250} fill="url(#sweep)" transform="skewX(-14)" />}
        </Set>
      )}
      {t >= fl && (
        <Set id="terrace" v={u}>
          {/* the bad evening of five flies */}
          {[0, 1, 2, 3].map((i) => <Fly key={i} t={t} x={1180 + i * 135 + pr(t, bk, bk + 1.6, ei) * 260} y={430 + (i % 2) * 34} s={0.82} mood={i % 2 ? 'cross' : 'sad'} seed={i * 1.3} lx={-0.9} ly={0.2} tie={['#efb93c', '#4fb35c', '#4f9fe6', '#b0569b'][i]} hold={<g><path d="M22 10L36 44" stroke={INK} strokeWidth={6} fill="none" /><Suitcase x={38} y={74} s={0.8} /><path d="M-22 10L-34 34" fill="none" strokeWidth={6} /></g>} />)}
          <Fly t={t} x={890} y={440 - 12 * bump(t, bk, bk + 0.25)} s={1.75} mood={t > mon + 0.2 ? 'cross' : 'sad'} lx={t > mon - 0.1 ? 0 : 0.2} ly={t > mon - 0.1 ? 0 : 0.8} seed={0.4} talk={talk(t, want, LE(12)) * 0.8}
            hold={<g><path d="M24 10Q46 6 52 -4M-24 10Q-34 34 -14 44" stroke={INK} strokeWidth={6} fill="none" /><g transform={`translate(66 ${-8}) rotate(${turn * 168 + shake})`}><Purse open={turn} y={-10} s={0.62} /></g></g>} />
          {t > mon - 0.1 && t < mon + 1.4 && (() => { const p = (t - mon + 0.1) / 1.3; return <g transform={`translate(${1010 + Math.sin(p * 11) * 26} ${mix(480, 690, p)}) scale(1.7)`} opacity={cl((1 - p) * 4)}><path d="M0 0C-14 -16 -28 -8 -16 4C-26 14 -8 18 0 4C8 18 26 14 16 4C28 -8 14 -16 0 0Z" fill="#e9dcc0" stroke={INK} strokeWidth={3} transform={`scale(${Math.abs(Math.cos(t * 16)) * 0.7 + 0.3} 1)`} /></g>; })()}
        </Set>
      )}
      <Air t={t} n={16} />
    </g>
  );
};
const Bouquet: React.FC<T> = ({t}) => <g><path d="M-8 0Q-14 -40 -30 -66M0 0V-80M8 0Q14 -40 30 -62" stroke="#3f7a35" strokeWidth={8} fill="none" /><Rose t={t} x={-32} y={-78} r={27} c="rosey" /><Rose t={t} x={32} y={-74} r={27} /><Rose t={t} x={0} y={-98} r={31} /><path d="M-20 14Q-30 -14 -14 -28H14Q30 -14 20 14Z" fill="url(#glass)" stroke={INK} strokeWidth={5} /></g>;

/* 13  Months later, the compost has fed the roses. The chef now needs a helmet. */
const Hedge: React.FC<{y: number}> = ({y}) => (
  <g>{[...Array(34)].map((_, i) => { const x = -120 + i * 66, r = 44 + rnd(i) * 10; return <g key={i}><circle cx={x} cy={y + rnd(i * 3) * 16} r={r} fill="#5fa344" stroke="#3a6d30" strokeWidth={5} /></g>; })}<rect x={-160} y={y + 6} width={2240} height={46} fill="#5fa344" />{[...Array(70)].map((_, i) => <path key={i} d="M-15 0Q0 -15 15 0Q0 9 -15 0Z" transform={`translate(${-100 + rnd(i * 3) * 2100} ${y - 26 + rnd(i * 7) * 66}) rotate(${i * 53})`} fill={i % 2 ? '#93cc5e' : '#4a8a3a'} />)}</g>
);
const S13: React.FC<T> = ({t}) => {
  const mo = wd(13, 'Months'), comp = wd(13, 'compost'), fed = wd(13, 'fed') - 0.1, ros = wd(13, 'roses'), chef = wd(13, 'chef') - 0.12, needs = wd(13, 'needs'), hel = wd(13, 'helmet'), b2 = hel + 0.42;
  let v = fly(t, [[L(13) - 0.4, 960, 620, 1.2], [comp, 960, 640, 1.24], [fed, 960, 620, 1.18], [ros + 0.2, 960, 545, 1.04], [chef - 0.1, 985, 485, 1.24], [needs, 980, 455, 1.27], [hel, 980, 452, 1.26], [LE(13) + 1, 975, 452, 1.24]], 0.4);
  v = knock(knock(v, t, chef + 0.05, 14), t, hel - 0.05, 9);
  const g = pr(t, fed, ros + 0.25, back), y = (t - L(13) + 0.3), HY = 806, X = 960, K1 = 0.34, FY = 918;
  const dipR = (a: number) => (t < a - 0.35 || t > a + 0.9 ? 0 : t < a ? pr(t, a - 0.35, a, ei) : 1 - pr(t, a + 0.06, a + 0.7, eio)), lean = Math.max(dipR(chef + 0.05), dipR(b2)), hit1 = chef + 0.05;
  const shock = t > hit1, helm = pr(t, hel - 0.4, hel - 0.05, ei);
  // the big one: its flower comes down exactly on the hat
  const hatTop = at('chefshock', X, FY, [510, 20], false, K1), bigR = 132, up: P = [1390, 205], dn: P = [hatTop[0] + 42, hatTop[1] - (t > hel ? 112 : 84)], sway = sn(t, 2.8) * 14 * (1 - lean), hx = mix(up[0], dn[0], lean) + sway, hy = mix(up[1], dn[1], lean) - Math.sin(lean * Math.PI) * 50, hgt = g, sx = 1450;
  const F: P = [mix(sx, hx, hgt), mix(HY + 30, hy, hgt)], stem = `M${sx} ${HY + 60}C${sx + 40 * g} ${mix(HY, 520, g)} ${mix(sx, F[0] + 190, g)} ${F[1] + 110 * g} ${F[0] + 20} ${F[1] + 20}`;
  const season = (a: number, d: number) => bump(t, a, a + d);
  return (
    <g>
      <Paint />
      <Set id="roses" v={v} blur={0}>
        {/* months go by */}
        <rect x={-200} y={-200} width={2400} height={1100} fill="#ffb45a" opacity={0.3 * season(L(13) - 0.35, 0.8)} /><rect x={-200} y={-200} width={2400} height={1100} fill="#6fa8dc" opacity={0.36 * season(mo + 0.1, 0.8)} />
        {t < fed && [...Array(7)].map((_, i) => <g key={i} transform={`translate(${((y * 1500 + i * 420) % 2900) - 450} ${308 + (i % 3) * 70}) scale(${0.7 + rnd(i) * 0.4})`} fill="#fff" opacity={0.92}><g fill="#c9dff0" transform="translate(4 9)"><ellipse rx={150} ry={34} /><ellipse cx={40} cy={-40} rx={76} ry={52} /></g><ellipse rx={150} ry={34} /><ellipse cx={-46} cy={-30} rx={64} ry={42} /><ellipse cx={40} cy={-40} rx={76} ry={52} /></g>)}
        {season(mo + 0.1, 0.8) > 0.1 && [...Array(50)].map((_, i) => <path key={i} d="M0 0l-10 40" transform={`translate(${rnd(i) * 1920} ${(rnd(i * 3) * 900 + t * 1500) % 900})`} stroke="#d9efff" strokeWidth={5} strokeLinecap="round" opacity={season(mo + 0.1, 0.8)} />)}
        {t < fed && [...Array(14)].map((_, i) => <Leaf key={i} x={((rnd(i) * 1900 + y * 900) % 2100) - 80} y={260 + rnd(i * 3) * 480 + sn(t, 1, i) * 50} a={t * 300 + i * 40} s={0.34} c="dry" />)}
        {/* compost at their feet, and what it does */}
        <path d="M240 1032Q420 912 640 916T1100 908T1500 918Q1660 940 1720 1032Q960 1060 240 1032Z" fill="#3a2114" opacity={0.9} />{[...Array(60)].map((_, i) => <path key={i} d="M-9 -5L4 -9L10 3L-3 8Z" transform={`translate(${380 + rnd(i * 3) * 1200} ${950 + rnd(i * 7) * 76}) rotate(${i * 47}) scale(${0.8 + rnd(i)})`} fill={i % 2 ? '#8a5a34' : '#6b4326'} />)}
        <Grow t={t} x={330} y={HY + 60} h={mix(90, 560, g)} r={mix(20, 118, g)} bend={70 * g} seed={0.1} w={mix(0.6, 1.4, g)} c="rosey" />
        <Grow t={t} x={630} y={HY + 60} h={mix(80, 400, g)} r={mix(18, 88, g)} bend={-50 * g} seed={0.5} w={mix(0.6, 1.2, g)} />
        <Grow t={t} x={1720} y={HY + 60} h={mix(90, 520, g)} r={mix(20, 108, g)} bend={-30 * g} seed={0.8} w={mix(0.6, 1.3, g)} c="rosey" />
        <Whack t={t} a={hit1} x={hatTop[0]} y={hatTop[1]} r={100} c="#ffb9a8" /><Whack t={t} a={hel - 0.05} x={X} y={hatTop[1] - 20} r={150} c="#fff" /><Whack t={t} a={b2} x={X} y={hatTop[1] - 40} r={130} c="#ffb9a8" />
        <Kid t={t} id={shock ? 'chefshock' : 'cheflaugh'} x={X} y={FY} k={K1} mood={shock ? (t > hel + 0.05 ? 'happy' : 'shock') : 'happy'} was="shock" since={hel + 0.05} lx={shock ? 0 : 0.5} ly={shock && t < hel ? -0.9 : t > b2 - 0.3 ? -0.5 : 0} dip={0.12 * Math.exp(-Math.max(0, t - hit1) * 6) * (shock ? 1 : 0) + 0.03 * bump(t, hel - 0.05, hel + 0.2) + 0.025 * bump(t, b2, b2 + 0.25)} seed={0.8}>
          {helm > 0 && <Helmet x={510} y={mix(-900, 262, helm)} hit={bump(t, hel - 0.05, hel + 0.2) + bump(t, b2, b2 + 0.25)} />}
        </Kid>
        <g strokeLinecap="round" fill="none"><path d={stem} stroke="#2f5226" strokeWidth={mix(16, 36, g)} /><path d={stem} stroke="#5b9a43" strokeWidth={mix(9, 26, g)} /><path d={stem} stroke="#a6cf5c" strokeWidth={7 * g} transform="translate(-6 0)" /></g>
        {[[0.2, 1], [0.4, -1]].map(([q, d], i) => <Leaf key={i} x={sx + d * 60 * g} y={mix(HY + 20, 560 + i * 110, g)} a={d * 60} s={1.1 * g} c="fresh" />)}
        <Rose t={t} x={F[0]} y={F[1]} r={mix(24, bigR, g) * (1 + 0.06 * (bump(t, hit1, hit1 + 0.2) + bump(t, b2, b2 + 0.2)))} a={mix(20, -24, lean)} />
        <Hedge y={HY + 74} />{t > comp - 0.25 && [[470, 0.2, false], [1330, 0.5, true]].map(([x, d, f]: any) => <g key={x}><clipPath id={`w${x}`}><rect x={x - 200} y={700} width={400} height={290} /></clipPath><g clipPath={`url(#w${x})`}><Worm t={t} x={x} y={mix(1080, 966, popIn(t, comp - 0.2 + d * 0.4))} s={0.95} flip={f} wave={1} happy seed={d} /></g><path d={`M${x - 120} 990Q${x} 966 ${x + 120} 990Q${x} 1010 ${x - 120} 990Z`} fill="#4a2a16" /></g>)}{t > comp && t < ros + 0.2 && [...Array(16)].map((_, i) => { const p = ((t - comp) * 1.5 + rnd(i)) % 1; return <Glint key={i} x={[330, 630, 1450, 1720][i % 4] + (rnd(i * 3) - 0.5) * 90 * (1 - p)} y={mix(1000, 780, p)} r={20 * Math.sin(p * Math.PI)} c="#ffe15a" />; })}
        {t > hit1 && [...Array(7)].map((_, i) => { const p = (t - hit1) / 1.2; return p >= 1 ? null : <path key={i} d="M0 -15C14 -9 15 9 0 16C-15 9 -14 -9 0 -15Z" fill="#f4796d" stroke="#8e2a34" strokeWidth={3} transform={`translate(${X + (rnd(i) - 0.5) * 420 * eo(p)} ${hatTop[1] - 20 - 130 * rnd(i * 3) * Math.sin(p * 2.6) + 420 * p * p * (0.6 + rnd(i * 7) * 0.6)}) rotate(${i * 50 + p * 300})`} />; })}
      </Set>
      <Air t={t} />
    </g>
  );
};

/* 14  And the bins? They come every night. The green bin bites the menu. Ptooey! "Paper," says the blue bin. "That one is mine." Gulp. */
const S14: React.FC<T> = ({t}) => {
  const come = wd(14, 'come'), night = wd(14, 'night'), gr = wd(14, 'The', 2) - 0.15, bite = wd(14, 'bites') + 0.08, eat = wd(14, 'menu') + 0.12, pt = wd(14, 'Ptooey'), pap = wd(14, 'Paper'), one = wd(14, 'That') - 0.1, mine = wd(14, 'mine'), gulp = wd(14, 'Gulp'), burp = gulp + 0.95, clink = burp + 1.25, boop = clink + 1.0;
  const party = t < gr || t > clink - 0.75; // the wide shots, with the chef
  let v = t < gr ? fly(t, [[L(14) - 0.4, 960, 520, 1.03], [come, 960, 545, 1.05], [gr, 960, 550, 1.09]], 0.4) : t < pt - 0.02 ? fly(t, [[gr, 905, 580, 1.42], [bite, 890, 582, 1.46], [eat, 880, 584, 1.5], [pt - 0.42, 690, 600, 2], [pt, 680, 598, 2.15]], 0.4)
    : !party ? fly(t, [[pt, 960, 560, 1.36], [pap - 0.1, 980, 562, 1.38], [one, 1030, 572, 1.44], [gulp, 1035, 574, 1.48], [burp - 0.12, 1036, 574, 1.49], [burp - 0.1, 1190, 585, 2], [burp + 0.7, 1190, 585, 2.06]], 0.4) : fly(t, [[clink - 0.75, 945, 556, 1.045], [clink, 945, 556, 1.06], [boop, 940, 545, 1.035], [132, 945, 550, 1.06]], 0.4);
  v = knock(knock(knock(v, t, pt, 13), t, clink, 7), t, boop, 8);
  const ev = pr(t, L(14) - 0.2, L(14) + 0.1), mg = mouth(G0, Y0, BS, 0.7), mb = mouth(B0, Y0, BS, 0.9), hold: P = [756, 585], catchP: P = [1168, 560], ct = pap - 0.12;
  const nib = pr(t, bite - 0.3, bite, eio) * (1 - pr(t, bite + 0.05, bite + 0.25)), suck = pr(t, eat - 0.32, eat - 0.13, ei), fly1 = cl((t - pt) / (ct - pt)), mp: P = [mix(mg[0] + 60, catchP[0], Math.pow(fly1, 0.72)), mix(mg[1], catchP[1], fly1) - 232 * Math.sin(Math.PI * Math.pow(fly1, 0.86))], inn = pr(t, gulp - 0.45, gulp - 0.13, ei);
  const showM = t >= gr, cheers = pr(t, clink - 0.35, clink, ei) * (1 - pr(t, clink + 0.5, clink + 0.85)), sweetH = t < bite - 0.35;
  const mx = t < eat ? mix(hold[0] - nib * 22, into(hold, mg, suck)[0], cl(suck * 3)) : t < ct ? mp[0] : into(catchP, mb, inn, -1)[0], my = t < eat ? mix(hold[1] + (1 - popIn(t, gr - 0.12)) * 60, into(hold, mg, suck)[1], cl(suck * 3)) : t < ct ? mp[1] : into(catchP, mb, inn, -1)[1];
  const g: Partial<BinP> = t < bite ? {open: gape(t, bite - 0.4, bite, 0.8), lean: 3 * nib, lx: showM ? 0.8 : 0.5, ly: 0.05, wide: sweetH ? 1 : 1.08} : t < eat ? {open: t < eat - 0.4 ? chew(t, bite + 0.05, eat - 0.4) : gape(t, eat - 0.4, eat, 1.05), lx: 0.6, happy: t < eat - 0.42} : t < pt - 0.42 ? {wide: 1.18, pup: 0.55, lx: 0, smile: -0.5} : t < pt + 0.7 ? {lx: 0, ...spit(t, pt, 0.4)} : t < clink - 0.4 ? {lx: 0.9, ly: 0, brow: -0.5, smile: 0.1 + 0.6 * pr(t, gulp, gulp + 0.3), lid: 0.1} : {happy: true, lean: 7 * cheers, smile: 1};
  const b: Partial<BinP> = t < ct - 0.05 ? {lx: t < gr ? -0.5 : 0, lid: 0.3, smile: 0.5} : t < gulp - 0.5 ? {lid: 0.34, lx: 0, ly: 0, open: talk(t, pap, pap + 0.35) + talk(t, one + 0.1, mine + 0.35), smile: 0.9, sq: jolt(t, ct, 0.03)} : t < burp - 0.1 ? {open: gape(t, gulp - 0.5, gulp, 1.05), gulp: swallow(t, gulp), happy: t > gulp, sq: jolt(t, gulp, 0.09), lx: -0.7} : t < burp + 0.55 ? {open: 0.26 * bump(t, burp, burp + 0.28), wide: 1.1, lx: -0.8, sq: jolt(t, burp, 0.05), smile: 0.2} : {happy: true, lean: -7 * cheers, smile: 1};
  const helmTop = at('cheflaugh', CX, CY, [243, -40]), rl = pr(t, boop - 0.6, boop, ei) * (1 - pr(t, boop + 0.06, boop + 0.8)), rp: P = [mix(560, helmTop[0] + 158, rl), mix(-170, helmTop[1] + 62, rl)], in14 = pr(t, clink + 0.1, clink + 0.5);
  const clo = (d: number): P => [mix(d < 0 ? 800 : 1120, 960 + d * 92, cheers), TY + 4 - cheers * 62];
  return (
    <g>
      <Paint />
      <Set id="evening" v={v}>
        {ev < 1 && <g opacity={1 - ev}><Pic id="terrace" x={-96} y={-54} w={2112} /></g>}
        {[325, 1593].map((x, i) => <Glow key={x} x={x} y={318} r={150 + sn(t, 2.1, i * 0.4) * 10} c="#ffdf8a" o={0.75} />)}
        {[...Array(13)].map((_, i) => <Glow key={i} x={650 + i * 53} y={150 + Math.sin((i / 12) * Math.PI) * 84} r={26} c="#fff2b0" o={0.4 + 0.5 * Math.abs(sn(t, 1.7, i * 0.19))} />)}
        {party && <><Kid t={t} id="cheflaugh" x={CX} y={CY} mood={t > pt && t < pap + 1 ? 'laugh' : t > boop - 0.4 && t < boop + 0.4 ? 'happy' : t > boop + 0.4 ? 'laugh' : 'calm'} lx={0.6} ly={t > boop - 0.4 && t < boop + 0.4 ? -0.8 : 0} dip={0.03 * bump(t, boop, boop + 0.25) + (t > boop + 0.4 || (t > pt && t < pap + 1) ? 0.012 * Math.abs(Math.sin(t * 9)) : 0)} seed={0.8}><Helmet x={243} y={268} hit={bump(t, boop, boop + 0.25)} /></Kid>
        <Counter x={CX} y={1010} /></>}
        {in14 > 0 && <g>{[['#2f5226', 30], ['#5b9a43', 20]].map(([c, w]: any) => <path key={w} d={`M640 -240C${mix(640, 560, rl)} ${mix(-200, 20, rl)} ${rp[0] + 130} ${rp[1] - 90} ${rp[0]} ${rp[1]}`} stroke={c} strokeWidth={w} fill="none" />)}<Rose t={t} x={rp[0]} y={rp[1]} r={84} a={-20 * rl} /></g>}
        <Whack t={t} a={ct} x={catchP[0]} y={catchP[1]} r={190} />
        <Bin t={t} kind="green" x={G0} y={Y0} seed={0.1} shadow={false} {...g} hr={t >= gr && t < eat - 0.2 ? hand(G0, mx - 62, my + 60, {a: 20, f: THREE}, Y0) : cheers > 0.05 ? hand(G0, clo(-1)[0] - 18, clo(-1)[1] - 100, {f: FIST}, Y0) : t > pt + 0.7 && t < gulp ? {x: 40, y: -300, a: -30} : undefined} />
        <Bin t={t} kind="blue" x={B0} y={Y0} seed={0.6} shadow={false} {...b} hl={t > ct - 0.25 && t < gulp - 0.15 ? hand(B0, (t < ct ? catchP[0] : mx) + 62, (t < ct ? catchP[1] : my) + 50, {a: -20, f: THREE}, Y0) : t > burp && t < burp + 0.8 ? {x: -30, y: -340, a: 34, f: OPEN} : cheers > 0.05 ? hand(B0, clo(1)[0] + 18, clo(1)[1] - 100, {f: FIST}, Y0) : undefined} />
        <Kid t={t} id={t > pt && t < pap ? 'kavyaduck' : t > pap ? 'kavyajoy' : 'kavyathink'} x={KX} y={968} mood={t > pt && t < pap ? 'shock' : t > pap ? 'happy' : 'happy2'} lx={t < pt ? -0.7 : t < burp + 0.6 ? 0.8 : 0} ly={t > pt && t < pap ? -0.5 : 0} dip={t > pt && t < pap ? 0.05 * Math.exp(-(t - pt) * 6) : 0.02 * bump(t, clink, clink + 0.3)} />
        <Table x={960} y={1052} w={1420} top={1052 - TY} />
        <Setting x={800} t={t} napkin={false} /><Setting x={1120} t={t} napkin={false} />
        {[800, 1120].map((x) => <g key={x}><ellipse cx={x} cy={TY + 6} rx={118} ry={22} fill="#fff" stroke={INK} strokeWidth={5} /><ellipse cx={x} cy={TY + 4} rx={84} ry={13} fill="none" stroke="#9fc6e4" strokeWidth={4} /></g>)}
        <Vase x={960} t={t} />
        {[-1, 1].map((d) => <g key={d}><Cloche t={t + d} x={clo(d)[0]} y={clo(d)[1]} a={cheers * d * -14} w={88} />{cheers > 0.05 && <Glove x={clo(d)[0] + d * 14} y={clo(d)[1] - 98} f={FIST} th={d * -60} s={0.75} />}</g>)}
        {showM && !(t >= eat - 0.13 && t < pt) && inn < 1 && <g><Menu x={mx} y={my} s={0.72 * mix(1, 0.3, Math.max(suck * (t < eat ? 1 : 0), inn)) * (t >= pt && t < ct ? mix(0.4, 1, cl(fly1 * 4)) : 1)} a={t < pt ? 6 : t < ct ? -34 * Math.sin((1 - fly1) * 9) * (1 - fly1) - 6 : -6 + ring(t, ct, 9, 20, 5)} nib={t > bite} />{t >= gr && t < eat - 0.32 && <Glove x={mx - 66} y={my + 62} a={64} f={THREE} th={0} s={0.72} />}{t > ct - 0.02 && inn < 0.6 && <Glove x={mx + 70} y={my + 56} a={-64} f={THREE} th={0} s={0.72} />}</g>}
        {t > bite && t < bite + 0.5 && [0, 1, 2, 3, 4].map((i) => { const p = (t - bite) / 0.5; return <path key={i} d="M-8 -6L7 -8L9 5L-6 8Z" fill="#fffaf0" stroke={INK} strokeWidth={2.5} transform={`translate(${680 + (rnd(i) - 0.5) * 150 * p} ${600 + 110 * p * p - 40 * p}) rotate(${p * 200 + i * 60})`} />; })}
        <Burst t={t} a={pt} x={mg[0] + 60} y={mg[1]} r={230} c="#e3f7c4" n={8} drop />
        <Burst t={t} a={burp} x={B0 - 150} y={mb[1] + 10} r={80} c="#d8efff" n={6} />
        <Whack t={t} a={clink} x={960} y={TY - 110} r={110} c="#fff" /><Whack t={t} a={boop} x={helmTop[0] + 80} y={helmTop[1] + 60} r={90} c="#ffb9a8" />
        {/* one fly has not given up */}
        {t > clink + 0.6 && <Fly t={t} x={mix(1140, 1222, pr(t, clink + 0.6, boop + 0.5))} y={mix(-40, TY - 58, pr(t, clink + 0.6, boop + 0.5, eio))} s={0.72} land={t > boop + 0.5 ? 1 : 0} nap={popIn(t, boop + 0.7)} mood={t > boop + 1.3 ? 'bliss' : 'greedy'} lx={-0.6} seed={0.4} />}
        {t > clink && [...Array(18)].map((_, i) => <path key={i} d="M0 -12C11 -7 12 7 0 13C-12 7 -11 -7 0 -12Z" fill={i % 3 ? '#f4796d' : '#f9cd4a'} stroke="#8e2a34" strokeWidth={2.5} transform={`translate(${rnd(i * 3) * 1900 + sn(t, 2.4, i) * 40} ${-60 + (t - clink - rnd(i) * 1.6) * 190}) rotate(${t * 100 + i * 50})`} opacity={t - clink > rnd(i) * 1.6 ? 1 : 0} />)}
      </Set>
      <Motes t={t} n={30} c="#fff0b8" o={0.75} r={4} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0}, {C: S1, from: ['#ffe9a0', 960, 640]}, {C: S2, k: 'cut'}, {C: S3, k: 'cut'}, {C: S4, from: ['#ffdc4a', 700, 300]}, {C: S5, from: ['#c9e58c', 960, 560]}, {C: S6, from: ['#e0b27a', 1200, 640]}, {C: S7, k: 'cut'},
  {C: S8, from: ['#bfe6ff', 960, 200]}, {C: S9, k: 'cut'}, {C: S10, k: 'cut'}, {C: S11, from: ['#8fc8f7', 1250, 480]}, {C: S12, from: ['#ffe08a', 960, 700]}, {C: S13, from: ['#b8e08a', 960, 800]}, {C: S14, from: ['#ffd98a', 960, 400]},
];
