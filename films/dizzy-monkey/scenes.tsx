import React from 'react';
import {L, LE, Motes, Shimmer, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {Banner, Bends, Burst, Cap, Chakri, Crab, Crane, Deckchair, Duck, HAND, Hole, Hung, Jelly, Jet, Kid, Lever, Lid, OUTLINE, POSE, Paint, PaperLid, Reach, Scoop, Set, Shop, Squirt, Sweep, SwimRing, Tap, Thud, Tiles, Wall, Windmill, at, lin, popIn, pose, ring} from './cast';
import {INK, Ribbon} from './text';
import {armPath, armPoint, lidPath} from './lid';

type S = React.FC<{t: number}>;
const V = (cx = 960, cy = 540, z = 1.02): View => ({cx, cy, z});
/** which shot is on: cuts at the given moments */
const shot = (t: number, ...cuts: number[]) => cuts.filter((c) => t >= c).length;

/* ---- the plaza: everything stands on the painted floor ---- */
const HX = 960, HY = 985, HR = 215, KY = 0.3, TOP = 330;
const DEV = {x: 1650, y: 1045, gh: 480}, ESHA = {x: 210, y: 1050, gh: 480}, JEL = {x: 500, y: 1005, s: 0.74};
/** Dev at the lever of the crane */
const DevLever: React.FC<{t: number; mood?: any; was?: any; since?: number; lx?: number; ly?: number; lean?: number; cap?: number}> = ({t, mood = 'happy2', was, since, lx = -0.7, ly = 0, lean = 0, cap = 0}) => (
  <g><Lever x={DEV.x - 170} y={DEV.y} hand={at('vikrameasy', DEV.x, DEV.y, DEV.gh, HAND.vikrameasy, lean)} /><Kid t={t} id="vikrameasy" {...DEV} mood={mood} was={was} since={since} lx={lx} ly={ly} lean={lean} cap={cap} seed={0.3} /></g>
);
const FloorLid: React.FC<{rot?: number; up?: boolean; dy?: number; tilt?: number}> = ({rot = 0, up = true, dy = 0, tilt = 0}) => <Lid x={HX} y={HY + dy} R={HR - 3} ky={KY} rot={rot} up={up} th={dy ? 16 : 5} tilt={tilt} shadow={dy ? -dy + 6 : 0} />;
/** what is left up in the air when the water keeps throwing presents: chair, hat, duck */
const Holiday: React.FC<{t: number; x: number; y: number; s: number; lx?: number; ly?: number; mood?: any; foot?: number; duck?: P | null; ds?: number}> = ({t, x, y, s, lx = 0, ly = 0, mood = 'bliss', foot = 0, duck, ds = 0.5}) => {
  const p = {...POSE.lie, lr: [150, 10 + foot * 30, 96 - foot * 50, 138 + foot * 26] as any};
  return (
    <g>
      {duck && <Duck t={t} x={duck[0]} y={duck[1]} s={ds} lx={0.6} ly={ly * 0.9} />}
      <Deckchair x={x} y={y + 14 * s} s={s * 1.14} /><Chakri t={t} x={x} y={y} s={s} p={p} cross armsBack mood={mood} lx={lx} ly={ly} cap wag={0.5} />
    </g>
  );
};

/* ---- the floor from above ---- */
const R = 300;
type FloorP = {t: number; v?: View; x?: number; rot?: number; lift?: number; up?: boolean; print?: number; tiles?: any; lid?: P | null; glow?: number; water?: number; goo?: boolean; under?: any; children?: any; id?: string; s?: number};
/** lift = 0 the lid lies in its hole .. 1 held above it */
const Floor: React.FC<FloorP> = ({t, v = V(), x = 960, rot = 0, lift = 0, up = true, print = 0, tiles = {}, lid = [0, 0], glow = 0, water = 0, goo, under, children, id = 'f', s = 1}) => (
  <Set id="floor" v={v}>
    <g transform={`translate(${x} 540) scale(${s}) translate(${-x} -540)`}>
    <Tiles t={t} x={x} {...tiles} part="ring" />
    <Hole t={t} x={x} y={540} R={R} id={id} glow={glow} water={water} />
    {under}
    {lid && <g transform={`translate(${x + lid[0]} ${540 + lid[1] - 10 * lift}) scale(${1 + 0.05 * lift})`}><Lid x={0} y={0} R={R - 5} rot={rot} up={up} th={lift > 0.02 ? 22 : 7} shadow={34 * lift} print={print} goo={goo} /></g>}
    {children}
    <Tiles t={t} x={x} {...tiles} part="words" />
    </g>
  </Set>
);
/** his arm holds the lowest arm of the lid while it turns by q degrees; away = 0..1 gone out of the lower left corner. It never crosses a number */
const Turner: React.FC<{q: number; away?: number; x?: number; r?: number}> = ({q, away = 0, x = 960, r = 0.8}) => {
  const [a, b] = armPoint(R, 2, r, q), X = x + a - away * 620, Y = 530 + b + away * 560;
  return away >= 1 ? null : <Reach x={X} y={Y} from={[x - 760 - away * 620, 1250 + away * 560]} bend={-30} />;
};
/** a small photo of the lid in its ring, on the floor */
const Photo: React.FC<{x: number; y: number; r: number; k: number; s?: number; children: any}> = ({x, y, r, k, s = 1, children}) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (2 - Math.min(1, k))})`} opacity={cl(k * 3)}>
      <rect x={-186} y={-190} width={372} height={420} rx={10} fill="#46467a" opacity={0.25} transform="translate(12 20)" /><rect x={-186} y={-190} width={372} height={420} rx={10} fill="#fffdf6" stroke={INK} strokeWidth={6} /><rect x={-158} y={-162} width={316} height={316} rx={4} fill="#8fdde6" stroke={INK} strokeWidth={4} />
      <rect x={-46} y={-212} width={92} height={36} rx={5} fill="#ffb9a6" opacity={0.92} transform="rotate(-4)" />
      <circle r={148} fill="#fbf0d8" stroke="#c8b48c" strokeWidth={4} /><g transform="translate(0 -4)">{children}</g>
    </g>
  );

/* ================================================================ 0 */
const S0: S = ({t}) => {
  const w = (q: string, n = 1) => wd(0, q, n), n = shot(t, w('Same') - 0.12, w('So') - 0.12), hit1 = w('not'), hit2 = w('hole.');
  if (n === 0) {
    const f = w('fountain.');
    let v = fly(t, [[0, 930, 262, 2.35], [f - 0.35, 930, 262, 2.45], [f + 0.6, 960, 540, 1.03], [w('Now') - 0.1, 960, 540, 1.03], [w('lid') + 0.4, 990, 552, 1.05], [hit2, 990, 552, 1.06]]);
    v = knock(knock(v, t, hit1, 16), t, hit2, 22);
    const X = kf(t, [[2.4, 1410], [3.6, 1340], [w('lid') + 0.1, 1300], [hit1 - 0.16, 1330], [hit1, 1190], [hit1 + 0.22, 1400], [hit2 - 0.3, 1370], [hit2, 1175], [hit2 + 0.28, 1430], [8.6, 1360]]);
    const LY = 800 + sn(t, 1.4) * 8, tilt = ring(t, hit1, 2.4, 2.5) * 20 + ring(t, hit2, 2.4, 2.2) * 26, hop = sn(t, 0.9) * 7, wave = t > w('sitting') - 0.2 && t < f + 0.5 ? 1 : 0, wv = pr(t, w('sitting') - 0.25, w('sitting') + 0.1, back) * (1 - pr(t, f + 0.1, f + 0.45)), some = pr(t, w('turned') - 0.1, w('turned') + 0.2) * (1 - pr(t, w('something.') + 0.6, w('something.') + 0.9));
    const base = {...POSE.lie}, p = {...base, ar: [mix(150, 170, wv + some), mix(-230, -190, wv + some), mix(80, 232 + 26 * Math.sin(t * 17) * wave, wv) + some * 150, mix(-266, -236, wv) + some * (90 + Math.sin(t * 14) * 20)] as any};
    return (
      <g><Paint />
        <Set id="plaza" v={v} blur={cl((v.z - 1.3) * 3)}>
          <Hole t={t} x={HX} y={HY} R={HR} ky={KY} id="s0" /><Kid t={t} id="eshaask" {...ESHA} mood="worry" lx={0.6} ly={-0.6} seed={0.2} />
          <Crane t={t} x={X} hy={LY - 170} lx={-0.6} ly={0.8} /><Jelly t={t} {...JEL} wob={sn(t, 1.1) * 0.12} />
          <Jet t={t} x={HX} y={HY} top={TOP + hop} />
          <Chakri t={t} seed={0.45} x={HX} y={TOP - 8 + hop} s={0.62} p={p} cross mood={some > 0.5 ? 'innocent' : wv > 0.4 ? 'happy' : 'calm'} lx={some > 0.4 ? 0.9 : t > hit1 ? 0.8 : 0.1} ly={t > hit1 ? 0.8 : some > 0.4 ? -0.7 : 0} hr={wv > 0.2 ? 'open' : some > 0.2 ? 'grab' : 'mitt'} />
          <Hung hx={X} hy={LY - 170} x={X - 4} y={LY + ring(t, hit2, 3, 3) * 16} R={176} ky={0.42} rot={t * 14} tilt={-14 + tilt} />
          {[hit1, hit2].map((a, i) => <Burst key={i} t={t} a={a} x={1050} y={LY} n={30} dir={70} wide={130} v={900} seed={i * 9} />)}
          <Crab t={t} x={740} y={1048} s={0.62} mood={t > hit1 ? 'shock' : 'calm'} lx={0.6} ly={-0.8} up={some} />
          <DevLever t={t} mood={t > hit1 ? 'worry' : 'calm'} was="calm" since={hit1} lx={-0.8} ly={0.2} lean={ring(t, hit1, 1.4, 2) * -5} />
        </Set>
      </g>
    );
  }
  if (n === 1) {
    const a = w('lid.', 2), b = w('hole.', 2), ha = ring(t, a, 2, 4), hb = pr(t, b - 0.05, b + 0.25, back);
    return (
      <g><Paint />
        <Set id="floor" v={fly(t, [[8, 960, 540, 1.04], [10.2, 960, 540, 1.1]])}>
          <circle cx={560} cy={540} r={362} fill="#fbf0d8" stroke={INK} strokeWidth={6} /><circle cx={560} cy={540} r={344} fill="none" stroke="#4dbfd0" strokeWidth={22} />
          <Hole t={t} x={560} y={540} R={R} id="s0b" glow={hb * (1 - 0.3 * Math.abs(sn(t, 0.7)))} water={0.9} />
          {[...Array(3)].map((_, i) => <Burst key={i} t={t} a={8.1 + i * 0.7} x={560} y={540} n={16} wide={360} v={620} g={0} life={0.9} seed={i * 5} />)}
          {t > a - 0.1 && <circle cx={1370} cy={530} r={330 * pr(t, a - 0.1, a + 0.25, back)} fill="#fff6b0" opacity={0.75 * (1 - pr(t, b - 0.2, b))} />}
          <g transform={`translate(1370 ${530 - Math.abs(ha) * 60}) rotate(${sn(t, 3) * 3})`}><Lid x={0} y={0} R={R - 5} up={false} th={22} shadow={44} goo /></g>
          <Crab t={t} x={965} y={1010} s={0.95} mood={t > b ? 'shock' : 'calm'} lx={t > b - 0.15 ? -1 : 1} ly={-0.7} run={0} />
        </Set>
      </g>
    );
  }
  const g = w('wrong?'), dn = pr(t, w('went') - 0.1, g + 0.15, back);
  return (
    <g><Paint />
      <Set id="plaza" v={fly(t, [[10, 960, 600, 1.12], [11.9, 960, 600, 1.2]])}>
        <Hole t={t} x={HX} y={HY - 30} R={HR} ky={KY} id="s0c" /><Jet t={t} x={HX} y={HY - 30} top={-80} w={120} foam={false} />
        <Kid t={t} id="eshaask" x={500} y={1090} gh={760} mood="worry" lx={0} ly={0} lean={ring(t, g, 1.2, 3) * 3} seed={0.7} /><Kid t={t} id="vikrampuzzled" x={1430} y={1095} gh={790} mood="worry" lean={-2 + sn(t, 1.3) * 1.5} seed={0.2} />
        <Chakri t={t} x={960} y={mix(-560, 118, dn)} s={0.86} a={180 + sn(t, 1.6) * 3} p={{...POSE.star, al: [-120, -190, -150, -290], ar: [120, -190, 150, -290]}} mood={t > g + 0.2 ? 'grin' : 'innocent'} hl="open" hr="open" />
        <Crab t={t} x={960} y={1058} s={0.8} mood="stare" ly={0} up={1} />
      </Set>
    </g>
  );
};

/* ================================================================ 1 */
const S1: S = ({t}) => {
  const w = (q: string, n = 1) => wd(1, q, n), n = shot(t, w('Chakri') - 0.12, w('Taps.') - 0.14, w('Hats.') - 0.12, w('party') - 0.1, w('Once,') - 0.1);
  if (n === 0) {
    const p = pr(t, 11.95, 13.15, eio), top = mix(TOP, HY + 4, p), rw = 1 - pr(t, 13.1, 13.35), y = Math.min(top - 8, 905), lidIn = pr(t, 12.5, 13.12, ei), sh = rw * 7;
    return (
      <g><Paint />
        <g transform={`translate(${Math.sin(t * 70) * sh} ${Math.cos(t * 53) * sh * 0.6})`}>
          <Set id="plaza" v={fly(-t, [[-13.5, 960, 540, 1.1], [-11.4, 960, 540, 1.03]])}>
            <Hole t={t} x={HX} y={HY} R={HR} ky={KY} id="s1" />
            <Jelly t={-t} {...JEL} wob={sn(t, 0.2) * 0.4 * rw} /><Crane t={t} x={mix(1370, 1900, pr(t, 11.8, 12.6))} hy={mix(630, 260, pr(t, 11.8, 12.4))} />
            {lidIn >= 1 && <FloorLid />}
            {lidIn < 1 && <Jet t={-t * 1.6} x={HX} y={HY} top={top} />}
            {lidIn > 0 && lidIn < 1 && <Lid x={mix(1240, HX, lidIn)} y={mix(200, HY, lidIn)} R={HR} ky={mix(0.7, KY, lidIn)} flip={900 * (1 - lidIn)} />}
            <Chakri t={-t} x={HX} y={y} s={0.62} p={pose(POSE.lie, POSE.stand, pr(t, 12.4, 13.1))} a={Math.sin(p * 9) * 14} cross={p < 0.4} mood={p < 0.98 ? 'shock' : 'innocent'} cap={undefined} />
            <Thud t={t} a={13.12} x={HX} y={HY} R={HR} ky={KY} /><Crab t={t} x={mix(740, 1290, p)} y={1048} s={0.62} mood="shock" run={rw} />
          </Set>
        </g>
        <g opacity={0.75 * rw}>{[...Array(9)].map((_, i) => { const y0 = ((rnd(i) * 1080 - t * 1900 * (0.6 + rnd(i * 3))) % 1200 + 1200) % 1200 - 60; return <rect key={i} x={0} y={y0} width={1920} height={6 + 16 * rnd(i * 7)} fill="#fff" opacity={0.55} />; })}</g>
      </g>
    );
  }
  if (n === 1) {
    const sp = w('turns'), q = t < sp ? 0 : 1 - Math.exp(-(t - sp) * 1.4), look = kf(t, [[13.9, 0], [14.1, 1]]);
    return (
      <g><Paint />
        <Set id="plaza" v={fly(t, [[13.4, 960, 760, 1.35], [15.7, 1000, 770, 1.5]])} blur={0.8}>
          <Chakri t={t} x={820} y={888} s={1.02} p={pose(POSE.stand, {...POSE.reach, ar: [150, -160, 236, -60 + Math.sin(t * 22) * 8 * (t > sp ? 1 : 0)]}, pr(t, sp - 0.35, sp, back))} mood={t > sp + 0.5 ? 'laugh' : 'grin'} lx={look * (t > sp + 0.55 ? 0 : 0.9)} ly={look * 0.5} hr="point" sy={1 + ring(t, sp, 3, 4) * 0.05} />
          <g transform={`translate(1190 1005) scale(${t > sp ? Math.cos(q * 55) : 1} 1) translate(-1190 -1005)`}><Crab t={t} x={1190} y={1005} s={1.15} mood={t > sp ? 'dizzy' : 'calm'} lx={-0.7} ly={-0.6} shade={false} a={t > sp + 0.6 ? sn(t, 0.5) * 9 : 0} /></g>
          <ellipse cx={1190} cy={1007} rx={92} ry={15} fill="#5a5a86" opacity={0.3} />
          {t > sp && t < sp + 1 && [0, 1, 2].map((i) => <path key={i} d={`M${1190 - 118 - i * 14} ${930 - i * 26}q118 ${46 + i * 6} ${236 + i * 28} 0`} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.8 * (1 - (t - sp))} />)}
        </Set>
      </g>
    );
  }
  if (n === 2) {
    const a = w('Taps.') + 0.16, off = cl((t - a) / 0.6);
    return (
      <g><Paint /><Set id="garden" v={fly(t, [[15.5, 1000, 560, 1.4], [16.4, 960, 540, 1.5]])} blur={1}>
        <Tap t={t} x={900} y={560} s={1.75} turn={(t - 15.6) * 16} off={off} flow={t > a ? pr(t, a, a + 0.25, eo) : 0} />
        <Burst t={t} a={a} x={920} y={470} n={34} v={1000} wide={80} />
        <Reach x={mix(880, 700, off)} y={mix(400, 420, off)} from={[520, 1200]} bend={-90} k={off > 0.05 ? 'open' : 'grab'} s={1.7} ha={off > 0.05 ? -10 : 40 + Math.sin(t * 34) * 20} />
      </Set></g>
    );
  }
  if (n === 3) {
    const a = w('Hats.') + 0.02, p = pr(t, a, a + 0.26, eio);
    return (
      <g><Paint /><Set id="plaza" v={V(960, 540, 1.3)} blur={1}>
        <Kid t={t} id="vikramshock" x={960} y={2100} gh={1900} mood={p > 0.6 ? 'shock' : 'calm'} was="calm" since={a + 0.15} cap={p} lx={p > 0.6 ? 0.5 : 0} ly={-0.5} shade={false} />
        <Reach x={mix(1130, 900, p) + pr(t, a + 0.3, a + 0.5) * 500} y={340} from={[1850, 420]} bend={40} s={1.5} k="grab" ha={-90} />
      </Set></g>
    );
  }
  if (n === 4) {
    const a = w('jelly.'), stop = a + 0.22, r = t < stop ? (t - 17) * 900 : (stop - 17) * 900;
    const face = t < stop ? r : 0;
    return (
      <g><Paint /><Set id="plaza" v={fly(t, [[16.9, 960, 700, 1.45], [18.2, 960, 690, 1.6]])} blur={1}>
        <Jelly t={t} x={960} y={920} s={1.35} rot={face} wob={t < stop ? 0.4 : ring(t, stop, 3.2, 1.6) * 1.9} sq={t < stop ? 0 : ring(t, stop + 0.05, 5, 2) * 0.12} mood={t < stop ? 'shock' : 'shock'} />
        <Reach x={mix(690, 480, pr(t, stop, stop + 0.2))} y={790} from={[260, 1200]} bend={-60} s={1.4} k={t < stop ? 'grab' : 'open'} />
      </Set></g>
    );
  }
  const sp = (t - 18) * 330 * pr(t, 18, 18.9), out = pr(t, 18.1, 18.9), bob = Math.sin(t * 13) * 9, g = (t - 18);
  return (
    <g><Paint /><Set id="plaza" v={fly(t, [[17.9, 960, 640, 1.12], [18.9, 960, 600, 1.12], [20.6, 960, 590, 1.18]])}>
      {[...Array(10)].map((_, i) => { const u = ((t * 1.1 + i * 0.31) % 1), d = i % 2 ? 1 : -1, c = ['#ff9db0', '#9fe0c0', '#ffe08a', '#c9b0f5'][i % 4]; return g < 0.3 ? null : <Scoop key={i} x={1010 + d * (180 + 780 * u)} y={620 - 330 * u * (1 - u) * 2 + 420 * u * u - (i % 3) * 60} c={c} a={d * 24 + Math.sin(t * 9 + i) * 10} r={34} />; })}
      <Shop t={t} x={1010} y={985} s={1.02} spin={sp}>
      </Shop>
      <Flying t={t} x={1010 + 1.02 * 222} y={985 - 1.02 * 172} a={mix(4, 62, out) + bob * 0.7} />
      <Chakri t={t} x={560} y={925} s={0.72} p={{...POSE.reach, ar: [130, -150, 262, -128 + Math.sin(t * 20) * 8]}} mood="laugh" hr="point" lx={0.5} />
      <Crab t={t} x={300} y={1030} s={0.75} mood="stare" lx={0} ly={0} />
    </Set></g>
  );
};

/** the seller holds the edge of the counter; the rest of her flies out like a flag */
const Flying: React.FC<{t: number; x: number; y: number; a: number}> = ({t, x, y, a}) => {
  const h = at('seller', 0, 0, 440, HAND.seller);
  return <g transform={`translate(${x} ${y}) rotate(${-a}) translate(${-h[0]} ${-h[1]})`}><Kid t={t} id="seller" x={0} y={0} gh={440} mood="shock" lx={-0.6} shade={false} /></g>;
};

/* ================================================================ 2 */
const S2: S = ({t}) => {
  const w = (q: string, n = 1) => wd(2, q, n), cut = w('under') - 0.12;
  if (t < cut) {
    const u = pr(t, 20.3, 22.2, lin), k = u * 4, h = Math.abs(Math.sin(k * Math.PI)), x = mix(330, 700, u), z = 0.55 + 0.45 * sn(t, 1.9);
    return (
      <g><Paint /><Set id="plaza" v={fly(t, [[20, 960, 640, 1.2], [22.5, 960, 740, 1.4]])}>
        <Hole t={t} x={HX} y={HY} R={HR} ky={KY} id="s2" /><FloorLid dy={0} />
        <g transform={`translate(${HX + 20} ${HY - 16}) scale(${0.35 + z * 0.75})`}><circle cx={52} cy={-62} r={66} fill="#dff8ff" fillOpacity={0.6} stroke="#2b86ab" strokeWidth={6} /><path d="M22 -92Q34 -110 54 -110" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" /></g>
        <Jelly t={t} x={1400} y={960} s={0.62} mood="full" wob={sn(t, 1.9) * 0.1} sq={sn(t, 1.9) * 0.03} />
        <Chakri t={t} x={x} y={905 - h * 34} s={0.74} p={{...POSE.stand, al: [-130, -150, -150, -206], ar: [130, -150, 150, -206], ll: [-52, 30, -50 + Math.cos(k * Math.PI) * 24, 98], lr: [52, 30, 50 - Math.cos(k * Math.PI) * 24, 98]}} mood="sly" lx={0.9} ly={0.5} sy={1 - (1 - h) * 0.05} a={4} />
        <Crab t={t} x={x - 215} y={1020 - Math.abs(Math.sin(k * Math.PI - 0.7)) * 22} s={0.66} lx={0.9} run={u < 1 ? 0.6 : 0} up={0.9} />
      </Set></g>
    );
  }
  const wm = w('like') - 0.05, A = [w('four'), w('bent'), w('arms,'), w('arms,') + 0.3], out = pr(t, w('Its') - 0.02, w('hole') + 0.5, back) * (1 - pr(t, w('shape.') + 0.05, w('shape.') + 0.5, eio)), home = w('shape.') + 0.5, lift = Math.max(pr(t, w('Its') - 0.2, w('Its') + 0.1), 0) * (1 - pr(t, home, home + 0.14, ei));
  const grab = pr(t, w('turns') - 0.35, w('turns') + 0.05, eo), wk = popIn(t, wm, 0.45);
  const v = knock(fly(t, [[cut, 960, 540, 1.5], [cut + 0.7, 960, 540, 1.04], [30.6, 960, 540, 1.04]]), t, home + 0.14, 12);
  return (
    <g><Paint />
      <Floor t={t} v={v} tiles={{show: pr(t, home + 0.4, home + 0.8, back)}} lift={lift} lid={[-560 * out, -10 * out]} glow={pr(t, w('exactly'), w('same')) * (1 - pr(t, home, home + 0.4)) * 0.9} id="s2b">
        {A.map((a, k) => { const q = pr(t, a, a + 0.12) * (1 - pr(t, a + 0.75, a + 1.1)); return q > 0 && <g key={k} transform={`translate(960 540) scale(${1 + 0.05 * q})`} opacity={q}><path d={armPath(R - 5, k)} fill="#fffbd8" stroke="#ff7a5c" strokeWidth={12} strokeLinejoin="round" /></g>; })}
        {wk > 0 && <Windmill x={1640} y={mix(-300, 560, cl(wk))} R={178} rot={(1 - cl(wk)) * 300 + ring(t, wm + 0.45, 2, 3) * 14} shadow />}
        <Thud t={t} a={home + 0.12} x={960} y={540} R={R} />
        <Crab t={t} x={1640} y={1000} s={0.85} mood={t > wm + 0.4 ? 'happy' : 'calm'} lx={out > 0.3 ? -1 : -0.6} ly={-0.8} />
        <Turner q={ring(t, w('turns') + 0.1, 3, 3) * 4} away={1 - grab} />
      </Floor>
    </g>
  );
};

/* ================================================================ 3 */
const MiniLid: React.FC<{rot: number; print: number}> = ({rot, print}) => <Lid x={0} y={0} R={132} rot={rot} print={print} th={4} />;
const S3: S = ({t}) => {
  const w = (q: string, n = 1) => wd(3, q, n), cl1 = w('Clunk!'), cut = w('Nobody') - 0.2;
  if (t < cut) {
    const q = pr(t, w('quarter') + 0.05, w('Ninety') + 0.35, eio) * 90, lift = pr(t, w('A'), w('quarter') + 0.12) * (1 - pr(t, cl1 - 0.13, cl1, ei)), dry = 1 - pr(t, w('exactly') - 0.1, w('the') + 0.1), v = knock(fly(t, [[30.5, 960, 540, 1.04], [cut, 960, 540, 1.04]]), t, cl1, 20), pic = w('looks') - 0.45, same = ring(t, w('same.'), 2.4, 5);
    return (
      <g><Paint />
        <Floor t={t} v={v} rot={q} lift={lift} print={pr(t, 30.7, 30.95) * dry} tiles={{lit: {90: pr(t, w('Ninety'), w('Ninety') + 0.25, back)}}} id="s3">
          <Sweep x={960} y={540} r={284} to={q} o={1 - pr(t, w('drops'), w('drops') + 0.4)} />
          <Thud t={t} a={cl1} x={960} y={540} R={R} />
          <Turner q={q} away={pr(t, cl1 - 0.35, cl1, ei)} />
          <Crab t={t} x={1620} y={990 - Math.max(0, ring(t, cl1, 0.9, 1.5)) * 110} s={0.85} mood={t > cl1 && t < cl1 + 0.7 ? 'shock' : 'calm'} lx={-0.9} ly={-0.6} />
          <Photo s={0.86} x={262} y={530 - Math.abs(same) * 40} r={-5} k={popIn(t, pic)}><MiniLid rot={0} print={dry} /></Photo><Photo s={0.86} x={1664} y={530 - Math.abs(same) * 40} r={4} k={popIn(t, pic + 0.25)}><MiniLid rot={90} print={dry} /></Photo>
        </Floor>
      </g>
    );
  }
  const k = w('know.'), lx = kf(t, [[cut + 0.05, 0], [cut + 0.2, -1], [cut + 0.5, -1], [cut + 0.66, 1], [k - 0.12, 1], [k, 0]]), sh = pr(t, k - 0.12, k + 0.05, back);
  return (
    <g><Paint /><Set id="plaza" v={fly(t, [[cut, 950, 710, 1.38], [38.5, 960, 716, 1.46]])} blur={0.85}>
      <Hole t={t} x={HX} y={HY} R={HR} ky={KY} id="s3b" /><FloorLid />
      <Chakri t={t} x={800} y={900} s={1.05} p={pose(POSE.stand, {...POSE.stand, ar: [170, -90, 34, -192]}, sh)} mood={sh > 0.5 ? 'sly' : 'whistle'} lx={lx} hr={sh > 0.3 ? 'point' : 'mitt'} hra={sh > 0.3 ? -8 : undefined} a={sn(t, 0.8) * 1.5} />
      {sh < 0.4 && [0, 1].map((i) => { const u = (t * 1.6 + i * 0.5) % 1; return <g key={i} transform={`translate(${850 + lx * 40 + u * 90} ${640 - u * 130}) rotate(${sn(t, 0.6, i) * 14})`} opacity={cl((1 - u) * 4)}><ellipse rx={13} ry={10} fill={INK} /><path d="M11 -2V-46Q30 -40 28 -20" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" /></g>; })}
      <Crab t={t} x={1210} y={1005} s={1.2} mood="stare" lx={t > k ? 0 : -1} ly={t > k ? 0 : -0.8} up={0.05} />
    </Set></g>
  );
};

/* ================================================================ 4 */
const S4: S = ({t}) => {
  const c = [wd(4, 'Clunk!'), wd(4, 'Clunk!', 2), wd(4, 'Clunk!', 3)], a = [wd(4, 'Half') - 0.15, wd(4, 'Three') - 0.05, wd(4, 'One')], i = t < c[0] + 0.12 ? 0 : t < c[1] + 0.12 ? 1 : 2;
  const p = pr(t, a[i], c[i] - 0.28, eio), q = p * 90, rot = 90 + i * 90 + q, lift = pr(t, a[i] - 0.18, a[i]) * (1 - pr(t, c[i] - 0.12, c[i], ei)), away = Math.min(1, 1 - pr(t, a[i] - 0.45, a[i] - 0.15, eo) + pr(t, c[i] - 0.3, c[i], ei));
  let v = fly(t, [[37.9, 960, 540, 1.02], [44.4, 960, 540, 1.06]]);
  c.forEach((k, j) => { v = knock(v, t, k, 14 + j * 7); });
  const jump = c.reduce((s, k, j) => { const d = t - k, D = 0.42 + j * 0.16, H = [130, 260, 470][j]; return d > 0 && d < D ? H * 4 * (d / D) * (1 - d / D) : s; }, 0);
  return (
    <g><Paint />
      <Floor t={t} v={v} rot={rot} lift={lift} tiles={{full: pr(t, c[2] - 0.05, c[2] + 0.3), lit: {0: pr(t, c[2], c[2] + 0.2, back), 90: 1 - pr(t, c[0], c[0] + 0.2), 180: pr(t, c[0], c[0] + 0.2, back) * (1 - pr(t, c[1], c[1] + 0.2)), 270: pr(t, c[1], c[1] + 0.2, back) * (1 - pr(t, c[2], c[2] + 0.2))}}} id="s4">
        <Sweep x={960} y={540} r={284} from={90 + i * 90} to={rot} o={1 - pr(t, c[i], c[i] + 0.12)} />
        {c.map((k, j) => <Thud key={j} t={t} a={k} x={960} y={540} R={R} />)}
        <Turner q={q} away={away} />
        <Crab t={t} x={1640} y={985 - jump} s={0.95} mood={jump > 5 ? 'shock' : 'calm'} lx={-0.9} ly={-0.5} up={jump > 5 ? 1 : 0} sq={Math.max(...c.map((k, j) => ring(t, k + 0.42 + j * 0.16, 3, 7))) * 0.25} />
      </Floor>
    </g>
  );
};

/* ================================================================ 5 */
const Ghost: React.FC<{x?: number; rot: number; lift: number; o?: number}> = ({x = 960, rot, lift, o = 0.72}) => <g opacity={o} transform={`translate(${x} ${540 - 14 * lift}) scale(${1 + 0.05 * lift})`}><g transform={`translate(${12 * lift} ${30 * lift}) rotate(${rot})`}><path d={lidPath(R)} fill="#46467a" opacity={0.3} /></g><g transform={`rotate(${rot})`}><path d={lidPath(R)} fill="#fffce8" stroke="#e4583f" strokeWidth={9} strokeLinejoin="round" /></g></g>;
export const SNAPS = [wd(5, 'four'), wd(5, 'times'), wd(5, 'in'), wd(5, 'turn', 2)];
const S5: S = ({t}) => {
  const w = (q: string, n = 1) => wd(5, q, n), n = shot(t, w('That') - 0.12, w('Its') - 0.12, w('It', 2) - 0.14);
  if (n === 0 || n === 2) {
    const a = n ? w('smallest') : w('Less') + 0.2, b = n ? w('angle') + 0.45 : w('looks'), q = pr(t, a, b - 0.12, eio) * 90, lift = pr(t, a - 0.1, a + 0.15) * (1 - pr(t, b - 0.12, b, ei)), lit = n ? 1 + 0.35 * Math.max(0, ring(t, w('ninety'), 1.1, 1.6)) : pr(t, b, b + 0.2, back);
    const v = n ? fly(t, [[50, 940, 540, 1.02], [51.2, 1010, 540, 1.06], [53.4, 1010, 540, 1.065]]) : knock(fly(t, [[44.2, 960, 540, 1.06], [48.2, 960, 540, 1.02]]), t, b, 8);
    return (
      <g><Paint />
        <Floor t={t} v={v} tiles={{full: n ? 0 : 1 - pr(t, 44.75, 45.05), lit: {90: (n ? pr(t, b, b + 0.2) : 1) * lit}}} id={'s5' + n}>
          <Ghost rot={q} lift={lift} o={0.72 * (1 - pr(t, b + 0.15, b + 0.5))} />
          <Sweep x={960} y={540} r={284} to={q} />
          <Thud t={t} a={b} x={960} y={540} R={R} />
          {!n && <Crab t={t} x={1640} y={985} s={0.95} mood={t > b ? 'happy' : 'calm'} lx={-0.9} ly={-0.5} />}
        </Floor>
      </g>
    );
  }
  if (n === 1) {
    const a = w('rotational') - 0.2, bow = pr(t, w('symmetry.') + 0.1, w('symmetry.') + 0.5, eio), tw = pr(t, a, a + 0.9, eio);
    return (
      <g><Paint /><Set id="plaza" v={fly(t, [[47.9, 960, 560, 1.03], [50.4, 960, 520, 1.06]])}>
        <Hole t={t} x={HX} y={HY} R={HR} ky={KY} id="s5b" /><FloorLid />
        <Banner t={t} a={a} x0={196} x1={1762} y={300}>rotational symmetry</Banner>
        <Chakri t={t} x={HX} y={910} s={0.74} p={pose(POSE.star, {...POSE.star, rot: 0, hy: -196, ht: 8, al: [-130, -80, -190, -150], ar: [130, -80, 190, -150]}, bow)} sx={Math.cos(tw * Math.PI * 4)} mood={bow > 0.5 ? 'laugh' : 'grin'} hl="open" hr="open" />
        <Crab t={t} x={1300} y={1040 - Math.abs(Math.sin(t * 9)) * 26} s={0.78} mood="happy" /><Jelly t={t} x={560} y={1000} s={0.66} mood="happy" wob={Math.sin(t * 9) * 0.4} />
      </Set></g>
    );
  }
  let i = SNAPS.filter((k) => t >= k).length; // how often it has fitted
  const from = i ? SNAPS[i - 1] + 0.1 : w('It', 2), to = SNAPS[Math.min(3, i)], q = i > 3 ? 360 : i * 90 + pr(t, from, to - 0.08, eio) * 90, lift = i > 3 ? 0 : pr(t, from - 0.02, from + 0.1) * (1 - pr(t, to - 0.08, to, ei)), X = 700, last = SNAPS[Math.max(0, i - 1)], od = w('order');
  let v = fly(t, [[53, 960, 540, 1.02], [57.8, 960, 540, 1.05]]);
  SNAPS.forEach((k) => { v = knock(v, t, k, 10, 0.3); });
  return (
    <g><Paint />
      <Floor t={t} v={v} x={X} tiles={{full: pr(t, SNAPS[3] - 0.05, SNAPS[3] + 0.25), lit: {0: i > 3 ? pr(t, SNAPS[3], SNAPS[3] + 0.2) : 0, 90: i >= 1 ? 1 : 0, 180: i >= 2 ? 1 : 0, 270: i >= 3 ? 1 : 0}}} id="s5c">
        <Ghost x={X} rot={q} lift={lift} o={0.78 * (1 - pr(t, SNAPS[3] + 0.3, SNAPS[3] + 0.7))} />
        <Sweep x={X} y={540} r={284} to={q} o={1} />
        {SNAPS.map((k) => <Thud key={k} t={t} a={k} x={X} y={540} R={R} />)}
        <SwimRing t={t} x={1540} y={520} s={1.1 + 0.12 * pr(t, od - 0.1, od + 0.3, back)} n={i} word={pr(t, od - 0.05, od + 0.3, back)} hop={i ? Math.abs(ring(t, last, 2, 6)) + Math.abs(ring(t, w('four.', 2), 2, 3)) : 0} />
        <Crab t={t} x={1540} y={985 - Math.max(0, ring(t, last, 1.6, 3)) * 70} s={0.95} mood={i ? 'happy' : 'calm'} lx={-0.7} ly={-0.7} />
      </Floor>
    </g>
  );
};

/* ================================================================ 6 */
/** drops that jump up out of the gaps of a rattling lid */
const Leaks: React.FC<{t: number; a: number; h: number}> = ({t, a, h}) => t < a ? null : <g>{[...Array(18)].map((_, i) => { const u = (t * (1.5 + rnd(i)) + rnd(i * 3)) % 1, k = pr(t, a, a + 1.2), x = HX + (rnd(i * 7) - 0.5) * 380, y = HY - 6 - 4 * u * (1 - u) * h * (0.4 + rnd(i * 5)) * k; return <ellipse key={i} cx={x} cy={y} rx={9} ry={14} fill="#d9f8ff" stroke="#2b86ab" strokeWidth={3.5} />; })}</g>;
const S6: S = ({t}) => {
  const w = (q: string, n = 1) => wd(6, q, n), n = shot(t, w('And') - 0.1, w('Look') - 0.18), hum = pr(t, w('pump') - 0.1, w('up.')), dx = Math.sin(t * 95) * 5 * hum;
  if (n === 0)
    return (
      <g><Paint /><Set id="plaza" v={fly(t, [[57.2, 960, 640, 1.12], [60, 940, 690, 1.28]])}>
        <Hole t={t} x={HX} y={HY} R={HR} ky={KY} id="s6" /><FloorLid dy={-Math.abs(Math.sin(t * 40)) * 9 * hum} tilt={Math.sin(t * 47) * 1.4 * hum} />
        <Leaks t={t} a={w('pump')} h={120} />
        <Jelly t={t} x={1400} y={960} s={0.62} mood={hum > 0.3 ? 'shock' : 'calm'} wob={Math.sin(t * 60) * 0.35 * hum} />
        <Chakri t={t} x={690 + dx * 0.6} y={905} s={0.78} p={pose(POSE.stand, POSE.reach, pr(t, w('wakes'), w('up.'), back))} mood="grin" lx={0.9} ly={0.8} hr="grab" />
        <Crab t={t} x={330 + dx * 2} y={1035 - Math.abs(Math.sin(t * 38)) * 12 * hum} s={0.8} mood={hum > 0.3 ? 'shock' : 'calm'} lx={0.8} ly={0.4} />
      </Set></g>
    );
  if (n === 1) {
    const st = w('stopped') + 0.1, q = pr(t, 59.75, st, eio) * 45, f5 = w('forty-five');
    return (
      <g><Paint />
        <Floor t={t} v={knock(fly(t, [[59.8, 960, 540, 1.02], [61, 970, 536, 1.05], [62.6, 975, 534, 1.06]]), t, st, 6, 1.6)} rot={q} lift={0.35 + Math.abs(Math.sin(t * 40)) * 0.14 * pr(t, st, st + 0.3)} water={pr(t, st, st + 0.6)} tiles={{mid: popIn(t, f5 - 0.1)}} id="s6b">
          <Sweep x={960} y={540} r={272} to={q + 6} />
          {[0, 1, 2, 3].map((i) => <Burst key={i} t={t} a={st + 0.25 + i * 0.34} x={960 + Math.cos(0.8 + i * 1.57) * 170} y={540 + Math.sin(0.8 + i * 1.57) * 170} n={9} wide={360} v={430} g={0} life={0.6} seed={i * 7} />)}
          <Turner q={q} away={pr(t, f5 + 0.35, f5 + 0.8, ei)} />
        </Floor>
      </g>
    );
  }
  const d = w('Down!', 2), see = pr(t, d + 0.12, d + 0.3), rat = 1 + pr(t, 62.4, 64.2) * 1.4;
  return (
    <g><Paint /><Set id="plaza" v={fly(t, [[62.3, 960, 720, 1.4], [64.4, 960, 730, 1.62]])} blur={0.7}>
      <Hole t={t} x={HX} y={HY} R={HR + 40} ky={KY} id="s6c" />
      <Leaks t={t} a={61} h={mix(230, 560, pr(t, 62.4, 64))} />
      <Lid x={HX} y={HY - 14 - Math.abs(Math.sin(t * 37)) * 12 * rat} R={HR + 36} ky={KY} rot={45} th={18} tilt={Math.sin(t * 43) * 1.8 * rat} />
      <Chakri t={t} x={HX + Math.sin(t * 90) * 2.5 * rat} y={868 - Math.abs(Math.sin(t * 37)) * 12 * rat} s={0.98} p={POSE.proud} mood={see > 0.5 ? 'blank' : 'proud'} ly={see * 0.9} hl="grab" hr="grab" wag={1.4} />
      <Crab t={t} x={1370} y={1030 - Math.abs(Math.sin(t * 14)) * 34} s={1.05} mood="shock" lx={-0.9} ly={-0.2} up={0.5 + 0.5 * Math.sin(t * 26)} />
    </Set></g>
  );
};

/* ================================================================ 7 */
const S7: S = ({t}) => {
  const w = (q: string, n = 1) => wd(7, q, n), W0 = w('Whoosh!'), c1 = W0 + 0.52, c2 = w('Splat!') - 0.42, sp = w('Splat!');
  if (t < c1) {
    const p = pr(t, W0 - 0.02, W0 + 0.4, ei), y = mix(868, -420, p), top = Math.min(HY - 10, y + 60), sq = t < W0 ? pr(t, W0 - 0.22, W0 - 0.02) * 0.16 : -0.35 * pr(t, W0, W0 + 0.1);
    return (
      <g><Paint /><Set id="plaza" v={knock(fly(t, [[64.1, 960, 725, 1.6], [W0, 960, 730, 1.62], [W0 + 0.4, 960, 560, 1.1]]), t, W0, 30, 0.6)} blur={0.7 * (1 - pr(t, W0, W0 + 0.3))}>
        <Hole t={t} x={HX} y={HY} R={HR + 40} ky={KY} id="s7" />
        {t < W0 && <Leaks t={t} a={61} h={560} />}
        {t > W0 - 0.02 && <Jet t={t} x={HX} y={HY} top={top} w={190} />}
        <Lid x={HX} y={Math.min(HY - 20, y + 110)} R={HR + 36} ky={KY} rot={45} th={18} />
        <Chakri t={t} x={HX} y={y} s={0.98} p={POSE.proud} mood={t < W0 ? 'blank' : 'proud'} ly={t < W0 ? 0.9 : 0} hl="grab" hr="grab" sy={1 - sq} sx={1 + sq * 0.6} />
        <Burst t={t} a={W0} x={HX} y={HY - 10} n={50} v={1500} wide={170} r={18} />
        <Crab t={t} x={mix(1370, 1640, pr(t, W0, W0 + 0.35, eo))} y={1030 - Math.sin(pr(t, W0, W0 + 0.4) * Math.PI) * 150} s={1.05} mood="shock" a={pr(t, W0, W0 + 0.4) * 360} />
      </Set></g>
    );
  }
  if (t < c2) {
    const y = kf(t, [[c1, 1500], [w('monkey.') - 0.15, 470]], eo), face = w('monkey.') + 0.12, late = pr(t, face - 0.02, face + 0.18, back), lx = 1330, a = w('Up', 2), u = cl((t - a + 0.1) / (c2 - a + 0.25)), ly = 1250 - 4 * u * (1 - u) * 900;
    return (
      <g><Paint /><Set id="sky" v={fly(t, [[c1, 960, 640, 1.04], [66.6, 960, 520, 1.08], [68.4, 1000, 520, 1.12]])}>
        <Jet t={t} x={760} y={1200} top={y + 118} w={170} />
        <Chakri t={t} x={760} y={y + sn(t, 0.5) * 8} s={0.98} p={pose(POSE.proud, POSE.star, late)} mood={t > face ? 'shock' : 'proud'} lag={(1 - pr(t, w('monkey.') - 0.1, face)) * 62} lx={t > a ? 0.9 : 0} ly={t > a ? (ly - 400) / 500 : t > face + 0.2 ? 0.9 : 0} hl={late > 0.4 ? 'open' : 'grab'} hr={late > 0.4 ? 'open' : 'grab'} sy={1 + 0.3 * (1 - pr(t, c1, face))} />
        {t > a - 0.1 && <Lid x={lx} y={ly} R={215} ky={1} rot={30 + u * 70} flip={180 * pr(u, 0.22, 0.66, eio)} th={16} />}
        {[...Array(6)].map((_, i) => <path key={i} d={`M${rnd(i) * 1900} ${((t * 2600 + rnd(i * 5) * 1400) % 1500) - 200}v190`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.7 * (1 - pr(t, 66, 66.5))} />)}
      </Set></g>
    );
  }
  const f = pr(t, c2, sp, ei), sink = pr(t, sp + 0.12, sp + 0.75, eio), sq = t < sp ? 0 : Math.max(-0.2, ring(t, sp + 0.02, 2.6, 2.6) * 0.5), burp = w('jelly.') - 0.1, JY = 950, jt = -222 * 1.3 * (1 - sq);
  const lidY = t < sp ? mix(-260, JY + jt - 12, f) : JY + mix(jt - 8, jt * 0.5, sink);
  const lid = <Lid x={960} y={lidY} R={300} ky={0.27} rot={t < sp ? (sp - t) * 160 : 0} up={false} th={24} />;
  return (
    <g><Paint /><Set id="plaza" v={knock(fly(t, [[c2, 960, 700, 1.25], [70.5, 960, 690, 1.34]]), t, sp, 26)} blur={1}>
      <Jelly t={t} x={960} y={JY} s={1.3} mood={t < sp ? 'shock' : t > burp + 0.1 ? 'full' : 'shock'} sq={sq + (t > burp - 0.25 && t < burp ? -0.08 : 0)} wob={ring(t, sp, 3, 1.6) * 1.1} dent={cl((t - sp) * 6)} cherry={false} bubble={cl((t - burp) / 1.15, -0.01, 1)} op={0.82} inside={<g transform={`scale(${1 / 1.3}) translate(-960 ${-JY})`}>{t > sp && lid}</g>} />
      {t <= sp && lid}
      <Burst t={t} a={sp} x={960} y={JY - 260} n={34} v={1000} wide={190} c="#ffb04a" o="#a64a0c" r={17} />
      <g transform={`translate(${mix(960, 1330, pr(t, sp, sp + 0.6, lin))} ${JY - 320 - Math.sin(pr(t, sp, sp + 0.6, lin) * Math.PI) * 220 + pr(t, sp, sp + 0.6, ei) * 330})`}><circle r={32} fill="#e23b3b" stroke="#7a1414" strokeWidth={6} /><circle cx={-10} cy={-10} r={7} fill="#ffd2cb" /></g>
    </Set></g>
  );
};

/* ================================================================ 8 */
const S8: S = ({t}) => {
  const w = (q: string, n = 1) => wd(8, q, n), no = [w('No.'), w('No.', 2), w('No!', 3)], n = shot(t, w('His') - 0.1, no[0] - 0.24);
  if (n === 0) {
    const x = kf(t, [[69.9, 500], [71.2, 500], [72.6, 1190], [75, 1190]]), y = kf(t, [[69.9, 900], [70.5, 850], [71.3, 560], [75, 600]]), pop = 70.75, dl = Math.sin((t - 71) * 3) * 7 * Math.exp(-(t - 71) * 0.5);
    const v = fly(t, [[69.9, 1040, 700, 1.12], [71, 1100, 700, 1.14], [72.8, 1400, 700, 1.42], [74.8, 1440, 700, 1.48]]);
    return (
      <g><Paint /><Set id="plaza" v={v}>
        <Hole t={t} x={HX} y={HY} R={HR} ky={KY} id="s8" />
        <Crane t={t} x={x} hy={y - 175} end={330} lx={-0.2} ly={1} /><Jet t={t} x={HX} y={HY} top={-90} foam={false} />
        <Jelly t={t} {...JEL} s={0.85} cherry={false} mood={t < pop ? 'shock' : 'calm'} dent={1 - pr(t, pop, pop + 0.3, back)} wob={ring(t, pop, 3, 1.5) * 1.2} sq={t < pop ? -0.12 * pr(t, 70.2, pop) : ring(t, pop, 4, 3) * 0.2} />
        <Burst t={t} a={pop} x={500} y={820} n={20} v={600} c="#ffb04a" o="#a64a0c" r={14} />
        <Hung hx={x} hy={y - 175} x={x} y={y} R={188} ky={0.42} rot={20 + pr(t, w('It'), w('round.') + 0.4, eio) * 180} tilt={t > 71 ? dl : 0} goo />
        <DevLever t={t} mood={t > w('Any') ? 'sly' : 'happy2'} was="happy2" since={w('Any')} lx={t > w('Any') ? 0 : -0.8} ly={-0.2} lean={ring(t, w('Easy'), 1.2, 2) * 4 + (t > w('Any') ? 2 * pr(t, w('Any'), w('Any') + 0.3, back) : 0)} />
        <Crab t={t} x={1260} y={1050} s={0.66} mood="stare" lx={0.4} ly={-0.7} />
      </Set></g>
    );
  }
  const stops = [90, 180, 270], j = t < no[1] - 0.22 ? 0 : t < no[2] - 0.45 ? 1 : 2, rot = t < no[0] ? kf(t, [[74.4, 0], [76.15, 360 + 70], [no[0] - 0.05, 450]]) : t < no[1] ? kf(t, [[no[0] + 0.2, 90], [no[1] - 0.04, 180]]) : kf(t, [[no[1] + 0.25, 180], [no[2] - 0.06, 270]]);
  const drop = no.reduce((s, k) => s + (t > k - 0.12 && t < k + 0.2 ? 1 : 0), 0), lift = 0.55 - 0.4 * drop + Math.abs(Math.sin(t * 31)) * 0.1, lit: Record<number, number> = {};
  no.forEach((k, i) => { lit[stops[i]] = pr(t, k - 0.05, k + 0.1) * (1 - pr(t, (no[i + 1] ?? k + 9) - 0.3, (no[i + 1] ?? k + 9) - 0.15)); });
  const jets = (x: number) => [0, 1, 2, 3, 4, 5].map((i) => <Burst key={i} t={t} a={74.5 + i * 0.62} x={x + Math.cos(i * 2.2) * 200} y={540 + Math.sin(i * 2.2) * 200} n={14} wide={360} v={640} g={0} life={0.75} seed={i * 11} />);
  if (n === 1)
    return (
      <g><Paint />
        <Floor t={t} v={fly(t, [[74.3, 960, 540, 1.02], [76.5, 960, 540, 1.12]])} rot={rot} lift={lift} up={false} goo water={1} id="s8b">
          {jets(960)}<Crab t={t} x={1650} y={985} s={0.95} mood="dizzy" />
        </Floor>
      </g>
    );
  const hits = no.map((k) => pr(t, k - 0.16, k, lin)), wet = t > no[0], id = t < no[0] + 0.12 ? 'vikrameasy' : t < no[2] + 0.12 ? 'vikramshock' : 'vikramshock', gh = 1020, fx = 1520, fy = 1330;
  const face = at('vikramshock', fx, fy, gh, [446, 190]);
  return (
    <g><Paint />
      <defs><clipPath id="panL"><path d="M0 0H1090L990 1080H0Z" /></clipPath><clipPath id="panR"><path d="M1110 0H1920V1080H1010Z" /></clipPath></defs>
      <rect width={1920} height={1080} fill="#fffdf6" />
      <g clipPath="url(#panR)">
        <Set id="plaza" v={knock(V(1500, 600, 1.35), t, no[j], 22)} blur={1} />
        <Kid t={t} id={id} x={fx} y={fy} gh={gh} mood={t < no[0] ? 'sly' : t < no[1] ? 'shock' : t < no[2] ? 'worry' : 'sour'} lx={t < no[2] ? -0.7 : 0} ly={0} lean={no.reduce((s, k) => s + ring(t, k, 1.5, 4) * 9, 0)} cap={no.reduce((s, k, i) => s + pr(t, k, k + 0.2) * [0.12, -0.2, 0.9][i], 0)} shade={false} seed={0.9}>
        </Kid>
        {wet && [...Array(9)].map((_, i) => { const u = (t * 1.3 + rnd(i)) % 1; return <ellipse key={i} cx={face[0] - 120 + rnd(i * 3) * 240} cy={face[1] - 40 + u * 520} rx={9} ry={15} fill="#d9f8ff" stroke="#2b86ab" strokeWidth={4} opacity={1 - u} />; })}
      </g>
      <g clipPath="url(#panL)"><g><Floor t={t} x={528} s={0.86} v={V(960, 540, 1.02)} rot={rot} lift={lift} up={false} goo water={1} tiles={{lit}} id="s8c">{jets(528)}</Floor></g></g>
      <path d="M1100 -10L1000 1090" stroke={INK} strokeWidth={30} /><path d="M1100 -10L1000 1090" stroke="#fffdf6" strokeWidth={17} />
      {no.map((k, i) => <Squirt key={i} t={t} p={[690, 372 - i * 12]} q={[face[0] - 20, face[1]]} k={hits[i]} off={pr(t, k + 0.12, k + 0.34, lin)} w={76} up={[170, 230, 120][i]} />)}
      {no.map((k, i) => <Burst key={i} t={t} a={k} x={face[0] - 20} y={face[1]} n={34} v={900} wide={300} r={17} seed={i * 13} life={0.7} />)}
    </g>
  );
};

/* ================================================================ 9 */
const S9: S = ({t}) => {
  const w = (q: string, n = 1) => wd(9, q, n), hat = w('hat.') + 0.12, ch = w('deckchair.') + 0.1, dk = w('duck.'), hol = w('holiday.'), Y = 610 + sn(t, 1.1) * 9 * (1 - 0.6 * pr(t, hol, hol + 0.3));
  const open = pr(t, ch, ch + 0.35, back), lie = pr(t, ch + 0.05, ch + 0.4, back), hy = kf(t, [[hat - 0.75, 1300], [hat - 0.32, 90], [hat, Y - 330]], eio), throwUp = [[78.3, 1330, '#ff9db0'], [78.8, 330, '#9fe0c0'], [79.4, 1500, '#ffe08a'], [79.9, 480, '#c9b0f5'], [80.4, 1300, '#ff9db0']] as const;
  const rise = pr(t, w('giant') - 0.35, dk + 0.25, eo), p = pose(pose(POSE.sit, {...POSE.star, al: [-130, -190, -120, -290], ar: [130, -190, 120, -290]}, pr(t, hat - 0.3, hat - 0.05) * (1 - pr(t, hat + 0.1, hat + 0.4))), POSE.lie, lie), back0 = t > hol - 0.1, arms = pr(t, hol - 0.12, hol + 0.2, back);
  const pp = {...p, al: lie > 0.5 && !back0 ? ([-150, -90, -120, -20] as any) : p.al, ar: lie > 0.5 ? ([mix(150, 150, arms), mix(-100, -230, arms), mix(120, 80, arms), mix(-20, -266, arms)] as any) : p.ar};
  return (
    <g><Paint /><Set id="sky" v={fly(t, [[78.2, 960, 560, 1.12], [82, 960, 540, 1.04], [84.4, 1010, 540, 1.02], [86.8, 945, 530, 1.05]])}>
      <Duck t={t} x={1480} y={mix(1700, 770 + sn(t, 2.2) * 10, rise)} s={1.02} a={sn(t, 3) * 3} lx={-0.7} ly={-0.2} />
      <Jet t={t} x={800} y={1210} top={Y + 34} w={160} />
      {throwUp.map(([a, x, c], i) => { const u = (t - a) / 1.7; return u > 0 && u < 1 ? <Scoop key={i} x={x + u * 90} y={1200 - 4 * u * (1 - u) * 1000} c={c} a={Math.sin(t * 5 + i) * 22} r={44} /> : null; })}
      {t > ch - 0.4 && <Deckchair x={800} y={mix(1300, Y + 12, pr(t, ch - 0.4, ch, eo))} open={open} a={(1 - open) * 40} s={1} />}
      <Chakri t={t} x={800} y={Y - 6 - Math.max(0, ring(t, ch + 0.1, 1.2, 4)) * 60} s={0.98} p={pp} cross armsBack={back0} mood={back0 ? 'bliss' : t < hat - 0.3 ? 'innocent' : t < hat + 0.35 ? 'shock' : t < ch - 0.05 ? 'happy' : t < ch + 0.4 ? 'shock' : 'happy'} lx={t > dk - 0.6 && !back0 ? 0.9 : 0} ly={t < hat ? -0.9 : t < ch ? 0 : 0.2} cap={t > hat ? ring(t, hat, 1.5, 4) * 0.4 : undefined} wag={back0 ? 0.6 : 1.2} />
      {t > hat - 0.8 && t <= hat && <g transform={`translate(800 ${hy + 10}) rotate(${(hat - t) * 700})`}><Cap s={0.96} short /></g>}
      <g transform={`translate(${kf(t, [[84, 2050], [86.2, 1130]], lin)} ${126 + sn(t, 1.4) * 8}) scale(0.9) rotate(${sn(t, 1.4, 0.2) * 7})`}>{t > 84 && <g><path d="M-116 0Q0 -170 116 0Q90 -24 58 0Q30 -24 0 0Q-30 -24 -58 0Q-90 -24 -116 0Z" fill="url(#cCoral)" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M0 -4V136" stroke={INK} strokeWidth={9} /><Crab t={t} x={-35} y={204} s={0.7} mood="stare" lx={-0.8} ly={0.4} up={0.9} shade={false} /></g>}</g>
      {t > hol && [0, 1, 2].map((i) => <path key={i} d={`M${640 + i * 26} ${Y - 300 - i * 14}l-34 -40`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={1 - pr(t, hol + 0.1, hol + 0.6)} />)}
    </Set></g>
  );
};

/* ================================================================ 10 */
const S10: S = ({t}) => {
  const w = (q: string, n = 1) => wd(10, q, n), cut = w('From') - 0.2;
  if (t < cut) {
    const E = {x: 1190, y: 1600, gh: 1500}, h = at('eshalook', E.x, E.y, E.gh, HAND.eshalook);
    return (
      <g><Paint /><Set id="garden" v={fly(t, [[86.2, 960, 540, 1.2], [89.7, 940, 520, 1.3]])} blur={1}><Motes t={t} n={26} c="#fffbe0" o={0.8} r={5} /></Set>
        <g transform={`translate(960 540) scale(${mix(1, 1.05, pr(t, 86.3, 89.6, lin))}) translate(-960 -540)`}>
          <Kid t={t} id="eshalook" {...E} mood={t > w('looks') + 0.5 ? 'happy2' : 'calm'} was="calm" since={w('looks') + 0.5} lx={-0.9} ly={-0.35} shade={false} />
          <g><Windmill x={h[0] - 70} y={h[1] - 330} R={215} rot={(t - 86) * 44} sl={470} sa={-11} /></g>
          <Fist E={E} t={t} />
        </g>
      </g>
    );
  }
  const f = w('front,'), b = w('From', 2), tn = pr(t, b + 0.02, b + 0.62, eio), X = mix(960, 1290, pr(t, b - 0.12, b + 0.5)), pic = popIn(t, b - 0.2, 0.4), bends = t < b + 0.3 ? pr(t, w('arms') - 0.15, w('way.'), eio) : pr(t, w('other') - 0.35, w('way.', 2) + 0.05, eio);
  return (
    <g><Paint /><Set id="garden" v={fly(t, [[cut, 960, 500, 1.35], [94.5, 960, 480, 1.45]])} blur={1}><Motes t={t} n={26} c="#fffbe0" o={0.8} r={5} /></Set>
      {pic > 0 && <g transform={`translate(${mix(960, 500, cl(pic))} 520) scale(1.45)`}><Photo x={0} y={0} r={-3} k={1}><Windmill x={0} y={0} R={128} bends={1} /></Photo></g>}
      <g transform={`translate(${X} 470) rotate(${sn(t, 4) * 2})`}><Windmill x={0} y={0} R={mix(350, 320, tn)} rot={0} turn={tn} sl={900} bends={bends} /></g>
    </g>
  );
};
/** her fingers go in front of the stick: the same picture again, only the fist */
const Fist: React.FC<{E: {x: number; y: number; gh: number}; t: number; id?: string; box?: [number, number, number, number]}> = ({E, t, id = 'eshalook', box = [0, 372, 62, 100]}) => {
  const a = at(id, E.x, E.y, E.gh, [box[0], box[1]]), b = at(id, E.x, E.y, E.gh, [box[0] + box[2], box[1] + box[3]]), u = 'fist' + id;
  return <g><clipPath id={u}><rect x={a[0]} y={a[1]} width={b[0] - a[0]} height={b[1] - a[1]} rx={8} /></clipPath><g clipPath={`url(#${u})`}><Kid t={t} id={id} {...E} shade={false} /></g></g>;
};

/* ================================================================ 11 */
const S11: S = ({t}) => {
  const w = (q: string, n = 1) => wd(11, q, n), cut = w('And') - 0.14;
  if (t < cut) {
    const E = {x: 520, y: 1036, gh: 890}, h = at('eshapoint', E.x, E.y, E.gh, HAND.eshapoint), u = w('upside'), hop = ring(t, w('lid'), 1.5, 3);
    return (
      <g><Paint /><Set id="plaza" v={fly(t, [[94, 960, 550, 1.04], [97.6, 985, 552, 1.08]])}>
        <Crane t={t} x={1370} hy={300} mast={1790} lx={-0.8} ly={t > u ? 1 : 0.3} end={1000} />
        <Hung hx={1370} hy={300} x={1370} y={505} R={270} ky={0.62} rot={sn(t, 3) * 8} tilt={sn(t, 1.7) * 3 + ring(t, u, 2, 3) * 12} />
        <Windmill x={h[0] - 26} y={h[1] - 168} R={104} turn={1} rot={t * 20} sl={210} sa={-9} />
        <Kid t={t} id="eshapoint" {...E} mood={t > u + 0.5 ? 'happy' : 'shock'} was="shock" since={u + 0.5} lx={0.7} ly={-0.7} dip={0.03 * Math.max(0, hop)} lean={hop * 2} />
        <DevSmall t={t} u={u + 0.25} />
      </Set></g>
    );
  }
  const q = pr(t, w('turn') - 0.05, w('changes') + 0.75, eio) * 360, wm = pr(t, w('which') - 0.05, w('arms')), X1 = 545, X2 = 1375;
  return (
    <g><Paint /><Set id="floor" v={fly(t, [[cut, 960, 540, 1.03], [101, 960, 540, 1.08]])}>
      <circle cx={X1} cy={540} r={362} fill="#fbf0d8" stroke={INK} strokeWidth={6} /><circle cx={X1} cy={540} r={344} fill="none" stroke="#4dbfd0" strokeWidth={22} />
      <Hole t={t} x={X1} y={540} R={R} id="s11" water={0.35} />
      <g transform={`translate(${X1} 540)`}><Bends R={R} p={wm} c="#ffd23f" /></g>
      <g transform={`translate(${X2} 530)`}><Lid x={0} y={0} R={R - 5} up={false} rot={q} th={22} shadow={46} /><g transform={`rotate(${q}) scale(-1 1)`}><Bends R={R} p={pr(t, cut + 0.05, cut + 0.5)} c="#ffffff" /></g></g>
      <Crab t={t} x={960} y={1005} s={0.95} mood={t > w('bend.') ? 'shock' : 'calm'} lx={Math.sin(t * 5) > 0 ? 1 : -1} ly={-0.6} up={t > w('bend.') ? 1 : 0} />
    </Set></g>
  );
};
/** Dev behind, dripping: the penny drops */
const DevSmall: React.FC<{t: number; u: number}> = ({t, u}) => t < u ? <Kid t={t} id="vikrampuzzled" x={1010} y={1010} gh={440} mood="worry" lx={0.7} ly={-0.8} seed={0.1} /> : <Kid t={t} id="vikramshock" x={1010} y={1010 - 60 * Math.max(0, Math.sin(cl((t - u) / 0.32) * Math.PI))} gh={440} mood="shock" lx={0.6} ly={-0.7} dip={0.05 * Math.max(0, ring(t, u + 0.32, 2.4, 5))} seed={0.1} />;

/* ================================================================ 12 */
const S12: S = ({t}) => {
  const w = (q: string, n = 1) => wd(12, q, n), A = w('This'), a1 = w('No.'), B = w('That'), b1 = w('No.', 2), off = w('no', 3), first = t < B - 0.12;
  const fold = first ? pr(t, A + 0.02, a1 - 0.08, eio) * (1 - pr(t, a1 + 0.42, B - 0.15, eio)) : pr(t, B + 0.02, b1 - 0.06, eio) * (1 - pr(t, b1 + 0.36, b1 + 0.74, eio)), miss = first ? pr(t, a1 - 0.06, a1 + 0.05) : pr(t, b1 - 0.05, b1 + 0.05), line = first ? 0 : 36;
  const slide = pr(t, off + 0.05, off + 0.95, ei), neat = w('neat.'), y = 545, shy = t > a1 + 0.4, preen = pr(t, w('looks') - 0.1, neat + 0.3, eio), wag = ring(t, a1, 3, 3) * 5 + ring(t, b1, 3, 3) * 5;
  const crease = t < w('fold') - 0.1 || t > b1 ? 0 : first ? pr(t, w('fold'), w('fold') + 0.3) * (1 - pr(t, a1 + 0.3, a1 + 0.4)) : 1;
  return (
    <g><Paint /><Set id="garden" v={fly(t, [[100.4, 960, 540, 1.02], [110.4, 960, 540, 1.05]])}>
      <Shimmer t={t} y0={860} y1={950} x0={420} x1={1500} n={26} c="#ffffff" o={0.6} />
      <path d="M150 236Q960 300 1800 262" fill="none" stroke={INK} strokeWidth={9} /><path d="M150 236Q960 300 1800 262" fill="none" stroke="#e6c48d" strokeWidth={4} />
      <g transform={`rotate(${sn(t, 3.3) * 1.6 + wag + (preen > 0 && preen < 1 ? Math.sin(preen * Math.PI * 2) * 12 : 0)} 1060 272)`}>
        <PaperLid t={t} x={1060} y={y + 18} R={290} line={line} fold={fold} miss={miss * (fold > 0.9 ? 1 : 0)} crease={crease} mood={shy ? 'oops' : 'proud'} id="s12" />
        <g transform="translate(1060 268)"><path d="M-13 -34H13L9 40H-9Z" fill="url(#cWood)" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M-11 -4H11" stroke="#8c9aa8" strokeWidth={6} /></g>
      </g>
      {t > neat - 0.1 && t < neat + 0.9 && [[770, 330], [1350, 380], [1300, 760], [820, 740]].map(([x0, y0], i) => { const k = Math.sin(cl((t - neat + 0.1 - i * 0.12) / 0.6) * Math.PI); return <path key={i} transform={`translate(${x0} ${y0}) scale(${46 * k})`} d="M0-1Q.12-.12 1 0Q.12.12 0 1Q-.12.12-1 0Q-.12-.12 0-1Z" fill="#fffbd8" stroke="#e0a51d" strokeWidth={0.07} />; })}
      <Kid t={t} id={t < A - 0.1 ? 'eshaask' : t < off + 0.2 ? 'eshalook' : 'eshaask'} x={t < A - 0.1 || t >= off + 0.2 ? 390 : 330} y={1062} gh={730} mood={t < A - 0.1 ? 'happy2' : t < off + 0.2 ? 'worry' : 'happy'} lx={t < A - 0.1 ? 0.5 : 0.9} ly={-0.3} seed={0.15} />
      <Crab t={t} x={1640} y={1046} s={0.85} mood={t > a1 && t < a1 + 0.5 ? 'shock' : t > b1 && t < b1 + 0.6 ? 'shock' : 'calm'} lx={-0.8} ly={-0.8} a={first ? 0 : pr(t, B, B + 0.3) * -24} />
      <g transform={`translate(${slide * 1350} ${slide * slide * 1150}) rotate(${slide * 38} 1060 146)`}>{slide <= 0 && t > w('both') + 0.12 && [730, 1390].map((x0) => <g key={x0}><path d={`M${x0} -40V120`} stroke={INK} strokeWidth={8} /><path d={`M${x0} -40V120`} stroke="#e6c48d" strokeWidth={3.5} /></g>)}<Ribbon t={t} a={w('both') - 0.1} x={1060} y={146} s={74} c="#2f8f9b">line of symmetry?</Ribbon></g>
    </Set></g>
  );
};

/* ================================================================ 13 */
const DUCKUP: P = [470, 400];
/** the end of the story on the plaza: the monkey in the jelly, the duck on his head, everybody laughing */
const After: S = ({t}) => {
  const B = wd(13, 'Boing!'), Dk = wd(13, 'Thank') + 0.12, sq = t < B ? 0 : Math.max(-0.16, ring(t, B, 2.4, 2.2) * 0.42) + ring(t, Dk, 3, 3.5) * 0.14, JY = 1000, s = 0.95, top = -222 * s * (1 - sq), fall = pr(t, B - 0.42, B, ei), hy = t < B ? mix(-160, JY + top + 60, fall) : JY + top + 34 + ring(t, B, 2.4, 2.2) * 20;
  const dy = t < Dk ? mix(-500, hy - 60, pr(t, Dk - 0.4, Dk, ei)) : hy - 60, dsq = t < Dk ? 0 : Math.max(0, Math.sin(cl((t - Dk) / 0.45) * Math.PI)), chair = pr(t, B - 0.1, B + 0.35, ei), laugh = t > B + 0.1;
  const body = t < B && <Chakri t={t} x={HX} y={hy + 130} s={0.66} p={POSE.star} mood="shock" cap hl="open" hr="open" sy={1.12} sx={0.92} />;
  return (
    <Set id="plaza" v={knock(knock(fly(t, [[117.8, 960, 600, 1.1], [121, 960, 560, 1.06]], 0.5), t, B, 16), t, Dk, 10)}>
      <Hole t={t} x={HX} y={HY} R={HR} ky={KY} id="aft" /><FloorLid />
      <Kid t={t} id={laugh ? 'eshalaugh' : 'eshaask'} x={330} y={1055} gh={560} mood={laugh ? 'laugh' : 'shock'} lx={0.6} dip={laugh ? 0.012 * Math.abs(Math.sin(t * 11)) : 0} seed={0.4} />
      <Kid t={t} id={laugh ? 'vikramlaugh' : 'vikramshock'} x={1590} y={1050} gh={560} mood={laugh ? 'laugh' : 'shock'} lx={-0.6} ly={-0.4} dip={laugh ? 0.014 * Math.abs(Math.sin(t * 10 + 1)) : 0} seed={0.8} />
      <Deckchair x={1290} y={mix(-300, 960, chair)} s={0.42} a={(1 - chair) * 80 + ring(t, B + 0.35, 2, 4) * 10} />
      <Jelly t={t} x={HX} y={JY} s={s} mood={t < B ? 'shock' : 'happy'} sq={sq} wob={ring(t, B, 2.8, 1.4) * 0.8} dent={t < B ? 0 : 0.7} cherry={false} />
      {body}
      {t >= B && (
        <g>
          <g transform={`translate(${HX + ring(t, B, 2.8, 1.4) * 22} ${hy - 26}) scale(0.66)`}><g clipPath="url(#neck)"><Chakri t={t} x={0} y={0} only="head" mood={t < Dk ? 'blank' : 'bliss'} cap /></g></g>
          <defs><clipPath id="neck"><path d="M-220 -420H220V56Q0 108 -220 56Z" /></clipPath></defs>
          <Burst t={t} a={B} x={HX} y={JY + top} n={30} v={950} wide={180} c="#ffb04a" o="#a64a0c" r={15} />
        </g>
      )}
      {t > Dk - 0.42 && <Duck t={t} x={HX + 14} y={dy - 96} s={0.44} sq={dsq} lx={-0.5} ly={0.3} a={ring(t, Dk, 1.4, 2) * 8} />}
      <Crab t={t} x={720} y={1056} s={0.7} mood="happy" lx={0.7} ly={-0.6} />
    </Set>
  );
};
const S13: S = ({t}) => {
  const w = (q: string, n = 1) => wd(13, q, n), C = w('Clunk!'), f0 = w('flips') - 0.18, n = shot(t, w('The', 3) - 0.12, w('He') - 0.1, w('Oh.') - 0.14, w('Boing!') - 0.44);
  if (n === 0) {
    const u = cl((t - f0) / (C - f0)), x = mix(1290, HX, u), y = mix(700, HY, u) - 4 * u * (1 - u) * 270, jt = mix(TOP, HY + 2, pr(t, C + 0.04, w('stops.') + 0.1, eio)), hx = 1290, wind = t < f0 ? pr(t, f0 - 0.35, f0 - 0.08) * 60 : 0, hook = 520 + wind - pr(t, f0 - 0.05, f0 + 0.15, eo) * 170;
    let v = fly(t, [[110, 960, 560, 1.06], [C, 960, 580, 1.08], [114.6, 960, 560, 1.04]]); v = knock(v, t, C, 24);
    return (
      <g><Paint /><Set id="plaza" v={v}>
        <Hole t={t} x={HX} y={HY} R={HR} ky={KY} id="s13" />
        <Crane t={t} x={hx} hy={hook} lx={-0.6} ly={t > f0 ? -0.4 : 0.8} />
        {t >= C && <FloorLid />}
        <Kid t={t} id={t > C ? 'eshalaugh' : 'eshaask'} {...ESHA} mood={t > C ? 'happy' : 'worry'} lx={0.7} ly={-0.4} seed={0.4} /><Jelly t={t} {...JEL} cherry={false} wob={ring(t, C, 3, 2) * 0.5} />
        <Jet t={t} x={HX} y={HY - (t > C ? 6 : 0)} top={jt} />
        <Holiday t={t} x={HX} y={TOP - 8} s={0.6} mood={t > C + 0.2 ? 'calm' : 'bliss'} ly={0} duck={DUCKUP} ds={0.5} />
        {t < f0 ? <Hung hx={hx} hy={hook} x={hx} y={hook + 180} R={186} ky={0.42} rot={0} /> : t < C && <Lid x={x} y={y} R={mix(186, HR - 3, u)} ky={mix(0.62, KY, u * u)} up={false} flip={540 * u} th={16} />}
        <Thud t={t} a={C} x={HX} y={HY} R={HR} ky={KY} /><Burst t={t} a={C} x={HX} y={HY - 10} n={30} v={900} wide={170} />
        {t > 113.6 && t < 114.4 && <ellipse cx={HX} cy={mix(HY - 180, HY, pr(t, 113.6, 113.95, ei))} rx={10} ry={16} fill="#d9f8ff" stroke="#2b86ab" strokeWidth={4} opacity={t < 113.95 ? 1 : 0} />}
        <DevLever t={t} mood={t > C + 0.1 ? 'happy' : 'calm'} was="calm" since={C + 0.1} lx={-0.8} ly={-0.2} lean={ring(t, f0, 1.3, 3) * 7} />
        <Crab t={t} x={740} y={1048 - Math.max(0, ring(t, C, 1.4, 3)) * 80} s={0.64} mood={t > C ? 'happy' : 'calm'} lx={0.7} ly={-0.7} />
      </Set></g>
    );
  }
  if (n === 1 || n === 3) {
    const st = n === 3, tap = st ? 0 : Math.max(0, Math.sin((t - 115.0) * 9)) * pr(t, 115, 115.2);
    return (
      <g><Paint /><Set id="plaza" v={st ? fly(t, [[117.4, 925, 300, 1.55], [118.2, 925, 295, 1.66]], 0) : fly(t, [[114.4, 850, 340, 1.35], [116.6, 860, 330, 1.5]])} blur={0.5}>
        <Holiday t={t} x={HX} y={TOP - 8} s={0.6} mood={st ? 'blank' : t > 115.6 ? 'worry' : 'calm'} lx={st ? 0 : t > 115 ? 0.9 : 0} ly={st ? 0 : t > 115 ? 0.7 : 0} foot={tap} duck={DUCKUP} ds={0.5} />
        {!st && t > 115 && [0, 1].map((i) => { const u = ((t - 115) * 1.43 + i * 0.5) % 1; return <ellipse key={i} cx={1086} cy={332} rx={14 + 44 * u} ry={5 + 14 * u} fill="none" stroke="#fff" strokeWidth={6} opacity={1 - u} />; })}
      </Set></g>
    );
  }
  if (n === 2) {
    // straight down below him: the lid is shut, the floor is far, and the crab is already pushing the jelly into place
    const u = pr(t, w('looks') + 0.05, w('Oh.') - 0.2, eio), x = mix(420, HX, u);
    return (
      <g><Paint /><Set id="plaza" v={fly(t, [[116.2, 960, 420, 1.18], [116.75, 960, 560, 1.05], [117.8, 960, 566, 1.09]])}>
        <Hole t={t} x={HX} y={HY} R={HR} ky={KY} id="s13d" /><FloorLid />
        <Holiday t={t} x={HX} y={TOP - 8} s={0.6} mood="shock" lx={0} ly={1} duck={DUCKUP} ds={0.5} />
        <Jelly t={t} x={x} y={1005} s={0.86} cherry={false} mood="shock" wob={u > 0 && u < 1 ? -0.7 + Math.sin(t * 30) * 0.2 : ring(t, 117.5, 3, 3) * 0.8} />
        <Crab t={t} x={x - 268} y={1040} s={0.9} lx={0.8} mood={u < 1 ? 'shock' : 'calm'} run={u > 0 && u < 1 ? 1 : 0} a={u > 0 && u < 1 ? 14 : 0} up={0.4} />
        {u > 0 && u < 1 && [0, 1, 2].map((i) => <circle key={i} cx={x - 340 - i * 46} cy={1034 - i * 10 + sn(t, 0.2, i * 0.3) * 8} r={20 - i * 4} fill="#fff" stroke="#c8b48c" strokeWidth={4} opacity={0.85} />)}
      </Set></g>
    );
  }
  return <g><Paint /><After t={t} /></g>;
};

/* ================================================================ 14, 15 */
const Ledge: React.FC = () => <g><rect x={-10} y={1004} width={1940} height={90} fill="#fdf3dd" stroke={INK} strokeWidth={6} /><path d="M0 1016H1920" stroke="#fff" strokeWidth={9} /><path d={[...Array(12)].map((_, i) => `M${80 + i * 176} 1006L${40 + i * 184} 1090`).join('')} stroke="#d9c49a" strokeWidth={4} /></g>;
const Sheet: React.FC<{rot: number; dx?: number; c?: string}> = ({rot, dx = 0, c = '#d4f0fb'}) => {
  const {x, y, w, h} = OUTLINE, up = Math.abs(Math.sin((rot * Math.PI) / 180));
  return <g data-sheet={rot.toFixed(1)} data-w={w} data-h={h} transform={`translate(${x + dx} ${y})`}><g transform={`translate(${14 * up} ${26 * up}) rotate(${rot})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#20456b" opacity={0.28 * cl(up * 4)} /></g><g transform={`rotate(${rot})`}><rect x={-w / 2 + 2} y={-h / 2 + 2} width={w - 4} height={h - 4} fill={c} stroke={INK} strokeWidth={6} /></g></g>;
};
const S14: S = ({t}) => {
  const w = (q: string, n = 1) => wd(14, q, n), z = mix(1, 0.5, pr(t, w('Your') - 0.15, w('This') - 0.25, eio)), plain = pr(t, w('screen') - 0.05, w('screen') + 0.4), q = w('how'), think = pr(t, LE(14), LE(14) + 0.3), pk = pr(t, w('turn.', 1) + 0.9, w('turn.', 1) + 1.4, back);
  const {x, y, w: W, h: H} = OUTLINE, hint = pr(t, w('outline?') - 0.05, w('outline?') + 0.2) * (0.5 + 0.5 * sn(t, 1.1));
  return (
    <g><Paint /><Wall t={t} glow={hint} /><Ledge />
        <Kid t={t} id="eshaask" x={1700} y={1056} gh={620} mood={t > q ? 'happy2' : 'calm'} was="calm" since={q} lx={t > LE(14) ? 0 : -0.7} ly={-0.2} lean={ring(t, q, 1, 2) * 3} seed={0.6} />
      {plain < 1 && <g transform={`translate(960 540) scale(${z}) translate(-960 -540)`}><clipPath id="scr"><rect width={1920} height={1080} /></clipPath><g clipPath="url(#scr)"><After t={t} /></g><rect width={1920} height={1080} fill="none" stroke={INK} strokeWidth={z < 0.98 ? 11 : 0} /></g>}
      {plain > 0 && <g opacity={plain}><Sheet rot={0} /></g>}
      {t > w('rectangle.') && t < w('rectangle.') + 0.95 && <rect x={x - W / 2} y={y - H / 2} width={W} height={H} fill="none" stroke="#ff7a5c" strokeWidth={16} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - pr(t, w('rectangle.') - 0.05, w('rectangle.') + 0.6)} strokeLinecap="round" opacity={1 - pr(t, w('rectangle.') + 0.7, w('rectangle.') + 0.95)} />}
      <Sweep x={960} y={540} r={150} to={360 * pr(t, w('one') - 0.05, w('turn,', 2) + 0.35, eio)} fill={0} o={1 - pr(t, w('times') - 0.1, w('times') + 0.3)} />
      {z < 0.6 && <g>
        <Crab t={t} x={mix(560, 1120, pr(t, 121.4, 123.4, eio))} y={y - H / 2 - 6} s={0.78} run={t > 121.4 && t < 123.4 ? 1 : 0} mood="calm" lx={think ? Math.sin(t * 4) : 0.6} ly={0.8} up={think * (0.5 + 0.5 * Math.sin(t * 7))} a={think * sn(t, 1.7) * 24} />
        <Chakri t={t} x={mix(-200, 225, pk)} y={940} s={0.8} p={{...POSE.stand, rot: 4, ar: [150, -100, mix(104, 62, think), mix(-40, -186, think)]}} mood={think ? 'worry' : 'innocent'} lx={0.8} ly={-0.4} hr={think ? 'point' : 'mitt'} hra={think ? -14 : undefined} a={sn(t, 2) * 2} />
      </g>}
    </g>
  );
};
const S15: S = ({t}) => {
  const w = (q: string, n = 1) => wd(15, q, n), a0 = w('quarter') - 0.02, no = w('No!'), h0 = w('Half') + 0.06, y1 = w('Yes.'), f0 = w('full') - 0.02, y2 = w('Yes.', 2);
  const rot = kf(t, [[a0, 0], [no - 0.02, 90]], ei) + kf(t, [[h0, 0], [y1 - 0.05, 90]]) + kf(t, [[f0, 0], [y2 - 0.05, 180]]) + ring(t, no, 5, 5) * 3, shove = mix(a0, no - 0.02, 0.91), u = (t - shove) / 1.05, od = w('order'), two = t > w('So') - 0.1;
  const click = Math.max(0, 1 - Math.abs(t - y1 - 0.2) / 0.42) * (t > y1 - 0.05 ? 1 : 0) + (t > y2 - 0.05 ? 1 - pr(t, y2 + 0.4, y2 + 0.9) : 0), n = t >= y2 ? 2 : t >= y1 ? 1 : 0, bad = t > no - 0.05 && t < h0 ? 1 - pr(t, h0 - 0.2, h0) : 0;
  const v = `translate(${ring(t, no, 6, 6) * 10} ${ring(t, y1, 6, 8) * 7 + ring(t, y2, 6, 8) * 9})`;
  return (
    <g><Paint /><g transform={v}><Wall t={t} glow={cl(click)} c="#b8ffb0" /><Ledge />
      {u < 0 && <Crab t={t} x={1120} y={264} s={0.78} lx={-0.2} ly={0.9} mood={t > a0 ? 'shock' : 'calm'} />}
      <Sheet rot={rot} c={bad > 0.3 ? '#ffd3c8' : click > 0.3 ? '#dcffd9' : '#d4f0fb'} />
      {u >= 0 && u < 1 && <g transform={`translate(${1140 + 210 * u} ${264 - 760 * u + 1700 * u * u}) rotate(${u * 540})`}><Crab t={t} x={0} y={0} s={0.78} mood="shock" up={1} shade={false} /></g>}
      {t > w('Half') + 0.6 && <Crab t={t} x={kf(t, [[131.5, 1420], [132.4, 1330]])} y={1062} s={0.72} mood={t > y2 ? 'happy' : 'dizzy'} lx={-0.6} ly={-0.7} />}
      <SwimRing t={t} x={236} y={330} s={0.78 * popIn(t, 129.2)} n={n} word={pr(t, w('So') - 0.1, w('So') + 0.25, back)} hop={Math.abs(ring(t, y1, 2, 5)) + Math.abs(ring(t, y2, 2, 5)) + Math.abs(ring(t, od, 2, 5)) * 0.6 + Math.abs(ring(t, w('two.'), 2, 4))} />
      <Kid t={t} id={two ? 'eshatwo' : 'eshaask'} x={1710} y={1056} gh={620} mood={t < no ? 'calm' : t < y1 ? 'worry' : 'happy'} was={t < no ? 'calm' : t < y1 ? 'calm' : 'worry'} since={t < y1 ? no : y1} lx={two ? 0 : -0.8} ly={-0.1} lean={ring(t, w('So') - 0.1, 1.4, 4) * 4} seed={0.6} />
      <Chakri t={t} x={225} y={940} s={0.8} p={pose(POSE.stand, POSE.star, pr(t, y1, y1 + 0.2) * (1 - pr(t, y1 + 0.6, y1 + 0.8)) + pr(t, y2, y2 + 0.2))} mood={t > y1 ? 'laugh' : t > no ? 'shock' : 'worry'} lx={0.9} ly={-0.3} hl="open" hr="open" />
    </g></g>
  );
};

/* ================================================================ 16, 17 */
const PY = 925;
/** the garden with his own little fountain. thumb = 0..1 */
const Garden: React.FC<{t: number; v?: View; pr1?: number; steal?: number; mood: any; lx?: number; ly?: number; thumb?: number; spin?: number; duck?: number}> = ({t, v = V(), pr1 = 0, steal = 0, mood, lx = 0, ly = 0, thumb = 0, spin = 0, duck = 0}) => {
  const y = 742 + sn(t, 1) * 6, p = {...POSE.sit, ar: [mix(150, thumb ? 190 : 140, Math.max(pr1, thumb)), mix(-90, -110, Math.max(pr1, thumb)), mix(98, thumb ? 170 : 26, Math.max(pr1, thumb)), mix(-14, thumb ? -170 : -94, Math.max(pr1, thumb))] as any, al: [mix(-150, -420, steal), mix(-90, -160, steal), mix(-98, -1500, steal), mix(-14, -260, steal)] as any};
  return (
    <Set id="garden" v={v}>
      <Shimmer t={t} y0={860} y1={955} x0={330} x1={1600} n={36} c="#ffffff" o={0.65} />
      <g transform={`translate(${500 + sn(t, 5) * 16} ${912 + sn(t, 1.6) * 5}) scale(${Math.cos(spin * Math.PI * 2) || 0.01} 1)`}><Duck t={t} x={0} y={0} s={0.52} a={sn(t, 1.6, 0.2) * 2.5} lx={0.8} ly={-0.3} sq={duck} /></g>
      <ellipse cx={500} cy={914} rx={130} ry={12} fill="#c9f4ff" opacity={0.7} />
      <Jet t={t} x={HX} y={PY} top={y + 16} w={120} drops={16} />
      <Chakri t={t} x={HX} y={y} s={0.86} p={p} cross mood={mood} lx={lx} ly={ly} hr={thumb > 0.3 ? 'thumb' : 'mitt'} hra={thumb > 0.3 ? 0 : undefined} hl="open" cap />
      <Crab t={t} x={1390} y={912} s={0.72} mood={steal > 0.3 ? 'shock' : 'calm'} lx={-0.7} ly={-0.6} shade={false} up={steal > 0.3 ? 1 : 0.2} />
      <g transform="translate(1390 912)"><path d="M-96 -12Q0 30 96 -12Q104 26 60 36H-60Q-104 26 -96 -12Z" fill="#f2705c" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M-52 4L-46 34M0 12V36M52 4L46 34" stroke="#fffaf0" strokeWidth={16} /></g>
    </Set>
  );
};
const S16: S = ({t}) => {
  const w = (q: string, n = 1) => wd(16, q, n), any = w('anything') - 0.1, C = w('Chakri?', 2), hp = pr(t, w('promises') - 0.2, w('promises') + 0.1, back), st = pr(t, any - 0.35, any + 0.05, ei), hand = pr(t, any + 0.15, any + 0.55, eo), tug = pr(t, C + 0.35, 142.6, eio) * 5;
  const v = fly(t, [[135.2, 960, 640, 1.35], [137.6, 960, 560, 1.06], [139.4, 960, 560, 1.06], [140.6, 960, 540, 1.02]], 1 - pr(t, 139, 140.6));
  return (
    <g><Paint /><Wall t={t} />
      <g transform={`rotate(${tug} 960 540)`}><Garden t={t} v={v} pr1={hp} spin={2 * pr(t, w('never') - 0.05, w('turn') + 0.1, eio)} steal={st} mood={t < w('promises') ? 'bliss' : t < any + 0.4 ? 'innocent' : t < C + 0.15 ? 'whistle' : 'grin'} lx={t > C + 0.15 ? 0 : t > any + 0.3 ? 0.9 : 0} ly={t > w('promises') && t < any + 0.4 ? -0.8 : 0} />{tug > 0 && <rect width={1920} height={1080} fill="none" stroke={INK} strokeWidth={14} />}
        <Reach x={mix(2140, 1846, hand)} y={mix(-90, 64, hand)} from={[2300, 380]} bend={60} s={1.9} ha={-64} />
      </g>
    </g>
  );
};
const S17: S = ({t}) => {
  const w = (q: string, n = 1) => wd(17, q, n), z0 = mix(1, 0.5, pr(t, 141.85, 142.55, eio)), done = w('turn.') + 0.62, rot = 5 * (1 - pr(t, 141.9, 142.1)) * 0 + mix(4.2, 180, pr(t, 142.0, done, eio)), zoom = mix(1, 2.16, pr(t, w('Now') - 0.05, w('fountain') + 0.45, eio)), go = done + 0.05;
  const glow = pr(t, w('still') - 0.1, w('fits.')) * (1 - pr(t, w('The', 2), w('The', 2) + 0.4)), pic = w('picture'), thumb = pr(t, w('monkey.') - 0.15, w('monkey.') + 0.2, back), sqk = LE(17) + 1.7, duck = t > sqk ? Math.max(0, Math.sin(cl((t - sqk) / 0.4) * Math.PI)) + Math.max(0, Math.sin(cl((t - sqk - 0.55) / 0.3) * Math.PI)) * 0.7 : 0;
  const c = Math.cos((rot * Math.PI) / 180), s = Math.sin((rot * Math.PI) / 180), px = 886 * z0, py = -476 * z0, hx = 960 + px * c - py * s, hy = 540 + px * s + py * c, away = pr(t, go, go + 0.35, ei), tip = pr(t, pic - 0.05, pic + 0.35, ei), drop = Math.max(0, t - pic - 0.3);
  return (
    <g><Paint />
      <g transform={`translate(960 540) scale(${zoom}) translate(-960 ${-mix(540, 482, cl((zoom - 1) / 1.16))})`}>
        <Wall t={t} glow={cl(glow)} c="#b8ffb0" />
        <g data-screen={rot.toFixed(1)} transform={`translate(960 540) rotate(${rot}) scale(${z0}) translate(-960 -540)`}><clipPath id="gar"><rect width={1920} height={1080} /></clipPath><g clipPath="url(#gar)"><Garden t={t} steal={1 - pr(t, go + 0.2, go + 0.7, eo)} mood={t < done ? 'grin' : t < w('Now') ? 'innocent' : thumb > 0.3 ? (t > sqk && t < sqk + 1 ? 'shock' : 'happy') : 'grin'} lx={t > sqk && t < sqk + 1.1 ? -0.9 : t > pic && t < w('Now') ? 0.7 : 0} ly={0} thumb={thumb} duck={duck} /></g><rect width={1920} height={1080} fill="none" stroke={INK} strokeWidth={13} /></g>
        {away < 1 && <Reach x={hx + away * 700} y={hy + away * 300} from={[mix(2300, 1500, pr(t, 142, done)), mix(380, 1300, pr(t, 142, done))]} bend={60} s={1.9 * mix(1, 0.62, pr(t, 141.85, 142.55))} ha={-64 + rot * 0.6} />}
        {t > done && drop < 1 && <g transform={`translate(${1180 + drop * 260} ${264 - drop * 300 + drop * drop * 2200})`}><g transform={`rotate(${tip * 60 + drop * 500} 0 -44)`}><Crab t={t} x={0} y={0} s={0.72} mood={t > w('not.') ? 'dizzy' : t > pic ? 'shock' : 'happy'} lx={-0.6} ly={0.8} shade={false} /></g></g>}
      </g>
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0}, {C: S1, k: 'cut'}, {C: S2, from: ['#ffd23f', 960, 700]}, {C: S3, k: 'cut'}, {C: S4, k: 'cut'}, {C: S5, k: 'cut'}, {C: S6, from: ['#59c7d4', 960, 700]}, {C: S7, k: 'cut'}, {C: S8, from: ['#ff9a2e', 960, 620]},
  {C: S9, k: 'cut'}, {C: S10, k: 'cut'}, {C: S11, k: 'cut'}, {C: S12, from: ['#ffd23f', 1060, 540]}, {C: S13, from: ['#59c7d4', 1290, 640]}, {C: S14, k: 'cut'}, {C: S15, k: 'cut'}, {C: S16, from: ['#7cc6e6', 960, 640]}, {C: S17, k: 'cut'},
];
