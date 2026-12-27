// "Forty People, Four Ice Creams. What Went Wrong?"  One scene per line of script.txt. All counts come from numbers.ts.
import React from 'react';
import {Glow, L, LE, Motes, Pic, Rays, Roll, Shimmer, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {Txt, widthOf} from './text';
import {BOAT, DUSK, EVENING, FERRY, KEY, MORNING, NOON, TOWER, pics, type Flavour} from './numbers';
import {
  Bablu, BabluTop, Burst, Cap, Coconut, Cone, Drops, Ferry, Gull, Hat, INK, InWindow, Iris, KeyTag, Kid, Menu, NAVY, NumFlag, Paint, PierFront, Portrait, Rings, Rush, Set, SmallBoat, Spoon, Tray, TrayTop,
  at, bump, cell, keyAt, lin, onB, popIn, spot, tipOf, type BabluP, type BoardP,
} from './cast';

type T = {t: number};
const GH = 650; // a grown-up on the kitchen's floor and on the pier
const Air: React.FC<T & {n?: number}> = ({t, n = 22}) => <Motes t={t} n={n} c="#fffbe0" o={0.55} r={3.2} />;
const Dust: React.FC<{t: number; a: number; x: number; y: number; r?: number}> = ({t, a, x, y, r = 1}) => {
  const p = (t - a) / 0.6;
  if (p <= 0 || p >= 1) return null;
  // one puff of dust: the balls melt into a single outline
  const balls = [...Array(8)].map((_, i) => ({x: x + (i - 3.5) * 34 * r * (0.5 + eo(p) * 0.8), k: (15 + 15 * rnd(i * 3)) * r * Math.sin(Math.PI * Math.pow(p, 0.55)), i})).filter((b) => b.k > 2);
  return <g>{[5, 0].map((w) => <g key={w} fill={w ? INK : '#fff8ea'}>{balls.map((b) => <circle key={b.i} cx={b.x} cy={y - b.k * 0.5 - rnd(b.i) * 34 * r * eo(p)} r={b.k + w} />)}</g>)}</g>;
};
/** loose feathers that sail away */
const Feathers: React.FC<{t: number; a: number; x: number; y: number; n?: number; d?: number}> = ({t, a, x, y, n = 6, d = 1.6}) => {
  const q = t - a;
  return q <= 0 || q >= d ? null : <g>{[...Array(n)].map((_, i) => { const g = rnd(i * 3) * 6.28, e = eo(cl(q / 0.7)); return <path key={i} d="M-24 0Q-4 -13 26 -2Q0 13 -24 0ZM-24 0L18 -1" fill="#fff" stroke={INK} strokeWidth={3} transform={`translate(${x + Math.cos(g) * 170 * e} ${y + Math.sin(g) * 100 * e + q * q * 60}) rotate(${i * 70 + q * 190 * (rnd(i) - 0.5) * 2})`} opacity={cl((d - q) * 3)} />; })}</g>;
};
/** a jump from a to b with an arc; p 0..1 */
const arc = (a: P, b: P, p: number, h = 200): P => [mix(a[0], b[0], p), mix(a[1], b[1], p) - Math.sin(p * Math.PI) * h];
/** the silver cover of the tray */
const Dome: React.FC<{x: number; y: number; a?: number; o?: number}> = ({x, y, a = 0, o = 1}) => o <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o} stroke={INK} strokeWidth={5} strokeLinejoin="round"><circle cy={-128} r={13} fill="#ffcf4a" /><path d="M-128 0C-128 -84 -72 -116 0 -116C72 -116 128 -84 128 0Z" fill="url(#sSteel)" /><path d="M-98 -20C-94 -62 -66 -86 -30 -94" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" /><rect x={-138} y={-10} width={276} height={17} rx={8} fill="url(#sSteel)" /></g>
);

/* the kitchen wall and its board */
const BX = 1037, BY = 470, BS = 0.8;
const wall = (p: P): P => onB(BX, BY, BS, p);
const MB: React.FC<Partial<BoardP> & T> = (q) => <Menu x={BX} y={BY} s={BS} rows={MORNING} n={KEY.morning} {...q} />;
const [KX, KY] = wall(keyAt(4)); // where the key hangs on the wall
/* the board on the pier */
const PX = 1330, PY = 400, PS = 0.8;
const pier = (p: P): P => onB(PX, PY, PS, p);
const PB: React.FC<Partial<BoardP> & T> = (q) => <Menu x={PX} y={PY} s={PS} rows={NOON} slots={3} n={KEY.noon} title={1} easel={300} {...q} />;
const flap = (t: number, sp = 0.32) => sn(t, sp) * 42;

/* ---- 0  Forty people want mango ice cream. Bablu the stork brings four cones. He counted them twice. So what went wrong? ---- */
const FORTY: P[] = [...Array(49)].map((_, i) => [i % 7, Math.floor(i / 7)] as P).filter(([c, r]) => !(c > 1 && c < 5 && r > 1 && r < 5)).map(([c, r]) => [960 + (c - 3) * 172, 545 + (r - 3) * 131]);
const B0 = {x: 690, y: 985, s: 1.28};
const tray0 = (deg = 24): P => { const [x, y] = tipOf(B0.x, B0.y, B0.s, deg, {far: true}); return [x + 14, y - 18]; };
const Deliver: React.FC<T & {cones: (i: number) => number; dome: number; bow?: number; b?: Partial<BabluP>; tip?: number; ferryX?: number; hop?: (i: number) => number; plain?: boolean}> = ({t, cones, dome, bow = 0, b = {}, tip = 0, ferryX = 1010, hop, plain}) => {
  const x = b.x ?? B0.x, y = b.y ?? B0.y, dx = x - B0.x, dy = y - B0.y, [tx, ty] = tray0();
  return (
    <g>
      <Ferry t={t} x={ferryX} y={806} s={0.92} hats={Array(40).fill(plain ? 'plain' : 'mango')} rows={2} tip={tip} hop={hop} span={[-690, 690]} />
      <PierFront />
      <Bablu t={t} {...B0} wf={150} wb={24} {...b} x={x} y={y} head={bow * 20 + (b.head || 0)} />
      <Tray x={tx + dx} y={ty + dy} w={290}>{[0, 1, 2, 3].map((i) => <Cone key={i} x={-93 + i * 62} y={-10 - cones(i)} s={0.8} f="mango" />)}</Tray>
      <Dome x={tx + dx} y={ty + dy - 16 - dome * 900} a={dome * 60} />
    </g>
  );
};
const S0: React.FC<T> = ({t}) => {
  const see = wd(0, 'Bablu') - 0.3, four = wd(0, 'four') - 0.08, cones = wd(0, 'cones'), count = wd(0, 'counted') - 0.05, twice = wd(0, 'twice') - 0.12, so = wd(0, 'So') - 0.12, mango = wd(0, 'mango') - 0.1;
  const v = fly(t, [[0, 900, 215, 2.9], [0.45, 930, 250, 2.6], [1.7, 960, 545, 1.06], [see + 0.5, 960, 545, 1.12]], 0.4);
  const q = pr(t, see, see + 0.4, ei), z = pr(t, so, so + 0.5, eo);
  const w = knock({cx: mix(860, 800, z), cy: mix(kf(t, [[see, 560], [four, 590]]), 500, z), z: mix(kf(t, [[see, 1.02], [cones + 0.4, 1.16], [so, 1.24]]), 2.25, z)}, t, see + 0.92, 14);
  const fl = pr(t, see - 0.1, see + 0.85, eo), wait = cl((t - so - 0.35) / 0.3);
  const hop = (i: number) => { const at4 = (a: number) => bump(t, a + i * 0.12, a + i * 0.12 + 0.24) * 26; return at4(count) + at4(twice); };
  const pt = t > count && t < twice + 0.55 ? 1 : 0;
  return (
    <g>
      <Paint />
      {q < 1 && (
        <Set id="above" v={v}>
          {FORTY.map(([x, y], i) => { const d = Math.hypot(x - 960, y - 545) / 700, h = bump(t, 1.15 + d * 0.5, 1.6 + d * 0.5) + bump(t, mango + 0.3 + d * 0.3, mango + 0.75 + d * 0.3); return <Hat key={i} top f="mango" x={x} y={y - h * 16} s={1.32 * (1 + h * 0.14)} a={-20 + rnd(i) * 40 + h * 12} />; })}
          {/* what they all think of */}
          <g transform={`translate(960 545) scale(${popIn(t, mango, 0.4)})`}><path d="M-150 20C-200 -20 -176 -96 -112 -92C-96 -150 -10 -162 24 -122C84 -152 156 -110 142 -54C196 -34 190 44 130 58C116 116 30 126 0 92C-46 130 -124 104 -118 56C-140 52 -150 38 -150 20Z" fill="#fff" stroke={INK} strokeWidth={6} /><Cone x={-4} y={92} s={1.75} f="mango" a={sn(t, 1.4) * 6} /></g>
        </Set>
      )}
      <Iris x={960} y={545} p={q} c="#ffc53c">
        <Set id="pier" v={w}>
          <Deliver t={t} cones={hop} dome={t < four ? 0 : pr(t, four, four + 0.5, ei)} bow={bump(t, see + 1, see + 1.5)} tip={t < so ? pr(t, cones, cones + 0.3, back) : 1 - 1.7 * z} hop={(i) => bump(t, cones + 0.05 + (i % 7) * 0.02, cones + 0.4 + (i % 7) * 0.02)}
            b={{x: mix(-420, B0.x, fl), y: mix(560, B0.y, pr(t, see + 0.1, see + 0.9, eio)), a: kf(t, [[see, -14], [see + 0.8, -18], [see + 1, 0]]), sq: 0.16 * bump(t, see + 0.85, see + 1.15), wf: t < see + 0.9 ? -130 + flap(t) : t < count && t > cones + 0.05 ? kf(t, [[cones + 0.05, 150], [cones + 0.3, -84], [count - 0.22, -84], [count, 14]]) : pt ? 12 + 8 * sn(t, 0.24) : t < so ? 150 : 150,
              fl: t < see + 0.75 ? [-70, -60] : undefined, fr: t < see + 0.75 ? [-20, -70] : undefined, lid: wait > 0 ? 0.05 : pt ? 0.2 : 0.5, lx: pt ? 0.9 : kf(t, [[so + 0.5, 0], [so + 0.7, 0.9], [so + 1, 0.9], [so + 1.12, 0]]), ly: pt ? 0.8 : kf(t, [[so + 0.5, 0], [so + 0.7, 0.9], [so + 1, 0.9], [so + 1.12, 0]]), brow: wait * 0.7, head: kf(t, [[cones, 0], [cones + 0.3, -14], [count, 4], [so, 4], [so + 0.5, -4]]) + (pt ? sn(t, 0.24) * 5 : 0), sweat: t > so + 0.6 ? cl((t - so - 0.6) / 0.7) : 0}} />
          <Dust t={t} a={see + 0.86} x={B0.x} y={985} />
          <Burst t={t} a={four + 0.05} x={tray0()[0]} y={tray0()[1] - 60} r={210} />
        </Set>
      </Iris>
    </g>
  );
};

/* ---- 1  Go back to this morning. A ferry is coming to Scoop Island, where ice cream travels by stork. ---- */
const S1: React.FC<T> = ({t}) => {
  const a = L(1) - 0.3, off = wd(1, 'back') + 0.15, ferry = wd(1, 'ferry') - 0.35, isl = wd(1, 'Scoop') - 0.3, ice = wd(1, 'ice') - 0.35, land = wd(1, 'travels') + 0.02;
  // time runs backwards: the cones hop, the cover comes down again, he flies out tail first
  const r = pr(t, off, off + 0.75, ei), out = pr(t, off - 0.1, off + 1, ei);
  const fx = kf(t, [[a, 1010], [off, 1010], [ferry - 0.1, 2900]], ei), fx2 = kf(t, [[ferry, 2500], [ferry + 1.6, 1010]], eo);
  const v = fly(t, [[a, 820, 560, 1.24], [off + 0.4, 960, 540, 1.04], [ferry, 960, 540, 1.04], [isl, 900, 560, 1.12], [ice, 810, 590, 1.08], [land, 815, 610, 1.1], [LE(1) + 0.5, 1330, 660, 1.2]]);
  const vv = knock(v, t, land, 18), sx = kf(t, [[ice, -260], [land, 560], [land + 0.35, 900], [LE(1) + 0.45, 1600]], lin), sy = kf(t, [[ice, 700], [ice + 0.35, 760], [land, 1120]], ei) + 0, down = t > land;
  const [tx, ty] = [sx - 98, sy - 378 * 1 - 26];
  return (
    <g>
      <Paint />
      <Set id="pier" v={vv}>
        {t < ferry ? <Deliver t={t} cones={(i) => 26 * bump(t, a + 0.1 + (3 - i) * 0.08, a + 0.35 + (3 - i) * 0.08)} dome={1 - pr(t, a + 0.35, off + 0.1, ei)} ferryX={fx} b={{x: mix(B0.x, -560, r), y: mix(B0.y, 620, r), a: -16 * out, wf: r > 0 ? -130 + flap(t) : 150, lid: 0.1, fl: r > 0.05 ? [40, -60] : undefined, fr: r > 0.05 ? [90, -70] : undefined}} /> : (
          <g>
            <Ferry t={t} x={fx2} y={806} s={0.92} hats={FERRY.map(() => 'plain' as const)} span={[-690, 440]} hop={(i) => bump(t, isl + (i % 9) * 0.05, isl + 0.4 + (i % 9) * 0.05)}
              aboard={<Kid t={t} id="captainwave" x={610} y={64} gh={600} mood="happy" lean={3 * sn(t, 0.7)} shade={0} />} />
            <PierFront />
            <Kid t={t} id="cookserve" flip x={300} y={940} gh={GH} mood={t > land - 0.1 ? 'shock' : 'happy'} was="happy" since={land - 0.1} lx={0.6} ly={t > land ? 0.5 : 0} />
            <Cone x={at('cookserve', 300, 940, GH, 45, 350, 0, true)[0]} y={at('cookserve', 300, 940, GH, 45, 350)[1] + 16} s={0.95} f="coconut" />
          </g>
        )}
        {t >= ice && (
          <g>
            {down && <g stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.8}><path d={`M${Math.max(560, sx - 420)} 992H${sx - 120}M${Math.max(560, sx - 330)} 1012H${sx - 60}`} /></g>}
            <ellipse cx={sx} cy={992} rx={110} ry={13} fill="#5a4a66" opacity={down ? 0.28 : 0.12} />
            <Bablu t={t} x={sx} y={sy} s={1} shade={false} a={down ? 3 * sn(t, 0.3) : kf(t, [[ice, 4], [land - 0.1, 16]])} sq={0.2 * bump(t, land - 0.05, land + 0.22)} fl={down ? [-190, -168] : [-150, -110]} fr={down ? [-168, -190] : [-120, -130]} wf={-128} wb={down ? 20 + 12 * sn(t, 0.2) : -50 + flap(t)} lid={down ? 0.5 : 0} lx={down ? 0 : 0.7} head={down ? -14 : 0} />
            <Tray x={tx + 14} y={ty + 6} w={270}>{(['mango', 'coconut', 'choco', 'mango'] as Flavour[]).map((f, i) => <Cone key={i} x={-84 + i * 56} y={-10} s={0.76} f={f} />)}</Tray>
            <Dust t={t} a={land} x={600} y={990} r={1.5} /><Feathers t={t} a={land + 0.05} x={640} y={860} />
          </g>
        )}
        <Shimmer t={t} y0={600} y1={740} n={18} c="#ffffff" o={0.35} />
      </Set>
      {t < ferry && <Rush t={-t} o={bump(t, a + 0.35, ferry + 0.1)} dir={-1} />}
      <Air t={t} />
    </g>
  );
};

/* ---- 2  "Which flavour?" shouts Juhi. Forty say mango. Twenty-five say coconut. Ten say chocolate. ---- */
const S2: React.FC<T> = ({t}) => {
  const a = L(2) - 0.35, forty = wd(2, 'Forty') - 0.1, t25 = wd(2, 'Twenty-five') - 0.1, ten = wd(2, 'Ten') - 0.1, man = wd(2, 'mango') - 0.15, coc = wd(2, 'coconut') - 0.15, cho = wd(2, 'chocolate') - 0.35, no = LE(2) - 0.28;
  const v = fly(t, [[a, 420, 640, 1.75], [wd(2, 'shouts'), 470, 630, 1.6], [forty, 850, 560, 1.12], [t25 - 0.45, 870, 550, 1.14], [t25 + 0.25, 1180, 500, 1.36], [ten, 1290, 490, 1.5], [cho + 0.5, 1400, 480, 1.75], [LE(2) + 0.5, 1410, 480, 1.85]]);
  const on = (i: number) => (i < 40 ? forty + (i / 40) * 0.75 : i < 65 ? t25 + ((i - 40) / 25) * 0.9 : ten + ((i - 65) / 10) * 0.45);
  const up = (s: number) => pr(t, s, s + 0.16, back) * (1 - pr(t, s + 0.6, s + 0.85));
  const last = pr(t, cho, cho + 0.16, back) * (1 - pr(t, no, no + 0.35, eio));
  const shout = 0.04 * bump(t, a + 0.4, a + 0.8);
  return (
    <g>
      <Paint />
      <Set id="pier" v={v}>
        <Ferry t={t} x={1130} y={806} s={0.94} hats={FERRY.map((f, i) => (t > on(i) ? f : 'plain'))} span={[-720, 400]} hop={(i) => 1.2 * bump(t, on(i) - 0.05, on(i) + 0.3)}
          aboard={<Kid t={t} id="captainwait" x={640} y={64} gh={600} mood={t > cho + 0.1 ? 'sour' : 'happy2'} was="happy2" since={cho + 0.15} lx={-0.9} ly={t > cho ? 0.4 : 0} lean={-3 * pr(t, no - 0.1, no + 0.2)} shade={0} />}
          onRail={<Gull t={t} x={436} y={-250} s={1.15} w={Math.max(up(man), up(coc), last)} w2={last} ly={t > no ? 0.8 : 0} />} />
        <PierFront />
        <Kid t={t} id="juhishout" x={330} y={985} gh={GH} mood="happy" lx={0.8} lean={3 + 3 * bump(t, a + 0.4, wd(2, 'shouts'))} dip={shout} />
        <g stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={bump(t, a + 0.35, wd(2, 'shouts') + 0.1)}>{[-24, 0, 24].map((g) => <path key={g} d="M0 0H52" transform={`translate(445 588) rotate(${g}) translate(${28 + 26 * ((t * 3) % 1)} 0)`} />)}</g>
        <Shimmer t={t} y0={600} y1={740} x1={330} n={8} c="#ffffff" o={0.4} />
      </Set>
      <Air t={t} />
    </g>
  );
};

/* ---- 3  She draws one cone for every person. But mango alone needs forty. They run off the board, along the wall, and across the cook. ---- */
const LINE40: P[] = [...Array(40)].map((_, i) => i < 30 ? [668 + Math.floor(i / 2) * 54 + (i >= 12 ? 26 : 0), i % 2 ? 612 : 512] : i < 39 ? [1692 + ((i - 30) % 3) * 47 - 47, 612 + Math.floor((i - 30) / 3) * 74] : [1691, 382]);
const COOKX = 1690;
const S3: React.FC<T> = ({t}) => {
  const a = L(3) - 0.35, one = wd(3, 'one') - 0.1, run = wd(3, 'run') - 0.15, off = wd(3, 'off'), wal = wd(3, 'along') + 0.05, cook = wd(3, 'across') - 0.12, hit = wd(3, 'cook'), but = wd(3, 'But') - 0.1, forty = wd(3, 'forty');
  const when = (i: number) => (i < 12 ? one + (i / 11) * (forty - one) : i < 30 ? off + ((i - 12) / 17) * (cook - off - 0.12) : i < 39 ? cook + 0.1 + ((i - 30) / 9) * (hit - cook - 0.2) : hit - 0.02);
  const v = knock(fly(t, [[a, 700, 600, 1.5], [but, 720, 580, 1.65], [run, 760, 580, 1.7], [wal, 1190, 580, 1.75], [cook, 1420, 580, 1.6], [hit, 1590, 560, 1.75], [LE(3) + 0.5, 1600, 550, 2]]), t, hit, 8);
  const Bristle = (id: string, x: number, lean: number): P => at(id as any, x, 985, GH, 820, 66, lean);
  const j1 = 488, j2 = 1140, j3 = 1395, shot = t < run + 0.05 ? 0 : t < cook - 0.02 ? 1 : 2;
  const now = LINE40.findIndex((_, i) => when(i) > t), near = LINE40[now < 0 ? 39 : now];
  const jx = [j1, j2, j3][shot], want = near[0] - (Bristle('juhidraw', jx, 0)[0] + 10), lean = cl((want / (985 - 530)) * 57, -7, 7) + sn(t, 0.42) * 1.8;
  return (
    <g>
      <Paint />
      <Set id="wall" v={v}>
        {/* the first small board: full after twelve */}
        <g strokeLinejoin="round"><rect x={618} y={416} width={376} height={236} rx={16} fill="#5a4a66" opacity={0.25} /><rect x={612} y={404} width={376} height={236} rx={16} fill="url(#sWood)" stroke={INK} strokeWidth={6} /><rect x={626} y={418} width={348} height={208} rx={8} fill="url(#sPaper)" stroke={INK} strokeWidth={4} /></g>
        <Kid t={t} id="cookstiff" x={COOKX} y={985} gh={GH} mood={t > hit ? 'sour' : t > cook ? 'worry' : 'calm'} was={t > hit ? 'worry' : 'calm'} since={t > hit ? hit : cook} lx={t > hit + 0.1 ? 0 : -0.8} ly={t > cook && t < hit ? 0.8 : t > hit ? 0 : 0.1} dip={0.02 * bump(t, hit, hit + 0.3)} />
        {/* every cone jumps off her brush to its place */}
        {LINE40.map(([x, y], i) => { const k = popIn(t, when(i) - 0.14, 0.22), p = i < 30 ? pr(t, when(i) - 0.14, when(i) + 0.1, eo) : 1, [bx, by] = Bristle('juhidraw', jx, lean); return <Cone key={i} x={mix(bx, x, p)} y={mix(by + 20, y, p) - 60 * Math.sin(p * Math.PI) * cl(Math.abs(x - bx) / 200)} s={0.68 * k} f="mango" art="p" a={i >= 30 ? (rnd(i) - 0.5) * 16 : 0} />; })}
        <Kid key={shot} t={t} id="juhidraw" x={jx} y={985} gh={GH} mood={t > but ? (t > run ? 'shock' : 'worry') : 'happy2'} was={t > run ? 'worry' : 'happy2'} since={t > run ? run : but} lx={0.9} ly={-0.2} lean={lean} />
        <Burst t={t} a={hit} x={1691} y={340} r={95} c="#ffb92e" />
        <Drops t={t} a={hit} x={1691} y={330} n={8} v={330} cs={['#ffb92e']} r={8} d={0.7} />
      </Set>
      {shot === 1 && <Rush t={t} o={0.35 * bump(t, run, cook)} n={8} />}
      <Air t={t} />
    </g>
  );
};

/* ---- 4  So she starts again. Four cones for mango. Two and a half for coconut. One for chocolate. ---- */
const S4: React.FC<T> = ({t}) => {
  const a = L(4) - 0.35, wipe = wd(4, 'she') - 0.1, four = wd(4, 'Four') - 0.12, two = wd(4, 'Two') - 0.08, half = wd(4, 'half') - 0.22, one = wd(4, 'One') - 0.08;
  const w = pr(t, wipe, wd(4, 'again') + 0.25), x = mix(560, 1960, w);
  const born = (r: number, i: number) => (r === 0 ? four + i * 0.17 : r === 1 ? (i < 2 ? two + i * 0.2 : half) : one);
  const v = fly(t, [[a, 1150, 540, 1.15], [four, 1020, 480, 1.22], [two, 1000, 480, 1.34], [one, 1000, 490, 1.34], [LE(4) + 0.5, 1000, 500, 1.24]]);
  const [hx, hy] = wall(cell(1, 2)), cutT = wd(4, 'half') + 0.12, d = t - cutT;
  const jm = t < four ? 'worry' : 'happy2';
  return (
    <g>
      <Paint />
      <Set id="wall" v={v}>
        <InWindow><Kid t={t} id="cookserve" x={275} y={1010} gh={GH} mood="sour" lx={0.7} shade={0} /><Cone x={275 + 0} y={418} s={0.6} f="mango" art="p" a={10} /></InWindow>
        {w < 1 && <g><clipPath id="wip"><rect x={x} y={0} width={1500} height={1080} /></clipPath><g clipPath="url(#wip)">{LINE40.slice(12, 30).map(([px, py], i) => <Cone key={i} x={px} y={py + (i % 3) * 3} s={0.68} f="mango" art="p" />)}</g></g>}
        <MB t={t} tag={0} names={(r) => popIn(t, [four, two, one][r] - 0.25)} k={(r, i) => { const b = born(r, i); return t < b ? 0 : t < b + 0.16 ? mix(1.55, 0.9, (t - b) / 0.16) : mix(0.9, 1, pr(t, b + 0.16, b + 0.34, back)); }}>
          {/* the half was a whole one: snip, straight down, and the other half drops */}
          {t >= half && <use href="#pr-coconut" transform={`translate(${cell(1, 2)[0] + Math.max(0, d) * 90} ${cell(1, 2)[1] + (d < 0 ? 0 : d * d * 1500)}) rotate(${Math.max(0, d) * 160}) scale(${1.28 * (t < half + 0.16 ? mix(1.55, 0.9, (t - half) / 0.16) : mix(0.9, 1, pr(t, half + 0.16, half + 0.34, back)))})`} opacity={cl(1.6 - d * 2.2)} />}
        </MB>
        {t > half + 0.2 && d < 0.35 && <g transform={`translate(${hx} ${hy - 120 + 60 * cl(d / 0.2)})`} stroke={INK} strokeWidth={5} strokeLinecap="round">{[-1, 1].map((s) => <g key={s} transform={`rotate(${s * mix(17, 2, cl(d / 0.12 + 1))})`}><path d="M-5 0L0 72L6 0Z" fill="url(#sSteel)" /><circle cx={s * -14} cy={-22} r={15} fill="none" stroke="#e4583f" strokeWidth={9} /></g>)}</g>}
        {/* a wet cloth goes along the wall */}
        {w > 0 && w < 1 && <g transform={`translate(${x} ${560 + 40 * sn(t, 0.3)}) rotate(${sn(t, 0.3) * 12})`}><path d="M-70 -84Q-20 -104 34 -84Q84 -50 66 10Q84 70 30 90Q-20 74 -66 92Q-92 40 -72 0Q-94 -50 -70 -84Z" fill="#8fd4ee" stroke={INK} strokeWidth={5} /><path d="M-40 -50Q0 -30 36 -54M-46 20Q0 40 44 16" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" /></g>}
        {[0, 1, 2].map((r) => pics(MORNING[r].n).map((_, i) => <Burst key={r + '-' + i} t={t} a={born(r, i) + 0.14} x={wall(cell(r, i))[0]} y={wall(cell(r, i))[1] - 42} r={84} n={9} d={0.3} />))}
        <Kid t={t} id={t < four ? 'juhidraw' : 'juhipoint'} x={452} y={985} gh={GH} mood={jm} was="worry" since={four} lx={0.8} ly={-0.3} lean={t < four ? 4 * sn(t, 0.6) : 3 * bump(t, two, two + 0.4) + 3 * bump(t, one, one + 0.4)} />
      </Set>
      <Air t={t} />
    </g>
  );
};

/* the cap, big and proud on its nail */
const HungCap: React.FC<{t: number; k?: number; a?: number; dx?: number; dy?: number}> = ({t, k = 1, a = 0, dx = 0, dy = 0}) => <Cap x={KX - 3 + dx} y={KY + 42 + dy} s={1.72 * k} a={a + sn(t, 3.2) * 1.2} />;
const NOTE = 0.7; // "one small note": the key is small until it is found
/* ---- 5  And in the corner, one small note. Bablu hangs his hat on it. ---- */
const BW = {x: 1645, y: 992, s: 1.4}; // where he stands at the wall
const S5: React.FC<T> = ({t}) => {
  const a = L(5) - 0.35, note = wd(5, 'note') - 0.2, cutb = wd(5, 'Bablu') - 0.3, hang = wd(5, 'hat') - 0.35, on = wd(5, 'it') - 0.05, look = on + 0.28;
  const b = t >= cutb, v = b ? knock(fly(t, [[cutb, 1250, 600, 1.42], [on, 1250, 600, 1.43], [look, 1250, 600, 1.43], [look + 0.55, 1450, 520, 1.95]]), t, on, 7) : fly(t, [[a, 1080, 530, 1.2], [wd(5, 'corner') - 0.1, 1100, 540, 1.24], [note + 0.25, 1390, 650, 1.92], [note + 0.8, 1390, 650, 1.96]]);
  const p = pr(t, hang + 0.05, on, eio), pat = bump(t, on + 0.02, on + 0.2) + bump(t, on + 0.22, on + 0.4), head: P = [BW.x - BW.s * 62, BW.y - BW.s * 412];
  const jx = KX - 118;
  return (
    <g>
      <Paint />
      <Set id="wall" v={v}>
        <InWindow><Kid t={t} id="cookserve" x={275} y={1010} gh={GH} mood="happy2" shade={0} /></InWindow>
        <MB t={t} tag={b ? 1 : popIn(t, note - 0.25, 0.3)} tagS={NOTE} tagTurn={(() => { const q = 0.3 * sn(t, 1.05); return Math.abs(q) < 0.06 ? (q < 0 ? -0.06 : 0.06) : q; })()} />
        {!b && <Kid t={t} id="juhipin" x={jx} y={985} gh={GH} mood="happy2" lx={0.8} ly={-0.2} lean={kf(t, [[a, -4], [note - 0.1, -4], [note + 0.1, 3], [note + 0.4, 0]])} />}
        {b && <Kid t={t} id="juhihappy" x={462} y={985} gh={GH} mood="happy2" lx={-0.5} />}
        {b && (
          <g>
            <Bablu t={t} {...BW} flip cap={t < hang + 0.05} lid={t > look ? 0.45 : 0.3} lx={t > look ? 0 : -0.8} ly={t > look ? 0 : 0.6} wf={t < hang ? 150 : t < on ? mix(-60, 8, p) : 24 - pat * 26} wb={150} head={kf(t, [[cutb, 0], [hang, -8], [on, 14], [look, 0]])} neck={8 * bump(t, look, look + 0.4)} brow={t > look + 0.35 ? 0.8 : 0} />
            {t >= hang + 0.05 && <Cap x={mix(head[0], KX - 3, p)} y={mix(head[1], KY + 42, p) - Math.sin(p * Math.PI) * 90} s={mix(1.29, 1.72, pr(t, hang + 0.05, on, back))} a={-360 * p + sn(t, 3.2) * 1.2 + pat * 3} />}
            <Burst t={t} a={on} x={KX} y={KY} r={170} />
          </g>
        )}
      </Set>
      <Air t={t} />
    </g>
  );
};

/* ---- 6  He counts the pictures, and brings exactly that. Even the half. Who ate the other half? "Not me," says Bablu. ---- */
const LIST: [number, number][] = [[0, 0], [0, 1], [0, 2], [0, 3], [1, 0], [1, 1], [2, 0], [1, 2]];
const BR: Flavour[] = ['mango', 'coconut', 'choco'];
const S6: React.FC<T> = ({t}) => {
  const a = L(6) - 0.35, c0 = wd(6, 'counts'), bring = wd(6, 'that'), half = wd(6, 'half') - 0.15, who = wd(6, 'Who') - 0.15, not = wd(6, 'Not') - 0.22, say = wd(6, 'says');
  const when = (i: number) => (i === 7 ? half : c0 + (i / 6) * (bring - c0));
  const v = t < not ? fly(t, [[a, 1080, 540, 1.16], [c0, 1090, 560, 1.22], [bring, 1160, 600, 1.3], [half + 0.1, 1380, 592, 1.9], [who, 1380, 592, 1.9], [who + 0.8, 1385, 596, 1.96]]) : fly(t, [[not, 1470, 490, 2.2], [LE(6) + 0.5, 1455, 490, 2.5]], 0.5);
  const TX = 1352, TY = 812, slot = (i: number): P => [TX - 184 + i * 46, TY - 10];
  const now = LIST.findIndex((_, i) => when(i) > t - 0.12), beat = [...LIST.keys()].reduce((p, i) => Math.max(p, bump(t, when(i) - 0.1, when(i) + 0.2)), 0);
  const guilty = t > not - 0.6 ? 1 : 0;
  return (
    <g>
      <Paint />
      <Set id="wall" v={v}>
        <InWindow><Kid t={t} id="cookserve" x={275} y={1010} gh={GH} mood="happy2" shade={0} /></InWindow>
        <MB t={t} tagS={NOTE} lit={(r, i) => { const n = LIST.findIndex(([q, j]) => q === r && j === i); return bump(t, when(n) - 0.12, when(n) + 0.34); }} />
        <HungCap t={t} />
        <Bablu t={t} {...BW} flip cap={false} wf={68} wb={t < half ? 64 - 10 * beat : 66} head={(t < half ? -6 + 10 * beat : 0) + (guilty ? 3 * sn(t, 0.5) * cl((say - t) * 4) : 0)} neck={14 * beat * (t < half ? 1 : 0)} lid={guilty ? (t > say ? 0.6 : 0.15) : 0.4} lx={guilty ? kf(t, [[not, 0], [not + 0.3, 0], [not + 0.45, 0.95], [say, 0.95], [say + 0.2, 0]]) : now >= 0 && t < half ? -0.8 : -0.4} ly={guilty ? kf(t, [[not + 0.3, 0], [not + 0.45, -0.7], [say, -0.7], [say + 0.2, 0]]) : t > half ? 0.7 : -0.2} nut={t > half + 0.25 ? 1 : 0} beak={t > not && t < say - 0.05 ? 7 + 7 * sn(t, 0.22) : 0} blush={guilty ? 0.9 : 0.4} brow={guilty ? 0.7 : 0} sweat={t > say ? cl((t - say) / 0.6) : 0} />
        <Tray x={TX} y={TY} w={440} />
        {LIST.map(([r, i], n) => { const w = when(n), p = pr(t, w, w + 0.34, eio); if (t < w) return null; const [x, y] = arc(wall(cell(r, i)), slot(n), p, 120); return <Cone key={n} x={x} y={y - 9 * bump(t, w + 0.34, w + 0.5)} s={mix(1.02, 0.84, p)} a={p < 1 ? (1 - p) * -14 : 0} f={BR[r]} half={n === 7} />; })}
        <Tray x={TX} y={TY} w={440} />
        {t > who && t < not && <g opacity={bump(t, who, not)} stroke="#e4583f" strokeWidth={6} strokeDasharray="12 9" fill="none" strokeLinecap="round"><path transform={`translate(${slot(7)[0]} ${slot(7)[1]}) scale(.84)`} d="M4 -101C34 -98 37 -62 29 -57L26 -55L5 -4" /></g>}
      </Set>
      <Air t={t} />
    </g>
  );
};

/* ---- 7  Seventy-five people. Seven and a half cones. Nobody speaks. A spoon falls into the sea. Plop. ---- */
/** seventy-five places on the deck, seen from above, round an open middle */
export const DECK: P[] = [...Array(90)].map((_, i) => [Math.floor(i / 6), i % 6] as P).filter(([c, r]) => !(c > 4 && c < 10 && r > 0 && r < 4)).map(([c, r]) => [960 + (c - 7) * 116, 543 + (r - 2.5) * 148]);
const TT: P = [960, 408];
const SevenHalf: React.FC<{s?: number}> = ({s = 1}) => <g>{LIST.map(([r], n) => <Cone key={n} x={(-172 + n * 49) * s} y={46} s={0.88 * s} f={BR[r]} half={n === 7} a={0} />)}</g>;
const S7: React.FC<T> = ({t}) => {
  const a = L(7) - 0.35, seven = wd(7, 'Seven') - 0.2, nob = wd(7, 'Nobody') - 0.25, sp = wd(7, 'A', 2) - 0.3, falls = wd(7, 'falls') - 0.05, plop = wd(7, 'Plop') - 0.05;
  const stare = t >= nob && t < sp;
  const v = t < sp ? fly(t, [[a, 960, 545, 1.03], [seven - 0.2, 960, 545, 1.06], [seven + 0.7, 960, 480, 2.3], [nob + 0.2, 960, 470, 2.4]]) : fly(t, [[sp, 990, 520, 1.7], [falls, 1010, 800, 1.7], [plop, 1010, 950, 2], [LE(7) + 0.7, 1010, 950, 2.2]], 0.4);
  const turn = pr(t, a + 0.7, a + 1.1, back), sy = kf(t, [[sp, 520], [sp + 0.5, 560], [falls, 880], [plop, 1062]], lin), sx = 1018, wetO = t > plop ? cl(1 - (t - plop) * 3) : 1;
  const w: View = {cx: 922, cy: 640, z: 1.29 + 0.06 * cl((t - nob) / 1.3)};
  return (
    <g>
      <Paint />
      {!stare && (
        <Set id="above" v={v}>
          {DECK.map(([x, y], i) => { const g = (Math.atan2(TT[1] - y, TT[0] - x) * 180) / Math.PI, near = Math.abs(y - sy) < 80 && t > sp && Math.abs(x - sx) < 90 ? 1 - Math.abs(y - sy) / 80 : 0; return <Hat key={i} top f={FERRY[i]} x={x + Math.sign(x - sx) * near * 15} y={y} s={0.98 + 0.12 * bump(t, a + 0.5 + rnd(i) * 0.25, a + 0.95 + rnd(i) * 0.25)} a={mix(rnd(i) * 60, g - 28, turn)} />; })}
          <TrayTop x={TT[0]} y={TT[1]} w={446} h={168}><SevenHalf /></TrayTop>
          <BabluTop t={t} x={760} y={590} s={0.72} a={48} w={0.12} head={t > sp ? 40 : 6 * sn(t, 1.4)} />
          {t > sp ? <Spoon x={sx} y={sy} a={kf(t, [[sp, 80], [sp + 0.5, 60], [falls, 184], [plop, 178]], lin)} s={t > plop - 0.12 ? 1 - 0.45 * cl((t - plop + 0.12) / 0.3) : 1} o={wetO} /> : <Spoon x={sx + 60} y={520} a={80} />}
          <Rings t={t} a={plop} x={sx} y={1060} r={260} f={0.34} /><Drops t={t} a={plop} x={sx} y={1056} n={14} v={520} cs={['#e8fbff', '#ffffff']} r={9} d={0.6} />
        </Set>
      )}
      {stare && (
        <Set id="pier" v={w}>
          <Ferry t={0} x={960} y={806} s={0.92} hats={FERRY} tip={1} />
          <PierFront />
          <Kid t={nob} id="captainwait" x={1262} y={925} gh={GH} mood="sour" lx={-0.8} />
          <Kid t={nob} id="cookshock" x={515} y={925} gh={GH} mood="shock" lx={0.8} ly={0.4} />
          <Kid t={nob} id="juhishock" x={1515} y={960} gh={GH} mood="shock" lx={-0.7} />
          <Bablu t={0.5} x={820} y={985} s={1.2} cap={false} lid={t > nob + 0.55 && t < nob + 0.75 ? 1 : 0.3} lx={t > nob + 0.75 ? 0 : 0.7} ly={t > nob + 0.75 ? 0 : 0.5} wf={24} sweat={cl((t - nob - 0.2) / 1.1)} />
          <Tray x={1000} y={722} w={400}>{LIST.map(([r], n) => <Cone key={n} x={-166 + n * 48} y={-10} s={0.82} f={BR[r]} half={n === 7} />)}</Tray>
        </Set>
      )}
    </g>
  );
};

/* ---- 8  But you know where to look. Under the hat! "One picture stands for ten people." This is the key. It tells you what each picture is worth. ---- */
const S8: React.FC<T> = ({t}) => {
  const a = L(8) - 0.35, under = wd(8, 'Under') - 0.3, hat = wd(8, 'hat') - 0.08, one = wd(8, 'One') - 0.1, ten = wd(8, 'ten') - 0.1, key = wd(8, 'key') - 0.15, tells = wd(8, 'It') - 0.1, each = wd(8, 'what') - 0.1;
  const v = fly(t, [[a, 900, 560, 1.12], [wd(8, 'look'), 960, 560, 1.22], [under + 0.45, 1280, 590, 2.3], [hat + 0.5, 1280, 588, 2.36], [key, 1280, 586, 2.42], [tells, 1280, 586, 2.42], [each + 0.1, 1000, 465, 1.36], [LE(8) + 0.5, 1000, 465, 1.4]]);
  const d = Math.max(0, t - hat), grow = mix(NOTE, 1.2, pr(t, tells, tells + 0.4, back));
  const run = (i: number) => each + 0.05 + i * 0.13;
  const windy = pr(t, under, hat) * cl(1 - (d - 0.6));
  return (
    <g>
      <Paint />
      <Set id="wall" v={v}>
        <InWindow><Kid t={t} id="cookserve" x={275} y={1010} gh={GH} mood="happy2" shade={0} /></InWindow>
        <MB t={t} tagS={grow} tagGlow={0.7 * pr(t, one, one + 0.3) * (0.8 + 0.2 * sn(t, 1.1))} lit={(r, i) => { const n = LIST.findIndex(([q, j]) => q === r && j === i); return pr(t, run(n) + 0.22, run(n) + 0.36); }}>
          {t > one && t < key + 0.3 && <g transform={`translate(${keyAt()[0]} ${keyAt()[1]}) scale(${NOTE})`} fill="none" stroke="#e4583f" strokeWidth={7} strokeLinecap="round"><path d="M-66 6Q-10 11 66 5" strokeDasharray="150" strokeDashoffset={150 * (1 - pr(t, one, one + 0.5))} /><path d="M-98 61Q-70 65 -44 60" strokeDasharray="70" strokeDashoffset={70 * (1 - pr(t, ten, ten + 0.45))} /></g>}
        </MB>
        {/* the key sends its light to every picture */}
        {LIST.map(([r, i], n) => { const p = pr(t, run(n), run(n) + 0.28, eio); if (p <= 0 || p >= 1) return null; const [cx, cy] = wall(cell(r, i)), [x, y] = arc([KX, KY], [cx, cy - 42], p, 40); return <g key={n}><Glow x={x} y={y} r={70} c="#ffd23a" /><circle cx={x} cy={y} r={11} fill="#fffbe0" /></g>; })}
        {d < 1.2 && <HungCap t={t} a={windy * (10 * sn(t, 0.2)) - d * 300} dx={d * d * 900 + d * 260} dy={-d * 620 + d * d * 160 - 14 * pr(t, under, hat)} />}
        <Kid t={t} id={t > under - 0.1 ? 'juhipoint' : 'juhihappy'} x={462} y={985} gh={GH} mood={t > under - 0.1 ? 'happy' : 'sly'} lx={t > under ? 0.9 : 0} seed={0.3} />
        <Bablu t={t} {...BW} flip cap={t > each - 0.4} nut={0} lid={t > hat ? 0.05 : 0.45} lx={-0.8} ly={0.5} brow={t > hat ? 0.8 : 0} beak={t > hat && t < one ? 9 : 0} head={t > hat ? -5 : 0} />
      </Set>
      {windy > 0 && <Rush t={t} o={0.6 * windy} n={9} dir={-1} />}
      <Air t={t} />
    </g>
  );
};

/* ---- 9  Pop! Four tens are forty. Half a picture is half of ten. Five! So coconut is twenty-five. ---- */
/** ten (or more) places on the two shelves under a picture */
const GAPX = 61;
const Shelf: React.FC<{y: number}> = ({y}) => <g strokeLinejoin="round"><rect x={404} y={y + 24} width={1450} height={20} fill="#5a4a66" opacity={0.2} /><rect x={398} y={y - 4} width={1460} height={32} rx={10} fill="url(#sWood)" stroke={INK} strokeWidth={5} /><path d={`M416 ${y + 5}H1838`} stroke="#f3c88c" strokeWidth={5} opacity={0.8} /></g>;
const Plank: React.FC<{children?: any}> = ({children}) => <g strokeLinejoin="round"><rect x={406} y={74} width={1448} height={246} rx={24} fill="#5a4a66" opacity={0.22} /><rect x={398} y={62} width={1460} height={246} rx={24} fill="url(#sWood)" stroke={INK} strokeWidth={7} /><rect x={418} y={82} width={1420} height={206} rx={12} fill="url(#sPaper)" stroke={INK} strokeWidth={4} />{children}</g>;
/** one picture opens into its own number of cones. born = when; n = how many stay; ghost = the ones that fade */
const Group: React.FC<{t: number; cx: number; f: Flavour; born: number; rows?: number; s?: number; half?: number; stray?: number; y0?: number; dyr?: number; quick?: number}> = ({t, cx, f, born, rows = 2, s = 1.08, half, stray, y0 = 690, dyr = 216, quick = 0.03}) => (
  <g>{t < born ? null : [...Array(rows * 5)].map((_, i) => {
    const c = i % 5, r = Math.floor(i / 5), to: P = [cx + (c - 2) * GAPX, y0 + r * dyr], a = born + i * quick, p = pr(t, a, a + 0.38, eio);
    if (t < a) return null;
    const gone = half !== undefined && r < rows / 2 ? pr(t, half, half + 0.35) : 0;
    let [x, y] = arc([cx, 250], to, p, 90), rot = (1 - p) * 300 * (rnd(i) - 0.5);
    if (stray !== undefined && i === 5) { const q = pr(t, born, stray, lin), z = pr(t, stray + 0.36, stray + 0.6, eio), hd: P = [184, 535]; [x, y] = t < stray + 0.36 ? arc([cx, 250], hd, q, 130) : arc(hd, to, z, 160); rot = t < stray + 0.36 ? mix(0, 180, q) : mix(180, 360, z); }
    const hop = 12 * bump(t, a + 0.38, a + 0.54);
    return <Cone key={i} x={x} y={y - hop} s={s * mix(0.45, 1, p)} a={rot} f={f} o={1 - gone} />;
  })}</g>
);
const S9: React.FC<T> = ({t}) => {
  const a = L(9) - 0.35, p0 = wd(9, 'Pop') + 0.02, four = wd(9, 'Four') - 0.05, tens = wd(9, 'tens') - 0.05, are = wd(9, 'are') - 0.05, forty = wd(9, 'forty') - 0.05, half = wd(9, 'Half') - 0.32, h2 = wd(9, 'half', 2) - 0.25, cutH = wd(9, 'ten') - 0.25, five = wd(9, 'Five') - 0.05, so = wd(9, 'So') - 0.12, t25 = wd(9, 'twenty-five') - 0.05;
  const G4 = [595, 945, 1295, 1645], G3 = [680, 1120, 1560], born = [p0, four, tens, are], stray = tens + 0.25;
  const q = pr(t, half, half + 0.42, ei), v = knock(fly(t, [[a, 960, 540, 1.02], [forty, 960, 540, 1.05]], 0.5), t, p0, 12);
  const w = fly(t, [[half, 1400, 520, 1.16], [cutH, 1400, 530, 1.2], [five + 0.35, 1400, 535, 1.2], [so + 0.4, 960, 540, 1.03]], 0.4);
  const pul = (b: number) => 1 + 0.12 * bump(t, b - 0.06, b + 0.2);
  const duck = pr(t, tens + 0.1, tens + 0.3) * (1 - pr(t, stray + 0.35, stray + 0.55));
  const bird = (m: Partial<BabluP>) => <Bablu t={t} x={128} y={1040} s={1.02} {...m} />;
  return (
    <g>
      <Paint />
      {q < 1 && (
        <Set id="wall" v={v} blur={1}>
          <Plank>{G4.map((x, i) => <g key={i}><circle cx={x} cy={184} r={86} fill="#ffe27a" opacity={0.8 * pr(t, born[i], born[i] + 0.1)} /><Cone x={x} y={276} s={1.75} sy={pul(born[i])} f="mango" art="p" /></g>)}</Plank>
          <Shelf y={694} /><Shelf y={910} />
          {G4.map((x, i) => <Group key={i} t={t} cx={x} f="mango" born={born[i]} quick={0.021} stray={i === 2 ? stray : undefined} />)}
          {born.map((b, i) => <Burst key={i} t={t} a={b} x={G4[i]} y={184} r={150} />)}
          {bird({up: -80 * duck, lid: 0, lx: 0.8, ly: t < stray ? -0.7 : -1, wf: duck > 0.1 ? 40 : 150, brow: 1, head: -6 + duck * 8, sq: 0.08 * bump(t, stray, stray + 0.25), beak: t > p0 && t < stray ? 10 : 0})}
          <NumFlag t={t} x={1120} y={650} k={popIn(t, forty, 0.4)} s={1.05}>40</NumFlag>
        </Set>
      )}
      <Iris x={1200} y={300} p={q} c="#ffffff">
        <Set id="wall" v={w} blur={1}>
          <Plank>{G3.map((x, i) => <g key={i}><circle cx={x} cy={184} r={86} fill="#ffe27a" opacity={0.8 * (i === 2 ? 1 : pr(t, so + i * 0.2, so + 0.1 + i * 0.2))} /><Cone x={x} y={276} s={1.75} sy={pul(i === 2 ? h2 : so + i * 0.2)} f="coconut" half={i === 2} art="p" /></g>)}</Plank>
          <Shelf y={694} /><Shelf y={910} />
          <Group t={t} cx={G3[0]} f="coconut" born={so} quick={0.02} /><Group t={t} cx={G3[1]} f="coconut" born={so + 0.2} quick={0.02} />
          <g transform={`translate(0 ${-26 * bump(t, five, five + 0.3)})`}><Group t={t} cx={G3[2]} f="coconut" born={h2 - 0.35} half={cutH + 0.12} quick={0.02} /></g>
          {/* the cut: the ten are shared in two, and only five stay */}
          {t > cutH - 0.1 && t < five + 0.1 && <path d={`M${G3[2] - 170} 742H${mix(G3[2] - 170, G3[2] + 170, pr(t, cutH - 0.05, cutH + 0.2))}`} stroke="#e4583f" strokeWidth={10} strokeDasharray="20 14" strokeLinecap="round" />}
          <Burst t={t} a={five} x={G3[2]} y={850} r={210} />
          {bird({lx: 0.8, ly: -0.3, lid: 0.15, head: 4 * sn(t, 0.7)})}
          <NumFlag t={t} x={1322} y={650} k={popIn(t, t25, 0.4)} s={1.05} c="#2f8fb8">25</NumFlag>
        </Set>
      </Iris>
      <Air t={t} />
    </g>
  );
};

/* ---- 10  Now everybody gets a cone. A chart made of pictures is called a pictograph. Bablu calls it a menu. ---- */
const Fork: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = 0, s = 1}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4.5} strokeLinejoin="round"><path d="M-6 0L-5 90Q0 98 5 90L6 0Q20 -8 20 -30V-66H12V-34H4V-68H-4V-34H-12V-66H-20V-30Q-20 -8 -6 0Z" fill="url(#sSteel)" /></g>;
const S10: React.FC<T> = ({t}) => {
  const a = L(10) - 0.35, ev = wd(10, 'everybody') - 0.15, cone = wd(10, 'cone') - 0.05, ch = wd(10, 'A', 2) - 0.28, called = wd(10, 'called') - 0.1, pic = wd(10, 'pictograph') - 0.12, bab = wd(10, 'Bablu') - 0.3, menu = wd(10, 'menu') - 0.1;
  const v = fly(t, [[a, 700, 480, 1.5], [ev + 0.5, 960, 545, 1.05], [ch + 0.5, 960, 545, 1.03]]), q = pr(t, ch, ch + 0.42, ei);
  const w = fly(t, [[ch, 1037, 480, 1.05], [pic, 1037, 440, 1.24], [pic + 0.5, 1037, 430, 1.3], [bab, 1160, 510, 1.2], [bab + 0.45, 1250, 600, 1.42], [menu - 0.1, 1250, 600, 1.42], [menu + 0.35, 1378, 588, 1.9], [LE(10) + 0.5, 1380, 588, 1.94]]);
  const bx = mix(-250, 2200, cl((t - a) / (ch + 0.2 - a))), bite = bump(t, menu, menu + 0.36);
  return (
    <g>
      <Paint />
      {q < 1 && (
        <Set id="above" v={v}>
          {DECK.map(([x, y], i) => { const b = ev + (x / 1920) * 0.75 + rnd(i) * 0.1, p = pr(t, b, b + 0.32, eio), h = bump(t, b + 0.3, b + 0.6); return <g key={i}><Hat top f={FERRY[i]} x={x - 18} y={y - h * 12} s={0.9 * (1 + h * 0.12)} a={rnd(i) * 50 + h * 20} />{p > 0 && <Cone x={x + 37} y={y + 40 - Math.sin(p * Math.PI) * 60} s={mix(1.1, 0.66, p)} a={14 + (1 - p) * 200} f={FERRY[i]} />}</g>; })}
          <TrayTop x={TT[0]} y={TT[1]} w={446} h={168} />
          <BabluTop t={t} x={bx} y={500 + 90 * sn(t, 1.6)} s={1.25} a={90 + 14 * sn(t, 1.6, 0.25)} w={0.8 + 0.25 * sn(t, 0.3)} />
        </Set>
      )}
      <Iris x={960} y={545} p={q} c="#ffd25c">
        <Set id="wall" v={w}>
          <InWindow><Kid t={t} id="cooklaugh" x={300} y={1010} gh={GH} mood={t > menu ? 'laugh' : 'happy'} was="happy" since={menu} shade={0} dip={0.02 + 0.02 * sn(t, 0.4)} /></InWindow>
          <MB t={t} title={pr(t, pic, pic + 0.3)} titleGlow={0.9 * pr(t, pic, pic + 0.3) * (1 - 0.6 * pr(t, bab, bab + 0.5))} lit={(r, i) => { const n = LIST.findIndex(([x, j]) => x === r && j === i); return bump(t, wd(10, 'pictures') - 0.4 + n * 0.07, wd(10, 'pictures') + 0.1 + n * 0.07); }} />
          {t > pic && t < bab + 0.4 && <g><Sparks t={t} n={5} x={690} y={70} w={110} h={110} c="#fff" r={20} /><Sparks t={t + 0.7} n={5} x={1275} y={70} w={110} h={110} c="#fff" r={20} /></g>}
          <Kid t={t} id="juhihappy" x={452} y={985} gh={GH} mood={t > menu ? 'laugh' : 'happy'} was="happy" since={menu} lx={0.6} />
          <Bablu t={t} {...BW} flip napkin={t > bab - 0.2} lid={t > menu + 0.3 ? 0.35 : 0.1} lx={-0.9} ly={-0.3} head={-6 + 3 * bite} neck={8 - 8 * bite} beak={t > menu - 0.25 ? 8 * bite + 3 : 0} wf={t > bab ? 42 + 6 * sn(t, 0.5) : 150} />
          {t > bab && (() => { const [fx, fy] = tipOf(BW.x, BW.y, BW.s, 42 + 6 * sn(t, 0.5), {flip: true}); return <Fork x={fx + 12} y={fy - 60} s={1.15} a={-6 + 6 * sn(t, 0.5)} />; })()}
          {t > menu - 0.1 && <path d={`M${BW.x - 338} ${BW.y - 462 + 40 * cl((t - menu) / 0.5)}q-10 16 0 21q11 -5 0 -21Z`} fill="#8fd8f5" stroke={INK} strokeWidth={3} />}
        </Set>
      </Iris>
      <Air t={t} />
    </g>
  );
};

/* ---- 11  And he loves the key. "One picture, ten! One picture, ten!" He teaches it to a coconut. ---- */
const S11: React.FC<T> = ({t}) => {
  const a = L(11) - 0.35, love = wd(11, 'loves') - 0.1, t1 = wd(11, 'ten') - 0.1, t2 = wd(11, 'ten', 2) - 0.1, o1 = wd(11, 'One') - 0.05, o2 = wd(11, 'One', 2) - 0.05, he = wd(11, 'He', 1), cls = wd(11, 'teaches') - 0.45, nut = wd(11, 'coconut') - 0.05;
  const v = knock(knock(fly(t, [[a, 1380, 588, 1.94], [love, 1380, 588, 1.94], [o1 - 0.45, 1385, 588, 2], [o1, 1340, 530, 1.13], [cls, 1340, 530, 1.14]]), t, t1, 9), t, t2, 9);
  const w = fly(t, [[cls, 1070, 680, 1.36], [nut, 1060, 690, 1.4], [LE(11) + 0.5, 1050, 700, 1.46]]);
  const beat = Math.max(bump(t, t1, t1 + 0.45), bump(t, t2, t2 + 0.45)), up1 = Math.max(pr(t, t1, t1 + 0.12) * (1 - pr(t, o2 - 0.05, o2 + 0.1)), pr(t, t2, t2 + 0.12)), wig = t > o1 ? sn(t, 0.5) : 0;
  const X = 1645, Y = 992;
  const ring = (a0: number, z: number) => [...Array(10)].map((_, i) => { const g = ((-153 + i * 14) * Math.PI) / 180, p = pr(t, a0 + i * 0.02, a0 + 0.3 + i * 0.02, back) * (1 - pr(t, z - 0.15, z)); return p <= 0.02 ? null : <Cone key={i} x={X + Math.cos(g) * 335 * p} y={Y - 330 + Math.sin(g) * 335 * p + 44} s={0.85 * p} f="mango" a={(g * 180) / Math.PI + 90} />; });
  const wait = t > nut + 0.35;
  return (
    <g>
      <Paint />
      {t < cls ? (
        <Set id="wall" v={v}>
          <InWindow><Kid t={t} id="cooklaugh" x={300} y={1010} gh={GH} mood="happy" shade={0} /></InWindow>
          <MB t={t} title={1} tagGlow={0.6 * bump(t, love - 0.2, o1 + 0.3)} />
          {ring(t1, o2 + 0.1)}{ring(t2, cls + 0.1)}
          {t < o1 - 0.05 ? (
            <g>
              <Bablu t={t} {...BW} flip shut lid={1} head={-4 + 4 * sn(t, 0.7)} wf={58 + 6 * sn(t, 0.7)} blush={0.95} a={-4} />
              {[0, 1, 2].map((i) => { const p = ((t - love) * 0.9 + i / 3) % 1; return t < love ? null : <path key={i} d="M0 10C-30 -14 -14 -36 0 -20C14 -36 30 -14 0 10Z" fill="#f2566b" stroke={INK} strokeWidth={3} transform={`translate(${1360 + i * 46 + 14 * sn(t, 0.9, i / 3)} ${470 - p * 170}) scale(${1.3 * Math.sin(p * Math.PI)})`} />; })}
            </g>
          ) : <Bablu t={t} x={X} y={Y - 46 * beat} s={1.3} flip shade={false} a={wig * 7} lid={0.1} lx={0} beak={beat > 0 ? 12 : 4} wf={mix(150 - 30 * wig, -142, up1)} wb={mix(60 + 30 * wig, -38, up1)} fl={[-26, 46 * beat / 1.3 - (wig > 0.2 ? 40 * wig : 0)]} fr={[30, 46 * beat / 1.3 - (wig < -0.2 ? -40 * wig : 0)]} head={wig * -8} />}
        </Set>
      ) : (
        <Set id="wall" v={w}>
          {/* the lesson: a very serious teacher, a very quiet pupil */}
          <g strokeLinecap="round"><path d="M960 690L920 985M1120 690L1160 985" stroke={INK} strokeWidth={22} /><path d="M960 690L920 985M1120 690L1160 985" stroke="#c08244" strokeWidth={13} /></g>
          <KeyTag x={1040} y={700} n={KEY.morning} s={1.25} a={-1} />
          <Coconut t={t} x={700} y={893} s={1.02} stool ly={-0.3} lx={0.5} />
          <Bablu t={t} x={1505} y={990} s={1.25} flip lid={wait ? 0 : 0.5} lx={-0.8} ly={wait ? 0.5 : 0} wf={wait ? 150 : 16 + 9 * bump(t, cls + 0.3, cls + 0.7) + 9 * bump(t, cls + 0.8, cls + 1.2)} head={wait ? 3 : -4} neck={wait ? 22 : 0} a={wait ? -5 : 0} brow={wait ? 1 : 0} beak={t < nut ? 5 + 5 * sn(t, 0.25) : 0} />
        </Set>
      )}
      <Air t={t} />
    </g>
  );
};

/* ---- 12  Then a small boat comes. The new board has four pictures. "Forty cones!" says Bablu. But look in the corner! ---- */
const S12: React.FC<T> = ({t}) => {
  const a = L(12) - 0.35, comes = wd(12, 'comes'), nb = wd(12, 'The') - 0.2, four = wd(12, 'four') - 0.2, forty = wd(12, 'Forty') - 0.2, gone = wd(12, 'says') - 0.15, but = wd(12, 'But') - 0.25, cor = wd(12, 'corner');
  const cl1 = t >= forty && t < but;
  const v = cl1 ? fly(t, [[forty, 418, 712, 1.9], [gone, 418, 712, 1.94], [but, 418, 712, 1.98]]) : t < forty ? fly(t, [[a, 940, 545, 1.03], [comes, 945, 545, 1.02], [nb, 960, 540, 1.03], [four, 1340, 400, 1.47], [forty, 1345, 400, 1.52]]) : fly(t, [[but, 1150, 520, 1.13], [cor - 0.2, 1390, 590, 1.32], [LE(12) + 0.7, 1420, 600, 1.42]]);
  const bx = kf(t, [[a, -420], [comes + 0.3, 420]], eo), BL = [[0, 0], [0, 1], [0, 2], [1, 0]];
  const z = pr(t, gone, gone + 0.35, ei), X = mix(540, 2500, z);
  const pass = (s: number, dir: number, y: number) => { const p = (t - s) / 0.42; if (p <= 0 || p >= 1) return null; const x = dir > 0 ? mix(300, 2300, p) : mix(2300, 100, p); return <g><g stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.8}><path d={`M${x - dir * 180} ${y - 170}h${-dir * 260}M${x - dir * 170} ${y - 210}h${-dir * 200}`} /></g><Bablu t={t} x={x} y={y} s={0.95} shade={false} flip={dir < 0} a={18} wf={-140 + flap(t)} wb={-50 + flap(t)} fl={[-160, -110]} fr={[-150, -140]} lid={0} beak={8} /></g>; };
  return (
    <g>
      <Paint />
      <Set id="pier" v={v}>
        <SmallBoat t={t} x={bx} y={806} s={0.92} hats={BOAT} hop={(i) => bump(t, comes + i * 0.05, comes + 0.4 + i * 0.05)} tip={t > but ? 1 : 0} />
        <PierFront />
        {pass(but - 0.45, -1, 620)}
        <PB t={t} lit={(r, i) => { const n = BL.findIndex(([q, j]) => q === r && j === i); return pr(t, four + n * 0.12, four + 0.12 + n * 0.12) * (1 - pr(t, but, but + 0.3)); }} tagGlow={0.8 * pr(t, but + 0.1, cor - 0.1) * (0.75 + 0.25 * sn(t, 0.7))} />
        {pass(but + 0.35, 1, 700)}
        <Coconut t={t} x={1590} y={893} s={0.95} stool lx={0} ly={t > but ? -1 : 0} a={-4 * pr(t, but + 0.2, but + 0.6)} />
        <Kid t={t} id={t > but - 0.02 ? 'juhipoint' : 'juhihappy'} x={1262} y={985} gh={GH} mood={t > but ? 'shock' : 'happy2'} was="happy2" since={but} lx={0.6} ly={-0.2} lean={6 * pr(t, but, but + 0.25, back)} />
        {t < but && t > forty - 1.4 && <Bablu t={t} x={X} y={985 - 60 * bump(t, gone - 0.15, gone + 0.2)} s={1.04} a={t > gone ? 24 : 0} lid={0.05} lx={t < wd(12, 'cones') ? 0 : 0.7} beak={t > forty && t < gone ? 9 + 8 * sn(t, 0.26) : 0} wf={t > forty ? -142 + 8 * sn(t, 0.3) : 150} wb={t > forty ? -38 + 8 * sn(t, 0.3) : 150} sq={0.14 * bump(t, gone - 0.3, gone)} brow={1} />}
        <Dust t={t} a={gone + 0.02} x={560} y={990} r={1.5} /><Feathers t={t} a={gone + 0.05} x={590} y={760} n={7} />
        {pass(cor + 0.05, -1, 930)}
      </Set>
      {t > but && <Air t={t} />}
    </g>
  );
};

/* ---- 13  Eight people. Forty cones. Hot sun. Drip. Whoosh! Down the pier goes Bablu, on a wave of ice cream. Splat. ---- */
/** forty cones: ten layers of four */
const Tower: React.FC<{t: number; lean: number; melt: number}> = ({t, lean, melt}) => (
  <g>{TOWER.map((f, i) => { const r = 9 - Math.floor(i / 4), c = i % 4, h = r * 43 * (1 - melt * 0.22), k = (lean * r * r) / 80; return <Cone key={i} x={-81 + c * 54 + k * 46 + (r % 2 ? 9 : -9)} y={-10 - h + sn(t, 0.7, rnd(i)) * melt * 2} s={0.78} sy={1 - melt * 0.14} a={k * 9 + (rnd(i) - 0.5) * 8 * (0.4 + melt)} f={f} />; })}</g>
);
const Wave: React.FC<{t: number; k?: number}> = ({t, k = 1}) => {
  const w = (i: number) => Math.sin(t * 9 + i) * 12;
  return (
    <g transform={`scale(${k} ${k})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
      <path d={`M-1100 0Q-900 ${-52 + w(0)} -760 ${-44 + w(1)}T-440 ${-92 + w(2)}T-160 ${-150 + w(3)}Q60 ${-214 + w(4)} 210 ${-196}C330 -178 352 -96 276 -84C250 -104 222 -92 236 -58C270 -20 340 -8 380 0Z`} fill="url(#sWaveY)" />
      <path d={`M-1100 0Q-900 ${-26 + w(3)} -700 ${-20 + w(0)}T-380 ${-46 + w(1)}T-90 ${-76 + w(2)}Q90 ${-104 + w(3)} 190 -66C210 -30 270 -8 330 0Z`} fill="#fffaf0" strokeWidth={4.5} />
      <path d={`M-560 ${-86 + w(2)}Q-340 ${-128 + w(3)} -140 ${-158 + w(4)}M20 ${-190 + w(4)}Q120 -206 200 -182`} fill="none" stroke="#fffbe0" strokeWidth={9} strokeLinecap="round" />
      {[-820, -610, -420, -250, -60, 90].map((x, i) => <g key={x} transform={`translate(${x} ${-40 - i * 13 + w(i)}) rotate(${i * 67 + 20 * Math.sin(t * 5 + i)})`}><path d="M-19 -30H19L0 24Z" fill="url(#sWafer)" strokeWidth={4} /></g>)}
    </g>
  );
};
const S13: React.FC<T> = ({t}) => {
  const a = L(13) - 0.35, forty = wd(13, 'Forty') - 0.25, hot = wd(13, 'Hot') - 0.15, drip = wd(13, 'Drip') - 0.05, who = wd(13, 'Whoosh') - 0.1, spl = wd(13, 'Splat') - 0.06;
  const bx = 1120, tray: P = [1318, 736], melt = pr(t, hot, who, ei), lean = kf(t, [[forty, 0], [hot, 0.4], [drip, 1.3], [who, 5.4]], eio) + sn(t, 0.9) * 0.3;
  const v = fly(t, [[a, 480, 600, 1.4], [forty - 0.05, 500, 590, 1.42], [forty + 0.45, 1150, 520, 1.16], [hot, 1130, 520, 1.12], [drip, 1130, 560, 1.25], [who, 1160, 560, 1.2]]);
  const race = t >= who, sc0 = (x: number) => 1650 * (x < spl ? x - who : spl - who) - (x < spl ? 0 : 0), roll = sc0(t), sy = 985;
  const V = knock({cx: 960, cy: 560, z: 1.06}, t, spl, 26), X = kf(t, [[who, 380], [who + 0.8, 900], [spl - 0.35, 900], [spl, 1130]], eio);
  const man = (id: any, x0: number, m: any) => { const x = x0 - roll; return x < -400 || x > 2350 ? null : <Kid t={t} id={id} x={x} y={905} gh={GH} mood={m} lx={x > X ? -0.9 : 0.9} lean={cl((X - x) / 60, -7, 7)} />; };
  const d = t - spl;
  return (
    <g>
      <Paint />
      {!race ? (
        <Set id="pier" v={v}>
          <g opacity={pr(t, hot, hot + 0.3)} transform="translate(130 90)"><Rays x={690} y={130} c="#fff2a8" o={0.3} a={t * 9} n={16} r={1500} /><Glow x={690} y={130} r={300} c="#fff3a0" /><circle cx={690} cy={130} r={74 + 5 * sn(t, 0.7)} fill="#ffd23a" stroke="#f0a020" strokeWidth={6} /><g stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round"><path d="M660 122q9 -11 18 0M702 122q9 -11 18 0M662 146q28 26 56 0" /></g></g>
          <SmallBoat t={t} x={420} y={806} s={0.92} hats={BOAT} tip={t > forty ? 1.2 : 0} hop={(i) => bump(t, wd(13, 'Eight') - 0.15 + i * 0.06, wd(13, 'Eight') + 0.25 + i * 0.06)} />
          <PierFront />
          <Bablu t={t} x={bx} y={985} s={1.2} flip wf={156} wb={40} lid={t > drip + 0.1 ? 0 : 0.45} lx={t > drip ? 0.2 : t > hot ? 0.95 : -0.5} ly={t > drip ? 1 : t > hot ? -0.6 : 0} brow={t > drip ? 1 : 0} sweat={t > hot ? ((t - hot) * 1.3) % 1 : 0} head={t > drip ? 10 : -4} fl={[-26, -10 * bump(t, drip + 0.25, drip + 0.5)]} />
          <Tray x={tray[0]} y={tray[1]} w={290} a={lean * 0.8}><Tower t={t} lean={lean} melt={melt} /></Tray>
          {/* the first drop, on his own foot */}
          {t > drip - 0.45 && <path d="M0 -22Q-15 6 0 14Q15 6 0 -22Z" fill="#ffc53c" stroke={INK} strokeWidth={4} transform={`translate(1158 ${mix(764, 975, pr(t, drip - 0.05, drip + 0.22, ei))}) scale(${pr(t, drip - 0.45, drip - 0.05) * (t > drip + 0.22 ? 0 : 1.3)})`} />}
          <Burst t={t} a={drip + 0.22} x={1158} y={976} r={62} n={7} />
        </Set>
      ) : (
        <g>
          <Roll id="pier" x={roll} v={V} d={1} />
          <g transform={`translate(960 540) scale(${V.z}) translate(${-V.cx} ${-V.cy})`}>
            {man('cookshock', 2350, 'shock')}
            {(() => { const x = 3900 - roll; return x < -200 || x > 2200 ? null : <g><Coconut t={t} x={x} y={820} s={0.95} stool lx={x > X ? -1 : 1} a={cl((X - x) / 30, -14, 14)} /></g>; })()}
            {man('juhishock', 5650, 'shock')}
            {d < 0 ? (
              <g transform={`translate(${X} ${sy + 20})`}>
                <Wave t={t} />
                <Bablu t={t} x={60} y={-178 + 9 * sn(t, 0.5)} s={1.12} shade={false} a={-9 + 5 * sn(t, 0.6)} lid={0.5} lx={0} up={-22} fl={[-52, 0]} fr={[58, 0]} wf={6 + 8 * sn(t, 0.45)} wb={-172 + 8 * sn(t, 0.45)} head={6} />
              </g>
            ) : (
              <g transform={`translate(${X} ${sy + 20})`}>
                {/* he pretends it was the plan */}
                <Bablu t={t} x={-120} y={mix(-170, 30, eo(cl(d / 0.14)))} s={1.15} shade={false} a={mix(-9, 62, eo(cl(d / 0.14)))} lid={0.5} lx={0} head={-34} fl={[-170, -130 - 10 * sn(t, 0.3)]} fr={[-120, -160 + 10 * sn(t, 0.3)]} wf={150} wb={-20} />
                <g transform={`scale(${mix(1.5, 1, eo(cl(d / 0.25)))} ${mix(0.35, 1, back(cl(d / 0.35)))})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
                  <path d="M-430 6C-470 -40 -390 -78 -330 -60C-310 -120 -210 -140 -160 -104C-120 -170 10 -186 60 -128C110 -170 220 -150 236 -92C300 -110 380 -70 356 -26C410 -10 420 6 400 8Z" fill="url(#sWaveY)" /><path d="M-300 8C-320 -30 -250 -58 -204 -38C-170 -90 -60 -92 -30 -48C20 -92 120 -78 140 -36C190 -52 250 -24 236 8Z" fill="#ffb3c4" strokeWidth={4.5} /><path d="M-330 -34Q-300 -50 -270 -44M90 -108Q140 -132 190 -104" stroke="#fffbe0" strokeWidth={9} fill="none" strokeLinecap="round" />
                  {[[-250, -92, 200], [170, -118, 150], [300, -52, 100], [-370, -40, 250]].map(([x, y, g], i) => <path key={i} d="M-20 -32H20L0 26Z" fill="url(#sWafer)" strokeWidth={4} transform={`translate(${x} ${y}) rotate(${g})`} />)}
                </g>
                <Drops t={t} a={spl} x={0} y={-90} n={26} v={900} d={1.1} floor={0} />
              </g>
            )}
            {d > 0.2 && (() => { const p = pr(t, spl + 0.2, spl + 0.42, ei), cx = X + 98, cy = mix(240, 626, p) - 26 * bump(t, spl + 0.42, spl + 0.58); return <g stroke={INK} strokeWidth={5}><path d={`M${cx} ${cy - 24}q10 -44 40 -52`} fill="none" stroke="#3f8f4a" strokeWidth={7} /><circle cx={cx} cy={cy} r={27} fill="url(#sCherry)" /><path d={`M${cx - 14} ${cy - 6}q4 -10 13 -11`} stroke="#fff" fill="none" strokeLinecap="round" /></g>; })()}
          </g>
          {d < 0 && <Rush t={t} o={0.8} n={14} />}
        </g>
      )}
    </g>
  );
};

/* ---- 14  This key says one picture stands for two people. Four twos are eight. Same four pictures, new key. ---- */
const NL: [number, number, Flavour][] = [[0, 0, 'mango'], [0, 1, 'mango'], [0, 2, 'mango'], [1, 0, 'coconut']];
const S14: React.FC<T> = ({t}) => {
  const a = L(14) - 0.35, one = wd(14, 'one') - 0.1, two = wd(14, 'two') - 0.1, four = wd(14, 'Four') - 0.35, eight = wd(14, 'eight') - 0.05, same = wd(14, 'Same') - 0.3, sfour = wd(14, 'four', 2) - 0.15, nw = wd(14, 'new') - 0.1, key = wd(14, 'key', 2);
  const [kx, ky] = pier(keyAt(3)), q = pr(t, same, same + 0.42, ei);
  const v = fly(t, [[a, 1400, 520, 1.5], [one, 1585, ky, 2.26], [two + 0.4, 1585, ky, 2.32], [four, 1000, 540, 1.06], [LE(14), 940, 540, 1.04]]);
  const hatX = (i: number): P => [420 + (-294 + i * 84 + 36) * 0.92, 806 - 120 * 0.92];
  const w = fly(t, [[same, 960, 540, 1.02], [LE(14) + 0.6, 960, 540, 1.035]], 0.3), done = (g: number) => four + g * 0.24;
  return (
    <g>
      <Paint />
      {q < 1 && (
        <Set id="pier" v={v}>
          <SmallBoat t={t} x={420} y={806} s={0.92} hats={BOAT} num="8" numK={popIn(t, eight, 0.4)} hop={(i) => bump(t, done(i >> 1) + 0.36, done(i >> 1) + 0.66)} cones={(i) => (t > done(i >> 1) + 0.42 ? 1 : 0)} />
          <PierFront />
          <PB t={t} tagGlow={0.7 * pr(t, a + 0.4, a + 0.7) * (1 - pr(t, four, four + 0.3))} lit={(r, i) => { const n = NL.findIndex(([x, j]) => x === r && j === i); return pr(t, done(n) - 0.08, done(n) + 0.05); }}>
            {t > one && t < four && <g transform={`translate(${keyAt(3)[0]} ${keyAt(3)[1]}) scale(1.2)`} fill="none" stroke="#e4583f" strokeWidth={7} strokeLinecap="round"><path d="M-66 6Q-10 11 66 5" strokeDasharray="150" strokeDashoffset={150 * (1 - pr(t, one, one + 0.5))} /><path d="M-88 61Q-72 65 -56 60" strokeDasharray="50" strokeDashoffset={50 * (1 - pr(t, two, two + 0.45))} /></g>}
          </PB>
          {NL.map(([r, i, f], g) => [0, 1].map((k) => { const s = done(g) + k * 0.05, p = pr(t, s, s + 0.42, eio); if (p <= 0 || p >= 1) return null; const [cx, cy] = pier(cell(r, i, 3)), [x, y] = arc([cx, cy], hatX(g * 2 + k), p, 190); return <Cone key={g + '-' + k} x={x} y={y} s={mix(1.02, 0.66, p)} a={-360 * p + 8} f={f} />; }))}
          {NL.map(([r, i], g) => <Burst key={g} t={t} a={done(g)} x={pier(cell(r, i, 3))[0]} y={pier(cell(r, i, 3))[1] - 50} r={90} />)}
          <Kid t={t} id="juhipoint" x={1262} y={985} gh={GH} mood="happy2" lx={0.7} ly={-0.2} />
          <Coconut t={t} x={1590} y={893} s={0.95} stool ly={-0.8} />
          <Bablu t={t} x={800} y={985} s={0.98} lid={0.1} lx={0.9} ly={-0.4} head={-4 + 3 * sn(t, 1.2)} brow={0.7} onCap={<g stroke={INK} strokeWidth={4.5}><path d="M2 -20q8 -34 30 -40" fill="none" stroke="#3f8f4a" strokeWidth={6} /><circle r={20} cy={-4} fill="url(#sCherry)" /></g>} />
        </Set>
      )}
      <Iris x={1290} y={420} p={q} c="#ff9a83">
        {/* the morning board and this one, side by side */}
        <Set id="wall" v={w} blur={1}>
          <Menu t={t} x={507} y={560} s={0.8} rows={MORNING} n={KEY.morning} title={1} lit={(r, i) => (r === 0 ? pr(t, sfour + i * 0.07, sfour + 0.1 + i * 0.07) : 0)} tagGlow={0.7 * pr(t, nw, nw + 0.2)} />
          <Menu t={t} x={1413} y={497} s={0.8} rows={NOON} slots={3} n={KEY.noon} title={1} lit={(r, i) => { const n = NL.findIndex(([x, j]) => x === r && j === i); return pr(t, sfour + n * 0.07, sfour + 0.1 + n * 0.07); }} tagGlow={0.9 * pr(t, nw, nw + 0.2)} tagS={1.2 * (1 + 0.14 * bump(t, key - 0.1, key + 0.35))} />
          <Coconut t={t} x={1413} y={985} s={1.15} lx={sn(t, 2) > 0 ? 0.9 : -0.9} ly={-0.8} />
        </Set>
      </Iris>
      <Air t={t} />
    </g>
  );
};

/* ---- 15  So Bablu tries again. Key first. Then the pictures. The coconut is very proud of him. ---- */
const SBY = 512;
const SB: React.FC<Partial<BoardP> & T> = (q) => <Menu x={BX} y={SBY} s={BS} rows={NOON} slots={3} title={1} n={KEY.noon} {...q} />;
const sb = (p: P): P => onB(BX, SBY, BS, p);
const toe = (x: number, y: number, s: number, tx: number, ty: number): P => [(x - tx) / s, (ty - y) / s];
const Table: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 420}) => <g stroke={INK} strokeWidth={5} strokeLinejoin="round"><ellipse cx={x} cy={986} rx={w * 0.55} ry={13} fill="#5a4a66" opacity={0.22} stroke="none" /><path d={`M${x - w * 0.36} ${y + 20}L${x - w * 0.4} 986h22L${x - w * 0.29} ${y + 20}ZM${x + w * 0.29} ${y + 20}L${x + w * 0.34} 986h22L${x + w * 0.36} ${y + 20}Z`} fill="#c08244" /><rect x={x - w / 2} y={y} width={w} height={24} rx={9} fill="url(#sWood)" /></g>;
const S15: React.FC<T> = ({t}) => {
  const a = L(15) - 0.35, key = wd(15, 'Key') - 0.25, first = wd(15, 'first') + 0.4, then = wd(15, 'Then') - 0.05, pic = wd(15, 'pictures') - 0.2, nut = wd(15, 'The', 2) - 0.2, proud = wd(15, 'proud') - 0.15;
  const [kx, ky] = sb(keyAt(3)), {x: bx, y: by, s} = BW, near = t > nut, r = pr(t, a + 0.3, key, eio) * (1 - pr(t, then, then + 0.4));
  const tx = mix(kx - 90, kx + 76, pr(t, key, first, eio)), f = toe(bx, by, s, tx, ky + 108), foot: P = [mix(-26, f[0], r), mix(0, f[1], r)];
  const v = fly(t, [[a, 1080, 560, 1.12], [key, 1378, 592, 1.9], [first, 1378, 592, 1.94], [then - 0.05, 1378, 592, 1.94], [pic, 1130, 610, 1.12], [nut, 1130, 610, 1.13]]), v2 = fly(t, [[nut, 860, 700, 1.4], [proud, 850, 700, 1.46], [LE(15) + 0.6, 840, 705, 1.62]]);
  const PIC = (g: number) => pic - 0.05 + g * 0.17, slot = (i: number): P => [1160 - 172 + i * 49, 822];
  return (
    <g>
      <Paint />
      <Set id="sunset" v={near ? v2 : v}>
        <InWindow><Kid t={t} id="cookserve" x={275} y={1010} gh={GH} mood="happy2" lx={0.4} shade={0} /></InWindow>
        <SB t={t} tagGlow={0.6 * r} lit={(q, i) => { const n = NL.findIndex(([x, j]) => x === q && j === i); return bump(t, PIC(n) - 0.05, PIC(n) + 0.5); }} />
        <Table x={1160} y={844} /><Tray x={1160} y={832} w={420} />
        {NL.map(([q, i, fl], g) => [0, 1].map((k) => { const p = pr(t, PIC(g) + k * 0.05, PIC(g) + 0.4 + k * 0.05, eio); if (p <= 0) return null; const [x, y] = arc(sb(cell(q, i, 3)), slot(g * 2 + k), p, 70); return <Cone key={g + '-' + k} x={x} y={y} s={mix(1.02, 0.82, p)} f={fl} />; }))}
        <Tray x={1160} y={832} w={420} />
        <Coconut t={t} x={690} y={893} s={1.02} stool lx={t > nut ? 0.7 : 0.5} ly={-0.5} a={-7 * pr(t, proud, proud + 0.4, back)} shine={pr(t, proud, proud + 0.3)} />
        {/* one happy tear */}
        {t > proud + 0.2 && <path d="M0 -13Q-9 3 0 9Q9 3 0 -13Z" fill="#9fe0f7" stroke={INK} strokeWidth={3} transform={`translate(716 ${852 + 30 * cl((t - proud - 0.2) / 0.7)}) scale(${cl((t - proud - 0.2) / 0.2)})`} />}
        <Kid t={t} id="juhihappy" x={440} y={985} gh={GH} mood={t > pic ? 'happy' : 'happy2'} was="happy2" since={pic} lx={0.7} />
        {near ? <Bablu t={t} x={888} y={992} s={1.1} flip up={-92} fl={[-64, 0]} fr={[70, 0]} lid={0.3} lx={-0.5} ly={0.8} head={-3} blush={1} shut={t > proud + 0.4} wf={mix(150, 38, pr(t, nut + 0.15, nut + 0.55)) + 5 * sn(t, 0.7)} /> : <Bablu t={t} x={bx} y={by} s={s} flip lid={r > 0.5 ? 0.25 : 0.4} lx={-0.8} ly={r > 0.3 ? 0.8 : 0} fl={foot} />}
      </Set>
      <Air t={t} n={16} />
    </g>
  );
};

/* ---- 16  Your turn. The evening ferry has three and a half pictures. One picture stands for twenty people. How many people? ---- */
const EB: React.FC<Partial<BoardP> & T> = (q) => <Menu x={BX} y={SBY} s={BS} rows={EVENING} slots={3} title={1} n={KEY.evening} {...q} />;
const EL: [number, number][] = [[0, 0], [0, 1], [0, 2], [1, 0]];
const S16: React.FC<T> = ({t}) => {
  const a = L(16) - 0.35, turn = wd(16, 'turn') - 0.1, three = wd(16, 'three') - 0.12, half = wd(16, 'half') - 0.12, one = wd(16, 'One') - 0.15, tw = wd(16, 'twenty') - 0.1, how = wd(16, 'How') - 0.25, end = LE(16), nx = L(17) - 0.32;
  const when = (n: number) => (n < 3 ? three + n * 0.16 : half);
  const v = fly(t, [[a, 1380, 592, 1.9], [turn + 0.45, 1380, 592, 1.94], [three - 0.1, 1030, 500, 1.3], [one - 0.1, 1040, 500, 1.34], [one + 0.35, 1312, 574, 2.15], [how, 1312, 574, 2.2], [how + 0.6, 1130, 580, 1.12], [end, 1140, 580, 1.12], [nx + 0.7, 1160, 590, 1.18]]);
  // he thinks as hard as we do: on his toes, one foot, the other foot, both ...
  const th = t - end - 0.1, sit = pr(t, end - 0.35, end), fall = pr(t, nx - 0.5, nx - 0.22, ei), x = 1645, wob = th > 0 ? 4 * sn(t, 0.34) * cl(th) : 0;
  return (
    <g>
      <Paint />
      <Set id="sunset" v={v}>
        <InWindow><Kid t={t} id="cookserve" x={275} y={1010} gh={GH} mood="happy2" lx={0.6} shade={0} /></InWindow>
        <EB t={t} tagGlow={0.6 * bump(t, one, how + 0.4)} lit={(r, i) => { const n = EL.findIndex(([q, j]) => q === r && j === i); return pr(t, when(n), when(n) + 0.12) * (1 - pr(t, one, one + 0.3)); }}>
          {t > one && t < how + 0.3 && <g transform={`translate(${keyAt(3)[0]} ${keyAt(3)[1]}) scale(1.2)`} fill="none" stroke="#e4583f" strokeWidth={7} strokeLinecap="round"><path d="M-66 6Q-10 11 66 5" strokeDasharray="150" strokeDashoffset={150 * (1 - pr(t, one, one + 0.5))} /><path d="M-98 61Q-70 65 -44 60" strokeDasharray="70" strokeDashoffset={70 * (1 - pr(t, tw, tw + 0.45))} /></g>}
        </EB>
        <Kid t={t} id="captainwait" flip x={452} y={985} gh={GH} mood={t > how ? 'sly' : 'happy2'} was="happy2" since={how} lx={t > how ? 0 : 0.7} />
        <Coconut t={t} x={1010} y={893} s={0.95} stool lx={0.4} ly={-0.4} />
        <Bablu t={t} x={x + 6 * fall} y={992} s={1.4} flip a={wob - 96 * fall} up={6 * sit * (1 - fall) - 60 * fall} lid={t < turn + 0.6 ? 0.3 : 0.05} lx={th > 0 ? -0.4 : t < three ? 0 : -0.8} ly={th > 0 ? 0.9 : -0.2} wf={t < three - 0.2 ? kf(t, [[turn - 0.1, 150], [turn + 0.15, 12], [three - 0.4, 12], [three - 0.2, 150]]) : th > 0 ? 74 + 14 * sn(t, 0.42) : 150} wb={fall > 0 ? -60 : 150}
          fl={th > 0 ? [mix(70, 0, fall), mix(-60, -118, fall) - 18 * sn(t, 0.42)] : undefined} fr={th > 0.75 ? [mix(100, 60, fall), mix(-66, -120, fall) + 18 * sn(t, 0.42)] : undefined} head={th > 0 ? -9 - wob : -4} neck={th > 0 ? 14 : 0} beak={fall > 0 ? 12 : t < turn + 0.5 && t > turn ? 5 + 5 * sn(t, 0.25) : 0} brow={th > 0 ? 0.9 : 0} sweat={th > 0 ? (th * 0.9) % 1 : 0} />
        <Dust t={t} a={nx - 0.24} x={1690} y={990} r={1.3} />
        {/* the lamps count the seconds */}
        {[42, 160, 260].map((lx, i) => <Glow key={i} x={lx} y={40} r={90} c="#fff0a0" o={bump(t, end + 0.1 + i * 0.5, end + 0.6 + i * 0.5)} />)}
      </Set>
      <Air t={t} n={16} />
    </g>
  );
};

/* ---- 17  Three twenties are sixty. Half of twenty is ten. Seventy! If you said thirty-five, you used the morning key. ---- */
const S17: React.FC<T> = ({t}) => {
  const a = L(17) - 0.35, three = wd(17, 'Three') - 0.06, sixty = wd(17, 'sixty') - 0.05, half = wd(17, 'Half') - 0.15, cutH = wd(17, 'twenty') - 0.05, ten = wd(17, 'ten') - 0.05, sev = wd(17, 'Seventy') - 0.12, iff = wd(17, 'If') - 0.25, thirty = wd(17, 'thirty-five') - 0.25, used = wd(17, 'used') - 0.1;
  const C = [595, 945, 1295, 1645], born = [three, three + 0.24, three + 0.46, half];
  const q = pr(t, sev - 0.25, sev + 0.1, ei), z = pr(t, iff, iff + 0.4, ei);
  const v = fly(t, [[a, 960, 540, 1.02], [half, 990, 540, 1.04], [sev, 1000, 540, 1.06]], 0.4), w = fly(t, [[sev - 0.3, 960, 600, 1.35], [sev + 0.3, 960, 560, 1.14], [iff + 0.4, 960, 560, 1.18]]), u = fly(t, [[iff, 1000, 560, 1.4], [thirty + 0.4, 1000, 470, 1.62], [LE(17) + 0.5, 1000, 465, 1.7]]);
  const lift = pr(t, thirty, thirty + 0.35, back), B = {x: 900, y: 1010, s: 1.5}, hx = B.x + 62 * 1.5, hy = B.y - 1.5 * 412;
  return (
    <g>
      <Paint />
      {q < 1 && (
        <Set id="sunset" v={v} blur={1}>
          <Plank>{C.map((x, i) => <g key={i}><circle cx={x} cy={184} r={86} fill="#ffe27a" opacity={0.8 * pr(t, born[i], born[i] + 0.1)} /><Cone x={x} y={276} s={1.75} sy={1 + 0.12 * bump(t, born[i] - 0.06, born[i] + 0.2)} f={i < 3 ? 'mango' : 'coconut'} half={i === 3} art="p" /></g>)}</Plank>
          {[0, 1, 2, 3].map((r) => <Shelf key={r} y={604 + r * 124} />)}
          {C.map((x, i) => <Group key={i} t={t} cx={x} f={i < 3 ? 'mango' : 'coconut'} born={born[i]} rows={4} s={0.92} y0={602} dyr={124} quick={0.016} half={i === 3 ? cutH + 0.2 : undefined} />)}
          {t > cutH && t < ten + 0.15 && <path d={`M1475 740H${mix(1475, 1815, pr(t, cutH, cutH + 0.25))}`} stroke="#e4583f" strokeWidth={10} strokeDasharray="20 14" strokeLinecap="round" />}
          <Bablu t={t} x={128} y={1040} s={1.02} lid={0} lx={0.8} ly={-0.4} brow={1} beak={t < sixty ? 8 : 0} head={3 * sn(t, 0.6)} />
          <NumFlag t={t} x={1120} y={582} k={popIn(t, sixty, 0.4)} s={0.98}>60</NumFlag>
          <NumFlag t={t} x={1470} y={582} k={popIn(t, ten, 0.4)} s={0.98} c="#2f8fb8">10</NumFlag>
        </Set>
      )}
      <Iris x={960} y={600} p={q} c="#ffd25c">
        {z < 1 && (
          <Set id="pier" v={w} tint={0.36}>
            <Ferry t={t} x={960} y={806} s={0.96} hats={DUSK} rows={3} span={[-710, 420]} num="70" numK={popIn(t, sev, 0.4)} hop={(i) => bump(t, sev + 0.1 + (i % 11) * 0.03, sev + 0.5 + (i % 11) * 0.03)} aboard={<Kid t={t} id="captainwave" x={610} y={64} gh={600} mood="laugh" lean={3 * sn(t, 0.5)} shade={0} />} />
            <PierFront />
            <Burst t={t} a={sev + 0.05} x={960} y={700} r={330} n={16} />
          </Set>
        )}
        <Iris x={960} y={540} p={z} c="#ffffff">
          <Set id="sunset" v={u} blur={0.7}>
            {/* what he had under his cap all the time */}
            <Bablu t={t} {...B} cap={false} lid={t > used ? 0.55 : 0.05} lx={t > thirty ? kf(t, [[thirty + 0.3, 0], [used, 0], [used + 0.15, 0.9], [used + 0.8, 0.9], [used + 0.95, 0]]) : 0} ly={t > thirty ? -0.9 * bump(t, thirty, used) : 0} wf={lift > 0 ? mix(150, 214, lift) : 150} blush={t > thirty ? 1 : 0.4} brow={0.8} head={0} sweat={t > used ? cl((t - used) / 0.9) : 0} />
            <KeyTag x={hx + 6} y={hy - 62 - 56 * lift} n={KEY.morning} s={lift > 0.02 ? mix(0.5, 1.12, lift) : 0} a={-5} pinned={false} />
            <Cap x={mix(hx, 716, lift)} y={mix(hy, 486, lift) - 110 * Math.sin(cl(lift) * 3.1)} s={1.38} a={mix(-4, -26, lift)} />
          </Set>
        </Iris>
      </Iris>
      <Air t={t} n={16} />
    </g>
  );
};

/* ---- 18  As thanks, Juhi pins up one more picture. Bablu! But this key says one picture stands for ten. ---- */
const WITH = [...MORNING, {f: 'bablu' as const, n: 1}];
const S18: React.FC<T> = ({t}) => {
  const a = L(18) - 0.35, pin = wd(18, 'pins') - 0.05, up = wd(18, 'up'), bab = wd(18, 'Bablu') - 0.28, but = wd(18, 'But') - 0.05, key = wd(18, 'key') - 0.15, one = wd(18, 'one', 2) - 0.15, ten = wd(18, 'ten') - 0.1, us = ten + 0.32;
  const [px, py] = wall(cell(3, 0)), jx = px + 108, b = t >= bab;
  const v = !b ? fly(t, [[a, 1000, 520, 1.1], [pin - 0.7, 1000, 520, 1.12], [pin - 0.1, 1040, 600, 1.34], [bab, 1040, 606, 1.4]]) : t < us ? fly(t, [[bab, 1150, 556, 1.07], [but, 1150, 556, 1.08], [key, 1250, 600, 1.42], [one, 1250, 600, 1.42], [us, 1250, 600, 1.43]]) : fly(t, [[us, 1540, 470, 2.1], [LE(18) + 0.5, 1535, 465, 2.5]], 0.5);
  const down = pr(t, bab + 0.35, bab + 0.6, back) * (1 - pr(t, but + 0.1, but + 0.4));
  return (
    <g>
      <Paint />
      <Set id="wall" v={v} tint={0.16}>
        <InWindow><Kid t={t} id="cooklaugh" x={300} y={1010} gh={GH} mood="happy" shade={0} /></InWindow>
        <MB t={t} rows={WITH} title={1} k={(r) => (r < 3 ? 1 : t >= up ? 1 : 0)} lit={(r) => (r === 3 && t > one ? 1 : 0)} tagGlow={0.8 * pr(t, key, key + 0.3)} />
        {t < up && t > a && <Portrait t={t} x={mix(px + 50, px, pr(t, pin - 0.1, up))} y={mix(py + 6, py, pr(t, pin - 0.1, up))} s={0.8} a={mix(14, 0, pr(t, pin - 0.1, up))} />}
        <Burst t={t} a={up} x={px} y={py - 60} r={120} />
        {!b && <Kid t={t} id="juhipin" flip x={jx} y={985} gh={GH} mood="happy2" lx={-0.8} ly={-0.3} lean={kf(t, [[a, 5], [pin, 5], [up, -2], [up + 0.4, 0]])} />}
        {b && <Kid t={t} id="juhihappy" x={452} y={985} gh={GH} mood="happy" lx={0.8} />}
        {/* he stands just like his picture */}
        <Bablu t={t} {...BW} x={BW.x - 6 * pr(t, bab + 0.18, bab + 0.42) * (1 - pr(t, but + 0.08, but + 0.32))} y={BW.y - 46 * bump(t, bab + 0.16, bab + 0.44) - 46 * bump(t, but + 0.06, but + 0.34)} flip={!(b && t > bab + 0.3 && t < but + 0.2)} tail={t > bab + 0.3 && t < but + 0.2 ? 52 + 6 * sn(t, 0.6) : 0} lid={t > us ? 0 : t > key ? 0.1 : 0.55} lx={t > us ? 0 : t > key ? -0.95 : b && t < but ? 0.3 : -0.8} ly={t > key && t < us ? 0.5 : 0} brow={t > us ? 1 : t > key ? 0.6 : 0} beak={t > us ? 13 : 0} capA={-8 * bump(t, bab + 0.35, bab + 0.8)} wf={b && t < but ? mix(150, -72, bump(t, bab + 0.3, bab + 0.85)) : 150} neck={16 * down + (t > us ? 16 * pr(t, us, us + 0.15) : 0)} head={-9 * down} blush={b ? 0.9 : 0.4} sweat={t > us ? cl((t - us) / 0.6) : 0} />
      </Set>
      <Air t={t} />
    </g>
  );
};

/* ---- 19  Bablu reads the key first. Good bird. One picture of Bablu. So, ten storks. He calls nine cousins. They all want mango. ---- */
const TENX = [...Array(10)].map((_, i) => 470 + i * 119);
const SC = ['#e4583f', '#2f8f6b', '#f2a81d', '#b0569b', '#3a7fc4', '#ef7f3a', '#e4583f', '#2f8f6b', '#f2a81d'];
/** the dotted place where a stork will stand */
const Spot: React.FC<{x: number; y: number; k: number; o?: number}> = ({x, y, k, o = 1}) => k <= 0.01 || o <= 0 ? null : <path transform={`translate(${x} ${y}) scale(${0.68 * k})`} opacity={o} d="M-14 -4V-140C-60 -150 -80 -176 -78 -206C-80 -262 -26 -284 14 -276C22 -300 26 -326 24 -372C0 -440 60 -462 100 -430C122 -420 122 -390 116 -384L240 -344L104 -340C94 -318 78 -300 74 -262C86 -226 76 -170 26 -146V-4" fill="#fffdf4" fillOpacity={0.45} stroke={NAVY} strokeWidth={9} strokeDasharray="22 17" strokeLinecap="round" strokeLinejoin="round" />;
const S19: React.FC<T> = ({t}) => {
  const Z = 0.68, a = L(19) - 0.35, reads = wd(19, 'reads') - 0.2, first = wd(19, 'first') + 0.2, good = wd(19, 'Good') - 0.15, one = wd(19, 'One') - 0.3, ten = wd(19, 'ten') - 0.18, he = wd(19, 'He') - 0.1, nine = wd(19, 'nine') - 0.12, all = wd(19, 'all') - 0.1, mango = wd(19, 'mango') - 0.12;
  const b = t >= one, bx = BW.x, r = pr(t, a + 0.2, reads, eio) * (1 - pr(t, good, good + 0.35)), tx = mix(KX - 86, KX + 86, pr(t, reads, first, eio)), f = toe(bx, 992, BW.s, tx, KY + 106);
  const v = fly(t, [[a, 1250, 600, 1.42], [reads, 1378, 592, 1.9], [good - 0.3, 1378, 592, 1.94], [good + 0.2, 1250, 600, 1.42], [one, 1250, 600, 1.43]]);
  const w = knock(fly(t, [[one, 640, 640, 1.34], [ten, 650, 640, 1.36], [ten + 0.7, 955, 590, 1.08], [he, 955, 590, 1.08], [LE(19) + 0.4, 955, 600, 1.08], [200, 955, 600, 1.1]], 0.4), t, nine + 0.55, 12, 0.9);
  const FY = 900, land = (i: number) => nine + 0.2 + i * 0.125, hopP = pr(t, ten + 0.55, ten + 0.85), paint = pr(t, mango - 0.1, mango + 0.5, lin);
  const TXT = 'Key first. Then the pictures.', TS = 88, TW = widthOf(TXT, TS), ring = t > he && t < nine + 0.5 ? 16 * sn(t, 0.22) * cl((nine + 0.5 - t) * 3) : 0;
  const sal = pr(t, mango + 0.95, mango + 1.1) * (1 - pr(t, mango + 2.1, mango + 2.4)), want = pr(t, all, all + 0.15) * (1 - pr(t, mango + 0.75, mango + 0.9));
  return (
    <g>
      <Paint />
      {!b ? (
        <Set id="wall" v={v} tint={0.2}>
          <MB t={t} rows={WITH} title={1} tagGlow={0.7 * r} />
          <Coconut t={t} x={1180} y={893} s={0.95} stool lx={0.8} ly={-0.4} shine={pr(t, good, good + 0.2)} />
          <Bablu t={t} {...BW} flip lid={r > 0.4 ? 0.2 : 0.5} shut={t > good + 0.35} lx={-0.8} ly={r > 0.4 ? 0.8 : 0} head={r > 0.4 ? 0 : -6 * pr(t, good, good + 0.3)} fl={[mix(-26, f[0], r), mix(0, f[1], r)]} blush={t > good ? 1 : 0.4} neck={12 * pr(t, good, good + 0.3)} />
          {t > good + 0.1 && <Sparks t={t} n={8} x={1300} y={330} w={420} h={300} c="#fff" r={22} />}
        </Set>
      ) : (
        <Set id="pier" v={w} tint={0.26}>
          {/* the words, painted on the boards */}
          <g><clipPath id="brush"><rect x={960 - TW / 2 - 30} y={930} width={(TW + 60) * paint} height={130} /></clipPath><g clipPath="url(#brush)" data-end="1"><g stroke="#fffdf4" strokeWidth={9} strokeLinejoin="round"><Txt x={960} y={1014} s={TS} c="#fffdf4">{TXT}</Txt></g><Txt x={960} y={1014} s={TS} c="#17325c">{TXT}</Txt></g></g>
          {TENX.map((x, i) => <Spot key={i} x={x - 24} y={FY} k={popIn(t, ten + i * 0.045, 0.25)} o={i === 0 ? 1 - hopP : t > land(i - 1) + 0.3 ? 0 : 1} />)}
          <Kid t={t} id="cookshock" x={212} y={905} gh={560} mood={t > mango + 1 ? 'laugh' : t > all ? 'shock' : 'happy2'} was={t > mango + 1 ? 'shock' : 'happy2'} since={t > mango + 1 ? mango + 1 : all} lx={0.9} ly={-0.1} />
          <Kid t={t} id="juhihappy" x={1766} y={905} gh={560} mood={t > nine + 0.4 ? 'laugh' : 'happy2'} was="happy2" since={nine + 0.4} lx={-0.8} />
          {/* the pier bell */}
          <g stroke={INK} strokeWidth={5} strokeLinejoin="round" opacity={1}><path d="M392 905V545H460" fill="none" stroke={INK} strokeWidth={20} /><path d="M392 905V545H460" fill="none" stroke="#c08244" strokeWidth={11} /><g transform={`translate(446 553) rotate(${ring})`}><circle cy={66} r={9} fill="#8a5628" /><path d="M-10 0H10C24 12 24 40 36 56H-36C-24 40 -24 12 -10 0Z" fill="#ffcf4a" /></g></g>
          {TENX.map((x, i) => {
            if (i === 0) {
              const X = x - 24, y = FY - 70 * Math.sin(hopP * Math.PI) - 10 * bump(t, all, all + 0.3);
              return <Bablu key={0} t={t} x={mix(X + 0, X, hopP)} y={y} s={Z} lid={t < ten ? 0.45 : t > nine + 0.3 && t < all ? 0 : 0.3} lx={t > all ? 0 : 0.8} ly={t < ten ? -0.2 : 0} wf={t > he && t < nine + 0.3 ? -100 + ring : mix(150, -58, sal)} beak={13 * want} flip={t > he && t < nine + 0.2} brow={t > nine ? 0.7 : 0} />;
            }
            const s = land(i - 1), p = pr(t, s - 0.18, s + 0.14, ei), d = t - s - 0.14, k = i % 3;
            if (p <= 0) return null;
            // each landing is worse than the last: nose first, bottom first, upside down
            const spin = (k === 0 ? 178 : k === 1 ? -95 : 80) * (1 - pr(t, s + 0.26 + i * 0.02, s + 0.5 + i * 0.02, back));
            const topple = i === 7 ? 88 * pr(t, mango + 2.6, mango + 3, ei) * (1 - pr(t, mango + 3.7, mango + 4, back)) : 0;
            return <g key={i}><Bablu t={t} seed={i * 0.37} x={mix(x + (k - 1) * 340, x, p) - 24} y={mix(-160, FY, p) - 10 * bump(t, all, all + 0.3)} s={Z} shade={p >= 1} a={spin + topple} sq={0.22 * bump(t, s + 0.1, s + 0.34)} scarf={SC[i - 1]} lid={topple > 5 ? 1 : (i % 4) * 0.13} lx={topple > 5 ? 0 : t > all ? 0 : -0.7} wf={d < 0.1 ? -100 + flap(t, 0.2) : mix(150, -58, sal)} wb={d < 0.1 ? -60 + flap(t, 0.2) : 150} beak={13 * want + (d < 0.1 ? 10 : 0)} capA={(rnd(i) - 0.5) * 26} /><Dust t={t} a={s + 0.12} x={x - 24} y={FY} r={0.8} /><Feathers t={t} a={s + 0.14} x={x} y={FY - 120} n={3} d={1.2} /></g>;
          })}
          {/* ten wishes, all the same */}
          {TENX.map((x, i) => { const k = popIn(t, mango - 0.05 + i * 0.03, 0.3); return k <= 0 ? null : <g key={i} transform={`translate(${x + 8} ${FY - 398 - (i % 2) * 36 + 4 * sn(t, 2.2, i * 0.2)}) scale(${k})`}><circle r={41} fill="#fff" stroke={INK} strokeWidth={4.5} /><circle cx={-8} cy={52} r={7} fill="#fff" stroke={INK} strokeWidth={3.5} /><Cone x={0} y={28} s={0.58} f="mango" /></g>; })}
          <Coconut t={t} x={1640} y={905} s={0.62} cap={popIn(t, mango + 0.7, 0.4)} lx={t > mango + 0.7 ? 0 : -0.6} />
        </Set>
      )}
      <Air t={t} n={16} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0}, {C: S1, k: 'cut'}, {C: S2, from: ['#ffffff', 420, 600]}, {C: S3, from: ['#ffc53c', 960, 540]}, {C: S4, from: ['#8fd4ee', 1200, 520]},
  {C: S5, k: 'cut'}, {C: S6, k: 'cut'}, {C: S7, from: ['#ffffff', 900, 560]}, {C: S8, from: ['#7fd6e8', 960, 700]}, {C: S9, from: ['#ffd23a', 1000, 420]},
  {C: S10, from: ['#ffffff', 1100, 760]}, {C: S11, k: 'cut'}, {C: S12, from: ['#7fd6e8', 760, 700]}, {C: S13, k: 'cut'}, {C: S14, from: ['#ff9a83', 1100, 760]},
  {C: S15, from: ['#ffd9b0', 1413, 700]}, {C: S16, from: ['#ffc9a3', 780, 700]}, {C: S17, from: ['#a9e2fb', 1400, 760]}, {C: S18, from: ['#ffffff', 960, 400]}, {C: S19, k: 'cut'},
];
