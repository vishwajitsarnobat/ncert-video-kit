// Scenes 10 to 18: what comes back and what does not, the wind, the pyjamas, the landing. One scene per line of script.txt.
import React from 'react';
import {Glow, L, LE, Roll, Shimmer, Sparks, Star, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type P} from '@kit';
import {Hat, INK, Kid, Paint, Puff, Set, Zing, at, bump, fluff, lin, pin, popIn, ring} from './cast';
import {Bholu, Sunflower, type Feel} from './boiler';
import {Bank, Bell, Coaly, Crate, Cylinder, Drum, Earth, Eyes, Flag, Gull, Lamp, Lump, Sack, Sandglass, Seedling, Shovel, Snail, Spanner, Spoon, Stump, Tree, Wind} from './props';
import {Pyjamas, Ship, Spray} from './ship';
import {Gone, InWindow, Lantern, QUAY, Shots, arc, talk, type T} from './scenes-a';
import {Point, Recap, Txt} from './text';

const J = {strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
const GREEN = '#2f8f5b', BROWN = '#8a5230';
const Cloud: React.FC<T & {x: number; y: number; s?: number; happy?: boolean; ly?: number}> = ({t, x, y, s = 1, happy, ly = 0.6}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...J}><path d={fluff(100, 9, t, 7, 0.34, 1.4, 0.72)} fill="url(#white)" stroke="#5f8fb4" strokeWidth={7} /><g transform="translate(0 6)"><Eyes t={t} gap={30} r={19} ly={ly} happy={happy} seed={1.3} /><path d="M-14 30Q0 44 14 30" stroke={INK} strokeWidth={6} fill="none" /></g></g>
);

/* 10  Air, water and forests can come back in a reasonable time. They are renewable resources. But use them with care. */
export const S10: React.FC<T> = ({t}) => {
  const air = wd(10, 'Air') - 0.25, wat = wd(10, 'water') - 0.12, fo = wd(10, 'forests') - 0.15, bk = wd(10, 'come') - 0.05, ren = wd(10, 'renewable') - 0.12, but = wd(10, 'But') - 0.12, care = wd(10, 'care');
  const v = fly(t, [[L(10) - 0.4, 420, 370, 1.45], [air + 0.2, 430, 370, 1.42], [wat + 0.25, 1240, 440, 1.36], [fo + 0.35, 1560, 660, 1.42], [bk + 0.5, 960, 540, 1.04], [ren - 0.1, 960, 540, 1.04], [ren + 0.7, 900, 470, 1.16], [but + 0.4, 900, 470, 1.18]]);
  const loop = (a: number) => (t < a ? 0 : pr(t, a, a + 0.45, eo)), wx = kf(t, [[air, -420], [air + 0.35, 330], [bk, 330], [bk + 0.4, 330]]), again = bump(t, bk, bk + 0.8);
  const rain = pr(t, wat, wat + 0.2) * (1 - pr(t, fo + 0.6, fo + 1)) + pr(t, bk + 0.1, bk + 0.3) * (1 - pr(t, ren - 0.3, ren)), g1 = kf(t, [[fo, 0], [fo + 0.3, 0.5]]), T1 = pr(t, fo + 0.28, fo + 0.62, back), T2 = pr(t, bk + 0.25, bk + 0.6, back), T3 = pr(t, bk + 0.5, bk + 0.85, back);
  const hoist = pr(t, ren, ren + 0.4, eo), Sx = 560, Sy = 905, Ss = 0.8, mx = Sx + 60 * Ss;
  /* the hand that sneaks to a tree */
  const w = knock(fly(t, [[but, 900, 620, 1.08], [care, 960, 640, 1.2], [LE(10) + 0.7, 960, 640, 1.22]]), t, care, 12), BXX = 250, BY = 1035, bs = 0.95, IX = 1010, IY = 1000, GH = 760;
  const tap = bump(t, care - 0.12, care + 0.16), [jx, jy] = at('worry', IX, IY, GH, 361, 792, -3 * tap, 0.045 * tap), sneak = kf(t, [[but, 300], [but + 0.35, 420], [but + 0.45, 420], [but + 0.7, 720], [but + 0.78, 720], [care - 0.02, jx - 4], [care + 0.16, jx - 14], [care + 0.42, 520]]);
  const hand: P = [(sneak - BXX) / bs, (jy + 70 - 16 * Math.abs(Math.sin(t * 13)) * +(t < care - 0.05) + 16 * tap - BY) / bs], feel: Feel = t < care ? 'sly' : t < care + 0.6 ? 'shock' : 'worry';
  return (
    <g><Paint /><Shots t={t} list={[
      {a: 0, C: (t) => (
        <Set id="river" v={v}><Shimmer t={t} y0={790} y1={1060} c="#ffffff" o={0.5} />
          {/* rain falls into the river, mist rises again */}
          <g opacity={cl(rain)}>{[...Array(16)].map((_, i) => { const p = (t * 1.7 + rnd(i)) % 1; return <path key={i} d="M0 -24Q15 2 0 12Q-15 2 0 -24Z" fill="#6cc3ee" stroke="#2f7fb4" strokeWidth={4} transform={`translate(${1220 + rnd(i * 3) * 150} ${mix(250, 850, p)})`} />; })}{[0, 1, 2].map((i) => { const p = (t * 1.2 + i / 3) % 1; return <ellipse key={i} cx={1220 + i * 56} cy={862 + (i % 2) * 16} rx={10 + 40 * p} ry={3 + 9 * p} fill="none" stroke="#fff" strokeWidth={5} opacity={1 - p} />; })}</g>
          {t > wat + 0.3 && [0, 1, 2].map((i) => { const p = (t * 0.55 + i / 3) % 1; return <path key={i} d="M0 0q-16 -26 0 -50t0 -50" stroke="#ffffff" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.85 * Math.sin(p * 3.14)} transform={`translate(${1040 + i * 34} ${mix(830, 330, p)})`} />; })}
          <Cloud t={t} x={mix(1560, 1318, pr(t, wat - 0.2, wat + 0.25, eo)) + 130 * pr(t, ren, ren + 0.5)} y={205} s={1.05 * pr(t, wat - 0.25, wat + 0.1, back)} happy={again > 0.2} />
          <path d="M1380 1140Q1370 900 1470 868Q1640 820 2100 836V1140Z" fill="url(#grass)" stroke={INK} strokeWidth={7} /><path d="M1398 1040Q1398 920 1486 884" stroke="#eaffc0" strokeWidth={11} fill="none" />
          <Stump x={1510} y={918} s={0.95} /><Zing t={t} a={fo + 0.35} x={1650} y={640} r={150} n={11} c="#c8ff9a" />
          {T1 < 0.99 && t > fo && <Seedling t={t} x={1650} y={905} s={1.3 * (1 - T1)} grow={g1} />}
          {T2 > 0 && <Tree t={t} seed={2} x={1830} y={880} s={0.72 * T2} c="leafC" happy />}{T1 > 0 && <Tree t={t} seed={1} x={1650} y={912} s={1.02 * T1} c="leafA" happy={t > bk} lx={-0.6} />}{T3 > 0 && <Tree t={t} seed={4} x={1500} y={968} s={0.66 * T3} c="leafB" happy />}
          <Ship t={t} x={Sx} y={Sy} s={Ss} bare mast wheel={101} face={<InWindow t={t} feel={t > ren ? 'happy' : 'worry'} lx={0.5} ly={-0.4} />} deck={<Kid t={t} id="lean" x={470} y={-130} gh={124} mood="happy" lx={0.6} ly={-0.4} shadow={false} />} />
          {t > ren && <g><Flag t={t} a={ren} x={mx} y={mix(560, 212, hoist)} word="Renewable" c={GREEN} s={82} up={pr(t, ren + 0.12, ren + 0.5, back)} /><path d={`M${mx} ${mix(540, 196, hoist)}V${mix(720, 372, hoist)}`} stroke="#e8b84a" strokeWidth={12} strokeLinecap="round" /></g>}
          {t > air && <g><Wind t={t} x={wx - 60 + 60 * again} y={236 - 60 * again + sn(t, 1.6) * 10} s={0.6} blow={t < wat || t > ren ? 0.9 : 0.25} lx={0.8} ly={t > ren ? -0.6 : 0} /></g>}
          {loop(ren + 0.35) > 0 && t < ren + 2 && <Zing t={t} a={ren + 0.38} x={mx + 260} y={290} r={330} n={16} c="#c8ff9a" d={0.55} />}
        </Set>)},
      {a: but, x: 1300, y: 640, c: '#a5e08a', C: (t) => (
        <Set id="river" v={w} blur={0.6}><path d="M-200 960Q500 900 1000 920T2120 906V1200H-200Z" fill="url(#grass)" stroke={INK} strokeWidth={7} />{[...Array(20)].map((_, i) => <path key={i} d={`M${60 + i * 96} ${1010 + rnd(i) * 80}q-3 -20 -11 -28m11 28q5 -18 12 -24`} stroke="#4f8f3a" strokeWidth={6} fill="none" />)}
          <Tree t={t} seed={6} x={1740} y={940} s={1.2} c="leafC" lx={-0.9} fear={t < care ? 0.8 : 0} happy={t > care + 0.2} /><Tree t={t} seed={3} x={1390} y={985} s={1.66} c="leafA" lx={-0.9} ly={0.5} fear={t < care ? pr(t, but + 0.5, but + 0.8) : 0} happy={t > care + 0.25} />
          <Kid t={t} id="worry" x={IX} y={IY} gh={GH} mood={t < care - 0.1 ? 'sour' : 'happy2'} was="sour" since={care + 0.25} lx={-0.8} ly={0.7} lean={-3 * tap} dip={0.045 * tap} />
          <Bholu t={t} x={BXX} y={BY} s={bs} feel={feel} was="sly" since={care} lx={0.9} ly={t < care ? -0.1 : 0.1} fire={0} open={t > care && t < care + 0.5 ? 0.6 : 0} l={[-240, -130]} r={hand} rn={9} ra={t < care ? 88 : 60 + 24 * ring(t, care, 30, 5)} a={t < care ? 4 : -4} />
          <Zing t={t} a={care} x={jx} y={jy + 30} r={86} n={11} />{t > care && t < care + 0.8 && [0, 1, 2].map((i) => <Star key={i} x={jx + Math.cos(t * 7 + i * 2.1) * 90} y={jy - 60 + Math.sin(t * 7 + i * 2.1) * 26} r={20} />)}
        </Set>)},
    ]} /></g>
  );
};

/* ---- deep down: three sleepers while the days fly past ---- */
const Drop: React.FC<T & {x: number; y: number; s: number}> = ({t, x, y, s}) => <g transform={`translate(${x} ${y}) scale(${s * (1 + sn(t, 3.1) * 0.02)} ${s * (1 - sn(t, 3.1) * 0.02)})`} {...J}><path d="M0 -190Q96 -70 96 -4Q92 86 0 88Q-92 86 -96 -4Q-96 -70 0 -190Z" fill="url(#oil)" stroke={INK} strokeWidth={8} /><path d="M-62 -10Q-60 -60 -30 -96" stroke="#a79bb8" strokeWidth={13} fill="none" /><g transform="translate(0 -10)"><Eyes t={t} gap={32} r={22} lid={1} seed={1} /></g><path d="M-12 36Q0 46 12 36" stroke="#efeaf6" strokeWidth={6} fill="none" /></g>;
const Bubble: React.FC<T & {x: number; y: number; s: number}> = ({t, x, y, s}) => <g transform={`translate(${x} ${y}) scale(${s * (1 + sn(t, 2.8, 0.3) * 0.03)})`} {...J}><path d={fluff(92, 8, t, 2, 0.26)} fill="#c9f2f8" stroke={INK} strokeWidth={8} opacity={0.96} /><path d="M-54 -20Q-46 -56 -14 -66" stroke="#fff" strokeWidth={14} fill="none" /><g transform="translate(0 0)"><Eyes t={t} gap={30} r={21} lid={1} seed={2} /></g><path d="M-12 36Q0 46 12 36" stroke={INK} strokeWidth={6} fill="none" /></g>;
const Ages: React.FC<T & {a: number; b: number}> = ({t, a, b}) => {
  const p = cl((t - a) / (b - a)), q = p * 3, z = 1.04 + 0.08 * p;
  return (
    <g transform={`translate(960 600) scale(${z}) translate(-960 -600)`}>
      <rect x={-100} y={-100} width={2120} height={700} fill="#a9def5" /><rect x={-100} y={-100} width={2120} height={700} fill="#ffcf9a" opacity={0.22 + 0.16 * Math.cos(q * 6.283)} />
      {(() => { const d = q % 1, x = mix(-160, 2080, d), y = 330 - Math.sin(d * 3.14) * 210; return <g><Glow x={x} y={y} r={250} c="#fff3b0" o={0.9} /><circle cx={x} cy={y} r={72} fill="url(#sunG)" stroke="#f5a93c" strokeWidth={6} /></g>; })()}
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={fluff(52, 8, 0, i, 0.34, 1.7, 0.62)} transform={`translate(${((i * 470 + t * 500) % 2500) - 260} ${110 + (i % 3) * 66})`} fill="#fff" opacity={0.9} />)}
      <Earth y0={430} hs={[90, 110, 430, 200]} cs={['#d79f66', '#efc98a', '#e3b094', '#cbb2cf']} />
      {[[430, 0], [960, 1], [1490, 2]].map(([x, i]) => <g key={x}><ellipse cx={x} cy={764} rx={215} ry={128} fill={['#6f6880', '#5e566c', '#8fcbd4'][i]} stroke={INK} strokeWidth={7} /><ellipse cx={x} cy={772} rx={190} ry={106} fill={['#8f889e', '#7d748c', '#b9e4ea'][i]} /></g>)}
      <Coaly t={t} x={430} y={862} s={0.62} arms={false} /><Drop t={t} x={960} y={794} s={0.86} /><Bubble t={t} x={1490} y={770} s={0.88} />
    </g>
  );
};

/* 11  Coal, petroleum and natural gas are fossil fuels. They take millions of years to form. Use them up, and they are gone. They are non-renewable resources. */
export const S11: React.FC<T> = ({t}) => {
  const c = wd(11, 'Coal') - 0.02, p = wd(11, 'petroleum') + 0.05, g = wd(11, 'natural') + 0.05, fos = wd(11, 'fossil') + 0.05, mil = wd(11, 'take') - 0.05, use = wd(11, 'Use') - 0.2, up = wd(11, 'up') + 0.3, gone = wd(11, 'gone'), non = wd(11, 'non-renewable') - 0.25;
  const v = knock(knock(knock(knock(fly(t, [[L(11) - 0.4, 520, 640, 1.35], [c, 520, 640, 1.35], [p, 740, 620, 1.25], [g, 860, 600, 1.18], [fos - 0.1, 860, 600, 1.12], [fos + 0.5, 800, 660, 1.25], [mil, 800, 660, 1.28]]), t, c, 14), t, p, 18), t, g, 14), t, fos, 22);
  const u = knock(fly(t, [[use, 1000, 620, 1.12], [use + 0.6, 1100, 620, 1.16], [gone, 1000, 600, 1.1], [non, 940, 530, 1.05], [LE(11) + 0.6, 940, 530, 1.06]]), t, gone, 10);
  const fall = (a: number) => mix(-900, 0, pr(t, a - 0.3, a, ei)), sq = (a: number) => 0.1 * ring(t, a, 24, 7), lev = 1 - pr(t, use + 0.12, up, eio), sag = pr(t, up - 0.1, gone + 0.05, back) * 0.19;
  const slurp = pr(t, use, use + 0.15) * (1 - pr(t, up, up + 0.12)), front = pr(t, fos - 0.3, fos, ei), hoist = pr(t, non, non + 0.4, eo), X = [430, 770, 1090], Y = 882, BXX = 1560, bs = 0.95, by = 1005;
  const box = (k: number, El: React.ReactNode, a: number) => <g key={k} transform={`translate(${X[k]} ${Y + fall(a)}) scale(${1 + sq(a) + sag * 0.4} ${1 - sq(a) - sag})`}>{El}</g>;
  const Shelf = ({f}: {f: number}) => (
    <g><Crate x={760} y={1006} w={1030} h={132} word="" part="back" />
      {box(0, lev > 0.05 ? <Sack x={0} y={0} s={1.12} full={mix(0.4, 1, lev)} /> : <Sack x={0} y={0} s={1.12} full={0.38} empty />, c)}{box(1, <Drum x={0} y={0} s={1.08} word="Petroleum" level={lev} />, p)}{box(2, <Cylinder x={0} y={0} s={1.06} words={['Natural', 'gas']} level={lev} />, g)}
      <Crate x={760} y={1006} w={1030} h={132} word="" part="front" />{f > 0 && <g transform={`translate(760 940) scale(${mix(2.2, 1, f)})`} opacity={cl(f * 3)}><Txt x={0} y={39} s={98} c="#ffdca4">Fossil fuels</Txt><Txt x={0} y={36} s={98} c="#4a2410">Fossil fuels</Txt></g>}</g>
  );
  const M: P = [BXX, by - 196 * bs];
  return (
    <g><Paint /><Shots t={t} list={[
      {a: 0, C: (t) => (
        <Set id="engine" v={v}><g><Shelf f={front} /></g>
          <Kid t={t} id="worry" x={1530} y={1005} gh={640} mood={t < fos ? 'calm' : 'worry'} lx={-0.9} ly={0.2} lean={-1.5} />
          {[c, p, g].map((a, i) => <Puff key={i} t={t} a={a} x={X[i]} y={Y} s={1.3} />)}<Zing t={t} a={fos} x={760} y={940} r={420} n={20} />
        </Set>)},
      {a: mil, x: 760, y: 900, c: '#e3b094', C: (t) => <g><Ages t={t} a={mil} b={use} /><Txt x={1660} y={1004} s={48} c={INK}>not to scale</Txt></g>},
      {a: use, x: 1300, y: 760, c: '#e8935a', C: (t) => (
        <Set id="engine" v={u}>
          {t > non && <g><path d={`M210 ${mix(1500, 130, hoist)}V1010`} stroke={INK} strokeWidth={24} strokeLinecap="round" /><path d={`M210 ${mix(1500, 130, hoist)}V1010`} stroke="#d99a56" strokeWidth={13} strokeLinecap="round" /></g>}
          <Shelf f={1} />
          <Bholu t={t} x={BXX} y={by} s={bs} pipe steam={0.3 * slurp} feel={t < up ? 'hungry' : t < gone ? 'calm' : t < non ? 'shock' : 'worry'} was={t < gone ? 'hungry' : t < non ? 'calm' : 'shock'} since={t < gone ? up : t < non ? gone : non} lx={-0.9} ly={t < non ? 0.3 : -0.7} fat={kf(t, [[use, 0], [up, 0.85], [gone + 0.4, 0.5]])} open={0.5 * slurp + 0.4 * bump(t, gone, gone + 0.7)} puff={0.5 * bump(t, up - 0.05, up + 0.5)} sq={0.02 * Math.sin(t * 40) * slurp + 0.05 * ring(t, up, 18, 5)} l={t > gone ? [-300, -260] : [-265, -300]} ln={9} r={[270, -150]} rn={9} />
          {/* one long slurp: coal, oil and gas */}
          {slurp > 0.05 && [...Array(24)].map((_, i) => { const k = i % 3, q = (t * 2.6 + rnd(i)) % 1, from: P = [X[k] + 40, Y - [210, 290, 370][k]], [x, y] = arc(q, from, M, -30 - k * 45), s = mix(1, 0.3, q ** 2) * cl(q * 6); return k === 0 ? <Lump key={i} x={x} y={y} s={s * 0.8} k={i} a={q * 500} /> : k === 1 ? <circle key={i} cx={x} cy={y} r={22 * s} fill="url(#oil)" stroke={INK} strokeWidth={5} /> : <circle key={i} cx={x} cy={y} r={28 * s} fill="#c9f2f8" stroke="#35889f" strokeWidth={5} />; })}
          <Zing t={t} a={gone} x={770} y={620} r={230} n={12} c="#fff3d3" />{t > gone && t < gone + 0.9 && [0, 1, 2].map((i) => <Puff key={i} t={t} a={gone + i * 0.08} x={X[i]} y={Y - [150, 300, 370][i]} s={0.6} c="#d8cfc4" />)}
          {/* the only thing left in the sack is a moth */}
          {t > gone && (() => { const q = t - gone, x = X[0] + 40 * Math.sin(q * 2.6) + 20 * q, y = Y - 100 - 150 * eo(cl(q / 1.4)) + 14 * Math.sin(q * 11); return <g transform={`translate(${x} ${y}) scale(${cl(q * 6) * 1.15})`} {...J}>{[-1, 1].map((d) => <path key={d} d="M0 0Q14 -46 50 -38Q58 -8 0 6Q40 10 30 34Q8 36 0 8Z" transform={`scale(${d * (0.35 + 0.65 * Math.abs(Math.sin(q * 19)))} 1)`} fill="#e9d6b4" stroke={INK} strokeWidth={5} />)}<ellipse rx={8} ry={20} fill="#b98a5a" stroke={INK} strokeWidth={4} /><g transform="translate(0 -22)"><Eyes t={t} gap={9} r={8} lx={0.6} seed={3} /></g></g>; })()}
          <Flag t={t} a={non} x={210} y={mix(1300, 150, hoist)} word="Non-renewable" c={BROWN} s={84} up={pr(t, non + 0.15, non + 0.5, back)} />
        </Set>)},
    ]} /></g>
  );
};

/* 12  But then the captain's hat takes off. Ira, look behind you! It is the wind! Wind is renewable, and nobody has to dig it up. */
export const S12: React.FC<T> = ({t}) => {
  const take = wd(12, 'takes') - 0.05, ira = wd(12, 'Ira') - 0.2, beh = wd(12, 'behind'), turn = wd(12, 'It') - 0.1, wind = wd(12, 'wind') - 0.04, ren = wd(12, 'renewable') - 0.2, nob = wd(12, 'nobody') - 0.15, dig = wd(12, 'dig');
  const v = knock(fly(t, [[L(12) - 0.4, 1390, 560, 1.38], [take, 1400, 540, 1.44], [take + 0.55, 1420, 520, 1.26], [ira, 1300, 560, 1.22], [ira + 0.55, 800, 600, 1.42], [beh + 0.4, 800, 600, 1.5], [wind, 820, 590, 1.36], [wind + 0.5, 960, 560, 1.1], [ren + 0.5, 1010, 540, 1.06], [nob + 0.4, 960, 560, 1.06], [LE(12) + 0.7, 960, 560, 1.08]]), t, wind, 20, 0.6);
  const CX = 1480, CY = 1000, GH = 640, k = GH / 1310, [hx, hy] = at('hathold', CX, CY, GH, 330, 196 - 182 + 167), f = cl((t - take) / 0.95), wig = Math.sin(t * 38) * 5 * bump(t, take - 0.55, take + 0.05), off = t > take;
  const IX = 980, IY = 1005, rise = pr(t, ira + 0.1, beh - 0.05, back), blow = pr(t, wind - 0.05, wind + 0.08) * (1 - 0.6 * pr(t, ren, ren + 0.5)), cheer = t > wind + 0.02;
  const bk = pr(t, nob - 0.1, nob + 0.3, back), toss = (t - dig) / 0.85, BXX = 300;
  return (
    <g><Paint /><Set id="deck" v={v}><Gone />
      {t > ren && <Flag t={t} a={ren} x={1150} y={mix(900, 142, pr(t, ren, ren + 0.4, eo))} word="Renewable" c={GREEN} s={84} up={pr(t, ren + 0.12, ren + 0.5, back)} pole={870} />}
      <Gull t={t} x={1735} y={632} s={0.55} flip lx={0.6} ly={off ? -0.8 : 0.2} wide={off ? 0.8 : 0} />
      {!off ? <Kid t={t} id="hathold" x={CX} y={CY} gh={GH} mood={t > take - 0.5 ? 'worry' : 'calm'} was="calm" since={take - 0.5} ly={-0.7} lean={wig * 0.5} dip={0.03 * bump(t, take - 0.2, take)} />
        : <Kid t={t} id="point" x={CX} y={CY} gh={GH} mood={t < wind ? 'shock' : t < nob ? 'happy2' : 'happy'} was={t < nob ? 'shock' : 'happy2'} since={t < nob ? wind : nob} lx={t < ren ? 0.9 : 0.3} ly={-0.8} lean={-4 * bump(t, take, take + 0.4)} dip={0.04 * bump(t, take, take + 0.25)} />}
      {off && f < 1 && <Hat x={hx + 520 * f ** 1.4 + Math.sin(f * 9) * 40} y={hy - 170 * Math.sin(f * 1.4) - 420 * f * f} w={250 * k * (1 + 0.5 * f)} a={f * 330} />}
      <Zing t={t} a={take} x={hx} y={hy - 40} r={90} n={11} c="#ffffff" />
      {/* the wind waits behind her back */}
      {t > ira && <Wind t={t} x={mix(-420, 560, rise) - 70 * bk + 26 * bump(t, wind - 0.3, wind) * -1 + 20 * pr(t, wind, wind + 0.1)} y={mix(420, 470, rise) + sn(t, 1.7) * 9 - 110 * bk} s={0.98} puff={bump(t, wind - 0.5, wind + 0.05)} blow={blow} lx={t < turn ? (t < beh ? 0.3 : 0.9) : t > nob + 0.2 ? -0.7 : 0.9} ly={t < beh ? 0 : t > nob + 0.2 ? 0.9 : 0} wink={t > beh + 0.15 && t < beh + 0.55} />}
      {!cheer ? <Kid t={t} id="worry" x={IX} y={IY} gh={GH} flip={t < turn} mood={t < beh ? 'calm' : t < turn ? 'worry' : 'shock'} was={t < turn ? 'calm' : 'worry'} since={t < turn ? beh : turn + 0.05} lx={t < beh ? 0.8 : t < turn ? 0 : -1} ly={t < beh ? -0.4 : -0.1} lean={t < turn ? 2.5 * bump(t, beh, turn) : 3 * pr(t, turn, turn + 0.15)} dip={0.045 * bump(t, turn - 0.1, turn + 0.14)} />
        : <Kid t={t} id="cheer" x={IX} y={IY} gh={GH} mood={t < ren ? 'laugh' : 'happy'} was="shock" since={wind} lx={t > nob ? -0.8 : 0.1} ly={t > nob ? 0.2 : -0.2} lean={kf(t, [[wind, 0], [wind + 0.12, 9], [ren, 6], [ren + 0.6, 2]]) + Math.sin(t * 9) * blow} dip={0.03 * Math.abs(Math.sin((t - wind) * 5)) * +(t < ren)} />}
      {blow > 0.1 && t < ren + 0.4 && [...Array(8)].map((_, i) => { const q = (t * 2.2 + rnd(i)) % 1; return <path key={i} d="M0 0q70 -22 150 0t150 0" transform={`translate(${mix(560, 1950, q)} ${220 + rnd(i * 3) * 640})`} stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" opacity={blow * Math.sin(q * 3.14)} />; })}
      {/* no digging today: the shovel goes overboard */}
      {bk > 0 && <Bholu t={t} x={BXX} y={mix(1700, 1160, bk)} s={0.92} head feel={t < dig ? 'proud' : 'happy'} was="proud" since={dig} lx={t < dig ? 0.6 : 0} ly={t < dig ? -0.3 : 0} fire={0} l={[-262, -200]} r={toss < 0 ? [250, mix(-300, -390, bump(t, dig - 0.3, dig + 0.05))] : [285, -390]} rn={toss < 0 ? 0 : 9} ra={toss < 0 ? 0 : 20} a={-5 * bump(t, dig - 0.25, dig + 0.3)} hold={toss < 0 ? <Shovel x={250} y={-275} s={0.92} a={kf(t, [[nob, 6], [dig - 0.3, 6], [dig, 26]])} /> : undefined} />}
      {toss >= 0 && toss < 1 && <g transform={`translate(${mix(530, 770, toss)} ${mix(790, 700, toss) - Math.sin(toss * 3.14) * 240}) rotate(${26 + toss * 620}) scale(${mix(0.85, 0.34, toss)})`}><Shovel x={0} y={120} /></g>}
      <Puff t={t} a={dig + 0.85} x={770} y={690} s={0.9} c="#d8f3ff" n={12} />
    </Set></g>
  );
};

/* ---- the sail ---- */
const TALL = 920, YARD = -452 - TALL + 34, PJ = 1.12;
type Sail = {t: number; x: number; y: number; s: number; fill: number; open?: number; hoist?: number; glow?: number; a?: number; go?: number; feel?: Feel; lx?: number; ly?: number; wheel?: number; deck?: React.ReactNode; name?: boolean; talk_?: number; pilot?: React.ReactNode};
/** the ship under her new sail */
const Sails: React.FC<Sail> = ({t, x, y, s, fill, open = 1, hoist = 1, glow = 0, a = 0, go = 0, feel = 'laugh', lx = 0.4, ly = 0, wheel = 101, deck, name, talk_ = 0, pilot}) => (
  <Ship t={t} x={x} y={y} s={s} a={a} bare={glow <= 0} glow={glow} mast tall={TALL} go={go} wheel={wheel} name={name} face={<InWindow t={t} feel={feel} lx={lx} ly={ly} open={talk_} />} deck={deck}
    roof={<g>{pilot}<Pyjamas t={t} x={60 + 20 * cl(fill)} y={mix(-520, YARD, hoist)} s={PJ} fill={fill} open={open} glow={glow} /></g>} />
);
const Bow: React.FC<T & {mood?: any; lx?: number; ira?: 'cheer' | 'worry'}> = ({t, mood = 'laugh', lx = 0.4, ira = 'cheer'}) => <g><Kid t={t} id={ira} x={440} y={-130} gh={122} mood={mood} lx={lx} shadow={false} /><Kid t={t} id="point" x={590} y={-134} gh={122} mood={mood} lx={lx} shadow={false} /></g>;
const Streaks: React.FC<T & {o: number; y0?: number; y1?: number; n?: number}> = ({t, o, y0 = 60, y1 = 860, n = 12}) => o <= 0.02 ? null : <g opacity={cl(o)}>{[...Array(n)].map((_, i) => { const q = (t * 1.9 + rnd(i)) % 1; return <path key={i} d={`M0 0H${180 + 200 * rnd(i * 2)}`} transform={`translate(${mix(-500, 2100, q)} ${mix(y0, y1, rnd(i * 5))})`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.85} />; })}</g>;

/* 13  So they need a sail. A very big one. The captain turns pink. And up go her pyjamas. Whoosh! */
export const S13: React.FC<T> = ({t}) => {
  const sail = wd(13, 'sail') - 0.08, big = wd(13, 'very') - 0.15, one = wd(13, 'one') - 0.05, cap = wd(13, 'captain'), pink = wd(13, 'captain') - 0.06, and = wd(13, 'And') - 0.06, up = wd(13, 'up'), go_ = wd(13, 'go'), pj = wd(13, 'pyjamas'), wh = wd(13, 'Whoosh');
  const v = fly(t, [[L(13) - 0.4, 960, 560, 1.12], [sail, 960, 500, 1.4], [big, 960, 540, 1.3], [big + 0.45, 960, 560, 1.08], [one + 0.1, 960, 560, 1.08], [cap + 0.2, 1170, 600, 1.22]]), z = fly(t, [[pink, 960, 520, 1.25], [pink + 0.4, 960, 470, 1.55], [and + 0.4, 960, 460, 1.66]]);
  const S = 0.66, SX = kf(t, [[wh, 640], [wh + 0.12, 610], [wh + 0.9, 1050]]), SY = 985, open = kf(t, [[up, 0.1], [up + 0.18, 0.3], [go_ - 0.05, 0.3], [go_ + 0.12, 0.62], [pj - 0.05, 0.62], [pj + 0.16, 1]], back), hoist = kf(t, [[and, 0], [up + 0.1, 0.55], [pj, 1]]), fill = kf(t, [[wh - 0.35, 0], [wh - 0.05, -0.12], [wh + 0.13, 1.14], [wh + 0.35, 0.96], [wh + 0.6, 1]]);
  const u = knock(fly(t, [[and, 700, 560, 1.7], [up, 690, 520, 1.7], [pj + 0.2, 690, 420, 1.62], [wh - 0.2, 690, 440, 1.5], [wh + 0.35, 900, 540, 1.04], [LE(13) + 0.7, 960, 540, 1.02]]), t, wh, 34, 0.8);
  const hank = popIn(t, sail, 0.3), PX = 960, stare = t > one, IRA = 480;
  return (
    <g><Paint /><Shots t={t} list={[
      {a: 0, C: (t) => (
        <Set id="deck" v={v}><Gone />
          <Gull t={t} x={1075} y={632} s={0.62} lx={stare ? 0.9 : -0.8} ly={-0.1} lid={0.3} />
          <path d={`M${PX} 1010V230`} stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d={`M${PX} 1010V230`} stroke="#d99a56" strokeWidth={14} strokeLinecap="round" /><circle cx={PX} cy={222} r={17} fill="url(#brassG)" stroke={INK} strokeWidth={5} />
          {hank > 0 && <g transform={`translate(${PX} 330) scale(${hank})`} {...J}><path d="M-86 0H86" stroke={INK} strokeWidth={19} /><path d="M-86 0H86" stroke="#d99a56" strokeWidth={10} /><path d={`M-62 6H62Q${84 + 12 * Math.sin(t * 9)} 60 ${64 + 9 * Math.sin(t * 9)} 104Q0 ${116 + 7 * Math.sin(t * 9 + 1)} -56 104Q${-46 + 12 * Math.sin(t * 9)} 54 -62 6Z`} fill="#fffdf4" stroke={INK} strokeWidth={6} />{[[-26, 34], [22, 38], [-4, 74], [46, 82], [-34, 86]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={8} fill="#e4583f" />)}</g>}
          <Kid t={t} id="worry" x={IRA} y={1005} gh={640} flip mood={t < sail ? 'calm' : t < big ? 'sour' : 'happy2'} was={t < big ? 'calm' : 'sour'} since={t < big ? sail + 0.25 : big} lx={stare ? 1 : 0.7} ly={stare ? 0 : -0.7} />
          <Kid t={t} id="captlaugh" x={1450} y={1000} gh={640} flip mood={t < one + 0.35 ? 'laugh' : 'shock'} was="laugh" since={one + 0.35} lx={t < one + 0.3 ? 0.7 : 0} ly={t < one + 0.3 ? -0.5 : 0} lean={t < one ? 1.6 * Math.sin(t * 14) : 0} dip={0.03 * bump(t, one + 0.3, one + 0.55)} />
          {/* he thinks so too */}
          <Bholu t={t} x={730} y={mix(1700, 1215, pr(t, big, big + 0.4, back))} s={0.8} head feel={stare ? 'sly' : 'worry'} was="worry" since={one} lx={stare ? 0.95 : 0.6} ly={stare ? -0.2 : -0.9} fire={0} armless />
        </Set>)},
      {a: pink, cut: true, C: (t) => (
        <Set id="deck" v={z} blur={0.9}><rect x={-100} y={-60} width={2120} height={1200} fill="#ffb4c4" opacity={0.34 * pr(t, pink, wd(13, 'pink') + 0.2)} /><Glow x={960} y={400} r={620} c="#ffd9e2" o={0.8} />
          <Kid t={t} id="blush" x={960} y={1130} gh={980} mood={t < wd(13, 'pink') + 0.1 ? 'shock' : 'worry'} was="shock" since={wd(13, 'pink') + 0.1} lx={t < wd(13, 'pink') ? 0 : Math.sin(t * 7) * 0.9} ly={0.1} shadow={false} dip={0.02 * bump(t, pink, pink + 0.3)} lean={1.2 * Math.sin(t * 22) * bump(t, pink + 0.1, and)} />
          {[-1, 1].map((d) => [0, 1, 2].map((i) => { const q = (t * 1.7 + i / 3) % 1; return <path key={d + 'a' + i} d={fluff(20 + 34 * q, 7, t, i, 0.3)} transform={`translate(${960 + d * (105 + 190 * q)} ${330 - 130 * q})`} fill="#fff" stroke="#e99ab0" strokeWidth={5} opacity={(1 - q) * pr(t, wd(13, 'pink') - 0.1, wd(13, 'pink') + 0.1)} />; }))}
        </Set>)},
      {a: and, x: 960, y: 540, c: '#fa88a4', C: (t) => (
        <Set id="river" v={u}><Shimmer t={t} y0={790} y1={1060} c="#ffffff" o={0.5} />
          {/* the wind gets ready */}
          <Wind t={t} x={kf(t, [[and, -200], [pj, 150], [wh - 0.1, 130], [wh + 0.2, 330]])} y={330} s={0.85} puff={bump(t, wh - 0.6, wh + 0.1)} blow={pr(t, wh - 0.02, wh + 0.1)} lx={0.8} />
          <Sails t={t} x={SX} y={SY + 14 * ring(t, wh, 9, 2)} s={S} a={-5 * bump(t, wh, wh + 0.6)} fill={fill} open={open} hoist={hoist} go={pr(t, wh, wh + 0.4) * 1.6} feel={t < wh ? 'shock' : 'laugh'} ly={t < wh ? -0.9 : 0} deck={<Bow t={t} mood={t < wh ? 'shock' : 'laugh'} />} />
          <Spray t={t} x={SX - 380} y={1020} s={2.2} o={pr(t, wh, wh + 0.2)} /><Streaks t={t} o={pr(t, wh, wh + 0.15)} />
          <Zing t={t} a={wh} x={700} y={420} r={430} n={20} c="#ffffff" d={0.5} />
        </Set>)},
    ]} /></g>
  );
};

/* 14  They fly past palaces. They fly past the snail. But then the wind stops. Three. Two. One. Whoosh! It only needed a rest. */
export const S14: React.FC<T> = ({t}) => {
  const sn2 = wd(14, 'They', 2) - 0.12, pass = wd(14, 'past', 2) + 0.05, but = wd(14, 'But') - 0.12, stop = wd(14, 'stops') - 0.02, th = wd(14, 'Three') - 0.22, n3 = wd(14, 'Three'), n2 = wd(14, 'Two'), n1 = wd(14, 'One'), wh = wd(14, 'Whoosh'), it = wd(14, 'It') - 0.05, rest = wd(14, 'rest') - 0.1;
  const n = t < n2 - 0.04 ? 3 : t < n1 - 0.04 ? 2 : 1, beat = [n3, n2, n1].reduce((q, a) => q + ring(t, a, 22, 7), 0);
  const v1 = fly(t, [[L(14) - 0.4, 960, 560, 1.04], [sn2, 960, 560, 1.06]]), roll = (a: number) => (t - a) * 1250;
  const run = (t: number) => { const a = but - 0.4, k = cl((t - a) / (stop + 0.35 - a)); let x = 0; const N = 24; for (let i = 0; i < N; i++) { const u = a + ((t - a) * (i + 0.5)) / N, w = 1 - cl((u - stop + 0.3) / 0.65); x += w * ((t - a) / N) * 1000; } return k >= 0 ? x : 0; };
  const v2 = fly(t, [[but, 960, 540, 1.03], [stop, 960, 540, 1.04], [stop + 0.6, 900, 560, 1.12]]), v3 = knock(fly(t, [[th, 960, 580, 1.08], [n3, 960, 590, 1.14], [n2, 960, 600, 1.2], [n1, 960, 610, 1.28], [wh, 960, 610, 1.34]]), t, n1, 6), v4 = knock(fly(t, [[wh - 0.1, 960, 540, 1.03], [LE(14) + 0.7, 960, 540, 1.05]]), t, wh, 36, 0.8);
  const sagf = 1 - pr(t, stop - 0.05, stop + 0.4, eio), shipX = mix(-1300, 3100, cl((t - pass + 0.3) / 1.05)), spinT = pass + 0.15, spin = t < spinT ? 0 : 5.5 * (1 - Math.exp(-(t - spinT) * 1.9)), f2 = kf(t, [[wh - 0.06, -0.1], [wh + 0.1, 1.16], [wh + 0.3, 0.95], [wh + 0.5, 1]]);
  const sx4 = kf(t, [[wh, 820], [wh + 0.1, 790], [wh + 0.8, 1130]]), roll4 = t < wh ? 0 : (t - wh) * 700;
  return (
    <g><Paint /><Shots t={t} list={[
      {a: 0, C: (t) => (
        <g><Roll id="river" x={600 + roll(L(14) - 0.4)} v={v1} d={1} /><Streaks t={t} o={0.8} />
          <g transform={`translate(960 540) scale(${v1.z}) translate(-960 -540)`}><Ship t={t} x={260 + 14 * Math.sin(t * 5)} y={860 + 12 * Math.sin(t * 7)} s={1.75} a={-1.6 + Math.sin(t * 6)} bare mast tall={1200} go={1.4} wheel={101} name={false} face={<InWindow t={t} feel="laugh" lx={0.8} />}
            deck={<g><Kid t={t} id="guests" x={410} y={-130} gh={126} moods={['happy', 'laugh', 'laugh']} lx={0.6} lean={-3 + Math.sin(t * 13)} shadow={false} /></g>}
            front={<g><Kid t={t} id="lean" x={548} y={-126} gh={132} mood="laugh" lx={0.8} lean={2 + 1.5 * Math.sin(t * 9)} shadow={false} /><Gull t={t} x={694} y={-246} s={0.42} flap={1} a={-14 + 9 * Math.sin(t * 12)} wide={1} lx={0.6} ly={0.2} /></g>} />
          <Spray t={t} x={1470} y={960} s={2.4} /></g></g>)},
      {a: sn2, cut: true, C: (t) => (
        <Set id="river" v={knock({cx: 960, cy: 540, z: 1.02}, t, pass, 16, 0.7)}>
          {t > pass - 0.32 && <Sails t={t} x={shipX} y={880} s={0.6} fill={1.05} go={1.8} name={false} a={-2} deck={<Bow t={t} />} />}
          <Streaks t={t} o={bump(t, pass - 0.3, pass + 1)} y1={900} n={16} />
          <Bank t={t} y={QUAY} seed={1} />
          <Puff t={t} a={spinT} x={960} y={QUAY} s={1.3} c="#ffffff" />
          <Snail t={t} x={1030 + 40 * pr(t, spinT, spinT + 0.6)} y={QUAY + 6 - 60 * Math.abs(bump(t, spinT, spinT + 0.4))} s={1.2} crawl={t < spinT ? 1 : 0} spin={spin} wave={pr(t, spinT + 0.05, spinT + 0.2)} lx={t < spinT ? 0.6 : 0} happy={t > spinT + 0.5} />
        </Set>)},
      {a: but, x: 1000, y: 540, c: '#fa88a4', C: (t) => (
        <g><Roll id="river" x={500 + run(t)} v={v2} d={1} /><Streaks t={t} o={1 - pr(t, stop - 0.2, stop)} />
          <g transform={`translate(960 540) scale(${v2.z}) translate(${-pin(v2).cx} ${-pin(v2).cy})`}>
            <Sails t={t} x={1130} y={975} s={0.66} fill={sagf} go={1.4 * sagf} feel={t < stop ? 'laugh' : 'worry'} ly={t < stop ? 0 : -0.9} a={3 * bump(t, stop, stop + 0.5)} deck={<Bow t={t} mood={t < stop ? 'laugh' : 'shock'} />} />
            <Wind t={t} x={400} y={360 + 110 * (1 - sagf)} s={0.95} blow={sagf} tired={1 - sagf} lx={sagf > 0.5 ? 0.8 : 0.2} ly={0.2} /></g></g>)},
      {a: th, x: 960, y: 640, c: '#fff3d3', d: 0.3, C: (t) => (
        <Set id="deck" v={v3}><Gone />
          {/* the empty legs of the pyjamas hang down from above; everybody counts on whatever they have */}
          <g transform="translate(1180 -445)"><Pyjamas t={t} x={0} y={0} s={0.95} fill={-0.1 * pr(t, n1, wh)} open={1} /></g>
          <Wind t={t} x={520} y={330} s={0.8 + 0.1 * pr(t, n3, wh)} tired={1 - pr(t, n3, n2)} puff={kf(t, [[n3, 0], [n2, 0.45], [n1, 0.9], [wh, 1.5]])} lx={0.4} ly={0.3} />
          <Kid t={t} id="worry" x={390} y={1010} gh={640} flip mood={t < n2 ? 'worry' : 'happy2'} was="worry" since={n2} lx={0.8} ly={-0.4} />
          <Gull t={t} x={1500} y={632} s={1.0} up={n} lx={-0.5} ly={-0.2} flip lid={0.15} />
          <Bholu t={t} x={960} y={1130} s={1.02} head feel={t < n1 ? 'happy' : 'hungry'} was="happy" since={n1} ly={-0.35} lx={-0.2} fire={0} open={talk(t, n3, n3 + 0.3) + talk(t, n2, n2 + 0.3) + talk(t, n1, n1 + 0.45)} sq={0.035 * beat} l={[-330, -420 - 26 * Math.abs(beat)]} ln={n} la={-6} r={[330, -420 - 26 * Math.abs(beat)]} rn={n} ra={6} />
        </Set>)},
      {a: wh - 0.06, cut: true, C: (t) => (
        <g><Roll id="river" x={500 + roll4} v={v4} d={1} /><Streaks t={t} o={pr(t, wh, wh + 0.1) * (1 - 0.6 * pr(t, it, it + 0.5))} />
          <g transform={`translate(960 540) scale(${pin(v4).z}) translate(${-pin(v4).cx} ${-pin(v4).cy})`}>
            <Sails t={t} x={sx4} y={975 + 16 * ring(t, wh, 9, 2)} s={0.66} fill={f2} go={1.6} a={-5 * bump(t, wh, wh + 0.6)} feel="laugh" deck={<Bow t={t} />} /><Spray t={t} x={sx4 - 380} y={1010} s={2.2} />
            <Wind t={t} x={kf(t, [[wh, 300], [wh + 0.2, 400], [it, 380], [it + 0.45, 500]])} y={350} s={kf(t, [[it, 0.95], [it + 0.45, 1.4]])} blow={1 - pr(t, it, it + 0.3)} lx={t < it ? 0.8 : 0} ly={0} wink={t > rest && t < rest + 0.55} />
            <Zing t={t} a={wh} x={870} y={420} r={430} n={20} c="#ffffff" d={0.5} /></g></g>)},
    ]} /></g>
  );
};

/* the two spoons: the same size, the same light, no hint */
const Guess: React.FC<T & {tags?: boolean; wood?: number; both?: number}> = ({t, tags, wood = 0}) => {
  const your = wd(15, 'Your') - 0.1, two = wd(15, 'Two') - 0.1, w = wd(15, 'wood') - 0.05, p = wd(15, 'plastic') - 0.05, q = wd(15, 'renewable') + 0.55, x = 960, y = 1010, s = 1.05;
  const up = pr(t, two, two + 0.35, back), pt = pr(t, your, your + 0.25, back) * (1 - pr(t, two - 0.15, two + 0.05)), v = fly(t, [[L(15) - 0.4, 960, 640, 1.3], [your + 0.3, 960, 600, 1.42], [two + 0.4, 960, 560, 1.1], [wd(16, 'Wood'), 960, 560, 1.12], [wd(16, 'Wood') + 0.4, 820, 480, 1.4]]);
  const HL: P = [-320, -290], HR: P = [320, -290], hx = [x + HL[0] * s, x + HR[0] * s], hy = y + HL[1] * s, tick = Math.floor((t - q) / 0.5), eyes = t < two ? 0 : t < w ? 0 : t < p ? -0.9 : t < wd(15, 'Which') ? 0.9 : t < q ? 0 : tick % 2 ? 0.9 : -0.9;
  const sp = (k: number) => <Spoon key={k} kind={k ? 'plastic' : 'wood'} x={k ? HR[0] : HL[0]} y={HL[1] + 60 + 900 * (1 - up)} s={0.96} a={(k ? 1 : -1) * 4 + 3 * sn(t, 2.2)} />, win = wood > 0;
  return (
    <Set id="engine" v={v}>
      <Bholu t={t} x={x} y={y} s={s} pipe feel={win ? 'happy' : t < two ? 'happy' : t < q ? 'calm' : 'sly'} was={win ? 'sly' : t < q ? 'happy' : 'calm'} since={win ? wd(16, 'Wood') : t < q ? two : q} lx={win ? -0.8 : eyes} ly={win ? -0.7 : t < two ? 0 : t < q && t > w ? -0.6 : 0} fire={0} open={win ? 0.45 * bump(t, wood, wood + 0.6) : 0} sq={win ? 0.05 * ring(t, wood, 18, 5) : 0.012 * (t > q ? Math.abs(Math.sin(((t - q) / 0.5) * 3.14)) : 0)}
        l={up > 0.02 ? [mix(-240, HL[0], up), mix(-150, HL[1], up)] : [-250, -150]} ln={0} la={up > 0.5 ? -4 : undefined} r={up > 0.02 ? [mix(240, HR[0], up), mix(-150, HR[1], up)] : [mix(250, 215, pt), mix(-150, -250, pt)]} rn={up > 0.02 ? 0 : pt > 0.3 ? 1 : 9} ra={up > 0.5 ? 4 : pt > 0.3 ? 0 : undefined}
        food={up > 0 ? <g>{sp(0)}{sp(1)}</g> : undefined} />
      {pt > 0.05 && <Zing t={t} a={your + 0.2} x={x + 226} y={y - 330} r={70} n={9} />}
      {tags && <g><Point t={t} a={w} x={hx[0] - 20} y={hy - 300} dx={-262} dy={90} s={72}>Wood</Point><Point t={t} a={p} x={hx[1] + 20} y={hy - 300} dx={262} dy={90} s={72}>Plastic</Point></g>}
      {win && <g><Glow x={hx[0]} y={hy - 330} r={260} c="#d8ffb0" o={0.4 * cl((t - wood) * 5)} />{[[-1, -300, 1.0, 0], [1, -210, 0.9, 0.08], [-1, -120, 0.75, 0.16], [1, -385, 0.85, 0.22]].map(([d, Y, k, a], i) => <path key={i} d="M0 0Q18 -46 74 -44Q70 6 0 0Z" transform={`translate(${hx[0] + d * 10 - 14} ${hy + Y + 60}) scale(${d * k * popIn(t, wood + a, 0.3) * 1.15} ${k * popIn(t, wood + a, 0.3) * 1.15})`} fill={`url(#leaf${'ABC'[i % 3]})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" />)}<Zing t={t} a={wood} x={hx[0]} y={hy - 260} r={210} n={14} c="#c8ff9a" /></g>}
    </Set>
  );
};
/* 15  Your turn. Two spoons. One is wood, one is plastic. Which one comes from something renewable?  (two seconds of ticking) */
export const S15: React.FC<T> = ({t}) => <g><Paint /><Guess t={t} tags /></g>;

/* 16  Wood! A new tree can grow. But most plastic is made from fossil fuels. */
export const S16: React.FC<T> = ({t}) => {
  const wood = wd(16, 'Wood') - 0.02, a = wd(16, 'A') - 0.1, tree = wd(16, 'tree') - 0.05, grow = wd(16, 'grow'), but = wd(16, 'But') - 0.12, pl = wd(16, 'plastic') - 0.1, made = wd(16, 'made'), fos = wd(16, 'fossil') - 0.1;
  const v = fly(t, [[a, 960, 640, 1.2], [grow, 960, 600, 1.1], [but + 0.3, 960, 600, 1.12]]), g = kf(t, [[a + 0.05, 0], [tree, 0.5]]), T1 = pr(t, tree, tree + 0.35, back);
  const u = fly(t, [[but, 960, 600, 1.08], [pl + 0.3, 960, 600, 1.08], [fos + 0.4, 1010, 660, 1.16], [LE(16) + 0.6, 1015, 665, 1.18]]), BXX = 540, by = 1005, bs = 1, H: P = [540, -440], tip = pr(t, pl, made - 0.1, eio), ang = mix(0, 112, tip), rad = (ang * Math.PI) / 180, bowl: P = [BXX + H[0] + Math.sin(rad) * 372, by + H[1] + 40 - Math.cos(rad) * 372], CX = 1410;
  const drops = [0, 1, 2, 3, 4, 5].map((i) => made - 0.1 + i * 0.34);
  return (
    <g><Paint /><Shots t={t} list={[
      {a: 0, C: (t) => <Guess t={t} wood={wood} />},
      {a, x: 600, y: 420, c: '#a5e08a', C: (t) => (
        <Set id="river" v={v} blur={0.8}><Glow x={960} y={480} r={600} c="#fffbe0" o={0.6} /><path d="M-200 910Q500 850 960 868T2120 890V1200H-200Z" fill="url(#grass)" stroke={INK} strokeWidth={7} />
          {[[330, 900, 1.05, 'leafC', 2], [1590, 905, 1.1, 'leafB', 5]].map(([x, y, s, c, k]) => <Tree key={x as number} t={t} seed={k as number} x={x as number} y={(y as number) - 24 * Math.abs(bump(t, grow, grow + 0.4))} s={s as number} c={c as string} lx={x as number > 900 ? -0.9 : 0.9} happy={t > grow - 0.05} />)}
          <Stump x={690} y={948} s={1.15} />{T1 < 0.98 && <Seedling t={t} x={960} y={920} s={1.7 * (1 - T1)} grow={g} face="happy" />}{T1 > 0 && <Tree t={t} seed={1} x={960} y={930} s={1.72 * T1} c="leafA" happy={t > grow - 0.05} />}
          <Zing t={t} a={tree + 0.1} x={960} y={480} r={300} n={16} c="#c8ff9a" d={0.55} /><Puff t={t} a={tree} x={960} y={920} s={1.5} c="#f2ffd8" />
        </Set>)},
      {a: but, x: 1300, y: 600, c: '#f0567a', C: (t) => (
        <Set id="engine" v={u}>
          <g transform={`translate(${mix(900, 0, pr(t, but + 0.1, but + 0.5, back))} 0)`}><Crate x={CX} y={1010} w={760} h={150} word="" part="back" />{[-230, -120, 0, 120, 230].map((x, i) => <Lump key={x} x={CX + x} y={842 + (i % 2) * 10} k={i} s={1.3} a={i * 40} />)}
            {drops.map((d, i) => { const q = cl((t - d) / 0.4); return q <= 0 || q >= 1 ? null : <path key={i} d="M0 -34Q22 0 0 16Q-22 0 0 -34Z" fill="url(#oil)" stroke={INK} strokeWidth={5} transform={`translate(${bowl[0] + 14} ${mix(bowl[1] + 60, 846, q * q)}) scale(${0.9 + 0.5 * q})`} />; })}
            <Crate x={CX} y={1010} w={760} h={150} word="Fossil fuels" ts={100} part="front" /></g>
          <Bholu t={t} x={BXX} y={by} s={bs} pipe feel={t < made ? 'calm' : 'shock'} was="calm" since={made} lx={0.95} ly={t < made ? -0.5 : 0.1} fire={0} open={0.4 * bump(t, made, made + 0.7)} l={[-250, -150]} r={H} rn={0} ra={ang * 0.6} food={<Spoon kind="plastic" x={H[0]} y={H[1] + 40} s={0.96} a={ang} />} />
          {t > made - 0.25 && <path d={`M0 -20Q${20} 8 0 ${18 + 8 * sn(t, 0.34)}Q-20 8 0 -20Z`} fill="url(#oil)" stroke={INK} strokeWidth={5} transform={`translate(${bowl[0] + 14} ${bowl[1] + 54}) scale(1.1)`} />}
        </Set>)},
    ]} /></g>
  );
};

/* the festival: lanterns, the ship and the biggest pyjamas on the river */
const Lanterns: React.FC<T & {n?: number; a: number; y1?: number}> = ({t, n = 26, a, y1 = 60}) => <g>{[...Array(n)].map((_, i) => { const p = (((t - a) * 0.055 + rnd(i * 3)) % 1 + 1) % 1; return <Lantern key={i} t={t} x={60 + ((i * 397) % 1800) + sn(t, 4, rnd(i)) * 18} y={mix(860, y1 - 160, p)} s={0.22 + 0.3 * rnd(i * 7)} k={i} />; })}</g>;
const FX = 940, FY = 800, FS = 0.52;
/* 17  Sunset. A thousand lanterns, and the biggest pyjamas on the river. The captain would like them back, please. */
export const S17: React.FC<T> = ({t}) => {
  const lan = wd(17, 'thousand') - 0.2, big = wd(17, 'biggest') - 0.25, back_ = wd(17, 'back'), pl = wd(17, 'please');
  const theCap = wd(17, 'captain') - 0.35;
  const v = fly(t, [[L(17) - 0.4, 960, 620, 1.12], [lan + 0.6, 960, 500, 1.04], [big, 960, 480, 1.08], [big + 0.6, 970, 380, 1.55], [wd(17, 'river'), 970, 390, 1.5], [theCap, 960, 540, 1.1], [theCap + 0.55, 960, 540, 1.04], [back_, 960, 540, 1.04], [pl + 0.1, 560, 640, 1.65], [LE(17) + 0.7, 556, 640, 1.72]]);
  const look = t > pl - 0.2, all = t > theCap + 0.2;
  return (
    <g><Paint /><Set id="landing" v={v}><Glow x={960} y={520} r={620} c="#fff0b0" o={0.6 + 0.1 * sn(t, 2.4)} />
      <Lanterns t={t} a={L(17) - 3} n={16} /><Shimmer t={t} y0={820} y1={1060} c="#fff3b8" o={0.8} />
      <Sails t={t} x={FX} y={FY + sn(t, 3.2) * 5} s={FS} fill={0.8 + 0.12 * sn(t, 2.6)} glow={1} feel="happy" lx={0} name={false} />
      <Lanterns t={t} a={L(17) - 11} n={14} /><Sparks t={t} n={14} x={300} y={100} w={1300} h={640} c="#ffffff" r={16} />
      <Bank t={t} y={985} seed={2} />
      <Kid t={t} id="cheer" x={1290} y={1030} gh={480} mood={all ? 'laugh' : 'happy'} lx={-0.5} ly={-0.4} dip={0.03 * Math.abs(Math.sin(t * 5))} />
      <Kid t={t} id="guests" x={1640} y={1035} gh={480} moods={['happy', 'laugh', 'happy2']} lx={-0.7} ly={-0.4} lean={all ? 2 * Math.sin(t * 6) : 0} />
      <Kid t={t} id="point" x={500} y={1035} gh={500} mood={look ? 'worry' : t > theCap ? 'sour' : 'happy2'} was={look ? 'sour' : 'happy2'} since={look ? pl - 0.2 : theCap} lx={look ? -0.15 : 0.8} ly={look ? 0.05 : -0.6} lean={-1.5 * bump(t, theCap, theCap + 0.5)} dip={0.02 * bump(t, theCap - 0.05, theCap + 0.2)} />
      <Gull t={t} x={250} y={985} s={0.86} lx={look ? 0.2 : 0.7} ly={look ? 0 : -0.6} lid={look ? 0.45 : 0.15}><Hat x={80} y={-172} w={118} a={-8} /></Gull>
    </Set></g>
  );
};

/* the last hole in the ground */
const Burrow: React.FC<T & {wake: number; com: number; few: number; yr: number}> = ({t, wake, com, few, yr}) => {
  const w = pr(t, wake, wake + 0.35, back) * (1 - pr(t, yr, yr + 0.7)), v = {z: kf(t, [[wake - 0.4, 1.0], [com, 1.12], [yr + 1, 1.2]])};
  return (
    <g transform={`translate(960 600) scale(${v.z}) translate(-960 -600)`}>
      <rect x={-300} y={-300} width={2520} height={1800} fill="#d9a27c" /><Earth y0={-160} hs={[200, 700, 700]} cs={['#f0cf96', '#e3b094', '#cbb2cf']} grass={false} x0={-300} x1={2220} />
      <path d="M330 940Q240 560 470 350Q700 170 1010 180Q1370 190 1530 420Q1660 640 1590 940Q960 1010 330 940Z" fill="#8a6a86" stroke={INK} strokeWidth={10} /><path d="M390 910Q320 590 520 400Q720 240 1010 246Q1330 250 1470 450Q1590 640 1530 910Q960 970 390 910Z" fill="#ffe0a6" />
      <Glow x={1290} y={640} r={620} c="#fff6c8" o={0.9 + 0.1 * sn(t, 1.1)} />
      {[[560, 430, 40], [860, 300, 28], [1180, 306, 34]].map(([x, y, a], i) => <Lump key={i} x={x} y={y} s={0.9} k={i} a={a} />)}
      {/* a bed, a rug, a lamp */}
      <ellipse cx={940} cy={915} rx={480} ry={42} fill="#c9788c" stroke={INK} strokeWidth={6} /><ellipse cx={940} cy={913} rx={390} ry={28} fill="none" stroke="#ffe0a6" strokeWidth={9} />
      <g {...J}><path d="M1220 900H1390V770H1220Z" fill="url(#wood)" stroke={INK} strokeWidth={7} /><path d="M1236 826H1374" stroke="#7c4a22" strokeWidth={5} /><circle cx={1305} cy={858} r={9} fill="url(#brassG)" stroke={INK} strokeWidth={4} /></g><Lamp t={t} x={1305} y={770} s={1.25} />
      <Coaly t={t} x={880} y={890 - 14 * bump(t, wake, wake + 0.3)} s={1.62} wake={w} lx={0} ly={t < few ? -0.2 : 0.1} parcel={1} wave={pr(t, com, com + 0.2) * (1 - pr(t, few, few + 0.4))} talk={talk(t, com, com + 0.5) + talk(t, wd(18, 'In'), wd(18, 'years') + 0.55)} />
    </g>
  );
};
/* 18  And Bholu? He is a flower pot now. But he still rings the bell. Ting! And deep under the ground, somebody answers. "Coming! In a few million years." */
export const S18: React.FC<T> = ({t}) => {
  const he = wd(18, 'He') - 0.1, flow = wd(18, 'flower'), now = wd(18, 'now'), but = wd(18, 'But') - 0.1, bell = wd(18, 'rings') - 0.1, ting = wd(18, 'Ting'), dive = wd(18, 'And', 2) + 0.05, land = wd(18, 'somebody') - 0.05, com = wd(18, 'Coming'), few = wd(18, 'In'), yr = wd(18, 'years'), card = LE(18) + 0.45;
  const H = 3300, p = pr(t, dive, land, (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2)), Yd = H * p, BXX = 860, by = 1010, bs = 1.12, bx = 1330, bt = 300;
  const v = knock(fly(t, [[L(18) - 0.4, 960, 560, 1.12], [he + 0.3, 900, 600, 1.3], [flow, 870, 640, 1.55], [now + 0.4, 870, 640, 1.62], [but + 0.4, 960, 580, 1.2], [ting, 1000, 560, 1.26], [dive, 980, 600, 1.2]]), t, ting, 9), reach = pr(t, bell, bell + 0.35, eio), pull = 26 * bump(t, ting - 0.25, ting + 0.14), hand: P = [(bx - BXX) / bs, (bt + 262 + pull - by) / bs];
  const feel: Feel = t < flow + 0.1 ? 'happy' : t < now ? 'hungry' : t < but ? 'worry' : 'happy';
  return (
    <g><Paint />
      {p < 0.32 && <g transform={`translate(0 ${-Yd})`}><Set id="landing" v={v}><Glow x={960} y={520} r={620} c="#fff0b0" o={0.6} /><Lanterns t={t} a={L(17) - 11} n={18} />
        <Bank t={t} y={960} seed={2} />
        {/* the bell on its post */}
        <g {...J}><path d={`M${bx + 190} 990V${bt - 40}Q${bx + 186} ${bt - 78} ${bx + 140} ${bt - 78}H${bx - 20}`} stroke={INK} strokeWidth={32} fill="none" /><path d={`M${bx + 190} 990V${bt - 40}Q${bx + 186} ${bt - 78} ${bx + 140} ${bt - 78}H${bx - 20}`} stroke="#e8b84a" strokeWidth={18} fill="none" /><path d={`M${bx} ${bt - 78}V${bt - 10}`} stroke={INK} strokeWidth={16} /></g>
        <Bell x={bx} y={bt} s={1} swing={24 * ring(t, ting, 11, 1.1)} pull={pull} /><Zing t={t} a={ting} x={bx} y={bt + 100} r={150} n={14} d={0.6} /><Zing t={t} a={ting + 0.16} x={bx} y={bt + 100} r={200} n={14} d={0.6} c="#fff3a6" />
        <Kid t={t} id="captlaugh" x={330} y={1020} gh={600} mood={t > flow && t < but ? 'worry' : 'happy2'} lx={0.7} ly={0.2} />
        <Bholu t={t} x={BXX} y={by} s={bs} pot={1} feel={feel} was={t < now ? 'happy' : t < but ? 'hungry' : 'worry'} since={t < now ? flow + 0.1 : t < but ? now : but} lx={t < flow ? 0 : t < now - 0.05 ? 0.35 : t < but ? 0 : t < dive ? 0.8 : 0} ly={t < flow ? 0 : t < now - 0.05 ? 1 : t < but ? 0 : -0.1} fire={0} open={t < flow ? 0 : 0.14 * bump(t, flow, now)} puff={0.18 * bump(t, flow, now + 0.1)} sq={0.014 * Math.sin(t * 44) * bump(t, flow + 0.05, now + 0.3)}
          l={[-255, -150]} ln={9} r={reach > 0 ? [mix(300, hand[0], reach), mix(-76, hand[1], reach)] : [300, -76]} rn={reach > 0.9 ? 0 : 9} ra={reach > 0.5 ? 0 : undefined}
          food={<Sunflower t={t} x={176} y={-168 + 3 * sn(t, 1.7)} s={0.92} a={100} stem={150} />} />
      </Set></g>}
      {p > 0 && p < 1 && <g transform={`translate(0 ${1080 - Yd})`}><Earth y0={0} hs={[330, 420, 380, 460, 330, 460]} />{[[420, 560, 'bone'], [1500, 900, 's'], [600, 1300, 's']].map(([x, y], i) => <path key={i} d={`M${x} ${y}q80 -30 170 -4q90 26 180 -8`} stroke="#fff" strokeWidth={14} opacity={0.4} fill="none" strokeLinecap="round" />)}{[...Array(9)].map((_, i) => <Lump key={i} x={120 + i * 210} y={1660 + (i % 3) * 60} k={i} s={1.5} a={i * 50} />)}</g>}
      {p > 0.6 && <g transform={`translate(0 ${H - Yd})`}><Burrow t={t} wake={land + 0.1} com={com} few={few} yr={yr + 0.45} /></g>}
      {p > 0.98 && t < card && <Txt x={1660} y={120} s={48} c={INK}>not to scale</Txt>}
      {t > dive && p < 1 && <Streaks2 o={Math.sin(p * 3.14)} t={t} />}
      <Recap t={t} a={card} rows={[
        {q: 'How soon can nature make it again?', pic: <Sandglass t={t} x={0} y={0} s={0.44} run={((t - card) * 0.16) % 1} />},
        {q: 'Air, water, forests: renewable', pic: <Tree t={t} x={0} y={54} s={0.31} c="leafA" happy />},
        {q: 'Fossil fuels: non-renewable', pic: <g><Lump x={-16} y={10} s={1.15} /><Lump x={22} y={22} k={1} s={0.86} /></g>},
        {q: 'Use them with care', pic: <g><Spanner x={-26} y={52} s={0.4} a={-16} /><g transform="translate(24 50)"><Seedling t={t} x={0} y={0} s={0.62} grow={0.8} face={null} /></g></g>},
      ]} />
      {t > card + 1 && <Snail t={t} x={kf(t, [[card + 1, 1500], [card + 8, 1620]], lin)} y={mix(-60, 88, pr(t, card + 1, card + 1.35, back))} s={0.42} crawl={1} wave={pr(t, card + 4.6, card + 4.8)} lx={0} />}
    </g>
  );
};
const Streaks2: React.FC<T & {o: number}> = ({t, o}) => <g opacity={0.7 * cl(o)}>{[...Array(10)].map((_, i) => { const q = 1 - ((t * 2.4 + rnd(i)) % 1); return <path key={i} d="M0 0V260" transform={`translate(${rnd(i * 5) * 1920} ${mix(-300, 1200, q)})`} stroke="#fff" strokeWidth={9} strokeLinecap="round" />; })}</g>;
