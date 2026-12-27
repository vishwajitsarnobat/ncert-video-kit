// "When Will the Goat Meet the Tiger?"  One scene per line of script.txt. Every minute, mark and appearance comes only from clock.ts.
import React from 'react';
import {Confetti, GOLD, Glow, L, LE, Rays, Sparks, back, cl, ei, eio, eo, kf, mix, pr, rnd, sn, wd, type Scene} from '@kit';
import {Pop, Txt, widthOf} from './text';
import {CRASH, RUNS, at, minute, outNow, when} from './clock';
import {Bang, Cake, Cloth, CORAL, Crowd, DX, Dial, Door, Elephant, FLOOR, Facade, Flip, GROUP, Goat, Kid, LINE, NAVY, OnSlate, Peacock, Pigeon, Plate, SY, Slice, Small, Strip, Table, Tape, Tiger, Wall, Wheel, bump, popIn, type GoatP, type TigerP, type V} from './cast';

type T = {t: number};
const s0 = (i: number) => L(i) - 0.4;
const breathe = (t: number, v: V): V => ({cx: v.cx + (sn(t, 7.3) * 5) / v.z, cy: v.cy + (sn(t, 5.9) * 3) / v.z, z: v.z * (1 + sn(t, 8.7) * 0.004)});
const path = (t: number, k: [number, number, number, number][]): V => breathe(t, {cx: kf(t, k.map((q) => [q[0], q[1]])), cy: kf(t, k.map((q) => [q[0], q[2]])), z: Math.exp(kf(t, k.map((q) => [q[0], Math.log(q[3])])))});
const shake = (v: V, t: number, a: number, size = 20, d = 0.5): V => { const k = t < a || t > a + d ? 0 : (1 - (t - a) / d) ** 2 * size; return {...v, cx: v.cx + Math.sin(t * 91) * k, cy: v.cy + Math.cos(t * 77) * k}; };
const meh = (t: number, a: number) => cl(bump(t, a - 0.05, a + 0.55) * 1.5);
const roar = (t: number, a: number, d = 0.8) => cl(bump(t, a - 0.12, a + d) * 1.6);
const born = (i: number, t: number) => (m: number) => { const a = when(i, m); return a < 0 ? 1 : popIn(t, a, 0.28); };
/** the clock as line i has it now */
const Now: React.FC<{i: number; t: number; tiger?: any; goat?: any; children?: any; strip?: any; [k: string]: any}> = ({i, t, tiger, goat, strip, children, ...q}) => {
  const m = minute(i, t), g = RUNS[i].g;
  return <Facade t={t} g={g} m={m} hot={bump(t, when(i, m), when(i, m) + 0.3)} tiger={{out: outNow(i, 'tiger', t), ...tiger}} goat={{out: outNow(i, 'goat', t), ...goat}} {...q} strip={strip === null ? null : <Strip t={t} g={g} upto={m} born={born(i, t)} {...strip} />}>{children}</Facade>;
};
const Mini: React.FC<{t: number; g: number; m: number}> = ({t, g, m}) => <g transform="translate(956 383) scale(.134) translate(-960 -560)"><Facade t={t} g={g} m={m} strip={<Strip t={t} g={g} />} /></g>;
const Sky: React.FC<{t: number; children?: any; over?: any}> = ({t, children, over}) => <Wall id="square" v={{cx: 505 + sn(t, 6) * 3, cy: 290, z: 1.62}} over={over}>{children}</Wall>;
const Slate: React.FC<{x: number; y: number; r?: number; s?: number; k?: number}> = ({x, y, r = 0, s = 1, k = 1}) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * k})`} stroke={LINE} strokeWidth={5} strokeLinejoin="round"><rect x={-262} y={-88} width={524} height={184} rx={16} fill={NAVY} opacity={0.18} stroke="none" /><rect x={-262} y={-96} width={524} height={184} rx={16} fill="#e6bd7c" /><rect x={-238} y={-74} width={476} height={140} rx={6} fill="#27435c" /><g stroke="none"><Txt x={0} y={29} s={92} c="#fffdf0">6 × 8 = 48</Txt></g></g>
);
/** the painter's platform that Roshni stands on to change a plate */
const Cradle: React.FC<{t: number; at0: number; mood?: any; up?: number}> = ({t, at0, mood = 'calm', up = 0}) => {
  const p = pr(t, at0 - 0.5, at0 - 0.05, eo) * (1 - up), y = 808 + (1 - p) * 420;
  return <g stroke={LINE} strokeWidth={5}><path d={`M1452 ${y}V-80M1652 ${y}V-80`} strokeWidth={9} /><path d={`M1452 ${y}V-80M1652 ${y}V-80`} stroke="#f0d9a6" strokeWidth={4} /><Kid t={t} id="reach" x={1549} y={y} gh={545} flip mood={mood} lx={-0.8} ly={-0.6} shadow={false} /><rect x={1420} y={y - 6} width={264} height={24} rx={6} fill="#d79a55" /></g>;
};
/** the plate that is taken off tumbles away */
const Old: React.FC<{t: number; a: number; n: number}> = ({t, a, n}) => t > a && t < a + 1 ? <Plate x={DX.goat - 160 * (t - a)} y={298 - 260 * (t - a) + 1500 * (t - a) ** 2} n={n} c="#17708a" r={(t - a) * -55} /> : null;
const Cream: React.FC<{t: number; a: number; x: number; y: number; n?: number}> = ({t, a, x, y, n = 26}) => {
  const d = t - a;
  return d < 0 || d > 1.3 ? null : <g stroke="#eab6a4" strokeWidth={3}>{[...Array(n)].map((_, i) => { const g = -Math.PI * (i % 2 ? 0.04 + 0.3 * rnd(i) : 0.66 + 0.3 * rnd(i)), v = 420 + 720 * rnd(i * 3); return <ellipse key={i} cx={x + Math.cos(g) * v * d} cy={y + Math.sin(g) * v * d + 1250 * d * d} rx={9 + 20 * rnd(i * 7)} ry={7 + 14 * rnd(i * 5)} fill={i % 3 ? '#fffaf0' : '#ffb4c4'} transform={`rotate(0)`} />; })}</g>;
};
const CX = 1170, TY = 800;

/* 0 ---- three, two, one */
const S0: React.FC<T> = ({t}) => {
  const three = wd(0, 'Three'), two = wd(0, 'Two'), one = wd(0, 'One'), hit = CRASH[0], but = wd(0, 'But') - 0.15, sum = wd(0, 'did'), so = wd(0, 'So');
  if (t >= but) {
    const p = (t - sum) / (so + 0.1 - sum), fall = t < LE(0) - 0.15 ? 0 : (t - LE(0) + 0.15) ** 2 * 2600, look = cl(p, 0, 1), sx = kf(t, [[sum - 0.1, 1400], [sum + 0.5, 780], [so - 0.35, 330], [so + 0.25, -420]], eio);
    return (
      <Sky t={t}><Goat t={t} x={560} y={44 + sn(t, 3) * 7 + fall} s={0.94} rot={172 + sn(t, 4) * 5} mood="shock" cart armL={70} armR={-70} lx={t > so ? 0 : mix(-0.9, 0.9, look)} ly={t > so ? 0 : 0.5} />
        {sx > -400 && sx < 1390 && <Slate x={sx} y={496 + sn(t, 2.2) * 6} r={sn(t, 3) * 3} s={0.94} />}<Pigeon t={t} x={mix(60, 130, cl((t - but) / 4))} y={150} s={0.85} fly={1} hat={0} ly={0.8} /></Sky>
    );
  }
  const creep = kf(t, [[two, 0], [two + 0.5, 0.18], [one, 0.4], [hit - 0.22, 0.62], [hit, 0.8]], eio), d = t - hit;
  const v = shake(path(t, [[0, 975, 572, 2.25], [three, 965, 574, 2.2], [two + 0.3, 930, 560, 1.44], [hit, 935, 560, 1.46]]), t, hit, 26);
  return (
    <Wall v={v} over={<Pop t={t} a={hit} b={but - 0.05} x={1010} y={948} s={155} c={GOLD}>CLANG!</Pop>}>
      <Facade t={t} g={8} m={24} strip={null}
        goat={{out: 1, y: d > 0.09 ? FLOOR - 6 - (d - 0.09) * 2600 : FLOOR - 6, x: 980, rot: d > 0.09 ? d * 420 : 0, sq: d > 0 && d < 0.09 ? 0.3 : 0.03 * sn(t, 0.9), mood: d > 0 ? 'shock' : 'smug', wave: d < 0 && t > wd(0, 'goat') - 0.2 && t < two ? sn(t, 0.55) : undefined, open: 0}}
        tiger={{out: creep, open: pr(t, two - 0.3, two + 0.9), lx: d > 0.95 ? 0 : 0.9, x: d > 0 ? 850 - 60 * eo(cl(d / 0.3)) : undefined, sq: 0.25 * bump(t, hit, hit + 0.22), mood: d > 0 ? 'oops' : 'calm', armR: d > 0.95 ? -140 + 20 * sn(t, 0.42) : d > 0 ? -120 : -16, armL: d > 0.95 ? 20 : d > 0 ? 120 : 16}} mid={<Bang t={t} a={hit} x={960} y={560} r={330} />} />
    </Wall>
  );
};

/* 1 ---- back to the start */
const S1: React.FC<T> = ({t}) => {
  const a = s0(1), first = wd(1, 'its') - 0.2, sixty = wd(1, 'sixty'), two = wd(1, 'There') - 0.1, tiny = wd(1, 'only');
  if (t < first) {
    const p = pr(t, a + 0.35, a + 1.9, eio), v = path(t, [[a, 960, 560, 1.02], [wd(1, 'harbour'), 960, 560, 1.06], [first, 956, 383, 4.1]]);
    const sail = (d: number, c1: string, c2: string) => <g transform={`translate(${d * p * 1500} ${sn(t, 3) * 8})`} stroke={LINE} strokeWidth={7} strokeLinejoin="round"><path d={d < 0 ? 'M-60 1100L980 1100Q900 420 420 -120H-60Z' : 'M1980 1100L930 1100Q1010 420 1500 -120H1980Z'} fill={c1} /><path d={d < 0 ? 'M-60 760H930Q890 600 820 460H-60Z' : 'M1980 760H962Q1000 600 1080 460H1980Z'} fill={c2} /></g>;
    return <Wall id="square" v={v} over={p < 1 && <>{sail(1, '#fff6e2', '#4fb0cf')}{sail(-1, '#fffdf6', '#f58a5b')}</>}><Mini t={t} g={8} m={0} /><Crowd t={t} x={430} y={1046} w={500} mood="happy2" lx={0.6} /><Table x={1450} y={820} w={480} /><Cake t={t} x={1450} y={812} s={0.86} /></Wall>;
  }
  const land = tiny + 0.55, v = path(t, [[first, 960, 540, 0.96], [sixty - 0.5, 1240, 712, 1.46], [two, 1240, 712, 1.5], [two + 0.6, 960, 520, 1.12], [tiny, 960, 520, 1.14], [tiny + 0.7, 960, 610, 2.1]]);
  const o1 = bump(t, wd(1, 'two') - 0.1, wd(1, 'two') + 0.8), o2 = bump(t, wd(1, 'doors') - 0.05, wd(1, 'doors') + 0.85), sink = t > land ? 7 * (1 - Math.exp(-(t - land) * 6)) + Math.sin((t - land) * 16) * 7 * Math.exp(-(t - land) * 3) : 0;
  return (
    <Wall v={v}><g transform={`translate(0 0)`}><Facade t={t} g={8} m={0} tiger={{out: 0, open: o1 * 0.75}} goat={{out: 0, open: o2 * 0.75}} strip={<Strip t={t} g={8} k={pr(t, first + 0.1, sixty, eio)} star={t > sixty && t < two ? 60 : 0} />}
      mid={t > tiny && <Pigeon t={t} x={mix(1330, 960, pr(t, tiny, land, eo))} y={mix(570, FLOOR - 40, pr(t, tiny, land, ei)) + sink} s={1.25} face={-1} fly={t < land ? 1 : 0} hat={0} ly={t > land + 0.3 ? 0.9 : 0} />} /></g></Wall>
  );
};

/* 2 ---- the roar and the meh */
const S2: React.FC<T> = ({t}) => {
  const r = wd(2, 'roars'), out2 = wd(2, 'Every', 2), me = wd(2, 'Meh') + 0.02, left = wd(2, 'left'), right = wd(2, 'right'), pig = wd(2, 'pigeon'), wv = wd(2, 'waves');
  const v = shake(path(t, [[s0(2), 955, 530, 1.13], [wd(2, 'comes'), 955, 530, 1.13], [r - 0.15, 960, 520, 1.2], [r + 0.8, 960, 520, 1.22], [out2 + 0.5, 995, 545, 1.14], [wd(2, 'comes', 2) + 0.3, 990, 545, 1.14], [me - 0.3, 985, 545, 1.16], [me - 0.29, 960, 560, 0.95], [wv - 0.12, 960, 560, 0.95], [wv - 0.11, 1005, 612, 1.97], [wv + 0.5, 1010, 612, 2], [pig - 0.6, 1050, 612, 2.08]]), t, r, 16, 0.8);
  const face = t < left - 0.3 ? 0 : t < right - 0.35 ? -1 : 1, ro = roar(t, r, 0.85), go = pr(t, pig + 0.12, LE(2) + 0.2, ei);
  return (
    <Wall v={v}><Now i={2} t={t} blow={ro} strip={{upto: minute(2, t)}} tiger={{roar: ro, sq: -0.06 * ro, lx: 0.3, ...(ro > 0.01 ? {s: 1.08 + 0.14 * ro} : {})}} goat={{meh: meh(t, me), lx: face, turn: face, ly: 0, wave: t > wv ? sn(t, t > pig - 0.5 ? 0.3 : 0.5) : undefined, mood: 'smug'}}
      mid={<g>{ro > 0 && [0, 1, 2, 3].map((k) => { const u = (((t - r) * 2.4 + k / 4) % 1 + 1) % 1, q = 110 + u * 430; return [-1, 1].map((d) => <path key={k * 2 + d} d={`M${960 + d * q * 0.86} ${490 - q * 0.42}Q${960 + d * q * 1.12} 490 ${960 + d * q * 0.86} ${490 + q * 0.42}`} fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.85 * ro * (1 - u)} />); })}<Pigeon t={t} x={1132 + 30 * ro + go * 480} y={FLOOR - 40 - go * 330 + 10 * ro} s={0.95} face={go > 0 ? 1 : -1} fly={go > 0 ? 1 : 0} hat={pr(t, r + 0.15, r + 0.5)} lid={t > r + 0.7 ? 0.45 : 0} /></g>} /></Wall>
  );
};

/* 3 ---- six times eight */
const S3: React.FC<T> = ({t}) => {
  const tog = wd(3, 'together'), ros = wd(3, 'Roshni') - 0.15, cake = wd(3, 'And') - 0.1;
  if (t < ros) {
    const p = pr(t, wd(3, 'both') - 0.1, tog + 0.1, eio) * (1 + 0.02 * sn(t, 0.3));
    return <Wall v={path(t, [[s0(3), 960, 500, 1.08], [wd(3, 'both') - 0.15, 960, 510, 1.1], [wd(3, 'come') + 0.15, 960, 648, 1.75], [ros, 960, 648, 1.8]])}><Now i={3} t={t} strip={{}} mid={p > 0 && <g opacity={0.62} data-ghost={1}><Glow x={960} y={560} r={330} c="#ffffff" o={p} /><Tiger t={t} x={mix(DX.tiger, 868, p)} y={FLOOR - 6} s={0.98} lx={1} mood="oops" /><Goat t={t} x={mix(DX.goat, 1062, p)} y={FLOOR - 6} s={0.98} lx={-1} mood="shock" /></g>} /></Wall>;
  }
  if (t < cake) {
    const six = wd(3, 'Six') - 0.05, eight = wd(3, 'eight'), n = wd(3, 'forty-eight');
    return <Wall id="square" v={path(t, [[ros, 760, 760, 1.25], [six, 730, 735, 1.4], [n + 0.4, 735, 728, 1.5], [cake, 735, 728, 1.52]])}><Table x={1250} y={TY} /><Cake t={t} x={CX} y={TY - 8} /><Kid t={t} id="slate" x={600} y={1052} gh={640} mood={t > n ? 'happy' : 'calm'} was="calm" since={n} lx={t < six ? 0.4 : 0} ly={t < six ? -0.6 : 0} dip={0.03 * bump(t, n - 0.1, n + 0.25)}><OnSlate rows={['6 × 8', '= 48']} ps={[pr(t, eight - 0.1, eight + 0.15), pr(t, n - 0.1, n + 0.15)]} /></Kid></Wall>;
  }
  return <Wall id="square" v={path(t, [[cake, 1010, 700, 1.3], [LE(3) + 0.4, 1040, 700, 1.43]])}><Table x={1250} y={TY} /><Cake t={t} x={CX} y={TY - 8} wob={0.2 * sn(t, 1.4)} /><Kid t={t} id="cut" x={818} y={1052} gh={640} lean={3 * sn(t, 1.1)} /></Wall>;
};

/* 4 ---- you be the clock */
const S4: React.FC<T> = ({t}) => {
  const R = [1, 2, 3].map((n) => wd(4, 'Roar', n)), M = [1, 2].map((n) => wd(4, 'Meh', n)), hop = [...R, ...M].reduce((q, a) => q + bump(t, a, a + 0.3), 0), love = wd(4, 'Lovely');
  const ro = Math.max(...R.map((a) => roar(t, a, 0.45))), me = Math.max(...M.map((a) => meh(t, a)));
  return (
    <Wall v={path(t, [[s0(4), 960, 540, 1.12], [wd(4, 'Six'), 960, 560, 1.0], ...[...R, ...M].sort((a, b) => a - b).flatMap((a, k) => [[a - 0.27, 960, 560, 1.0], [a - 0.03, 960, 548, 1.13], [a + 0.32, 960, 548, 1.14], [a + 0.56, 960, 560, 1.0]] as [number, number, number, number][]), [love - 0.1, 960, 560, 1.03], [LE(4) + 0.4, 960, 560, 1.08]])}><g transform={`translate(960 600) scale(${1 + 0.035 * hop}) translate(-960 -600)`}><Now i={4} t={t} blow={ro * 0.7} tiger={{roar: ro, sq: 0.08 * bump(t, R[0], R[0] + 0.3)}} goat={{meh: me, armR: -30}} /></g>
      <Pigeon t={t} x={1590} y={SY - 40 - 34 * hop - 30 * bump(t, love - 0.05, love + 0.35)} s={0.9} face={-1} hat={0} fly={t > love && t < love + 0.35 ? 1 : 0} /></Wall>
  );
};

/* 5 ---- minute twenty-four */
const S5: React.FC<T> = ({t}) => {
  const a = wd(5, 'Look') - 0.1, e = LE(5), k = cl((t - a) / (e - a)), jit = t > a ? sn(t, 0.19) * 0.07 * k : 0, ros = wd(5, 'Roshni');
  return (
    <Wall v={path(t, [[s0(5), 960, 430, 1.05], [wd(5, 'Look'), 960, 450, 1.14], [e + 0.4, 960, 520, 1.26]])} over={<g transform={`translate(0 ${30 * (1 - k)})`}>
      <Cake t={t} x={1260} y={1330} s={1.55} /><Kid t={t} id="cut" x={760} y={1560} gh={950} lean={2.5 * sn(t, 1.3)} shadow={false} /><Tune t={t} x={1010} y={740} /></g>}>
      <Now i={5} t={t} strip={null} tiger={{knob: k + jit, out: t > ros - 0.4 ? 0.02 : 0, lx: 0.9, open: 0.42 * cl((t - ros + 0.4) / 0.8) + jit * 0.4}} goat={{knob: k - jit, out: t > ros - 0.2 ? 0.02 : 0, open: 0.42 * cl((t - ros + 0.2) / 0.8) - jit * 0.4}} />
    </Wall>
  );
};

/** she hums to herself: small notes float up */
const Tune: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => <g>{[0, 1, 2].map((k) => { const u = (t / 2.1 + k / 3) % 1; return <g key={k} transform={`translate(${x + u * 60 + (k - 1) * 46 + 16 * sn(t, 1.1, k * 0.3)} ${y - u * 265}) rotate(${sn(t, 1.3, k * 0.4) * 12}) scale(${1.55 * Math.min(1, u * 5, (1 - u) * 5)})`} stroke={LINE} strokeWidth={5} strokeLinejoin="round"><path d="M10 0V-62L44 -52V-36L18 -44V0Z" fill={[CORAL, '#2f9ed0', '#8a5bd0'][k]} /><ellipse cx={2} cy={2} rx={17} ry={13} transform="rotate(-18 2 2)" fill={[CORAL, '#2f9ed0', '#8a5bd0'][k]} /></g>; })}</g>;
/** the tiger's folding arm: a pair of lazy tongs from his shoulder to the thing he wants */
const Tongs: React.FC<{x1: number; y1: number; x2: number; y2: number}> = ({x1, y1, x2, y2}) => {
  const n = 5, L = Math.hypot(x2 - x1, y2 - y1), a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI, q = L / n, h = Math.sqrt(Math.max(64, 62 * 62 - q * q)) / 2, zig = (d: number) => 'M' + [...Array(n + 1)].map((_, i) => `${i * q} ${(i % 2 ? d : -d) * h}`).join('L');
  return <g transform={`translate(${x1} ${y1}) rotate(${a})`} strokeLinejoin="round" strokeLinecap="round" fill="none">{[1, -1].map((d) => <g key={d}><path d={zig(d)} stroke={LINE} strokeWidth={15} /><path d={zig(d)} stroke={d > 0 ? '#ffd76a' : '#f29a34'} strokeWidth={7} /></g>)}{[...Array(n)].map((_, i) => <circle key={i} cx={(i + 0.5) * q} r={6} fill="#fff3d3" stroke={LINE} strokeWidth={3} />)}<ellipse cx={L} rx={28} ry={24} fill="#fff6e4" stroke={LINE} strokeWidth={5} /></g>;
};
/* the crash itself, used twice */
const Crash: React.FC<{t: number; i: number; hit: number; v: V; from: number; helmet?: number; end: number; strip?: any; front?: any}> = ({t, i, hit, v, from, end, strip, front}) => {
  const p = i === 6 ? Math.max(0.02, pr(t, from, hit, ei)) : pr(t, from, hit, ei), d = t - hit, open0 = i === 6 ? 0.42 : 0, knob = i === 6 ? 1 : 0;
  return (
    <Wall v={shake(v, t, hit, 34, 0.6)} over={<>{front}<Pop t={t} a={hit} b={end} x={960} y={958} s={140} c={GOLD}>CLANG!</Pop></>}>
      <Now i={i} t={t} strip={strip} tiger={{knob, out: p, open: open0 + p * (1 - open0), x: mix(DX.tiger, 870, p) - (d > 0 ? 80 * eo(cl(d / 0.3)) : 0), sq: 0.28 * bump(t, hit - 0.02, hit + 0.25), mood: d > 0 ? 'oops' : 'calm', lx: d > 0.3 ? 0.4 : 0.9, ly: d > 0.15 ? -1 : 0, armL: d > 0 ? 130 : 16, armR: d > 0 ? -130 : -16}}
        goat={{knob, out: p, open: open0 + p * (1 - open0), x: mix(DX.goat, 1055, p), y: d > 0.1 ? FLOOR - 6 - (d - 0.1) * 2700 : FLOOR - 6, rot: d > 0.1 ? d * 520 : 0, sq: d > -0.02 && d < 0.1 ? 0.32 : 0, mood: d > 0 ? 'shock' : 'smug', lx: 0}} mid={<Bang t={t} a={hit} x={960} y={610} r={275} />} />
    </Wall>
  );
};

/* 6 ---- up goes the goat */
const S6: React.FC<T> = ({t}) => {
  const hit = CRASH[6], sky = wd(6, 'Up') - 0.1, down = wd(6, 'Down') - 0.02, sq = wd(6, 'goat', 2) - 0.32, splat = wd(6, 'goat', 2) + 0.12, me = wd(6, 'Meh') + 0.05;
  const dive = pr(t, hit - 0.5, hit - 0.02, ei);
  if (t < sky) return <Crash front={dive < 1 && <g transform={`translate(960 540) scale(${1 + dive * 0.5}) translate(-960 ${-540 + dive * 620})`}><Cake t={t} x={1260} y={1330} s={1.55} /><Kid t={t} id="cut" x={760} y={1560} gh={950} lean={2.5 * sn(t, 1.3)} shadow={false} /></g>} t={t} i={6} hit={hit} from={hit - 0.42} end={sky} v={{cx: 960, cy: 520, z: 1.26}} strip={null} />;
  if (t < sq) {
    const u = (t - sky) / (wd(6, 'goat') + 0.1 - sky), y = t < down ? mix(900, -420, u) : mix(-300, 1050, (t - down) / (sq - down));
    return <Sky t={t}><Goat t={t} x={620} y={y} s={1.05} rot={t < down ? 15 + sn(t, 0.5) * 12 : 180} mood={t < down ? 'shock' : 'shut'} wave={t < down ? sn(t, 0.3) : undefined} armL={70} /><Pigeon t={t} x={mix(-60, 360, pr(t, wd(6, 'goat') - 0.1, down))} y={330} s={1} fly={1} hat={0} ly={t < down ? -1 : 1} /></Sky>;
  }
  const inn = t > splat, p = (t - sq) / (splat - sq);
  const v = shake(path(t, [[sq, 960, 640, 1.08], [splat + 0.25, 960, 640, 1.08], [me - 0.08, 1035, 650, 1.62], [LE(6) + 0.4, 1045, 645, 1.7]]), t, splat, 24);
  return (
    <Wall id="square" v={v}><Cream t={t} a={splat} x={CX} y={600} n={34} />{inn && <Kid t={t} id="oops" x={740} y={1052} gh={640} mood="shock" lx={0.9} />}{!inn && <Kid t={t} id="cut" x={818} y={1052} gh={640} />}
      <Table x={1250} y={TY} />{!inn && <Goat t={t} x={CX} y={mix(-60, 540, p * p) - 250} s={1.1} rot={180} mood="shut" />}
      <Cake t={t} x={CX} y={TY - 8} goatIn={inn ? 1 + 2.2 * bump(t, splat, splat + 0.16) : 0} meh={meh(t, me)} wob={inn ? Math.sin((t - splat) * 13) * Math.exp(-(t - splat) * 3) : 0} /></Wall>
  );
};

/* 7 ---- two lists */
const TX0 = 790, TK = 37;
const Tapes: React.FC<{t: number; a: [number, number][]; b: [number, number][]; ya: number; yb: number; hot: number; ea: number; eb: number; meh?: number; sa?: number; sb?: number}> = ({t, a, b, ya, yb, hot, ea, eb, meh: q = 0, sa = 0, sb = 0}) => (
  <g><Tape t={t} who="tiger" y={ya} x0={TX0} k={TK} s={92} nums={a} end={ea} c="#b0440f" hot={(m) => (m === 24 ? hot : 0)} /><Tape t={t} who="goat" y={yb} x0={TX0} k={TK} s={92} nums={b} end={eb} c="#125c74" hot={(m) => (m === 24 ? hot : 0)} />
    {[ya + 98, yb + 106].map((y) => <g key={y} stroke={LINE} strokeWidth={5} strokeLinejoin="round"><path d={`M610 ${y}H770L752 ${y + 20}H628Z`} fill="url(#cBrass)" /></g>)}
    <Tiger t={t} x={690} y={ya + 100} s={0.82} lx={0.8} sq={0.16 * sa} armR={-16 - 80 * sa} /><Goat t={t} x={690} y={yb + 108} s={0.8} lx={0.7} meh={q} sq={0.16 * sb} armR={-14 - 80 * sb} /></g>
);
const S7: React.FC<T> = ({t}) => {
  const tg = [6, 12, 18, 24].map((m, k) => [m, wd(7, ['Six', 'twelve', 'eighteen', 'twenty-four'][k], k === 0 ? 2 : 1)] as [number, number]), gt = [8, 16, 24].map((m, k) => [m, wd(7, ['Eight', 'sixteen', 'twenty-four'][k], k ? k : 2)] as [number, number]);
  const end = (q: [number, number][], from: number) => q.reduce((e, [m, a]) => mix(e, TX0 + m * TK + 92, pr(t, a - 0.22, a + 0.06, eo)), mix(TX0 - 10, TX0 + 70, pr(t, from, from + 0.4)));
  const pops = (q: [number, number][]) => q.map(([m, a]) => [m, popIn(t, a - 0.02, 0.26)] as [number, number]), g0 = wd(7, 'goat');
  return (
    <Wall id="works" v={path(t, [[s0(7), 560, 575, 1.3], [wd(7, 'lists'), 960, 540, 1.02], [LE(7) + 0.4, 970, 540, 1.03]])}><Kid t={t} id="write" x={350} y={1030} gh={650} mood={t > wd(7, 'multiples') ? 'happy2' : 'worry'} was="worry" since={wd(7, 'multiples')} lx={0.8} ly={t > g0 ? -0.1 : -0.5} lean={sn(t, 0.7)} />
      <Tapes t={t} a={pops(tg)} b={pops(gt)} ya={300} yb={640} hot={0} ea={end(tg, wd(7, 'tiger'))} eb={end(gt, g0)} meh={meh(t, g0 + 0.3)} sa={tg.reduce((q, [, a]) => q + bump(t, a - 0.1, a + 0.2), 0)} sb={gt.reduce((q, [, a]) => q + bump(t, a - 0.1, a + 0.2), 0)} /></Wall>
  );
};

/* 8 ---- in both lists */
const A8: [number, number][] = [6, 12, 18, 24].map((m) => [m, 1]), B8: [number, number][] = [8, 16, 24].map((m) => [m, 1]);
const S8: React.FC<T> = ({t}) => {
  const both = wd(8, 'both'), com = wd(8, 'common'), far = wd(8, 'Forty-eight') - 0.2, e = TX0 + 24 * TK + 92;
  if (t < far) {
    const p = pr(t, both - 0.25, both + 0.05, back), k = popIn(t, com - 0.1, 0.45);
    return <Wall id="works" v={path(t, [[s0(8), 970, 540, 1.03], [com, 1010, 560, 1.06]])}><Kid t={t} id="write" x={350} y={1030} gh={650} mood="happy2" lx={0.9} ly={-0.4} /><Tapes t={t} a={A8} b={B8} ya={mix(300, 290, p)} yb={mix(640, 560, p)} hot={cl(pr(t, wd(8, 'Twenty-four') - 0.05, wd(8, 'Twenty-four') + 0.25, back))} ea={e} eb={e} />
      {k > 0 && <>{k > 0.9 && <path d="M815 720V632M1560 720V632" stroke={LINE} strokeWidth={7} fill="none" />}<Cloth t={t} x={1190} y={800} rows={['common multiple']} s={104} k={k} /><Pigeon t={t} x={1190 + (widthOf('common multiple', 104) / 2 + 68) * k + 62} y={786} s={1.0} fly={1} hat={0} face={-1} /></>}</Wall>;
  }
  const f = wd(8, 'first'), n = wd(8, 'not');
  return <Wall v={path(t, [[far, 1150, 745, 1.46], [wd(8, 'too') + 0.2, 1150, 745, 1.46], [f, 855, 745, 1.46]])}><Facade t={t} g={8} m={24} strip={<Strip t={t} g={8} upto={48} star={t < n ? 48 : 24} flags={[[48, popIn(t, far + 0.25)], [24, popIn(t, wd(8, 'just'))]]} />} mid={<Pigeon t={t} x={1118} y={FLOOR - 40} s={0.9} face={t < n ? 1 : -1} hat={0} ly={1} />} /></Wall>;
};

/* ---- wheels ---- */
type W = {tilt?: number; n: number; x: number; r: number; done: number; fail?: number; who: 'tiger' | 'goat'};
const Pair: React.FC<{t: number; a: W; b: W; by: number; y?: number; small?: [number, number]; spinM?: number; gears?: number}> = ({t, a, b, by, y = 480, small, spinM = 0, gears = 1}) => (
  <g>{[a, b].map((w) => { const per = 360 / w.n, ang = ((Math.min(w.done, Math.floor(w.n / by)) * by) * per - 90 + spinM * per) * (Math.PI / 180), R = w.r + 118, q = cl(w.done * 4) * gears, bx = w.x + Math.cos(ang) * R, byy = y + Math.sin(ang) * R + (w.fail ? -40 * Math.abs(sn(t, 0.7)) * w.fail : 0); return (
    <g key={w.who}><Wheel t={t} x={w.x} y={y} r={w.r} n={w.n} by={by} done={w.done} spin={spinM * per + (w.tilt ?? 0)} fail={w.fail} /><Plate x={w.x} y={y} n={w.n} c={w.who === 'tiger' ? '#c4541a' : '#17708a'} s={Math.min(82, w.r * 0.52)} />
      {q > 0 && <Small t={t} x={small ? mix(small[0], bx, q) : bx} y={small ? mix(small[1], byy, q) : byy} n={by} s={0.86} r={w.done * 200 + spinM * 40} sad={w.fail} />}</g>); })}</g>
);
const Watch: React.FC<{t: number; look?: number; meh?: number; cream?: number}> = ({t, look = -0.4, meh: q = 0, cream = 0}) => <><Tiger t={t} x={150} y={1010} s={1.05} lx={0.9} ly={look} /><Goat t={t} x={1770} y={1010} s={1.05} lx={-0.9} ly={look} meh={q} cream={cream} /></>;

/* 9 ---- a shared factor */
const S9: React.FC<T> = ({t}) => {
  const sh = wd(9, 'share'), fac = wd(9, 'factor'), two = wd(9, 'Two'), both = wd(9, 'both'), when2 = wd(9, 'When'), they = wd(9, 'they'), early = wd(9, 'early', 2), prod = wd(9, 'before');
  const d6 = 3 * pr(t, two, two + 0.55, (x) => x), d8 = 4 * pr(t, both - 0.1, both + 0.6, (x) => x), M = 24 * pr(t, they - 0.45, early + 0.1, eio), roll = t > they - 0.45, n = Math.floor(M + 0.001);
  return (
    <Wall id="works" v={path(t, [[s0(9), 1570, 875, 2.1], [wd(9, 'early') + 0.3, 1570, 875, 2.2], [wd(9, 'six') + 0.1, 960, 540, 1.03], [sh, 960, 540, 1.02], [LE(9), 960, 540, 1.04]])}><Watch t={t} look={roll ? -0.2 : -0.6} cream={1} meh={meh(t, wd(9, 'Why') + 0.05)} />
      <Pair t={t} by={2} a={{n: 6, x: 560, r: 138, done: d6, who: 'tiger', tilt: 22 * bump(t, wd(9, 'six') - 0.05, wd(9, 'six') + 0.5)}} b={{n: 8, x: 1330, r: 184, done: d8, who: 'goat', tilt: -20 * bump(t, wd(9, 'eight') - 0.05, wd(9, 'eight') + 0.5)}} small={[950, 480]} spinM={M} gears={1} />
      {(() => { const k = pr(t, wd(9, 'Because') - 0.35, fac + 0.15, eio), gone = pr(t, fac + 0.3, fac + 1.2, ei), gx = mix(-160, 950, k), gy = mix(190, 480, k) + sn(t, 0.9) * 10 * (1 - k); return <>{k > 0 && t < two + 0.12 && <Small t={t} x={gx} y={gy} n={2} s={1.25 * (1 + 0.1 * bump(t, fac + 0.15, fac + 0.45))} r={k * 200} />}{k > 0 && gone < 1 && <Pigeon t={t} x={gx + gone * 1200} y={gy - 82 - gone * 420} s={1.35} fly={1} hat={0} ly={k < 1 ? 0.8 : 0} />}</>; })()}
      {/* a pointer over each wheel, and one mark on each wheel that comes back to it */}
      {roll && [[560, 138, 6], [1330, 184, 8]].map(([x, r, k]) => <g key={k} stroke={LINE} strokeWidth={5} strokeLinejoin="round"><g transform={`rotate(${(M * 360) / k} ${x} 480)`}><path d={`M${x - 18} ${480 - r + 44}L${x} ${480 - r + 6}L${x + 18} ${480 - r + 44}Z`} fill={CORAL} /></g></g>)}
      {roll && <g><Flip x={950} y={250} n={n} s={1.25 * popIn(t, they - 0.45)} />{n === 24 && [710, 1090].map((x) => <Sparks key={x} t={t} n={6} x={x} y={160} w={100} h={190} r={24} c="#f6b32c" seed={x} />)}</g>}
      <Slate x={950} y={870} s={0.95} k={popIn(t, prod - 0.05, 0.4)} r={-1.5} />
      {t > when2 && t < they - 0.4 && <Glow x={950} y={480} r={300} c="#ffffff" o={0.5} />}</Wall>
  );
};

/* the goat drops into whatever cake is left */
/* 10 ---- nine */
const S10: React.FC<T> = ({t}) => {
  const ch = wd(10, 'changes'), nine = wd(10, 'nine'), wh = wd(10, 'But') - 0.1, sh = wd(10, 'three'), min = wd(10, 'Minute') - 0.4, hit = CRASH[10], sq = wd(10, 'There') - 0.12, splat = wd(10, 'left') + 0.5;
  if (t < wh) return <Wall v={path(t, [[s0(10), 1232, 520, 1.23], [nine, 1236, 520, 1.25]])}><Facade t={t} g={t < nine - 0.25 ? 8 : 9} m={0} plate={{hide: t > ch + 0.2 && t < nine - 0.12, k: t > nine - 0.12 ? popIn(t, nine - 0.12) : 1}} strip={<Strip t={t} g={9} />}><Old t={t} a={ch + 0.2} n={8} /><Cradle t={t} at0={s0(10) + 0.35} mood={t > nine ? 'happy' : 'calm'} /></Facade></Wall>;
  if (t < min) { const k = 3 * pr(t, sh - 0.35, sh + 0.45, (x) => x); return <Wall id="works" v={path(t, [[wh, 960, 540, 1.03], [sh, 960, 540, 1.02]])}><Watch t={t} /><Pair t={t} by={3} a={{n: 6, x: 540, r: 138, done: (k * 2) / 3, who: 'tiger'}} b={{n: 9, x: 1320, r: 206, done: k, who: 'goat'}} small={[930, 300]} /></Wall>; }
  if (t < sq) return <Crash t={t} i={10} hit={hit} from={hit - 0.36} end={sq} strip={t < hit - 0.05 ? undefined : null} v={path(t, [[min, 960, 560, 1.0], [hit - 0.45, 960, 550, 1.04], [hit - 0.02, 960, 520, 1.27]])} />;
  const inn = t > splat, p = cl((t - splat + 0.3) / 0.3), take = wd(10, 'some');
  return (
    <Wall id="square" v={shake(path(t, [[sq, 1130, 680, 1.22], [splat - 0.1, 1140, 670, 1.25], [LE(10) + 0.4, 1080, 665, 1.5]]), t, splat, 24)}><Cream t={t} a={splat} x={CX} y={650} n={34} /><Kid t={t} id="oops" x={740} y={1052} gh={640} mood={inn ? 'shock' : 'worry'} lx={0.8} ly={inn ? 0 : -0.8} /><Table x={1250} y={TY} />
      <Tiger t={t} x={1770 + 330 * (1 - pr(t, sq - 0.1, sq + 0.35, eo)) + 360 * pr(t, take + 0.75, take + 1.25, ei)} y={1048} s={1.15} lx={t < take + 0.5 ? -0.9 : 0} ly={t < take + 0.5 ? -0.5 : 0} armL={t > take - 0.45 ? 104 : 16} roll={t * 300} />
      {(() => { const out = pr(t, take - 0.45, take - 0.1, eo), pull = pr(t, take + 0.05, take + 0.5, eio), go = 360 * pr(t, take + 0.75, take + 1.25, ei), hx = mix(1682, 1528, out * (1 - pull)) + go, hy = mix(890, 768, out * (1 - pull)); return <><Slice x={mix(1455, 1612, pull) + go} y={mix(TY - 14, 908, pull)} dome={1} s={mix(1, 0.86, pull)} />{out > 0 && <Tongs x1={1704 + go} y1={916} x2={hx} y2={hy} />}</>; })()}
      <Cake t={t} x={CX} y={TY - 8} left={inn ? 0 : 1} />
      {t > splat - 0.3 && <Goat t={t} x={CX} y={inn ? TY - 3 : mix(-60, TY - 250, p * p)} s={1.08} rot={inn ? 0 : 180} sq={inn ? 0.3 * bump(t, splat, splat + 0.25) : 0} mood={inn ? 'smug' : 'shut'} cream={inn ? 1 : 0} cart={!inn} lx={inn && t > wd(10, 'any') ? 0 : -0.8} meh={0} />}
</Wall>
  );
};

/* 11 ---- seven */
const S11: React.FC<T> = ({t}) => {
  const sev = wd(11, 'seven') + 0.1, wh = wd(11, 'Six') - 0.08, sh = wd(11, 'share') - 0.1, ex = wd(11, 'except') - 0.15, cop = wd(11, 'co-prime'), so = wd(11, 'So') - 0.2, f2 = wd(11, 'Forty-two') + 0.1, lon = wd(11, 'show'), gt = wd(11, 'The', 2) - 0.1, hel = wd(11, 'helmet');
  if (t < wh) return <Wall v={path(t, [[s0(11), 1232, 520, 1.23], [wh, 1236, 520, 1.25]])}><Facade t={t} g={t < sev - 0.2 ? 9 : 7} m={0} plate={{hide: t > sev - 0.35 && t < sev - 0.1, k: t > sev - 0.1 ? popIn(t, sev - 0.1, 0.28) : 1}} strip={<Strip t={t} g={7} />}><Old t={t} a={sev - 0.35} n={9} /><Cradle t={t} at0={s0(11) - 1} mood="worry" /></Facade></Wall>;
  if (t < so) {
    const by = t < ex ? 2 : 3, a0 = t < ex ? sh : ex, k = pr(t, a0, a0 + 0.55, (x) => x), full = Math.floor(7 / by), fail = pr(t, a0 + 0.5, a0 + 0.65);
    return <Wall id="works" v={path(t, [[wh, 960, 540, 1.04], [sh, 960, 540, 1.02]])}><Watch t={t} look={-0.3} /><Cloth t={t} cords x={950} y={850} rows={['co-prime']} s={132} k={popIn(t, cop - 0.05, 0.45)} /><Pair t={t} by={by} y={430} a={{n: 6, x: 560, r: 138, done: k * (6 / by), who: 'tiger'}} b={{n: 7, x: 1330, r: 161, done: k * full, fail, who: 'goat'}} small={[950, 230]} /></Wall>;
  }
  if (t < gt) { const both = t > f2, mt = pr(t, f2 + 0.02, f2 + 0.3, eio); return <Wall v={path(t, [[so, 850, 560, 1.06], [f2, 960, 560, 1.0], [lon - 0.2, 960, 560, 1.0], [lon + 0.5, 1010, 545, 1.16]])}><Now i={11} t={t} strip={{star: both ? 42 : 0, rest: pr(t, lon - 0.1, lon + 0.3)}} tiger={both ? {out: mt, x: mix(DX.tiger, 850, mt), lx: 0.9, sq: 0.12 * bump(t, f2 + 0.26, f2 + 0.5)} : undefined} goat={both ? {out: mt, x: mix(DX.goat, 1072, mt), lx: -0.9, mood: t < lon ? 'shock' : 'smug', sq: 0.12 * bump(t, f2 + 0.26, f2 + 0.5)} : undefined} /></Wall>; }
  const ha = wd(11, 'puts') - 0.05, hb = wd(11, 'on') + 0.1, h = cl((t - ha) / (hb - ha)), nudge = pr(t, hel + 0.1, hel + 0.28, back), slip = pr(t, hb, hb + 0.1) * (1 - 0.85 * nudge);
  return <Wall v={path(t, [[gt, DX.goat, 575, 2.15], [hel + 0.4, DX.goat, 562, 2.4]])}><Facade t={t} g={7} m={42} strip={null} goat={{out: 0.3, open: 1, x: DX.goat, helmet: h > 0 ? Math.max(0.02, h * h) : 0, slip, sq: 0.2 * bump(t, hb, hb + 0.22), lx: 0, armL: h > 0 && h < 1 ? 150 : 14, armR: h > 0 && h < 1 ? -150 : t > hel && t < hel + 0.5 ? -158 : -14, mood: 'smug', ly: h > 0 && h < 1 ? -0.8 : 0}} /></Wall>;
};

/* 12 ---- eleven */
const S12: React.FC<T> = ({t}) => {
  const el = wd(12, 'eleven') + 0.05, wh = wd(12, 'Six') - 0.05, a = wd(12, 'eleven', 2), cop = wd(12, 'co-prime'), so = wd(12, 'Six', 2) - 0.75, n = when(12, 66), over = wd(12, 'over');
  if (t < wh) return <Wall v={path(t, [[s0(12), 1232, 520, 1.23], [wh, 1236, 520, 1.25]])}><Facade t={t} g={t < el - 0.2 ? 7 : 11} m={0} plate={{hide: t > el - 0.35 && t < el - 0.1, k: t > el - 0.1 ? popIn(t, el - 0.1, 0.28) : 1}} strip={<Strip t={t} g={11} />}><Old t={t} a={el - 0.35} n={7} /><Cradle t={t} at0={s0(12) - 1} mood="happy" /></Facade></Wall>;
  if (t < so) {
    const by = t < a + 0.25 ? 2 : 3, a0 = by === 2 ? wh + 0.25 : a + 0.25, k = pr(t, a0, a0 + 0.45, (x) => x);
    return <Wall id="works" v={path(t, [[wh, 960, 540, 1.04], [cop, 960, 540, 1.02]])}><Watch t={t} look={-0.3} /><Cloth t={t} cords x={880} y={900} rows={['co-prime']} s={118} k={popIn(t, cop - 0.05, 0.45)} /><Pair t={t} by={by} y={420} a={{n: 6, x: 500, r: 128, done: k * (6 / by), who: 'tiger'}} b={{n: 11, x: 1290, r: 222, done: k * Math.floor(11 / by), fail: pr(t, a0 + 0.42, a0 + 0.55), who: 'goat'}} small={[880, 230]} /></Wall>;
  }
  return <Wall v={path(t, [[so, 850, 560, 1.06], [n, 1052, 575, 1.1], [over + 0.5, 960, 560, 1.0]])}><Now i={12} t={t} strip={{star: t > wd(12, 'show') - 0.1 ? 60 : 0, flags: [[66, popIn(t, n)]]}} mid={t > n && <Pigeon t={t} x={1118} y={FLOOR - 40} s={0.95} hat={0} lid={0.3} ly={0.6} />} /></Wall>;
};

/* 13 ---- a perfect hour */
const S13: React.FC<T> = ({t}) => {
  const R = [wd(13, 'Roar'), wd(13, 'Roar', 2)], M = [wd(13, 'Meh'), wd(13, 'Meh', 2)], cheer = wd(13, 'not') - 0.05 + 0.5, bow = wd(13, 'The') - 0.1, tw = wd(13, 'Twice') - 0.18;
  const ro = Math.max(...R.map((a) => roar(t, a + 0.03, 0.4)), 0.8 * bump(t, when(13, 18), when(13, 18) + 0.2)), me = Math.max(...M.map((a) => meh(t, a + 0.03)));
  if (t < R[0] - 0.55) return <Wall id="square" v={path(t, [[s0(13), 1000, 640, 1.16], [R[0] - 0.5, 1000, 640, 1.24]])}><Mini t={t} g={11} m={0} /><Crowd t={t} x={560} y={1046} w={600} mood="happy" hop={1} ly={-0.8} /><Kid t={t} id="cheer" x={1250} y={1052 - 20 * Math.abs(sn(t, 0.9))} gh={640} mood="happy" ly={-0.3} /></Wall>;
  if (t < cheer) return <Wall v={path(t, [[s0(13), 960, 560, 1.12], [R[0], 960, 560, 1.0], [cheer, 960, 560, 1.04]])}><Now i={13} t={t} blow={ro * 0.6} tiger={{roar: t > M[1] + 0.5 ? 0.7 : ro}} goat={{meh: t > M[1] + 0.5 ? 0.6 : me, helmet: 1}} /></Wall>;
  if (t < bow) { const j = Math.abs(sn(t, 0.8)); return <Wall id="square" v={path(t, [[cheer, 960, 700, 1.12], [bow, 960, 690, 1.2]])}><Mini t={t} g={11} m={60} /><Confetti t={t} a={cheer - 0.1} x={960} y={300} n={90} v={1200} g={500} /><Crowd t={t} x={540} y={1046} w={600} mood="laugh" hop={1} /><Table x={1660} y={860} w={420} /><Cake t={t} x={1660} y={852} left={0} s={0.9} /><Kid t={t} id="cheer" x={1200} y={1052 - 34 * j} gh={640} mood="laugh" /></Wall>; }
  const o = t < tw ? 1 - pr(t, tw - 0.42, tw - 0.12, ei) : pr(t, tw, tw + 0.2, back);
  return <Wall v={path(t, [[bow, 1000, 556, 1.44], [tw + 0.3, 1000, 556, 1.5]])}><Confetti t={t} a={bow - 0.4} x={960} y={200} n={34} v={900} g={420} seed={4} /><Facade t={t} g={11} m={60} strip={null} goat={{out: o, helmet: 1, wave: sn(t, t > tw ? 0.26 : 0.5), lx: sn(t, 1.6), turn: sn(t, 1.6), mood: 'smug'}} /></Wall>;
};

/* 14, 15 ---- another clock */
const Garden: React.FC<{t: number; m: number; say?: string; a?: number; b?: number; pea?: any; ele?: any; children?: any; hot?: number; pend?: number}> = ({t, m, say, a = 0, b = 0, pea, ele, children, hot = 0}) => (
  <g transform="translate(262 86) scale(.86)"><g transform={`rotate(${sn(t, 1.6) * 17} 960 700)`} stroke={LINE} strokeWidth={5}><path d="M960 700V880" strokeWidth={17} /><path d="M960 700V880" stroke="#ffd76a" strokeWidth={8} /><circle cx={960} cy={890} r={50} fill="url(#cBrass)" /><circle cx={960} cy={890} r={31} fill="#fffaf0" /></g>
    <Dial m={m} say={say} hot={hot} /><Door x={DX.tiger} open={a} c="#46b98c">{pea}</Door><Door x={DX.goat} open={b} c="#a893e0">{ele}</Door><Plate x={DX.tiger} y={298} n={4} c="#13758a" /><Plate x={DX.goat} y={298} n={10} c="#6b4fae" />
    <g stroke={LINE} strokeWidth={5} strokeLinejoin="round"><path d={`M695 ${FLOOR}H1225`} strokeWidth={18} /><path d={`M695 ${FLOOR}H1225`} stroke="#ffd76a" strokeWidth={9} /><path d={`M782 ${FLOOR}H1138L1110 ${FLOOR + 34}Q1020 ${FLOOR + 52} 1004 ${FLOOR + 80}H916Q900 ${FLOOR + 52} 810 ${FLOOR + 34}Z`} fill="url(#cStone)" /></g>{children}</g>
);
const S14: React.FC<T> = ({t}) => {
  const p = wd(14, 'peacock'), e = wd(14, 'elephant'), wh = wd(14, 'When'), mn = wd(14, 'minutes'), ten = wd(14, 'ten'), nod = LE(14) + 1.7, a = pr(t, p - 0.1, p + 0.25) * (1 - pr(t, mn + 0.1, mn + 0.45)), b = pr(t, e - 0.1, e + 0.25) * (1 - pr(t, ten + 0.15, ten + 0.5)), stomp = shake({cx: 0, cy: 0, z: 1}, t, e, 9, 0.4), thump = bump(t, nod, nod + 0.3);
  return (
    <Wall id="garden" v={path(t, [[s0(14), 480, 640, 1.35], [wd(14, 'another'), 960, 540, 1.02], [p - 0.4, 960, 540, 1.02], [p + 0.05, 912, 488, 2.28], [mn + 0.25, 910, 488, 2.3], [e - 0.05, 1330, 500, 2.08], [ten + 0.25, 1334, 500, 2.14], [wh, 960, 540, 1.0], [LE(14) + 2.4, 1000, 530, 1.05]])}><g transform={`translate(${stomp.cx} ${stomp.cy - 5 * thump})`}>
      <Garden t={t} m={0} say="?" hot={t > wh ? 0.5 + 0.5 * sn(t, 0.8) : 0} a={cl(a * 1.6)} b={cl(b * 1.6)} pea={a > 0 && <Peacock t={t} x={0} y={-6} s={0.86 + 0.1 * a} fan={0.12} lx={0.4} />} ele={b > 0 && <Elephant t={t} x={0} y={-6 - 10 * bump(t, e - 0.12, e)} s={0.84 + 0.1 * b} lx={-0.5} />} /></g>
      <Kid t={t} id="ask" x={300} y={1030} gh={640} mood={t > wh ? 'sly' : 'happy2'} was="happy2" since={wh} lx={t > wd(14, 'another') && t < wh ? 0.9 : 0} ly={t > wd(14, 'another') && t < wh ? -0.3 : 0} lean={sn(t, 3)} />
      <Pigeon t={t} x={1490} y={1000 - 95 * thump} s={1.2} face={-1} hat={0} ly={-0.8} lid={t > nod ? 0 : 0.95 * pr(t, LE(14) + 0.3, LE(14) + 1.1)} fly={thump > 0 ? 1 : 0} /></Wall>
  );
};
const S15: React.FC<T> = ({t}) => {
  const n = wd(15, 'twenty') + 0.12, m = t >= n ? 20 : Math.floor(19.99 * cl((t - s0(15)) / (n - s0(15)))), out = pr(t, n + 0.15, n + 0.8, back), two = wd(15, 'two'), some = wd(15, 'Somebody'), pc = wd(15, 'the') - 0.15;
  const el = pr(t, some - 0.3, pc + 0.2, eio), fan = 1 - pr(t, pc, pc + 0.22, back), stomp = [some, wd(15, 'please'), wd(15, 'warn')].reduce((q, a) => q + (t > a && t < a + 0.25 ? 1 - (t - a) / 0.25 : 0), 0);
  const g2 = popIn(t, wd(15, 'share') - 0.05, 0.4) * (1 - pr(t, some - 0.35, some - 0.1, ei));
  return (
    <Wall id="garden" v={path(t, [[s0(15), 1080, 440, 1.2], [n + 0.6, 1080, 480, 1.22], [two + 0.2, 1080, 470, 1.14], [some + 0.2, 1100, 540, 1.45], [LE(15) + 0.4, 1090, 550, 1.62]])}><g transform={`translate(${stomp * sn(t, 0.09) * 7} ${stomp * 12})`}>
      <Garden t={t} m={m} hot={bump(t, n, n + 0.35)} a={cl(out * 3)} pea={out > 0.01 && out < 0.3 && <Peacock t={t} x={mix(0, 940 - DX.tiger, out)} y={-6} s={mix(0.8, 1.02, out)} fan={0.1} />} b={cl(pr(t, n + 0.15, n + 0.6))} ele={el <= 0 && <Elephant t={t} x={0} y={-6} s={0.95} lx={-1} />}>
        {out >= 0.3 && <Peacock t={t} x={mix(DX.tiger, 940, out)} y={FLOOR - 6} s={mix(0.8, 1.02, cl(out))} fan={mix(0.1, 1, pr(t, n + 0.6, n + 1.1, back)) * fan} lx={t > some ? 1 : 0} shock={pr(t, some + 0.3, some + 0.6)} />}
        {el > 0 && <g><Glow x={mix(1200, 950, el)} y={590} r={260} c="#6a55b0" o={0.5 * el} /><Elephant t={t} x={mix(DX.goat, 1172, el)} y={FLOOR - 6 - Math.abs(sn(t, 0.7)) * 9} s={mix(0.95, 1.22, el)} lx={-0.4} /></g>}
        {g2 > 0 && [DX.tiger, DX.goat].map((x) => <Small key={x} t={t} x={x} y={164} n={2} s={0.98 * g2} r={t * 60} />)}</Garden></g>
      </Wall>
  );
};

/* 16 ---- minute sixty-six */
const S16: React.FC<T> = ({t}) => {
  const cut = wd(16, 'nobody') + 0.35, n = when(16, 66), op = wd(16, 'Both') - 0.1, sh = wd(16, 'shuts'), sv = wd(16, 'saved') - 0.1, ck = wd(16, 'cake'), me = wd(16, 'Meh') + 0.02, lean = pr(t, wd(16, 'means'), wd(16, 'thank') + 0.2, eio), end = LE(16) + 0.2;
  if (t < cut) return (
    <Wall id="square" warm={0.5} v={path(t, [[s0(16), 880, 640, 1.13], [wd(16, 'nobody') - 0.1, 880, 640, 1.16], [cut + 0.3, 958, 440, 1.36]])}><Glow x={1500} y={760} r={620} c="#ffe08a" o={0.8} /><Mini t={t} g={11} m={60} /><Table x={1450} y={820} w={480} /><Cake t={t} x={1450} y={812} left={0} s={0.86} />
      {[...Array(26)].map((_, i) => <path key={i} d="M0 0q14 -16 28 0t28 0t28 0" fill="none" stroke={['#e4583f', '#f2a81d', '#2f8f6b', '#3a7fc4'][i % 4]} strokeWidth={8} strokeLinecap="round" transform={`translate(${rnd(i) * 1800 + 30 + sn(t, 4, rnd(i)) * 16} ${1012 + rnd(i * 3) * 50}) rotate(${rnd(i * 5) * 60 - 30}) scale(.8)`} />)}
      <Pigeon t={t} x={620} y={1048} s={1.15} hat={0} lid={0.95 * (1 - pr(t, wd(16, 'But'), wd(16, 'nobody')))} ly={-1} /></Wall>
  );
  const g = pr(t, op + 0.2, sh, eio), sl = pr(t, sv, ck, eio), shut = t > sh && t < ck + 0.35, m = minute(16, t);
  const v = path(t, [[cut, 960, 540, 1.05], [n, 960, 540, 1.1], [op + 0.65, 960, 540, 1.1], [sh - 0.2, 960, 650, 1.72], [sh, 960, 650, 1.72], [sv, 960, 632, 1.82], [me, 975, 610, 1.98], [LE(16) + 0.1, 975, 610, 1.98], [end + 0.3, 960, 528, 1.25]]);
  return (
    <Wall v={v} warm={0.5} over={t > end && <g>{(() => { const k = pr(t, end, end + 0.55, back), y = 1330 - 435 * k, hw = widthOf('Co-prime, meet at the product.', 86) / 2 + 56; return <><Cloth t={t} x={960} y={y} rows={['Share a factor, meet early.', 'Co-prime, meet at the product.']} s={86} /><Pigeon t={t} x={960 - hw - 66} y={y - 46} s={1.05} fly={1} /><Pigeon t={t} x={960 + hw + 66} y={y - 46} s={1.05} fly={1} hat={0} face={-1} /></>; })()}</g>}>
      <Glow x={960} y={560} r={700} c="#fff0b8" o={0.6} />
      <Facade t={t} g={11} m={m} hot={bump(t, n, n + 0.4)} tiger={{out: Math.max(0.02 * cl(g * 50), g), open: pr(t, op, op + 0.9), x: mix(DX.tiger, 838, g) + 20 * sl, rot: 4 * lean, mood: t > sv ? 'kind' : 'calm', lx: 0.8, ly: t > sv && t < ck ? 0.5 : 0, armR: mix(-16, -56, pr(t, sv - 0.2, sv + 0.2, eio))}} goat={{out: Math.max(0.02 * cl(g * 50), g), open: pr(t, op, op + 0.9), x: mix(DX.goat, 1094, g), rot: -5 * lean, mood: shut ? 'shut' : t > ck ? 'soft' : 'shock', lx: t > me + 0.4 ? -0.9 : -0.5, ly: t > ck && t < me ? 0.9 : 0, sq: shut ? 0.05 + 0.012 * sn(t, 0.14) * (t < sv ? 1 : 0) : 0, meh: 0.8 * meh(t, me), armL: shut ? 118 : 14, armR: shut ? -118 : -14}}
        strip={<g opacity={1 - pr(t, op - 0.3, op + 0.2)}>{t < op + 0.3 && <Strip t={t} g={11} upto={m} born={born(16, t)} />}</g>} mid={sl > 0 && <Slice x={mix(930, 996, sl) + 9 * lean} y={mix(646, 594, sl)} s={0.74 * Math.min(1, sl * 4)} />} /></Wall>
  );
};
void Rays; void GROUP; void at;

export const SCENES: Scene[] = [
  {C: S0}, {C: S1, from: ['#fffdf6', 700, 500]}, {C: S2, from: [CORAL, 560, 520]}, {C: S3, from: ['#ffffff', 960, 560]}, {C: S4, from: [GOLD, 960, 300]}, {C: S5, k: 'cut'}, {C: S6, k: 'cut'}, {C: S7, from: ['#ffc4d1', 960, 560]},
  {C: S8, k: 'cut'}, {C: S9, from: [GOLD, 960, 540]}, {C: S10, from: ['#4fb0cf', 1330, 400]}, {C: S11, from: ['#ffc4d1', 960, 500]}, {C: S12, from: [CORAL, 960, 300]}, {C: S13, from: [GOLD, 960, 540]}, {C: S14, from: ['#46b98c', 960, 540]}, {C: S15, k: 'cut'}, {C: S16, from: ['#ffb36b', 1090, 500]},
];
