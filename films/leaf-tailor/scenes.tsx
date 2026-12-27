// "Who Sewed This Leaf?"  One scene per line of script.txt.
import React from 'react';
import {Glow, L, LE, Motes, Pic, Rays, Spark, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene} from '@kit';
import {Point, Ribbon, Txt} from './text';
import {
  Bat, Bird, Bough, CutFlower, DressTag, GH, Grub, INK, Inside, Iris, Kid, LEAFINK, Leaf, Leopard, Lunch, NST, Owl, PX, PY, Paint, Plant, Rail, SS, edge, SX, SY, Samosa, Set, Sewn, Shears, Squirrel, Stitch, Tara, Word,
  bump, fluff, lin, popIn, seam, spot,
} from './cast';

type T = {t: number};
/** a point of the sewn leaf's own drawing, in the garden */
const onLeaf = ([x, y]: P): P => [SX + x * SS, SY + y * SS];
/** a soft burst of light behind the thing to look at */
const Halo: React.FC<{t: number; x: number; y: number; r?: number; o?: number; rays?: number}> = ({t, x, y, r = 420, o = 1, rays = 0.2}) =>
  o <= 0 ? null : (
    <g opacity={o}>
      <Glow x={x} y={y} r={r} c="#fffbe0" o={0.9} />
      {rays > 0 && <Rays x={x} y={y} n={16} r={r * 3} c="#fff6cf" o={rays} a={t * 7} />}
    </g>
  );
const Air: React.FC<T & {n?: number}> = ({t, n = 26}) => <Motes t={t} n={n} c="#fff3bf" o={0.6} r={3.4} />;
/** two leaves, close to the camera and out of focus's way, that frame the garden */
const Front: React.FC<T> = ({t}) => (
  <g>
    <Leaf x={-30} y={1130} a={-152 + sn(t, 4.3) * 2} s={1.5} c="lfB" />
    <Leaf x={70} y={1150} a={-196 + sn(t, 3.9) * 2} s={1.25} c="lfA" />
    <Leaf x={1950} y={1130} a={152 + sn(t, 4.1) * 2} s={1.5} c="lfB" />
    <Leaf x={1850} y={1150} a={196 + sn(t, 4.6) * 2} s={1.25} c="lfA" />
  </g>
);

/* 0  Somebody has sewn a leaf. Real stitches, all up one side. Who did it? */
const S0: React.FC<T> = ({t}) => {
  const real = wd(0, 'Real') - 0.25, side = wd(0, 'side') + 0.1, who = wd(0, 'Who') - 0.35;
  const [bx, by] = onLeaf(seam(0.86)), [tx, ty] = onLeaf(seam(0.16));
  // up along the stitches like a road, then back until one odd leaf stands in a perfect garden
  const v = fly(t, [[0, SX + 6, SY - 6, 4.1], [real, SX + 10, SY, 4.7], [real + 0.75, bx, by - 6, 10.5], [side, tx, ty + 4, 10.5], [who + 0.2, SX + 10, SY - 10, 5], [who + 1.15, 930, 545, 1.05]], 0.5);
  const run = cl((t - real - 0.6) / (side - real - 0.6)), [gx, gy] = onLeaf(seam(mix(0.92, 0.1, run)));
  return (
    <g>
      <Paint />
      <Set id="garden" v={v}>
        <Rail />
        <Tara t={t} x={300} id="stand" mood="happy2" />
        <Halo t={t} x={SX} y={SY - 10} r={150} o={0.85 * (1 - pr(t, who, who + 0.8))} rays={0.14} />
        <Plant t={t} sway={0.5} />
        {t > real + 0.5 && t < side + 0.25 && <Glow x={gx} y={gy} r={13} c="#ffffff" o={0.85} />}
        {t < real + 0.4 && [0.14, 0.4, 0.66].map((q, i) => { const [x, y] = onLeaf(seam(q)); return <Spark key={i} x={x + 5} y={y - 5} r={13 * bump(t, 0.35 + i * 0.4, 1.05 + i * 0.4)} c="#ffffff" />; })}
        {t > who + 0.5 && <Halo t={t} x={SX} y={SY} r={120} o={0.5 * pr(t, who + 0.6, who + 1.1)} rays={0} />}
      </Set>
      <Air t={t} />
    </g>
  );
};

/* 1  Tara is eight. Her mother makes beautiful clothes, and this evening is their big garden show. Everything must look perfect. This leaf looks like a samosa. */
const S1: React.FC<T> = ({t}) => {
  const mum = wd(1, 'Her') - 0.3, eve = wd(1, 'this') - 0.2, per = wd(1, 'Everything') - 0.3, stop = wd(1, 'perfect') + 0.1, leaf = wd(1, 'This', 2) - 0.15, sam = wd(1, 'samosa') - 0.2;
  const v = knock(fly(t, [[L(1) - 0.4, 930, 545, 1.05], [L(1) + 0.35, 420, 520, 1.75], [mum, 430, 505, 1.9], [mum + 0.6, 1590, 640, 1.55], [eve, 1610, 600, 1.7]]), t, 0, 0);
  const p = pr(t, eve, eve + 0.5, ei), q = pr(t, per, per + 0.5, ei);
  const w = fly(t, [[eve, 960, 560, 1.03], [per, 960, 520, 1.3]]);
  const u = knock(fly(t, [[per, 500, 560, 1.4], [per + 0.4, 520, 560, 1.4], [stop, 690, 520, 1.62], [leaf, 700, 500, 1.66], [leaf + 0.7, 775, 415, 3], [LE(1) + 0.7, 780, 415, 3.1]]), t, stop, 9);
  const x = kf(t, [[per + 0.35, 300], [stop, 612]], eio), tilt = kf(t, [[per + 0.35, 0], [per + 0.7, -5], [stop - 0.25, -3], [stop + 0.08, 7], [stop + 0.4, 0]]);
  const fit = pr(t, sam, sam + 0.36, back);
  const see = t > leaf - 0.1;
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="garden" v={v}>
          <Rail />
          <Tara t={t} x={300} id="stand" mood="happy2" lx={t > mum - 0.2 ? 0.9 : 0} dip={0.02 * bump(t, wd(1, 'eight') - 0.1, wd(1, 'eight') + 0.3)} />
          <Plant t={t} />
          <Kid t={t} id="mother" x={1440} y={996} gh={GH} mood="happy2" lx={0.7} seed={0.2} lean={1.5 * sn(t, 3.4)} />
          {t > mum + 0.5 && <Sparks t={t} n={9} x={1600} y={420} w={330} h={420} c="#ffffff" r={17} />}
        </Set>
      )}
      <Iris id="i1" x={1330} y={560} p={p} c="#ffd98a">
        {q < 1 && (
          <Set id="runway" v={w}>
            <Glow x={960} y={560} r={420} c="#fff0b8" o={0.6 + 0.1 * sn(t, 2)} />
            {[[352, 830], [1575, 830], [165, 860], [1770, 860]].map(([a, b], i) => <Glow key={i} x={a} y={b} r={72} c="#ffd772" o={0.6 + 0.25 * sn(t, 1.3, i * 0.3)} />)}
            <Sparks t={t} n={14} x={250} y={180} w={1420} h={620} c="#ffffff" r={18} />
          </Set>
        )}
        <Iris id="i1b" x={960} y={640} p={q} c="#ffffff">
          <Set id="garden" v={u}>
            <Rail />
            <Plant t={t} />
            <Tara t={t} x={x} id={see ? 'look' : t > per + 0.3 && t < stop ? 'ask' : 'stand'} mood={see ? 'worry' : 'happy2'} was={see ? 'happy2' : undefined} since={leaf} lx={0.8} ly={see ? 0.2 : -0.2} lean={tilt} />
            {fit > 0 && (
              <g>
                <Samosa x={mix(SX + 34, SX, fit)} y={mix(SY - 150, SY - 14, fit)} s={mix(0.04, 0.4, fit)} a={mix(-60, 180, fit)} o={1 - 0.62 * pr(t, sam + 0.55, sam + 0.85)} />
                <path d="M0 -232L188 120Q196 160 158 166Q0 194 -158 166Q-196 160 -188 120Z" transform={`translate(${SX} ${SY - 14}) rotate(180) scale(0.43)`} fill="none" stroke="#fffdf7" strokeWidth={9} strokeDasharray="26 16" strokeLinejoin="round" opacity={pr(t, sam + 0.35, sam + 0.5)} />
              </g>
            )}
          </Set>
        </Iris>
      </Iris>
      <Air t={t} />
    </g>
  );
};

/* 2  So up go Tara's scissors. But wait. Those stitches are so small. So neat. Tara wants to offer somebody a job. */
const S2: React.FC<T> = ({t}) => {
  const up = wd(2, 'up') - 0.1, wait = wd(2, 'wait') - 0.05, those = wd(2, 'Those') - 0.15, neat = wd(2, 'neat') - 0.35, job = wd(2, 'Tara') - 0.35, card = wd(2, 'job') - 0.75;
  const v = fly(t, [[L(2) - 0.4, 740, 450, 1.9], [up + 0.3, 700, 430, 2], [wait - 0.75, 760, 400, 3.2], [wait + 0.35, 800, 400, 3.7]]);
  const cutin = pr(t, those - 0.1, those + 0.35, ei);
  // close up: the leaf fills the screen; the blades freeze, then back away
  const o = kf(t, [[those, 15], [neat, 17], [neat + 0.35, 20], [job - 0.1, 20]]), away = pr(t, neat - 0.1, neat + 0.5, eio);
  const w = fly(t, [[those, 990, 540, 1.05], [neat, 1010, 545, 1.35], [job, 1010, 560, 1.42]]);
  const q = pr(t, job, job + 0.5, ei), u = fly(t, [[job, 660, 470, 1.6], [LE(2) + 0.7, 700, 460, 1.75]]);
  const shut = t > wait ? 0 : 0;
  return (
    <g>
      <Paint />
      {cutin < 1 && (
        <Set id="garden" v={v}>
          <Rail />
          <Plant t={t} sway={0.5} />
          <Tara t={t} x={548} id={t > up ? 'snip' : 'look'} mood={t > wait ? 'shock' : t > up ? 'sly' : 'worry'} was={t > wait ? 'sly' : 'worry'} since={t > wait ? wait : up} lx={0.9} lean={kf(t, [[up, -4], [up + 0.25, 3], [wait - 0.3, 5], [wait + 0.05, 5], [wait + 0.3, 1]]) + shut} />
          <Spark x={776} y={330} r={16 * bump(t, up + 0.3, up + 0.9)} c="#ffffff" />
        </Set>
      )}
      <Iris id="i2" x={spot(v, SX, SY)[0]} y={spot(v, SX, SY)[1]} p={cutin} c="#d5ee86">
        {q < 1 && (
          <Set id="garden" v={w} blur={1}>
            <Halo t={t} x={960} y={520} r={620} o={0.8} rays={0.1} />
            <Sewn t={t} x={930} y={590} s={1.55} a={sn(t, 3.4) * 0.8} />
            {[...Array(NST)].map((_, i) => {
              const [x, y] = seam(0.1 + (i / (NST - 1)) * 0.8), a = neat + 0.1 + i * 0.085;
              return <Spark key={i} x={930 + x * 1.55 + 26} y={590 + y * 1.55 - 18} r={46 * bump(t, a, a + 0.42)} c="#ffffff" />;
            })}
            {/* how small: the points of the scissors are far bigger than a stitch */}
            <Shears x={mix(470, 60, away)} y={mix(610, 720, away)} s={1.1} a={-6} o={o} gleam={bump(t, those + 0.3, those + 1.1)} />
            <g opacity={pr(t, wd(2, 'small') - 0.45, wd(2, 'small') - 0.2) * (1 - pr(t, neat - 0.1, neat + 0.15))}>
              <circle cx={930 + 82 * 1.55} cy={590 - 30 * 1.55} r={92} fill="none" stroke="#fffdf7" strokeWidth={12} />
              <circle cx={930 + 82 * 1.55} cy={590 - 30 * 1.55} r={92} fill="none" stroke="#d8563f" strokeWidth={5} />
            </g>
          </Set>
        )}
        <Iris id="i2b" x={820} y={520} p={q} c="#ffd98a">
          <Set id="garden" v={u}>
            <Rail />
            <Plant t={t} />
            <Tara t={t} x={490} id="ask" mood="happy" was="happy2" since={job + 0.3} lx={0.7} lean={2 * bump(t, card, card + 0.5)} />
            {/* the card stands on her open palm */}
            {t > card && (
              <g transform={`translate(674 446) scale(${0.5 * popIn(t, card)}) rotate(${-4 + sn(t, 2) * 2})`}>
                <rect x={-150} y={-196} width={300} height={190} rx={14} fill="#fffdf7" stroke={INK} strokeWidth={6} />
                <rect x={-136} y={-182} width={272} height={162} rx={8} fill="none" stroke="#e0ad48" strokeWidth={4} strokeDasharray="13 8" />
                <Txt x={0} y={-114} s={54} c="#d8563f">TAILOR</Txt>
                <Txt x={0} y={-50} s={54} c="#17324d">WANTED</Txt>
              </g>
            )}
          </Set>
        </Iris>
      </Iris>
      <Air t={t} />
    </g>
  );
};

/* 3  First, she asks the caterpillar. No answer. Its mouth is full. To a caterpillar, a leaf is not cloth. It is lunch. */
const S3: React.FC<T> = ({t}) => {
  const ask = wd(3, 'asks') - 0.2, no = wd(3, 'No') - 0.05, mouth = wd(3, 'Its') - 0.1, to = wd(3, 'To') - 0.2, chalk = wd(3, 'leaf') - 0.25, not = wd(3, 'not') - 0.1, lunch = wd(3, 'lunch') - 0.12;
  const LX = 1240, LY = 640, K = 1.12;
  const v = fly(t, [[L(3) - 0.4, 900, 520, 1.12], [ask, 960, 540, 1.18], [no, 960, 540, 1.25], [mouth + 0.45, 1330, 560, 2.15], [to, 1330, 560, 2.2], [to + 0.6, 1000, 575, 1.36], [lunch, 1000, 575, 1.38], [LE(3) + 0.7, 1010, 570, 1.42]]);
  const b = kf(t, [[L(3), 2], [mouth, 5], [to, 8], [not, 10], [LE(3) + 0.4, 21]], lin);
  const front = kf(t, [[L(3), 365], [mouth, 318], [to, 262], [not, 226], [LE(3) + 0.4, 96]], lin), gx = front - 170, [ey, ea] = edge(gx);
  return (
    <g>
      <Paint />
      <Set id="bed" v={v}>
        <Halo t={t} x={1260} y={560} r={460} o={0.55} rays={0} />
        <Kid t={t} id={t > no + 0.1 && t < to ? 'stand' : 'ask'} x={t > no + 0.1 && t < to ? 520 : 470} y={1560} gh={1420} mood={t > no ? 'worry' : 'happy2'} was="happy2" since={no} lx={0.9} ly={0.1} lean={kf(t, [[ask - 0.2, 0], [ask + 0.2, 4], [no, 4], [no + 0.3, 0]])} />
        <g transform={`rotate(${sn(t, 3.6) * 0.8} 760 660)`}>
          <Lunch x={LX} y={LY} s={K} b={b} chalk={pr(t, chalk, chalk + 0.4)} />
          <Grub t={t} x={LX + gx * K} y={LY + (ey + 6) * K} s={1.06} a={ea} full bib={popIn(t, lunch)} chew={1} />
          {/* crumbs of leaf */}
          {[...Array(7)].map((_, i) => {
            const q = (t * 1.3 + i / 7) % 1;
            return <path key={i} d="M-7 0Q0 -8 8 0Q0 7 -7 0Z" fill="#8fbd4e" stroke={LEAFINK} strokeWidth={2} transform={`translate(${LX + (front + 12) * K + (rnd(i) - 0.3) * 70 * q} ${LY - 50 + q * q * 260}) rotate(${q * 400 * (rnd(i) - 0.5)})`} opacity={1 - q * q} />;
          })}
        </g>
      </Set>
      <Air t={t} />
    </g>
  );
};

/* 4  The sunbird is busy too. It is drinking nectar, the sweet juice inside a flower. So plants give food. But who sews? */
const S4: React.FC<T> = ({t}) => {
  const busy = wd(4, 'busy') - 0.1, drink = wd(4, 'drinking') - 0.25, inn = wd(4, 'nectar') - 0.3, so = wd(4, 'So') - 0.3, food = wd(4, 'food') - 0.15, who = wd(4, 'But') - 0.1;
  // the painted flowers it visits; the tip of its beak is 202 left of and 130 above its feet
  const s = 0.74, spots: P[] = [[302, 186], [372, 446]], k = pr(t, busy + 0.15, busy + 0.85), hopY = -45 * bump(t, busy + 0.15, busy + 0.85);
  const px = mix(spots[0][0], spots[1][0], k) + 202 * s, py = mix(spots[0][1], spots[1][1], k) + 128 * s + hopY + sn(t, 0.7) * 3;
  const v = fly(t, [[L(4) - 0.4, 560, 330, 1.55], [busy, 520, 330, 1.75], [busy + 0.9, 560, 440, 1.8], [inn, 500, 440, 2.05]]);
  const p = pr(t, inn, inn + 0.45, ei), q = pr(t, so, so + 0.5, ei);
  const sip = pr(t, inn + 0.7, so + 0.2, lin);
  const u = fly(t, [[so, 800, 540, 1.12], [LE(4) + 0.7, 860, 530, 1.2]]), w = fly(t, [[inn, 960, 540, 1.05], [so + 0.3, 1040, 560, 1.22]]);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="bed" v={v}>
          <Halo t={t} x={px + 20} y={py - 70} r={230} o={0.6} rays={0} />
          <Bird t={t} kind="sun" x={px} y={py} s={s} flip fly={1} nod={sn(t, 0.5) * 3 * pr(t, drink, drink + 0.2)} />
          {[...Array(6)].map((_, i) => { const e = (t * 0.6 + i / 6) % 1; return <circle key={i} cx={spots[0][0] + (rnd(i) - 0.5) * 60} cy={spots[0][1] + e * 130} r={4} fill="#ffc93c" opacity={1 - e} />; })}
        </Set>
      )}
      <Iris id="i4" x={spot(v, 372, 446)[0]} y={spot(v, 372, 446)[1]} p={p} c="#ffb3a4">
        {q < 1 && (
          <Set id="bed" v={w} blur={1}>
            <Halo t={t} x={1150} y={560} r={620} o={0.7} rays={0.08} />
            <CutFlower t={t} x={960} y={500} s={1.4} sip={sip} />
            {/* the beak slides down the flower to the juice */}
            <Bird t={t} kind="sun" x={mix(640, 742, pr(t, inn + 0.25, inn + 0.7)) + sn(t, 0.42) * 7} y={mix(985, 1035, pr(t, inn + 0.25, inn + 0.7))} s={3.1} a={2} nod={4} />
            {[...Array(4)].map((_, i) => { const e = (t * 1.1 + i / 4) % 1; return <circle key={i} cx={mix(1330, 1150, e)} cy={mix(705, 640, e) + Math.sin(e * 3) * -14} r={8 * (1 - e * 0.5)} fill="#ffc93c" stroke="#d98a13" strokeWidth={2.5} opacity={Math.sin(e * 3.14)} />; })}
          </Set>
        )}
        {q <= 0 && <Point t={t} a={wd(4, 'sweet') - 0.35} x={spot(w, 1440, 745)[0]} y={spot(w, 1440, 745)[1]} dx={60} dy={-300} s={58}>nectar</Point>}
        <Iris id="i4b" x={960} y={560} p={q} c="#ffffff">
          <Set id="bed" v={u}>
            <Bird t={t} kind="sun" x={372 + 202 * s} y={446 + 128 * s + sn(t, 0.7) * 3} s={s} flip fly={1} />
            <Lunch x={690} y={930} s={0.6} b={13} />
            <Grub t={t} x={690} y={930 + (edge(0)[0] + 6) * 0.6} s={0.6} a={edge(0)[1]} full bib={1} />
            <Kid t={t} id="ask" flip x={1500} y={1500} gh={1300} mood={t > who ? 'worry' : 'happy2'} was="happy2" since={who} lx={-0.8} lean={kf(t, [[who, 0], [who + 0.3, 3], [who + 0.8, 0]])} />
          </Set>
          <DressTag t={t} kind="food" x={1010} y={mix(-260, 210, t < food - 0.25 ? 0 : pr(t, food - 0.25, food + 0.2, back))} s={1.45} line={520} />
        </Iris>
      </Iris>
      <Air t={t} />
    </g>
  );
};

/* the top of the painted branch */
const top = (x: number) => kf(x, [[180, 600], [300, 662], [500, 698], [700, 690], [900, 660], [1000, 658], [1130, 676], [1220, 640]], lin);
const HOLE = 'M1516 330C1580 360 1642 440 1650 540C1654 640 1600 730 1512 758C1440 730 1398 650 1398 560C1400 450 1450 370 1516 330Z';
/** the owlet at home: x of the babies are 1465 and 1580 */
const OwlHome: React.FC<T & {babies: number; ly?: number; lx?: number}> = ({t, babies, ly = 0, lx = 0}) => (
  <g>
    <clipPath id="hole"><path d={HOLE} /></clipPath>
    <g clipPath="url(#hole)">
      <rect x={1390} y={320} width={270} height={450} fill="#c98a4b" opacity={0.2} />
      <Glow x={1524} y={560} r={210} c="#ffd99a" o={0.75} />
      <Owl t={t} x={1524} y={722} s={1.1} lx={lx} ly={ly} seed={1.1} />
      {[[1464, 744, 0.6, 2], [1582, 744, 0.6, 5], [1524, 762, 0.56, 8]].map(([x, y, s, d], i) => {
        const k = popIn(t, babies + i * 0.14, 0.4);
        return <Owl key={i} t={t} baby x={x} y={mix(y + 130, y, k)} s={s} seed={d} lx={-0.3 * lx} ly={-0.4} />;
      })}
    </g>
  </g>
);
/** the squirrel's nest: a ball of twigs and leaves where the branch meets the trunk */
const Drey: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinecap="round" strokeLinejoin="round">
    <path d={fluff(78, 15, 0, 4, 0.16, 1.18, 0.8)} transform="translate(0 -52)" fill="#a87443" stroke={INK} strokeWidth={5} />
    {[...Array(34)].map((_, i) => {
      const g = rnd(i) * 6.28, q = 20 + rnd(i * 3) * 58, cx = Math.cos(g) * q * 1.12, cy = -52 + Math.sin(g) * q * 0.76, r = rnd(i * 5) * 3.1;
      return <path key={i} d={`M${cx - Math.cos(r) * 30} ${cy - Math.sin(r) * 16}Q${cx} ${cy - 8} ${cx + Math.cos(r) * 30} ${cy + Math.sin(r) * 16}`} stroke={['#d9a566', '#7a4f2c', '#c08a50', '#5f3d22'][i % 4]} strokeWidth={6} fill="none" />;
    })}
    {[[-60, -80, 60], [48, -96, 200], [70, -30, 250], [-30, -20, 100]].map(([a, b, c], i) => <Leaf key={i} x={a} y={b} a={c} s={0.2} c="lfB" />)}
    <ellipse cx={-22} cy={-52} rx={27} ry={23} fill="#4d2f1c" stroke={INK} strokeWidth={5} />
  </g>
);
/** her ladder under the branch */
const TreeTara: React.FC<Omit<React.ComponentProps<typeof Kid>, 'y' | 'gh'>> = ({x, ...k}) => (
  <g>
    {[-1, 1].map((d) => <g key={d}><path d={`M${x + d * 128} 1150V790`} stroke={INK} strokeWidth={17} /><path d={`M${x + d * 128} 1150V790`} stroke="#e6b54a" strokeWidth={10} /><circle cx={x + d * 128} cy={784} r={14} fill="url(#brass)" stroke={INK} strokeWidth={4} /></g>)}
    <path d={`M${x - 128} 812H${x + 128}`} stroke={INK} strokeWidth={16} /><path d={`M${x - 128} 811H${x + 128}`} stroke="#e6b54a" strokeWidth={9} />
    <Kid {...k} x={x} y={1052} gh={760} />
    <rect x={x - 156} y={1046} width={312} height={30} rx={9} fill="url(#wood)" stroke={INK} strokeWidth={4} />
    <path d={`M${x - 128} 1076L${x - 140} 1180M${x + 128} 1076L${x + 140} 1180`} stroke={INK} strokeWidth={30} /><path d={`M${x - 128} 1076L${x - 140} 1180M${x + 128} 1076L${x + 140} 1180`} stroke="#c08446" strokeWidth={22} />
  </g>
);

/* 5  Aha! The squirrel has a needle! No. It is a twig, for her nest. And the owl brings up her babies in a tree hollow. So plants give shelter too. That means a safe home. */
const S5: React.FC<T> = ({t}) => {
  const sq = wd(5, 'squirrel') - 0.2, nd = wd(5, 'needle') - 0.1, no = wd(5, 'No') - 0.05, nest = wd(5, 'nest') - 0.5, owl = wd(5, 'And') - 0.15, kids = wd(5, 'babies') - 0.15, sh = wd(5, 'So') - 0.2, tag = wd(5, 'shelter') - 0.15, safe = wd(5, 'That') - 0.1;
  const x = kf(t, [[L(5) - 0.4, 420], [sq, 540], [nd, 860], [no, 900], [nest, 900], [nest + 0.45, 975]], lin), run = t < no - 0.1 ? 1 : t > nest && t < nest + 0.45 ? 0.8 : 0;
  const tx = kf(t, [[L(5) - 0.4, 180], [sq, 250], [no, 560], [no + 0.15, 580]], lin);
  const v = knock(fly(t, [[L(5) - 0.4, 560, 560, 1.3], [sq, 620, 560, 1.4], [nd - 0.1, 830, 560, 1.7], [no, 960, 590, 2.1], [nest, 985, 590, 2.1], [nest + 0.6, 1040, 590, 1.9], [owl, 1080, 580, 1.9], [owl + 0.7, 1585, 560, 2.05], [sh, 1585, 560, 2.15], [sh + 0.8, 1080, 540, 1.08], [safe, 1080, 540, 1.1], [LE(5) + 0.6, 1130, 545, 1.18]]), t, no, 8);
  const placed = t > nest + 0.5;
  return (
    <g>
      <Paint />
      <Set id="tree" v={v} blur={cl((v.z - 1.7) / 1.2) * 0.5}>
        <OwlHome t={t} babies={kids} ly={t > kids ? 0.6 : 0} lx={t > kids && t < sh ? sn(t, 2) : 0} />
        <Drey x={1170} y={672} s={1} />
        {placed && <path d="M1106 646l74 -34M1160 620l26 8" stroke="#a87443" strokeWidth={9} strokeLinecap="round" />}
        <TreeTara t={t} x={tx} id={t < no ? 'ask' : 'look'} mood={t < no ? 'happy' : t < owl ? 'worry' : 'happy2'} was={t < no ? 'happy' : 'happy'} since={no} lx={0.9} ly={-0.3} lean={kf(t, [[L(5) - 0.3, 6], [nd, 6], [no, 2], [no + 0.3, 0]])} />
        <Squirrel t={t} x={x} y={top(x) + 12} s={0.72} a={(top(x + 40) - top(x - 40)) * 0.55} run={run} needle={1 - pr(t, no, no + 0.18)} twig={placed ? 0 : 1} />
        {t < no && <Spark x={x + 185} y={top(x) - 66} r={52 * (0.6 + 0.4 * Math.abs(sn(t, 0.5)))} c="#ffffff" />}
        {t > sh + 0.4 && <Glow x={1524} y={560} r={300} c="#fff0b8" o={0.4 * pr(t, safe, safe + 0.5)} />}
        {t > sh + 0.4 && <Glow x={1170} y={620} r={190} c="#fff0b8" o={0.4 * pr(t, safe, safe + 0.5)} />}
      </Set>
      <DressTag t={t} kind="shelter" x={640} y={mix(-300, 70, t < tag - 0.25 ? 0 : pr(t, tag - 0.25, tag + 0.2, back))} s={1.4} line={520} />
      {t > safe && <Word x={640} y={378} s={70} c="#2c7a58" k={popIn(t, safe + 0.1)}>a safe home</Word>}
      <Air t={t} />
    </g>
  );
};

/* 6  The bat is upside down, having a rest. Leopards rest on branches too. Nobody asks the leopard. */
const Cloud: React.FC<T & {k: number; children: any}> = ({t, k, children}) => {
  const d = fluff(400, 15, t, 5, 0.17, 1.36, 0.84);
  return (
    <g>
      {[[560, 700, 20], [612, 640, 32], [690, 590, 46]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r * cl(k * 3 - i * 0.5)} fill="#ffffff" stroke={INK} strokeWidth={5} />)}
      <g transform={`translate(1270 490) scale(${k})`}>
        <path d={d} fill="#ffffff" stroke={INK} strokeWidth={9} />
        <clipPath id="cloud"><path d={d} transform="scale(.965)" /></clipPath>
        <g clipPath="url(#cloud)">{children}</g>
      </g>
    </g>
  );
};
const S6: React.FC<T> = ({t}) => {
  const turn = wd(6, 'upside') - 0.25, back_ = wd(6, 'rest') + 0.2, leo = wd(6, 'Leopards') - 0.25, rest = wd(6, 'rest', 2) - 0.1, nob = wd(6, 'Nobody') - 0.1, eye = wd(6, 'asks') - 0.05, flee = wd(6, 'leopard') - 0.15;
  const r = 7 * bump(t, turn, back_); // the picture tips a little, but she always hangs upside down, as the words say
  const v = fly(t, [[L(6) - 0.4, 900, 420, 1.5], [turn, 930, 235, 2.35], [back_, 930, 225, 2.5], [leo + 0.2, 930, 260, 2.1]], 0.4);
  const p = pr(t, leo, leo + 0.5, ei), w = fly(t, [[leo, 960, 540, 1.05], [flee, 940, 540, 1.12], [LE(6) + 0.6, 900, 540, 1.16]]);
  const slide = kf(t, [[leo + 0.3, 330], [rest + 0.35, 60], [nob, -160], [flee, -190], [flee + 0.42, 420]], eio), cz = kf(t, [[leo, 0.9], [nob, 0.95], [eye, 1.3], [flee, 1.3], [flee + 0.4, 0.9]]);
  const boo = t > eye + 0.12;
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="tree" v={v} r={r} blur={0.35}>
          {/* more crown above the picture, for when the world turns over */}
          <g transform="translate(0 -106) scale(1 -1)"><Pic id="tree_blur" x={-96} y={-54} w={2112} /></g>
          <Glow x={930} y={240} r={210} c="#ffffff" o={0.55} />
          <Bat t={t} x={930} y={64} s={0.86} shut={t > wd(6, 'having') ? 1 : 0} wave={bump(t, turn + 0.7, turn + 1.2)} lx={sn(t, 2)} />
          {t > wd(6, 'having') && [0, 1, 2].map((i) => { const e = (t * 0.55 + i / 3) % 1; return <g key={i} transform={`translate(${1010 + e * 60} ${300 + e * (r > 90 && r < 270 ? 60 : -60)}) rotate(${-r}) scale(${0.5 + e * 0.6})`} opacity={Math.sin(e * 3.14)}><Txt x={0} y={14} s={42} c="#2f63a8">z</Txt></g>; })}
        </Set>
      )}
      <Iris id="i6" x={960} y={560} p={p} c="#ffffff">
        <Set id="garden" v={w} blur={0.8}>
          <Kid t={t} id={boo ? 'shock' : 'ask'} flip={boo} x={340} y={1480} gh={1240} mood={boo ? 'shock' : 'happy2'} was="happy2" since={eye + 0.12} lx={0.9} ly={-0.4} lean={kf(t, [[eye, 2], [eye + 0.25, -7], [flee, -5], [flee + 0.4, -3]]) + (boo ? Math.sin(t * 40) * 0.5 * (1 - pr(t, eye + 0.2, eye + 1)) : 0)} />
        </Set>
        <Cloud t={t} k={popIn(t, leo + 0.2, 0.45)}>
          <g transform={`translate(${slide * cz} 40) scale(${cz})`}>
            <g transform="translate(-960 -640)"><Set id="tree" v={{cx: 700, cy: 420, z: 1.3}} blur={1} /></g>
            <rect x={-1400} y={-700} width={2800} height={1400} fill="#fffbe6" opacity={0.35} />
            <Bough x={-1500} y={40} w={3000} s={1} />
            <Leopard t={t} x={0} y={46} s={0.82} eye={pr(t, eye, eye + 0.14, back)} />
          </g>
        </Cloud>
        <DressTag t={t} kind="rest" x={330} y={mix(-260, 110, t < rest - 0.25 ? 0 : pr(t, rest - 0.25, rest + 0.2, back))} s={1.25} line={420} />
      </Iris>
      <Air t={t} />
    </g>
  );
};

/* the evening's audience: already seated */
const Guests: React.FC<T & {mood: 'happy2' | 'happy' | 'calm' | 'laugh'; clap?: number; y?: number; k?: number; xs?: number[]; lx?: number[]}> = ({t, mood, clap = 0, y = 1330, k = 1, xs = [420, 1010, 1540], lx = [0.7, 0.1, -0.6]}) => (
  <g>
    {(['guestman', 'guestlady', 'guestaunt'] as const).map((id, i) => {
      const c = clap ? Math.max(0, Math.sin(t * 9 + i * 1.9)) * clap : 0;
      return <Kid key={id} t={t} id={id} x={xs[i]} y={y + [0, 14, 0][i]} gh={1240 * k} mood={mood} lx={lx[i]} ly={-0.1} seed={[0.2, 0.6, 0.9][i]} lean={sn(t, 3.1, i * 0.3) * 0.8} dip={c * 0.012} />;
    })}
  </g>
);
const NIP = 548; // where her ladder stands when the blades are round the leaf

/* 7  Food. Shelter. Rest. Everybody needs the plants. But nobody has a needle. And now the guests are coming. Sorry, little samosa. */
const S7: React.FC<T> = ({t}) => {
  const all = wd(7, 'Everybody') - 0.15, but = wd(7, 'But') - 0.2, now = wd(7, 'And') - 0.2, sorry = wd(7, 'Sorry') - 0.35;
  const words = [wd(7, 'Food'), wd(7, 'Shelter'), wd(7, 'Rest')].map((x) => x - 0.1);
  const v = fly(t, [[L(7) - 0.4, 1130, 560, 1.4], [all, 1120, 570, 1.45], [all + 0.6, 1010, 560, 1.12], [but, 1000, 560, 1.12], [but + 0.5, 620, 460, 1.9], [now, 640, 455, 1.95]]);
  const p = pr(t, now, now + 0.5, ei), q = pr(t, sorry, sorry + 0.45, ei);
  const w = fly(t, [[now, 960, 560, 1.03], [sorry + 0.4, 960, 580, 1.14]]), u = fly(t, [[sorry, 700, 420, 2.1], [LE(7) + 0.1, 742, 402, 2.75], [LE(7) + 1, 745, 402, 2.8]]);
  const zoo = (i: number) => popIn(t, all + 0.1 + i * 0.13);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="garden" v={v}>
          <Rail />
          <Plant t={t} />
          {(['food', 'shelter', 'rest'] as const).map((k, i) => <DressTag key={k} t={t} kind={k} x={[1128, 1262, 1150][i]} y={[388, 552, 738][i]} s={0.58} line={60} k={popIn(t, words[i]) * (1 - pr(t, but, but + 0.35))} />)}
          {/* everybody the plant looks after */}
          {t > all && (
            <g>
              <Bird t={t} kind="sun" x={mix(1500, 1290, zoo(0))} y={mix(60, 330, zoo(0)) + sn(t, 0.8) * 5} s={0.5} flip fly={1} />
              <g transform={`translate(1010 300) scale(${zoo(1)})`}><Grub t={t} x={0} y={0} s={0.34} full /></g>
              <Squirrel t={t} x={mix(1500, 1310, zoo(2))} y={1000} s={0.62} flip run={zoo(2) < 0.98 ? 1 : 0} />
            </g>
          )}
          <Tara t={t} x={NIP} id="ask" mood={t > but ? 'worry' : 'happy2'} was="happy2" since={but} lx={t > but ? 0.2 : 0.9} ly={t > but ? -0.2 : 0.2} lean={kf(t, [[but, 0], [but + 0.25, -3], [but + 0.7, 0]])} />
        </Set>
      )}
      <Iris id="i7" x={960} y={560} p={p} c="#ffd98a">
        {q < 1 && (
          <Set id="runway" v={w} blur={0.45}>
            <Guests t={t} mood="happy2" />
            <Sparks t={t} n={8} x={300} y={120} w={1300} h={260} c="#ffffff" r={18} />
          </Set>
        )}
        <Iris id="i7b" x={960} y={540} p={q} c="#ffffff">
          <Set id="garden" v={u}>
            <Rail />
            <Plant t={t} sway={0.4} />
            <Tara t={t} x={NIP} id="snip" mood="worry" lx={0.8} ly={0.1} lean={kf(t, [[sorry, -3], [LE(7), 4]])} />
          </Set>
        </Iris>
      </Iris>
      <Air t={t} />
    </g>
  );
};

/* 8  Then the leaf says, "Cheep." */
const shake = (t: number, a: number) => (t < a || t > a + 0.7 ? 0 : Math.sin((t - a) * 34) * 9 * (1 - (t - a) / 0.7));
const S8: React.FC<T> = ({t}) => {
  const ch = wd(8, 'Cheep') - 0.05, gasp = ch + 0.42;
  const v = fly(t, [[L(8) - 0.5, 744, 402, 2.76], [wd(8, 'leaf'), 750, 402, 2.9], [ch - 0.1, 770, 405, 3.05], [ch + 0.6, 752, 404, 2.75], [LE(8) + 1.2, 752, 404, 2.7]], 0.25);
  const boo = t > gasp;
  return (
    <g>
      <Paint />
      <Set id="garden" v={v}>
        <Rail />
        <Halo t={t} x={SX} y={SY} r={150} o={0.7 * pr(t, ch, ch + 0.2)} rays={0} />
        <Plant t={t} sway={t < ch ? 0 : 0.25} sewn={{a: shake(t, ch)}} />
        <Tara t={t} x={boo ? NIP + 10 : NIP} id={boo ? 'shock' : 'snip'} flip={boo} mood={boo ? 'shock' : 'worry'} was="worry" since={gasp} lx={0.9} ly={0.1} lean={boo ? kf(t, [[gasp, 3], [gasp + 0.18, -5], [gasp + 0.5, -1]]) : 4} />
        {/* one small word */}
        {t > ch && (
          <g transform={`translate(948 392) scale(${0.36 * popIn(t, ch, 0.25)}) rotate(${sn(t, 1.4) * 2})`}>
            <path d="M-176 34Q-150 24 -120 4C-134 -96 -60 -124 40 -124C150 -124 220 -92 220 -20C220 56 150 80 40 80C-30 80 -74 72 -100 48Q-136 50 -176 34Z" fill="#fffdf7" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
            <Txt x={48} y={8} s={82} c="#d8563f">Cheep!</Txt>
          </g>
        )}
      </Set>
    </g>
  );
};

/* 9  Tara peeps inside. Three tiny beaks, wide open. This is not a messy leaf. It is somebody's home. */
const Heart: React.FC<{x: number; y: number; s: number; o?: number}> = ({x, y, s, o = 1}) => <path transform={`translate(${x} ${y}) scale(${s})`} opacity={o} d="M0 10C-28 -10 -18 -34 0 -20C18 -34 28 -10 0 10Z" fill="#ee6a5d" stroke="#fffdf7" strokeWidth={4} />;
const S9: React.FC<T> = ({t}) => {
  const inn = wd(9, 'inside') + 0.1, three = wd(9, 'Three') - 0.2, wide = wd(9, 'wide') - 0.1, out = wd(9, 'It') - 0.45, home = wd(9, "somebody's") - 0.1;
  const v = fly(t, [[L(9) - 0.4, 770, 402, 2.7], [inn - 0.2, 800, 400, 3], [inn + 0.5, SX, SY - 40, 7]], 0.4), p = pr(t, inn, inn + 0.6, eio);
  const z = kf(t, [[inn, 1.35], [inn + 0.8, 1.06], [three, 1.03], [wide, 1.08], [out, 1.15]]), up = pr(t, three, three + 0.75, back), g = kf(t, [[three, 0.25], [three + 0.4, 0.5], [wide - 0.05, 0.62], [wide + 0.22, 1]]);
  const q = pr(t, out, out + 0.55, eio), u = fly(t, [[out, SX, SY - 40, 4.4], [out + 0.9, 750, 405, 2.75], [LE(9) + 0.7, 750, 405, 2.6]], 0.4);
  const open = pr(t, wd(9, 'peeps') - 0.25, wd(9, 'peeps') + 0.45, back);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="garden" v={v}>
          <Rail />
          <Halo t={t} x={SX} y={SY} r={150} o={0.7} rays={0} />
          <Plant t={t} sway={0.3} sewn={{open: open * 0.5, a: shake(t, wd(9, 'peeps') - 0.2) * 0.4}} />
          <Tara t={t} x={NIP + 20} id="peep" flip mood="shock" lx={0.9} ly={0.1} lean={3} />
        </Set>
      )}
      {q < 1 && (
        <Iris id="i9" x={spot(v, SX, SY - 48)[0]} y={spot(v, SX, SY - 48)[1]} p={p} c="#e8ffb0">
          <g transform={`translate(960 620) scale(${z}) translate(-960 -620)`}><Inside t={t} up={up} gape={g} /></g>
          <Motes t={t} n={34} c="#fffbd0" o={0.7} r={5} />
        </Iris>
      )}
      <Iris id="i9b" x={spot(u, SX, SY - 40)[0]} y={spot(u, SX, SY - 40)[1]} p={q} c="#e8ffb0">
        <Set id="garden" v={u}>
          <Rail />
          <Halo t={t} x={SX} y={SY - 20} r={190} o={0.9} rays={0.16} />
          <Plant t={t} sway={0.3} sewn={{open: 1, chicks: 1, gape: 0.95}} />
          <Tara t={t} x={NIP + 20} id="peep" flip mood="happy" was="shock" since={out + 0.2} lx={0.9} ly={0.1} lean={2} />
          {t > home && [0, 1, 2, 3].map((i) => { const e = cl((t - home - i * 0.16) / 1.7); return e <= 0 || e >= 1 ? null : <Heart key={i} x={SX + 44 + i * 26 + sn(t, 1.2, i * 0.3) * 6} y={320 - e * 90 - (i % 2) * 14} s={0.55 * Math.min(1, e * 6)} o={1 - e * e} />; })}
        </Set>
      </Iris>
    </g>
  );
};

/* 10  And here comes the tailor, with dinner. She is a tailorbird. Her beak is the needle. Her thread is plant fluff and spider silk. */
const PERCH: P = [798, 309];
const S10: React.FC<T> = ({t}) => {
  const come = wd(10, 'here') - 0.35, land = wd(10, 'with') + 0.1, din = wd(10, 'dinner') - 0.1, she = wd(10, 'She') - 0.25, name = wd(10, 'tailorbird') - 0.15, sew = wd(10, 'Her') - 0.35, ndl = wd(10, 'needle') - 0.15, thr = wd(10, 'Her', 2) - 0.2, fl = wd(10, 'plant') - 0.15, spi = wd(10, 'spider') - 0.15;
  const k = pr(t, come, land, eo), bx = mix(-60, PERCH[0], k), by = mix(40, PERCH[1], k) - Math.sin(k * 3.14) * 40, flying = t < land - 0.08;
  const v = fly(t, [[L(10) - 0.4, 750, 405, 2.6], [come + 0.4, 700, 380, 2.1], [land, 742, 355, 2.55], [name - 0.4, 742, 350, 2.62], [name + 0.15, 830, 248, 4.1], [sew + 0.3, 830, 247, 4.25]], 0.4);
  const feed = bump(t, din, din + 1.1), p = pr(t, sew, sew + 0.5, ei);
  // the sewing lesson: poke a hole, pull the thread through, leave a stitch
  const LX = 800, LY = 560, K = 1.62, beat = 0.86, from = sew + 0.45, c = Math.max(0, (t - from) / beat), i = Math.min(NST - 1, Math.floor(c)), f = c - Math.floor(c);
  const done = Math.min(NST, i + pr(f, 0.45, 0.95)), at_ = (j: number): P => { const [x, y] = seam(0.1 + (Math.min(j, NST - 1) / (NST - 1)) * 0.8); return [LX + x * K, LY + y * K]; };
  const [hx, hy] = at_(i), [nx, ny] = at_(i + 1), slide = pr(f, 0.9, 1), HX = mix(hx, nx, slide) + 34, HY = mix(hy, ny, slide), pull = kf(f, [[0, 60], [0.22, 0], [0.4, 0], [0.85, 120], [1, 60]]);
  const S = 1.75, w = fly(t, [[sew, 1000, 520, 1.12], [ndl, 1040, 500, 1.3], [thr, 1010, 540, 1.12], [LE(10) + 0.6, 990, 540, 1.06]], 0.5);
  const tipX = HX + pull, tipY = HY - pull * 0.35;
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="garden" v={v}>
          <Rail />
          <Halo t={t} x={SX - 20} y={SY - 60} r={200} o={0.7} rays={0} />
          <Plant t={t} sway={0.25} sewn={{open: 1, chicks: 1, gape: t < din + 0.9 ? 1 : 0.6}} />
          <Tara t={t} x={NIP - 90} id="peep" flip mood="happy" lx={0.9} ly={-0.3} />
          <Bird t={t} kind="tailor" x={flying ? bx : PERCH[0]} y={flying ? by : PERCH[1]} s={0.5} fly={flying ? 1 : 0} a={flying ? 8 : mix(0, 46, feed)} nod={mix(0, 30, feed)} carry={t < din + 0.62 ? 'insect' : null} tail={flying ? 0 : 12 * bump(t, land, land + 0.4)} />
        </Set>
      )}
      <Ribbon t={t} a={name} b={sew + 0.15} x={960} y={125} s={100} c="#2f8f6b">TAILORBIRD</Ribbon>
      <Iris id="i10" x={960} y={480} p={p} c="#fff6d8">
        <Set id="garden" v={w} blur={1}>
          <rect x={-100} y={-60} width={2120} height={1200} fill="#fffbe6" opacity={0.3} />
          <Halo t={t} x={900} y={520} r={600} o={0.8} rays={0} />
          <Sewn t={t} x={LX} y={LY} s={K} n={done} />
          {/* the thread runs from the last hole to her beak */}
          <path d={`M${hx + 40} ${hy}Q${(hx + tipX) / 2 + 20} ${Math.max(hy, tipY) + 50 + sn(t, 0.7) * 6} ${tipX + 8} ${tipY}Q${tipX + 60} ${tipY + 130} ${tipX + 20} ${tipY + 230 + sn(t, 0.9) * 12}`} stroke="#8a6f42" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.5} />
          <path d={`M${hx + 40} ${hy}Q${(hx + tipX) / 2 + 20} ${Math.max(hy, tipY) + 50 + sn(t, 0.7) * 6} ${tipX + 8} ${tipY}Q${tipX + 60} ${tipY + 130} ${tipX + 20} ${tipY + 230 + sn(t, 0.9) * 12}`} stroke="#fff8e6" strokeWidth={9} fill="none" strokeLinecap="round" />
          {/* a springy twig under her feet: it bends as she pulls the thread */}
          {([[INK, 34], ['#a87642', 22]] as const).map(([c, sw]) => <path key={c} d={`M2150 ${880 + (tipY + 175 * S) * 0.12}Q${tipX + 172 * S + 420} ${tipY + 175 * S + 70} ${tipX + 172 * S - 120} ${tipY + 175 * S + 14}`} stroke={c} strokeWidth={sw} fill="none" strokeLinecap="round" />)}
          <path d={`M2150 ${874 + (tipY + 175 * S) * 0.12}Q${tipX + 172 * S + 420} ${tipY + 175 * S + 64} ${tipX + 172 * S - 116} ${tipY + 175 * S + 8}`} stroke="#d9ad74" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} />
          <Bird t={t} kind="tailor" flip x={tipX + 172 * S} y={tipY + 175 * S} s={S} nod={-4} />
          {/* what the thread is made of */}
          {t > fl && (
            <g transform={`translate(330 290) scale(${popIn(t, fl)})`}>
              <path d="M0 60Q-6 110 -24 165" stroke={LEAFINK} strokeWidth={13} fill="none" /><path d="M0 60Q-6 110 -24 165" stroke="#8fae52" strokeWidth={7} fill="none" />
              <path d="M-52 40Q0 100 52 40L30 10H-30Z" fill="#b98a4e" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
              <path d={fluff(86, 13, t, 9, 0.26)} transform="translate(0 -26)" fill="url(#fluffy)" stroke="#a98f62" strokeWidth={5} />
              {[0, 1, 2, 3, 4].map((j) => <path key={j} d={`M${-50 + j * 25} ${-60 + (j % 2) * 40}q14 14 28 0`} stroke="#d5bf92" strokeWidth={4} fill="none" />)}
            </g>
          )}
          {t > spi && (
            <g transform={`translate(330 742) scale(${popIn(t, spi)})`} fill="none" strokeLinecap="round">
              <circle r={150} fill="#dff1fb" stroke="none" opacity={0.92} /><circle r={150} stroke={INK} strokeWidth={5} />
              {[...Array(8)].map((_, j) => <path key={j} d={`M0 0L${Math.cos(j * 0.785 + 0.2) * 146} ${Math.sin(j * 0.785 + 0.2) * 146}`} stroke="#6f9cb8" strokeWidth={4} />)}
              {[42, 78, 112].map((r) => <path key={r} d={[...Array(9)].map((_, j) => { const a = j * 0.785 + 0.2, b = a - 0.39; return j ? `Q${Math.cos(b) * r * 0.86} ${Math.sin(b) * r * 0.86} ${Math.cos(a) * r} ${Math.sin(a) * r}` : `M${Math.cos(a) * r} ${Math.sin(a) * r}`; }).join('')} stroke="#6f9cb8" strokeWidth={4} />)}
              <g transform="translate(34 26)"><path d="M-10 -6L-34 -22M-12 0H-38M-10 6L-32 20M10 -6L34 -22M12 0H38M10 6L32 20" stroke={INK} strokeWidth={4.5} /><ellipse rx={15} ry={17} fill="#e8695a" stroke={INK} strokeWidth={4} /></g>
            </g>
          )}
        </Set>
        {t < thr + 0.1 && <Point t={t} a={ndl} b={thr + 0.05} x={spot(w, tipX + 60, tipY - 10)[0]} y={spot(w, tipX + 60, tipY - 10)[1]} dx={290} dy={-290} s={60}>needle</Point>}
        {t > thr && <Point t={t} a={wd(10, 'thread') - 0.1} b={fl + 0.1} x={spot(w, tipX + 42, tipY + 150)[0]} y={spot(w, tipX + 42, tipY + 150)[1]} dx={110} dy={285} s={56}>thread</Point>}
        {t > fl && <Word x={spot(w, 330, 520)[0]} y={spot(w, 330, 520)[1]} s={50} c="#7a5426" k={popIn(t, fl + 0.05)}>plant fluff</Word>}
        {t > spi && <Word x={spot(w, 330, 958)[0]} y={spot(w, 330, 958)[1]} s={50} c="#2f63a8" k={popIn(t, spi + 0.05)}>spider silk</Word>}
      </Iris>
    </g>
  );
};

/* 11  So the leaf stays, right in the middle of the show. Everybody claps for the best tailor in the garden. But very, very quietly. The babies are asleep. */
const Show: React.FC<T & {bow?: number; clap?: number; asleep?: boolean}> = ({t, bow = 0, clap = 0, asleep}) => (
  <g>
    {/* its own small spotlight */}
    <path d={`M${SX - 26} -80L${SX - 150} 560Q${SX} 610 ${SX + 150} 560L${SX + 26} -80Z`} fill="url(#beam)" opacity={0.9 + 0.08 * sn(t, 2.3)} />
    <Halo t={t} x={SX} y={SY} r={170} o={0.9} rays={0} />
    <Rail />
    <Kid t={t} id={clap ? 'motherclap' : 'mother'} x={1390} y={990} gh={GH} flip={!clap} mood="happy" lx={-0.8} ly={-0.2} seed={0.3} dip={0.012 * clap * Math.max(0, Math.sin(t * 8))} />
    <Plant t={t} sway={0.35} sewn={{open: 1, chicks: 1, gape: 0, asleep: asleep ?? true}} />
    <Tara t={t} x={NIP - 60} id={clap ? 'clap' : 'stand'} flip={!!clap} mood="happy" lx={0.7} seed={0.8} dip={0.012 * clap * Math.max(0, Math.sin(t * 8 + 1))} />
    <Bird t={t} kind="tailor" x={PERCH[0]} y={PERCH[1]} s={0.5} a={bow * 26} nod={bow * 20} />
  </g>
);
const S11: React.FC<T> = ({t}) => {
  const mid = wd(11, 'middle') - 0.2, ev = wd(11, 'Everybody') - 0.25, best = wd(11, 'best') - 0.35, but = wd(11, 'But') - 0.2, babies = wd(11, 'The') - 0.35;
  const v = fly(t, [[L(11) - 0.4, 850, 420, 2.2], [wd(11, 'stays'), 850, 430, 2.1], [mid + 0.4, 960, 560, 1.06], [ev, 960, 560, 1.08]]);
  const p = pr(t, ev, ev + 0.45, ei), q = pr(t, best, best + 0.45, ei), r = pr(t, but, but + 0.45, ei), s = pr(t, babies, babies + 0.55, eio);
  const w = fly(t, [[ev, 960, 560, 1.03], [best + 0.4, 960, 560, 1.12]]), u = fly(t, [[best, 745, 350, 2.4], [but + 0.4, 750, 350, 2.5]], 0.5), x = fly(t, [[but, 960, 560, 1.12], [babies + 0.5, 900, 520, 1.3]]);
  const bow = bump(t, wd(11, 'tailor') - 0.25, wd(11, 'garden') + 0.35), z = kf(t, [[babies, 1.2], [LE(11) + 0.6, 1.05]]);
  return (
    <g>
      <Paint />
      {p < 1 && <Set id="runway" v={v}><Show t={t} /></Set>}
      <Iris id="i11" x={960} y={560} p={p} c="#ffd98a">
        {q < 1 && <Set id="runway" v={w} blur={0.45}><Guests t={t} mood="happy" clap={1} /></Set>}
        <Iris id="i11b" x={900} y={500} p={q} c="#ffffff">
          {r < 1 && (
            <Set id="runway" v={u}>
              <Show t={t} bow={bow} clap={1} />
              <Sparks t={t} n={8} x={700} y={190} w={150} h={130} c="#ffffff" r={9} />
            </Set>
          )}
          <Iris id="i11c" x={960} y={560} p={r} c="#ffd98a">
            {s < 1 && (
              <Set id="runway" v={x}>
                <Show t={t} clap={0.55} />
                <Kid t={t} id="guestman" x={250} y={1072} gh={800} mood="happy2" lx={0.8} ly={-0.4} seed={0.2} />
                <Kid t={t} id="guestaunt" x={1690} y={1072} gh={800} mood="happy2" lx={-0.8} ly={-0.4} seed={0.9} />
              </Set>
            )}
            <Iris id="i11d" x={spot(x, SX, SY)[0]} y={spot(x, SX, SY)[1]} p={s} c="#e8ffb0">
              <g transform={`translate(960 620) scale(${z}) translate(-960 -620)`}><Inside t={t} up={1} asleep yawn={0.42 * bump(t, wd(11, 'babies') - 0.1, wd(11, 'babies') + 1.05)} /></g>
              {[0, 1, 2].map((i) => { const e = (t * 0.42 + i / 3) % 1; return <g key={i} transform={`translate(${1080 + e * 130} ${430 - e * 230}) scale(${0.7 + e})`} opacity={Math.sin(e * 3.14)}><Txt x={0} y={14} s={62} c="#3d7a35">z</Txt></g>; })}
              <Motes t={t} n={26} c="#fffbd0" o={0.6} r={5} />
            </Iris>
          </Iris>
        </Iris>
      </Iris>
    </g>
  );
};

/* 12  So before you pull off a leaf, look closely. It may be somebody's lunch. It may be somebody's bed. And if it has stitches, tell the tailor, well done. */
const S12: React.FC<T> = ({t}) => {
  const look = wd(12, 'look') - 0.2, lunch = wd(12, 'It') - 0.3, bed = wd(12, 'It', 2) - 0.25, st = wd(12, 'And') - 0.3, tell = wd(12, 'tell') - 0.3, well = wd(12, 'well') - 0.1, end = LE(12) + 0.75;
  const v = fly(t, [[L(12) - 0.4, 900, 540, 1.15], [look, 820, 470, 1.6], [look + 0.6, 790, 420, 2.3], [lunch + 0.4, 790, 420, 2.5]]);
  const a = pr(t, lunch, lunch + 0.45, ei), b = pr(t, bed, bed + 0.45, ei), c = pr(t, st, st + 0.45, ei), d = pr(t, tell, tell + 0.45, ei), e = pr(t, end, end + 0.55, ei);
  const w1 = fly(t, [[lunch, 1130, 560, 1.5], [bed + 0.4, 1160, 560, 1.75]]), w2 = fly(t, [[bed, 930, 260, 1.9], [st + 0.4, 930, 240, 2.2]], 0.5);
  const [bx, by] = onLeaf(seam(0.8)), [tx, ty] = onLeaf(seam(0.12)), w3 = fly(t, [[st, bx, by, 8.5], [tell + 0.3, tx, ty, 8.5]], 0.2), w4 = fly(t, [[tell, 760, 370, 2.2], [well, 760, 380, 2.1], [end + 0.5, 800, 420, 1.7]], 0.6);
  const bow = bump(t, well - 0.05, LE(12) + 0.55);
  const rec = (i: number) => end + 0.35 + i * 0.3;
  return (
    <g>
      <Paint />
      {a < 1 && (
        <Set id="garden" v={v}>
          <Rail />
          <Plant t={t} sewn={{open: 1, chicks: 1, asleep: true, gape: 0}} />
          <Tara t={t} x={t > look ? NIP : NIP} id={t > look ? 'look' : 'ask'} mood={t > look ? 'happy2' : 'calm'} lx={0.9} ly={0.1} />
        </Set>
      )}
      <Iris id="i12" x={960} y={560} p={a} c="#d5ee86">
        {b < 1 && (
          <Set id="bed" v={w1}>
            <Halo t={t} x={1200} y={560} r={420} o={0.6} rays={0} />
            <Lunch x={1160} y={650} s={1.12} b={mix(13, 17, pr(t, lunch, bed, lin))} />
            <Grub t={t} x={1160 - 40} y={650 + (edge(-36)[0] + 6) * 1.12} s={1.06} a={edge(-36)[1]} full bib={1} look={0.6} />
          </Set>
        )}
        <Iris id="i12b" x={960} y={480} p={b} c="#ffffff">
          {c < 1 && (
            <Set id="tree" v={w2} blur={0.35}>
              <Glow x={930} y={240} r={210} c="#ffffff" o={0.55} />
              <Bat t={t} x={930} y={64} s={0.86} shut={1} />
              {[0, 1, 2].map((i) => { const k = (t * 0.55 + i / 3) % 1; return <g key={i} transform={`translate(${1010 + k * 60} ${320 - k * 60}) scale(${0.5 + k * 0.6})`} opacity={Math.sin(k * 3.14)}><Txt x={0} y={14} s={42} c="#2f63a8">z</Txt></g>; })}
            </Set>
          )}
          <Iris id="i12c" x={960} y={540} p={c} c="#fff6d8">
            {d < 1 && <Set id="garden" v={w3} blur={1}><Halo t={t} x={SX} y={SY} r={90} o={0.5} rays={0} /><Plant t={t} sway={0.2} sewn={{open: 1, chicks: 1, asleep: true, gape: 0}} /></Set>}
            <Iris id="i12d" x={960} y={540} p={d} c="#ffffff">
              {e < 1 && (
                <Set id="runway" v={w4}>
                  <Show t={t} bow={bow} clap={1} />
                  {t > well && <Sparks t={t} n={10} x={680} y={180} w={200} h={150} c="#ffffff" r={11} />}
                </Set>
              )}
              {/* to remember: what plants give, and to whom */}
              <Iris id="i12e" x={960} y={540} p={e} c="#ffd98a">
                <Set id="garden" v={fly(t, [[end, 960, 540, 1.1], [end + 5, 960, 540, 1.04]])} blur={1}>
                  <rect x={-100} y={-60} width={2120} height={1200} fill="#fffbe9" opacity={0.42} />
                </Set>
                <Word x={960} y={170} s={104} c="#17324d" k={popIn(t, end + 0.2)}>Plants give animals</Word>
                {(['food', 'shelter', 'rest'] as const).map((k, i) => <DressTag key={k} t={t} kind={k} x={[410, 960, 1530][i]} y={262} s={1.3} line={40} k={popIn(t, rec(i))} />)}
                <g transform={`translate(410 0) scale(${popIn(t, rec(0) + 0.15)} 1)`}><Lunch x={-10} y={850} s={0.66} b={9} /><Grub t={t} x={10} y={850 + (edge(30)[0] + 6) * 0.66} a={edge(30)[1]} s={0.78} full bib={1} /></g>
                <g transform={`translate(960 0) scale(${popIn(t, rec(1) + 0.15)} 1)`}><Sewn t={t} x={0} y={840} s={0.72} a={sn(t, 3) * 1.4} open={1} chicks={1} asleep /></g>
                <g transform={`translate(1530 0) scale(${popIn(t, rec(2) + 0.15)} 1)`}><Bough x={-230} y={545} w={460} s={0.9} /><Bat t={t} x={0} y={610} s={0.98} shut={1} /></g>
              </Iris>
            </Iris>
          </Iris>
        </Iris>
      </Iris>
      {e <= 0 && <Air t={t} n={18} />}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0}, {C: S1, k: 'cut'}, {C: S2, k: 'cut'}, {C: S3, from: ['#d5ee86', 1200, 560]}, {C: S4, from: ['#ffb3a4', 600, 420]}, {C: S5, from: ['#e6b87a', 900, 560]}, {C: S6, k: 'dis'},
  {C: S7, from: ['#ffffff', 1100, 520]}, {C: S8, k: 'cut'}, {C: S9, k: 'cut'}, {C: S10, k: 'cut'}, {C: S11, from: ['#ffd98a', 840, 440]}, {C: S12, from: ['#e8ffb0', 960, 560]},
];
