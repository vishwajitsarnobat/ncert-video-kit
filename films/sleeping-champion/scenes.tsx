// "How Did a Sleeping Cat Win the Quiz?"  One scene per line of script.txt. Heights and numbers come only from scores.ts.
import React from 'react';
import {Confetti, GOLD, Glow, L, LE, Pic, Rays, Sparks, back, cl, ei, eio, eo, fly, kf, mix, pr, rnd, sn, wd, type P, type Scene} from '@kit';
import {Pop, Ribbon, Txt, fontFamily} from './text';
import {END, STEP, score, shown, trial, type Who} from './scores';
import {
  Band, CORAL, Cable, Card, Cat, CatCup, Climb, Cup, Fish, GREEN, HALF, Kid, LINE, N, NAVY, Octopus, Paint, Platform, Post, Sea, Snore, Splash, Surface, Tick, Turtle, Words, World, XS, bump, nWide, on, popIn, type Act, type V,
} from './cast';

type T = {t: number};
const CX = XS.cat, TX = XS.tara, KX = XS.kabir;
/** size of a sign so that it stays readable when the camera is far away */
const far = (v: V) => cl(0.98 / v.z, 1, 1.55);
const cut = (t: number, at: number, a: V, b: V): V => (t < at ? a : b);
const Sun: React.FC<{x: number; y: number; r?: number; o?: number}> = ({x, y, r = 260, o = 0.9}) => (
  <g opacity={o}><path d={`M${x - 60} -1200L${x - r * 0.62} ${y}H${x + r * 0.62}L${x + 60} -1200Z`} fill="url(#cSun)" opacity={0.36} /><ellipse cx={x} cy={y} rx={r * 0.62} ry={13} fill="#fff6c2" opacity={0.85} /></g>
);
/** the whole contest at one moment: water, post, three platforms, surface */
const Stage: React.FC<{
  t: number; v: V; s?: Record<Who, number>; tara?: Act | null; kabir?: Act | null; cat?: any; plaque?: number; buzz?: number; hitT?: number; hitK?: number; lit?: (n: number) => number; sign?: number; grid?: number;
  warm?: number; glow?: number; hot?: Partial<Record<Who, number>>; back?: any; front?: any; over?: any; low?: number; top?: number; big?: boolean;
}> = ({t, v, s = {tara: score('tara', t), kabir: score('kabir', t), cat: 0}, tara = null, kabir = null, cat, plaque = 1, buzz = 1, hitT = 0, hitK = 0, lit, sign, grid = 0.5, warm = 0, glow = 0, hot = {}, back: behind, front, over, low, top, big}) => {
  const p = plaque * (big === false ? 1 : far(v));
  return (
    <g>
      <Paint />
      <Sea t={t} v={v} warm={warm} />
      <World v={v}>
        {behind}
        <Surface t={t} glow={glow} />
        <Post t={t} lit={lit} sign={sign} grid={grid} low={low} top={top} />
        <Sun x={CX} y={0} />
        <Platform t={t} who="tara" s={s.tara} act={tara} plaque={p} buzz={buzz} hit={hitT} hot={hot.tara} />
        <Platform t={t} who="kabir" s={s.kabir} act={kabir} plaque={p} buzz={buzz} hit={hitK} hot={hot.kabir} />
        <Platform t={t} who="cat" s={s.cat} plaque={p} hot={hot.cat}>{cat || <><Cat t={t} x={0} y={0} s={0.98} /><Snore t={t} x={-55} y={-85} s={0.9} /></>}</Platform>
        {front}
      </World>
      {over}
    </g>
  );
};
const NOW = {tara: 0, kabir: 0, cat: 0};
const WIDE: V = {cx: 60, cy: 505, z: 0.615};
const breathe = (t: number, v: V): V => ({cx: v.cx + sn(t, 7.3) * 6 / v.z, cy: v.cy + sn(t, 5.9) * 4 / v.z, z: v.z});

/* 0 ---- the winner is asleep */
const S0: React.FC<T> = ({t}) => {
  const did = wd(0, 'It') - 0.15, judge = wd(0, 'And') + 0.3, how = wd(0, 'How') - 0.28;
  const cup = <><Cat t={t} x={-26} y={0} s={0.98} /><Cup t={t} x={98} y={0} s={0.92} /><Snore t={t} x={-85} y={-85} s={0.8} /></>;
  // confetti that lands on its nose
  const nose = <g transform={`translate(${CX - 82} ${-44 - 190 * (1 - eo(cl((t - 0.2) / 1.5)))}) rotate(${20 + 200 * (1 - cl((t - 0.2) / 1.5))})`}><rect x={-7} y={-5} width={14} height={9} fill="#df3c7c" stroke={LINE} strokeWidth={1.5} /></g>;
  if (t >= judge && t < how) {
    const q = popIn(t, judge + 0.35, 0.5);
    return (
      <g>
        <Paint />
        <Pic id="pavilion" x={-96 - (t - judge) * 14} y={-54} w={2150} />
        <ellipse cx={690} cy={1010} rx={210} ry={20} fill={NAVY} opacity={0.14} />
        <Kid t={t} id="judge" x={640} y={1012} gh={650} mood={t > wd(0, 'completely') ? 'happy2' : 'calm'} was="calm" since={wd(0, 'completely')} lx={t > wd(0, 'fair') ? 0 : 0.7} lean={2 * sn(t, 4)} />
        <Card x={1330} y={520} w={600} h={620} k={q} r={sn(t, 5) * 0.8} edge="#c98a1c">
          <clipPath id="port"><rect x={-262} y={-272} width={524} height={400} rx={22} /></clipPath>
          <g clipPath="url(#port)"><rect x={-270} y={-280} width={540} height={420} fill="#bfeaf8" /><Rays x={0} y={-20} c="#ffffff" o={0.7} a={t * 6} n={12} r={600} /><Cat t={t} x={20} y={106} s={2.05} /></g>
          <Txt x={0} y={238} s={92} c={CORAL}>WINNER</Txt>
        </Card>
        {q > 0 && <Sparks t={t} n={10} x={1030} y={200} w={600} h={640} r={22} c="#fff3b0" />}
      </g>
    );
  }
  const v = t < did ? {cx: CX - 14 + sn(t, 6) * 3, cy: -80, z: mix(4.3, 3.9, cl(t / did))}
    : t < judge ? breathe(t, {cx: kf(t, [[did, CX], [did + 1.6, 40]]), cy: kf(t, [[did, -80], [did + 1.6, -165]]), z: kf(t, [[did, 3.7], [did + 1.6, 0.98]])})
    : {cx: CX - 66, cy: -88, z: mix(4.6, 5.1, eo(cl((t - how) / 1.2)))};
  return (
    <Stage t={t} v={v} s={END} cat={cup} buzz={0} big={false}
      tara={{id: 'taracheer', mood: 'happy'}} kabir={{id: 'kabirup', mood: 'calm', lx: -0.6, ly: -0.8}}
      back={<Confetti t={t} a={-0.5} x={CX} y={-330} n={70} v={520} g={260} life={7} />} front={nose}
      over={t >= how && <Pop t={t} a={how + 0.2} x={1300} y={190} s={190} c={GOLD}>HOW?</Pop>} />
  );
};

/* 1 ---- ten minutes earlier: everybody level with the water */
const S1: React.FC<T> = ({t}) => {
  const a = L(1) - 0.32, every = wd(1, 'Every'), level = wd(1, 'level'), zero = wd(1, 'zero');
  const v = breathe(t, {cx: kf(t, [[a, 60], [every, 60], [level, 65]]), cy: kf(t, [[a, -260], [every, -230], [level, -25]]), z: kf(t, [[a, 0.86], [every, 0.92], [level, 1.32]])});
  const up = pr(t, a + 0.3, a + 2.6, ei), back10 = 1 - pr(t, wd(1, 'Quiz') + 0.2, wd(1, 'Quiz') + 0.5);
  const run = cl((t - level) / 0.9);
  return (
    <Stage t={t} v={v} s={NOW} glow={cl((t - level) / 0.3) * (0.7 + 0.3 * sn(t, 1))} grid={0.5 * pr(t, level, level + 0.5)}
      hot={{tara: bump(t, zero - 0.15, zero + 1.4), cat: bump(t, zero, zero + 1.5), kabir: bump(t, zero + 0.1, zero + 1.5)}} lit={(n) => (n === 0 ? pr(t, zero - 0.1, zero + 0.2) : 0)}
      front={<>
        {/* the confetti goes back where it came from, and so does the cup */}
        {t < a + 2.4 && [...Array(60)].map((_, i) => { const y = -30 - rnd(i) * 420 - 900 * up * (0.7 + rnd(i * 3) * 0.6); return <rect key={i} x={-8} y={-6} width={16} height={11} fill={['#df3c7c', '#ffd23a', '#3f86d8', '#37a36b', '#ffffff'][i % 5]} transform={`translate(${CX + (rnd(i * 7) - 0.5) * 900 * (1 - up * 0.5)} ${y}) rotate(${i * 40 - t * 260})`} />; })}
        {up < 1 && <><Cable x={CX + 0} y={-130 - 900 * up} /><Cup t={t} x={CX} y={-130 - 900 * up} s={0.92} /></>}
        {run > 0 && run < 1 && <Glow x={mix(-900, 1000, run)} y={0} r={130} c="#fff2a8" />}
      </>}
      over={back10 > 0 && t > a + 0.35 && <g transform={`translate(420 190) scale(${popIn(t, a + 0.4) * back10})`}>
        <Card x={90} y={0} w={620} h={150}><Txt x={62} y={20} s={56} c={NAVY}>10 min earlier</Txt></Card>
        <g transform="translate(-190 0)"><circle r={74} fill="#fffdf6" stroke={CORAL} strokeWidth={10} />{[0, 90, 180, 270].map((d) => <path key={d} d="M0 -60V-50" stroke={NAVY} strokeWidth={7} transform={`rotate(${d})`} />)}<path d="M0 0V-46" stroke={NAVY} strokeWidth={9} strokeLinecap="round" transform={`rotate(${-(t - a) * 520})`} /><path d="M0 0V-30" stroke={CORAL} strokeWidth={9} strokeLinecap="round" transform={`rotate(${-(t - a) * 44})`} /></g>
      </g>} />
  );
};

/* 2 ---- the rules, on an empty platform */
const S2: React.FC<T> = ({t}) => {
  const right = wd(2, 'right'), wrong = wd(2, 'wrong'), relax = wd(2, 'Relax'), gr = wd(2, 'greatest') - 0.55, cup = wd(2, 'gold'), s = trial(t);
  const v = t < gr ? breathe(t, {cx: kf(t, [[relax - 0.3, -330], [relax + 0.7, TX]]), cy: kf(t, [[right, -60], [wd(2, 'two') + 0.6, -150], [wrong + 0.6, -120], [relax - 0.3, 10], [relax + 0.7, 60]]), z: kf(t, [[right, 1.35], [relax - 0.3, 1.35], [relax + 0.7, 2.3]])})
    : breathe(t, {cx: TX + 60, cy: kf(t, [[gr, -330], [cup - 0.2, -870]], eo), z: kf(t, [[gr, 1.1], [cup + 0.6, 2.2]])});
  const rule = (a: number, b: number, n: number, y: number) => t > a && t < b && (
    <Card x={310} y={y} w={480} h={190} k={popIn(t, a) * (1 - pr(t, b - 0.2, b, ei))} edge={n > 0 ? GREEN : CORAL}><Tick x={-135} y={0} s={60} ok={n > 0} /><N n={n} x={82} s={140} c={n > 0 ? '#14784a' : '#c22f20'} /></Card>
  );
  return (
    <Stage t={t} v={v} s={{tara: s, kabir: 0, cat: 0}} big={false}
      hot={{tara: bump(t, wd(2, 'two') + 0.2, wrong - 0.1) + bump(t, wd(2, 'three') + 0.2, relax)}}
      front={<><Splash t={t} a={wd(2, 'three') + 0.1} x={TX} /><Cable x={TX} y={-870 + 130} /><Cup t={t} x={TX} y={-740} s={0.92} a={sn(t, 4) * 2} />{t > gr && <Sparks t={t} n={12} x={TX - 130} y={-900} w={260} h={190} r={12} c="#fffbe0" />}
        {t > relax && t < gr && <Fish t={t} x={mix(-820, -640, pr(t, relax, relax + 1.2, eo))} y={60} s={0.7} kind={1} />}</>}
      over={<>{rule(right + 0.1, relax, 2, 250)}{rule(wrong + 0.1, relax, -3, 500)}</>} />
  );
};

/* 3 ---- the three players */
const S3: React.FC<T> = ({t}) => {
  const kab = wd(3, 'Here', 2) - 0.18, third = wd(3, 'The') - 0.12, bor = wd(3, 'borrowed'), not = wd(3, 'not');
  const v = t < kab ? {cx: TX + 40 + (t - L(3)) * 6, cy: -88, z: 2.75} : t < third ? {cx: KX - 66 - (t - kab) * 6, cy: -88, z: 2.75} : {cx: CX - 8, cy: mix(-70, -50, cl((t - third) / 4)), z: mix(2.7, 3.5, eio(cl((t - third) / 3.4)))};
  // it stands up as far as it ever will, turns round once, and drops
  const p = cl((t - bor + 0.15) / 0.9), face = p <= 0 || p >= 1 ? 1 : Math.cos(p * Math.PI * 2);
  const f = Math.abs(face) < 0.62 ? 0.62 * (face < 0 ? -1 : 1) : face;
  return (
    <Stage t={t} v={v} s={NOW} big={false}
      tara={{id: 'tara', mood: t > wd(3, 'thinks') ? 'happy2' : 'calm', was: 'calm', since: wd(3, 'thinks'), lx: t < wd(3, 'before') ? 0.5 : 0, ly: t > wd(3, 'thinks') && t < wd(3, 'before') ? -0.9 : 0}}
      kabir={{id: 'kabirbuzz', mood: t > not ? 'happy' : 'sly', was: 'sly', since: not, lx: -0.7, lean: -2 * bump(t, not - 0.1, not + 0.3)}} hitK={pr(t, not - 0.1, not)}
      cat={<><Cat t={t} x={0} y={-22 * bump(t, bor - 0.15, bor + 0.75)} s={0.98} face={f} roll={bump(t, bor + 0.72, bor + 1.1) * 1.3} />{(p <= 0 || p >= 1) && <Snore t={t} x={-55} y={-85} s={0.8} />}</>}
      over={<>
        {t < kab && <Words x={1480} y={300} s={86} k={popIn(t, wd(3, 'Tara'))} c={CORAL} fg="#ffffff">TARA</Words>}
        {t >= kab && t < third && <><Words x={1530} y={250} s={86} k={popIn(t, wd(3, 'Kabir'))} c="#2563b8" fg="#ffffff">KABIR</Words></>}
        {t >= third && <Words x={1080} y={130} s={66} k={popIn(t, wd(3, 'third'))}>{t < wd(3, 'cat') ? 'PLAYER 3: LATE' : 'PLAYER 3: CAT'}</Words>}
      </>} />
  );
};

/* 4 ---- up two, down three */
const S4: React.FC<T> = ({t}) => {
  const first = wd(4, 'right'), up = wd(4, 'two'), wrong = wd(4, 'wrong'), fish = wd(4, 'A') - 0.25, s = score('tara', t);
  const v = t < fish ? breathe(t, {cx: -215, cy: kf(t, [[up - 0.3, -100], [up + 0.5, -270], [wrong + 0.4, -270], [wd(4, 'minus') + 0.4, -20]]), z: 1.5})
    : {cx: TX - 70, cy: 62, z: mix(2.2, 2.35, cl((t - fish) / 2))};
  const id: Act = t < first ? {id: 'tarabuzz', mood: 'calm', lx: 0.6} : t < wrong ? {id: 'taracheer', mood: 'happy'} : t < fish ? {id: 'tara', mood: t < wd(4, 'plus') ? 'shock' : 'calm', was: 'shock', since: wd(4, 'plus'), ly: 0.7} : {id: 'taradown', mood: 'happy2', was: 'shock', since: fish + 0.8, lx: -0.2, ly: 0.8};
  return (
    <Stage t={t} v={v} big={false} tara={{...id, dip: 0.05 * bump(t, up + 0.3, up + 0.55)}} hitT={pr(t, first - 0.35, first - 0.25)} lit={(n) => (n === shown(s) ? 1 : 0)} hot={{tara: bump(t, up + 0.3, up + 1.2)}}
      front={<><Splash t={t} a={wd(4, 'minus') + 0.05} x={TX} />{t > fish && <Fish t={t} x={mix(-930, -655, pr(t, fish, fish + 0.9, eo))} y={104} s={0.9} ly={0.2} />}</>}
      over={<>{t > first && t < up + 1.1 && <g transform={`translate(185 250) scale(${popIn(t, first)})`}><Tick x={0} y={0} s={100} ok /></g>}{t > wrong && t < fish && <g transform={`translate(185 250) scale(${popIn(t, wrong)})`}><Tick x={0} y={0} s={100} /></g>}</>} />
  );
};

/* 5 ---- positive, negative, neither */
const S5: React.FC<T> = ({t}) => {
  const pos = wd(5, 'positive'), a = wd(5, 'Above'), b = wd(5, 'Below'), neg = wd(5, 'negative'), minus = wd(5, 'wear'), z0 = wd(5, 'Zero', 1 + 0), nz = wd(5, 'neither'), cat = wd(5, 'where') - 0.2;
  const zero = LE(5) - (LE(5) - nz) - 0.5;
  const v = breathe(t, {cx: kf(t, [[cat, 40], [cat + 0.9, CX - 30]]), cy: kf(t, [[cat, 0], [cat + 0.9, -52]]), z: kf(t, [[cat, 1.02], [cat + 0.9, 3.3]])});
  const lit = (n: number) => (n > 0 ? pr(t, a + n * 0.28, a + n * 0.28 + 0.2) * (1 - pr(t, b, b + 0.3)) : n < 0 ? pr(t, b - n * 0.22, b - n * 0.22 + 0.2) * (1 - pr(t, zero - 0.2, zero)) : pr(t, zero, zero + 0.25));
  const eye = pr(t, wd(5, 'cat') - 0.05, wd(5, 'cat') + 0.18) * (1 - pr(t, wd(5, 'is', 3) + 0.35, wd(5, 'is', 3) + 0.6));
  void z0;
  return (
    <Stage t={t} v={v} big={false} tara={{id: 'tara', mood: 'calm', lx: 0.6}} kabir={{id: 'kabirbuzz', mood: 'sly', lx: -0.7}} lit={lit} sign={1 + 0.75 * bump(t, minus, minus + 0.9)} glow={pr(t, zero, zero + 0.3) * 0.8}
      cat={<><Cat t={t} x={0} y={0} s={0.98} eye={eye} />{eye < 0.1 && <Snore t={t} x={-55} y={-85} s={0.8} />}</>}
      over={t < cat + 0.5 && <><Words x={1560} y={150} s={74} k={popIn(t, pos - 0.05) * (1 - pr(t, cat, cat + 0.3))} c={GREEN} fg="#ffffff">POSITIVE</Words><Words x={1560} y={900} s={74} k={popIn(t, neg - 0.05) * (1 - pr(t, cat, cat + 0.3))} c={CORAL} fg="#ffffff">NEGATIVE</Words></>} />
  );
};

/* 6 ---- Kabir goes down, and down, and down */
const S6: React.FC<T> = ({t}) => {
  const hit = wd(6, 'hits') + 0.12, w1 = wd(6, 'Wrong'), a1 = wd(6, 'Again'), a2 = wd(6, 'again', 1) , even = wd(6, 'Even'), s = score('kabir', t);
  const again2 = wd(6, 'And') + 0.25, stop = wd(6, 'stopped');
  void a2;
  const y = -s * STEP, lag = -score('kabir', t - 0.28) * STEP;
  const v: V = {cx: kf(t, [[hit, 420], [w1, 320]]) + sn(t, 7) * 4, cy: lag - 70 + 55 * pr(t, w1, w1 + 0.6) - 60 * pr(t, even, even + 1), z: kf(t, [[hit + 0.6, 1.95], [w1, 1.42], [even, 1.42], [even + 1, 1.3]])};
  const hitK = Math.max(bump(t, hit - 0.1, hit + 0.35), bump(t, a1 - 0.05, a1 + 0.4), bump(t, again2 - 0.05, again2 + 0.4));
  const mood = t < w1 ? 'happy' : t < a1 ? 'shock' : t < a1 + 0.6 ? 'sly' : t < again2 ? 'shock' : t < again2 + 0.7 ? 'sly' : t < stop ? 'shock' : 'happy2';
  const crosses = [w1, a1 + 0.42, again2 + 0.45].filter((q) => t > q).length;
  return (
    <Stage t={t} v={v} big={false} buzz={1} hitK={hitK} tara={{id: 'tara', mood: 'calm', lx: 0.5}} kabir={{id: 'kabirbuzz', mood: mood as any, lx: -0.7, ly: t > even ? -0.4 : 0, lean: -3 * hitK}} lit={(n) => (n === shown(s) ? 1 : 0)}
      front={<><Splash t={t} a={wd(6, 'three') - 0.15} x={KX} />
        {[0, 1, 2, 3, 4].map((i) => { // fewer follow each time; the last one looks, and goes home
          const quit = i < 2 ? -3 : i < 4 ? -6 : -7, depth = Math.max(-score('kabir', t - 0.5 - i * 0.05), 1.4), d = Math.min(depth, -quit), go = i < 2 ? a1 + 1 : i < 4 ? again2 + 1 : stop, home = pr(t, go, go + 1.2, ei);
          return t > w1 && <Fish key={i} t={t} x={KX + [-215, 285, -285, 300, 275][i] + home * 420 * (i % 2 || i > 3 ? 1 : -1)} y={d * STEP + [-60, -40, 20, -130, 45][i] - home * 160} s={0.72 * pr(t, w1 + 1.3, w1 + 1.6)} kind={i} face={(i % 2 || i > 3 ? -1 : 1) * (home > 0.02 ? -1 : 1)} ly={0.5} />;
        })}</>}
      over={<>
        <Card x={700} y={105} w={620} h={130} k={popIn(t, L(6) - 0.1) * (1 - pr(t, w1 + 0.3, w1 + 0.5))}><Txt x={0} y={20} s={56} c={NAVY}>{t < hit ? 'What is th' : 'What is th—'}</Txt></Card>
        {[0, 1, 2].map((i) => i < crosses && <g key={i} transform={`translate(${1500 + i * 130} 130) scale(${popIn(t, [w1, a1 + 0.42, again2 + 0.45][i])})`}><Tick x={0} y={0} s={54} /></g>)}
      </>} />
  );
};

/* 7 ---- Tara: one right, one wrong, time */
const S7: React.FC<T> = ({t}) => {
  const right = wd(7, 'right'), plus = wd(7, 'plus'), wrong = wd(7, 'wrong'), time = wd(7, 'Time'), s = score('tara', t);
  const v = breathe(t, {cx: kf(t, [[time - 0.3, -215], [time + 0.5, -150]]), cy: kf(t, [[right, 0], [plus + 0.3, -150], [wrong + 0.5, -130], [wd(7, 'minus') + 0.4, 80]]), z: kf(t, [[time - 0.3, 1.45], [time + 0.5, 1.3]])});
  const act: Act = t < right ? {id: 'tarabuzz', mood: 'calm', lx: 0.6} : t < wrong ? {id: 'taracheer', mood: 'happy'} : t < time ? {id: 'taradown', mood: t < wd(7, 'to', 2) ? 'shock' : 'calm', was: 'shock', since: wd(7, 'to', 2), lx: 0.2, ly: 0.7} : {id: 'tara', mood: 'happy2', was: 'calm', since: time + 0.2};
  return (
    <Stage t={t} v={v} big={false} tara={act} hitT={pr(t, right - 0.3, right - 0.2)} buzz={1 - pr(t, time + 0.1, time + 0.6)} lit={(n) => (n === shown(s) ? 1 : 0)} hot={{tara: bump(t, wd(7, 'minus') + 0.2, LE(7) + 0.5)}}
      front={<Splash t={t} a={wd(7, 'to', 2)} x={TX} />}
      over={<>{t > right && t < wrong - 0.2 && <g transform={`translate(185 250) scale(${popIn(t, right)})`}><Tick x={0} y={0} s={100} ok /></g>}{t > wrong && t < time - 0.1 && <g transform={`translate(185 250) scale(${popIn(t, wrong)})`}><Tick x={0} y={0} s={100} /></g>}
        {t > time - 0.05 && <g transform={`translate(215 330) rotate(${sn(t, 0.23) * 5 * (1 - cl((t - time) / 1.2))}) scale(${popIn(t, time - 0.05)})`}><path d="M-90 -190L0 -128L90 -190" fill="none" stroke={CORAL} strokeWidth={12} /><circle r={150} fill="url(#cGold)" stroke={LINE} strokeWidth={7} /><circle r={112} fill="none" stroke="#c98a1c" strokeWidth={6} /><Txt x={0} y={24} s={70} c={NAVY}>TIME!</Txt></g>}</>} />
  );
};
const sTara: Act = {id: 'tara', mood: 'happy2', seed: 0.2};
const danceLean = (t: number) => sn(t, 0.86) * 7;

/* 8 ---- the victory dance, nine floors down */
const S8: React.FC<T> = ({t}) => {
  const dance = wd(8, 'starts') - 0.1, say = wd(8, 'Nine') - 0.1, look = wd(8, 'standing') - 0.45;
  const v = breathe(t, {cx: kf(t, [[look, KX - 60], [look + 1.1, WIDE.cx]]), cy: kf(t, [[look, 9 * STEP - 178], [look + 1.1, WIDE.cy]]), z: kf(t, [[look, 2.75], [look + 1.1, WIDE.z]])});
  const kabir: Act = t < dance ? {id: 'kabirup', mood: t < wd(8, 'scores') ? 'calm' : 'happy', was: 'calm', since: wd(8, 'scores'), lx: -0.6, ly: -0.7} : {id: 'kabirdance', mood: 'laugh', was: 'happy', since: dance + 0.2, lean: danceLean(t), dip: 0.045 * Math.abs(sn(t, 0.86))};
  const q = popIn(t, say) * (1 - pr(t, look - 0.1, look + 0.1));
  return (
    <Stage t={t} v={v} buzz={0} plaque={0.0001 + pr(t, look, look + 0.5)} tara={sTara} kabir={kabir} hot={{kabir: pr(t, look + 0.9, look + 1.2)}}
      over={<>{q > 0 && <g><circle cx={545} cy={420} r={13 * q} fill="#fffdf6" stroke={NAVY} strokeWidth={5} /><circle cx={505} cy={385} r={21 * q} fill="#fffdf6" stroke={NAVY} strokeWidth={5} /><Card x={300} y={235} w={450} h={210} k={q}><Txt x={0} y={46} s={130} c={NAVY}>{'9 > 2'}</Txt></Card></g>}
</>} />
  );
};
const kDance = (t: number, mood: Act['mood'] = 'laugh'): Act => ({id: 'kabirdance', mood, lean: danceLean(t), dip: 0.045 * Math.abs(sn(t, 0.86))});

/* 9 ---- how far back to zero */
const S9: React.FC<T> = ({t}) => {
  const two = wd(9, 'climb') + 0.1, nine = wd(9, 'Kabir'), his = wd(9, 'His') - 0.2, only = wd(9, 'only'), below = wd(9, 'below');
  const v = t < his ? breathe(t, WIDE) : {cx: KX - 30, cy: 9 * STEP - 45, z: mix(1.86, 1.96, cl((t - his) / 4))};
  const tm = (a: number, n: number, d: number) => [...Array(n)].map((_, i) => a + i * d);
  return (
    <Stage t={t} v={v} buzz={0} plaque={t < his ? 1 : 1.9} big={t < his} tara={sTara} kabir={t < wd(9, 'Kabir') ? kDance(t) : t < his ? {id: 'kabirup', mood: 'calm', was: 'happy', since: nine, lx: -0.5, ly: -0.9} : {id: 'kabirup', mood: 'calm', lx: -0.4, ly: -0.5}} glow={0.8}
      front={t < his && <><Climb t={t} x={TX - 215} from={2} times={tm(two, 2, 0.38)} k={1.75} side={-1} c="#ef5b43" /><Climb t={t} x={KX + 215} from={9} times={tm(nine, 9, 0.1)} k={1.75} side={1} c="#2563b8" /></>}
      over={t >= his && <>
        {/* the two halves of his score, one meaning each: the sign says below, the number says how far */}
        <g fill="none" stroke={NAVY} strokeWidth={9} strokeLinecap="round"><path d={`M${on(v, KX - 94, 0)[0]} ${on(v, 0, 9 * STEP + 126)[1]}L560 940`} opacity={popIn(t, below, 0.2)} /><path d={`M${on(v, KX + 90, 0)[0]} ${on(v, 0, 9 * STEP + 123)[1]}L1420 800`} opacity={popIn(t, only, 0.2)} /></g>
        <Words x={1530} y={790} s={62} k={popIn(t, only)} c="#2563b8" fg="#ffffff">HOW FAR</Words><Words x={400} y={940} s={62} k={popIn(t, below)} c={CORAL} fg="#ffffff">BELOW ZERO</Words></>} />
  );
};

/* 10 ---- higher is greater */
const Compare: React.FC<{x: number; y: number; s: number; k: number; a: number; b: number; ka?: number}> = ({x, y, s, k, a, b, ka = 1}) => (
  <Card x={x} y={y} w={nWide(a, s) + nWide(b, s) + s * 2.3} h={s * 1.6} k={k}>
    <g opacity={ka} transform={`translate(${(nWide(a, s) - nWide(b, s)) / 2} 0)`}><N n={a} x={-s * 0.6 - nWide(a, s) / 2} s={s} c="#c22f20" /><Txt x={0} y={s * 0.33} s={s * 0.95} c={NAVY}>{'<'}</Txt><N n={b} x={s * 0.6 + nWide(b, s) / 2} s={s} c="#c22f20" /></g>
  </Card>
);
const S10: React.FC<T> = ({t}) => {
  const high = wd(10, 'higher'), m2 = wd(10, 'Minus'), m9 = wd(10, 'minus'), so = wd(10, 'so'), kab = wd(10, 'Kabir') - 0.2, stop = wd(10, 'stops') + 0.1;
  const v = t < kab ? breathe(t, WIDE) : {cx: KX - 70, cy: 9 * STEP - 95, z: 2.45};
  const m9b = wd(10, 'minus', 2), g = pr(t, high, high + 0.9);
  const kabir: Act = t < stop ? kDance(t) : t < stop + 0.75 ? {...kDance(stop), mood: 'shock', was: 'laugh', since: stop} : {id: 'kabirup', mood: 'calm', was: 'shock', since: stop + 1.1, lx: -0.4, ly: -0.9};
  void m9;
  return (
    <Stage t={t} v={v} buzz={0} big={t < kab} tara={sTara} kabir={kabir}
      hot={{tara: bump(t, m2, so) + pr(t, wd(10, 'two', 2) - 0.2, wd(10, 'two', 2)), kabir: t < kab ? bump(t, m9b - 0.1, so + 0.2) : 0}}
      lit={(n) => { const q = (n + 11) / 15; return t < m2 ? cl(1 - Math.abs(g * 1.25 - q) * 7) * (g < 1 ? 1 : 0) : n === -2 ? 1 : n === -9 && t > m9b ? 1 : 0; }}
      over={t < kab ? <>
        {g > 0 && <g><path d={`M250 960V${mix(960, 270, g)}`} stroke="#fff" strokeWidth={50} strokeLinecap="round" /><path d={`M250 960V${mix(960, 270, g)}`} stroke={GREEN} strokeWidth={34} strokeLinecap="round" /><path d={`M190 ${mix(960, 270, g)}L250 ${mix(870, 180, g)}L310 ${mix(960, 270, g)}Z`} fill={GREEN} stroke="#fff" strokeWidth={9} strokeLinejoin="round" /></g>}
        <Words x={270} y={110} s={56} k={popIn(t, wd(10, 'greater') - 0.05)} c={GREEN} fg="#ffffff">GREATER</Words>
        <Compare x={1560} y={250} s={128} k={popIn(t, so)} a={-9} b={-2} />
      </> : null} />
  );
};

/* 11 ---- the cup comes down, and stops */
const cupY = (t: number) => { const w3 = [1, 2, 3].map((n) => wd(11, 'down', n)); return kf(t, [[w3[0] - 0.35, -1010], [w3[0] + 0.3, -760], [w3[1] - 0.05, -720], [w3[1] + 0.35, -500], [w3[2] - 0.05, -460], [w3[2] + 0.4, -260], [wd(11, 'stops') - 0.12, -96], [wd(11, 'stops'), -84]]) - 14 * bump(t, wd(11, 'stops'), wd(11, 'stops') + 0.35); };
const S11: React.FC<T> = ({t}) => {
  const wins = wd(11, 'wins'), stop = wd(11, 'stops'), some = wd(11, 'Somebody'), y = cupY(t), sw = t > stop ? Math.sin((t - stop) * 5) * 5 * Math.exp(-(t - stop) * 1.1) : sn(t, 2.2) * 1.4;
  const v = breathe(t, {cx: kf(t, [[wins + 0.6, TX], [wd(11, 'cup'), -330], [some + 0.35, -330], [wd(11, 'snoring') - 0.1, CX - 60]]), cy: kf(t, [[wins + 0.6, 152], [wd(11, 'cup'), -110], [wd(11, 'stops'), 46], [some + 0.35, 46], [wd(11, 'snoring') - 0.1, -100]]), z: kf(t, [[wins + 0.6, 2.3], [wd(11, 'cup'), 1.08], [wd(11, 'stops'), 1.5], [some + 0.35, 1.5], [wd(11, 'snoring') - 0.1, 2.0]])});
  const float = pr(t, some - 0.5, wd(11, 'snoring'));
  return (
    <Stage t={t} v={v} big={false} buzz={0} tara={{id: 'taracheer', mood: t < stop + 0.35 ? 'happy' : 'shock', was: 'happy', since: stop + 0.35, ly: -0.8, lx: t > some ? 0.5 : 0}} kabir={{id: 'kabirup', mood: 'calm', lx: -0.5, ly: -0.9}}
      cat={<><Cat t={t} x={0} y={0} s={0.98} /><Snore t={t} x={-55} y={-85} s={1.35} /></>}
      front={<><Cable x={TX} y={y} a={sw * 0.12} /><Cup t={t} x={TX} y={y} s={0.92} a={sw * 0.5} /><Band t={t} x={-850} y={-6} stop={stop} />
        {t < stop && <Confetti t={t} a={wins} x={TX} y={-250} n={40} v={620} g={320} life={3.2} />}
        {/* the snore drifts over to them: follow it back */}
        {t > stop + 0.45 && [0, 1, 2].map((i) => <text key={i} x={mix(CX - 130, TX + 170, 0.25 + i * 0.3) + sn(t, 2, i * 0.3) * 10} y={-176 + sn(t, 1.7, i * 0.4) * 5} opacity={popIn(t, stop + 0.5 + (2 - i) * 0.14) * (1 - float * 0.4)} fontFamily={fontFamily} fontWeight={800} fontSize={66 - i * 9} fill="#fff" stroke={NAVY} strokeWidth={14} strokeLinejoin="round" paintOrder="stroke">z</text>)}</>} />
  );
};

/* 12 ---- zero is greater than all of them */
const Paw: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(-12)`} fill="#d9772a"><path d="M0 -6C22 -6 38 18 30 34C22 48 8 36 0 36C-8 36 -22 48 -30 34C-38 18 -22 -6 0 -6Z" /><ellipse cx={-37} cy={-8} rx={11} ry={16} transform="rotate(-24 -37 -8)" /><ellipse cx={-14} cy={-30} rx={12} ry={17} /><ellipse cx={14} cy={-30} rx={12} ry={17} /><ellipse cx={37} cy={-8} rx={11} ry={16} transform="rotate(24 37 -8)" /></g>;
const S12: React.FC<T> = ({t}) => {
  const r1 = wd(12, 'right'), w1 = wd(12, 'wrong'), z = wd(12, 'zero'), gr = wd(12, 'And') - 0.1, every = wd(12, 'every'), rule = wd(12, 'The', 2) - 0.2, cats = wd(12, 'cats');
  if (t >= rule) {
    const flip = (t - rule) * 2.6, done = t > cats - 0.35, f = done ? 1 : flip % 1;
    return (
      <g>
        <Paint /><Pic id="pavilion_blur" x={-150} y={-90} w={2300} />
        <Kid t={t} id="judgebook" x={480} y={1560} gh={1060} mood={done ? 'shock' : 'calm'} was="calm" since={cats - 0.2} lx={done ? 0.9 : sn(t, 0.8) * 0.5} ly={done ? 0 : 0.8} />
        <g transform={`translate(1350 560) rotate(${sn(t, 4) * 0.6})`} strokeLinejoin="round">
          <path d="M-480 -300H480V330H-480Z" fill="#cf3b2f" stroke={LINE} strokeWidth={7} /><path d="M0 -270Q-230 -320 -450 -275V285Q-230 245 0 295Z" fill="#fffaf0" stroke={LINE} strokeWidth={5} /><path d="M0 -270Q230 -320 450 -275V285Q230 245 0 295Z" fill="#fffaf0" stroke={LINE} strokeWidth={5} />
          <Txt x={-226} y={-170} s={62} c={NAVY}>RULES</Txt>
          {[0, 1, 2, 3].map((i) => <g key={i}><Tick x={-370} y={-90 + i * 88} s={22} ok /><rect x={-325} y={-101 + i * 88} width={[230, 180, 250, 150][i]} height={20} rx={10} fill="#8fb7d6" /></g>)}
          <Txt x={228} y={-170} s={62} c={NAVY}>CATS</Txt>{done && <g transform={`scale(${popIn(t, cats - 0.35)})`} style={{transformOrigin: '228px 50px'}}><Paw x={228} y={50} s={2.5} /></g>}
          {!done && <path d={`M0 -270Q${230 * Math.cos(f * Math.PI)} ${-320 - 60 * Math.sin(f * Math.PI)} ${450 * Math.cos(f * Math.PI)} ${-275 - 40 * Math.sin(f * Math.PI)}V${285 - 40 * Math.sin(f * Math.PI)}Q${230 * Math.cos(f * Math.PI)} 245 0 295Z`} fill="#fff3da" stroke={LINE} strokeWidth={4} />}
        </g>
      </g>
    );
  }
  const v = breathe(t, {cx: kf(t, [[gr, CX - 10], [gr + 0.9, WIDE.cx]]), cy: kf(t, [[gr, -30], [gr + 0.9, WIDE.cy]]), z: kf(t, [[gr, mix(2.4, 2.7, cl((t - L(12)) / 5))], [gr + 0.9, WIDE.z]])});
  const wave = (n: number) => (n === 0 ? 1 : n < 0 ? pr(t, every - 0.1 - n * 0.1, every + 0.1 - n * 0.1) : 0);
  const none = (y: number, a: number, ok: boolean) => <Card x={1610} y={y} w={330} h={170} k={popIn(t, a) * (1 - pr(t, gr - 0.1, gr + 0.1))}><Tick x={-75} y={0} s={50} ok={ok} /><Txt x={72} y={40} s={112} c={NAVY}>0</Txt></Card>;
  return (
    <Stage t={t} v={v} buzz={0} big tara={{id: 'tara', mood: 'shock', was: 'happy2', since: gr, lx: 0.8, ly: -0.7}} kabir={{id: 'kabirup', mood: 'happy2', lx: -0.5, ly: -0.9}} glow={pr(t, gr, gr + 0.4)} hot={{cat: pr(t, z - 0.1, z + 0.2)}} lit={(n) => (t < gr ? (n === 0 ? pr(t, z - 0.1, z + 0.2) : 0) : wave(n))}
      back={t > gr && [...Array(11)].map((_, i) => { const n = -1 - i, q = wave(n); return q > 0 && <rect key={i} x={-1700} y={-n * STEP - 9} width={3500} height={18} fill="#fff3b0" opacity={0.62 * q} />; })}
      over={<>{none(190, r1 - 0.1, true)}{none(390, w1 - 0.1, false)}</>} />
  );
};

/* 13 ---- the scoreboard lies down and becomes the number line */
const S13: React.FC<T> = ({t}) => {
  const a = wd(13, 'Tip') + 0.25, b = wd(13, 'number') + 0.1, q = pr(t, a, b, eio), sm = wd(13, 'Smaller'), gt = wd(13, 'greater'), m9 = wd(13, 'Minus'), m2 = wd(13, 'minus'), z = wd(13, 'zero');
  const g = q * Math.PI / 2, v: V = {cx: WIDE.cx * (1 - q) - 455 * Math.sin(g), cy: WIDE.cy * Math.cos(g) + 10 * q, z: Math.min(mix(WIDE.z, 0.95, q), 1080 / (1400 * Math.cos(g) + 330 + 260 * Math.sin(2 * g)))};
  /** where a platform stands: its place along the post is always its score */
  const spot = (who: Who, along: number): P => { const off = mix(XS[who], -HALF - 34, q); return [off * Math.cos(g) + along * Math.sin(g), off * Math.sin(g) - along * Math.cos(g)]; };
  const hop = (at: number) => 34 * bump(t, at - 0.05, at + 0.4), pin = (who: Who, at: number): P => { const p = spot(who, END[who] * STEP); return [p[0], p[1] - hop(at)]; };
  const lit = (n: number) => (n === -9 ? pr(t, m9, m9 + 0.2) : n === -2 ? pr(t, m2, m2 + 0.2) : n === 0 ? pr(t, z - 0.1, z + 0.1) : 0);
  const arm = 1 - pr(t, a - 0.1, a + 0.25), pl = arm * far(v), wet = pr(t, a - 0.1, a + 0.45), air = 1 - wet;
  const arrow = (x0: number, x1: number, at: number, c: string) => { const p = pr(t, at, at + 0.6, eo), X = mix(x0, x1, p), d = Math.sign(x1 - x0); return p > 0 && <g><path d={`M${x0} 860H${X}`} stroke="#fff" strokeWidth={40} strokeLinecap="round" /><path d={`M${x0} 860H${X}`} stroke={c} strokeWidth={26} strokeLinecap="round" /><path d={`M${X} 818L${X + d * 62} 860L${X} 902Z`} fill={c} stroke="#fff" strokeWidth={8} strokeLinejoin="round" /></g>; };
  return (
    <g>
      <Paint /><Sea t={t} v={v} plain={wet} />
      <World v={v}>
        <Surface t={t} o={arm} />
        <Post t={t} turn={q} lit={lit} grid={0.5 * arm} low={-10} top={3} />
        <Platform t={t} who="tara" s={END.tara} at={q > 0 ? pin('tara', m2) : undefined} act={{id: 'tara', mood: 'happy2'}} buzz={0} arm={arm} air={air} plaque={pl} half={mix(118, 92, q)} />
        <Platform t={t} who="kabir" s={END.kabir} at={q > 0 ? pin('kabir', m9) : undefined} act={{id: 'kabirup', mood: t > sm ? 'calm' : 'shock', was: 'shock', since: sm, lx: 0.4, ly: 0}} buzz={0} arm={arm} air={air} plaque={pl} half={mix(118, 92, q)} />
        <Platform t={t} who="cat" s={0} at={q > 0 ? pin('cat', z) : undefined} buzz={0} arm={arm} plaque={pl} half={mix(118, 100, q)}><Cat t={t} x={0} y={0} s={mix(0.98, 0.9, q)} /><Snore t={t} x={-50} y={-80} s={0.9} /></Platform>
      </World>
      {arrow(900, 190, sm, CORAL)}{arrow(1020, 1730, gt, GREEN)}
      <Words x={330} y={985} s={60} k={popIn(t, sm)} c={CORAL} fg="#ffffff">SMALLER</Words><Words x={1590} y={985} s={60} k={popIn(t, gt)} c={GREEN} fg="#ffffff">GREATER</Words>
    </g>
  );
};

/* 14, 15 ---- your turn: -25 and -7 on one scale */
const DEEP: V = {cx: 0, cy: 1655, z: 0.292};
const OX = 700, UX = -720; // octopus on the right, turtle on the left
const Puzzle: React.FC<{t: number; v: V; glowT?: number; sad?: number; front?: any; over?: any; lit?: (n: number) => number}> = ({t, v, glowT = 0, sad = 0, front, over, lit}) => {
  const k = cl(0.8 / v.z, 1, 2.75), step = (n: number, x: number, body: any, hot = 0) => {
    const d = Math.sign(x);
    return (
      <g data-deep={n} transform={`translate(${x} ${-n * STEP})`}>
        <path d={`M${-d * 260} 10H${-x + d * 150}`} stroke="#b67d1d" strokeWidth={20} /><path d={`M${-d * 260} 9H${-x + d * 150}`} stroke="#f8d468" strokeWidth={10} /><path d={`M${-x + d * 128} 0L${-x + d * 186} -30V30Z`} fill={CORAL} stroke="#fff" strokeWidth={6} />
        {hot > 0 && <Glow x={0} y={-150} r={560} c="#fff2a8" o={hot} />}
        {body}
        <rect x={-268} y={0} width={536} height={36} rx={12} fill="url(#cSlab)" stroke={LINE} strokeWidth={6} />
        <g transform={`translate(${d * (310 + 130 * k)} -60) scale(${k})`}><rect x={-112} y={-62} width={224} height={124} rx={26} fill="#fffdf6" stroke={CORAL} strokeWidth={8} /><N n={n} s={92} c="#c22f20" /></g>
      </g>
    );
  };
  return (
    <g>
      <Paint /><Sea t={t} v={v} />
      <World v={v}>
        <g transform="scale(3)"><Surface t={t} /></g>
        <Post t={t} top={1} low={-27} every={5} wide={124} fs={128} grid={0.35} lit={lit} />
        {step(-7, UX, <Turtle t={t} x={0} y={0} s={3.2} happy={glowT} />, glowT)}
        {step(-25, OX, <Octopus t={t} x={0} y={0} s={2.75} sad={sad} />)}
        {front}
      </World>
      {over}
    </g>
  );
};
const S14: React.FC<T> = ({t}) => {
  const a = L(14) - 0.32, o = wd(14, 'octopus'), tu = wd(14, 'turtle'), who = wd(14, 'Who') - 0.1, end = LE(14);
  const v = breathe(t, {cx: kf(t, [[a, 0], [o - 0.3, 0], [o + 0.5, OX - 130], [tu - 0.75, OX - 130], [tu + 0.2, UX + 130], [who - 0.2, UX + 130], [who + 0.8, 0]]), cy: kf(t, [[a, 1500], [a + 0.25, 1650], [o + 0.5, 25 * STEP - 230], [tu - 0.75, 25 * STEP - 230], [tu + 0.2, 7 * STEP - 170], [who - 0.2, 7 * STEP - 170], [who + 0.8, DEEP.cy]]), z: kf(t, [[a, 0.72], [o - 0.3, 0.6], [o + 0.5, 0.86], [tu - 0.75, 0.86], [tu - 0.3, 0.5], [tu + 0.2, 0.86], [who - 0.2, 0.86], [who + 0.8, DEEP.z]])});
  const q = popIn(t, who + 0.3);
  return <Puzzle t={t} v={v} over={<>
    <Ribbon t={t} a={L(14)} b={o - 0.05} x={450} y={190} s={88}>YOUR TURN</Ribbon>
    {q > 0 && <g transform={`translate(1690 330) scale(${q})`}><circle r={104} fill="#fffdf6" stroke={NAVY} strokeWidth={9} /><path d="M0 0V-80A80 80 0 1 1 -0.1 -80Z" fill="none" />
      {(() => { const p = cl((t - end) / 2.1) * 0.9999, g = p * Math.PI * 2; return <path d={`M0 0V-84A84 84 0 ${p > 0.5 ? 1 : 0} 1 ${Math.sin(g) * 84} ${-Math.cos(g) * 84}Z`} fill={GOLD} />; })()}
      <Txt x={0} y={38} s={108} c={NAVY}>?</Txt></g>}
  </>} />;
};
const S15: React.FC<T> = ({t}) => {
  const tu = wd(15, 'turtle') - 0.1, tw = wd(15, 'Twenty-five'), but = wd(15, 'but'), deep = wd(15, 'deeper');
  const v = breathe(t, DEEP), tm = (a: number, n: number, d: number) => [...Array(n)].map((_, i) => a + i * d);
  return <Puzzle t={t} v={v} glowT={pr(t, tu, tu + 0.3)} sad={pr(t, but, but + 0.4)} lit={(n) => (n === 0 ? pr(t, tu, tu + 0.3) : 0)}
    front={<><Climb t={t} x={-190} from={7} times={tm(tu + 0.05, 7, 0.07)} k={3.2} side={-1} c={GREEN} word={false} /><Climb t={t} x={190} from={25} times={tm(tw, 25, 0.05)} k={3.2} side={1} c="#2563b8" word={false} /></>}
    over={<><Words x={1560} y={300} s={50} k={popIn(t, tw + 1.1)} c="#2563b8" fg="#ffffff">25 steps down</Words><Words x={340} y={120} s={50} k={popIn(t, tu + 0.5)} c={GREEN} fg="#ffffff">7 steps down</Words>
      <Compare x={400} y={800} s={118} k={popIn(t, deep - 0.6)} a={-25} b={-7} /></>} />;
};

/* 16 ---- goodnight */
const S16: React.FC<T> = ({t}) => {
  const nothing = wd(16, 'nothing'), wh = wd(16, 'while') - 0.1, pl = wd(16, 'Please') - 0.15, and = wd(16, 'And') - 0.15, asleep = wd(16, 'asleep'), rec = LE(16) + 0.35;
  if (t >= pl && t < and) {
    const z = popIn(t, wd(16, 'maths') - 0.1);
    return (
      <g>
        <Paint /><Pic id="pavilion" x={-170 - (t - pl) * 12} y={-100} w={2320} /><rect width={1920} height={1080} fill="#ffcf7a" opacity={0.16} />
        <Kid t={t} id="judge" x={600} y={1330} gh={900} mood={t < wd(16, 'maths') ? 'calm' : 'worry'} was="calm" since={wd(16, 'maths')} lx={t < wd(16, 'maths') ? 0 : 0.6} lean={-1.5 * bump(t, wd(16, 'not'), wd(16, 'not') + 0.7)} />
        <Card x={1390} y={500} w={560} h={690} k={popIn(t, pl + 0.25)} r={3 + sn(t, 4)}><Txt x={0} y={-235} s={62} c={NAVY}>MATHS EXAM</Txt>{[0, 1, 2, 3].map((i) => <g key={i}><Txt x={-205} y={-125 + i * 78} s={42} c={NAVY}>{i + 1 + '.'}</Txt><path d={`M-160 ${-130 + i * 78}H${[190, 120, 170, 90][i]}`} stroke="#a9cbe4" strokeWidth={8} strokeLinecap="round" /></g>)}
          <Paw x={-95} y={240} s={1.1} /><g transform={`translate(150 230) rotate(-8) scale(${z})`}><circle r={78} fill="#fff" stroke={CORAL} strokeWidth={11} /><Txt x={0} y={39} s={110} c={CORAL}>0</Txt></g></Card>
      </g>
    );
  }
  const last = t >= and;
  const p = pr(t, rec - 0.3, rec + 0.5);
  const v = last ? {cx: mix(CX, CX - 158, p) , cy: -78, z: mix(2.75, 3.0, eio(cl((t - and) / 4)))}
    : breathe(t, {cx: kf(t, [[nothing - 0.3, -120], [nothing + 0.2, 60], [wh, 60], [wh + 0.9, WIDE.cx]]), cy: kf(t, [[nothing - 0.3, 60], [wh, 20], [wh + 0.9, WIDE.cy]]), z: kf(t, [[nothing - 0.3, 1.25], [wh, 1.32], [wh + 0.9, WIDE.z]])});
  const rows: any[] = [
    <g key="a"><Txt x={0} y={0} s={56} c={NAVY} anchor="start">Below zero = negative</Txt></g>,
    <g key="b"><Txt x={0} y={0} s={56} c={NAVY} anchor="start">Higher = greater</Txt></g>,
    <g key="c"><N n={-9} x={52} y={-20} s={76} c="#c22f20" /><Txt x={158} y={6} s={72} c={NAVY}>{'<'}</Txt><N n={-2} x={265} y={-20} s={76} c="#c22f20" /><Txt x={372} y={6} s={72} c={NAVY}>{'<'}</Txt><N n={0} x={450} y={-20} s={76} c={NAVY} /></g>,
  ];
  return (
    <Stage t={t} v={v} warm={1} buzz={0} big={!last} plaque={1}
      tara={{id: 'taralaugh', mood: 'laugh', lean: 1.5 * sn(t, 0.5)}} kabir={{id: 'kabirup', mood: 'happy2', lx: -0.6, ly: -0.9}} hot={{cat: bump(t, nothing - 0.1, wh + 0.4)}} lit={(n) => (n === 0 ? 1 : 0)}
      cat={last ? <><CatCup t={t} x={0} y={0} s={1.02} /><Snore t={t} x={-48} y={-185} s={0.8} o={cl((t - asleep) * 2) * (1 - 0) } /></> : <><Cat t={t} x={-26} y={0} s={0.98} /><Cup t={t} x={98} y={0} s={0.92} /></>}
      over={last && p > 0 && <g opacity={p} transform={`translate(${(1 - p) * -60} 0)`}>
        <Card x={560} y={540} w={900} h={740}><rect x={-450} y={-370} width={900} height={160} rx={26} fill={GOLD} /><rect x={-450} y={-240} width={900} height={30} fill={GOLD} /><rect x={-450} y={-370} width={900} height={740} rx={26} fill="none" stroke={NAVY} strokeWidth={6} /><Txt x={0} y={-262} s={76} c={NAVY}>REMEMBER</Txt>
          {rows.map((r, i) => <g key={i} opacity={pr(t, rec + 0.4 + i * 0.45, rec + 0.8 + i * 0.45)} transform={`translate(-300 ${-88 + i * 165})`}><circle cx={-65} cy={-20} r={32} fill={GOLD} /><Txt x={-65} y={-6} s={40} c={NAVY}>{i + 1}</Txt>{r}</g>)}</Card></g>} />
  );
};

export const SCENES: Scene[] = [
  {C: S0}, {C: S1, from: ['#ffe9a0', 960, 560]}, {C: S2, k: 'dis'}, {C: S3, from: ['#ffd23a', 960, 560]}, {C: S4, k: 'dis'}, {C: S5, k: 'dis'}, {C: S6, from: ['#8fd8f0', 1100, 520]}, {C: S7, from: ['#ffb39f', 700, 560]},
  {C: S8, from: ['#8fc4ff', 1100, 560]}, {C: S9, k: 'cut'}, {C: S10, k: 'dis'}, {C: S11, from: ['#ffd23a', 900, 420]}, {C: S12, k: 'dis'}, {C: S13, from: ['#fff3da', 1350, 560]}, {C: S14, from: ['#7fd3ea', 960, 540]}, {C: S15, k: 'cut'}, {C: S16, from: ['#ffd98a', 960, 540]},
];
