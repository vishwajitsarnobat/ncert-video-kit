// "The Pelican Who Knew Only One Number". One scene per line of script.txt. Every number comes from numbers.ts.
import React from 'react';
import {Clouds, Confetti, Glow, L, LE, Motes, Poof, Rays, Shimmer, Sparks, back, cl, ei, eio, eo, kf, knock, mix, pr, rnd, sn, wd, type Scene, type View} from '@kit';
import {Line, Pop, Recap, Ribbon, Txt} from './text';
import {BALLS, BOATS, FIRST, LAST, MAGIC, NEVER, SECOND, SEVENS, ZERO, after, turn, turnsLeft, type Round} from './numbers';
import {
  BR, BX, BeachBall, Blob, Buoy, CORAL, Fish, FlatBall, FoamWall, Gull, Kid, LINE, LOW, Machine, Paint, Potli, Puddle, Pudding, SEAT, Set, Slate, TOP, Trumpet, Umbrella, at, boing, bump, popIn, type Act,
} from './cast';

type T = {t: number};
const START = (i: number) => (i ? L(i) - 0.32 : 0);
/** a camera path that never quite stops: [time, x, y, zoom] */
const cam = (t: number, k: [number, number, number, number][]): View => ({
  cx: kf(t, k.map((s) => [s[0], s[1]] as [number, number])) + sn(t, 7.3) * 5, cy: kf(t, k.map((s) => [s[0], s[2]] as [number, number])) + sn(t, 5.9, 0.3) * 3, z: Math.exp(kf(t, k.map((s) => [s[0], Math.log(s[3])] as [number, number]))),
});
const said = (t: number, at: number[]) => at.reduce((n, a) => n + cl((t - a + 0.04) / 0.2), 0);
const between = (t: number, a: number, b: number) => t >= a && t < b;
const G = 640; // how tall the keeper stands beside the machine
const SLX = 235, SLY = 270;
/** loose air rushing out of a ball */
const Air: React.FC<{t: number; a: number; b: number; x: number; y: number; d?: number}> = ({t, a, b, x, y, d = -1}) => !between(t, a, b) ? null : (
  <g>
    {[0, 1, 2, 3, 4, 5, 6].map((i) => { const p = ((t - a) * 2.6 + i / 7) % 1; return <circle key={i} cx={x + d * p * 250} cy={y - p * p * 60 + Math.sin(p * 9 + i * 2) * 14} r={8 + p * 30} fill="#ffffff" stroke="#9fb4c8" strokeWidth={4} opacity={(1 - p) * 0.95} />; })}
    {[0, 1, 2].map((i) => <path key={i} d={`M${x + d * 14} ${y + (i - 1) * 12}q${d * 40} ${(i - 1) * 10 + Math.sin(t * 50 + i) * 12} ${d * 96} ${(i - 1) * 24}`} stroke="#ffffff" strokeWidth={8} fill="none" strokeLinecap="round" />)}
  </g>
);
const Dust: React.FC<{t: number; a: number; x: number; y: number; r?: number}> = (q) => <Poof {...q} c="#fff6e4" n={14} />;
const SeaLife: React.FC<T & {boat?: boolean}> = ({t, boat = true}) => (
  <g>
    <Shimmer t={t} y0={650} y1={720} x0={380} x1={1500} n={26} c="#ffffff" o={0.55} />
    {/* a little sailing boat that crosses the whole film */}
    {boat && <g transform={`translate(${1190 + t * 2} ${652 + sn(t, 3) * 2}) rotate(${sn(t, 4) * 2})`} stroke={LINE} strokeWidth={3} strokeLinejoin="round"><path d="M-30 0H34L22 15H-20Z" fill={CORAL} /><path d="M2 -4V-62L-26 -8Z" fill="#fff" /><path d="M6 -6V-50L26 -8Z" fill="#ffd45c" /></g>}
  </g>
);

/* 0 ---- the pelican who knows one number */
const S0: React.FC<T> = ({t}) => {
  const how = wd(0, 'How') - 0.2, six = wd(0, 'Six'), wrong = wd(0, 'Always') - 0.05, shut = wd(0, 'wrong') + 0.42, prize = wd(0, 'win') - 0.02;
  if (t >= prize) {
    const v = cam(t, [[prize, 1500, 330, 1.7], [prize + 0.3, 960, 300, 2.1], [prize + 1.6, 960, 270, 2.35]]);
    return <g><Paint /><Set id="pavilion" v={v} blur={0.6}><Machine t={t} shutter eyes={0} horn={null} hat={{x: 0, y: 0, a: 9}} /></Set><Sparks t={t} n={14} x={420} y={120} w={1080} h={620} r={34} c="#fffbe0" />{t < prize + 0.22 && <rect width={1920} height={1080} fill="#fff" opacity={1 - (t - prize) / 0.22} />}</g>;
  }
  const so = wd(0, 'So') - 0.1;
  const v0 = t < how ? cam(t, [[0, 960, 560, 1.7], [how, 960, 545, 1.9]]) : t < so ? cam(t, [[how, 1060, 600, 1.08], [six - 0.25, 1065, 600, 1.1], [six + 0.1, 1060, 590, 1.18], [shut, 1060, 590, 1.2]]) : cam(t, [[so, 960, 545, 1.75], [prize, 960, 535, 1.95]]);
  const v = knock(knock(v0, t, six, 14), t, shut + 0.08, 16);
  const open = t < six ? 0 : pr(t, six - 0.02, six + 0.14, back) * (1 - pr(t, shut, shut + 0.09, ei)), wind = bump(t, six - 0.5, six + 0.1);
  const off = cl((t - six) / 1.3);
  return (
    <g>
      <Paint />
      <Set id="pier" v={v} blur={t < how ? 0.75 : 0}>
        <SeaLife t={t} />
        <Fish t={t} x={between(t, how, so) ? 470 : 545} y={724} s={1.12} shake={t > wrong && t < shut + 0.5 ? Math.sin((t - wrong) * 11) : 0} />
        {t >= how && t < so && <Kid t={t} id="keeperask" x={1590} y={1022} gh={780} mood={t > six ? (t > wrong ? 'worry' : 'shock') : 'happy2'} was={t > wrong ? 'shock' : 'happy2'} since={t > wrong ? wrong : six} lx={-0.7} ly={0.5} lean={t < six ? -2 * pr(t, how, how + 0.6) : mix(-2, 4, pr(t, six, six + 0.2, eo)) - 3 * pr(t, shut, shut + 0.4)} />}
        <Potli t={t} x={800} y={1005} s={1.42} open={open} num={said(t, ['Six', 'one', 'seven', 'four'].map((w) => wd(0, w, w === 'one' ? 2 : 1)))} beak={mix(28, 4, pr(t, six - 0.45, six))} neck={-10 * wind} puff={wind * 1.3} lid={t < six - 0.4 ? 0.48 : mix(0.48, 0.12, cl(open))} lid2={t < how && t > 1.7 && t < 2.6 ? 0.9 : undefined}
          lx={t < how ? 0 : t < shut ? 0.8 : 0} ly={t < how ? 0.1 : 0.1} brow={open} wing={34 + 20 * open + boing(t, shut, 3) * 14} wing2={30 + 40 * open} sq={-0.05 * wind + boing(t, shut + 0.08, 4, 6) * 0.06}
          gull={t < six && t > 0.5 ? <Gull t={t} y={-150 * (1 - eo(cl((t - 0.5) / 0.7)))} a={bump(t, 1.1, 1.5) * -10} s={0.95} fly={t < 1.15} mood={t > six - 0.45 ? 'shock' : 'calm'} /> : null} />
        {off > 0 && off < 1 && <Gull t={t} x={890 - 700 * off} y={430 - 520 * eo(off)} s={1.35} fly flip mood="shock" a={-20 + off * 300 * (off < 0.4 ? 1 : 0)} />}
      </Set>
    </g>
  );
};

/* 1 ---- he sits on the ball, and says sorry in the only way he can */
const S1: React.FC<T> = ({t}) => {
  const sit = wd(1, 'sits'), pf = wd(1, 'Pffft'), kids = wd(1, 'belonged') - 0.12;
  if (t < kids) {
    const flat = kf(t, [[sit, 0], [sit + 0.12, 0.22], [sit + 0.3, 0.12], [pf - 0.1, 0.34], [pf + 0.42, 1]], (x) => x), hop = cl((t - sit + 0.42) / 0.42);
    const R = 120, top = 1000 - 2 * R * mix(1, 0.1, flat), x = mix(610, 930, eio(hop)), y = hop < 1 ? mix(1000, top + 34, hop) : top + 34;
    const v = cam(t, [[START(1), 930, 640, 1.12], [sit + 0.3, 940, 700, 1.3], [kids, 950, 730, 1.62]]), buzz = between(t, pf, pf + 0.44) ? Math.sin(t * 90) * 4 : 0;
    return (
      <g>
        <Paint />
        <Set id="pier" v={v}>
          <SeaLife t={t} />
          <Gull t={t} x={1400} y={726} s={1.15} flip mood={t > pf ? 'shock' : 'calm'} />
          <ellipse cx={930} cy={1003} rx={150} ry={16} fill="#5b4a63" opacity={0.28} />
          <BeachBall x={930 + buzz} y={1003} r={R} floor flat={flat} a={-18} />
          <Potli t={t} x={x + buzz * 0.5} y={y} s={1.12} shadow={hop < 0.4} up={Math.sin(hop * Math.PI) * 150} sit={hop > 0.7 ? 1 : 0} a={hop > 0 && hop < 1 ? -8 : sn(t, 0.9) * 2 * (t < pf ? 1 : 0)} lid={0.55} lx={0} ly={0} beak={30 + 3 * flat} wing={hop > 0 && hop < 1 ? 110 : 36} wing2={hop > 0 && hop < 1 ? 100 : 26} sq={boing(t, sit, 3, 5) * 0.1} />
          <Air t={t} a={pf - 0.04} b={pf + 0.46} x={800} y={955} />
        </Set>
      </g>
    );
  }
  const bel = wd(1, 'Sahil'), say = wd(1, 'Say'), six = wd(1, 'Six'), end = wd(1, 'four') + 0.25;
  const bow = pr(t, say + 0.62, six - 0.06), o = pr(t, six - 0.05, six + 0.12, back);
  const v = cam(t, [[kids, 900, 640, 1.06], [say - 0.1, 900, 640, 1.1], [six - 0.1, 980, 650, 1.16], [end, 980, 650, 1.18]]);
  const [hx, hy] = at('sahilsad', 330, 1025, 800, 380, 562, 1.5 * bump(t, bel, bel + 0.9));
  return (
    <g>
      <Paint />
      <Set id="pier" v={v}>
        <SeaLife t={t} />
        <Fish t={t} x={1395} y={724} s={0.85} shake={t > six ? Math.sin((t - six) * 9) * 0.8 : 0} />
        <Kid t={t} id="sahilsad" x={330} y={1025} gh={800} mood="worry" lx={t > say ? 0.7 : 0} ly={t > say ? 0 : 0.8} lean={1.5 * bump(t, bel, bel + 0.9)} seed={0.2} />
        <FlatBall x={hx} y={hy - 12 - 16 * bump(t, bel, bel + 0.5)} w={215} droop={0.9 + boing(t, bel, 2) * 0.4} />
        <Kid t={t} id="pihuhips" x={1640} y={1025} gh={800} mood={t > end ? 'calm' : 'sour'} was="sour" since={end} lx={t > end ? 0.7 : -0.7} ly={0.2} lean={-3 * pr(t, say - 0.1, say + 0.15, back) + 5 * pr(t, six, six + 0.2, back)} seed={0.7} />
        <Potli t={t} x={800} y={1008} s={1.28} a={9 * bow} neck={30 * bow} beak={mix(30, -28, bow)} open={o} num={said(t, ['Six', 'one', 'seven', 'four'].map((w) => wd(1, w)))} lid={0.5} lx={0.5} wing={mix(34, -48, bow)} wing2={mix(30, 70, bow)} sq={boing(t, six, 3, 5) * 0.04} />
      </Set>
    </g>
  );
};

/* 2 ---- the Great Shuffler wakes up */
const S2: React.FC<T> = ({t}) => {
  const a = START(2), fly = wd(2, 'Great') - 0.02, wake = wd(2, 'Shuffler'), pick = wd(2, 'Pick') - 0.25, guess = wd(2, 'Guess') - 0.12, wrong = wd(2, 'Guess', 2) - 0.14, will = wd(2, 'you') - 0.06;
  if (t < fly) {
    const p = ei(cl((t - a) / (fly - a)));
    return <g><Paint /><Set id="beach" v={{cx: mix(420, 1655, eio(cl((t - a) / (fly - a)))), cy: mix(640, 660, p), z: mix(1.25, 2.9, p)}}><Gull t={t} x={mix(300, 1560, p)} y={560 + sn(t, 1.4) * 20} s={0.7} fly /></Set></g>;
  }
  const eyes = t < wake ? 0 : pr(t, wake, wake + 0.12, back), horn = {px: 1560, py: 330, a: -20 + sn(t, 2) * 3};
  if (t >= wrong) {
    const aim = pr(t, wrong, wrong + 0.35, back), fall = cl((t - will - 0.12) / 0.32), moved = t >= will, x = moved ? 1800 : 1570;
    const h = {px: mix(1560, 1545, aim), py: mix(330, 370, aim), a: mix(-20, 88, aim), s: 1.15, sq: boing(t, wrong, 3) * 0.3};
    return (
      <g>
        <Paint />
        <Set id="pavilion" v={cam(t, [[wrong, 1420, 640, 1.45], [will - 0.01, 1420, 600, 1.6], [will, 1440, 700, 1.5], [will + 1.4, 1450, 710, 1.56]])}>
          <Machine t={t} shutter look={[1, 0.4]} mouth="smile" brow={0.3} brow2={1} horn={null} />
          <Kid t={t} id="keepershow" x={x} y={1030} gh={G} flip mood={moved ? 'sly' : 'happy2'} lx={moved ? -0.8 : 0} ly={moved ? 0.1 : -0.5} />
          <Trumpet x={1370} y={520} {...h} />
          {t > wd(2, 'and') && fall < 1 && <Blob t={t} d={[[1545, 400 + 600 * fall * fall, 30 * popIn(t, wd(2, 'and'), 0.5)], [1551, 372 + 600 * fall * fall, 17 * popIn(t, wd(2, 'and') + 0.1, 0.4)]]} />}
          {fall >= 1 && <Puddle t={t} x={1560} y={1026} w={210 * popIn(t, will + 0.44, 0.25)} seed={4} />}
        </Set>
        {fall >= 1 && t < LE(2) + 0.6 && <Pop t={t} a={will + 0.44} x={1165} y={800} s={96} c="#ffd23a" r={-6}>PLOP!</Pop>}
      </g>
    );
  }
  const v = knock(cam(t, [[fly, 960, 560, 1.03], [wake + 0.5, 960, 560, 1.05], [wd(2, 'beach'), 960, 560, 1.06], [wd(2, 'balls') + 0.1, 960, 244, 2.28], [pick - 0.2, 960, 241, 2.34], [pick + 0.35, 1000, 720, 1.65], [guess - 0.1, 1000, 720, 1.7], [guess + 0.4, 690, 540, 1.24], [wrong, 685, 535, 1.27]]), t, wake, 14);
  const gone = pr(t, wake, wake + 0.35, eo), drop = pr(t, guess, guess + 0.4, back);
  return (
    <g>
      <Paint />
      <Set id="pavilion" v={v}>
        {t >= guess && <Slate x={SLX} y={mix(-260, SLY, drop)} n="?" p={cl((t - wd(2, 'where')) / 0.3)} a={boing(t, guess + 0.3, 1.1, 2) * 9} />}
        <Machine t={t} eyes={eyes} look={t < pick ? [-0.6, 0.2] : t < guess ? [0.2, 1] : [-1, -0.2]} brow={t < wake ? -0.8 : 0.4 + boing(t, wake, 2) * 0.8} mouth={t < wake ? 'flat' : 'smile'} sq={-boing(t, wake, 2.6, 4) * 0.09} horn={horn} hat={{x: 0, y: -70 * bump(t, wake, wake + 0.45), a: mix(9, 0, gone)}}
          blanks={said(t, [0, 1, 2, 3].map((i) => wd(2, 'four') + i * 0.17))} />
        <Kid t={t} id="keepershow" x={1700} y={1024} gh={G} flip mood={t > wake ? 'happy' : 'happy2'} was="happy2" since={wake} lx={t > wake && t < wake + 0.8 ? -0.8 : 0} lean={-2 * pr(t, wake - 0.1, wake + 0.2, back)} />
        {t < wake && t > fly && [0, 1].map((i) => { const p = ((t + i * 0.5) * 0.9) % 1; return <circle key={i} cx={1010 + p * 90} cy={400 - p * 130} r={8 + 16 * p} fill="#fff" stroke="#9fb4c8" strokeWidth={4} opacity={1 - p} />; })}
      </Set>
      {between(t, wd(2, 'balls') - 0.1, pick) && <Sparks t={t} n={12} x={480} y={150} w={960} h={560} r={30} c="#fffbe0" />}
    </g>
  );
};

/* the children study the machine, which stands where the camera is; Potli is behind them */
const Behind: React.FC<{t: number; left: Act; right: Act; children: any; v: View; foam?: boolean; ry?: number}> = ({t, left, right, children, v, foam, ry = 1210}) => (
  <Set id="pier" v={v}>
    <SeaLife t={t} />
    {children}
    <Kid t={t} {...left} x={300} y={1190} gh={1010} shadow={false} />
    {foam && <Pudding t={t} id={left.id} x={300} y={1190} gh={1010} />}
    <Kid t={t} {...right} x={1590} y={ry} gh={1010} shadow={false} />
  </Set>
);

/* 3 ---- Sahil guesses big */
const S3: React.FC<T> = ({t}) => {
  const big = wd(3, 'Big') - 0.12, nine = wd(3, 'Nine', 2), th = wd(3, 'thousand'), six = wd(3, 'Six') - 0.02, nob = wd(3, 'Nobody') - 0.02, pel = wd(3, 'pelican');
  if (t >= six) {
    const w = ['Six', 'one', 'seven', 'four'].map((q) => wd(3, q)), last = w[3], up = t < nob ? Math.abs(Math.sin(((t - six) / 0.4) * Math.PI)) * 120 : 0, tired = pr(t, nob, nob + 0.4);
    return (
      <g>
        <Paint />
        <Behind t={t} v={cam(t, [[six, 960, 560, 1.03], [nob + 0.2, 960, 570, 1.05], [LE(3) + 0.3, 960, 590, 1.1]])}
          left={{id: 'sahilsure', mood: 'sly', lx: 0.2, ly: -0.8}} right={{id: 'keepershow', mood: 'happy2', lx: -0.1, ly: -0.8, seed: 0.3}}>
          <Potli t={t} x={850} y={985} s={1.12} up={up} open={t < last + 0.42 ? 1 : 1 - pr(t, last + 0.42, last + 0.55, ei)} num={said(t, w)} beak={mix(-4, 50, tired)} neck={mix(0, 16, tired)} lid={mix(0.05, 0.6, tired)} lx={0} ly={tired * 0.1} wing={mix(135 + 45 * Math.sin(t * 24), 18, tired)} wing2={mix(135 + 45 * Math.cos(t * 24), 14, tired)} sq={t < nob ? (up < 14 ? 0.12 : -0.05) : 0.05 * tired + boing(t, pel, 1.5, 3) * 0.04} puff={tired * 0.8 * Math.abs(sn(t, 1.1))} />
        </Behind>
      </g>
    );
  }
  const v = cam(t, [[START(3), 700, 690, 1.24], [wd(3, 'eight') - 0.1, 740, 720, 1.3], [big - 0.05, 745, 720, 1.32], [big + 0.45, 360, 750, 2.1], [nine - 0.25, 360, 745, 2.16], [nine + 0.15, 440, 590, 1.9], [six, 440, 585, 1.92]]);
  return (
    <g>
      <Paint />
      <Set id="pavilion" v={v}>
        <Machine t={t} rounds={FIRST} look={t < big ? [0.4, 1] : [-1, 0.2]} mouth={t > nine ? 'flat' : 'calm'} brow={t > nine ? 1 : 0} />
        <Slate x={SLX} y={SLY} n="9000" p={cl((t - nine + 0.05) / 0.38)} a={boing(t, th, 1.2, 2) * 6} />
        <Kid t={t} id="sahilsure" x={190} y={1024} gh={G} mood={t > big ? 'happy' : 'sly'} was="sly" since={big} lx={t < big ? 0.9 : 0} ly={t > nine ? -0.4 : 0} lean={-2 * bump(t, big, wd(3, 'big', 2) + 0.2) + 1.5 * pr(t, nine, nine + 0.2, back)} dip={-0.03 * bump(t, wd(3, 'big', 2) - 0.1, wd(3, 'big', 2) + 0.5)} />
      </Set>
    </g>
  );
};

const PANEL: [number, number, number] = [955, 655, 1.66];
/** the machine looks at the buoy that is landing */
const eyesOn = (t: number, rounds: Round[]): [number, number] => {
  for (const r of rounds) {
    if (t > r.top[0] - 0.2 && t < r.top[3] + 0.2) return [mix(-0.2, 1, cl((t - r.top[0]) / (r.top[3] - r.top[0]))), 0.6];
    if (t > r.low[0] - 0.2 && t < r.low[3] + 0.2) return [mix(-0.2, 1, cl((t - r.low[0]) / (r.low[3] - r.low[0]))), 0.85];
  }
  return [0.4, 1];
};
/* 4 ---- biggest take away smallest, once */
const S4: React.FC<T> = ({t}) => {
  const tk = wd(4, 'Take'), aw = wd(4, 'away');
  const v = knock(cam(t, [[START(4), 948, 640, 1.58], [wd(4, 'biggest') + 0.1, ...PANEL], [LE(4), PANEL[0], PANEL[1], 1.7]]), t, aw, 9);
  const stomp = bump(t, tk - 0.05, aw);
  return (
    <g>
      <Paint />
      <Set id="pavilion" v={v}>
        <Slate x={SLX} y={SLY} n="9000" />
        <Machine t={t} rounds={FIRST} look={eyesOn(t, FIRST)} big={bump(t, wd(4, 'biggest') - 0.1, wd(4, 'nine') + 0.2)} small={bump(t, wd(4, 'Smallest') - 0.1, wd(4, 'three', 2) + 0.2)} minus={bump(t, tk, aw + 0.4)} mouth={between(t, aw - 0.1, aw + 0.3) ? 'flat' : 'smile'} brow={between(t, aw - 0.15, aw + 0.25) ? -0.7 : 0.2} sq={boing(t, aw, 4, 6) * 0.05} />
        <Gull t={t} x={1316} y={440 - 90 * stomp} s={0.95} flip fly={stomp > 0.05} mood={t > aw && t < aw + 0.8 ? 'shock' : 'calm'} />
      </Set>
    </g>
  );
};

/* 5 ---- again, again: stuck */
const S5: React.FC<T> = ({t}) => {
  const st = wd(5, 'stuck'), it = wd(5, 'It');
  const v0 = cam(t, [[START(5), PANEL[0], PANEL[1], 1.7], [it - 0.03, 965, 650, 1.6], [it - 0.01, 960, 590, 1.03], [LE(5) + 0.4, 960, 590, 1.04]]);
  const v = FIRST.slice(1).reduce((q, r) => knock(q, t, r.press, 8, 0.3), v0), hm = pr(t, it, it + 0.3, back);
  return (
    <g>
      <Paint />
      <Set id="pavilion" v={v}>
        <Slate x={SLX} y={SLY} n="9000" />
        <Machine t={t} rounds={FIRST} look={t < it ? eyesOn(t, FIRST) : [0, 0.1]} mouth={t > it ? 'cross' : 'smile'} brow={hm * 1.3} brow2={hm * 0.5} sq={-0.03 * hm + boing(t, st, 3, 4) * 0.06} shake={cl((t - st) / 0.1) * (1 - cl((t - st - 0.5) / 0.2)) * 1.5} glow={pr(t, st, st + 0.3) * 0.8}
          horn={{px: 1560 - 10 * hm, py: 330 + 130 * hm, a: -20 + 70 * hm}} hat={{x: 0, y: 0, a: hm * -10}} />
        <Gull t={t} x={1316} y={440} s={0.95} flip a={-8 * hm} />
        {/* he has known it since breakfast: one nod for each digit */}
        <Potli t={t} x={1770} y={1034} s={0.7} flip lid={0.6} lx={t > st ? 0 : -0.8} neck={10 * [wd(5, 'six', 3), wd(5, 'one', 3), wd(5, 'seven', 3), wd(5, 'four', 3)].reduce((n, a) => n + bump(t, a, a + 0.3), 0)} />
        {t > st && [0, 1, 2].map((i) => <Poof key={i} t={t} a={st + i * 0.16} x={1545} y={440 - i * 50} r={70} c="#ffffff" n={7} />)}
      </Set>
    </g>
  );
};

/* 6 ---- nine thousand falls; a tiny umbrella opens */
const S6: React.FC<T> = ({t}) => {
  const snap = wd(6, 'hundred') - 0.05, but = wd(6, 'But') - 0.12, pot = wd(6, 'Potli') + 0.02, op = wd(6, 'opening'), um = wd(6, 'umbrella');
  if (t >= pot) {
    const reach = pr(t, pot + 0.05, op + 0.05), out = pr(t, op + 0.08, um - 0.15, back), o = t < um ? 0 : pr(t, um, um + 0.18, back);
    return (
      <g>
        <Paint />
        <Set id="pavilion" v={cam(t, [[pot, 1470, 740, 1.6], [um, 1490, 750, 1.7], [LE(6) + 0.8, 1500, 740, 1.76]])}>
          <Machine t={t} shutter look={[1, 0.6]} brow={1} mouth="flat" horn={{px: 1560 , py: 330, a: -20}} />
          <Kid t={t} id="sahilturn" x={1180} y={1034} gh={G} mood={t > um ? 'worry' : 'calm'} was="calm" since={um} lx={0.9} ly={0} lean={-2 * pr(t, um, um + 0.2, back)} />
          <Potli t={t} x={1700} y={1040} s={1.04} flip open={0.55 * bump(t, pot, op + 0.4)} beak={mix(28, 20, reach)} lid={0.5} lid2={0.5} lx={0} wing2={t < op + 0.08 ? mix(30, 128, reach) : mix(128, 172, out)} brow={0.8 * pr(t, um, um + 0.2, back)}
            hold2={t > op + 0.02 && <Umbrella s={1.45} o={o} a={mix(60, 0, out) + sn(t, 3) * 2} />} sq={boing(t, um, 3, 5) * 0.05} />
        </Set>
        {t > um && <Sparks t={t} n={5} x={1100} y={90} w={420} h={200} r={22} c="#ffffff" />}
      </g>
    );
  }
  if (t >= but) {
    const look: [number, number] = t < but + 0.22 ? [-1, 0.1] : t < but + 0.46 ? [1, 0.1] : [0.9, 0.9];
    return <g><Paint /><Set id="pavilion" v={cam(t, [[but, 960, 400, 2.0], [pot, 960, 400, 2.15]])}><Machine t={t} shutter look={look} brow={t > but + 0.46 ? 1.2 : 0} mouth={t > but + 0.46 ? 'o' : 'flat'} sq={-boing(t, but + 0.46, 3, 5) * 0.05} /></Set></g>;
  }
  const f = Math.max(0, t - snap - 0.45), drop = 1700 * f * f, land = snap + 0.45 + Math.sqrt(500 / 1700);
  return (
    <g>
      <Paint />
      <Set id="pavilion" v={knock(cam(t, [[START(6), 960, 590, 1.03], [but, 960, 610, 1.08]]), t, land, 14)}>
        <Machine t={t} rounds={FIRST} glow={0.65 + 0.35 * sn(t, 0.9)} look={t > snap ? [-1, 0.6] : [0, 0.8]} mouth="smile" brow={0.4} />
        <Kid t={t} id={t < snap ? 'sahilsure' : 'sahildrip'} x={1690} y={1024} gh={G} mood={t < snap ? 'worry' : 'shock'} was={t < snap ? 'happy2' : 'shock'} since={wd(6, 'thousand')} lx={t < snap ? -0.9 : -0.9} ly={t < snap ? -0.2 : t < land ? -0.5 : 0.6} />
        {t < land && <Slate x={SLX} y={SLY} n="9000" a={mix(0, -24, pr(t, snap, snap + 0.2, back)) + boing(t, snap, 2, 3) * 8 + f * 60} drop={drop} />}
        {t >= land && <g transform="translate(280 1016) rotate(3) scale(1 .5)"><rect x={-132} y={-60} width={264} height={120} rx={14} fill="#c98647" stroke={LINE} strokeWidth={8} /><rect x={-112} y={-44} width={224} height={88} fill="#3d5168" stroke={LINE} strokeWidth={5} /><path d="M-40 -44L-10 0L-30 44M-10 0L60 20" stroke="#dfe7ee" strokeWidth={6} fill="none" /></g>}
        <Dust t={t} a={land} x={280} y={1010} r={170} />
      </Set>
    </g>
  );
};

/* 7 ---- sploosh */
const S7: React.FC<T> = ({t}) => {
  const a = START(7), sp = wd(7, 'Sploosh'), off = wd(7, 'Mango') - 0.12, face = wd(7, 'Sahil'), pud = wd(7, 'pudding');
  const lean = pr(t, a, a + 0.42, back), foamed = t > sp + 0.3, v = knock(cam(t, [[a, 1330, 700, 1.38], [sp, 1330, 710, 1.45], [off, 1420, 740, 1.55], [face, 1420, 740, 1.6], [pud + 0.5, 1430, 740, 1.72]]), t, sp, 26, 0.6);
  return (
    <g>
      <Paint />
      <Set id="pavilion" v={v}>
        <Machine t={t} shutter look={[0.8, 0.7]} mouth={t < sp ? 'o' : 'smile'} brow={t < sp ? 1 : 0.2} horn={null} />
        <Kid t={t} id={foamed ? 'sahildrip' : 'sahilturn'} x={1230} y={1034} gh={G + 40} mood={foamed ? (t > pud - 0.25 ? 'laugh' : 'shock') : 'worry'} was={foamed ? 'shock' : 'worry'} since={pud - 0.25} lx={foamed ? 0 : 0.8} ly={foamed ? 0 : -0.8} />
        {foamed && <><Puddle t={t} x={1230} y={1052} w={330} seed={2} /><Pudding t={t} id="sahildrip" x={1230} y={1034} gh={G + 40} face={pr(t, face - 0.1, face + 0.42)} eyes={1} lx={t > off + 0.9 ? 1 : 0} cherry={pr(t, pud - 0.3, pud + 0.02, ei)} /></>}
        <Trumpet x={1370} y={520} px={mix(1560, 1400, lean)} py={mix(330, 470, lean) - 30 * pr(t, off, off + 0.5)} a={mix(-20, 142, lean)} s={1.25} sq={-0.5 * bump(t, sp - 0.3, sp) + boing(t, sp, 5, 4) * 0.5} />
        <Potli t={t} x={1740} y={1042} s={1.0} flip lid={0.52} lx={t > face ? 0 : -0.3} wing2={172} hold2={<Umbrella s={1.5} o={1} a={sn(t, 3) * 3 + boing(t, sp, 4, 3) * 12} />} sq={0.05 * bump(t, a + 0.2, sp)} />
        {foamed && [[1480, 900], [1530, 1046], [1820, 1040], [960, 1050]].map(([x, y], i) => <Blob key={i} t={t} seed={i} d={[[x, y, 26], [x + 30, y + 6, 18]]} />)}
        {foamed && t > off + 0.8 && <Blob t={t} d={[[1352, 512 + 40 * ((t * 0.8) % 1), 20 * (1 - ((t * 0.8) % 1))]]} />}
      </Set>
      <FoamWall t={t} p={cl((t - sp) / 0.26)} off={ei(cl((t - off) / 0.95))} />
      {between(t, sp + 0.12, off + 0.4) && <Pop t={t} a={sp + 0.12} b={off + 0.4} x={960} y={540} s={260} c="#ff6b4a" edge="#fffdf0" r={-6}>SPLOOSH!</Pop>}
    </g>
  );
};

const Flag: React.FC<{c: string; c2: string; w: number}> = ({c, c2, w}) => (
  <g stroke={LINE} strokeWidth={6} strokeLinejoin="round"><path d="M0 24V-120" strokeWidth={11} strokeLinecap="round" /><path d="M0 24V-120" stroke="#e8bf7d" strokeWidth={5} /><path d={`M4 -118Q46 ${-134 + w} 100 -116V-42Q50 ${-58 + w} 4 -42Z`} fill={c} /><path d={`M4 -118L100 -42V-116Z`} fill={c2} strokeWidth={3} /></g>
);
/* 8 ---- Pihu guesses small; three ways to be ignored */
const S8: React.FC<T> = ({t}) => {
  const hun = wd(8, 'One', 3), n100 = wd(8, 'hundred'), six = wd(8, 'Six') - 0.06, did = wd(8, 'Did') - 0.05, up = wd(8, 'hear') + 0.1, clear = 1;
  if (t >= six) {
    const q = {t, x: 880, s: 1.1};
    return (
      <g>
        <Paint />
        <Behind t={t} v={cam(t, [[six, 960, 560, 1.03], [up + 0.6, 960, 560, 1.1]])} foam={!!clear} left={{id: 'sahildrip', mood: 'calm', lx: 0.1, ly: -0.8}} right={{id: 'pihuhips', mood: 'sly', lx: -0.1, ly: -0.8, seed: 0.9}} ry={1190}>
          {t < did ? (
            <g>
              <Potli {...q} y={985} beak={-2} open={0.34 + 0.12 * Math.sin(t * 22)} lid={0.1} lx={0.3} wing={40} wing2={112} neck={-6} up={14 * Math.abs(Math.sin(t * 11))} />
              <g transform={`translate(1236 ${646 + 5 * Math.sin(t * 22) - 14 * Math.abs(Math.sin(t * 11))}) rotate(-6)`} stroke={LINE} strokeWidth={7} strokeLinejoin="round"><path d="M-70 -22L110 -86V86L-70 22Z" fill="#fff6e0" /><path d="M-40 -33L0 -47V47L-40 33ZM44 -63L80 -75V75L44 63Z" fill={CORAL} strokeWidth={4} /><ellipse cx={110} rx={24} ry={86} fill="#c9493b" /></g>
              {[0, 1, 2].map((i) => { const p = (t * 1.8 + i / 3) % 1; return <path key={i} d={`M${1390 + p * 70} ${640 - 60 - p * 40}Q${1424 + p * 90} 636 ${1390 + p * 70} ${640 + 60 + p * 40}`} fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={1 - p} />; })}
            </g>
          ) : t < up ? (
            <Potli {...q} y={985} lid={0.2} beak={24} wing={84 + 26 * Math.sin((t - did) * 15)} wing2={152 - 24 * Math.sin((t - did) * 15)} hold={<Flag c="#f0523d" c2="#ffd23a" w={Math.sin(t * 20) * 16} />} hold2={<Flag c="#2f8fd0" c2="#fff6e0" w={Math.cos(t * 20) * 16} />} />
          ) : (
            <Potli {...q} y={mix(660, 582, cl((t - up) / 0.12))} x={900} a={180 + 5 * Math.sin((t - up) * 9)} shadow={false} flip lid={0.4} beak={24} wing={70 + 30 * Math.sin(t * 14)} wing2={70 + 30 * Math.cos(t * 14)} lx={0} />
          )}
        </Behind>
      </g>
    );
  }
  const v = cam(t, [[START(8), 420, 690, 1.75], [wd(8, 'picks') - 0.1, 420, 690, 1.8], [wd(8, 'one', 1) + 0.1, 715, 660, 1.22], [hun - 0.3, 715, 660, 1.22], [hun + 0.05, 440, 590, 1.9], [six, 440, 585, 1.92]]);
  return (
    <g>
      <Paint />
      <Set id="pavilion" v={v}>
        <Machine t={t} rounds={SECOND} look={t < hun - 0.2 ? [-0.4, 0.8] : [-1, 0]} mouth="calm" brow={t > hun ? 0.9 : 0} />
        <Slate x={420} y={SLY - 20} n="100" p={cl((t - hun) / 0.3)} a={boing(t, n100 + 0.2, 1.2, 2) * 6} drop={-520 * (1 - pr(t, wd(8, 'one') - 0.25, wd(8, 'one') + 0.15, back))} />
        <Kid t={t} id="sahildrip" x={128} y={1024} gh={G} mood={t < wd(8, 'big') + 0.6 ? 'worry' : 'calm'} lx={0.9} />
        <Puddle t={t} x={130} y={1044} w={250} /><Pudding t={t} id="sahildrip" x={128} y={1024} gh={G} />
        <Kid t={t} id={t < wd(8, 'She') - 0.1 ? 'pihuhips' : 'pihupick'} x={t < wd(8, 'She') - 0.1 ? 420 : 375} y={1024} gh={G} mood={t > hun ? 'happy' : 'sly'} was="sly" since={hun} lx={t < wd(8, 'She') - 0.1 ? -0.8 : 0.6} ly={t < wd(8, 'She') ? 0 : -0.4} lean={2.5 * bump(t, wd(8, 'one'), wd(8, 'one') + 0.4) + 2 * bump(t, n100 - 0.1, n100 + 0.4)} seed={0.8} />
      </Set>
    </g>
  );
};

/* 9 ---- stuck again; two puddings */
const Chair: React.FC<{x: number; y: number; a: number}> = ({x, y, a}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(1.5)`} stroke={LINE} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round"><path d="M-70 60L60 -80M-50 -20L70 60M-70 60" stroke="#c98647" strokeWidth={13} fill="none" /><path d="M-70 60L60 -80M-50 -20L70 60" fill="none" /><path d="M60 -80Q30 10 -46 -16L-34 -30Q24 -16 44 -84Z" fill="#fff6e0" /><path d="M54 -58Q34 -8 0 -8L2 -20Q26 -24 40 -66Z" fill={CORAL} strokeWidth={4} /></g>
);
const S9: React.FC<T> = ({t}) => {
  const st = wd(9, 'Stuck'), oh = wd(9, 'Oh') - 0.1, um = wd(9, 'The') - 0.05, sp = wd(9, 'Sploosh'), two = wd(9, 'Two'), pu = wd(9, 'puddings');
  if (t < oh) {
    const hm = pr(t, st + 0.3, st + 0.55, back);
    return (
      <g>
        <Paint />
        <Set id="pavilion" v={cam(t, [[START(9), 1000, 660, 1.5], [st, 1000, 655, 1.52], [st + 0.5, 1000, 610, 1.25], [oh, 1000, 610, 1.25]])}>
          <Machine t={t} rounds={SECOND} look={hm > 0 ? [0, 0.1] : eyesOn(t, SECOND)} mouth={hm > 0 ? 'cross' : 'smile'} brow={hm * 1.3} brow2={hm * 0.4} glow={hm * 0.8} horn={{px: 1560, py: 330, a: -20 + 20 * hm}} />
          {/* watch the corner */}
          <Potli t={t} x={1610} y={1008} s={0.66} flip lid={0.5} lx={0} wing2={172} hold2={<Umbrella s={1.6} o={pr(t, wd(9, 'one') - 0.1, wd(9, 'one') + 0.1, back)} a={sn(t, 3) * 3} />} />
        </Set>
      </g>
    );
  }
  const grow = pr(t, um + 0.2, sp - 0.12, back), foamed = t > sp + 0.24, off = two - 0.2, ch = cl((t - sp - 0.1) / 0.9);
  const v = knock(cam(t, [[oh, 1040, 730, 1.9], [um, 1040, 730, 1.95], [um + 0.3, 1330, 690, 1.42], [sp, 1300, 690, 1.4], [two, 1200, 730, 1.5], [pu + 0.6, 1080, 750, 1.75]]), t, sp, 34, 0.7);
  const m = (s: 'a' | 'b') => (foamed ? (t > pu ? 'laugh' : 'shock') : t < um ? (s === 'a' ? 'worry' : 'shock') : 'shock') as Act['mood'];
  return (
    <g>
      <Paint />
      <Set id="pavilion" v={v}>
        <Machine t={t} shutter look={[0.8, 0.8]} mouth={t < sp ? 'o' : 'smile'} brow={1} horn={null} shake={between(t, um + 0.2, sp) ? 1 : 0} />
        <Kid t={t} id="sahildrip" x={900} y={1034} gh={G + 40} mood={m('a')} was="shock" since={pu} lx={foamed ? 0 : 0.6} ly={t > um && !foamed ? -0.8 : 0} seed={0.3} />
        <Puddle t={t} x={900} y={1052} w={330} seed={2} /><Pudding t={t} id="sahildrip" x={900} y={1034} gh={G + 40} seed={1} />
        <Kid t={t} id="pihudrip" x={1185} y={1034} gh={G + 40} mood={m('b')} was="shock" since={pu} lx={foamed ? 0 : 0.4} ly={t > um && !foamed ? -0.8 : 0} seed={0.8} />
        {foamed && <><Puddle t={t} x={1190} y={1052} w={340} seed={7} /><Pudding t={t} id="pihudrip" x={1185} y={1034} gh={G + 40} seed={3} cherry={pr(t, pu - 0.25, pu + 0.03, ei)} /></>}
        <Trumpet x={1370} y={520} px={mix(1560, 1340, grow)} py={mix(330, 440, grow)} a={mix(0, 140, grow)} s={mix(1, 2, grow)} sq={-0.6 * bump(t, sp - 0.24, sp) + boing(t, sp, 5, 4) * 0.5} />
        <Potli t={t} x={1700} y={1042} s={0.95} flip lid={0.52} lx={0} wing2={172} hold2={<Umbrella s={1.5} o={1} a={sn(t, 3) * 3 + boing(t, sp, 4, 3) * 14} />} />
      </Set>
      <FoamWall t={t} p={cl((t - sp) / 0.24)} off={ei(cl((t - off) / 0.62))} />
      {ch > 0 && ch < 1 && <Chair x={mix(1500, 1760, ch)} y={mix(760, 170, Math.sin(ch * Math.PI)) + ch * ch * 700} a={-50 * ch + sn(t, 0.7) * 16} />}
      {between(t, sp, two + 0.24) && <Pop t={t} a={sp} b={two + 0.24} x={900} y={620} s={220} c="#ff6b4a" edge="#fffdf0" r={5}>SPLOOSH!</Pop>}
    </g>
  );
};

/* 10 ---- different digits, same ending */
const S10: React.FC<T> = ({t}) => {
  const dif = wd(10, 'Different') - 0.14, same = wd(10, 'same'), who = wd(10, 'been') - 0.1, slow = wd(10, 'Slowly') - 0.14, s1 = wd(10, 'they'), s2 = wd(10, 'turn'), eye = wd(10, 'round') + 0.12;
  if (between(t, dif, who)) {
    const go = same - 0.28, out = same + 0.12, stop = pr(t, out, out + 0.4);
    const set = (n: string, d: number, a: number) => [...n].map((q, i) => {
      const x0 = 960 + d * 575 + (i - 1.5) * 152, y0 = 300 + (d < 0 ? i : 3 - i) * 40 - 20, w = d < 0 ? 3 - i : i, p = cl((t - go - w * 0.06) / 0.34);
      const pop = popIn(t, a + i * 0.07, 0.3);
      return p < 1 && <Buoy key={d + '' + i} x={mix(x0, 960 + d * 60, ei(p))} y={mix(y0, 520, ei(p))} r={72} d={q} k={pop} a={d * -300 * ei(p)} />;
    });
    return (
      <g>
        <Paint />
        <Set id="pier" v={cam(t, [[dif, 960, 540, 1.02], [who, 960, 560, 1.07]])} blur={0.85}>
          {[-1, 1].map((d) => <g key={d} stroke={LINE} strokeLinejoin="round"><path d={`M${960 + d * 860} 330L${960 + d * 120} 538V590L${960 + d * 860} 384Z`} fill="#c98647" strokeWidth={8} /><path d={`M${960 + d * 860} 330L${960 + d * 120} 538`} stroke="#ffe1a8" strokeWidth={6} /><path d={`M${960 + d * 700} 432V980M${960 + d * 330} 535V980`} strokeWidth={34} /><path d={`M${960 + d * 700} 432V980M${960 + d * 330} 535V980`} stroke="#c98647" strokeWidth={20} /></g>)}
          {set('8935', -1, dif + 0.08)}{set('1135', 1, wd(10, 'digits'))}
          <g stroke={LINE} strokeWidth={9} strokeLinejoin="round" transform={`translate(960 640) scale(${1 + boing(t, same, 4, 5) * 0.06})`}><path d="M-190 -120H190L96 24V74H-96V24Z" fill="url(#mBrass)" /><ellipse cy={-120} rx={190} ry={34} fill="#8a4a1c" /><path d="M-130 -70L-72 16" stroke="#fff6cf" strokeWidth={12} strokeLinecap="round" /></g>
          <rect x={560} y={905} width={800} height={52} rx={20} fill="#c98647" stroke={LINE} strokeWidth={8} /><path d="M640 957V1000M1280 957V1000" stroke={LINE} strokeWidth={34} /><path d="M640 960V996M1280 960V996" stroke="#c98647" strokeWidth={20} />
          {stop > 0 && <Glow x={960} y={830} r={440} c="#fff3a0" o={stop * 0.9} />}
          {[...MAGIC].map((q, i) => { const a = out + i * 0.07, p = cl((t - a) / 0.22); return p > 0 && <Buoy key={i} x={mix(960, 960 + (i - 1.5) * 182, eo(p))} y={mix(700, 822, p * p) - bump(t, a + 0.22, a + 0.42) * 30} r={mix(40, 84, p)} d={q} sq={bump(t, a + 0.2, a + 0.34) * 0.2} />; })}
        </Set>
      </g>
    );
  }
  if (t >= slow) {
    const p1 = pr(t, s1 - 0.1, s1 + 0.5), p2 = pr(t, s2 - 0.1, s2 + 0.5), L1 = p1 < 0.5, L2 = p2 < 0.5, thin = (p: number) => 1 - 0.16 * Math.sin(p * Math.PI);
    const v = cam(t, [[slow, 960, 590, 1.06], [s2 + 0.2, 960, 590, 1.1], [eye - 0.05, 950, 600, 1.35], [eye + 0.75, 950, 610, 2.15]]), wake = pr(t, eye, eye + 0.16, back);
    const pudding = (id: string, x: number, seed: number, p: number, lx: number, flip = false) => (
      <g transform={`translate(${x} 0) scale(${thin(p)} 1) translate(${-x} 0)`}><Kid t={t} id={id} x={x} y={1130} gh={980} mood={p > 0.5 ? 'shock' : 'calm'} lx={lx} ly={p > 0.5 ? -0.2 : 0} seed={seed} shadow={false} flip={flip} /><Pudding t={t} id={id} x={x} y={1130} gh={980} seed={seed * 9} flip={flip} /></g>
    );
    return (
      <g>
        <Paint />
        <Set id="pier" v={v}>
          <SeaLife t={t} />
          <Potli t={t} x={920} y={962} s={1.0} lid={mix(1, 0.3, wake)} lid2={1} lx={0} beak={62} neck={8 + sn(t, 3.2) * 2} wing={30} wing2={26} brow={wake * 0.7} puff={0.5 + 0.5 * sn(t, 2.4)} />
          {t < eye && <circle cx={1105} cy={790} r={14 + 20 * Math.abs(sn(t, 2.8))} fill="#e8f8ff" stroke="#7fb6d6" strokeWidth={5} opacity={0.9} />}
          {pudding(L1 ? 'sahildrip' : 'sahilturn', 440, 0.3, p1, L1 ? pr(t, slow, slow + 0.4) : 0.8)}
          {pudding(L2 ? 'pihudrip' : 'pihuturn', 1450, 0.8, p2, L2 ? -pr(t, slow, slow + 0.4) : -0.8, !L2)}
        </Set>
      </g>
    );
  }
  const z = t < dif, ask = t >= who;
  return (
    <g>
      <Paint />
      <Set id="pavilion" v={z ? cam(t, [[START(10), 1080, 750, 1.75], [dif, 1090, 740, 2.0]]) : cam(t, [[who, 1045, 730, 1.95], [slow, 1045, 725, 2.15]])}>
        <Machine t={t} shutter look={[0.3, 1]} mouth="calm" />
        {(['sahildrip', 'pihudrip'] as const).map((id, i) => <g key={id}><Kid t={t} id={id} x={i ? 1185 : 900} y={1034} gh={G + 40} mood={z ? (t > wd(10, 'Wait') ? 'shock' : 'laugh') : t > wd(10, 'day') - 0.1 ? 'shock' : 'calm'} was={z ? 'laugh' : 'calm'} since={z ? wd(10, 'Wait') : wd(10, 'day') - 0.1} lx={ask ? (t > wd(10, 'day') ? 0 : i ? -0.9 : 0.9) : 0} ly={0} seed={0.3 + i * 0.5} /><Puddle t={t} x={i ? 1190 : 900} y={1052} w={330} seed={2 + i * 5} /><Pudding t={t} id={id} x={i ? 1185 : 900} y={1034} gh={G + 40} seed={1 + i * 2} /></g>)}
      </Set>
    </g>
  );
};

/* 11 ---- inside the machine: the number that makes itself */
const Cog: React.FC<{x: number; y: number; r: number; a: number; c?: string}> = ({x, y, r, a, c = '#a9dcec'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>{[...Array(12)].map((_, i) => <rect key={i} x={-r * 0.12} y={-r * 1.16} width={r * 0.24} height={r * 0.3} rx={r * 0.05} fill={c} transform={`rotate(${i * 30})`} />)}<circle r={r} fill={c} /><circle r={r * 0.62} fill="#d9f4fb" /><circle r={r * 0.2} fill={c} />{[0, 60, 120].map((q) => <rect key={q} x={-r * 0.07} y={-r * 0.7} width={r * 0.14} height={r * 1.4} fill={c} transform={`rotate(${q})`} />)}</g>
);
const S11: React.FC<T> = ({t}) => {
  const inn = wd(11, 'Shuffle') - 0.28, own = wd(11, "Potli's"), top = ['seven', 'six', 'four', 'one'].map((w) => wd(11, w)), low = [wd(11, 'one', 2), wd(11, 'four', 2), wd(11, 'six', 2), wd(11, 'seven', 2)];
  const out = [wd(11, 'six', 3), wd(11, 'one', 3), wd(11, 'seven', 3), wd(11, 'four', 3)], take = wd(11, 'take'), is = wd(11, 'is'), self = wd(11, 'itself') - 0.42;
  const stuck = wd(11, 'stuck');
  if (t < inn) {
    const o = pr(t, stuck + 0.2, inn - 0.1);
    return (
      <g>
        <Paint />
        <Set id="pavilion" v={cam(t, [[START(11), 960, 540, 1.1], [stuck, 960, 520, 1.25], [inn - 0.5, 960, 560, 1.4], [inn, 960, 690, 4.4]])}>
          <Machine t={t} look={t < stuck ? [0, 0.1] : [0.05, 1]} mouth={t < stuck ? 'flat' : 'o'} brow={0.4 + 0.8 * o} brow2={-0.3} hat={{x: 0, y: 0, a: -8 + 5 * sn(t, 1)}} shake={bump(t, stuck, stuck + 0.6)} glow={0.5} rounds={SECOND}
            over={<g><g opacity={cl(o * 4)}><rect x={574} y={474} width={772} height={436} rx={12} fill="url(#wIn)" stroke={LINE} strokeWidth={7} /><Cog x={760} y={690} r={150} a={t * 40} c="#f2c65a" /><Cog x={1030} y={640} r={110} a={-t * 54 + 12} c="#f08a72" /><Cog x={1230} y={740} r={120} a={t * 50} c="#5fc3cf" /></g><g transform={`translate(574 474) scale(${1 - o} 1)`}><rect width={772} height={436} rx={12} fill="url(#mCream)" stroke={LINE} strokeWidth={7} opacity={cl(o * 20)} /></g></g>} />
        </Set>
      </g>
    );
  }
  const N = MAGIC, big = turn(N).big, small = turn(N).small, r = 58, LX = 345, RX = 1575, sx = (c: number, i: number, g = 124) => c + (i - 1.5) * g, TY = 300, LY = 520, SY = 410;
  // the way home: down on the right, along the bottom, up on the left
  const path = (p: number): [number, number] => { const q = cl(p); const P = [[RX, SY], [RX + 60, 960], [LX - 60, 960], [LX, SY]], u = 1 - q; return [0, 1].map((k) => u ** 3 * P[0][k] + 3 * u * u * q * P[1][k] + 3 * u * q * q * P[2][k] + q ** 3 * P[3][k]) as [number, number]; };
  const ride = eio(cl((t - self) / 0.95)), press = bump(t, is - 0.2, is + 0.2), gone = pr(t, self - 0.05, self + 0.1), T0 = 0.24;
  const v = cam(t, [[inn, 960, 520, 1.35], [inn + 0.5, 960, 530, 1.0], [self, 960, 535, 1.0], [self + 1.2, 960, 540, 1.02]]);
  const copy = (row: string, n: string, times: number[], y: number, up: boolean) => {
    const ord = [0, 1, 2, 3].sort((a, b) => (up ? 1 : -1) * (+N[a] - +N[b]));
    return ord.map((k, j) => { const p = cl((t - times[j] + T0) / T0), e = eio(p); return p > 0 && <Buoy key={row + j} x={mix(sx(LX, k), sx(960, j, 132), e)} y={mix(SY, y + (up ? -press : press) * 12, e) - Math.sin(p * Math.PI) * 60} r={r} d={n[j]} k={1 - gone} a={(1 - p) * -200} sq={p >= 1 ? bump(t, times[j], times[j] + 0.16) * 0.2 : 0} />; });
  };
  return (
    <g>
      <Paint />
      <rect width={1920} height={1080} fill="url(#wIn)" />
      <g transform={`translate(960 540) scale(${v.z}) translate(${-v.cx} ${-v.cy})`}>
        <g opacity={0.6}><Cog x={150} y={140} r={210} a={t * 16} /><Cog x={960} y={-40} r={190} a={-t * 18} /><Cog x={1790} y={130} r={230} a={t * 14} /><Cog x={1780} y={900} r={170} a={-t * 20} c="#f8dc9a" /><Cog x={140} y={930} r={180} a={t * 20} c="#f9c4b4" /></g>
        <Cog x={960} y={1010} r={190} a={-t * 40} c="#f2c65a" />
        {/* the loop */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {[[34, LINE], [22, '#e8b548'], [6, '#fff3c0']].map(([w, c]) => <g key={w} stroke={c as string} strokeWidth={w}><path d={`M${RX} ${SY + 76}C${RX + 60} ${1000} ${LX - 60} ${1000} ${LX} ${SY + 76}`} /><path d={`M${LX + 200} ${SY + 74}C600 ${SY + 60} 620 ${TY + 66} 690 ${TY + 66}H1230M${LX + 200} ${SY + 74}C600 ${SY + 90} 620 ${LY + 66} 690 ${LY + 66}H1230`} /><path d={`M${RX - 200} ${SY + 74}C1310 ${SY + 60} 1300 ${TY + 66} 1230 ${TY + 66}M${RX - 200} ${SY + 74}C1310 ${SY + 90} 1300 ${LY + 66} 1230 ${LY + 66}`} /></g>)}
        </g>
        {[LX, RX].map((x) => <g key={x}><rect x={x - 258} y={SY + 54} width={516} height={42} rx={18} fill="url(#mCoral)" stroke={LINE} strokeWidth={7} /></g>)}
        {[...N].map((d, i) => { const l = Math.max(low[small.indexOf(d)], top[big.indexOf(d)]) - T0; return t < l && <Buoy key={'n' + i} x={sx(LX, i)} y={SY - bump(t, own + 0.1 * i, own + 0.1 * i + 0.3) * 40} r={r} d={d} k={popIn(t, inn + 0.16 + i * 0.07)} />; })}
        {copy('t', big, top, TY, false)}{copy('l', small, low, LY, true)}
        {t > take && <g transform={`translate(722 ${SY}) scale(${popIn(t, take) * (1 - gone)})`} data-sign="-"><circle r={46} fill="url(#mBrass)" stroke={LINE} strokeWidth={7} /><path d="M-22 0H22" stroke="#5c2a12" strokeWidth={14} strokeLinecap="round" /></g>}
        {t > is && <g transform={`translate(1292 ${SY}) scale(${popIn(t, is) * (1 - gone)})`} data-sign="="><circle r={46} fill="url(#mBrass)" stroke={LINE} strokeWidth={7} /><path d="M-21 -12H21M-21 12H21" stroke="#5c2a12" strokeWidth={12} strokeLinecap="round" /></g>}
        {/* he walks on the cog as if it were a promenade, then takes the ride */}
        {ride <= 0 && (() => { const j = eio(cl((t - self + 0.42) / 0.42)), w = Math.sin(t * 9); return <Potli t={t} x={mix(960, RX, eo(j))} y={mix(812, SY - 46, ei(j))} s={mix(0.5, 0.72, j)} flip={j > 0.5} shadow={false} sit={j > 0.6 ? 1 : 0} a={3 * w} up={5 * Math.abs(w)} lid={0.5} lx={0} wing={34 + 100 * Math.sin(j * Math.PI)} />; })()}
        {/* the answer comes out, and rides home to where it began, with a passenger */}
        {[...N].map((d, i) => {
          const p = cl((t - out[i] + 0.2) / 0.2);
          if (p <= 0) return null;
          const off = (i - 1.5) * 124, e = ride, [px, py] = path(e), flat = Math.min(1, Math.abs(e - 0.5) * 0 + 1);
          return <Buoy key={'o' + i} x={e > 0 ? px + off * flat : mix(1292, sx(RX, i), p)} y={e > 0 ? py + Math.sin(e * Math.PI) * Math.abs(i - 1.5) * -6 : mix(SY, SY, p) - Math.sin(p * Math.PI) * 60} r={r * (0.5 + 0.5 * p)} d={d} a={0} sq={bump(t, out[i], out[i] + 0.16) * 0.2} glow={bump(t, self - 0.3, self + 1.6)} />;
        })}
        {ride > 0 && (() => { const [px, py] = path(ride); return <Potli t={t} x={px} y={py - 46} s={0.72} flip shadow={false} sit={1} lid={0.55} lx={0} beak={22} wing={150 + 20 * Math.sin(t * 14)} wing2={150 - 20 * Math.sin(t * 14)} a={sn(t, 0.6) * 4} />; })()}
      </g>
      <Motes t={t} n={26} c="#ffffff" o={0.8} r={6} />
    </g>
  );
};

/* 12 ---- four sevens, and a hiccup */
const S12: React.FC<T> = ({t}) => {
  const four = wd(12, 'four'), no = wd(12, 'nothing'), hic = wd(12, 'Hic'), dig = wd(12, 'digits'), must = wd(12, 'not'), end = wd(12, 'same', 2);
  const v = knock(knock(cam(t, [[START(12), 700, 680, 1.24], [four, 740, 700, 1.3], [wd(12, 'Biggest') - 0.1, 960, 655, 1.62], [no + 0.5, 960, 655, 1.62], [hic - 0.4, 960, 570, 1.04], [LE(12) + 0.4, 960, 570, 1.06]]), t, hic, 24, 0.5), t, must, 16, 0.4);
  const h = cl((t - hic) / 0.95), hop = h > 0 && h < 1 ? Math.sin(h * Math.PI) : 0, wait = pr(t, no + 0.7, hic - 0.1);
  const again = [0, 1, 2, 3].map((i) => {
    const a = dig - 0.1 + i * 0.05, b = must + i * 0.03;
    if (t < a) return null;
    const p = cl((t - a) / 0.26), d = t - b, y = t < b ? mix(SEAT - 520, SEAT, p * p) : SEAT - 1500 * d + 1900 * d * d, x = t < b ? BX[i] : BX[i] + (i + 0.2) * 260 * d;
    return y < 1200 && <Buoy key={i} x={x} y={y} r={BR} d="7" a={t < b ? 0 : (i - 1.5) * 500 * d} sq={t < b ? bump(t, a + 0.24, a + 0.4) * 0.25 + 0.3 * pr(t, b - 0.14, b) : -0.1} />;
  });
  return (
    <g>
      <Paint />
      <Set id="pavilion" v={v}>
        <Machine t={t} rounds={SEVENS} hide={t > hic ? 1 : 0} look={t < no ? eyesOn(t, SEVENS) : t < hic - 0.15 ? [0, 1] : t > must ? [0.8, -0.8] : [0, 0]} mouth={t < no + 0.3 ? 'smile' : t < hic - 0.15 ? 'flat' : t < hic + 0.4 ? 'o' : 'cross'} brow={t < no ? 0.2 : t < hic ? mix(0.2, 1.3, wait) : t > dig ? -0.7 : 1.4}
          sq={0.08 * wait * (t < hic ? 1 : 0) - boing(t, hic, 3, 4) * 0.16 + (t > must - 0.15 ? -boing(t, must, 3, 4) * 0.1 : 0)} big={bump(t, wd(12, 'Biggest'), wd(12, 'smallest'))} small={bump(t, wd(12, 'smallest'), wd(12, 'same') + 0.3)}
          hat={{x: 0, y: -190 * hop, a: h >= 1 ? 14 : 360 * h}} horn={{px: 1560, py: 330, a: -20 - boing(t, hic, 3) * 30}} over={again} />
        {t > hic && t < hic + 1.2 && [0, 1, 2, 3].map((i) => { const d = t - hic; return <Buoy key={i} x={BX[i] + (i + 0.2) * 260 * d} y={SEAT - 1250 * d + 1700 * d * d} r={BR} d="0" a={(i - 1.5) * 420 * d} />; })}
        <Kid t={t} id={t > no + 0.4 ? 'sahildrip' : 'sahilsure'} x={185} y={1024} gh={G} mood={t > must ? 'happy' : t > no + 0.4 ? 'shock' : 'sly'} lx={0.8} ly={-0.3} dip={0.05 * bump(t, hic, hic + 0.3)} />
        <Potli t={t} x={1760} y={1034} s={0.7} flip lid={0.55} lx={t > hic ? 0 : -0.7} up={90 * bump(t, hic, hic + 0.45)} />
      </Set>
      {between(t, hic + 0.02, dig) && <Pop t={t} a={hic + 0.02} b={dig} x={330} y={330} s={160} c="#ffd23a" r={-8}>HIC!</Pop>}
    </g>
  );
};

/* 13 ---- every other start sails to the middle */
const PX = 960, PY = 640, rx = (n: number) => 215 + n * 92, ry = (n: number) => rx(n) * 0.47;
const ring = (n: number, a: number): [number, number] => [PX + rx(n) * Math.cos((a * Math.PI) / 180), PY + ry(n) * Math.sin((a * Math.PI) / 180)];
const WAIT: Record<string, number> = {'2026': 15, '2111': 152, '5355': 112, '4321': 213, '2246': 42, '2358': 92}, TOUR = [216, 250, 285, 322, 356, 330, 292, 270];
const SAIL = ['#fffdf4', '#fff3c9', '#ffe6df', '#e3f5ff', '#e9f8e0', '#f3e9ff', '#fff0d8'];
const Boat: React.FC<{t: number; x: number; y: number; n: string; c: number; s?: number; k?: number}> = ({t, x, y, n, c, s = 1, k = 1}) => (
  <g transform={`translate(${x} ${y + sn(t, 2.6, c * 0.2) * 3}) rotate(${sn(t, 3.4, c * 0.3) * 1.6}) scale(${s * k})`} stroke={LINE} strokeWidth={5} strokeLinejoin="round" data-boat={n}>
    <ellipse cx={0} cy={26} rx={78} ry={10} fill="#fff" stroke="none" opacity={0.55} />
    <path d="M0 0V-104" strokeWidth={9} /><path d="M-76 -96Q0 -84 76 -96V-24Q0 -10 -76 -24Z" fill={SAIL[c]} /><path d="M0 -104L26 -114L0 -122Z" fill={CORAL} strokeWidth={3.5} />
    <g stroke="none"><Txt x={0} y={-39} s={52} c="#1d2f4d">{n}</Txt></g>
    <path d="M-66 -6H66Q58 26 34 26H-34Q-58 26 -66 -6Z" fill={['#e4583f', '#2f8fd0', '#f2a81d', '#3fae7a', '#8a7bd8', '#e0578f', '#23a5a5'][c]} /><path d="M-60 3H60" stroke="#fff" strokeWidth={4} opacity={0.6} />
  </g>
);
const S13: React.FC<T> = ({t}) => {
  const keep = wd(13, 'Keep') - 0.14, start = wd(13, 'start') + 0.2, sev = wd(13, 'turns'), few = wd(13, 'or'), mag = wd(13, 'magic') - 0.25;
  if (t >= keep) {
    const zero = wd(13, 'zero'), seat = wd(13, 'seat'), go = zero + 0.42, snap = pr(t, zero, zero + 0.25, back), smug = pr(t, seat - 0.1, seat + 0.15);
    const R: Round[] = [ZERO[0], {n: ZERO[0] && turn(ZERO[0].n).out, top: [go, go + 0.09, go + 0.18, 1e9], low: [1e9, go + 0.14, go + 0.23, go + 0.32], press: 1e9, out: [1e9, 1e9, 1e9, 1e9]}];
    return (
      <g>
        <Paint />
        <Set id="pavilion" v={cam(t, [[keep, 960, 665, 1.6], [zero, 960, 680, 1.65], [seat, 930, 720, 1.95], [LE(13) + 0.4, 910, 740, 2.1]])}>
          <Machine t={t} rounds={R} look={[-0.2, 1]} mouth="smile" over={
            <g>
              {/* the zero stays: a safety belt, and a very pleased face */}
              <g transform={`translate(${BX[0]} ${SEAT})`} stroke={LINE} strokeLinecap="round" strokeLinejoin="round">
                {t > keep + 0.45 && [-1, 1].map((d) => <g key={d} transform={`translate(${d * 21} ${-BR - 6}) scale(${popIn(t, keep + 0.45)})`}><circle r={17} fill="#fff" strokeWidth={4.5} /><circle cx={smug > 0.5 ? 0 : 5} cy={1} r={6.5} fill={LINE} stroke="none" /><path d={`M-17 ${-3 + 0}A17 17 0 0 1 17 -3Z`} fill="#cbbdf5" strokeWidth={4} opacity={smug} /></g>)}
                <g opacity={cl(snap * 3)}><path d={`M-66 ${mix(-60, 40, snap)}Q0 ${mix(-40, 66, snap)} 66 ${mix(-60, 40, snap)}`} fill="none" strokeWidth={27} /><path d={`M-66 ${mix(-60, 40, snap)}Q0 ${mix(-40, 66, snap)} 66 ${mix(-60, 40, snap)}`} fill="none" stroke={CORAL} strokeWidth={17} /><rect x={-17} y={mix(-66, 38, snap)} width={34} height={30} rx={6} fill="url(#mBrass)" strokeWidth={4.5} /></g>
              </g>
            </g>
          } />
        </Set>
      </g>
    );
  }
  // seven turns of the boat that needs most; the others wait in their rings
  const step = (sev - start) / 6.4, k = cl((t - start) / step, 0, 7), i = Math.min(6, Math.floor(k)), p = eio(cl((k - i) / 0.62));
  const p0 = k >= 7 ? ring(0, TOUR[7]) : ring(7 - i, TOUR[i]), p1 = ring(Math.max(0, 6 - i), TOUR[Math.min(7, i + 1)]), n = after(BOATS[0], k >= 7 ? 7 : p > 0.5 ? i + 1 : i), lead: [number, number] = k >= 7 ? p1 : [mix(p0[0], p1[0], p), mix(p0[1], p1[1], p) - Math.sin(p * Math.PI) * 20];
  const home = start + 7 * step, cheer = [home, ...BOATS.slice(1).map((_, q) => few + 0.1 + q * 0.05)].reduce((q, a) => q + bump(t, a, a + 0.25), 0);
  const all = BOATS.slice(1).map((b, q) => {
    const left = turnsLeft(b), a = few - 0.1, u = cl((t - a) / (0.075 * left + 0.2)), done = Math.min(left, Math.floor(u * left + 0.001)), g = ei(u), [x, y] = ring(left, WAIT[b]);
    return {y: mix(y, PY, g), el: <Boat key={b} t={t} x={mix(x, PX, g * 0.62)} y={mix(y, PY, g * 0.62)} n={after(b, done)} c={q + 1} k={1 - ei(cl((g - 0.45) / 0.55))} />};
  });
  if (k < 7 || t < home + 0.2) all.push({y: lead[1], el: <Boat key="lead" t={t} x={mix(lead[0], PX, 0.1 * pr(t, home, home + 0.2))} y={mix(lead[1], PY, 0.1 * pr(t, home, home + 0.2))} n={n} c={0} s={1.12} k={1 - pr(t, home, home + 0.2, ei)} />});
  return (
    <g>
      <Paint />
      <Set id="beach" v={cam(t, [[START(13), 960, 540, 1.04], [keep, 960, 560, 1.06]])} blur={1} />
      <Clouds t={t} y={120} n={3} c="#ffffff" o={0.6} />
      <g transform={`translate(960 640) scale(${1 + 0.02 * cl((t - START(13)) / 6)}) translate(-960 -640)`}>
        <ellipse cx={PX} cy={PY + 26} rx={rx(7) + 62} ry={ry(7) + 30} fill="#c98647" stroke={LINE} strokeWidth={8} /><ellipse cx={PX} cy={PY} rx={rx(7) + 62} ry={ry(7) + 30} fill="#fff6e4" stroke={LINE} strokeWidth={8} />
        {[7, 6, 5, 4, 3, 2, 1, 0].map((q) => <ellipse key={q} cx={PX} cy={PY} rx={rx(q) + 34} ry={ry(q) + 14} fill={q ? (q % 2 ? '#5fd0de' : '#8be2ea') : '#fff3b8'} stroke="#ffffff" strokeWidth={q ? 5 : 8} />)}
        <Shimmer t={t} y0={300} y1={980} x0={260} x1={1660} n={40} c="#ffffff" o={0.5} />
        {between(t, start, home) && <ellipse cx={PX} cy={PY} rx={mix(rx(7 - i), rx(6 - i), p)} ry={mix(ry(7 - i), ry(6 - i), p)} fill="none" stroke="#fff6a8" strokeWidth={12} opacity={0.8} />}
        <Glow x={PX} y={PY} r={330} c="#fff3a0" o={0.4 + 0.6 * cl(cheer)} />
        {all.filter((q) => q.y <= PY).sort((a, b) => a.y - b.y).map((q) => q.el)}
        {[...MAGIC].map((d, q) => <Buoy key={q} x={PX + (q - 1.5) * 98} y={PY - 22 - 22 * cl(cheer) * Math.abs(Math.sin(t * 12 + q))} r={43} d={d} />)}
        {all.filter((q) => q.y > PY).sort((a, b) => a.y - b.y).map((q) => q.el)}
      </g>
      {t > mag && <g>
        <g stroke={LINE} strokeWidth={5}><path d="M170 80L330 130M1750 80L1590 130" /></g>
        <Ribbon t={t} a={mag} x={960} y={128} s={86} r={0}>Magic Number of Kaprekar</Ribbon>
        <Gull t={t} x={170} y={118 + sn(t, 1) * 6} s={1.3} fly /><Gull t={t} x={1750} y={118 + sn(t, 1.1) * 6} s={1.3} fly flip seed={0.4} />
      </g>}
    </g>
  );
};

/* 14 ---- quiet: he was helping */
const S14: React.FC<T> = ({t}) => {
  const so = wd(14, 'So') - 0.18, until = wd(14, 'Until'), seen = wd(14, 'seen'), one = wd(14, 'one'), help = wd(14, 'helping');
  if (t >= so) {
    const w = pr(t, help - 0.2, help + 0.45, back);
    return (
      <g>
        <Paint />
        <Set id="roof" v={cam(t, [[so, 960, 622, 1.26], [help + 0.7, 960, 612, 1.35]])}>
          <Shimmer t={t} y0={800} y1={880} x0={500} x1={1800} n={24} c="#fff6d0" o={0.7} />
          <Kid t={t} id="sahilturn" x={640} y={958} gh={690} mood={t > help ? 'happy' : 'happy2'} was="happy2" since={help} lx={0.7} ly={-0.5} lean={2 * w} />
          <Kid t={t} id="pihuturn" flip x={1310} y={958} gh={690} mood={t > help ? 'happy' : 'happy2'} was="happy2" since={help + 0.1} lx={-0.7} ly={-0.5} lean={-2 * w} seed={0.9} />
          <Potli t={t} x={950} y={962} s={1.62} lid={1} lid2={t > help + 0.15 && t < help + 0.5 ? 0.45 : 1} beak={80} neck={2} lx={0} wing={mix(34, 104, w)} wing2={mix(30, 106, w)} puff={0.3 + 0.3 * sn(t, 3)} />
        </Set>
        <Motes t={t} n={24} c="#fff3c0" o={0.8} r={6} />
      </g>
    );
  }
  const roll = pr(t, seen - 0.2, one, eo), spin = t > seen - 0.2 && t < one ? 1 : 0;
  return (
    <g>
      <Paint />
      <Set id="roof" v={cam(t, [[START(14), 900, 600, 1.1], [until, 1010, 660, 1.3], [seen, 1130, 720, 1.5], [so, 1160, 730, 1.62]])}>
        <Shimmer t={t} y0={800} y1={880} x0={500} x1={1800} n={24} c="#fff6d0" o={0.7} />
        <Gull t={t} x={262 - 300 * Math.max(0, t - until + 1)} y={735 - 420 * Math.max(0, t - until + 1)} s={0.9} flip={t > until - 1} fly={t > until - 1} />
        {/* a round window in the roof: the seats shine up through it */}
        <g><Glow x={1330} y={862} r={330} c="#fff0a0" o={0.8} /><path d="M1070 940Q1080 762 1330 756Q1580 762 1590 940Z" fill="#fffbe4" stroke={LINE} strokeWidth={8} opacity={0.96} />
          {[...MAGIC].map((d, i) => <Buoy key={i} x={1330 + (i - 1.5) * 108} y={872 - 26 * bump(t, one - 0.15 + i * 0.05, one + 0.2 + i * 0.05)} r={50} d={d} a={spin ? -720 * (1 - roll) * (i % 2 ? 1 : -1) : 0} glow={0.4 * pr(t, one, one + 0.2)} />)}
          <path d="M1070 940Q1080 762 1330 756Q1580 762 1590 940Z" fill="url(#mGlass)" opacity={0.5} stroke={LINE} strokeWidth={8} /><rect x={1050} y={928} width={560} height={34} rx={14} fill="url(#mBrassH)" stroke={LINE} strokeWidth={7} /><path d="M1120 880Q1140 810 1210 786" stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" /></g>
        <Potli t={t} x={790} y={962} s={1.12} front lid={1} beak={84} neck={6 + sn(t, 3.6) * 2} wing={-62} wing2={24} puff={0.5 + 0.5 * sn(t, 3.6)} />
        <circle cx={945} cy={690} r={12 + 24 * Math.abs(sn(t, 3.6 * 2))} fill="#f2fbff" stroke="#a9c3d6" strokeWidth={5} opacity={0.85} />
      </Set>
      <Motes t={t} n={24} c="#fff3c0" o={0.8} r={6} />
    </g>
  );
};

/** a brass pendulum: a swing takes a second */
const Pendulum: React.FC<T & {x: number; y: number}> = ({t, x, y}) => (
  <g transform={`translate(${x} ${y}) rotate(${sn(t, 1.0) * 17})`} strokeLinecap="round"><path d="M0 0V300" stroke={LINE} strokeWidth={17} /><path d="M0 0V300" stroke="#e8b548" strokeWidth={8} /><circle cy={320} r={52} fill="url(#mBrass)" stroke={LINE} strokeWidth={7} /><path d="M-26 300Q-16 282 6 284" stroke="#fff6cf" strokeWidth={9} fill="none" /><circle r={14} fill="url(#mBrass)" stroke={LINE} strokeWidth={6} /></g>
);
/* 15 ---- your turn */
const S15: React.FC<T> = ({t}) => {
  const help = wd(15, 'Help'), make = wd(15, 'Make') - 0.1, big = wd(15, 'biggest'), small = wd(15, 'smallest'), take = wd(15, 'Take'), where = wd(15, 'Where'), end = LE(15);
  const v0 = cam(t, [[START(15), 740, 660, 1.26], [help - 0.1, 740, 690, 1.3], [help + 0.25, 690, 720, 1.36], [make - 0.05, 690, 720, 1.37]]) , v = t < make ? v0 : t < where - 0.12 ? cam(t, [[make, 955, 655, 1.5], [where, 955, 655, 1.66]]) : cam(t, [[where - 0.12, 960, 575, 1.03], [end + 2.6, 960, 590, 1.05]]);
  const full = pr(t, where, end + 2.4), hold = pr(t, where - 0.2, where + 0.1, back), sh = full * Math.sin(t * 55) * 4;
  return (
    <g>
      <Paint />
      <Set id="pavilion" v={v}>
        <Pendulum t={t} x={430} y={100} />
        <Machine t={t} rounds={NEVER} look={t > where ? [sn(t, 2) > 0 ? 1 : -1, 0.2] : [0, 0.8]} mouth={t > where ? 'o' : 'smile'} brow={t > where ? 1 : 0.2} big={bump(t, big - 0.1, big + 1)} small={bump(t, small - 0.1, small + 0.6)} minus={bump(t, take, take + 1)} equal={t > where ? 0.5 + 0.5 * sn(t, 1) : 0} />
        <Kid t={t} id="pihupick" x={t < make ? 330 : 190} y={1024} gh={G} mood={between(t, help - 0.1, make + 0.2) ? 'happy2' : t > where ? 'worry' : 'calm'} was={t > where ? 'happy2' : 'calm'} since={t > where ? where : help - 0.1} lx={between(t, help - 0.1, make + 0.2) ? -0.5 : 0.7} ly={between(t, help - 0.1, make + 0.2) ? 0.1 : -0.4} />
        {/* he knows, he knows, he knows */}
        {t > where - 0.12 && <Potli t={t} x={1700 + sh} y={1034} s={0.82 + 0.08 * full} flip lid={mix(0.5, 0, full)} lx={0} beak={26 + sh} open={0.05 * full * Math.abs(Math.sin(t * 9))} neck={-6 * full} wing={mix(34, -118, hold)} wing2={mix(30, 118, hold)} puff={full * 2.2} brow={full} sq={-0.04 * full} />}
        {full > 0.3 && [0, 1, 2].map((i) => { const p = (t * 1.4 + i / 3) % 1; return <path key={i} d={`M${1600 + i * 60} ${640 - p * 90}l-8 -26`} stroke="#ffffff" strokeWidth={9} strokeLinecap="round" opacity={(1 - p) * full} />; })}
      </Set>
    </g>
  );
};

/* 16 ---- six one seven four! */
const S16: React.FC<T> = ({t}) => {
  const w = ['Six', 'one', 'seven', 'four'].map((q) => wd(16, q)), inn = wd(16, 'In'), no = wd(16, 'No') - 0.16, um = wd(16, 'umbrella'), win = wd(16, 'win');
  if (t < no) {
    const o = t < inn ? pr(t, w[0] - 0.08, w[0] + 0.08, back) : 1 - pr(t, inn, inn + 0.1, ei);
    return (
      <g>
        <Paint />
        <Set id="pavilion" v={knock(cam(t, [[START(16), 960, 570, 1.12], [w[0], 960, 560, 1.04], [inn, 960, 560, 1.06], [inn + 0.4, 960, 565, 1.05], [no, 960, 565, 1.06]]), t, w[0], 14)}>
          <Machine t={t} rounds={LAST} look={[0, 0.6]} mouth="smile" brow={1} glow={t > w[3] ? 0.8 : 0} sq={-0.05 * w.reduce((n, a) => n + bump(t, a, a + 0.2), 0)} />
          <Kid t={t} id="sahilcheer" x={225} y={1024} gh={G} mood="happy" was="shock" since={w[0]} dip={0.05 * w.reduce((n, a) => n + bump(t, a, a + 0.25), 0)} lx={0.5} />
          <Kid t={t} id="pihucheer" x={1700} y={1024} gh={G} mood="happy" was="shock" since={w[0]} dip={0.05 * w.reduce((n, a) => n + bump(t, a, a + 0.25), 0)} lx={-0.5} seed={0.8} />
          <Potli t={t} x={600} y={442} s={0.66} up={14 * w.reduce((n, a) => n + bump(t, a, a + 0.25), 0)} open={o} num={said(t, w)} beak={-4} lid={0.1} lx={0} wing={140} wing2={50} shadow={false} />
        </Set>
        <Confetti t={t} a={w[3]} x={200} y={330} n={26} v={460} g={500} life={2} /><Confetti t={t} a={w[3]} x={1720} y={330} n={26} v={460} g={500} life={2} seed={9} />
      </g>
    );
  }
  const blow = win - 0.14, hes = pr(t, no, no + 0.3, back), fold = pr(t, um, um + 0.2), st = pr(t, blow, blow + 0.25, eo), good = t > win;
  const curl = [...Array(30)].map((_, i) => { const u = i / 29; return `${i ? 'L' : 'M'}${-u * 210 * st} ${Math.sin(u * 14 + t * 6) * 16 * u + 90 * u * u * st}`; }).join('');
  const face = (good ? 'laugh' : 'worry') as Act['mood'];
  return (
    <g>
      <Paint />
      <Set id="pavilion" v={cam(t, [[no, 1290, 690, 1.36], [win, 1290, 690, 1.42], [LE(16) + 0.5, 1290, 690, 1.46]])}>
        <Machine t={t} shutter look={[0.8, 0.8]} mouth={good ? 'smile' : 'o'} brow={1} horn={null} />
        <Kid t={t} id={good ? 'sahilcheer' : 'sahildrip'} x={880} y={1034} gh={G + 40} mood={face} lx={0.5} ly={-0.8} dip={good ? 0.06 * bump(t, win, win + 0.3) : 0.05} />
        <Kid t={t} id={good ? 'pihucheer' : 'pihudrip'} x={1200} y={1034} gh={G + 40} mood={face} lx={0.3} ly={-0.8} dip={good ? 0.06 * bump(t, win + 0.05, win + 0.35) : 0.05} seed={0.8} />
        <Trumpet x={1370} y={520} px={mix(1560, 1330, hes)} py={mix(330, 380, hes) + 10 * sn(t, 0.5)} a={mix(0, 155, hes) + 8 * sn(t, 0.7)} s={1.6} sq={-0.55 * bump(t, blow - 0.35, blow + 0.02) + boing(t, blow, 6, 6) * 0.3} />
        {t > blow && <g transform="translate(1290 398) rotate(-14)"><path d={curl} fill="none" stroke={LINE} strokeWidth={21} strokeLinecap="round" /><path d={curl} fill="none" stroke="#ffcf3d" strokeWidth={12} strokeLinecap="round" /></g>}
        <Potli t={t} x={1720} y={1042} s={0.95} flip lid={0.5} lx={0} wing2={mix(172, 150, fold)} hold2={<Umbrella s={1.5} o={1 - fold} a={0} />} beak={28 - 8 * fold} brow={0.6 * fold} />
      </Set>
      {good && <Confetti t={t} a={win} x={1130} y={250} n={34} v={560} g={420} seed={3} />}
    </g>
  );
};

/* 17 ---- somebody else is faster */
const S17: React.FC<T> = ({t}) => {
  const close = wd(17, 'Pihu') - 0.14, opens = wd(17, 'opens'), but = wd(17, 'somebody') - 0.1, fast = wd(17, 'faster');
  const one = popIn(t, wd(17, 'like') - 0.1, 0.4);
  if (t < close) return (
    <g>
      <Paint />
      <Set id="pier" v={cam(t, [[START(17), 1000, 600, 1.06], [close, 1000, 600, 1.12]])}>
        <SeaLife t={t} boat={false} />
        <Fish t={t} x={1215} y={724} s={0.95} />
        <Kid t={t} id="sahilcheer" x={520} y={1026} gh={800} mood="happy" dip={0.04 * Math.abs(sn(t, 1))} lx={0.4} />
        <Kid t={t} id="pihupick" x={900} y={1030} gh={800} mood="happy2" lx={0.8} ly={-0.2} seed={0.8} lean={1.5 * pr(t, wd(17, 'like') - 0.2, wd(17, 'like'))} />
        <Kid t={t} id="keeperask" x={1500} y={1026} gh={800} mood={t < wd(17, 'like') + 0.2 ? 'happy' : 'happy2'} lx={-0.8} ly={0.4} lean={-2 * pr(t, START(17), START(17) + 0.5)} />
      </Set>
    </g>
  );
  const slide = pr(t, but, but + 0.75, eo), o = pr(t, fast - 0.04, fast + 0.14, back), S = 3.3;
  return (
    <g>
      <Paint />
      <Set id="pier" v={knock(cam(t, [[close, 800, 640, 2.05], [but, 740, 640, 2.1], [fast, 705, 650, 2.12], [L(18), 705, 650, 2.16]]), t, fast, 18)} blur={0.9}>
        <Kid t={t} id="pihupick" x={900} y={1160} gh={1000} mood={t < but + 0.15 ? 'happy' : 'shock'} was={t < but + 0.15 ? 'calm' : 'happy'} since={t < but + 0.15 ? opens : but + 0.15} lx={t < but ? 0.2 : t > fast + 0.5 ? 0 : -1} ly={t < but ? -0.3 : t > fast + 0.5 ? 0 : 0.6} lean={3 * slide} seed={0.62} />
        {/* she only wants one */}
        {t < but + 0.4 && <g transform={`translate(545 530) scale(${one * (1 - pr(t, but + 0.1, but + 0.4, ei))})`}><circle r={98} fill="#ffffff" stroke={LINE} strokeWidth={6} /><circle cx={98} cy={86} r={17} fill="#fff" stroke={LINE} strokeWidth={5} /><circle cx={130} cy={112} r={10} fill="#fff" stroke={LINE} strokeWidth={4} /><BeachBall x={0} y={0} r={62} a={t * 20} /></g>}
      </Set>
      <Potli t={t} x={mix(-1500, -50, slide)} y={1730 + 6 * sn(t, 2)} s={S} shadow={false} legs={false} open={o} num={4 * cl((t - fast - 0.06) / 0.3)} beak={mix(8, 0, o)} lid={0.5} lx={t > fast + 0.5 ? 0 : 0.8} wing={30} />
    </g>
  );
};

/* 18 ---- a very big sorry */
const Pile: React.FC<{t: number; front?: boolean; top: number; skip?: number}> = ({t, front, top}) => {
  const d: React.ReactNode[] = [];
  for (let r = 0; r < 9; r++) for (let c = 0; c < 17; c++) {
    const k = r * 17 + c, x = -40 + c * 128 + (r % 2) * 62 + (rnd(k) - 0.5) * 24, hill = top + 330 * Math.pow(Math.abs(x - 960) / 960, 1.35), y = hill + 60 + r * 78 + (rnd(k * 3) - 0.5) * 20;
    if (y > 1180 || (front ? r < 4 : r >= 4)) continue;
    d.push(<BeachBall key={k} x={x} y={y + sn(t, 2.2, rnd(k)) * 2} r={72} a={rnd(k * 7) * 360} c={k + r} />);
  }
  return <g>{d}</g>;
};
const S18: React.FC<T> = ({t}) => {
  const b = [wd(18, 'Boing'), wd(18, 'Boing', 2), wd(18, 'Boing', 3), wd(18, 'boing', 4)], num = wd(18, 'Six'), done = wd(18, 'seventy-four'), sea = wd(18, 'balls') - 0.22, pier = wd(18, 'A') - 0.08, proud = wd(18, 'Potli') - 0.1, sit = wd(18, 'sit'), pf = wd(18, 'down') + 0.24, card = pf + 1.55;
  const count = t < num ? said(t, b.slice(0, 2)) + 0.001 : Math.min(BALLS, 2 + Math.floor((BALLS - 2) * eio(cl((t - num) / (done - num)))));
  if (t < sea) {
    const open = pr(t, b[2] - 0.1, b[2] + 0.12, back), rain = cl((t - b[2]) / 0.2);
    const one = (a: number, d: number, i: number) => { const u = (t - a) / 0.62; if (u < 0) return null; const n = Math.min(3, Math.floor(u)), f = u - n, h = [0, 250, 120, 0][n], x = 960 + d * (n < 1 ? f * 360 : 360 + (u - 1) * 90), y = n < 1 ? mix(120, 960, f * f) - Math.sin(f * Math.PI) * 130 : 960 - 4 * h * f * (1 - f); return <BeachBall key={i} x={u > 3 ? 960 + d * 540 : x} y={y} r={56} a={t * 220 * d} c={i} sq={n > 0 && n < 3 ? 0.22 * Math.max(0, 1 - Math.min(f, 1 - f) * 7) : 0} />; };
    const v = knock(cam(t, [[START(18), 960, 540, 1.03], [b[2] - 0.1, 960, 540, 1.05], [num, 960, 560, 1.12], [done, 960, 590, 1.42], [sea, 960, 590, 1.48]]), t, b[3], 18, 0.8);
    return (
      <g>
        <Paint />
        <Set id="pavilion" v={v}>
          {t > b[2] && [...Array(56)].map((_, i) => { const a = b[2] + 0.05 + (i / 56) * 2.6 + rnd(i) * 0.1, d = t - a; if (d < 0 || d > 1.7) return null; const vx = (rnd(i * 3) - 0.5) * 1700; return <BeachBall key={i} x={960 + vx * d * 0.85 + Math.sign(vx) * 40} y={130 - (700 + 500 * rnd(i * 5)) * d + 1500 * d * d} r={56} a={d * 300} c={i} />; })}
          <Machine t={t} shutter roof={open} counter={t >= b[0] - 0.4 ? count : 0} look={t < b[2] ? (t > b[1] ? [0.8, 0.8] : [-0.6, 0.8]) : [0, -1]} mouth={t < b[2] - 0.2 ? 'smile' : 'o'} brow={t < b[2] - 0.2 ? 0.2 : 1.4} shake={t > b[1] + 0.3 ? 1.6 : 0} sq={-0.05 * b.reduce((n, a) => n + bump(t, a, a + 0.25), 0) + 0.05 * bump(t, b[1] + 0.35, b[2])} />
          {one(b[0], 1, 1)}{one(b[1], -1, 2)}
          <Potli t={t} x={250} y={1034} s={0.82} lid={0.45} lx={t > b[1] + 0.2 && t < b[2] ? 0 : 0.8} neck={-4} />
          {rain > 0 && [...Array(26)].map((_, i) => { const a = b[3] + (i / 26) * 1.9, p = cl((t - a) / 0.35); return p > 0 && <BeachBall key={'f' + i} x={i % 2 ? 1420 + rnd(i) * 560 : 480 - rnd(i) * 560} y={mix(-100, 1080 - Math.floor(i / 7) * 70 - rnd(i * 2) * 40, p * p)} r={62} a={rnd(i) * 360} c={i} />; })}
        </Set>
      </g>
    );
  }
  if (t < pier) {
    return (
      <g>
        <Paint />
        <Set id="beach" v={knock(cam(t, [[sea, 1400, 620, 1.35], [pier, 1330, 620, 1.18]]), t, sea, 14, 0.8)}>
          {[...Array(80)].map((_, i) => { const d = ((t - sea + 1.6 + rnd(i) * 1.5) % 1.5), vx = -560 * rnd(i * 3) + 130; return <BeachBall key={i} x={1652 + vx * d} y={500 - (420 + 330 * rnd(i * 5)) * d + 620 * d * d} r={17 + 7 * rnd(i)} a={d * 300} c={i} />; })}
          {[...Array(70)].map((_, i) => <BeachBall key={'d' + i} x={420 + (i / 70) * 1180 + rnd(i) * 20} y={806 - rnd(i * 3) * 52 * cl((i / 70) * 1.4)} r={20} a={rnd(i) * 360} c={i} />)}
          <Gull t={t} x={820} y={420 + sn(t, 1.2) * 14} s={1.1} fly mood="shock" flip />
        </Set>
      </g>
    );
  }
  const rise = pr(t, pier + 0.35, pier + 1.0, back), flat = kf(t, [[sit, 0], [sit + 0.2, 0.2], [pf, 0.25], [pf + 0.95, 1]], (x) => x), down = pr(t, sit - 0.05, sit + 0.2), buzz = between(t, pf, pf + 0.95) ? Math.sin(t * 90) * 4 : 0;
  const pr1 = pr(t, proud, proud + 0.4), top = 600, R = 92, ballTop = top + 46 - 2 * R * mix(1, 0.1, flat);
  const v = cam(t, [[pier, 960, 560, 1.03], [proud - 0.1, 960, 540, 1.05], [proud + 0.6, 975, 405, 1.29], [sit, 975, 408, 1.31], [pf + 1.2, 970, 450, 1.38]]);
  return (
    <g>
      <Paint />
      <Set id="pier" v={v}>
        <SeaLife t={t} boat={false} />
        {/* the net keeps every ball out of the sea */}
        <g stroke="#ffffff" strokeWidth={5} opacity={0.95}>{[...Array(27)].map((_, i) => <path key={i} d={`M${330 + i * 64} 540L${330 + i * 64 + 190} 730M${330 + i * 64} 540L${330 + i * 64 - 190} 730`} strokeWidth={3} />)}<path d="M300 540H2040" stroke={LINE} strokeWidth={11} /><path d="M300 540H2040" stroke="#e6c48d" strokeWidth={6} />{[420, 790, 1206, 1600, 1990].map((x) => <path key={x} d={`M${x} 520V740`} stroke={LINE} strokeWidth={15} />)}</g>
        {t < sit + 3 && <BeachBall x={960 + buzz} y={mix(top + 440, top + 46, rise)} r={R} floor flat={flat} a={20} c={0} />}
        <g>
          <Potli t={t} x={960 + buzz * 0.5} y={mix(top + 405, ballTop + mix(8, 30, down), rise)} s={0.82} shadow={false} sit={down > 0.5 ? 1 : 0} lid={mix(0.5, 1, pr1 * (1 - pr(t, sit, sit + 0.2)))} lid2={mix(0.5, 1, pr1 * (1 - pr(t, sit, sit + 0.2)))} lx={0} beak={mix(28, 8, pr1) + 22 * down} neck={mix(0, -8, pr1) + 8 * down} puff={pr1 * 1.6 * (1 - down)} wing={34 + 8 * pr1} wing2={172 - 0 * down} hold2={<Umbrella s={1.5} o={1} a={sn(t, 2.4) * 4} />} up={30 * bump(t, sit - 0.25, sit)} sq={boing(t, sit + 0.05, 3, 5) * 0.08} />
        </g>
        <Pile t={t} top={top} />
        <Air t={t} a={pf} b={pf + 0.95} x={870} y={top - 10} />
        {([['sahilcheer', 400, 0.55], ['pihucheer', 1530, 0.75]] as const).map(([id, x, a], i) => { const k = pr(t, pier + a, pier + a + 0.4, back); return k > 0 && <Kid key={id} t={t} id={id} x={x} y={mix(1500, 1200, k) + 8 * sn(t, 1.1, i * 0.3)} gh={800} mood={t > pf + 0.3 ? 'laugh' : 'happy'} lx={i ? -0.6 : 0.6} ly={-0.5} shadow={false} seed={i * 0.4 + 0.2} />; })}
        <Pile t={t} front top={top} />
      </Set>
      <Recap t={t} a={card} rows={[
        {q: 'Pick four digits, not all the same', pic: <g>{[8, 9, 3, 5].map((d, i) => <Buoy key={d} x={i % 2 ? 34 : -34} y={i < 2 ? -34 : 34} r={31} c={d} />)}</g>},
        {q: 'Biggest take away smallest', pic: <g><BeachBall x={-42} y={0} r={38} a={20} /><path d="M10 0H26" stroke={LINE} strokeWidth={11} strokeLinecap="round" /><BeachBall x={50} y={0} r={15} a={20} /></g>},
        {q: `Again and again: ${MAGIC}`, pic: <g transform="translate(-34 56) scale(.27)"><Potli t={t} x={0} y={0} shadow={false} lx={0} /></g>},
      ]} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0}, {C: S1, from: ['#ffc93c', 960, 640]}, {C: S2, from: ['#8fdcea', 960, 620]}, {C: S3, k: 'cut'}, {C: S4, k: 'cut'}, {C: S5, k: 'cut'}, {C: S6, k: 'cut'}, {C: S7, k: 'cut'}, {C: S8, from: ['#ffe06a', 960, 560]}, {C: S9, k: 'zoom'},
  {C: S10, k: 'cut'}, {C: S11, from: ['#f0bf4e', 960, 600]}, {C: S12, from: ['#f0604a', 960, 540]}, {C: S13, from: ['#5fd0de', 960, 640]}, {C: S14, k: 'dis'}, {C: S15, from: ['#fff3d8', 960, 540]}, {C: S16, k: 'cut'}, {C: S17, from: ['#ffcf3d', 960, 500]}, {C: S18, k: 'cut'},
];
