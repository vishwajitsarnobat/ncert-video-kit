// "How Many Socks Do Three Yaks Need?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Glow, L, LE, Rays, Spark, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {Balloon, Bird, Burst, COAT, Deck, FIST, Flying, Grown, Hat, Heap, INK, Iris, Kid, Machine, Paint, Ring, Rump, SOCK, SPLAT, Set, Skid, Snow, Snowman, Sock, Spider, Stitched, TOP, Txt, Yak, at, bump, footOf, hornOf, lin, popIn, ring, spot, trumpet, type Foot, type Who, type YakProps} from './cast';
import {Pop, Recap, Ribbon} from './text';

type T = {t: number};
const ALL = [true, true, true, true];
/* the row on the lake, left to right. Norbu and his deck stand at the left */
const ROW: Who[] = ['coal', 'gola', 'snow'], RX = [600, 955, 1310], RY = 975, RS = 0.95;
const NX = 215, NY = 952, NG = 390; // Norbu on the deck
const PN = 690, PY = 952, PG = 560, MX = 1200, MY = 955; // Norbu and the machine in the pavilion
const W = {in: '#fff1cf'}; // daylight washed over the wooden room

const Halo: React.FC<{t: number; x: number; y: number; r?: number; o?: number; rays?: number}> = ({t, x, y, r = 420, o = 1, rays = 0.2}) =>
  o <= 0 ? null : <g opacity={o}><Glow x={x} y={y} r={r} c="#fffbe0" o={0.9} />{rays > 0 && <Rays x={x} y={y} n={16} r={r * 3} c="#fff6cf" o={rays} a={t * 7} />}</g>;
/** the grown-ups and the snowman who always stand at the side of the lake */
const Side: React.FC<T & {hat?: boolean; oh?: number; lx?: number; ly?: number; hop?: number; mood?: any; man?: boolean}> = ({t, hat = true, oh = 0, lx = -0.8, ly = 0, hop = 0, mood = 'happy2', man = true}) => (
  <g>
    <Grown t={t} x={1592} y={884} gh={160} mood={mood} lx={-0.7} hop={hop} />
    {man && <Snowman t={t} x={1780} y={988} s={0.75} lx={lx} ly={ly} oh={oh} hat={hat} a={sn(t, 3.7) * 0.8} />}
  </g>
);

/* 0  Three yaks want to dance on ice. There is one small problem. Whoops! Wheee! Crash. How do you stop a yak? */
const S0: React.FC<T> = ({t}) => {
  const small = wd(0, 'small') - 0.15, cut = wd(0, 'Whoops') - 0.3, crash = wd(0, 'Crash'), how = wd(0, 'How') - 0.1, yak = wd(0, 'yak?');
  if (t < cut) {
    // a neat little dance, all together; then twelve hooves begin to creep apart
    const slip = pr(t, small, cut - 0.1, ei), beat = (i: number) => Math.max(0, Math.sin((t * 2.1 + i * 0.5) * Math.PI * 2)) * (1 - pr(t, small - 0.1, small + 0.1));
    const v = fly(t, [[0, 965, 740, 1.6], [0.9, 985, 730, 1.33], [small - 0.2, 985, 720, 1.38], [cut, 965, 745, 1.75]], 0.4);
    return (
      <g>
        <Paint />
        <Set id="lakeday" v={v}>
          <Side t={t} ly={-0.1} />
          <Bird t={t} x={1780} y={728} s={0.8} flip lx={0.8} />
          {ROW.map((w, i) => {
            const shake = slip * Math.sin(t * 60 + i) * 3;
            return <Yak key={w} t={t} who={w} x={RX[i] + shake} y={RY - 26 * Math.abs(sn(t, 0.952)) * (1 - pr(t, small - 0.1, small + 0.1))} s={RS} seed={i * 0.3} mood={t < small ? 'joy' : 'worry'} lx={0} ly={0.1} low={slip * 62} head={t < small ? sn(t, 0.952) * 8 : shake} scarf={0}
              feet={[{dx: -8 - slip * 74, up: beat(0) * 46}, {dx: -slip * 48, up: beat(1) * 40}, {dx: slip * 62, up: beat(1) * 46}, {dx: 6 + slip * 74, up: beat(0) * 40}]} tail={slip * -20} />;
          })}
          {t < small && <Sparks t={t} n={9} x={480} y={480} w={1060} h={330} r={20} c="#ffffff" />}
        </Set>
        <Snow t={t} />
      </g>
    );
  }
  // low on the ice: one yak for each sound
  const go = [[cut - 0.05, crash - 0.16], [cut + 0.42, crash - 0.08], [wd(0, 'Wheee') - 0.12, crash]], HXs = [1130, 1360, 1590];
  const v = knock(fly(t, [[cut, 760, 640, 1.18], [crash, 1240, 640, 1.2], [crash + 0.6, 1280, 640, 1.2], [how, 1280, 650, 1.25], [LE(0) + 0.6, 1270, 680, 1.3]], 0.5), t, crash, 34, 0.7);
  const x = (i: number) => mix(i ? -420 : -130, HXs[i] - 40, cl((t - go[i][0]) / (go[i][1] - go[i][0])));
  const sag = pr(t, yak, yak + 0.35);
  return (
    <g>
      <Paint />
      <Set id="bank" v={v}>
        <Snowman t={t} x={735} y={985} s={0.9} lx={t < crash ? kf(t, [[cut, -1], [crash, 1]], lin) : t < how + 0.5 ? 1 : 0} ly={t > how + 0.5 ? 0 : 0} oh={t < crash + 0.9 ? 1 : 0} hatUp={90 * bump(t, crash, crash + 0.6)} a={ring(t, crash, 3, 4) * 5} />
        {HXs.map((q, i) => t >= go[i][1] && <Rump key={i} t={t} who={ROW[[2, 1, 0][i]]} x={q} y={925 - 12 * bump(t, go[i][1], go[i][1] + 0.3)} s={0.98} a={[-9, 0, 10][i]} wag={1 - sag * 0.85} seed={i * 0.21} k={popIn(t, go[i][1], 0.25)} />)}
        {t < go[0][1] && <><Skid t={t} x={x(0)} y={985} /><Yak t={t} who="snow" x={x(0)} y={985} mood="oh" lx={0.2} feet={[{dx: -50}, {dx: -30}, {dx: 40}, {dx: 50}]} low={36} a={-6 + sn(t, 0.4) * 5} head={sn(t, 0.35) * 9} tail={-30} wind={-0.6} /></>}
        {t > go[1][0] && t < go[1][1] && <><Skid t={t} x={x(1)} y={985} /><Yak t={t} who="gola" flip x={x(1)} y={985} mood="oh" lx={0} feet={[{dx: -20}, {dx: -10}, {dx: 60, up: 24}, {dx: 50, up: 40}]} low={26} a={7 + sn(t, 0.3) * 4} head={sn(t, 0.3) * -9} tail={24} wind={0.8} /></>}
        {t > go[2][0] && t < go[2][1] && <><Skid t={t} x={x(2)} y={985} w={460} /><Yak t={t} who="coal" x={x(2)} y={985} mood="joy" feet={[{dx: 50, up: 0}, {dx: 60, up: 10}, {dx: 90, up: 70, a: -40}, {dx: 70, up: 100, a: -46}]} low={64} a={-24} head={-6} tail={-20} wind={-1} /></>}
        <Heap x={1360} y={1000} w={1000} h={210} />
        <Burst t={t} a={go[0][1]} x={1130} y={880} n={16} v={700} /><Burst t={t} a={go[1][1]} x={1360} y={870} n={16} v={700} seed={4} />
        <Burst t={t} a={crash} x={1400} y={870} n={52} v={1250} r={30} seed={9} />
        {t > how + 0.25 && <Bird t={t} x={kf(t, [[how + 0.25, 900], [how + 0.75, 1360]], eo)} y={kf(t, [[how + 0.25, 420], [how + 0.75, 685]], eo) + sag * 30} s={0.9} flap={1 - pr(t, how + 0.7, how + 0.85)} lx={t > how + 0.9 ? 0.2 : 0.8} />}
      </Set>
      <Pop t={t} a={crash - 0.12} b={how + 0.25} x={960} y={250} s={190} c="#ffd23a" r={-4}>CRASH!</Pop>
      <Snow t={t} />
    </g>
  );
};

/* 1  Socks! Warm, bumpy socks that do not slip. Norbu has a sock machine. But how many socks must it make? */
const S1: React.FC<T> = ({t}) => {
  const hi = wd(1, 'Socks!'), warm = wd(1, 'Warm') - 0.1, bump0 = wd(1, 'bumpy') - 0.02, down = wd(1, 'that') - 0.25, slip = wd(1, 'slip') - 0.05, room = wd(1, 'Norbu') - 0.35, mach = wd(1, 'machine') - 0.1, but = wd(1, 'But') - 0.15;
  const p = pr(t, room, room + 0.5, ei);
  const SX = 960, S = 3.5, y = kf(t, [[L(1) - 0.35, -420], [hi, 710], [down - 0.1, 690], [down + 0.2, 905], [room + 1, 905]], (q) => q), dy = t < down ? sn(t, 2.2) * 10 : 0;
  const tilt = kf(t, [[hi, 0], [bump0 - 0.1, 0], [bump0 + 0.15, -40], [down - 0.15, -40], [down + 0.12, 0]]), land = 0.24 * Math.exp(-Math.max(0, t - down - 0.2) * 7) * (t > down + 0.2 ? Math.cos((t - down - 0.2) * 26) : 0);
  const push = pr(t, down + 0.35, down + 0.6) * (1 - pr(t, slip, slip + 0.12)), fell = pr(t, slip, slip + 0.28, back);
  const bx = kf(t, [[down - 0.1, 250], [down + 0.35, 668]], eo), run = push * t * 30;
  const v = knock(fly(t, [[L(1) - 0.4, 960, 590, 1.2], [down, 960, 600, 1.16], [room, 900, 660, 1.35]], 0.4), t, down + 0.2, 13);
  // the pavilion
  const w = knock(fly(t, [[room, 930, 590, 1.24], [but - 0.1, 980, 600, 1.34], [but + 0.5, 1370, 742, 1.86], [LE(1) + 0.6, 1370, 742, 1.95]], 0.5), t, mach + 0.2, 8);
  const wake = t > mach;
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="lakeday" v={v} blur={0.75}>
          <Halo t={t} x={SX} y={Math.min(600, y - 60)} r={560} rays={0.5} o={1 - 0.7 * pr(t, down, down + 0.3)} />
          {/* warmth */}
          {t > warm && [-1, 0, 1].map((d) => <path key={d} d={`M${SX - 40 + d * 100} ${y - 345 + dy}q${24 + sn(t, 0.9, d * 0.2) * 12} -30 0 -58t0 -58`} fill="none" stroke="#ff8a4a" strokeWidth={17} strokeLinecap="round" opacity={0.85 * bump(t, warm + Math.abs(d) * 0.08, down + 0.1)} />)}
          <Burst t={t} a={down + 0.2} x={SX + 30} y={920} n={14} v={460} r={14} />
          {t > down && <ellipse cx={SX + 40} cy={918} rx={250} ry={22} fill="#1f5f7e" opacity={0.25} />}
          <g transform={`translate(${SX} ${y + dy}) rotate(${tilt}) scale(${S * (1 + land * 0.6)} ${S * (1 - land)})`}>
            <Sock c="gola" kind="show" />
            {[-14, 4, 22, 40].map((q, i) => { const k = bump(t, bump0 + 0.1 + i * 0.11, bump0 + 0.45 + i * 0.11); return <circle key={q} cx={q} cy={1} r={5.4 + k * 3.4} fill={k > 0.05 ? '#ffffff' : '#fff3c4'} stroke={INK} strokeWidth={2.6} />; })}
          </g>
          {t > hi && t < down && [0, 1, 2, 3].map((i) => <Spark key={i} x={SX + [-250, 300, -180, 260][i]} y={[430, 380, 700, 640][i]} r={46 * bump(t, hi + i * 0.14, hi + 0.75 + i * 0.14)} c="#ffffff" />)}
          {/* the bird pushes with all its might. The sock does not move; the bird does */}
          {t > down - 0.1 && (
            <g>
              {push > 0.2 && [0, 1, 2].map((i) => <path key={i} d={`M${bx - 110 - i * 26} ${880 - i * 34}q-20 -14 -34 4`} stroke="#7fc4e8" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t * 30 + i)} />)}
              <Bird t={t} x={mix(bx, 560, fell) + push * Math.sin(run) * 5} y={918 - fell * 84 - bump(t, slip, slip + 0.28) * 60} s={2.1} a={push * 20 + fell * 86} lx={fell > 0.5 ? 0 : 1} oh={push > 0.4 || fell > 0.3 ? 1 : 0} flap={push * 0.6} shut={t > slip + 0.5 ? 1 : 0} />
            </g>
          )}
        </Set>
      )}
      <Iris id="i1" x={960} y={640} p={p} c="#ffd98a">
        <Set id="pavilion" v={w} wash={W.in}>
          <Halo t={t} x={MX} y={690} r={430} o={0.55} rays={0} />
          <Machine t={t} x={MX} y={MY} look={!wake ? 'sleep' : t > but + 0.3 ? 'ask' : 'happy'} lx={t > but + 0.3 ? 0 : -0.8} ly={t > but + 0.4 ? 1 : 0} hop={34 * bump(t, mach, mach + 0.28)} sq={0.12 * ring(t, mach + 0.28, 3, 6)} work={wake && t < but ? 0.3 : 0} />
          <Kid t={t} id="proud" x={PN} y={PY} gh={PG} mood="happy" was="happy2" since={mach} lx={0.6} lean={1.6 * bump(t, room + 0.5, room + 1.1)} dip={0.03 * bump(t, mach, mach + 0.3)} />
        </Set>
      </Iris>
      {p <= 0 && <Snow t={t} />}
    </g>
  );
};

/** three yaks look in through the window of the pavilion */
const Peek: React.FC<T & {a: number[]; mood?: YakProps['mood']; horns?: boolean; lx?: number; ly?: number}> = ({t, a, mood = 'happy', horns, lx = 0.8, ly = 0}) => (
  <g data-peek="">
    <clipPath id="pane"><rect x={317} y={301} width={245} height={403} /></clipPath>
    <g clipPath="url(#pane)">
      {[2, 1, 0].map((i) => { const w = ROW[i], k = popIn(t, a[i], 0.32); return <Yak key={w} t={t} who={w} x={[318, 392, 466][i]} y={mix(1000, [742, 716, 742][i], k)} s={0.4} sh={0} mood={mood} lx={lx} ly={ly} seed={i * 0.4} horns={horns ? [true, true] : []} head={sn(t, 1.7, i * 0.3) * 4} />; })}
    </g>
    <path d="M317 301H562V704H317Z" fill="none" stroke="#6f4526" strokeWidth={5} />
  </g>
);

/* 2  Three yaks, says Norbu. So, three socks! Oh no. Round and round and round they go. Splat. */
const pile = (i: number): P => [960 + [0, 26, -18][i], 985 - i * 158]; // who lies where: snow, coal, gola on top
const PILE: Who[] = ['snow', 'coal', 'gola'];
const S2: React.FC<T> = ({t}) => {
  const three = wd(2, 'Three') - 0.05, says = wd(2, 'says'), so = wd(2, 'So') - 0.15, num = wd(2, 'three', 2), oh = wd(2, 'Oh') - 0.12, cut = wd(2, 'Round') - 0.2, splat = wd(2, 'Splat');
  if (t < cut) {
    const v = knock(fly(t, [[L(2) - 0.33, 1370, 742, 1.95], [three + 0.3, 690, 570, 1.38], [says, 730, 580, 1.42], [so, 900, 590, 1.24], [oh, 900, 590, 1.24], [oh + 0.2, 865, 600, 1.58], [cut, 865, 600, 1.62]], 0.5), t, num, 9);
    const id = t < so ? 'proud' : t < oh ? 'lever' : 'hide', fist = t >= so && t < oh ? at('lever', PN, PY, PG, FIST, -3 + 7 * pr(t, so, num, back)) : at('lever', PN, PY, PG, FIST, 4);
    const [tx, ty] = trumpet(MX, MY, 1);
    return (
      <g>
        <Paint />
        <Set id="pavilion" v={v} wash={W.in}>
          <Peek t={t} a={[three, three + 0.16, three + 0.32]} mood={t > oh ? 'oh' : t > num ? 'grin' : 'happy'} lx={t > num ? 0.9 : 0.8} ly={t > num ? -0.4 : 0.1} />
          <Machine t={t} x={MX} y={MY} n={t > num - 0.05 ? '3' : ''} na={num - 0.05} fist={fist} look={t > oh ? 'oh' : t > num ? 'burp' : t < three + 0.1 ? 'ask' : 'idle'} lx={-0.8 * pr(t, three, three + 0.2)} ly={1 - pr(t, three, three + 0.2)} work={bump(t, so, oh)} burp={[0, 1, 2].reduce((q, i) => Math.max(q, bump(t, num + i * 0.17 - 0.06, num + i * 0.17 + 0.12)), 0)} hop={[0, 1, 2].reduce((q, i) => q + 20 * bump(t, num + i * 0.17, num + i * 0.17 + 0.16), 0)} />
          <Kid t={t} id={id} x={PN} y={PY} gh={PG} mood={t < so ? 'happy' : t < oh ? 'happy' : 'worry'} lx={t < so ? -0.2 : 0.8} lean={t < so ? 2 * bump(t, says, says + 0.7) : t < oh ? -3 + 7 * pr(t, so, num, back) : Math.sin(t * 50) * 0.5} dip={t >= oh ? 0.05 * pr(t, oh, oh + 0.2) : 0} />
          {ROW.map((w, i) => <Flying key={w} t={t} a={num + i * 0.17} b={num + 0.62 + i * 0.17} from={[tx, ty]} to={[[376, 446, 514][i], 560]} c={w} h={250} s={0.8} />)}
        </Set>
      </g>
    );
  }
  // tops: each one spins on its only sock. Then they meet
  const T0 = t - cut, th = 5 * T0 + 2.2 * T0 * T0, meet = splat - 0.42, land = [splat - 0.1, splat, splat + 0.12];
  const v = knock(knock(fly(t, [[cut, 960, 640, 1.12], [meet, 960, 620, 1.2], [splat, 960, 590, 1.12], [LE(2) + 0.6, 960, 570, 1.12]], 0.4), t, splat - 0.1, 14), t, splat + 0.12, 22, 0.5);
  const order = [0, 1, 2].map((i) => { const ph = i * 2.094 + T0 * 1.15 + 0.6, R = 470 * (1 - pr(t, cut + 1.3, meet, ei)); return {i, x: 960 + Math.cos(ph) * R, y: 950 + Math.sin(ph) * R * 0.13}; }).sort((a, b) => a.y - b.y);
  return (
    <g>
      <Paint />
      <Set id="bank" v={v}>
        <Snowman t={t} x={1660} y={960} s={0.9} lx={-Math.cos(t * 6)} ly={Math.sin(t * 6) * 0.6} oh={t > meet ? 1 : 0} hatUp={60 * bump(t, splat, splat + 0.45)} />
        {order.map(({i, x, y}) => {
          const w = PILE[i], up = t > meet, [px, py] = pile(i), q = cl((t - meet) / (land[i] - meet)), hit = Math.max(0, t - land[i]), sq = t > land[i] ? 0.34 * Math.exp(-hit * 7) * Math.cos(hit * 22) : 0;
          const socks = [false, false, true, false];
          if (!up) {
            const c = Math.cos(th + i), sx = (c < 0 ? -1 : 1) * Math.max(0.42, Math.abs(c));
            return (
              <g key={w}>
                <Yak t={t} who={w} x={x} y={y} s={0.86} sx={Math.abs(sx)} flip={sx < 0} feet={TOP} socks={socks} mood={T0 < 0.7 ? 'oh' : 'dizzy'} a={sn(t, 0.7, i * 0.3) * 6} wind={sx * 1.2} tail={-40} head={sn(t, 0.5, i * 0.2) * 5} seed={i} />
                <g fill="none" stroke="#ffffff" strokeLinecap="round">{[0, 1, 2].map((k) => { const g = t * 11 + k * 2.1 + i; return <path key={k} d={`M${x + Math.cos(g) * 190} ${y - 90 - k * 95 + Math.sin(g) * 30}A190 34 0 0 1 ${x + Math.cos(g + 1.5) * 190} ${y - 90 - k * 95 + Math.sin(g + 1.5) * 30}`} strokeWidth={10 - k * 2} opacity={0.8} />; })}</g>
              </g>
            );
          }
          return null;
        })}
        {t > meet && PILE.map((w, i) => {
          const [px, py] = pile(i), q = cl((t - meet) / (land[i] - meet)), hit = Math.max(0, t - land[i]), sq = t > land[i] ? 0.34 * Math.exp(-hit * 7) * Math.cos(hit * 22) : -0.1;
          return <Yak key={w} t={t} who={w} x={mix(960 + (i - 1) * 90, px, q)} y={mix(950, py, q) - Math.sin(Math.PI * q) * (170 + i * 130)} s={0.9} a={(1 - q) * [-300, 280, -340][i]} sq={sq} low={q >= 1 ? 74 : 0} feet={SPLAT} socks={[false, false, true, false]} mood={q >= 1 ? 'dizzy' : 'oh'} head={q >= 1 ? [6, -8, 5][i] : 0} sh={i ? 0 : 1} seed={i} hy={i === 2 && q >= 1 ? 26 : 0} />;
        })}
        <Burst t={t} a={splat} x={960} y={985} n={30} v={820} r={24} />
      </Set>
      <Pop t={t} a={splat + 0.02} b={L(3) + 0.35} x={480} y={330} s={150} c="#ff8a4a" r={-8}>SPLAT!</Pop>
      <Snow t={t} />
    </g>
  );
};

/* 3  And Gola the yak has put his sock on his horn. Not there, Gola! */
const S3: React.FC<T> = ({t}) => {
  const up = wd(3, 'Gola') - 0.12, flick = wd(3, 'put') - 0.05, horn = wd(3, 'horn') - 0.05, not = wd(3, 'Not') + 0.1, there = wd(3, 'there') - 0.05, G = wd(3, 'Gola', 2) - 0.05;
  const v = knock(fly(t, [[L(3) - 0.4, 960, 570, 1.12], [up, 960, 560, 1.14], [flick, 970, 470, 1.32], [horn, 1010, 430, 1.62], [not, 1010, 430, 1.66], [there, 970, 520, 1.24], [LE(3) + 0.6, 970, 520, 1.28]], 0.4), t, horn, 8);
  const rise = pr(t, up, up + 0.4, back), [gx, gy0] = pile(2), gy = gy0 + 0, bx = gx, on = t >= horn;
  const show = pr(t, up + 0.45, up + 0.75) * (1 - pr(t, flick + 0.1, flick + 0.3)), kick = bump(t, flick - 0.1, flick + 0.25), droop = -58 * pr(t, G, G + 0.22, back);
  const s = 0.9, footUp = 30 * show + 70 * kick;
  const from: P = [gx + (44 + 24) * s, gy - (footUp + 6) * s], to: P = [gx + (112 + 93) * s, gy - 464 * s];
  const look = t > there - 0.2;
  return (
    <g>
      <Paint />
      <Set id="bank" v={v}>
        <Snowman t={t} x={1660} y={960} s={0.9} lx={-0.9} ly={-0.8} oh={on && t < there ? 1 : 0} />
        {on && <Halo t={t} x={to[0]} y={to[1] + 60} r={250} o={1 - pr(t, G, G + 0.2)} rays={0.3} />}
        {[0, 1].map((i) => <Yak key={i} t={t} who={PILE[i]} x={pile(i)[0]} y={pile(i)[1]} s={0.9} low={74} feet={SPLAT} socks={[false, false, true, false]} mood={look ? 'flat' : 'dizzy'} lx={look ? (t > G + 0.15 ? 0 : -0.2) : 0} ly={look ? (t > G + 0.15 ? 0 : -1) : 0} head={[6, -8][i] * (look ? 0.3 : 1) + sn(t, 2.2, i * 0.4) * 2} sh={i ? 0 : 1} seed={i} sq={0.05 * ring(t, up + 0.35, 3, 5) + 0.05 * ring(t, horn, 3, 5)} />)}
        <Yak t={t} who="gola" x={bx} y={gy} s={s} sh={0} low={74 * (1 - rise)} hy={26 * (1 - rise)} feet={rise < 0.6 ? SPLAT : [{dx: -14}, {dx: -10}, {dx: 14 + 10 * show, up: footUp, a: -20 * show - 40 * kick}, {dx: 10}]} socks={[false, false, t < flick + 0.05, false]} horns={[false, on]} droop={droop}
          mood={t < up ? 'dizzy' : t > G ? 'worry' : t > horn ? 'smug' : t > flick ? 'happy' : 'smug'} lx={t > G ? 0.9 : t > flick && t < horn ? 0.6 : 0} ly={t > G ? -1 : t > flick && t < horn ? mix(0.6, -1, pr(t, flick, horn - 0.2)) : 0.1} head={on ? -6 * (1 - pr(t, G, G + 0.2)) + 5 * ring(t, horn, 3, 5) : 5 * (1 - rise)} sq={-0.09 * bump(t, up, up + 0.35) + 0.05 * ring(t, up + 0.35, 3, 5)} tail={on ? sn(t, 0.5) * 14 : 0} />
        <Flying t={t} a={flick + 0.05} b={horn} from={from} to={to} c="gola" h={95} s={0.86} turns={2} />
        {on && t < G && [0, 1, 2].map((i) => <Spark key={i} x={to[0] + [-80, 78, 30][i]} y={to[1] + [30, 60, -50][i]} r={40 * bump(t, horn + i * 0.13, horn + 0.6 + i * 0.13)} c="#ffffff" />)}
      </Set>
      <Pop t={t} a={wd(2, 'Splat') + 0.02} b={L(3) + 0.35} x={480} y={330} s={150} c="#ff8a4a" r={-8}>SPLAT!</Pop>
      <Ribbon t={t} a={up + 0.25} b={horn - 0.45} x={400} y={300} s={112} c="#2f74d8" r={-4}>Gola</Ribbon>
      <Snow t={t} />
    </g>
  );
};

/** what happens when the yak with no socks comes back: everybody flies, and time can stop in the middle (q = seconds since the crash) */
const Tumble: React.FC<T & {q: number}> = ({t, q}) => {
  const [gx, sx] = [RX[1], RX[2]], fall = (v: number, k = 560) => Math.max(0, v * q - k * q * q);
  return (
    <g>
      <Snowman t={t} x={1780} y={988} s={0.75} lx={-0.6} ly={-1} oh={1} hat={false} a={5 * Math.exp(-q * 3)} />
      <Hat x={1780 + 10 * q} y={790 - fall(800, 420)} s={0.8} a={q * 130} />
      <Yak t={t} who="snow" x={sx + 40 * q} y={RY - fall(1120)} s={RS} a={q * 128} mood="oh" sh={Math.max(0.2, 1 - q)} feet={[{dx: -40, up: 10}, {dx: -20, up: 30}, {dx: 30, up: 20}, {dx: 40, up: 40}]} />
      <Yak t={t} who="gola" x={gx - 60 * q} y={RY - fall(1240)} s={RS} a={-q * 150} mood="oh" sh={Math.max(0.2, 1 - q)} feet={[{dx: -40, up: 30}, {dx: -20, up: 10}, {dx: 30, up: 30}, {dx: 40, up: 10}]} />
      <Yak t={t} who="coal" x={Math.min(gx + 60, gx - 200 + 900 * q) + 34 * q} y={RY} s={RS} a={-20 + 14 * cl(q)} low={66} mood="joy" feet={[{dx: 50}, {dx: 60, up: 10}, {dx: 86, up: 70, a: -40}, {dx: 66, up: 96, a: -46}]} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => { const c = i < 4 ? 'snow' : 'gola', x0 = i < 4 ? sx : gx, k = [-0.6, 0.35, 0.72, -0.15, -1.1, -0.8, -0.42][i]; return <Sock key={i} kind="fly" c={c} x={x0 + k * 330 * q} y={RY - 40 - fall(1130 + [170, 60, -160, 330, -240, 160, 390][i] * 0.9)} s={0.84} a={(i % 2 ? 1 : -1) * q * (150 + i * 46)} />; })}
    </g>
  );
};

/* 4  Each yak has four feet. So Norbu adds. Three and four is seven. Seven socks! Four for you. Three for you. None for you. Wheee! Crash. */
const CRASH = () => wd(4, 'Crash') - 0.02;
const S4: React.FC<T> = ({t}) => {
  const four0 = wd(4, 'four') - 0.12, room = wd(4, 'So') - 0.25, w3 = wd(4, 'Three'), and = wd(4, 'and'), w4 = wd(4, 'four', 2), is = wd(4, 'is'), w7 = wd(4, 'seven'), num = wd(4, 'Seven', 2), pull = num - 0.3, lake = wd(4, 'Four', 3) - 0.3;
  const give4 = wd(4, 'Four', 3), give3 = wd(4, 'Three', 2), none = wd(4, 'None') - 0.05, you = wd(4, 'you', 3) + 0.05, stare = you + 0.28, off = stare + 0.35, whee = wd(4, 'Wheee') + 0.02, crash = CRASH();
  if (t < room) {
    const v = fly(t, [[L(4) - 0.4, 970, 740, 1.3], [four0, 970, 860, 1.7], [room, 970, 865, 1.75]], 0.4);
    const tap = (i: number) => bump(t, four0 + i * 0.19 - 0.05, four0 + i * 0.19 + 0.2);
    return (
      <g>
        <Paint />
        <Set id="lakeday" v={v}>
          <Side t={t} />
          {ROW.map((w, i) => <Yak key={w} t={t} who={w} x={RX[i]} y={RY} s={RS} seed={i * 0.3} mood={t > four0 ? 'happy' : 'calm'} lx={0} ly={t > four0 ? 1 : 0} head={t > four0 ? 7 : 0} hy={t > four0 ? 10 : 0} feet={[0, 1, 2, 3].map((k) => ({up: 52 * tap(k), a: -14 * tap(k)}))} />)}
          {[0, 1, 2, 3].map((k) => ROW.map((w, i) => { const [x, y] = footOf(RX[i], RY, RS, k), q = pr(t, four0 + k * 0.19 + 0.15, four0 + k * 0.19 + 0.5, eo); return q > 0 && q < 1 ? <ellipse key={w + k} cx={x} cy={y + 4} rx={30 + q * 40} ry={8 + q * 10} fill="none" stroke="#ffffff" strokeWidth={6} opacity={1 - q} /> : null; }))}
        </Set>
        <Snow t={t} />
      </g>
    );
  }
  if (t < lake) {
    const v = knock(fly(t, [[room, 960, 520, 1.16], [w7, 1000, 510, 1.2], [num, 1040, 560, 1.26], [lake, 1060, 560, 1.3]], 0.5), t, num + 0.1, 12, 0.6), lev = t > pull;
    const lean = lev ? -3 + 8 * pr(t, pull, num, back) : 0, [tx, ty] = trumpet(MX, MY, 1), S0x = 1075, out = pr(t, num - 0.1, num + 0.25, ei);
    const bits: [string, number, number][] = [['3', w3, -225], ['+', and, -110], ['4', w4, 5], ['=', is, 118], ['7', w7, 228]];
    return (
      <g>
        <Paint />
        <Set id="pavilion" v={v} wash={W.in}>
          <Peek t={t} a={[0, 0, 0]} lx={0.9} ly={-0.3} mood={t > num ? 'grin' : 'happy'} />
          <Machine t={t} x={MX} y={MY} n={t > num ? '7' : ''} na={num} fist={at('lever', PN, PY, PG, FIST, lev ? lean : 0)} look={t > num + 0.1 ? 'burp' : 'ask'} lx={t > num ? 0.6 : -0.5} ly={t > num ? -0.4 : -1} work={bump(t, pull + 0.1, lake + 0.3)} hop={[0, 1, 2, 3, 4, 5, 6].reduce((q, i) => q + 16 * bump(t, num + 0.18 + i * 0.075, num + 0.3 + i * 0.075), 0)} burp={cl((t - num - 0.1) * 6)} />
          {/* Norbu's slate: it hangs from the beam */}
          <g transform={`rotate(${sn(t, 4) * 0.7} ${S0x} 90)`}>
            <path d={`M${S0x - 240} 180V84M${S0x + 240} 180V84`} stroke={INK} strokeWidth={9} /><path d={`M${S0x - 240} 180V84M${S0x + 240} 180V84`} stroke="#e6c48d" strokeWidth={4} />
            <rect x={S0x - 310} y={158} width={620} height={236} rx={20} fill="#2b1a10" opacity={0.25} transform="translate(0 10)" /><rect x={S0x - 310} y={158} width={620} height={236} rx={20} fill="url(#wood)" stroke={INK} strokeWidth={6} /><rect x={S0x - 288} y={180} width={576} height={192} rx={8} fill="url(#slate)" stroke={INK} strokeWidth={4} />
            {bits.map(([q, a, x]) => t > a - 0.05 && <g key={q} transform={`translate(${S0x + x} 0)`} data-slate={q}><g transform={`translate(0 255) scale(${popIn(t, a - 0.05, 0.25)})`}><Txt x={0} y={39} s={112} c="#fffdf0">{q}</Txt></g></g>)}
            {/* three WHAT and four WHAT? yaks and feet */}
            {t > w3 && <g opacity={pr(t, w3, w3 + 0.25)} transform={`translate(${S0x - 225} 336) scale(.3)`} fill="none" stroke="#fffdf0" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round"><circle r={58} /><path d="M-40 -44Q-96 -50 -84 -108M40 -44Q96 -50 84 -108" /><circle cx={-20} cy={-8} r={5} /><circle cx={20} cy={-8} r={5} /><path d="M-16 26Q0 38 16 26" /></g>}
            {t > w4 && <g opacity={pr(t, w4, w4 + 0.25)} transform={`translate(${S0x + 5} 338) scale(.62)`} stroke="#fffdf0" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">{[-84, -28, 28, 84].map((q) => <g key={q}><path d={`M${q - 13} -40V-6M${q + 13} -40V-6`} fill="none" /><path d={`M${q - 14} -4L${q - 21} 24H${q - 4}L${q} 8L${q + 4} 24H${q + 21}L${q + 14} -4Z`} fill="#fffdf0" /></g>)}</g>}
          </g>
          <Kid t={t} id={lev ? 'lever' : 'count'} x={PN} y={PY} gh={PG} mood={t > w7 ? 'happy' : 'happy2'} lx={lev ? 0.8 : 0.5} ly={lev ? 0 : t > w3 ? -0.8 : 0.4} lean={lev ? lean : [w3, and, w4, w7].reduce((q, a) => q + 1.6 * bump(t, a, a + 0.25), 0)} />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => <Flying key={i} t={t} a={num + 0.16 + i * 0.075} b={num + 1.1 + i * 0.075} from={[tx, ty]} to={[1980 + i * 10, 250 + (i % 3) * 90]} c={i < 4 ? 'snow' : 'gola'} h={230 + (i % 4) * 30} s={0.85} />)}
        </Set>
      </g>
    );
  }
  // on the lake: the camera goes from yak to yak, as the narrator does
  const cx = kf(t, [[lake, 1280], [give4 + 0.65, 1280], [give3, 985], [give3 + 0.7, 985], [none + 0.3, 660], [stare, 625], [off, 625], [whee, 640], [crash, 1090]]), cz = kf(t, [[lake, 1.42], [give3, 1.42], [none + 0.2, 1.6], [stare, 2.1], [off, 2.1], [whee, 1.25], [crash, 1.14]]), cy = kf(t, [[lake, 760], [none + 0.3, 800], [stare, 740], [off, 740], [whee, 690], [crash, 640]]);
  const v = knock(fly(t, [[t, cx, cy, cz]], 0.4), t, crash, 38, 0.8);
  const x0 = RX[0], away = t < whee ? x0 - 40 * pr(t, stare + 0.1, off, ei) - 1000 * ei(cl((t - off + 0.1) / (whee - off + 0.1))) : mix(-420, RX[1] - 200, cl((t - whee) / (crash - whee)));
  const got = (a: number, i: number) => t >= a + 0.02 + i * 0.09, jolt = (a: number, n: number) => [...Array(n)].reduce((q: number, _, i) => q + 0.05 * bump(t, a + i * 0.09, a + i * 0.09 + 0.14), 0);
  return (
    <g>
      <Paint />
      <Set id="lakeday" v={v}>
        {t < crash ? (
          <g>
            <Side t={t} lx={t > off ? -1 : -0.7} mood={t > off ? 'worry' : 'happy2'} />
            <Yak t={t} who="snow" x={RX[2]} y={RY} s={RS} socks={[0, 1, 2, 3].map((i) => got(give4, i))} mood={t > whee ? 'oh' : t > give4 + 0.4 ? 'joy' : 'happy'} lx={-0.6} sq={jolt(give4, 4)} head={t > give4 + 0.4 && t < whee ? sn(t, 0.6) * 5 : 0} />
            <Yak t={t} who="gola" x={RX[1]} y={RY} s={RS} socks={[0, 1, 2].map((i) => got(give3, i)).concat(false)} mood={t > whee ? 'oh' : t > give3 + 0.35 ? 'grin' : 'happy'} lx={t > off ? -0.9 : 0.1} ly={0.1} sq={jolt(give3, 3)} seed={0.4} feet={[{}, {}, {}, {up: 30 * bump(t, give3 + 0.4, give3 + 0.9)}]} />
            {t > whee && <Skid t={t} x={away} y={RY} w={520} />}
            <Yak t={t} who="coal" x={away} y={RY} s={RS} seed={0.7}
              {...(t < whee ? {mood: (t < none ? 'happy' : t < stare ? 'worry' : 'flat') as any, lx: t < none ? 0.9 : t < stare ? -0.2 : 0, ly: t < none ? -0.3 : t < stare ? 1 : 0, head: t > none && t < stare ? 13 : 0, hy: t > none && t < stare ? 16 : 0, shut: t > stare + 0.12 && t < stare + 0.24 ? 1 : 0, feet: t > none && t < stare ? [{}, {}, {up: 26 * bump(t, you - 0.2, stare)}, {}] : []}
                : {mood: 'joy' as any, a: -20, low: 66, feet: [{dx: 50}, {dx: 60, up: 10}, {dx: 86, up: 70, a: -40}, {dx: 66, up: 96, a: -46}] as Foot[], wind: -1})} />
            {[0, 1, 2, 3].map((i) => <Flying key={'a' + i} t={t} a={give4 - 0.42 + i * 0.09} b={give4 + 0.02 + i * 0.09} from={[1800, 420]} to={footOf(RX[2], RY, RS, i)} c="snow" h={170} s={0.87} />)}
            {[0, 1, 2].map((i) => <Flying key={'b' + i} t={t} a={give3 - 0.5 + i * 0.09} b={give3 + 0.02 + i * 0.09} from={[1800, 420]} to={footOf(RX[1], RY, RS, i)} c="gola" h={260} s={0.87} />)}
          </g>
        ) : <><Grown t={t} x={1592} y={884} gh={160} mood="shock" lx={-0.7} hop={ring(t, crash, 3, 3) * 2} /><Tumble t={t} q={t - crash} /></>}
        <Burst t={t} a={crash} x={1000} y={960} n={48} v={1200} r={26} seed={3} />
      </Set>
      <Pop t={t} a={crash - 0.1} b={crash + 0.8} x={330} y={800} s={130} c="#ffd23a" r={-7}>CRASH!</Pop>
      <Snow t={t} />
    </g>
  );
};

/** Norbu on his deck, the three yaks in their row, rings, lights and numbers: lines 5, 6, 9 and 10 all happen here */
type RowP = T & {rings?: number[]; ringEnd?: number; beat?: number[]; yak: (i: number) => Partial<YakProps>; kid: Omit<React.ComponentProps<typeof Kid>, 't' | 'x' | 'y' | 'gh'>; side?: React.ComponentProps<typeof Side> extends infer Q ? Partial<Q> : never; over?: React.ReactNode; behind?: React.ReactNode};
const Row: React.FC<RowP> = ({t, rings = [], ringEnd, beat = [0, 0, 0], yak, kid, side, over, behind}) => (
  <g>
    <Side t={t} {...(side as any)} />
    {behind}
    {ROW.map((w, i) => (
      <g key={w}>
        {rings[i] !== undefined && <Ring t={t} a={rings[i]} b={ringEnd} x={RX[i]} y={RY + 12} beat={beat[i]} />}
        <Yak t={t} who={w} x={RX[i]} y={RY - 16 * beat[i]} s={RS} cloth seed={i * 0.37} sq={-0.04 * beat[i]} {...yak(i)} />
        {rings[i] !== undefined && <Ring t={t} a={rings[i]} b={ringEnd} x={RX[i]} y={RY + 12} front beat={beat[i]} />}
      </g>
    ))}
    <Deck />
    <Kid t={t} x={NX} y={NY} gh={NG} {...kid} />
    {over}
  </g>
);

/* 5  Stop, and look. One yak is one group of four feet. How many groups? Three. And they are equal. Four, four, four. */
const S5: React.FC<T> = ({t}) => {
  const stop = wd(5, 'Stop') + 0.02, look = wd(5, 'look') - 0.12, neat = wd(5, 'One') - 0.42, one = wd(5, 'one', 2) - 0.02, four = wd(5, 'four') - 0.02, how = wd(5, 'How') - 0.2, grp = wd(5, 'groups') - 0.25, three = wd(5, 'Three') - 0.04, eq = wd(5, 'equal') - 0.05;
  const n = [wd(5, 'Four', 2), wd(5, 'four', 3), wd(5, 'four', 4)], p = pr(t, neat - 0.1, neat + 0.4, ei);
  const q = Math.min(t, stop) - CRASH(), froz = t >= stop, z = knock(fly(t, [[L(5) - 0.4, 1000, 610, 1.08], [stop, 990, 590, 1.06], [neat + 0.4, 960, 580, 1.1]], froz ? 0 : 0.4), t, stop, 10, 0.25);
  const v = fly(t, [[neat, 780, 760, 1.2], [one, 660, 800, 1.6], [four + 0.7, 650, 810, 1.66], [how + 0.75, 965, 635, 1.07], [n[2], 965, 645, 1.08], [LE(5) + 0.6, 960, 600, 1.05]], 0.5);
  const beat = [0, 1, 2].map((i) => Math.max(bump(t, three + i * 0.17, three + 0.3 + i * 0.17), bump(t, eq, eq + 0.5), bump(t, n[i] - 0.05, n[i] + 0.3)));
  const rings = [one, grp, grp + 0.2];
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="lakeday" v={z}>
          <Grown t={froz ? stop : t} x={1592} y={884} gh={160} mood="shock" lx={-0.7} />
          <Tumble t={froz ? stop : t} q={q} />
          <Deck />
          <Kid t={t} id={t < look ? 'hide' : 'stare'} x={NX} y={NY} gh={NG} mood={t < look ? 'worry' : 'shock'} was="worry" since={look} lx={0.8} ly={-0.3} dip={t < look ? 0.03 : 0} />
          {froz && <rect x={-100} y={-60} width={2120} height={1200} fill="#ffffff" opacity={0.5 * Math.exp(-(t - stop) * 9) + 0.12} />}
        </Set>
      )}
      <Iris id="i5" x={960} y={560} p={p} c="#ffffff">
        <Set id="lakeday" v={v}>
          <Row t={t} rings={rings} beat={beat} side={{ly: 0.3}}
            yak={(i) => {
              const lit = i ? rings[i] + 0.05 : four, up = [0, 1, 2, 3].map((k) => ({up: 34 * bump(t, lit + k * (i ? 0.05 : 0.13), lit + 0.2 + k * (i ? 0.05 : 0.13)) + 26 * bump(t, eq + k * 0.02, eq + 0.4)}));
              const down = i === 0 && t > one && t < how, mine = t > n[i] - 0.1 && t < n[i] + 0.55;
              return {feet: up, lights: [0, 1, 2, 3].map((k) => popIn(t, lit + k * (i ? 0.05 : 0.13), 0.25) * (1 + 0.18 * beat[i])), mood: down ? 'oh' : t > n[0] ? 'joy' : 'happy', lx: down ? -0.4 : i === 0 && t < how ? 0 : t < neat + 1 ? 0 : -0.5, ly: down ? 1 : 0.1, head: down ? 9 : mine ? -5 : 0, hy: down ? 12 : 0, num: '4', numK: popIn(t, n[i] - 0.04, 0.3)};
            }}
            kid={{id: 'closer', mood: t > three ? 'happy' : 'happy2', was: 'happy2', since: three, lx: 0.9, ly: 0.2, lean: 2 * bump(t, one, one + 0.8) + 1.4 * bump(t, three, three + 0.5)}} />
        </Set>
      </Iris>
      <Snow t={froz && p < 0.5 ? stop : t} />
    </g>
  );
};

/** the long cloth over the lake. Everything on it is sewn */
const BX = 965;
const Banner: React.FC<T & {a: number; b: number[]; c: number; d: number[]}> = ({t, a, b, c, d}) => {
  const k = pr(t, a, a + 0.55, back), H = 288 * k, s = 118, w = sn(t, 3.1) * 5, X = [-372, -260, -148, -36, 76, 192, 330], X2 = [-236, -120, -4, 112, 252];
  if (t < a) return null;
  const top = ['4', '+', '4', '+', '4', '=', '12'], bot = ['3', '×', '4', '=', '12'];
  const cloth = `M-490 6Q0 ${34 + w} 490 6L${484 + w} ${H}Q${240} ${H + 22 - w} 0 ${H + 12}Q${-240} ${H + 2 + w} ${-484 + w} ${H}Z`;
  return (
    <g transform={`translate(${BX} 62) rotate(${sn(t, 5.3) * 0.4})`} strokeLinejoin="round">
      <path d="M-1100 -60Q0 70 1100 -60" fill="none" stroke={INK} strokeWidth={11} /><path d="M-1100 -60Q0 70 1100 -60" fill="none" stroke="#e6c48d" strokeWidth={5} strokeDasharray="13 4" />
      <path d={cloth} transform="translate(8 14)" fill="#2b4a6e" opacity={0.18} />
      <path d={cloth} fill="url(#cloth)" stroke={INK} strokeWidth={6} />
      <clipPath id="ban"><path d={cloth} /></clipPath>
      <g clipPath="url(#ban)">
        <path d={`M-462 6V${H}M462 6V${H}`} stroke="#e8463c" strokeWidth={13} /><path d={`M-440 6V${H}M440 6V${H}`} stroke="#ffc52e" strokeWidth={8} />
        <path d="M-300 0V320M-60 0V330M190 0V320" stroke="#e9d3ac" strokeWidth={16} opacity={0.4} />
        {top.map((q, i) => { const z = popIn(t, b[i], 0.28); return z > 0 && <g key={i} data-top={q} transform={`translate(${X[i]} 88) scale(${z})`}><Stitched x={0} y={0} s={s} c={i === 6 ? '#c22f2a' : i % 2 ? '#7a5a3a' : [SOCK.coal[1], SOCK.gola[0], SOCK.snow[0]][i / 2]}>{q}</Stitched></g>; })}
        {bot.map((q, i) => { const z = popIn(t, d[i], 0.28); return z > 0 && <g key={i} data-bot={q} transform={`translate(${X2[i]} 212) scale(${z})`}><Stitched x={0} y={0} s={s} c={i === 4 ? '#c22f2a' : i % 2 ? '#7a5a3a' : '#2f63a8'}>{q}</Stitched></g>; })}
      </g>
      {[-470, 470].map((q) => <circle key={q} cx={q} cy={8} r={11} fill="url(#brass)" stroke={INK} strokeWidth={4} />)}
      {k < 0.98 && <rect x={-498} y={H - 14} width={996} height={34} rx={17} fill="#f3dfb8" stroke={INK} strokeWidth={6} />}
    </g>
  );
};
const COLS = ['#e08a12', '#2f74d8', '#e8463c'];
const Counts: React.FC<T & {at: number[]; n: string[]; b?: number; y?: number}> = ({t, at: a, n, b, y = 478}) => (
  <g>{ROW.map((w, i) => <Balloon key={w} t={t} a={a[i]} b={b} x={RX[i] - 118} y={y} tx={RX[i] - 118} ty={RY - 292 * RS} c={COLS[i]} r={64}>{n[i]}</Balloon>)}</g>
);

/* 6  So add four, three times. Four. Eight. Twelve! Three groups of four make twelve. Three times four is twelve. */
const S6: React.FC<T> = ({t}) => {
  const add = wd(6, 'add') - 0.35, f0 = wd(6, 'four'), three = wd(6, 'three') - 0.05, times = wd(6, 'times'), c = [wd(6, 'Four', 2), wd(6, 'Eight'), wd(6, 'Twelve')].map((q) => q - 0.04);
  const g3 = wd(6, 'Three', 2), make = wd(6, 'make'), tw = wd(6, 'twelve', 2) - 0.05, t3 = wd(6, 'Three', 3), n2 = [t3, wd(6, 'times', 2), wd(6, 'four', 4), wd(6, 'is'), wd(6, 'twelve', 3)].map((q) => q - 0.05);
  const v = fly(t, [[L(6) - 0.4, 960, 590, 1.03], [add, 960, 560, 1.02], [c[0], 960, 560, 1.03], [LE(6) + 0.6, 960, 540, 1.05]], 0.35);
  const beat = [0, 1, 2].map((i) => Math.max(bump(t, c[i], c[i] + 0.5), 0.8 * bump(t, g3 + i * 0.2, g3 + 0.35 + i * 0.2), 0.7 * bump(t, n2[4], n2[4] + 0.5)));
  const id = t < c[2] ? 'count' : t < t3 - 0.15 ? 'cheer' : 'proud';
  return (
    <g>
      <Paint />
      <Set id="lakeday" v={v}>
        <Row t={t} rings={[0, 0, 0]} beat={beat} side={{ly: -0.9, hop: t > c[2] ? sn(t, 0.7) : 0, mood: t > c[2] ? 'happy' : 'happy2'}}
          yak={(i) => ({num: '4', lights: [0, 1, 2, 3].map((k) => 1 + 0.35 * bump(t, c[i] + k * 0.06, c[i] + 0.3 + k * 0.06)), feet: [0, 1, 2, 3].map((k) => ({up: 38 * bump(t, c[i] + k * 0.06, c[i] + 0.26 + k * 0.06)})), mood: t > c[i] ? (t > c[2] ? 'joy' : 'grin') : 'happy', lx: t < c[0] ? 0 : t < c[1] ? [0, -0.8, -0.8][i] : t < c[2] ? [0.8, 0, -0.8][i] : 0.2, ly: t < c[0] || t > g3 ? -0.9 : 0, head: t > c[2] ? sn(t, 0.8, i * 0.2) * 5 : 0})}
          kid={{id, mood: id === 'count' ? 'happy2' : id === 'cheer' ? 'laugh' : 'happy', lx: 0.6, ly: id === 'count' ? 0.2 : -0.5, dip: id === 'cheer' ? 0.05 * Math.abs(sn(t, 0.7)) : 0, lean: id === 'count' ? 1.5 * (beat[0] + beat[1]) : id === 'proud' ? 1.5 * bump(t, n2[0], n2[0] + 0.5) : 0}}
          behind={<Confetti t={t} a={c[2]} x={960} y={520} n={46} v={1000} />}
          over={<>
            <Banner t={t} a={add} b={[f0 - 0.05, three - 0.12, three, times - 0.05, times + 0.05, tw - 0.12, tw]} c={0} d={n2} />
            {t > add && <Bird t={t} x={BX + 470} y={62 + 292 * pr(t, add, add + 0.55, back) * (t < add + 0.6 ? 1 : 0) + (t > add + 0.6 ? 6 : 0)} s={0.8} flip flap={t < add + 0.7 ? 1 : 0} lx={0.6} />}
            <Counts t={t} at={c} n={['4', '8', '12']} />
          </>} />
      </Set>
      <Snow t={t} />
    </g>
  );
};

/* 7  Clack, clack, pop! Twelve socks! Not on your ears, Gola! */
const S7: React.FC<T> = ({t}) => {
  const c1 = wd(7, 'Clack'), c2 = wd(7, 'clack', 2), pop = wd(7, 'pop'), num = wd(7, 'Twelve') - 0.04, ears = wd(7, 'Not') - 0.2, G = wd(7, 'Gola') - 0.12;
  if (t < ears) {
    const v = knock(knock(fly(t, [[L(7) - 0.4, 960, 560, 1.12], [c1, 1000, 580, 1.2], [pop, 1000, 580, 1.22], [num, 960, 520, 1.05], [ears, 960, 510, 1.04]], 0.4), t, c1, 14, 0.2), t, pop, 24, 0.5);
    const lean = -3 + 4 * pr(t, c1 - 0.1, c1, back) + 4 * pr(t, c2 - 0.1, c2, back) + 3 * pr(t, pop - 0.1, pop, back), [tx, ty] = trumpet(MX, MY, 1);
    const swell = pr(t, c2, pop - 0.02, ei) * (t < pop ? 1 : 0), line = (x: number) => 196 + 34 * (1 - ((x - 960) / 760) ** 2);
    const X = (i: number) => 960 + (Math.floor(i / 4) - 1) * 390 + ((i % 4) - 1.5) * 84;
    return (
      <g>
        <Paint />
        <Set id="pavilion" v={v} wash={W.in}>
          <Peek t={t} a={[0, 0, 0]} lx={0.9} ly={t > pop ? -0.9 : -0.2} mood={t > pop ? 'grin' : 'oh'} />
          {/* a washing line, so that all twelve can be counted: three groups of four */}
          <path d={`M60 ${line(200) - 60}Q960 ${line(960) + 48} 1860 ${line(1720) - 60}`} stroke={INK} strokeWidth={8} fill="none" /><path d={`M60 ${line(200) - 60}Q960 ${line(960) + 48} 1860 ${line(1720) - 60}`} stroke="#f0d9a6" strokeWidth={3.5} fill="none" />
          {ROW.map((w, g) => [0, 1, 2, 3].map((k) => { const i = g * 4 + k, a = pop + 0.02 + i * 0.035, b = a + 0.5, x = X(i), y = line(x) + 78; return t < b ? <Flying key={i} t={t} a={a} b={b} from={[tx, ty]} to={[x, y]} c={w} h={90 + (i % 3) * 40} s={0.88} turns={1} />
            : <g key={i} transform={`rotate(${ring(t, b, 1.6, 2.5) * 16} ${x} ${line(x)})`}><Sock c={w} x={x} y={y} s={0.88} kind="line" /><rect x={x - 6} y={line(x) - 16} width={12} height={30} rx={4} fill="#ffd98a" stroke={INK} strokeWidth={3.5} /></g>; }))}
          <Machine t={t} x={MX} y={MY + 0} n={t > num ? '12' : ''} na={num} fist={at('lever', PN, PY, PG, FIST, lean)} look={t < pop ? 'work' : t < num ? 'burp' : 'happy'} lx={t < pop ? 0 : -0.4} ly={-0.6} work={t < pop ? 1 : 0.3} hop={46 * bump(t, c1, c1 + 0.17) + 60 * bump(t, c2, c2 + 0.18) + 150 * bump(t, pop, pop + 0.42)} a={4 * bump(t, c1, c1 + 0.2) - 5 * bump(t, c2, c2 + 0.2) + ring(t, pop + 0.42, 3, 5) * 4} sq={-0.16 * swell + 0.2 * ring(t, pop + 0.42, 3, 6)} burp={swell + cl((t - pop) * 9) * (1 - pr(t, num, num + 0.3))} />
          <Kid t={t} id="lever" x={PN} y={PY} gh={PG} mood={t > pop ? 'laugh' : 'happy2'} was="happy2" since={pop} lx={0.8} ly={t > pop ? -0.6 : 0} lean={lean} />
        </Set>
        <Pop t={t} a={pop} b={num + 0.45} x={1705} y={118} s={128} c="#ffd23a" r={7}>POP!</Pop>
      </g>
    );
  }
  const v = knock(fly(t, [[ears, 1010, 560, 1.25], [G - 0.2, 1010, 540, 1.42], [LE(7) + 0.5, 1010, 545, 1.45]], 0.4), t, G, 8), q = t > G + 0.14, look = t > ears + 0.35;
  return (
    <g>
      <Paint />
      <Set id="lakeday" v={v} blur={0.8}>
        <Yak t={t} who="coal" x={400} y={1130} s={1.35} socks={ALL} mood={look ? 'flat' : 'happy'} lx={1} ly={0} seed={0.2} />
        <Yak t={t} who="snow" flip x={1700} y={1130} s={1.35} socks={ALL} mood={look ? 'flat' : 'happy'} lx={-1} ly={0} seed={0.6} />
        <Halo t={t} x={1090} y={560} r={520} o={0.7 * (1 - pr(t, G, G + 0.2))} rays={0.25} />
        <Yak t={t} who="gola" x={870} y={1262} s={2} sh={0} ears={[!q, !q]} mood={t > G ? 'oh' : 'smug'} lx={t > G ? -1 : sn(t, 1.1)} ly={t > G ? 0.4 : 0} head={t > G ? 0 : sn(t, 0.75) * 9} seed={0.9} />
        {q && [-1, 1].map((d) => <Flying key={d} t={t} a={G + 0.14} b={G + 0.6} from={[870 + (112 + d * 121) * 2, 1262 - 270 * 2 + 140]} to={[870 + (112 + d * 178) * 2, 1290]} c="gola" h={130} s={1.9} turns={0.5} keep />)}
      </Set>
      <Snow t={t} />
    </g>
  );
};

/* 8  Step. Step. Slide. Nobody falls. Three yaks are dancing on ice. It is beautiful. */
const ARA: Foot[] = [{dx: -104, up: 104, a: -38}, {dx: -4}, {dx: 10}, {dx: 86, up: 86, a: -24}];
const Dancer: React.FC<YakProps> = (q) => (
  <g>
    <g data-mirror="" opacity={0.17} transform={`translate(0 ${2 * q.y + 10}) scale(1 -1)`}><Yak {...q} sh={0} /></g>
    <Yak {...q} />
  </g>
);
const S8: React.FC<T> = ({t}) => {
  const s1 = wd(8, 'Step'), s2 = wd(8, 'Step', 2), sl = wd(8, 'Slide'), wide = wd(8, 'Nobody') - 0.2, danc = wd(8, 'Three') - 0.1, beau = wd(8, 'It') - 0.15;
  const base = {socks: ALL, scarf: 1, mood: 'calm' as const};
  const glow = <><Glow x={960} y={560} r={900} c="#fff0c0" o={0.42} /><Rays x={960} y={420} n={18} r={1700} c="#fff3d0" o={0.12} a={t * 3} /></>;
  if (t < wide) {
    const v = fly(t, [[L(8) - 0.4, 905, 800, 1.27], [sl - 0.1, 915, 805, 1.28], [sl + 0.4, 1110, 800, 1.26], [wide, 1130, 800, 1.27]], 0.4), g = 260 * pr(t, sl - 0.05, wide + 0.3, eo);
    const A = bump(t, s1 - 0.3, s1 + 0.02), B = bump(t, s2 - 0.3, s2 + 0.02);
    return (
      <g>
        <Paint />
        <Set id="golden" v={v} blur={0.25}>{glow}
          {ROW.map((w, i) => <Dancer key={w} t={t} who={w} x={470 + i * 440 + g - 40} y={985} s={1.12} seed={i * 0.3} {...base} mood={t > sl ? 'joy' : 'calm'} ly={t < sl ? 1 : 0} head={t < sl ? 5 : -5} feet={[{up: A * 74, dx: g * 0.1, a: -A * 14}, {up: B * 74, dx: g * 0.04, a: -B * 14}, {up: A * 74, dx: g * 0.2, a: -A * 14}, {up: B * 74 + 0.14 * g, dx: g * 0.26, a: -B * 14}]} low={g * 0.06} wind={g / 330} />)}
          {[s1, s2].map((a, k) => ROW.map((w, i) => [0, 1].map((j) => { const [x, y] = footOf(430 + i * 440, 985, 1.12, j * 2 + k), q = cl((t - a) / 0.5); return q > 0 && q < 1 ? <ellipse key={w + k + j} cx={x + 8} cy={y + 6} rx={40 + q * 46} ry={9 + q * 11} fill="none" stroke="#ffffff" strokeWidth={7} opacity={1 - q} /> : null; })))}
          {g > 6 && ROW.map((w, i) => <path key={w} d={`M${430 + i * 440 - 120} 996h${g}`} stroke="#ffffff" strokeWidth={6} strokeLinecap="round" opacity={0.7} />)}
        </Set>
        <Snow t={t} c="#fff6dc" />
      </g>
    );
  }
  const v = fly(t, [[wide, 1010, 640, 1.22], [danc, 960, 580, 1.06], [beau, 960, 600, 1.1], [LE(8) + 0.9, 960, 640, 1.34]], 0.6);
  const ph = 0.9 + (t - wide) * 0.95, join = pr(t, beau - 0.5, beau + 0.5), enter = 1 - pr(t, wide - 0.2, danc + 0.2);
  const D = ROW.map((w, i) => { const g = ph + i * 2.094, ox = 960 + Math.cos(g) * 470, oy = 930 + Math.sin(g) * 72, lx0 = [470, 850, 1230][i] + (t - wide) * 160, x = mix(mix(ox, lx0, enter), [500, 940, 1400][i], join), y = mix(mix(oy, 950, enter), [935, 985, 935][i], join), k = mix(mix(0.86 + Math.sin(g) * 0.13, 0.92, enter), [0.9, 1.04, 0.9][i], join); return {w, i, x, y, k, left: Math.sin(g) > 0 && enter < 0.5 && join < 0.5}; }).sort((a, b) => a.y - b.y);
  const spin = (t - beau - 0.3) * 3.4;
  return (
    <g>
      <Paint />
      <Set id="golden" v={v}>{glow}
        <Grown t={t} x={250} y={905} gh={175} mood="happy" lx={0.8} hop={sn(t, 2.4)} />
        {D.map(({w, i, x, y, k, left}) => {
          const c = i === 1 && t > beau + 0.3 && t < beau + 0.3 + 1.85 ? Math.cos(spin) : 1, flip = join > 0.5 ? (i === 2 ? true : c < 0) : left;
          return <Dancer key={w} t={t} who={w} x={x} y={y} s={k} flip={flip} sx={Math.max(0.42, Math.abs(c))} seed={i * 0.3} {...base} mood={i === 1 && t > beau ? 'joy' : 'calm'} shut={i === 1 && t > beau ? 0 : (t * 0.6 + i * 0.37) % 1 < 0.8 ? 1 : 0} feet={i === 1 && join > 0.5 ? TOP.map((f) => ({...f, dx: (f.dx || 0) * 0.9})) : ARA} a={-5 + sn(t, 2.2, i * 0.2) * 2.5} head={-6 + sn(t, 2.2, i * 0.2) * 4} wind={0.9 + sn(t, 1.4, i * 0.3) * 0.15} />;
        })}
        {t > danc && <Bird t={t} x={kf(t, [[danc, 1500], [beau, 1150], [beau + 1.6, 1180]])} y={kf(t, [[danc, 420], [beau, 420], [beau + 1.6, 455]]) + sn(t, 1.1) * 20} s={0.8} flip flap={1} />}
        <Sparks t={t} n={16} x={260} y={420} w={1400} h={520} r={20} c="#ffffff" />
      </Set>
      <Snow t={t} n={46} c="#fff6dc" />
    </g>
  );
};

/** a lantern that swings like the clock of a quiz */
const Tick: React.FC<T & {a: number; b: number}> = ({t, a, b}) => {
  if (t < a || t > b + 0.4) return null;
  const k = popIn(t, a, 0.5) * (1 - pr(t, b, b + 0.35, ei)), s = Math.sin((t - a) * Math.PI * 2) * 17;
  return (
    <g transform={`translate(960 ${mix(-420, -60, k)}) rotate(${s})`} strokeLinejoin="round">
      <path d="M0 0V196" stroke={INK} strokeWidth={8} /><Glow x={0} y={280} r={200} c="#fff0b0" o={0.8} />
      <rect x={-34} y={190} width={68} height={20} rx={7} fill="url(#wood)" stroke={INK} strokeWidth={5} /><path d="M-40 210Q-84 272 -44 348H44Q84 272 40 210Z" fill="#ffe9a8" stroke={INK} strokeWidth={6} /><path d="M-58 244H58M-66 279H66M-56 314H56M-14 210Q-30 279 -14 348M14 210Q30 279 14 348" stroke="#d99a3c" strokeWidth={4} fill="none" /><rect x={-38} y={344} width={76} height={18} rx={7} fill="url(#wood)" stroke={INK} strokeWidth={5} /><path d="M0 362v26" stroke="#e4583f" strokeWidth={9} strokeLinecap="round" />
    </g>
  );
};
const HORNS = (i: number): [P, P] => [hornOf(RX[i], RY, RS, 0), hornOf(RX[i], RY, RS, 1)];

/* 9  Now they all want socks on their two horns too! That is six socks each. Three groups of six. How many socks? */
const S9: React.FC<T> = ({t}) => {
  const want = wd(9, 'want') - 0.2, on = wd(9, 'on') - 0.1, two = wd(9, 'two') - 0.05, horns = wd(9, 'horns') - 0.05, pose = wd(9, 'too') - 0.05, that = wd(9, 'That') - 0.1, six = wd(9, 'six') - 0.04, g = [wd(9, 'Three'), wd(9, 'groups'), wd(9, 'of')].map((q) => q - 0.05), how = wd(9, 'How') - 0.05;
  const v = fly(t, [[L(9) - 0.4, 985, 690, 1.32], [want, 985, 670, 1.42], [horns, 975, 660, 1.5], [that - 0.05, 975, 660, 1.5], [that + 0.6, 965, 640, 1.08], [how, 965, 635, 1.07], [L(10), 965, 630, 1.08]], 0.4);
  const flash = [0, 1, 2].map((i) => pose + 0.05 + i * 0.2), fl = Math.max(...flash.map((a) => (t < a ? 0 : Math.exp(-(t - a) * 12))));
  const wait = t > how, tilt = pr(t, how, how + 0.3, back);
  return (
    <g>
      <Paint />
      <Set id="lakeday" v={v}>
        <Row t={t} rings={g} beat={[0, 1, 2].map((i) => bump(t, g[i], g[i] + 0.4))} side={{ly: 0, lx: wait ? 0 : -0.8}}
          yak={(i) => {
            const lead = i === 1 ? want : on + i * 0.05, up = t > lead && t < pose, model = t >= pose && t < that + 0.2, L6 = (k: number) => popIn(t, that + 0.12 + k * 0.14, 0.25) * (wait ? 0.9 + 0.12 * Math.sin((t - how) * 6.283) : 1);
            return {socks: ALL, scarf: 1, num: t < six ? '4' : '6', numK: t < six ? 1 : popIn(t, six, 0.32), wish: pr(t, horns, horns + 0.25) , lights: [0, 1, 2, 3].map(L6), hornLights: [4, 5].map(L6),
              mood: model ? (['smug', 'smug', 'joy'] as const)[i] : up ? 'oh' : wait ? (t > how + 1.5 && t < how + 2.1 ? 'flat' : 'happy') : 'grin', lx: up ? 0 : wait ? 0 : 0.1, ly: up ? -1 : wait ? 0 : 0, head: model ? [-13, 11, -9][i] : wait ? tilt * [10, -10, 10][i] : up ? -4 : 0,
              feet: model ? [{}, {}, {dx: 8, up: i === 1 ? 0 : 30, a: -10}, {dx: 16, up: i === 1 ? 44 : 0, a: -16}] : [], a: model ? [-4, 3, -4][i] : 0, tail: wait ? Math.sin((t - how) * 6.283) * 20 : 0, shut: wait && t > how + 0.9 + i * 0.22 && t < how + 1.05 + i * 0.22 ? 1 : 0};
          }}
          kid={{id: t < that ? 'stare' : 'count', mood: t < want ? 'happy' : t < that ? 'shock' : wait ? 'happy2' : 'happy2', lx: wait ? 0 : 0.8, ly: t < that ? -0.2 : 0.1, lean: t > that ? 1.4 * bump(t, that + 0.1, six + 0.4) : 0}} />
        <Bird t={t} x={1780} y={728} s={0.8} flip lx={wait ? 0 : 0.8} a={wait ? Math.sin((t - how) * 6.283) * 9 : 0} />
      </Set>
      <Tick t={t} a={how + 0.25} b={L(10) - 0.32} />
      {fl > 0.02 && <rect width={1920} height={1080} fill="#ffffff" opacity={0.55 * fl} />}
      <Snow t={t} />
    </g>
  );
};

/* 10  Six. Twelve. Eighteen! Well done, you! */
const S10: React.FC<T> = ({t}) => {
  const c = [wd(10, 'Six'), wd(10, 'Twelve'), wd(10, 'Eighteen')].map((q) => q - 0.03), well = wd(10, 'Well') - 0.22, you = wd(10, 'you') - 0.1;
  const p = pr(t, well - 0.05, well + 0.35, ei);
  const v = knock(fly(t, [[L(10) - 0.4, 965, 630, 1.08], [c[2], 965, 625, 1.06], [well + 0.3, 965, 625, 1.06]], 0.4), t, c[2], 10), w = fly(t, [[well, 900, 590, 1.22], [you, 860, 580, 1.36], [LE(10) + 0.6, 860, 580, 1.4]], 0.4);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="lakeday" v={v}>
          <Row t={t} rings={[0, 0, 0]} beat={c.map((a) => bump(t, a, a + 0.5))} side={{ly: -0.5, hop: t > c[2] ? sn(t, 0.6) : 0, mood: 'happy'}}
            yak={(i) => { const got = t >= c[i]; return {socks: ALL, horns: [got, got], wish: got ? 0 : 1, scarf: 1, num: '6', lights: [1, 1, 1, 1], hornLights: got ? [0, 0] : [0.9, 0.9], mood: got ? 'joy' : 'oh', ly: got ? 0 : -1, head: got ? sn(t, 0.6, i * 0.2) * 7 : 0}; }}
            kid={{id: t < c[2] ? 'count' : 'cheer', mood: t < c[2] ? 'happy' : 'laugh', lx: 0.7, dip: t > c[2] ? 0.05 * Math.abs(sn(t, 0.6)) : 0, lean: t < c[2] ? 1.6 * (bump(t, c[0], c[0] + 0.4) + bump(t, c[1], c[1] + 0.4)) : 0}}
            over={<>{ROW.map((q, i) => HORNS(i).map((h, k) => <Flying key={q + k} t={t} a={c[i] - 0.5 + k * 0.05} b={c[i]} from={[1800, 380]} to={h} c={q} h={190} s={0.9} turns={1.5} />))}<Counts t={t} at={c} n={["6", "12", "18"]} y={378} /></>} behind={<Confetti t={t} a={c[2]} x={1000} y={430} n={60} v={1100} />} />
        </Set>
      )}
      <Iris id="i10" x={960} y={560} p={p} c="#ffd98a">
        <Set id="pavilion" v={w} wash={W.in}>
          <Halo t={t} x={900} y={600} r={620} o={0.75} rays={0.2} />
          <Peek t={t} a={[0, 0, 0]} horns mood="joy" />
          <Confetti t={t} a={well + 0.2} x={880} y={300} n={50} v={1000} seed={8} />
          <Machine t={t} x={MX} y={MY} n="18" na={well + 0.25} look="happy" lx={-0.2} hop={26 * Math.abs(sn(t, 0.6))} />
          <Kid t={t} id="cheer" x={PN} y={PY} gh={PG} mood="laugh" lx={0} dip={0.045 * Math.abs(sn(t, 0.6))} />
        </Set>
      </Iris>
      {p <= 0 && <Snow t={t} />}
    </g>
  );
};

/** the painted door, opened: daylight and snow outside. k = 0 shut (the painting itself) .. 1 open */
const Door: React.FC<T & {k: number}> = ({k}) => {
  if (k <= 0) return null;
  const leaf = (d: number) => { const w = mix(141, 44, k), x0 = d < 0 ? 1556 : 1838, x1 = x0 - d * w, sl = 34 * k; return <g key={d}><path d={`M${x0} 402L${x1} ${402 - sl * 0.4}V${926 + sl}L${x0} 926Z`} fill="#96654a" stroke={INK} strokeWidth={5} /><path d={`M${mix(x0, x1, 0.18)} 440L${mix(x0, x1, 0.84)} ${440 - sl * 0.3}V${640 + sl * 0.2}L${mix(x0, x1, 0.18)} 640ZM${mix(x0, x1, 0.18)} 770L${mix(x0, x1, 0.84)} ${770 + sl * 0.3}V${880 + sl * 0.8}L${mix(x0, x1, 0.18)} 880Z`} fill="#a97658" stroke="#6b4029" strokeWidth={4} /><circle cx={mix(x0, x1, 0.86)} cy={702 + sl * 0.3} r={9} fill="url(#brass)" stroke={INK} strokeWidth={4} /></g>; };
  return (
    <g strokeLinejoin="round">
      <rect x={1556} y={402} width={282} height={524} fill="url(#doorway)" stroke={INK} strokeWidth={5} />
      <path d="M1559 700L1640 590L1700 650L1770 560L1835 640V923H1559Z" fill="#dbe8f8" /><path d="M1559 800Q1690 750 1835 806V923H1559Z" fill="#ffffff" />
      {[-1, 1].map(leaf)}
    </g>
  );
};
/** somebody knocks: short strokes that jump off the door */
const Knocks: React.FC<T & {a: number; y: number}> = ({t, a, y}) => {
  const q = cl((t - a) / 0.3);
  return q <= 0 || q >= 1 ? null : <g stroke="#fff6d0" strokeWidth={11} strokeLinecap="round" opacity={1 - q * q}>{[...Array(7)].map((_, i) => { const g = (i / 7) * 6.283 + 0.3, r0 = 34 + q * 34, r1 = 62 + q * 66; return <path key={i} d={`M${1697 + Math.cos(g) * r0} ${y + Math.sin(g) * r0}L${1697 + Math.cos(g) * r1} ${y + Math.sin(g) * r1}`} />; })}</g>;
};
/* small drawings for the last card */
const HoofPic: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}>{[-1, 1].map((d) => <path key={d} d={`M${d * 3} 18Q${d} -16 ${d * 17} -21Q${d * 37} -17 ${d * 38} 4Q${d * 37} 19 ${d * 18} 20Z`} fill="#ffd23a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />)}</g>;
const four = (c: string) => <g>{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${(i % 2) * 34 - 17} ${Math.floor(i / 2) * 34 - 17})`}><circle r={13} fill={c} stroke={INK} strokeWidth={4} /></g>)}</g>;

/* 11  Knock, knock. Who wants socks now? Two spiders. With eight legs each. Oh, Norbu. Start the machine! */
const S11: React.FC<T> = ({t}) => {
  const k1 = wd(11, 'Knock'), k2 = wd(11, 'knock', 2), open = wd(11, 'now') - 0.2, a1 = wd(11, 'Two') - 0.08, a2 = wd(11, 'spiders') - 0.1, eight = wd(11, 'eight') - 0.08, oh = wd(11, 'Oh') - 0.12, faint = wd(11, 'Norbu') + 0.02, start = wd(11, 'Start') - 0.05, mach = wd(11, 'machine') - 0.1, rec = LE(11) + 1.0;
  const turn = pr(t, oh, oh + 0.01, lin) > 0;
  const v = knock(knock(fly(t, turn
    ? [[oh, 600, 590, 2.06], [faint - 0.06, 604, 590, 2.12], [faint + 0.1, 1150, 620, 1.18], [start + 0.2, 1150, 615, 1.17], [rec, 1105, 590, 1.13]]
    : [[L(11) - 0.4, 960, 580, 1.2], [k1, 1050, 590, 1.24], [k2, 1090, 600, 1.26], [open - 0.02, 1511, 752, 1.86], [a2 + 0.5, 1511, 752, 1.88], [oh, 1511, 752, 1.9]], 0.4), t, k1, 12, 0.18), t, k2, 12, 0.18);
  const sh = Math.max(bump(t, k1 - 0.02, k1 + 0.2), bump(t, k2 - 0.02, k2 + 0.2)), dk = pr(t, open, open + 0.4, back);
  const hop = (a: number, to: P): [P, number] => { const q = t < a ? 0 : pr(t, a, a + 0.42, lin); return [[mix(1697, to[0], q), mix(905, to[1], q) - Math.sin(q * Math.PI) * 130], mix(0.4, 0.76, q)]; };
  const [p1, z1] = hop(a1, [1452, 985]), [p2, z2] = hop(a2, [1782, 1003]);
  const lights = cl((t - eight) / 0.62) * 8, spinning = t > start + 0.15, isDown = t > faint && t < start + 0.05;
  const kid = t < oh ? 'closer' : t < start ? 'stare' : 'lever', lean = kid === 'lever' ? -3 + 8 * pr(t, start, mach, back) : 0;
  const w1 = t > a2 ? 1 : 0.4;
  return (
    <g>
      <Paint />
      <Set id="pavilion" v={v} wash={W.in} blur={turn && t < faint ? 0.6 : undefined}>
        <Peek t={t} a={[0, 0, 0]} horns lx={1} mood={t > oh ? 'oh' : 'happy'} />
        <Door t={t} k={dk} /><Knocks t={t} a={k1} y={560} /><Knocks t={t} a={k2} y={600} />
        {dk > 0 && <Halo t={t} x={1697} y={650} r={380} o={0.8 * dk} rays={0.16} />}
        <Machine t={t} x={MX} y={MY} n="18" fist={at('lever', PN, PY, PG, FIST, lean)} look={isDown ? 'faint' : t > a1 ? 'oh' : 'idle'} lx={turn ? (t > start ? 0 : -0.6) : 1} ly={turn ? 0 : 0.4} a={isDown ? 8 * pr(t, faint, faint + 0.22, back) : t > start ? 8 * (1 - pr(t, start, start + 0.2, back)) : 0} sq={isDown ? 0.13 * pr(t, faint, faint + 0.2, back) : t > start ? 0.13 * (1 - pr(t, start, start + 0.2)) : 0} spin={spinning ? 1 : 0} work={spinning ? 0.9 : 0} hop={spinning ? 22 * Math.abs(sn(t, 0.36)) : 26 * bump(t, a1, a1 + 0.2) + 14 * sh} />
        <Kid t={t} id={kid} x={PN} y={PY} gh={PG} mood={kid === 'closer' ? (t > a1 ? 'shock' : 'happy2') : kid === 'stare' ? 'shock' : 'happy'} was="happy2" since={a1} lx={kid === 'stare' ? 0 : 1} ly={0} lean={kid === 'closer' ? 2 * pr(t, k2, k2 + 0.3) : lean} sh={0.22} />
        {t > a1 && t < rec + 0.45 && <Spider t={t} x={p1[0]} y={p1[1]} s={z1} lights={lights} wave={w1} lx={t > oh ? -1 : 0} />}
        {t > a2 && t < rec + 0.45 && <Spider t={t} x={p2[0]} y={p2[1]} s={z2} c={1} lights={lights} seed={0.4} lx={t > oh ? -1 : 0} />}
      </Set>
      {t > faint - 0.1 && t < start + 1 && (() => { const [px, py] = spot(v, MX + 40, 420), q = popIn(t, faint - 0.1, 0.25), o = 1 - pr(t, start + 0.5, start + 0.95), up = 46 * pr(t, start - 0.05, start + 0.3); return (
        <g transform={`translate(${px + 30} ${py - 10 - up - 60 * (1 - o)}) scale(${q * (1 + 0.25 * (1 - o))})`} opacity={o}>
          {['#c3d0e8', '#ffffff'].map((c, k) => <g key={c} fill={c}>{[[-190, 20, 82], [-110, -44, 98], [0, -66, 112], [110, -40, 98], [190, 24, 80], [90, 58, 86], [-20, 66, 92], [-120, 58, 80], [0, 0, 130]].map(([x, y, r0], i) => <circle key={i} cx={x} cy={y + sn(t, 1.3, i * 0.17) * 6} r={r0 + (k ? 0 : 7)} />)}</g>)}
        </g>
      ); })()}
      <Pop t={t} a={faint - 0.08} b={start + 0.6} x={spot(v, MX + 40, 420)[0] + 30} y={spot(v, MX + 40, 420)[1] - 10 - 46 * pr(t, start - 0.05, start + 0.3)} s={112} c="#4f86c6" edge="#1f3f6e" r={-4}>PUFF!</Pop>
      <Recap t={t} a={rec} rows={[
        {q: 'Equal groups: 4, 4, 4', pic: <g>{[-46, -4, 38].map((x, i) => <g key={x} transform={`translate(${x} 0) scale(.5)`}>{four([SOCK.coal[0], SOCK.gola[0], SOCK.snow[0]][i])}</g>)}</g>},
        {q: '3 groups of 4 make 12', pic: <g>{ROW.map((c, i) => <Sock key={c} c={c} kind="card" x={-46 + i * 42} y={24} s={0.5} />)}</g>},
        {q: '3 × 4 = 12', pic: <HoofPic s={1.3} />},
      ]} />
      {t > rec + 0.5 && [1, 0].map((i) => { const k = popIn(t, rec + 0.6 + i * 0.3, 0.45); return <Spider key={i} t={t} x={[1490, 1385][i]} y={mix(-300, [570, 890][i], k)} s={0.86} c={i} lights={8} seed={i * 0.4} thread={i ? 1300 : 900} />; })}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0}, {C: S1, from: ['#ffffff', 960, 480]}, {C: S2, k: 'cut'}, {C: S3, k: 'cut'}, {C: S4, from: ['#ffd23a', 960, 700]}, {C: S5, k: 'cut'},
  {C: S6, k: 'cut'}, {C: S7, from: ['#ffd98a', 1200, 560]}, {C: S8, from: ['#fff0c4', 960, 640]}, {C: S9, from: ['#ffffff', 960, 560]}, {C: S10, k: 'cut'}, {C: S11, k: 'cut'},
];
