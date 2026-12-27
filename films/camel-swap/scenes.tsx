// "What If Two Camels Swapped Deserts?"  One scene per line of script.txt. Rajasthan is on the left, Ladakh on the right, always.
import React from 'react';
import {L, LE, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {Point} from './text';
import {Camel, HeadOut, INK, headAt, type Kind} from './camel';
import {
  Banner, Bush, Cactus, Cap, Card, CardFront, Castle, Cup, Deodar, FlatTree, Gust, Icicle, LegsUp, Lizard, LunchHump, Marmot, Milestone, Mound, Paint, Penguin, Plane, Puff, Set, SnowCap, Snowfall, Suitcase, Sunny, Tap, WoodSign, boing, bump, capAt, lin, popIn,
} from './cast';

type T = {t: number};
const START = (i: number) => (i ? L(i) - 0.32 : 0);
/** a walk from x0 to x1: planted feet stay planted, and the last step brings them together */
const walk = (t: number, a: number, b: number, x0: number, x1: number, s: number) => {
  const p = cl((t - a) / (b - a)), q = p < 0.12 ? (p * p) / 0.24 : p > 0.88 ? 0.88 - (1 - p) ** 2 / 0.24 : p - 0.06, x = mix(x0, x1, cl(q / 0.88));
  return {x, go: p >= 1 || p <= 0 ? null : Math.abs(x - x0) / s};
};
/** two places side by side: Rajasthan left, Ladakh right. at = where they meet */
const Split: React.FC<{at?: number; left: any; right: any}> = ({at = 960, left, right}) => {
  const id = React.useId().replace(/\W/g, ''), k = 34;
  return (
    <g>
      <clipPath id={id + 'l'}><path d={`M-20 -20H${at + k}L${at - k} 1100H-20Z`} /></clipPath><clipPath id={id + 'r'}><path d={`M${at + k} -20H1940V1100H${at - k}Z`} /></clipPath>
      <g clipPath={`url(#${id}l)`}><g transform={`translate(${at / 2 - 960} 0)`}>{left}</g></g><g clipPath={`url(#${id}r)`}><g transform={`translate(${(at + 1920) / 2 - 960} 0)`}>{right}</g></g>
      <path d={`M${at + k} -20L${at - k} 1100`} stroke={INK} strokeWidth={26} /><path d={`M${at + k} -20L${at - k} 1100`} stroke="#fffaf0" strokeWidth={15} />
    </g>
  );
};
/** steam out of an ear */
const Steam: React.FC<{t: number; a: number; at: P; d: number; s?: number}> = ({t, a, at, d, s = 1}) => t < a ? null : (
  <g>{[0, 1].map((ink) => <g key={ink} fill={ink ? '#fff' : '#9fb6ca'}>{[...Array(9)].map((_, i) => { const u = (t - a) * 1.4 + i / 9, q = u % 1, k = Math.floor(u); return u - q < 1 && u < 1 && q > (t - a) * 1.4 ? null : <circle key={i} cx={at[0] + d * q * 250 * s + (rnd(i + k * 9) - 0.5) * 70 * q} cy={at[1] - q * 150 * s - q * q * 60 * s + (rnd(i * 3 + k) - 0.5) * 60 * q} r={((9 + q * 46) * (0.8 + rnd(i * 5 + k) * 0.4) * cl((1 - q) * 3) + (ink ? 0 : 5)) * s} />; })}</g>)}</g>
);
const Note: React.FC<{x: number; y: number; s?: number; r?: number; o?: number}> = ({x, y, s = 1, r = 0, o = 1}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}><path d="M0 0V-62L44 -74V-14" stroke={INK} strokeWidth={15} fill="none" strokeLinejoin="round" /><ellipse cx={-12} cy={2} rx={18} ry={13} fill="#e4583f" stroke={INK} strokeWidth={5} /><ellipse cx={32} cy={-12} rx={18} ry={13} fill="#e4583f" stroke={INK} strokeWidth={5} /></g>;
const Evening: React.FC = () => <g><rect x={-200} y={-200} width={2400} height={1500} fill="#7f8fe6" opacity={0.24} /><circle cx={1010} cy={150} r={62} fill="#fffdf0" /><circle cx={1010} cy={150} r={110} fill="#fffdf0" opacity={0.28} />{[...Array(16)].map((_, i) => <circle key={i} cx={rnd(i) * 1900} cy={rnd(i * 3) * 230} r={3 + rnd(i * 5) * 3} fill="#fffef2" />)}</g>;
const Cloud: React.FC<{x: number; y: number; s?: number; children?: any}> = ({x, y, s = 1, children}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-110 30C-160 30 -160 -30 -108 -34C-104 -84 -36 -96 -14 -60C20 -96 84 -74 82 -30C138 -32 140 30 94 30Z" fill="#fff" stroke="#a9c4dc" strokeWidth={6} strokeLinejoin="round" />{children}</g>;

/* 0 ---- the postcard, and the truth */
const S0: React.FC<T> = ({t}) => {
  const out = wd(0, 'And') + 0.05, yes = wd(0, 'Yes') - 0.25, he = wd(0, 'He') - 0.15, so = wd(0, 'So') - 0.1;
  const v = t < yes ? fly(t, [[out, 960, 560, 1.12], [yes, 960, 640, 1.3]]) : t < he ? fly(t, [[yes, 960, 700, 1.95], [he, 960, 690, 2.1]]) : fly(t, [[he, 960, 540, 1.04], [so, 990, 600, 1.18], [LE(0), 1010, 640, 1.42]]);
  const shrug = pr(t, so + 0.3, so + 0.55, back), peek = popIn(t, wd(0, 'says') - 0.2) * (1 - pr(t, wd(0, 'well') + 0.35, wd(0, 'And') - 0.05, ei));
  return (
    <g><Paint />
      <Set id="ladakh" v={v}>
        <LegsUp t={t} x={900} y={920} s={1.4} kick={bump(t, yes, yes + 1.5) + 0.7 * bump(t, he + 1.3, he + 2.2)} droop={pr(t, so, so + 0.4)} />
        <Suitcase x={520} y={990} s={0.95} open={0.75} stuff="#ffd27a" />
        <Marmot t={t} x={1400} y={985} s={1.15} lx={t > so ? 0 : -0.8} ly={t > so ? 0 : -0.3} shrug={shrug} wide={t < he ? 1.3 : 1.05} />
      </Set>
      <Snowfall t={t} n={50} />
      {peek > 0 && <Marmot t={t} x={mix(1540, 1742, peek)} y={1030} s={1.9} lx={t > wd(0, 'is') ? 0 : -1} ly={-0.3} wide={t > wd(0, 'is') ? 1.35 : 1} />}
      <Card t={t} a={-1} turn={wd(0, 'Lovely')} w0={-2} w1={-1} out={out} x={960} y={540} s={1.62} r={-1.5} pose="cool" who="toofan" />
    </g>
  );
};

/* 1 ---- Toofan at home */
const S1: React.FC<T> = ({t}) => {
  const a = START(1), legs = wd(1, 'long'), feet = wd(1, 'wide'), hump = wd(1, 'one', 2), say = wd(1, 'A') - 0.2;
  const w = walk(t, a - 0.6, wd(1, 'hot') + 0.4, -420, 700, 1.05);
  const v = t < legs - 0.12 ? fly(t, [[a, 960, 540, 1.02], [legs, 985, 550, 1.05]]) : t < say ? fly(t, [[legs - 0.12, 740, 720, 1.6], [legs + 0.4, 740, 800, 1.75], [feet - 0.1, 740, 860, 1.95], [feet + 0.5, 740, 880, 2.15], [hump - 0.15, 700, 470, 1.8], [say, 700, 460, 1.9]]) : fly(t, [[say, 740, 470, 1.62], [LE(1) + 0.3, 745, 455, 1.7]]);
  const pose = pr(t, say + 0.1, say + 0.5, back);
  return (
    <g><Paint />
      <Set id="dunes" v={v}>
        <Sunny x={1180} y={150} r={76} t={t} />
        <Milestone x={1530} y={985} s={1.12}>{['Hot', 'desert']}</Milestone>
        <Lizard t={t} x={1540} y={602} s={0.8} flip up={0} lx={0.7} ly={-0.2} wide={t > wd(1, 'desert', 3) ? 1.25 : 1} />
        {t > say && <Lizard t={t} x={620} y={470 + (1 - popIn(t, wd(1, 'desert', 3) - 0.1)) * 190} s={0.72} up={1} lx={t > wd(1, 'he', 2) ? 0 : 0.8} ly={0} wide={1.25} />}
        <Camel t={t} kind="toofan" x={w.x} y={985} s={1.05} go={w.go} hy={-34 * pose} hx={-26 * pose} ha={-13 * pose} look={{smile: 0.6 + pose, lid: t > say ? 0.6 : 0.3, lx: t > say ? 0 : 0.4, gape: t > say && t < wd(1, 'he', 2) ? 0.35 * Math.abs(Math.sin(t * 9)) : 0}} glow={{legs: bump(t, legs, feet + 0.1), feet: bump(t, feet, hump - 0.1), hump: bump(t, hump, say)}} />
      </Set>
    </g>
  );
};

/* 2 ---- Momo at home, then two suitcases */
const S2: React.FC<T> = ({t}) => {
  const a = START(2), legs = wd(2, 'short'), hair = wd(2, 'long'), hump = wd(2, 'two'), so = wd(2, 'So') - 0.25, snap = wd(2, 'swap');
  if (t >= so) {
    const shut = pr(t, snap - 0.12, snap + 0.06, ei), hop = boing(t, snap + 0.06, 22, 7), v: View = {cx: 960, cy: 560, z: 1.06 + 0.05 * pr(t, so, LE(2) + 0.4)};
    return (
      <g><Paint />
        <Split left={<Set id="dunes" v={v}><Camel t={t} kind="toofan" x={750} y={985} s={0.98} hy={40 * shut} look={{lx: 0.9, ly: shut > 0 ? 0 : 0.8, smile: 1.1, lid: 0.35}} feet={[[0, -90 * bump(t, snap - 0.35, snap + 0.05)], [0, 0], [0, 0], [0, 0]]} /><Suitcase x={1130} y={1010 - Math.abs(hop) * 26} s={1.15} open={1 - shut} stuff="#8fc3e8" /></Set>}
          right={<Set id="ladakh" v={v}><Camel t={t} kind="momo" x={1165} y={985} s={1.08} flip hy={34 * shut} look={{lx: 0.9, ly: shut > 0 ? 0 : 0.8, smile: 1.1}} feet={[[0, -70 * bump(t, snap - 0.35, snap + 0.05)], [0, 0], [0, 0], [0, 0]]} /><Suitcase x={730} y={1010 - Math.abs(hop) * 26} s={1.15} c="#3a86c4" open={1 - shut} stuff="#ffd27a" /></Set>} />
      </g>
    );
  }
  const w = walk(t, a - 0.6, wd(2, 'desert') + 0.3, 2340, 1220, 1.2), v = t < legs - 0.1 ? fly(t, [[a, 960, 540, 1.02], [legs, 930, 520, 1.07]]) : fly(t, [[legs - 0.1, 1200, 800, 1.7], [legs + 0.4, 1200, 850, 1.9], [hair - 0.05, 1250, 700, 1.55], [hump - 0.1, 1190, 490, 1.58], [so, 1190, 480, 1.66]]);
  return (
    <g><Paint />
      <Set id="ladakh" v={v}>
        <Snowfall t={t} n={34} />
        <WoodSign t={t} x={378} y={1010} s={0.86}>Cold desert</WoodSign><Marmot t={t} x={378} y={706} s={0.62} lx={0.8} ly={0.4} />
        <Camel t={t} kind="momo" x={w.x} y={1000} s={1.2} go={w.go} flip look={{smile: 0.9, lx: t > hump ? 0 : 0.3}} wind={-12 * bump(t, hair, hump)} humps={[0.92, 0.92]} glow={{legs: bump(t, legs, hair), hair: bump(t, hair, hump + 0.1), hump: bump(t, hump, so)}} />
      </Set>
    </g>
  );
};

/* 3 ---- crunch */
const S3: React.FC<T> = ({t}) => {
  const a = START(3), but = wd(3, 'But') - 0.15, cr = wd(3, 'Crunch') + 0.08;
  if (t < but) {
    const p = (t - a) / (but - a);
    return <g><Paint /><Set id="dunes" v={{cx: 900 + p * 120, cy: 470, z: 1.24}} blur={0.4} /><g opacity={0.95}>{[0, 1, 2].map((i) => <Cloud key={i} x={((i * 800 - t * 420) % 2400 + 2400) % 2400 - 240} y={[190, 860, 420][i]} s={[1, 1.4, 0.7][i]} />)}</g><Plane t={t} x={mix(560, 1010, eo(p))} y={620 + sn(t, 1.9) * 16} s={2.05} a={-3 + sn(t, 2.3) * 2.5} mood={t > wd(3, 'mail') ? 'happy' : 'happy2'} lx={t > wd(3, 'mail') ? 0 : 0.6} />{[0, 1, 2].map((i) => { const q = (t * 0.7 + i / 3) % 1; return <g key={i} transform={`translate(${430 - q * 620} ${450 + sn(t, 1.2, i) * 60 + i * 40}) rotate(${q * 200 + i * 60}) scale(1.1)`} opacity={cl(q * 6)}><rect x={-34} y={-22} width={68} height={44} rx={4} fill="#fff" stroke={INK} strokeWidth={5} /><path d="M-32 -20L0 4L32 -20" fill="none" stroke="#e4583f" strokeWidth={5} /></g>; })}</g>;
  }
  const inn = t >= cr, k = inn ? 1 + boing(t, cr, 17, 3.6) * 0.45 : 0, crouch = pr(t, cr - 0.55, cr - 0.2) * (1 - pr(t, cr - 0.14, cr, ei)), jump = pr(t, cr - 0.17, cr, ei);
  const v = knock(fly(t, [[but, 940, 560, 1.08], [wd(3, 'small'), 1000, 640, 1.2], [cr, 1040, 640, 1.25], [cr + 0.5, 1070, 650, 1.32]]), t, cr, 34, 0.5);
  const tiny = inn ? 0 : 1;
  return (
    <g><Paint />
      <Set id="dunes" v={v}>
        <Plane t={t} x={1130} y={inn ? 806 : 800} s={1.15} sag={k} splay={cl(k)} hole={inn ? 1 : 0} spin={inn ? 0 : 0} mood={inn ? 'shock' : t > wd(3, 'small') ? 'worry' : 'calm'} was={t > wd(3, 'small') && !inn ? 'calm' : undefined} since={wd(3, 'small')} lx={inn ? (t > cr + 0.8 ? 0 : -0.9) : -0.9} ly={-0.4}
          inside={inn && <Camel t={t} kind="toofan" x={-130} y={150 + k * 14} s={0.74} shadow={false} hy={k * 20} look={{lid: t > cr + 0.75 ? 0.35 : 0, smile: t > cr + 0.75 ? 1.5 : -0.4, brow: t > cr + 0.75 ? 0 : 1, lx: t > cr + 0.75 ? 0 : 0.7, big: t > cr + 0.75 ? 1 : 1.25}} />} />
        {tiny > 0 && <Camel t={t} kind="toofan" x={430 + jump * 520} y={985 - Math.sin(jump * Math.PI * 0.8) * 150} s={1.05} sq={crouch * 0.16 - jump * 0.1} hx={t > wd(3, 'small') ? 20 : 0} hy={t > wd(3, 'very') ? 60 * (1 - jump) : 0} look={{lx: 0.9, ly: 0.7, lid: 0.12, smile: 0.4}} />}
        <Suitcase x={inn ? 560 : 660} y={1012} s={0.9} />
        <Puff t={t} a={cr - 0.03} x={1050} y={860} r={340} c="#ffe3ab" e="#c98f45" n={18} d={0.8} />
        {inn && [0, 1, 2, 3].map((i) => { const d = t - cr; return <rect key={i} x={-12} y={-12} width={24} height={16} rx={3} fill="#fbeccb" stroke={INK} strokeWidth={4} transform={`translate(${1000 + (i - 1.5) * 330 * d} ${Math.min(985, 660 - (520 + i * 60) * d + 900 * d * d)}) rotate(${d < 1 ? d * 420 : 420})`} />; })}
      </Set>
    </g>
  );
};

/* 4 ---- the drum solo */
const S4: React.FC<T> = ({t}) => {
  const a = START(4), short = wd(4, 'short') - 0.1, teeth = wd(4, 'teeth') - 0.25, so = wd(4, 'So') - 0.2, card = wd(4, 'postcard') - 0.1;
  const play = t > teeth + 0.15, beat = play ? Math.sin(t * 17) : 0, drums = t > teeth && t < so;
  const v = t < teeth ? t < short - 0.05 ? fly(t, [[a, 960, 540, 1.02], [short, 970, 550, 1.06]]) : fly(t, [[short - 0.05, 625, 335, 1.72], [teeth, 625, 335, 1.8]]) : t < so ? fly(t, [[teeth, 1090, 625, 1.32], [so, 1100, 640, 1.42]]) : fly(t, [[so, 900, 550, 1.06], [LE(4), 900, 550, 1.09]]);
  const sn1 = 0.25 + 0.75 * pr(t, a, LE(4), lin), hd = headAt({kind: 'toofan', x: 640, y: 985, s: 1.08}, 90, 30);
  return (
    <g><Paint />
      <Set id="ladakh" v={v}>
        <Evening /><Snowfall t={t} n={90} vx={-120} />
        {t < so && <WoodSign t={t} x={1420} y={985} s={1}>Cold desert</WoodSign>}
        {t < so && <Icicle t={t} x={1236} y={812} s={1.15} face={1} look={-1} a={drums ? beat * 24 : sn(t, 3) * 2} />}
        <Camel t={t} kind="toofan" x={t > so ? 330 : 640} y={985} s={1.08} shiver={0.6 + 0.4 * cl(sn(t, 1.1))} snow={sn1} tail={sn(t, 0.2) * 5} hy={drums ? beat * 5 : 0} look={{chatter: play && t < card + 0.3 ? 1 : t < teeth ? 0.35 : 0.6, brow: 1, lid: drums ? 0.1 : 0.05, lx: drums ? 0.8 : t > card ? 1 : 0, ly: drums ? -0.2 : 0, smile: -0.6, pencil: t > so + 0.1}} ha={t > so ? 8 : 0} />
        {t > short && t < teeth + 0.1 && [0, 1, 2].map((i) => <path key={i} d={`M${600 + i * 34} ${404 + Math.abs(i - 1) * 10}q${8 + sn(t, 0.3, i * 0.2) * 14} -22 ${4 + sn(t, 0.3, i * 0.2) * 22} -40`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />)}
        <Suitcase x={t > so ? 760 : 1030} y={1010} s={0.9} />
        <Marmot t={t} x={t > so ? 760 : 1030} y={896} s={0.82} drum={drums ? 1 : 0} lx={-0.8} ly={-0.3} />
        {drums && [0, 1, 2, 3, 4].map((i) => { const q = ((t - teeth) * 0.9 + i * 0.21) % 1; return <Note key={i} x={hd[0] + 175 + q * 170 + i * 16} y={hd[1] - 20 - q * 230} s={0.8} r={sn(t, 0.7, i) * 16} o={cl((1 - q) * 3) * cl(q * 6)} />; })}
      </Set>
      <Card t={t} a={card} turn={wd(4, 'cool') - 0.05} w0={wd(4, 'All') - 0.5} w1={wd(4, 'well') - 0.05} x={1395} y={540} s={0.94} pose="icecream" who="toofan" />
    </g>
  );
};

/* 5 ---- skiing */
const SL = 17; // the steepness of the path, in degrees
const S5: React.FC<T> = ({t}) => {
  const a = START(5), l = wd(5, 'left') - 0.45, r = wd(5, 'right') - 0.4, two = wd(5, 'Two') - 0.1, wh = wd(5, 'Whoosh') - 0.12, end = wd(5, 'skiing') - 0.1;
  if (t >= end) {
    const v = knock(fly(t, [[end, 880, 560, 1.12], [LE(5), 895, 570, 1.14]]), t, end, 30, 0.4), up = pr(t, end + 0.15, end + 0.5, back);
    return (
      <g><Paint />
        <Set id="ladakh" v={v}>
          <LegsUp t={t} x={350} y={905} s={1.3} kick={1.2 * bump(t, end - 0.4, end + 0.9)} />
          <HeadOut t={t} kind="toofan" x={690} y={935 + (1 - up) * 330} s={1.0} up={0.8} bend={10} ha={14} look={{pencil: true, lid: 0.4, smile: 0.9, lx: 0.9, ly: 0.4}} /><Mound x={700} y={1030} w={200} h={140} />
          <Marmot t={t} x={1545} y={1000} s={0.8} flip lx={0.8} dizzy={1} wide={1.3} />
          <Puff t={t} a={end - 0.05} x={380} y={860} r={330} n={18} />
        </Set>
        <Snowfall t={t} n={40} />
        <Card t={t} a={end} turn={wd(5, 'All') - 0.4} w0={wd(5, 'All') - 0.15} w1={wd(5, 'well') + 0.05} x={1425} y={540} s={0.93} r={3} pose="ski" who="toofan" />
      </g>
    );
  }
  const go = walk(t, a - 0.5, l - 0.1, -700, -330, 1), q = t < wh ? 0 : (t - wh) / (end - wh), sx = go.x + q * q * 1750 + 120 * q, flat = pr(t, wh - 0.15, wh + 0.12, ei), pl = pr(t, l, l + 0.4, back), prr = pr(t, r, r + 0.4, back), pt = pr(t, two, two + 1.1);
  const trot = (o: number) => -Math.abs(Math.sin((t - two) * 13 + o)) * 34 * bump(t, two, two + 1.1);
  const feet: P[] | undefined = t < l ? undefined : flat > 0 ? [[mix(230, 250, flat), 0], [mix(-180, 270, flat), 0], [mix(-250, -190, flat), 0], [mix(-290, -170, flat), 0]] : [[prr * 230, -bump(t, r, r + 0.4) * 60], [-pl * 180, -bump(t, l, l + 0.4) * 60], [-pt * 250, trot(0)], [-pt * 290, trot(1.5)]];
  const v = t < wh ? fly(t, [[a, 760, 520, 1.1], [l - 0.2, 660, 560, 1.3], [r + 0.4, 700, 590, 1.55], [two + 0.7, 640, 590, 1.5], [wh, 680, 580, 1.4]]) : {cx: mix(680, 1240, cl(q * 1.15)), cy: mix(580, 640, q), z: mix(1.4, 1.12, cl(q * 2)), r: 0};
  const lines = t > wh;
  return (
    <g><Paint />
      <Set id="ladakh" v={v} blur={lines ? 0.7 : 0.15}>
        <g transform={`translate(960 860) rotate(${SL})`} strokeLinejoin="round">
          <path d="M-1500 0C-900 -14 -300 10 200 -4S1000 6 1500 0V1500H-1500Z" fill="url(#cSnow)" stroke="#9fc0dc" strokeWidth={7} /><path d="M-1500 74C-700 50 0 96 1500 66" stroke="#c3d9ee" strokeWidth={18} fill="none" /><path d="M-1400 170C-500 140 300 190 1400 150" stroke="#d5e5f5" strokeWidth={22} fill="none" />
          {[-760, -120, 330].map((x, i) => <path key={x} d={`M${x - 60} 46C${x - 50} ${8 - i * 8} ${x + 30} ${0 - i * 6} ${x + 64} 46Z`} fill="#b08a6e" stroke={INK} strokeWidth={6} />)}
          <g transform={`rotate(${-SL} 300 0)`}><Marmot t={t} x={300 + (q > 0.62 ? 40 : 0)} y={-14 - bump(q, 0.55, 1.1) * 190} s={0.95} lx={q > 0.62 ? 0.9 : -0.9} ly={-0.2} wide={t > wh ? 1.5 : 1} shrug={t > wh ? 1 : 0} dizzy={q > 0.6 ? 2 : 0} /></g>
          {lines && [0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} cx={sx - 180 - i * 46 - rnd(i) * 30} cy={-14 - rnd(i * 3 + Math.floor(t * 30)) * 90} r={16 + rnd(i * 5) * 24} fill="#fff" stroke="#b9d3ea" strokeWidth={4} />)}
          <Camel t={t} kind="toofan" x={sx} y={0} s={1} go={t < l ? go.go : null} feet={feet} by={flat * 246 + pl * 8 + prr * 14 + pt * 26} hy={flat * 60 - (t > wh ? 40 : 0)} ha={flat * -14} shadow={false} look={{lid: 0, brow: t > l ? 1 : 0.2, big: t > wh - 0.1 ? 1.35 : 1.05, lx: t < l ? 0.7 : t < r ? -0.6 : t < two ? 0.7 : t < wh - 0.3 ? -0.9 : 0, ly: t > l && t < wh - 0.3 ? 0.9 : 0, gape: t > wh ? 0.9 : t > two ? 0.3 : 0, smile: -0.4, blow: 0}} />
        </g>
      </Set>
      {lines && <Gust t={t} o={0.8} c="#ffffff" n={18} v={-2600} />}
      <Snowfall t={t} n={40} vx={lines ? -900 : -60} />
    </g>
  );
};

/* 6 ---- the camel kettle */
const S6: React.FC<T> = ({t}) => {
  const a = START(6), sun = wd(6, 'the') - 0.1, coat = wd(6, 'and', 2) - 0.15, st = wd(6, 'Steam') - 0.1, card = wd(6, 'A') - 0.15;
  const v = t < st ? fly(t, [[a, 960, 560, 1.15], [sun, 960, 520, 1.04], [wd(6, 'blazing') + 0.3, 1060, 430, 1.16], [coat + 0.25, 860, 640, 1.55], [st, 850, 640, 1.65]]) : t < card ? fly(t, [[st, 1010, 460, 1.55], [wd(6, 'out'), 1015, 455, 1.62], [wd(6, 'ears') + 0.1, 1040, 560, 1.13], [card, 1040, 560, 1.15]]) : fly(t, [[card, 930, 548, 1.05], [LE(6), 930, 548, 1.08]]);
  const hot = pr(t, sun, st + 0.4), boil = pr(t, st - 0.2, st + 0.4), M = {kind: 'momo' as Kind, x: t > card ? 330 : 640, y: 985, s: 1.18, hy: t > coat && t < st ? 50 * pr(t, coat, coat + 0.4) : 0}, e1 = headAt(M, -40, -84), e2 = headAt(M, 6, -108), shake = boil * Math.sin(t * 60) * 5;
  const run = pr(t, wd(6, 'out') - 0.2, wd(6, 'her', 2) + 0.2, eo);
  return (
    <g><Paint />
      <Set id="dunes" v={v}>
        <rect x={-200} y={-200} width={2400} height={900} fill="#fff6c9" opacity={0.36 * hot} />
        <Sunny x={mix(1420, 1390, hot)} y={t > card ? 148 : mix(200, 250, hot)} r={t > card ? 98 : mix(100, 156, hot)} t={t} face={1} hot={hot} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-60} ${600 + i * 44}${[...Array(14)].map((_, k) => `q38 ${(k % 2 ? 1 : -1) * (9 + 5 * sn(t, 0.9, i * 0.3))} 76 0t76 0`).join('')}`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.42 * hot} transform={`translate(${sn(t, 1.3, i * 0.2) * 30} 0)`} />)}
        {t < card && <Suitcase x={250} y={1010} s={0.95} c="#3a86c4" />}
        <Camel t={t} {...M} x={M.x + shake} sq={hot * 0.02} look={{lid: t > st ? 0 : t > sun ? 0.3 : 0.1, brow: t > coat ? 1 : 0.4, lx: t > card ? 1 : t > coat && t < st ? -0.2 : t > sun ? 0.9 : 0, ly: t > coat && t < st ? 1 : t > sun && t < coat ? -0.9 : 0, smile: t > card ? 0.8 : -0.7, blush: hot, gape: t > st && t < card ? 0.45 : 0, big: t > st ? 1.25 : 1, ears: boil * 1.4 * (0.7 + 0.3 * Math.sin(t * 40)), pencil: t > card}} hair={1} />
        {/* sweat */}
        {t > sun && [0, 1, 2].map((i) => { const q = ((t - sun) * 0.9 + i / 3) % 1, p = headAt(M, [-34, 104, 146][i], [-4, -44, 24][i]); return <path key={i} transform={`translate(${p[0] + [-16, 40, 26][i] * q} ${p[1] + q * q * 230}) scale(1.5)`} d="M0 -14C9 0 9 10 0 11C-9 10 -9 0 0 -14Z" fill="#8fd6f7" stroke="#3a86c4" strokeWidth={3} opacity={cl((1 - q) * 4)} />; })}
        <Steam t={t} a={st + 0.1} at={[e1[0] + shake, e1[1]]} d={-1} s={1.2} /><Steam t={t} a={st + 0.1} at={[e2[0] + shake, e2[1]]} d={1} s={1.2} />
        {t < st ? <Lizard t={t} x={1020} y={985} s={0.95} flip lx={0.5} ly={-0.9} up={t > coat ? 1 : 0} /> : <Lizard t={t} x={t > card ? 892 : mix(1620, 1330, run)} y={985} s={t > card ? 1.02 : 1.2} flip cup={2} run={run > 0.02 && run < 0.96 ? 1 : 0} lx={0.6} ly={-0.8} />}
      </Set>
      <Card t={t} a={card} turn={wd(6, 'welcome') + 0.05} w0={wd(6, 'All') - 0.5} w1={wd(6, 'well') - 0.05} x={1420} y={540} s={0.93} r={2} pose="welcome" who="momo" />
    </g>
  );
};

/* 7 ---- the sandcastle */
const S7: React.FC<T> = ({t}) => {
  const a = START(7), sand = wd(7, 'All') - 0.1, hair = wd(7, 'All', 2) - 0.15, lk = wd(7, 'Look') - 0.2, it = wd(7, 'It') - 0.35, bl = wd(7, 'blinked'), card = wd(7, 'I') - 0.1;
  const w = pr(t, a, a + 1.1) * (1 - pr(t, lk - 0.1, lk + 0.55)), g = cl(w * 1.1);
  if (t < lk) {
    const v = t < hair ? fly(t, [[a, 960, 560, 1.05], [sand, 900, 600, 1.16], [hair, 860, 620, 1.26]]) : fly(t, [[hair, 1010, 560, 1.75], [lk, 990, 570, 1.85]]);
    const m = pr(t, sand, lk, lin);
    return (
      <g><Paint />
        <Set id="dunes" v={v}>
          <Camel t={t} kind="momo" x={760} y={985} s={1.2} wind={-88 * w} look={{lid: 0.55, brow: 0.6, smile: -0.8, lx: 0.6, blow: w}} hx={-24 * w} hy={20 * w} ha={8 * w} tail={34 * w} />
          <Mound x={700} y={1010} w={520} h={70 + 330 * m} c="cSand" />
          <Lizard t={t} x={1420 - 60 * w} y={985} s={0.9} flip up={0} wide={1.4} run={w * 0.5} lx={0.6} />
        </Set>
        <rect width={1920} height={1080} fill="#f3cf8a" opacity={0.2 * g + 0.75 * pr(t, lk - 0.3, lk, ei)} />
        <Gust t={t} o={g} v={-2300} dots="#d99a45" n={34} />
      </g>
    );
  }
  const v = t < it - 0.1 ? fly(t, [[lk, 960, 520, 1.02], [it, 900, 560, 1.14]]) : t < card ? fly(t, [[it - 0.1, 600, 640, 1.72], [card, 600, 640, 1.9]]) : fly(t, [[card, 900, 545, 1.08], [LE(7), 920, 545, 1.1]]);
  const eyes = t < it ? -1 : pr(t, it, it + 0.12) * (1 - bump(t, bl + 0.02, bl + 0.3)), hop = t > bl ? bump(t, bl + 0.05, bl + 0.45) : 0;
  return (
    <g><Paint />
      <Set id="dunes" v={v}>
        <Castle t={t} x={600} y={985} s={1.12} eyes={eyes} lx={t > card ? 0.9 : t > bl + 0.3 ? 0.8 : 0} ly={t > card ? -0.2 : 0.1} />
        {t < card ? <Lizard t={t} x={1080} y={985 - hop * 130} s={0.95} flip lx={0.5} ly={-0.4} wide={t > bl ? 1.6 : 1} /> : <Lizard t={t} x={1130} y={985} s={0.78} flip lx={t > wd(7, 'well') ? 0 : 0.6} ly={t > wd(7, 'well') ? 0 : -0.5} wide={1.3} />}
        <Suitcase x={150} y={1015} s={0.9} c="#3a86c4" />
      </Set>
      <rect width={1920} height={1080} fill="#f3cf8a" opacity={0.95 * (1 - pr(t, lk, lk + 0.5))} />
      <Gust t={t} o={(1 - pr(t, lk, lk + 0.6)) * 0.9} v={-2300} dots="#d99a45" n={20} />
      <Card t={t} a={card} turn={wd(7, 'sandcastle', 2) + 0.15} w0={wd(7, 'All', 3) - 0.45} w1={wd(7, 'well') - 0.05} x={1430} y={500} s={0.9} r={-3} pose="castle" who="momo" />
    </g>
  );
};

/* 8 ---- the captain compares */
const Truth: React.FC<{t: number; z?: number}> = ({t, z = 1.1}) => (
  <Split left={<Set id="dunes" v={{cx: 960, cy: 600, z}}><Castle t={t} x={960} y={985} s={0.98} eyes={1 - 0.95 * bump(t % 2.3, 0.3, 0.5)} lx={0.4} ly={-0.9} /></Set>} right={<><Set id="ladakh" v={{cx: 960, cy: 600, z}}><LegsUp t={t} x={960} y={930} s={1.35} kick={0.35} /></Set><Snowfall t={t} n={30} /></>} />
);
const S8: React.FC<T> = ({t}) => {
  const a = START(8), th = wd(8, 'Then') - 0.1, dn = wd(8, 'All') - 0.12;
  if (t >= dn) return <g><Paint /><Truth t={t} z={mix(1.08, 1.2, pr(t, dn, LE(8) + 0.7))} /></g>;
  const GH = 1080, X = 960, Y = 1040, l = capAt('cards', X, Y, GH, 50, 196), r = capAt('cards', X, Y, GH, 430, 196), beat = Math.floor((t - a) / 0.42), left = beat % 2 === 0, turnish = t > wd(8, 'looks') - 0.1;
  const v = fly(t, [[a, 960, 540, 1.04], [th, 960, 420, 1.3], [th + 0.05, 960, 520, 1.2], [dn, 980, 500, 1.32]]);
  return (
    <g><Paint />
      <Set id="cabin" v={v} blur={0.35}>
        {t < th ? <>
          <g transform={`translate(${l[0] - 128} ${l[1] - 84}) rotate(${-7 + sn(t, 2) * 1.5}) scale(.4)`}><CardFront t={t} pose="ski" /></g><g transform={`translate(${r[0] + 128} ${r[1] - 84}) rotate(${7 + sn(t, 2.3) * 1.5}) scale(.4)`}><CardFront t={t} pose="castle" /></g>
          <Cap t={t} id="cards" x={X} y={Y} gh={GH} mood={t > wd(8, 'postcards') ? 'sour' : 'happy2'} was="happy2" since={wd(8, 'postcards')} lx={turnish ? (left ? -1 : 1) : 0} ly={-0.2} />
        </> : <Cap t={t} id="down" x={900} y={1050} gh={1150} mood="worry" lx={0.5} ly={1} dip={0.012 * bump(t, th, th + 0.4)} />}
      </Set>
    </g>
  );
};

/* 9 ---- habitat */
const S9: React.FC<T> = ({t}) => {
  const a = START(9), hab = wd(9, 'habitat'), both = wd(9, 'Both') - 0.1, dry = wd(9, 'dry') - 0.2, but = wd(9, 'But') - 0.1, hot = wd(9, 'one') - 0.1, cold = wd(9, 'The', 2) - 0.1;
  const at = kf(t, [[hot, 960], [hot + 0.6, 1560], [cold, 1560], [cold + 0.7, 360]]), warm = pr(t, hot, hot + 0.5) * (1 - pr(t, cold, cold + 0.4)), chill = pr(t, cold, cold + 0.6);
  const px = kf(t, [[a, -120], [hab - 0.3, 1430], [both + 0.6, 1560], [but, 3300]], lin), cl2 = popIn(t, dry - 0.2) * (1 - pr(t, but - 0.1, but + 0.2, ei));
  const w1 = walk(t, but, but + 1.9, -140, 930, 0.86), w2 = walk(t, but, cold + 0.5, 120, 880, 0.8);
  const plant = boing(t, wd(9, 'plant'), 14, 3), an = boing(t, wd(9, 'animal'), 14, 3);
  return (
    <g><Paint />
      <Split at={at}
        left={<><Set id="dunes" v={{cx: 960, cy: 545, z: 1.04}}><Sunny x={mix(690, 1010, warm)} y={mix(470, 270, warm)} r={62 + 78 * warm} t={t} face={warm} hot={warm} /><g transform={`translate(720 1000) scale(${1 - plant * 0.1} ${1 + plant * 0.25})`}><Bush t={t} x={0} y={0} s={1.35} /></g>{t > but && <Camel t={t} kind="momo" x={w1.x} go={w1.go} y={985} s={0.86} look={{lid: 0.35, brow: 0.8, smile: -0.8, blush: 0.6 + 0.4 * warm, gape: warm * 0.4, lx: 0.4}} />}<Lizard t={t} x={1210} y={1000 - Math.abs(an) * 80} s={1.15} flip lx={0.4} ly={-0.4} /></Set>{warm > 0 && <g opacity={warm}><Mound x={960} y={1130} w={1300} h={150} c="cSand" /></g>}</>}
        right={<><Set id="ladakh" v={{cx: 960, cy: 545 - 40 * chill, z: 1.04 + 0.05 * chill}}><g transform={`translate(730 1010) scale(${1 - plant * 0.1} ${1 + plant * 0.25})`}><Bush t={t} x={0} y={0} s={1.2} cold /></g>{t > but && <Camel t={t} kind="toofan" x={w2.x} go={w2.go} y={985} s={0.8} shiver={1} snow={0.8} look={{chatter: 0.8, brow: 1, lid: 0.1, smile: -0.6, lx: -0.2}} />}<Marmot t={t} x={1240} y={990 - Math.abs(an) * 80} s={1.15} lx={-0.5} /></Set><Snowfall t={t} n={Math.round(24 + 60 * chill)} /></>} />
      {cl2 > 0 && <g><Cloud x={960} y={300} s={1.3 * cl2 * (1 - 0.14 * bump(t, dry + 0.2, dry + 0.6))}><circle cx={-34} cy={-16} r={9} fill={INK} /><circle cx={24} cy={-16} r={9} fill={INK} /><path d="M-20 10q14 -12 28 0" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" /></Cloud>{t > dry + 0.45 && t < dry + 1.15 && <path transform={`translate(950 ${350 + 640 * ((t - dry - 0.45) / 0.7) ** 2}) scale(2)`} d="M0 -14C9 0 9 10 0 11C-9 10 -9 0 0 -14Z" fill="#8fd6f7" stroke="#3a86c4" strokeWidth={3} />}</g>}
      {px < 3000 && <g><Banner t={t} x={px - 190} y={218} s={158}>habitat</Banner><Plane t={t} x={px} y={215 + sn(t, 1.7) * 8} s={0.66} a={sn(t, 2.1) * 2} mood="happy2" /></g>}
    </g>
  );
};

/* 10 ---- one feature at a time, in its own home */
const S10: React.FC<T> = ({t}) => {
  const a = START(10), sink = wd(10, 'sink'), sh = wd(10, 'Short') - 0.22, hair = wd(10, 'And') - 0.1;
  if (t < sh) {
    const st = wd(10, 'feet'), up = bump(t, a, st + 0.1), hit = boing(t, st + 0.1, 15, 5), s1 = pr(t, sink - 0.1, sink + 1.9), drop = pr(t, sink - 0.65, sink - 0.3, ei);
    return (
      <g><Paint />
        <Set id="dunes" v={fly(t, [[a, 960, 560, 1.06], [sh, 1000, 600, 1.22]])} blur={0.8}>
          <Mound x={900} y={1180} w={1700} h={330} c="cSand" />
          <Camel t={t} kind="toofan" x={430} y={940} s={2.3} feet={[[60 * (1 - up) , -120 * up], [0, 0], [0, 0], [0, 0]]} by={Math.abs(hit) * 3} glow={{feet: pr(t, st, st + 0.3) * (0.7 + 0.3 * sn(t, 1.2))}} shadow={false} />
          <path d="M480 962C560 936 900 936 1010 962C900 982 560 984 480 962Z" fill="#dc9a45" opacity={0.45 * pr(t, st, st + 0.2)} />
          <Puff t={t} a={st + 0.08} x={770} y={940} r={170} c="#ffe3ab" e="#d9a45c" />
          <clipPath id="sandline"><rect x={1200} y={-300} width={600} height={1236} /></clipPath>
          <g clipPath="url(#sandline)"><g transform={`translate(1400 ${mix(330, 940, drop) + s1 * 330}) rotate(${sn(t, 0.7) * 2 * s1})`} strokeLinejoin="round"><path d="M-24 -430H24V-30L0 14L-24 -30Z" fill="url(#cWood)" stroke={INK} strokeWidth={8} /><ellipse cy={-430} rx={34} ry={12} fill="#e6c48d" stroke={INK} strokeWidth={7} /><circle cx={-11} cy={-366} r={9} fill="#fff" stroke={INK} strokeWidth={3} /><circle cx={11} cy={-366} r={9} fill="#fff" stroke={INK} strokeWidth={3} /><circle cx={-11} cy={-366 + s1 * 3} r={5} fill={INK} /><circle cx={11} cy={-366 + s1 * 3} r={5} fill={INK} /><ellipse cy={-338} rx={7} ry={4 + s1 * 6} fill="#7b2a2c" stroke={INK} strokeWidth={3} /></g></g>
          <path d="M1290 950C1320 918 1370 926 1400 930C1440 922 1490 920 1512 950Z" fill="url(#cSand)" stroke="#c98f45" strokeWidth={5} opacity={drop} />
        </Set>
      </g>
    );
  }
  if (t < hair) {
    const w = walk(t, sh - 0.9, hair + 0.8, 60, 1250, 1.25);
    return (
      <g><Paint />
        <Set id="ladakh" v={fly(t, [[sh, 640, 700, 1.32], [hair, 1030, 690, 1.36]])} blur={0.25}>
          <path d="M-100 1000C300 975 700 1000 1100 978S1700 985 2050 965V1300H-100Z" fill="url(#cSnow)" stroke="#9fc0dc" strokeWidth={6} />
          {[...Array(17)].map((_, i) => { const x = -60 + i * 128, k = rnd(i * 3) * 16; return <path key={i} d={`M${x - 74} ${1022 + k}C${x - 82} ${994} ${x - 60} 984 ${x - 34} 983L${x + 40} 981C${x + 72} 984 ${x + 82} ${1000} ${x + 72} ${1024 + k}C${x + 30} ${1040 + k} ${x - 40} ${1040 + k} ${x - 74} ${1022 + k}Z`} fill={['#c4a68c', '#b3937a', '#d0b69c'][i % 3]} stroke={INK} strokeWidth={6} />; })}
          <Camel t={t} kind="momo" x={w.x} y={992} s={1.25} go={w.go} look={{smile: 1.2, lx: 0.5}} glow={{legs: 0.85 + 0.15 * sn(t, 1)}} humps={[0.92, 0.92]} />
          <Marmot t={t} x={1440} y={985} s={0.8} flip lx={0.8} />
        </Set>
        <Snowfall t={t} n={26} />
      </g>
    );
  }
  const w = pr(t, hair, hair + 0.7);
  return (
    <g><Paint />
      <Set id="ladakh" v={fly(t, [[hair, 960, 600, 1.35], [LE(10) + 0.5, 1010, 600, 1.5]])} blur={0.4}>
        <ellipse cx={870} cy={690} rx={520} ry={390} fill="url(#cWarm)" opacity={0.75 + 0.15 * sn(t, 1.5)} />
        <Camel t={t} kind="momo" x={820} y={1000} s={1.35} wind={-46 * w} look={{lid: 0.94, smile: 1.7}} humps={[0.92, 0.92]} glow={{hair: 0.5 * w}} />
      </Set>
      <Snowfall t={t} n={110} vx={-1300 * w - 60} vy={260} r={8} /><Gust t={t} o={0.55 * w} c="#ffffff" n={16} v={-2200} />
    </g>
  );
};

/* 11 ---- adaptation, and the quiet moment */
const S11: React.FC<T> = ({t}) => {
  const a = START(11), fl = wd(11, 'habitat') - 0.35, quiet = wd(11, 'Toofan') - 0.35, good = wd(11, 'He') - 0.1, wrong = wd(11, 'wrong') - 0.2;
  if (t < fl) {
    const w = walk(t, a - 0.8, fl + 0.6, 260, 1160, 1.1), s = wd(11, 'feature');
    return (
      <g><Paint /><Set id="dunes" v={fly(t, [[a, 700, 600, 1.16], [fl, 1060, 610, 1.3]])}><Bush t={t} x={1620} y={990} s={1.2} /><Camel t={t} kind="toofan" x={w.x} y={985} s={1.1} go={w.go} look={{smile: 1.3, lx: 0.5}} glow={{feet: 0.95 * pr(t, s, s + 0.4), legs: 0.8 * pr(t, s, s + 0.4)}} /><Lizard t={t} x={260 + (w.x - 260) * 0.8 - 250} y={1000} s={0.8} up={0} run={1} /></Set></g>
    );
  }
  if (t < quiet) {
    const px = kf(t, [[fl, 420], [wd(11, 'called') - 0.1, 1560], [quiet + 0.4, 1650]], eo);
    return <g><Paint /><Set id="dunes" v={{cx: 960 + (px - 1500) * 0.05, cy: 400, z: 1.2}} blur={0.3} /><Cloud x={260 - (t - fl) * 40} y={840} s={1.5} /><Cloud x={1640 - (t - fl) * 60} y={930} s={1.9} /><Banner t={t} x={px - 180} y={500} s={172}>adaptation</Banner><Plane t={t} x={px} y={496 + sn(t, 1.7) * 9} s={0.62} a={sn(t, 2.1) * 2} mood="happy" lx={-0.5} /></g>;
  }
  const lift = pr(t, good + 0.4, good + 1.1), g = pr(t, wd(11, 'very'), wd(11, 'very') + 0.5), sad = pr(t, wrong, wrong + 0.4);
  return (
    <g><Paint />
      <Set id="ladakh" v={fly(t, [[quiet, 960, 470, 1.02], [good, 960, 520, 1.1], [wd(11, 'camel', 2), 940, 720, 1.75], [LE(11) + 0.4, 950, 730, 1.85]])} blur={0.1}>
        <Camel t={t} kind="toofan" x={900} y={985} s={0.68} snow={0.7} breath={0.6} hy={mix(150, -10, lift) + sad * 40} hx={mix(30, 0, lift)} ha={mix(24, -4, lift) + sad * 6} look={{lid: mix(0.5, 0.2, lift), brow: 1 - 0.6 * lift + 0.6 * sad, smile: mix(-0.8, 0.9, lift) - sad * 0.8, lx: 0.2, ly: mix(0.8, 0, lift)}} glow={{legs: 0.85 * g, feet: g, hump: 0.7 * g}} />
        <Marmot t={t} x={1215} y={990} s={0.62} flip lx={0.6} ly={-0.5} cup />
      </Set>
      <Snowfall t={t} n={34} vx={-14} vy={70} />
    </g>
  );
};

/* 12 ---- not a water tank */
const S12: React.FC<T> = ({t}) => {
  const a = START(12), tap = wd(12, 'hump') - 0.25, notT = wd(12, 'not') - 0.1, store = wd(12, 'It', 2) - 0.1, food = wd(12, 'food') - 0.35, one = wd(12, 'Toofan') - 0.15, two = wd(12, 'Momo') - 0.25, late = wd(12, 'In') - 0.15, shr = wd(12, 'shrink') - 0.75;
  if (t >= late) {
    const h = 1 - 0.4 * pr(t, shr, shr + 1.2);
    return (
      <g><Paint /><Set id="ladakh" v={fly(t, [[late, 960, 560, 1.06], [shr - 0.2, 1000, 600, 1.16], [LE(12), 900, 540, 1.45]])}>
        <Camel t={t} kind="momo" x={880} y={990} s={1.18} humps={[h, h]} hy={t < shr ? 265 * pr(t, late + 0.4, late + 1) : 265 * (1 - pr(t, shr - 0.1, shr + 0.4))} hx={t < shr ? 20 * pr(t, late + 0.4, late + 1) : 0} ha={t < shr ? 34 * pr(t, late + 0.4, late + 1) : 0} look={{lx: t > shr ? -0.9 : 0.4, ly: t > shr ? -0.4 : 0.8, brow: 0.8, smile: -0.3, lid: 0.1}} glow={{hump: 0.8 * bump(t, shr - 0.1, shr + 1.7)}} />
        {[0, 1, 2].map((i) => <path key={i} d={`M${1390 + i * 26} 1000q${-8 + i * 8} -34 ${-14 + i * 14} -56`} stroke="#a8783f" strokeWidth={8} strokeLinecap="round" fill="none" opacity={i === 1 || t < late + 1.2 ? 1 : 0} />)}
        <Marmot t={t} x={1620} y={990} s={0.85} flip shrug={pr(t, wd(12, 'find'), wd(12, 'find') + 0.3, back)} lx={0.8} />
      </Set><Snowfall t={t} n={50} /></g>
    );
  }
  if (t >= two) {
    const o = pr(t, two + 0.15, two + 0.6, back), S = 1.22, X = 860, Y = 990;
    return (
      <g><Paint /><Set id="dunes" v={fly(t, [[two, 900, 560, 1.18], [late, 890, 530, 1.32]])}>
        <Camel t={t} kind="momo" x={X} y={Y} s={S} humps={[0.05, 0.05]} breath={0} look={{lx: -0.8, ly: -0.5, smile: 1.3}} hy={-10} />
        {[-98, 80].map((q, i) => <LunchHump key={i} t={t} x={X + q * S} y={Y - 352 * S + 16} s={0.72} open={cl(pr(t, two + 0.12 + i * 0.22, two + 0.5 + i * 0.22))} c="#8a5733" lo="#613821" full={0.75} />)}
        <Lizard t={t} x={1500} y={985} s={1} flip lx={0.7} ly={-0.6} wide={o > 0.5 ? 1.35 : 1} />
      </Set></g>
    );
  }
  const S = 1.5, X = 820, Y = 1240, hx = X - 10 * S, top = Y - 424 * S, inn = pr(t, tap, tap + 0.5, eo), out = pr(t, store - 0.12, store + 0.3, ei), turn = t > notT ? (t - notT) * 9 : 0, open = pr(t, food - 0.1, food + 0.35), box = t > store + 0.1;
  const cough = t > wd(12, 'water') - 0.1 && t < store;
  return (
    <g><Paint />
      <Set id="ladakh" v={fly(t, [[a, 900, 560, 1.06], [notT, 960, 560, 1.22], [store, 920, 560, 1.2], [food + 0.3, 850, 560, 1.36], [one, 850, 560, 1.3], [two, 880, 560, 1.22]])} blur={0.55}>
        {!box && <g transform={`translate(${out * -260} ${out * 700}) rotate(${out * -70} 640 480)`}><g transform={`translate(${646 - (1 - inn) * 640} 520) scale(-1 1)`}><Tap t={t} x={0} y={0} s={1.35} turn={turn} /></g></g>}
        <Camel t={t} kind="toofan" x={X} y={Y} s={S} humps={[box ? 0.05 : 1 + 0.06 * bump(t, notT, store)]} breath={0} snow={0} look={{lx: -0.9, ly: t > food ? -0.4 : 0.1, lid: t > food ? 0.1 : 0.4, brow: t < store ? -0.5 : 0, smile: t > food ? 1.4 : -0.2, big: t > food ? 1.12 : 1}} hx={-10} shadow={false} />
        {box && <LunchHump t={t} x={hx} y={top - 6} s={1.18} open={open} c="#e6b26a" lo="#c4873f" word="food" />}
        
        {cough && [0, 1, 2].map((i) => { const q = ((t - notT) * 1.6 + i / 3) % 1; return <circle key={i} cx={546 + sn(t, 0.6, i) * 10} cy={600 + q * 130} r={6 + q * 16} fill="#fff" stroke="#c9d6e2" strokeWidth={3} opacity={1 - q} />; })}
        <Marmot t={t} x={442} y={905} s={1.2} lx={0.9} ly={-0.5} cup={!box} wide={box && open > 0.5 ? 1.5 : 1} shrug={0} /><Mound x={430} y={1130} w={360} h={250} />
      </Set>
    </g>
  );
};

/* 13 ---- home, and half of Rajasthan */
const S13: React.FC<T> = ({t}) => {
  const a = START(13), mo = wd(13, 'Momo') - 0.25, sh = wd(13, 'shakes') - 0.05, half = wd(13, 'half'), raj = wd(13, 'Rajasthan'), fall = wd(13, 'falls');
  if (t < mo) {
    const l = pr(t, a - 0.1, a + 0.55, ei), b = Math.abs(boing(t, a + 0.55, 12, 5)), y = -700 * (1 - l) - b * 50, sq = t > a + 0.55 ? boing(t, a + 0.55, 18, 6) * 0.12 : -0.05, px = mix(300, 1700, (t - a) / (mo - a));
    return (
      <g><Paint />
        <Split left={<Set id="dunes" v={{cx: 960, cy: 555, z: 1.04}}><Camel t={t} kind="toofan" x={860} y={985 + y} s={1} sq={sq} look={{smile: 1.7, lid: t > a + 0.7 ? 0.94 : 0, lx: 0}} glow={{feet: pr(t, a + 0.6, a + 0.9)}} /><Puff t={t} a={a + 0.52} x={870} y={960} r={260} c="#ffe3ab" e="#d9a45c" /></Set>}
          right={<><Set id="ladakh" v={{cx: 960, cy: 555, z: 1.04}}><Camel t={t} kind="momo" x={1010} y={985 + y} s={1.08} flip sq={sq} look={{smile: 1.7, lid: t > a + 0.7 ? 0.94 : 0}} /><Puff t={t} a={a + 0.52} x={1010} y={960} r={260} /></Set><Snowfall t={t} n={26} /></>} />
        <Plane t={t} x={px} y={190} s={0.6} mood="happy" a={-2} />
      </g>
    );
  }
  const on = pr(t, sh, sh + 0.15) * (1 - pr(t, fall + 0.2, fall + 0.6)), w = Math.sin(t * 27) * on, d = pr(t, sh + 0.2, fall + 0.4, lin), v = fly(t, [[mo, 900, 580, 1.2], [sh + 0.4, 930, 590, 1.24], [fall, 1050, 570, 1.12], [LE(13) + 0.6, 1130, 600, 1.24]]);
  return (
    <g><Paint />
      <Set id="ladakh" v={on > 0 ? {...v, cx: v.cx + w * 6} : v}>
        <Camel t={t} kind="momo" x={700} y={985} s={1.2} a={w * 2} wind={w * 80} hx={w * 26} ha={w * 14} tail={w * 40} look={{lid: on > 0.3 ? 0.95 : 0.1, smile: t > fall ? 1.5 : 0.4, lx: t > fall ? 0.9 : 0, ly: t > fall ? 0.5 : 0, brow: 0, big: t > fall ? 1.15 : 1}} humps={[0.85, 0.85]} />
        {d > 0.02 && <Mound x={1440} y={1010} w={360 * (0.3 + 0.7 * d)} h={290 * d} c="cSand" />}
        {t > sh && [...Array(260)].map((_, i) => { const b = sh + rnd(i) * (fall - sh + 0.1), q = t - b; if (q < 0 || q > 0.85) return null; const X0 = 560 + rnd(i * 3) * 330, vx = 480 + rnd(i * 5) * 700; return <circle key={i} cx={X0 + vx * q} cy={Math.min(1000, 640 + rnd(i * 7) * 130 - 520 * q + 1050 * q * q)} r={6 + rnd(i * 9) ** 2 * 26} fill={i % 3 ? '#f3bf6b' : '#dc9a45'} stroke="#b97532" strokeWidth={3} />; })}
        {t > raj && <Cactus x={1560} y={840} s={1.05} k={popIn(t, raj + 0.15, 0.4)} />}
        {t > fall && <g transform={`translate(0 ${(1 - popIn(t, fall + 0.25, 0.4)) * 160})`}><clipPath id="liz"><path d="M1100 300H1800V1100H1100Z" /></clipPath><Lizard t={t} x={1345} y={792} s={1} cup={2} lx={t > fall + 0.8 ? 0 : -0.8} ly={0} wide={1.35} /></g>}
        <Marmot t={t} x={1810} y={985} s={0.8} flip lx={0.8} wide={t > raj ? 1.5 : 1} />
      </Set>
      <Snowfall t={t} n={26} />
    </g>
  );
};

/* 14, 15 ---- which tree is ready for snow? */
const FX = 430, DX = 1410, CX = 990, GY = 985;
const Trees: React.FC<{t: number; v: View; snow: number; bend: number; drop: number; happy: number; shake?: number; flakes: any; cap: any; children?: any}> = ({t, v, snow, bend, drop, happy, shake, flakes, cap, children}) => (
  <Set id="slope" v={v} blur={0.1}><FlatTree t={t} x={FX} y={GY} s={1.12} snow={snow} bend={bend} sad={bend} /><Deodar t={t} x={DX} y={GY} s={1.18} snow={snow} drop={drop} happy={happy} shake={shake} />{flakes}<ellipse cx={CX} cy={GY + 8} rx={105} ry={13} fill="#2c4a78" opacity={0.24} />{cap}{children}</Set>
);
const S14: React.FC<T> = ({t}) => {
  const a = START(14), flat = wd(14, 'flat') - 0.1, one2 = wd(14, 'One', 2) - 0.1, here = wd(14, 'Here', 2) - 0.1, which = wd(14, 'Which') - 0.1, s = pr(t, here + 0.2, LE(14) + 1.8, lin);
  const v = fly(t, [[a, 960, 540, 1.02], [flat - 0.2, 900, 560, 1.06], [flat + 0.4, 610, 540, 1.28], [one2, 610, 540, 1.3], [one2 + 0.6, 1290, 560, 1.26], [here, 1290, 560, 1.3], [here + 0.7, 960, 540, 1.02], [LE(14) + 2.2, 960, 560, 1.08]]), fl = t > one2 && t < which, w = t > which;
  return <g><Paint /><Trees t={t} v={v} snow={s * 0.75} bend={0.12 * s} drop={0} happy={0} flakes={<Snowfall t={t} n={Math.round(10 + 130 * pr(t, here, here + 1.2))} vy={230} r={8} />} cap={<Cap t={t} id="explain" x={CX} y={GY + 14} gh={455} flip={fl} mood={w ? 'happy2' : 'happy'} was="happy" since={which} lx={w ? 0 : fl ? 0.8 : -0.8} ly={w ? 0 : -0.3} />} /></g>;
};
const S15: React.FC<T> = ({t}) => {
  const a = START(15), deo = wd(15, 'deodar') - 0.1, sl = wd(15, 'slides') - 0.15, wh = wd(15, 'Whoomp') + 0.02, sorry = wd(15, 'Sorry') - 0.1, laugh = wd(15, 'Captain') + 0.3;
  const v = knock(fly(t, [[a, 960, 550, 1.06], [a + 0.7, 1330, 560, 1.24], [sl - 0.1, 1330, 580, 1.28], [wh - 0.35, 1080, 570, 1.1], [wh, 1060, 580, 1.12], [sorry - 0.1, 1010, 620, 1.2], [sorry + 0.3, 990, 780, 2.05], [laugh + 0.7, 990, 780, 2.1]]), t, wh, 44, 0.55);
  const drop = pr(t, sl, wh - 0.45, lin), f = pr(t, wh - 0.62, wh, lin), up = Math.sin(Math.PI * cl(f * 0.86 + 0.1)), burst = pr(t, laugh, laugh + 0.22, lin);
  return (
    <g><Paint />
      <Trees t={t} v={v} snow={1} bend={mix(0.12, 1, pr(t, a + 0.2, a + 1.4, back))} drop={drop} happy={1} shake={bump(t, sl - 0.3, wh)} flakes={<Snowfall t={t} n={110} vy={230} r={8} />}
        cap={t < wh ? <Cap t={t} id="explain" x={CX} y={GY + 14} gh={455} flip mood={f > 0 ? 'shock' : 'happy'} was="happy" since={wh - 0.42} lx={0.8} ly={f > 0 ? -1 : -0.4} /> : <>{burst > 0 && <Cap t={t} id="giggle" x={CX} y={GY + 14} gh={455} mood="laugh" lx={0} lean={sn(t, 0.32) * 1.2} />}<SnowCap t={t} x={CX} y={GY + 20} s={1.06 * (1 + 0.1 * boing(t, wh, 16, 5))} look={t > sorry + 0.5 ? 0.9 : 0} burst={burst} /></>}>
        {f > 0 && f < 1 && <g transform={`translate(${mix(1140, CX, f)} ${mix(840, 720, f) - up * 430}) rotate(${-f * 200}) scale(${mix(0.45, 1.05, cl(f * 2))})`}><path d="M-150 40C-190 -40 -90 -120 -10 -100C80 -140 180 -50 150 40C90 90 -90 90 -150 40Z" fill="url(#cSnow)" stroke="#8fb4d4" strokeWidth={7} /></g>}
        <Puff t={t} a={wh} x={CX} y={900} r={300} n={18} /><Puff t={t} a={laugh} x={CX} y={960} r={170} n={14} d={0.55} />
        <Point t={t} a={deo} b={sorry - 0.3} x={DX + 16} y={GY - 62} dx={262} dy={14} s={64}>deodar</Point>
      </Trees>
    </g>
  );
};

/* 16 ---- the penguin, and home */
const Home: React.FC<{t: number; pen?: boolean; sun?: boolean; tl?: any; tr?: any}> = ({t, pen, sun = true, tl = {}, tr = {}}) => (
  <Split left={<Set id="dunes" v={{cx: 960, cy: 545, z: 1.03}}>{sun && <Sunny x={1210} y={150} r={66} t={t} face={1} />}<Camel t={t} kind="toofan" x={740} y={985} s={0.98} {...tl} look={{smile: 1.4, lx: 0.5, pencil: pen, ...tl.look}} /></Set>} right={<><Set id="ladakh" v={{cx: 960, cy: 545, z: 1.03}}><Camel t={t} kind="momo" x={1190} y={985} s={1.08} flip {...tr} look={{smile: 1.4, lx: 0.5, pencil: pen, ...tr.look}} /></Set><Snowfall t={t} n={24} /></>} />
);
const S16: React.FC<T> = ({t}) => {
  const a = START(16), dear = wd(16, 'Dear') - 0.15, ice = wd(16, 'tired') - 0.2, shall = wd(16, 'Shall') - 0.2, wr = wd(16, 'The') - 0.12, d2 = wd(16, 'Dear', 2) - 0.12, no = wd(16, 'No') - 0.05, end = LE(16) + 0.75;
  if (t < dear) return <g><Paint /><Home t={t} sun={false} tl={{x: 670, s: 0.8, look: {ly: -0.5, pencil: false}}} tr={{x: 1262, s: 0.84, look: {ly: -0.5, pencil: false}}} /><g transform={`translate(0 ${sn(t, 3) * 6})`}><Card t={t} a={wd(16, 'postcard') - 0.15} turn={1e8} x={960} y={390} s={0.78} r={-3} from={[0, -900]} pose="penguin" who="both" /></g></g>;
  if (t < wr) {
    const back2 = pr(t, wd(16, 'swap') + 0.15, wr + 0.5, ei);
    return (
      <g><Paint /><Set id="slope" v={t < shall ? fly(t, [[dear, 760, 690, 1.42], [shall, 740, 690, 1.52]]) : fly(t, [[shall, 960, 570, 1.08], [wr, 960, 570, 1.12]])}>
        <ellipse cx={740} cy={1010} rx={560} ry={52} fill="url(#cIce)" stroke="#7cc4ec" strokeWidth={6} />
        <Plane t={t} x={1390 + back2 * 420} y={806} s={1.12} flip spin={back2 > 0 ? 1 : 0} mood={t > wd(16, 'swap') ? 'shock' : 'calm'} was="calm" since={wd(16, 'swap')} lx={-0.9} ly={0.4} />
        <Penguin t={t} x={740} y={1000} s={1.5} suit={1} mood={t > ice && t < shall ? -1 : 1} lx={t < ice ? 0 : t < shall ? 0 : 0.9} ly={t > ice && t < shall ? 0.7 : 0} wave={t > shall ? 1 : 0} />
      </Set></g>
    );
  }
  if (t < d2) return <g><Paint /><Home t={t} pen tl={{hy: 60, ha: 12, look: {ly: 0.8}}} tr={{hy: 60, ha: 12, look: {ly: 0.8}}} /></g>;
  if (t < end) {
    const p = t > no, away = pr(t, d2 + 0.05, no - 0.15, ei);
    return <g><Paint /><Set id="slope" v={fly(t, [[d2, 960, 560, 1.06], [end, 960, 560, 1.12]])}><ellipse cx={440} cy={1010} rx={400} ry={46} fill="url(#cIce)" stroke="#7cc4ec" strokeWidth={6} />
      <Plane t={t} x={1230 + away * 1150} y={806} s={1.05} flip spin={1} mood="shock" lx={-0.9} ly={0.3} a={sn(t, 0.16) * 0.8} />{t < no && [0, 1, 2].map((i) => <Puff key={i} t={t} a={d2 + 0.1 + i * 0.22} x={1120 + i * 180} y={960} r={90} n={8} d={0.6} />)}
      <Penguin t={t} x={472} y={1000} s={1.55} suit={1} open={0.75 * pr(t, no, no + 0.12, back)} mood={p ? -1 : 1} lx={p ? 0 : 0.9} ly={p ? 0 : -0.1} wave={p ? 0 : 1} /></Set>
      <Card t={t} a={no - 0.3} turn={no - 2} w0={wd(16, 'All') - 0.05} w1={wd(16, 'well') + 0.15} x={1262} y={530} s={1.2} r={2} pose="cool" who="both" from={[0, -1000]} /></g>;
  }
  const px = mix(-300, 2500, (t - end) / 5.4), v: View = {cx: 960, cy: 545, z: 1.03};
  return (
    <g><Paint />
      <Split left={<Set id="dunes" v={v}><Camel t={t} kind="toofan" x={668} y={985} s={0.76} look={{smile: 1.6, lx: 0.7, lid: 0.3}} /></Set>} right={<><Set id="ladakh" v={v}><Camel t={t} kind="momo" x={1282} y={985} s={0.78} flip look={{smile: 1.6, lx: 0.7}} /></Set><Snowfall t={t} n={24} /></>} />
      <Plane t={t} x={px} y={170 + sn(t, 1.7) * 8} s={0.6} mood="happy" />
      <Lizard t={t} x={640} y={1030} s={0.62} cup={2} lx={0} ly={0} /><Marmot t={t} x={1285} y={1030} s={0.72} shrug={bump(t % 1.4, 0.2, 1) > 0.3 ? 1 : 0} lx={-0.3} />
      <Card t={t} a={end + 0.05} turn={end - 2} w0={end + 0.35} w1={end + 1.1} x={960} y={596} s={0.9} r={-1.5} pose="cool" who="both" from={[0, 900]} lines={['Right features,', 'right habitat.']} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0}, {C: S1, from: ['#ffd23a', 960, 400]}, {C: S2, from: ['#8fc3e8', 1100, 500]}, {C: S3, from: ['#e4583f', 900, 560]}, {C: S4, from: ['#8f9bea', 960, 500]}, {C: S5, from: ['#ffffff', 500, 500]}, {C: S6, from: ['#ffb52e', 900, 500]}, {C: S7, from: ['#f3cf8a', 700, 700]},
  {C: S8, from: ['#fbeccb', 960, 400]}, {C: S9, from: ['#e4583f', 960, 300]}, {C: S10, from: ['#f3bf6b', 760, 800]}, {C: S11, from: ['#ffe066', 700, 600]}, {C: S12, from: ['#e6b26a', 900, 500]}, {C: S13, from: ['#8fc3e8', 960, 300]}, {C: S14, from: ['#5fae86', 960, 540]}, {C: S15, k: 'cut'}, {C: S16, from: ['#fffaf0', 960, 420]},
];
