// "Is Work That Earns Zero Worth Zero?"  One scene per line of script.txt.
import React from 'react';
import {Glow, L, LE, Pic, Motes, Rays, Spark, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {CREAM, Txt} from './text';
import {
  Bicycle, Big, Bin, Bowl, Bug, Can, Card, Chair, Cloud, Coin, Duster, Flower, Frog, Hanky, Hat, Heart, HeartHand, Iris, Kid, LINE, Lily, Mill, Pad, Paint, Palm, Plank, Pot, Price, Reader, Rings, Rope,
  PalmHand, Set, Slab, Shade, Shoe, Splash, Spoon, Stitched, Table, Total, Trolley, ZeroTag, at, boing, bump, fluff, lin, popIn, spot, toss, type Job, type TM,
} from './cast';

type T = {t: number};
/* The recording against the listener's word times: these words really start a little earlier or later (measured on the voice). */
const W = {
  bang: wd(0, 'blown') - 0.08, zero0: wd(0, 'Zero') - 0.17, soup: wd(1, 'Soup') - 0.17, ding1: wd(1, 'Ding') - 0.08, but1: wd(1, 'But'), papa: wd(2, 'Papa') - 0.16, ding2: wd(2, 'Ding') - 0.08, jaya: wd(2, 'Jaya') - 0.2, ding3: wd(2, 'Ding', 2) - 0.07,
  eco: wd(2, 'economic') + 0.04, z1: wd(3, 'Zero') + 0.44, z2: wd(3, 'Zero', 2) - 0.38, z3: wd(3, 'Zero', 3) - 0.22, z4: wd(3, 'zero', 4) - 0.08, useless: wd(4, 'Useless') - 0.14, quick: wd(5, 'Quick') - 0.04,
  twang: wd(7, 'Twang') - 0.18, splat: wd(7, 'Splat'), dust: wd(9, 'Dust') - 0.06, anika: wd(9, 'Anika') - 0.1, ah1: wd(10, 'Ah') - 0.25, ah2: wd(10, 'Ah', 2) - 0.13, achoo: wd(10, 'Achoo') - 0.08, splosh: wd(10, 'Splosh') - 0.32,
  papa11: wd(11, 'Papa') - 0.15, zero11: wd(11, 'Zero') - 0.04, stop: wd(12, 'stop') - 0.13, ah3: wd(17, 'Ah') - 0.04, oh: wd(17, 'Oh') + 0.05, zero18: wd(18, 'Zero') - 0.09,
};
const TX = 900, TY = 985; // where Mr Total stands on his counter
const Air: React.FC<T & {n?: number; c?: string}> = ({t, n = 24, c = '#fff6cf'}) => <Motes t={t} n={n} c={c} o={0.6} r={3.4} />;
const Halo: React.FC<{t: number; x: number; y: number; r?: number; o?: number; rays?: number}> = ({t, x, y, r = 420, o = 1, rays = 0.2}) => o <= 0 ? null : <g opacity={o}><Glow x={x} y={y} r={r} c="#fffbe0" o={0.9} />{rays > 0 && <Rays x={x} y={y} n={16} r={r * 3} c="#fff6cf" o={rays} a={t * 7} />}</g>;
/** lines of rushing air from a point */
const Rush: React.FC<{t: number; a: number; b: number; x: number; y: number; n?: number}> = ({t, a, b, x, y, n = 26}) => t < a || t > b ? null : <g stroke="#ffffff" strokeLinecap="round" opacity={0.8 * bump(t, a - 0.1, b)}>{[...Array(n)].map((_, i) => { const g = (i / n) * 6.283 + rnd(i) * 0.2, q = ((t - a) * 2.6 + rnd(i * 3)) % 1, r = 260 + 1100 * q; return <path key={i} d={`M${x + Math.cos(g) * r} ${y + Math.sin(g) * r}L${x + Math.cos(g) * (r + 170)} ${y + Math.sin(g) * (r + 170)}`} strokeWidth={5 + 9 * q} />; })}</g>;
/** squash, jump and ring of a "Ding!" */
const dingHop = (t: number, a: number) => ({up: 46 * bump(t, a, a + 0.32), sq: 0.12 * bump(t, a - 0.14, a) - 0.1 * bump(t, a, a + 0.2) + 0.1 * bump(t, a + 0.3, a + 0.48), ring: t < a ? 0 : Math.exp(-(t - a) * 2.4)});
/** a shout: the drawer flies open and snaps shut */
const shout = (t: number, a: number, d = 0.5) => (t < a - 0.12 || t > a + d ? 0 : t < a ? 0.12 * bump(t, a - 0.24, a) : kf(t, [[a, 0.1], [a + 0.09, 1], [a + d * 0.6, 0.85], [a + d, 0]]));
/** a paper tag from his drawer to a thing, spinning; then it sticks */
const FlyTag: React.FC<{t: number; a: number; d?: number; from: P; to: P; s?: number; end?: number; h?: number; cord?: P}> = ({t, a, d = 0.3, from, to, s = 1, end = -8, h = 90, cord}) => {
  if (t < a) return null;
  const p = pr(t, a, a + d, lin), [x, y] = toss(p, from, to, h), z = p < 1 ? mix(0.35, 1.15, p) : 1 + 0.28 * boing(t, a + d, 26, 9);
  return <g transform={`translate(${x} ${y}) rotate(${p < 1 ? mix(-500, end, p) : end + 10 * boing(t, a + d, 18, 5)}) scale(${s * z})`}><ZeroTag cord={cord} /></g>;
};

/* ---- everything that the sneeze throws out of the door, in the garden; d = seconds since the bang (it can also run backwards) ---- */
const DOOR: P = [258, 700];
const flying: {k: 'hat' | 'spoon' | 'palm' | 'shoe' | 'can'; n: number; to: P; at: number; d: number; h: number; s: number; spin: number; end: number}[] = [
  {k: 'palm', n: 0, to: [610, 930], at: 0.12, d: 1.25, h: 420, s: 0.62, spin: 360, end: 0}, {k: 'hat', n: 0, to: [800, 905], at: 0, d: 1.0, h: 330, s: 0.5, spin: 540, end: -8}, {k: 'hat', n: 1, to: [470, 985], at: 0.2, d: 0.9, h: 250, s: 0.5, spin: 300, end: 10},
  {k: 'hat', n: 2, to: [760, 1035], at: 0.08, d: 1.2, h: 480, s: 0.56, spin: -500, end: 6}, {k: 'hat', n: 3, to: [340, 1045], at: 0.3, d: 0.8, h: 180, s: 0.54, spin: -260, end: -12},
  ...[0, 1, 2, 3, 4].map((n) => ({k: 'spoon' as const, n, to: [[560, 1052], [672, 1046], [880, 1010], [952, 938], [398, 1080]][n] as P, at: 0.05 + n * 0.07, d: 0.95 + (n % 3) * 0.12, h: 300 + n * 50, s: 0.42, spin: 700 + n * 90, end: 172 + n * 7})),
];
const Wreck: React.FC<{t: number; d: number; look?: number}> = ({t, d, look = 0}) => d <= 0 ? null : (
  <g>{flying.map((f, i) => {
    const p = cl((d - f.at) / f.d);
    if (p <= 0) return null;
    const [x, y] = toss(p, DOOR, f.to, f.h), g = p < 1 ? f.end + f.spin * (1 - p) : f.end + 7 * boing(d, f.at + f.d, 20, 5), z = f.s * mix(0.5, 1, cl(p * 2)), sq = p < 1 ? 0 : 0.3 * bump(d, f.at + f.d, f.at + f.d + 0.2);
    return <g key={i}>{p >= 1 && f.k !== 'spoon' && <Shade x={f.to[0]} y={f.to[1] + 6} rx={f.s * 110} ry={f.s * 18} />}
      {f.k === 'hat' ? <Hat t={t} kind={f.n} x={x} y={y - (look ? 9 * Math.abs(sn(t, 0.5, f.n * 0.2)) : 0)} s={z} a={g} sq={sq} face={look} /> : f.k === 'spoon' ? <g transform={`translate(${x} ${y - 40}) rotate(${g}) scale(${z})`}><Spoon t={t} x={0} y={0} /></g> : <Palm t={t} x={x} y={y} s={z} a={g} />}</g>;
  })}</g>
);
/** the glass house takes a breath: its own painting, a little bigger */
const Breathe: React.FC<{p: number}> = ({p}) => p <= 0.001 ? null : <g><clipPath id="zhouse"><path d="M-96 -54H402L418 128L412 232L560 292L660 376L694 442V716L842 772L500 850L330 832L-96 940Z" /></clipPath><g transform={`translate(200 870) scale(${1 + 0.05 * p} ${1 + 0.04 * p}) translate(-200 -870)`}><g clipPath="url(#zhouse)"><PondArt /></g></g></g>;
const PondArt = () => <Pic id="pond" x={-96} y={-54} w={2112} />;
/** the pond in front of somebody who floats in it */
const Float: React.FC<{t: number; x: number; y: number; w?: number}> = ({t, x, y, w = 230}) => <g><path d={`M${x - w} ${y}Q${x} ${y + 34 + sn(t, 1.7) * 3} ${x + w} ${y}Q${x + w * 0.9} ${y + 74} ${x} ${y + 78}Q${x - w * 0.9} ${y + 74} ${x - w} ${y}Z`} fill="#6fbfe0" opacity={0.96} /><path d={`M${x - w * 0.86} ${y + 10}Q${x} ${y + 42 + sn(t, 1.7) * 3} ${x + w * 0.86} ${y + 10}`} stroke="#e9fbff" strokeWidth={6} fill="none" strokeLinecap="round" /></g>;

/* 0  One sneeze has blown a whole café inside out. Who did it? The cash register. And it began with one small number. Zero. */
const S0: React.FC<T> = ({t}) => {
  const {bang, zero0} = W, who = wd(0, 'Who') - 0.1, cash = wd(0, 'cash') - 0.28, reg = wd(0, 'register'), one = wd(0, 'one') - 0.6;
  const PX = 1330, PY = 985, S = 0.95, land = cash + 0.24;
  const v = knock(fly(t, [[0, 420, 610, 1.42], [bang - 0.05, 330, 650, 1.72], [bang + 0.22, 640, 640, 1.16], [who - 0.3, 640, 700, 1.24], [who + 0.4, 700, 760, 1.5]], 0.6), t, bang, 34, 0.8);
  const u = knock(fly(t, [[cash, PX, 740, 1.36], [reg + 0.6, PX, 740, 1.4], [one, PX + 10, 745, 1.7], [zero0 - 0.5, PX, PY - 361 * S + 30, 3.1], [LE(0) + 0.7, PX, PY - 361 * S + 26, 3.3]], 0.5), t, land, 16);
  const breath = bump(t, 0.1, bang) * 0.5 + pr(t, 0.7, bang, ei) * 0.8 - (t > bang ? 1 : 0), sway = t > bang ? 1.6 * boing(t, bang, 26, 4) : breath;
  const hop = wd(0, 'inside') + 0.35, sh = pr(t, bang + 0.15, bang + 1.25, lin), [sx, sy] = toss(sh, DOOR, [930, 985], 380), back0 = cl((t - hop) / 1.5), shoeX = mix(930, 590, back0);
  const look = t < reg - 0.1 ? 0 : kf(t, [[reg - 0.1, 0], [reg + 0.05, 0.9], [reg + 0.35, 0.9], [reg + 0.45, -0.9], [one - 0.1, -0.9], [one + 0.05, 0]]);
  const slide = pr(t, reg + 0.35, reg + 0.75, ei), fall = t < land ? mix(-760, 0, pr(t, cash - 0.05, land, lin)) : -26 * bump(t, land, land + 0.4) + sn(t, 2.2) * 4;
  return (
    <g>
      <Paint />
      {t < cash ? (
        <Set id="pond" v={v}>
          <Breathe p={Math.max(0, sway)} />
          {t < bang && [...Array(10)].map((_, i) => { const q = (t * 0.9 + i / 10) % 1; return <g key={i} transform={`translate(${mix(760 + rnd(i) * 240, 265, ei(q))} ${mix(640 + rnd(i * 3) * 330, 690, q)}) rotate(${q * 500})`} opacity={1 - q * 0.4}><path d="M-11 0Q0 -12 11 0Q0 11 -11 0Z" fill={i % 2 ? '#ff9a86' : '#ffffff'} stroke={LINE} strokeWidth={2.5} /></g>; })}
          {/* a hat feels the wind, and has a bad feeling */}
          {t < bang && (() => { const p = pr(t, 0.75, bang - 0.12, ei); return <g transform={`translate(${mix(700, 270, p)} ${mix(925, 760, p) - 60 * Math.sin(p * 3.14)}) scale(${mix(1, 0.5, p)})`}><Hat t={t} kind={0} x={0} y={0} s={0.86} a={p > 0 ? -p * 300 : Math.sin(t * 40) * 4 * pr(t, 0.2, 0.6)} face={1} /></g>; })()}
          <Cloud t={t} a={bang - 0.03} x={330} y={700} r={330} dx={520} dy={-60} n={22} life={1.9} />
          <Wreck t={t} d={t - bang} look={t > who - 0.05 ? Math.min(1, pr(t, who - 0.05, who + 0.1)) : 0} />
          {/* the shoe that comes back for the other one */}
          {sh > 0 && <g><Shade x={sh < 1 ? sx : shoeX} y={1006} rx={46} o={0.26 * sh} /><Shoe t={t} x={sh < 1 ? sx : shoeX} y={(sh < 1 ? sy : 985) - (back0 > 0 && back0 < 1 ? 54 * Math.abs(Math.sin((t - hop) * 9)) : 0)} s={0.62} a={sh < 1 ? sh * 720 : back0 > 0 && back0 < 1 ? Math.sin((t - hop) * 18) * 8 : 0} flip={t > hop - 0.1} eyes={sh >= 1} lx={t < hop - 0.1 ? 0.8 : 1} loose /></g>}
          {t > bang && t < bang + 0.13 && <rect x={-96} y={-54} width={2112} height={1188} fill="#fff" opacity={0.75 * (1 - (t - bang) / 0.13)} />}
        </Set>
      ) : (
        <Set id="pond" v={u} blur={1}>
          <Rings t={t} x={PX} y={PY + 4} r={280} />
          <Pad x={PX - 330} y={PY + 4 + sn(t, 2) * 3} s={0.9} />
          <Total t={t} x={PX} y={PY + 24 + fall} s={S} a={t < land ? -9 : 7 * boing(t, land, 13, 3) + sn(t, 3.1) * 1.2} shadow={false} mood={t < reg - 0.1 ? 'shock' : t > one ? 'worry' : 'innocent'} was={t > one ? 'innocent' : 'shock'} since={t > one ? one : reg - 0.1} lx={look} ly={t > one + 0.2 ? -0.9 : -0.2} sq={0.22 * bump(t, land - 0.02, land + 0.22)} wet spring={1 + 0.8 * boing(t, land, 19, 1.6)} num={t > zero0 ? '0' : ''} spin={t > one && t < zero0 ? (zero0 - t) * 5 + 0.2 : 0} ring={t < land ? 0 : Math.exp(-(t - land) * 2) * 0.8}>
            <g transform={`translate(${mix(8, 190, slide)} ${mix(-500, -330 + 900 * slide * slide, slide)}) rotate(${86 + sn(t, 0.9) * 5 + slide * 120})`}>{t > land && slide < 1 && <Spoon t={t} x={0} y={0} s={0.8} />}</g>
          </Total>
          <Float t={t} x={PX} y={PY - 10} />
          <Pad x={PX + 250} y={PY + 50} s={0.8} a={-4} /><g transform={`translate(${PX + 262} ${PY + 42})`}><Lily s={0.7} /></g>
          <Splash t={t} a={land - 0.02} x={PX} y={PY + 40} s={0.72} />
        </Set>
      )}
    </g>
  );
};

/* 1  Go back one day. Mr Total counts the café's money. Soup, eighty rupees. Ding! But today, he counts everybody's work. */
const ANIKA = {x: 498, y: 1252, gh: 980};
const Dusting: React.FC<T & {mood?: any; x?: number; lx?: number}> = ({t, mood = 'happy2', x = ANIKA.x, lx = 0.7}) => <Kid t={t} id="anikadust" x={x} y={ANIKA.y} gh={ANIKA.gh} mood={mood} lx={lx} ly={0} lean={sn(t, 0.62) * 2.2} a={sn(t, 0.62) * 0.8} />;
const S1: React.FC<T> = ({t}) => {
  const bk = wd(1, 'back') - 0.02, cafe = wd(1, 'Mr') - 0.35, {soup, ding1, but1} = W, close = ding1 - 0.24, wide = wd(1, 'counts', 2) - 0.12, cnt = wd(1, 'counts') - 0.1;
  const d = kf(t, [[bk, 3.2], [cafe - 0.05, 0]], lin), v = fly(t, [[bk - 0.5, 700, 700, 1.1], [cafe, 330, 680, 1.55]], 0.4);
  const q = pr(t, cafe - 0.3, cafe + 0.12, ei);
  const back1 = pr(t, bk + 0.05, cafe - 0.1, lin), [hx, hy] = toss(back1, [1330, 985], [270, 700], 420);
  const h = dingHop(t, ding1), w1 = fly(t, [[cafe, 900, 600, 1.03], [close, 960, 640, 1.18]]), w2 = knock(fly(t, [[close, 970, 752, 1.6], [wide, 965, 758, 1.63]]), t, ding1, 8), w3 = fly(t, [[wide, 900, 560, 1.12], [LE(1) + 0.5, 900, 540, 1.05]]);
  const v2 = t < close ? w1 : t < wide ? w2 : w3;
  const bowlIn = pr(t, soup - 0.12, soup + 0.3, back), eat = (i: number) => cnt + i * 0.2;
  const jobs: Job[] = ['soup', 'shoe', 'bike', 'garden', 'story'];
  return (
    <g>
      <Paint />
      {q < 1 && (
        <Set id="pond" v={v}>
          <Wreck t={t} d={d} />
          {back1 < 1 && <Total t={t} x={hx} y={hy} s={mix(0.62, 0.3, back1)} a={back1 * -360} mood="shock" shadow={false} num="0" />}
          <Shoe t={t} x={mix(590, 265, back1)} y={mix(985, 720, back1)} s={0.62 * (1 - back1 * 0.5)} a={-360 * back1} flip />
          {t > bk && [...Array(18)].map((_, i) => { const k = (1 - ((t * 2.4 + rnd(i)) % 1)); return <path key={i} d={`M${270 + 1500 * k} ${700 + (rnd(i * 5) - 0.5) * 900 * k}l${120 * k + 20} ${(rnd(i * 5) - 0.5) * 70 * k}`} stroke="#fff" strokeWidth={9 * k} strokeLinecap="round" opacity={0.75} />; })}
        </Set>
      )}
      <Iris id="z1" x={spot(v, 262, 690)[0]} y={spot(v, 262, 690)[1]} p={q} c="#fff3c2">
        <Set id="cafe" v={v2} blur={t > close && t < wide ? 1 : 0} behind={<g><Reader t={t} x={1700} y={COUNT} s={0.9} kind={2} peek={bump(t, ding1, ding1 + 0.8)} /><Dusting t={t} mood={t > ding1 && t < wide ? 'happy' : 'happy2'} /></g>}>
          {/* dust that she really takes off him */}
          {t < close && [...Array(6)].map((_, i) => { const e = (t * 0.8 + i / 6) % 1; return <path key={i} d={fluff(9 + 7 * e, 7, t, i)} transform={`translate(${800 - 70 * e + rnd(i) * 40} ${560 - 90 * e - rnd(i * 3) * 30})`} fill="#e9e6ee" stroke="#a39db0" strokeWidth={2} opacity={1 - e} />; })}
          <Total t={t} x={TX} y={TY - h.up} s={0.98} mood={t > but1 ? 'sly' : t > ding1 ? 'glad' : t > cnt ? 'grin' : 'proud'} was={t > but1 ? 'glad' : t > ding1 ? 'grin' : 'proud'} since={t > but1 ? but1 : t > ding1 ? ding1 : cnt} lx={t > but1 ? kf(t, [[but1, 0], [wide, 0], [wide + 0.3, 0.7], [wide + 0.7, -0.7]]) : 0.7} ly={t > but1 ? 0 : 0.35} num={t > ding1 ? '80' : ''} ring={h.ring} sq={h.sq - 0.05 * bump(t, wide - 0.1, wide + 0.15)} arm={t < ding1 - 0.3 ? 0 : kf(t, [[ding1 - 0.3, 0], [ding1, 78], [ding1 + 0.3, 0]])} mouth={t > wide - 0.1 ? kf(t, [[wide - 0.1, 0], [wide + 0.05, 0.9], [wide + 0.7, 0.9], [wide + 0.95, 0.1]]) : t < close ? 0.5 * pr(t, cnt - 0.2, cnt) * (1 - pr(t, cnt + 1.3, cnt + 1.5)) : 0} />
          {/* coins hop into his drawer */}
          {t < close && [0, 1, 2, 3, 4].map((i) => { const p = pr(t, eat(i), eat(i) + 0.36, lin), [x, y] = toss(p, [1130 + i * 56, 958 - (i % 2) * 6], [TX, TY - 165], 170); return p >= 1 ? null : <Coin key={i} x={x} y={y} r={30} turn={p > 0 ? Math.cos(p * 9) : 1} face t={t} lx={-1} />; })}
          {bowlIn > 0 && t < close + 9 && t < wide + 0.4 && <g opacity={1 - pr(t, wide, wide + 0.3)}><Shade x={mix(1900, 1290, bowlIn)} y={982} rx={120} /><Bowl t={t} x={mix(1900, 1290, bowlIn)} y={982} s={1.12} steam={0.8} /><Price x={mix(1900, 1290, bowlIn)} y={926} a={sn(t, 1.2) * 3 + 14 * boing(t, soup + 0.25, 12, 3)} q="₹80" /></g>}
          {/* he smiles at himself in a spoon */}
          {t > close && t < wide && <Big t={t} x={1128} y={842} s={0.98} a={4}><Total t={t} x={0} y={36} s={0.36} mood={t > but1 ? 'sly' : t > ding1 ? 'glad' : 'grin'} num={t > ding1 ? '80' : ''} shadow={false} /></Big>}
          {/* the jobs come out of his drawer like a hand of cards */}
          {t > wide && jobs.map((j, i) => { const p = popIn(t, wide + 0.06 + i * 0.07, 0.4), g = (i - 2) * 19 + 13; return p <= 0 ? null : <g key={j} transform={`translate(${TX} ${TY - 180}) rotate(${g * p}) translate(0 ${-590 * p}) scale(${0.62 * p})`}><Card t={t} job={j} x={0} y={-20} a={-g * 0.72 * p + sn(t, 1.4, i * 0.2) * 2} price={undefined} blank /></g>; })}
          {t > ding1 && t < wide && <Sparks t={t} n={7} x={1020} y={560} w={330} h={280} c="#ffffff" r={18} />}
        </Set>
      </Iris>
      <Air t={t} />
    </g>
  );
};
const COUNT = 893;

/* 2  Papa cooks soup for customers. Ding! Jaya mends a customer's bicycle. Ding! Work done for money, or for something worth money, is an economic activity. */
const JAYA = {x: 700, y: 1012, gh: 760}, BK = 0.56;
/** Jaya at work: the bicycle stands on a trestle, its back wheel in her hands */
const Mend: React.FC<T & {spin?: number; bent?: number; mood?: any; dots?: boolean; since?: number; was?: any; c?: string; lx?: number; raise?: number}> = ({t, spin = 0, bent = 0, mood = 'calm', dots, since = 0, was, c, lx = 0.6, raise = 170}) => {
  const ox = 1080, oy = 1010 - raise;
  return (
    <g>
      <Shade x={1290} y={1016} rx={330} ry={22} /><Shade x={JAYA.x} y={1014} rx={200} ry={20} />
      {raise > 5 && <g stroke={LINE} strokeWidth={7} strokeLinejoin="round"><path d={`M${ox + 160} 1014L${ox + 176} ${oy - 130}H${ox + 200}L${ox + 216} 1014H${ox + 194}L${ox + 188} ${oy - 90}L${ox + 182} 1014Z`} fill="url(#zWoodD)" /><rect x={ox + 110} y={994} width={158} height={20} rx={8} fill="url(#zWood)" /></g>}
      <g transform={`translate(${ox} ${oy}) scale(${BK})`}><BikeRear t={t} spin={spin} bent={bent} dots={dots} c={c} /></g>
      <Kid t={t} id="jayamend" {...JAYA} mood={mood} was={was} since={since} lx={lx} ly={0.15} lean={sn(t, 0.7) * 1.2} />
    </g>
  );
};
const BikeRear: React.FC<T & {spin: number; bent: number; dots?: boolean; c?: string}> = ({t, spin, bent, dots, c}) => <g transform="translate(720 0) scale(-1 1)"><Bicycle t={t} a={-spin} bent={bent} dots={dots} c={c} /></g>;
const Mango: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={LINE} strokeWidth={5} strokeLinejoin="round"><path d="M-34 8C-40 -24 -8 -44 18 -34C46 -24 44 14 16 28C-6 38 -30 32 -34 8Z" fill="#ffb52e" /><path d="M-30 14C-24 34 6 36 24 22C6 24 -14 22 -30 14Z" fill="#f2784a" stroke="none" opacity={0.8} /><path d="M18 -34Q22 -46 34 -48" fill="none" /><path d="M26 -46Q48 -62 58 -44Q42 -36 26 -46Z" fill="#7ecb52" strokeWidth={4} /></g>;
const Mangoes: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`}><Mango x={-54} y={-96} a={-20} /><Mango x={4} y={-122} /><Mango x={58} y={-94} a={24} /><path d="M-124 -88H124L92 0H-92Z" fill="#e3b070" stroke={LINE} strokeWidth={6} strokeLinejoin="round" /><path d="M-114 -58H114M-104 -30H104M-60 -88L-46 0M0 -88V0M60 -88L46 0" stroke="#a5672f" strokeWidth={5} /></g>;
const RAIL = 1120;
const S2: React.FC<T> = ({t}) => {
  const {papa, ding2, jaya, ding3, eco} = W, B = jaya - 0.14, C = wd(2, 'Work') - 0.14, money = wd(2, 'money') - 0.2, some = wd(2, 'something') - 0.05, act = wd(2, 'activity');
  const h = dingHop(t, ding2), h3 = dingHop(t, ding3);
  const v = fly(t, [[L(2) - 0.4, 780, 560, 1.16], [papa + 0.5, 800, 570, 1.12], [ding2, 960, 560, 1.03], [B, 970, 560, 1.06]]);
  const u = knock(fly(t, [[B, 1060, 640, 1.36], [ding3 - 0.5, 1040, 655, 1.3], [ding3, 860, 660, 1.16], [C, 850, 660, 1.18]]), t, ding3, 8), w = fly(t, [[C, 960, 500, 1.04], [eco - 0.2, 960, 520, 1.02], [eco + 0.6, 960, 512, 1.07], [LE(2) + 0.6, 960, 510, 1.09]]);
  const cardIn = (a: number) => pr(t, a, a + 0.32, back), hopIn = pr(t, ding3 - 0.75, ding3 - 0.2, lin);
  return (
    <g>
      <Paint />
      {t < B ? (
        <Set id="cafe" v={v} behind={<g><Reader t={t} x={1760} y={COUNT} s={0.86} kind={2} /><Kid t={t} id="papaladle" x={420} y={1245} gh={980} mood={t > ding2 ? 'happy' : 'happy2'} was="happy2" since={ding2} lx={t > ding2 ? 0.7 : 0.2} ly={0.4} lean={sn(t, 1.1) * 1.3} /><Kid t={t} id="customer" x={1440} y={1245} gh={980} mood={t > ding2 - 0.4 ? 'happy' : 'happy2'} was="happy2" since={ding2 - 0.4} lx={-0.5} ly={0.4} lean={sn(t, 2.2) * 0.8} /></g>}>
          <Plank x={960} y={96} w={RAIL} name="economic" hot={0} pegs={[-260, 260]} ropes={90} />
          {t > ding2 - 0.12 && <Card t={t} job="soup" x={mix(TX + 20, 700, pr(t, ding2 - 0.12, ding2 + 0.24, eo))} y={mix(790, 158, cardIn(ding2 - 0.12))} s={0.86 * mix(0.2, 1, pr(t, ding2 - 0.12, ding2 + 0.2))} a={10 * boing(t, ding2 + 0.1, 9, 2)} price="₹80" />}
          <Shade x={488} y={976} rx={190} /><Pot t={t} x={488} y={974} s={1.08} />
          <Shade x={1270} y={984} rx={104} /><Bowl t={t} x={1270} y={984} s={1} steam={0.7} />
          <Total t={t} x={TX + 20} y={TY - h.up} s={0.9} mood={t > ding2 ? 'glad' : 'proud'} was="proud" since={ding2} lx={-0.8} num={t > ding2 ? '80' : ''} ring={h.ring} sq={h.sq} arm={kf(t, [[ding2 - 0.3, 0], [ding2, 78], [ding2 + 0.3, 0]])} />
        </Set>
      ) : t < C ? (
        <Set id="gate" v={u}>
          <Mend t={t} spin={kf(t, [[B, 0], [ding3 - 0.7, 200], [ding3 + 0.9, 1500]], eio)} dots mood={t > ding3 ? 'happy' : 'happy2'} was="happy2" since={ding3} lx={t > ding3 ? -0.2 : 0.7} />
          {/* he cannot wait to count it */}
          <Total t={t} x={mix(-160, 300, hopIn)} y={1035 - (hopIn < 1 ? 90 * Math.abs(Math.sin(hopIn * Math.PI * 3)) : 0) - h3.up} s={0.82} mood={t > ding3 ? 'glad' : 'grin'} was="grin" since={ding3} lx={0.9} num={t > ding3 ? '50' : ''} ring={h3.ring} sq={h3.sq} arm={kf(t, [[ding3 - 0.3, 0], [ding3, 78], [ding3 + 0.3, 0]])} />
          {t > ding3 && <Sparks t={t} n={7} x={900} y={520} w={420} h={320} c="#ffffff" r={20} />}
        </Set>
      ) : (
        <Set id="cafe" v={w} blur={1}>
          <Halo t={t} x={960} y={360} r={560} o={0.5 + 0.4 * pr(t, eco, eco + 0.4)} rays={0.12} />
          <Plank x={960} y={150} w={RAIL} name="economic" hot={pr(t, eco - 0.05, eco + 0.42, lin)} pegs={[-250, 250]} ropes={150} flash={bump(t, eco + 0.35, act + 0.7)} />
          {(['soup', 'bike'] as Job[]).map((j, i) => { const a = C + 0.1 + i * 0.24; return t < a ? null : <Card key={j} t={t} job={j} x={710 + i * 500} y={mix(1200, 212, cardIn(a))} s={1.14} a={9 * boing(t, a + 0.2, 8, 1.6) + sn(t, 3, i * 0.4)} price={['₹80', '₹50'][i]} />; })}
          {/* money ... or something worth money */}
          {[0, 1, 2, 3, 4].map((i) => { const a = money - 0.12 + i * 0.07, p = pr(t, a, a + 0.22, ei); return t < a ? null : <Coin key={i} x={560 + (i % 2) * 7} y={mix(500, 936 - i * 17, p)} r={48} a={(i % 2) * 6} />; })}
          {t > some && <g transform={`translate(1370 ${mix(-300, 982, pr(t, some, some + 0.34, ei))}) scale(${1 + 0.1 * bump(t, some + 0.32, some + 0.55)} ${1 - 0.14 * bump(t, some + 0.32, some + 0.55)})`}><Shade x={0} y={0} rx={120} /><Mangoes x={0} y={0} s={1.05} /></g>}
          <Total t={t} x={960} y={TY} s={0.68} mood={t > some + 0.35 ? 'grin' : 'glad'} was="glad" since={some + 0.35} lx={t > some ? 0.9 : -0.9} ly={0.4} twitch={bump(t, some + 0.5, some + 1.3) * 0.7} num="" sq={0.08 * bump(t, some + 0.3, some + 0.6)} />
        </Set>
      )}
      <Air t={t} />
    </g>
  );
};

/* 3  But Anika ties her little brother's shoe. "Zero!" Grandpa tells a story. "Zero!" The neighbours water the garden. "Zero, zero!" */
const MONU = {x: 1150, y: 1014, gh: 820}, FOOT = at('monusit', MONU.x, MONU.y, MONU.gh, 604, 694, true), TIE = {x: 0, y: 0, gh: 820};
{ const [hx, hy] = at('anikatie', 0, 0, 820, 552, 690); TIE.x = FOOT[0] + 2 - hx; TIE.y = FOOT[1] + 14 - hy; }
const Tying: React.FC<T & {bow: number; mood?: any; was?: any; since?: number; kick?: number; mm?: any; tag?: boolean; look?: number}> = ({t, bow, mood = 'calm', was = mood, since = 0, kick = 0, mm = 'happy2', look = 0}) => (
  <g>
    <Shade x={TIE.x} y={TIE.y - 4} rx={190} ry={18} /><Shade x={MONU.x + 10} y={MONU.y - 2} rx={130} ry={18} />
    <Kid t={t} id="anikatie" {...TIE} mood={mood} was={was} since={since} lx={look || 0.5} ly={look ? 0 : 0.7} lean={bow < 1 ? sn(t, 0.5) * 0.8 : 0} />
    <Kid t={t} id="monusit" {...MONU} flip mood={mm} was="happy2" since={since} lx={look || -0.7} ly={look ? 0 : 0.5} seed={0.2} />
    <Shoe t={t} x={FOOT[0]} y={FOOT[1]} s={0.64} a={36 + kick} flip bow={bow} loose={bow < 0.2} />
  </g>
);
/** what Grandpa's story looks like: a king who rides a chicken */
const Story: React.FC<T & {p: number}> = ({t, p}) => {
  const c = '#8f7bd6', b = Math.abs(sn(t, 0.7)) * 26;
  return (
    <g opacity={0.72 * p} transform={`translate(1140 ${405 - b}) scale(${0.74 * p}) rotate(${sn(t, 0.7) * 4})`} fill={c} stroke={c} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-190 60C-240 20 -250 -40 -220 -76C-196 -40 -176 -28 -150 -20C-120 60 60 70 96 -20C110 -70 108 -110 134 -138C160 -164 206 -152 214 -116L256 -96L216 -84C214 -20 206 30 150 86C90 146 -100 146 -190 60Z" />
      <path d="M140 -140C136 -170 150 -182 160 -168C164 -188 180 -190 184 -172C196 -186 208 -176 204 -152Z" /><path d="M-40 130L-56 196L-90 206M-56 196L-30 210M40 132L36 198L4 210M36 198L66 210" fill="none" />
      <path d="M-86 10C-96 -70 -70 -120 -20 -120C34 -120 50 -70 44 10Z" /><circle cx={-20} cy={-160} r={46} /><path d="M-70 -196L-80 -262L-46 -230L-20 -274L6 -230L40 -262L30 -196Z" /><path d="M40 -80L110 -190L120 -250" fill="none" strokeWidth={22} /><ellipse cx={122} cy={-276} rx={22} ry={32} />
      <circle cx={176} cy={-120} r={7} fill="#fff" stroke="none" /><path d="M-36 -146Q-20 -128 -2 -146" fill="none" stroke="#fff" strokeWidth={7} />
    </g>
  );
};
const CANS: P[] = [[870, 520], [1080, 500], [1290, 522]];
const S3: React.FC<T> = ({t}) => {
  const {z1, z2, z3, z4} = W, ties = wd(3, 'ties') - 0.05, B = wd(3, 'Grandpa') - 0.22, tell = wd(3, 'tells'), C = wd(3, 'neighbours') - 0.28, water = wd(3, 'water') - 0.1;
  const v = knock(fly(t, [[L(3) - 0.4, 1010, 720, 1.62], [ties + 1, 1010, 740, 1.72], [z1 - 0.6, 1110, 740, 1.3], [B, 1110, 740, 1.32]]), t, z1 + 0.28, 6);
  const u = fly(t, [[B, 960, 560, 1.1], [z2 - 0.1, 980, 580, 1.05], [C, 990, 600, 1.1]]), w = knock(fly(t, [[C, 1060, 660, 1.42], [z3 - 0.4, 960, 690, 1.24], [z4 + 0.5, 940, 700, 1.27], [z4 + 0.9, 800, 740, 1.5], [L(4) + 0.6, 790, 740, 1.55]]), t, z4 + 0.3, 5);
  const come = pr(t, z1 - 1.0, z1 - 0.35, lin), A3: P = [1560, 1030], M = shout(t, z1), M2 = shout(t, z2), M3 = shout(t, z3, 0.42) + shout(t, z4, 0.45);
  const slip = at('grandpa', 800, 1000, 860, 655, 1120), up2 = pr(t, z2 - 0.5, z2 - 0.12, back);
  return (
    <g>
      <Paint />
      {t < B ? (
        <Set id="corner" v={v}>
          <Tying t={t} bow={popIn(t, ties + 0.55, 0.4)} mood={t > z1 + 0.25 ? 'shock' : 'happy2'} mm={t > z1 + 0.25 ? 'shock' : 'happy2'} was="happy2" since={z1 + 0.25} look={t > z1 + 0.25 ? 0.01 : 0} kick={6 * bump(t, ties + 1, ties + 1.3)} />
          {bump(t, ties + 0.6, ties + 1.1) > 0 && <Spark x={FOOT[0] - 20} y={FOOT[1] - 50} r={34 * bump(t, ties + 0.6, ties + 1.1)} c="#ffffff" />}
          <Total t={t} x={mix(2040, A3[0], come)} y={A3[1] - (come < 1 ? 80 * Math.abs(Math.sin(come * Math.PI * 3)) : 0)} s={0.8} mood={t > z1 - 0.1 ? 'grin' : 'sly'} was="sly" since={z1 - 0.1} lx={-0.9} mouth={M} sq={0.1 * bump(t, z1 - 0.2, z1) - 0.08 * bump(t, z1, z1 + 0.2)} flip={false} />
          <FlyTag t={t} a={z1 + 0.03} d={0.26} from={[A3[0], A3[1] - 140]} to={[FOOT[0] + 4, FOOT[1] + 78]} s={1} cord={[4, -60]} />
        </Set>
      ) : t < C ? (
        <Set id="corner" v={u}>
          <Story t={t} p={popIn(t, tell + 0.05, 0.5) * (1 - 0.5 * pr(t, z2 + 0.2, z2 + 0.5))} />
          <Shade x={800} y={1000} rx={260} ry={24} /><Kid t={t} id="grandpa" x={800} y={1000} gh={860} mood={t > z2 + 0.3 ? 'shock' : t > tell ? 'laugh' : 'happy'} was={t > z2 + 0.3 ? 'laugh' : 'happy'} since={t > z2 + 0.3 ? z2 + 0.3 : tell} lx={0.4} ly={t > z2 + 0.3 ? 1 : 0} a={sn(t, 0.7) * 0.6} />
          <Shade x={1340} y={1030} rx={130} ry={18} /><Kid t={t} id="monusit" x={1340} y={1030} gh={860} flip mood={t > tell + 0.3 ? 'laugh' : 'happy'} was="happy" since={tell + 0.3} lx={-0.7} ly={-0.5} />
          <Total t={t} x={320} y={mix(1640, 1050, up2)} s={0.82} mood={t > z2 - 0.1 ? 'grin' : 'sly'} was="sly" since={z2 - 0.1} lx={0.9} mouth={M2} sq={0.1 * bump(t, z2 - 0.2, z2) - 0.08 * bump(t, z2, z2 + 0.2)} />
          <FlyTag t={t} a={z2 + 0.03} d={0.28} from={[320, 910]} to={[slip[0] + 74, slip[1] + 26]} s={1.1} end={6} cord={[-62, -38]} />
        </Set>
      ) : (
        <Set id="pond" v={w}>
          <clipPath id="zhedge"><path d="M700 -54H1390V632Q1300 624 1200 634T960 628T700 636Z" /></clipPath>
          {CANS.map(([x, y], i) => { const pour = t > water + i * 0.1 ? 1 : 0; return <g key={i}>
            {pour > 0 && [...Array(9)].map((_, k) => { const e = (t * 1.5 + k / 9 + rnd(i * 9 + k) * 0.05) % 1; return <path key={k} d="M0 -10C6 -1 7 3 7 7A7 7 0 0 1 -7 7C-7 3 -6 -1 0 -10Z" transform={`translate(${x + 104 + (k % 3) * 9 + e * 26} ${y - 20 + e * e * 200})`} fill="#8edcf5" stroke="#3f97c4" strokeWidth={2.5} opacity={1 - e * e * 0.7} />; })}
            <g clipPath="url(#zhedge)"><Hat t={t} kind={[0, 2, 3][i]} x={x - 66} y={624 + sn(t, 1.3 + i * 0.2, i * 0.3) * 9 - (t > z3 ? 10 * boing(t, z3 + 0.3 + i * 0.1, 16, 4) : 0)} s={0.74} a={sn(t, 1.9, i * 0.3) * 6} /></g>
            <Can t={t} x={x} y={y + sn(t, 1.4, i * 0.27) * 5} s={0.74} a={pour * 17 + sn(t, 1.4, i * 0.27) * 3} c={['url(#zTin)', 'url(#zPetal)', 'url(#zRed)'][i]} />
          </g>; })}
          <Shade x={1190} y={908} rx={70} /><Flower t={t} x={1190} y={908} s={0.5} />
          <Shade x={640} y={1010} rx={150} />
          <Total t={t} x={640} y={1006} s={0.92} mood={t > z4 + 0.62 ? 'glad' : t > z3 - 0.1 ? 'grin' : 'sly'} was={t > z4 + 0.62 ? 'grin' : 'sly'} since={t > z4 + 0.62 ? z4 + 0.62 : z3 - 0.1} lx={0.8} ly={-0.5} mouth={M3} sq={0.1 * bump(t, z3 - 0.2, z3) - 0.07 * bump(t, z3, z3 + 0.2) - 0.07 * bump(t, z4, z4 + 0.2) + 0.1 * bump(t, z4 + 0.52, z4 + 0.7)} tag={t > z4 + 0.54 ? 1 + 0.3 * boing(t, z4 + 0.54, 24, 8) : 0} num="" />
          <FlyTag t={t} a={z3 + 0.03} d={0.26} from={[640, 850]} to={[CANS[0][0] - 2, CANS[0][1] - 4]} s={0.82} h={40} end={10} /><FlyTag t={t} a={z3 + 0.14} d={0.28} from={[640, 850]} to={[CANS[1][0] - 2, CANS[1][1] - 4]} s={0.82} h={60} end={12} /><FlyTag t={t} a={z4 + 0.03} d={0.28} from={[640, 850]} to={[CANS[2][0] - 2, CANS[2][1] - 4]} s={0.82} h={80} end={8} />
          {t < z4 + 0.54 && <FlyTag t={t} a={z4 + 0.12} d={0.42} from={[640, 850]} to={[640, 1006 - 304 * 0.92]} s={0.86} h={420} end={-9} />}
        </Set>
      )}
      <Air t={t} />
    </g>
  );
};

/* 4  They do it out of love and care, not for money. That is a non-economic activity. Mr Total has a shorter word. "Useless!" */
const S4: React.FC<T> = ({t}) => {
  const love = wd(4, 'love') - 0.1, not = wd(4, 'not') - 0.1, B = wd(4, 'That') - 0.16, non = wd(4, 'non-economic') - 0.02, act = wd(4, 'activity'), C = wd(4, 'Mr') - 0.2, short = wd(4, 'shorter'), {useless} = W;
  const v = fly(t, [[L(4) - 0.4, 900, 700, 1.3], [love, 870, 690, 1.24], [not, 960, 690, 1.12], [B, 980, 700, 1.14]]), w = fly(t, [[B, 960, 540, 1], [C, 960, 548, 1.02]]), u = knock(fly(t, [[C, 900, 720, 1.5], [short + 0.5, 900, 730, 1.95], [useless - 0.06, 900, 735, 2.0], [useless + 0.1, 900, 740, 2.45], [LE(4) + 0.6, 900, 740, 2.5]]), t, useless, 14);
  const still = L(4) + 0.42;
  if (t < still) return <S3 t={t} />;
  const cx = kf(t, [[not, 2000], [not + 0.5, 1430], [not + 0.75, 1430], [B - 0.05, 2020]], eio);
  return (
    <g>
      <Paint />
      {t < B ? (<g>
        {t < still + 0.42 && <S3 t={t} />}<Iris id="z4" x={960} y={620} p={pr(t, still, still + 0.42, ei)} c="#ff9a86"><Set id="corner" v={v}>
          <Shade x={430} y={968} rx={250} ry={22} /><Kid t={t} id="grandpa" x={430} y={966} gh={820} mood={t > love ? 'laugh' : 'happy2'} was="happy2" since={love} lx={0.8} ly={0.2} />
          <Tying t={t} bow={1} mood={t > love ? 'happy' : 'happy2'} was="happy2" since={love} mm={t > love ? 'laugh' : 'happy2'} kick={sn(t, 0.42) * 10 * pr(t, love, love + 0.3)} />
          <g transform={`translate(${FOOT[0] + 4} ${FOOT[1] + 78}) rotate(-8)`}><ZeroTag cord={[4, -60]} /></g>
          {t > love && [...Array(9)].map((_, i) => { const e = ((t - love) * 0.42 + i * 0.13) % 1, on = t - love > i * 0.11; return on && <Heart key={i} x={[120, 690, 1350, 1330, 730, 1380, 90, 720, 1340][i] + sn(t, 2, i * 0.2) * 16} y={[640, 620, 620, 520, 520, 540, 560, 460, 560][i] - 330 * e} s={(0.5 + rnd(i) * 0.5) * Math.min(1, e * 6)} a={sn(t, 1.6, i * 0.3) * 14} o={1 - e * e} />; })}
          {/* a coin looks in, understands, and rolls out again */}
          {t > not && <g><Shade x={cx} y={1054} rx={50} /><Coin x={cx} y={1000 - 22 * bump(t, not + 0.5, not + 0.75)} r={54} face t={t} lx={t > not + 0.72 ? 1 : -1} a={(cx - 1430) * 1.05} /></g>}
        </Set></Iris></g>
      ) : t < C ? (
        <Set id="cafe" v={w} blur={1}>
          <Halo t={t} x={960} y={760} r={640} o={pr(t, non, non + 0.4)} rays={0.14} />
          <Plank x={960} y={104} w={RAIL} name="economic" pegs={[-250, 250]} ropes={90} />
          {(['soup', 'bike'] as Job[]).map((j, i) => <Card key={j} t={t} job={j} x={710 + i * 500} y={166} s={0.92} a={sn(t, 3, i * 0.4)} price={['₹80', '₹50'][i]} />)}
          <Plank x={960} y={612} w={RAIL} name="non-economic" hot={pr(t, non - 0.05, act + 0.05, lin)} pegs={[-380, 0, 380]} flash={bump(t, act, C + 0.3)} ropes={60} />
          {(['shoe', 'story', 'garden'] as Job[]).map((j, i) => { const a = B + 0.02 + i * 0.12, p = pr(t, a, a + 0.34, back); return <Card key={j} t={t} job={j} x={580 + i * 380} y={674 + (1 - p) * 640} s={1.02} a={8 * boing(t, a + 0.25, 8, 1.8) + sn(t, 3, i * 0.3)} glow={0.7 * pr(t, non, non + 0.4)} />; })}
        </Set>
      ) : (
        <Set id="cafe" v={u} blur={1} behind={<Dusting t={t} mood={t > useless ? 'shock' : 'happy2'} lx={0.8} />}>
          <Total t={t} x={TX} y={TY + 10 * bump(t, useless - 0.3, useless)} s={0.98 + 0.05 * pr(t, short, useless)} mood={t > useless - 0.03 ? 'grin' : 'sly'} was="sly" since={useless - 0.03} lx={kf(t, [[C, 0], [C + 0.3, -0.9], [C + 0.75, -0.9], [C + 1, 0.9], [short + 0.2, 0.9], [short + 0.4, 0]])} mouth={t > useless ? kf(t, [[useless, 0.1], [useless + 0.09, 1.12], [LE(4) + 0.4, 1]]) : 0} sq={0.13 * bump(t, useless - 0.32, useless + 0.02) - 0.06 * bump(t, useless, useless + 0.2)} a={t > useless ? Math.sin(t * 24) * 1.2 * Math.exp(-(t - useless) * 3) : 0} ring={t > useless ? Math.exp(-(t - useless) * 2) : 0} />
        </Set>
      )}
      <Air t={t} />
    </g>
  );
};

/* 5  So all those jobs go into the bin. Quick! What was on that last card? Mr Total did not look. */
const S5: React.FC<T> = ({t}) => {
  const {quick} = W, go = [wd(5, 'jobs') - 0.15, wd(5, 'go') - 0.02, wd(5, 'into') + 0.05], look = wd(5, 'not') - 0.05, mr = wd(5, 'Mr') - 0.05, B: P = [1400, 700];
  const v = fly(t, [[L(5) - 0.4, 960, 560, 1.04], [go[2] + 0.2, 960, 552, 1.03], [quick + 0.3, 980, 600, 1.12], [mr, 980, 620, 1.16], [look + 0.2, 1010, 690, 1.42], [LE(5) + 0.9, 1010, 700, 1.5]]);
  const land = go.map((a) => a + 0.42), shut = mr + 0.42, lid = t < go[0] - 0.1 ? pr(t, L(5) - 0.1, go[0] - 0.1, back) : t > shut ? 1 - pr(t, shut, shut + 0.1, ei) : 1;
  const cardY = kf(t, [[quick - 0.12, -860], [quick + 0.38, 60], [mr - 0.5, 190], [mr - 0.02, 1240]], (x) => x), rock = sn(t, 1.5) * 9, last = pr(t, mr, shut, lin), [lx, ly] = toss(last, [1180, 160], B, 60);
  return (
    <g>
      <Paint />
      <Set id="cafe" v={v} blur={bump(t, quick, mr) > 0 ? pr(t, quick, quick + 0.25) * (1 - pr(t, mr - 0.25, mr)) : 0} behind={<g><Reader t={t} x={1790} y={COUNT} s={0.86} kind={2} peek={t > quick ? 1 : 0} /></g>}>
        <Plank x={640} y={128 - 460 * pr(t, go[2] + 0.12, quick + 0.1, ei)} w={880} name="non-economic" pegs={[-290, 0, 290]} ropes={90} />
        {(['shoe', 'story', 'garden'] as Job[]).map((j, i) => { const p = pr(t, go[i], land[i], lin), [x, y] = toss(p, [350 + i * 290, 190], B, 0); return p >= 1 ? null : <Card key={j} t={t} job={j} x={x} y={y} s={mix(0.78, 0.4, p)} a={p * p * 540 + sn(t, 2, i * 0.3) * 2} />; })}
        <Shade x={1400} y={990} rx={140} />
        <Bin t={t} x={1400} y={988} s={1.02} lid={lid} sq={land.reduce((q, a) => q + 0.1 * bump(t, a, a + 0.2), 0) + 0.16 * bump(t, shut, shut + 0.3)} lx={t > shut ? -0.8 : 0} front={false} />
        {last > 0 && last < 1 && <Card t={t} job="dust" x={lx} y={ly} s={0.4} a={last * 200} />}
        <Bin t={t} x={1400} y={988} s={1.02} lid={lid} sq={land.reduce((q, a) => q + 0.1 * bump(t, a, a + 0.2), 0) + 0.16 * bump(t, shut, shut + 0.3)} lx={t > shut ? -0.8 : -0.2} rear={false} />
        <Total t={t} x={TX + 20} y={TY} s={0.96} mood={t > look ? 'innocent' : t > quick ? 'glad' : 'sly'} was={t > look ? 'glad' : 'sly'} since={t > look ? look : quick} lx={t > look ? kf(t, [[look, 0.9], [look + 0.35, 0.9], [look + 0.5, 0]]) : t > quick ? -0.9 : 0.9} arm={t < quick ? go.reduce((q, a) => q + 70 * bump(t, a - 0.15, a + 0.2), 0) : t < look ? 20 + 30 * sn(t, 0.42) : 60 * bump(t, look + 0.2, look + 0.9)} num="" sq={t > look ? 0.08 * bump(t, look + 0.25, look + 0.75) : 0} a={t > quick && t < look ? sn(t, 0.84) * 3 : 0} />
        {/* busy waving to himself */}
        {t > quick - 0.2 && t < look && <Big t={t} x={650} y={842} s={0.92 * popIn(t, quick - 0.2, 0.25)} a={-4}><Total t={t} x={0} y={36} s={0.36} mood="glad" flip shadow={false} arm={20 + 30 * sn(t, 0.42)} /></Big>}
      </Set>
      {/* the last card falls past our eyes */}
      {t > quick - 0.12 && t < mr && <g><Halo t={t} x={960} y={cardY + 390} r={620} o={0.75} rays={0} /><g transform={`translate(${960 + sn(t, 1.5, 0.25) * 46} ${cardY})`}><Card t={t} job="dust" x={0} y={0} s={2.3} a={rock} /></g></g>}
      <Air t={t} />
    </g>
  );
};

/* 6  Next morning, nobody waters the garden. So a tired sunflower lies down. On a customer. */
const LADY = {x: 1150, y: 1245, gh: 980};
const S6: React.FC<T> = ({t}) => {
  const nob = wd(6, 'nobody') - 0.05, B = wd(6, 'So') - 0.2, tired = wd(6, 'tired'), lies = wd(6, 'lies') - 0.1, on = wd(6, 'customer') - 0.1;
  const v = fly(t, [[L(6) - 0.4, 960, 560, 1.06], [nob, 1010, 640, 1.2], [B, 1080, 680, 1.46]]), w = fly(t, [[B, 1180, 600, 1.12], [lies + 0.4, 1210, 660, 1.4], [on, 1210, 680, 1.5], [on + 0.35, 1200, 670, 1.95], [LE(6) + 0.8, 1200, 670, 2]]);
  const lean = kf(t, [[tired - 0.2, 0], [tired + 0.35, 0.25], [lies, 0.3], [lies + 0.45, 1]], eio), bounce = 0.06 * boing(t, lies + 0.45, 15, 5);
  const H: P = [mix(0, -66, lean), mix(-430, -346, lean) - 40 * bump(lean, 0, 1) + bounce * 200 + (lean >= 1 ? sn(t, 2.2) * 4 : 0)];
  return (
    <g>
      <Paint />
      {t < B ? (
        <Set id="pond" v={v}>
          <Glow x={1500} y={150} r={330} c="#fff3b0" o={0.9} /><circle cx={1500} cy={150} r={70} fill="#ffe27a" /><Rays x={1500} y={150} n={14} r={900} c="#fff6cf" o={0.35} a={t * 9} />
          {([[800, 960, 82, 0], [960, 1000, -78, 1], [1300, 830, 96, 2]] as number[][]).map(([x, y, a, i]) => <g key={i}><Shade x={x} y={y + 40} rx={90} /><Can t={t} x={x} y={y} s={0.72} a={a} c={['url(#zTin)', 'url(#zPetal)', 'url(#zRed)'][i]} /></g>)}
          {/* the last drop */}
          {t > nob && <path d="M0 -16C9 -2 11 5 11 11A11 11 0 0 1 -11 11C-11 5 -9 -2 0 -16Z" transform={`translate(890 ${940 + 90 * pr(t, nob + 0.35, nob + 0.75, ei)}) scale(${pr(t, nob, nob + 0.3) * (1 - pr(t, nob + 0.72, nob + 0.78))})`} fill="#8edcf5" stroke="#3f97c4" strokeWidth={3} />}
          <Bug t={t} x={mix(700, 860, pr(t, L(6), B, lin))} y={892 + 6 * Math.abs(sn(t, 0.4))} s={0.8} />
          <Shade x={1120} y={904} rx={110} /><Flower t={t} x={1120} y={902} s={0.82} droop={kf(t, [[L(6), 0.12], [nob, 0.25], [nob + 0.9, 0.7], [B + 0.2, 0.85]])} mood="tired" yawn={bump(t, L(6) + 0.1, nob + 0.1)} />
        </Set>
      ) : (
        <Set id="cafe" v={w} behind={<g><Reader t={t} x={380} y={COUNT} s={0.9} kind={0} seed={0.4} /><Kid t={t} id="customer" {...LADY} mood={t > on ? 'shock' : 'happy2'} was="happy2" since={on} lx={t > on + 0.5 ? kf(t, [[on + 0.5, 0.9], [on + 0.7, 0]]) : t > lies + 0.5 ? 0.9 : -0.6} ly={t > lies + 0.5 ? 0.1 : 0.4} lean={t > lies + 0.45 ? -1.6 * (1 - boing(t, lies + 0.45, 12, 4)) : sn(t, 2) * 0.6} /></g>}>
          <Shade x={930} y={984} rx={100} /><Bowl t={t} x={930} y={984} s={0.95} steam={0} />
          <Shade x={1400} y={986} rx={90} /><Flower t={t} x={1400} y={986} s={0.95} to={H} tilt={mix(0, -44, lean)} droop={0.35} mood={lean > 0.95 ? 'sleep' : 'tired'} yawn={bump(t, tired - 0.25, lies)} />
          <Total t={t} x={640} y={TY} s={0.86} mood="proud" lx={-0.6} dust={0.12} />
          {[...Array(7)].map((_, i) => { const e = (t * 0.42 + i / 7) % 1; return <path key={i} d={fluff(7 + rnd(i) * 6, 7, t, i)} transform={`translate(${590 + i * 18 + sn(t, 2, i * 0.3) * 18} ${300 + 290 * e})`} fill="#d9d5e0" stroke="#8d86a0" strokeWidth={2.5} opacity={Math.min(1, (1 - e) * 5)} />; })}
        </Set>
      )}
      <Air t={t} />
    </g>
  );
};

/* 7  Nobody ties Monu's shoe. The lace catches the soup trolley. Twang! Splat! Table four did not order that. */
const M7 = {x: 640, y: 1010, gh: 900};
const ShoeSoup: React.FC<T & {x: number; y: number; s: number; look: number; plop?: number}> = ({t, x, y, s, look, plop = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Bowl t={t} x={0} y={0} s={1} /><clipPath id="zsoup"><path d="M-110 -400H110V-66Q0 -44 -110 -66Z" /></clipPath><g clipPath="url(#zsoup)"><Shoe t={t} x={6} y={-88 + plop} s={0.84} a={-24 + sn(t, 1.3) * 3} eyes lx={look} loose /></g><path d="M-86 -62Q0 -40 88 -62" fill="none" stroke="#ff9a55" strokeWidth={8} strokeLinecap="round" /></g>
);
const S7: React.FC<T> = ({t}) => {
  const {twang, splat} = W, lace = wd(7, 'lace') - 0.2, hit = splat + 0.1, D = twang + 0.3, table = wd(7, 'four') - 0.25, order = wd(7, 'order') - 0.1;
  const foot = at('monusit', M7.x, M7.y, M7.gh, 604, 694), go = pr(t, lace + 0.35, twang, ei), run = t > twang ? (t - twang) * 1500 : 0, tx = 1240 + go * 190 + run, wx = tx - 130 * 0.95, wy = 1040 - 46 * 0.95, tight = pr(t, lace + 0.6, twang, eio);
  const swing = t < lace ? sn(t, 0.8) * 5 : 0, fy = foot[1] + swing, v = knock(fly(t, [[L(7) - 0.4, 820, 640, 1.2], [lace - 0.1, 930, 740, 1.4], [lace + 0.45, 1190, 880, 1.86], [twang - 0.35, 1200, 875, 1.86], [twang - 0.02, 960, 760, 1.45], [twang + 0.2, 930, 620, 1.15]]), t, twang, 12);
  const fl = t - twang, w = knock(fly(t, [[D, 580, 700, 1.52], [table, 590, 720, 1.54], [table + 0.7, 1090, 690, 1.42], [LE(7) + 0.8, 1110, 690, 1.6]], 0.5), t, hit, 16);
  const bx = kf(t, [[table, 560], [table + 0.6, 1130]], eio), sag = mix(120, 0, tight);
  return (
    <g>
      <Paint />
      {t < D ? (
        <Set id="corner" v={v}>
          <Shade x={tx} y={1042} rx={230} ry={20} /><Trolley x={tx} y={1040} s={0.95} roll={(tx - 1240) * 1.3} lace={t > lace + 0.5 && t < twang}><Bowl t={t} x={-20} y={-322} s={1} /></Trolley>
          <Shade x={M7.x} y={M7.y} rx={150} ry={20} /><Kid t={t} id="monusit" {...M7} mood={t > twang ? 'shock' : t > lace + 0.9 ? 'worry' : 'happy2'} was={t > twang ? 'worry' : 'happy2'} since={t > twang ? twang : lace + 0.9} lx={t > twang ? 0.4 : 0.8} ly={t > twang ? -0.9 : 0.6} lean={t > twang ? -3 * boing(t, twang, 14, 3) : 3 * tight} />
          {t < twang && <g><path d={`M${foot[0] + 14} ${fy - 30}Q${mix(foot[0] + 60, (foot[0] + wx) / 2, tight)} ${mix(1080, (fy - 30 + wy) / 2, tight)} ${mix((foot[0] + wx) / 2, (foot[0] + wx) / 2, tight)} ${mix(1046, (fy - 30 + wy) / 2, tight)}T${wx} ${wy + sag * 0.1}`} fill="none" stroke={LINE} strokeWidth={13} strokeLinecap="round" /><path d={`M${foot[0] + 14} ${fy - 30}Q${mix(foot[0] + 60, (foot[0] + wx) / 2, tight)} ${mix(1080, (fy - 30 + wy) / 2, tight)} ${(foot[0] + wx) / 2} ${mix(1046, (fy - 30 + wy) / 2, tight)}T${wx} ${wy + sag * 0.1}`} fill="none" stroke="#f0705a" strokeWidth={7} strokeLinecap="round" /></g>}
          {fl < 0.5 && <Shoe t={t} x={foot[0] + (fl > 0 ? fl * 260 : 0)} y={fy - (fl > 0 ? fl * 4600 : 0)} s={0.72} a={-38 + swing + (fl > 0 ? fl * 1300 : tight * 8 + Math.sin(t * 60) * 2 * tight)} loose />}
          {bump(t, twang, twang + 0.3) > 0 && <g stroke="#ffffff" strokeWidth={10} strokeLinecap="round">{[...Array(9)].map((_, i) => { const g = (i / 9) * 6.28, r = 50 + 130 * pr(t, twang, twang + 0.25, eo); return <path key={i} d={`M${foot[0] + Math.cos(g) * r} ${foot[1] + Math.sin(g) * r}l${Math.cos(g) * 46} ${Math.sin(g) * 46}`} />; })}</g>}
        </Set>
      ) : (
        <Set id="cafe" v={w} behind={<g><Reader t={t} x={1750} y={COUNT} s={0.86} kind={2} peek={t > order ? 1 : 0} /><Kid t={t} id="customer" x={1360} y={1245} gh={980} mood={t > order ? 'worry' : t > table + 0.5 ? 'shock' : 'happy2'} was={t > order ? 'shock' : 'happy2'} since={t > order ? order : table + 0.5} lx={t > order + 0.35 ? 0 : -0.7} ly={t > order + 0.35 ? 0 : 0.7} lean={t > table + 0.5 ? 2.5 * (1 - 0.6 * boing(t, table + 0.5, 12, 4)) : 0} /></g>}>
          <path d={`M${bx - 190} 1000Q${bx} 1034 ${bx + 190} 1000L${bx + 150} 962Q${bx} 944 ${bx - 150} 962Z`} fill="#fffaf0" stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
          {t > hit && [[-128, 990, 16], [-96, 1008, 10], [120, 994, 18], [150, 984, 9], [60, 1012, 11]].map(([a, b, r]) => <ellipse key={a} cx={bx + a} cy={b} rx={r * 1.5 * popIn(t, hit + 0.12, 0.15)} ry={r * 0.6 * popIn(t, hit + 0.12, 0.15)} fill="#e85a2c" />)}
          {t < hit ? <g><Bowl t={t} x={bx} y={984} s={1.4} /><ellipse cx={bx} cy={890} rx={24 + 70 * pr(t, D, hit, ei)} ry={(24 + 70 * pr(t, D, hit, ei)) * 0.2} fill="#8a2a14" opacity={0.5} />{t > hit - 0.13 && <Shoe t={t} x={bx} y={mix(200, 850, pr(t, hit - 0.13, hit, lin))} s={1.1} a={-24} />}</g>
            : <g transform={`translate(${bx} 984) scale(${1 + 0.24 * bump(t, hit, hit + 0.2)} ${1 - 0.2 * bump(t, hit, hit + 0.2)}) translate(${-bx} -984)`}><ShoeSoup t={t} x={bx} y={984} s={1.4} plop={0} look={t > order ? 1 : t > table ? 0.8 : kf(t, [[hit + 0.25, -0.9], [hit + 0.5, -0.9], [hit + 0.65, 0.9]])} /></g>}
          <Splash t={t} a={hit - 0.02} x={bx} y={886} s={0.62} c="#f0743c" n={24} />
        </Set>
      )}
      <Air t={t} />
    </g>
  );
};

/* 8  So the customers leave. Mr Total's little window says zero. And now, his nose tickles. */
const S8: React.FC<T> = ({t}) => {
  const leave = wd(8, 'customers') - 0.12, B = wd(8, 'Mr') - 0.2, z = wd(8, 'zero') - 0.02, win = z - 0.7, C = wd(8, 'And') - 0.12, nose = wd(8, 'nose') - 0.1;
  const p = pr(t, leave, leave + 0.85, (x) => x), px = mix(-520, 2450, p), v = fly(t, [[L(8) - 0.4, 960, 600, 1.12], [B, 1000, 620, 1.18]]);
  const w = fly(t, [[B, 900, 700, 1.75], [z - 0.3, 900, 690, 1.95], [z + 0.2, 900, 650, 2.35], [C, 900, 650, 2.4]]), u = fly(t, [[C, 900, 700, 1.9], [nose, 900, 700, 1.95], [nose + 0.9, 900, 640, 1.3], [LE(8) + 0.7, 900, 640, 1.3]]);
  const seats = (gone: boolean) => (
    <Set id="cafe" v={v} behind={gone ? <g><Chair x={330} y={1120} s={0.9} /><Chair x={760} y={1120} s={0.9} flip /><Chair x={1400} y={1124} s={0.94} /></g> : <g><Reader t={t} x={330} y={COUNT} s={0.94} kind={0} peek={1} /><Reader t={t} x={760} y={COUNT} s={0.94} kind={2} seed={0.5} peek={1} /><Kid t={t} id="customer" x={1360} y={1245} gh={980} mood="worry" lx={-0.8} lean={2} /></g>}>
      {gone && <g>{[330, 760].map((x, i) => <g key={x} transform={`translate(${x} ${952 + i * 14}) rotate(${i ? 5 : -4}) scale(1 .42)`} stroke={LINE} strokeWidth={6} strokeLinejoin="round"><path d="M-150 -60Q-75 -84 0 -58Q75 -84 150 -60V70Q75 46 0 72Q-75 46 -150 70Z" fill="#fffaf0" /><path d="M0 -58V72" /></g>)}</g>}
      <ShoeSoup t={t} x={1130} y={984} s={1.1} look={gone ? sn(t, 1.6) : 0.9} />
      <Flower t={t} x={1640} y={986} s={0.95} to={[-72, -330]} tilt={-44} droop={0.4} mood="sleep" />
    </Set>
  );
  const wipe = t < win - 0.18 ? 0 : t > z + 0.12 ? 0 : kf(t, [[win - 0.18, -88], [win + 0.1, 62], [win + 0.34, -70], [win + 0.56, 62], [z + 0.02, -88]]);
  return (
    <g>
      <Paint />
      {t < B ? <g>{seats(false)}<clipPath id="zgone"><rect x={0} y={0} width={Math.max(0, px)} height={1080} /></clipPath>{p > 0 && <g clipPath="url(#zgone)">{seats(true)}</g>}{p > 0 && p < 1 && <g><Palm t={t} x={px} y={1240} s={3.1} /></g>}</g> : t < C ? (
        <Set id="cafe" v={w} blur={1}>
          <Total t={t} x={TX} y={TY} s={1} mood={t > z ? 'worry' : 'innocent'} was="innocent" since={z} ly={-1} lx={wipe / 110} num={t > z - 0.05 ? '0' : ''} drop={popIn(t, B + 0.22, 0.2) * (1 - pr(t, win - 0.05, win + 0.5))} wipe={wipe} sq={0.09 * bump(t, B + 0.2, B + 0.42)} dust={0.3} />
          {t < B + 0.24 && t > B && <circle cx={mix(1300, 890, (t - B) / 0.24)} cy={mix(520, 625, (t - B) / 0.24)} r={20} fill="#e85a2c" stroke="#a8341a" strokeWidth={4} />}
        </Set>
      ) : (
        <Set id="cafe" v={u} blur={1}>
          <Total t={t} x={TX} y={TY} s={1} mood={t > nose + 0.6 ? 'squeeze' : t > nose ? 'worry' : 'innocent'} was={t > nose + 0.6 ? 'worry' : 'innocent'} since={t > nose + 0.6 ? nose + 0.6 : nose} num="0" ly={0.9} twitch={pr(t, nose - 0.2, nose) * (0.7 + 0.3 * sn(t, 0.5))} a={sn(t, 0.18) * 0.8 * pr(t, nose, nose + 0.4)} dust={mix(0.5, 1, pr(t, nose + 0.1, nose + 0.8))} />
          {[...Array(9)].map((_, i) => { const e = (t * 0.6 + i / 9) % 1; return <path key={i} d={fluff(7 + rnd(i) * 7, 7, t, i)} transform={`translate(${760 + i * 36 + sn(t, 2, i * 0.3) * 18} ${330 + 180 * e})`} fill="#d9d5e0" stroke="#8d86a0" strokeWidth={2.5} opacity={Math.min(1, (1 - e) * 5)} />; })}
        </Set>
      )}
    </g>
  );
};

/* 9  Dust! But who used to dust him, every morning, for nothing? Anika. That was the last card. */
const S9: React.FC<T> = ({t}) => {
  const {dust, anika} = W, B = wd(9, 'But') - 0.14, days = [B, wd(9, 'dust') - 0.05, wd(9, 'morning') - 0.1, wd(9, 'nothing') - 0.2], C = anika - 0.1, D = wd(9, 'That') + 0.05, last = wd(9, 'last');
  const v = knock(fly(t, [[L(9) - 0.4, 900, 600, 1.4], [dust, 900, 590, 1.5], [B, 900, 580, 1.62]]), t, dust, 8), ski = pr(t, dust + 0.05, B + 0.05, ei), sk: P = [mix(-96, 172, ski), -540 + 100 * ski * ski - 40 * Math.sin(ski * Math.PI)];
  const day = days.filter((d) => t >= d).length - 1, into = t - days[Math.max(0, day)], r = 452, tint = ['#ffe6b8', '#d5efff', '#ffd9d2', '#e6f5c4', '#fff1a8'][Math.max(0, day)];
  const x = fly(t, [[D, 1130, 610, 1.25], [LE(9) + 0.7, 1130, 580, 1.36]]), up = pr(t, D + 0.1, last + 0.1, back);
  return (
    <g>
      <Paint />
      {t < B ? (
        <Set id="cafe" v={v} blur={1}><Total t={t} x={TX} y={TY} s={1} mood="shock" num="0" ly={-1} dust={1} sq={0.12 * bump(t, dust - 0.1, dust + 0.15)} twitch={0.4}><g transform={`translate(${sk[0]} ${sk[1]}) rotate(${mix(-6, 38, ski)}) scale(1.05)`}><Bug t={t} x={0} y={0} /></g>{[0, 1, 2, 3].map((i) => <path key={i} d={fluff(8 + i * 3, 7, t, i)} transform={`translate(${sk[0] - 44 - i * 18} ${sk[1] + 6 - i * 8})`} fill="#fff" opacity={0.8 - i * 0.18} />)}</Total></Set>
      ) : t < C ? (
        <Set id="cafe" v={{cx: 960, cy: 540, z: 1.04 + 0.03 * pr(t, B, C)}} blur={1}>
          {/* four mornings in the shine of his bell */}
          {t < B + 0.35 && <Set id="cafe" v={v} blur={1}><Total t={t} x={TX} y={TY} s={1} mood="shock" num="0" ly={-1} dust={1} /></Set>}
          <g transform={`translate(960 ${mix(330, 548, pr(t, B, B + 0.35))}) scale(${popIn(t, B, 0.35) * (1 + 0.03 * bump(into, 0, 0.25))}) translate(-960 -548)`}>
            <path d="M770 60Q960 -90 1150 60Z" fill="url(#zBell)" stroke={LINE} strokeWidth={11} /><circle cx={960} cy={548} r={r + 34} fill="url(#zBell)" stroke={LINE} strokeWidth={12} />
            <clipPath id="zbell"><circle cx={960} cy={548} r={r} /></clipPath>
            <g clipPath="url(#zbell)"><g transform="translate(960 548) scale(.88) translate(-745 -604)"><PicCafe /><rect x={0} y={-54} width={2000} height={1300} fill={tint} opacity={0.4} /><Dusting t={t} mood={(['happy2', 'happy', 'calm', 'laugh'] as const)[Math.max(0, day)]} x={ANIKA.x + 24} /><Slab /><Total t={t} x={930} y={TY} s={0.98} mood={(['proud', 'sly', 'proud', 'innocent', 'proud'] as TM[])[Math.max(0, day)]} lx={0.95} ly={[0, -0.6, 0.4, 0, -0.4][Math.max(0, day)]} num="" /></g>
              {into < 0.12 && day > 0 && <circle cx={960} cy={548} r={r} fill="#fff" opacity={1 - into / 0.12} />}</g>
            <circle cx={960} cy={548} r={r} fill="none" stroke={LINE} strokeWidth={8} /><path d="M1310 380A400 400 0 0 0 1120 200" stroke="#fff" strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.7} /><circle cx={1332} cy={452} r={13} fill="#fff" opacity={0.7} />
          </g>
        </Set>
      ) : t < D ? (
        <Set id="cafe" v={{cx: 960, cy: 540, z: 1.1 + 0.06 * pr(t, C, D)}} blur={1}><Halo t={t} x={840} y={500} r={620} o={0.9} rays={0.16} /><Kid t={t} id="anikadust" x={940} y={1590} gh={1500} mood={t > anika + 0.05 ? 'happy' : 'happy2'} was="happy2" since={anika + 0.05} lx={0} lean={sn(t, 0.62) * 1.2} /></Set>
      ) : (
        <Set id="cafe" v={x}>
          <Shade x={1400} y={990} rx={140} /><Bin t={t} x={1400} y={988} s={1.02} lid={pr(t, D - 0.02, D + 0.22, back)} front={false} />
          <clipPath id="zbin"><path d="M900 -100H1900V728Q1400 780 900 728Z" /></clipPath><g clipPath="url(#zbin)"><Halo t={t} x={1400} y={mix(900, 460, up)} r={330} o={up} rays={0.2} /><Card t={t} job="dust" x={1400 + sn(t, 2.2) * 12} y={mix(760, 250, up)} s={mix(0.6, 1.24, up)} a={sn(t, 2.4) * 4} glow={0.8 * up} /></g>
          <Bin t={t} x={1400} y={988} s={1.02} lid={1} rear={false} lx={-0.4} />
          <Total t={t} x={TX} y={TY} s={0.96} mood={t > last ? 'worry' : 'shock'} was="shock" since={last} num="0" lx={0.95} ly={-0.5} dust={1} />
        </Set>
      )}
      <Air t={t} />
    </g>
  );
};
const PicCafe = () => <Pic id="cafe" x={-96} y={-54} w={2112} />;

/* 10  Ah. Ah. Hold on to your hats. Achoo! Mr Total flies out of the door, into the pond. Splosh! */
const S10: React.FC<T> = ({t}) => {
  const {ah1, ah2, achoo, splosh} = W, B = wd(10, 'Hold') - 0.12, hats = wd(10, 'hats') - 0.06, C = achoo - 0.16, D = wd(10, 'Total') - 0.32, off = D + 0.08;
  const fat = kf(t, [[ah1 - 0.1, 0], [ah1 + 0.3, 0.5], [ah2 - 0.12, 0.32], [ah2 + 0.32, 1.05], [B, 0.95]], eio);
  const v = fly(t, [[L(10) - 0.4, 900, 640, 1.42], [ah1 + 0.3, 900, 640, 1.3], [ah2 + 0.3, 900, 640, 1.12], [B, 900, 640, 1.1]]);
  const u = fly(t, [[B, 960, 640, 1.08], [hats, 960, 650, 1.2], [C, 960, 650, 1.24]]), w = knock(fly(t, [[C, 900, 660, 1.5], [achoo, 900, 660, 1.6], [achoo + 0.2, 900, 620, 1.12]]), t, achoo, 44, 0.8);
  const fp = cl((t - off) / (splosh - off)), [fx, fy] = toss(fp, [270, 690], [1400, 960], 500), top = (off + splosh) / 2;
  const x = knock(fly(t, [[D, 480, 640, 1.42], [off + 0.55, 640, 480, 1.3], [top, 900, 420, 1.45], [splosh - 0.35, 1290, 640, 1.35], [splosh + 0.1, 1300, 720, 1.25], [LE(10) + 1.2, 1300, 730, 1.32]], 0.5), t, splosh, 26, 0.6);
  const hatAt = (i: number) => { const a = B + 0.14 + i * 0.13; return {up: 900 * (1 - pr(t, a, a + 0.24, ei)), a: 40 * (1 - pr(t, a, a + 0.24)) + 7 * boing(t, a + 0.24, 16, 6), pull: pr(t, hats + i * 0.04, hats + 0.2 + i * 0.04, back)}; };
  const cup = pr(t, hats + 0.02, hats + 0.24, eio), lift = bump(t, hats - 0.42, hats + 0.24);
  return (
    <g>
      <Paint />
      {t < B ? (
        <Set id="cafe" v={v} blur={1}><Rush t={t} a={ah1 - 0.1} b={B + 0.2} x={900} y={760} n={18} /><Total t={t} x={TX} y={TY} s={0.9} mood="squeeze" was="worry" since={ah1} num="0" fat={fat} mouth={0.75 * bump(t, ah1 - 0.05, ah1 + 0.5) + 0.95 * bump(t, ah2 - 0.05, ah2 + 0.7)} dust={1} twitch={0.6} a={sn(t, 0.09) * fat * 1.3} /></Set>
      ) : t < C ? (
        <Set id="cafe" v={u} behind={<g><Kid t={t} id="papaladle" x={960} y={1250} gh={940} mood={t > hats ? 'shock' : 'worry'} was="worry" since={hats} hats={[{kind: 0, ...hatAt(1)}]} dip={0.05 * pr(t, hats, hats + 0.2)} /><Kid t={t} id="monusit" x={470} y={1200} gh={1000} mood={t > hats ? 'worry' : 'shock'} was="shock" since={hats} lx={0.7} hats={[{kind: 3, ...hatAt(0)}]} dip={0.05 * pr(t, hats, hats + 0.2)} /><Kid t={t} id="grandpa" x={1480} y={1270} gh={960} mood={t > hats ? 'worry' : 'shock'} was="shock" since={hats} lx={-0.6} hats={[{kind: 2, ...hatAt(2)}]} dip={0.05 * pr(t, hats, hats + 0.2)} /></g>}>
          {/* a spoon has no hat: it borrows a cup */}
          <g transform={`translate(700 ${986}) scale(1 ${1 - 0.55 * cup})`}><Spoon t={t} x={0} y={-70} s={0.6} a={sn(t, 0.12) * 5 * (1 - cup)} eyes lx={0.8} /></g>
          <g transform={`translate(${mix(800, 700, pr(t, hats - 0.3, hats, eio))} ${984 - 170 * lift}) rotate(${lift * 14})`} stroke={LINE} strokeWidth={6} strokeLinejoin="round"><path d="M44 -34C84 -34 84 -86 46 -84" fill="none" strokeWidth={17} /><path d="M44 -34C84 -34 84 -86 46 -84" fill="none" stroke="#9fd8f0" strokeWidth={6} /><path d="M-58 0L-44 -102Q0 -114 44 -102L58 0Q0 14 -58 0Z" fill="#9fd8f0" /><path d="M-54 -26Q0 -14 54 -26" stroke="#fff" strokeWidth={8} fill="none" />{cup > 0.9 && <g><circle cx={-13} cy={-54} r={9} fill="#fff" stroke={LINE} strokeWidth={3} /><circle cx={13} cy={-54} r={9} fill="#fff" stroke={LINE} strokeWidth={3} /><circle cx={-13 + sn(t, 0.4) * 3} cy={-54} r={4.5} fill="#1c1210" /><circle cx={13 + sn(t, 0.4) * 3} cy={-54} r={4.5} fill="#1c1210" /></g>}</g>
        </Set>
      ) : t < D ? (
        <Set id="cafe" v={w}>
          <Palm t={t} x={mix(420, -300, pr(t, achoo, achoo + 0.5, ei))} y={900} s={0.9} a={-70 * pr(t, achoo, achoo + 0.4)} />
          <Cloud t={t} a={achoo} x={900} y={640} r={760} n={30} life={1.7} />
          <Total t={t} x={TX - 60 * pr(t, achoo, achoo + 0.12)} y={TY - 900 * pr(t, achoo + 0.22, D + 0.08, ei)} s={0.9} mood="squeeze" fat={t < achoo ? 1.05 : 1.05 * (1 - pr(t, achoo, achoo + 0.08))} mouth={t > achoo - 0.02 ? 1.3 : 0.4} sq={t < achoo ? 0.12 * pr(t, C, achoo) : -0.2 * bump(t, achoo, achoo + 0.3)} dust={t < achoo ? 1 : 0} num="0" spring={pr(t, achoo, achoo + 0.05)} a={t > achoo ? -24 * pr(t, achoo, achoo + 0.3) : Math.sin(t * 80) * 1.5} />
          {t > achoo && [...Array(14)].map((_, i) => { const p = cl((t - achoo) / 0.75), g = rnd(i) * 6.28; return <g key={i} transform={`translate(${900 + Math.cos(g) * 1300 * p} ${700 + Math.sin(g) * 900 * p}) rotate(${p * 900 * (rnd(i * 3) - 0.5)}) scale(${0.8 + p * 1.2})`}>{i % 3 === 0 ? <Bowl t={t} x={0} y={0} s={0.7} soup={false} /> : i % 3 === 1 ? <Spoon t={t} x={0} y={0} eyes /> : <Shoe t={t} x={0} y={0} eyes />}</g>; })}
          {t > achoo - 0.01 && t < achoo + 0.12 && <rect x={-96} y={-54} width={2112} height={1188} fill="#fff" opacity={0.85 * (1 - (t - achoo) / 0.12)} />}
        </Set>
      ) : (
        <Set id="pond" v={x}>
          <Cloud t={t} a={D - 0.05} x={330} y={700} r={330} dx={420} dy={-60} n={18} life={1.8} />
          <Wreck t={t} d={t - D + 0.1} />
          {/* a long, calm flight */}
          {fp < 1 && <g>{[...Array(7)].map((_, i) => { const q = fp - 0.02 - i * 0.022; if (q < 0) return null; const [a, b] = toss(q, [270, 690], [1400, 960], 500); return <path key={i} d={fluff(26 - i * 2, 8, t, i)} transform={`translate(${a} ${b - 90})`} fill="#fff" opacity={0.55 - i * 0.07} />; })}
            <g transform={`translate(${mix(260, 1250, cl((t - off - 0.1) / 1.7))} ${toss(cl((t - off - 0.1) / 1.7), [0, 760], [0, 700], 560)[1]}) rotate(${(t - off) * 80})`}>{t > off + 0.1 && t < off + 1.8 && <g transform="translate(0 130)"><Flower t={t} x={0} y={0} s={0.42} mood="wind" /></g>}</g>
            <Total t={t} x={fx} y={fy + 60} s={0.54} a={mix(-30, 24, fp) + sn(t, 1.5) * 5} mood={t > splosh - 0.45 ? 'shock' : 'serene'} was="serene" since={splosh - 0.45} num="0" spring={1} shadow={false} ring={t > top - 0.05 ? Math.exp(-(t - top + 0.05) * 3.5) : 0} arm={sn(t, 0.9) * 26} /></g>}
          <Splash t={t} a={splosh} x={1400} y={960} s={1.35} n={34} />
          {fp >= 1 && <g><Rings t={t} x={1400} y={962} r={330} />{t > splosh + 0.45 && <g><Total t={t} x={1400} y={960 + 180} s={0} />{[0, 1, 2, 3].map((i) => { const e = ((t - splosh) * 1.4 + i / 4) % 1; return <circle key={i} cx={1370 + i * 22} cy={958 - 16 * e} r={9 * e + 4} fill="#dff5ff" stroke="#4aa6d3" strokeWidth={3} opacity={1 - e * 0.6} />; })}</g>}</g>}
          <Pad x={1590} y={940 - 26 * Math.max(0, boing(t, splosh, 14, 3))} s={0.8} /><g transform={`translate(1600 ${930 - 40 * Math.max(0, boing(t, splosh, 14, 3))})`}><Frog t={t} s={0.55} lx={-1} /></g>
        </Set>
      )}
    </g>
  );
};

/* 11  Papa pulls. The neighbours pull. Grandpa counts. Out he comes! Then Anika dusts him, gently. "How much?" he whispers. "Zero," she says. */
const S11: React.FC<T> = ({t}) => {
  const {papa11, zero11} = W, neigh = wd(11, 'neighbours') - 0.05, pull2 = wd(11, 'pull'), G0 = wd(11, 'Grandpa') - 0.18, one = [G0 + 0.12, G0 + 0.45, G0 + 0.78], O = wd(11, 'Out') - 0.12, out = wd(11, 'comes') - 0.12, D = wd(11, 'Then') - 0.16, how = wd(11, 'How') - 0.05, wh = wd(11, 'he', 2) - 0.1;
  const tug = 6 * bump(t, papa11, papa11 + 0.55) + 6 * bump(t, papa11 + 0.6, papa11 + 1), tug2 = 6 * bump(t, neigh + 0.1, pull2 + 0.1) + 7 * bump(t, pull2 + 0.1, pull2 + 0.6), all = t > neigh ? Math.max(tug, tug2) : tug;
  const PA = {x: 800, y: 1010, gh: 520}, NE = {x: 350, y: 992, gh: 520}, p1 = at('papapull', PA.x, PA.y, PA.gh, 700, 470, false, -all), p2 = at('papapull', PA.x, PA.y, PA.gh, 495, 522, false, -all), hand = [[1262, 578], [1125, 590], [870, 572], [735, 580], [470, 575], [365, 600]].map(([a, b]) => at('neighbours', NE.x, NE.y, NE.gh, a, b, false, -tug2));
  const K: P = [1385, 938 - all * 2.2], v = fly(t, [[L(11) - 0.4, 900, 720, 1.22], [neigh - 0.1, 880, 720, 1.24], [neigh + 0.3, 760, 720, 1.18], [G0, 750, 720, 1.18]]), g = fly(t, [[G0, 640, 740, 1.6], [O, 650, 740, 1.68]]);
  const pop = pr(t, out - 0.1, out + 0.42, lin), [ox, oy] = toss(pop, [1385, 1240], [1130, 1052], 360), o = knock(fly(t, [[O, 1230, 740, 1.4], [out + 0.4, 1150, 780, 1.6], [D, 1140, 780, 1.75]]), t, out + 0.42, 10);
  const c1 = out + 0.62, c2 = out + 0.84, mouth = t < out ? 0 : t < c1 ? 0.62 : t < c2 ? 0.62 * (1 - pr(t, c1, c1 + 0.08)) : 0.72 * pr(t, c2, c2 + 0.07);
  const AN = {x: 720, y: 1130, gh: 820}, w = fly(t, [[D, 860, 720, 1.42], [how, 900, 700, 1.62], [zero11 - 0.2, 890, 680, 1.75], [LE(11) + 0.6, 880, 680, 1.85]]), key = t > D && t < how ? Math.floor((t - D) / 0.27) % 8 : -1, sw = sn(t, 0.54);
  return (
    <g>
      <Paint />
      {t < G0 ? (
        <Set id="pond" v={v}>
          <Rings t={t} x={1385} y={962} r={260} />
          <g transform={`translate(${K[0]} ${K[1]})`}><clipPath id="zk"><rect x={-200} y={-200} width={400} height={222} /></clipPath><g clipPath="url(#zk)"><Total t={t} x={0} y={262} s={0.6} mood="shock" shadow={false} lx={-0.9} a={sn(t, 0.3) * 2} /></g></g>
          <g><ellipse cx={1385} cy={966} rx={118 + sn(t, 1.1) * 5} ry={15} fill="#7cc3de" opacity={0.9} /><path d={`M1282 962Q1385 ${984 + sn(t, 1.1) * 3} 1488 962`} stroke="#e9fbff" strokeWidth={5} fill="none" strokeLinecap="round" /></g>
          <Shade x={NE.x} y={NE.y} rx={260} ry={20} /><Shade x={PA.x} y={PA.y} rx={140} ry={18} />
          <Rope d={`M${hand[5][0]} ${hand[5][1]}L${hand[3][0]} ${hand[3][1]}L${hand[1][0]} ${hand[1][1]}L${hand[0][0]} ${hand[0][1]}L${p2[0]} ${p2[1]}L${p1[0]} ${p1[1]}L${K[0] - 40} ${K[1] - 2}`} w={13} />
          <Kid t={t} id="neighbours" {...NE} mood={tug2 > 1 ? 'sour' : 'worry'} was="worry" since={neigh + 0.1} lx={0.8} lean={-tug2} />
          <Kid t={t} id="papapull" {...PA} mood={all > 1 ? 'sour' : 'worry'} was="worry" since={papa11} lx={0.8} lean={-all} />
          {/* the rope in front of the fingers that hold it */}
          {[[hand[5], hand[4]], [hand[3], hand[2]], [hand[1], hand[0]], [p2, p1]].map((_, i) => null)}
        </Set>
      ) : t < O ? (
        <Set id="pond" v={g}>
          <Shade x={600} y={1008} rx={190} ry={20} /><Kid t={t} id="grandpa" x={600} y={1006} gh={600} mood={t > one[1] ? 'laugh' : 'happy'} was="happy" since={one[1]} lx={0.5} a={sn(t, 0.33) * 1.2} dip={0.03 * Math.abs(sn(t, 0.66))} />
          {one.map((a, i) => <g key={i}>{t > a && <g transform={`translate(${840 + i * 96} ${1010 - (i % 2) * 22}) scale(${popIn(t, a, 0.3)})`}><Shade x={0} y={0} rx={30} /><Flower t={t + i} x={0} y={92 * 0.62} s={0.62} pot={false} /></g>}{t > a && t < a + 0.6 && <Spark x={840 + i * 96} y={700} r={34 * bump(t, a, a + 0.5)} />}</g>)}
        </Set>
      ) : t < D ? (
        <Set id="pond" v={o}>
          <Rings t={t} x={1385} y={962} r={260} />
          <clipPath id="zpop"><rect x={-100} y={-900} width={2200} height={pop < 0.3 ? 1868 : 2400} /></clipPath><g clipPath="url(#zpop)">{pop > 0 && <Total t={t} x={ox} y={oy} s={0.78} a={pop < 1 ? mix(-200, 0, pop) : 6 * boing(t, out + 0.42, 14, 4)} mood={t > c2 ? 'shock' : 'worry'} was="worry" since={c2} lx={0} ly={t > c1 ? 0.9 : 0} num="" mouth={mouth} frog={mouth > 0.3 ? cl(mouth * 1.5) : 0} lily wet shadow={pop >= 1} spring={1 + boing(t, out + 0.42, 17, 2)} sq={0.2 * bump(t, out + 0.4, out + 0.6) + 0.07 * bump(t, c2, c2 + 0.2)} ring={t > out + 0.42 ? Math.exp(-(t - out - 0.42) * 4) * 0.6 : 0} />}</g>
          <Splash t={t} a={out - 0.06} x={1500} y={962} s={0.76} n={28} />
        </Set>
      ) : (
        <Set id="pond" v={w} blur={1} tint="#ffd9a0" to={0.16}>
          <Halo t={t} x={900} y={640} r={520} o={0.6} rays={0.07} />
          <Total t={t} x={1090} y={1010} s={0.94} mood={t > zero11 + 0.1 ? 'warm' : t > how ? 'worry' : 'serene'} was={t > zero11 + 0.1 ? 'worry' : 'serene'} since={t > zero11 + 0.1 ? zero11 + 0.1 : how} lx={-0.95} ly={-0.45} num={t > zero11 ? '0' : ''} lily keys={key} mouth={0.26 * (bump(t, how, how + 0.2) + bump(t, how + 0.22, how + 0.5))} dust={0} a={t < how ? sw * -0.9 : 0} spring={mix(1, 0.4, pr(t, D, how))} />
          <Kid t={t} id="anikadust" {...AN} mood={t > zero11 ? 'happy' : t > how ? 'calm' : 'happy2'} was={t > zero11 ? 'calm' : 'happy2'} since={t > zero11 ? zero11 : how} lx={0.75} ly={0.2} lean={t < how ? sw * 2.4 + 1 : 1 + 0.4 * sw} />
          {t < how + 0.2 && [...Array(8)].map((_, i) => { const e = (t * 0.7 + i / 8) % 1; return <Spark key={i} x={960 + rnd(i) * 200} y={560 - 40 * e + rnd(i * 3) * 330} r={16 * Math.sin(e * 3.14)} c="#ffffff" />; })}
          {t > zero11 && <Heart x={1010 + sn(t, 1.6) * 8} y={500 - 70 * pr(t, zero11 + 0.1, LE(11) + 0.6, eo)} s={0.8 * popIn(t, zero11 + 0.1, 0.4)} />}
          <g transform={`translate(1335 1010)`}><Pad x={0} y={0} s={0.9} /><g transform="translate(0 -26)"><Frog t={t} s={0.72} lx={-0.9} /></g></g>
        </Set>
      )}
      <Air t={t} />
    </g>
  );
};

/* 12  But it does not feel like zero. His numbers spin, and spin, and stop. */
const S12: React.FC<T> = ({t}) => {
  const {stop} = W, a = wd(12, 'numbers') - 0.2, b = wd(12, 'spin', 2) - 0.2, q = Math.max(0, t - a), acc = Math.max(0, t - b);
  const spin = 3 * q + 4.2 * q * q + 9 * acc * acc, hot = pr(t, a + 0.4, stop, lin), on = t > a && t < stop;
  const v = fly(t, [[L(12) - 0.4, 960, 600, 1.12], [a, 960, 560, 1.1], [stop - 0.1, 960, 520, 1.36], [stop + 0.4, 960, 560, 1.12]], 0.7);
  return (
    <g>
      <Paint />
      <Set id="pond" v={v} blur={1} tint="#ffd9a0" to={0.18}>
        <Halo t={t} x={960} y={560} r={700} o={0.7} rays={0.12} />
        <Total t={t} x={960} y={1110} s={1.72} mood={t > stop ? 'shock' : on ? 'worry' : 'warm'} was={t > stop ? 'worry' : 'warm'} since={t > stop ? stop : a} ly={on ? -1 : t > stop ? -0.3 : 0} lx={on ? sn(t, 0.3) * 0.7 : 0} num={t < a ? '0' : ''} spin={on ? spin + 0.01 : 0} a={on ? Math.sin(t * 60) * 1.5 * hot : 3 * boing(t, stop, 16, 5)} sq={on ? 0 : 0.08 * bump(t, stop, stop + 0.25)} lily spring={0.4 + (on ? Math.sin(t * 50) * hot : 0)} />
        {on && t > b - 0.3 && [-1, 1].map((d) => [0, 1, 2, 3].map((i) => { const e = (t * 1.7 + i / 4) % 1; return <path key={d + '' + i} d={fluff(26 + 60 * e, 9, t, i)} transform={`translate(${960 + d * (255 + 260 * e)} ${500 - 150 * e})`} fill="#ffffff" stroke="#cfdce8" strokeWidth={3} opacity={(1 - e) * 0.95} />; }))}
        {t > stop && <Sparks t={t} n={8} x={620} y={260} w={680} h={300} c="#ffffff" r={24} />}
      </Set>
    </g>
  );
};

/* 13  So money shows what work earns, but not everything it is worth. Work that earns no money can still have great value. */
const S13: React.FC<T> = ({t}) => {
  const mon = wd(13, 'money') - 0.15, earn = wd(13, 'earns') - 0.1, but = wd(13, 'but') - 0.12, worth = wd(13, 'worth') - 0.12, B = wd(13, 'Work', 2) - 0.16, back4 = [B + 0.1, wd(13, 'earns', 2) + 0.05, wd(13, 'money', 2) - 0.1, wd(13, 'can') + 0.15], val = wd(13, 'great') - 0.05;
  const v = fly(t, [[L(13) - 0.4, 960, 620, 1.36], [but, 960, 610, 1.42], [but + 0.7, 960, 540, 1.02], [B, 960, 540, 1.04]], 0.6), cp = pr(t, mon, mon + 0.45, back), roll = pr(t, but + 0.05, worth + 0.1, eio), bw = 1560 * roll;
  const w = fly(t, [[B, 960, 540, 1], [LE(13) + 0.6, 960, 546, 1.03]]), jobs: Job[] = ['shoe', 'story', 'garden', 'dust'];
  return (
    <g>
      <Paint />
      {t < B ? (
        <Set id="cafe" v={v} blur={1 - pr(t, but, but + 0.5)}>
          {roll > 0 && (
            <g strokeLinejoin="round">
              <path d={`M${960 - bw / 2 - 40} 30L960 60L${960 + bw / 2 + 40} 30`} fill="none" stroke={LINE} strokeWidth={9} />
              <path d={`M${960 - bw / 2} 76Q960 ${118 + sn(t, 2.4) * 8} ${960 + bw / 2} 76V400Q960 ${446 + sn(t, 2.4) * 10} ${960 - bw / 2} 400Z`} transform="translate(4 14)" fill="#2b1a10" opacity={0.16} />
              <path d={`M${960 - bw / 2} 76Q960 ${118 + sn(t, 2.4) * 8} ${960 + bw / 2} 76V400Q960 ${446 + sn(t, 2.4) * 10} ${960 - bw / 2} 400Z`} fill="#ef6a4f" stroke={LINE} strokeWidth={7} /><path d={`M${960 - bw / 2 + 24} 102Q960 ${144 + sn(t, 2.4) * 8} ${960 + bw / 2 - 24} 102M${960 - bw / 2 + 24} 374Q960 ${420 + sn(t, 2.4) * 10} ${960 + bw / 2 - 24} 374`} fill="none" stroke="#ffe08a" strokeWidth={7} strokeDasharray="22 13" />
              {[-1, 1].map((d) => <g key={d}><rect x={960 + (d * bw) / 2 - 22} y={44} width={44} height={400} rx={20} fill="url(#zBrassH)" stroke={LINE} strokeWidth={7} /></g>)}
              <clipPath id="zworth"><rect x={960 - bw / 2 + 30} y={0} width={Math.max(0, bw - 60)} height={600} /></clipPath><g clipPath="url(#zworth)"><Txt x={960} y={346} s={236} c="#8f2a1c">worth</Txt><Txt x={960} y={338} s={236} c={CREAM}>worth</Txt></g>
            </g>
          )}
          <Total t={t} x={720} y={TY} s={0.98} mood={t > but ? 'shock' : 'warm'} was="warm" since={but + 0.3} lx={t > but ? 0.2 : 0.9} ly={t > but ? -1 : -0.3} num="" lily arm={kf(t, [[mon - 0.1, 0], [mon + 0.3, 62]])} />
          <g transform={`translate(${mix(860, 1080, cp)} ${mix(900, 740 + sn(t, 2) * 7, cp)}) scale(${cp})`}><Coin x={0} y={0} r={mix(150, 118, pr(t, but, but + 0.6))} a={sn(t, 2.6) * 4} turn={kf(t, [[mon, 0.1], [mon + 0.5, 1]])}>{t > earn - 0.02 && <g transform={`scale(${popIn(t, earn, 0.3)})`}><circle r={37} fill="#ffd977" /><Txt x={0} y={7.6} s={23} c="#7a2f1c">earns</Txt></g>}</Coin></g>
          {t > worth && <Sparks t={t} n={9} x={250} y={80} w={1420} h={330} c="#ffffff" r={22} />}
        </Set>
      ) : (
        <Set id="cafe" v={w} behind={<g>
          <Kid t={t} id="monusit" x={640} y={1190} gh={960} mood={t > back4[0] + 0.2 ? 'laugh' : 'happy2'} was="happy2" since={back4[0] + 0.2} lx={0.3} ly={-0.6} dip={0.03 * Math.abs(sn(t, 0.5)) * pr(t, back4[0] + 0.2, back4[0] + 0.4)} />
          <Kid t={t} id="grandpa" x={1290} y={1250} gh={960} mood={t > back4[1] + 0.2 ? 'laugh' : 'happy2'} was="happy2" since={back4[1] + 0.2} lx={-0.3} ly={-0.5} />
          <Kid t={t} id="customer" x={1700} y={1245} gh={940} mood={t > back4[2] ? 'happy' : 'happy2'} was="happy2" since={back4[2]} lx={-0.4} ly={-0.3} />
          <Kid t={t} id="anikadust" x={262} y={1252} gh={980} mood={t > back4[3] ? 'happy' : 'happy2'} was="happy2" since={back4[3]} lx={0.5} lean={sn(t, 0.62) * 1.6} />
        </g>}>
          <Plank x={960} y={112} w={1240} name="non-economic" pegs={[-420, -140, 140, 420]} ropes={90} flash={bump(t, val, val + 1)} />
          {jobs.map((j, i) => { const p = pr(t, back4[i], back4[i] + 0.36, lin), [x, y] = toss(p, [960, 1100], [540 + i * 280, 174], 120); return p <= 0 ? null : <Card key={j} t={t} job={j} x={x} y={y} s={0.76} a={p < 1 ? (1 - p) * 300 : 9 * boing(t, back4[i] + 0.36, 10, 2.4) + sn(t, 3, i * 0.3)} glow={0.75 * pr(t, val, val + 0.3)} />; })}
          <Total t={t} x={905} y={TY} s={0.8} lily mood={t > val ? 'glad' : 'warm'} was="warm" since={val} lx={0} ly={-0.8} num="" ring={t > val ? Math.exp(-(t - val) * 2) : 0} />
          <Flower t={t} x={1520} y={992} s={0.72} droop={1 - pr(t, back4[2] + 0.1, back4[2] + 0.7, back)} mood={t > back4[2] + 0.4 ? 'happy' : 'tired'} />
          {t > val && [...Array(9)].map((_, i) => { const e = ((t - val) * 0.55 + i * 0.12) % 1; return t - val > i * 0.05 && <Heart key={i} x={[330, 1500, 1600, 210, 1700, 400, 1800, 1560, 130][i] + sn(t, 2, i * 0.2) * 14} y={[560, 520, 560, 420, 540, 500, 520, 440, 400][i] - 230 * e} s={0.6 * Math.min(1, e * 6)} a={sn(t, 1.6, i * 0.3) * 14} o={1 - e * e} />; })}
        </Set>
      )}
      <Air t={t} />
    </g>
  );
};

/* 14  That evening, Papa cooks one pot of soup. A bowl for a customer: economic. A bowl for Grandpa, who has a cold: non-economic. But both bowls matter. */
const Scarf = () => <g stroke={LINE} strokeWidth={7} strokeLinejoin="round"><path d="M404 252Q489 330 574 252L590 300Q489 380 388 300Z" fill="#59b7e0" /><path d="M520 316L566 306L590 470L530 480Z" fill="#59b7e0" /><path d="M430 278L424 322M489 300V350M548 278L556 322M530 380L574 372M536 430L582 422" stroke="#fff" strokeWidth={13} /></g>;
const RedNose = () => <g><circle cx={489} cy={184} r={20} fill="#ea5b4c" opacity={0.6} /></g>;
const S14: React.FC<T> = ({t}) => {
  const pot = wd(14, 'one') - 0.1, B = wd(14, 'A') - 0.14, b1 = B + 0.12, eco = wd(14, 'economic') - 0.06, a2 = wd(14, 'A', 3) - 0.02, cold = wd(14, 'cold') - 0.05, non = wd(14, 'non-economic') - 0.14, both = wd(14, 'both') - 0.03, mat = wd(14, 'matter') - 0.2;
  const v = fly(t, [[L(14) - 0.4, 1060, 570, 1.1], [pot, 1110, 590, 1.18], [B, 1120, 595, 1.24]]), w = fly(t, [[B, 960, 585, 1.0], [a2, 950, 590, 1.03], [cold, 970, 590, 1.03], [LE(14) + 0.6, 960, 590, 1.05]], 0.6);
  const hop = 26 * bump(t, both, both + 0.3) + 18 * bump(t, mat, mat + 0.28), Y = 826, s1 = pr(t, b1, b1 + 0.5, eio), s2 = pr(t, a2 + 0.02, a2 + 0.52, eio);
  return (
    <g>
      <Paint />
      {t < B ? (
        <Set id="corner" v={v}>
          <Glow x={142} y={600} r={330} c="#ffe9a8" o={0.7} /><Halo t={t} x={960} y={560} r={520} o={0.5} rays={0.07} />
          <Kid t={t} id="papaladle" x={900} y={1172} gh={980} mood={t > pot ? 'happy' : 'happy2'} was="happy2" since={pot} ly={0.7} lx={0.3} lean={sn(t, 1.1) * 1.4} />
          <Table x={960} y={888} w={760} h={190} c="#59b7e0" /><Pot t={t} x={966} y={876} s={1.12} />
          <Bowl t={t} x={700} y={876} s={0.8} c="#59b7e0" soup={false} /><Bowl t={t} x={1240} y={876} s={0.8} c="#59b7e0" soup={false} />
          {/* he smells the soup, and so does his lodger */}
          <Total t={t} x={1560} y={1010} s={0.8} mood={t > pot + 0.35 ? 'glad' : 'serene'} was="serene" since={pot + 0.35} lx={-0.9} num="" lily twitch={0.5 * pr(t, L(14), L(14) + 0.3)} mouth={kf(t, [[pot + 0.3, 0], [pot + 0.42, 0.72], [pot + 1.0, 0.72], [pot + 1.1, 0], [pot + 1.3, 0], [pot + 1.4, 0.72]])} frog={t > pot + 0.34 && !(t > pot + 1.06 && t < pot + 1.34) ? 1 : 0} />
        </Set>
      ) : (
        <Set id="corner" v={w} blur={1}>
          <Glow x={142} y={600} r={330} c="#ffe9a8" o={0.7} />
          <Kid t={t} id="papaladle" x={960} y={1130} gh={830} mood={t > both ? 'happy' : 'happy2'} was="happy2" since={both} lx={t > a2 && t < both ? 0.9 : t < both ? -0.9 : 0} lean={kf(t, [[b1, 0], [b1 + 0.3, -4], [b1 + 0.7, 0], [a2, 0], [a2 + 0.3, 4], [a2 + 0.7, 0]])} />
          <Kid t={t} id="customer" x={290} y={1112} gh={830} flip mood={t > eco ? 'happy' : 'happy2'} was="happy2" since={eco} lx={0.7} ly={0.4} />
          <Kid t={t} id="grandpa" x={1660} y={1112} gh={830} mood={t > both ? 'laugh' : t > non ? 'happy' : t > cold - 0.3 ? 'worry' : 'happy2'} was={t > both ? 'happy' : t > non ? 'worry' : 'happy2'} since={t > both ? both : t > non ? non : cold - 0.3} lx={-0.7} ly={0.3} hats={[{kind: 1}]} a={2.2 * bump(t, cold, cold + 0.25) - 2 * bump(t, cold + 0.25, cold + 0.5)}><Scarf /><RedNose /></Kid>
          {[0, 1].map((i) => { const x = i ? 1450 : 470, on = i ? non : eco; return <g key={i}><Shade x={x} y={1066} rx={360} ry={18} />{[-1, 1].map((d) => <rect key={d} x={x + d * 300 - 15} y={Y + 40} width={30} height={200} rx={9} fill="url(#zWoodD)" stroke={LINE} strokeWidth={6} />)}<Plank x={x} y={Y + 58} w={740} h={116} s={82} name={i ? 'non-economic' : 'economic'} hot={pr(t, on, on + 0.45, lin)} flash={bump(t, on + 0.3, on + 1.1) + bump(t, both, LE(14) + 0.5)} /></g>; })}
          <g transform={`translate(0 ${-hop})`}>{s1 > 0 && <Bowl t={t} x={mix(880, 640, s1)} y={Y + 4} s={1.02 * Math.min(1, s1 * 4)} steam={0.7} c="#59b7e0" />}{s2 > 0 && <Bowl t={t} x={mix(1040, 1280, s2)} y={Y + 4} s={1.02 * Math.min(1, s2 * 4)} steam={0.7} c="#59b7e0" />}</g>
          {t > both && <g>{[640, 1280].map((x) => <Sparks key={x} t={t} n={6} x={x - 160} y={600} w={320} h={200} c="#ffffff" r={22} />)}</g>}
        </Set>
      )}
      <Air t={t} />
    </g>
  );
};

/* 15  Your turn. On Sunday, Jaya mends her neighbour's bicycle, just to help. Economic? Hold out your hand. Non-economic? Hand on your heart. */
const S15: React.FC<T> = ({t}) => {
  const you = wd(15, 'Your') - 0.05, A2 = wd(15, 'On') - 0.12, mend = wd(15, 'mends') - 0.05, fix = [mend, mend + 0.45, mend + 0.9], help = wd(15, 'help') - 0.15, ask = wd(15, 'Economic') - 0.45, B = wd(15, 'Hold') - 0.24, non = wd(15, 'Non-economic') - 0.08, hold1 = wd(15, 'Hold') - 0.1, coins = wd(15, 'hand', 1) - 0.3, heart = wd(15, 'Hand', 2) - 0.06, end = LE(15);
  const bent = t < fix[0] ? 1 : t < fix[1] ? 0.66 : t < fix[2] ? 0.33 : 0, hit = fix.reduce((q, a) => q + bump(t, a, a + 0.16), 0);
  const v = knock(fly(t, [[L(15) - 0.4, 560, 700, 1.5], [A2, 560, 690, 1.62], [A2 + 0.01, 960, 640, 1.16], [mend, 950, 640, 1.2], [B, 960, 640, 1.23]]), t, fix[2], 6), w = {cx: 960 + sn(t, 6) * 8, cy: 540, z: 1.05};
  const tick = Math.floor((t - end) / 0.4), hold = t > end;
  return (
    <g>
      <Paint />
      {t < B ? (
        <Set id="gate" v={v}>
          {t < A2 ? <Total t={t} x={560} y={1000} s={0.94} mood={t > you ? 'grin' : 'warm'} was="warm" since={you} num="" arm={-34 * pr(t, you, you + 0.25, back) + 8 * sn(t, 0.4)} sq={0.08 * bump(t, you - 0.1, you + 0.15)} /> : (
            <g><Mend t={t} bent={bent} spin={t > fix[2] ? (t - fix[2]) * 420 : 0} mood={t > help ? 'happy' : 'happy2'} was="happy2" since={help} c="#f08a3c" lx={t > help ? 0 : 0.7} />
              {hit > 0 && <g stroke="#fff" strokeWidth={9} strokeLinecap="round">{[...Array(8)].map((_, i) => { const g = (i / 8) * 6.28; return <path key={i} d={`M${965 + Math.cos(g) * 40} ${680 + Math.sin(g) * 40}l${Math.cos(g) * 44 * hit} ${Math.sin(g) * 44 * hit}`} />; })}</g>}
              <Total t={t} x={330} y={1040} s={0.8} mood={t > help ? 'warm' : 'innocent'} was="innocent" since={help} lx={mix(0.9, 0, pr(t, ask, ask + 0.12))} arm={-30 * bump(t, ask, ask + 0.5)} num="" /></g>)}
        </Set>
      ) : (
        <Set id="gate" v={w} blur={1} tint="#ffffff" to={0.25}>
          <Halo t={t} x={500} y={520} r={430} o={0.85} rays={0} /><Halo t={t} x={1420} y={520} r={430} o={t > non ? 0.85 : 0} rays={0} />
          {t > hold1 && <g transform={`translate(500 520) scale(${popIn(t, hold1, 0.4) * (hold && tick % 2 === 0 ? 1.04 : 1)}) translate(-500 -520)`}><PalmHand t={t} x={476} y={590} s={1.42} a={coins} /></g>}
          {t > non - 0.05 && <g transform={`translate(1420 520) scale(${popIn(t, non, 0.4) * (hold && tick % 2 === 1 ? 1.04 : 1)}) translate(-1420 -520)`}><HeartHand t={t} x={1400} y={530} s={1.42} beat={t > heart ? 1.2 * bump(t, heart, heart + 0.3) : 0} /></g>}
          {/* he waits for your answer */}
          <Total t={t} x={955} y={1030} s={0.76} mood={hold ? 'worry' : 'warm'} was="warm" since={end} lx={hold ? (tick % 2 ? 0.95 : -0.95) : t > non ? 0.9 : -0.9} ly={-0.4} num="" a={hold ? (tick % 2 ? 5 : -5) * (1 - 0.3 * boing(t, end + tick * 0.4, 20, 8)) : 0} arm={hold ? (tick % 2 ? 24 : -10) : 0} />
        </Set>
      )}
      <Air t={t} />
    </g>
  );
};

/* 16  Hand on heart! It earns nothing. But look who can ride again! */
const S16: React.FC<T> = ({t}) => {
  const hh = L(16), B = wd(16, 'It') - 0.12, not = wd(16, 'nothing') - 0.1, C = wd(16, 'But') + 0.02, ride = wd(16, 'ride');
  const p = pr(t, C - 0.05, LE(16) + 0.75, (x) => x), X = mix(-520, 1880, p), k = 0.5, bob = sn(t, 0.42) * 4, w = fly(t, [[C - 0.05, 640, 640, 1.2], [ride, 960, 640, 1.18], [LE(16) + 0.7, 1200, 640, 1.2]], 0.5), v = fly(t, [[B, 910, 650, 1.12], [C, 905, 660, 1.18]]);
  return (
    <g>
      <Paint />
      {t < B ? (
        <Set id="gate" v={{cx: 960, cy: 540, z: 1.05}} blur={1} tint="#ffffff" to={0.25}>
          <Halo t={t} x={960} y={520} r={640} o={1} rays={0.25} /><g transform={`translate(960 530) scale(${1 + 0.35 * popIn(t, hh - 0.3, 0.45)}) translate(-960 -530)`}><HeartHand t={t} x={945} y={530} s={1.36} beat={bump(t, hh + 0.4, hh + 0.75)} /></g>
          {t > hh && [...Array(16)].map((_, i) => { const e = cl((t - hh - rnd(i) * 0.25) / 1.1), g = (i / 16) * 6.28; return e > 0 && <Heart key={i} x={960 + Math.cos(g) * (330 + 620 * eo(e))} y={520 + Math.sin(g) * (260 + 330 * eo(e))} s={0.9 * bump(e, -0.2, 1.05)} a={(rnd(i * 3) - 0.5) * 60} c={['#f2606a', '#ff9a86', '#ffd23a'][i % 3]} />; })}
        </Set>
      ) : t < C ? (
        <Set id="gate" v={v}>
          <Mend t={t} spin={(t - B) * 300} mood="happy" c="#f08a3c" lx={-0.5} />
          <Total t={t} x={310} y={1036} s={0.88} mood={t > not ? 'glad' : 'warm'} was="warm" since={not} lx={0.6} num={t > not ? '0' : ''} sq={0.1 * bump(t, not - 0.1, not + 0.15)} ring={t > not ? Math.exp(-(t - not) * 3) * 0.7 : 0} />
          <Heart x={900 + sn(t, 1.4) * 8} y={470 - 50 * (t - B)} s={0.9 * popIn(t, B + 0.1)} />
        </Set>
      ) : (
        <Set id="gate" v={w}>
          <Total t={t} x={1560} y={985} s={0.5} mood="glad" num="0" arm={sn(t, 0.4) * 30} />
          <g transform={`translate(${X} ${1016 + bob})`}><Shade x={190} y={4 - bob} rx={330} ry={18} />
            <g transform={`scale(${k})`}><Bicycle t={t} a={X * 1.9 * 0.222 * 2} c="#f08a3c" basket={<g transform="translate(830 -700)"><Flower t={t} x={0} y={0} s={1.02} pot={false} mood="wind" to={[-14, -390]} tilt={-6 + sn(t, 0.5) * 5} /></g>} /><Kid t={t} id="rider" x={342.5} y={-174} gh={1359} mood="laugh" lx={0.6} a={sn(t, 0.84) * 0.6} /></g>
            {[0, 1, 2].map((i) => { const e = (t * 1.6 + i / 3) % 1; return <path key={i} d={fluff(12 + 22 * e, 8, t, i)} transform={`translate(${-190 - 150 * e} ${-10 - 34 * e})`} fill="#fff" opacity={0.8 * (1 - e)} />; })}
          </g>
        </Set>
      )}
      <Air t={t} />
    </g>
  );
};

/* 17  Now Mr Total blows on Grandpa's hot soup, for free. But who put pepper in it? Ah. Oh no. */
const S17: React.FC<T> = ({t}) => {
  const {ah3, oh} = W, blow = wd(17, 'blows') - 0.1, free = wd(17, 'free') - 0.08, knockAt = free + 0.32, who = wd(17, 'But') - 0.05, pep = wd(17, 'pepper') - 0.1, see = wd(17, 'put');
  const TYY = 816, mx = 748, tip = pr(t, knockAt, knockAt + 0.28, ei), arm = kf(t, [[free, 0], [knockAt - 0.12, -26], [knockAt + 0.03, 74], [knockAt + 0.5, 60], [who + 0.2, 0]]), puff = t > blow && t < free + 0.1 ? 0.6 + 0.4 * sn(t, 0.7) : 0;
  const v = fly(t, [[L(17) - 0.4, 900, 600, 1.08], [blow, 890, 600, 1.16], [free, 890, 610, 1.2], [who, 890, 612, 1.23], [ah3 - 0.05, 890, 612, 1.24], [oh, 890, 600, 1.14], [LE(17) + 0.7, 890, 600, 1.13]]);
  const fat = kf(t, [[ah3 - 0.08, 0], [ah3 + 0.25, 0.5], [oh, 0.4], [LE(17) + 0.5, 0.75]]), pull = pr(t, oh, oh + 0.55, eio), lid = pr(t, oh + 0.05, oh + 0.3, ei);
  return (
    <g>
      <Paint />
      <Set id="corner" v={v}>
        <Glow x={142} y={600} r={330} c="#ffe9a8" o={0.7} />
        <Shade x={1420} y={1016} rx={270} ry={24} /><Kid t={t} id="grandpa" x={1420} y={1016} gh={880} mood={t > oh - 0.1 ? 'worry' : t > pep ? 'shock' : 'happy2'} was={t > oh - 0.1 ? 'shock' : 'happy2'} since={t > oh - 0.1 ? oh - 0.1 : pep} lx={-0.8} ly={0.2} hats={[{kind: 1, pull}]}><Scarf /><RedNose /></Kid>
        <Shade x={210} y={1024} rx={130} ry={18} /><Kid t={t} id="monusit" x={210} y={1022} gh={860} mood={t > oh - 0.1 ? 'worry' : t > pep ? 'shock' : 'happy2'} was={t > oh - 0.1 ? 'shock' : 'happy2'} since={t > oh - 0.1 ? oh - 0.1 : pep} lx={0.7} hats={[{kind: 3, pull}]} />
        <Table x={770} y={TYY} w={820} h={220} />
        <Bowl t={t} x={1040} y={TYY - 12} s={1.04} steam={lid > 0 ? 0 : 1} blow={puff} />
        {/* pepper */}
        {tip > 0.6 && [...Array(16)].map((_, i) => { const a = knockAt + 0.2 + i * 0.02, e = cl((t - a) / 0.4), [x, y] = toss(e, [934, TYY - 96], [980 + rnd(i) * 80, TYY - 84], 46); return e > 0 && e < 1 ? <circle key={i} cx={x} cy={y} r={5} fill="#3d3230" /> : null; })}
        {t > knockAt + 0.5 && [...Array(12)].map((_, i) => <circle key={i} cx={975 + rnd(i) * 130} cy={TYY - 92 + rnd(i * 5) * 14} r={4} fill="#3d3230" opacity={lid > 0.9 ? 0 : 1} />)}
        {t > pep - 0.2 && t < oh + 0.9 && [...Array(12)].map((_, i) => { const e = cl((t - pep + 0.2 - i * 0.05) / 1.3); return e > 0 && e < 1 && <g key={i}><path d={fluff(16 + 34 * e, 8, t, i)} transform={`translate(${mix(1000, 590, eio(e)) + rnd(i) * 60} ${mix(TYY - 110, TYY - 240, e) - 90 * Math.sin(e * 3.14) + rnd(i * 3) * 50})`} fill="#b7a79b" stroke="#7d6a5e" strokeWidth={3} opacity={0.75 * (1 - e * e)} /></g>; })}
        <Total t={t} x={540} y={TYY - 14} s={0.92} mood={t > ah3 - 0.05 ? 'squeeze' : t > see + 0.35 ? 'innocent' : t > knockAt ? 'shock' : t > free ? 'glad' : 'warm'} was={t > ah3 - 0.05 ? 'innocent' : t > see + 0.35 ? 'shock' : t > knockAt ? 'glad' : t > free ? 'warm' : 'warm'} since={t > ah3 - 0.05 ? ah3 - 0.05 : t > see + 0.35 ? see + 0.35 : t > knockAt ? knockAt : free} lx={t > see + 0.35 ? kf(t, [[see + 0.35, 0.9], [see + 0.6, 0]]) : 0.9} ly={t > see + 0.35 ? 0 : 0.3} num="" arm={arm} blow={puff > 0 ? puff : 0} twitch={t > pep ? 0.8 * pr(t, pep + 0.3, ah3) : 0} fat={fat} mouth={0.7 * bump(t, ah3 - 0.05, ah3 + 0.5) + 0.5 * bump(t, oh - 0.05, oh + 0.6)} />
        {puff > 0 && [0, 1, 2, 3].map((i) => { const e = (t * 1.5 + i / 4) % 1; return <path key={i} d={`M${640 + 200 * e} ${TYY - 172 + (i - 1.5) * 16 + 40 * e}q${30} -12 ${70} 0`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={Math.sin(e * 3.14)} />; })}
        <Mill t={t} x={mx + 34 * tip} y={TYY - 14 - 22 * tip} s={0.92} a={66 * tip + 5 * boing(t, knockAt + 0.28, 18, 6)} shock={tip > 0} />
        {lid > 0 && <g transform={`translate(1040 ${mix(300, TYY - 84, lid)}) rotate(${5 * boing(t, oh + 0.3, 22, 6)})`} stroke={LINE} strokeWidth={6} strokeLinejoin="round"><path d="M-116 0C-112 -54 -60 -76 0 -76C60 -76 112 -54 116 0Q0 22 -116 0Z" fill="url(#zSteel)" /><circle cy={-86} r={14} fill="url(#zBrass)" /><path d="M-84 -20Q-74 -46 -40 -56" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" /></g>}
      </Set>
      <Air t={t} />
    </g>
  );
};

/* 18  This time, Anika is ready, with a very big handkerchief. How much does she want for it? Zero! */
const S18: React.FC<T> = ({t}) => {
  const {zero18} = W, ready = wd(18, 'ready') - 0.2, rise = wd(18, 'with') - 0.05, big = wd(18, 'handkerchief') - 0.1, ach = wd(18, 'How') - 0.36, D = zero18 - 0.16, B = ach - 0.12;
  const AN = {x: 960, y: 1046, gh: 900}, f1 = at('anikahanky', AN.x, AN.y, AN.gh, 46, 52), hx = kf(t, [[rise, 1200], [big + 0.3, f1[1] - 6]], eio);
  const v = fly(t, [[L(18) - 0.4, 960, 600, 1.1], [ready, 960, 640, 1.24], [rise, 960, 640, 1.22], [big + 0.3, 960, 560, 1.02], [B, 960, 560, 1.02]]);
  const lift = pr(t, ach + 0.25, D + 0.1, eio), ty = mix(985, 560, lift), w = knock(fly(t, [[B, 960, 620, 1.15], [ach + 0.25, 960, 620, 1.1], [D, 960, 470, 1.08]]), t, ach, 26, 0.6), puff = pr(t, ach, ach + 0.35, back);
  const c0 = D + 0.02, q = pr(t, c0, c0 + 0.34, eo), row = (a: number) => popIn(t, a, 0.3), r1 = zero18 + 0.42, r2 = zero18 + 0.54, home = pr(t, zero18 + 0.26, zero18 + 0.52, eio);
  const fatA = kf(t, [[L(18) - 0.3, 0.75], [ready, 0.7], [B, 1.0]]);
  return (
    <g>
      <Paint />
      {t < B ? (
        <Set id="corner" v={v}>
          {t > rise && <g><Hanky t={t} x0={-130} x1={2050} y0={hx} y1={Math.max(hx + 200, 1190)} puff={0.1} /></g>}
          <Shade x={AN.x} y={AN.y - 2} rx={170} ry={20} />
          {t < rise + 0.35 && <g transform={`translate(${AN.x} ${f1[1]})`} opacity={1 - pr(t, rise + 0.05, rise + 0.35)}><path d="M-206 -10Q0 60 206 -10L206 26Q0 100 -206 26Z" fill="#fff" stroke={LINE} strokeWidth={6} strokeLinejoin="round" /><path d="M-190 14Q0 82 190 14" fill="none" stroke="#ef6a4f" strokeWidth={8} /></g>}
          <Kid t={t} id="anikahanky" {...AN} mood={t > big ? 'laugh' : t > ready ? 'happy' : 'happy2'} was={t > big ? 'happy' : 'happy2'} since={t > big ? big : ready} hats={[{kind: 0, pull: 0.1}]} lx={-0.5} ly={0.2} dip={0.04 * bump(t, ready - 0.2, ready + 0.1)} />
          <Shade x={420} y={1040} rx={180} /><Total t={t} x={420} y={1036} s={0.84} mood="squeeze" num="" fat={fatA} twitch={0.9} a={sn(t, 0.09) * 1.4} mouth={0.3 + 0.2 * sn(t, 0.5)} arm={sn(t, 0.3) * 14} />
          {[[1330, 3, 0], [1500, 1, 0.3], [1660, 2, 0.6]].map(([x, k, s]) => <g key={x}><Shade x={x} y={1040} rx={92} /><Hat t={t} kind={k} x={x} y={1030 - 10 * Math.abs(sn(t, 0.6, s))} s={0.74} a={sn(t, 1.1, s) * 5} face={1} sq={0.2 * bump(t, big, big + 0.4)} /></g>)}
        </Set>
      ) : t < D ? (
        <Set id="cafe" v={w} behind={<g>
          {/* not one hat flies */}
          <Kid t={t} id="papaladle" x={470} y={1250} gh={900} mood={t > ach + 0.5 ? 'laugh' : 'worry'} was="worry" since={ach + 0.5} lx={0.4} ly={-0.7} hats={[{kind: 2, pull: 1 - 0.45 * pr(t, ach + 0.6, ach + 1)}]} />
          <Kid t={t} id="monusit" x={180} y={1200} gh={960} mood={t > ach + 0.5 ? 'laugh' : 'worry'} was="worry" since={ach + 0.5} lx={0.6} ly={-0.7} hats={[{kind: 3, pull: 1 - 0.45 * pr(t, ach + 0.6, ach + 1)}]} />
          <Kid t={t} id="grandpa" x={1420} y={1260} gh={920} mood={t > ach + 0.5 ? 'laugh' : 'worry'} was="worry" since={ach + 0.5} lx={-0.5} ly={-0.7} hats={[{kind: 1, pull: 1 - 0.45 * pr(t, ach + 0.6, ach + 1)}]}><Scarf /><RedNose /></Kid>
          <Kid t={t} id="customer" x={1700} y={1245} gh={920} mood={t > ach + 0.5 ? 'happy' : 'worry'} was="worry" since={ach + 0.5} lx={-0.5} ly={-0.6} hats={[{kind: 0, pull: 1 - 0.45 * pr(t, ach + 0.6, ach + 1)}]} />
        </g>}>
          {/* the handkerchief fills like a sail */}
          <g transform={`translate(960 ${ty - 290}) scale(.72)`}>
            {puff > 0 && [-1, 1].map((d) => <path key={d} d={`M${d * 370 * puff} ${-20}L${d * 90} 120`} stroke={LINE} strokeWidth={9} />)}
            <g transform={`scale(${mix(0.6, 1, puff)} ${mix(0.35, 1, puff)})`} strokeLinejoin="round"><path d={`M-390 -10Q-400 -330 0 -350Q400 -330 390 -10Q290 -70 195 -14Q98 -70 0 -14Q-98 -70 -195 -14Q-290 -70 -390 -10Z`} fill="url(#zCloth)" stroke={LINE} strokeWidth={8} /><path d="M-195 -14Q-200 -250 0 -348Q200 -250 195 -14M0 -14V-348" fill="none" stroke="#cfdcf2" strokeWidth={7} /><path d="M-366 -44Q-370 -300 0 -322Q370 -300 366 -44" fill="none" stroke="#ef6a4f" strokeWidth={13} /></g>
          </g>
          <Total t={t} x={960} y={ty + sn(t, 1.2) * 4} s={0.6} mood={t > ach + 0.45 ? 'glad' : 'squeeze'} was="squeeze" since={ach + 0.45} num="" fat={t < ach ? 1 : 0.2 * (1 - pr(t, ach, ach + 0.2))} mouth={t < ach ? 0.3 : 1.2 * bump(t, ach - 0.05, ach + 0.6)} sq={-0.12 * bump(t, ach, ach + 0.3)} a={sn(t, 1.6) * 5 * lift} shadow={lift < 0.05} />
          <Cloud t={t} a={ach} x={900} y={820} r={260} n={22} life={0.75} c="#ffffff" />
          <Rush t={t} a={ach} b={ach + 0.6} x={960} y={700} n={22} />
        </Set>
      ) : (
        <Set id="cafe" v={{cx: 960, cy: 500 + sn(t, 6) * 4, z: 1.06}} blur={1}>
          <Halo t={t} x={960} y={460} r={900} o={0.8} rays={0.16} />
          {/* the last card is the handkerchief itself */}
          <g transform={`translate(960 440) scale(${mix(0.42, 1, q)} ${mix(0.36, 1, q)}) translate(-960 -440)`}>
            <Hanky t={t} x0={150} x1={1770} y0={40} y1={730} puff={0.5} wave={0.8}>
              <g transform={`translate(${mix(960, 1640, home)} ${mix(372, 640, home)}) scale(${popIn(t, zero18 - 0.04, 0.24) * mix(4, 1, home)}) rotate(-6)`}><Stitched x={0} y={-8} s={104} c="#c9382b">0</Stitched></g>
              {t > r1 && <g transform={`translate(940 236) scale(${row(r1)})`}><Coin x={-560} y={0} r={74} a={sn(t, 2.2) * 6} face t={t} lx={0.8} /><Stitched x={90} y={0} s={168} c="#c9382b">Earns zero.</Stitched></g>}
              {t > r2 && <g transform={`translate(940 470) scale(${row(r2)})`}><Heart x={-560} y={0} s={2 * (1 + 0.05 * sn(t, 1))} w={3.4} /><Stitched x={90} y={0} s={168} c="#2467b0">Worth a lot.</Stitched></g>}
            </Hanky>
          </g>
          {q > 0.55 && [-1, 1].map((d) => <path key={d} d={`M${960 + d * 262} ${mix(600, 752, q)}L${960 + d * 70} 850`} stroke={LINE} strokeWidth={6} />)}
          <Total t={t} x={960 + sn(t, 2.6) * 10} y={1034 + (1 - q) * 200} s={0.47} mood={t > r2 + 1.6 && t < r2 + 2.5 ? 'warm' : 'glad'} num="" shadow={false} ring={t > zero18 - 0.02 ? Math.exp(-(t - zero18) * 2) + (t > r2 + 2.6 ? Math.exp(-(t - r2 - 2.6) * 3) * 0.7 : 0) : 0} a={sn(t, 2.6) * 4} arm={sn(t, 0.5) * 24} />
          {[[330, 0], [540, 3], [1380, 1], [1590, 2]].map(([x, k], i) => <Hat key={x} t={t} kind={k} x={x} y={1012 - 34 * Math.abs(sn(t, 0.96, i * 0.13)) + (1 - pr(t, D + 0.1 + i * 0.05, D + 0.5 + i * 0.05, back)) * 260} s={0.72} a={sn(t, 1.92, i * 0.13) * 7} face={1} />)}
        </Set>
      )}
      <Air t={t} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0}, {C: S1, from: ['#fff3c2', 960, 540]}, {C: S2, from: ['#ffb39c', 760, 640]}, {C: S3, from: ['#ffe08a', 960, 600]}, {C: S4, k: 'cut'}, {C: S5, from: ['#6d2620', 960, 760]}, {C: S6, from: ['#ffe27a', 1500, 200]}, {C: S7, from: ['#ff9a86', 960, 620]}, {C: S8, from: ['#fff6e4', 960, 560]},
  {C: S9, k: 'cut'}, {C: S10, k: 'cut'}, {C: S11, from: ['#8ed4ee', 1200, 700]}, {C: S12, from: ['#ffd9a0', 1090, 620]}, {C: S13, from: ['#fff6c2', 960, 420]}, {C: S14, from: ['#ffd9a0', 960, 600]}, {C: S15, from: ['#9fdcf5', 700, 640]}, {C: S16, from: ['#ff8f9a', 1400, 540]}, {C: S17, from: ['#ffe2b8', 1200, 600]}, {C: S18, from: ['#ffffff', 960, 700]},
];
