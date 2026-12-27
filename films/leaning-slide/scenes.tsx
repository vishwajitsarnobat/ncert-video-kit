// "Who Built the Slide That Leans Backwards?"  One scene per line of script.txt.
import React from 'react';
import {Glow, L, LE, Motes, Pic, Rays, Spark, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {K, Txt, fontFamily, widthOf} from './text';
import {D, FAN, LEN, PIECES, TH, bump, cutOf, pop, tip} from './angle';
import {
  BHead, BStand, Backdrop, Bijli, Cam, Castle, Dial, Duck, Fan, FLOOR, Front, Ground, Heap, INK, Iris, Kid, Leaf, Mast, Otter, Paint, Palm, Pennant, Protractor, Puff, Raft, SEAT, Slide, Snail, Splash, VX, WY, Wheel, spot, type Spot,
} from './cast';

type T = {t: number};
const lin = (x: number) => x;
/** where Bijli sits: on the seat at the end of the slide */
const seatAt = (t: number): P => { const [x, y] = tip(LEN(t), TH(t)); return [x, y + SEAT]; };
/** the number on the round board: always the true angle at that moment */
const dial = (t: number) => `${Math.round(TH(t))}°`;
const WIDE: [number, number, number] = [150, -470, 0.61];
/** the same from further up, for the slide standing straight with a buffalo on top */
const TALL: [number, number, number] = [150, -562, 0.593];
/** where the camera looks when the hinge and the whole round board must be in the picture at this zoom */
const HY = (z: number) => 352 - 540 / z;
const Air: React.FC<T & {n?: number; c?: string}> = ({t, n = 22, c = '#fff6cf'}) => <Motes t={t} n={n} c={c} o={0.6} r={3.4} />;

/** the whole water park with everything that stands in it. Each scene says who is there. */
const Park: React.FC<{
  t: number; v: View; id?: Spot; blur?: number; level?: number; amp?: number; fan?: number; fanO?: number; ticks?: number; lit?: number; glow?: number; dialQ?: string | null; flips?: number[]; wheel?: number; drum?: boolean; mast?: boolean;
  back?: React.ReactNode; mid?: React.ReactNode; swim?: React.ReactNode; front?: React.ReactNode; th?: number; p?: number[]; arms?: boolean; palms?: boolean;
}> = ({t, v, id = 'pool', blur = 0, level = 1, amp = 3, fan, fanO = 1, ticks = 0, lit, glow = 0, dialQ, flips, wheel, drum, mast, back: bk, mid, swim, front, th = TH(t), p = PIECES(t), palms = true, arms = true}) => (
  <g>
    <Paint />
    <Backdrop v={v} id={id} blur={blur} />
    <Cam v={v}>
      {palms && [[430, 560, 0.1], [1180, 700, 0.5], [1900, 560, 0.8], [-1760, 520, 0.3]].map(([x, h, s]) => <Palm key={x} t={t} x={x} h={h} seed={s} bend={x < 0 ? -60 : 46} warm={id === 'evening'} />)}
      {bk}
      <Ground t={t} level={level} amp={amp} />
      {(fan ?? 0) > 0 && arms && <path d={`M0 0H${Math.max(300, LEN(t))}`} stroke="#f28a2e" strokeWidth={9} strokeLinecap="round" />}
      <Slide t={t} th={th} p={p} over={(fan ?? 0) > 0 && <Fan th={fan!} ticks={ticks} lit={lit} glow={glow} o={fanO * 0.94} />} />
      {mid}
      {swim}
      <Front t={t} level={level} amp={amp} />
      {dialQ !== undefined && <Dial t={t} q={dialQ} flips={flips} />}
      {wheel !== undefined && <Wheel t={t} a={wheel} drum={drum} />}
      {mast && <Mast />}
      {front}
    </Cam>
  </g>
);
/** a burst of light behind the thing to look at, on the screen */
const Halo: React.FC<{t: number; x: number; y: number; r?: number; o?: number; rays?: number}> = ({t, x, y, r = 420, o = 1, rays = 0.18}) => (o <= 0 ? null : <g opacity={o}><Glow x={x} y={y} r={r} c="#fffbe0" o={0.9} />{rays > 0 && <Rays x={x} y={y} n={16} r={Math.max(2600, r * 3)} c="#fff6cf" o={rays} a={t * 7} />}</g>);
const Ring: React.FC<{t: number; a: number; x: number; y: number; r?: number; c?: string}> = ({t, a, x, y, r = 90, c = '#ffffff'}) => { const p = (t - a) / 0.45; return p < 0 || p > 1 ? null : <circle cx={x} cy={y} r={r * eo(p)} fill="none" stroke={c} strokeWidth={14 * (1 - p)} />; };

/* 0  This slide leans over backwards. And on the very end, high above the pool, sits a buffalo. Who did this? */
const S0: React.FC<T> = ({t}) => {
  const up = wd(0, 'backwards') + 0.15, sits = wd(0, 'sits'), buf = wd(0, 'buffalo'), who = wd(0, 'Who') - 0.1, [bx, by] = seatAt(t);
  const v = fly(t, [[0, -120, -150, 1.5], [up, -150, -190, 1.62], [wd(0, 'end'), -470, -860, 1.75], [sits, bx, by + 118, 2.5], [buf - 0.14, bx, by + 108, 2.55], [buf + 0.2, bx, by - 122, 2.55], [who, bx, by - 122, 2.65], [who + 0.75, ...WIDE]], 0.5);
  const look = t > buf + 0.35 && t < who;
  return (
    <g>
      <Park t={t} v={v} fan={120} ticks={0.5} glow={bump(t, 0.2, 1.3) * 0.7} wheel={0} mast
        mid={<>
          <Bijli t={t} x={bx} y={by} lx={look ? 0 : 0.5} ly={look ? 0.1 : 0.5} lid={look ? 0.42 : 0.5} tilt={3 * bump(t, buf + 0.5, who)} />
        </>}
        swim={<><Raft t={t} x={-600} y={WY - 2} /><Castle t={t} x={-650} y={WY - 10 + sn(t, 3) * 3} k={3} s={0.9} /><Otter t={t} x={-510} y={WY - 10 + sn(t, 3) * 3} mood="shock" lx={-0.3} ly={-0.9} tilt={-8} /></>}
        front={<Snail t={t} x={250 + t * 4} y={70} s={0.9} v={0.5} />}
      />
      <Air t={t} />
    </g>
  );
};

/* 1  Go back to this morning. Bijli tests the slides at the water park. Her name means lightning. She is not fast. Her favourite word is "Again!" */
const S1: React.FC<T> = ({t}) => {
  const a0 = cutOf(1), tests = wd(1, 'Bijli') - 0.35, light = wd(1, 'name') - 0.15, bolt = wd(1, 'lightning'), slow = wd(1, 'She') - 0.15, fav = wd(1, 'Her', 2) - 0.2, again = wd(1, 'Again');
  // the sun runs backwards across the sky
  const q = pr(t, a0, tests, eio), sx = mix(1650, 330, q), sy = 560 - Math.sin(mix(0.22, 0.86, q) * Math.PI) * 400;
  const v = fly(t, [[tests - 0.5, 120, -260, 1.35], [tests + 0.5, 360, -120, 1.5], [light + 0.2, 370, -120, 1.62], [slow, 400, -80, 1.5], [slow + 0.3, 400, -70, 1.5], [fav, 392, -65, 1.6]], 0.6);
  const kn = bump(t, wd(1, 'tests') - 0.1, wd(1, 'tests') + 0.3), snx = kf(t, [[slow - 0.1, 740], [wd(1, 'fast') + 0.6, 120]], lin);
  const w = fly(t, [[fav, -640, -120, 1.25], [again - 0.3, -590, -120, 1.35], [again + 0.6, -590, -125, 1.42]], 0.6);
  const [bx, by] = seatAt(t), flash = Math.max(bump(t, bolt - 0.1, bolt + 0.16), bump(t, bolt + 0.2, bolt + 0.55) * 0.8);
  return (
    <g>
      <Paint />
      {t < tests + 0.05 && (
        <g>
          <Pic id="sky" x={-96} y={-54 + 30 * q} w={2112} />
          <Pic id="evening" x={-96} y={-54} w={2112} op={1 - pr(q, 0.15, 0.7, lin)} />
          <Halo t={-t * 4} x={sx} y={sy} r={430} o={0.95} rays={0.35} />
          {[1, 2, 3, 4].map((i) => { const u = cl(q - i * 0.035); return <circle key={i} cx={mix(1650, 330, u)} cy={560 - Math.sin(mix(0.22, 0.86, u) * Math.PI) * 400} r={96 - i * 14} fill="#fff1a8" opacity={0.26 * bump(q, 0.02, 0.98)} />; })}
          <g transform={`translate(${sx} ${sy}) rotate(${-t * 160})`}>{[...Array(12)].map((_, i) => <path key={i} d="M-15 -108L0 -152L15 -108Z" fill="#ffc83a" stroke={INK} strokeWidth={4} strokeLinejoin="round" transform={`rotate(${i * 30})`} />)}</g>
          <g transform={`translate(${sx} ${sy})`} stroke={INK} strokeWidth={5} strokeLinecap="round"><circle r={98} fill="url(#cSun)" />{[-1, 1].map((d) => <g key={d}><circle cx={d * 30 - 8} cy={-10} r={15} fill="#fff" /><circle cx={d * 30 - 14} cy={-8} r={8} fill={INK} stroke="none" /></g>)}<ellipse cx={-6} cy={34} rx={13} ry={16} fill="#8a2a1c" /></g>
          {[0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(${mix(-500 + i * 420, 700 + i * 420, q) + 260 * Math.sin(i * 2)} ${180 + (i % 3) * 210}) scale(${0.8 + (i % 2) * 0.5})`} fill="#ffffff" opacity={0.9}><ellipse rx={150} ry={34} /><ellipse cx={-50} cy={-28} rx={66} ry={42} /><ellipse cx={44} cy={-38} rx={74} ry={52} /></g>)}
          {[...Array(12)].map((_, i) => <rect key={i} x={((rnd(i) * 2400 + t * 2600) % 2500) - 400} y={60 + rnd(i * 3) * 900} width={260} height={7} rx={4} fill="#fff" opacity={0.55 * bump(q, 0, 1)} />)}
        </g>
      )}
      <Iris id="i1" x={330} y={330} p={pr(t, tests - 0.42, tests + 0.05, ei)} c="#ffe27a">
        {t < fav + 0.1 && (
          <g>
            <Park t={t} v={v} palms wheel={0} mast
              mid={<Kid t={t} id="sanaask" x={908} y={86} mood="happy2" lx={-0.8} seed={0.3} />}
              front={<>
                <BStand t={t} x={446 - 10 * pr(t, slow, fav, lin)} y={74} flip step={t > slow ? 1 : 0} lid={0.52} lx={t > wd(1, 'fast') + 0.3 ? -0.9 : -0.4} tilt={kn * 12} hy={kn * 16} />
                {t > slow - 0.1 && <Snail t={t} x={snx} y={94} s={1.05} flip v={0.32 + 0.1 * sn(t, 0.5)} look={t > wd(1, 'fast') + 0.1 ? -1.5 : 0} />}
                {t > slow && [0, 1, 2].map((i) => <rect key={i} x={snx + 64 + i * 26} y={64 + i * 12} width={56} height={5} rx={3} fill="#fff" stroke="#8fb9cc" strokeWidth={1.5} opacity={0.9} />)}
              </>} />
            {kn > 0 && <Ring t={t} a={wd(1, 'tests') + 0.05} x={spot(v, 276, -110)[0]} y={spot(v, 276, -110)[1]} r={110} />}
          </g>
        )}
        {/* very grand: lightning behind her. She chews. */}
        {t > light && t < slow + 0.02 && (
          <g>
            <Pic id="sky" x={-300} y={-420} w={2600} />
            <rect width={1920} height={1080} fill="#8e7be0" opacity={0.45} />
            <Rays x={960} y={600} n={18} r={1900} c="#fff3c0" o={0.35} a={t * 16} />
            <rect width={1920} height={1080} fill="#ffffff" opacity={flash * 0.75} />
            {[[420, 1, 0], [1500, -1, 0.06], [860, 1, 0.24]].map(([x, d, o], i) => t > bolt - 0.12 + o && t < slow && (
              <path key={i} transform={`translate(${x} -40) scale(${d * (i === 2 ? 0.7 : 1.15)} ${(i === 2 ? 0.7 : 1.15) * cl((t - bolt + 0.12 - o) / 0.07)})`} d="M40 0L-90 330H10L-70 640L150 250H40L130 0Z" fill="#fff3a0" stroke="#ff9d1e" strokeWidth={14} strokeLinejoin="round" opacity={0.95} />
            ))}
            <g transform={`translate(960 ${mix(1500, 700, pr(t, light, light + 0.4, back))}) scale(${3.7 + 0.25 * pr(t, light, slow, lin)}) rotate(${sn(t, 3.3) * 1.2})`}>
              <g transform="translate(0 162)"><Bijli t={t} x={0} y={0} s={1.06} lid={0.5} lx={0} ly={0.05} /></g>
            </g>
          </g>
        )}
        <Iris id="i1c" x={300} y={760} p={pr(t, fav - 0.25, fav + 0.15, ei)} c="#fff1c4">
          <Park t={t} v={w} wheel={0}
            mid={<Bijli t={t} x={bx} y={by} lx={-0.8} ly={0.3} say={bump(t, again - 0.03, again + 0.42)} lid={0.5} />}
            swim={<><OtterBuild t={t} x={-980} y={40} k={1} scare={again + 0.12} /><Duck t={t} x={-580 + sn(t, 7) * 30} y={WY + 4 + sn(t, 2) * 4} a={sn(t, 2.4) * 5} /></>} />
          {/* she is far away, so her word comes with her face */}
          <g transform={`translate(1430 ${mix(-420, 380, pr(t, again - 0.45, again - 0.08, back)) }) rotate(${sn(t, 3) * 1.5})`}>
            <circle r={272} fill="#fff" stroke={INK} strokeWidth={9} /><clipPath id="port"><circle r={252} /></clipPath>
            <g clipPath="url(#port)"><rect x={-260} y={-260} width={520} height={520} fill="#9fe3f5" /><Rays x={0} y={0} n={12} r={420} c="#ffffff" o={0.5} a={t * 12} /><g transform="translate(0 34) scale(2.05)"><BHead t={t} say={bump(t, again - 0.03, again + 0.46)} lid={0.5} ly={0.1} /></g></g>
          </g>
        </Iris>
      </Iris>
      <Air t={t} />
    </g>
  );
};
/** a small island of sand that stands on the floor of the pool */
const Isle: React.FC<{x: number; w?: number}> = ({x, w = 230}) => <path d={`M${x - w * 1.25} ${FLOOR + 20}Q${x - w * 1.02} 60 ${x - w * 0.8} 34Q${x} 0 ${x + w * 0.8} 34Q${x + w * 1.02} 60 ${x + w * 1.25} ${FLOOR + 20}Z`} fill="url(#cBank)" stroke={INK} strokeWidth={4} strokeLinejoin="round" />;
/** the otter beside its castle on the island of sand at the left bank, patting it */
const OtterBuild: React.FC<{t: number; x: number; y: number; k: 1 | 2; scare?: number}> = ({t, x, y, k, scare = 1e9}) => {
  const pat = Math.max(0, sn(t, 0.62)), up = t > scare;
  return (
    <g>
      <Isle x={x} />
      <Castle t={t} x={x + 34} y={y - 10} k={k} sy={1 - pat * 0.02 * (up ? 0 : 1)} />
      <Otter t={t} x={x - 62} y={y - 2} s={1.05} mood={up ? 'shock' : 'joy'} lx={up ? 0.9 : 0.6} ly={up ? -0.8 : 0.2} l={[-28, -30]} r={up ? [30, -60] : [mix(40, 48, pat), mix(-64, -46, pat)]} />
    </g>
  );
};

/* 2  The first slide is short. Whee. Plop. Now look at the corner, where the slide meets the ground. How wide does it open? That is its angle. */
const S2: React.FC<T> = ({t}) => {
  const whee = wd(2, 'Whee'), plop = wd(2, 'Plop'), now = wd(2, 'Now') - 0.1, cor = wd(2, 'corner'), sl = wd(2, 'slide', 2), gr = wd(2, 'ground'), wide = wd(2, 'wide'), ang = wd(2, 'angle');
  const go = whee - 0.42, [sx, sy] = tip(300, 30), nose = plop + 0.62;
  const v = knock(fly(t, [[L(2) - 0.4, 60, -90, 1.5], [go, 40, -90, 1.55], [plop, -400, -60, 1.6], [plop + 0.3, -640, -60, 1.75], [nose + 0.1, -690, -40, 2.15], [now, -700, -40, 2.25], [now + 0.75, 90, -74, 2.3], [cor + 0.4, 112, -66, 2.9], [wide, 116, -64, 3], [LE(2) + 0.7, 118, -62, 3.2]], 0.5), t, plop, 7);
  const s = pr(t, go, plop - 0.12, (x) => x * x), hop = pr(t, plop - 0.12, plop + 0.02, lin);
  const bx = s < 1 ? mix(sx, 24, s) : mix(24, -440, hop), by = s < 1 ? mix(sy + SEAT, -46, s) : mix(-46, 60, hop) - Math.sin(hop * Math.PI) * 60, sink = pr(t, plop, plop + 0.3, eo);
  const seen = t < go || t > plop - 0.2, open = kf(t, [[wide - 0.05, 0], [wd(2, 'open') + 0.05, 30]], eio), hi = (a: number) => pr(t, a - 0.1, a + 0.15) * (1 - pr(t, wide - 0.3, wide));
  const dp = cl((t - plop - 0.03) / 0.59), dx = mix(-446, -876, dp), dy = mix(30, -60, dp) - Math.sin(dp * Math.PI) * 190;
  return (
    <g>
      <Park t={t} v={v} arms={open > 0} fan={open} ticks={0.4 * pr(t, wide + 0.4, ang)} glow={bump(t, ang - 0.1, ang + 0.7)} wheel={0}
        mid={<>
          {t < plop + 0.4 && s < 1 && t > go - 5 && <Bijli t={t} x={bx} y={by} a={-22 * pr(t, go, go + 0.15)} fwd={pr(t, go, go + 0.15)} mood="calm" lid={0.5} lx={-0.6} sq={0.12 * bump(t, go - 0.3, go)} reach={pr(t, go, go + 0.15)} ears={pr(t, go, go + 0.2)} />}
          {hi(sl) > 0 && <path d={`M0 0L${sx} ${sy}`} stroke="#fffbe0" strokeWidth={15} strokeLinecap="round" opacity={hi(sl) * 0.95} strokeDasharray={`${300 * pr(t, sl - 0.1, sl + 0.3)} 999`} />}
          {hi(gr) > 0 && <path d="M0 0H300" stroke="#ff8a3c" strokeWidth={13} strokeLinecap="round" opacity={hi(gr) * 0.95} strokeDasharray={`${300 * pr(t, gr - 0.1, gr + 0.3)} 999`} />}
          {t > cor - 0.05 && t < sl && <circle r={mix(20, 74, (t * 1.6) % 1)} fill="none" stroke="#fff" strokeWidth={7} opacity={1 - ((t * 1.6) % 1)} />}
        </>}
        swim={<>
          {s >= 1 && <Bijli t={t} x={bx} y={by + sink * 74} fwd={0} lid={0.5} lx={t > plop + 0.7 ? -0.8 : 0} chew={1} />}
          <Duck t={t} x={-600 - 30 * pr(t, plop, plop + 0.8, eo)} y={WY + 4 + sn(t, 2) * 4} a={sn(t, 2.4) * 5 + bump(t, plop, plop + 0.8) * -14} />
          <Isle x={-850} w={210} />
          <Castle t={t} x={-790} y={30} k={1} s={0.9} /><Otter t={t} x={-882} y={32} s={1.05} mood={t > nose ? 'cross' : 'calm'} lx={t > nose ? (t > nose + 0.55 ? 0 : 0.9) : 0.9} ly={t > nose && t < nose + 0.5 ? -0.1 : 0} r={[36, -40]} sq={0.1 * bump(t, nose, nose + 0.2)} />
          {dp > 0 && dp < 1 && <path d="M0 -13C5 -5 8 0 8 4A8 8 0 0 1 -8 4C-8 0 -5 -5 0 -13Z" transform={`translate(${dx} ${dy}) rotate(${mix(-60, 180, dp)}) scale(1.5)`} fill="#bff2fa" stroke="#2f8fb8" strokeWidth={2.6} />}
          {t > nose && t < now + 0.6 && <g transform={`translate(-882 ${-52 + (t - nose) * 5})`}><circle r={5.5} fill="#bff2fa" stroke="#2f8fb8" strokeWidth={2} />{[-1, 1].map((d) => <circle key={d} cx={d * 22 * pr(t, nose, nose + 0.3, eo)} cy={-12 * bump(t, nose, nose + 0.4)} r={3.4 * (1 - pr(t, nose, nose + 0.35))} fill="#dcf9ff" stroke="#2f8fb8" strokeWidth={1.4} />)}</g>}
          <Splash t={t} a={plop - 0.03} x={-440} y={WY} big={34} n={5} d={0.5} />
        </>}
        front={<>
          {/* the snail looks at the angle, and its eyes open just as wide */}
          {t > now && <Snail t={t} x={236} y={26} s={0.66} flip v={mix(0.02, 0.42, open / 30) + (open > 0 && open < 30 ? sn(t, 0.18) * 0.05 : 0)} />}
        </>} />
      <Air t={t} />
    </g>
  );
};

/* 3  Cut a full turn into three hundred and sixty equal slices. One thin slice is one degree. Sana's protractor counts them. Thirty degrees. */
const S3: React.FC<T> = ({t}) => {
  const cut = wd(3, 'Cut'), turn = wd(3, 'turn'), three = wd(3, 'three'), slices = wd(3, 'slices'), one = wd(3, 'One'), thin = wd(3, 'thin'), deg = wd(3, 'degree'), sana = wd(3, 'Sanas') - 0.35, pro = wd(3, 'protractor'), cnt = wd(3, 'counts'), th = wd(3, 'Thirty');
  const C: P = [-470, -470], R = 330;
  const v = fly(t, [[cut - 0.3, 80, -80, 2.2], [turn + 0.1, -330, -400, 1.02], [slices, -430, -440, 1.18], [one, -330, -500, 1.6], [thin + 0.1, C[0] + R * 0.92, C[1] - 6, 3.3], [wd(3, 'one', 2) + 0.05, C[0] + R + 40, C[1] - 4, 3.1], [deg + 0.1, 130, -170, 2.1], [sana, 60, HY(1.5), 1.5], [pro, 20, HY(1.54), 1.54], [LE(3) + 0.7, 18, HY(1.59), 1.59]], 0.5);
  const sweep = kf(t, [[cut, 0], [turn + 0.15, 359.9]], eio), rays = Math.floor(kf(t, [[three - 0.05, 0], [slices + 0.2, 360]], lin));
  const out = pr(t, thin - 0.15, thin + 0.25, back), fall = pr(t, wd(3, 'one', 2) + 0.1, deg, ei), gone = pr(t, deg + 0.1, deg + 0.6);
  const [cx, cy] = tip(R, sweep), sl = Math.sin(0.5 * D) * R;
  const lit = t < cnt ? (t > deg ? 1 : 0) : Math.floor(kf(t, [[cnt - 0.1, 1], [th - 0.03, 30]], lin)), hot = t > th - 0.05 ? 30 : undefined, drop = pr(t, pro - 0.25, pro + 0.06, (x) => x * x), here = t > deg - 0.1;
  return (
    <g>
      <Park t={t} v={v} fan={30} lit={t > deg - 0.05 ? lit : undefined} ticks={t > deg ? 0.75 : 0.4} glow={bump(t, th - 0.05, th + 0.6)} dialQ={here ? (t > th ? '30°' : null) : undefined} flips={[th]} wheel={0}
        back={gone < 1 && t > cut - 0.1 && (
          <g transform={`translate(${C[0]} ${C[1]})`} opacity={1 - gone}>
            <circle r={R * 1.22 * cl(sweep / 200)} fill="#fff8d8" opacity={0.35} />
            {sweep < 359 ? <path d={`M0 0L${R} 0A${R} ${R} 0 ${sweep > 180 ? 1 : 0} 0 ${cx} ${cy}Z`} fill="#ffd84a" stroke="#e08a12" strokeWidth={7} strokeLinejoin="round" /> : <circle r={R} fill="#ffd84a" stroke="#e08a12" strokeWidth={7} />}
            <circle r={R * 0.62} fill="#fff3b0" opacity={0.5 * cl(sweep / 359)} />
            {t > three - 0.1 && <g data-slices={rays}>{[...Array(rays)].map((_, i) => { const a = (i + 0.5) * D, r0 = i % 30 === 0 ? 0 : i % 10 === 0 ? 60 : 150; return <path key={i} d={`M${Math.cos(a) * r0} ${-Math.sin(a) * r0}L${Math.cos(a) * R} ${-Math.sin(a) * R}`} stroke="#b8650c" strokeWidth={i % 30 === 0 ? 2.8 : 1} />; })}</g>}
            {rays >= 30 && rays < 360 && (() => { const a = rays * D; return <path d={`M0 0L${Math.cos(a) * R * 1.06} ${-Math.sin(a) * R * 1.06}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" />; })()}
            {/* the gap where the one slice was */}
            {out > 0 && <path d={`M0 0L${R} ${-sl}L${R} ${sl}Z`} fill="#7cc9ee" />}
          </g>
        )}
        mid={<>
          {out > 0 && t < deg && (
            <g transform={`translate(${mix(C[0] + out * 46, 0, fall)} ${mix(C[1], 0, fall) - Math.sin(fall * Math.PI) * 80}) scale(${mix(1, FAN / R, fall)}) rotate(${mix(0, 360, fall) - 0.5})`} data-one-degree>
              <path d={`M0 0L${R} ${-sl}L${R} ${sl}Z`} fill="#ffb21e" stroke="#c2560a" strokeWidth={mix(1.6, 5, fall)} strokeLinejoin="round" />
            </g>
          )}
          {t > deg && <Ring t={t} a={deg} x={90} y={0} r={90} c="#fff6c4" />}
          {here && <Protractor r={186} y={mix(-560, 0, drop) + bump(t, pro + 0.06, pro + 0.2) * -7} a={mix(-10, 0, drop)} hot={hot} o={0.98} />}
        </>}
        swim={<Bijli t={t} x={-458} y={128} lid={0.5} lx={0.8} ly={t < deg ? -0.8 : -0.2} />}
        front={<>
          {here && <Kid t={t} id="sanameasure" x={-240} y={90} mood={t > th ? 'happy' : 'happy2'} was="happy2" since={th} lx={0.8} ly={0.1} lean={mix(-3, 0, pr(t, pro - 0.2, pro + 0.1))} />}
          {here && <Snail t={t} x={330} y={80} s={0.8} flip v={0.42} />}
        </>} />
      <Air t={t} />
    </g>
  );
};

/* 4  But Vikram, who runs the park, loves big things. "Make it twice as long!" he says. "So, twice the angle. Sixty degrees!" It sounds right. */
const S4: React.FC<T> = ({t}) => {
  const big = wd(4, 'big'), make = wd(4, 'Make'), long = wd(4, 'long'), so = wd(4, 'So'), tw = wd(4, 'twice', 2), six = wd(4, 'Sixty'), it = wd(4, 'It', 2) - 0.2, [bx, by] = seatAt(t);
  const v = knock(knock(fly(t, [[L(4) - 0.4, VX - 10, -92, 2.5], [big - 0.5, VX - 10, -92, 2.6], [big - 0.05, VX + 130, -170, 1.7], [make - 0.35, VX + 130, -170, 1.72], [make, VX + 130, -185, 1.72], [long - 0.55, VX + 130, -185, 1.72], [long - 0.3, 560, -200, 1.4], [long - 0.12, 300, -250, 1.3], [so - 0.3, 320, -250, 1.32], [so - 0.02, 560, -130, 1.75], [tw - 0.25, 560, -130, 1.8], [tw + 0.1, 360, HY(0.9), 0.9], [it - 0.05, 350, HY(0.9), 0.9], [it - 0.03, VX - 10, -92, 2.5], [LE(4) + 0.7, VX - 10, -92, 2.6]], 0.5), t, long, 13), t, six, 8);
  const pose = t < so - 0.2 ? 'vikrambig' : t < tw - 0.15 ? 'vikramsure' : t < it ? 'vikramwheel' : 'vikramsure', at = VX - 40;
  const th = pop(t, make - 0.25) * (1 - pr(t, long - 0.62, long - 0.45, ei)), orbit = pr(t, make, long - 0.55, lin);
  return (
    <g>
      <Park t={t} v={v} fan={TH(t)} ticks={0.45} glow={bump(t, six - 0.05, six + 0.7)} dialQ={t > tw - 0.25 && t < it ? dial(t) : undefined} flips={[six]} wheel={(TH(t) - 30) * 6} mast
        back={<BigDuck t={t} p={pr(t, big - 0.12, big + 0.45, back)} x={VX + 420} />}
        mid={<>
          <Bijli t={t} x={bx} y={by} lid={t > it ? 0.2 : 0.5} lx={t > make ? 0.8 : -0.3} ly={0.2} sq={0.16 * bump(t, long, long + 0.3)} mood={t > long - 0.05 && t < long + 0.7 ? 'wide' : 'calm'} />
          {t > long - 0.05 && <><Ring t={t} a={long} x={tip(300, 30)[0]} y={tip(300, 30)[1]} r={120} />{t < long + 0.5 && [0, 1, 2, 3, 4, 5].map((i) => { const p = cl((t - long) / 0.45), a = i * 60 * D; return <Spark key={i} x={260 + Math.cos(a) * 130 * eo(p)} y={-150 + Math.sin(a) * 130 * eo(p)} r={26 * (1 - p)} c="#fffbe0" />; })}</>}
        </>}
        front={<>
          <Kid t={t} id={pose as any} x={pose === 'vikramwheel' ? VX : at} y={88} flip={pose === 'vikramwheel'} mood={t < big ? 'happy' : t < so ? 'laugh' : t < tw ? 'happy2' : t < it ? 'laugh' : 'sly'} was={t < so ? 'happy' : undefined} since={big} lx={pose === 'vikramsure' ? -0.2 : 0} lean={2 * sn(t, 1.7)} dip={0.05 * bump(t, big - 0.1, big + 0.3) + 0.04 * bump(t, tw, tw + 0.4)} />
          {th > 0 && (
            <g transform={`translate(${at - 70} -335) scale(${th * 0.98})`} strokeLinejoin="round" strokeLinecap="round">
              {[[58, 152, 9], [44, 124, 14]].map(([x, y, r]) => <circle key={y} cx={x} cy={y} r={r} fill="#fff" stroke={INK} strokeWidth={4} />)}
              <path d="M-150 70C-230 80 -250 -10 -190 -32C-220 -100 -120 -140 -78 -104C-50 -160 60 -156 84 -106C130 -140 220 -96 192 -30C246 -8 226 82 150 70C120 104 40 100 20 76C-20 104 -110 104 -150 70Z" fill="#fffef8" stroke={INK} strokeWidth={5} />
              {/* he means it: a slide all the way round the Moon */}
              <g transform="translate(58 -4) scale(0.86)"><Glow x={0} y={0} r={90} c="#fff3b8" o={0.8} /><circle r={42} fill="#fbeeb9" stroke={INK} strokeWidth={4} /><circle cx={-13} cy={-12} r={8} fill="#e6d291" /><circle cx={14} cy={12} r={11} fill="#e6d291" /><circle cx={16} cy={-18} r={5} fill="#e6d291" />
                {(() => { const N = 60, q = [...Array(N + 1)].map((_, i) => { const u = i / N, a = u < 0.3 ? null : ((u - 0.3) / 0.7) * 330 - 130; if (a === null) return [mix(-220, -42, u / 0.3), mix(76, -45, u / 0.3)]; return [Math.cos(a * D) * 62, Math.sin(a * D) * 62]; }), n = Math.max(1, Math.round(N * cl(orbit * 1.35))), d = 'M' + q.slice(0, n + 1).map((z) => z.map((e) => e.toFixed(1)).join(' ')).join('L'), e = q[n]; return <g fill="none"><path d={d} stroke={INK} strokeWidth={17} /><path d={d} stroke="#f2654e" strokeWidth={10} /><path d={d} stroke="#ffd96a" strokeWidth={3.5} strokeDasharray="10 9" /><g transform={`translate(${e[0]} ${e[1] - 20}) scale(0.26)`}><Bijli t={t} x={0} y={30} s={1} /></g></g>; })()}</g>
            </g>
          )}
        </>} />
      <Air t={t} />
    </g>
  );
};

/** Vikram's idea of a bath toy */
const BigDuck: React.FC<{t: number; p: number; x: number}> = ({t, p, x}) => p <= 0 ? null : <Duck t={t} x={x} y={mix(360, -8, p) + sn(t, 3) * 5} s={6} a={sn(t, 3.7) * 2} flip />;

/* 5  Bijli does not slide. She drops. Boing. Boing. Boing. Straight through the otter's sandcastle. "Again!" */
const S5: React.FC<T> = ({t}) => {
  const no = wd(5, 'not'), she = wd(5, 'She'), dr = wd(5, 'drops'), b = [1, 2, 3].map((n) => wd(5, 'Boing', n)), hit = wd(5, 'through') - 0.02, cas = wd(5, 'sandcastle'), fallIn = cas + 0.42, again = wd(5, 'Again');
  const [sx, sy] = seatAt(t), CX = -1520;
  const X = [130, -430, -760, -1080, CX, -1960], air = pr(t, no - 0.1, no + 0.35, eio);
  let x = mix(sx, X[0], air), y = sy - Math.sin(air * Math.PI) * 26, a = 0, sq = 0;
  if (t > dr) { const p = cl((t - dr) / (b[0] - dr)); x = mix(X[0], X[1], p); y = mix(sy, 20, p * p); }
  const legs: [number, number, number, number, number, number][] = [[b[0], b[1], X[1], X[2], 20, 120], [b[1], b[2], X[2], X[3], 20, 150], [b[2], hit, X[3], X[4], 20, 120], [hit, hit + 0.75, X[4], X[5], 34, 90]];
  for (const [u, w, x0, x1, y0, h] of legs) if (t >= u) { const p = cl((t - u) / (w - u)); x = mix(x0, x1, p); y = mix(y0, u === b[2] ? 34 : 20, p) - Math.sin(p * Math.PI) * h; a = -18 * Math.sin(p * Math.PI * 2) * (p < 1 ? 1 : 0); }
  for (const q of b) sq += 0.34 * bump(t, q - 0.05, q + 0.16); sq -= 0.16 * bump(t, dr + 0.2, b[0]);
  const v = knock(knock(knock(fly(t, [[L(5) - 0.4, 250, -500, 1.5], [no + 0.35, 150, -560, 1.75], [dr, 140, -575, 1.95], [dr + 0.35, 90, -420, 1.35], [b[0], -430, -110, 1.3], [b[1], -760, -110, 1.3], [b[2], -1080, -110, 1.3], [hit, -1480, -110, 1.35], [cas, -1530, -90, 1.7], [fallIn + 0.3, -1560, -76, 1.95], [LE(5) + 0.7, -1590, -76, 2.05]], 0.4), t, b[0], 12), t, b[2], 12), t, hit, 18);
  const inAir = t > no + 0.3 && t < dr, lookUs = t > she + 0.02 && t < dr, passed = t > hit - 0.03, down = pr(t, fallIn, fallIn + 0.22, (z) => z * z), shake = bump(t, hit, hit + 0.5) * Math.sin(t * 60) * 0.02;
  return (
    <g>
      <Park t={t} v={v} fan={60} wheel={180} mast
        mid={t < dr + 0.45 && <Bijli t={t} x={x} y={y} mood={inAir ? 'wide' : 'calm'} lx={lookUs ? 0 : 0} ly={lookUs ? 0 : inAir ? 1 : 0.6} lid={0.4} ears={pr(t, dr, dr + 0.2)} reach={pr(t, dr, dr + 0.15)} sq={sq} kick={inAir ? 0.4 : 1} hy={inAir && !lookUs ? 8 : 0} />}
        front={<>
          {b.map((q, i) => <Splash key={i} t={t} a={q - 0.02} x={X[i + 1]} y={WY} big={92} n={12} d={0.6} />)}
          {passed && t < fallIn + 0.25 ? null : null}
          <Castle t={t} x={CX} y={50} k={2} hole={passed ? 1 : 0} sx={1 + shake} sy={(1 + shake) * (1 - down * 0.86)} />
          {down > 0.75 && <Heap x={CX} y={54} w={300} h={64} />}
          <Puff t={t} a={hit - 0.02} x={CX} y={0} r={190} n={22} /><Puff t={t} a={fallIn + 0.12} x={CX} y={30} r={150} n={18} />
          <Otter t={t} x={-1700} y={76} s={1.15} mood={t < b[1] ? 'joy' : t < hit + 0.35 ? 'shock' : t < again ? 'cross' : 'cross'} lx={t < hit ? 0.9 : t < cas ? 0.6 : 0} ly={t < cas && t > hit ? -0.2 : 0} l={[-26, -30]} r={t < b[2] ? [30, -34] : [28, -30]} sq={0.12 * bump(t, hit, hit + 0.25)} />
          {t > dr + 0.45 && t < hit + 0.7 && <Bijli t={t} x={x} y={y + 24} a={a} sq={sq} lid={0.45} lx={-0.5} ly={0} fwd={0.9} />}
          {/* she comes up out of the sand, chewing */}
          <Puff t={t} a={again - 0.32} x={-1860} y={52} r={90} n={12} />
          {t > again - 0.35 && <g><clipPath id="s5sand"><rect x={-2100} y={-400} width={500} height={462} /></clipPath><g clipPath="url(#s5sand)"><Bijli t={t} x={-1860} y={mix(290, 172, pop(t, again - 0.32, 0.4))} say={bump(t, again - 0.03, again + 0.42)} lx={0.7} lid={0.45} /></g><Heap x={-1860} y={72} w={230} h={30} /></g>}
        </>} />
      <Air t={t} />
    </g>
  );
};

/* 6  "Four times as long! So, four times the angle!" Up it goes. Less than ninety degrees is an acute angle. */
const turnOf = (t: number) => (TH(t) - 30) * 6;
const S6: React.FC<T> = ({t}) => {
  const tm = wd(6, 'times'), long = wd(6, 'long'), so = wd(6, 'So') - 0.15, four = wd(6, 'four', 2), up = wd(6, 'Up'), less = wd(6, 'Less'), ac = wd(6, 'acute'), sit = pop(t, long + 0.12, 0.4), [bx, by] = seatAt(t);
  const v = knock(knock(fly(t, [[L(6) - 0.4, 500, -330, 0.9], [long, 580, -330, 0.86], [so - 0.05, 580, -330, 0.88], [so - 0.03, VX - 10, -92, 2.5], [up - 0.2, VX - 10, -92, 2.6], [up - 0.18, 365, HY(1.2), 1.2], [less, 360, HY(1.23), 1.23], [less + 0.6, 360, HY(1.23), 1.23], [ac - 0.1, ...TALL], [LE(6) + 0.7, ...TALL]], 0.4), t, tm, 13), t, long, 15);
  const pose = t < so ? 'vikrambig' : t < up - 0.25 ? 'vikramsure' : 'vikramwheel';
  return (
    <g>
      <Park t={t} v={v} fan={TH(t)} ticks={0.45} glow={bump(t, ac, ac + 0.7)} dialQ={t > up - 0.18 ? dial(t) : undefined} wheel={turnOf(t)} mast
        back={t < up && <BigDuck t={t} p={1} x={VX + 420} />}
        mid={<>
          {t > long + 0.1 && <Bijli t={t} x={bx} y={by - (1 - sit) * 260} sq={0.2 * bump(t, long + 0.3, long + 0.6)} lid={0.5} lx={-0.4} ly={0.3} />}
          {[[tm, 600], [long, 900]].map(([a, l]) => { const [x, y] = tip(l, 30); return <g key={a}><Ring t={t} a={a} x={x} y={y} r={130} />{t > a && t < a + 0.45 && [0, 1, 2, 3, 4, 5].map((i) => { const p = cl((t - a) / 0.45), g = i * 60 * D; return <Spark key={i} x={x + Math.cos(g) * 140 * eo(p)} y={y + Math.sin(g) * 140 * eo(p)} r={28 * (1 - p)} c="#fffbe0" />; })}</g>; })}
        </>}
        swim={<><Raft t={t} x={-600} y={WY - 2} /><Castle t={t} x={-650} y={WY - 10 + sn(t, 3) * 3} k={3} s={0.9} sy={pr(t, L(6), ac)} /><Otter t={t} x={-510} y={WY - 10 + sn(t, 3) * 3} mood="joy" flip r={[mix(40, 54, Math.max(0, sn(t, 0.5))), -60]} /></>}
        front={<>
          <Pennant t={t} a={ac - 0.12} b={LE(6) + 0.3} c="#e4583f">acute angle</Pennant>
          <Kid t={t} id={pose as any} x={pose === 'vikramwheel' ? VX : VX - 40} y={88} flip={pose === 'vikramwheel'} mood={pose === 'vikramsure' ? 'happy' : 'laugh'} lx={pose === 'vikramsure' ? 0 : 0.4} lean={2.4 * sn(t, 1.1)} dip={0.05 * bump(t, long - 0.1, long + 0.3) + 0.04 * bump(t, four - 0.05, four + 0.3)} />
          {t > up && t < ac - 0.3 && <Snail t={t} x={255} y={82} s={0.8} flip v={cl(0.3 + (TH(t) - 30) / 110)} />}
        </>} />
      <Air t={t} />
    </g>
  );
};

/* 7  Ninety is a right angle. Stop, Vikram! He does not. A hundred and twenty. Wider than a right angle, but not a straight line. An obtuse angle. */
const S7: React.FC<T> = ({t}) => {
  const nin = wd(7, 'Ninety'), ri = wd(7, 'right'), stop = wd(7, 'Stop'), he = wd(7, 'He'), hun = wd(7, 'hundred'), tw = wd(7, 'twenty'), wi = wd(7, 'Wider'), r2 = wd(7, 'right', 2), st = wd(7, 'straight'), ob = wd(7, 'obtuse'), [bx, by] = seatAt(t), sees = ob + 0.45;
  const v = knock(fly(t, [[L(7) - 0.4, ...TALL], [stop - 0.55, ...TALL], [stop - 0.35, 430, HY(1.24), 1.24], [he - 0.05, 430, HY(1.3), 1.3], [he - 0.03, VX - 15, -92, 2.36], [hun + 0.1, VX - 15, -92, 2.42], [hun + 0.12, ...TALL], [wi - 0.25, ...WIDE], [r2 - 0.1, 106, HY(1.72), 1.72], [st + 0.75, 106, HY(1.74), 1.74], [ob - 0.1, ...WIDE], [LE(7) + 0.7, ...WIDE]], 0.4), t, nin, 8);
  const sq = pop(t, ri - 0.1) * (1 - pr(t, stop - 0.3, stop)), ghost = pr(t, r2 - 0.25, r2 + 0.1) * (1 - pr(t, ob - 0.3, ob)), line = pr(t, st - 0.35, st + 0.25) * (1 - pr(t, ob - 0.3, ob));
  return (
    <g>
      <Park t={t} v={v} fan={TH(t)} ticks={0.45} glow={Math.max(bump(t, nin, nin + 0.8), bump(t, ob - 0.1, ob + 0.8))} dialQ={dial(t)} wheel={turnOf(t)} mast
        mid={<>
          <Bijli t={t} x={bx} y={by} lid={t > tw ? 0.3 : 0.5} lx={t > tw ? -0.5 : 0.1} ly={0.5} tilt={bump(t, nin, nin + 0.6) * 5} hy={bump(t, stop + 0.2, tw) * 4} />
          {sq > 0 && <path d="M46 0V-46H0" fill="none" stroke="#c2410c" strokeWidth={9} strokeLinejoin="miter" transform={`scale(${sq})`} />}
          {ghost > 0 && <g opacity={ghost}><path d="M0 0V-300" stroke="#fff" strokeWidth={13} strokeLinecap="round" /><path d="M0 0V-300" stroke="#c2410c" strokeWidth={7} strokeDasharray="20 13" strokeLinecap="round" /><path d="M46 0V-46H0" fill="none" stroke="#c2410c" strokeWidth={8} /></g>}
          {line > 0 && <g opacity={cl(line * 3)}><path d={`M0 0H${-300 * line}`} stroke="#fff" strokeWidth={13} strokeLinecap="round" /><path d={`M0 0H${-300 * line}`} stroke="#3a55c4" strokeWidth={7} strokeDasharray="20 13" strokeLinecap="round" /><path d={`M0 0H${300 * line}`} stroke="#3a55c4" strokeWidth={7} strokeLinecap="round" /></g>}
        </>}
        swim={<><Raft t={t} x={-600} y={WY - 2} /><Castle t={t} x={-650} y={WY - 10 + sn(t, 3) * 3} k={3} s={0.9} /><Otter t={t} x={-510} y={WY - 10 + sn(t, 3) * 3} mood={t > hun ? 'shock' : 'joy'} lx={-0.2} ly={t > hun ? -0.9 : 0.2} r={t > hun ? [28, -46] : [34, -50]} /></>}
        front={<>
          <Pennant t={t} a={ri - 0.12} b={stop - 0.3} c="#3a7fc4">right angle</Pennant>
          <Pennant t={t} a={ob - 0.12} b={LE(7) + 0.28} c="#8a4fc0">obtuse angle</Pennant>
          <Kid t={t} id={t > sees ? 'vikramoops' : 'vikramwheel'} x={t > sees ? VX - 30 : VX} y={88} flip={t < sees} mood={t > sees ? 'shock' : 'laugh'} lx={t > sees ? -0.8 : 0.6} ly={t > sees ? -0.7 : 0} lean={t > sees ? 0 : 3 * sn(t, 0.9)} dip={0.09 * bump(t, sees, sees + 0.3)} />
          {t > stop - 0.4 && t < wi && <Kid t={t} id="sanaalarm" x={430} y={96} flip mood="shock" lx={-0.5} ly={-0.6} lean={-3 * bump(t, stop - 0.1, stop + 0.4)} dip={0.06 * bump(t, stop - 0.15, stop + 0.25)} />}
          {t > he && t < tw && [0, 1].map((i) => { const p = ((t - he) * 0.8 + i * 0.5) % 1; return <g key={i} transform={`translate(${VX + 60 + p * 50} ${-150 - p * 70}) rotate(${sn(t, 0.8, i) * 14})`} opacity={bump(p, 0, 1)}><path d="M0 0V-34L22 -40V-6" fill="none" stroke={INK} strokeWidth={5} /><ellipse cx={-6} cy={0} rx={9} ry={7} fill={INK} /><ellipse cx={16} cy={-6} rx={9} ry={7} fill={INK} /></g>; })}
        </>} />
      <Air t={t} />
    </g>
  );
};

/* 8  Bijli looks down. The otter, with a new castle, looks up. Quick, nobody say the word. */
const S8: React.FC<T> = ({t}) => {
  const dn = wd(8, 'down'), ott = wd(8, 'otter'), up = wd(8, 'up'), qk = wd(8, 'Quick'), no = wd(8, 'nobody'), say = wd(8, 'say'), [bx, by] = seatAt(t), bob = sn(t, 3) * 3;
  const v = fly(t, [[L(8) - 0.4, bx + 30, by - 90, 2.3], [dn, bx + 20, by - 80, 2.55], [dn + 0.35, bx, by - 60, 2.5], [ott - 0.1, -590, -60, 1.9], [up - 0.15, -585, -66, 2.05], [up + 0.25, -585, -70, 2.05], [qk - 0.35, -480, -470, 0.61], [qk + 0.4, -480, -468, 0.62], [no - 0.02, -560, -58, 2.15], [LE(8) + 0.75, -548, -58, 2.45]], 0.3);
  const shade = pr(t, ott - 0.2, ott + 0.5), leaf = pop(t, say - 0.12, 0.4), lh: P = [mix(34, 20, leaf), mix(-40, -104, leaf)];
  return (
    <g>
      <Park t={t} v={v} fan={120} ticks={0.4} dialQ={t > qk - 0.2 && t < no - 0.03 ? '120°' : undefined} wheel={540} mast
        mid={<Bijli t={t} x={bx} y={by} lid={0.3} lx={0.1} ly={t > dn - 0.1 ? 0.95 : 0.2} hy={12 * pr(t, dn - 0.15, dn + 0.15)} mood={t > dn - 0.05 && t < dn + 0.4 ? 'wide' : 'calm'} kick={1.3} />}
        swim={<><Raft t={t} x={-600} y={WY - 2} /><g style={{filter: `brightness(${1 - 0.3 * shade}) saturate(${1 - 0.15 * shade})`}}><Castle t={t} x={-650} y={WY - 10 + bob} k={3} s={0.9} />
          <Otter t={t} x={-510} y={WY - 10 + bob} mood="shock" lx={t > no + 0.2 && t < say - 0.1 ? 0 : -0.15} ly={t > no + 0.2 && t < say - 0.1 ? 0 : t > up - 0.15 ? -1 : 0} tilt={t > up - 0.15 ? -6 : 0} r={lh} sq={0.08 * pr(t, say, say + 0.2) + 0.012 * Math.sin(t * 55) * pr(t, no, say)} />
          {leaf > 0 && <Leaf x={-510 + 20 * 1} y={WY - 10 + bob - 100} s={leaf * 0.95} a={sn(t, 1.2) * 4} />}</g>
</>}
        front={<>
          {/* her shadow lies on the water, horns and all */}
          <g opacity={0.34 * shade} fill="#1d3f78" transform="translate(-600 112)"><ellipse rx={196 * shade} ry={32 * shade} /><path d="M-60 24Q-150 40 -128 84Q-108 50 -40 42ZM60 24Q150 40 128 84Q108 50 40 42Z" /><ellipse cy={34} rx={62} ry={26} /></g>
          <Kid t={t} id="vikramoops" x={VX - 30} y={88} mood="shock" lx={-0.8} ly={-0.6} />
          <Kid t={t} id="sanaalarm" x={VX - 330} y={96} flip mood="worry" lx={-0.5} ly={-0.6} />
        </>} />
      <Air t={t} />
    </g>
  );
};

/* 9  "Again!" Splash! Where did the water go? Wait for it. Ah. There it is. */
const S9: React.FC<T> = ({t}) => {
  const ag = wd(9, 'Again'), go = ag + 0.36, spl = wd(9, 'Splash'), wh = wd(9, 'Where'), wt = wd(9, 'Wait'), ah = wd(9, 'Ah'), th = wd(9, 'There'), [bx, by] = seatAt(t);
  const p = cl((t - go) / (spl - go)), fy = by - 40 * Math.sin(cl(p * 4) * Math.PI) + (30 - by) * p * p;
  const land = ah + 0.5, fall = pr(t, ah + 0.02, land, (x) => x * x), dry = t > spl + 0.08 && t < land, level = t < spl + 0.08 ? 1 : dry ? 0 : pr(t, land - 0.05, land + 0.35, back);
  const v = knock(knock(fly(t, t < spl ? [[L(9) - 0.4, bx, by - 118, 2.5], [ag + 0.3, bx, by - 118, 2.9], [go + 0.1, bx, by - 60, 1.9], [spl, -620, -140, 1.15]] : [[spl, -660, -150, 1.02], [wh, -680, 150, 1.45], [wt - 0.2, -680, 170, 1.55], [wt + 0.4, -640, 160, 1.7], [ah - 0.1, -640, 120, 1.6], [ah + 0.35, -690, -150, 0.95], [LE(9) + 0.7, -690, -110, 1.02]], 0.3), t, spl, 34, 0.7), t, land, 30, 0.7);
  const white = t < spl ? 0 : 1 - pr(t, spl + 0.26, spl + 0.5), say = bump(t, ag - 0.03, ag + 0.42), DX = -830;
  const surf = -760, sy = mix(-1000, 0, fall);
  return (
    <g>
      <Park t={t} v={v} level={level} amp={t > land ? mix(26, 5, pr(t, land, land + 1.2)) : 3} fan={120} wheel={540}
        mid={t < spl && <Bijli t={t} x={bx} y={fy} say={say} lid={0.45} fwd={pr(t, go, go + 0.2)} reach={pr(t, go, go + 0.2)} ears={pr(t, go, go + 0.3)} sq={0.2 * bump(t, go - 0.2, go + 0.05) - 0.14 * bump(t, go + 0.1, spl)} ly={p > 0 ? 0.6 : 0} mood={p > 0.5 ? 'joy' : 'calm'} />}
        swim={<>
          {t < spl && <><Raft t={t} x={-600} y={WY - 2} /><Castle t={t} x={-650} y={WY - 10 + sn(t, 3) * 3} k={3} s={0.9} /><Otter t={t} x={-510} y={WY - 10 + sn(t, 3) * 3} mood="shock" ly={-1} r={[20, -104]} /><Leaf x={-490} y={WY - 110 + sn(t, 3) * 3} s={0.95} /></>}
          {/* nobody moves. One drop falls. */}
          {dry && <>
            <Duck t={t} x={DX} y={FLOOR - 2} s={1.15} a={bump(t, wh + 0.55, wh + 0.75) * -7} />
            <Bijli t={t} x={-620} y={FLOOR - 34} fwd={0.7} lid={0.45} lx={t < wt ? (t > wh + 0.5 ? -0.8 : 0) : 0} ly={t > wt + 0.1 ? -1 : 0} hy={t > wt + 0.1 ? -8 : 0} tilt={t > wt + 0.1 ? -4 : 0} kick={0.2} mood={t > ah - 0.05 ? 'wide' : 'calm'} />
            <Heap x={-430} y={FLOOR + 6} w={170} h={36} />
            {[0, 1].map((i) => { const q = cl((t - wh - 0.12 - i * 0.62) / 0.4); return q > 0 && q < 1 && <circle key={i} cx={DX + 40 + i * 60} cy={mix(-60, FLOOR - 6, q * q)} r={8} fill="#8fe0f0" stroke="#2f8fb8" strokeWidth={2.4} />; })}
          </>}
          {t >= land && <>
            <Bijli t={t} x={-560} y={mix(260, 120, pop(t, land + 0.12, 0.5)) + sn(t, 2) * 5} lid={0.5} lx={-0.7} />
            <Duck t={t} x={-960} y={WY + 2 + sn(t, 1.4) * 9} a={sn(t, 1.1) * 12} />
          </>}
        </>}
        front={<>
          {/* and here it comes back, with somebody on top */}
          {t > ah - 0.02 && t < land + 0.1 && (
            <g transform={`translate(0 ${sy})`}>
              <path d={`M-1290 -260${[...Array(11)].map((_, i) => `Q${-1245 + i * 98} ${-330 + (i % 2) * 40} ${-1196 + i * 98} ${-260}`).join('')}L-250 180${[...Array(9)].map((_, i) => `Q${-300 - i * 116} ${260 + (i % 2) * 46 + 14 * Math.sin(t * 20 + i)} ${-366 - i * 116} 180`).join('')}Z`} fill="url(#cDeep)" stroke={INK} strokeWidth={6} strokeLinejoin="round" opacity={0.96} />
              <path d="M-1230 -230Q-1000 -270 -780 -230T-330 -236" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.85} />
              {[...Array(14)].map((_, i) => <circle key={i} cx={-1220 + rnd(i) * 900} cy={-150 + rnd(i * 3) * 270} r={8 + rnd(i * 5) * 16} fill="none" stroke="#e8feff" strokeWidth={4} opacity={0.7} />)}
            </g>
          )}
          {t > ah - 0.02 && (() => { const y = t < land ? sy - 262 : mix(-262, WY - 14, pop(t, land, 0.5)) + sn(t, 1.6) * 6; return <g><g transform={`translate(${surf} ${y}) rotate(${sn(t, 1.3) * 6})`}><path d="M-86 0Q-70 -16 0 -12Q70 -16 96 -10Q70 14 0 12Q-60 14 -86 0Z" fill="url(#cP0)" stroke={INK} strokeWidth={4.5} /><path d="M-50 -3Q10 -8 62 -6" stroke="#ffe08a" strokeWidth={6} strokeLinecap="round" fill="none" /></g><Otter t={t} x={surf} y={y - 6} s={1.15} shadow={false} mood={t > th + 0.35 ? 'cross' : 'shock'} l={[-46, -66 + sn(t, 0.5) * 8]} r={[46, -66 - sn(t, 0.5) * 8]} lx={t > th + 0.35 ? 0 : 0.4} ly={t < land ? 0.7 : 0} a={sn(t, 1.3) * 6} /></g>; })()}
          {[-1, -0.4, 0.3, 0.9].map((q, i) => <Splash key={i} t={t} a={land - 0.02 + i * 0.03} x={-750 + q * 380} y={WY} big={210} n={14} d={0.95} />)}
        </>} />
      {t > spl - 0.02 && t < spl + 0.9 && (
        <g>
          <rect width={1920} height={1080} fill="#f4feff" opacity={white} />
          {[1.25, 0.9, 0.55].map((m, j) => { const q = eo(cl((t - spl) / 0.6)), N = 15; return <path key={m} opacity={white} d={`M${[...Array(N * 2)].map((_, i) => { const g = (i / (N * 2)) * 6.283 + j * 0.13, R = (i % 2 ? 330 : 620 + 330 * rnd(i * 3 + j)) * m * (0.45 + 0.75 * q); return `${(960 + Math.cos(g) * R * 1.35).toFixed(0)} ${(600 + Math.sin(g) * R).toFixed(0)}`; }).join('L')}Z`} fill={['#7fdcee', '#b9f1fa', '#ffffff'][j]} stroke="#3fb0d2" strokeWidth={j < 2 ? 9 : 0} strokeLinejoin="round" />; })}
          {[...Array(26)].map((_, i) => { const q = cl((t - spl) / 0.85), g = rnd(i * 3) * 6.28, R = (260 + rnd(i) * 1100) * eo(q); return <circle key={i} cx={960 + Math.cos(g) * R} cy={620 + Math.sin(g) * R * 0.8 + q * q * 500} r={(24 + rnd(i * 7) * 80) * (1 - q)} fill={i % 3 ? '#8fe3f2' : '#d6f8ff'} stroke="#3fb0d2" strokeWidth={5} />; })}
        </g>
      )}
      <Air t={t} n={dry ? 6 : 22} />
    </g>
  );
};

/* ---- the table: lines 10, 11, 14, 15 ---- */
const Table: React.FC<{v: View; blur?: number; children: any}> = ({v, blur = 0, children}) => {
  const z = Math.max(1.02, v.z), cx = 960 + cl(v.cx - 960, -(1050 - 960 / z), 1050 - 960 / z), cy = 540 + cl(v.cy - 540, -(588 - 540 / z), 588 - 540 / z);
  return <g transform={`translate(960 540) scale(${z}) translate(${-cx} ${-cy})`}>{blur < 1 && <Pic id="table" x={-96} y={-54} w={2112} />}{blur > 0 && <Pic id="table_blur" x={-96} y={-54} w={2112} op={blur} />}{children}</g>;
};
/** what stands behind the table: cut off by the table's back edge */
const Behind: React.FC<{children: any}> = ({children}) => <g><clipPath id="tb"><rect x={-96} y={-54} width={2112} height={956} /></clipPath><g clipPath="url(#tb)">{children}</g></g>;
const O: P = [640, 846], SH = 280; // the corner on Sana's paper, and the length of the little slide on it
const PENCIL = '#2f3550', OTX = 1400, OTS = 2.35;
/** the way of the ground line: straight, but up one side of the otter and down the other. How long it is along x stays the same */
const road = (len: number) => {
  const q: P[] = [[0, 0]], w = 88, top = -146;
  const hump = (x: number) => { const u = (x - (OTX - O[0])) / w; return Math.abs(u) >= 1 ? 0 : top * Math.pow(1 - Math.pow(Math.abs(u), 3), 0.45); };
  for (let x = 0; x <= len; x += 4) q.push([x, hump(x)]);
  return q;
};
const pathOf = (q: P[]) => 'M' + q.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L');
const Paper: React.FC<{t: number}> = ({t}) => (
  <g strokeLinejoin="round"><path d="M548 522L1052 514L1060 884L540 888Z" transform="translate(9 12)" fill="#8a7a63" opacity={0.25} /><path d="M548 522L1052 514L1060 884L540 888Z" fill="#fffefa" stroke="#b9ab92" strokeWidth={4} /><g stroke="#d5e6ee" strokeWidth={2.5}>{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M552 ${574 + i * 52}H1050`} />)}</g>
    {[[548, 522, -38], [1052, 514, 36]].map(([x, y, a]) => <rect key={x} x={-44} y={-15} width={88} height={30} fill="#ff9c86" opacity={0.92} transform={`translate(${x} ${y}) rotate(${a})`} />)}<g opacity={0}>{t}</g></g>
);
const Pencil: React.FC<{x: number; y: number; a?: number; t: number}> = ({x, y, a = 0, t}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeWidth={4} strokeLinejoin="round"><path d="M0 0L-13 -34H13Z" fill="#f6d9a8" /><path d="M0 0L-5 -13H5Z" fill={PENCIL} stroke="none" /><rect x={-13} y={-132} width={26} height={98} fill="url(#cP1)" /><path d="M-4 -130V-36" stroke="#fff3c0" strokeWidth={5} /><rect x={-13} y={-146} width={26} height={16} fill="url(#cSteel)" /><path d="M-13 -146V-160Q0 -172 13 -160V-146Z" fill="#ff8a86" />{[-1, 1].map((d) => <g key={d}><circle cx={d * 9} cy={-96} r={10} fill="#fffaf0" strokeWidth={3} /><circle cx={d * 9 + sn(t, 0.7) * 2} cy={-93} r={5} fill={INK} stroke="none" /></g>)}<path d="M-6 -76Q0 -68 6 -76" fill="none" strokeWidth={3} /></g>
);
const len10 = (t: number) => kf(t, [[wd(10, 'lines') - 0.1, SH], [wd(10, 'longer'), 380], [wd(10, 'Right') - 0.1, 400], [wd(10, 'paper') + 0.1, 560], [wd(10, 'over') + 0.05, 640], [wd(10, 'otter') + 0.1, SH * 4]], lin);
/** Sana's drawing; its corner is at 0,0 and never moves */
const Drawing: React.FC<{t: number; len: number; draw?: number; glow?: number; fanGlow?: number; num?: number; numX?: number}> = ({t, len, draw = 1, glow = 0, fanGlow = 0, num = 1, numX = 196}) => {
  const a = cl(draw * 2), b = cl(draw * 2 - 1), [ex, ey] = tip(len * b, 30), g = pathOf(road(len * a));
  return (
    <g transform={`translate(${O[0]} ${O[1]})`} strokeLinecap="round" strokeLinejoin="round" fill="none" data-arms={len}>
      {draw >= 1 && <Fan th={30} r={118} glow={fanGlow} o={pr(t, wd(10, 'Thirty') - 0.3, wd(10, 'Thirty') - 0.05)} />}
      {glow > 0 && <><path d={g} stroke="#ffb21e" strokeWidth={26} opacity={0.75 * glow} /><path d={`M0 0L${ex} ${ey}`} stroke="#ffb21e" strokeWidth={26} opacity={0.75 * glow} /></>}
      <path d={g} stroke={PENCIL} strokeWidth={9} />{b > 0 && <path d={`M0 0L${ex} ${ey}`} stroke={PENCIL} strokeWidth={9} />}<circle r={8} fill={PENCIL} />
      {num > 0 && <g transform={`translate(${numX} ${-18 - (numX - 196) * 0.24}) scale(${num})`} data-num="30°"><Txt x={0} y={0} s={58} c={PENCIL}>30°</Txt></g>}
    </g>
  );
};

/* 10  So Sana draws the little slide. Thirty degrees. Then she makes both lines longer. Right off the paper, and over the otter. */
const S10: React.FC<T> = ({t}) => {
  const dr = wd(10, 'draws'), lit = wd(10, 'little'), sl = wd(10, 'slide'), th = wd(10, 'Thirty'), lo = wd(10, 'lines') - 0.1, off = wd(10, 'Right'), ov = wd(10, 'over'), ot = wd(10, 'otter');
  const v = fly(t, [[L(10) - 0.4, 800, 615, 1.18], [dr - 0.1, 800, 615, 1.22], [dr - 0.08, 850, 740, 2.1], [th - 0.22, 850, 740, 2.2], [th - 0.2, 790, 625, 1.2], [wd(10, 'she'), 790, 625, 1.22], [wd(10, 'longer'), 805, 620, 1.18], [off + 0.3, 895, 585, 1.07], [ov, 900, 585, 1.07], [LE(10) + 0.7, 900, 590, 1.07]], 0.5);
  const draw = kf(t, [[dr - 0.05, 0], [lit + 0.12, 0.5], [sl + 0.25, 1]], lin), len = len10(t), b = cl(draw * 2 - 1);
  const pg = road(len).pop()!, tipU: P = draw < 0.5 ? [draw * 2 * SH, 0] : tip(SH * b, 30), run = t > lo;
  const hum = road(len).slice(-1)[0][1], over = len > OTX - O[0] - 78;
  return (
    <g>
      <Paint />
      <Table v={v}>
        <Behind>{t > th - 0.2 && <Kid t={t} id="sanashow" x={246} y={1290} gh={1010} shadow={false} flip mood={t > off ? 'happy' : 'happy2'} was="happy2" since={off} lx={0.8} ly={0.2} seed={0.3} />}</Behind>
        {t > th - 0.2 && <Tray />}
        <Paper t={t} />
        <Drawing t={t} len={len} draw={draw} num={pop(t, th)} fanGlow={bump(t, th - 0.05, th + 0.7)} />
        <Otter t={t} x={OTX} y={968} s={OTS} mood={t > ov + 0.2 ? 'shock' : 'calm'} lx={over ? cl((O[0] + len - OTX) / 90, -1, 1) : -0.9} ly={over ? cl(hum / 120, -1, 0) : 0} l={[-30, -26]} r={[30, -26]} sq={over ? 0.03 * Math.sin(t * 40) : 0} goggles={false} />
        <Glass x={1480} y={972} />
        {/* the lines again, over the otter */}
        {over && <g transform={`translate(${O[0]} ${O[1]})`}><path d={pathOf(road(len).filter(([x]) => x > OTX - O[0] - 110))} fill="none" stroke={PENCIL} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></g>}
        {/* she sets the point of her pencil exactly on the corner */}
        {t < dr - 0.09 && <g><clipPath id="s10t"><rect x={0} y={0} width={1920} height={903} /></clipPath><g clipPath="url(#s10t)"><Kid t={t} id="sanadraw" x={562} y={1202} gh={1010} shadow={false} mood="happy2" lx={0.5} ly={0.9} seed={0.3} /></g></g>}
        {draw > 0 && draw < 1 && <Pencil t={t} x={O[0] + tipU[0]} y={O[1] + tipU[1]} a={24 + Math.sin(t * 34) * 3} />}
        {run && len < SH * 4 && <><Pencil t={t} x={O[0] + pg[0]} y={O[1] + pg[1]} a={48 + Math.sin(t * 38) * 5} /><Pencil t={t} x={O[0] + tip(len, 30)[0]} y={O[1] + tip(len, 30)[1]} a={20 + Math.sin(t * 33) * 5} /></>}
      </Table>
      <Air t={t} />
    </g>
  );
};
/** the jug and the tray of the painting, in front of whoever stands behind the table */
const Tray: React.FC = () => <g><clipPath id="tray"><path d="M206 800Q212 790 262 790Q300 790 305 796L299 850Q312 890 312 940L320 884Q350 878 380 884L374 962Q420 970 410 985Q290 1010 160 985Q150 965 206 958Q194 920 203 884Q188 902 176 874Q164 826 180 814Q196 808 209 816Z" /></clipPath><g clipPath="url(#tray)"><Pic id="table" x={-96} y={-54} w={2112} /></g></g>;
/** the otter's lemonade */
const Glass: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={4} strokeLinejoin="round"><path d="M-20 -64L-15 0H15L20 -64Z" fill="#fff" opacity={0.65} /><path d="M-18 -44L-15 0H15L18 -44Z" fill="#ffe27a" /><path d="M4 -50L18 -96" stroke="#f2654e" strokeWidth={6} /></g>;

/* 11  Still thirty! These lines are the arms of the angle. Longer arms do not open the corner any wider. */
const S11: React.FC<T> = ({t}) => {
  const still = wd(11, 'Still'), th = wd(11, 'thirty'), ar = wd(11, 'arms'), an = wd(11, 'angle'), lo = wd(11, 'Longer'), op = wd(11, 'open'), wi = wd(11, 'wider');
  const v = fly(t, [[L(11) - 0.4, 900, 590, 1.07], [still + 0.1, 790, 625, 1.2], [th + 0.55, 790, 625, 1.22], [ar - 0.1, 900, 585, 1.07], [an + 0.4, 900, 585, 1.07], [op, 790, 625, 1.2], [LE(11) + 0.7, 790, 625, 1.22]], 0.4);
  const drop = pr(t, still - 0.35, th - 0.05, (x) => x * x), pushing = t > lo;
  return (
    <g>
      <Paint />
      <Table v={v}>
        <Behind><Kid t={t} id="sanashow" x={246} y={1290} gh={1010} flip shadow={false} mood={t > th ? 'happy' : 'happy2'} was="happy2" since={th} lx={0.8} ly={0.2} seed={0.3} /></Behind>
        <Tray />
        <Paper t={t} />
        <Drawing t={t} len={SH * 4} glow={bump(t, ar - 0.15, an + 0.9)} fanGlow={Math.max(bump(t, th, th + 0.6), bump(t, wi - 0.3, wi + 0.8))} num={t > th - 0.02 ? 1 + 0.25 * bump(t, th, th + 0.4) : 1} numX={mix(196, 336, pr(t, L(11) - 0.2, still + 0.02, back))} />
        <Otter t={t} x={OTX} y={968} s={OTS} mood="cross" lx={t > ar && t < lo ? 0 : -0.8} l={[-30, -26]} r={[30, -26]} />
        <Glass x={1480} y={972} />
        <g transform={`translate(${O[0]} ${O[1]})`}><path d={pathOf(road(SH * 4).filter(([x]) => x > OTX - O[0] - 110))} fill="none" stroke={bump(t, ar - 0.15, an + 0.9) > 0.3 ? '#d9750a' : PENCIL} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></g>
        <Protractor x={O[0]} y={O[1] + mix(-760, 0, drop) - 8 * bump(t, th - 0.05, th + 0.12)} r={92 * 2.6} a={mix(14, 0, drop)} hot={t > th - 0.05 ? 30 : undefined} />
        {/* the snail tries to push the corner open. It does not open. */}
        {pushing && <g transform={`translate(${O[0]} ${O[1]}) rotate(-30)`}><g transform={`translate(${mix(560, 306, pr(t, lo, op))} -4)`}><g transform={`rotate(${30 * 0})`}><Snail t={t} x={0} y={0} s={1.15} flip v={0.3 + 0.3 * bump(t, op, wi + 0.8)} /></g></g></g>}
      </Table>
      <Air t={t} />
    </g>
  );
};

/* 12  So Vikram turns the long slide back to thirty. The same little protractor still fits. */
const S12: React.FC<T> = ({t}) => {
  const vk = wd(12, 'Vikram'), tu = wd(12, 'turns') - 0.05, th = wd(12, 'thirty'), same = wd(12, 'The', 2) - 0.1, pro = wd(12, 'protractor'), fits = wd(12, 'fits'), drop = pr(t, pro - 0.3, pro + 0.06, (x) => x * x);
  const v = fly(t, [[L(12) - 0.4, VX - 10, -92, 2.5], [tu, VX - 10, -92, 2.6], [tu + 0.02, ...WIDE], [same - 0.02, WIDE[0] + 20, WIDE[1] + 30, 0.64], [same, 84, HY(1.4), 1.4], [LE(12) + 0.7, 80, HY(1.45), 1.45]], 0.4);
  const turn = t > tu;
  return (
    <g>
      <Park t={t} v={v} fan={TH(t)} ticks={0.5} glow={Math.max(bump(t, th, th + 0.7), bump(t, fits - 0.05, fits + 0.7))} dialQ={t > tu ? dial(t) : undefined} flips={[th]} wheel={turnOf(t)} mast
        mid={t > same && <Protractor r={186} y={mix(-560, 0, drop) - 7 * bump(t, pro + 0.06, pro + 0.2)} a={mix(-10, 0, drop)} hot={t > fits - 0.1 ? 30 : undefined} />}
        swim={<><Duck t={t} x={-820} y={WY + 3 + sn(t, 2) * 4} a={sn(t, 2.4) * 5} /><Bijli t={t} x={-470} y={126 + sn(t, 2.4) * 4} lid={0.5} lx={0.7} ly={-0.4} /></>}
        front={<>
          <Kid t={t} id={turn && t < same ? 'vikramwheel' : 'vikramsorry'} x={t >= same ? 455 : turn ? VX : VX - 30} y={88} flip={turn && t < same} mood={t > fits ? 'happy' : turn ? 'happy2' : 'worry'} was="happy2" since={t > fits ? fits : 0} lx={t >= same ? -0.7 : turn ? 0.5 : 0} ly={t >= same ? 0.3 : 0} dip={0.05 * bump(t, vk, vk + 0.35)} lean={turn && t < same ? 2 * sn(t, 1.2) : 0} />
          {t > same - 0.01 && <Kid t={t} id="sanameasure" x={-240} y={90} mood={t > fits ? 'happy' : 'happy2'} was="happy2" since={fits} lx={0.8} ly={0.1} />}
          {t > same - 0.01 && <Snail t={t} x={310} y={86} s={0.8} flip v={0.42} />}
          {t > fits && <g>{[0, 1, 2, 3, 4].map((i) => { const p = cl((t - fits) / 0.7), g = (i * 36 + 18) * D; return <Spark key={i} x={Math.cos(g) * mix(196, 260, eo(p))} y={-Math.sin(g) * mix(196, 260, eo(p))} r={24 * Math.sin(p * Math.PI)} c="#ffffff" />; })}</g>}
        </>} />
      <Air t={t} />
    </g>
  );
};

/* 13  And down comes Bijli. Slowly. Smoothly. Past the palm trees. Even the otter forgets to be angry. */
const S13: React.FC<T> = ({t}) => {
  const go = wd(13, 'down'), sm = wd(13, 'Smoothly'), pa = wd(13, 'Past'), ev = wd(13, 'Even') - 0.1, ot = wd(13, 'otter'), an = wd(13, 'angry'), land = an - 0.25;
  const u = kf(t, [[go - 0.1, 0], [go + 1.2, 0.09], [land - 0.5, 1]], (x) => x), e = t < go + 1.2 ? 0.09 * Math.pow(cl((t - go + 0.1) / 1.3), 2) : u, [px, py] = tip(1200 * (1 - e), 30), off = pr(t, land - 0.5, land, lin);
  const bx = off > 0 ? mix(0, -480, off) : px, by = off > 0 ? mix(-34, 60, off * off) - Math.sin(off * Math.PI) * 30 : py - 40, wet = pr(t, land - 0.02, land + 0.5, eo), rock = sn(t, 3.6) * 2;
  const v = fly(t, [[L(13) - 0.4, 330, HY(0.72) + 30, 0.72], [go + 0.3, 380, HY(0.72) + 26, 0.72], [wd(13, 'Slowly'), 900, -580, 1.35], [sm, 700, -480, 1.4], [pa + 0.4, 420, -330, 1.3], [ev, 60, -200, 0.98], [ot, -590, HY(0.95) + 10, 0.95], [LE(13) + 0.7, -620, HY(0.98) + 10, 0.98]], 0.5);
  const stopPaw = t > ot - 0.15, OX = -1010;
  return (
    <g>
      <Park t={t} v={v} fan={30} ticks={0.4} dialQ={t > wd(13, 'Slowly') - 0.6 && t < ev + 0.25 ? undefined : '30°'} wheel={0} mast
        back={<><Palm t={t} x={760} h={650} seed={0.4} bend={-50} s={1.05} /><Palm t={t} x={250} h={470} seed={0.9} bend={36} s={0.95} /></>}
        mid={<>
          {off <= 0 && <Bijli t={t} x={px} y={by} a={-14 + rock} fwd={1} ears={0.85 + 0.15 * sn(t, 0.5)} lid={0.56} mood={t > sm && t < ev ? 'joy' : 'calm'} lx={-0.5} />}
          {off <= 0 && t > go + 0.4 && [0, 1, 2].map((i) => <path key={i} d={`M${px + 110 + i * 40} ${py - 120 - i * 26}q46 -34 92 -20`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.65} />)}
        </>}
        swim={<>
          <Isle x={OX + 20} w={280} />
          <Castle t={t} x={OX - 60} y={30} k={4} s={0.82} />
          {/* a shell for the topmost place: the paw stops in the air */}
          {(() => { const w = stopPaw ? 0 : Math.max(0, sn(t, 0.7)), hx = stopPaw ? 40 : mix(28, 46, w), hy = stopPaw ? -92 : mix(-52, -88, w); return <g><Otter t={t} x={OX + 170} y={52} s={1.15} mood={stopPaw ? 'awe' : 'calm'} flip={!stopPaw} lx={stopPaw ? 0.9 : 0.5} ly={stopPaw ? -0.35 : -0.2} l={[-26, -32]} r={[hx, hy]} tilt={stopPaw ? -5 : 0} /><path d="M-13 0q13 -21 26 0q-13 12 -26 0Z" transform={`translate(${OX + 170 + (stopPaw ? 1 : -1) * hx * 1.15} ${52 + hy * 1.15 - 6})`} fill="#ff9fb0" stroke={INK} strokeWidth={3} /></g>; })()}
          {off > 0 && <><Bijli t={t} x={bx - wet * 60} y={by + wet * 66 + sn(t, 2.6) * 3} fwd={1 - wet} a={-14 * (1 - off)} lid={0.56} mood="joy" lx={-0.4} ears={1 - wet} />{t > land && [0, 1, 2].map((i) => { const p = cl((t - land - i * 0.22) / 1.4); return p > 0 && <ellipse key={i} cx={-480} cy={WY + 6} rx={60 + 230 * p} ry={7 + 12 * p} fill="none" stroke="#fff" strokeWidth={5 * (1 - p)} />; })}</>}
        </>}
 />
      <Air t={t} n={34} />
    </g>
  );
};

/* ---- the slice and the glass ---- */
const Q: P = [820, 760], SL = 230, GR = 292, GC: P = [235, -100]; // the corner of the slice; its sides; the glass and its middle
const Melon: React.FC<{k?: number; seeds?: boolean}> = ({k = 1}) => {
  const p = (r: number) => { const [x, y] = tip(r, 40); return `M0 0L${r} 0A${r} ${r} 0 0 0 ${x} ${y}Z`; }, S = SL * k;
  return (
    <g strokeLinejoin="round" data-melon={S}><path d={p(S)} fill="#3f9a4e" stroke={INK} strokeWidth={5 * k} /><path d={p(S * 0.945)} fill="#e9f7c9" /><path d={p(S * 0.89)} fill="url(#cMelon)" />
      {[[0.42, 13], [0.55, 27], [0.62, 9], [0.72, 21], [0.76, 33], [0.8, 11]].map(([r, a]) => { const [x, y] = tip(S * r, a); return <ellipse key={r} cx={x} cy={y} rx={7 * k} ry={4 * k} fill="#3b1f26" transform={`rotate(${-a} ${x} ${y})`} />; })}</g>
  );
};
const Plate: React.FC = () => (
  <g strokeLinejoin="round"><ellipse cx={170} cy={196} rx={330} ry={20} fill="#6b4a2c" opacity={0.25} /><path d="M40 110L-10 200M300 110L350 200" stroke={INK} strokeWidth={24} strokeLinecap="round" /><path d="M40 110L-10 200M300 110L350 200" stroke="#c98647" strokeWidth={14} strokeLinecap="round" />
    <circle cx={150} cy={-78} r={262} fill="#ffffff" stroke={INK} strokeWidth={6} /><circle cx={150} cy={-78} r={236} fill="none" stroke="#35c4bd" strokeWidth={11} /><circle cx={150} cy={-78} r={206} fill="#f5fbfc" stroke="#d6e8ec" strokeWidth={4} /></g>
);
/** a small paper flag on a stick; the point of the stick is on the corner at 0,0 */
const Flaglet: React.FC<{t: number; a: number}> = ({t, a}) => { const k = pop(t, a); return k <= 0 ? null : <g transform={`scale(${k}) rotate(${sn(t, 3) * 0.8})`} strokeLinejoin="round"><path d="M0 0L-118 -196" stroke={INK} strokeWidth={13} strokeLinecap="round" /><path d="M0 0L-118 -196" stroke="#f0cd92" strokeWidth={6.5} strokeLinecap="round" /><path d={`M-112 -188Q-200 ${-200 + sn(t, 2) * 5} -330 -186L-304 -140L-326 -92Q-200 ${-106 + sn(t, 2) * 5} -56 -98Z`} fill="#fff8e4" stroke={INK} strokeWidth={5.5} /><g data-num="40°"><Txt x={-206} y={-118} s={78} c="#c2410c">40°</Txt></g></g>; };
/** the big magnifying glass, its middle at 0,0, with a tag on its handle */
const Lens: React.FC<{t: number; q: string; f?: number; children: any}> = ({t, q, f = 1, children}) => (
  <g strokeLinejoin="round">
    <g transform="rotate(38)"><rect x={GR + 6} y={-25} width={250} height={50} rx={24} fill="url(#cP0)" stroke={INK} strokeWidth={7} /><rect x={GR + 2} y={-21} width={46} height={42} rx={6} fill="url(#cSteel)" stroke={INK} strokeWidth={6} /><path d={`M${GR + 70} -10H${GR + 222}`} stroke="#ffd0c4" strokeWidth={7} strokeLinecap="round" /></g>
    <clipPath id="lens"><circle r={GR} /></clipPath><circle r={GR} fill="#e9f9fd" /><g clipPath="url(#lens)">{children}<path d={`M${-GR * 0.78} ${-GR * 0.3}A${GR * 0.84} ${GR * 0.84} 0 0 1 ${-GR * 0.2} ${-GR * 0.8}`} fill="none" stroke="#fff" strokeWidth={22} strokeLinecap="round" opacity={0.75} /></g>
    <circle r={GR} fill="none" stroke={INK} strokeWidth={32} /><circle r={GR} fill="none" stroke="#ffcf4a" strokeWidth={19} /><circle r={GR + 4} fill="none" stroke="#fff0b8" strokeWidth={4} />
    {/* the tag */}
    <g transform={`translate(${GR * 0.98} ${GR * 0.36}) rotate(${sn(t, 3.3) * 3})`}><path d="M0 -6Q24 6 40 26" fill="none" stroke={INK} strokeWidth={8} /><g transform={`translate(134 46) scale(${Math.max(0.05, Math.abs(f))} 1)`}><path d="M-98 -4L-70 -56H104V56H-70Z" fill="#fff3d3" stroke={INK} strokeWidth={6} /><circle cx={-70} cy={-2} r={9} fill="#fff" stroke={INK} strokeWidth={4.5} /><g data-tag={q}><Txt x={q === '?' ? 22 : 24} y={q === '?' ? 30 : 26} s={q === '?' ? 84 : 70} c={q === '?' ? '#3a55c4' : '#c2410c'}>{q}</Txt></g></g></g>
  </g>
);

/* 14  Your turn. This slice of watermelon has an angle of forty degrees. Under this glass, its sides look twice as long. And the angle? */
const glassAt = (t: number): P => { const a = wd(14, 'Under'), g = wd(14, 'glass'); return [mix(1500, GC[0], pr(t, a - 0.1, g + 0.15, eio)), mix(-560, GC[1], pr(t, a - 0.1, g + 0.15, eio))]; };
/** the slice, the plate and the glass; k = how much the glass enlarges */
const Desk: React.FC<{t: number; q: string; f?: number; inside?: React.ReactNode; slice?: boolean; glow?: number; both?: number; k?: number; glass?: P}> = ({t, q, f, inside, slice = true, glow = 0, both = 0, k = 2, glass = glassAt(t)}) => {
  const [e, g] = tip(SL, 40);
  return (
    <g transform={`translate(${Q[0]} ${Q[1]})`}>
      <Plate />
      {slice && <g><Melon /><Fan th={40} r={84} o={pr(t, wd(14, 'angle') - 0.1, wd(14, 'angle') + 0.2)} /></g>}
      {slice && <Flaglet t={t} a={wd(14, 'forty') - 0.02} />}
      <g transform={`translate(${glass[0]} ${glass[1]})`}>
        <Lens t={t} q={q} f={f}>
          <circle cx={150 - glass[0]} cy={-78 - glass[1]} r={2000} fill="#f5fbfc" />
          {inside ?? <g transform={`translate(${-glass[0]} ${-glass[1]})`} data-lens={k}>
            <Melon k={k} />{glow > 0 && <path d={`M${e * k} ${g * k}L0 0H${SL * k}`} fill="none" stroke="#fff6b0" strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" opacity={glow} />}
            {/* how big the slice really is */}
            <path d={`M0 0L${SL} 0A${SL} ${SL} 0 0 0 ${e} ${g}Z`} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="13 10" opacity={0.95} />
            <Fan th={40} r={84 * k} o={0.96} glow={both} />{both > 0 && <g opacity={pr(both, 0, 0.3)}><Fan th={40} r={84} /></g>}
          </g>}
        </Lens>
      </g>
    </g>
  );
};
const S14: React.FC<T> = ({t}) => {
  const your = wd(14, 'Your'), sl = wd(14, 'slice'), fo = wd(14, 'forty'), un = wd(14, 'Under'), tw = wd(14, 'twice'), and = wd(14, 'And'), end = LE(14);
  const v = fly(t, [[L(14) - 0.4, 760, 560, 1.12], [sl, 860, 640, 1.32], [fo, 800, 660, 1.5], [un - 0.3, 850, 640, 1.42], [un + 0.35, 960, 570, 1.07], [tw, 960, 570, 1.06], [and, 960, 560, 1.05], [LE(14) + 2.2, 960, 560, 1.1]], 0.4);
  const tick = t > end + 0.05 ? Math.floor((t - end - 0.05) / 0.4) : -1, nod = (d: number) => (tick >= 0 ? (tick % 2 ? 1 : -1) * d * pr(t, end + 0.05 + tick * 0.4, end + 0.17 + tick * 0.4, eo) : 0);
  return (
    <g>
      <Paint />
      <Table v={v}>
        <Behind><Kid t={t} id="sanaask" x={380} y={1290} gh={1010} shadow={false} mood={t > and ? 'happy2' : 'happy'} was="happy" since={and} lx={t > sl && t < and ? 0.9 : 0} ly={t > sl && t < and ? 0.3 : 0} seed={0.2} lean={1.6 * bump(t, your - 0.1, your + 0.6) + nod(1.2)} /></Behind>
        <Tray />
        <Desk t={t} q="?" glow={bump(t, tw - 0.4, tw + 1.2)} />
        {/* thinking hard, in time */}
        <Otter t={t} x={1720} y={984} s={2} mood={t > and ? 'awe' : 'calm'} lx={-0.9} ly={-0.3} tilt={nod(8)} l={t > and ? [-8, -62] : [-26, -34]} />
        <Snail t={t} x={560} y={1010} s={1.5} v={0.4} look={nod(1.6)} />
      </Table>
      <Air t={t} />
    </g>
  );
};

/* 15  Still forty! Longer sides, same corner. Oh. Bijli has eaten the question. */
const S15: React.FC<T> = ({t}) => {
  const fo = wd(15, 'forty'), lo = wd(15, 'Longer'), sa = wd(15, 'same'), co = wd(15, 'corner'), oh = wd(15, 'Oh'), bi = wd(15, 'Bijli'), ea = wd(15, 'eaten'), qu = wd(15, 'question');
  const v = fly(t, [[L(15) - 0.4, 960, 560, 1.1], [fo, 940, 570, 1.08], [lo, 960, 580, 1.1], [sa, 960, 580, 1.14], [co + 0.35, 960, 580, 1.15], [oh - 0.12, 960, 580, 1.12], [bi - 0.1, 960, 580, 1.14], [ea + 0.1, 960, 560, 1.06], [LE(15) + 0.7, 960, 560, 1.08]], 0.4);
  const flip = t < fo - 0.12 ? 1 : Math.cos(cl((t - fo + 0.12) / 0.3) * Math.PI), gone = t > oh - 0.06, big = t > bi - 0.05;
  const hx = mix(520, GC[0] + 30, pr(t, oh - 0.1, oh + 0.12, eo)), ck = Math.sin(t * 9) * 10;
  return (
    <g>
      <Paint />
      <Table v={v}>
        <Behind><Kid t={t} id={t > ea - 0.25 ? 'sanalaugh' : 'sanaask'} x={t > ea - 0.25 ? 400 : 380} y={1290} gh={1010} flip={t > ea - 0.25} shadow={false} mood={t > ea - 0.25 ? 'laugh' : gone ? 'shock' : 'happy'} was="happy" since={oh} lx={0.8} ly={0.2} seed={0.2} dip={t > ea ? 0.012 * Math.abs(Math.sin(t * 14)) : 0} />
          {/* and there she is, behind the glass: what we saw was her cheek */}
          {t > ea - 0.1 && <Bijli t={t * 1.5} x={Q[0] + GC[0]} y={mix(1500, 800, pr(t, ea - 0.1, ea + 0.32, back))} s={2.9} lid={0.46} lx={t > qu + 0.1 ? 0 : -0.8} ly={0.1} />}</Behind>
        <Tray />
        <Desk t={t} q={flip > 0 ? '?' : '40°'} f={flip} glow={bump(t, lo - 0.05, lo + 1)} both={t > sa - 0.1 && !gone ? bump(t, sa - 0.1, oh + 0.3) : 0} slice={!gone}
          inside={gone ? (
            <g>
              <rect x={-400} y={-400} width={800} height={800} fill="#6d6a86" />
              {!big ? (
                <g transform={`translate(${hx - GC[0] - 20} 6)`}>
                  {/* one huge eye */}
                  <ellipse rx={232} ry={226} fill="#fffaf0" stroke={INK} strokeWidth={14} /><g transform={`translate(${mix(70, 0, pr(t, oh + 0.15, oh + 0.35))} 12)`}><circle r={122} fill="#3a2a4c" /><circle r={82} fill="#1c1426" /><circle cx={40} cy={-46} r={30} fill="#fff" /><circle cx={-34} cy={40} r={14} fill="#fff" opacity={0.7} /></g>
                  <path d={`M-260 -260H260V${mix(-60, -96, pr(t, oh, oh + 0.3)) + 190 * bump(t, oh + 0.36, oh + 0.56)}Q0 ${mix(-150, -200, pr(t, oh, oh + 0.3)) + 330 * bump(t, oh + 0.36, oh + 0.56)} -260 ${mix(-60, -96, pr(t, oh, oh + 0.3)) + 190 * bump(t, oh + 0.36, oh + 0.56)}Z`} fill="#5f5c78" stroke={INK} strokeWidth={13} />
                  <circle r={252} fill="none" stroke="#f0453a" strokeWidth={40} /><circle r={272} fill="none" stroke={INK} strokeWidth={9} /><circle r={231} fill="none" stroke={INK} strokeWidth={9} />
                </g>
              ) : (
                <g transform={`translate(${ck * 0.7} 0)`}>
                  {/* then a cheek, chewing */}
                  <circle cx={-10} cy={-10} r={470} fill="url(#cHide)" /><path d={`M-300 ${40 + ck}C-190 ${-140 + ck} 120 ${-160 - ck} 250 ${10 - ck}C300 ${150 + ck} 80 ${250 + ck * 1.5} -80 ${230 - ck}C-210 ${220 + ck} -330 ${150} -300 ${40 + ck}Z`} fill="url(#cMuz)" stroke={INK} strokeWidth={13} strokeLinejoin="round" />
                  <ellipse cx={-120} cy={-30 + ck * 0.4} rx={36} ry={26} fill="#34303f" transform="rotate(-18 -120 -30)" /><ellipse cx={70} cy={-46 - ck * 0.4} rx={36} ry={26} fill="#34303f" transform="rotate(16 70 -46)" /><path d={`M-190 ${90 + ck}Q-30 ${150 - ck * 1.6} 160 ${76 - ck}`} fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" />
                  <path d="M0 -22A22 22 0 0 1 44 -22L36 -8A46 46 0 0 1 8 -8Z" transform={`translate(${130 + ck} ${100 - ck}) rotate(${20 + ck}) scale(1.9)`} fill="#3f9a4e" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
                  {[[-60, 176], [30, 168], [96, 150]].map(([x, y], i) => <ellipse key={i} cx={x + ck * 0.5} cy={y} rx={12} ry={7} fill="#3b1f26" />)}
                </g>
              )}
            </g>
          ) : undefined} />
        {gone && <g transform={`translate(${Q[0]} ${Q[1]})`}>{[[-40, 20], [30, 60], [-20, -60]].map(([x, y], i) => <ellipse key={i} cx={x - 40} cy={y + 30} rx={8} ry={5} fill="#3b1f26" transform={`rotate(${i * 40} ${x} ${y})`} />)}</g>}
        <Otter t={t} x={1720} y={984} s={2} mood={gone ? 'shock' : 'joy'} lx={gone ? -0.9 : 0} ly={-0.3} sq={gone ? 0.05 : 0} />
        <Snail t={t} x={560} y={1010} s={1.5} v={gone ? 0.9 : 0.4} hide={pr(t, bi, bi + 0.2)} />
      </Table>
      <Air t={t} />
    </g>
  );
};

/* 16  That evening, the park is shut. But somebody is turning the wheel. Ninety. A hundred and twenty. Who taught a buffalo to do that? */
const ropeTo = (t: number): P => { const [x, y] = seatAt(t); return [x + 86, y - 224]; };
const S16: React.FC<T> = ({t}) => {
  const shut = wd(16, 'shut'), some = wd(16, 'somebody') - 0.25, whl = wd(16, 'wheel'), nin = wd(16, 'Ninety'), tw = wd(16, 'twenty'), who = wd(16, 'Who'), ta = wd(16, 'taught'), bu = wd(16, 'buffalo'), that = wd(16, 'that', 2), [bx, by] = seatAt(t), [hx, hy] = ropeTo(t), WC: P = [VX + 62, -9];
  const at = (p: number): P => [mix(WC[0], hx, p), mix(WC[1], hy, p) + Math.sin(p * Math.PI) * 26];
  const f1 = at(0.45), f2 = at(0.85);
  const v = fly(t, [[L(16) - 0.4, 420, -400, 0.68], [shut, 440, -390, 0.7], [some, 560, -160, 0.95], [some + 0.5, VX + 50, -40, 2.5], [whl + 0.05, VX + 50, -40, 2.7], [nin - 0.35, ...TALL], [who - 0.1, ...TALL], [who + 0.15, 560, -190, 1.2], [ta + 0.05, f1[0], f1[1], 1.6], [bu, f2[0], f2[1], 1.9], [wd(16, 'do'), hx - 20, hy + 40, 2.5], [LE(16) + 0.7, bx + 10, by - 130, 2.5]], 0.4);
  const pull = bump(t, wd(16, 'turning') - 0.1, tw) * Math.sin(t * 9) * 7;
  return (
    <g>
      <Park t={t} v={v} id="evening" fan={TH(t)} ticks={0.4} glow={Math.max(bump(t, nin, nin + 0.6), bump(t, tw, tw + 0.8))} dialQ={t > some + 0.3 && t < whl + 0.1 || t > who - 0.05 ? undefined : dial(t)} wheel={turnOf(t)} drum mast
        mid={<Bijli t={t} x={bx} y={by} lid={0.5} lx={t > that - 0.4 ? 0 : 0.7} ly={t > that - 0.4 ? 0 : 0.3} tilt={pull} wink={bump(t, that - 0.05, that + 0.4) > 0.25 ? 1 : 0} />}
        swim={<Duck t={t} x={-760} y={WY + 3 + sn(t, 2) * 4} a={sn(t, 2.4) * 5} />}
        front={<>
          <Closed t={t} />
          <path d={`M${WC[0]} ${WC[1]}Q${(WC[0] + hx) / 2} ${(WC[1] + hy) / 2 + 52} ${hx} ${hy}`} fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" /><path d={`M${WC[0]} ${WC[1]}Q${(WC[0] + hx) / 2} ${(WC[1] + hy) / 2 + 52} ${hx} ${hy}`} fill="none" stroke="#f0cd92" strokeWidth={5.5} strokeDasharray="12 4" strokeDashoffset={turnOf(t) * 0.9} />
          <g transform={`translate(${hx} ${hy})`}><path d="M-14 -4Q0 -16 14 -2Q0 12 -14 -4Z" fill="#f0cd92" stroke={INK} strokeWidth={4} /><path d="M2 6L10 24M-4 6L-6 24" stroke={INK} strokeWidth={6} strokeLinecap="round" /><path d="M2 6L10 24M-4 6L-6 24" stroke="#f0cd92" strokeWidth={3} strokeLinecap="round" /></g>
          <Snail t={t} x={VX - 60} y={90} s={0.9} v={0.3 + 0.5 * bump(t, some, nin)} look={1} />
        </>} />
      <Air t={t} n={30} c="#ffdf8a" />
    </g>
  );
};
/** a chair left upside down and a rope across the deck: nobody is here */
const Closed: React.FC<T> = ({t}) => <g strokeLinejoin="round" strokeLinecap="round">{[330, 520].map((x) => <g key={x}><path d={`M${x} 92V22`} stroke={INK} strokeWidth={15} /><path d={`M${x} 92V22`} stroke="#ffcf4a" strokeWidth={8} /><circle cx={x} cy={18} r={10} fill="#f2654e" stroke={INK} strokeWidth={4} /></g>)}<path d={`M330 34Q425 ${78 + sn(t, 3) * 3} 520 34`} fill="none" stroke={INK} strokeWidth={13} /><path d={`M330 34Q425 ${78 + sn(t, 3) * 3} 520 34`} fill="none" stroke="#f2654e" strokeWidth={7} /></g>;

/* 17  This time, it is no mistake. And look who is sitting next to her. "Again!" says the otter. */
const END = 'Longer arms, same angle.';
const S17: React.FC<T> = ({t}) => {
  const and = wd(17, 'And'), sit = wd(17, 'sitting'), nx = wd(17, 'next'), her = wd(17, 'her'), ag = wd(17, 'Again'), go = ag + 0.42, says = wd(17, 'says'), land = go + 0.95, txt = says + 0.1, done = wd(17, 'otter') + 0.45, [bx, by] = seatAt(t);
  const OFF = 124, v = knock(fly(t, [[L(17) - 0.4, ...WIDE], [and - 0.25, WIDE[0], WIDE[1] - 6, 0.64], [and + 0.6, bx - 30, by - 100, 1.9], [sit, bx + 6, by - 92, 2.1], [her, bx + 44, by - 92, 2.3], [ag, bx + 78, by - 84, 2.55], [go, bx + 78, by - 84, 2.6], [go + 0.55, ...WIDE], [153, ...WIDE]], 0.25), t, land, 10);
  const p = cl((t - go) / (land - go)), f = (x0: number, dx: number, d = 0): P => { const q = cl((t - go - d) / (land - go)); return [x0 + dx * q, by - Math.sin(cl(q * 3) * Math.PI) * 60 * (1 - q) + (40 - by) * q * q]; };
  const [jx, jy] = f(bx, -90), [ox, oy] = f(bx + OFF, 40, 0.06), in1 = t > land, in2 = t > land + 0.06, pct = pr(t, txt, done, lin), sz = 100, W = widthOf(END, sz), X0 = 180;
  return (
    <g>
      <Park t={t} v={v} id="evening" fan={120} ticks={0.4} wheel={540} drum mast={false} dialQ="120°" amp={in1 ? mix(16, 4, pr(t, land, land + 1.4)) : 3}
        mid={<>
          {/* a longer seat for two, and a castle on the only dry place */}
          <g transform={`translate(${bx + 124} ${by + 8})`}><rect x={-60} y={-8} width={236} height={16} rx={8} fill="url(#cWood)" stroke={INK} strokeWidth={4.5} /><path d="M20 10L-70 38" stroke={INK} strokeWidth={9} strokeLinecap="round" /></g>
          <Castle t={t} x={bx + 238} y={by} k={3} s={0.36} />
          {!in1 && <Bijli t={t} x={jx} y={jy} lid={t > sit && t < go ? 0.35 : 0.5} lx={t > nx && t < go ? 0.9 : 0} ly={t > nx && t < go ? 0.35 : 0} reach={p > 0 ? 1 : 0} fwd={p > 0 ? 1 : 0} ears={p > 0 ? 1 : 0} mood={p > 0.1 ? 'joy' : t > ag && t < go ? 'wide' : 'calm'} />}
          {!in2 && <Otter t={t} x={ox} y={oy + 2} s={1.08} goggles shadow={false} mood={t > ag - 0.05 ? 'joy' : 'calm'} say={bump(t, ag - 0.03, ag + 0.42)} lx={t > her - 0.2 && t < ag ? 0 : -0.6} r={t > ag - 0.1 ? [34, -108] : [26, -34]} l={t > ag - 0.1 ? [-34, -108] : [-26, -34]} a={p > 0 ? -300 * p : 0} sq={0.14 * bump(t, ag - 0.2, ag)} />}
        </>}
        swim={<>
          {in1 && <Bijli t={t} x={-690} y={mix(300, 122, pop(t, land + 0.55, 0.45)) + sn(t, 2.4) * 5} mood={bump(t, land + 1.6, land + 2.8) > 0 ? 'joy' : 'calm'} lid={0.5} lx={0.4} />}
          {in2 && <Otter t={t} x={-500} y={mix(260, 104, pop(t, land + 0.7, 0.45)) + sn(t, 2.1) * 5} s={1.15} goggles shadow={false} mood="joy" l={[-34, -96]} r={[34, -96 + 10 * sn(t, 0.6)]} />}
          <Duck t={t} x={-930} y={WY + 3 + sn(t, 2) * 4} a={sn(t, 2.4) * 5} />
        </>}
        front={<>
          <Splash t={t} a={land - 0.02} x={-690} y={WY} big={230} n={22} d={1} /><Splash t={t} a={land + 0.05} x={-500} y={WY} big={110} n={10} d={0.8} />
          {/* painted along the edge of the pool */}
          {pct > 0 && <g data-end={END}><clipPath id="brush"><rect x={X0 - 60} y={130} width={(W + 120) * pct} height={260} /></clipPath><g clipPath="url(#brush)" fontFamily={fontFamily} fontWeight={800} fontSize={sz * K}><text x={X0} y={256} fill="#fffdf6" stroke="#fffdf6" strokeWidth={20} strokeLinejoin="round">{END}</text><text x={X0} y={256} fill="#1d5f8f">{END}</text></g>{pct < 1 && <g transform={`translate(${X0 - 40 + (W + 100) * pct} ${222 + Math.sin(t * 26) * 30}) rotate(32)`} stroke={INK} strokeWidth={4} strokeLinejoin="round"><path d="M-17 -34Q-22 0 0 22Q22 0 17 -34Z" fill="#1d5f8f" /><rect x={-17} y={-58} width={34} height={26} fill="url(#cSteel)" /><path d="M-9 -58L-6 -170H6L9 -58Z" fill="url(#cP1)" /></g>}</g>}
        </>} />
      <Air t={t} n={30} c="#ffdf8a" />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0}, {C: S1, k: 'cut'}, {C: S2, from: ['#ffe9a0', 1430, 380]}, {C: S3, k: 'cut'}, {C: S4, from: ['#ffd84a', 960, 620]}, {C: S5, k: 'cut'}, {C: S6, from: ['#f4cb82', 820, 700]}, {C: S7, k: 'cut'}, {C: S8, k: 'cut'}, {C: S9, k: 'cut'},
  {C: S10, from: ['#dff8ff', 960, 620]}, {C: S11, k: 'cut'}, {C: S12, from: ['#ffd84a', 700, 760]}, {C: S13, k: 'cut'}, {C: S14, from: ['#ffe9b4', 760, 560]}, {C: S15, k: 'cut'}, {C: S16, from: ['#ffc98a', 1330, 560]}, {C: S17, k: 'cut'},
];
