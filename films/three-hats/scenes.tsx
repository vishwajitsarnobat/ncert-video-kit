// "Can a Goose Be the Thief, the Police and the Judge?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Glow, L, LE, Rays, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {Pop, Recap, Ribbon} from './text';
import {
  Air, Bang, Biscuit, Block, Bloom, Cake, Car, Climb, Clock, Cloth, Desk, Dizzy, FountainFront, Frog, GHead, Glove, Goose, HEAD, HATH, Hammer, Hat, HatGuy, HatHouse, Hedge, Horn, Iris, Island, Kid, LINE, Lift, Paint, Plate, Pot, Print, Rim,
  RuleTwo, Rules, Scroll, Set, Signal, Sparrow, Splash, Spoon, Spring, Stand, Street, TableFront, Vote, Water, arc, at, boing, bump, lin, popIn, spot, three, type Act, type HatId, type HMood, type On,
} from './cast';

type T = {t: number};
/** how tall a grown-up is on the hall floor at height y, and how big the goose is there */
const tall = (y: number) => 1.4 * (y - 640), gs = (y: number) => tall(y) / 780;
const FX = 958;
/** a place on the ring round the fountain; a in degrees, 90 = in front */
const ring = (a: number) => {
  const g = (a * Math.PI) / 180, y = 930 + 90 * Math.sin(g);
  return {x: FX + 440 * Math.cos(g), y, back: Math.sin(g) < 0, s: gs(y)};
};
/** the hall with its living fountain; behind = whoever is on the far side of it */
const Hall: React.FC<{t: number; v: View; blur?: number; behind?: any; children?: any; big?: number}> = ({t, v, blur = 0, behind, children, big}) => (
  <Set id="hall" v={v} blur={blur}>
    {behind}{behind && <FountainFront />}
    {blur < 1 && <Water t={t} big={big} />}
    {children}
  </Set>
);

/* 0  This goose is chasing a thief. The thief is the goose. And in one minute, the judge will be the goose. So who will win? */
const S0: React.FC<T> = ({t}) => {
  const thief = wd(0, 'thief'), the = wd(0, 'The'), hit = wd(0, 'goose', 2), and = wd(0, 'And'), min = wd(0, 'minute'), judge = wd(0, 'judge'), g3 = wd(0, 'goose', 3), so = wd(0, 'So'), win = wd(0, 'win');
  const run = t < thief + 0.35, a = kf(t, [[0, 24], [thief + 0.35, 450]], (x) => 1 - (1 - x) ** 1.5), r = ring(a), still = ring(90);
  // he goes for his own tail: round and round on the spot, then he has it
  const spin = t > the + 0.1 && t < hit - 0.12, k = Math.floor((t - the) / 0.13) % 2 === 0, bite = t >= hit - 0.12 && t < and - 0.05;
  const jump = bump(t, min + 0.1, judge), v = knock(knock(fly(t, [[0, 960, 740, 1.24], [thief, 960, 760, 1.42], [the, 950, 790, 1.75], [hit - 0.1, 950, 800, 1.85], [hit + 0.12, 880, 850, 2.35], [and - 0.1, 880, 845, 2.4], [and + 0.4, 960, 750, 1.62], [judge, 960, 740, 1.7], [g3, 985, 700, 2.1], [so, 985, 710, 2.0], [so + 0.6, 960, 740, 1.5], [LE(0) + 0.7, 960, 740, 1.56]]), t, hit - 0.05, 14), t, judge, 12);
  const s = still.s * 1.16, on = t > judge - 0.02, hats: On[] = t < min + 0.1 ? [{id: 'blue', dy: spin ? -6 * Math.abs(Math.sin(t * 30)) : 0}] : on ? [{id: 'purple', dy: -40 * Math.max(0, boing(t, judge, 3, 7)), r: t > win ? mix(0, 13, pr(t, win, win + 0.3, back)) : 0, dx: t > win ? 6 : 0}] : [];
  const shrug = pr(t, win - 0.1, win + 0.18, back), front = t > g3 - 0.12 && t < so + 0.15 || t > win - 0.25;
  const frogx = run ? cl((r.x - FX) / 300, -1, 1) : 0.2;
  const goose = (
    <Goose t={t} x={run ? r.x : still.x} y={run ? r.y : still.y} s={run ? r.s * 1.16 : s} flip={run ? !r.back : spin ? k : false} go={run ? 1 - 0.9 * pr(t, thief, thief + 0.35) : spin ? 1 : 0} pace={3.4}
      a={run ? (r.back ? 7 : -7) * (1 - pr(t, thief, thief + 0.3)) : 0} sq={boing(t, judge, 3, 7) * 0.12 - boing(t, thief + 0.35, 3, 8) * 0.06} up={jump * 90 + (spin ? Math.abs(Math.sin(t * 24)) * 16 : 0)}
      head={bite ? [-118, -236] : spin ? [-20, -290] : run ? [mix(150, 98, pr(t, thief, thief + 0.35)), mix(-280, -330, pr(t, thief, thief + 0.35))] : t > min - 0.2 && t < judge ? [98, -340 - 26 * jump] : [98, -330 + 46 * Math.max(0, boing(t, judge, 2.4, 6))]}
      path={bite ? 'M58 -122C150 -360 -30 -420 -114 -250' : undefined} tilt={bite ? 24 : t > win - 0.1 ? 12 * shrug : 0} turn={bite ? -1 : front ? 0 : 1}
      mood={bite ? (t > hit + 0.1 ? 'shock' : 'stern') : run || spin ? 'stern' : t > min && t < judge ? 'joy' : t > win - 0.2 ? 'sad' : 'proud'} lx={bite ? (t > hit + 0.25 ? 0 : 0.6) : t > so && t < win - 0.25 ? sn(t, 0.7) : front ? 0 : 0.5} ly={bite && t < hit + 0.25 ? 0.8 : 0} talk={run ? 0.35 : t > min && t < judge ? 0.5 : 0}
      hats={hats} w1={t > win - 0.1 ? [mix(-20, -90, shrug), mix(-110, -236, shrug)] : t > min && t < judge ? [30, -300] : undefined} w2={t > win - 0.1 ? [mix(110, 190, shrug), mix(-110, -236, shrug)] : undefined} />
  );
  const thrown = cl((t - min - 0.1) / 0.8);
  return (
    <g>
      <Paint />
      <Hall t={t} v={v} behind={run && r.back ? goose : <g />}>
        <Frog t={t} x={1085} y={874} s={0.5} lx={frogx} ly={0.4} mood={t > hit && t < and ? 'shock' : 'calm'} up={14 * bump(t, judge, judge + 0.3)} />
        {[...Array(7)].map((_, i) => { const q = ring(a - 26 * (i + 1)); return run && !q.back && t > 0.2 && <circle key={i} cx={q.x} cy={q.y - 6} r={(7 - i) * 3} fill="#fffaf0" stroke="#d6cfe4" strokeWidth={2} opacity={0.75 - i * 0.1} />; })}
        {!(run && r.back) && goose}
        {t > hit - 0.05 && t < and + 0.8 && [0, 1, 2].map((i) => { const d = t - hit + 0.05; return <path key={i} d="M0 0Q14 -18 34 -14Q24 6 0 0Z" fill="#fff" stroke={LINE} strokeWidth={3} transform={`translate(${still.x - 130 - i * 26 + sn(t, 0.9, i * 0.3) * 22} ${still.y - 130 - 40 * i + d * 62}) rotate(${d * 90 * (i - 1)})`} opacity={cl(3 - d * 2)} />; })}
        <Bang t={t} a={hit - 0.06} x={still.x - 118} y={still.y - 190} r={90} />
        {thrown > 0 && thrown < 1 && <g transform={`translate(${mix(still.x + 70, still.x - 330, thrown)} ${still.y - 330 - 430 * Math.sin(thrown * 1.9)}) rotate(${-thrown * 500}) scale(.74)`}><Hat t={t} id="blue" /></g>}
        {t > judge - 0.42 && !on && <g transform={`translate(${still.x + 98 * s} ${mix(still.y - 900, still.y - 366 * s, pr(t, judge - 0.42, judge, ei))}) scale(${0.74 * s})`}><Hat t={t} id="purple" /></g>}
        <Bang t={t} a={judge} x={still.x + 98 * s} y={still.y - 400 * s} r={110} />
      </Hall>
      <Air t={t} />
    </g>
  );
};

/* 1  This is Garden Tower. Forty floors, and one glass lift. It has three jobs to do, so it has three hats. */
const S1: React.FC<T> = ({t}) => {
  const go = wd(1, 'Forty') - 0.9, top = wd(1, 'lift') + 0.1, cut = wd(1, 'It') - 0.25, jobs = wd(1, 'three') - 0.05, hats = wd(1, 'three', 2) - 0.05;
  if (t < cut) {
    const p = pr(t, go, top, (x) => x * x * (3 - 2 * x)), speed = cl((pr(t + 0.02, go, top, (x) => x * x * (3 - 2 * x)) - p) * 45), fl = Math.round(mix(1, 40, p));
    const v = knock(fly(t, [[L(1) - 0.4, 960, 540, 1.03], [go + 0.3, 960, 650, 1.32], [top, 960, 660, 1.42], [cut, 960, 650, 1.5]]), t, top, 12);
    const sp = t < top ? 0 : bump(t, top, top + 0.8), yl = 960;
    return (
      <g>
        <Paint />
        <Set id="tower" v={v}>
          <Climb y={p * 39 * 278 + 0} soft={cl(speed * 1.4)} />
          <Lift t={t} x={960} y={yl} floor={fl} sq={0.35 * bump(t, go, go + 0.5) - boing(t, top, 3, 5) * 0.4}
            over={<Sparrow t={t} x={0} y={-505 - sp * 240} s={0.95} flap={sp > 0 ? 1 : 0} shock={t > go} r={sp * 200} />}>
            <Goose t={t} x={-22} y={0} s={0.84} head={[98, mix(-330, -262, speed) - 34 * Math.max(0, boing(t, top, 2.4, 4))]} mood={t > top ? 'proud' : speed > 0.3 ? 'shock' : 'proud'} turn={t > top + 0.2 ? 0 : 1} lx={0} shadow={false} />
          </Lift>
          {speed > 0.15 && [...Array(16)].map((_, i) => <rect key={i} x={rnd(i) * 1900} y={(rnd(i * 3) * 1500 + t * 2900) % 1500 - 200} width={6} height={150} rx={3} fill="#fff" opacity={0.6 * speed} />)}
        </Set>
      </g>
    );
  }
  const land = [jobs, wd(1, 'jobs'), wd(1, 'do') - 0.05], v = fly(t, [[cut, 900, 740, 1.42], [hats, 910, 730, 1.5], [hats + 0.7, 990, 735, 1.42], [LE(1) + 0.7, 1000, 735, 1.46]]);
  const gx = kf(t, [[hats - 0.75, 1760], [hats + 0.25, 1330]], eo), wow = t > hats + 0.2;
  return (
    <g>
      <Paint />
      <Hall t={t} v={v}>
        <Glow x={820} y={680} r={420} c="#fff6cf" o={0.75 * pr(t, hats, hats + 0.3)} />
        <Stand t={t} x={820} y={1060} s={1.02} hats={land.map((a) => pr(t, a - 0.3, a + 0.12, back))} face={t > hats ? 'joy' : t > land[2] + 0.2 ? 'calm' : undefined} lx={0} hop={land.map((_, i) => 46 * bump(t, hats + i * 0.12, hats + 0.34 + i * 0.12))} />
        <Goose t={t} x={gx} y={1050} s={0.86} flip go={t < hats + 0.2 ? 0.8 : 0} pace={2.2} head={wow ? [mix(98, 170, pr(t, hats + 0.2, hats + 0.5, back)), -318] : HEAD} mood={wow ? 'shock' : 'proud'} lx={0.9} ly={-0.3} tongue={undefined} talk={wow ? 0.4 : 0} />
      </Hall>
      <Air t={t} />
    </g>
  );
};

/* 2  The yellow hat makes the rules. The blue hat makes sure we follow them. The purple hat decides if somebody broke one. */
const S2: React.FC<T> = ({t}) => {
  const rules = wd(2, 'rules'), blue = wd(2, 'The', 2) - 0.25, sure = wd(2, 'sure'), pur = wd(2, 'The', 3) - 0.25, dec = wd(2, 'decides'), broke = wd(2, 'broke') + 0.08, mk = wd(2, 'makes') - 0.1;
  const v = knock(fly(t, [[L(2) - 0.4, 520, 790, 1.62], [blue, 540, 790, 1.72], [blue + 0.6, 830, 820, 1.7], [pur, 850, 820, 1.78], [pur + 0.6, 1400, 800, 1.66], [LE(2) + 0.7, 1420, 800, 1.8]]), t, broke, 14);
  const draw = cl((t - mk) / (rules + 0.45 - mk)), slash = pr(t, rules, rules + 0.25);
  const frogA = t < blue + 0.2, jp = cl((t - sure) / 0.34), bk = cl((t - sure - 0.34) / 0.42), J = arc(jp, [690, 1050], [830, 1010], 70), B = arc(bk, [830, 1010], [650, 1058], 50);
  const fr: P = jp <= 0 ? [690, 1050] : bk <= 0 ? J : B, swing = t < broke ? mix(40, 62, pr(t, broke - 0.45, broke - 0.12)) - 62 * pr(t, broke - 0.12, broke, ei) : 4 * Math.max(0, boing(t, broke, 3, 8));
  const pen: P = [mix(388, 500, draw) + Math.sin(t * 17) * 18 * (draw < 1 ? 1 : 0), 800 + Math.cos(t * 13) * 26 * (draw < 1 ? 1 : 0)];
  return (
    <g>
      <Paint />
      <Hall t={t} v={v}>
        {/* the rule: no jumping into the fountain. A drop with a line through it */}
        <g transform="translate(440 1050)" stroke={LINE} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
          <ellipse cy={3} rx={150} ry={14} fill="#5a5a8c" opacity={0.27} stroke="none" /><path d="M-70 0L-30 -330M70 0L30 -330" strokeWidth={24} /><path d="M-70 0L-30 -330M70 0L30 -330" stroke="#c07c40" strokeWidth={13} />
          <rect x={-128} y={-372} width={256} height={236} rx={18} fill="#fff8e6" /><rect x={-128} y={-372} width={256} height={236} rx={18} fill="none" stroke="#c07c40" strokeWidth={14} transform="translate(12.8 25.4) scale(.9)" opacity={0.5} />
          <path d="M0 -334Q52 -270 36 -226Q0 -188 -36 -226Q-52 -270 0 -334Z" fill="#7cc9ef" strokeDasharray={420} strokeDashoffset={420 * (1 - cl(draw * 1.4))} fillOpacity={cl(draw * 3 - 1.6)} />
          {slash > 0 && <path d={`M-78 -328L${mix(-78, 78, slash)} ${mix(-328, -180, slash)}`} stroke="#e4482f" strokeWidth={17} />}
        </g>
        <HatGuy t={t} id="yellow" x={690} y={1040} s={1.12} face={t > rules + 0.2 ? 'joy' : 'proud'} lx={-0.8} ly={-0.4} up={26 * bump(t, rules + 0.2, rules + 0.55)} glow={t < blue ? 0.7 : 0} sq={0.1 * boing(t, L(2), 3, 6)} />
        {t < blue + 0.3 && <Glove from={[630, 985]} to={pen} bend={40}><path d="M2 2L26 -66" stroke={LINE} strokeWidth={13} strokeLinecap="round" /><path d="M2 2L26 -66" stroke="#ffd02e" strokeWidth={6} strokeLinecap="round" /></Glove>}
        {frogA ? <Frog t={t} x={250} y={1060} s={0.82} lx={0.9} ly={-0.8} mood={slash > 0 ? 'worry' : 'calm'} /> : t < pur + 0.35 && <Frog t={t} x={fr[0]} y={1058} up={1058 - fr[1] + 4 * 0} s={0.82} lx={0.9} mood={jp > 0.9 ? (bk >= 1 ? 'worry' : 'shock') : 'joy'} sq={bk >= 1 ? 0.16 * boing(t, sure + 0.76, 3, 6) : 0} r={bk > 0 && bk < 1 ? -bk * 360 : 0} />}
        {/* blue stands in the way */}
        <HatGuy t={t} id="blue" x={930} y={1058} s={1.24} face={t > sure + 0.3 ? 'proud' : 'calm'} lx={-0.9} glow={t > blue && t < pur ? 0.7 : 0} up={60 * bump(t, sure, sure + 0.5)} sq={0.14 * boing(t, sure + 0.34, 4, 7)} />
        {t > blue && t < pur + 0.3 && <Glove from={[862, 1010 - 60 * bump(t, sure, sure + 0.5)]} to={[mix(840, 806, pr(t, sure - 0.1, sure + 0.2, back)), mix(1040, 930, pr(t, sure - 0.1, sure + 0.2, back))]} s={1.15} r={-20} />}
        <Bang t={t} a={sure + 0.33} x={836} y={985} r={80} />
        {/* wet feet, and a small wooden hammer */}
        {t > pur - 0.3 && <g>
          {[0, 1, 2].map((i) => <ellipse key={i} cx={1190 - i * 4} cy={960 + i * 28} rx={24} ry={7} fill="#a9def2" stroke="#6fb7d8" strokeWidth={2} />)}
          <Frog t={t} x={1210} y={1062} s={0.92} wet={1} lx={t > dec && t < broke ? 0.9 : -0.7} ly={t > dec ? 0 : -0.8} mood={t > broke ? 'shock' : t > dec ? 'worry' : 'joy'} up={34 * bump(t, broke, broke + 0.4)} />
          <Block x={1440} y={1060} s={0.9} />
          <HatGuy t={t} id="purple" x={1610} y={1055} s={1.26} face={t > broke - 0.1 ? 'proud' : 'calm'} lx={-0.9} ly={0.1} glow={0.7} r={t > dec && t < broke - 0.4 ? sn(t, 1.2) * 4 : 0} />
          <Hammer x={1560} y={1034} s={0.72} r={swing} />
          <Glove from={[1580, 1015]} to={[1556, 1034]} bend={16} s={1.1} />
          <Bang t={t} a={broke} x={1440} y={1030} r={130} />
        </g>}
      </Hall>
      <Air t={t} />
    </g>
  );
};

/* 3  "One head is quicker," says Mr Honk. So he puts them all on. Honk! He can no longer see his feet. */
const S3: React.FC<T> = ({t}) => {
  const q = wd(3, 'quicker') + 0.05, says = wd(3, 'says'), all = wd(3, 'all'), on = wd(3, 'on') + 0.08, honk = wd(3, 'Honk', 2), can = wd(3, 'can'), feet = wd(3, 'feet') + 0.05, walk = wd(3, 'longer');
  const low = pr(t, can, can + 0.3, back), gx = kf(t, [[walk, 800], [feet, 1130]], lin), s = 0.98, Y = 1064;
  const press = 40 * cl(t > q ? 1 : 0) + 44 * (t > all ? 1 : 0) + 46 * (t > on ? 1 : 0), jolt = 60 * (Math.max(0, boing(t, q, 2.2, 6)) + Math.max(0, boing(t, all, 2.2, 6)) + Math.max(0, boing(t, on, 2.2, 6))), up = bump(t, honk - 0.08, honk + 0.62);
  const hy = Math.min(-196, -330 + press + jolt - 210 * up), hx = 98 + 30 * boing(t, feet, 3, 5);
  const drop = (id: HatId, a: number, h: number) => t > a - 0.4 && t < a && <g key={id} transform={`translate(${800 + 98 * s} ${mix(120, Y + s * (h - 36), pr(t, a - 0.4, a, ei))}) rotate(${(a - t) * 220}) scale(${0.74 * s})`}><Hat t={t} id={id} /></g>;
  const hats: On[] = [...(t > q ? [{id: 'blue' as HatId}] : []), ...(t > all ? [{id: 'yellow' as HatId}] : []), ...(t > on ? [{id: 'purple' as HatId}] : [])].map((h, i) => ({...h, dy: 34 * low + (i ? 5 * boing(t, feet, 4, 4) * i : 0), dx: 5 * i * boing(t, feet, 3, 3), r: 7 * i * boing(t, feet, 3, 3)}));
  const v = knock(knock(knock(knock(fly(t, [[L(3) - 0.4, 850, 770, 1.6], [says, 880, 740, 1.8], [all - 0.4, 870, 690, 1.42], [honk - 0.1, 880, 690, 1.42], [honk + 0.1, 900, 680, 1.36], [can, 900, 700, 1.36], [walk, 1000, 740, 1.4], [LE(3) + 0.7, 1080, 760, 1.44]]), t, q, 8), t, all, 10), t, on, 16), t, feet, 20);
  const bloom = cl((t - feet) / 0.42), B = arc(bloom, [1420, 850], [gx + 98 * s, Y + s * (hy - 36 - (HATH.blue + HATH.yellow + HATH.purple) * 0.74 + 24)], 120), [bx, by] = spot(v, 1130, 560);
  return (
    <g>
      <Paint />
      <Hall t={t} v={v}>
        <Kid t={t} id="riyathink" x={400} y={980} gh={tall(980)} mood={t > feet ? 'happy2' : t > on ? 'sour' : 'calm'} was={t > feet ? 'sour' : 'calm'} since={t > feet ? feet : on} lx={0.9} />
        <Frog t={t} x={560} y={1066} s={0.72} lx={0.9} ly={-0.6} mood={t > honk && t < can ? 'shock' : 'calm'} />
        <Pot t={t} x={1420} y={1070} s={1.05} tip={t > feet ? mix(0, 26, bump(t, feet, feet + 0.7)) + 4 * boing(t, feet + 0.6, 3, 4) : 0} flower={t < feet} />
        <Goose t={t} x={gx} y={Y} s={s} head={[hx, hy]} hats={hats} go={t > walk && t < feet ? 0.8 : 0} pace={2.4} sq={0.1 * (boing(t, all, 3, 7) + boing(t, on, 3, 7)) - 0.08 * up} turn={t > says && t < all - 0.3 ? 0 : 1} lx={t > says && t < all - 0.3 ? 0 : 0.5}
          mood={t > feet ? 'dizzy' : up > 0.05 ? 'joy' : t > all - 0.4 && t < on + 0.2 ? 'strain' : 'proud'} talk={up > 0.05 ? 1 : t < q ? 0.35 + 0.3 * sn(t, 0.25) : t > feet ? 0.5 : 0} w1={up > 0.05 ? [-30 - 60 * up, -140 - 130 * up] : t > walk ? [150, -150 + 14 * sn(t, 0.4)] : undefined} w2={up > 0.05 ? [150 + 50 * up, -140 - 100 * up] : undefined} a={-6 * bump(t, feet, feet + 0.5)} />
        {drop('blue', q, -330)}{drop('yellow', all, -290 - HATH.blue * 0.74)}{drop('purple', on, -246 - (HATH.blue + HATH.yellow) * 0.74)}
        <Bang t={t} a={feet} x={1330} y={1000} r={110} /><Bang t={t} a={on} x={900} y={620} r={150} />
        {bloom > 0 && <Bloom t={t} x={B[0]} y={B[1]} r={bloom * 720} s={0.95} />}
        <Dizzy t={t} x={gx + 98 * s} y={Y + s * (hy - 30)} r={96} o={cl((t - feet - 0.2) * 5)} />
      </Hall>
      <Pop t={t} a={honk - 0.04} b={honk + 0.95} x={bx + 200} y={by - 90} s={150} c="#ffb52e" r={-7}>Honk!</Pop>
      <Air t={t} />
    </g>
  );
};

/* the roof garden, laid for a birthday */
const TY = 786;
/* 4  The yellow hat makes a good rule. Nobody touches Riya's birthday cake before six. And the blue hat guards it. All alone. With a spoon. */
const S4: React.FC<T> = ({t}) => {
  const good = wd(4, 'good'), nob = wd(4, 'Nobody'), riya = wd(4, "Riya's"), six = wd(4, 'six'), and = wd(4, 'And') - 0.2, guards = wd(4, 'guards'), all = wd(4, 'All'), wit = wd(4, 'With'), spoon = wd(4, 'spoon');
  if (t < and) {
    const v = fly(t, [[L(4) - 0.4, 1130, 620, 1.7], [good, 860, 700, 1.42], [nob - 0.2, 800, 690, 1.42], [six, 800, 690, 1.47], [and, 800, 690, 1.5]]);
    const words = [nob, wd(4, 'cake'), wd(4, 'before'), six], hop = words.reduce((n, a) => n + bump(t, a - 0.12, a + 0.14), 0), i = words.filter((a) => t > a - 0.05).length;
    return (
      <g>
        <Paint />
        <Set id="roof" v={v}>
          <Kid t={t} id="riyalaugh" x={1290} y={1010} gh={620} mood={t > riya - 0.2 && t < six ? 'laugh' : 'happy2'} was="happy2" since={riya - 0.2} lx={-0.6} lean={sn(t, 0.7) * 2 * bump(t, riya - 0.2, six)} />
          <TableFront />
          <Glow x={1085} y={690} r={260} c="#fff6cf" o={0.6 + 0.3 * bump(t, riya, six)} />
          <Cake t={t} x={1085} y={TY} s={0.82} wob={3 * boing(t, riya, 2, 3)} />
          <Frog t={t} x={1390} y={808} s={0.5} lx={-0.9} />
          <Rules t={t} x={480} y={1080} s={0.86} one={words} />
          <Goose t={t} x={960} y={1090} s={0.8} flip head={[108, -300 + 12 * hop]} hats={three('yellow', 0.9)} mood="proud" lx={0.8} ly={0.1} up={10 * hop}
            held={<g transform={`translate(${mix(168, 176, hop)} ${-250 + 34 * hop + 8 * i}) rotate(${38 + 14 * hop})`} stroke={LINE} strokeWidth={5}><rect x={-7} y={-20} width={14} height={92} rx={6} fill="url(#tWood)" /><path d="M-16 -20H16L12 -58Q0 -78 -12 -58Z" fill="#fff8e4" /></g>} w1={[168, -216 + 34 * hop + 8 * i]} />
        </Set>
        <Air t={t} />
      </g>
    );
  }
  const out = pr(t, wit - 0.1, spoon + 0.1, eio), look = t > spoon - 0.1, v = fly(t, [[and, 950, 690, 1.5], [guards + 0.3, 950, 690, 1.62], [all, 950, 690, 1.4], [wit, 950, 700, 1.46], [spoon, 890, 730, 1.95], [LE(4) + 0.7, 890, 725, 2.05]]);
  const roll = (t - all + 0.2) * 520, sal = bump(t, guards - 0.25, guards + 0.7), snap = 0.1 * boing(t, guards, 4, 7);
  return (
    <g>
      <Paint />
      <Set id="roof" v={v}>
        <Glow x={1130} y={690} r={230} c="#fff6cf" o={0.6} /><Cake t={t} x={1130} y={TY} s={0.82} />
        <Frog t={t} x={1380} y={808} s={0.5} lx={-0.9} mood={look ? 'shock' : 'calm'} />
        {/* the only other thing on this roof */}
        {t > all - 0.3 && <g transform={`translate(${300 + roll} ${1052 - Math.abs(Math.sin(roll / 70)) * 34}) rotate(${roll * 0.9})`} fill="none" stroke="#a8773f" strokeWidth={4}>{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} rx={34} ry={13 + i * 4} transform={`rotate(${i * 37})`} />)}</g>}
        <Goose t={t} x={800} y={1080} s={0.98} head={[look ? 90 : 98, -338 + 14 * snap]} hats={three('blue', look ? 0.35 : 0.9)} mood={look ? 'sly' : 'stern'} turn={look ? 0 : 1} lx={t > wit && !look ? 0.9 : 0} ly={0} breathe={look ? 1 : 0.2} sq={snap * 0.5} tilt={look ? 5 : 0}
          under={out > 0 && <g><Spoon x={-150} y={mix(-20, -176, out)} s={1.05} r={-24} gleam={bump(t, spoon - 0.05, spoon + 0.55)} /></g>}
          w1={sal > 0.02 ? [mix(-10, 62, sal), mix(-110, -302, sal)] : out > 0 ? [mix(-60, -146, out), mix(-120, -190, out)] : undefined} />
      </Set>
      <Air t={t} />
    </g>
  );
};

/* 5  Five o'clock. No cake! The blue hat chases the thief, round and round the fountain. The thief has the same feet. */
const S5: React.FC<T> = ({t}) => {
  const five = wd(5, 'Five'), no = wd(5, 'No'), cake = wd(5, 'cake'), ch = wd(5, 'The') - 0.2, rnd1 = wd(5, 'round'), th = wd(5, 'The', 2) - 0.15, same = wd(5, 'same') + 0.1, ft = wd(5, 'feet');
  if (t < ch) {
    const p = pr(t, no - 0.12, no + 0.18, back), v = knock(fly(t, [[L(5) - 0.4, 640, 680, 2.0], [no - 0.3, 660, 680, 2.05], [no + 0.05, 1010, 640, 1.62], [ch, 1040, 630, 1.75]]), t, cake, 10);
    const crumb = 70 * bump(t, cake + 0.1, cake + 0.6);
    return (
      <g>
        <Paint />
        <Set id="roof" v={v}>
          <Goose t={t} x={1070} y={mix(1330, 1040, p)} s={1.05} hats={three()} full={1} cream={0.95} crumbs={1} mood="shock" turn={0} lx={t > cake + 0.25 ? 0.3 : 0} ly={t > cake + 0.25 ? 0 : 0.9} talk={0.75 * bump(t, no - 0.05, cake + 0.6)} head={[60, -340 + 18 * boing(t, cake, 3, 5)]} tilt={4 * boing(t, cake, 3, 4)} />
          <TableFront />
          <Clock t={t} x={640} y={800} s={0.62} time="5:00" ring={bump(t, five - 0.05, five + 0.7)} lx={t > no - 0.1 ? 1 : 0.2} mood={t > no ? 'shock' : 'calm'} />
          <Plate t={t} x={1080} y={TY} s={0.9} crumb={crumb} />
          <Frog t={t} x={1385} y={808} s={0.55} lx={-0.9} ly={-0.4} mood="shock" />
        </Set>
        <Air t={t} />
      </g>
    );
  }
  if (t < th) {
    // the other way round, faster and faster, until he runs behind himself
    const a = 200 - 360 * kf(t, [[ch, 0], [rnd1, 0.8], [th, 5.6]], (x) => x ** 1.5), n = t > wd(5, 'round', 2) - 0.25 ? 3 : t > rnd1 + 0.15 ? 2 : 1, v = fly(t, [[ch, 960, 750, 1.2], [th, 960, 760, 1.36]]);
    const all = [...Array(n)].map((_, i) => ({...ring(a + i * (n === 3 ? 120 : 180)), i})).sort((p, q) => p.y - q.y), one = (r: any) => (
      <Goose key={r.i} t={t + r.i * 0.07} x={r.x} y={r.y} s={r.s * 1.12} flip={r.back} go={1} pace={4} head={[150, -272]} a={r.back ? -8 : 8} mood="stern" hats={[{id: 'blue', glow: 0.7, r: -8}, {id: 'yellow', r: -9, dx: -6}, {id: 'purple', r: -10, dx: -13}]} talk={0.5} lx={0.8} />);
    return (
      <g>
        <Paint />
        <Hall t={t} v={v} behind={<g>{all.filter((r) => r.back).map(one)}</g>}>
          {[...Array(26)].map((_, i) => { const q = ring(200 - i * 13.8); return !q.back && 200 - i * 13.8 > a - 0 && <Print key={i} x={q.x} y={q.y + (i % 2) * 10} s={0.62} r={90} c="#5aa9d6" o={0.75} />; })}
          <Frog t={t} x={FX} y={762} s={0.42} lx={Math.sin((a * Math.PI) / 180 + 1.57)} ly={0.5} mood={n > 1 ? 'shock' : 'calm'} />
          {all.filter((r) => !r.back).map(one)}
        </Hall>
        <Air t={t} />
      </g>
    );
  }
  // he looks at the prints; he puts his own feet in them; he nearly works it out
  const j = cl((t - same + 0.35) / 0.35), X = mix(820, 1090, j), up = 90 * bump(t, same - 0.35, same), look = t > ft, v = knock(fly(t, [[th, 1010, 880, 1.7], [same, 1030, 870, 1.85], [LE(5) + 0.9, 1060, 830, 1.8]]), t, same, 10), bend = pr(t, th + 0.1, th + 0.5, back) * (1 - j);
  return (
    <g>
      <Paint />
      <Hall t={t} v={v}>
        {[-3, -2, -1, 0, 1, 2].map((i) => <g key={i}><Print x={1118 + i * 180} y={1082} s={1.15} r={90} c="#5aa9d6" /><Print x={1062 + i * 180} y={1064} s={1.15} r={90} c="#5aa9d6" /></g>)}
        {j >= 1 && <g opacity={cl(3 - (t - same) * 2)}><ellipse cx={1090} cy={1072} rx={mix(60, 190, pr(t, same, same + 0.5, eo))} ry={mix(10, 40, pr(t, same, same + 0.5, eo))} fill="none" stroke="#ffd02e" strokeWidth={9} /></g>}
        <Goose t={t} x={X} y={1086} s={1.05} up={up} sq={0.12 * boing(t, same, 3, 7)} head={[mix(98, 190, bend), mix(-318, -150, bend)]} tilt={mix(look ? -12 : 0, 26, bend)} hats={three('blue', 0.5)} mood={look ? 'shock' : j >= 1 ? 'shock' : 'stern'} turn={look ? 0 : 1} lx={j >= 1 && !look ? 0 : bend > 0.3 ? 0.9 : 0} ly={j >= 1 && !look ? 1 : bend > 0.3 ? 0.8 : 0} w1={look ? [66, -232] : undefined} />
      </Hall>
      <Air t={t} />
    </g>
  );
};

/* 6  Now, the purple hat. "Did you eat the cake?" says Mr Honk. "No," says Mr Honk. There is cream on his beak. "Not guilty!" says Mr Honk. */
const S6: React.FC<T> = ({t}) => {
  const did = wd(6, 'Did'), s1 = wd(6, 'says'), no = wd(6, 'No'), s2 = wd(6, 'says', 2), there = wd(6, 'There') - 0.12, cream = wd(6, 'cream'), beak = wd(6, 'beak'), not = wd(6, 'Not') - 0.12, gu = wd(6, 'guilty') + 0.12, s3 = wd(6, 'says', 3);
  const JX = 470, DX = 1420, Y = 1064;
  if (t >= there && t < not) {
    const grow = kf(t, [[there, 0.7], [cream, 0.9], [beak - 0.1, 2.3]], eio), lick = bump(t, beak - 0.02, beak + 0.34), gone = t > beak + 0.2, other = t > beak + 0.36, v = fly(t, [[there, 960, 540, 1.05], [beak, 960, 540, 1.24], [not, 960, 540, 1.28]]);
    return (
      <g>
        <Paint />
        <Set id="hall" v={v} blur={1}>
          <Goose t={t} x={720} y={1720} s={3} hats={three('purple', 0.4)} hatS={0.74} head={[72, -350]} mood={other ? 'proud' : 'shock'} turn={other ? -1 : 1} lx={other ? 0 : 0.9} ly={other ? 0 : 0.7} cream={other ? 1.5 : gone ? 0 : grow} tongue={lick > 0.05 && !other ? [mix(52, 86, lick), mix(30, 2, lick)] : undefined} talk={0.45 * lick} shut={0} shadow={false} bow={false} />
        </Set>
      </g>
    );
  }
  // one goose, two places
  const dock = (t > no - 0.32 && t < there + 1) , jp = t < did ? pr(t, did - 0.75, did - 0.3, lin) : t < there ? pr(t, no - 0.5, no - 0.06, lin) : 1, from: P = t < did ? [950, Y] : [JX, Y - 90], to: P = t < did ? [JX, Y - 90] : t < there ? [DX, Y - 40] : [JX, Y - 90];
  const pos = arc(jp, from, to, t < there ? 230 : 0), atDock = t < there && t > no - 0.2, air = jp > 0 && jp < 1;
  const v = knock(fly(t, t < there ? [[L(6) - 0.4, 950, 700, 1.35], [did - 0.7, 900, 700, 1.4], [did - 0.2, 560, 690, 1.52], [s1 + 0.5, 570, 690, 1.58], [no - 0.45, 600, 690, 1.5], [no - 0.02, 1350, 700, 1.52], [there, 1360, 700, 1.62]] : [[not, 590, 700, 1.6], [gu, 590, 700, 1.66], [LE(6) + 0.7, 600, 690, 1.74]]), t, gu, 16);
  const nay = atDock ? bump(t, no, no + 0.75) : 0, strike = t > not && t < gu ? mix(20, 74, pr(t, not, gu - 0.12)) - 74 * pr(t, gu - 0.12, gu, ei) : 0, judge = !atDock;
  const g = (
    <Goose t={t} x={pos[0]} y={pos[1]} s={1} flip={atDock || (air && t < did)} a={air ? (t < did ? -14 : 14) * Math.sin(jp * 3.14) : 0} sq={0.12 * boing(t, t < did ? did - 0.3 : no - 0.06, 3, 7)} hats={three('purple', judge ? 0.9 : 0, atDock ? {blue: {r: 0}, yellow: {dx: 4, r: 6}, purple: {dx: 10, r: 12}} : {})} shadow={!air && false}
      turn={(t > s1 && t < no - 0.5) || (t > s2 && t < there) || t > s3 ? 0 : 1} lx={(t > s1 && t < no - 0.5) || t > s3 || nay ? 0 : 0.8} head={[98 + Math.sin(t * 26) * 16 * nay, -326 + (t > did && t < s1 ? 8 * sn(t, 0.3) : 0)]} mood={atDock ? (t > s2 ? 'joy' : 'sad') : t > s3 ? 'proud' : 'stern'} cream={atDock || t > there ? (t > there ? 0.6 : 0.7) : 0.7}
      talk={(t > did && t < s1 - 0.15) || (t > no && t < no + 0.35) || (t > not && t < gu + 0.3) ? 0.45 + 0.35 * sn(t, 0.22) : 0} w1={atDock ? (t > s2 ? undefined : [150, -226]) : t > did && t < s1 ? [190, -190 + 14 * sn(t, 0.4)] : undefined} w2={atDock && t < s2 ? [200, -200] : undefined} />
  );
  return (
    <g>
      <Paint />
      <Hall t={t} v={v}>
        <Frog t={t} x={900} y={872} s={0.5} lx={atDock ? 1 : -1} mood={t > gu ? 'worry' : 'calm'} no={t > gu ? 1 : 0} /><Sparrow t={t} x={1020} y={874} s={0.7} flip={!atDock} shock={t > gu} />
        {g}
        <Desk x={JX} y={1086} s={1} /><Desk x={DX} y={1086} s={1} kind="dock" />
        <Biscuit x={640} y={832} s={0.95} b={t > gu ? pr(t, gu, gu + 0.3, eo) * 1.1 : 0} />
        {judge && t > did - 0.4 && (t < no - 0.5 || t > not) && <Hammer x={t < there ? 640 : 742} y={t < there ? 800 : 812} s={t < there ? 0.0001 : 0.66} r={strike} />}
        <Bang t={t} a={gu} x={640} y={815} r={140} />
        {t > gu && [...Array(8)].map((_, i) => { const d = t - gu; return <circle key={i} cx={640 + (rnd(i) - 0.5) * 620 * d} cy={820 - 420 * d * rnd(i * 3) + 900 * d * d} r={6} fill="#e8b468" stroke={LINE} strokeWidth={2} opacity={cl(3 - d * 3)} />; })}
      </Hall>
      <Air t={t} />
    </g>
  );
};

/* the lift with three neighbours in it, close */
const Trio: React.FC<{t: number; faces: Act[]; lean?: number; dip?: number}> = ({t, faces, lean = 0, dip = 0}) => <Kid t={t} id="lift" x={0} y={2} gh={318} faces={faces} lean={lean} dip={dip} shadow={false} />;

/* 7  "That is not fair!" says Riya. So the yellow hat makes new rules. Geese can do anything. And in the lift, everybody must honk. */
const S7: React.FC<T> = ({t}) => {
  const not = wd(7, 'not'), fair = wd(7, 'fair'), so = wd(7, 'So') - 0.2, mk = wd(7, 'makes'), W = [wd(7, 'Geese'), wd(7, 'can'), wd(7, 'do'), wd(7, 'anything')], lift = wd(7, 'And') - 0.2, horn = wd(7, 'lift'), honk = wd(7, 'honk');
  if (t < so) {
    const v = knock(fly(t, [[L(7) - 0.4, 820, 700, 1.36], [not, 800, 690, 1.42], [fair + 0.2, 860, 680, 1.5], [so, 880, 680, 1.52]]), t, fair, 10), st = pr(t, not - 0.1, not + 0.2, back);
    return (
      <g>
        <Paint />
        <Hall t={t} v={v}>
          <Kid t={t} id="riyacross" x={500} y={1066} gh={800} mood={t > fair + 0.1 ? 'sour' : 'shock'} was="sour" since={t > fair + 0.1 ? fair + 0.1 : not} lx={0.9} lean={5 * st} seed={0.2} />
          <Frog t={t} x={700} y={1080} s={0.8} lx={0.9} mood="worry" no={bump(t, not, fair + 0.6)} />
          <Goose t={t} x={1330} y={1070} s={0.98} flip hats={three(undefined, 0, {yellow: {r: -5 * st, dx: 4}, purple: {r: -9 * st, dx: 10 * st}})} head={[mix(98, 50, st), mix(-326, -300, st)]} mood={t > fair + 0.5 ? 'proud' : 'shock'} turn={t > fair + 0.5 ? 0 : 1} lx={t > fair + 0.5 ? 0.4 : 0.8} a={-5 * st} sq={0.06 * boing(t, fair, 3, 6)} cream={0.6} />
        </Hall>
        <Air t={t} />
      </g>
    );
  }
  if (t < lift) {
    const hop = W.reduce((n, a) => n + bump(t, a - 0.24, a), 0), v = knock(fly(t, [[so, 960, 700, 1.24], [mk, 960, 690, 1.3], [W[3], 960, 690, 1.36], [lift, 960, 690, 1.4]]), t, W[3], 9), S = 0.92, ty = 1086 - S * 508;
    return (
      <g>
        <Paint />
        <Hall t={t} v={v}>
          <Frog t={t} x={440} y={1080} s={0.82} lx={0.8} ly={-0.8} mood={t > W[1] ? 'shock' : 'calm'} />
          <Rules t={t} x={960} y={1086} s={S} one={[-1, -1, -1, -1]} second two={W} drop={pr(t, mk - 0.3, mk + 0.1, back)} wob={0.7 * W.reduce((n, a) => n + boing(t, a, 4, 7), 0)} />
          {W.map((a, i) => t > a && <g key={i}><Print x={[452, 1470, 520, 1410][i]} y={[690, 770, 880, 900][i]} s={1.3 * popIn(t, a, 0.2)} flat={1} r={[-24, 20, 160, -150][i]} c="#e4583f" o={0.9} /></g>)}
          <Goose t={t} x={930} y={ty} s={0.6} up={110 * hop} hats={three('yellow', 0.9)} mood={t > W[3] ? 'joy' : 'proud'} turn={t > W[3] ? 0 : 1} lx={0} go={hop > 0.05 ? 0.5 : 0} talk={t > W[3] ? 0.6 : 0} sq={0.14 * W.reduce((n, a) => n + boing(t, a, 4, 8), 0)} shadow={false} w1={t > W[3] ? [-90, -260] : undefined} w2={t > W[3] ? [190, -260] : undefined} />
        </Hall>
        <Air t={t} />
      </g>
    );
  }
  const d = pr(t, horn - 0.35, horn + 0.1, back), sq = bump(t, honk - 0.05, honk + 0.35), v = knock(fly(t, [[lift, 960, 690, 1.62], [horn, 960, 680, 1.85], [honk + 0.5, 960, 680, 2.0]]), t, honk, 10), who = [-0.2, 0, 0.2];
  return (
    <g>
      <Paint />
      <Set id="tower" v={v}>
        <Lift t={t} x={960} y={910} floor={1} sq={0.2 * boing(t, honk, 3, 6)}
          over={<g><path d={`M-52 -420V${-420 + 24 * d}`} stroke={LINE} strokeWidth={5} /><g opacity={d > 0.02 ? 1 : 0}><Horn x={-12} y={-420 + 26 * d} s={0.46 + 0.07 * sq} k={sq} r={sn(t, 0.8) * 4} /></g></g>}>
          <Trio t={t} faces={[0, 1, 2].map((i) => ({mood: (t > honk ? 'shock' : t > horn ? (i === 1 ? 'happy2' : 'worry') : 'calm') as any, was: (t > honk ? (i === 1 ? 'happy2' : 'worry') : 'calm') as any, since: t > honk ? honk : horn, lx: -who[i] * 3, ly: t > horn - 0.2 ? -1 : 0}))} dip={0.05 * Math.max(0, boing(t, honk, 3, 6))} />
        </Lift>
      </Set>
    </g>
  );
};

/* 8  Honk. Honk. Honk. One grandfather is enjoying it. */
const S8: React.FC<T> = ({t}) => {
  const H = [wd(8, 'Honk'), wd(8, 'Honk', 2), wd(8, 'Honk', 3)], one = wd(8, 'One') - 0.1, joy = wd(8, 'enjoying'), fl = 2 + H.filter((a) => t > a + 0.2).length;
  const y = H.reduce((n, a) => n + pr(t, a + 0.1, a + 0.45, eio), 0) * 278 + (t > one ? (t - one) * 420 : 0), late = t > one ? Math.floor((t - one) * 420 / 278) : 0;
  const lone = pr(t, one, one + 0.5, eio), v = knock(fly(t, [[L(8) - 0.4, 960, 690, 1.7], [one, 960, 690, 1.78], [one + 0.55, 960, 720, 2.35], [LE(8) + 0.9, 960, 720, 2.5]]), t, H[2], 8);
  const toot = (i: number) => t > H[i] - 0.05 && t < H[i] + 0.42, party = t > joy - 0.1;
  const f: Act[] = [0, 1, 2].map((i) => {
    const mine = [0, 2, 1][i];
    if (i === 1) return t > one ? {mood: 'laugh', was: 'happy', since: one, ly: 0} : toot(2) ? {mood: 'shock', was: 'happy', since: H[2] - 0.05} : {mood: 'happy2'};
    return t > one ? {mood: 'sour', was: 'calm', since: one, lx: i === 0 ? 1 : -1, ly: 0.1} : toot(mine) ? {mood: 'shock', was: 'calm', since: H[mine] - 0.05, ly: -0.2} : {mood: 'calm', was: t > H[mine] ? 'shock' : 'calm', since: H[mine] + 0.42, lx: 0};
  });
  return (
    <g>
      <Paint />
      <Set id="tower" v={v}>
        <Climb y={y} soft={t > one ? 0.4 * lone : 0} />
        <Lift t={t} x={960} y={910} floor={fl + late} sq={-0.25 * H.reduce((n, a) => n + boing(t, a, 3, 6), 0) + (t > one ? 0.1 * sn(t, 0.4) : 0)}
          over={<g><Sparrow t={t} x={0} y={-505 - (t > one ? Math.abs(sn(t, 0.8)) * 30 : 0) - 30 * H.reduce((n, a) => n + bump(t, a, a + 0.3), 0)} s={0.95} flap={t > one ? 0.6 : 0} shock /></g>}>
          <Trio t={t} faces={f} lean={t > one ? 3.2 * sn(t, 0.8) * lone : 0} dip={t > one ? 0.02 + 0.02 * sn(t, 0.4) : 0.05 * H.reduce((n, a) => n + Math.max(0, boing(t, a, 3, 7)), 0)} />
        </Lift>
        {/* notes for the only one who likes it */}
        {t > one && [0, 1, 2, 3, 4, 5].map((i) => { const p = (t * 0.75 + i / 6) % 1, d = i % 2 ? 1 : -1; return <g key={i} transform={`translate(${960 + d * (206 + 40 * p + 14 * Math.sin(p * 9))} ${800 - 250 * p}) scale(${0.9 * Math.sin(p * 3.14)}) rotate(${d * 12})`} stroke={LINE} strokeWidth={4}><path d="M8 0V-46L34 -54V-10" fill="none" strokeWidth={6} /><ellipse cx={-2} cy={2} rx={12} ry={9} fill={['#ffb52e', '#f2705c', '#c79cf0'][i % 3]} /><ellipse cx={24} cy={-8} rx={12} ry={9} fill={['#ffb52e', '#f2705c', '#c79cf0'][i % 3]} /></g>; })}
      </Set>
      <Pop t={t} a={H[0] - 0.05} b={H[0] + 0.62} x={330} y={400} s={130} c="#ffb52e" r={-9}>Honk!</Pop>
      <Pop t={t} a={H[1] - 0.05} b={H[1] + 0.62} x={1590} y={500} s={130} c="#ff8fa8" r={8}>Honk!</Pop>
      <Pop t={t} a={H[2] - 0.05} b={H[2] + 0.9} x={340} y={690} s={170} c="#9fe06a" r={-6}>Honk!</Pop>
    </g>
  );
};

/* 9  Who can stop him? The rule maker? Goose! The guard? Goose! The judge? All together now. Goose! */
const S9: React.FC<T> = ({t}) => {
  const cut = wd(9, 'The') - 0.22, G = [wd(9, 'Goose'), wd(9, 'Goose', 2), wd(9, 'Goose', 3)], Q = [wd(9, 'rule'), wd(9, 'guard'), wd(9, 'judge')], all = wd(9, 'All'), him = wd(9, 'him');
  if (t < cut) {
    const v = fly(t, [[L(9) - 0.4, 958, 660, 1.5], [him, 958, 560, 1.95], [cut, 958, 555, 2.0]]);
    return (
      <g>
        <Paint />
        <Hall t={t} v={v} big={0.9}>
          <Glow x={958} y={560} r={340} c="#fff1b8" o={0.95} /><Rays x={958} y={560} n={14} r={900} c="#fff3c0" o={0.5} a={t * 14} />
          <Goose t={t} x={920} y={764} s={0.68} hats={three()} mood="proud" turn={t > him - 0.1 ? 0 : 1} lx={0} head={[98, -336]} w1={[-40, -206]} shadow={false} breathe={2} />
        </Hall>
        {[...Array(9)].map((_, i) => <circle key={i} cx={(rnd(i) * 1900 + t * 40) % 1920} cy={1080 - ((t * 300 + rnd(i * 3) * 1080) % 1080)} r={7} fill="#e8fbff" stroke="#8fd0ee" strokeWidth={2} opacity={0.8} />)}
      </g>
    );
  }
  const HX = [790, 1090, 1390], ids: HatId[] = ['yellow', 'blue', 'purple'], REST = 850, S = 1.12, last = pr(t, G[2] - 0.12, G[2] + 0.1, back), gather = pr(t, G[2] - 0.45, G[2] - 0.12, eio);
  const up = [0, 1].map((i) => pr(t, G[i] - 0.1, G[i] + 0.1, back) * (1 - pr(t, G[i] + 0.5, G[i] + 0.7, ei)));
  const v = knock(knock(knock(fly(t, [[cut, 960, 720, 1.28], [Q[0] + 0.3, 850, 710, 1.42], [G[0] + 0.55, 850, 710, 1.45], [Q[1], 960, 710, 1.4], [G[1] + 0.5, 960, 710, 1.44], [Q[2], 1060, 710, 1.4], [all, 1000, 690, 1.24], [G[2] + 0.1, 990, 690, 1.2], [LE(9) + 0.7, 990, 690, 1.22]]), t, G[0], 9), t, G[1], 9), t, G[2], 20);
  const asked = (i: number) => t > Q[i] - 0.1 && t < G[i] - 0.1 && (i < 2 || t < all), drum = t > all && t < G[2] - 0.1 ? 1 : 0, gx = HX[1];
  const hatAt = (i: number) => {
    const hy = i < 2 ? 960 - 235 * up[i] : 2000, y = Math.min(REST - 5 * Math.abs(Math.sin(t * 26 + i)) * drum, hy - 36 * S - 0);
    return [HX[i] + (asked(i) ? 0 : 0), y] as P;
  };
  const big = (n: number) => { const p = spot(v, ...([n < 2 ? HX[n] : HX[1], n < 2 ? 560 : 430] as P)); return p; };
  const fin = t > G[2] - 0.12;
  return (
    <g>
      <Paint />
      <Hall t={t} v={v}>
        {ids.map((id, i) => asked(i) && <Glow key={id} x={HX[i]} y={800} r={230} c={['#ffe983', '#a9d8ff', '#e0b8ff'][i]} o={0.95} />)}
        {/* who is under the hat? */}
        {[0, 1].map((i) => up[i] > 0.01 && (
          <g key={i} transform={`translate(${HX[i]} ${960 - 235 * up[i]})`}><path d="M0 20V330" stroke={LINE} strokeWidth={58} /><path d="M0 20V330" stroke="#fbfaff" strokeWidth={46} /><g transform={`scale(${S})`}><GHead t={t} mood={i ? 'proud' : 'joy'} turn={i ? 1 : 0} lx={0} talk={i ? 0.3 : 0.7} bald /></g></g>
        ))}
        {fin && <g><Glow x={gx} y={620} r={420} c="#fff1b8" o={last} /><g transform={`translate(${gx} ${990 - 350 * last})`}><path d="M0 20V430" stroke={LINE} strokeWidth={62} /><path d="M0 20V430" stroke="#fbfaff" strokeWidth={50} /><g transform={`scale(${S * 1.15}) rotate(${3 * boing(t, G[2], 2, 3)})`}><GHead t={t} mood="joy" turn={0} talk={1} hats={three()} hatS={0.86} /></g></g></g>}
        {!fin && ids.map((id, i) => { const [hx, hy] = hatAt(i), mid = gather; return <g key={id} transform={`translate(${mix(hx, HX[1], mid)} ${mix(hy, REST, mid) - (i === 0 ? 60 : i === 2 ? 130 : 0) * mid - 26 * bump(t, Q[i] - 0.1, Q[i] + 0.25)}) scale(${S * 0.84}) rotate(${drum * 4 * Math.sin(t * 30 + i * 2)})`}><Hat t={t + i} id={id} glow={0} /></g>; })}
        <Hedge t={t} x={1090} y={1086} w={960} h={210} rustle={Math.max(drum, bump(t, G[0] - 0.4, G[0] + 0.2), bump(t, G[1] - 0.4, G[1] + 0.2))} />
        <Kid t={t} id="riyacross" x={360} y={1080} gh={820} mood={t > G[2] - 0.1 ? 'laugh' : t > G[0] - 0.05 && t < G[0] + 0.6 || t > G[1] - 0.05 && t < G[1] + 0.6 ? 'shock' : 'sour'} was="sour" since={t > G[2] - 0.1 ? G[2] - 0.1 : t > G[1] - 0.05 ? G[1] - 0.05 : G[0] - 0.05} lx={0.9} lean={Q.reduce((n, a) => n + 5 * bump(t, a - 0.15, a + 0.55), 0)} />
        <Frog t={t} x={1540} y={1090} s={0.85} lx={-0.8} ly={-0.5} mood={drum ? 'joy' : t > G[2] ? 'joy' : 'calm'} up={drum * 26 * Math.abs(Math.sin(t * 9)) + 40 * bump(t, G[2], G[2] + 0.5)} />
        <Confetti t={t} a={G[2]} x={1090} y={640} n={60} v={1000} life={1.6} />
      </Hall>
      <Pop t={t} a={G[0] - 0.06} b={G[0] + 0.62} x={big(0)[0]} y={big(0)[1] - 60} s={140} c="#ffb52e" r={-5}>Goose!</Pop>
      <Pop t={t} a={G[1] - 0.06} b={G[1] + 0.62} x={big(1)[0]} y={big(1)[1] - 60} s={140} c="#6fb6ff" r={5}>Goose!</Pop>
      <Pop t={t} a={G[2] - 0.06} b={LE(9) + 0.35} x={1545} y={330} s={170} c="#c98bff" r={6}>Goose!</Pop>
      <Air t={t} />
    </g>
  );
};

/* 10  "Nobody should wear all three," says Riya. The hats lean left. They lean right. Flop. */
const S10: React.FC<T> = ({t}) => {
  const three3 = wd(10, 'three'), cut = wd(10, 'The') - 0.2, left = wd(10, 'left'), right = wd(10, 'right'), flop = wd(10, 'Flop') + 0.06;
  if (t < cut) {
    const v = fly(t, [[L(10) - 0.4, 900, 620, 1.3], [three3, 860, 600, 1.42], [cut, 860, 600, 1.46]]);
    return (
      <g>
        <Paint />
        <Set id="hall" v={v} blur={0.75}>
          <Goose t={t} x={1370} y={1040} s={0.86} flip hats={three(undefined, 0, {yellow: {r: 3 * sn(t, 1.3), dx: 3 * sn(t, 1.3)}, purple: {r: 7 * sn(t, 1.3), dx: 9 * sn(t, 1.3)}})} mood="proud" lx={0.8} head={[98, -316]} />
          <Kid t={t} id="riyacross" x={520} y={1390} gh={1330} mood={t > three3 ? 'sour' : 'worry'} was="worry" since={three3} lx={t > wd(10, 'says') - 0.1 ? 0 : 0.8} lean={2 * bump(t, wd(10, 'Nobody'), three3 + 0.4)} seed={0.3} />
        </Set>
        <Air t={t} />
      </g>
    );
  }
  const lean = kf(t, [[cut, 0], [left - 0.15, -1], [left + 0.05, -5], [left + 0.45, -4.4], [right - 0.1, 3], [right + 0.12, 6.4], [flop - 0.1, 7]], eio), wait = t > right + 0.2 && t < flop, F = t - flop, down = pr(t, flop, flop + 0.3, ei), s = 0.98;
  const v = knock(fly(t, [[cut, 960, 690, 1.18], [left, 960, 690, 1.22], [right, 960, 690, 1.24], [flop, 960, 690, 1.3], [flop + 0.3, 960, 720, 1.3], [LE(10) + 0.7, 960, 730, 1.36]]), t, flop + 0.28, 26);
  const land = F > 0.3, X = 940;
  const spots: P[] = [[1190, 1070], [1360, 1040], [1530, 1075]], ord: HatId[] = ['blue', 'yellow', 'purple'], sty = Math.abs(lean) * 0.6;
  return (
    <g>
      <Paint />
      <Hall t={t} v={v}>
        <Kid t={t} id="riyathink" x={330} y={1010} gh={tall(1010) * 1.05} mood={F > 0 ? 'laugh' : wait ? 'worry' : 'calm'} was={F > 0 ? 'worry' : 'calm'} since={F > 0 ? flop : right + 0.2} lx={0.9} />
        <Frog t={t} x={560} y={1078} s={0.8} lx={cl(0.6 + lean * 0.05, -1, 1)} ly={-0.8} mood={F > 0 ? 'shock' : 'worry'} up={30 * bump(t, flop + 0.28, flop + 0.6)} />
        {!land ? (
          <Goose t={t} x={X + lean * 3} y={1064} s={s} a={lean * 1.3 + 86 * down} up={90 * bump(t, flop, flop + 0.3)} head={[98 + lean * 6, -316 + sty * 3]} tilt={lean * 1.6} lean={lean} hats={F > 0 ? [] : three(undefined, 0, {blue: {}, yellow: {r: lean * 0.8}, purple: {r: lean * 1.4}})} hatS={0.92} mood={F > 0 ? 'shock' : wait ? 'shock' : 'strain'} turn={wait ? 0 : 1} lx={wait ? 0 : lean * 0.15} talk={wait && t > flop - 0.36 && t < flop - 0.12 ? 0.4 : 0} go={wait ? 0 : 0.3} pace={1.6}
            w1={[-30 - 30 * sn(t, 0.36), -196 - 20 * sn(t, 0.3)]} w2={[180, -196 + 24 * sn(t, 0.33)]} />
        ) : (
          // flat on his back, feet up
          <Goose t={t} x={X + 150} y={1072} s={s} a={180} up={196 * s} head={[250, -186]} path="M60 -128C110 -170 170 -196 246 -188" tilt={0} turn={1} mood="dizzy" talk={0.4} go={0.25} pace={2.2} shadow={false} sq={0.1 * boing(t, flop + 0.3, 3, 6)} />
        )}
        {F > 0 && ord.map((id, i) => { const p = cl(F / 0.62), q = arc(p, [X + 130, 560 - i * 56], spots[i], 60 + i * 40); return <g key={id} transform={`translate(${q[0]} ${q[1]}) rotate(${p < 1 ? p * (360 + 0 * i) : 0}) scale(${0.92 * s})`}><Hat t={t} id={id} /></g>; })}
        <Bang t={t} a={flop + 0.28} x={X + 120} y={1000} r={200} n={14} />
        {land && <Dizzy t={t} x={X + 150 - 250 * s} y={1000} r={80} />}
        {F > 0 && F < 1.2 && [...Array(9)].map((_, i) => <path key={i} d="M0 0Q14 -18 34 -14Q24 6 0 0Z" fill="#fff" stroke={LINE} strokeWidth={3} transform={`translate(${X + 100 + (rnd(i) - 0.5) * 700 * eo(cl(F / 0.8))} ${860 - 200 * rnd(i * 3) * eo(cl(F / 0.6)) + F * F * 90}) rotate(${F * 200 * (rnd(i * 5) - 0.5)})`} />)}
      </Hall>
      <Pop t={t} a={flop - 0.38} b={flop - 0.02} x={spot(v, 1330, 560)[0]} y={spot(v, 1330, 600)[1]} s={58} c="#ffb52e">Honk?</Pop>
      <Pop t={t} a={flop + 0.24} b={LE(10) + 0.65} x={600} y={300} s={190} c="#ff8a5c" r={-6}>Flop!</Pop>
      <Air t={t} />
    </g>
  );
};

/** the wide yellow hat that a whole team wears together: x,y,gh as for the team */
const TeamHat: React.FC<{t: number; x: number; y: number; gh: number; w: number; r?: number; up?: number}> = ({t, x, y, gh, w, r = 0, up = 0}) => { const k = (gh / 1310) * 0.93; return <g transform={`translate(${x - 6 * k} ${y - 944 * k - up}) rotate(${r}) scale(${2.02 * k})`}><Hat t={t} id="yellow" w={w} sw={3.6} /></g>; };
const WIDE = 3.05;

/* 11  So they share them out. Everybody votes for a team to wear yellow. Zubin gets the blue hat, and Meenal gets the purple. */
const S11: React.FC<T> = ({t}) => {
  const share = wd(11, 'share'), ev = wd(11, 'Everybody'), votes = wd(11, 'votes'), yel = wd(11, 'yellow') + 0.05, zu = wd(11, 'Zubin') - 0.2, blue = wd(11, 'blue') + 0.05, me = wd(11, 'and') - 0.12, pur = wd(11, 'purple') + 0.05;
  const Y = 1076, GH = 720, TX = 480, ZX = 1090, MX = 1500;
  const v = knock(knock(knock(fly(t, [[L(11) - 0.4, 960, 800, 1.3], [share, 960, 780, 1.24], [ev, 900, 740, 1.2], [votes, 700, 700, 1.36], [yel + 0.3, 620, 680, 1.5], [zu, 640, 680, 1.52], [zu + 0.45, 1090, 680, 1.86], [me, 1090, 670, 1.95], [me + 0.45, 1480, 670, 1.86], [LE(11) + 0.8, 1490, 670, 1.95]]), t, yel, 8), t, blue, 7), t, pur, 7);
  const roll = (from: number, to: number, a: number) => { const p = pr(t, a, a + 0.8, eo); return {x: mix(from, to, p), r: (1 - p) * (from < to ? -540 : 540)}; };
  const hy = roll(940, TX, L(11) - 0.3), hb = roll(960, ZX, L(11) - 0.2), hp = roll(980, MX, L(11) - 0.1);
  const looks = t < ev, fly1 = pr(t, votes + 0.45, yel - 0.12, eio), w = mix(1, WIDE, pr(t, yel - 0.16, yel + 0.2, back)), on = t > yel - 0.12, k = (GH / 1310) * 0.93;
  const lift = (a: number, X: number, id: HatId, h: {x: number; r: number}, top: number) => { const p = cl((t - a + 0.5) / 0.5); if (p >= 1) return null; const q = arc(p, [h.x, Y - 12], [X, top], 130); return <g transform={`translate(${q[0]} ${q[1]}) rotate(${h.r + 360 * eio(p)}) scale(${mix(0.92, 1.92 * 0.8 * GH / 1310, p)})`}><Hat t={t} id={id} /></g>; };
  const zt = at('zubinready', ZX, Y, GH, 352, 104)[1], mt = at('meenalready', MX, Y, GH, 364, 92)[1];
  return (
    <g>
      <Paint />
      <Hall t={t} v={v}>
        <g opacity={0.98}><Goose t={t} x={830} y={985} s={0.5} a={180} up={98} head={[250, -186]} path="M60 -128C110 -170 170 -196 246 -188" mood={t > yel ? 'sad' : 'dizzy'} go={0.15} pace={1} shadow={false} /></g>
        <Kid t={t} id="team" x={TX} y={Y} gh={GH} faces={[0, 1, 2, 3].map((i) => ({mood: on ? (i % 2 ? 'laugh' : 'happy') : looks ? 'shock' : 'happy2', was: on ? 'happy2' : 'calm', since: on ? yel : share - 0.3, lx: looks ? 0 : on ? 0 : cl((960 - TX) / 900), ly: looks ? 1 : on ? -0.6 : 0}))} dip={0.03 * Math.max(0, boing(t, yel, 3, 5))} />
        {!on ? <g transform={`translate(${mix(hy.x, TX, fly1)} ${mix(Y - 8, Y - 944 * k, fly1) - 190 * Math.sin(fly1 * 3.14)}) rotate(${hy.r + 360 * fly1}) scale(${mix(0.92, 2.02 * k, fly1)})`}><Hat t={t} id="yellow" /></g> : <TeamHat t={t} x={TX} y={Y} gh={GH} w={w} />}
        <Kid t={t} id="zubinready" x={ZX} y={Y} gh={GH} mood={t > blue ? 'happy' : looks ? 'shock' : 'happy2'} was={t > blue ? 'shock' : 'calm'} since={t > blue ? blue : share - 0.2} ly={looks ? 1 : t > zu && t < blue ? -1 : 0} lx={!looks && t < zu ? -0.8 : 0} hat={t > blue ? 'blue' : undefined} dip={0.05 * Math.max(0, boing(t, blue, 3, 6))} seed={0.1} />
        {t <= blue && lift(blue, ZX, 'blue', hb, zt)}
        <Kid t={t} id="meenalready" x={MX} y={Y} gh={GH} mood={t > pur ? 'happy2' : looks ? 'shock' : 'calm'} was="calm" since={t > pur ? pur : share - 0.1} ly={looks ? 1 : t > me && t < pur ? -1 : 0} lx={!looks && t < me ? -0.8 : 0} hat={t > pur ? 'purple' : undefined} dip={0.05 * Math.max(0, boing(t, pur, 3, 6))} seed={0.8} />
        {t <= pur && lift(pur, MX, 'purple', hp, mt)}
        <Bang t={t} a={yel} x={TX} y={600} r={260} n={14} /><Bang t={t} a={blue} x={ZX} y={zt} r={130} /><Bang t={t} a={pur} x={MX} y={mt} r={130} />
      </Hall>
      {/* hands go up all over the hall */}
      {t > votes - 0.3 && t < zu + 0.4 && [...Array(9)].map((_, i) => { const a = votes - 0.18 + rnd(i * 3) * 0.3, p = pr(t, a, a + 0.3, back) * (1 - pr(t, zu - 0.15, zu + 0.25, ei)); return <Vote key={i} x={110 + i * 214 + rnd(i) * 40} y={1290 - 220 * p + (i % 2) * 34} s={0.92} c={['#f2705c', '#5fa8e0', '#fff4d8', '#c79cf0', '#8fd04a'][i % 5]} skin={['#cf8e61', '#b0704a', '#dda27a'][i % 3]} r={(rnd(i * 7) - 0.5) * 16 + sn(t, 1.4, i * 0.2) * 3} flip={i % 2 === 1} />; })}
      <Air t={t} />
    </g>
  );
};

/* 12  But what about a real country? The legislature makes the laws. The executive puts them into action. And the judiciary, the courts, decides if a law has been broken. These are the three organs of government. */
const S12: React.FC<T> = ({t}) => {
  const real = wd(12, 'real'), leg = wd(12, 'legislature'), laws = wd(12, 'laws'), ex = wd(12, 'executive'), act = wd(12, 'action'), ju = wd(12, 'judiciary'), courts = wd(12, 'courts'), dec = wd(12, 'decides'), br = wd(12, 'broken'), these = wd(12, 'These'), th = wd(12, 'three');
  const X = [588, 965, 1342], S = 2.3, HY = 792, z = 2.15, ry = [870, 912, 870];
  const v = fly(t, [[L(12) - 0.4, 965, 560, 1.7], [real - 0.35, 965, 600, 1.45], [real + 0.3, 965, 690, 1.2], [leg - 0.35, 965, 690, 1.22], [leg + 0.3, X[0], 735, z], [ex - 0.35, X[0], 735, z + 0.08], [ex + 0.2, X[1], 745, z], [ju - 0.4, X[1], 745, z + 0.08], [ju + 0.25, X[2], 735, z], [these - 0.35, X[2], 735, z + 0.12], [these + 0.45, 965, 690, 1.24], [LE(12) + 0.8, 965, 690, 1.3]]);
  const grow = [0, 1, 2].map((i) => S * popIn(t, real - 0.15 + i * 0.13, 0.5) * (1 + 0.04 * bump(t, th + i * 0.16, th + 0.3 + i * 0.16))), peek = pr(t, these + 0.5, these + 1, back);
  return (
    <g>
      <Paint />
      <Set id="roof" v={v}>
        <Goose t={t} x={1640} y={1090} s={0.8} flip head={[mix(98, 140, peek), -300]} mood={t > these ? 'sad' : 'proud'} lx={0.9} ly={-0.3} />
        {[0, 1, 2].map((i) => <Glow key={i} x={X[i]} y={640} r={230} c={['#ffe983', '#a9d8ff', '#e0b8ff'][i]} o={0.7 * cl(grow[i] / S)} />)}
        <HatHouse t={t} id="yellow" x={X[0]} y={HY} s={grow[0]} open={pr(t, leg - 0.1, leg + 0.3)} p={cl((t - leg) / (ex - leg - 0.4))} />
        <HatHouse t={t} id="blue" x={X[1]} y={HY} s={grow[1]} open={pr(t, ex - 0.1, ex + 0.3)} p={cl((t - ex) / (ju - ex - 0.3))} />
        <HatHouse t={t} id="purple" x={X[2]} y={HY} s={grow[2]} open={pr(t, ju - 0.1, ju + 0.3)} p={cl((t - courts) / (br + 0.3 - courts))} />
        {/* the law goes from hall to hall */}
        {[[ex - 0.2, 0, act - 0.6], [ju - 0.1, 1, ju + 0.75]].map(([a, i, b]) => t > a && t < b && (() => { const p = pr(t, a, a + 0.6, eio), q = arc(p, [X[i], 540], [X[i + 1], 600], 40); return <Scroll key={i} x={q[0]} y={q[1]} s={0.62 * (1 - pr(t, b - 0.25, b, ei))} r={sn(t, 1.2) * 8} />; })())}
        <Ribbon t={t} a={leg - 0.08} x={X[0]} y={ry[0]} s={47} c="#c77d0a">Legislature</Ribbon>
        <Ribbon t={t} a={ex - 0.08} x={X[1]} y={ry[1]} s={47} c="#1f62bd">Executive</Ribbon>
        <Ribbon t={t} a={ju - 0.08} x={X[2]} y={ry[2]} s={47} c="#7a3cb8">Judiciary</Ribbon>
        <Frog t={t} x={776} y={812} s={0.42} lx={t < ex ? -0.8 : 0.9} ly={-0.3} mood={t > these ? 'joy' : 'calm'} />
      </Set>
      <Air t={t} />
    </g>
  );
};

/* 13  They work together, but are kept separate. So if one goes too far, another can pull it back. This is called checks and balances. */
const S13: React.FC<T> = ({t}) => {
  const work = wd(13, 'work'), tog = wd(13, 'together'), kept = wd(13, 'kept'), sep = wd(13, 'separate'), one = wd(13, 'one'), far = wd(13, 'far'), ano = wd(13, 'another'), pull = wd(13, 'pull'), chk = wd(13, 'checks'), bal = wd(13, 'balances');
  const slide = kf(t, [[one, 0], [far + 0.35, 1], [pull - 0.12, 1.04]], eio) * (t > pull ? 1 - pr(t, pull, pull + 0.24, ei) : 1), strain = t > far && t < pull ? 1 : 0, back1 = boing(t, pull + 0.24, 2.6, 5);
  const Y: P = [590 - 350 * slide + 26 * back1, 1040], B: P = [940 - 60 * slide * (t < pull ? 1 : 0) + strain * Math.sin(t * 50) * 3, 1074], R: P = [1290 - 70 * slide * (t < pull ? 1 : 0) + strain * Math.sin(t * 46 + 1) * 3, 1040], s = 1.42;
  const v = knock(fly(t, [[L(13) - 0.4, 940, 760, 1.4], [tog, 940, 760, 1.46], [one, 940, 760, 1.4], [far + 0.2, 760, 760, 1.26], [pull - 0.1, 740, 760, 1.3], [pull + 0.3, 940, 740, 1.4], [chk - 0.5, 950, 680, 1.2], [LE(13) + 0.8, 950, 680, 1.22]]), t, pull + 0.24, 22);
  // they work together: a law goes hand to hand
  const T0 = [work - 0.25, work + 0.15, work + 0.55, work + 0.95], P3: P[] = [[590, 860], [940, 890], [1290, 860]], leg = T0.findIndex((a, i) => i < 3 && t >= a && t < T0[i + 1]), hopAt = (i: number) => 50 * bump(t, T0[i] - 0.1, T0[i] + 0.25) + 34 * bump(t, chk + i * 0.14, chk + 0.32 + i * 0.14) + 30 * bump(t, bal + i * 0.1, bal + 0.3 + i * 0.1);
  const mat = [0, 1, 2].map((i) => popIn(t, kept + i * 0.13)), push = 0.1 * boing(t, sep, 3, 6);
  const face = (i: number): HMood => (t > pull + 0.2 ? (i === 0 && t < pull + 0.9 ? 'shock' : 'joy') : strain ? (i === 0 ? 'proud' : 'worry') : t > one ? (i === 0 ? 'proud' : 'shock') : t < sep ? 'joy' : 'calm');
  return (
    <g>
      <Paint />
      <Hall t={t} v={v} big={0.7 * pr(t, chk, chk + 0.4)}>
        {[[590, 1046, '#ffe08a'], [940, 1080, '#a9d3fb'], [1290, 1046, '#dcbcf7']].map(([x, y, c]: any, i) => mat[i] > 0 && <g key={i} transform={`translate(${x} ${y}) scale(${mat[i]})`}><ellipse rx={150} ry={26} fill={c} stroke={LINE} strokeWidth={5} /><ellipse rx={126} ry={19} fill="none" stroke="#fffdf6" strokeWidth={4} strokeDasharray="14 9" /></g>)}
        <Pot t={t} x={180} y={1010} s={0.9} tip={t > far + 0.15 && t < pull + 0.4 ? -18 : 0} />
        <Spring A={[Y[0] + 84, Y[1] - 20]} B={[B[0] - 100, B[1] - 34]} n={9} r={mix(24, 13, cl(slide))} />
        <Spring A={[B[0] + 108, B[1] - 34]} B={[R[0] - 100, R[1] - 20]} n={7} r={24} />
        <HatGuy t={t} id="purple" x={R[0]} y={R[1]} s={s} face={face(2)} lx={slide > 0.05 || strain ? -1 : 0} up={hopAt(2)} r={-7 * strain} sq={push} />
        <HatGuy t={t} id="yellow" x={Y[0]} y={Y[1]} s={s} face={face(0)} lx={t > one && t < pull ? -1 : 0} up={hopAt(0) + (t > one && t < far + 0.3 ? 16 * Math.abs(Math.sin(t * 13)) : 0) + 70 * bump(t, pull, pull + 0.24)} r={t > pull && t < pull + 0.24 ? 30 : -5 * slide} sq={0.2 * back1 + push} />
        <HatGuy t={t} id="blue" x={B[0]} y={B[1]} s={s} face={face(1)} lx={slide > 0.05 || strain ? -1 : 0} up={hopAt(1)} r={9 * strain} sq={push} />
        {leg >= 0 && (() => { const p = cl((t - T0[leg]) / 0.4), q = arc(p, P3[leg], P3[(leg + 1) % 3], 90); return <Scroll x={q[0]} y={q[1]} s={0.72} r={p * 360} />; })()}
        <Bang t={t} a={pull + 0.22} x={590} y={980} r={170} />
        <Frog t={t} x={1500} y={1086} s={0.85} lx={-0.9} mood={strain ? 'shock' : 'joy'} up={26 * bump(t, bal, bal + 0.3)} />
        <Cloth t={t} a={chk - 0.35} x={958} y={396} w={1000} s={92}>Checks and balances</Cloth>
      </Hall>
      <Air t={t} />
    </g>
  );
};

/* 14  So Meenal checks the rule about geese. Is it fair to everybody? No. Out it goes. Splash! */
const S14: React.FC<T> = ({t}) => {
  const chk = wd(14, 'checks'), rule = wd(14, 'rule'), is = wd(14, 'Is') - 0.2, no = wd(14, 'No') - 0.18, nn = wd(14, 'No'), out = wd(14, 'Out'), goes = wd(14, 'goes'), cut = wd(14, 'goes') + 0.3, spl = wd(14, 'Splash');
  const B = {x: 1080, y: 1086, s: 1.04}, MX = 530, GH = 760, before = [-1, -1, -1, -1];
  if (t >= is && t < no) {
    const v = fly(t, [[is, 960, 720, 1.24], [no, 960, 710, 1.34]]), f = wd(14, 'fair'), e = wd(14, 'everybody');
    return (
      <g>
        <Paint />
        <Hall t={t} v={v}>
          <Kid t={t} id="team" x={900} y={1070} gh={740} faces={[0, 1, 2, 3].map((i) => ({mood: t > e + i * 0.1 ? 'sour' : 'worry', was: 'worry', since: e + i * 0.1, lx: [0.7, 0.4, -0.4, -0.7][i], ly: -0.1}))} lean={1.6 * sn(t, 0.55) * bump(t, e, no + 0.4)} />
          <TeamHat t={t} x={900} y={1070} gh={740} w={WIDE} r={1.6 * sn(t, 0.55)} />
          <Kid t={t} id="riyacross" x={420} y={1080} gh={760} mood="sour" lx={0.4} seed={0.4} lean={2 * bump(t, f, e)} />
          <Frog t={t} x={1340} y={1080} s={1} mood="worry" no={t > e ? 1 : 0} lx={-0.4} /><Sparrow t={t} x={1470} y={1080} s={1.1} flip shock={t > e} />
        </Hall>
        <Air t={t} />
      </g>
    );
  }
  if (t >= cut) {
    const d = t - spl, p = cl((t - cut) / (spl - cut)), q = arc(p, [300, 560], [1082, 640], 210), v = knock(fly(t, [[cut, 980, 700, 1.62], [spl, 1000, 690, 1.7], [LE(14) + 0.8, 1000, 700, 1.8]]), t, spl, 26), hit = d > 0, sink = hit ? 70 * bump(t, spl, spl + 0.35) : 0;
    return (
      <g>
        <Paint />
        <Hall t={t} v={v} big={hit ? 1 - cl(d / 1.2) : 0}>
          {/* he thinks that the fountain is his now */}
          <Goose t={t} x={1100} y={905 + sink} s={0.62} flip sit shadow={false} mood={hit ? 'dizzy' : 'joy'} head={[70, hit ? -250 + 60 * Math.max(0, boing(t, spl, 2.5, 5)) : -318]} turn={hit ? 0 : 1} tilt={hit ? 12 : -14} />
          <Rim />
          {!hit && <g transform={`translate(${q[0]} ${q[1]}) rotate(${p * 720 - 24}) scale(.7)`}><RuleTwo t={t} times={before} /></g>}
          {/* it lands face down */}
          {hit && <g transform={`translate(1050 ${mix(700, 846, cl(d / 0.3)) + 5 * sn(t, 1.1)}) rotate(${mix(-24, -4, cl(d / 0.3)) + 2 * sn(t, 1.4)}) scale(.5 .3)`}><rect x={-360} y={-64} width={720} height={128} rx={18} fill="#9b372f" stroke={LINE} strokeWidth={10} /><path d="M-320 -20H300M-300 24H320" stroke="#7a2821" strokeWidth={7} opacity={0.6} /></g>}
          {hit && <Splash t={t} a={spl} x={1060} y={850} n={46} v={1050} r={15} />}{hit && <Splash t={t} a={spl + 0.05} x={960} y={852} n={24} v={700} r={11} />}
          {hit && <Frog t={t} x={900} y={mix(870, 828, cl(d / 0.4)) + 5 * sn(t, 1.1)} s={0.5} mood="joy" up={60 * bump(t, spl, spl + 0.4)} />}
          {hit && <Dizzy t={t} x={1070} y={700} r={58} o={cl(d * 4 - 1)} />}
        </Hall>
        <Pop t={t} a={spl - 0.04} b={LE(14) + 0.6} x={480} y={310} s={180} c="#5cc4f2" r={-7}>Splash!</Pop>
      </g>
    );
  }
  const late = t >= no, tip = t > out - 0.12, fl = cl((t - out - 0.05) / 0.6), MY = 1086;
  const v = late ? knock(fly(t, [[no, 640, 640, 1.8], [nn + 0.5, 640, 640, 1.86], [out, 800, 660, 1.6], [cut, 820, 640, 1.56]]), t, out + 0.05, 12) : fly(t, [[L(14) - 0.4, 860, 700, 1.3], [chk, 860, 700, 1.36], [rule + 0.4, 980, 710, 1.6], [is, 985, 710, 1.64]]);
  return (
    <g>
      <Paint />
      <Hall t={t} v={v}>
        <Goose t={t} x={1640} y={1080} s={0.86} flip mood={late ? 'shock' : 'joy'} head={[98 + 8 * sn(t, 0.9), -320]} lx={0.9} />
        <Rules t={t} x={B.x} y={B.y} s={B.s} one={before} second={!tip || fl <= 0} two={before} wob={tip ? 1.4 * boing(t, out, 3, 5) : 0} />
        {!late && t > rule - 0.1 && <rect x={B.x - 392} y={B.y - 312 - 84} width={784} height={168} rx={30} fill="none" stroke="#ffd02e" strokeWidth={9} opacity={0.6 + 0.4 * sn(t, 0.5)} />}
        <Kid t={t} id={tip ? 'meenaltip' : late ? 'meenalready' : 'meenallisten'} x={tip ? MX : late ? MX : MX + 20} y={MY} gh={GH} mood={late ? (tip ? 'happy2' : 'sour') : 'calm'} was="calm" since={late ? (tip ? out : nn - 0.1) : 0} lx={late && !tip ? 0 : 0.8} ly={late ? 0 : -0.1} hat="purple" lean={tip ? 4 * bump(t, out - 0.12, out + 0.5) : late ? 2.4 * Math.sin((t - nn) * 17) * bump(t, nn, nn + 0.6) : 0} seed={0.7} />
        {tip && fl > 0 && fl < 1 && <g transform={`translate(${mix(B.x, B.x + 620, fl)} ${B.y - 312 - 700 * fl}) rotate(${fl * 300}) scale(${B.s})`}><RuleTwo t={t} times={before} /></g>}
        <Bang t={t} a={out + 0.03} x={690} y={B.y - 312} r={110} />
      </Hall>
      <Air t={t} />
    </g>
  );
};

/* 15  Then Zubin finds the spoon. Mr Honk tells his side. But this time, Meenal decides. Guilty! He must bake a new cake. */
const S15: React.FC<T> = ({t}) => {
  const zu = wd(15, 'Zubin'), finds = wd(15, 'finds'), sp = wd(15, 'spoon'), tells = wd(15, 'Mr') - 0.2, but = wd(15, 'But') - 0.15, dec = wd(15, 'decides'), gu = wd(15, 'Guilty') - 0.1, kit = wd(15, 'He') - 0.25, bake = wd(15, 'bake'), nw = wd(15, 'new'), cake = wd(15, 'cake');
  if (t < tells) {
    const v = fly(t, [[L(15) - 0.4, 1000, 690, 1.3], [finds, 1010, 680, 1.36], [sp + 0.1, 960, 620, 1.62], [tells, 955, 615, 1.68]]), X = 1200, GH = 900, up = t > finds - 0.1, h = at('zubinspoon', X, 1100, GH, 138, 60);
    return (
      <g>
        <Paint />
        <Set id="roof" v={v}>
          <Goose t={t} x={560} y={1050} s={0.86} mood={up ? 'shock' : 'proud'} lx={up ? 0.9 : -0.6} ly={-0.4} head={[98, mix(-318, -230, pr(t, sp, sp + 0.3, back))]} cream={0.6} />
          <TableFront />
          <Plate t={t} x={830} y={TY} s={0.84} /><Frog t={t} x={690} y={806} s={0.5} lx={0.9} ly={-0.6} mood={up ? 'shock' : 'calm'} />
          <Kid t={t} id={up ? 'zubinspoon' : 'zubinready'} x={X} y={1100} gh={GH} mood={up ? 'sly' : 'calm'} was="calm" since={finds} lx={up ? -0.6 : -0.7} ly={up ? -0.2 : 0.8} hat="blue" dip={up ? 0.05 * Math.max(0, boing(t, finds - 0.1, 3, 6)) : 0.02} />
          {up && <path d="M0 -44Q4 -4 44 0Q4 4 0 44Q-4 4 -44 0Q-4 -4 0 -44Z" transform={`translate(${h[0] + 8} ${h[1] - 12}) scale(${1.5 * bump(t, sp - 0.1, sp + 0.6)}) rotate(${t * 60})`} fill="#fff" />}
        </Set>
        <Air t={t} />
      </g>
    );
  }
  if (t < but) {
    const v = fly(t, [[tells, 900, 690, 1.34], [but, 880, 670, 1.5]]), k = 0.5 + 0.5 * sn(t, 0.5);
    return (
      <g>
        <Paint />
        <Hall t={t} v={v}>
          <Kid t={t} id="meenallisten" x={1330} y={1080} gh={820} flip mood="calm" lx={-0.9} hat="purple" seed={0.7} />
          <Frog t={t} x={1110} y={1084} s={0.8} lx={-0.9} mood="worry" />
          <Goose t={t} x={640} y={1010} s={1.05} mood="sad" lx={0.7} ly={-0.7} head={[104, -322 + 10 * sn(t, 0.5)]} tilt={-9} talk={0.4 + 0.4 * sn(t, 0.27)} w1={[mix(110, 160, k), mix(-190, -236, k)]} w2={[mix(210, 180, k), mix(-190, -236, k)]} />
          {/* a flood of tears */}
          {[...Array(14)].map((_, i) => { const p = (t * 1.5 + i / 14) % 1, d = i % 2 ? 1 : -0.7; return <path key={i} d="M0 -10Q9 3 0 9Q-9 3 0 -10Z" transform={`translate(${640 + 1.05 * 120 + d * (30 + 190 * p)} ${1010 - 1.05 * 345 - 120 * p + 330 * p * p}) scale(1.4)`} fill="#bfe9f8" stroke="#5fa8cc" strokeWidth={2.5} opacity={cl(4 - p * 4)} />; })}
          <Desk x={680} y={1086} kind="dock" />
        </Hall>
        <Air t={t} />
      </g>
    );
  }
  if (t < gu) {
    const v = fly(t, [[but, 960, 540, 1.04], [gu, 960, 520, 1.16]]);
    return (
      <g>
        <Paint />
        <Set id="hall" v={v} blur={1}>
          <Goose t={t} x={1420} y={1210} s={1.1} flip mood="sad" lx={0.8} head={[98, -300 + 20 * sn(t, 1)]} w1={[140, -206]} w2={[190, -210]} />
          <Kid t={t} id="meenalready" x={800} y={1690} gh={1780} mood={t > dec ? 'happy2' : 'calm'} was="calm" since={dec} lx={kf(t, [[but, 0.9], [wd(15, 'time'), 0.9], [wd(15, 'time') + 0.2, -0.6], [dec - 0.15, -0.6], [dec, 0]])} ly={0} hat="purple" seed={0.7} />
        </Set>
      </g>
    );
  }
  if (t < kit) {
    const h = gu + 0.12, r = t < h ? mix(66, 0, pr(t, gu - 0.05, h, ei)) : 7 * Math.max(0, boing(t, h, 3, 7)), v = knock(fly(t, [[gu, 960, 540, 1.1], [kit, 960, 540, 1.2]]), t, h, 40);
    return (
      <g>
        <Paint />
        <Set id="hall" v={v} blur={1}>
          <Goose t={t} x={1150} y={1230} s={1.75} flip mood="shock" lx={0.8} ly={0.4} head={[98, mix(-330, -238, pr(t, h, h + 0.2, back))]} />
          <rect x={-100} y={890} width={2120} height={260} fill="url(#tWood)" stroke={LINE} strokeWidth={8} /><path d="M-60 916H1980" stroke="#ffd9a3" strokeWidth={9} />
          <Block x={620} y={930} s={2.1} /><Hammer x={1050} y={816} s={2.15} r={r} />
          <Bang t={t} a={h} x={620} y={880} r={330} n={16} />
          {t > h && [...Array(10)].map((_, i) => <circle key={i} cx={620 + (rnd(i) - 0.5) * 900 * eo(cl((t - h) / 0.6))} cy={880 - 200 * rnd(i * 3) * eo(cl((t - h) / 0.5))} r={16 * (1 - cl((t - h) / 0.7))} fill="#fff3da" />)}
        </Set>
      </g>
    );
  }
  const sn0 = nw + 0.05, ah = pr(t, bake, sn0 - 0.05, eio) * (t < sn0 ? 1 : 0), boom = t - sn0, fl = t > sn0 ? pr(t, sn0, sn0 + 0.12) : 0.22, v = knock(fly(t, [[kit, 900, 650, 1.36], [bake, 900, 640, 1.42], [sn0, 900, 630, 1.6], [sn0 + 0.25, 920, 640, 1.42], [LE(15) + 0.8, 920, 640, 1.48]]), t, sn0, 24);
  const stir = t < bake ? Math.sin(t * 12) : 0;
  return (
    <g>
      <Paint />
      <Set id="kitchen" v={v}>
        <Goose t={t} x={800} y={1090} s={1.16} apron flour={fl} shadow={false} head={[98 - 40 * ah + (boom > 0 && boom < 0.25 ? 50 : 0), -330 - 24 * ah + (boom > 0 && boom < 0.25 ? 60 : 0)]} tilt={-26 * ah + (boom > 0 && boom < 0.25 ? 20 : 0)} mood={boom > 0.3 ? 'shock' : ah > 0.2 || boom > 0 ? 'strain' : 'calm'} shut={ah > 0.4 ? 1 : 0} turn={boom > 0.3 ? 0 : 1} lx={boom > 0.3 ? 0 : 0.6} ly={boom > 0.3 ? 0 : 0.7} talk={ah > 0.3 ? 0.6 * ah : boom > 0 && boom < 0.25 ? 1 : 0}
          w1={[150 + 18 * stir, -196 - 6 * Math.cos(t * 12)]} held={<g transform={`translate(${152 + 18 * stir} -200) rotate(${14 * stir + 10})`} stroke={LINE} strokeWidth={5}><rect x={-7} y={-30} width={14} height={120} rx={6} fill="url(#tWood)" /></g>} />
        <Island />
        <g transform="translate(985 868)" stroke={LINE} strokeWidth={6} strokeLinejoin="round"><ellipse cy={30} rx={110} ry={12} fill="#5a5a8c" opacity={0.25} stroke="none" /><path d="M-116 -56Q-104 30 -40 32H40Q104 30 116 -56Z" fill="url(#tCoral)" /><ellipse cy={-56} rx={116} ry={20} fill="#fff1d2" /><path d="M-92 -34Q-84 0 -58 16" stroke="#ffd6c9" strokeWidth={8} fill="none" strokeLinecap="round" /></g>
        <g transform="translate(610 880)" stroke={LINE} strokeWidth={6} strokeLinejoin="round"><path d="M-62 26L-54 -96Q0 -112 54 -96L62 26Z" fill="#fff6e2" /><path d="M-54 -96Q-30 -78 0 -90Q30 -78 54 -96" fill="none" /><path d="M-26 -14Q0 -74 26 -14M0 -46V4" stroke="#d9a441" strokeWidth={8} fill="none" strokeLinecap="round" /></g>
        <Cake t={t} x={1290} y={900} s={0.86} k={popIn(t, cake - 0.12, 0.4)} flames={0} c="#a9d8ff" />
        <Frog t={t} x={340} y={900} s={0.85} lx={0.9} mood={boom > 0 ? 'shock' : 'calm'} wet={0} />
        {/* flour everywhere */}
        {boom > 0 && boom < 1.6 && [...Array(26)].map((_, i) => { const g = rnd(i) * 6.283, p = eo(cl(boom / 0.9)), R = 380 * p * (0.3 + 0.7 * rnd(i * 3)); return <circle key={i} cx={930 + Math.cos(g) * R * 1.3} cy={720 + Math.sin(g) * R * 0.75 - 40 * p} r={(60 + 60 * rnd(i * 5)) * (0.3 + p) * (1 - cl(boom / 1.6) ** 1.5)} fill="#ffffff" stroke="#e6dff0" strokeWidth={3} opacity={0.92 * (1 - cl((boom - 0.3) / 1.1))} />; })}
      </Set>
      <Air t={t} />
    </g>
  );
};

/* 16  Your turn. A police officer stops a driver who jumped a red light. Which hat? Yellow, blue or purple? */
const LIGHT: P = [640, 868], OFF: P = [1420, 1000];
const S16: React.FC<T> = ({t}) => {
  const off = wd(16, 'police') - 0.2, stops = wd(16, 'stops') + 0.08, dr = wd(16, 'driver'), jump = wd(16, 'jumped'), red = wd(16, 'red'), which = wd(16, 'Which') - 0.3, N = [wd(16, 'Yellow'), wd(16, 'blue'), wd(16, 'purple')], end = LE(16);
  if (t < which) {
    const x = kf(t, [[off - 0.1, -420], [stops, 960]], (q) => 1 - (1 - q) ** 1.7), sq = t > stops ? 0.7 * Math.max(0, boing(t, stops - 0.05, 2, 5)) : 0;
    const v = knock(fly(t, [[L(16) - 0.4, 960, 640, 1.06], [off, 960, 660, 1.1], [stops, 1100, 700, 1.34], [dr + 0.1, 1080, 720, 1.5], [jump, 1000, 700, 1.44], [red, 760, 600, 1.42], [which, 770, 600, 1.46]]), t, stops, 14);
    return (
      <g>
        <Paint />
        <Street t={t} v={v}>
          <Signal t={t} x={LIGHT[0]} y={LIGHT[1]} s={0.92} on={1 + 0.35 * bump(t, red - 0.1, red + 0.6)} lx={cl((x - 640) / 400, -1, 1)} />
          <Kid t={t} id="officer" x={OFF[0]} y={OFF[1]} gh={640} mood={t > stops ? 'calm' : 'shock'} was={t > stops ? 'shock' : 'happy2'} since={t > stops ? stops + 0.2 : off} lx={-0.9} lean={-3 * pr(t, stops - 0.3, stops, back)} dip={0.02 * Math.max(0, boing(t, stops, 3, 6))} />
          <Car t={t} x={x} y={1060} s={0.96} go={t < stops ? 1 : 0} sq={sq} mood={t > jump - 0.2 ? 'worry' : t > stops - 0.2 ? 'shock' : 'joy'} lx={t > jump - 0.2 ? -0.9 : 0.8} ly={t > jump - 0.2 ? -0.4 : -0.2} />
          {t > stops - 0.35 && t < stops + 0.9 && [...Array(7)].map((_, i) => { const p = cl((t - stops + 0.35 - i * 0.05) / 0.9); return p > 0 && <circle key={i} cx={x - 170 - i * 34 - 70 * p} cy={1056 - 40 * p} r={(16 + 26 * p) * (1 - p)} fill="#fff" stroke="#c9c4da" strokeWidth={3} />; })}
          <Frog t={t} x={250} y={836} s={0.7} lx={cl((x - 250) / 400, -1, 1)} mood={t > off + 0.4 && t < dr ? 'shock' : 'calm'} />
        </Street>
      </g>
    );
  }
  // three hats, all alike, all hoping. Nobody gives the answer away
  const v = fly(t, [[which, 960, 700, 1.1], [end, 960, 700, 1.16], [end + 2.2, 960, 700, 1.24]]), wait = t > end - 0.05, beat = (t - end) / 0.5, X = [560, 960, 1360];
  return (
    <g>
      <Paint />
      <Street t={t} v={v} blur={1}>
        <Kid t={t} id="officer" x={960} y={1000} gh={720} mood={wait ? 'happy2' : 'calm'} was="calm" since={end} lx={0} ly={-0.8} seed={0.3} />
        <rect x={250} y={952} width={1420} height={250} rx={20} fill="url(#tCream)" stroke={LINE} strokeWidth={7} /><path d="M276 972H1640" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
        {(['yellow', 'blue', 'purple'] as HatId[]).map((id, i) => {
          const hop = 80 * bump(t, N[i] - 0.1, N[i] + 0.32);
          return <HatGuy key={id} t={t} id={id} x={X[i]} y={948} s={1.75 * popIn(t, which + 0.12 + i * 0.1)} face={wait ? 'calm' : t > N[i] - 0.1 && t < N[i] + 0.4 ? 'joy' : 'calm'} up={hop} r={wait ? (Math.floor(beat) % 2 ? 5 : -5) * back(cl((beat % 1) * 2.4)) - (Math.floor(beat) % 2 ? -5 : 5) * (1 - back(cl((beat % 1) * 2.4))) : 0} lx={wait ? Math.sign(Math.sin(beat * 3.14)) * 0.9 : 0} sq={0.1 * boing(t, N[i] + 0.3, 3, 7)} />;
        })}
      </Street>
      <Air t={t} />
    </g>
  );
};

/* 17  Blue! The executive puts the law into action. But if the driver does not agree, a court can decide. */
const S17: React.FC<T> = ({t}) => {
  const bl = wd(17, 'Blue') + 0.06, ex = wd(17, 'The') - 0.15, act = wd(17, 'action') - 0.15, but = wd(17, 'But') - 0.1, notA = wd(17, 'not'), ag = wd(17, 'agree'), court = wd(17, 'court') - 0.12, can = wd(17, 'decide');
  if (t < ex) {
    const p = cl((t - bl + 0.4) / 0.4), top = at('officer', 960, 1000, 720, 322, 100), q = arc(p, [960, 948], top, 90), v = knock(fly(t, [[L(17) - 0.4, 960, 700, 1.24], [bl, 960, 640, 1.36], [ex, 960, 630, 1.42]]), t, bl, 14), k = (720 / 1310) * 1.6;
    return (
      <g>
        <Paint />
        <Street t={t} v={v} blur={1}>
          <Glow x={960} y={520} r={420} c="#bfe1ff" o={pr(t, bl, bl + 0.2)} />
          <Kid t={t} id="officer" x={960} y={1000} gh={720} mood={t > bl ? 'happy' : 'shock'} was={t > bl ? 'shock' : 'happy2'} since={t > bl ? bl : bl - 0.35} ly={t > bl ? 0 : -1} hat={t > bl ? 'blue' : undefined} dip={0.04 * Math.max(0, boing(t, bl, 3, 6))} seed={0.3} />
          <rect x={250} y={952} width={1420} height={250} rx={20} fill="url(#tCream)" stroke={LINE} strokeWidth={7} /><path d="M276 972H1640" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
          {t < bl && <g transform={`translate(${q[0]} ${q[1]}) rotate(${360 * eio(p)}) scale(${mix(1.75, k, p)})`}><Hat t={t} id="blue" face="joy" /></g>}
          <HatGuy t={t} id="yellow" x={560} y={948} s={1.75} face={t > bl ? 'joy' : 'shock'} lx={0.9} ly={-0.5} up={40 * bump(t, bl + 0.1, bl + 0.45)} /><HatGuy t={t} id="purple" x={1360} y={948} s={1.75} face={t > bl ? 'joy' : 'shock'} lx={-0.9} ly={-0.5} up={40 * bump(t, bl + 0.18, bl + 0.53)} />
          <Bang t={t} a={bl} x={960} y={top[1]} r={170} />
        </Street>
        <Confetti t={t} a={bl} x={960} y={420} n={70} v={1100} life={1.8} />
      </g>
    );
  }
  // the law in action: the car goes back behind the line
  const x = kf(t, [[act - 0.5, 960], [act + 0.55, 372]], eio), say = bump(t, notA - 0.3, ag + 0.35), pX = kf(t, [[court - 0.1, 1330], [court + 0.45, 880]], eo), law = popIn(t, court - 0.1, 0.4), dv = t > court ? 1 : 0;
  const v = knock(fly(t, [[ex, 1050, 690, 1.2], [act - 0.3, 1000, 690, 1.24], [act + 0.5, 860, 690, 1.16], [but, 700, 720, 1.24], [notA - 0.1, 450, 800, 1.95], [court - 0.2, 460, 800, 2.0], [court + 0.45, 720, 760, 1.42], [LE(17) + 0.7, 730, 760, 1.5]]), t, can, 12), hit = can + 0.02, hr = t < hit ? mix(26, 66, pr(t, court + 0.3, hit - 0.12)) - 66 * pr(t, hit - 0.12, hit, ei) : 0;
  return (
    <g>
      <Paint />
      <Street t={t} v={v}>
        <Signal t={t} x={LIGHT[0]} y={LIGHT[1]} s={0.92} lx={-0.6} />
        <Kid t={t} id="officer" x={OFF[0]} y={OFF[1]} gh={640} mood={t > act ? 'happy2' : 'calm'} was="calm" since={act} lx={-0.9} lean={-3 * bump(t, act - 0.7, act + 0.4)} hat="blue" />
        <Car t={t} x={x} y={1060} s={0.96} go={t > act - 0.5 && t < act + 0.5 ? 0.7 : 0} mood={dv ? 'calm' : t > but ? 'worry' : t > act ? 'worry' : 'worry'} lx={dv ? 0.9 : say ? 0 : 0.8} no={say} />
        {law > 0 && <g>
          <Glow x={900} y={960} r={270} c="#e6c1ff" o={0.9 * law} />
          <HatGuy t={t} id="purple" x={pX} y={1040} s={1.35 * law} face={t > hit ? 'proud' : 'calm'} lx={-0.8} />
          <Block x={720} y={1082} s={0.9 * law} /><Hammer x={pX - 56} y={1050} s={0.62 * law} r={hr} /><Glove from={[pX - 40, 1022]} to={[pX - 58, 1050]} bend={12} s={law} /><Bang t={t} a={hit} x={720} y={1056} r={120} />
        </g>}
      </Street>
      <Air t={t} />
    </g>
  );
};

/* 18  One minute to six. A new cake. Mr Honk's neck gets longer. And longer. Three hats turn, very slowly. Honk? */
const S18: React.FC<T> = ({t}) => {
  const one = wd(18, 'One'), nw = wd(18, 'A') - 0.12, mr = wd(18, 'Mr') - 0.15, neck = wd(18, 'neck'), l1 = wd(18, 'longer'), l2 = wd(18, 'longer', 2), th = wd(18, 'Three') - 0.05, turn = wd(18, 'turn'), slow = wd(18, 'slowly'), honk = wd(18, 'Honk'), rec = honk + 2.25;
  const CX = 800, st = t > slow + 0.15, freeze = Math.min(t, th + 0.1);
  const v = t < mr ? fly(t, [[L(18) - 0.4, 1100, 670, 2.15], [nw - 0.1, 1090, 670, 2.2], [nw + 0.35, CX + 30, 660, 1.9], [mr, CX + 10, 660, 2.0]]) : fly(t, [[mr, 720, 680, 1.5], [neck, 720, 680, 1.36], [l2, 780, 670, 1.18], [th, 860, 670, 1.12], [turn - 0.1, 1240, 660, 1.42], [slow + 0.05, 1260, 655, 1.5], [honk - 0.25, 690, 640, 1.62], [honk + 0.4, 700, 640, 1.66], [honk + 0.9, 880, 660, 1.1], [rec, 900, 660, 1.08]]);
  // the head travels in three pulls; the neck snakes in behind it from the edge of the picture
  const hx = kf(freeze, [[mr - 0.1, -230], [mr + 0.5, 60], [l1 - 0.1, 90], [l1 + 0.3, 330], [l2 - 0.05, 350], [l2 + 0.45, CX - 210]], eio), hy = 676 + 16 * sn(freeze, 1.3), wob = (k: number) => 24 * sn(freeze, 1.5, k);
  const path = `M-420 1010C-260 1010 -300 ${700 + wob(0)} ${hx - 520} ${830 + wob(0.2)}S${hx - 330} ${560 + wob(0.4)} ${hx - 250} ${650 + wob(0.6)}S${hx - 150} ${880 + wob(0.8)} ${hx - 90} ${760 + wob(0.9)}S${hx - 60} ${hy + 40} ${hx} ${hy + 18}`;
  const eyes = kf(t, [[th, 0], [slow, -1]], eio), tw = pr(t, turn, slow, eio), z = turn + 0.55, m = turn + 0.95, seen = t > th + 0.15, honked = t > honk;
  const stone = pr(t, slow + 0.1, slow + 0.4) * (1 - pr(t, honk + 0.95, honk + 1.25)), side = honked && t > honk + 1.0;
  const YF = 1096, GHF = 760;
  return (
    <g>
      <Paint />
      <Set id="roof" v={v}>
        <Kid t={t} id={t > honk + 0.75 ? 'riyalaugh' : 'riyathink'} x={985} y={1010} gh={600} mood={t > honk + 0.75 ? 'laugh' : seen ? 'worry' : 'happy2'} was={t > honk + 0.75 ? 'happy2' : 'happy2'} since={t > honk + 0.75 ? honk + 0.75 : th + 0.2} lx={seen ? -0.9 : 0} lean={t > honk + 0.75 ? 2 * sn(t, 0.6) : 0} />
        <Kid t={t} id="team" x={1265} y={1010} gh={590} faces={[0, 1, 2, 3].map((i) => ({mood: t > honk + 0.75 ? 'laugh' : seen ? 'sour' : 'happy2', was: t > honk + 0.75 ? 'sour' : 'happy2', since: t > honk + 0.75 ? honk + 0.75 + i * 0.06 : turn + i * 0.08, lx: eyes, ly: 0.1}))} lean={-2.2 * tw} />
        <TeamHat t={t} x={1265} y={1010} gh={590} w={WIDE} r={-3.4 * tw} />
        <TableFront />
        <Glow x={CX} y={690} r={250} c="#fff6cf" o={0.75} />
        <Clock t={t} x={1090} y={802} s={0.56} time="5:59" lx={t < nw ? 0 : eyes || -0.4} mood={st && !side ? 'shock' : 'calm'} ring={0.18 * bump(t, one, one + 0.8)} />
        <Cake t={t} x={CX} y={TY} s={0.84} c="#a9d8ff" k={t < nw ? 1 : 1 + 0.06 * bump(t, nw + 0.2, nw + 0.6)} wob={1.5 * boing(t, honk, 3, 4)} />
        <Frog t={t} x={600} y={808} s={0.5} party mood={t > l1 && !side ? 'shock' : 'joy'} lx={t > mr ? -0.6 : 0.8} ly={-0.4} />
        {/* the longest neck in Garden Tower */}
        {t > mr - 0.15 && <g style={stone > 0 ? {filter: `grayscale(${stone}) brightness(${1 - 0.1 * stone})`} : undefined} strokeLinecap="round" strokeLinejoin="round">
          <path d={path} fill="none" stroke={LINE} strokeWidth={56} /><path d={path} fill="none" stroke="#fbfaff" strokeWidth={44} /><path d={path} fill="none" stroke="#d5d8f0" strokeWidth={9} transform="translate(2 14)" opacity={0.9} />
          <g transform={`translate(${hx} ${hy}) scale(1.02)`}><GHead t={stone > 0.5 ? 0.6 : t} mood={side ? 'sad' : st ? 'shock' : seen ? 'shock' : 'sly'} lx={side ? 0.9 : st ? 0 : 0.9} ly={st ? 0 : 0.1} talk={bump(t, honk - 0.03, honk + 0.22) * 0.35} turn={1} /></g>
        </g>}
        {t > slow - 0.1 && (() => { const p = pr(t, slow - 0.1, slow + 0.45, eo), sh = t > honk && t < honk + 0.9; return <Sparrow t={t} x={mix(300, hx - 4, p)} y={mix(200, hy - 60, p) - 40 * bump(t, honk, honk + 0.3)} s={0.9} flap={p < 1 || sh ? 1 : 0} shock={sh} />; })()}
        <Kid t={t} id={t > z ? 'zubinspoon' : 'zubinready'} x={1510} y={YF} gh={GHF} mood={side ? 'happy' : seen ? 'sour' : 'happy2'} was={side ? 'sour' : 'happy2'} since={side ? honk + 1 : th + 0.2} lx={seen ? -0.9 : 0} hat="blue" seed={0.1} shadow />
        <Kid t={t} id={t > m ? 'meenallisten' : 'meenalready'} flip={t > m} x={1800} y={YF} gh={GHF} mood={side ? 'happy2' : seen ? 'sour' : 'happy2'} was={side ? 'sour' : 'happy2'} since={side ? honk + 1.1 : th + 0.3} lx={seen ? -0.9 : 0} hat="purple" seed={0.7} />
      </Set>
      <Pop t={t} a={honk - 0.02} b={honk + 1.3} x={spot(v, 690, 500)[0]} y={spot(v, 690, 500)[1]} s={56} c="#ffb52e">Honk?</Pop>
      <Air t={t} />
      <Recap t={t} a={rec} rows={[
        {q: 'Legislature: makes the laws', pic: <g transform="translate(0 38) scale(.78)"><Hat t={t} id="yellow" /></g>},
        {q: 'Executive: puts the laws into action', pic: <g transform="translate(0 32) scale(.82)"><Hat t={t} id="blue" /></g>},
        {q: 'Judiciary: decides if a law was broken', pic: <g transform="translate(-4 32) scale(.82)"><Hat t={t} id="purple" /></g>},
        {q: 'Separate, so each can check the others', pic: <g transform="scale(.9)"><Spring A={[-42, 6]} B={[42, 6]} n={4} r={17} />{(['yellow', 'purple'] as HatId[]).map((id, i) => <g key={id} transform={`translate(${i ? 50 : -50} 22) scale(.42)`}><Hat t={t} id={id} /></g>)}</g>},
      ]} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0}, {C: S1, from: ['#bfe6ff', 960, 600]}, {C: S2, from: ['#ffe27a', 820, 560]}, {C: S3, k: 'dis'}, {C: S4, from: ['#ffe27a', 1100, 600]}, {C: S5, from: ['#ff9f8a', 900, 640]}, {C: S6, from: ['#d9aef8', 960, 540]}, {C: S7, from: ['#ffd23a', 600, 420]}, {C: S8, k: 'cut'},
  {C: S9, from: ['#fff1b8', 960, 480]}, {C: S10, k: 'dis'}, {C: S11, k: 'cut'}, {C: S12, from: ['#ffe27a', 960, 600]}, {C: S13, k: 'dis'}, {C: S14, from: ['#d9aef8', 700, 560]}, {C: S15, from: ['#8fc6ff', 960, 640]}, {C: S16, from: ['#ffd23a', 960, 600]}, {C: S17, k: 'cut'}, {C: S18, from: ['#ffb3a1', 1000, 600]},
];
