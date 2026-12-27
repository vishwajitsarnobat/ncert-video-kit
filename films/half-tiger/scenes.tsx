// "Where Is the Other Half of the Tiger?"  One scene per line of script.txt. All tiger copies come from cast.tsx's one <Tiger/>.
import React from 'react';
import {Glow, L, LE, Motes, Spark, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {Ribbon, Txt, INK as DARK} from './text';
import {
  Achoo, At, BLOBS, Blobs, Easel, FLOOR, FlagFace, HEM, FU, FX, FY, Folded, HAND, INK, Kite, Mirror, PINK, Paint, Piece, Pigeon, Pintu, Place2, Pot, Printed, Pyjamas, SH, SW, SX, SY, Sil, SymLine, TORN, TR, Tape, Tiger, Timer, U, X0, Y0, Zubin,
  bump, fp, lin, mixT, popIn, ring, hem, tipOf, tri, zAt, type Part, type Trunk,
} from './cast';

type T = {t: number};
const ZX = 1490, PX = 268, PS = 0.92; // where Zubin and Pintu stand in the studio
const Air: React.FC<T> = ({t}) => <Motes t={t} n={22} c="#fff6cf" o={0.55} r={3.2} />;
/** a blink of the drawn tiger */
const wink = (t: number, a = 0) => (t > a && (t - a) % 2.7 < 0.15 ? 1 : 0);
const Studio: React.FC<{t: number; v: View; sway?: number; pig?: React.ReactNode; children?: any; back?: any}> = ({t, v, sway = 0, pig, children, back: behind}) => (
  <Place2 id="studio" v={v}>
    {behind}
    {pig === undefined ? <Pigeon t={t} x={1775} y={686} flip head={sn(t, 3.7) * 6} /> : pig}
    <g transform={`translate(0 ${FLOOR}) skewX(${-sway}) translate(0 ${-FLOOR})`}><Easel /></g>
    {children}
  </Place2>
);
/** a pulse of light on a point of the tiger, in steps */
const Ping: React.FC<{t: number; a: number; x: number; y: number; r?: number; c?: string}> = ({t, a, x, y, r = 3.2, c = '#e5247a'}) => {
  const p = (t - a) / 0.7;
  return p <= 0 || p >= 1 ? null : <g><circle cx={x} cy={y} r={r * (0.7 + 0.8 * eo(p))} fill="none" stroke="#fff" strokeWidth={1 * (1 - p)} /><circle cx={x} cy={y} r={r * (0.7 + 0.8 * eo(p))} fill="none" stroke={c} strokeWidth={0.55 * (1 - p)} /></g>;
};
/** the string from the reel to the kite, hanging a little */
const Thread: React.FC<{a: P; b: P; sag?: number}> = ({a, b, sag = 40}) => {
  const d = `M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + sag} ${b[0]} ${b[1]}`;
  return <g fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={5} opacity={0.5} /><path d={d} stroke="#fffdf4" strokeWidth={2.6} /></g>;
};

/* 0  A big piece of this tiger is missing. Who did it? One elephant is looking at the ceiling. */
const S0: React.FC<T> = ({t}) => {
  const miss = wd(0, 'missing') - 0.15, who = wd(0, 'Who') - 0.1, one = wd(0, 'One') - 0.2, ceil = wd(0, 'ceiling');
  const v = fly(t, [[0, X0 - 36, 505, 2.9], [1.5, X0 + 0, 505, 2.6], [miss + 0.2, X0 + 20, 510, 1.5], [who + 0.3, 960, 540, 1.1], [one - 0.05, 960, 540, 1.12], [one + 0.55, 400, 690, 1.95], [LE(0) + 1, 385, 680, 2.12]]);
  const peek = bump(t, ceil - 0.42, ceil + 0.3) > 0.25, drip = (t * 0.8) % 1, [tx, ty] = tipOf(PX, TR.rest, PS);
  return (
    <g>
      <Paint />
      <Studio t={t} v={v}>
        <At><Piece blink={wink(t, 0.7)} look={t > who ? -1 : 0.1} lookY={t > who ? 0.5 : 0} grin={t > miss ? 0.2 : 1.4} /></At>
        {t > miss && t < who + 0.5 && [0, 1, 2, 3].map((i) => <Spark key={i} x={X0 + TORN * U + 14} y={Y0 - 170 + i * 105} r={24 * bump(t, miss + i * 0.09, miss + 0.55 + i * 0.09)} c="#ffffff" />)}
        <Zubin t={t} x={ZX} id="wonder" mood="worry" lx={t > one ? -0.8 : -0.4} seed={0.2} />
        <Pintu t={t} x={PX} s={PS} feel="guilty" trunk={TR.rest} lx={peek ? 0.25 : 0.35} ly={peek ? 0.35 : -1} ears={-5 + 5 * sn(t, 1.2)} />
        {t > one && <path d={`M${tx} ${ty + 16}c9 14 13 20 13 28a13 13 0 0 1 -26 0c0 -8 4 -14 13 -28Z`} transform={`translate(0 ${drip ** 2 * (FLOOR - ty - 50)})`} fill="#fb8f2b" stroke={INK} strokeWidth={3} />}
        <ellipse cx={tx} cy={FLOOR + 4} rx={34 + 14 * pr(t, one, LE(0))} ry={8} fill="#fb8f2b" stroke={INK} strokeWidth={3} />
      </Studio>
      <Air t={t} />
    </g>
  );
};

/* 1  Wet paint makes Pintu sneeze. Aaa-choo! There goes the other side of the face, out of the window. And this giant kite must fly in one hour. */
const S1: React.FC<T> = ({t}) => {
  const a = wd(1, 'Pintu') - 0.3, hit = wd(1, 'Aaa-choo!') + 0.22, out = wd(1, 'out') - 0.1, kite = wd(1, 'And') - 0.12, turn = wd(1, 'one') - 0.1;
  const v = knock(fly(t, [[L(1) - 0.4, 740, 540, 1.28], [a, 620, 570, 1.35], [hit - 0.4, 520, 640, 1.62], [hit - 0.02, 500, 640, 1.7], [hit + 0.22, 960, 540, 1.03], [out - 0.2, 1050, 500, 1.1], [out + 0.8, 1440, 445, 1.6]]), t, hit, 34, 0.7);
  // three tries, each deeper than the last
  const wind = t < a ? 0 : t < hit - 0.03 ? cl(0.35 + 0.65 * ((t - a) / (hit - a))) * Math.abs(Math.sin(((t - a) / (hit - a)) * Math.PI * 2.5)) : 0;
  const trunk: Trunk = t < hit - 0.03 ? mixT(TR.rest, TR.curl, wind) : mixT(TR.blow, TR.hang, pr(t, hit + 0.55, hit + 1.1));
  const gone = t >= hit, q = t - hit;
  // the flight of the torn side: across the room, a frightened flap, then out
  const fx = kf(t, [[hit, X0], [hit + 0.5, X0 + 140], [out - 0.1, X0 + 105], [out + 0.4, 1230], [out + 0.95, 1560]]), fy = kf(t, [[hit, Y0], [hit + 0.5, 440], [out - 0.1, 420], [out + 0.4, 262], [out + 0.95, 250]]) + (gone ? Math.sin(q * 9) * 16 : 0), fs = kf(t, [[hit, 1], [out - 0.1, 0.86], [out + 0.4, 0.42], [out + 0.95, 0.13]]);
  const [nx, ny] = tipOf(PX, TR.blow, PS);
  const w = fly(t, [[kite, 960, 560, 1.06], [turn, 940, 570, 1.08], [turn + 0.7, 930, 600, 1.16]]);
  return (
    <g>
      <Paint />
      {t < kite ? (
        <Studio t={t} v={v} sway={-3.2 * wind + 7 * ring(t, hit, 13, 3.2)} pig={gone ? <Pigeon t={t} x={1662 + q * 300} y={686 - q * 420} fly={1} a={q * 260} s={0.95} oh /> : <Pigeon t={t} x={1662} y={686} flip a={-10 * wind} head={-14 * wind} oh={wind > 0.5} />}>
          <Zubin t={t} x={ZX} id={gone ? 'shock' : 'delight'} mood={gone ? 'shock' : 'happy2'} was={gone ? 'happy2' : undefined} since={hit} lx={gone ? 0.5 : -0.7} ly={gone ? -0.5 : 0} lean={gone ? 7 * ring(t, hit, 11, 3) : -2 * wind} seed={0.75} />
          <At>{gone ? <Piece blink={q < 0.4 ? 1 : wink(t)} look={0.8} lookY={-0.4} grin={-1} /> : <Tiger blink={wink(t)} look={0} grin={1.3 - wind * 1.6} />}</At>
          {gone && fs > 0.17 && (
            <g transform={`translate(${fx} ${fy}) scale(${U * fs}) translate(6.5 0) rotate(${kf(t, [[hit, 0], [hit + 0.4, 24], [out, -10], [out + 0.95, 40]]) + Math.sin(q * 11) * 7}) scale(${1 - 0.16 * Math.abs(Math.sin(q * 10))} 1) translate(-6.5 0)`}><Piece side="right" lift={1} look={-0.6} lookY={0.7} grin={-2} blink={q < 0.3 ? 1 : 0} /></g>
          )}
          {gone && q < 1.7 && [...Array(12)].map((_, i) => { const r = rnd(i * 7), sp = 700 + 900 * rnd(i * 3), g = q * sp; return (
            <g key={i} transform={`translate(${500 + r * 500 + g} ${840 - rnd(i * 5) * 620 - q * 260 * rnd(i) + q * q * 330}) rotate(${q * 500 * (r - 0.3) + i * 40})`}>
              {i % 3 ? <rect x={-34} y={-24} width={68} height={48 * (0.4 + 0.6 * Math.abs(Math.cos(q * 9 + i)))} rx={4} fill={['#ffd257', '#ff9c86', '#8fdfe6', '#ffffff'][i % 4]} stroke={INK} strokeWidth={4} /> : <g stroke={INK} strokeWidth={4}><rect x={-56} y={-6} width={84} height={12} rx={5} fill="url(#wood)" /><path d="M28 -8Q54 -10 64 0Q54 10 28 8Z" fill={i % 2 ? '#ef5f4c' : '#2fa8b8'} /></g>}
            </g>); })}
          <Pintu t={t} x={PX} s={PS} feel={!gone ? (t > a ? 'pre' : 'guilty') : q < 0.6 ? 'sneeze' : 'oh'} trunk={trunk} lx={gone ? 0.9 : 0.7} ly={gone ? -0.4 : 0.1} ears={gone ? 34 * Math.exp(-q * 3) + 12 * ring(t, hit) : -14 * wind} lean={gone ? 9 * Math.exp(-q * 4) : -9 * wind} sq={gone ? -0.1 * Math.exp(-q * 6) : 0.09 * wind} />
          <Achoo t={t} a={hit} x={nx} y={ny} />
        </Studio>
      ) : (
        <Place2 id="corner" v={w}>
          <ellipse cx={960} cy={FLOOR - 8} rx={330} ry={16} fill="#6b4a63" opacity={0.26} /><At x={960} y={662} u={27}><Kite t={t} half={13.4} x0={0} tail={0}><Piece blink={wink(t)} look={t > turn ? -1 : 0} lookY={t > turn ? 0.8 : 0} grin={-0.6} /></Kite></At>
          <Zubin t={t} x={1500} id="shock" mood="shock" lx={-0.8} ly={0.3} dip={0.03 * bump(t, turn, turn + 0.5)} />
          <Timer x={400} y={FLOOR} s={1.75} a={180 * (1 - pr(t, turn, turn + 0.5, back))} p={cl((t - turn - 0.5) / 14)} awake={popIn(t, turn + 0.42, 0.3)} look={sn(t, 0.5)} />
        </Place2>
      )}
      <Air t={t} />
    </g>
  );
};

/** the two-nosed tiger: what was left, and the same piece moved 13 steps, not turned */
const SLIDE = 13;

/* 2  "I can fix it," says Pintu. He copies the part that is left, and slides the copy across. "Done!" */
const S2: React.FC<T> = ({t}) => {
  const fix = wd(2, 'fix'), cop = wd(2, 'copies') - 0.05, sl = wd(2, 'slides') - 0.05, acr = wd(2, 'across') + 0.12, done = wd(2, 'Done') - 0.04;
  const v = knock(fly(t, [[L(2) - 0.4, 420, 660, 1.75], [wd(2, 'Pintu') + 0.3, 440, 640, 1.75], [cop, 800, 540, 1.2], [acr, 860, 540, 1.16], [done - 0.02, 860, 540, 1.16], [done + 0.3, 660, 570, 1.42]]), t, acr, 10);
  const p = pr(t, sl, acr, eio), draw = pr(t, cop, sl - 0.45, lin), lift = 1 - pr(t, acr - 0.05, acr + 0.12), id = React.useId().replace(/\W/g, '');
  const trunk = t < cop ? mixT(TR.hang, TR.up, bump(t, L(2), fix + 1.1)) : t < sl ? mixT(TR.out, TR.dab, 0.6 + 0.4 * Math.sin(t * 9)) : t < done ? mixT(TR.out, TR.blow, pr(t, sl, sl + 0.3) - pr(t, acr - 0.3, acr)) : mixT(TR.out, TR.brow, pr(t, done, done + 0.3, back));
  return (
    <g>
      <Paint />
      <Studio t={t} v={v} pig={<Pigeon t={t} x={1775} y={686} flip head={10} a={t > done ? 6 * ring(t, done, 9, 3) : 0} />}>
        <Zubin t={t} x={ZX} id="delight" mood={t > acr ? 'worry' : 'calm'} was="calm" since={acr} lx={-0.8} />
        <At>
          <Piece blink={wink(t)} look={t > sl ? 1 : t > cop ? 0.6 : 0} grin={0.6} />
          {t > cop && <g><clipPath id={id}><rect x={-14} y={-14} width={18.5 * draw} height={28} /></clipPath>
            <g transform={`translate(${p * SLIDE + lift * 0.9} ${-lift * 0.9}) rotate(${Math.sin(t * 13) * 1.1 * bump(t, sl, acr)})`}><g clipPath={draw < 1 ? `url(#${id})` : undefined}><Piece lift={lift} blink={wink(t, 0.4)} grin={1} /></g></g>
            {draw < 1 && [0, 1, 2, 3].map((i) => <Spark key={i} x={-12.6 + 18.5 * draw} y={-7 + i * 4.6} r={0.9 * Math.abs(Math.sin(t * 9 + i))} c="#fff" />)}</g>}
        </At>
        <Pintu t={t} x={PX} s={PS} feel={t > done ? 'proud' : 'keen'} trunk={trunk} hold={t > fix - 0.3 ? 'brush' : undefined} lx={t > done + 0.1 ? 0.1 : 0.9} ly={t > done ? -0.1 : -0.1} ears={t > done ? 16 * ring(t, done, 10, 3) : 6 * Math.sin(t * 6) * bump(t, L(2), fix + 1)} lean={t > done ? -7 * pr(t, done, done + 0.3, back) : 5 * bump(t, sl - 0.2, sl + 0.7)} beret={popIn(t, done, 0.4)} />
        {t > done && [0, 1, 2, 3].map((i) => <Spark key={i} x={210 + i * 95} y={470 - (i % 2) * 60} r={26 * bump(t, done + 0.1 + i * 0.1, done + 0.75 + i * 0.1)} c="#ffffff" />)}
      </Studio>
      <Air t={t} />
    </g>
  );
};

const Bad: React.FC<T & {pj?: number; tail?: number; dizzy?: boolean; wind?: number}> = ({t, pj = 0, tail = 1, dizzy, wind = 1}) => (
  <Kite t={t} half={14.6} x0={3} tail={tail} wind={wind}>
    <Piece blink={dizzy ? 1 : 0} look={0.9} lookY={dizzy ? 0 : 0.6} grin={-1} /><g transform={`translate(${SLIDE} 0)`}><Piece blink={dizzy ? 1 : 0} look={-0.9} lookY={0.6} grin={-1} /></g>
    {pj > 0 && <g transform={`translate(3 5.2) rotate(${sn(t, 1.7) * 3}) scale(${0.124 * pj})`}><Pyjamas t={t} s={1} w={104} /></g>}
  </Kite>
);
/** somebody's washing on the terrace. gone = the pyjamas are not there any more; hit = how hard the line shakes */
const Washing: React.FC<T & {gone?: boolean; hit?: number}> = ({t, gone, hit = 0}) => {
  const Y = (x: number) => 452 + 34 * (1 - ((x - 1370) / 410) ** 2) + hit * 40 * Math.sin((x - 960) / 130), hang = (x: number, el: React.ReactNode, i: number) => <g transform={`translate(${x} ${Y(x)}) rotate(${sn(t, 2.3, i * 0.3) * 3 + hit * 26 * (i - 1)})`}>{el}{[-30, 30].map((q) => <rect key={q} x={q - 5} y={-13} width={10} height={26} rx={4} fill="#ffd257" stroke={INK} strokeWidth={3} />)}</g>;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {[960, 1780].map((x) => <g key={x}><ellipse cx={x} cy={FLOOR - 40} rx={50} ry={10} fill="#6b4a63" opacity={0.25} /><path d={`M${x} ${FLOOR - 44}V420`} stroke={INK} strokeWidth={24} /><path d={`M${x} ${FLOOR - 44}V420`} stroke="#d79b57" strokeWidth={15} /></g>)}
      <path d={`M960 452${[...Array(16)].map((_, i) => { const x = 960 + ((i + 1) / 16) * 820; return `L${x} ${Y(x).toFixed(1)}`; }).join('')}`} fill="none" stroke={INK} strokeWidth={8} /><path d={`M960 452${[...Array(16)].map((_, i) => { const x = 960 + ((i + 1) / 16) * 820; return `L${x} ${Y(x).toFixed(1)}`; }).join('')}`} fill="none" stroke="#fffdf4" strokeWidth={4} />
      {hang(1130, <path d="M-78 0H78V190Q40 204 0 190Q-40 176 -78 192Z" fill="#ff9c86" stroke={INK} strokeWidth={5} />, 0)}
      {gone ? hang(1380, null, 1) : hang(1380, <Pyjamas t={t} s={0.95} />, 1)}
      {hang(1630, <path d="M-50 0H50L98 46L66 82L48 66V190H-48V66L-66 82L-98 46Z" fill="#ffe08a" stroke={INK} strokeWidth={5} />, 2)}
    </g>
  );
};

/* 3  Not done. Two noses, and both ears lean left. Up it goes. Round it goes. Crunch. It comes home in somebody's pyjamas. */
const S3: React.FC<T> = ({t}) => {
  const nose = wd(3, 'noses') - 0.05, ears = wd(3, 'ears') - 0.05, left = wd(3, 'lean') - 0.05, up = wd(3, 'Up') - 0.1, round = wd(3, 'Round') - 0.12, dive = wd(3, 'Crunch') - 0.42, crunch = wd(3, 'Crunch') - 0.05, home = wd(3, 'It', 3) - 0.1, some = wd(3, "somebody's") - 0.15;
  const mid = X0 + 3 * U, v = fly(t, [[L(3) - 0.4, mid + 20, 520, 1.84], [nose, mid + 10, 560, 2], [nose + 0.75, mid + 10, 560, 2.05], [ears, mid + 20, 420, 1.84], [up, mid + 20, 420, 1.88]]);
  const reelAt = zAt('reel', 520, HAND.reel);
  if (t < up) {
    const n1 = 1 + 0.42 * bump(t, nose, nose + 0.32), n2 = 1 + 0.42 * bump(t, nose + 0.28, nose + 0.6), e = 1 + 0.2 * bump(t, ears, ears + 0.3), tilt = -5 * pr(t, left, left + 0.25, back);
    return (
      <g><Paint />
        <Studio t={t} v={v}>
          <At>{[0, SLIDE].map((dx, i) => <g key={dx} transform={`translate(${dx} 0) rotate(${tilt} -3 9)`}><Piece nk={i ? n2 : n1} eak={e} look={i ? -1 : 1} lookY={0.5} grin={-0.6} blink={0} /></g>)}
            {[0, SLIDE].map((dx, i) => <g key={dx}><Ping t={t} a={nose + i * 0.28} x={dx} y={2.8} /><Ping t={t} a={left} x={-7.6 + dx} y={-8.6} /></g>)}</At>
        </Studio><Air t={t} /></g>
    );
  }
  if (t < round) {
    const p = pr(t, up, round + 0.2, eo), k: P = [mix(900, 1140, p), mix(700, 275, p)];
    return (
      <g><Paint />
        <Place2 id="terrace" v={fly(t, [[up, 900, 560, 1.1], [round, 900, 500, 1.14]])}>
          <Washing t={t} />
          <Thread a={reelAt} b={[k[0] + 50, k[1]]} />
          <At x={k[0]} y={k[1]} u={14.5} r={-8 + 9 * sn(t, 0.7)}><Bad t={t} /></At>
          <Zubin t={t} x={520} id="reel" mood="happy2" lx={0.7} ly={-0.9} lean={2 * sn(t, 1.1)} />
        </Place2></g>
    );
  }
  if (t < dive) {
    const q = (t - round) / (dive - round), g = q * Math.PI * 3.2, r = mix(215, 150, q);
    return (
      <g><Paint />
        <Place2 id="sky" v={fly(t, [[round, 960, 520, 1.08], [dive, 960, 560, 1.2]])}>
          {[...Array(9)].map((_, i) => { const h = g - i * 0.16; return h < 0 ? null : <circle key={i} cx={960 + Math.cos(h) * r * 1.5} cy={470 + Math.sin(h) * r} r={16 - i * 1.5} fill="#fff" opacity={0.7 - i * 0.07} />; })}
          <At x={960 + Math.cos(g) * r * 1.5} y={470 + Math.sin(g) * r} u={17} r={(g * 180) / Math.PI + 90}><Bad t={t} dizzy wind={2.4} /></At>
        </Place2></g>
    );
  }
  const p = pr(t, dive, crunch, ei), h = pr(t, home, some, eio), k: P = t < home ? [mix(1050, 1380, p), mix(-120, 560, p)] : [mix(1380, 1040, h), mix(560, 360, h) - 90 * bump(t, home, some)];
  const w = knock(fly(t, [[dive, 1150, 540, 1.14], [home, 1200, 540, 1.2], [some, 900, 545, 1.05], [some + 0.5, 890, 545, 1.08], [LE(3) + 0.8, 890, 545, 1.1]]), t, crunch, 26, 0.6);
  const kite = <At x={k[0] - 60} y={k[1] - (t > crunch ? 40 * bump(t, crunch, crunch + 0.3) : 0)} u={mix(16, 17.5, h)} r={t < home ? mix(150, 172, p) + 14 * ring(t, crunch) : mix(172, 360, h) + sn(t, 1.9) * 3}><Bad t={t} dizzy={t < some + 0.2} pj={t > home ? popIn(t, home, 0.25) : 0} tail={t < home ? 1 : 0} /></At>;
  return (
    <g><Paint />
      <Place2 id="terrace" v={w}>
        {t < home && kite}
        <Washing t={t} gone={t >= home} hit={1.2 * ring(t, crunch, 18, 3.4)} />
        {t > crunch && t < crunch + 0.6 && [...Array(9)].map((_, i) => <circle key={i} cx={1370 + (rnd(i) - 0.5) * 520 * (0.4 + (t - crunch) * 1.6)} cy={560 + (rnd(i * 3) - 0.5) * 300} r={64 * bump(t, crunch - 0.05, crunch + 0.6)} fill="#fff" opacity={0.85} />)}
        <Thread a={reelAt} b={[k[0], k[1]]} sag={t < home ? 190 : 120} />
        {t >= home && kite}
        <Zubin t={t} x={520} id={t > some ? 'reel' : 'shock'} mood={t > some ? 'worry' : 'shock'} was="shock" since={some} lx={0.9} ly={t > some ? -0.2 : 0} />
      </Place2></g>
  );
};

/* 4  "The other side does not slide," says Zubin. "It flips." So he stands a mirror on the drawing. */
const S4: React.FC<T> = ({t}) => {
  const not = wd(4, 'not') - 0.05, fl = wd(4, 'flips') - 0.08, so = wd(4, 'So') - 0.1, mir = wd(4, 'mirror') - 0.2, on = wd(4, 'on') - 0.05;
  const v = knock(fly(t, [[L(4) - 0.4, 980, 540, 1.1], [not, 990, 530, 1.22], [fl, 1000, 525, 1.27], [so, 1000, 525, 1.27], [mir, 990, 530, 1.18], [LE(4) + 0.5, 980, 530, 1.22]]), t, on, 12);
  const c = Math.cos(pr(t, fl, fl + 0.75, eio) * Math.PI), away = pr(t, so, so + 0.4, ei), up = 1 - pr(t, mir - 0.15, on, eo), left = <Piece blink={wink(t)} look={0.7} />;
  return (
    <g><Paint />
      <Studio t={t} v={v} pig={<Pigeon t={t} x={1712} y={686} flip a={8 * ring(t, fl + 0.3, 10, 3)} head={t > fl ? -20 : 8} />}>
        <At>
          {left}
          {away < 1 && <g transform={`translate(${away * 6} ${-away * 34}) translate(9.5 0) rotate(${away * 40}) matrix(${Math.abs(c) < 0.02 ? 0.02 : c} ${Math.sin(Math.acos(cl(c, -1, 1))) * -0.06} 0 1 0 0) translate(-9.5 0) translate(${SLIDE + 0.6 * Math.sin((t - not) * 24) * bump(t, not, not + 0.55)} 0)`}><Piece lift={bump(t, fl, fl + 0.75)} veil={c < 0 ? 0.3 : 0} look={0.7} grin={c < 0 ? 1 : -0.6} /></g>}
          {t > so && <Mirror m={TORN} up={up} grip={gripAt(ZX, -2)}>{left}</Mirror>}
        </At>
        <Pintu t={t} x={PX} s={PS} feel={t > fl ? 'oh' : 'calm'} trunk={mixT(TR.hang, TR.out, 0.4 * bump(t, fl, fl + 1))} lx={0.9} ly={-0.2} ears={18 * ring(t, fl + 0.4)} lean={t > fl ? 6 * ring(t, fl, 6, 2) : 0} />
        <Zubin t={t} x={ZX} id={t > so + 0.1 ? 'reach' : 'explain'} flip={t > so + 0.1} mood={t > so + 0.1 ? 'happy2' : t > fl ? 'happy' : 'calm'} was={t > so + 0.1 ? 'happy' : 'calm'} since={t > so + 0.1 ? so + 0.1 : fl} lx={t > so ? -0.8 : -0.3} lean={-2 + 5 * ring(t, on, 14, 6)} />
      </Studio><Air t={t} /></g>
  );
};

/* 5  But where? At the torn edge? Two noses, again. On the eye? One eye, and no nose at all. Pintu hides behind a very small pot. */
const S5: React.FC<T> = ({t}) => {
  const where = wd(5, 'where') - 0.1, torn = wd(5, 'torn') - 0.1, two = wd(5, 'noses') - 0.05, eye = wd(5, 'On') - 0.05, one = wd(5, 'eye', 2) - 0.05, no = wd(5, 'nose') - 0.1, hide = wd(5, 'Pintu') - 0.2, small = wd(5, 'small') - 0.1, pot = wd(5, 'pot');
  const m = kf(t, [[eye, 3], [eye + 0.42, -4]], eio), hop = 0.09 * bump(t, where - 0.1, torn) + 0.05 * bump(t, eye - 0.02, eye + 0.42);
  const left = <Piece nk={1 + 0.35 * bump(t, two, two + 0.35)} ek={1 + 0.16 * bump(t, one, one + 0.35)} blink={wink(t, 42)} look={m < 0 ? 0 : 0.8} grin={0} />;
  const cuts = t > eye - 0.05;
  const v = knock(cuts ? fly(t, [[eye - 0.05, 935, 520, 1.3], [eye + 0.3, 900, 515, 1.36], [one, 733, 505, 1.8], [no + 0.6, 733, 505, 1.84]]) : fly(t, [[L(5) - 0.4, 980, 530, 1.22], [torn, 950, 530, 1.28], [two, 925, 530, 1.4], [eye, 925, 530, 1.43]]), t, cuts ? eye + 0.42 : torn + 0.05, 10);
  if (t < hide)
    return (
      <g><Paint />
        <Studio t={t} v={v} pig={cuts ? null : <Pigeon t={t} x={1712} y={686} flip head={t > two ? 26 : -8} />}>
          <Pintu t={t} x={PX} s={PS} feel={t > two ? 'oh' : 'calm'} trunk={mixT(TR.hang, TR.rest, pr(t, two, two + 0.3))} lx={0.9} ly={-0.2} ears={14 * ring(t, two) + 14 * ring(t, one)} lean={-5 * pr(t, one, one + 0.3, back)} />
          <At>{left}<Mirror m={m} up={hop} grip={(cuts ? gripAt(HX, holdLean(m)) : gripAt(ZX, -1 - 33 * hop)).map(([x, y]) => [x, y + hop * 32])}>{left}</Mirror>
            <Ping t={t} a={two} x={0} y={2.8} /><Ping t={t} a={two + 0.12} x={6} y={2.8} /><Ping t={t} a={one} x={-4} y={-1} /></At>
          {cuts && <Holder t={t} m={m} mood="worry" />}
          {!cuts && <Zubin t={t} x={ZX} id="reach" flip mood={t > two ? 'worry' : 'calm'} was="calm" since={two} lx={-0.8} lean={-1 - 3 * hop * 11} />}
        </Studio><Air t={t} /></g>
    );
  const w = fly(t, [[hide, 960, 600, 1.12], [small, 960, 660, 1.35], [pot + 0.7, 960, 670, 1.5]]), peep = bump(t, pot - 0.05, pot + 0.6), shake = Math.sin(t * 38) * 2.2;
  return (
    <g><Paint />
      <Place2 id="corner" v={w}>
        <Pintu t={t} x={940 + shake * 0.6} y={FLOOR - 30} s={1.2} feel={peep > 0.3 ? 'guilty' : t > hide + 0.3 ? 'hide' : 'oh'} trunk={{a: 98, c: 40, l: 0.92}} cover={pr(t, hide + 0.25, hide + 0.6, back) * (1 - peep)} lx={0.1} ly={0.1} sq={-0.07 * pr(t, hide + 0.2, hide + 0.6)} ears={shake} />
        <Pot x={1010 + shake} y={FLOOR + 14} s={0.84} lid />
        <Pigeon t={t} x={1420} y={FLOOR - 40} s={1.15} flip head={t > small ? 22 : -4} a={0} />
      </Place2><Air t={t} /></g>
  );
};

/** Zubin, both hands on the mirror's handle when the mirror stands at m; he only leans */
const HX = 1345, holdLean = (m: number) => { const at0 = zAt('reach', HX, HAND.hook, {flip: true}), want = X0 + (m + 15.6) * U; return (Math.atan((want - at0[0]) / (FLOOR - at0[1])) * 180) / Math.PI; };
const gripAt = (x: number, lean: number): P[] => [HAND.hook, HAND.palm].map((q) => { const [a, b] = zAt('reach', x, q as P, {flip: true, lean}); return [(a - X0) / U, (b - Y0) / U]; });
const Holder: React.FC<T & {m: number; mood?: React.ComponentProps<typeof Zubin>['mood']}> = ({t, m, mood = 'happy2'}) => <Zubin t={t} x={HX} id="reach" flip mood={mood} lx={-0.9} lean={holdLean(m)} />;
/** the mirror slides from the eye (-4) to the middle line (0), at one steady speed, and arrives just before "Stop!" */
const slideM = (t: number) => mix(-4, 0, cl((t - wd(6, 'mirror')) / (L(7) - 0.5 - wd(6, 'mirror'))));
/* 6  Now the mirror slides, slowly. When you see one whole tiger, shout stop! */
const S6: React.FC<T> = ({t}) => {
  const m = slideM(t), v = fly(t, [[L(6) - 0.4, 850, 510, 1.42], [L(7), 860, 510, 1.42]], 0.5), near = 1 + m / 4, left = <Piece grin={mix(-0.6, 1, near)} />;
  return (
    <g><Paint />
      <Studio t={t} v={v}>
        <Pintu t={t} x={PX} s={PS} feel={near > 0.75 ? 'happy' : near > 0.3 ? 'keen' : 'guilty'} trunk={mixT(TR.rest, TR.up, 0.7 * pr(near, 0.6, 1))} lx={0.95} ly={-0.3} ears={mix(-12, 20, near)} lean={3 * near} />
        <At>{left}<Mirror m={m} grip={gripAt(HX, holdLean(m))}>{left}</Mirror></At>
        <Holder t={t} m={m} mood={near > 0.75 ? 'happy' : 'happy2'} />
      </Studio><Air t={t} /></g>
  );
};

/* 7  Stop! Two ears. Two eyes. One nose. Hello, tiger. */
const S7: React.FC<T> = ({t}) => {
  const stop = wd(7, 'Stop') + 0.12, ears = wd(7, 'ears') - 0.1, eyes = wd(7, 'eyes') - 0.1, nose = wd(7, 'nose') - 0.1, hi = wd(7, 'Hello') - 0.15, wide = hi - 0.3;
  const m = 0, cy = t > hi && t < hi + 0.75 ? (Math.sin((t - hi) * 13) > 0.1 ? 1 : 0) : t < stop ? 0 : wink(t, stop);
  const left = <Piece eak={1 + 0.22 * bump(t, ears, ears + 0.42)} ek={1 + 0.24 * bump(t, eyes, eyes + 0.42)} nk={1 + 0.4 * bump(t, nose, nose + 0.42)} blink={cy} grin={t > hi ? 2.2 : 1} />;
  const v = knock(t < wide ? fly(t, [[L(7) - 0.4, 860, 510, 1.42], [stop, 860, 510, 1.42], [stop + 0.16, 890, 505, 1.5], [wide, 890, 505, 1.46]], 0.5) : fly(t, [[wide, 930, 545, 1.06], [LE(7) + 0.7, 920, 540, 1.16]]), t, stop, 12, 0.35);
  return (
    <g><Paint />
      <Studio t={t} v={v} pig={null}>
        {t > stop && <g opacity={0.9 * pr(t, stop, stop + 0.3) * (t > wide ? 1 : 0.75)}><Glow x={X0} y={Y0} r={520} c="#fff6b0" o={0.75} /></g>}
        <At>{left}<Mirror m={m} grip={gripAt(HX, holdLean(m))}>{left}</Mirror>
          {[-1, 1].map((d) => <g key={d}><Ping t={t} a={ears} x={d * 7} y={-8} /><Ping t={t} a={eyes} x={d * 4} y={-1} r={2.6} /></g>)}<Ping t={t} a={nose} x={0} y={2.8} r={2.8} /></At>
        <Pintu t={t} x={PX} s={PS} feel="happy" trunk={mixT(TR.out, TR.up, 0.45 + 0.35 * Math.sin(t * 5))} lx={0.9} ly={-0.3} ears={18 * Math.abs(Math.sin(t * 6))} sq={0.05 * Math.abs(Math.sin(t * 6))} />
        {t > wide ? <Zubin t={t} x={ZX + 60} id="cheer" mood="laugh" lx={-0.6} dip={0.03 * Math.abs(Math.sin(t * 6))} /> : <Holder t={t} m={0} mood="happy" />}
      </Studio><Air t={t} /></g>
  );
};

/* 8  The mirror is on the line of symmetry. One side is the mirror image of the other. */
const S8: React.FC<T> = ({t}) => {
  const fade = wd(8, 'on') - 0.3, line = wd(8, 'line') - 0.1, one = wd(8, 'side') - 0.15, img = wd(8, 'mirror', 2) - 0.1;
  const v = fly(t, [[L(8) - 0.4, 920, 540, 1.16], [line, 920, 505, 1.13], [LE(8) + 0.6, 930, 505, 1.17]]);
  const o = 1 - pr(t, fade, line + 0.1), left = <Piece blink={wink(t)} />, id = React.useId().replace(/\W/g, '');
  return (
    <g><Paint />
      <Studio t={t} v={v} pig={null}>
        <At>
          {/* the picture the mirror showed stays, pale, as a plan for the painters */}
          <clipPath id={id}><rect x={0} y={-14} width={14} height={28} /></clipPath>
          <g clipPath={`url(#${id})`}><g transform="scale(-1 1)"><g transform={`translate(0 0)`}><Tiger blink={wink(t)} /></g></g><Sil c="#ffffff" o={mix(0.5, 0.18, pr(t, img, img + 0.4))} /></g>
          <clipPath id={id + 'l'}><rect x={-14} y={-14} width={14.02} height={28} /></clipPath><g clipPath={`url(#${id}l)`}>{left}</g>
          <g clipPath={`url(#${id})`}><Sil c="#fff27a" o={0.55 * bump(t, img, img + 0.8)} /></g>
          <g transform="scale(-1 1)"><g clipPath={`url(#${id})`}><Sil c="#fff27a" o={0.55 * bump(t, one, one + 0.8)} /></g></g>
          <Mirror m={0} o={o} grip={gripAt(HX, holdLean(0))}>{left}</Mirror>
          <SymLine t={t} p={pr(t, line - 0.05, line + 0.5, eo)} y0={-11.4} />
        </At>
        <Tape x={X0} y={130} s={52} p={pr(t, line + 0.1, line + 0.75, eio)}>line of symmetry</Tape>
        <Pintu t={t} x={PX} s={PS} feel="calm" trunk={TR.hang} lx={0.9} ly={-0.5} lean={3 * sn(t, 2.4)} />
        <Zubin t={t} x={ZX + 60} id="explain" mood="happy2" lx={-0.5} />
      </Studio><Air t={t} /></g>
  );
};

/* 9  Now they can paint. This stripe is two steps from the line. So is its partner, on the other side. "Done!" says Pintu. He has painted one whisker. */
const KX = 930, KY = 646, KU = 28;
const S9: React.FC<T> = ({t}) => {
  const this_ = wd(9, 'This') - 0.1, two = wd(9, 'two') - 0.05, steps = wd(9, 'steps'), partner = wd(9, 'partner') - 0.05, fill = wd(9, 'side') + 0.12, done = wd(9, 'Done') - 0.04, cut = done - 0.38, he = wd(9, 'He') - 0.1, one = wd(9, 'one') - 0.1;
  const order: Part[] = ['ear', 'eye', 's2', 's3', 's4', 's5', 'w2', 'w3'];
  const show = (p: Part) => (p === 's1' ? popIn(t, partner, 0.35) : p === 'fur' ? pr(t, fill - 0.1, fill + 0.4) : p === 'w1' ? pr(t, cut + 0.02, done - 0.02) : popIn(t, fill + order.indexOf(p) * 0.07, 0.25));
  // a paper strip, one tile for each step, laid from the line outwards: 1, 2
  const strip = (d: number, a: number, b: number) => [1, 2].map((i) => { const p = popIn(t, i === 1 ? a : b, 0.3); return p <= 0 ? null : (
    <g key={d * i}>
      <g transform={`translate(${d * (i - 0.5)} -9.5) scale(${p})`}><rect x={-0.5} y={-0.8} width={1} height={1.6} rx={0.1} fill={i === 1 ? '#ffd257' : '#ff9c86'} stroke={INK} strokeWidth={0.1} /><Txt x={0} y={0.34} s={0.98} c={DARK}>{i}</Txt></g>
      {i === 2 && <path d="M0 0V1" transform={`translate(${d * 2} -8.65) scale(1 ${p})`} stroke="#fff" strokeWidth={0.16} strokeDasharray="0.26 0.2" strokeLinecap="round" />}
    </g>); });
  const shot = t > cut ? 3 : t > fill - 0.12 ? 2 : t > this_ - 0.12 ? 1 : 0;
  const v = shot === 3 ? fly(t, [[cut, 1330, 610, 1.36], [he, 1330, 620, 1.38], [one, 1300, 640, 1.72], [LE(9) + 0.7, 1305, 645, 1.76]]) : shot === 2 ? fly(t, [[fill - 0.12, 960, 540, 1.16], [cut, 960, 535, 1.12]]) : shot === 1 ? fly(t, [[this_ - 0.12, 985, 468, 1.95], [fill, 985, 466, 2.02]]) : fly(t, [[L(9) - 0.4, 960, 545, 1.05], [this_, 960, 540, 1.12]]);
  const beat = Math.sin(t * 9), PXR = 1590, touch = pr(t, partner - 0.3, partner - 0.02) * (1 - pr(t, partner + 0.55, partner + 0.8));
  return (
    <g><Paint />
      <Place2 id="corner" v={v}>
        <ellipse cx={KX} cy={FLOOR - 8} rx={330} ry={16} fill="#6b4a63" opacity={0.26} />
        <At x={KX} y={KY} u={KU}>
          <Kite t={t} half={12.6} tail={0}>
            <Sil o={0.2} />
            <Tiger right={show} blink={shot === 1 ? 0 : wink(t)} look={shot === 1 ? 0.7 : 0} lookY={shot === 1 ? -0.8 : 0} grin={1} />
            {t < fill + 0.3 && <path d="M0 -12.2V10.8" stroke="#d81e5b" strokeWidth={0.26} strokeDasharray="0.9 0.5" />}
            {shot === 1 && <g>
              {strip(-1, two, steps)}{strip(1, partner + 0.12, partner + 0.36)}
              {t > steps && <g opacity={pr(t, steps + 0.05, steps + 0.3)}><Txt x={-4.5} y={-11.6} s={1.85} c="#ffffff">2 steps</Txt></g>}
              {t > partner && <g opacity={pr(t, partner + 0.4, partner + 0.62)}><Txt x={4.5} y={-11.6} s={1.85} c="#ffffff">2 steps</Txt></g>}
              <Ping t={t} a={this_ + 0.1} x={-2} y={-5.8} r={2.2} /><Ping t={t} a={partner} x={2} y={-5.8} r={2.2} />
            </g>}
          </Kite>
        </At>
        {/* he stands close for the one stripe, a little back for the rest */}
        {shot < 3 && <Zubin t={t} x={shot === 1 ? 1243 : 1405} id="paint" flip mood={shot === 2 ? 'happy' : 'happy2'} lx={-0.8} ly={shot === 1 ? -0.2 : 0} lean={shot === 1 ? mix(4, -4, touch) : -3 + 3 * beat * (shot === 2 ? 1 : 0.35)} dip={shot === 1 ? 0.012 + 0.03 * touch * Math.sin((t - partner) * 16) : 0} />}
        {(shot === 0 || shot === 2) && <Pintu t={t} x={330} s={0.9} feel="keen" trunk={mixT(TR.hang, TR.out, 0.5)} hold="brush" lx={0.9} ly={-0.3} ears={6 * beat} />}
        {(shot === 0 || shot === 2) && [[1660, '#fb8f2b'], [560, '#ef5f4c']].map(([x, c], i) => <Pot key={i} x={x as number} s={0.9} c={c as string} />)}
        {shot === 3 && <Pintu t={t} x={PXR} s={0.98} flip feel={t > he ? 'tired' : 'proud'} hold="brush" beret={popIn(t, done, 0.35)}
          trunk={t < done ? mixT(TR.out, TR.blow, 0.6 * pr(t, cut, done)) : t < he ? mixT(TR.blow, TR.brow, pr(t, done, done + 0.3, back)) : mixT(TR.brow, {a: 74, c: -66, l: 1}, pr(t, he, he + 0.4))} lx={t > he && t < one ? 0.1 : 0.9} ly={t > one ? 0 : -0.1} sweat={t > he ? pr(t, he, he + 0.3) : 0} sq={t > he ? 0.035 * sn(t, 0.7) : 0} lean={t > done && t < he ? -6 * pr(t, done, done + 0.3, back) : 0} ears={14 * ring(t, done)} />}
        {shot === 3 && <At x={KX} y={KY} u={KU}><Ping t={t} a={wd(9, 'whisker')} x={6.6} y={3.6} r={2.4} />{t > he && <g transform="translate(9 2.6)"><Spark x={0} y={0} r={1.5 * bump(t, one, one + 0.6)} c="#fff" /></g>}</At>}
      </Place2><Air t={t} /></g>
  );
};

/* 10  Here is the test. Fold the tiger along the line. Ear lands on ear. Eye lands on eye. */
const S10: React.FC<T> = ({t}) => {
  const f = wd(10, 'Fold') + 0.05, ear = wd(10, 'ear', 2) - 0.05, eye = wd(10, 'eye', 2) - 0.05, land = wd(10, 'line') + 0.25, let_go = f + 0.62;
  // it comes down almost all the way, and closes on the word: ear on ear
  const p = 0.87 * pr(t, f, land, eio) + 0.13 * pr(t, ear - 0.14, ear + 0.03, ei), v = knock(fly(t, [[L(10) - 0.4, 960, 530, 1.1], [f, 930, 505, 1.14], [land, 900, 495, 1.18], [ear - 0.4, 890, 492, 1.2], [LE(10) + 0.5, 890, 490, 1.22]], 0.5), t, ear + 0.03, 10, 0.3);
  const pull = Math.max(-20, (Math.atan((X0 + 10 * U * Math.cos(p * Math.PI) - zAt('reach', HX - 12, HAND.hook, {flip: true})[0]) / 437) * 180) / Math.PI), holding = t >= f - 0.15 && t < let_go;
  return (
    <g><Paint />
      <Studio t={t} v={v} pig={<Pigeon t={t} x={1700} y={686} flip head={18} a={t > ear ? 8 * ring(t, ear, 12, 3) : 0} />}>
        <At><Folded p={p} blink={t < f ? wink(t) : 0} /><SymLine t={t} p={1} y0={-11.4} />
          {t > land && <><Ping t={t} a={ear} x={-7} y={-8} r={2.4} /><Ping t={t} a={ear + 0.2} x={-7} y={-8} r={2.4} /><Ping t={t} a={eye} x={-4} y={-1} r={2.7} /><Ping t={t} a={eye + 0.2} x={-4} y={-1} r={2.7} /></>}</At>
        <Tape x={X0} y={130} s={52} p={1}>line of symmetry</Tape>
        <Zubin t={t} x={HX - 12} id={t < f - 0.15 ? 'explain' : holding ? 'reach' : 'delight'} flip={holding} mood={t < ear ? 'happy2' : 'happy'} was="happy2" since={ear} lx={-0.8} lean={holding ? pull : 0} />
        <Pintu t={t} x={PX} s={PS} feel={t > ear ? 'happy' : 'keen'} trunk={mixT(TR.hang, TR.up, 0.6 * pr(t, ear, ear + 0.3))} lx={0.9} ly={-0.3} cover={0} ears={t > ear ? 24 * bump(t, ear, ear + 0.5) : 0} />
      </Studio><Air t={t} /></g>
  );
};

/* the flag */
const LOW: P[] = [[0, 0], [6, 0], [6, 4]], TOP: P[] = [[0, 0], [0, 4], [6, 4]];
/** the kite's own tail: a string with bows comes down from the kite and is tied to the middle of the flag's short side */
const TailString: React.FC<T> = ({t}) => { const d = `M520 -60C${490 + sn(t, 2.2) * 6} 160 ${520 + sn(t, 2.2) * 8} 420 ${FX} ${FY - 1.4 * FU}`; return (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d={d} fill="none" stroke={INK} strokeWidth={9} /><path d={d} fill="none" stroke="#fff3d3" strokeWidth={4} />
    {[[511, 150, '#2fa8b8'], [530, 350, '#b0569b']].map(([x, y, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${84 - i * 22 + sn(t, 1.9, i * 0.3) * 8})`} stroke={INK} strokeWidth={5}><path d="M0 0L-46 -22V22ZM0 0L46 -22V22Z" fill={c as string} /><circle r={9} fill="#fff3d3" /></g>)}
  </g>
); };

/* 11  Your turn. The kite's flag is a long rectangle. A line from corner to corner makes two equal halves. But is it a line of symmetry? */
const S11: React.FC<T> = ({t}) => {
  const flag = wd(11, 'turn') - 0.1, from = wd(11, 'line') - 0.1, to = wd(11, 'corner', 2) + 0.1, eq = wd(11, 'equal') - 0.05, half = wd(11, 'halves') - 0.05, but = wd(11, 'But') - 0.15, sym = wd(11, 'line', 2) - 0.1;
  const v = fly(t, [[L(11) - 0.4, 1080, 530, 1.2], [flag, 960, 520, 1.18], [from, 960, 520, 1.2], [half + 0.4, 970, 515, 1.23], [but + 0.4, 950, 545, 1.08], [LE(11) + 2.2, 945, 545, 1.13]]);
  const open = pr(t, flag, flag + 0.55, back), p = pr(t, from, to), a = fp(0, 0), b = fp(6, 4), think = pr(t, but, but + 0.5);
  return (
    <g><Paint />
      <Studio t={t} v={v} pig={null}>
        <TailString t={t} />
        {open > 0 && (
          <g transform={`translate(${FX} 0) scale(${open} 1) translate(${-FX} 0)`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
            <rect x={FX} y={FY - 4 * FU} width={6 * FU} height={4 * FU} transform="translate(7 10)" fill="#5a3a63" stroke="none" opacity={0.2} />
            <rect x={FX} y={FY - 4 * FU} width={6 * FU} height={4 * FU} fill="url(#flagA)" />
            <path d={hem(HEM.low) + hem(HEM.top)} fill="none" stroke="#fff6d8" strokeWidth={4} strokeDasharray="13 9" strokeLinecap="round" />
            {t > eq && <path d={tri(LOW)} fill="#ff8d78" opacity={pr(t, eq, eq + 0.25)} />}
            {t > half && <path d={tri(TOP)} fill="#6fd3dc" opacity={pr(t, half, half + 0.25)} />}
            {t > eq && <path d={tri(LOW)} fill="#fff" stroke="none" opacity={0.6 * bump(t, eq, eq + 0.4)} />}{t > half && <path d={tri(TOP)} fill="#fff" stroke="none" opacity={0.6 * bump(t, half, half + 0.4)} />}
            <path d={hem(HEM.low) + hem(HEM.top)} fill="none" stroke="#fff6d8" strokeWidth={4} strokeDasharray="13 9" strokeLinecap="round" opacity={pr(t, eq, half + 0.3)} />
            <FlagFace t={t} x={1.75} y={2.75} s={popIn(t, flag + 0.5)} lx={t < from ? 0.2 : t < but ? mix(-0.9, 1, p) : 0.9 * sn(t, 1.7)} ly={t < from ? 0 : t < but ? mix(1, -0.6, p) : 0} lid={t > but ? 0.5 : 0} />
          </g>
        )}
        {p > 0 && <g strokeLinecap="round"><path d={`M${a}L${mix(a[0], b[0], p)} ${mix(a[1], b[1], p)}`} stroke="#fff" strokeWidth={15} /><path d={`M${a}L${mix(a[0], b[0], p)} ${mix(a[1], b[1], p)}`} stroke="#d81e5b" strokeWidth={8} />{[a, b].map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r={17 * popIn(t, i ? to - 0.1 : from, 0.3)} fill="#d81e5b" stroke="#fff" strokeWidth={5} />)}</g>}
        <Ribbon t={t} a={sym} x={935} y={766} s={62} r={0}>line of symmetry?</Ribbon>
        {t > but + 0.2 && <Pigeon t={t} x={1385} y={FLOOR + 8 - 130 * bump(t, but + 0.2, but + 0.65) + 160 * (1 - pr(t, but + 0.2, but + 0.5))} s={1.1} flip head={kf(t, [[but, 0], [but + 0.5, -28], [but + 1.5, -28], [but + 2, 30], [but + 3, 30], [but + 3.4, -50]])} />}
        <Zubin t={t} x={ZX + 60} id={t > but ? 'wonder' : 'explain'} mood={t > but ? 'sly' : 'happy2'} was="happy2" since={but} lx={0} lean={t > but ? 2 * sn(t, 2.6) : 0} />
        <Pintu t={t} x={PX} s={PS} feel={t > but ? 'pre' : 'calm'} trunk={mixT(TR.hang, TR.rest, think)} lx={0.8} ly={-0.4} lean={9 * think + 2 * sn(t, 2.6) * think} />
      </Studio><Air t={t} /></g>
  );
};

/* 12  Fold it, and see. No! Two corners stick out, like elbows. */
const S12: React.FC<T> = ({t}) => {
  const f = wd(12, 'Fold') + 0.1, see = wd(12, 'see') + 0.35, no = wd(12, 'No') - 0.03, two = wd(12, 'corners') - 0.1, stick = wd(12, 'stick') - 0.05, elb = wd(12, 'like') - 0.06;
  const c = Math.cos(pr(t, f, see, eio) * Math.PI), up = Math.sqrt(Math.max(0, 1 - c * c));
  const v = knock(fly(t, [[L(12) - 0.4, 945, 545, 1.13], [f, 945, 515, 1.13], [see, 945, 505, 1.14], [elb - 0.1, 950, 500, 1.15], [elb + 0.35, 950, 515, 1.09], [LE(12) + 0.6, 950, 515, 1.1]]), t, no, 14, 0.4);
  // when they have landed, the two free corners wave: along their own direction, away from the line
  const wag = t > stick ? 0.13 * Math.sin((t - stick) * 15) * Math.exp(-(t - stick) * 0.9) : 0, n: P = [-4 / Math.sqrt(52), 6 / Math.sqrt(52)];
  const still: P[] = [[0, 0], [0 + n[0] * wag, 4 + n[1] * wag], [6, 4]], moved: P[] = [[0, 0], [6 + n[0] * wag * -1, 0 - n[1] * wag], [6, 4]], face = pr(t, no, no + 0.3, back);
  const c1 = fp(0, 4), c2 = fp(30 / 13, 72 / 13);
  return (
    <g><Paint />
      <Studio t={t} v={v} pig={null}>
        <TailString t={t} />
        <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
          <path d={tri(still)} transform="translate(7 10)" fill="#5a3a63" stroke="none" opacity={0.2} />
          <path d={tri(still)} fill="#6fd3dc" /><g stroke="none"><path d={hem(HEM.top)} fill="none" stroke="#fff6d8" strokeWidth={4} strokeDasharray="13 9" strokeLinecap="round" /></g>
          <FlagFace t={t} x={1.75} y={2.75} lx={0.8} ly={0.7} s={1 - pr(t, f + 0.75, f + 0.95)} />
          <g>
            <path d={tri(moved, c)} transform={`translate(${6 + up * 10} ${9 + up * 22})`} fill="#5a3a63" stroke="none" opacity={0.2} />
            <path d={tri(moved, c)} fill={c > 0 ? '#ff8d78' : '#ffb9ab'} /><path d={tri(moved, c)} fill="#fff" stroke="none" opacity={0.3 * up} />
          </g>
        </g>
        <path d={hem(HEM.low, c)} fill="none" stroke={c > 0 ? '#fff6d8' : '#f08673'} strokeWidth={4} strokeDasharray="13 9" strokeLinecap="round" />
        <path d={`M${fp(0, 0)}L${fp(6, 4)}`} stroke="#fff" strokeWidth={15} strokeLinecap="round" /><path d={`M${fp(0, 0)}L${fp(6, 4)}`} stroke="#d81e5b" strokeWidth={8} strokeLinecap="round" />
        {[c1, c2].map((q, i) => { const a = two + i * 0.22, k = (t - a) / 0.7; return k <= 0 ? null : <g key={i} fill="none" strokeLinecap="round">{k < 1 && <circle cx={q[0]} cy={q[1]} r={30 + 60 * eo(cl(k))} stroke="#d81e5b" strokeWidth={14 * (1 - k)} />}{[-1, 0, 1].map((d) => { const g = (i ? -96 : -152) + d * 32, r = Math.PI / 180, s = 30 + 7 * Math.sin(t * 14); return <path key={d} d={`M${q[0] + Math.cos(g * r) * s} ${q[1] + Math.sin(g * r) * s}l${Math.cos(g * r) * 26 * popIn(t, a)} ${Math.sin(g * r) * 26 * popIn(t, a)}`} stroke="#d81e5b" strokeWidth={8} />; })}</g>; })}
        <FlagFace t={t} x={2.35} y={2.55} r={-33} s={face * 1.3} cross={1} lx={t > elb ? 0 : -0.6} />
        <Ribbon t={t} a={wd(11, 'line', 2) - 0.1} b={no} x={935} y={766} s={62} r={0}>line of symmetry?</Ribbon>
        <Zubin t={t} x={ZX + 60} id={t > elb ? 'shock' : t > no ? 'wonder' : 'delight'} mood={t > elb ? 'laugh' : t > no ? 'happy' : 'happy2'} lx={-0.4} lean={t > elb ? 3 * Math.sin(t * 9) : 0} dip={t > elb ? 0.02 : 0} />
        <Pintu t={t} x={PX} s={PS} feel={t > no ? 'oh' : 'keen'} trunk={TR.rest} lx={0.8} ly={-0.5} sq={t > elb ? 0.03 * Math.sin((t - elb) * 16) : 0} ears={t > elb ? 26 * Math.abs(Math.sin((t - elb) * 8)) : 0} lean={9 * (1 - pr(t, no, no + 0.2))} />
      </Studio><Air t={t} /></g>
  );
};

const Good: React.FC<T & {tail?: number; grin?: number; flash?: [number, number]}> = ({t, tail = 1, grin = 1.8, flash}) => {
  const id = React.useId().replace(/\W/g, '');
  return (
    <Kite t={t} half={12.6} tail={tail}><Sil o={0.2} /><Tiger blink={wink(t)} grin={grin} />
      {flash && <><clipPath id={id}><rect x={0} y={-14} width={14} height={28} /></clipPath>{[-1, 1].map((d) => <g key={d} transform={`scale(${d} 1)`}><g clipPath={`url(#${id})`}><Sil c="#fff27a" o={0.55 * flash[d < 0 ? 0 : 1]} /></g></g>)}</>}
    </Kite>
  );
};
const Sheet: React.FC<{children?: any}> = ({children}) => (
  <At x={SX} y={SY} u={U}><rect x={-SW} y={-SH} width={2 * SW} height={2 * SH} transform="translate(.25 .4)" fill="#5a3a63" opacity={0.2} /><rect x={-SW} y={-SH} width={2 * SW} height={2 * SH} fill="#ffffff" stroke={INK} strokeWidth={0.18} />{children}</At>
);
const POT = 545;

/* 13  Up goes the tiger, the same on both sides. But who left that paint open? Oh no. Pintu! */
const S13: React.FC<T> = ({t}) => {
  const up = wd(13, 'Up') - 0.1, same = wd(13, 'the', 2) - 0.1, s2 = wd(13, 'same'), both = wd(13, 'both') - 0.05, but = wd(13, 'But') - 0.15, open = wd(13, 'open') - 0.1, oh = wd(13, 'Oh') - 0.1, pin = wd(13, 'Pintu') - 0.1;
  if (t < same) {
    const p = pr(t, up - 0.1, same + 0.3, eo), k: P = [mix(960, 1200, p), mix(720, 330, p)], a = zAt('reel', 560, HAND.reel, {lean: 2});
    return (
      <g><Paint />
        <Place2 id="terrace" v={fly(t, [[L(13) - 0.4, 930, 560, 1.12], [same, 930, 520, 1.05]])}>
          <Thread a={a} b={k} /><At x={k[0]} y={k[1]} u={17} r={4 * sn(t, 1.6)}><Good t={t} /></At>
          <Zubin t={t} x={560} id="reel" mood="happy" lx={0.7} ly={-0.8} lean={2 + sn(t, 1.4)} />
        </Place2></g>
    );
  }
  if (t < but)
    return (
      <g><Paint />
        <Place2 id="sky" v={fly(t, [[same, 960, 520, 1.12], [but, 960, 480, 1.02]])}>
          <Thread a={[700, 1180]} b={[960, 470]} sag={60} />
          <At x={960 + 18 * sn(t, 2.3)} y={470 + 14 * sn(t, 1.7)} u={26} r={3 * sn(t, 2.1)}><Good t={t} flash={[bump(t, s2, s2 + 0.6), bump(t, both, both + 0.6)]} /></At>
        </Place2></g>
    );
  const wind = pr(t, open, pin) * Math.abs(Math.sin(((t - open) / (pin + 0.5 - open)) * Math.PI * 2.5)), trunk = mixT(mixT(TR.low, TR.out, 0.25 + 0.1 * sn(t, 0.8)), TR.curl, wind);
  const v = fly(t, [[but, 525, 800, 2], [open + 0.2, 515, 795, 1.92], [oh, 430, 730, 1.7], [pin, 900, 545, 1.08], [LE(13) + 0.6, 880, 550, 1.12]]);
  return (
    <g><Paint />
      <Studio t={t} v={v} sway={-2.2 * wind} pig={null} back={<g><path d={`M1420 640L${1452 + 14 * sn(t, 2)} 330`} stroke="#fffdf4" strokeWidth={2.5} /><At x={1452 + 14 * sn(t, 2)} y={300} u={3.6} r={5 * sn(t, 1.9)}><Good t={t} /></At></g>}>
        <Sheet />
        <Zubin t={t} x={ZX + 60} id={t > oh ? 'shock' : 'cheer'} mood={t > oh ? 'shock' : 'laugh'} lx={t > oh ? -0.9 : 0} ly={t > oh ? 0.2 : -0.8} dip={t > oh ? 0 : 0.03 * Math.abs(Math.sin(t * 6))} />
        <Pintu t={t} x={PX} s={PS} feel={t > open ? 'pre' : 'calm'} trunk={trunk} lx={0.8} ly={0.7 - wind} ears={-12 * wind} lean={-8 * wind} sq={0.08 * wind} />
        <Pot x={POT} s={1.05} />
      </Studio><Air t={t} /></g>
  );
};

/* 14  Aaa-choo! Paint, all over a clean sheet of paper. Zubin folds it, presses it, and opens it. A butterfly! Both sides match. "Done," says Pintu. And this time, it is. */
const S14: React.FC<T> = ({t}) => {
  const hit = wd(14, 'Aaa-choo!') + 0.24, zub = wd(14, 'Zubin') - 0.1, f = wd(14, 'folds') - 0.2, f1 = f + 0.65, press = wd(14, 'presses') - 0.05, o0 = wd(14, 'opens') - 0.15, o1 = o0 + 0.55, bf = wd(14, 'butterfly') - 0.1, both = wd(14, 'sides') - 0.15, match = wd(14, 'match') - 0.1, done = wd(14, 'Done') - 0.05, is = wd(14, 'is') + 0.05, end = LE(14);
  const bow = is + 0.15, tipAt = bow + 0.62, q = t - hit, gone = t >= hit;
  const v = knock(knock(fly(t, [[L(14) - 0.4, 880, 550, 1.12], [hit, 860, 560, 1.16], [hit + 0.25, 860, 540, 1.1], [zub, 900, 530, 1.14], [f, 960, 520, 1.18], [bf, 990, 505, 1.24], [match + 0.4, 990, 505, 1.26], [done - 0.1, 600, 603, 1.32], [is, 590, 604, 1.33], [tipAt, 580, 608, 1.33], [end + 1.6, 560, 640, 1.38], [end + 3.6, 440, 640, 1.75]]), t, hit, 30, 0.6), t, tipAt + 0.25, 10, 0.3);
  // the sheet: its right half folds over the middle line and back again
  const p = t < o0 ? pr(t, f, f1, eio) : 1 - pr(t, o0, o1, eio), c = Math.cos(p * Math.PI), printed = t > press + 0.2, sq = 0.018 * (bump(t, press, press + 0.22) + bump(t, press + 0.28, press + 0.5));
  // the butterfly: flaps once on the paper, then flies to the nose that made it
  const leave = done + 0.1, land = end + 1.9, trunkEnd: Trunk = {a: 40, c: -100, l: 1.02}, [nx, ny] = tipOf(PX, trunkEnd, PS), g = eio(cl((t - leave) / (land - leave)));
  const itch = pr(t, land + 0.3, land + 1.2), aside = end + 3.15, twitch = 0.3 * itch * (t > aside ? 0.25 : Math.abs(Math.sin((t - land) * 6))), [ix, iy] = tipOf(PX, mixT(trunkEnd, TR.curl0, twitch), PS), bx = mix(SX, nx + 4, g) + (ix - nx) + 190 * Math.sin(g * Math.PI * 2), by = mix(SY, ny - 44, g) + (iy - ny) - 210 * Math.sin(g * Math.PI), bs = U * mix(1, 0.3, pr(t, leave, leave + 1.2)), flap = t > bf + 0.45 && t < bf + 0.95 ? bump(t, bf + 0.45, bf + 0.95) * 0.75 : t > leave ? (0.42 + 0.42 * Math.sin(t * (t > land ? 4 : 15))) * pr(t, leave, leave + 0.2) : 0;
  const wing = Math.cos(flap * 1.25), body = popIn(t, bf, 0.35);
  const trunk: Trunk = !gone ? mixT(TR.curl0, TR.curl, 0.8) : q < 0.95 ? mixT(TR.blow, TR.hang, pr(t, hit + 0.45, hit + 0.95)) : t < done ? TR.hang : mixT(mixT(TR.hang, TR.rest, pr(t, done, done + 0.3)), trunkEnd, pr(t, end + 0.9, end + 1.5));
  const nod = bump(t, bow, bow + 1.25), tip = 84 * pr(t, tipAt, tipAt + 0.3, ei);
  const sheetHalf = (d: number) => <><rect x={d < 0 ? -SW : 0} y={-SH} width={SW + (d < 0 ? 0.12 : 0)} height={2 * SH} fill="#ffffff" /></>, id = React.useId().replace(/\W/g, '');
  const bfly = (
    <g>
      {[-1, 1].map((d) => <g key={d} transform={`scale(${wing} 1)`}><Printed side={d < 0 ? 'l' : 'r'} /></g>)}
      <g opacity={cl(body * 2)} strokeLinecap="round">
        {[-1, 1].map((d) => <g key={d}><path d={`M${d * 0.2} -4C${d * 0.6} -6.4 ${d * 1.8} ${-7.6 * body} ${d * 2.7} ${-7.5 * body}`} fill="none" stroke={INK} strokeWidth={0.26} /><circle cx={d * 2.7} cy={-7.5 * body} r={0.4 * body} fill={INK} /><ellipse cx={d * 0.52} cy={-3.5} rx={0.44 * body} ry={0.56 * body} fill="#fff" stroke={INK} strokeWidth={0.12} /><circle cx={d * 0.5} cy={-3.42} r={0.23 * body} fill={INK} /></g>)}
        <path d="M-0.5 -2.4Q0 -1.9 0.5 -2.4" fill="none" stroke="#fff" strokeWidth={0.2} />
      </g>
    </g>
  );
  return (
    <g><Paint />
      <Studio t={t} v={v} sway={gone ? 6 * ring(t, hit, 13, 3.2) : -2} pig={null} back={<g><path d={`M1420 640L${1452 + 14 * sn(t, 2)} 330`} stroke="#fffdf4" strokeWidth={2.5} /><At x={1452 + 14 * sn(t, 2)} y={300} u={3.6} r={5 * sn(t, 1.9)}><Good t={t} /></At></g>}>
        <At x={SX} y={SY} u={U}>
          <g transform={`scale(${-(1 - sq)} ${1 - sq})`}>
            <rect x={-SW} y={-SH} width={SW * (1 + Math.max(0, c))} height={2 * SH} transform="translate(.25 .4)" fill="#5a3a63" opacity={0.2} />
            <clipPath id={id + 'l'}><rect x={-SW} y={-SH} width={SW + 0.12} height={2 * SH} /></clipPath><clipPath id={id + 'r'}><rect x={0} y={-SH} width={SW} height={2 * SH} /></clipPath>
            <g clipPath={`url(#${id}l)`}>{sheetHalf(-1)}{printed ? t < leave && t < bf && <Printed side="l" /> : <g transform="scale(-1 1)"><Blobs k={(i) => popIn(t, hit + 0.42 + i * 0.07, 0.22)} /></g>}</g>
            <path d={`M0 ${-SH}H${-SW}V${SH}H0`} fill="none" stroke={INK} strokeWidth={0.18} />
            <g transform={`matrix(${Math.abs(c) < 0.015 ? 0.015 : c} ${-0.09 * Math.sin(p * Math.PI)} 0 1 0 0)`}>
              <g clipPath={`url(#${id}r)`}>{sheetHalf(1)}{printed ? t < leave && t < bf && <Printed side="r" /> : <g transform="scale(-1 1)"><Blobs k={(i) => popIn(t, hit + 0.42 + i * 0.07, 0.22)} /></g>}{c < 0 && <rect x={0} y={-SH} width={SW} height={2 * SH} fill="#fffaf0" />}</g>
              <path d={`M0 ${-SH}H${SW}V${SH}H0`} fill="none" stroke={INK} strokeWidth={0.18} />
            </g>
            {t > f && <path d={`M0 ${-SH}V${SH}`} stroke="#c9d6e6" strokeWidth={0.16} />}
          </g>
          {t >= bf && t < leave && bfly}
          {t > both && t < leave && [-1, 1].map((d) => <g key={d}><Ping t={t} a={d < 0 ? both : match} x={d * 5} y={-3.4} r={4.4} /></g>)}
          {t >= leave && <g opacity={0.2}><Printed /></g>}
        </At>
        {/* the paint flies in a curve from the pot to its place on the sheet */}
        {gone && q < 0.75 && BLOBS.map(([x, y, rx, , , col], i) => { const k = cl((q - i * 0.05) / 0.44), X = mix(POT + 40, SX + x * U, k), Y = mix(FLOOR - 100, SY + y * U, k) - 170 * Math.sin(k * Math.PI); return k <= 0 || k >= 1 ? null : <g key={i}>{[0, 1, 2].map((j) => <circle key={j} cx={X - j * 26} cy={Y + j * 16} r={(18 + rx * 7) * (1 - j * 0.3)} fill={col} stroke={INK} strokeWidth={3} />)}</g>; })}
        {t > bf && t < leave + 0.4 && <g opacity={0.9}>{[...Array(10)].map((_, i) => <Spark key={i} x={SX + Math.cos(i * 0.63) * 400} y={SY + Math.sin(i * 0.63) * 290} r={26 * bump(t, bf + (i % 5) * 0.12, bf + 0.7 + (i % 5) * 0.12)} c="#fff6b0" />)}</g>}
        <Zubin t={t} x={t > zub && t < bf ? ZX : ZX + 60} id={t < zub ? 'shock' : t < bf ? 'reach' : t < done ? 'cheer' : 'delight'} flip={t >= zub && t < bf} mood={t < zub ? 'shock' : t < bf ? 'sly' : t < done ? 'laugh' : 'happy'} lx={-0.8} ly={t < zub ? 0 : 0.1} lean={t >= zub && t < bf ? mix(-1, -15, p) - 4 * (bump(t, press, press + 0.22) + bump(t, press + 0.28, press + 0.5)) : gone && t < zub ? 6 * ring(t, hit, 11, 3) : 0} />
        <Pot x={POT} s={1.05} tip={tip + 5 * ring(t, tipAt + 0.3, 20, 6)} spill={pr(t, tipAt + 0.25, tipAt + 1.1, eo)} c="#fb8f2b" />
        <Pintu t={t} x={PX} s={PS} feel={!gone ? 'pre' : q < 0.6 ? 'sneeze' : t < bf ? 'oh' : t < done ? 'happy' : t < tipAt + 0.2 ? 'proud' : t > aside ? 'oh' : itch > 0 ? 'pre' : 'oh'} trunk={itch > 0 ? mixT(trunk, TR.curl0, twitch) : trunk}
          lx={t < done ? 0.9 : t < tipAt ? 0.1 : t < end + 1.4 ? 0.6 : t > aside ? 0 : 0.55} ly={t < done ? -0.2 : t > tipAt && t < end + 1.4 ? 0.8 : t > land ? 0.25 : 0.05} nod={nod} beret={t > done ? popIn(t, done, 0.35) : 0} ears={!gone ? -12 : 30 * Math.exp(-q * 3) + (t > done ? 8 * ring(t, done) : 0) - 14 * twitch / 0.3} lean={!gone ? -8 : 9 * Math.exp(-q * 4)} sq={!gone ? 0.08 : -0.1 * Math.exp(-q * 6)} />
        <Achoo t={t} a={hit} x={tipOf(PX, TR.blow, PS)[0]} y={tipOf(PX, TR.blow, PS)[1]} reach={760} />
        {t >= leave && <At x={bx} y={by} u={bs} r={12 * Math.sin(t * 3) * (1 - g)}>{bfly}</At>}
      </Studio><Air t={t} /></g>
  );
};

export const SCENES: Scene[] = [
  {C: S0}, {C: S1, from: ['#ffd257', 640, 540]}, {C: S2, from: ['#8fdfe6', 500, 640]}, {C: S3, from: ['#ff9c86', 900, 560]}, {C: S4, from: ['#6fa8ee', 960, 540]},
  {C: S5, k: 'cut'}, {C: S6, from: ['#ffd257', 700, 520]}, {C: S7, k: 'cut'}, {C: S8, k: 'cut'}, {C: S9, from: ['#ff9c86', 860, 520]}, {C: S10, from: ['#8fdfe6', 860, 520]},
  {C: S11, from: ['#ffd257', 960, 520]}, {C: S12, k: 'cut'}, {C: S13, from: ['#8fdfe6', 960, 400]}, {C: S14, k: 'cut'},
];
