// "Who Stole the Snowman's Shade?"  One scene per line of script.txt. The sky's arithmetic is in sky.ts, the actors in cast.tsx.
import React from 'react';
import {Clouds, Confetti, Glow, L, LE, Motes, Poof, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {Board, INK, Pop, Point, Recap, Ribbon, Txt} from './text';
import {
  at, Bird, Cart, Clods, Crowd, Cup, DECK, Dim, Drop, FACE, Hat, Kid, Ladder, Mallet, Mole, Paint, Post, Puddle, Pumpkin, SHADE, Set, Sign, Slant, Sun, SunPath, Thanda, Tower, Under, World,
  band, blow, boing, bump, geo, hatY, lin, poly, popIn, shadeAt, spot, sunAt, tipAt, type Feel,
} from './cast';

type T = {t: number};
const G = 860, GH = 726; // the ground and the size of people in a close shot
const Air: React.FC<T & {n?: number; c?: string}> = ({t, n = 26, c = '#fff8cf'}) => <Motes t={t} n={n} c={c} o={0.6} r={3.4} />;
/** the wavy edge of a shade, from its top line down: always the same slope, however tall the patch is */
const hem = (t: number, e: number, y: number, h: number, up = false) => {
  const w = sn(t, 2.1) * 4, q = h / 150, p: P[] = [[e, y], [e - 14 * q + w, y + h * 0.4], [e - 38 * q - w, y + h * 0.6], [e - 80 * q, y + h]];
  const z: P = [2 * p[2][0] - p[1][0], 2 * p[2][1] - p[1][1]], c = (a: P) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`;
  return up ? `${c(p[3])}Q${c(z)} ${c(p[2])}T${c(p[0])}` : `${c(p[0])}Q${c(p[1])} ${c(p[2])}T${c(p[3])}`;
};
/** shade on the grass between two edges, in a close shot; `line`: the light catches one edge */
const Patch: React.FC<{t: number; a: number; b: number; y?: number; h?: number; o?: number; line?: 'a' | 'b'}> = ({t, a, b, y = G - 62, h = 215, o = 0.42, line}) => (b - a < 6 ? null : (
  <g>
    <path opacity={o} stroke={SHADE} strokeWidth={26} strokeLinejoin="round" d={`M${hem(t, b + 34, y, h)}L${hem(t, a + 46, y, h, true)}Z`} fill={SHADE} />
    {line && <path d={`M${hem(t, line === 'a' ? a + 33 : b + 47, y - 13, h + 26)}`} stroke="#fff6b8" strokeWidth={9} fill="none" opacity={0.85} />}
  </g>
));
/** the drop on his nose: grows, hangs, falls at `hit`, splashes */
const hanging = (t: number, from: number, hit: number) => (t < from || t > hit ? 0 : pr(t, from, hit - 0.15) * (1 + 0.12 * sn(t, 0.5)));
const Falling: React.FC<{t: number; hit: number; x: number; y: number; to: number; r?: number}> = ({t, hit, x, y, to, r = 17}) => {
  const q = cl((t - hit) / 0.26), d = t - hit - 0.26;
  return t < hit ? null : q < 1 ? <Drop x={x} y={mix(y, to, q * q)} r={r} /> : d > 0.5 ? null : (
    <g>
      {[-1, -0.4, 0.4, 1].map((k) => <Drop key={k} x={x + k * 90 * d * 2} y={to - Math.sin((d / 0.5) * Math.PI) * (40 + 20 * (1 - Math.abs(k)))} r={r * 0.5 * (1 - d)} />)}
      <ellipse cx={x} cy={to} rx={20 + d * 90} ry={5 + d * 16} fill="none" stroke="#e4f6ff" strokeWidth={5} opacity={1 - d * 2} />
    </g>
  );
};
/** where the drop hangs in the world */
const nose = (x: number, y: number, s: number, k: number, dir = 1): P => { const g = geo(k); return [x + dir * g.r3 * 0.96 * s, y + (g.y3 + g.r3 * 0.33 + 22) * s]; };
/** the tower's clock, close. The bird does something else each time */
const Clock: React.FC<{t: number; a: number; h: number; from?: number; spin?: number; as: 'sleep' | 'shade' | 'party' | 'look'; sun: number; ba?: number; hop?: number; dy?: number; children?: any}> = ({t, a, h, spin = 0, as, sun, ba = 0, hop = 0, dy = 34, children}) => {
  const v = fly(t, [[a, 960, 560, 1.12], [a + 2.4, 960, 540, 1.24]], 0.6), z = 1 + 0.05 * pr(t, a, a + 2, lin);
  return (
    <g>
      <Set id="meadow" v={v} blur={1}><Glow x={960 + sun * 700} y={160} r={620} c="#fff6c0" o={0.9} /></Set>
      <Clouds t={t * 5} y={200} n={3} c="#ffffff" o={0.55} />
      <g transform={`translate(960 640) scale(${z}) translate(-960 -640) rotate(${boing(t, a + 0.35, 1.2)} 960 1400)`}>
        <Tower t={t} x={960} y={1352 + dy} s={3.85} h={h} sun={sun} digits spin={spin} bird={<g transform={`translate(0 ${-hop * 34})`}><Bird t={t} as={as} a={ba} lx={-0.4} /></g>} />
      </g>
      {children}
    </g>
  );
};

/* 0  This snowman has put up a sign. "My shade." So why does the shade keep leaving? */
const S0: React.FC<T> = ({t}) => {
  const hit = wd(0, 'put'), my = wd(0, 'My') - 0.1, so = wd(0, 'So') - 0.1, leave = wd(0, 'leaving') - 0.1;
  const x = 850, sx = 1310, k = 1;
  const v = knock(fly(t, [[0, 1040, 545, 1.4], [hit, 1060, 545, 1.43], [my, 1080, 545, 1.4], [so + 0.7, 860, 545, 1.25], [LE(0) + 0.8, 850, 545, 1.28]], 0.6), t, hit, 13);
  // the shade goes on tiptoe: a step, a stop, a look back
  const steps = [so + 0.15, so + 0.5, so + 0.85, so + 1.2, so + 1.6], go = steps.reduce((n, a) => n + pr(t, a, a + 0.24, eio), 0), hop = steps.reduce((n, a) => n + bump(t, a, a + 0.24), 0), run = pr(t, leave + 0.45, leave + 1.1, ei) * 900;
  const c = 880 - go * 138 - run, half = 330 - go * 4, edge = c + half;
  const w = blow(t, hit, [sx, G - 274], 1, 1, [x + 170, 600], [x + 190, 325], 26), gone = pr(t, hit + 0.55, hit + 1.15, lin), fold = pr(t, hit + 0.75, hit + 1.15, back);
  const feel: Feel = t > leave + 0.35 ? 'shock' : t > so + 0.5 ? 'proud' : t > my - 0.2 ? 'smug' : t > hit - 0.3 ? 'cross' : 'smug';
  return (
    <g>
      <Paint />
      <Set id="grass" v={v}>
        <g transform={`translate(${c} ${G - 8}) scale(${1 - hop * 0.05} ${1 + hop * 0.14}) translate(${-c} ${-(G - 8)})`}>
          <Patch t={t} a={c - half} b={edge} h={140} />
        </g>
        {/* its two sneaky eyes and feet */}
        <g transform={`translate(${c - half + 96} ${G - 34 - hop * 16})`} opacity={pr(t, so, so + 0.2)}>
          {[0, 1].map((i) => <ellipse key={i} cx={-46 + i * 58} cy={78 - (i === Math.floor(go) % 2 ? hop * 30 : 0) + hop * 16} rx={27} ry={12} fill="#1d3a68" />)}
          {[-24, 24].map((q) => <g key={q}><ellipse cx={q} cy={0} rx={19} ry={24} fill="#fffef6" stroke="#1d3a68" strokeWidth={5} /><circle cx={q + (hop > 0.05 ? -8 : 8)} cy={2} r={9} fill="#1d2440" /></g>)}
        </g>
        {t > so + 0.3 && <Slant x={x} y={G - 6} r={120} len={150 * cl((x + 120 - edge) / 200)} o={0.24} />}
        <Sign t={t} x={sx} y={G - 14} sink={0.22 * pr(t, hit, hit + 0.06, lin)} hit={hit} glow={0.55 * bump(t, my, my + 1.2)} />
        <Thanda t={t} x={x} y={G} k={k} feel={feel} fold={fold} lx={t > leave + 0.35 ? -1 : t > my - 0.2 && t < so ? 0.9 : t < hit + 0.3 ? 0.9 : 0} ly={t > leave + 0.35 ? 0.8 : 0} R={gone > 0 ? {} : {world: w.hand}} lean={kf(t, [[hit - 0.85, 0], [hit - 0.3, -5], [hit, 7], [hit + 0.4, 0], [leave + 0.3, 0], [leave + 0.55, 3]])} sq={boing(t, hit, 0.05) + 0.07 * bump(t, leave + 0.3, leave + 0.55)} hatLift={26 * bump(t, leave + 0.35, leave + 0.75)} lit={edge > x + 170 ? 170 : edge < x - 190 ? -190 : edge - x} side={1} hang={hanging(t, leave + 0.4, 99)} />
        {gone < 1 && <Mallet x={w.hand[0] + gone * 420} y={w.hand[1] - 1100 * gone + 300 * gone * gone} a={w.a + gone * 620} />}
        <Clods t={t} a={hit} x={sx} y={G - 14} s={0.7} n={9} />
      </Set>
      <Air t={t} />
    </g>
  );
};

/* 1  He is Mister Thanda, the last snowman of the winter. At five o'clock, he wants to win the Biggest Snowman Cup. So he must stay out of the sun. */
const S1: React.FC<T> = ({t}) => {
  const name = wd(1, 'Mister') - 0.1, last = wd(1, 'last') - 0.1, snow = wd(1, 'snowman') + 0.05, five = wd(1, 'five') - 0.35, wants = wd(1, 'wants') - 0.2, big = wd(1, 'Biggest') - 0.1, cup = wd(1, 'Cup') - 0.1, so = wd(1, 'So') - 0.18, stay = wd(1, 'stay') - 0.05, sun = wd(1, 'sun') - 0.05;
  if (t < five) {
    const v = fly(t, [[L(1) - 0.4, 960, 400, 1.1], [name + 0.4, 960, 400, 1.12], [five, 960, 410, 1.14]]), hat = pr(t, last, last + 0.35, back) * (1 - pr(t, snow + 0.75, snow + 1.0, ei)), y = 800;
    return (
      <g>
        <Paint />
        <Set id="grass" v={v}>
          {[[300, 786, 0.82, 1], [612, 742, 0.6, 2], [1330, 746, 0.62, 0], [1626, 792, 0.84, 1]].map(([px, py, s, k], i) => <Puddle key={i} t={t} x={px} y={py} s={s} kind={k} blub={bump(t, snow + i * 0.28, snow + 0.35 + i * 0.28)} />)}
          <Under x={960} y={y - 2} r={150} />
          <Thanda t={t} x={960} y={y} s={0.8} k={1} feel={t > last && t < snow + 0.9 ? 'worry' : t > snow + 0.9 ? 'proud' : 'smug'} lx={t > last ? sn(t, 1.6) : 0} ly={0.4} hatLift={hat * 52} hatA={hat * 14} R={hat > 0.01 ? {to: [mix(150, 104, hat), mix(-190, geo(1).brim - hat * 52, hat)], el: [190, -330]} : {}} L={{to: [-150, -330], el: [-190, -240]}} sq={0.06 * bump(t, snow + 0.9, snow + 1.2)} shade={0} />
        </Set>
        <Air t={t} />
        <Ribbon t={t} a={name} b={five - 0.02} x={960} y={132} s={92}>Mister Thanda</Ribbon>
      </g>
    );
  }
  if (t < wants) return <g><Paint /><Clock t={t} a={five} h={17} spin={-(1 - pr(t, five + 0.05, five + 0.85, eo)) * 2160} as="look" sun={0.6} ba={sn(t, 0.35) * 14 * (1 - pr(t, five + 0.6, five + 0.95))} /></g>;
  if (t < so) {
    const v = fly(t, [[wants, 900, 560, 1.1], [big, 940, 555, 1.12], [so, 945, 555, 1.16]]), y = 940, j = bump(t, cup, cup + 0.4);
    return (
      <g>
        <Paint />
        <Set id="stalls" v={v}>
          <Under x={1430} y={y} r={110} /><g transform={`translate(${at('judge', 1430, y, 650, 647, 421, 0, 0, true).join(' ')})`} strokeLinejoin="round" stroke={INK}><rect x={-8} y={-140} width={16} height={y - 615} rx={7} fill="url(#cGold)" strokeWidth={4.5} /><circle cx={0} cy={-146} r={13} fill="#ffd350" strokeWidth={4.5} /><path transform="translate(0 110) scale(-1 1)" d={`M8 -236Q60 ${-250 + sn(t, 1.2) * 8} 118 ${-206 + sn(t, 1.2, 0.2) * 10}Q56 ${-190 + sn(t, 1.2) * 6} 8 -166Z`} fill="#ef6a52" strokeWidth={4.5} /></g><Kid t={t} id="judge" x={1430} y={y} gh={650} lx={-0.8} ly={0.1} flip />
          <Under x={960} y={y} r={200} />
          <g strokeLinejoin="round" stroke={INK}><path d={`M810 ${y - 190}H1110L1126 ${y}H794Z`} fill="url(#cWood)" strokeWidth={6} /><path d={`M790 ${y - 206}H1130V${y - 176}H790Z`} fill="#ef6a52" strokeWidth={6} /><g fill="#fff8e4" strokeWidth={5}><circle cx={960} cy={y - 52} r={36} /><circle cx={960} cy={y - 104} r={26} /></g></g>
          <Glow x={960} y={y - 360} r={330} c="#fff3a8" o={0.8} />
          <Cup t={t} x={960} y={y - 206 - j * 34} s={0.8 * (1 + 0.05 * j)} star a={boing(t, cup, 5)} />
          <Under x={470} y={y} r={140} />
          <Thanda t={t} x={470} y={y} s={0.86} k={1} feel="joy" lx={1} ly={-0.3} L={{to: [-60 + sn(t, 0.5) * 8, -300], el: [-170, -250]}} R={{to: [mix(120, 250, pr(t, wants + 0.2, wants + 0.6, back)), -330 + sn(t, 0.4) * 14], el: [170, -270]}} lean={kf(t, [[wants + 0.1, 0], [wants + 0.6, 8], [cup, 8], [cup + 0.25, 12]])} sq={boing(t, cup, 0.05)} />
          <Sparks t={t} n={8} x={780} y={360} w={360} h={330} c="#ffffff" r={20} />
        </Set>
        <Board t={t} a={big} b={so + 0.02} x={960} y={170} s={84}>Biggest Snowman Cup</Board>
      </g>
    );
  }
  // one finger in the sun
  const x = 1120, v = knock(fly(t, [[so, 1010, 540, 1.32], [stay, 990, 540, 1.36], [sun + 0.1, 980, 535, 1.42], [LE(1) + 0.7, 990, 535, 1.4]]), t, sun, 8), reach = pr(t, stay, stay + 0.45, eio) * (1 - pr(t, sun + 0.08, sun + 0.2, ei));
  const fx = mix(x - 170, 800, reach), fy = mix(560, 600, reach), dip = reach > 0.95 ? pr(t, stay + 0.4, sun) : 0;
  return (
    <g>
      <Paint />
      <Set id="grass" v={v}>
        <Glow x={560} y={700} r={620} c="#fff6b8" o={0.75} />
        <Patch t={t} a={900} b={2300} line="a" />
        <Thanda t={t} x={x} y={G} k={1} feel={t > sun ? 'shock' : t > stay ? 'worry' : 'smug'} lx={-1} ly={0.35} dir={-1} shade={1} L={{world: [fx + boing(t, sun + 0.2, 16), fy + (t > sun + 0.2 ? -80 * pr(t, sun + 0.1, sun + 0.3) : 0)], el: [-190, -290]}} R={{to: [120, -330], el: [180, -260]}} lean={kf(t, [[stay, 0], [stay + 0.4, -4], [sun, -4], [sun + 0.16, 8], [sun + 0.6, 3]])} hatLift={30 * bump(t, sun + 0.05, sun + 0.45)} />
        <Drop x={fx - 14} y={fy + 34} r={19 * dip} />
        <Falling t={t} hit={sun} x={788} y={634} to={G} r={19} />
        {reach > 0.8 && [0, 1, 2].map((i) => { const q = (t * 1.3 + i / 3) % 1; return <path key={i} d="M0 0q-12 -16 0 -30t0 -30" transform={`translate(${776 + i * 22} ${555 - q * 60})`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={Math.sin(q * 3.14) * 0.9} />; })}
      </Set>
      <Air t={t} />
    </g>
  );
};

/* the cart with Ila and Mister Thanda on it, seen from far (it always rolls to the left) */
const Ride: React.FC<{t: number; x: number; y: number; s: number; k: number; id: 'point' | 'tired' | 'think'; roll: number; feel: Feel; jerk?: number; mood?: any; lx?: number; ly?: number; ilx?: number; shade?: number; on?: boolean; hat?: number; seed?: number}> = ({t, x, y, s, k, id, roll, feel, jerk = 0, mood = 'happy2', lx = 0, ly = 0, ilx = 0, shade = 0, on = true, hat = 0}) => {
  const j = jerk * 9, ty = y - (DECK + 30) * s;
  return (
    <g>
      {on && <Thanda t={t} x={x + 130 * s} y={ty} s={s} k={k} feel={feel} lx={lx} ly={ly} dir={-1} lean={-j} hatA={-j * 1.5} hat={hat} shade={shade} L={{to: [-geo(k).r2 - 60 * k - 12, geo(k).y2 - 60 * k * jerk]}} />}
      <Dim k={shade}><Kid t={t} id={id} x={x - 110 * s} y={ty} gh={GH * s} mood={mood} lx={ilx} lean={-j * 0.6} /></Dim>
      <g transform={`translate(${x} ${y}) scale(-1 1)`}><Cart x={0} y={0} s={s} roll={-roll} tip={jerk * 2} /></g>
    </g>
  );
};

/* 2  Nine in the morning. Ila rolls him into the long, cool shadow of the clock tower. Bang goes the sign. "Mine," he says. "I am not moving." */
const S2: React.FC<T> = ({t}) => {
  const nine = wd(2, 'Nine'), ila = wd(2, 'Ila') - 0.25, into = wd(2, 'into'), hit = wd(2, 'Bang') - 0.12, cut = hit - 0.95, mine = wd(2, 'Mine'), i = wd(2, 'I') - 0.1, not = wd(2, 'not');
  if (t < ila) return <g><Paint /><Clock t={t} a={L(2) - 0.4} h={9} spin={-6 * 5 * (1 - pr(t, nine - 0.05, nine + 0.08, back))} as={t > nine + 0.1 ? 'look' : 'sleep'} sun={-1} hop={bump(t, nine + 0.05, nine + 0.4)} ba={boing(t, nine + 0.1, 20, 30)} /></g>;
  if (t < cut) {
    const x = kf(t, [[ila - 0.1, 2080], [into + 0.75, 1290]], eo), stop = into + 0.6, sh = shadeAt(9, x, 898, 60);
    const v = fly(t, [[ila, 1010, 500, 1.06], [into, 1080, 560, 1.12], [cut, 1250, 720, 1.66]]);
    return (
      <g>
        <Paint />
        <World t={t} v={v} h={9} posts="W" things={[{x, y: 905, r: 90, tall: 60}]} bird={<Bird t={t} as="look" lx={1} />}>
          <Ride t={t} x={x} y={912} s={0.36} k={0.98} id="point" roll={x} feel={t > stop + 0.1 ? 'joy' : t > stop - 0.4 ? 'shock' : 'smug'} jerk={boing(t, stop - 0.5, 1.2, 11)} mood="happy" shade={sh} />
        </World>
        <Air t={t} />
      </g>
    );
  }
  const x = 930, sx = 1385, v = knock(fly(t, [[cut, 1020, 545, 1.24], [hit, 1060, 550, 1.27], [mine, 1060, 550, 1.27], [i, 1010, 545, 1.25], [LE(2) + 0.7, 1020, 540, 1.24]], 0.6), t, hit, 26, 0.5);
  const w = blow(t, hit, [sx, G - 274], 1, 1, [x + 150, 620], [x + 200, 300], 118), gone = pr(t, hit + 0.7, hit + 1.2, lin), sink = pr(t, hit, hit + 0.07, lin), fold = pr(t, i, i + 0.35, back), edge = kf(t, [[i + 0.2, 2100], [LE(2) + 0.7, 1500]], ei);
  const up = pr(t, hit + 0.35, hit + 0.6, back) * (1 - pr(t, i + 0.1, i + 0.5, ei));
  return (
    <g>
      <Paint />
      <Set id="grass" v={v}>
        <Patch t={t} a={-200} b={edge} />
        <Dim k={1}>
          <Kid t={t} id="tired" x={500} y={G - 118} gh={GH} mood={t > i ? 'sour' : t > hit ? 'shock' : 'worry'} was={t > i ? 'shock' : 'worry'} since={t > i ? i : hit} lx={0.9} ly={t > mine ? -0.2 : 0} dip={0.03 * bump(t, hit, hit + 0.35)} />
        </Dim>
        <g transform="translate(520 846) scale(-1 1)"><Cart x={0} y={0} /></g>
        <Sign t={t} x={sx} y={G - 14} sink={sink} hit={hit} shade={edge > sx ? 1 : 0} glow={0.4 * bump(t, mine - 0.1, mine + 0.8)} />
        <Thanda t={t} x={x} y={G} k={0.95} feel={t > i ? 'proud' : t > mine - 0.1 ? 'shout' : t > hit ? 'joy' : 'cross'} lx={t < i ? 0.9 : 0} fold={fold} shade={1} R={gone > 0 ? (t < i ? {world: [x + 210, 640 - 40 * bump(t, mine, mine + 0.5)]} : {}) : {world: w.hand}} L={t > mine - 0.1 && t < i ? {to: [-20, -300], el: [-190, -240]} : {}} lean={kf(t, [[hit - 0.85, 0], [hit - 0.3, -7], [hit, 11], [hit + 0.45, 0], [mine - 0.1, 0], [mine + 0.15, 5], [i, 5], [i + 0.3, 0]])} sq={boing(t, hit, 0.08) + boing(t, not, 0.03)} hatLift={36 * bump(t, hit, hit + 0.4)} />
        {gone < 1 && <Mallet x={w.hand[0] + gone * 460} y={w.hand[1] - 1000 * gone + 200 * gone * gone} a={w.a + gone * 500} />}
        <Mole t={t} x={1672} y={G + 6} s={0.95} hill={popIn(t, hit + 0.12, 0.3)} up={up} stars={t < hit + 1.35 ? 1 : 0} sour={t >= hit + 1.35} lx={-1} ly={-0.4} />
        <Clods t={t} a={hit} x={sx} y={G - 14} /><Clods t={t} a={hit + 0.12} x={1672} y={G} s={0.5} n={8} />
      </Set>
      <Air t={t} />
    </g>
  );
};

/* 3  But the shade is. It slides. It shrinks. Mister Thanda, look behind you! Drip. */
const S3: React.FC<T> = ({t}) => {
  const isw = wd(3, 'is') - 0.1, sl = wd(3, 'slides') - 0.1, shr = wd(3, 'shrinks') - 0.1, mt = wd(3, 'Mister') - 0.25, beh = wd(3, 'behind'), drip = wd(3, 'Drip') + 0.02;
  if (t < mt) {
    const h = kf(t, [[L(3) - 0.3, 9], [isw, 9.1], [isw + 0.6, 9.4], [sl, 9.45], [sl + 0.65, 10.3], [shr, 10.35], [shr + 0.7, 11.35]]), v = fly(t, [[L(3) - 0.3, 985, 500, 1.09], [sl, 975, 492, 1.05], [mt, 965, 485, 1.04]]);
    const x = 1270, sh = shadeAt(h, x, 890, 40);
    return (
      <g>
        <Paint />
        <World t={t} v={v} h={h} clock={h} things={[{x, y: 890, r: 42, tall: 150}, {x: 1416, y: 890, r: 24, tall: 40}, {x: 1130, y: 984, r: 100, tall: 130}]} bird={<Bird t={t} lx={0.6} ly={0.8} />} over={<Clouds t={(h - 9) * 60} y={250} n={3} c="#ffffff" o={0.5} s={0.8} />}>
          <Sign t={t} x={1416} y={890} s={0.4} sink={1} />
          <Thanda t={t} x={x} y={896} s={0.38} k={0.93} feel="proud" fold={1} shade={sh} sq={0.03 * sn(t, 1.1)} />
          <g transform="translate(1130 990) scale(-1 1)"><Cart x={0} y={0} s={0.38} /></g>
          <Kid t={t} id="tired" x={1112} y={990 - 40} gh={GH * 0.38} mood={t > sl ? 'shock' : 'worry'} was="worry" since={sl} lx={0.8} ly={-0.1} />
        </World>
      </g>
    );
  }
  const x = 1190, k = kf(t, [[drip, 0.9], [drip + 0.12, 0.8]], lin), edge = kf(t, [[mt - 0.2, 1560], [beh - 0.35, 1230], [LE(3) + 0.8, 700]], lin), see = t > beh + 0.12, [nx, ny] = nose(x, G, 1, 0.9);
  const v = fly(t, [[mt, 960, 545, 1.24], [beh, 1000, 545, 1.28], [drip, 1050, 535, 1.38], [LE(3) + 0.8, 1055, 535, 1.4]], 0.6);
  return (
    <g>
      <Paint />
      <Set id="grass" v={v}>
        <Patch t={t} a={-200} b={edge} line="b" />
        <Sign t={t} x={1510} y={G - 14} sink={1} />
        <g transform="translate(300 846) scale(-1 1)"><Cart x={0} y={0} /></g>
        <Under x={560} y={G} r={100} />
        <Kid t={t} id="alarm" x={560} y={G} gh={GH} mood="shock" lx={1} lean={kf(t, [[mt, 0], [mt + 0.25, -4], [beh - 0.1, -3], [beh + 0.1, 5]]) + sn(t, 0.5)} dip={0.03 * bump(t, mt + 0.4, mt + 0.8)} />
        <Slant x={x} y={G - 4} r={115} len={120 * pr(t, beh - 0.3, beh + 0.3)} o={0.25} />
        <Thanda t={t} x={x} y={G} k={k} feel={see ? 'shock' : 'proud'} lx={t > drip + 0.12 ? 0.2 : see ? 1 : 0} ly={t > drip + 0.12 ? 1 : 0.2} fold={1 - pr(t, beh + 0.1, beh + 0.3)} lit={cl(edge - x, -190, 190)} side={1} wet={pr(t, beh - 0.6, beh)} hang={hanging(t, mt + 0.35, drip)} hat={0.12 * pr(t, drip + 0.1, drip + 0.25, back)} sq={0.1 * bump(t, drip + 0.05, drip + 0.35)} L={{to: [-190, -330], el: [-180, -240]}} R={{to: [190, -330], el: [180, -240]}} />
        <Falling t={t} hit={drip} x={nx} y={ny} to={G + 6} r={21} />
      </Set>
      <Air t={t} />
    </g>
  );
};

/* 4  By noon, his hat is much too big for him. The shade is one small patch. He moves in. Bang! "Mine!" And off it goes again. */
const S4: React.FC<T> = ({t}) => {
  const noon = wd(4, 'noon'), his = wd(4, 'his') - 0.15, hat = wd(4, 'hat') - 0.05, big = wd(4, 'big') - 0.12, him = wd(4, 'him') - 0.02, the = wd(4, 'The') - 0.12, patch = wd(4, 'patch') - 0.2, moves = wd(4, 'moves') - 0.12, hit = wd(4, 'Bang') - 0.18, cut = hit - 0.55, mine = wd(4, 'Mine'), off = wd(4, 'off'), again = wd(4, 'again');
  if (t < his) return <g><Paint /><Clock t={t} a={L(4) - 0.4} h={12} spin={-30 * (1 - pr(t, noon - 0.1, noon + 0.05, back))} as="shade" sun={0.01} dy={170} ba={sn(t, 1.2) * 4}><g opacity={0.9}><Glow x={960} y={-60} r={700} c="#fff2a0" o={0.8} /></g></Clock></g>;
  if (t < the) {
    const x = 960, k = 0.5, drop = 0.38 * pr(t, hat, hat + 0.18, back) + 0.8 * pr(t, big, big + 0.2, back), lift = pr(t, him, him + 0.18, back) * (1 - pr(t, the - 0.13, the - 0.02, ei)), g = geo(k), hy = hatY(k, drop) - lift * 116;
    const v = fly(t, [[his, 960, 590, 1.55], [the, 960, 586, 1.62]], 0.5);
    return (
      <g>
        <Paint />
        <Set id="grass" v={v}>
          <Glow x={760} y={420} r={420} c="#fff6b8" o={0.6} />
          <Under x={x} y={G} r={100} />
          <Thanda t={t} x={x} y={G} s={1.25} k={k} feel={t > him ? 'worry' : t > hat ? 'shock' : 'smug'} hat={drop} hatLift={lift * 116} ly={t > him ? 0 : -1} L={t > big + 0.15 ? {to: [mix(-150, -100, lift), mix(-190 + sn(t, 0.4) * 26, hy + 14, lift)], el: [-150, -120]} : {}} R={t > big + 0.15 ? {to: [mix(150, 100, lift), mix(-190 - sn(t, 0.4) * 26, hy + 14, lift)], el: [150, -120]} : {}} sq={boing(t, big + 0.1, 0.12) + boing(t, hat + 0.1, 0.05)} wet={0.8} hatA={boing(t, big, 8)} />
        </Set>
        <Air t={t} />
      </g>
    );
  }
  if (t < cut) {
    const from: P = [1300, 902], to: P = [968, 922], n = 4, q = cl((t - moves) / (hit - 0.75 - moves)) * n, i = Math.min(n - 1, Math.floor(q)), f = q >= n ? 1 : q - i, x = mix(from[0], to[0], (i + eio(f)) / n), y = mix(from[1], to[1], (i + f) / n) - Math.sin(f * Math.PI) * 42;
    const v = fly(t, [[the, 1090, 700, 1.36], [patch, 1080, 740, 1.6], [moves + 0.2, 1070, 760, 1.7], [cut, 1000, 780, 1.9]]);
    return (
      <g>
        <Paint />
        <World t={t} v={v} h={12} things={[{x, y: 905, r: 24, tall: 40}, {x: 1430, y: 905, r: 90, tall: 60}]} posts={false} bird={<Bird t={t} as="shade" />} ground={<path d={poly(band(12))} fill="none" stroke="#fffbe0" strokeWidth={7} strokeLinejoin="round" opacity={0.95 * bump(t, patch, patch + 1.1)} />}>
          <g transform="translate(1440 912) scale(-1 1)"><Cart x={0} y={0} s={0.38} /></g>
          <Kid t={t} id="think" x={1420} y={872} gh={GH * 0.38} mood="worry" flip lx={-0.6} />
          <g transform={`rotate(${sn(t, 0.4) * 3 + 58} ${x} ${y})`}><Sign t={t} x={x + 6} y={y - 30} s={0.32} blank /></g>
          <Thanda t={t} x={x} y={y} s={0.46} k={0.5} feel="cross" hat={0.9} dir={-1} lean={-8 * Math.sin(f * Math.PI)} sq={0.16 * Math.max(0, Math.cos(f * Math.PI * 2)) * (q > 0 && q < n ? 1 : 0)} L={{to: [-90, -150 + sn(t, 0.3) * 20]}} shade={shadeAt(12, x, 922, 30)} />
        </World>
      </g>
    );
  }
  const x = 890, sx = 1262, k = 0.48, g = geo(k), slip = pr(t, off - 0.05, again + 0.35, eio), c = 900 - slip * 900, peek = pr(t, again - 0.05, again + 0.15, back);
  const v = knock(fly(t, [[cut, 980, 590, 1.4], [hit, 1000, 590, 1.43], [mine, 980, 590, 1.42], [off, 970, 590, 1.4], [LE(4) + 0.8, 965, 590, 1.4]], 0.6), t, hit, 24, 0.5);
  const w = blow(t, hit, [sx, G - 274], 1, 1, [x + 120, 640], [x + 130, 430], 118), gone = pr(t, hit + 0.5, hit + 0.9, lin), duck = pr(t, hit - 0.05, hit + 0.05, lin) * (1 - pr(t, hit + 0.4, hit + 0.65, back));
  return (
    <g>
      <Paint />
      <Set id="grass" v={v}>
        <Under x={500} y={G - 10} r={100} /><Kid t={t} id="hips" x={500} y={G - 10} gh={GH} mood={t > again ? 'sour' : t > hit && t < hit + 0.9 ? 'shock' : 'calm'} was="calm" since={t > again ? again : hit} lx={0.9} ly={0.3} lean={-3 * bump(t, hit, hit + 0.5) + 2 * pr(t, again, again + 0.3)} />
        <Patch t={t} a={c - 250} b={c + 250} h={120} y={G - 50} />
        <Sign t={t} x={sx} y={G - 14} sink={pr(t, hit, hit + 0.07, lin)} hit={hit} />
        <Mole t={t} x={1530} y={G + 8} s={0.95} hill={1} up={mix(1, 0.25, duck)} pan={1} lx={-1} ly={-0.3} sour={t > hit + 0.4} />
        <Thanda t={t} x={x} y={G} s={1.1} k={k} feel={t > again ? 'cross' : 'shout'} dir={-1} hat={1.15 - 0.1 * bump(t, mine, mine + 0.4)} hatLift={24 * bump(t, hit, hit + 0.35) + 26 * bump(t, mine, mine + 0.45) + peek * 118} hatA={sn(t, 0.5) * 3} lx={-1} ly={0.8} shade={1 - cl(slip * 3.2)} R={gone > 0 ? (peek > 0 ? {to: [98, hatY(k, 1.15) - peek * 104], el: [140, -120]} : {}) : {world: w.hand}} L={t > hit + 0.35 && t < off + 0.2 ? {to: [mix(-110, -210, pr(t, mine - 0.12, mine + 0.05, back)), -170], el: [-120, -120]} : {}} lean={kf(t, [[cut, -4], [hit - 0.25, -8], [hit, 12], [hit + 0.4, 0], [mine - 0.1, 0], [mine + 0.1, -9], [off, -7], [off + 0.3, 0]])} sq={boing(t, hit, 0.1)} wet={cl(slip * 3 - 1)} />
        {gone < 1 && <Mallet x={w.hand[0] + gone * 420} y={w.hand[1] - 1050 * gone + 200 * gone * gone} a={w.a + gone * 400} />}
        <Clods t={t} a={hit} x={sx} y={G - 14} />
      </Set>
      <Air t={t} />
    </g>
  );
};

/* 5  So who is moving it? Not the tower. Towers are very bad at moving. It is the Sun, which seems to travel across the sky. */
const S5: React.FC<T> = ({t}) => {
  const who = wd(5, 'who'), not = wd(5, 'Not') - 0.1, bad = wd(5, 'very'), mov = wd(5, 'moving', 2), it = wd(5, 'It', 2) - 0.2, seems = wd(5, 'which') - 0.05, end = wd(5, 'sky') + 0.1;
  if (t < it) {
    const up = pr(t, L(5) - 0.1, not + 0.1, eio), y = mix(720, 1235, up), v: View = {cx: 960, cy: mix(760, 420, up), z: 1.34}, mic = pr(t, not + 0.1, not + 0.55, back) * (1 - pr(t, it - 0.45, it - 0.05, ei)), z = 1 + 0.12 * pr(t, not + 0.6, it, lin), tick = pr(t, bad + 0.35, bad + 0.42, lin);
    return (
      <g>
        <Paint />
        <Set id="meadow" v={v} blur={1} />
        <Clouds t={t * 1.5} y={mix(-60, 230, up)} n={4} c="#ffffff" o={0.6} />
        <g transform={`translate(960 600) scale(${z}) translate(-960 -600)`}>
          <Tower t={t} x={960} y={y} s={3.4} h={12.6} spin={tick * 6} sun={0.4} digits bird={<Bird t={t} lx={t > mov ? -0.4 : t > bad ? 1 : 0.6} ly={t > not + 0.4 && t < bad ? 0.9 : 0.4} a={-6 * bump(t, bad, bad + 0.5)} />} />
          {/* the fastest thing on this tower */}
          <g transform={`translate(${mix(850, 1070, pr(t, not + 0.4, it + 0.3, lin))} ${y - 128 * 3.4 + 40})`} strokeLinejoin="round" stroke={INK} strokeWidth={4.5} opacity={up > 0.7 ? 1 : 0}>
            <path d={`M-36 0Q-20 ${-10 - sn(t, 0.5) * 3} 20 -8Q30 -34 42 -34Q56 -30 48 0Z`} fill="#ffd9a0" /><path d="M42 -32L38 -52M48 -30L56 -50" fill="none" /><circle cx={-6} cy={-26} r={24} fill="#b0569b" /><path d="M-6 -26q8 -8 12 2t-14 12t-14 -18t20 -14" fill="none" strokeWidth={4} stroke="#ffe3f5" /><circle cx={44} cy={-22} r={2.5} fill={INK} />
          </g>
        </g>
        {/* the interview */}
        {mic > 0.01 && (
          <g transform={`translate(${mix(1940, 1236, mic)} ${mix(1240, 706, mic) + sn(t, 1.3) * 4}) rotate(-52)`} strokeLinejoin="round" stroke={INK}>
            <rect x={-13} y={0} width={26} height={760} fill="url(#cHat)" strokeWidth={6} /><path d="M-36 -10H36L26 54H-26Z" fill="#e4583f" strokeWidth={6} /><ellipse cx={0} cy={-56} rx={52} ry={60} fill="#5d6b8c" strokeWidth={6} />
            <path d="M-46 -76H46M-51 -52H51M-44 -28H44M-22 -110V-4M22 -110V-4M0 -114V2" stroke="#93a3c6" strokeWidth={4} /><ellipse cx={-18} cy={-84} rx={10} ry={14} fill="#dfe8fa" stroke="none" transform="rotate(20 -18 -84)" />
          </g>
        )}
        <Air t={t} />
      </g>
    );
  }
  const h = kf(t, [[it, 7.6], [seems, 7.8], [end, 16.9]], eio), v = fly(t, [[it, 590, 480, 1.64], [seems - 0.1, 600, 490, 1.6], [seems + 0.7, 960, 485, 1.03], [LE(5) + 0.7, 960, 485, 1.03]]), [tx] = tipAt(h);
  return (
    <g>
      <Paint />
      <World t={t} v={v} h={h} clock={h} path={<SunPath a={7.6} b={h - 0.5} />} sunR={64} mood={t < seems ? 'cheeky' : 'happy'} things={[{x: 1330, y: 985, r: 100, tall: 90}]} bird={<Bird t={t} />} posts={t > seems + 0.6} postK={popIn(t, seems + 0.6, 0.4)}>
        <Ride t={t} x={1330} y={1000} s={0.42} k={0.45} id="think" roll={0} feel="worry" lx={cl((tx - 1330) / 300, -1, 1)} ly={0.5} ilx={cl((tx - 1330) / 300, -1, 1)} mood={t > end - 0.4 ? 'happy' : 'calm'} />
      </World>
    </g>
  );
};

/* 6  Sunlight cannot go through the tower. So there is a dark shape on the side away from the Sun. That is a shadow. */
const S6: React.FC<T> = ({t}) => {
  const can = wd(6, 'cannot'), thr = wd(6, 'through') - 0.05, dark = wd(6, 'dark') - 0.15, side = wd(6, 'side'), that = wd(6, 'That'), word = wd(6, 'That') + 0.72, h = 8.5, [sx, sy] = sunAt(h);
  const v = knock(fly(t, [[L(6) - 0.4, 860, 525, 1.17], [thr - 0.2, 865, 530, 1.2], [dark, 880, 540, 1.18], [side + 0.4, 890, 540, 1.18], [that - 0.1, 920, 560, 1.22], [word + 0.05, 1230, 850, 2.4], [LE(6) + 0.8, 1235, 850, 2.6]], 0.7), t, thr, 9);
  const grow = pr(t, dark, dark + 0.75, eio), [tx, ty] = tipAt(h), wall = 914;
  // little lumps of sunlight: these fly to the tower and stop, those pass it by and reach the grass
  const balls: {to: P; stop?: boolean; a: number}[] = [];
  for (let i = 0; i < 26; i++) { const a = L(6) - 1.6 + i * 0.4, w = i % 3; balls.push(w === 0 ? {to: [wall, 636 + 44 * ((i / 3) % 4)], stop: true, a} : w === 1 ? {to: [1840 + rnd(i) * 40, 720 + rnd(i * 3) * 110], a} : {to: [420 + rnd(i) * 420, 920 + rnd(i * 5) * 90], a}); }
  balls.push({to: [wall, 668], stop: true, a: thr - 0.75});
  return (
    <g>
      <Paint />
      <World t={t} v={v} h={h} dark={t > dark ? 1 : 0} grow={grow} clock={9} mood="cheeky" things={[{x: 1500, y: 880, r: 24, tall: 80}]} bird={<Bird t={t} lx={-0.8} ly={0.3} a={boing(t, thr, 10)} />} posts={false}
        ground={t > word - 0.1 && (
          <g transform={`translate(1222 ${850 + (ty - 850) * ((1222 - 960) / (tx - 960)) + 1}) rotate(${(Math.atan2(ty - 850, tx - 960) * 180) / Math.PI}) skewX(-16) scale(1 ${0.86 * pr(t, word, word + 0.3, back)})`} opacity={pr(t, word, word + 0.15)}>
            <g stroke="#21472c" strokeWidth={5} strokeLinejoin="round"><Txt x={0} y={12.5} s={41} c="#21472c">shadow</Txt></g><Txt x={0} y={12.5} s={41} c="#e6f7a8">shadow</Txt>
          </g>
        )}
        behind={<g opacity={0.5 * (1 - pr(t, that, word))}>{[640, 690, 740, 790].map((y, i) => <path key={i} d={`M${sx} ${sy}L${wall} ${y}`} stroke="#fff3a0" strokeWidth={11} strokeLinecap="round" opacity={0.75 + 0.25 * sn(t, 0.7, i * 0.25)} />)}{[[1860, 700], [tx, ty], [700, 960], [480, 930]].map(([x, y], i) => <path key={i} d={`M${sx} ${sy}L${x} ${y}`} stroke="#fff3a0" strokeWidth={11} strokeLinecap="round" opacity={0.75 + 0.2 * sn(t, 0.8, i * 0.3)} />)}</g>}>
        <Thanda t={t} x={1500} y={890} s={0.42} k={0.42} hat={0.1} feel={grow > 0.8 ? 'bliss' : 'cross'} dir={-1} lx={-0.8} shade={grow > 0.8 ? 1 : 0} wet={grow > 0.8 ? 0 : 1} puff={0.8 * bump(t, dark + 0.7, dark + 1.3)} sq={0.12 * bump(t, dark + 0.65, dark + 0.95)} />
        {balls.map((b, i) => {
          const d = Math.hypot(b.to[0] - sx, b.to[1] - sy) / 930, q = (t - b.a) / d;
          if (q < 0.06 || t > word - 0.3) return null;
          const hitT = b.a + d, u = t - hitT;
          if (u > (b.stop ? 1 : 0.35)) return null;
          const x = u < 0 ? mix(sx, b.to[0], q) : b.stop ? b.to[0] - 18 - 60 * u : b.to[0], y = u < 0 ? mix(sy, b.to[1], q) : b.stop ? b.to[1] - 90 * u + 420 * u * u : b.to[1], flat = u > 0 ? Math.max(0, 1 - u * 6) : 0;
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${b.stop && u > 0 ? -u * 260 : 0}) scale(${(1 - 0.55 * flat) * (u > 0 && !b.stop ? 1 + u * 3 : 1)} ${1 + 0.4 * flat})`} opacity={u > 0 ? 1 - u / (b.stop ? 1 : 0.35) : cl(q * 6 - 0.4)}>
              <circle r={24} fill="#fff6b0" opacity={0.5} /><circle r={15} fill="url(#cSun)" stroke="#e08a14" strokeWidth={3} />
              {u > 0 && b.stop ? <path d="M-8 -5l5 5M-3 -5l-5 5M3 -5l5 5M8 -5l-5 5" stroke="#7c3f10" strokeWidth={2.4} /> : <><circle cx={-4} cy={-3} r={2.4} fill="#7c3f10" /><circle cx={6} cy={-3} r={2.4} fill="#7c3f10" /></>}
              <path d={u > 0 && b.stop ? 'M-4 7Q0 3 4 7' : 'M-4 4Q1 9 6 4'} stroke="#7c3f10" strokeWidth={2.4} fill="none" />
            </g>
          );
        })}
      </World>
      <Pop t={t} a={thr} b={thr + 0.95} x={spot(v, 850, 0)[0] - 150} y={spot(v, 0, 610)[1] - 70} s={104} c="#ffd350" r={-8}>BONK!</Pop>
    </g>
  );
};

/* 7  In the morning, the Sun is low in the east. So the shadow is long, and points west. At noon, the Sun is high. So the shadow is short. */
const S7: React.FC<T> = ({t}) => {
  const low = wd(7, 'low'), east = wd(7, 'east') - 0.05, long = wd(7, 'long') - 0.12, west = wd(7, 'west') - 0.05, at = wd(7, 'At') - 0.1, noon = wd(7, 'noon'), high = wd(7, 'high') - 0.05, sh2 = wd(7, 'shadow', 2) - 0.1, short = wd(7, 'short');
  const h = kf(t, [[L(7) - 0.3, 9.6], [low - 0.2, 8], [noon - 0.1, 8], [high + 0.35, 12]]), [tx, ty] = tipAt(h);
  const v = fly(t, [[L(7) - 0.4, 960, 490, 1.03], [at + 0.3, 960, 485, 1.03], [sh2, 965, 480, 1.06], [LE(7) + 0.7, 965, 480, 1.08]], 0.7);
  // he holds on to the end of the shade and is pulled along
  const grab = 1560, held = tx < grab + 30, x = held ? Math.max(1052, tx - 30) : grab, dragY = 850 + (ty - 850) * ((x - 960) / Math.max(60, tx - 960)), y = mix(884, held ? Math.min(938, dragY + 8) : 884, 1), pull = held && t < high + 0.3 ? 1 : 0, stop = high + 0.33, k = kf(t, [[noon, 0.42], [LE(7), 0.33]], lin);
  const [mx, my] = [mix(960, tx, 0.34), mix(850, ty, 0.34)];
  return (
    <g>
      <Paint />
      <World t={t} v={v} h={h} clock={h} path={<SunPath a={8} b={Math.max(7, t > noon ? h - 0.45 : 7)} />} sunR={mix(62, 54, pr(t, noon, high))} postsOn={[east, west]} things={[{x, y, r: 24, tall: 80}]} bird={<Bird t={t} lx={0.7} ly={0.6} />}
        ground={<path d={poly(band(h))} fill="none" stroke="#fffbe0" strokeWidth={6} strokeLinejoin="round" opacity={0.9 * Math.max(bump(t, long, long + 1), bump(t, sh2, sh2 + 1.2))} />}>
        <Thanda t={t} x={x} y={y} s={0.44} k={k} hat={0.1} feel={t > stop + 0.1 ? 'worry' : pull ? 'shock' : t > at ? 'worry' : 'bliss'} dir={-1} lx={-1} a={pull ? mix(0, 62, pr(t, noon + 0.55, noon + 0.8)) : t > stop && t < stop + 1 ? boing(t, stop, 20, 16) : 0} shade={pull || t < noon + 0.4 ? 1 : 0.9} L={pull ? {to: [-90, -190], el: [-70, -150]} : {}} R={pull ? {to: [30, -230], el: [70, -180]} : {}} hatLift={pull ? 26 : 0} />
        {pull > 0 && [0, 1, 2].map((i) => <circle key={i} cx={x + 40 + i * 34} cy={y - 6 - i * 5} r={15 - i * 3} fill="#fff8dd" opacity={0.8 - i * 0.2} />)}
        <Poof t={t} a={stop} x={x} y={y - 10} r={90} c="#fff8dd" />
        <Point t={t} a={long} b={at + 0.05} x={mx} y={my - 6} dx={10} dy={-190} s={74}>long</Point>
        <Point t={t} a={sh2} b={LE(7) + 0.6} x={tx - 30} y={ty - 24} dx={-250} dy={-110} s={70}>short</Point>
      </World>
    </g>
  );
};

/** a glass of what he will be */
const Glass: React.FC<{t: number}> = ({t}) => (
  <g strokeLinejoin="round">
    <path d="M22 60L64 -150L104 -170" stroke="#fff" strokeWidth={17} fill="none" /><path d="M22 60L64 -150L104 -170" stroke="#e4583f" strokeWidth={17} fill="none" strokeDasharray="16 16" /><path d="M-62 -84H62L46 100H-46Z" fill="#e8f8ff" opacity={0.75} />
    <path d={`M-57 -30Q-28 ${-36 + sn(t, 1) * 5} 0 -30T57 -30L46 100H-46Z`} fill="#8fd6f8" opacity={0.95} /><path d="M-62 -84H62L46 100H-46Z" fill="none" stroke={INK} strokeWidth={6} /><path d="M-44 -64L-34 80" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
    <path d="M-30 34L18 42L-24 52Z" fill="url(#cCarrot)" stroke="#7c3a12" strokeWidth={4} />{[-16, 16].map((q) => <circle key={q} cx={q - 6} cy={6} r={6} fill="#1c2440" />)}
    <g transform={`translate(-14 ${-82 + sn(t, 1.4) * 3}) rotate(-9) scale(0.62)`}><Hat t={t} /></g>
  </g>
);
/* 8  Now he is as small as a pumpkin. One more mistake, and he is a drink. */
const S8: React.FC<T> = ({t}) => {
  const as = wd(8, 'as'), pum = wd(8, 'pumpkin') - 0.05, one = wd(8, 'One') - 0.15, mis = wd(8, 'mistake'), and = wd(8, 'and'), drink = wd(8, 'drink') - 0.08, x = 1050, k = 0.28, g = geo(k);
  const v = fly(t, [[L(8) - 0.4, 1290, 640, 1.76], [pum, 1290, 640, 1.8], [one, 1290, 640, 1.8], [mis, 930, 580, 1.38], [drink, 950, 575, 1.38], [LE(8) + 0.7, 955, 575, 1.4]], 0.6);
  const tip = bump(t, as + 0.35, pum + 0.25), see = t > and - 0.1;
  return (
    <g>
      <Paint />
      <Set id="grass" v={v}>
        <Under x={600} y={G - 4} r={92} />
        <Kid t={t} id="hide" x={600} y={G - 6} gh={GH} mood={t > drink + 0.1 ? 'happy2' : t > mis - 0.3 ? 'sly' : 'calm'} was={t > drink + 0.1 ? 'sly' : 'calm'} since={t > drink + 0.1 ? drink + 0.1 : mis - 0.3} lx={t > drink + 0.1 ? -1 : t > mis - 0.3 ? 1 : 0} ly={t > drink + 0.1 ? -0.9 : 0.3} lean={2.5 * pr(t, mis, mis + 0.4) - 3.5 * pr(t, drink + 0.1, drink + 0.3)} />
        <Under x={1320} y={G + 2} r={130} /><Pumpkin x={1320} y={G + 4} s={1.12} sq={boing(t, pum, 0.07)} a={boing(t, pum, 3, 14)} />
        <Under x={x} y={G + 2} r={90} />
        <Thanda t={t} x={x} y={G + 4} s={1.12} k={k} feel={t > drink ? 'shock' : see ? 'worry' : t > pum ? 'cross' : 'smug'} dir={see ? -1 : 1} lx={see ? -1 : t > as ? 1 : 0} ly={see ? -0.7 : -0.1} hatLift={tip * 60 + 40 * bump(t, drink, drink + 0.4)} sq={-0.14 * tip + boing(t, pum + 0.15, 0.08) + 0.1 * bump(t, drink - 0.1, drink + 0.1)} fold={pr(t, pum + 0.15, pum + 0.4, back) * (1 - pr(t, and - 0.1, and + 0.1))} L={tip > 0.02 ? {to: [-94, g.brim + 10 - tip * 60], el: [-104, -100]} : t > drink ? {to: [-14, g.y2 + 14], el: [-80, -70]} : {}} R={tip > 0.02 ? {to: [94, g.brim + 10 - tip * 60], el: [104, -100]} : t > drink ? {to: [14, g.y2 + 4], el: [80, -70]} : {}} lean={t > drink ? sn(t, 0.09) * 2 : 0} />
        {/* the thought */}
        {t > drink - 0.02 && (
          <g>
            {[[1150, 540, 13], [1184, 506, 20]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r * popIn(t, drink + i * 0.05, 0.2)} fill="#fff" stroke={INK} strokeWidth={5} />)}
            <g transform={`translate(1322 ${402 + sn(t, 2.2) * 5}) scale(${popIn(t, drink + 0.06, 0.32)})`}>
              <path d="M-128 40Q-178 -10 -128 -62Q-118 -138 -36 -132Q18 -176 80 -128Q158 -124 154 -46Q192 14 136 58Q118 134 32 122Q-24 160 -72 116Q-140 116 -128 40Z" fill="#fffef8" stroke={INK} strokeWidth={6.5} strokeLinejoin="round" />
              <g transform="translate(4 24) scale(0.92)"><Glass t={t} /></g>
            </g>
          </g>
        )}
      </Set>
      <Air t={t} />
    </g>
  );
};

/** a ring of white stones: a place to park a snowman */
const Bay: React.FC<{t: number; x: number; y: number; on: number; ask: number}> = ({t, x, y, on, ask}) => {
  const g = Math.max(bump(t, on, on + 1), 0.35 + 0.15 * sn(t, 1.6)), k = popIn(t, ask);
  return (
    <g>
      <ellipse cx={x} cy={y} rx={118} ry={36} fill="#fffbd0" opacity={0.35 + 0.5 * g} />
      {[...Array(14)].map((_, i) => { const q = (i / 14) * Math.PI * 2; return <ellipse key={i} cx={x + Math.cos(q) * 118} cy={y + Math.sin(q) * 36} rx={13} ry={9} fill="#fffef8" stroke="#7b8797" strokeWidth={3} />; })}
      {k > 0 && <g transform={`translate(${x} ${y + 4}) scale(${k * (1 + 0.16 * bump(t, on, on + 0.7))}) rotate(${sn(t, 1.6) * 3})`} strokeLinejoin="round"><rect x={-9} y={-60} width={18} height={64} rx={5} fill="url(#cPole)" stroke={INK} strokeWidth={5} /><circle cy={-104} r={52} fill="#fff8e4" stroke={INK} strokeWidth={6} /><Txt x={0} y={-76} s={82} c="#e4583f">?</Txt></g>}
    </g>
  );
};
/* 9  Your turn. At five, the Sun will be low in the west. Where should Ila put him? East of the tower, or west of it? */
const S9: React.FC<T> = ({t}) => {
  const five = wd(9, 'five'), low = wd(9, 'low'), w = wd(9, 'west') - 0.05, where = wd(9, 'Where') - 0.1, e2 = wd(9, 'East') - 0.05, w2 = wd(9, 'west', 2) - 0.05;
  const h = kf(t, [[five, 12.2], [low + 0.4, 17]]), v = fly(t, [[L(9) - 0.4, 960, 500, 1.08], [five + 0.6, 960, 490, 1.005], [L(10), 960, 490, 1.012]], 0.5);
  const lk = t < e2 ? sn(t, 2.4) : t < w2 ? -1 : t < LE(9) + 0.3 ? 1 : t < LE(9) + 1.1 ? sn(t, 0.8) : 0;
  return (
    <g>
      <Paint />
      <World t={t} v={v} h={h} flat sunR={mix(58, 70, pr(t, low, w))} mood="cheeky" path={<SunPath a={12.2} b={h - 0.45} />} postsOn={[[e2], [w, w2]]} bird={<Bird t={t} lx={t > where ? lk : 0} />}
        ground={<><Bay t={t} x={540} y={905} on={e2} ask={where} /><Bay t={t} x={1380} y={905} on={w2} ask={where} /></>}>
        <Under x={960} y={1016} r={150} o={0.2} />
        <Ride t={t} x={960} y={1022} s={0.46} k={0.26} id="think" roll={0} feel={t > LE(9) + 1.1 ? 'worry' : 'calm'} lx={lk} ly={0.1} ilx={t < five - 0.2 ? 0 : t > LE(9) + 1.1 ? 0 : lk} mood={t < five - 0.2 ? 'happy2' : 'calm'} jerk={0} />
      </World>
    </g>
  );
};

/* 10  East! Away from the Sun. So she rolls him there, and they wait. It is hot and sunny. Drip. Everybody stares. */
const S10: React.FC<T> = ({t}) => {
  const east = wd(10, 'East'), rolls = wd(10, 'rolls') - 0.2, there = wd(10, 'there'), hot = wd(10, 'It') - 0.2, h2 = wd(10, 'hot'), drip = wd(10, 'Drip') + 0.14, ev = wd(10, 'Everybody') - 0.16;
  if (t < hot) {
    const x = kf(t, [[rolls, 960], [there + 0.25, 540]], eio), y = kf(t, [[rolls, 1022], [there + 0.25, 925]], eio), h = 13;
    const v = fly(t, [[L(10) - 0.4, 960, 485, 1.04], [rolls, 940, 480, 1.05], [there + 0.3, 720, 620, 1.34], [hot, 690, 660, 1.42]]);
    return (
      <g>
        <Paint />
        <World t={t} v={v} h={h} mood="cheeky" posts="E" postsOn={[east, -9]} things={[{x, y: y - 8, r: 105, tall: 70}]} bird={<Bird t={t} lx={-0.9} ly={0.6} />}>
          <Ride t={t} x={x} y={y} s={mix(0.46, 0.42, cl((960 - x) / 420))} k={0.25} id="point" roll={x} feel={t > rolls + 0.15 && t < there + 0.4 ? 'shock' : t > there + 0.5 ? 'worry' : 'calm'} lx={-1} jerk={-0.5 * bump(t, rolls, rolls + 0.5) + boing(t, there + 0.05, 1.1, 11)} mood="happy" />
          {t > rolls + 0.1 && t < there + 0.5 && [0, 1, 2, 3].map((i) => <circle key={i} cx={x + 130 + i * 30} cy={y - 8 - i * 6} r={15 - i * 3} fill="#fff8dd" opacity={0.75 * bump(t, rolls, there + 0.5)} />)}
        </World>
        <Air t={t} />
      </g>
    );
  }
  if (t < ev) {
    const x = 1000, k = 0.24, [nx, ny] = nose(x, G, 1.15, k), v = fly(t, [[hot, 935, 600, 1.36], [h2 + 0.6, 935, 605, 1.42], [drip, 935, 625, 1.5], [ev, 935, 625, 1.52]], 0.6);
    return (
      <g>
        <Paint />
        <Set id="grass" v={v}>
          <Glow x={1250} y={200} r={760} c="#fff3a0" o={0.85} />
          <Under x={500} y={G - 4} r={130} o={0.22} />
          <Kid t={t} id="tired" x={520} y={G - 4} gh={GH} mood="worry" lx={0.8} ly={0.4} dip={0.012 + 0.012 * sn(t, 1.5)} seed={0.2} />
          <Under x={x} y={G} r={78} />
          <Thanda t={t} x={x} y={G} s={1.15} k={k} feel="worry" lx={t > drip - 0.5 ? 0.8 : -0.6} ly={t > drip - 0.5 ? 1 : -0.4} wet={1} hang={hanging(t, drip - 0.9, drip)} L={{to: [-86, -70], el: [-70, -80]}} R={{to: [86, -70], el: [70, -80]}} sq={0.03 + 0.03 * sn(t, 1.2) + 0.1 * bump(t, drip, drip + 0.25)} />
          <Falling t={t} hit={drip} x={nx} y={ny} to={G + 6} />
          <Mole t={t} x={1370} y={G + 6} s={1.05} up={1} pan={1} egg={popIn(t, h2 - 0.05, 0.3)} shut={t > h2 + 0.25} lx={0} ly={-1} />
          {t > h2 && [0, 1, 2, 3].map((i) => { const q = (t * 0.9 + i / 4) % 1; return <path key={i} d="M0 0q-12 -16 0 -30t0 -30" transform={`translate(${1322 + i * 30} ${640 - q * 70})`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={Math.sin(q * 3.14) * 0.8} />; })}
        </Set>
        <g opacity={0.5}>{[0, 1, 2].map((i) => <path key={i} d={`M-40 ${940 + i * 44}Q200 ${920 + i * 44 + sn(t, 0.9, i * 0.3) * 14} 480 ${940 + i * 44}T960 ${940 + i * 44}T1440 ${940 + i * 44}T1960 ${940 + i * 44}`} stroke="#fffbe0" strokeWidth={5} fill="none" opacity={0.5} />)}</g>
        <Air t={t} />
      </g>
    );
  }
  const v = fly(t, [[ev, 960, 560, 1.08], [LE(10) + 0.9, 900, 640, 1.32]], 0.2), [lx, ly] = [748, 640];
  return (
    <g>
      <Paint />
      <Set id="stalls" v={v}>
        <Crowd t={t} mood="calm" lx={-1} ly={0.5} jolt={ev + 0.15} />
        <Falling t={t} hit={ev + 1.15} x={lx} y={ly} to={1010} r={12} />
      </Set>
    </g>
  );
};

/* 11  Then the shade comes creeping over the grass. Over his boots. Over his enormous hat. Aah. */
const S11: React.FC<T> = ({t}) => {
  const comes = wd(11, 'comes') - 0.3, grass = wd(11, 'grass'), boots = wd(11, 'boots') - 0.1, hat = wd(11, 'hat') - 0.1, aah = wd(11, 'Aah') + 0.02, x = 900, k = 0.21, s = 1.2;
  const edge = kf(t, [[comes - 0.6, 1800], [comes, 1700], [grass + 0.2, 1230], [boots - 0.15, 1040], [boots + 0.25, 860], [hat, 720], [aah + 0.4, -300]], lin), rise = kf(t, [[boots - 0.05, 0], [boots + 0.3, 0.16], [hat - 0.25, 0.55], [hat + 0.2, 1]], eio);
  const v = fly(t, [[L(11) - 0.4, 1010, 600, 1.34], [grass + 0.1, 1010, 620, 1.42], [grass + 0.75, 1110, 730, 2.25], [boots + 0.55, 1110, 730, 2.3], [hat - 0.1, 880, 610, 1.52], [aah, 880, 610, 1.56], [LE(11) + 0.8, 875, 605, 1.5]], 0.6);
  const g = geo(k), done = rise > 0.98, tug = bump(t, hat - 0.1, hat + 0.3);
  return (
    <g>
      <Paint />
      <Set id="grass" v={v}>
        <Glow x={500} y={300} r={700} c="#fff3a0" o={0.6 * (1 - pr(t, hat, aah + 0.3))} />
        <Patch t={t} a={edge} b={2500} line="a" />
        <Dim k={pr(t, aah - 0.2, aah + 0.3)}><Kid t={t} id="tired" x={460} y={G - 4} gh={GH} mood={t > aah - 0.1 ? 'happy' : t > grass ? 'shock' : 'worry'} was={t > aah - 0.1 ? 'shock' : 'worry'} since={t > aah - 0.1 ? aah - 0.1 : grass} lx={1} ly={0.3} /></Dim>
        <Thanda t={t} x={x} y={G} s={s} k={k} feel={done ? 'bliss' : t > boots ? 'joy' : t > grass - 0.3 ? 'shock' : 'worry'} lx={0.8} ly={t > boots ? 0.7 : 0.9} rise={rise} wet={done ? 0 : 1 - rise} L={{to: [-80, mix(-60, g.brim + 26, tug)], el: [-70, -90]}} R={{to: [80, mix(-60, g.brim + 26, tug)], el: [70, -90]}} puff={1.5 * bump(t, aah, aah + 0.8) + 0.3 * sn(t, 1.1) * (t > aah ? 1 : 0)} sq={0.1 * bump(t, boots, boots + 0.3) + 0.14 * bump(t, aah - 0.15, aah + 0.1) - 0.1 * bump(t, aah + 0.1, aah + 0.7)} hatLift={24 * bump(t, aah + 0.05, aah + 0.7)} />
        {t > aah && [...Array(9)].map((_, i) => { const q = pr(t, aah + 0.05 + i * 0.05, aah + 1 + i * 0.05, eo), an = (i / 9) * Math.PI * 2; return <path key={i} transform={`translate(${x + Math.cos(an) * 190 * q} ${620 + Math.sin(an) * 130 * q}) rotate(${q * 120}) scale(${0.9 * Math.sin(q * 3.14)})`} d="M0 -18V18M-16 -9L16 9M-16 9L16 -9M-5 -14L0 -9L5 -14M-5 14L0 9L5 14" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" fill="none" />; })}
        {/* the mole pulls the edge of the shade over himself too */}
        <Mole t={t} x={1290} y={G + 6} s={1} up={1} pan={1 - pr(t, grass + 0.9, grass + 1.2)} lx={-1} ly={0} shut={t > boots} />
      </Set>
      <rect width={1920} height={1080} fill="#7fb4ff" opacity={0.13 * pr(t, hat, aah + 0.2)} />
      <Air t={t} c="#ffffff" />
    </g>
  );
};

/* 12  Five o'clock! He wins a cup. Smallest Snowman. */
const S12: React.FC<T> = ({t}) => {
  const five = wd(12, 'Five'), he = wd(12, 'He') - 0.42, spoon = wd(12, 'cup') - 0.22, small = wd(12, 'Smallest') - 0.55, y = 940;
  if (t < he) return <g><Paint /><Clock t={t} a={L(12) - 0.4} h={17} spin={-30 * (1 - pr(t, five + 0.05, five + 0.18, back))} as="party" sun={1} dy={90} hop={Math.abs(sn(t, 0.7))} /><Confetti t={t} a={five + 0.15} x={960} y={200} n={46} v={1100} /></g>;
  if (t < spoon) {
    const v = fly(t, [[he, 1010, 560, 1.12], [spoon, 1000, 600, 1.16]]), down = pr(t, he + 0.24, he + 0.4);
    return (
      <g>
        <Paint />
        <Set id="stalls" v={v}>
          <Under x={1090} y={y} r={120} /><Ladder x={1318} y={y} h={1300} />
          <Kid t={t} id="judge" x={1090} y={y} gh={760} lx={mix(0.2, -0.9, down)} ly={mix(-1, 1, down)} wide={mix(1, 1.3, down)} lean={kf(t, [[he, 0], [he + 0.4, 0], [he + 0.65, -4]])} />
          <Under x={700} y={y} r={70} />
          <Thanda t={t} x={700} y={y} s={1} k={0.2} feel="smug" lx={0.6} ly={-1} L={{to: [-70, -100], el: [-60, -60]}} R={{to: [84, -150 + sn(t, 0.35) * 16], el: [70, -90]}} />
        </Set>
      </g>
    );
  }
  if (t < small) {
    const v = fly(t, [[spoon, 960, 600, 1.34], [small, 940, 610, 1.4]]), s = pr(t, spoon, spoon + 0.25, back);
    return (
      <g>
        <Paint />
        <Set id="stalls" v={v}>
          <Under x={1158} y={y} r={120} /><Kid t={t} id="judgebend" x={1158} y={y} gh={760} lx={-0.8} ly={0.8} wide={0.75} lean={-1.5 * s} dip={0.02 * s} />
          <Under x={800} y={y} r={74} />
          <Thanda t={t} x={800} y={y} s={1.1} k={0.2} feel="proud" sq={-0.1 * s} L={{to: [-74, -70], el: [-70, -100]}} />
        </Set>
      </g>
    );
  }
  const v = knock(fly(t, [[small, 960, 560, 1.12], [small + 0.4, 960, 570, 1.16], [LE(12) + 1, 975, 580, 1.2]], 0.4), t, small + 0.16, 14), land = pr(t, small - 0.05, small + 0.16, ei), cross = t > wd(12, 'Smallest') + 0.55;
  return (
    <g>
      <Paint />
      <Set id="stalls" v={v}>
        <Confetti t={t} a={small + 0.16} x={930} y={420} n={60} v={1500} />
        <Under x={430} y={y} r={120} /><Kid t={t} id="judgecup" x={430} y={y} gh={720} flip lx={0.7} ly={0.2} lean={2 * bump(t, small + 0.2, small + 0.7)} />
        <Glow x={930} y={650} r={440} c="#fff3a8" o={0.9} />
        <Under x={930} y={y + 4} r={210} />
        <Cup t={t} x={930} y={mix(-60, y + 6, land)} s={1.5} mark={['Smallest', 'Snowman']} a={boing(t, small + 0.16, 3)} />
        <Under x={1420} y={y} r={74} />
        <Thanda t={t} x={1420} y={y} s={1.1} k={0.2} dir={-1} feel={cross ? 'cross' : 'joy'} lx={cross ? 0 : -1} ly={cross ? 0 : -0.8} L={cross ? {} : {to: [-80, -150], el: [-70, -90]}} R={cross ? {} : {to: [80, -150], el: [70, -90]}} sq={0.2 * bump(t, small + 0.16, small + 0.4)} hatLift={50 * bump(t, small + 0.16, small + 0.6)} />
      </Set>
    </g>
  );
};

/* 13  At sunset, he bangs his sign into the sunny grass, west of the tower. "My shade." Everybody laughs. But he is not wrong. He is early. Tomorrow morning, the shade will come right here. */
const S13: React.FC<T> = ({t}) => {
  const hit = wd(13, 'bangs') - 0.02, sunny = wd(13, 'sunny') - 0.15, west = wd(13, 'west') - 0.05, my = wd(13, 'My') - 0.2, all = wd(13, 'Everybody') - 0.15, but = wd(13, 'But') - 0.1, he = wd(13, 'He', 3) - 0.05, early = wd(13, 'early') - 0.05, tom = wd(13, 'Tomorrow') - 0.22, come = wd(13, 'come') - 0.35, here = wd(13, 'here'), card = LE(13) + 0.75;
  const near = t < sunny || (t >= my && t < all) || (t >= but && t < tom);
  if (near) {
    const x = 860, sx = 1270, gy = 930, k = 0.2, jump = 210 * bump(t, hit - 0.42, hit + 0.2), v = knock(fly(t, t < sunny ? [[L(13) - 0.4, 1040, 640, 1.34], [hit, 1050, 640, 1.4], [sunny, 1050, 640, 1.42]] : t < all ? [[my, 1050, 680, 1.44], [all, 1050, 680, 1.48]] : [[but, 1055, 690, 1.46], [he, 1055, 690, 1.5], [tom, 1055, 690, 1.53]], 0.5), t, hit, 24, 0.5);
    const top: P = [sx, gy - 274], w = blow(t, hit, top, 1, 1, [x + 90, 840], [x + 285, 510], 118), gone = pr(t, hit + 0.5, hit + 0.95, lin), sink = pr(t, hit, hit + 0.07, lin), wink = t > early && t < early + 0.7;
    const jx = x + 100 * bump(t, hit - 0.42, hit + 0.2), duck = pr(t, hit - 0.3, hit - 0.15, lin) * (1 - pr(t, hit + 0.45, hit + 0.75, back));
    return (
      <g>
        <Paint />
        <Set id="evening" v={v} blur={1}>
          <Glow x={1800} y={330} r={900} c="#fff0a8" o={0.8} />
          <Slant x={sx} y={gy - 8} r={26} len={-520} o={0.22} /><Slant x={x} y={gy} r={56} len={-330} o={0.26} /><Slant x={600} y={gy - 30} r={60} len={-360} o={0.22} />
          <Cup t={t} x={600} y={gy - 24} s={0.58} star a={boing(t, hit, 3)} />
          <Sign t={t} x={sx} y={gy - 8} sink={sink} hit={hit} glow={0.5 * bump(t, my, my + 1)} />
          <Mole t={t} x={1566} y={gy + 8} s={0.88} up={mix(1, 0.2, duck) + 0.22 * bump(t, but, wd(13, 'wrong')) } pan={1} lx={-1} ly={-0.3} shut={duck > 0.5 || (t > wd(13, 'wrong') && t < he)} />
          <Thanda t={t} x={jx} y={gy - jump} s={1.15} k={k} feel={t > but ? (wink ? 'joy' : 'smug') : t > my ? 'proud' : t > hit ? 'joy' : 'cross'} lx={t > but ? (t > early ? 0 : 0.7) : 0.8} ly={t > but ? 0 : -0.5} fold={pr(t, my + 0.1, my + 0.35, back) * (t < but ? 1 : 1 - pr(t, he, he + 0.2))} R={gone > 0 || t > sunny ? (t > he ? {to: [90, -150 - 14 * boing(t, early, 1, 14)], el: [80, -90]} : {}) : {world: w.hand}} hatLift={jump * 0.2 + 34 * bump(t, early, early + 0.4) + 30 * bump(t, hit, hit + 0.4)} sq={boing(t, hit + 0.2, 0.18) + 0.08 * bump(t, early, early + 0.3)} hatA={t > early ? -8 * pr(t, early, early + 0.2, back) : 0} />
          {t < sunny && gone < 1 && <Mallet x={w.hand[0] + gone * 420} y={w.hand[1] - 1050 * gone + 200 * gone * gone} a={w.a + gone * 400} />}
          <Clods t={t} a={hit} x={sx} y={gy - 8} />
        </Set>
        <Air t={t} c="#fff3bf" />
      </g>
    );
  }
  if (t >= all && t < but) {
    const v = fly(t, [[all, 960, 590, 1.1], [but, 960, 600, 1.18]]);
    return (
      <g>
        <Paint />
        <Set id="stalls" v={v}>
          <Crowd t={t} mood="laugh" was="calm" since={all + 0.02} lx={-0.6} laugh={1} />
          <Under x={1010} y={1026} r={90} />
          <Kid t={t} id="laugh" x={1010} y={1026} gh={720} mood="laugh" lean={sn(t, 0.6) * 3} dip={0.03 * Math.abs(sn(t, 0.45))} />
        </Set>
        <rect width={1920} height={1080} fill="#ffb13d" opacity={0.2} style={{mixBlendMode: 'multiply'}} />
        <rect width={1920} height={1080} fill="#ffe08a" opacity={0.12} />
      </g>
    );
  }
  if (t < my) {
    const v = fly(t, [[sunny, 960, 550, 1.04], [west, 960, 545, 1.015], [my, 960, 545, 1.005]]);
    return (
      <g>
        <Paint />
        <World t={t} v={v} h={17.2} place="evening" sunR={60} postsOn={[-9, west]} things={[{x: 1330, y: 900, r: 26, tall: 60}, {x: 1484, y: 890, r: 14, tall: 60}]} bird={<Bird t={t} as="party" lx={0.8} />} ground={<Glow x={1370} y={900} r={240} c="#fff6b0" o={0.8} />}>
          <Sign t={t} x={1484} y={896} s={0.42} sink={1} />
          <Thanda t={t} x={1325} y={905} s={0.46} k={0.2} feel="proud" lx={0.5} />
        </World>
        <Air t={t} />
      </g>
    );
  }
  // night in two seconds, sunrise, and the shade rolls up to the sign
  const dusk = pr(t, tom, tom + 0.4, ei), dawn = pr(t, tom + 0.75, tom + 1.45, eio), dayl = pr(t, tom + 0.55, tom + 0.6, lin), night = dusk * (1 - dawn), h = t < tom + 0.58 ? mix(17.3, 18.2, dusk) : mix(6.7, 8, pr(t, tom + 0.7, come + 0.4)), grow = pr(t, come, here + 0.02, ei), in1 = grow * (tipAt(h)[0] - 960) + 960;
  const px = 1318, sgx = 1476, py = 878, covered = in1 > px + 10, land = here + 0.02, v = knock(fly(t, [[tom, 960, 500, 1.04], [come - 0.05, 970, 510, 1.05], [here, 1230, 730, 1.66], [card, 1240, 740, 1.74]], 0.4), t, land, 7), mq = cl((t - tom - 0.1) / 1.15);
  const g = pr(t, card, card + 0.3);
  return (
    <g>
      <Paint />
      {g < 1 && (
        <World t={t} v={v} h={h} place={dayl > 0.5 ? 'meadow' : 'evening'} sunR={62} sunO={dayl > 0.5 ? pr(t, tom + 0.75, tom + 1) : 1 - dusk} dark={dayl > 0.5 ? (grow > 0 ? 1 : 0) : 1 - dusk} grow={dayl > 0.5 ? Math.max(0.02, grow) : 1} things={[]} posts={false} bird={<Bird t={t} as={night > 0.5 ? 'sleep' : 'look'} lx={0.8} ly={0.6} />} behind={<rect x={-96} y={-54} width={2112} height={1188} fill="#ffc98a" opacity={0.3 * (dayl > 0.5 ? 1 - pr(t, tom + 1.3, here) : 0)} />}
          over={night > 0.01 && (
            <g>
              <rect x={-96} y={-54} width={2112} height={1188} fill="#4a63c8" opacity={0.62 * night} />
              <g opacity={night}>{[...Array(40)].map((_, i) => <circle key={i} cx={300 + rnd(i) * 1500} cy={rnd(i * 3) * 430} r={2.5 + rnd(i * 5) * 3.5} fill="#fffbe0" opacity={0.5 + 0.5 * sn(t, 0.7, rnd(i * 9))} />)}</g>
              <g transform={`translate(${mix(620, 1880, mq)} ${430 - Math.sin(mq * Math.PI) * 240}) rotate(-20)`} opacity={night}><Glow x={0} y={0} r={170} c="#ffffff" o={0.5} /><path d="M14 -52A54 54 0 1 0 14 52A42 42 0 1 1 14 -52Z" fill="#fff8d8" stroke="#c9b776" strokeWidth={4} /></g>
            </g>
          )}>
          <Sign t={t} x={sgx} y={py - 4} s={0.42} sink={1} shade={covered ? 1 : 0} hit={land} />
          <Thanda t={t} x={px} y={py + 6} s={0.5} k={0.2} feel={covered ? 'bliss' : night > 0.4 ? 'bliss' : 'smug'} shade={covered ? 1 : 0} dir={-1} lx={covered ? 0 : -0.8} L={{to: [-86, covered ? -140 : -70], el: [-70, -90]}} R={{to: [86, covered ? -140 : -70], el: [70, -90]}} hatLift={34 * bump(t, land, land + 0.5)} puff={1.2 * bump(t, land + 0.05, land + 0.7)} sq={0.12 * bump(t, land - 0.1, land + 0.15)} />
        </World>
      )}
      {g > 0 && <g opacity={g}><Last t={t} a={card} /></g>}
      <Air t={t} />
    </g>
  );
};

/** small drawings for the last card */
const Mini: React.FC<{sun: P; d: number; len: number}> = ({sun, d, len}) => (
  <g strokeLinejoin="round" transform="translate(-8 0) scale(1.02)"><ellipse cx={0} cy={36} rx={74} ry={15} fill="#a9d56c" /><path d={d ? `M${-d * 12} 28H${d * (len - 14)}L${d * len} 35L${d * (len - 14)} 42H${-d * 12}Z` : `M-14 34H14L9 ${34 + len}H-9Z`} fill="#2f5188" /><path d="M-12 36V-8H12V36Z" fill="#f1c98a" stroke={INK} strokeWidth={4} /><path d="M-20 -6L0 -32L20 -6Z" fill="#d5523c" stroke={INK} strokeWidth={4} /><circle cx={sun[0]} cy={sun[1]} r={13} fill="#ffcf3f" stroke="#e08a14" strokeWidth={4} /></g>
);
const Last: React.FC<{t: number; a: number}> = ({t, a}) => {
  const v = fly(t, [[a, 1000, 600, 1.1], [a + 7, 1040, 600, 1.16]], 0.5), blink = bump(t, a + 3.6, a + 4.1);
  return (
    <g>
      <Set id="meadow" v={v} blur={1} />
      <Patch t={t} a={1470} b={2100} y={905} h={150} />
      <g>
        <Sign t={t} x={1672} y={822} s={0.96} a={-2} shade={1} />
        <Thanda t={t} x={1580} y={1000} s={0.82} k={0.2} feel={blink > 0.05 ? 'bliss' : 'smug'} shade={1} lx={0} dir={-1} sq={0.02 * sn(t, 1.8)} hatLift={18 * blink} />
        <Mole t={t} x={1780} y={1004} s={0.72} up={1} pan={1} shut />
      </g>
      <g transform="translate(-68 78) scale(0.84)">
        <Recap t={t} a={a + 0.05} veil="none" rows={[
          {q: 'The shadow falls away from the Sun', pic: <Mini sun={[-50, -28]} d={1} len={56} />},
          {q: 'Low Sun, long shadow', pic: <Mini sun={[-54, -4]} d={1} len={72} />},
          {q: 'High Sun, short shadow', pic: <Mini sun={[0, -50]} d={0} len={15} />},
          {q: 'Shadow: morning west, evening east', pic: <Mini sun={[54, -4]} d={-1} len={72} />},
        ]} />
      </g>
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffd350', 860, 480]},
  {C: S2, from: ['#ffe9a8', 960, 480]},
  {C: S3, from: ['#8fb6e8', 1250, 620]},
  {C: S4, from: ['#ffd350', 960, 520]},
  {C: S5, from: ['#8fb6e8', 700, 800]},
  {C: S6, from: ['#ffe28a', 1500, 330]},
  {C: S7, from: ['#ffe28a', 500, 980]},
  {C: S8, from: ['#f7a34b', 1020, 800]},
  {C: S9, from: ['#bfe6fa', 1200, 400]},
  {C: S10, from: ['#ffd350', 540, 850]},
  {C: S11, from: ['#8fb6e8', 1500, 800]},
  {C: S12, from: ['#ffe9a8', 960, 480]},
  {C: S13, from: ['#ffc56b', 1440, 900]},
];
