// "Who Stopped the Ketchup?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, L, LE, Motes, Poof, Rays, Roll, Shimmer, Spark, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type Mood, type P, type Scene} from '@kit';
import {Pop, Recap, Txt, widthOf} from './text';
import {
  Basket, Bird, Bottle, Drops, Flag, GRIP, Guests, Halo, INK, Iris, Napkin, Paint, Person, Puff, Pyramid, RED, Raincoats, SPANNER, SECTOR, Samosa, Set, Snail, Speed, Splat, Squasher, Table, Tomato, TomatoSea, Towel, Tractor,
  Truck, Wheel, Wig, at, blob, bump, lin, mouthOf, onM, popIn, ring, spot, type Feels,
} from './cast';
import {BirdTowel, Can, Chair, Clock, Crate, Disc, Hammer, HangSign, Jack, LunchBox, Mirror, Note, Plant, Pot, RedScreen, Slice, Stall} from './props';

type T = {t: number};
const Air: React.FC<T & {n?: number}> = ({t, n = 24}) => <Motes t={t} n={n} c="#fff3bf" o={0.6} r={3.4} />;
/** the first of these moments that has not come yet decides: pick(t, [[12.5, 'a'], [14, 'b']], 'c') */
const pick = <X,>(t: number, k: [number, X][], last: X): X => { for (const [b, v] of k) if (t < b) return v; return last; };
/** a mood that changes at the moments given: spreads mood, was, since */
const moods = (t: number, k: [number, Feels][]): {mood: Feels; was: Feels; since: number} => {
  let i = 0; k.forEach(([a], j) => { if (t >= a) i = j; });
  return {mood: k[i][1], was: k[Math.max(0, i - 1)][1], since: k[i][0]};
};
/** a jump: get ready, up, land. gives up, sq */
const jump = (t: number, land: number, h = 120) => {
  const a = land - 0.42, b = land - 0.24;
  return {up: t < b || t > land ? 0 : Math.sin(((t - b) / (land - b)) * Math.PI) * h, sq: t < a ? 0 : t < b ? 0.16 * Math.sin(((t - a) / (b - a)) * Math.PI) : t < land ? -0.08 : 0.26 * Math.exp(-(t - land) * 9) * Math.cos((t - land) * 24)};
};

/* ---- the party: the same table and the same six guests every time ---- */
const GX = [495, 704, 880, 1067, 1251, 1429]; // where each guest sits
const GY = 1000, GK = 0.9, TY = 800;
const toward = (x: number, ly = 0.35) => (i: number): P => [cl((x - GX[i]) / 420, -1, 1), ly];
const Party: React.FC<T & {children?: any; g: Omit<React.ComponentProps<typeof Guests>, 't' | 'x' | 'y' | 'k'>; hop?: number; piles?: boolean; under?: any}> = ({t, g, children, hop = 0, piles = true, under}) => (
  <g>
    <ellipse cx={960} cy={1004} rx={700} ry={20} fill="#33406e" opacity={0.18} />
    {under}
    <Guests t={t} x={960} y={GY} k={GK} {...g} />
    <Table x0={60} x1={1860} y={TY} y1={1052} />
    {piles && <><Pyramid x={262} y={TY - 2} rows={5} w={74} hop={hop} /><Pyramid x={1662} y={TY - 2} rows={5} w={74} hop={hop} /></>}
    {children}
  </g>
);

/* 0  A thousand samosas are ready. The ketchup is not. Shake the bottle. Shake it again. Pffft. That was air. So where is all the ketchup? */
const S0: React.FC<T> = ({t}) => {
  const not = wd(0, 'ketchup') - 0.1, s1 = wd(0, 'Shake') - 0.1, s2 = wd(0, 'Shake', 2) - 0.1, pf = wd(0, 'Pffft') - 0.02, air = wd(0, 'air') - 0.1, so = wd(0, 'So') - 0.15;
  const BX = 976, v = knock(fly(t, [[0, 300, 650, 2.35], [0.95, 330, 645, 2.2], [2.0, 960, 610, 1.08], [not, 960, 610, 1.1], [not + 0.5, BX, 650, 1.85], [s1, BX, 640, 1.7], [pf - 0.2, BX, 640, 2.0], [pf + 0.5, BX, 640, 1.75], [so, BX, 645, 1.95], [LE(0) + 0.5, BX, 640, 2.25]], 0.6), t, pf, 0);
  const shaking = (t > s1 + 0.12 && t < s1 + 0.85) || (t > s2 + 0.05 && t < pf - 0.32) ? 1 : 0;
  const turn = kf(t, [[s1 - 0.3, 0], [s1 + 0.12, 180], [air - 0.1, 180], [air + 0.4, 360]]), lift = kf(t, [[s1 - 0.3, 0], [s1 + 0.1, 112], [air - 0.1, 112], [air + 0.4, 0]]);
  const cough = bump(t, pf - 0.3, pf) * 0.2 - bump(t, pf, pf + 0.2) * 0.22, by = TY - 4 - lift + shaking * Math.sin(t * 44) * 20, ba = turn + shaking * Math.sin(t * 37) * 9;
  const [mx, my] = mouthOf(BX, TY - 4 - 112, 200, 180);
  const lean = t < s1 ? 0.15 : t < pf ? 0.15 + 0.85 * pr(t, s1, s1 + 0.6) : 1 - pr(t, pf + 0.1, pf + 0.35, back);
  const gm = moods(t, [[0, 'happy'], [not, 'guilty'], [s1, 'strain'], [pf - 0.35, 'shock'], [pf, 'strain'], [air, 'guilty']]);
  const crowd: Mood[] = t < s1 ? ['happy2', 'happy2', 'happy', 'happy2', 'happy', 'happy2'] : t < pf + 0.25 ? ['happy2', 'calm', 'happy', 'calm', 'happy', 'happy2'] : ['worry', 'sour', 'shock', 'worry', 'worry', 'sour'];
  const flap = t < pf ? 0 : t - pf;
  return (
    <g>
      <Paint />
      <Set id="terrace" v={v}>
        <Shimmer t={t} y0={530} y1={620} x0={360} x1={1560} n={30} c="#ffffff" o={0.5} />
        <Party t={t} g={{moods: crowd, was: t < pf + 0.25 ? 'happy2' : 'calm', since: t < pf ? s1 : pf + 0.25, look: toward(BX), lean}}>
          {t < 1.6 && <Sparks t={t} n={7} x={120} y={560} w={300} h={220} c="#ffffff" r={13} />}
          <g transform={`translate(${BX} ${TY - 6})`}><path d="M-66 -4H66Q52 14 0 14Q-52 14 -66 -4Z" fill="url(#mSteel)" stroke={INK} strokeWidth={4} opacity={pr(t, s1 - 0.1, s1 + 0.1)} /></g>
          <g opacity={pr(t, s1 - 0.05, s1 + 0.1) * (1 - pr(t, air, air + 0.15))}><Samosa x={BX} y={TY - 10} w={74} /></g>
          <Napkin x={1120 + bump(t, pf + 0.05, pf + 0.9) * 26} y={TY - 14 - bump(t, pf + 0.05, pf + 0.9) * 34} a={flap && flap < 1 ? Math.sin(flap * 16) * 18 * Math.exp(-flap * 2.5) : 0} s={0.85} bend={bump(t, pf + 0.02, pf + 0.9) * 14} />
          <Bottle t={t} x={BX} y={by} h={200} fill={0} a={ba} sq={cough} face {...gm} lx={t > so ? 0 : t > not && t < s1 ? sn(t, 1.2) : 0} ly={t > so ? -0.1 : 0} shadow={lift < 5} />
          <Puff t={t} a={pf} x={mx + 4} y={my + 12} r={27} dx={62} dy={8} d={1.05} />
          <Puff t={t} a={pf + 0.06} x={mx - 6} y={my + 14} r={16} dx={-52} dy={2} d={0.8} />
        </Party>
        <Bird t={t} x={1662} y={553} s={0.8} flip shock={t > pf && t < pf + 0.8} />
      </Set>
      <Air t={t} />
    </g>
  );
};

/* 1  It began with an argument. This is Tractor. This is Squasher. This is Truck. And all three say, "I am the most important!" */
const S1: React.FC<T> = ({t}) => {
  const tr = wd(1, 'Tractor') - 0.12, sq = wd(1, 'Squasher') - 0.12, tk = wd(1, 'Truck') - 0.12, all = wd(1, 'And') - 0.1, me = wd(1, 'I') - 0.12, crack = wd(1, 'important') - 0.05, out = wd(1, 'This') - 0.25;
  const v = knock(knock(knock(fly(t, [[L(1) - 0.4, 960, 760, 1.35], [out - 0.1, 960, 760, 1.5], [out + 0.3, 520, 780, 1.45], [sq - 0.35, 500, 780, 1.52], [sq, 770, 740, 1.42], [tk - 0.35, 770, 740, 1.46], [tk, 1330, 750, 1.42], [all, 1340, 750, 1.46], [all + 0.45, 960, 760, 1.12]], 0.7), t, tr, 10), t, sq, 16), t, tk, 8);
  const fight = 1 - pr(t, out - 0.1, out + 0.15), p = pr(t, me - 0.18, me + 0.12, ei);
  const j1 = jump(t, tr, 70), j2 = jump(t, sq, 60), glance = sn(t, 0.9) > 0 ? 1 : -1, there = t > out;
  // the three push into one picture
  const w = knock(fly(t, [[me, 960, 540, 1.02], [crack, 960, 540, 1.1]], 0.3), t, crack, 26, 0.5), a1 = popIn(t, me, 0.3), a2 = popIn(t, me + 0.24, 0.3), a3 = popIn(t, me + 0.48, 0.3), push = pr(t, me + 0.6, crack), sh = push * (t < crack + 0.05 ? 1 : 0) * Math.sin(t * 60) * 7, hit = t > crack;
  const yell = (a: number): Feels => (hit ? 'shock' : t > a ? 'laugh' : 'proud');
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="road" v={v}>
          <Shimmer t={t} y0={530} y1={640} n={30} c="#ffffff" o={0.5} />
          {there && (
            <g>
              <Squasher t={t} x={950} y={1010} s={0.95} {...moods(t, [[0, 'calm'], [sq, 'proud'], [all + 0.1, 'angry']])} foot={t < sq ? 0.4 : 1} plate={popIn(t, sq + 0.03)} {...j2} lx={t > all ? glance : 0} gauge={t > all ? 0.9 : 0.6} steam={t > all ? 1 : 0} />
              <Tractor t={t} x={400} y={1040} {...moods(t, [[0, 'calm'], [tr, 'proud'], [all + 0.2, 'angry']])} plate={popIn(t, tr + 0.03)} {...j1} lx={t > all ? 1 : 0} roll={pr(t, out, tr) * 200} smoke={t > all ? 0.8 : 0.4} />
              <Truck t={t} x={1510} y={1040} {...moods(t, [[0, 'shut'], [tk + 0.1, 'sleepy'], [all + 0.3, 'angry']])} plate={popIn(t, tk + 0.03)} sq={0.06 * bump(t, tk - 0.1, tk + 0.3)} lx={t > all ? -1 : 0} />
              <Poof t={t} a={tr} x={400} y={1040} r={60} c="#fff4dc" /><Poof t={t} a={sq} x={950} y={1010} r={70} c="#fff4dc" />
              <Bird t={t} x={onM({x: 1510, y: 1040}, 150, -348)[0]} y={onM({x: 1510, y: 1040}, 150, -348)[1]} s={0.9} flip shock={t > all} />
            </g>
          )}
          {fight > 0 && (
            <g transform={`translate(960 830) scale(${fight})`}>
              {[0, 1, 2].map((i) => { const g = t * 7 + i * 2.1; return <g key={i} transform={`translate(${Math.cos(g) * 270} ${Math.sin(g * 1.3) * 130 - 40})`}>{i === 0 ? <Wheel x={0} y={0} r={62} a={t * 700} /> : <path d="M0 -46L13 -14L46 -10L21 12L29 45L0 27L-29 45L-21 12L-46 -10L-13 -14Z" transform={`rotate(${t * 300})`} fill={i === 1 ? '#ffd23a' : '#ff8a73'} stroke={INK} strokeWidth={6} strokeLinejoin="round" />}</g>; })}
              {[...Array(15)].map((_, i) => { const g = i * 0.83 + t * 1.6, r = 130 + 70 * rnd(i); return <circle key={i} cx={Math.cos(g) * r * 1.5} cy={Math.sin(g) * r * 0.85 + sn(t, 0.3, rnd(i)) * 16} r={92 + 26 * rnd(i * 3)} fill={i % 3 ? '#fff8ea' : '#f1e3cb'} stroke="#cdb794" strokeWidth={5} />; })}
              <ellipse rx={230} ry={140} fill="#fff8ea" />
              {[['mGreen', -150, -60, 0], ['mPurple', 40, -140, 0.33], ['mOrange', 170, 20, 0.66]].map(([c, x, y, ph], i) => { const o = sn(t, 0.62, ph as number); return <g key={i} transform={`translate(${(x as number) + o * 30} ${(y as number) + sn(t, 0.41, i * 0.3) * 22}) scale(${0.8 + 0.32 * cl(o + 0.75)})`}><circle r={56} fill={`url(#${c})`} stroke={INK} strokeWidth={6} />{[-20, 20].map((q) => <g key={q}><circle cx={q} cy={-6} r={19} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={q + 5} cy={-4} r={8} fill={INK} /><path d={`M${q - 20} ${q < 0 ? -32 : -18}L${q + 20} ${q < 0 ? -18 : -32}`} stroke={INK} strokeWidth={8} strokeLinecap="round" /></g>)}<path d="M-16 30Q0 18 16 30" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" /></g>; })}
            </g>
          )}
          <Poof t={t} a={out} x={960} y={830} r={150} c="#fff8ea" />
        </Set>
      )}
      <Iris id="i1" x={960} y={540} p={p} c="#ffd23a">
        <Set id="road" v={w} blur={1}>
          <Rays x={960} y={560} n={18} c="#fff6cf" o={0.5} a={t * 12} />
          <Squasher t={t} x={960 - sh} y={mix(1700, 1190, a2)} s={1.36} mood={yell(me + 0.24)} gauge={1} lx={hit ? 1 : sn(t, 0.7)} ly={hit ? -0.7 : 0} foot={0.4} sq={push * 0.05} shadow={false} />
          <Tractor t={t} x={mix(-500, 372 + push * 34, a1) + sh} y={1105} s={1.92} mood={yell(me)} lx={hit ? 1 : 0.6} ly={hit ? -0.8 : 0} shadow={false} smoke={0.6} a={push * -3} />
          <Truck t={t} flip x={mix(2500, 1690 - push * 34, a3) - sh} y={1105} s={1.75} mood={yell(me + 0.48)} lx={hit ? 0.6 : -0.6} ly={hit ? -0.8 : 0} shadow={false} a={push * 3} />
        </Set>
        <g transform={`rotate(${hit ? -1.4 : 0} 960 540)`}>
          <path d="M-60 -60H1980V1140H-60ZM40 40V1040H1880V40Z" fillRule="evenodd" fill="#fffdf4" stroke={INK} strokeWidth={6} />
          {hit && (
            <g fill="none" strokeLinejoin="round" strokeLinecap="round">
              {['M1880 250L1730 200L1650 262L1540 170L1470 196M1730 200L1700 90L1740 40M1650 262L1664 350L1610 410M1880 330L1790 360L1760 460', 'M40 160L170 130L230 190L330 120M170 130L196 40M230 190L240 280'].map((d, i) => <g key={i} strokeDasharray={900} strokeDashoffset={900 * (1 - pr(t, crack, crack + 0.14, lin))}><path d={d} stroke="#5d6d92" strokeWidth={11} opacity={0.5} /><path d={d} stroke="#ffffff" strokeWidth={6} /></g>)}
            </g>
          )}
        </g>
        {hit && [...Array(9)].map((_, i) => { const d = t - crack; return <path key={i} d="M-22 -10L14 -22L24 12L-8 20Z" fill="#e9fbff" stroke="#7a94b8" strokeWidth={3} transform={`translate(${1790 - i * 30 + (rnd(i) - 0.6) * 460 * d} ${210 + 1200 * d * d + (rnd(i * 3) - 0.8) * 420 * d}) rotate(${i * 40 + d * 500}) scale(${0.5 + rnd(i * 7)})`} />; })}
      </Iris>
    </g>
  );
};

/* 2  Tractor works on the farm. Work that takes things straight from nature is the primary sector. "Primary! So I am first," says Tractor. */
const S2: React.FC<T> = ({t}) => {
  const work = wd(2, 'Work') - 0.25, rain = work + 0.35, sun = wd(2, 'things') - 0.05, swell = wd(2, 'straight') - 0.1, grab = wd(2, 'nature') + 0.02, prim = wd(2, 'primary') - 0.3, boast = wd(2, 'Primary', 2) - 0.1, first = wd(2, 'first') - 0.05;
  const v = fly(t, [[L(2) - 0.4, 800, 640, 1.25], [work, 860, 640, 1.27]]), q = pr(t, work, work + 0.4, ei), q2 = pr(t, prim, prim + 0.4, ei);
  const u = fly(t, [[work, 960, 560, 1.04], [grab, 900, 580, 1.2]]);
  const w = knock(fly(t, [[prim, 960, 590, 1.12], [boast, 920, 640, 1.22], [LE(2) + 0.7, 920, 650, 1.27]]), t, first + 0.24, 14);
  const dx = kf(t, [[L(2) - 0.4, 760], [work, 1030]], lin), TM = {x: 860, y: 1010, s: 1.02}, wheelie = kf(t, [[boast + 0.1, 0], [boast + 0.45, -20], [first, -21], [first + 0.2, 0]]), j = {a: wheelie, up: Math.sin((-wheelie * Math.PI) / 180) * -120 * TM.s};
  const blow = t - first - 0.2, ripe = pr(t, swell, grab + 0.05, eio), got = t > grab + 0.12, tom: P = got ? [mix(930, 640, pr(t, grab + 0.15, grab + 0.5)), mix(700, 760, pr(t, grab + 0.15, grab + 0.5))] : [930, 720];
  const pipe = onM({...TM, ...j}, 140, -318);
  return (
    <g>
      <Paint />
      {q < 1 && (
        <Set id="farm" v={v}>
          <Person t={t} id="farmer" x={330} y={1002} k={0.4} mood="happy" lx={0.7} lean={1.5 * sn(t, 2.6)} />
          <Tractor t={t} x={dx} y={1012} s={1.02} mood="happy" roll={dx * 1.1} lx={0.5} a={sn(t, 0.5) * 0.8} smoke={0.7} />
          <Bird t={t} x={onM({x: dx, y: 1012, s: 1.02}, -90, -424)[0]} y={onM({x: dx, y: 1012, s: 1.02}, -90, -424)[1]} s={0.9} />
        </Set>
      )}
      <Iris id="i2" x={1000} y={600} p={q} c="#8fd694">
        {q2 < 1 && (
          <Set id="farm" v={u} blur={1}>
            <g opacity={pr(t, sun, sun + 0.3)}><Rays x={1540} y={300} n={16} c="#fff3b0" o={0.75} a={t * 9} /><Halo x={1540} y={300} r={420} o={1} /><circle cx={1540} cy={300} r={92} fill="#ffd94a" stroke="#f0a122" strokeWidth={8} />{[-30, 30].map((e) => <path key={e} d={`M${1526 + e} 292q14 -18 28 0`} stroke="#a85d10" strokeWidth={8} fill="none" strokeLinecap="round" />)}<path d="M1510 322Q1540 354 1570 322" stroke="#a85d10" strokeWidth={8} fill="none" strokeLinecap="round" /></g>
            <path d="M-120 1200V950Q500 905 1040 922Q1600 905 2040 950V1200Z" fill="#a8693c" stroke="#6d4021" strokeWidth={6} />
            {[...Array(26)].map((_, i) => <ellipse key={i} cx={rnd(i) * 1920} cy={985 + rnd(i * 3) * 120} rx={12 + 14 * rnd(i * 5)} ry={7} fill={i % 2 ? '#8a5430' : '#c08050'} />)}
            <Plant t={t} grow={pr(t, work - 0.1, swell + 0.1, eio)} ripe={ripe} picked={got} />
            {[...Array(12)].map((_, i) => { const d = t - rain - i * 0.05; return d < 0 || d > 0.62 ? null : <path key={i} d="M0 -30Q24 6 0 22Q-24 6 0 -30Z" transform={`translate(${740 + rnd(i * 3) * 620} ${-40 + d * d * 2650}) scale(${0.8 + 0.6 * rnd(i)})`} fill="#5cc3f0" stroke="#2a86b8" strokeWidth={4} />; })}
            {ripe > 0.9 && !got && <Spark x={890} y={640} r={40} c="#ffffff" />}
            <Tractor t={t} x={330} y={1120} s={1.5} {...moods(t, [[0, 'calm'], [swell, 'happy']])} lx={0.9} ly={t > swell ? -0.1 : 0.4} hands={[null, t > grab - 0.45 ? [mix(560, tom[0] - 56, pr(t, grab - 0.45, grab + 0.08)), mix(980, tom[1], pr(t, grab - 0.45, grab + 0.08))] : [600, 990]]} />
            {got && <Tomato x={tom[0]} y={tom[1] + 58} w={166} a={-8} />}
          </Set>
        )}
        <Iris id="i2b" x={960} y={520} p={q2} c="#ffffff">
          <Set id="farm" v={w}>
            <Halo x={840} y={700} r={480} o={0.6} />
            <Person t={t} id={t > first ? 'farmerlaugh' : 'farmer'} x={1370} y={1000} k={0.4} flip={t <= first} mood={t > first ? 'laugh' : 'happy2'} lx={-0.8} lean={t > first ? sn(t, 0.5) * 1.6 : 0} />
            <Basket x={470} y={1030} s={0.95} />
            <Tractor t={t} {...TM} {...j} flag={popIn(t, prim + 0.28, 0.45)} {...moods(t, [[0, 'happy'], [boast, 'proud'], [first, 'laugh'], [first + 0.9, 'proud']])} roll={t > boast && t < first ? t * 500 : 0} smoke={t > first && t < first + 0.8 ? 1.5 : 0.5} />
            <Poof t={t} a={first + 0.2} x={1000} y={1010} r={90} c="#f3dfbb" />
            {/* the bird chose the wrong seat */}
            <Bird t={t} x={pipe[0] - (blow > 0 ? 260 * Math.min(blow, 0.9) : 0)} y={pipe[1] - (blow > 0 ? Math.max(0, 900 * blow - 1000 * blow * blow) : 0)} a={blow > 0 ? -blow * 640 * cl(1.2 - blow) : 0} s={0.95} shock={blow > -0.1} fly={blow > 0.5 && blow < 0.95} />
          </Set>
        </Iris>
      </Iris>
      <Air t={t} />
    </g>
  );
};

/* the factory: the top of the belt, and where Squasher stands behind it */
const BELT = 902, QX = 1040, QY = 872;
/** rollers turning and slats running on the painted belt */
const Belt: React.FC<{x: number}> = ({x}) => (
  <g>{[...Array(30)].map((_, i) => { const X = ((((i * 74 + x) % 2220) + 2220) % 2220) - 150; return <path key={i} d={`M${X} 884L${X - 8} 912`} stroke="#45526b" strokeWidth={6} opacity={0.55} />; })}</g>
);
/** a stamp on each of these moments: how far down the foot is */
const stamping = (t: number, hits: number[]) => Math.max(0.1, ...hits.map((h) => (t < h - 0.16 || t > h + 0.34 ? 0 : t < h ? mix(0.1, 1.26, ei(cl((t - h + 0.16) / 0.16))) : 1.26 * (1 - pr(t, h + 0.1, h + 0.34)))));

/* 3  Squasher works in the factory. In go tomatoes. Splat! Out comes ketchup. Work that turns raw materials into new products is the secondary sector. "I am the clever one," says Squasher. */
const S3: React.FC<T> = ({t}) => {
  const go = wd(3, 'In', 2) - 0.1, hit = wd(3, 'Splat'), outk = wd(3, 'Out') - 0.05, sec = wd(3, 'secondary') - 0.32, clever = wd(3, 'clever') - 0.35;
  const HITS = [hit, wd(3, 'ketchup') + 0.1, wd(3, 'turns') - 0.05, wd(3, 'materials'), wd(3, 'new'), wd(3, 'products') + 0.38], V = 250;
  const v = knock(fly(t, [[L(3) - 0.4, 1040, 600, 1.35], [go, 1000, 640, 1.22], [go + 0.5, 930, 680, 1.24], [hit - 0.35, 900, 650, 1.2], [hit + 0.3, 880, 680, 1.22], [outk + 0.3, 1000, 680, 1.16], [sec - 0.4, 1040, 640, 1.2], [sec, 960, 540, 1.08], [clever - 0.1, 960, 540, 1.08], [clever + 0.4, 890, 510, 1.28], [LE(3) + 0.6, 890, 510, 1.33]]), t, hit, 26);
  const j = t < hit + 0.6 ? jump(t, hit, 150) : {up: 0, sq: 0}, foot = t < hit - 0.5 ? 0.1 + 0.25 * Math.max(0, sn(t, 0.7)) : t < hit + 0.25 ? 1.26 : stamping(t, HITS.slice(1));
  const TR = {x: 440, y: 1096, s: 1.12}, dab = onM(TR, -36, -232), jet = pr(t, hit + 0.02, hit + 0.2, lin), tap = t > clever + 0.35;
  return (
    <g>
      <Paint />
      <Set id="factory" v={v} blur={0.5 * pr(t, clever, clever + 0.4)}>
        <Halo x={QX} y={560} r={480} o={0.45} />
        <Belt x={t * V} />
        <HangSign t={t} a={sec} x={520} y={250} q="Secondary" />
        {HITS.map((h, i) => <Drops key={i} t={t} a={h} x={QX} y={BELT - 20} n={i ? 9 : 26} v={i ? 420 : 900} seed={i * 9} r={i ? 9 : 14} up={0.9} />)}
        <Squasher t={t} x={QX} y={QY} s={0.96} {...moods(t, [[0, 'happy'], [go, 'sly'], [hit - 0.4, 'strain'], [hit + 0.05, 'laugh'], [outk, 'happy'], [clever, 'proud']])} foot={foot} {...j} lx={t > go && t < hit ? -0.8 : t > outk && t < sec ? 0.8 : 0} ly={t > go && t < sec ? 0.7 : 0} gauge={t > clever ? 0.8 : 0.35 + 0.6 * bump(t, hit - 0.4, hit + 0.8)} cap={popIn(t, clever, 0.4)} steam={t > hit ? 0.7 : 0.3} hands={t > clever + 0.05 ? [null, [QX + 128 + (tap ? Math.max(0, sn(t, 0.36)) * 16 : 0), 512 + (tap ? Math.max(0, sn(t, 0.36)) * -10 : 0)]] : undefined} />
        {HITS.map((h, i) => { const x = QX + (t - h) * V; return x < -200 || x > 2100 || t >= h - 0.02 ? null : <Tomato key={i} x={x} y={BELT + 2} w={104} a={sn(t, 1.4, i * 0.3) * 6} sq={j.up > 20 && i === 0 ? -0.05 : 0} />; })}
        {HITS.map((h, i) => { const x = QX + (t - h) * V, k = popIn(t, h + 0.25, 0.3); return t < h + 0.25 || x > 2050 ? null : <Bottle key={i} t={t} x={x} y={BELT + 4} h={196 * k} fill={1} a={sn(t, 0.5, i) * 1.5} shadow />; })}
        <Splat t={t} a={hit} b={hit + 0.75} x={QX} y={BELT} r={150} flat={0.4} seed={3} />
        <Tractor t={t} {...TR} {...moods(t, [[0, 'happy'], [hit + 0.16, 'shock'], [hit + 1.1, 'sad'], [sec, 'sleepy'], [clever, 'sour' as Feels]].map(([a, m]) => [a, m === 'sour' ? 'angry' : m] as [number, Feels]))} lx={t > hit + 0.2 && t < sec ? -0.9 : 0.9} ly={t > hit + 0.2 && t < sec ? -0.8 : -0.5} spot={t > hit + 0.18 ? 0.4 + (t - hit) * 0.5 : 0} sq={0.12 * bump(t, hit + 0.16, hit + 0.5)} />
        {jet > 0 && jet < 1 && <path d={blob(30, 9, 5)} transform={`translate(${mix(QX - 90, dab[0], jet)} ${mix(BELT - 30, dab[1], jet) - Math.sin(jet * Math.PI) * 130}) scale(1.5 1)`} fill="url(#kRed)" stroke="#8f1714" strokeWidth={4} />}
        <Bird t={t} x={onM(TR, -90, -424)[0]} y={onM(TR, -90, -424)[1]} s={0.95} shock={t > hit && t < hit + 1} />
      </Set>
      <Pop t={t} a={hit} b={hit + 0.95} x={410} y={228} s={165} c="#ff5a40" edge="#7d1512" halo r={-7}>Splat!</Pop>
      <Air t={t} />
    </g>
  );
};

/* a journey: the road rolls past, the truck stays in the middle */
const Drive: React.FC<T & {x: number; v: ReturnType<typeof fly>; children: any}> = ({x, v, children}) => (
  <g>
    <Roll id="road" x={x} v={v} d={1} />
    <g transform={`translate(960 540) scale(${Math.max(1.02, v.z)}) translate(-960 ${-(540 + cl(v.cy - 540, -(588 - 540 / Math.max(1.02, v.z)), 588 - 540 / Math.max(1.02, v.z)))})`}>{children}</g>
  </g>
);
/** one guest by herself */
const Only: React.FC<T & {i: number; x: number; y: number; k: number; mood: Mood; look?: P}> = ({t, i, x, y, k, mood, look}) => <Guests t={t} x={x + (700 - [183, 416, 611, 819, 1023, 1250][i]) * k} y={y} k={k} moods={mood} look={look} miss={[0, 1, 2, 3, 4, 5].filter((q) => q !== i)} />;

/* 4  But Truck does not grow things, or make things. He carries them. Carrying, selling, repairing. These are services, the tertiary sector. "I am the fast one," says Truck. */
const S4: React.FC<T> = ({t}) => {
  const grow = wd(4, 'grow') - 0.05, make = wd(4, 'make') - 0.05, he = wd(4, 'He') - 0.2, sell = wd(4, 'selling') - 0.25, rep = wd(4, 'repairing') - 0.25, these = wd(4, 'These') - 0.2, ter = wd(4, 'tertiary') - 0.3, fast = wd(4, 'I') - 0.05, says = wd(4, 'one') - 0.1;
  const v = fly(t, [[L(4) - 0.4, 900, 780, 1.4], [grow, 960, 790, 1.45], [make - 0.3, 960, 790, 1.45], [make, 1150, 800, 1.45], [he, 1150, 800, 1.5]]);
  const p = pr(t, he, he + 0.35, ei), q = pr(t, sell, sell + 0.35, ei), r = pr(t, these, these + 0.4, ei);
  const u = fly(t, [[he, 960, 760, 1.32], [sell + 0.4, 960, 760, 1.42]]), s = fly(t, [[sell, 580, 740, 1.42], [rep - 0.12, 580, 740, 1.46], [rep + 0.22, 1390, 720, 1.38], [these + 0.4, 1390, 720, 1.43]]);
  const z = fly(t, [[these, 960, 740, 1.16], [ter, 900, 800, 1.45], [fast, 930, 790, 1.4], [says, 1000, 800, 1.3], [LE(4) + 0.7, 1000, 800, 1.34]]);
  const road = kf(t, [[he, 0], [fast, 5200], [says, 6100], [says + 0.7, 6240], [LE(4) + 1, 6260]], lin), TK = {x: 960, y: 1046, s: 1.0}, sn1 = kf(t, [[says - 0.25, 140], [LE(4) + 0.4, 1560]], lin);
  const wobble = t < make + 0.1 ? 0 : pr(t, make + 0.1, make + 0.35, ei), ham = t < make - 0.35 ? -50 : t < make + 0.08 ? mix(-60, 62, ei(cl((t - make + 0.35) / 0.43))) : 50;
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="road" v={v}>
          <Truck t={t} x={760} y={1046} {...moods(t, [[0, 'happy'], [grow + 0.15, 'guilty'], [make, 'strain'], [make + 0.2, 'guilty']])} lx={0.9} ly={0.4} hands={t < make - 0.45 ? [null, [1080, 860]] : [null, [1300, 880]]} fist />
          {t < make - 0.45 ? <Can t={t} x={1098} y={850} a={14 + sn(t, 0.8) * 4} pour={t < grow + 0.35 ? 1 : 0} /> : <Hammer x={1304} y={884} a={ham} />}
          <Pot t={t} x={1270} y={1050} droop={0.3 + 0.7 * pr(t, grow, grow + 0.3, back)} />
          <Chair x={1500} y={1050} broken={wobble} />
          <Poof t={t} a={make + 0.1} x={1500} y={1030} r={70} c="#fff4dc" />
          <Bird t={t} x={1040} y={700 + (t > grow ? 0 : 0)} s={0} />
        </Set>
      )}
      <Iris id="i4" x={960} y={600} p={p} c="#ffcf8a">
        {q < 1 && (
          <Drive t={t} x={road} v={u}>
            <Truck t={t} {...TK} mood="happy" roll={road * 0.9} a={sn(t, 0.4) * 0.7} load={<Crate t={t} fill={1} />} />
            {[0, 1, 2].map((i) => { const e = (t * 1.6 + i / 3) % 1; return <circle key={i} cx={620 - e * 260} cy={1020 - e * 40} r={18 + e * 34} fill="#fff" opacity={(1 - e) * 0.7} />; })}
          </Drive>
        )}
        <Iris id="i4b" x={960} y={600} p={q} c="#ffffff">
          {r < 1 && (
            <Set id="road" v={s}>
              <Stall x={560} y={960} part="back" />
              <clipPath id="keeper"><rect x={300} y={300} width={520} height={500} /></clipPath><g clipPath="url(#keeper)"><Only t={t} i={5} x={560} y={985} k={0.62} mood="happy" look={[0.4, 0]} /></g>
              <Stall x={560} y={960} part="front" />
              {[-205, -125, 125, 205].map((d, i) => <Bottle key={i} t={t} x={560 + d} y={768 - Math.abs(ring(t, sell + 0.3 + i * 0.09, 26, 0.5, 5))} h={136} fill={1} />)}
              <Stall x={1390} y={960} part="back" c="#ffcc3f" w={600} top={90} />
              <Wheel x={1200} y={894} r={66} /><Wheel x={1580} y={902} r={58} a={40} />
              <Person t={t} id="farida" x={1390} y={985} k={0.32} mood="happy" lean={kf(t, [[rep, -2], [rep + 0.4, 2], [these, 0]])} />
              <Stall x={1390} y={960} part="front" c="#ffcc3f" w={600} counter={false} top={90} />
            </Set>
          )}
          <Iris id="i4c" x={960} y={620} p={r} c="#ffcf8a">
            <Drive t={t} x={road} v={z}>
              <Truck t={t} {...TK} {...moods(t, [[0, 'happy'], [fast, 'proud'], [says + 0.55, 'shut'], [LE(4) - 0.1, 'sleepy']])} roll={road * 0.9} sign={pr(t, ter, ter + 0.5, lin)} a={t < says ? sn(t, 0.4) * 0.6 : 0} load={<Crate t={t < says + 0.4 ? t : says + 0.4} fill={1} />} lx={t > fast ? 0 : 0.4} />
              {t < says && [0, 1, 2].map((i) => { const e = (t * 1.6 + i / 3) % 1; return <circle key={i} cx={620 - e * 260} cy={1020 - e * 40} r={18 + e * 34} fill="#fff" opacity={(1 - e) * 0.7} />; })}
              {t > says - 0.25 && <Snail t={t} x={sn1} y={1112} s={0.95} />}
            </Drive>
            {t > fast && t < says && <Speed t={t} o={0.8 * bump(t, fast, says)} />}
          </Iris>
        </Iris>
      </Iris>
      <Air t={t} />
    </g>
  );
};

/** the beach behind the wall, very close to the sea: the towel is here all through the film */
const SAND = {x: 960, y: 806};
/* 5  "You all need me!" "No, you all need me!" "Fine," says Truck. "I am taking a holiday." And off he goes, with a very small towel. */
const S5: React.FC<T> = ({t}) => {
  const a = wd(5, 'You') - 0.1, me = wd(5, 'me') - 0.05, no = wd(5, 'No') - 0.1, me2 = wd(5, 'me', 2) - 0.05, fine = wd(5, 'Fine') - 0.15, hol = wd(5, 'holiday') - 0.1, off = wd(5, 'off') - 0.05, w8 = wd(5, 'with') - 0.25, tow = wd(5, 'towel');
  const v = knock(knock(fly(t, [[L(5) - 0.4, 540, 770, 1.45], [a, 520, 770, 1.5], [no - 0.15, 540, 770, 1.52], [no + 0.15, 900, 750, 1.5], [me2 + 0.2, 760, 750, 1.45], [fine, 1530, 850, 2.0], [hol, 1530, 850, 2.1], [off, 1480, 800, 1.75], [off + 0.35, 1040, 740, 1.15]]), t, me, 16), t, me2, 18);
  const p = pr(t, w8, w8 + 0.35, ei), go = t < off ? 0 : (t - off) ** 2 * 1500, flash = (m: number) => bump(t, m - 0.1, m + 0.35);
  const TR = {x: 410 + pr(t, me2 - 0.4, me2, eio) * 60, y: 1040}, SQ = {x: 900 - pr(t, me2 - 0.4, me2, eio) * 50, y: 1012, s: 0.95}, gone = t > off;
  const u = knock(fly(t, [[w8, 960, 700, 1.75], [tow, 940, 700, 1.95], [LE(5) + 0.5, 940, 700, 2.02]]), t, tow, 8);
  // one wheel at a time
  const tilt = kf(t, [[w8 + 0.3, 0], [w8 + 0.45, -9], [w8 + 0.62, 0], [w8 + 0.75, 8], [w8 + 0.92, 0], [tow - 0.25, -5], [tow, 0]]), hopB = Math.abs(tilt) * 3.4;
  const lamps = (x: number, y: number, d: number, k: number) => [-1, 1].map((e) => <g key={e} opacity={k * 0.45}><Halo x={x + e * d} y={y} r={150} o={1} /></g>);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="road" v={v}>
          <Truck t={t} flip={!gone} x={1470 + go} y={1046} {...moods(t, [[0, 'sleepy'], [no, 'calm'], [fine - 0.2, 'sleepy'], [off, 'proud']])} shades={popIn(t, hol, 0.4)} roll={go * 0.9} lx={-0.8} ly={t < fine ? -0.3 : 0} a={gone ? -5 * bump(t, off, off + 0.6) : 0} />
          <Squasher t={t} {...SQ} {...moods(t, [[0, 'angry'], [me, 'shock'], [no, 'angry'], [off + 0.25, 'shock']])} foot={t > no && t < fine ? 0.2 + Math.max(0, sn(t, 0.42)) * 0.8 : 0.5} lx={t > fine ? 0.9 : -0.9} gauge={0.95} steam={1} sq={0.1 * bump(t, me2 - 0.1, me2 + 0.3)} a={t > no && t < fine ? -4 : 0} />
          <Tractor t={t} {...TR} {...moods(t, [[0, 'angry'], [a, 'laugh'], [me + 0.3, 'angry'], [me2, 'shock'], [me2 + 0.4, 'angry'], [off + 0.2, 'shock']])} {...(t < no ? jump(t, me, 80) : {up: 0, sq: 0})} smoke={1} lx={0.9} ly={t > no && t < fine ? -0.7 : 0} />
          {lamps(TR.x + 92, TR.y - 196, 44, flash(me) * 0.55)}{lamps(SQ.x, SQ.y - 420, 53, flash(me2) * 0.55)}{lamps(1470 - 178, 1046 - 206, 46, flash(fine + 0.25) * 0.5)}
          <Bird t={t} x={onM(SQ, -60, -540)[0]} y={onM(SQ, -60, -540)[1]} s={0.9} shock={t > me2 - 0.1 && t < fine} />
          <Poof t={t} a={off + 0.05} x={1560} y={1046} r={110} c="#fff4dc" /><Poof t={t} a={off + 0.25} x={1640} y={1046} r={90} c="#fff4dc" seed={4} />
        </Set>
      )}
      <Iris id="i5" x={960} y={620} p={p} c="#ffd23a">
        <Set id="road" v={u}>
          <Shimmer t={t} y0={530} y1={640} n={40} c="#ffffff" o={0.6} />
          <BirdTowel t={t} x={680} y={796} />
          <Towel x={SAND.x + 70} y={SAND.y + 6} s={0.72} />
          <Truck t={t} x={SAND.x} y={SAND.y - hopB + 4} s={0.66} a={tilt} shades={1} mood={t > tow ? 'proud' : 'strain'} was="strain" since={tow} sq={0.12 * bump(t, tow - 0.02, tow + 0.3)} roll={sn(t, 0.7) * 12} />
          <Poof t={t} a={tow} x={960} y={812} r={40} c="#fff0c4" />
        </Set>
      </Iris>
      <Air t={t} />
    </g>
  );
};

/* 6  But nobody told the tomatoes. Ten baskets. A hundred baskets. Can you see the farmer? She is the hat. And with nothing to squash, Squasher squashes his own lunch box. */
const S6: React.FC<T> = ({t}) => {
  const ten = wd(6, 'Ten') - 0.1, hun = wd(6, 'hundred') - 0.15, can = wd(6, 'Can') - 0.15, she = wd(6, 'She') - 0.1, hat = wd(6, 'hat') - 0.1, and = wd(6, 'And') - 0.25, sq = wd(6, 'squashes') + 0.02, box = wd(6, 'box') - 0.15;
  const level = kf(t, [[L(6), 1120], [ten, 1060], [ten + 0.7, 900], [hun, 850], [hun + 0.5, 660], [can, 560], [can + 0.4, 575]]), top = (x: number) => level + Math.sin(x / 260 + 1) * 22 + Math.sin(x / 97) * 9 + sn(t, 2.6, x / 1400) * 7;
  const v = knock(fly(t, [[L(6) - 0.4, 960, 700, 1.26], [ten, 960, 660, 1.2], [hun, 960, 600, 1.08], [can + 0.2, 960, 580, 1.12], [she - 0.1, 1140, 500, 1.4], [hat + 0.1, 1240, 440, 1.85], [and + 0.4, 1240, 430, 1.95]]), t, hun + 0.3, 14, 0.7);
  const fx = 1250, k = 0.42, rise = kf(t, [[can - 0.1, 0], [can + 0.3, 62], [she, 66], [hat - 0.02, 78], [hat + 0.32, 235]], (x) => back(x)), up6 = t > can - 0.15;
  const TRy = Math.min(1010, level + 150), p = pr(t, and, and + 0.4, ei);
  const w = knock(fly(t, [[and, 960, 600, 1.3], [sq - 0.5, 960, 560, 1.45], [sq + 0.5, 960, 620, 1.48], [box, 960, 600, 1.5], [LE(6) + 0.5, 960, 600, 1.55]]), t, sq, 22);
  const look = pick(t, [[sq - 1.75, 0], [sq - 1.1, -1], [sq - 0.5, 1]], 0), BX = 960;
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="farm" v={v}>
          <Bird t={t} x={1620} y={top(1620) + 6} s={0.95} flip shock={t > hun && t < can} />
          {!up6 && <Person t={t} id={t < ten + 0.1 ? 'farmer' : 'farmerup'} x={fx} y={1004} k={0.4} mood={t < ten + 0.1 ? 'happy2' : 'shock'} lx={-0.6} ly={0.4} lean={t > ten ? sn(t, 0.4) * 1.5 : 0} />}
          {up6 && <Person t={t} id="farmerlaugh" x={fx} y={top(fx) + 30 + 1452 * k - rise} k={k} mood={t > hat ? 'laugh' : 'calm'} lean={t > hat ? sn(t, 0.6) * 2 : 0} />}
          <Tractor t={t} x={520} y={TRy} s={1} mood={t < hun ? 'happy' : t < can ? 'proud' : 'laugh'} a={sn(t, 1.4) * 4} hands={[null, [700 + sn(t, 0.5) * 60, TRy - 330 + Math.abs(sn(t, 0.5)) * -40]]} smoke={0.7} />
          {level < 1110 && <TomatoSea t={t} top={top} rows={11} />}
          {/* the baskets keep coming */}
          {[...Array(17)].map((_, i) => {
            const a = i < 5 ? ten - 0.35 + i * 0.17 : hun - 0.3 + (i - 5) * 0.09, d = t - a;
            if (d < 0 || d > 0.75) return null;
            const x = [110, 880, 1600, 1780, 960][i % 5] + rnd(i * 5) * 40, y = -200 + 1900 * d * d + 300 * d;
            return y > level + 60 ? null : <g key={i}><Basket x={x} y={y} s={1.05} a={i % 2 ? 150 * d : -150 * d} />{[0, 1, 2].map((q) => <Tomato key={q} x={x + (q - 1) * 90 * (0.5 + d)} y={y + 60 + q * 24} w={80} a={q * 90 + d * 300} />)}</g>;
          })}
        </Set>
      )}
      <Iris id="i6" x={960} y={560} p={p} c="#d8c4f5">
        <Set id="factory" v={w}>
          <Halo x={BX} y={540} r={460} o={0.45} />
          <LunchBox x={BX} y={BELT} flat={t > sq ? 1 : 0} />
          <Squasher t={t} x={BX} y={QY} s={0.96} {...moods(t, [[0, 'sad'], [sq - 1.75, 'sly'], [sq - 0.45, 'strain'], [sq + 0.05, 'happy'], [box - 0.35, 'shock'], [box, 'guilty'], [box + 0.45, 'sad']])} lx={look} ly={t > sq + 0.3 ? 0.9 : t > sq - 0.5 ? 0.7 : 0.1} foot={t < sq - 1.75 ? 0.15 + 0.25 * Math.abs(sn(t, 0.8)) : t < sq - 0.2 ? 0.02 : t < sq ? mix(0.02, 1.15, ei(cl((t - sq + 0.2) / 0.2))) : mix(1.15, 0.1, pr(t, sq + 0.35, sq + 0.7))} gauge={t > box ? 0.1 : t > sq - 0.45 ? 0.9 : 0.25} sq={0.1 * bump(t, sq - 0.02, sq + 0.3)} />
          {t > sq && <g>
            <Slice x={BX - 190 - 60 * pr(t, sq, sq + 0.4, eo)} y={BELT - 24 - bump(t, sq, sq + 0.45) * 260} a={-pr(t, sq, sq + 0.45, eo) * 380 + 14} />
            {/* one slice stays on his forehead, and slides */}
            <Slice x={BX - 60 - 30 * pr(t, sq + 0.7, LE(6) + 0.4, lin) - bump(t, sq, sq + 0.42) * 210} y={mix(BELT - 40, 323, pr(t, sq, sq + 0.42, eo)) - bump(t, sq + 0.42, sq + 0.62) * 22} a={mix(-368, -8, pr(t, sq, sq + 0.42, eo)) - 7 * pr(t, sq + 0.7, LE(6) + 0.4, lin)} s={0.85} />
          </g>}
          <Poof t={t} a={sq} x={BX} y={BELT} r={70} c="#fff4dc" />
          {t < sq - 0.6 && [0, 1].map((i) => <g key={i} transform={`translate(${BX + 260 + sn(t, 1.7, i * 0.4) * 130} ${520 + sn(t, 1.1, i * 0.3) * 80})`}><circle r={7} fill={INK} /><path d="M0 -4Q-14 -22 -18 -4M0 -4Q14 -22 18 -4" fill="#dff3ff" stroke={INK} strokeWidth={2.5} /></g>)}
          <Bird t={t} x={1390} y={884} s={0.95} flip shock={t > sq} />
        </Set>
      </Iris>
      <Air t={t} />
    </g>
  );
};

/** red marks on the tablecloth */
const Stains: React.FC<{k?: number}> = ({k = 1}) => <g>{[[300, 880, 34], [520, 930, 46], [760, 900, 30], [900, 960, 54], [1130, 905, 40], [1330, 950, 36], [1560, 890, 44], [1680, 980, 30]].map(([x, y, r], i) => <path key={i} d={blob(r, 11, i * 3)} transform={`translate(${x} ${y}) scale(${k})`} fill="url(#kRed)" stroke="#8f1714" strokeWidth={3} />)}</g>;

/* 7  Back comes Truck. Now Squasher takes a holiday. Truck drives the tomatoes straight to the party. A whole tomato, on a samosa? One bite. Splat! Everybody has red hair. */
const S7: React.FC<T> = ({t}) => {
  const back7 = wd(7, 'Truck') - 0.25, now = wd(7, 'Now') - 0.2, drv = wd(7, 'Truck', 2) - 0.25, par = wd(7, 'straight') + 0.05, whole = wd(7, 'whole') - 0.2, bite = wd(7, 'bite') + 0.12, hit = wd(7, 'Splat') + 0.02, hair = wd(7, 'Everybody') - 0.15, red = wd(7, 'red') - 0.1;
  const v = knock(fly(t, [[L(7) - 0.4, 960, 760, 1.14], [now, 930, 760, 1.22]]), t, back7 + 0.35, 14), p = pr(t, now, now + 0.35, ei), q = pr(t, drv, drv + 0.35, ei), r = pr(t, par, par + 0.35, ei);
  const tx = kf(t, [[L(7) - 0.3, -300], [back7 + 0.35, 940]], eo), u = fly(t, [[now, 960, 640, 1.5], [drv + 0.4, 960, 640, 1.62]]);
  const BX = GX[2], z = knock(fly(t, [[par, 960, 620, 1.12], [whole - 0.15, 960, 640, 1.2], [whole + 0.3, BX, 640, 2.2], [bite - 0.25, BX, 638, 2.28], [hit - 0.04, BX, 636, 2.38], [hit + 0.12, 960, 620, 1.05], [red, 960, 600, 1.1], [red + 0.45, 700, 560, 2.3], [LE(7) + 0.7, 700, 560, 2.45]], 0.5), t, hit, 34, 0.6);
  const land = (i: number) => par + 0.3 + i * 0.1, bit = t > bite, tremble = t > bite && t < hit ? Math.sin(t * 70) * (t - bite) * 7 : 0, lean = kf(t, [[bite - 0.4, 0], [bite - 0.02, 1], [bite + 0.16, 0.25]]);
  const boom = t > hit + 0.1, cover = t < hit ? 0 : 1 - pr(t, hit + 0.42, hit + 0.7);
  const road = (t - drv) * 1500;
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="road" v={v}>
          <Squasher t={t} x={1420} y={1012} s={0.95} {...moods(t, [[0, 'sad'], [back7 + 0.2, 'happy'], [now - 0.2, 'proud']])} lx={-0.8} foot={0.5} />
          <Tractor t={t} x={430} y={1040} s={0.95} mood="happy" lx={0.8} />
          <Truck t={t} x={tx} y={1046} mood="happy" shades={1 - pr(t, back7 + 0.45, back7 + 0.7)} roll={tx} a={kf(t, [[back7 + 0.1, 0], [back7 + 0.35, 5], [back7 + 0.6, 0]])} />
          <Poof t={t} a={back7 + 0.3} x={1180} y={1046} r={90} c="#fff4dc" />
        </Set>
      )}
      <Iris id="i7" x={960} y={560} p={p} c="#ffd23a">
        {q < 1 && (
          <Set id="road" v={u}>
            <Shimmer t={t} y0={530} y1={640} n={40} c="#ffffff" o={0.6} />
            <BirdTowel t={t} x={690} y={796} />
            <Towel x={SAND.x + 30} y={SAND.y + 4} s={0.72} />
            {/* only his foot fits */}
            <Squasher t={t} x={SAND.x + 30} y={SAND.y + 2} s={0.8} mood="proud" shades={1} foot={1} a={sn(t, 0.9) * 5} hands={[[SAND.x - 210, 560 + sn(t, 0.9) * 30], [SAND.x + 270, 560 - sn(t, 0.9) * 30]]} gauge={0.4} />
          </Set>
        )}
        <Iris id="i7b" x={960} y={620} p={q} c="#ffffff">
          {r < 1 && (
            <g>
              <Drive t={t} x={road} v={fly(t, [[drv, 960, 740, 1.25], [par + 0.4, 960, 740, 1.4]])}>
                <Truck t={t} x={960} y={1046} mood="happy" roll={road} a={sn(t, 0.3) * 1.2} load={<g>{[...Array(11)].map((_, i) => <Tomato key={i} x={(i % 6 - 2.5) * 56 + (i > 5 ? 28 : 0)} y={-(i > 5 ? 128 : 78) - Math.abs(sn(t, 0.3, i * 0.2)) * 22} w={74} a={i * 50} />)}</g>} />
              </Drive>
              <Speed t={t} o={0.7} />
            </g>
          )}
          <Iris id="i7c" x={960} y={560} p={r} c="#ffd9c9">
            <Set id="terrace" v={z}>
              <Party t={t} g={{id: boom ? 'frozen' : 'hungry', moods: boom ? (['shock', t > red ? 'happy' : 'shock', 'shock', 'shock', 'shock', 'shock'] as Mood[]) : (['worry', 'worry', t > whole + 0.5 && t < bite - 0.3 ? 'worry' : t > bite - 0.35 && t < bite ? 'happy' : 'shock', 'worry', 'worry', 'worry'] as Mood[]), was: boom ? 'shock' : 'calm', since: boom ? red : par + 0.5, look: boom ? (i) => [i === 1 && t > red ? -0.9 : 0, i === 1 ? 0.15 : 0] : t > whole ? toward(BX, 0.3) : [0, 0.6], hair: boom ? popIn(t, hair, 0.3) : 0, lean: (i) => (i === 2 && !boom ? lean : 0)}}
                piles={!boom || t > hit}>
                {boom && <Stains />}
                {t < hit && GX.map((x, i) => { const a = land(i), k = pr(t, a, a + 0.25, ei), w = i === 2 ? 0 : sn(t, 1.1, i * 0.2) * 5; return (
                  <g key={i}>
                    <ellipse cx={x} cy={TY - 6} rx={62} ry={9} fill="#fff" stroke={INK} strokeWidth={4} />
                    <Samosa x={x} y={TY - 10} w={58} />
                    {t > a && <g transform={`translate(${x + (i === 2 ? tremble : 0)} ${mix(260, TY - 54, k)}) rotate(${i === 2 ? (t < bite - 0.35 ? sn(t, 0.9) * 8 : tremble * 0.6) : w})`}>
                      <Tomato x={0} y={0} w={i === 2 ? 100 : 86} sq={i === 2 && bit ? -0.1 * pr(t, bite + 0.3, hit) : ring(t, a + 0.25, 0.14)} />
                      {i === 2 && bit && <g><path d="M-30 -92Q-26 -66 -10 -70Q-4 -54 10 -64Q24 -56 30 -92Z" fill="#cc8a5e" opacity={0} /><path d="M-24 -84Q-22 -62 -8 -66Q0 -52 12 -64Q24 -62 26 -84Q2 -98 -24 -84Z" fill="#ffd9b8" stroke="#7d1512" strokeWidth={4} strokeLinejoin="round" /><circle cx={-6} cy={-74} r={3} fill="#e9b44c" /><circle cx={9} cy={-76} r={3} fill="#e9b44c" /></g>}
                    </g>}
                  </g>); })}
                {t > red - 0.1 && <Mirror x={607} y={562} />}
              </Party>
              {cover > 0 && <g>{[...Array(15)].map((_, i) => <Splat key={i} t={t} a={hit + i * 0.012} b={hit + 0.4 + 0.02 * i} x={170 + ((i * 577) % 1600)} y={380 + ((i * 211) % 480)} r={130 + 60 * rnd(i)} seed={i * 5} />)}<Splat t={t} a={hit} b={hit + 0.45} x={BX} y={680} r={420} seed={2} n={17} /></g>}
              {t < hit + 0.66 && <Drops t={t} a={hit} x={BX} y={690} n={46} v={1500} r={20} up={0.55} wide={1.3} />}
            </Set>
          </Iris>
        </Iris>
      </Iris>
      <Air t={t} />
    </g>
  );
};

/* 8  Back comes Squasher. Now Tractor takes a holiday. No tomatoes! But Squasher never gives up. He squashes air. And Truck delivers it, very fast. A thousand beautiful bottles of pffft. */
const S8: React.FC<T> = ({t}) => {
  const bk = wd(8, 'Squasher') - 0.05, now = wd(8, 'Now') - 0.2, no = wd(8, 'No') - 0.25, but = wd(8, 'But') - 0.1, he = wd(8, 'He') - 0.05, air = wd(8, 'air') + 0.1, dl = wd(8, 'And') - 0.1, th = wd(8, 'A', 2) - 0.25, pf = wd(8, 'pffft') - 0.03;
  const HITS = [but + 0.55, but + 0.95, but + 1.3, he + 0.12, he + 0.4, he + 0.66], FX = 1040;
  const j = jump(t, bk, 110), p = pr(t, now, now + 0.35, ei), q = pr(t, no, no + 0.35, ei), r = pr(t, dl, dl + 0.35, ei), s = pr(t, th, th + 0.35, ei);
  const v = knock(fly(t, [[L(8) - 0.4, 1040, 570, 1.24], [now + 0.3, 1040, 610, 1.34]]), t, bk, 18);
  const u = fly(t, [[now, 960, 680, 1.65], [no + 0.4, 960, 690, 1.8]]), w = knock(fly(t, [[no, 1000, 640, 1.25], [but, 1040, 560, 1.6], [he, 1080, 620, 1.4], [air, 1230, 640, 1.5], [dl + 0.4, 1240, 640, 1.56]]), t, he + 0.12, 10);
  const z = knock(fly(t, [[th, 960, 640, 1.5], [th + 0.6, 960, 620, 1.12], [pf - 0.1, 960, 600, 1.16], [pf + 0.25, 960, 560, 1.03], [LE(8) + 0.8, 960, 560, 1.03]], 0.5), t, pf, 22, 0.8);
  const road = (t - dl) * 2300, V = 250, blow = t > pf, d = Math.max(0, t - pf), shiver = t > pf - 0.55 && t < pf ? Math.sin(t * 60) * 3 : 0;
  const strain = t > but + 0.3 && t < air ? Math.sin(t * 66) * 4 : 0, tie = pr(t, air - 0.05, air + 0.25);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="factory" v={v}>
          <Belt x={0} />
          <Squasher t={t} x={mix(1500, FX, pr(t, L(8) - 0.3, bk, lin))} y={QY} s={0.96} towel mood="happy" shades={1 - pr(t, bk + 0.25, bk + 0.5)} foot={1.1} {...(t < bk - 0.42 ? jump(t, bk - 0.42, 120) : j)} lx={0} ly={t > bk + 0.4 ? 0.9 : 0} gauge={0.7} />
          <Poof t={t} a={bk} x={FX} y={BELT} r={80} c="#ffe9ee" />
        </Set>
      )}
      <Iris id="i8" x={960} y={560} p={p} c="#ffd23a">
        {q < 1 && (
          <Set id="road" v={u}>
            <Shimmer t={t} y0={530} y1={640} n={40} c="#ffffff" o={0.6} />
            <BirdTowel t={t} x={660} y={796} />
            <Towel x={SAND.x - 46} y={SAND.y + 6} s={0.72} />
            <Tractor t={t} x={SAND.x + 40} y={SAND.y + 2} s={0.84} shades={1} mood="proud" smoke={0.4} a={sn(t, 1.2) * 3} hands={[null, [SAND.x + 280, 600 + sn(t, 0.8) * 12]]} fist />
            {/* a cool drink */}
            <g transform={`translate(${SAND.x + 288} ${590 + sn(t, 0.8) * 12})`} strokeLinejoin="round"><path d="M14 -44L30 -78" stroke={INK} strokeWidth={8} /><path d="M14 -44L30 -78" stroke="#ff8fa0" strokeWidth={4} /><path d="M-26 -48H28L20 18H-18Z" fill="#ffd23a" stroke={INK} strokeWidth={5} /><circle cx={-22} cy={-48} r={15} fill="#8fd05a" stroke={INK} strokeWidth={4} /></g>
          </Set>
        )}
        <Iris id="i8b" x={960} y={560} p={q} c="#d8c4f5">
          {r < 1 && (
            <Set id="factory" v={w}>
              <Halo x={FX} y={540} r={470} o={0.45} />
              <Belt x={t * V} />
              <Squasher t={t} x={FX + strain} y={QY} s={0.96} {...moods(t, [[0, 'shock'], [but + 0.1, 'angry'], [but + 0.45, 'strain'], [air - 0.05, 'proud']])} foot={stamping(t, HITS)} lx={t < but ? -0.8 : t > air ? 0.8 : 0} ly={t < but ? 0.6 : t > air ? 0.4 : 0} gauge={t > but + 0.4 ? 0.95 : 0.1} steam={t > but + 0.4 ? 1.4 : 0} sq={t > but + 0.4 && t < air ? 0.03 * Math.sin(t * 50) : 0} hands={t > air - 0.25 ? [null, [mix(FX + 210, FX + 330 - 46, tie), mix(700, BELT - 150, tie)]] : undefined} />
              {HITS.map((h, i) => { const X = kf(t, [[h, FX], [h + 1.2, FX + 330 + (5 - i) * 86], [h + 9, FX + 330 + (5 - i) * 86]], (x) => x), k = popIn(t, h + 0.12, 0.25); return t < h + 0.12 ? null : <Bottle key={i} t={t} x={X} y={BELT + 4} h={190 * k} fill={0} a={sn(t, 0.5, i) * 1.5} shadow ribbon={i === 5 ? popIn(t, air + 0.15, 0.3) : 0} />; })}
              {HITS.map((h, i) => <g key={i}><Puff t={t} a={h} x={FX - 80} y={BELT - 20} r={30} dx={-150} dy={-40} d={0.7} /><Puff t={t} a={h} x={FX + 80} y={BELT - 20} r={26} dx={130} dy={-60} d={0.6} /></g>)}
              {t > air && <Sparks t={t} n={7} x={FX + 260} y={690} w={160} h={200} c="#fff3b0" r={22} />}
            </Set>
          )}
          <Iris id="i8c" x={960} y={620} p={r} c="#ffcf8a">
            {s < 1 && (
              <g>
                <Drive t={t} x={road} v={fly(t, [[dl, 960, 740, 1.2], [th + 0.4, 960, 740, 1.42]])}>
                  <Truck t={t} x={960} y={1046 - Math.abs(sn(t, 0.34)) * 14} mood="strain" roll={road} a={-4 + sn(t, 0.22) * 1.6} load={<Crate t={t * 1.6} fill={0} ribbon={1} />} />
                  {[0, 1, 2, 3].map((i) => { const e = (t * 2.6 + i / 4) % 1; return <circle key={i} cx={640 - e * 420} cy={1030 - e * 50} r={22 + e * 44} fill="#fff" opacity={(1 - e) * 0.8} />; })}
                </Drive>
                <Speed t={t} o={1} n={34} />
              </g>
            )}
            <Iris id="i8d" x={960} y={620} p={s} c="#ffffff">
              <Set id="terrace" v={z}>
                <Party t={t} hop={blow ? Math.abs(Math.sin(d * 9)) * 5 * Math.exp(-d * 2) : 0} g={{id: blow ? 'frozen' : 'hungry', moods: blow ? 'shock' : ['happy2', 'happy2', 'happy', 'happy2', 'happy', 'happy2'], look: blow ? (i) => [i === 0 ? 0.2 : i < 3 ? -0.6 : -0.9, i === 0 ? -1 : -0.7] : [0, 0.6], wig: blow ? {up: 20 + kf(t, [[pf, 0], [pf + 0.8, 190], [pf + 3, 260]], eo), a: d * 170, dx: 60 * d} : undefined, lean: blow ? -0.3 : 0.4}}>
                  {[...Array(13)].map((_, i) => { const x = 420 + i * 90 + 0.01, up = blow ? -Math.abs(Math.sin(d * 14 + i)) * 12 * Math.exp(-d * 3) : 0; return <Bottle key={i} t={t} x={x + shiver} y={TY + (i % 2 ? 6 : -4) + up} h={150} fill={0} ribbon={1} cap={!blow} sq={blow ? 0.12 * Math.exp(-d * 6) * Math.sin(d * 40) : 0} />; })}
                </Party>
                {blow && [...Array(13)].map((_, i) => <g key={i}><Puff t={t} a={pf + 0.012 * i} x={420 + i * 90} y={TY - 170} r={46} dx={(i - 6) * 34} dy={-330 - 90 * rnd(i)} d={1.5} /><g transform={`translate(${420 + i * 90 + (i - 6) * 130 * d} ${TY - 160 - 1300 * d + 900 * d * d}) rotate(${d * 700 + i * 30})`}><rect x={-17} y={-15} width={34} height={30} rx={8} fill="#fff" stroke={INK} strokeWidth={4} /></g></g>)}
                {/* the silk flies, and everything light with it */}
                {blow && [-1, 1].map((e) => { const w = 1 - Math.exp(-d * 5), f = (u: number) => sn(t, 0.42, -u) * 46 * u * w, X = (u: number) => 960 + e * (930 - 420 * w * u), Y = (u: number) => -70 + 560 * u * (1 - 0.45 * w) + f(u), W = (u: number) => 40 + 90 * u; return <g key={e} strokeLinejoin="round"><path d={`M${X(0)} ${Y(0)}` + [1, 2, 3, 4, 5, 6, 7, 8].map((i) => `L${X(i / 8)} ${Y(i / 8)}`).join('') + [8, 7, 6, 5, 4, 3, 2, 1, 0].map((i) => `L${X(i / 8) + e * 20} ${Y(i / 8) + W(i / 8)}`).join('') + 'Z'} fill="#ffd58a" stroke="#a8641f" strokeWidth={5} opacity={0.96} /><path d={[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `${i ? 'L' : 'M'}${X(i / 8) + e * 10} ${Y(i / 8) + W(i / 8) * 0.5}`).join('')} stroke="#e9a94c" strokeWidth={6} fill="none" strokeLinecap="round" /></g>; })}
                {blow && [...Array(9)].map((_, i) => <Napkin key={i} x={260 + i * 180 + (rnd(i) - 0.5) * 500 * d} y={TY - 40 - (900 + 500 * rnd(i * 3)) * d + 420 * d * d} a={d * 400 * (rnd(i * 5) - 0.5)} s={1.1} bend={sn(t, 0.3, i * 0.2) * 14} />)}
                {!blow && <Sparks t={t} n={12} x={400} y={600} w={1100} h={190} c="#ffffff" r={22} />}
                <Bird t={t} x={1662 - (blow ? 40 * d : 0)} y={553 - (blow ? 560 * d - 220 * d * d : 0)} s={0.95} flip={!blow} shock={blow} fly={blow} a={blow ? -d * 240 : 0} />
              </Set>
              <Pop t={t} a={pf} x={960} y={235} s={250} c="#8fdcff" edge="#1d4f86" halo r={-4}>Pffft!</Pop>
            </Iris>
          </Iris>
        </Iris>
      </Iris>
      <Air t={t} />
    </g>
  );
};

/** soft evening light on the sea road */
const Evening: React.FC<T> = ({t}) => (
  <g>
    <linearGradient id="eve" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb58f" stopOpacity="0.55" /><stop offset="0.48" stopColor="#ffd9a0" stopOpacity="0.62" /><stop offset="1" stopColor="#ffc9a8" stopOpacity="0.25" /></linearGradient>
    <rect x={-96} y={-54} width={2112} height={1188} fill="url(#eve)" />
    <Halo x={960} y={500} r={520} o={0.85} /><circle cx={960} cy={478} r={74} fill="#fff1b8" /><rect x={-96} y={516} width={2112} height={42} fill="#7cc3c9" opacity={0} />
    <Shimmer t={t} y0={530} y1={640} x0={700} x1={1220} n={50} c="#fff3c0" o={0.9} />
  </g>
);
/* 9  So that is where the ketchup is. Nowhere. It is very quiet. Three friends look at their wheels. */
const S9: React.FC<T> = ({t}) => {
  const now = wd(9, 'Nowhere') - 0.1, quiet = wd(9, 'quiet'), look = wd(9, 'look') - 0.3, a = L(9);
  const v = fly(t, [[a - 0.4, 960, 700, 1.1], [now, 960, 730, 1.18], [quiet, 960, 740, 1.22], [look, 960, 760, 1.26], [LE(9) + 1.2, 960, 800, 1.36]], 0.6);
  const bx = kf(t, [[a - 0.2, 120], [quiet + 0.7, 1150]], eo), watch = (x: number) => cl((bx - x) / 260, -1, 1), dn = pr(t, look, look + 0.5), SQ = {x: 960, y: 1000, s: 0.92};
  // something falls out of the sky, slowly
  const wl = now + 0.9, wp = cl((t - a + 0.3) / (wl - a + 0.3)), wx = 960 - 4 + Math.sin(wp * 9) * 190 * (1 - wp), wy = mix(-100, onM(SQ, 0, -480)[1], wp);
  return (
    <g>
      <Paint />
      <Set id="road" v={v}>
        <Evening t={t} />
        <Squasher t={t} {...SQ} {...moods(t, [[0, 'guilty'], [look, 'sad']])} lx={mix(watch(960), 0.1, dn)} ly={mix(0.7, 1, dn)} gauge={0.1} foot={0.55 + (t > look ? 0.12 * sn(t, 1.4) : 0)} sq={0.02 + 0.03 * bump(t, wl - 0.02, wl + 0.3)} />
        <Tractor t={t} x={440} y={1030} {...moods(t, [[0, 'guilty'], [look, 'sad']])} lx={mix(watch(530), 0.4, dn)} ly={mix(0.6, 1, dn)} smoke={0.15} />
        <Truck t={t} flip x={1500} y={1034} {...moods(t, [[0, 'guilty'], [look, 'sad']])} lx={mix(watch(1320), -0.4, dn)} ly={mix(0.7, 1, dn)} />
        <Wig x={wx} y={wy} a={Math.cos(wp * 9) * 34 * (1 - wp) + sn(t, 3) * 1.5} s={mix(1.3, 2.15, wp)} />
        {/* the empty bottle rolls by, and stops */}
        <g><ellipse cx={bx} cy={1096} rx={110} ry={9} fill="#33406e" opacity={0.25} /><Bottle t={t} x={bx} y={1144} h={196} fill={0} a={90} /></g>
        <Bird t={t} x={onM({x: 1500, y: 1034, flip: true}, -130, -240)[0]} y={onM({x: 1500, y: 1034, flip: true}, -130, -240)[1]} s={0.95} flip />
      </Set>
    </g>
  );
};

/* 10  "I will go first," says Tractor. Clunk. His wheel falls off. But a factory makes a new one. A truck brings it. And Farida, the mechanic, puts it on. "Oh," says Tractor. */
const S10: React.FC<T> = ({t}) => {
  const i = L(10) - 0.05, go = wd(10, 'says') + 0.02, cl0 = wd(10, 'Clunk') - 0.02, fac = wd(10, 'But') - 0.15, stamp = wd(10, 'makes') + 0.12, tk = wd(10, 'A', 3) - 0.2, far = wd(10, 'And') - 0.15, on = wd(10, 'on') - 0.02, oh = wd(10, 'Oh') - 0.55, hoo = wd(10, 'Oh') - 0.03;
  const tx = kf(t, [[go, 760], [cl0, 900]], ei), rev = t > i && t < cl0, drop = t < cl0 ? 0 : 11.5 * Math.min(1, back(cl((t - cl0) / 0.28))), TR = {x: tx, y: 1040 + 120 * Math.sin((drop * Math.PI) / 180), a: drop || (t > go ? -3 : rev ? Math.sin(t * 50) * 0.8 : 0)};
  const v = knock(fly(t, [[L(10) - 0.4, 960, 760, 1.1], [go, 960, 770, 1.17], [cl0, 1060, 840, 1.55], [cl0 + 0.8, 1140, 840, 1.42], [fac + 0.3, 1150, 840, 1.4]]), t, cl0, 24);
  const wl = Math.max(0, t - cl0 - 0.12), wx = 1040 + wl * 330, wy = 1040 - 61 - Math.abs(Math.sin(wl * 7)) * 50 * Math.exp(-wl * 1.6);
  const p = pr(t, fac, fac + 0.35, ei), q = pr(t, tk, tk + 0.3, ei), r = pr(t, far, far + 0.35, ei), s = pr(t, oh, oh + 0.3, ei), road = (t - tk) * 1500;
  const w = knock(fly(t, [[fac, 1000, 630, 1.28], [stamp, 1050, 640, 1.38], [tk + 0.3, 1070, 640, 1.4]]), t, stamp, 20);
  // the workshop: Farida kneels close to us and holds the wheel at the height of the axle
  const K = 0.72, S = 1.5, hub: P = [870, 830], lean = kf(t, [[far, -7], [on - 0.35, -8], [on, 0]]), FX = hub[0] - (GRIP.x - 424) * K, FY = hub[1] + (1109 - GRIP.y) * K, held = at('fix', FX, FY, K, GRIP.x, GRIP.y, lean), JK = {x: hub[0] + 140 * S, y: hub[1] + 61 * S};
  const u = fly(t, [[far, 860, 700, 1.22], [on, 900, 720, 1.32], [oh + 0.3, 900, 720, 1.36]]);
  const z = fly(t, [[oh, 900, 770, 1.45], [hoo, 900, 780, 1.52], [LE(10) + 0.3, 900, 780, 1.55], [LE(10) + 1, 900, 780, 1.55]]);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="road" v={v}>
          <Squasher t={t} x={300} y={1000} s={0.85} mood={t > cl0 ? 'shock' : 'calm'} lx={0.9} foot={0.5} />
          <Truck t={t} flip x={1650} y={1000} s={0.85} mood={t > cl0 ? 'shock' : 'sleepy'} lx={-0.9} />
          <Tractor t={t} {...TR} {...moods(t, [[0, 'sad'], [i, 'proud'], [cl0, 'shock'], [cl0 + 0.8, 'guilty']])} lost={t > cl0} roll={(tx - 760) * 1.1} lx={t > cl0 ? 0.9 : 0.5} ly={t > cl0 + 0.3 ? 0.3 : 0} smoke={rev ? 1.2 : 0.2} />
          {t > cl0 && <g><Wheel x={wx} y={wy} r={61} a={wl * 330} /><g opacity={cl(wl * 3)}><Wheel x={wx} y={wy} r={61} face={1} t={t} />{[0, 1, 2].map((k) => { const e = (t * 0.9 + k / 3) % 1; return <Note key={k} x={wx - 30 - e * 90} y={wy - 70 - e * 90} s={0.9} a={sn(t, 0.7, k) * 14} o={Math.sin(e * 3.14)} />; })}</g></g>}
          <Poof t={t} a={cl0 + 0.05} x={1040} y={1050} r={90} c="#fff4dc" />
        </Set>
      )}
      <Iris id="i10" x={960} y={560} p={p} c="#d8c4f5">
        {q < 1 && (
          <Set id="factory" v={w}>
            <Halo x={1040} y={560} r={470} o={0.45} /><Belt x={t * 90} />
            {t < stamp && <g transform={`translate(1040 ${BELT})`}><rect x={-66} y={-54} width={132} height={56} rx={14} fill="url(#mTyre)" stroke={INK} strokeWidth={6} /><path d="M-46 -40H30" stroke="#fff" strokeWidth={6} opacity={0.4} strokeLinecap="round" /></g>}
            <Squasher t={t} x={1040} y={QY} s={0.96} {...moods(t, [[0, 'sly'], [stamp - 0.2, 'strain'], [stamp + 0.12, 'happy']])} foot={stamping(t, [stamp])} ly={0.8} lx={t > stamp + 0.2 ? 0.7 : 0} gauge={0.8} steam={1} />
            {t > stamp + 0.1 && <g><Wheel x={mix(1040, 1250, pr(t, stamp + 0.12, stamp + 0.6, eo))} y={BELT - 76 - bump(t, stamp + 0.1, stamp + 0.5) * 90} r={78} a={mix(0, 200, pr(t, stamp + 0.12, stamp + 0.6, eo))} /><Sparks t={t} n={6} x={1170} y={740} w={170} h={160} c="#ffffff" r={24} /></g>}
            <Poof t={t} a={stamp} x={1040} y={BELT} r={80} c="#ffffff" />
          </Set>
        )}
        <Iris id="i10b" x={960} y={600} p={q} c="#ffcf8a">
          {r < 1 && (
            <g>
              <Drive t={t} x={road} v={fly(t, [[tk, 960, 740, 1.3], [far + 0.35, 960, 740, 1.45]])}>
                <Truck t={t} x={960} y={1046} mood="proud" roll={road} a={sn(t, 0.3)} load={<g transform={`translate(0 ${-Math.abs(sn(t, 0.36)) * 12})`}><path d="M-150 -30Q-146 -86 -96 -80H96Q146 -86 150 -30V0H-150Z" fill="#ff8fa0" stroke={INK} strokeWidth={6} /><Wheel x={0} y={-152} r={76} a={sn(t, 0.8) * 8} /></g>} />
              </Drive>
              <Speed t={t} o={0.5} />
            </g>
          )}
          <Iris id="i10c" x={960} y={600} p={r} c="#ffffff">
            {s < 1 && (
              <Set id="road" v={u}>
                <Tractor t={t} flip x={JK.x} y={JK.y} s={S} lost {...moods(t, [[0, 'guilty'], [on, 'shock']])} lx={-0.9} ly={0.6} smoke={0.2} shadow={false} />
                <ellipse cx={JK.x + 100} cy={JK.y + 4} rx={330} ry={20} fill="#33406e" opacity={0.26} />
                <Jack x={JK.x - 60} y={JK.y + 4} h={112} />
                <Wheel x={held[0]} y={held[1]} r={GRIP.r * K} a={kf(t, [[on, 0], [on + 0.3, 72]], eo)} />
                <Person t={t} id="fix" x={FX} y={FY} k={K} lean={lean} mood={t > on ? 'happy' : 'happy2'} was="happy2" since={on} lx={0.8} ly={0.3} />
                {t > on && <Spark x={hub[0] + 70} y={hub[1] - 80} r={60 * bump(t, on, on + 0.4)} c="#ffffff" />}
              </Set>
            )}
            <Iris id="i10d" x={960} y={560} p={s} c="#ffffff">
              <Set id="road" v={z}>
                <Tractor t={t} x={740} y={1040} s={1.1} {...moods(t, [[0, 'calm'], [hoo, 'shock'], [hoo + 1.0, 'guilty'], [LE(10) + 0.1, 'happy']])} lx={t > hoo + 0.9 ? 0.9 : 0} ly={t > hoo + 0.9 ? -0.4 : 0} smoke={0.2} sq={-0.05 * bump(t, hoo, hoo + 0.4)} />
                <Person t={t} id="farida" x={1160} y={1046} k={0.4} mood="happy" lx={-0.7} ly={0.2} />
              </Set>
            </Iris>
          </Iris>
        </Iris>
      </Iris>
      <Air t={t} />
    </g>
  );
};

/* 11  So this is not a line. It is a circle. The three sectors need each other. This is called interdependence. */
const S11: React.FC<T> = ({t}) => {
  const line = wd(11, 'line') - 0.1, bend = wd(11, 'It') - 0.05, three = wd(11, 'three') - 0.2, name = wd(11, 'interdependence') - 0.35;
  const R = 318, LEN = Math.PI * 2 * R, p = pr(t, bend, bend + 0.72, eio), kx = mix(1, 1.62, p), y0 = mix(610, 868, p);
  const road = (u: number): P => { const s = (u - 0.5) * LEN, k = (p * 2 * Math.PI) / LEN; return k < 1e-6 ? [960 + s, y0] : [960 + (Math.sin(k * s) / k) * kx, y0 - (1 - Math.cos(k * s)) / k]; };
  const d = 'M' + [...Array(97)].map((_, i) => road(i / 96).map((q) => q.toFixed(1)).join(' ')).join('L') + (p > 0.999 ? 'Z' : '');
  const clear = (x: number, y: number) => [...Array(40)].every((_, i) => { const a = (i / 40) * 6.283; return Math.hypot(x - 960 - Math.sin(a) * R * 1.62, y - 868 + R - Math.cos(a) * R) > 78; }) && Math.abs(y - 610) > 85 && Math.hypot(x - 294, y - 610) > 200 && Math.hypot(x - 1626, y - 610) > 200 && Math.hypot(x - 460, y - 390) > 190 && Math.hypot(x - 1420, y - 390) > 190 && Math.hypot(x - 960, y - 868) > 190;
  const spots = [1 / 6, 1 / 2, 5 / 6].map(road), r = mix(150, 142, p), v = knock(fly(t, [[L(11) - 0.4, 960, 560, 1.02], [bend + 0.8, 960, 540, 1.02], [LE(11) + 0.6, 960, 540, 1.02]], 0.2), t, bend + 0.7, 8);
  const run = t < three - 0.3 ? 0 : (t - three + 0.3) * 0.17, hop = (i: number) => bump(t, three + i * 0.3, three + i * 0.3 + 0.35) * 26;
  const w = widthOf('Interdependence', 98) + 130, open = pr(t, name, name + 0.5, back);
  return (
    <g>
      <Paint />
      <linearGradient id="sea11" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fdcf2" /><stop offset="1" stopColor="#47bcd8" /></linearGradient>
      <radialGradient id="isle" cx=".42" cy=".3" r=".9"><stop offset="0" stopColor="#c4ec83" /><stop offset="1" stopColor="#7ccb62" /></radialGradient>
      <g transform={`translate(960 540) scale(${v.z}) translate(${-v.cx} ${-v.cy})`}>
        <rect x={-60} y={-60} width={2040} height={1200} fill="url(#sea11)" />
        <Shimmer t={t} y0={0} y1={1080} n={90} c="#ffffff" o={0.55} />
        <path d="M60 560C40 200 420 40 960 50C1500 40 1890 200 1870 560C1890 900 1500 1062 960 1050C420 1062 40 900 60 560Z" transform="translate(0 14)" fill="#2f97b5" opacity={0.4} />
        <path d="M60 560C40 200 420 40 960 50C1500 40 1890 200 1870 560C1890 900 1500 1062 960 1050C420 1062 40 900 60 560Z" fill="#ffe7a8" stroke="#d9a95a" strokeWidth={6} />
        <path d="M104 560C90 230 450 84 960 92C1470 84 1840 230 1826 560C1840 870 1470 1018 960 1008C450 1018 90 870 104 560Z" fill="url(#isle)" stroke="#5aa84a" strokeWidth={5} />
        {[...Array(150)].map((_, i) => { const g = rnd(i * 3) * 6.28, q = 0.55 + 0.4 * rnd(i * 7), x = 960 + Math.cos(g) * 800 * q, y = 550 + Math.sin(g) * 420 * q, s = 0.8 + 0.5 * rnd(i); return !clear(x, y) ? null : <g key={i} transform={`translate(${x} ${y}) scale(${s * (1 + sn(t, 2.6, rnd(i)) * 0.02)})`}><ellipse cy={30} rx={32} ry={8} fill="#33406e" opacity={0.18} /><path d="M0 8V32" stroke="#8a5430" strokeWidth={11} /><circle r={30} fill="#56b04c" stroke="#2f7d3a" strokeWidth={4.5} /><path d="M-15 -8Q-12 -20 2 -20" stroke="#b5e88a" strokeWidth={6} fill="none" strokeLinecap="round" /></g>; })}
        <path d={d} stroke={INK} strokeWidth={78} fill="none" strokeLinejoin="round" opacity={0.85} /><path d={d} stroke="#c9ced8" strokeWidth={66} fill="none" strokeLinejoin="round" /><path d={d} stroke="#fffdf2" strokeWidth={6} fill="none" strokeDasharray="30 24" strokeDashoffset={-t * 60} />
        {/* what goes round: a tomato, a bottle, a new wheel */}
        {run > 0 && [0, 1, 2, 3, 4, 5].map((i) => { const u = (run + i / 6) % 1, [x, y] = road(u), kind = Math.floor(((u + 5 / 6) % 1) * 3), k = popIn(t, three - 0.3 + i * 0.06); return <g key={i} transform={`translate(${x} ${y + 26}) scale(${k})`}>{kind === 0 ? <Tomato x={0} y={0} w={70} /> : kind === 1 ? <Bottle t={t} x={0} y={0} h={104} fill={1} /> : <Wheel x={0} y={-30} r={34} a={t * 260} />}</g>; })}
        {([['farm', 0, -50], ['factory', 1, 0], ['road', 2, -20]] as [string, number, number][]).map(([id, i, dy]) => {
          const [x, y] = spots[i], hy = hop(i);
          return (
            <g key={id} transform={`translate(0 ${-hy})`}>
              <Disc id={id} name={'disc' + i} x={x} y={y} r={r} w={760} dy={dy - 60}>
                {i === 0 && <Tractor t={t} x={-6} y={118} s={0.56} mood={t > three ? 'happy' : 'calm'} flag={0} />}
                {i === 1 && <Squasher t={t} x={0} y={132} s={0.42} mood={t > three ? 'happy' : 'calm'} foot={0.6} />}
                {i === 2 && <Truck t={t} flip={p > 0.5} x={p > 0.5 ? 4 : -4} y={104} s={0.42} mood={t > three ? 'happy' : 'calm'} />}
              </Disc>
            </g>
          );
        })}
        {/* the end of a line is a place to fall off */}
        {t > line - 0.2 && t < bend + 0.3 && <Bird t={t} x={1840} y={560 + Math.sin(t * 20) * 3} s={1.1} flip shock />}
        {open > 0 && (
          <g transform={`translate(960 622) scale(${Math.max(0.01, open)} 1) rotate(${sn(t, 4) * 0.5})`} strokeLinejoin="round">
            {(() => { const f = (u: number) => sn(t, 2.2, -u) * 5, c = `M${-w / 2} -76Q${-w / 4} ${-60 + f(0.2)} 0 ${-68 + f(0.4)}T${w / 2} -76V70Q${w / 4} ${88 + f(0.8)} 0 ${80 + f(0.4)}T${-w / 2} 70Z`; return <>
              {[-1, 1].map((e) => <g key={e}><path d={`M${e * w / 2} -100V104`} stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d={`M${e * w / 2} -100V104`} stroke="#f6d27a" strokeWidth={11} strokeLinecap="round" /></g>)}
              <path d={c} transform="translate(0 14)" fill={INK} opacity={0.2} /><path d={c} fill="#e4583f" stroke={INK} strokeWidth={6} /><path d={`M${-w / 2 + 20} -54Q${-w / 4} ${-40 + f(0.2)} 0 ${-48 + f(0.4)}T${w / 2 - 20} -54`} stroke="#fff" strokeWidth={5} opacity={0.45} fill="none" />
              <Txt x={0} y={44} s={98} c="rgba(43,20,10,.35)">Interdependence</Txt><Txt x={0} y={39} s={98} c="#fff8e4">Interdependence</Txt></>; })()}
          </g>
        )}
      </g>
    </g>
  );
};

/* the four shots of the job, used in line 12 at full size and again as strips */
const JobFarm: React.FC<T & {a: number; v: ReturnType<typeof fly>}> = ({t, a, v}) => { const got = t > a, d = Math.max(0, t - a); return <Set id="farm" v={v}><Tractor t={t} x={820} y={1010} s={1.05} mood="happy" lx={0.8} flag={0} hands={[null, got ? [1080 - 90 * cl(d * 4), 850 - 190 * cl(d * 4)] : [1100, 850]]} />{got ? <Tomato x={1100 - 90 * cl(d * 4)} y={890 - 200 * cl(d * 4)} w={104} /> : <Tomato x={1120} y={890} w={96} />}<Basket x={560} y={1050} s={1} /></Set>; };
const JobSplat: React.FC<T & {a: number; v: ReturnType<typeof fly>}> = ({t, a, v}) => { const x = QX + (t - a) * 420; return <Set id="factory" v={v}><Belt x={t * 420} />{t < a ? <Tomato x={x} y={BELT} w={110} /> : t > a + 0.12 ? <Bottle t={t} x={QX + 110 + (t - a) * 300} y={BELT + 4} h={196 * popIn(t, a + 0.12, 0.2)} fill={1} /> : null}<Splat t={t} a={a} b={a + 0.4} x={QX} y={BELT} r={130} flat={0.4} seed={3} /><Drops t={t} a={a} x={QX} y={BELT - 20} n={18} v={800} r={13} up={0.9} /><Squasher t={t} x={QX} y={QY} s={0.96} mood={t < a ? 'sly' : 'laugh'} was="sly" since={a} foot={stamping(t, [a])} ly={0.5} gauge={0.6} steam={0.8} sq={0.1 * bump(t, a, a + 0.25)} /></Set>; };
const JobTruck: React.FC<T & {a: number; k: 0 | 1; v: ReturnType<typeof fly>}> = ({t, a, k, v}) => { const x = 2400 * (t - a) + 700; return <Drive t={t} x={x} v={v}><Truck t={t} x={960} y={1046 - Math.abs(sn(t, 0.3)) * 8} mood="happy" roll={x} a={-3 + sn(t, 0.25)} load={k ? <Crate t={t} fill={1} /> : <g>{[-110, 0, 110].map((q, i) => <Basket key={i} x={q} y={-12 - Math.abs(sn(t, 0.3, i * 0.2)) * 12} s={0.66} />)}</g>} /></Drive>; };
/* 12  So, together. Pick! Vroom! Splat! Vroom! Farm, truck, factory, truck, party. And nobody says who is first. */
const S12: React.FC<T> = ({t}) => {
  const pk = wd(12, 'Pick') - 0.05, v1 = wd(12, 'Vroom') + 0.26, sp = wd(12, 'Splat') + 0.02, v2 = wd(12, 'Vroom', 2) - 0.02, st = [wd(12, 'Farm') - 0.08, wd(12, 'truck') - 0.2, wd(12, 'factory') - 0.04, wd(12, 'truck', 2) + 0.06, wd(12, 'party') + 0.02], and = wd(12, 'And') + 0.35, says = wd(12, 'says') - 0.1, first = wd(12, 'first') - 0.05;
  const v = fly(t, [[L(12) - 0.4, 960, 740, 1.2], [pk, 960, 720, 1.42]]), cut = (a: number) => fly(t, [[a - 0.1, 960, 690, 1.12], [a + 0.9, 960, 700, 1.3]]), tc = wd(12, 'together') + 0.1;
  const shot = t < pk - 0.18 ? 0 : t < v1 - 0.06 ? 1 : t < sp - 0.32 ? 2 : t < v2 - 0.05 ? 3 : 4, strips = t > st[0], q = pr(t, and - 0.05, and + 0.3, ei);
  const u = fly(t, [[and, 960, 700, 1.08], [says, 960, 710, 1.17], [LE(12) + 0.5, 960, 710, 1.2]]), five: P = [960, 800 - 40 * bump(t, tc - 0.3, tc + 0.1)];
  const Wd = 372, strip = (i: number) => { const k = i < 5 && t > st[i] ? pr(t, st[i], st[i] + 0.22, back) : 0; return k; };
  return (
    <g>
      <Paint />
      {!strips && shot === 0 && (
        <Set id="road" v={v}>
          <Squasher t={t} x={960} y={985} s={0.9} mood="happy" foot={0.5} up={bump(t, tc - 0.3, tc + 0.1) * 60} hands={[[five[0] - 26, five[1] + 40], null]} fist={false} />
          <Tractor t={t} x={500} y={1040} mood="happy" lx={0.8} up={bump(t, tc - 0.3, tc + 0.1) * 50} hands={[null, [five[0] - 50, five[1] + 100]]} />
          <Truck t={t} flip x={1440} y={1040} mood="happy" lx={-0.8} up={bump(t, tc - 0.3, tc + 0.1) * 40} hands={[null, [five[0] + 70, five[1] + 90]]} />
          {t > tc && <g transform={`translate(${five[0]} ${five[1] + 40})`}>{[...Array(10)].map((_, i) => <path key={i} d={`M0 ${-70 - 60 * cl((t - tc) * 4)}V${-100 - 110 * cl((t - tc) * 4)}`} transform={`rotate(${i * 36})`} stroke="#ffd23a" strokeWidth={13} strokeLinecap="round" opacity={1 - cl((t - tc - 0.1) * 3)} />)}</g>}
        </Set>
      )}
      {!strips && shot === 1 && <JobFarm t={t} a={pk + 0.04} v={cut(pk)} />}
      {!strips && shot === 2 && <><JobTruck t={t} a={v1} k={0} v={cut(v1)} /><Speed t={t} o={0.8} /></>}
      {!strips && shot === 3 && <JobSplat t={t} a={sp} v={knock(fly(t, [[sp - 0.3, 1040, 620, 1.35], [sp + 0.8, 1040, 660, 1.5]]), t, sp, 22)} />}
      {!strips && shot === 4 && <><JobTruck t={t} a={v2} k={1} v={cut(v2)} /><Speed t={t} o={0.8} /></>}
      {strips && q < 1 && (
        <g>
          <rect width={1920} height={1080} fill="#fff1cf" />
          {[0, 1, 2, 3, 4].map((i) => {
            const k = strip(i), x = 30 + i * Wd; if (k <= 0) return null;
            const inn = t - st[i], vv = {z: 1, cx: 960, cy: 540, r: 0};
            return (
              <g key={i} transform={`translate(0 ${(1 - k) * (i % 2 ? 1200 : -1200)})`}>
                <clipPath id={'st' + i}><path d={`M${x + 26} 44H${x + Wd - 2}L${x + Wd - 26} 1036H${x + 2}Z`} /></clipPath>
                <g clipPath={`url(#st${i})`}><g transform={`translate(${x + Wd / 2} 540) scale(${i === 2 ? 1.16 : 1.32}) translate(${-[930, 1135, QX, 832, 973][i]} ${-[720, 780, 680, 800, 640][i]})`}>
                  {i === 0 && <JobFarm t={t} a={st[0] + 0.2} v={vv} />}{i === 1 && <JobTruck t={t} a={st[1]} k={0} v={vv} />}{i === 2 && <JobSplat t={t} a={st[2] + 0.2} v={vv} />}{i === 3 && <JobTruck t={t} a={st[3]} k={1} v={vv} />}
                  {i === 4 && <Set id="terrace" v={vv}><Party t={t} g={{moods: 'happy', look: toward(973), lean: 0.6, jump: (g) => Math.abs(sn(t, 0.5, g * 0.2)) * 14}}><Bottle t={t} x={973} y={TY - 4 - Math.abs(ring(t, st[4] + 0.15, 50, 0.6, 4))} h={226} fill={1} /></Party></Set>}
                </g></g>
                <path d={`M${x + 26} 44H${x + Wd - 2}L${x + Wd - 26} 1036H${x + 2}Z`} fill="none" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
                {inn < 0.3 && <path d={`M${x + 26} 44H${x + Wd - 2}L${x + Wd - 26} 1036H${x + 2}Z`} fill="#fff" opacity={0.7 * (1 - inn / 0.3)} />}
              </g>
            );
          })}
        </g>
      )}
      <Iris id="i12" x={960} y={560} p={q} c="#ffffff">
        <Set id="road" v={u}>
          <Shimmer t={t} y0={530} y1={640} n={30} c="#ffffff" o={0.5} />
          <Squasher t={t} x={960} y={1005} s={0.94} {...moods(t, [[0, 'happy'], [says + 0.2, 'sly'], [LE(12) - 0.1, 'happy']])} lx={t > says ? -1 : 0} ly={t > says ? 0.3 : 0} foot={0.5} />
          <Truck t={t} flip x={1450} y={1040} {...moods(t, [[0, 'happy'], [says + 0.2, 'sly'], [LE(12) - 0.1, 'happy']])} lx={-1} />
          {/* he nearly says it */}
          <Tractor t={t} x={450} y={1040} {...moods(t, [[0, 'happy'], [says, 'proud'], [says + 0.25, 'laugh'], [first - 0.12, 'shock'], [first + 0.15, 'guilty'], [LE(12) + 0.05, 'happy']])} lx={t > first - 0.12 ? 1 : 0.2} ly={t > first ? -0.3 : 0} sq={-0.05 * bump(t, says, first) + 0.08 * bump(t, first - 0.1, first + 0.3)} smoke={0.4} />
        </Set>
      </Iris>
      <Air t={t} />
    </g>
  );
};

/* the quiz stands in one place for two lines */
const FAR = {x: 560, y: 1046, k: 0.43}, QT = {x: 1010, y: 1040, s: 1.02};
const POLE: [Sect, number][] = [['Primary', 270], ['Secondary', 760], ['Tertiary', 1350]];
type Sect = 'Primary' | 'Secondary' | 'Tertiary';
/* 13  Your turn. Farida repaired the tractor. Which sector is that? Primary, secondary or tertiary? */
const S13: React.FC<T> = ({t}) => {
  const far = wd(13, 'Farida') - 0.1, says = [wd(13, 'Primary') - 0.12, wd(13, 'secondary') - 0.2, wd(13, 'tertiary') - 0.15], think = LE(13) + 0.1;
  const v = fly(t, [[L(13) - 0.4, 640, 760, 1.5], [far, 700, 760, 1.5], [wd(13, 'Which') + 0.2, 800, 740, 1.4], [says[0] - 0.05, 960, 600, 1.06], [L(14), 960, 600, 1.06]], 0.35);
  const beat = Math.floor((t - think) / 0.5) % 2 ? 1 : -1, tick = t > think ? beat : 0;
  return (
    <g>
      <Paint />
      <Set id="road" v={v}>
        <Shimmer t={t} y0={530} y1={640} n={30} c="#ffffff" o={0.5} />
        {POLE.map(([q, x], i) => <Flag key={q} t={t} x={x} y={930} q={q} s={78} h={760} k={popIn(t, says[i], 0.36)} a={t > think ? sn(t, 1) * 2 : 0} />)}
        <Tractor t={t} {...QT} mood="calm" wheelA={kf(t, [[far + 0.4, 0], [far + 1.4, 400]], eo)} lx={tick} ly={t > says[0] ? -0.7 : 0} smoke={0.35} />
        <Person t={t} id="farida" {...FAR} mood={t > says[0] ? 'sly' : 'happy'} was="happy" since={says[0]} lx={tick * 0.9} ly={t > says[0] ? -0.5 : 0} lean={tick * 1.1 * cl((t - think) * 2)} />
        <Bird t={t} x={onM(QT, -90, -424)[0]} y={onM(QT, -90, -424)[1]} s={1} flip={tick > 0} />
      </Set>
      <Air t={t} />
    </g>
  );
};
/* 14  Tertiary! She did not grow anything, and she did not make the wheel. Her repair is a service. */
const S14: React.FC<T> = ({t}) => {
  const hit = wd(14, 'Tertiary') + 0.05, grow = wd(14, 'grow') - 0.3, make = wd(14, 'make') - 0.55, her = wd(14, 'Her') - 0.15, serv = wd(14, 'service') - 0.25;
  const [sx, sy] = at('farida', FAR.x, FAR.y, FAR.k, SPANNER[0], SPANNER[1]), p = pr(t, hit - 0.35, hit, eio), fx = mix(1350, sx, p), fy = mix(930, sy, p) - Math.sin(p * Math.PI) * 220, h = mix(760, 170, p);
  const v = knock(fly(t, [[L(14) - 0.4, 960, 600, 1.06], [hit, 820, 600, 1.22], [grow, 900, 640, 1.3], [make, 1080, 660, 1.2], [her, 1080, 660, 1.2], [her + 0.5, 880, 680, 1.26], [LE(14) + 0.6, 870, 685, 1.28]]), t, hit, 9);
  const away = pr(t, hit - 0.1, hit + 0.3, ei), sq = kf(t, [[make - 0.1, 2300], [make + 0.45, 1600], [her - 0.05, 1600], [her + 0.5, 2400]], eo), hold: P = [sq - 205, 640 + sn(t, 0.6) * 12];
  const wheel = onM(QT, 140, -61);
  return (
    <g>
      <Paint />
      <Set id="road" v={v}>
        <Shimmer t={t} y0={530} y1={640} n={30} c="#ffffff" o={0.5} />
        {away < 1 && POLE.slice(0, 2).map(([q, x]) => <Flag key={q} t={t} x={x} y={930 + away * 1100} q={q} s={78} h={760} />)}
        <Halo x={620} y={560} r={420} o={0.6 * pr(t, hit, hit + 0.3)} />
        <Tractor t={t} {...QT} {...moods(t, [[0, 'happy'], [grow, 'proud'], [make + 0.2, 'calm'], [her, 'happy']])} hands={t > grow && t < her + 0.1 ? [null, [1290, mix(960, 760, pr(t, grow, grow + 0.25, back) * (1 - pr(t, her - 0.2, her)))]] : undefined} wheelA={kf(t, [[her, 0], [serv + 0.6, 700]], eo)} lx={t > her ? -0.8 : 0.7} ly={t > her ? -0.3 : 0} />
        {t > grow && t < her + 0.1 && <Tomato x={1312} y={mix(1000, 800, pr(t, grow, grow + 0.25, back) * (1 - pr(t, her - 0.2, her)))} w={96 * (1 - pr(t, her - 0.1, her + 0.1))} />}
        {t > make - 0.1 && t < her + 0.6 && <g><Squasher t={t} x={sq} y={1005} s={0.92} mood="proud" foot={0.5} lx={-0.7} roll={-sq} hands={[[hold[0] + 40, hold[1] + 20], null]} fist /><Wheel x={hold[0] - 26} y={hold[1]} r={68} a={sn(t, 1) * 20} /></g>}
        <Person t={t} id="farida" {...FAR} mood={t < hit ? 'sly' : t < hit + 0.7 ? 'laugh' : 'happy'} was={t < hit + 0.7 ? 'sly' : 'laugh'} since={t < hit + 0.7 ? hit - 0.05 : hit + 0.7} lx={t > grow ? 0.8 : 0.3} lean={kf(t, [[hit - 0.1, 0], [hit + 0.08, -2.5], [hit + 0.35, 0]])} />
        <Flag t={t} x={fx} y={fy} q="Tertiary" s={mix(78, 74, p)} h={h} a={ring(t, hit, 9, 0.5, 3)} />
        {t > her + 0.2 && <Sparks t={t} n={7} x={wheel[0] - 80} y={wheel[1] - 80} w={160} h={140} c="#ffffff" r={24} />}
        <Bird t={t} x={onM(QT, -90, -424)[0]} y={onM(QT, -90, -424)[1]} s={1} flip shock={t > hit && t < hit + 0.6} />
        {t > serv && <ServiceTag t={t} a={serv} x={wheel[0]} y={wheel[1]} />}
      </Set>
      <Confetti t={t} a={hit} x={760} y={420} n={60} />
      <Air t={t} />
    </g>
  );
};
/** a luggage tag tied to the mended wheel, for the word "service" */
const ServiceTag: React.FC<T & {a: number; x: number; y: number}> = ({t, a, x, y}) => {
  const k = popIn(t, a, 0.36), s = 58, w = widthOf('service', s) + 84, X = x - 10, Y = y + 92 - 30, sw = ring(t, a, 8, 0.8, 2);
  return (
    <g strokeLinejoin="round">
      <path d={`M${x} ${y}Q${x + 60} ${y - 30} ${mix(x, x + 96, k)} ${mix(y, y - 88, k)}`} stroke={INK} strokeWidth={8} fill="none" /><path d={`M${x} ${y}Q${x + 60} ${y - 30} ${mix(x, x + 96, k)} ${mix(y, y - 88, k)}`} stroke="#f0d9a6" strokeWidth={4} fill="none" />
      <g transform={`translate(${x + 96} ${y - 88}) rotate(${sw}) scale(${k})`}>
        <path d={`M0 -14L28 -46H${w}V46H28L0 14Z`} transform="translate(4 9)" fill={INK} opacity={0.2} /><path d={`M0 -14L28 -46H${w}V46H28L0 14Z`} fill="#fff3d3" stroke={INK} strokeWidth={5.5} /><circle cx={24} r={8} fill="#fff" stroke={INK} strokeWidth={4} />
        <Txt x={w / 2 + 16} y={20} s={s} c="#c2520a">service</Txt>
      </g>
    </g>
  );
};

/* the big bottle, and three machines who all want to help. pull 0..1, swell 0..1 */
const BIG = {x: 960, h: 340};
const Tug: React.FC<T & {pull: number; swell: number; shake?: number; hold?: 0 | 1; red?: boolean; still?: boolean; feels: [Feels, Feels, Feels]; peek?: number; kids?: boolean; lookAt?: number}> = ({t, pull, swell, shake = 0, hold = 0, red, still, feels, peek = 0, kids, lookAt = 0}) => {
  const n = still ? 0 : pull, wob = Math.sin(t * 23) * 26 * n * (1 - 0.4 * swell), up = hold * 46 + Math.sin(t * 46) * 30 * shake, by = TY - 6 - up, bx = BIG.x + wob, tilt = hold * 0 + wob * 0.25 + Math.sin(t * 39) * 10 * shake, a = tilt + (hold && !pull ? 180 : 0) + peek * 0;
  const hy = by - 160, wd2 = 70 + swell * 60, rx = 520 - n * 20, tkx = 1470 + n * 20;
  return (
    <g>
      {/* he has found a box to stand on */}
      <g strokeLinejoin="round"><rect x={770} y={706} width={380} height={300} rx={8} fill="url(#mWood)" stroke={INK} strokeWidth={6} /><path d="M776 754H1144M800 712V1000M1120 712V1000" stroke="#7a4823" strokeWidth={6} opacity={0.65} /><path d="M788 718H1132" stroke="#f0c48c" strokeWidth={6} strokeLinecap="round" /></g>
      <Squasher t={t} x={960 - wob * 0.4} y={715} s={1.02} mood={feels[1]} foot={0.2} lx={lookAt} ly={0.75} gauge={0.5 + 0.5 * n} steam={n} red={red} a={wob * 0.12} />
      <Table x0={60} x1={1860} y={TY} y1={1052} />
      {red && <Stains />}
      <Pyramid x={300} y={TY - 2} rows={4} w={74} /><Pyramid x={1620} y={TY - 2} rows={4} w={74} />
      <Bottle t={t} x={bx} y={by} h={BIG.h} fill={red ? 0.05 : 1} a={a} swell={swell * (1 + (still ? 0 : Math.sin(t * 31) * 0.05 * n))} sq={red ? 0 : -0.03 * swell} cap={!red} />
      <Tractor t={t} x={rx - 90} y={1068} s={1.02} mood={feels[0]} lx={0.9} ly={-0.5} red={red} smoke={still ? 0 : 0.8 * n} a={-4 * n + wob * 0.06} hands={pull > 0 ? [null, [mix(rx + 100, bx - wd2, pull), mix(900, hy + 30, pull)]] : undefined} fist />
      <Truck t={t} flip x={tkx + 90} y={1072} s={0.98} mood={feels[2]} lx={-0.9} ly={-0.5} red={red} a={4 * n + wob * 0.06} hands={pull > 0 ? [null, [mix(tkx - 100, bx + wd2, pull), mix(900, hy + 20, pull)]] : undefined} fist />
      {/* Squasher's own two hands, in front of the bottle */}
      {hold > 0 && <Hands t={t} x={bx} y={hy} w={wd2} sx={960 - wob * 0.4} red={red} />}
      {kids && <Raincoats t={t} x={960} y={1088} k={0.36} mood="happy2" />}
    </g>
  );
};
const Hands: React.FC<T & {x: number; y: number; w: number; sx: number; red?: boolean}> = ({x, y, w, sx, red}) => (
  <g strokeLinecap="round">{[-1, 1].map((d) => { const p = `M${sx + d * 158} 380Q${x + d * (w + 170)} ${(380 + y) / 2 + 40} ${x + d * w} ${y - 40}`; return <g key={d}><path d={p} stroke={INK} strokeWidth={27} fill="none" /><path d={p} stroke={red ? '#e23a28' : '#b98cf0'} strokeWidth={18} fill="none" /><g transform={`translate(${x + d * (w - 6)} ${y - 40}) scale(${-d} 1)`}><path d="M-20 -14Q-10 -28 10 -24Q26 -20 24 0Q24 22 4 24Q-20 24 -22 4Z" fill="#fff" stroke={INK} strokeWidth={5} /></g></g>; })}</g>
);

/* 15  Six o'clock. A thousand samosas, and one big bottle of ketchup. Shake it. Nothing. Shake it again. Nothing. "Let me!" say all three. */
const S15: React.FC<T> = ({t}) => {
  const six = L(15), sam = wd(15, 'samosas') - 0.2, one = wd(15, 'one') - 0.3, s1 = wd(15, 'Shake') - 0.05, n1 = wd(15, 'Nothing') - 0.05, s2 = wd(15, 'Shake', 2) - 0.05, n2 = wd(15, 'Nothing', 2) - 0.05, let_ = wd(15, 'me') - 0.2, kid = wd(15, 'say') - 0.05, wide = wd(15, 'three') - 0.12;
  const v = fly(t, [[six - 0.4, 960, 390, 1.5], [six + 0.55, 960, 400, 1.44], [sam, 960, 560, 1.05], [one, 960, 600, 1.1]], 0.5), p = pr(t, one, one + 0.35, ei);
  const u = knock(fly(t, [[one, 960, 560, 1.4], [one + 0.6, 960, 565, 1.04], [s1, 960, 565, 1.05], [n1, 960, 565, 1.08], [s2, 960, 565, 1.05], [n2, 960, 565, 1.08], [let_, 960, 565, 1.04], [wide, 960, 580, 1.03], [L(16), 960, 580, 1.05]], 0.6), t, let_ + 0.1, 12);
  const hold = kf(t, [[s1 - 0.28, 0], [s1, 1]]) as number, shake = (t > s1 && t < n1 - 0.12) || (t > s2 && t < n2 - 0.12) ? 1 : 0, pull = pr(t, let_, let_ + 0.22, back), swell = kf(t, [[let_ + 0.2, 0], [L(16) + 0.2, 1]], lin);
  const feels: [Feels, Feels, Feels] = t < s1 ? ['happy', 'proud', 'happy'] : t < n1 ? ['happy', 'strain', 'happy'] : t < s2 ? ['guilty', 'guilty', 'guilty'] : t < n2 ? ['calm', 'strain', 'calm'] : t < let_ ? ['angry', 'shock', 'angry'] : ['strain', 'strain', 'strain'];
  const kc = t > kid && t < wide, kv = fly(t, [[kid, 960, 700, 1.0], [wide, 960, 700, 1.1]], 0.3), hood = popIn(t, kid, 0.2);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="terrace" v={v}>
          <Party t={t} g={{moods: ['happy2', 'happy2', 'happy', 'happy2', 'happy', 'happy2'], look: t < sam ? [0, -1] : toward(973), lean: 0.3 + 0.3 * pr(t, sam, sam + 0.4)}} hop={bump(t, sam, sam + 0.35) * 5}><Napkin x={973} y={TY - 14} /></Party>
          <Clock t={t} x={960} y={306} r={96} />
        </Set>
      )}
      <Iris id="i15" x={960} y={560} p={p} c="#ffb9a6">
        {!kc ? (
          <Set id="terrace" v={u} blur={0.8}>
            <Tug t={t} pull={pull} swell={swell} shake={shake} hold={t > let_ ? 1 : hold > 0.5 ? 1 : 0} feels={feels} kids={t >= wide} />
            {t > n1 && t < n1 + 0.7 && <Bird t={t} x={1180} y={TY - 10} s={1.2} flip />}
          </Set>
        ) : (
          <Set id="terrace" v={kv} blur={1}>
            <Halo x={960} y={640} r={600} o={0.6} />
            <g transform={`translate(960 1090) scale(1 ${mix(0.86, 1, hood)}) translate(-960 -1090)`}><Raincoats t={t} x={960} y={1090} k={0.9} mood="calm" lx={0} /></g>
            <Poof t={t} a={kid} x={640} y={1040} r={90} c="#fff6c4" /><Poof t={t} a={kid} x={1280} y={1040} r={90} c="#fff6c4" seed={5} />
          </Set>
        )}
      </Iris>
      <Air t={t} />
    </g>
  );
};

/* 16  Splat! So who is the most important? Nobody can tell. They are all the same colour now. */
const S16: React.FC<T> = ({t}) => {
  const hit = wd(16, 'Splat') - 0.07, wipe = wd(16, 'So') + 0.02, nob = wd(16, 'Nobody') - 0.2, all = wd(16, 'They') - 0.25, plip = wd(16, 'now') + 0.62, card = plip + 1.2;
  const calm = fly(t, [[L(16) - 0.4, 960, 580, 1.05], [hit, 960, 580, 1.08]], 0.2);
  if (t < hit) return <g><Paint /><Set id="terrace" v={calm} blur={0.8}><Tug t={hit} pull={1} swell={1} hold={1} feels={['shock', 'shock', 'shock']} still kids /></Set></g>;
  const burst = cl((t - hit) / 0.13), w1 = pr(t, wipe, wipe + 0.55, eio), w2 = pr(t, nob, nob + 0.75, eio), p = pr(t, all, all + 0.4, ei), q = pr(t, plip - 0.62, plip - 0.25, ei);
  const v = fly(t, [[hit, 960, 540, 1.02], [all, 960, 540, 1.08]], 0.5), look = t < nob ? sn(t, 1.1) : sn(t, 0.8), W = fly(t, [[all, 960, 600, 1.07], [plip, 960, 600, 1.03]]), shy = (d: number) => (t < nob ? d * look : -d * look);
  const tip: P = [mix(300, 1640, w1), 500 + Math.sin(w1 * 13) * 26], arc = -100 + w2 * 200, drop = pr(t, plip - 0.2, plip, ei), z = fly(t, [[plip - 0.6, 960, 560, 1.05], [card, 960, 560, 1.16]]);
  const trio = (
    <Set id="terrace" v={v} blur={1}>
      <Splat t={t} a={hit} x={300} y={300} r={130} seed={3} /><Splat t={t} a={hit} x={1660} y={250} r={150} seed={9} />
      <Squasher t={t} x={960} y={1010} s={1.16} red mood={t < wipe + 1 ? 'shock' : 'guilty'} lx={shy(1)} foot={0.3} shadow={false} />
      <Tractor t={t} x={330} y={818} s={1.55} red mood={t < wipe + 1 ? 'shock' : 'guilty'} lx={shy(1) * 0.9} shadow={false} smoke={0} />
      <Truck t={t} flip x={1660} y={822} s={1.5} red mood={t < wipe + 1 ? 'shock' : 'guilty'} lx={shy(-1) * 0.9} shadow={false} />
      <rect x={-96} y={800} width={2112} height={400} fill="#df3526" stroke={INK} strokeWidth={6} /><path d="M-96 800Q-20 850 60 800T220 800T380 800T540 800T700 800T860 800T1020 800T1180 800T1340 800T1500 800T1660 800T1820 800T1980 800V860H-96Z" fill="#ec4a35" />
    </Set>
  );
  return (
    <g>
      <Paint />
      {p < 1 && (burst < 1 ? (
        <g><Set id="terrace" v={calm} blur={0.8}><Tug t={hit} pull={1} swell={1.25} hold={1} feels={['shock', 'shock', 'shock']} still kids /></Set>
          <path d={blob(300 + 1500 * burst, 15, 4, 0.5)} transform="translate(960 560)" fill="#df3526" stroke="#8f1714" strokeWidth={8} /></g>
      ) : (
        <g>
          {trio}
          <mask id="wiped" maskUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}>
            <rect width={1920} height={1080} fill="#fff" />
            {w1 > 0 && <path d={'M300 500' + [...Array(40)].map((_, i) => { const e = ((i + 1) / 40) * w1; return `L${mix(300, 1640, e)} ${500 + Math.sin(e * 13) * 26}`; }).join('')} stroke="#000" strokeWidth={270} strokeLinecap="round" strokeLinejoin="round" fill="none" />}
            {w2 > 0 && <path d={`M960 1500L${960 + Math.sin((-100 * Math.PI) / 180) * 2400} ${1500 - Math.cos((-100 * Math.PI) / 180) * 2400}` + [...Array(30)].map((_, i) => { const g = ((-100 + ((i + 1) / 30) * (arc + 100)) * Math.PI) / 180; return `L${960 + Math.sin(g) * 2400} ${1500 - Math.cos(g) * 2400}`; }).join('') + 'Z'} fill="#000" />}
          </mask>
          <g mask="url(#wiped)"><RedScreen t={t} /></g>
          {/* one finger */}
          {w1 > 0 && w1 < 1 && <g transform={`translate(${tip[0] + 60} ${tip[1] + 60}) rotate(-24)`} strokeLinejoin="round" strokeLinecap="round"><path d="M10 40Q60 300 160 760" stroke={INK} strokeWidth={76} fill="none" /><path d="M10 40Q60 300 160 760" stroke="#e23a28" strokeWidth={58} fill="none" /><path d="M-46 60Q-60 0 -30 -10L-26 -120Q-18 -146 4 -144Q24 -142 26 -118L28 -10Q74 -14 82 30Q86 96 34 110Q-30 112 -46 60Z" fill="#fff" stroke={INK} strokeWidth={9} /></g>}
          {/* and a wiper */}
          {w2 > 0 && w2 < 1 && <g transform={`translate(960 1500) rotate(${arc})`}><path d="M0 0V-1700" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M0 -480V-1690" stroke="#8ea3b8" strokeWidth={16} strokeLinecap="round" /></g>}
        </g>
      ))}
      <Iris id="i16" x={960} y={560} p={p} c="#ff8a73">
        {q < 1 && (
          <Set id="terrace" v={W}>
            {[[180, 300, 90], [1740, 330, 100], [600, 200, 60], [1340, 210, 70], [960, 660, 80]].map(([x, y, r], i) => <Splat key={i} t={t} a={0} x={x} y={y} r={r} seed={i * 4} />)}
            <Squasher t={t} x={960} y={930} s={0.98} red {...moods(t, [[0, 'shock'], [all + 0.35, 'laugh']])} foot={0.3} up={Math.abs(sn(t, 0.62)) * 14} />
            <Only t={t} i={0} x={560} y={GY} k={GK} mood="laugh" /><Only t={t} i={5} x={1400} y={GY} k={GK} mood="laugh" />
            <Table x0={60} x1={1860} y={TY} y1={1052} /><Stains />
            <Tractor t={t} x={330} y={1072} s={0.98} red {...moods(t, [[0, 'shock'], [all + 0.45, 'laugh']])} lx={0.7} up={Math.abs(sn(t, 0.62, 0.2)) * 14} />
            <Truck t={t} flip x={1580} y={1076} s={0.94} red {...moods(t, [[0, 'shock'], [all + 0.55, 'laugh']])} lx={-0.7} up={Math.abs(sn(t, 0.62, 0.35)) * 12} />
            <Raincoats t={t} x={960} y={1086} k={0.4} mood="laugh" />
            {[[822, 1000, 12], [900, 960, 9], [1010, 985, 12], [1080, 1010, 9]].map(([x, y, r], i) => <path key={i} d={blob(r, 9, i)} transform={`translate(${x} ${y})`} fill={RED} />)}
            <Bird t={t} red x={1190} y={TY - 12} s={1.1} flip />
          </Set>
        )}
        <Iris id="i16b" x={960} y={620} p={q} c="#ffffff">
          <Set id="terrace" v={z} blur={1}>
            <Halo x={960} y={560} r={620} o={0.9} /><Rays x={960} y={600} n={16} c="#fff6cf" o={0.4} a={t * 8} />
            <ellipse cx={960} cy={884} rx={360} ry={46} fill="url(#mSteel)" stroke={INK} strokeWidth={8} /><ellipse cx={960} cy={872} rx={290} ry={28} fill="#ffffff" opacity={0.7} />
            <g transform={`translate(960 880) scale(${1 + 0.05 * bump(t, plip, plip + 0.3)} ${1 - 0.07 * bump(t, plip, plip + 0.3)})`}><Samosa x={0} y={0} w={470} /></g>
            {t < plip ? <path d="M0 -56Q44 10 0 40Q-44 10 0 -56Z" transform={`translate(960 ${mix(-60, 480, drop)})`} fill="url(#kRed)" stroke="#8f1714" strokeWidth={6} /> : <g transform={`translate(960 498) scale(${popIn(t, plip, 0.25)})`}><path d="M-62 8Q-66 -34 -10 -40Q56 -44 60 0Q62 34 40 36Q36 70 20 68Q8 66 6 38Q-20 42 -28 60Q-40 76 -50 56Q-54 36 -62 8Z" fill="url(#kRed)" stroke="#8f1714" strokeWidth={7} strokeLinejoin="round" /><path d="M-32 -12Q-22 -26 -2 -26" stroke="#ffd0c0" strokeWidth={9} strokeLinecap="round" fill="none" /></g>}
            {t > plip && t < card && <Sparks t={t} n={8} x={640} y={360} w={640} h={440} c="#ffffff" r={40} />}
          </Set>
        </Iris>
      </Iris>
      <Recap t={t} a={card} rows={[
        {q: 'Primary: takes from nature', pic: <g transform="translate(6 56)"><Tractor t={t} x={0} y={0} s={0.27} mood="happy" shadow={false} smoke={0} /></g>},
        {q: 'Secondary: makes new products', pic: <g transform="translate(0 64)"><Squasher t={t} x={0} y={0} s={0.225} mood="happy" shadow={false} /></g>},
        {q: 'Tertiary: gives services', pic: <g transform="translate(0 40)"><Truck t={t} x={0} y={0} s={0.23} mood="happy" shadow={false} /></g>},
        {q: 'Interdependence: a circle of help', pic: <CircleSign t={t} />},
      ]} />
    </g>
  );
};
/** three colours going round */
const CircleSign: React.FC<T> = ({t}) => (
  <g transform={`rotate(${t * 40})`}>
    {(['Primary', 'Secondary', 'Tertiary'] as const).map((q, i) => { const g = (d: number, r: number) => `${(Math.cos((d * Math.PI) / 180) * r).toFixed(1)} ${(Math.sin((d * Math.PI) / 180) * r).toFixed(1)}`; return <g key={q} transform={`rotate(${i * 120})`}><path d={`M${g(0, 44)}A44 44 0 0 1 ${g(78, 44)}`} stroke={INK} strokeWidth={25} fill="none" /><path d={`M${g(0, 44)}A44 44 0 0 1 ${g(78, 44)}`} stroke={SECTOR[q]} strokeWidth={16} fill="none" /><path d={`M${g(76, 22)}L${g(76, 66)}L${g(108, 44)}Z`} fill={SECTOR[q]} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" /></g>; })}
  </g>
);

export const SCENES: Scene[] = [
  {C: S0}, {C: S1, from: ['#ffd23a', 960, 560]}, {C: S2, from: ['#8fd694', 960, 600]}, {C: S3, from: ['#d8c4f5', 960, 540]}, {C: S4, from: ['#ffcf8a', 960, 640]}, {C: S5, from: ['#ff8a73', 700, 600]},
  {C: S6, from: ['#ff8a73', 960, 700]}, {C: S7, from: ['#ffcf8a', 960, 600]}, {C: S8, from: ['#ff8a73', 700, 540]}, {C: S9, k: 'dis'}, {C: S10, k: 'dis'}, {C: S11, from: ['#8fd694', 960, 560]},
  {C: S12, from: ['#ffd23a', 960, 560]}, {C: S13, from: ['#ffffff', 640, 560]}, {C: S14, k: 'cut'}, {C: S15, from: ['#ffd9c9', 960, 400]}, {C: S16, k: 'cut'},
];
