// The things of this film, drawn in code: plant labels, bath, clock, calendar, sign, vegetables.
import React from 'react';
import {back, cl, ei, mix, pr, rnd, sn} from '@kit';
import {K, Txt, fontFamily, widthOf} from './text';
import {Dirt, INK, bump, ring} from './cast';
import {DAYS_IN_MONTH} from './numbers';

const line = {stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
/** writing inside an outlined drawing, without the drawing's outline */
const Word: React.FC<React.ComponentProps<typeof Txt>> = (q) => <g stroke="none"><Txt {...q} /></g>;
export const NAVY = '#24476b', PAINT = '#ee6a12';

/* ==== plant and vegetable drawings; 0,0 = the soil ==== */
/** a feathery carrot top, grown from g = 0 (nothing) to 1 (a bush about 260 tall) */
export const CarrotTop: React.FC<{t: number; g: number; s?: number; seed?: number; sway?: number}> = ({t, g, s = 1, seed = 0, sway = 1}) => {
  if (g <= 0.01) return null;
  const n = Math.max(2, Math.round(2 + g * 5));
  return (
    <g transform={`scale(${s})`} strokeLinecap="round" strokeLinejoin="round">
      {[...Array(n)].map((_, i) => {
        const u = n === 1 ? 0 : i / (n - 1) - 0.5, r = u * (50 + g * 34) + sn(t, 2.6, i * 0.17 + seed) * 2.4 * sway, l = (60 + 200 * g) * (1 - Math.abs(u) * 0.5) * (0.92 + rnd(i + seed) * 0.16) * Math.min(1, g * 6), m = Math.max(3, Math.round(l / 32));
        const fr = [...Array(m)].map((_, k) => { const q = (k + 1) / (m + 0.4), y = -l * q, w = (24 + 26 * g) * (1.15 - q * 0.75); return `M0 ${y + 10}Q${-w * 0.5} ${y + 4} ${-w} ${y - 14}M0 ${y + 10}Q${w * 0.5} ${y + 4} ${w} ${y - 14}`; }).join('') + `M0 0V${-l}`;
        return (
          <g key={i} transform={`rotate(${r})`} fill="none">
            <path d={fr} stroke="#2f6b34" strokeWidth={17} /><path d={fr} stroke={i % 2 ? '#79c24a' : '#5aad45'} strokeWidth={9.5} />
          </g>
        );
      })}
    </g>
  );
};
/** a sprout with two round leaves: g = 0..1 unrolls; droop = 0..1 */
export const Sprout: React.FC<{t: number; g: number; s?: number; droop?: number}> = ({t, g, s = 1, droop = 0}) => {
  if (g <= 0) return null;
  const h = 62 * g, sw = sn(t, 2.2) * 3;
  const l = 'M0 0C6 -30 40 -44 62 -30C66 -8 34 10 0 0Z';
  return (
    <g transform={`scale(${s})`} {...line}>
      <path d={`M0 6Q${-6 + sw} ${-h * 0.6} ${droop * 16} ${-h}`} fill="none" stroke={INK} strokeWidth={14} /><path d={`M0 6Q${-6 + sw} ${-h * 0.6} ${droop * 16} ${-h}`} fill="none" stroke="#a7d95c" strokeWidth={7} />
      <g transform={`translate(${droop * 16} ${-h}) rotate(${sw})`}>
        <g transform={`rotate(${mix(-70, 8, g) + droop * 74}) scale(${g})`}><path d={l} fill="url(#leaf)" /><path d="M6 -4Q30 -20 50 -22" fill="none" stroke="#d9f39a" strokeWidth={3} /></g>
        <g transform={`scale(-1 1) rotate(${mix(-70, 0, g) + droop * 80}) scale(${g * 0.92})`}><path d={l} fill="url(#leafD)" /><path d="M6 -4Q30 -20 50 -22" fill="none" stroke="#b7e27c" strokeWidth={3} /></g>
      </g>
    </g>
  );
};
/** radish leaves, g = 0..1 */
export const RadishTop: React.FC<{t: number; g: number; s?: number}> = ({t, g, s = 1}) => (
  <g transform={`scale(${s * mix(0.3, 1, g)})`} {...line}>
    {[-52, 46, -24, 22, 0].map((r, i) => (
      <g key={i} transform={`rotate(${r + sn(t, 2.4, i * 0.21) * 2.5}) scale(${i > 3 ? 1 : 0.88})`}>
        <path d="M-5 0C-6 -30 -10 -44 -22 -58C-16 -62 -34 -76 -36 -92C-24 -92 -36 -120 -28 -138C-14 -160 14 -160 28 -138C36 -120 24 -92 36 -92C34 -76 16 -62 22 -58C10 -44 6 -30 5 0Z" fill={i % 2 ? 'url(#leafD)' : 'url(#leaf)'} />
        <path d="M0 -8V-134M0 -66l-14 -12M0 -66l14 -12M0 -96l-14 -14M0 -96l14 -14" fill="none" stroke="#d9f39a" strokeWidth={3.5} />
      </g>
    ))}
  </g>
);
/** the fat radish; 0,0 = where leaves and root meet. bite = 0..1 */
export const Radish: React.FC<{t: number; s?: number; bite?: number; g?: number}> = ({t, s = 1, bite = 0, g = 1}) => {
  const id = React.useId().replace(/\W/g, '');
  return (
    <g transform={`scale(${s})`} {...line}>
      <RadishTop t={t} g={g} s={0.8} />
      <mask id={id} maskUnits="userSpaceOnUse" x={-150} y={-30} width={300} height={320}>
        <rect x={-150} y={-30} width={300} height={320} fill="#fff" />
        {bite > 0 && <g fill="#000">{[[78, 66, 34], [56, 104, 30], [88, 112, 38]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r * bite} />)}</g>}
      </mask>
      {bite > 0 && <path d="M0 -4C60 -12 96 30 92 78C88 130 40 160 0 164C-40 160 -88 130 -92 78C-96 30 -60 -12 0 -4Z" fill="#fff3f6" transform="translate(-6 0) scale(.95)" />}
      <g mask={`url(#${id})`}>
        <path d="M0 -4C60 -12 96 30 92 78C88 130 40 160 10 170Q4 200 14 226Q-12 200 -10 170C-40 160 -88 130 -92 78C-96 30 -60 -12 0 -4Z" fill="url(#pink)" />
        <path d="M-60 40Q-52 14 -26 12" stroke="#ffe3ec" strokeWidth={10} fill="none" opacity={0.85} />
        <path d="M-40 140Q0 168 42 138L10 172Q4 200 14 226Q-12 200 -10 170Z" fill="#fff" opacity={0.75} stroke="none" />
      </g>
    </g>
  );
};
/** a carrot with its top at 0,0, `l` long, hanging down. eaten = 0..1 leaves only a thin cob */
export const Carrot: React.FC<{t: number; l?: number; w?: number; s?: number; top?: number; sway?: number}> = ({t, l = 420, w = 86, s = 1, top = 1, sway = 1}) => (
  <g transform={`scale(${s})`} {...line}>
    <CarrotTop t={t} g={top} sway={sway} />
    <path d={`M0 -14C${w * 0.8} -26 ${w * 1.08} 24 ${w} ${l * 0.24}C${w * 0.86} ${l * 0.56} ${w * 0.4} ${l * 0.84} ${w * 0.1} ${l * 0.96}Q0 ${l * 1.03} ${-w * 0.08} ${l * 0.96}C${-w * 0.42} ${l * 0.84} ${-w * 0.86} ${l * 0.56} ${-w} ${l * 0.24}C${-w * 1.08} 24 ${-w * 0.8} -26 0 -14Z`} fill="url(#orange)" strokeWidth={7} />
    <path d={`M${-w * 0.62} ${l * 0.08}Q${-w * 0.78} ${l * 0.22} ${-w * 0.66} ${l * 0.42}`} stroke="#ffe0ad" strokeWidth={w * 0.13} fill="none" opacity={0.8} />
    {[[0.16, 0.3, 0.9], [0.27, -0.88, -0.4], [0.4, 0.1, 0.72], [0.53, -0.62, -0.1], [0.66, 0.05, 0.46], [0.78, -0.3, 0]].map(([y, a, b], i) => <path key={i} d={`M${a * w} ${l * y}Q${((a + b) / 2) * w} ${l * y + 9} ${b * w} ${l * y}`} stroke="#b84f12" strokeWidth={5} fill="none" opacity={0.75} />)}
  </g>
);
/** a little heap of soil */
export const Mound: React.FC<{x: number; y: number; s?: number; q?: number}> = ({x, y, s = 1, q = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + q * 0.15)} ${s * (1 - q * 0.4)})`} {...line}>
    <path d="M-84 8C-70 -16 -46 -18 -34 -32C-14 -46 18 -44 34 -30C52 -26 66 -8 86 8Q0 24 -84 8Z" fill="url(#soil)" stroke="#4a2c1b" />
    <path d="M-40 -8l12 -4M4 -24l13 2M30 -4l12 3M-10 2l12 -2" stroke="#b98558" strokeWidth={5} fill="none" />
  </g>
);
export const Seed: React.FC<{x: number; y: number; s?: number; a?: number; kind?: 'radish' | 'mango'}> = ({x, y, s = 1, a = 0, kind = 'radish'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...line}>
    {kind === 'radish' ? <path d="M-13 2C-13 -14 10 -18 14 -2C15 12 -10 16 -13 2Z" fill="#d79a63" /> : (
      <g><path d="M-58 4C-56 -30 -10 -46 30 -30C62 -16 64 14 34 28C-4 42 -52 34 -58 4Z" fill="url(#mango)" /><path d="M-44 4Q0 -16 48 -2M-38 16Q0 6 40 14M-30 -12Q4 -30 34 -18" stroke="#a97d3c" strokeWidth={4} fill="none" /></g>
    )}
  </g>
);
export const Pot: React.FC<{x: number; y: number; s?: number; children?: any; sq?: number}> = ({x, y, s = 1, children, sq = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + sq * 0.4)} ${s * (1 - sq)})`} {...line}>
    <ellipse cy={0} rx={96} ry={13} fill="#2f2030" opacity={0.22} stroke="none" />
    <path d="M-88 -128L-64 -6Q0 10 64 -6L88 -128Z" fill="url(#pot)" />
    <path d="M-66 -96L-50 -22" stroke="#ffc09a" strokeWidth={10} opacity={0.6} fill="none" />
    <ellipse cy={-140} rx={92} ry={20} fill="#6b4328" />
    <g transform="translate(0 -142)">{children}</g>
    <path d="M-100 -146V-116Q0 -92 100 -116V-146Q0 -118 -100 -146Z" fill="url(#pot)" />
    <path d="M-86 -132Q-60 -120 -30 -117" stroke="#ffc09a" strokeWidth={7} opacity={0.7} fill="none" />
  </g>
);

/* ==== small drawings for the plant labels, about 90 wide, centred on 0,0 ==== */
export const Icon: React.FC<{k: string}> = ({k}) => (
  <g {...line} strokeWidth={4.5}>
    {k === 'minutes' && <g><path d="M-44 -2H44Q42 34 18 36H-18Q-42 34 -44 -2Z" fill="url(#tub)" /><path d="M-24 36l-6 9M24 36l6 9" fill="none" /><g fill="url(#foam)">{[[-26, -8, 15], [-6, -18, 18], [18, -11, 16], [2, -36, 11]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}</g></g>}
    {k === 'hours' && <g transform="rotate(-38)"><rect x={-9} y={-52} width={18} height={56} rx={8} fill="url(#wood)" /><rect x={-16} y={2} width={32} height={15} fill="url(#steel)" /><path d="M-16 17H16C18 36 8 42 0 56C-8 42 -18 36 -16 17Z" fill="url(#orange)" /></g>}
    {k === 'days' && <g transform="translate(0 32) scale(.98)"><Sprout t={0} g={1} /><path d="M-34 8Q0 -14 34 8Z" fill="url(#soil)" /></g>}
    {k === 'weeks' && <g transform="translate(0 -12) scale(.3)"><Radish t={0} /></g>}
    {k === 'months' && <g transform="rotate(28) translate(0 -20) scale(.26)"><Carrot t={0} l={270} w={70} top={0.4} /></g>}
    {k === 'years' && <g><path d="M-7 44Q-2 10 -4 -4H6Q4 10 10 44Z" fill="url(#woodD)" /><path d="M0 -50C26 -52 46 -36 44 -16C40 4 18 8 0 6C-20 8 -42 2 -44 -16C-46 -36 -24 -52 0 -50Z" fill="url(#leafD)" />{[[-22, -8], [4, -22], [24, -6]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={7} ry={9} fill="#ffb02e" strokeWidth={3} />)}</g>}
  </g>
);
export const LABELS = [{w: 'minutes', x: 215, h: 34}, {w: 'hours', x: 470, h: 96}, {w: 'days', x: 694, h: 158}, {w: 'weeks', x: 916, h: 220}, {w: 'months', x: 1176, h: 282}] as const;
/** a wooden plant label that is pushed into the soil at moment a. x,y = the soil; h = how much stick shows; the words sit on the board */
export const PlantLabel: React.FC<{t: number; a: number; x: number; y: number; h: number; w: string; s?: number; k?: number}> = ({t, a, x, y, h, w, s = 56, k = 1}) => {
  if (t < a - 0.3) return null;
  const W = widthOf(w, s) + s * 0.95, H = 196, d = pr(t, a - 0.3, a, ei), dy = (1 - d) * -760 - ring(t, a, 5, 7) * 14, wob = ring(t, a, 4, 4) * 4 + sn(t, 5, x) * 0.35;
  return (
    <g>
      <g transform={`translate(${x} ${y}) scale(${k})`} {...line}>
        <clipPath id={'pl' + w}><rect x={-400} y={-3000} width={800} height={3004} /></clipPath>
        <g clipPath={`url(#pl${w})`}>
          <g transform={`translate(0 ${dy}) rotate(${wob})`}>
            <path d={`M-17 ${-h - 30}H17V26L0 60L-17 26Z`} fill="url(#wood)" /><path d={`M-7 ${-h}V8`} stroke="#fbe0b4" strokeWidth={5} opacity={0.7} />
            <rect x={-W / 2 + 4} y={-h - H + 9} width={W} height={H} rx={30} fill="#2f2030" opacity={0.2} stroke="none" />
            <rect x={-W / 2} y={-h - H} width={W} height={H} rx={30} fill="url(#wood)" strokeWidth={6} />
            <rect x={-W / 2 + 13} y={-h - H + 13} width={W - 26} height={H - 26} rx={19} fill="#fff9e8" strokeWidth={3.5} />
            <g transform={`translate(0 ${-h - H + 66}) scale(.98)`}><Icon k={w} /></g>
            <Word x={0} y={-h - 27} s={s} c={NAVY}>{w}</Word>
          </g>
        </g>
        <path d="M-40 8C-34 -10 -12 -14 0 -12C16 -14 34 -8 42 8Q0 18 -40 8Z" fill="url(#soil)" stroke="#4a2c1b" strokeWidth={4} opacity={d >= 1 ? 1 : 0} />
      </g>
      <Dirt t={t} a={a} x={x} y={y} n={12} v={360 * k} s={k} />
    </g>
  );
};
/** all the labels that already stand in the bed at moment t; when = the moments they were pushed in */
export const Labels: React.FC<{t: number; when: number[]; y?: number}> = ({t, when, y = 868}) => <g>{LABELS.map((l, i) => when[i] !== undefined && <PlantLabel key={l.w} t={t} a={when[i]} x={l.x} y={y} h={l.h} w={l.w} />)}</g>;

/* ==== the wet sign ==== */
/** letters of wet paint; n = how many are painted */
export const Wet: React.FC<{s: number; n?: number; c?: string; o?: number; shine?: boolean; drips?: boolean}> = ({s, n = 7, c = PAINT, o = 1, shine = true, drips = true}) => {
  const q = 'CARROTS', all = widthOf(q, s, 0.03);
  let X = -all / 2;
  return (
    <g opacity={o} fontFamily={fontFamily} fontWeight={800} strokeLinejoin="round">
      {[...q].map((ch, i) => {
        const w = widthOf(ch, s), x = X + w / 2;
        X += w + 0.03 * s;
        const k = cl(n - i);
        return k <= 0 ? null : (
          <g key={i} opacity={k}>
            {drips && (i === 1 || i === 4 || i === 6) && <path d={`M${x + s * 0.12} ${s * 0.3}V${s * (0.5 + (i % 3) * 0.05)}`} stroke={c} strokeWidth={s * 0.07} strokeLinecap="round" />}
            <text x={x} y={s * 0.35} textAnchor="middle" fontSize={s * K} fill={c} stroke={c} strokeWidth={s * 0.045}>{ch}</text>
            {shine && <text x={x} y={s * 0.35} textAnchor="middle" fontSize={s * K} fill="none" stroke="#ffd9a8" strokeWidth={s * 0.02} strokeDasharray={`${s * 0.16} ${s * 0.5}`} transform={`translate(${-s * 0.015} ${-s * 0.02})`} opacity={0.9}>{ch}</text>}
          </g>
        );
      })}
    </g>
  );
};
/** the painted board; 0,0 = its middle. w x h = 560 x 156 */
export const SignBoard: React.FC<{n?: number; smudge?: number; stick?: number}> = ({n = 7, smudge = 0, stick = 0}) => (
  <g {...line}>
    {stick > 0 && <path d={`M-20 60H20V${stick}H-20Z`} fill="url(#woodD)" strokeWidth={6} />}
    <rect x={-280} y={-70} width={560} height={156} rx={24} fill="#8f5a2c" strokeWidth={7} />
    <rect x={-280} y={-80} width={560} height={156} rx={24} fill="url(#wood)" strokeWidth={7} />
    <rect x={-264} y={-65} width={528} height={126} rx={16} fill="#fffaf0" strokeWidth={3.5} />
    <g transform="translate(0 -4)"><Wet s={104} n={n} drips={smudge < 0.5} /></g>
    {smudge > 0 && <g opacity={smudge} fill="#fffaf0"><ellipse cx={-52} cy={34} rx={74} ry={13} /><ellipse cx={60} cy={34} rx={74} ry={13} /></g>}
  </g>
);

/* ==== the bath ==== */
export const Tub: React.FC<{t: number; x: number; y: number; s?: number; a?: number; foam?: number; inside?: React.ReactNode}> = ({t, x, y, s = 1, a = 0, foam = 1, inside}) => {
  const blob = (i: number, lay: number) => {
    const row = Math.floor(i / 6), u = (i % 6) / 5 - 0.5, h = 70 * row;
    return <circle key={i} cx={u * (430 - row * 78) + sn(t, 1.9, i * 0.23) * 6} cy={-258 - h * foam - rnd(i + lay) * 26 + sn(t, 1.5, i * 0.31) * 5} r={(50 + rnd(i * 3 + lay) * 24) * Math.min(1, foam * 1.4)} fill="url(#foam)" stroke="#8fb4cc" strokeWidth={4} />;
  };
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...line}>
      <ellipse cy={2} rx={270} ry={24} fill="#2f2030" opacity={0.22} stroke="none" />
      <path d="M-170 -46Q-214 -30 -204 0M170 -46Q214 -30 204 0" fill="none" stroke={INK} strokeWidth={24} /><path d="M-170 -46Q-214 -30 -204 0M170 -46Q214 -30 204 0" fill="none" stroke="#eab84a" strokeWidth={13} />
      {foam > 0.05 && [...Array(6)].map((_, i) => blob(i, 0))}
      {inside}
      {foam > 0.05 && [...Array(foam > 1.1 ? 12 : 6)].map((_, i) => blob(i, 9)).reverse()}
      <path d="M-290 -236Q-300 -262 -262 -262H262Q300 -262 290 -236C284 -110 232 -28 130 -26H-130C-232 -28 -284 -110 -290 -236Z" fill="url(#tub)" strokeWidth={8} />
      <path d="M-298 -240Q-300 -266 -268 -266H268Q300 -266 298 -240Q296 -226 268 -226H-268Q-296 -226 -298 -240Z" fill="#ffffff" strokeWidth={7} />
      <path d="M-246 -190Q-236 -110 -180 -70" stroke="#fff" strokeWidth={16} fill="none" opacity={0.9} />
      {[-120, 40, 180].map((q, i) => <path key={q} d={`M${q} -228q-4 ${40 + i * 10} 14 ${46 + i * 12}q18 -8 10 ${-46 - i * 12}Z`} fill="#fff" stroke="#8fb4cc" strokeWidth={4} opacity={foam > 0.4 ? 1 : 0} />)}
    </g>
  );
};
export const Bubbles: React.FC<{t: number; a: number; b?: number; x: number; y: number; n?: number; w?: number; h?: number}> = ({t, a, b = 1e9, x, y, n = 14, w = 400, h = 460}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const p = (((t - a) * (0.35 + rnd(i) * 0.3) + rnd(i * 5)) % 1 + 1) % 1, r = 9 + rnd(i * 7) * 18, born = t - p / 0.5;
      return t < a || born > b ? null : <g key={i} transform={`translate(${x + (rnd(i * 3) - 0.5) * w + sn(t, 2.3, i * 0.3) * 18} ${y - p * h}) scale(${bump(p, -0.1, 1.05)})`}><circle r={r} fill="#ffffff" opacity={0.42} stroke="#7fb3d1" strokeWidth={3.5} /><path d={`M${-r * 0.5} ${-r * 0.2}q${r * 0.15} ${-r * 0.35} ${r * 0.45} ${-r * 0.4}`} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" /></g>;
    })}
  </g>
);

/* ==== the clock ==== */
/** min = where the long hand points, in minutes; hour = hours; arc = [from, to] minutes coloured on the face; open = 0..1 the face springs open */
export const Clock: React.FC<{x: number; y: number; r: number; min: number; hour: number; arc?: [number, number]; numbers?: number; broken?: number; children?: any; a?: number}> = ({x, y, r, min, hour, arc, numbers = 12, broken = 0, children, a = 0}) => {
  const P = (m: number, q: number) => `${(Math.sin((m / 30) * Math.PI) * q).toFixed(1)} ${(-Math.cos((m / 30) * Math.PI) * q).toFixed(1)}`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 200})`} {...line}>
      <circle cx={6} cy={12} r={206} fill="#2f2030" opacity={0.2} stroke="none" />
      <circle r={204} fill="url(#brass)" strokeWidth={8} /><circle r={174} fill="#fffdf6" strokeWidth={5} />
      {arc && arc[1] - arc[0] > 0.02 && <path d={`M0 0L${P(arc[0], 168)}A168 168 0 0 1 ${P(arc[1], 168)}Z`} fill="#ff9d4a" opacity={0.75} stroke="none" />}
      {[...Array(60)].map((_, i) => <path key={i} d={`M${P(i, i % 5 ? 156 : 146)}L${P(i, 168)}`} strokeWidth={i % 5 ? 3.5 : 8} />)}
      {[...Array(12)].map((_, i) => i < numbers && <Word key={i} x={Math.sin(((i + 1) / 6) * Math.PI) * 118} y={-Math.cos(((i + 1) / 6) * Math.PI) * 118 + 15} s={43} c={INK}>{i + 1}</Word>)}
      <g transform={`rotate(${hour * 30})`}><path d="M0 22V-78" strokeWidth={21} /><path d="M0 22V-78" strokeWidth={11} stroke="#4f86b8" /></g>
      <g transform={`rotate(${min * 6 + broken * 20})`}><path d={`M0 30V-132`} strokeWidth={17} /><path d="M0 30V-132" strokeWidth={8} stroke="#ef5a48" /></g>
      <circle r={15} fill="url(#brass)" />
      {children}
    </g>
  );
};
/** a spring that has jumped out: l = length, at 0,0 pointing up */
export const Spring: React.FC<{l: number; w?: number; n?: number}> = ({l, w = 34, n = 7}) => {
  const d = [...Array(n * 12 + 1)].map((_, i) => { const u = i / (n * 12); return `${i ? 'L' : 'M'}${(Math.sin(u * n * Math.PI * 2) * w).toFixed(1)} ${(-u * l + Math.cos(u * n * Math.PI * 2) * w * 0.28).toFixed(1)}`; }).join('');
  return <g fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={16} /><path d={d} stroke="#b9cfdd" strokeWidth={8} /></g>;
};

/* ==== the calendar: 7 columns, a month of 30 days ==== */
const ROWC = ['#ffd25e', '#ffb27a', '#f8a3bd', '#a9dc8c', '#a9d8ee'];
export const cell = (i: number, c: number): [number, number] => [(i % 7) * c - 3 * c, c * 1.15 + Math.floor(i / 7) * c + c / 2];
export const pageH = (c: number) => c * 1.15 + 5 * c + c * 0.18;
/** 0,0 = the middle of its top edge. c = the side of one square; fill = squares already coloured; now = the square that glows; pop(i) = scale of a square */
export const Calendar: React.FC<{t: number; c: number; fill?: number; now?: number; pop?: (i: number) => number; numbers?: boolean; roll?: number; tint?: string; children?: any}> = ({t, c, fill = 0, now = -1, pop = () => 1, numbers = true, roll = 1, tint = '#4f9fd0', children}) => {
  const id = React.useId().replace(/\W/g, ''), W = 7 * c + c * 0.36, H = pageH(c), h = Math.max(c * 0.25, H * roll);
  return (
    <g {...line}>
      <rect x={-W / 2 + 8} y={12} width={W} height={h} rx={c * 0.12} fill="#2f2030" opacity={0.18} stroke="none" />
      <clipPath id={id}><rect x={-W / 2 - 4} y={-4} width={W + 8} height={h + 4} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={-W / 2} y={0} width={W} height={H} rx={c * 0.12} fill="#fffdf6" strokeWidth={6} />
        {/* the picture at the top: hills and a glass house, no writing */}
        <clipPath id={id + 'h'}><path d={`M${-W / 2 + 6} ${c * 0.98}V${c * 0.16}Q${-W / 2 + 6} 5 ${-W / 2 + c * 0.14} 5H${W / 2 - c * 0.14}Q${W / 2 - 6} 5 ${W / 2 - 6} ${c * 0.16}V${c * 0.98}Z`} /></clipPath>
        <g clipPath={`url(#${id}h)`} stroke="none">
          <rect x={-W / 2} y={0} width={W} height={c} fill={tint} /><path d={`M${-W / 2} ${c * 0.8}Q${-W * 0.28} ${c * 0.3} 0 ${c * 0.72}T${W / 2} ${c * 0.56}V${c}H${-W / 2}Z`} fill="#8fcf72" /><path d={`M${-W / 2} ${c * 0.95}Q${-W * 0.1} ${c * 0.62} ${W * 0.2} ${c * 0.86}T${W / 2} ${c * 0.8}V${c}H${-W / 2}Z`} fill="#5fb357" />
          <circle cx={W * 0.3} cy={c * 0.36} r={c * 0.18} fill="#ffe27a" />
        </g>
        <path d={`M${-W / 2 + 4} ${c * 0.98}H${W / 2 - 4}`} strokeWidth={5} />
        {[...Array(DAYS_IN_MONTH)].map((_, i) => {
          const [x, y] = cell(i, c), on = i < fill, q = c * 0.45, k = pop(i);
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${k})`} data-square={i + 1} data-on={on || i === now ? 1 : 0}>
              <rect x={-q} y={-q} width={q * 2} height={q * 2} rx={c * 0.12} fill={i === now ? '#ffe65c' : on ? ROWC[Math.floor(i / 7)] : '#f1f5f6'} stroke={i === now ? '#e8840f' : on ? INK : '#9db3bd'} strokeWidth={i === now ? c * 0.07 : c * 0.028} />
              {numbers && <Word x={0} y={c * 0.17} s={c * 0.46} c={on || i === now ? INK : '#5f7884'}>{i + 1}</Word>}
            </g>
          );
        })}
        {children}
      </g>
      {roll < 1 && <g><rect x={-W / 2 - 8} y={h - c * 0.2} width={W + 16} height={c * 0.36} rx={c * 0.18} fill="#efe6d2" strokeWidth={6} /><path d={`M${-W / 2 + 8} ${h - c * 0.08}H${W / 2 - 8}`} stroke="#fff" strokeWidth={6} /></g>}
      <rect x={-W / 2 - 12} y={-c * 0.09} width={W + 24} height={c * 0.2} rx={c * 0.1} fill="url(#woodD)" strokeWidth={6} />
      <path d={`M${-W * 0.3} ${-c * 0.05}L0 ${-c * 0.42}L${W * 0.3} ${-c * 0.05}`} fill="none" strokeWidth={6} />
    </g>
  );
};
/** a cloth tab on the edge of the calendar, for "1 week". x,y = the edge of the page, at the middle of the row */
export const Tab: React.FC<{t: number; a: number; x: number; y: number; s?: number; c: string; children: string}> = ({t, a, x, y, s = 50, c, children}) => {
  if (t < a) return null;
  const w = widthOf(children, s) + s * 1.1, k = pr(t, a, a + 0.3, back), h = s * 1.7;
  return (
    <g transform={`translate(${x} ${y}) rotate(${ring(t, a, 3, 4) * 5}) scale(${k} 1)`} {...line}>
      <path d={`M-14 ${-h / 2 + 7}H${w}L${w + 4} 7L${w} ${h / 2 + 7}H-14Z`} fill="#2f2030" opacity={0.18} stroke="none" />
      <path d={`M-14 ${-h / 2}H${w - 8}Q${w + 8} 0 ${w - 8} ${h / 2}H-14Z`} fill={c} strokeWidth={5.5} />
      <path d={`M0 ${-h / 2 + 9}H${w - 20}M0 ${h / 2 - 9}H${w - 20}`} stroke="#fff" strokeWidth={3.5} strokeDasharray="11 8" opacity={0.75} />
      <Word x={w / 2 - 2} y={s * 0.35} s={s} c={INK}>{children}</Word>
    </g>
  );
};
export {ROWC};

/* ==== his dinner things; 0,0 = the middle ==== */
export const Plate: React.FC<{s?: number; flat?: number}> = ({s = 1, flat = 0.34}) => (
  <g transform={`scale(${s} ${s * flat})`} {...line}><circle r={78} cy={16} fill="#9db8cc" /><circle r={78} fill="#fff" strokeWidth={7} /><circle r={62} fill="none" stroke="#4f9fd0" strokeWidth={7} /><circle r={46} fill="#eef5fa" stroke="none" /></g>
);
export const Fork: React.FC<{s?: number; gleam?: number}> = ({s = 1, gleam = 0}) => (
  <g transform={`scale(${s})`} {...line}>
    <path d="M-8 70Q-10 10 -5 -14C-24 -20 -26 -38 -24 -74H-14V-42H-5V-78H5V-42H14V-74H24C26 -38 24 -20 5 -14Q10 10 8 70Q0 80 -8 70Z" fill="url(#steel)" />
    {gleam > 0 && <path transform={`translate(-14 -64) scale(${40 * gleam})`} d="M0-1Q.12-.12 1 0Q.12.12 0 1Q-.12.12-1 0Q-.12-.12 0-1Z" fill="#fff" stroke="none" />}
  </g>
);
export const Book: React.FC<{open?: number; flip?: number}> = ({flip = 0}) => (
  <g {...line}>
    <path d="M0 40C-30 24 -66 24 -84 30V-44C-60 -52 -28 -50 0 -34C28 -50 60 -52 84 -44V30C66 24 30 24 0 40Z" fill="#e4583f" strokeWidth={6} />
    <path d="M0 -30C-24 -44 -52 -46 -74 -40V20C-52 16 -24 20 0 32C24 20 52 16 74 20V-40C52 -46 24 -44 0 -30Z" fill="#fff" strokeWidth={4} />
    <path d="M0 -30V32" />
    {flip > 0 && <path d={`M0 -30C${mix(24, -24, flip)} ${-50 - bump(flip, 0, 1) * 20} ${mix(52, -52, flip)} ${-50 - bump(flip, 0, 1) * 30} ${mix(74, -74, flip)} ${-40 - bump(flip, 0, 1) * 26}V${20 - bump(flip, 0, 1) * 20}C${mix(52, -52, flip)} 14 ${mix(24, -24, flip)} 18 0 32Z`} fill="#fffdf2" strokeWidth={4} />}
    <g strokeWidth={0}><path d="M-52 8C-46 -14 -30 -18 -22 -4Z" fill="#fb8c2c" /><circle cx={42} cy={-10} r={13} fill="#ffd84a" /></g>
  </g>
);
/** drops running down the glass */
export const GlassRain: React.FC<{t: number; o?: number; y1?: number}> = ({t, o = 1, y1 = 800}) => (
  <g opacity={o} strokeLinecap="round">
    {[...Array(44)].map((_, i) => { const y = ((t * (120 + rnd(i) * 240) + rnd(i * 3) * 1000) % (y1 + 100)) - 60, x = rnd(i * 7) * 1900 + 10; return y > y1 - 30 ? null : <g key={i}><path d={`M${x} ${y - 46}V${y}`} stroke="#ffffff" strokeWidth={5} opacity={0.5} /><path d={`M${x} ${y - 8}C${x + 9} ${y + 4} ${x + 7} ${y + 14} ${x} ${y + 14}C${x - 7} ${y + 14} ${x - 9} ${y + 4} ${x} ${y - 8}Z`} fill="#e8f7ff" stroke="#6fa6c4" strokeWidth={2.5} /></g>; })}
  </g>
);
export const Zzz: React.FC<{t: number; a: number; x: number; y: number}> = ({t, a, x, y}) => {
  if (t < a) return null;
  const p = ((t - a) % 1.7) / 1.7, r = 8 + 30 * Math.sin(Math.min(1, p * 1.25) * Math.PI * 0.62);
  return <g transform={`translate(${x} ${y})`}><circle cx={r * 0.8} cy={-r * 0.3} r={Math.max(1, r)} fill="#dff3ff" opacity={0.8} stroke="#6fa6c4" strokeWidth={4} /><path d={`M${r * 0.35} ${-r * 0.6}q${r * 0.12} ${-r * 0.3} ${r * 0.4} ${-r * 0.35}`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" /></g>;
};
