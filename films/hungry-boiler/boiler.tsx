// Bholu, the boiler who never stops eating: round copper body, two pressure gauges for eyes, a furnace door for a mouth.
import React from 'react';
import {blink, cl, eio, mix, pr, rnd, sn, type P} from '@kit';
import {INK, fluff, useId} from './cast';

export type Feel = 'calm' | 'happy' | 'sly' | 'shock' | 'worry' | 'laugh' | 'hungry' | 'proud' | 'sleepy' | 'flat';
/** lid = upper lid down, la = its slant (plus = worried), low = lower lid up, brow = height, ba = slant, smile -1..1, w = mouth width, arc = laughing eyes, pup = pupil */
type L_ = {lid: number; la: number; low: number; brow: number; ba: number; smile: number; w: number; arc: number; pup: number};
const F = (o: Partial<L_>): L_ => ({lid: 0.12, la: 0, low: 0, brow: 0, ba: 0, smile: 0.35, w: 1, arc: 0, pup: 1, ...o});
const FEEL: Record<Feel, L_> = {
  calm: F({}),
  happy: F({low: 0.28, brow: 8, ba: 4, smile: 1, w: 1.08}),
  proud: F({lid: 0.36, brow: 8, ba: 6, smile: 0.8}),
  sly: F({lid: 0.42, la: -8, low: 0.16, brow: 0, ba: -7, smile: 0.7}),
  shock: F({lid: 0, brow: 24, ba: 6, smile: -0.1, w: 0.72, pup: 0.7}),
  worry: F({lid: 0.14, la: 12, brow: 12, ba: 16, smile: -0.6, w: 0.86}),
  laugh: F({arc: 1, brow: 16, ba: 6, smile: 1, w: 1.12}),
  hungry: F({lid: 0, brow: 12, ba: -10, smile: 0.9, w: 1.12, pup: 1.35}),
  sleepy: F({lid: 0.62, la: 5, brow: 4, ba: 6, smile: 0.05, w: 0.8}),
  flat: F({lid: 0.3, brow: -3, smile: 0, w: 0.82}),
};

/** a brass mitten; n = how many fingers are up (0 = a fist, 9 = an open hand). x,y = the middle of the palm, a = where the fingers point (0 = up) */
export const Hand: React.FC<{x: number; y: number; s?: number; a?: number; n?: number; flip?: boolean}> = ({x, y, s = 1, a = 0, n = 9, flip}) => {
  const f: [number, number, number][] = n === 9 ? [[-24, -40, -30], [-6, -54, -8], [14, -50, 14]] : ([[-20, -52, -22], [2, -60, 0], [23, -50, 22]] as [number, number, number][]).slice(0, n);
  const D = (w: number, c: string) => (
    <g stroke={c} strokeWidth={w} strokeLinecap="round" fill="none">
      {f.map(([X, Y, r], i) => <path key={i} d={`M${X * 0.5} -10L${X + r * 0.15} ${Y}`} />)}
      <path d={n === 9 ? 'M16 6Q38 2 42 -14' : 'M14 8Q30 4 20 -10'} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
      {D(29, INK)}<circle r={29} fill={INK} />{D(18, '#f3c050')}<circle r={24} fill="url(#brassG)" />
      <path d="M-20 22H20V36H-20Z" fill="url(#copperV)" stroke={INK} strokeWidth={5} />
    </g>
  );
};

/** the body's outline: a ball (fat 0..1), or a ball with a grand piano in it (piano 0..1) */
const shape = (fat: number, piano: number) => {
  const rx = 205 + fat * 48, ry = 212 + fat * 12, N = 84;
  let d = '';
  for (let i = 0; i < N; i++) {
    const g = (i / N) * Math.PI * 2, c = Math.cos(g), s = Math.sin(g), n = 2.25, e = 2 / n;
    const X = Math.sign(c) * Math.abs(c) ** e * rx, Y = Math.sign(s) * Math.abs(s) ** e * ry;
    // the piano: a long box low down, its raised lid at the upper left, three legs that poke out below
    const k = 2 / 6.5, bx = Math.sign(c) * Math.abs(c) ** k * (s > 0 ? 318 : 262 - 34 * c), by = Math.sign(s) * Math.abs(s) ** k * (s > 0 ? 150 : c < 0.1 ? 250 : 172);
    const x = mix(X, bx, piano), y = mix(Y, by, piano) + mix(0, 30, piano);
    d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${(y - 280).toFixed(1)}`;
  }
  return d + 'Z';
};

export type BholuProps = {
  t: number; x: number; y: number; s?: number; feel?: Feel; was?: Feel; since?: number; lx?: number; ly?: number; open?: number; puff?: number; fat?: number; piano?: number;
  l?: P; r?: P; ln?: number; rn?: number; la?: number; ra?: number; fire?: number; keys?: number; dial?: string; sq?: number; a?: number; pipe?: boolean; steam?: number; pot?: number;
  food?: React.ReactNode; hold?: React.ReactNode; front?: React.ReactNode; head?: boolean; shut?: number; tongue?: number; shadow?: boolean; bib?: boolean; armless?: boolean;
};
/** x,y = the floor between his feet. About 560 high, 420 wide at s = 1. Hands l, r and food are in his own coordinates: mouth 0,-196; eyes ±82,-356; belly 0,-120 */
export const Bholu: React.FC<BholuProps> = ({
  t, x, y, s = 1, feel = 'calm', was = feel, since = 0, lx = 0, ly = 0, open = 0, puff = 0, fat = 0, piano = 0, l, r, ln = 0, rn = 0, la, ra, fire = 1, keys = 0, dial = '#fffbea', sq = 0, a = 0,
  pipe, steam = 0, pot = 0, food, hold, front, head, shut = 0, tongue = 0, shadow = true, bib, armless,
}) => {
  const id = useId(), p = pr(t, since, since + 0.18, eio), A = FEEL[was], B = FEEL[feel];
  const m = Object.fromEntries(Object.keys(B).map((k) => [k, mix(A[k as keyof L_], B[k as keyof L_], p)])) as L_;
  const body = shape(fat, piano), breathe = sn(t, 2.6) * 0.008, W = 205 + fat * 48 + piano * 70;
  const mw = 104 * m.w * (1 + puff * -0.35), c = m.smile * 24 * (1 - open * 0.5), up = -open * 34 - keys * 20 - (open < 0.05 ? 4 : 0), dn = -4 + open * 134 - piano * open * 22;
  const mouth = `M${-mw} ${-c}Q0 ${m.smile * 20 + up} ${mw} ${-c}Q${mw * 0.98} ${dn} 0 ${dn + m.smile * 12}Q${-mw * 0.98} ${dn} ${-mw} ${-c}Z`;
  const arm = (d: number) => {
    const [hx, hy] = (d < 0 ? l : r) || [d * (W + 34 + sn(t, 2.8, d * 0.2) * 4), -150 + sn(t, 2.8, d * 0.2 + 0.2) * 5], sx = d * (W - 12), sy = -262;
    const dx = hx - sx, dy = hy - sy, D = Math.hypot(dx, dy), sag = Math.max(20, 90 - D * 0.1), mx = (sx + hx) / 2 + d * sag * (Math.abs(dy) > Math.abs(dx) ? 0.9 : 0.1), my = (sy + hy) / 2 + sag * 0.9;
    const path = `M${sx} ${sy}Q${mx} ${my} ${hx} ${hy}`, ang = (d < 0 ? la : ra) ?? (Math.atan2(hx - mx, -(hy - my)) * 180) / Math.PI;
    return (
      <g key={d}>
        <path d={path} stroke={INK} strokeWidth={36} fill="none" strokeLinecap="round" />
        <path d={path} stroke="#c97745" strokeWidth={25} fill="none" strokeLinecap="round" />
        <path d={path} stroke="#f0b283" strokeWidth={7} fill="none" strokeLinecap="round" transform="translate(-3 -5)" />
        <circle cx={sx} cy={sy} r={27} fill="url(#brassG)" stroke={INK} strokeWidth={6} />
        <Hand x={hx} y={hy} n={d < 0 ? ln : rn} a={ang} flip={d < 0} />
      </g>
    );
  };
  const eye = (d: number) => {
    const R = 48, q = `${id}e${d < 0 ? 'l' : 'r'}`, lid = Math.max(m.lid, blink(t, 0.6), shut), pr0 = 20 * m.pup;
    return (
      <g key={d} transform={`translate(${d * 82} -356)`}>
        <circle r={63} fill="url(#brass)" stroke={INK} strokeWidth={6} />
        <circle r={R} fill={dial} stroke={INK} strokeWidth={4} />
        <g strokeLinecap="round">{[...Array(9)].map((_, i) => { const g = ((-215 + i * 31) * Math.PI) / 180; return <path key={i} d={`M${Math.cos(g) * 44} ${Math.sin(g) * 44}L${Math.cos(g) * (i % 2 ? 38 : 34)} ${Math.sin(g) * (i % 2 ? 38 : 34)}`} stroke={i > 6 ? '#e4583f' : '#8a6a4a'} strokeWidth={i > 6 ? 5 : 3} />; })}</g>
        {m.arc > 0.5 ? <path d="M-28 12Q0 -30 28 12" fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" /> : (
          <g>
            <clipPath id={q}><circle r={R} /></clipPath>
            <g clipPath={`url(#${q})`}>
              <g transform={`translate(${cl(lx, -1, 1) * 22} ${cl(ly, -1, 1) * 20})`}><circle r={pr0} fill="#2a1a16" /><circle cx={-7} cy={-8} r={7} fill="#fff" /><circle cx={7} cy={8} r={3.5} fill="#fff" opacity={0.8} /></g>
              <g transform={`rotate(${m.la * d})`}><rect x={-70} y={-R - 34} width={140} height={34 + lid * R * 2} fill="#d9824e" stroke={INK} strokeWidth={5} /><path d={`M-60 ${-R + lid * R * 2 - 12}H60`} stroke="#f7c094" strokeWidth={5} opacity={0.7} /></g>
              {lid > 0.9 && <path d="M-32 6Q0 30 32 6" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />}
              {m.low > 0.02 && <rect x={-70} y={R - m.low * R * 1.4} width={140} height={90} fill="#c9713f" stroke={INK} strokeWidth={5} />}
            </g>
            <circle r={R} fill="none" stroke={INK} strokeWidth={4} />
          </g>
        )}
        <path d="M-44 -30A54 54 0 0 1 -10 -53" fill="none" stroke="#fffbe0" strokeWidth={6} strokeLinecap="round" />
        <g transform={`translate(0 ${-74 - m.brow}) rotate(${m.ba * d})`}><path d="M-40 5Q0 -12 40 5" stroke={INK} strokeWidth={24} fill="none" strokeLinecap="round" /><path d="M-40 5Q0 -12 40 5" stroke="#6d6a7c" strokeWidth={13} fill="none" strokeLinecap="round" /></g>
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y})`}>
      {shadow && !head && <ellipse cy={2} rx={(W + 30) * s} ry={24 * s} fill="#5b4a6b" opacity={0.3} />}
      <g transform={`rotate(${a}) scale(${s * (1 + sq * 0.5 - breathe)} ${s * (1 - sq + breathe)})`} strokeLinejoin="round" strokeLinecap="round">
        {pipe && (
          <g>
            <rect x={-46} y={-1500} width={92} height={1040} fill="url(#copperPipe)" stroke={INK} strokeWidth={6} />
            <linearGradient id="copperPipe"><stop offset="0" stopColor="#a9532d" /><stop offset=".3" stopColor="#ffc896" /><stop offset=".6" stopColor="#d27a45" /><stop offset="1" stopColor="#8f4326" /></linearGradient>
            {[-560, -860].map((q) => <rect key={q} x={-60} y={q} width={120} height={30} rx={9} fill="url(#brass)" stroke={INK} strokeWidth={6} />)}
            {/* a glass window: the steam goes up */}
            <rect x={-34} y={-812} width={68} height={234} rx={26} fill="#bfe9f7" stroke={INK} strokeWidth={6} />
            {steam > 0 && <g><clipPath id={id + 'g'}><rect x={-31} y={-809} width={62} height={228} rx={24} /></clipPath><g clipPath={`url(#${id}g)`}>{[...Array(9)].map((_, i) => { const q = (t * 1.5 + i / 9) % 1; return <circle key={i} cx={Math.sin(i * 2.4 + t * 5) * 14} cy={-560 - q * 280} r={(17 + 9 * rnd(i)) * steam} fill="#fff" stroke="#9cc6d8" strokeWidth={3} />; })}</g></g>}
            <path d="M-22 -796V-640" stroke="#fff" strokeWidth={8} opacity={0.8} />
          </g>
        )}
        {!head && [-1, 1].map((d) => <path key={d} d={`M${d * 70} -84V-34Q${d * 70} -26 ${d * 80} -24H${d * 142}Q${d * 156} 2 ${d * 134} 4H${d * 40}Q${d * 22} 2 ${d * 26} -20L${d * 30} -84Z`} fill="url(#iron)" stroke={INK} strokeWidth={6} />)}
        {!pipe && <g><rect x={-54} y={-528} width={108} height={56} rx={10} fill="url(#copperV)" stroke={INK} strokeWidth={6} /><rect x={-68} y={-540} width={136} height={24} rx={11} fill="url(#brass)" stroke={INK} strokeWidth={6} /></g>}
        {pot > 0 && <Bouquet t={t} k={pot} />}
        <path d={body} fill="url(#copper)" stroke={INK} strokeWidth={9} />
        <clipPath id={id + 'b'}><path d={body} /></clipPath>
        <g clipPath={`url(#${id}b)`}>
          <path d={`M-360 -96Q0 -46 360 -96V-60Q0 -10 -360 -60Z`} fill="url(#brass)" stroke={INK} strokeWidth={5} />
          <path d="M-360 -466Q0 -430 360 -466V-448Q0 -412 -360 -448Z" fill="url(#brass)" stroke={INK} strokeWidth={4} />
          {[...Array(9)].map((_, i) => <circle key={i} cx={-240 + i * 60} cy={-54 - ((i - 4) / 4) ** 2 * 20} r={7} fill="#fff0ae" stroke={INK} strokeWidth={3.5} />)}
          <path d={`M${W * 0.98} -420Q${W * 1.02} -120 ${W * 0.3} -40H${W * 1.4}V-420Z`} fill="#7a3a2a" opacity={0.2} />
          <path d="M-150 -400Q-196 -330 -186 -230" stroke="#fff0dc" strokeWidth={20} fill="none" opacity={0.75} />
          {piano > 0.4 && <path d={`M-250 -470L60 -494M-300 -170H300`} stroke="#8f4326" strokeWidth={8} opacity={0.7 * piano} fill="none" />}
        </g>
        {[-1, 1].map((d) => <circle key={d} cx={d * (146 - puff * 34)} cy={-214 + puff * 16} r={26 + puff * 40} fill={puff > 0.1 ? '#f0925c' : '#e8663f'} stroke={puff > 0.1 ? INK : 'none'} strokeWidth={6} opacity={puff > 0.1 ? 1 : 0.45} />)}
        {puff > 0.1 && [-1, 1].map((d) => <path key={d} d={`M${d * 112 - 34} -224Q${d * 112 - 24} -246 ${d * 112} -248`} stroke="#ffe2c8" strokeWidth={10} fill="none" />)}
        {!armless && arm(-1)}
        {/* the furnace door is his mouth */}
        <g transform="translate(0 -196)">
          <path d={mouth} fill="none" stroke={INK} strokeWidth={40} /><path d={mouth} fill="#e9b344" stroke="url(#brass)" strokeWidth={28} />
          <path d={mouth} fill="#4a1c1a" stroke={INK} strokeWidth={6} />
          <clipPath id={id + 'm'}><path d={mouth} /></clipPath>
          <g clipPath={`url(#${id}m)`}>
            {fire > 0 && <g opacity={cl(open * 3)}><ellipse cy={dn + 6} rx={mw} ry={70 * open + 10} fill="#ff8a2e" opacity={0.75 * fire} />{[...Array(6)].map((_, i) => { const h = (50 + 46 * Math.abs(sn(t, 0.5 + rnd(i) * 0.3, rnd(i * 3)))) * open * fire, X = -mw * 0.8 + (i / 5) * mw * 1.6; return <path key={i} d={`M${X - 24} ${dn + 16}Q${X - 22} ${dn - h * 0.5} ${X + sn(t, 0.7, i) * 9} ${dn - h}Q${X + 24} ${dn - h * 0.4} ${X + 24} ${dn + 16}Z`} fill={i % 2 ? '#ffd45a' : '#ffae38'} />; })}</g>}
            {tongue > 0 && <path d={`M-52 ${dn + 20}Q-56 ${dn - 40 * tongue} 0 ${dn - 46 * tongue}Q56 ${dn - 40 * tongue} 52 ${dn + 20}Z`} fill="#e8687a" stroke={INK} strokeWidth={5} />}
            {keys > 0 && (
              <g>{[...Array(9)].map((_, i) => { const w = (mw * 2) / 9, dip = Math.max(0, Math.sin(t * 17 + i * 2.1)) ** 3 * 16; return <rect key={i} x={-mw + i * w} y={up * 0.55 - 26 + dip} width={w} height={84 * keys} rx={6} fill="#fffdf4" stroke={INK} strokeWidth={4} />; })}
                {[1, 2, 4, 5, 6, 8].map((i) => { const w = (mw * 2) / 9; return <rect key={i} x={-mw + i * w - w * 0.3} y={up * 0.55 - 26} width={w * 0.6} height={48 * keys} rx={4} fill="#2c2030" />; })}
                {[...Array(7)].map((_, i) => { const w = (mw * 1.7) / 7, dip = Math.max(0, Math.sin(t * 15 + i * 1.7 + 1)) ** 3 * 14; return <rect key={i} x={-mw * 0.85 + i * w} y={dn - 38 + dip} width={w} height={90} rx={6} fill="#fffdf4" stroke={INK} strokeWidth={4} />; })}</g>
            )}
          </g>
        </g>
        {food}
        <g transform="translate(0 -276)" ><circle r={25} fill="none" stroke={INK} strokeWidth={17} /><circle r={25} fill="none" stroke="#e4583f" strokeWidth={9} /><path d="M-20 0H20M0 -20V20" stroke={INK} strokeWidth={10} /><path d="M-20 0H20M0 -20V20" stroke="#ff8a6c" strokeWidth={4} /><circle r={8} fill="#ffd34d" stroke={INK} strokeWidth={4} /></g>
        {[-1, 1].map(eye)}
        {bib && <g><path d="M-96 -86Q0 -50 96 -86L74 34Q0 56 -74 34Z" fill="#fffdf4" stroke={INK} strokeWidth={6} /><path d="M-60 20Q0 38 60 20" stroke="#e4583f" strokeWidth={6} fill="none" strokeDasharray="14 9" /></g>}
        {hold}
        {!armless && arm(1)}
        {front}
      </g>
    </g>
  );
};

export const Sunflower: React.FC<{x: number; y: number; s?: number; a?: number; stem?: number; face?: boolean; t?: number}> = ({x, y, s = 1, a = 0, stem = 0, face, t = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {stem > 0 && <g><path d={`M0 0Q14 ${stem / 2} 0 ${stem}`} stroke={INK} strokeWidth={17} fill="none" /><path d={`M0 0Q14 ${stem / 2} 0 ${stem}`} stroke="#6db84c" strokeWidth={9} fill="none" /><path d={`M6 ${stem * 0.55}q40 -44 66 -10q-30 30 -66 10Z`} fill="url(#leafA)" stroke={INK} strokeWidth={4} /></g>}
    {[...Array(12)].map((_, i) => <path key={i} d="M-15 -24Q-20 -62 0 -74Q20 -62 15 -24Z" transform={`rotate(${i * 30})`} fill={i % 2 ? '#ffd23e' : '#ffbf2a'} stroke={INK} strokeWidth={4} />)}
    <circle r={33} fill="#9a5a2a" stroke={INK} strokeWidth={4.5} /><circle cx={-6} cy={-7} r={22} fill="#b8733a" opacity={0.7} />
    {face && <g><circle cx={-10} cy={-5} r={4.5} fill={INK} /><circle cx={10} cy={-5} r={4.5} fill={INK} /><path d={`M-9 9Q0 ${16 + sn(t, 2) * 2} 9 9`} stroke={INK} strokeWidth={4} fill="none" /></g>}
  </g>
);
const Bouquet: React.FC<{t: number; k: number}> = ({t, k}) => (
  <g transform={`translate(0 -524) scale(${k})`} strokeLinejoin="round">
    {[-64, -40, -16, 12, 38, 62].map((q, i) => <g key={q} transform={`rotate(${q + sn(t, 3.2, i * 0.2) * 3})`}><path d="M0 10Q-34 -70 0 -170Q34 -70 0 10Z" fill={`url(#leaf${'ABC'[i % 3]})`} stroke={INK} strokeWidth={5} /></g>)}
    {([[-150, -96, 0.8, -38], [142, -104, 0.84, 36], [-74, -186, 0.98, -16], [82, -196, 0.94, 16], [2, -110, 0.9, 0]] as number[][]).map(([X, Y, z, a], i) => (
      <g key={i} transform={`rotate(${sn(t, 3.4, i * 0.23) * 3})`}><path d={`M0 6Q${X * 0.3} ${Y * 0.7} ${X} ${Y}`} stroke="#4f9a40" strokeWidth={9} fill="none" /><Sunflower t={t} x={X} y={Y} s={z} a={a} face={i > 1} /></g>
    ))}
    {[[-96, -58, '#f0567a'], [104, -48, '#ff9a5c'], [-20, -36, '#f0567a'], [48, -70, '#b48cf0']].map(([X, Y, c], i) => <g key={i}><path d={fluff(26, 6, t, i, 0.5)} transform={`translate(${X} ${Y})`} fill={c as string} stroke={INK} strokeWidth={4} /><circle cx={X as number} cy={Y as number} r={8} fill="#ffe27a" /></g>)}
  </g>
);
