// The captain (painted), the postcards with real handwriting, the plane, the small animals and all the props.
import React from 'react';
import {Pic, back, cl, ei, eio, eo, hOf, mix, pr, rnd, sc, sn, type Mood, type P, type View} from '@kit';
import {PaintedFace, type Head as FaceHead} from './faces';
import {CREAM, K, Txt, fontFamily, widthOf} from './text';
import {Camel, INK, type Kind} from './camel';

export {INK};
export const popIn = (t: number, a: number, d = 0.4) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
export const bump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));
/** a bounce that starts strong and dies down */
export const boing = (t: number, a: number, f = 16, d = 4) => (t < a ? 0 : Math.sin((t - a) * f) * Math.exp(-(t - a) * d));

/* ---- places: the action is pinned to the painting ---- */
const pin = (v: View) => { const z = Math.max(1.02, v.z); return {z, cx: 960 + cl(v.cx - 960, -(1050 - 960 / z), 1050 - 960 / z), cy: 540 + cl(v.cy - 540, -(588 - 540 / z), 588 - 540 / z)}; };
export const Set: React.FC<{id: string; v: View; blur?: number; flip?: boolean; r?: number; children?: any}> = ({id, v, blur, flip, r = 0, children}) => {
  const f = pin(v), b = blur ?? cl((f.z - 1.35) / 0.6);
  return (
    <g transform={`translate(960 540) rotate(${r}) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>
      <g transform={flip ? 'translate(1920 0) scale(-1 1)' : undefined}>{b < 1 && <Pic id={id} x={-96} y={-54} w={2112} />}{b > 0 && <Pic id={id + '_blur'} x={-96} y={-54} w={2112} op={b} />}</g>
      {children}
    </g>
  );
};
export const Paint: React.FC = () => (
  <defs>
    {([['cSnow', ['#ffffff', '#f2f8ff', '#cfe0f2']], ['cSand', ['#ffe0a0', '#f3bf6b', '#dc9a45']], ['cWood', ['#d69a5c', '#b0713a', '#8b5327']], ['cCoral', ['#ff8f78', '#ea5f49', '#bf4032']], ['cCream', ['#fffdf2', '#fbeccb', '#e3c792']], ['cLeaf', ['#5fae86', '#2f8267', '#1f5f52']], ['cSteel', ['#ffffff', '#cfdde8', '#8ba5b8']], ['cIce', ['#ffffff', '#c6ecff', '#7cc4ec']], ['cBlue', ['#6bb4e6', '#3a86c4', '#235f97']], ['cStone', ['#ffffff', '#efe9dc', '#c9bda6']]] as [string, string[]][]).map(([id, c]) => (
      <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</linearGradient>
    ))}
    <radialGradient id="cSun"><stop offset="0" stopColor="#fff8c4" /><stop offset=".7" stopColor="#ffd23a" /><stop offset="1" stopColor="#ffa92a" /></radialGradient>
    <radialGradient id="cWarm"><stop offset="0" stopColor="#ffb14a" stopOpacity=".85" /><stop offset="1" stopColor="#ffb14a" stopOpacity="0" /></radialGradient>
  </defs>
);

/* ---- Captain Meher. She never walks: the shot changes instead ---- */
const HEADS: Record<string, FaceHead> = {
  fly: {x: 214, y: 118, r: 52, nose: 27, lips: 49, turn: 26, tilt: 2, skin: '#cc8a5c', build: 'woman'},
  cards: {x: 239, y: 121, r: 57, nose: 29, lips: 52, skin: '#cc8a5c', build: 'woman'},
  down: {x: 311, y: 135, r: 52, nose: 27, lips: 48, turn: 27, tilt: 17, skin: '#cc8a5c', build: 'woman'},
  explain: {x: 334, y: 116, r: 52, nose: 28, lips: 50, turn: -24, tilt: -2, skin: '#cc8a5c', build: 'woman'},
  giggle: {x: 218, y: 117, r: 52, nose: 28, lips: 50, turn: 22, tilt: 2, skin: '#cc8a5c', build: 'woman'},
};
export type CapId = 'fly' | 'cards' | 'down' | 'explain' | 'giggle';
const RULER = hOf('explain', 1 / sc('explain', 1));
type CapP = {t: number; id: CapId; x: number; y: number; gh: number; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; lean?: number; dip?: number; flip?: boolean; a?: number};
export const Cap: React.FC<CapP> = ({t, id, x, y, gh, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0, lean = 0, dip = 0, flip, a = 0}) => {
  const W = 1 / sc(id, 1), H = hOf(id, W), k = gh / RULER;
  return <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1) rotate(${a}) skewX(${-lean}) scale(${k * (1 + dip * 0.3)} ${k * (1 - dip) * (1 + sn(t, 2.8) * 0.003)}) translate(${-W / 2} ${-H})`}><Pic id={id} x={0} y={0} w={W} /><PaintedFace t={t} head={HEADS[id]} mood={mood} was={was} p={pr(t, since, since + 0.22, eio)} lx={flip ? -lx : lx} ly={ly} seed={0.4} /></g>;
};
export const capAt = (id: CapId, x: number, y: number, gh: number, px: number, py: number, flip = false): P => { const W = 1 / sc(id, 1), k = gh / RULER; return [x + (px - W / 2) * k * (flip ? -1 : 1), y - (hOf(id, W) - py) * k]; };

/* ---- handwriting: every letter is a pen stroke, so it can be written ---- */
const PEN: Record<string, [number, string[]]> = {
  a: [48, ['M38 -42C18 -54 2 -38 4 -18C6 2 26 4 37 -20L40 -46C36 -20 38 -2 50 -5']], l: [27, ['M2 -12C22 -40 28 -98 16 -98C4 -96 4 -30 10 -8C14 2 24 0 29 -8']],
  i: [25, ['M6 -44C4 -20 4 -2 12 -1C18 0 22 -4 26 -10', 'M8 -68l2 3']], s: [38, ['M32 -42C20 -52 6 -42 12 -30C18 -20 34 -20 30 -6C24 4 8 2 2 -8']],
  w: [66, ['M4 -44C2 -12 10 2 20 -4C28 -10 30 -30 30 -42C30 -12 38 4 50 -4C60 -14 60 -34 58 -46']], e: [40, ['M6 -24C22 -22 36 -30 32 -42C26 -52 6 -46 5 -22C5 2 26 4 38 -10']],
  A: [74, ['M2 2C16 -30 30 -76 40 -100C46 -70 54 -30 66 2', 'M12 -34C30 -40 46 -38 62 -36']], R: [68, ['M8 0C10 -34 10 -70 8 -98', 'M-2 -90C30 -110 62 -96 56 -72C50 -54 28 -50 12 -50C30 -44 44 -20 66 0']],
  g: [47, ['M38 -42C18 -54 2 -38 4 -20C6 0 28 0 37 -22L40 -46C40 -10 42 30 22 34C8 36 4 24 14 14C24 6 38 0 49 -8']], h: [50, ['M6 -98C8 -60 6 -30 6 0C8 -24 18 -46 30 -44C42 -40 34 -14 38 -4C42 2 48 -2 52 -8']],
  t: [36, ['M18 -84C16 -50 12 -16 18 -4C22 2 30 -2 36 -8', 'M2 -54C14 -57 24 -57 37 -59']], f: [37, ['M40 -88C30 -104 16 -92 16 -66C16 -30 18 0 12 28', 'M0 -46C14 -49 24 -49 37 -50']],
  u: [47, ['M4 -44C2 -14 6 2 18 -2C30 -8 34 -28 34 -44C34 -20 36 -2 48 -6']], r: [35, ['M4 -44C8 -28 8 -14 8 0C8 -24 16 -46 33 -42']],
  b: [46, ['M6 -98C6 -60 6 -30 8 -4C22 6 40 -6 38 -26C34 -46 14 -42 8 -20']], ',': [18, ['M9 -5C11 4 6 12 2 16']], '.': [14, ['M5 -3l1.5 1.5']],
};
const GAPW = 7, SPACE = 34;
export const penWidth = (q: string) => [...q].reduce((n, c) => n + (c === ' ' ? SPACE : PEN[c][0] + GAPW), -GAPW);
/** x,y = the left end of the line it is written on; h = height of a capital; p = how much has been written, 0..1 */
export const Hand: React.FC<{x: number; y: number; h: number; p?: number; c?: string; w?: number; seed?: number; children: string}> = ({x, y, h, p = 1, c = '#27457e', w = 9, seed = 1, children}) => {
  const n = [...children].reduce((q, ch) => q + (ch === ' ' ? 0 : PEN[ch][1].length), 0);
  let X = 0, i = 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${h / 100})`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" data-word={children}>
      {[...children].map((ch, k) => {
        if (ch === ' ') { X += SPACE; return null; }
        const at = X; X += PEN[ch][0] + GAPW;
        return <g key={k} transform={`translate(${at} ${(rnd(k + seed) - 0.5) * 8}) rotate(${(rnd(k * 3 + seed) - 0.5) * 6})`}>{PEN[ch][1].map((d, j) => { const q = cl(p * n - i++); return q <= 0 ? null : <path key={j} d={d} pathLength={1} strokeDasharray={q >= 1 ? undefined : '1 1'} strokeDashoffset={q >= 1 ? undefined : 1 - q} />; })}</g>;
      })}
    </g>
  );
};

/* ---- postcards, 900 x 600 ---- */
const CW = 900, CH = 600;
const Edge: React.FC = () => <><rect x={-CW / 2 + 8} y={-CH / 2 + 16} width={CW} height={CH} rx={16} fill="#2b1a10" opacity={0.22} /><rect x={-CW / 2} y={-CH / 2} width={CW} height={CH} rx={16} fill="#fffaf0" stroke={INK} strokeWidth={6} /></>;
/** the back: a line down the middle, a stamp, a postmark, and the writing */
export const CardBack: React.FC<{p?: number; who?: Kind | 'both'; lines?: string[]; h?: number}> = ({p = 1, who = 'toofan', lines = ['All is well'], h}) => {
  const long = lines[0].length > 14, H = h ?? (long ? 92 : 112), c = who === 'momo' ? '#8a2f5d' : '#27457e', n = lines.length;
  return (
    <g>
      <Edge />
      <rect x={-CW / 2 + 20} y={-CH / 2 + 20} width={CW - 40} height={CH - 40} rx={8} fill="none" stroke="#ecd9b4" strokeWidth={3} />
      {/* small stains from the journey */}
      <ellipse cx={-330} cy={215} rx={46} ry={34} fill={who === 'momo' ? '#eec987' : '#cfe6f5'} opacity={0.6} /><ellipse cx={-272} cy={240} rx={16} ry={11} fill={who === 'momo' ? '#eec987' : '#cfe6f5'} opacity={0.6} />
      {!long && <path d="M176 -120V240" stroke="#cbb488" strokeWidth={4} />}
      {/* the ruled lines it is written on */}
      {lines.map((_, i) => <path key={i} d={`M-405 ${(long ? 18 : 28) + i * 150}H${long ? 405 : 140}`} stroke="#d9c69c" strokeWidth={3} strokeDasharray="2 9" strokeLinecap="round" />)}
      {!long && [20, 90, 160].map((y) => <path key={y} d={`M210 ${y}H404`} stroke="#cbb488" strokeWidth={4} />)}
      {!long && [20, 90].map((y, k) => <path key={y} d={`M222 ${y - 14}${[...Array(6 + k * -2)].map((_, i) => `q${10} ${-26 + rnd(i + k) * 12} ${20 + rnd(i) * 6} 0`).join('')}`} stroke={c} strokeWidth={6} fill="none" strokeLinecap="round" />)}
      {/* the stamp */}
      <g transform="translate(330 -190) rotate(3)"><rect x={-74} y={-84} width={148} height={168} fill="#fff" stroke={INK} strokeWidth={4} strokeDasharray="9 7" /><rect x={-60} y={-70} width={120} height={140} fill={who === 'momo' ? '#ffd27a' : '#a9dbf5'} /><path d={who === 'momo' ? 'M-60 40C-30 10 0 26 60 4V70H-60Z' : 'M-60 40L-20 -20L6 20L30 -8L60 34V70H-60Z'} fill={who === 'momo' ? '#e9a44c' : '#fff'} /><circle cx={34} cy={-42} r={14} fill="#ffd23a" /></g>
      <g transform="translate(196 -214) rotate(-12)" fill="none" stroke="#4a5e8c" strokeWidth={5} opacity={0.6}><circle r={52} /><circle r={37} strokeWidth={3} /><path d="M56 -18q22 -10 44 0t44 0M58 2q22 -10 44 0t44 0M56 22q22 -10 44 0t44 0" /></g>
      {/* signed with a foot */}
      <g transform={long ? 'translate(330 222) rotate(-14) scale(.9)' : 'translate(300 226) rotate(-14) scale(.86)'} fill={c} opacity={cl(p * 6 - 5) * 0.85}><path d="M-30 14C-34 -14 -18 -30 -4 -28L-4 26C-16 28 -28 26 -30 14ZM30 14C34 -14 18 -30 4 -28L4 26C16 28 28 26 30 14Z" /></g>
      {lines.map((q, i) => <Hand key={i} x={long ? -penWidth(q) * H / 200 : -404} y={(long ? 6 : 16) + i * 150} h={H} p={cl(p * n - i)} c={c} seed={i + (who === 'momo' ? 5 : 1)}>{q}</Hand>)}
    </g>
  );
};
export type Pose = 'cool' | 'icecream' | 'ski' | 'welcome' | 'castle' | 'penguin';
const Cone: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round"><path d="M-24 0L0 74L24 0Z" fill="#e8b26a" /><path d="M-14 6L8 46M14 6L-8 46" strokeWidth={3} /><circle cx={-12} cy={-12} r={22} fill="#ff9fb8" /><circle cx={14} cy={-12} r={21} fill="#fff3d3" /><circle cx={1} cy={-36} r={22} fill="#9fdcc0" /></g>;
/** the front: what the camels want everybody to believe */
export const CardFront: React.FC<{t: number; pose: Pose}> = ({t, pose}) => {
  const id = React.useId().replace(/\W/g, ''), momo = pose === 'welcome' || pose === 'castle', place = momo ? 'dunes' : 'ladakh';
  return (
    <g>
      <Edge />
      <clipPath id={id}><rect x={-416} y={-266} width={832} height={532} rx={6} /></clipPath>
      <g clipPath={`url(#${id})`}>
        {pose === 'penguin' ? <g><rect x={-420} y={-270} width={840} height={540} fill="#bfe6fb" /><path d="M-420 90L-250 -70L-140 40L10 -110L180 60L300 -20L420 80V270H-420Z" fill="#fff" /><path d="M-250 -70L-140 40L-200 90L-290 40ZM10 -110L180 60L60 90L-30 20Z" fill="#cfe6f7" /><rect x={-420} y={110} width={840} height={170} fill="url(#cSnow)" /><Penguin t={t} x={0} y={235} s={1.35} suit={0} /></g>
          : <Pic id={place} x={-620} y={-430} w={1240} />}
        {pose === 'cool' && <><Sunny x={-290} y={-160} r={52} /><Camel t={t} kind="toofan" x={-30} y={252} s={0.68} look={{shades: 1, smile: 1.5, lid: 0}} ha={-8} /><g transform="translate(-318 236)" stroke={INK} strokeWidth={6} strokeLinejoin="round"><path d="M-60 0L40 -96M-10 0L-54 -66M40 -96" fill="none" /><path d="M-86 -44C-40 -20 10 -50 52 -112" fill="none" stroke="#e4583f" strokeWidth={22} /></g></>}
        {pose === 'icecream' && <><Camel t={t} kind="toofan" x={-60} y={262} s={0.72} look={{shades: 1, smile: 1.6, lid: 0}} ha={4} /><Cone x={262} y={-22} s={1.25} /></>}
        {pose === 'ski' && <g transform="rotate(9)"><path d="M-520 210H520V520H-520Z" fill="url(#cSnow)" /><path d="M-330 214H330q26 -2 34 -26" stroke={INK} strokeWidth={20} fill="none" strokeLinecap="round" /><path d="M-330 214H330q26 -2 34 -26" stroke="#e4583f" strokeWidth={10} fill="none" strokeLinecap="round" /><Camel t={t} kind="toofan" x={-30} y={206} s={0.62} shadow={false} look={{shades: 1, smile: 1.6, lid: 0}} ha={-6} />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={-350 - i * 26} cy={190 - rnd(i) * 40} r={10 + rnd(i * 3) * 12} fill="#fff" stroke="#c5dcee" strokeWidth={3} />)}</g>}
        {pose === 'welcome' && <><Sunny x={300} y={-170} r={54} /><Camel t={t} kind="momo" x={-60} y={250} s={0.92} look={{shades: 1, smile: 1.7, lid: 0}} />{[...Array(9)].map((_, i) => { const q = i / 8; return <circle key={i} cx={100 + q * 96} cy={18 + Math.sin(q * Math.PI) * 92} r={15} fill={i % 2 ? '#ff9b2e' : '#ffd23a'} stroke={INK} strokeWidth={4} />; })}<Lizard t={t} x={300} y={250} s={0.72} flip up={1} /></>}
        {pose === 'castle' && <><Camel t={t} kind="momo" x={-150} y={250} s={0.84} look={{shades: 1, smile: 1.6, lid: 0}} /><Castle t={t} x={262} y={250} s={0.4} /></>}
      </g>
      <rect x={-416} y={-266} width={832} height={532} rx={6} fill="none" stroke={INK} strokeWidth={4} opacity={0.5} />
    </g>
  );
};
/** a card that turns over: a = it arrives, turn = it turns, w0..w1 = the writing */
export const Card: React.FC<{t: number; a: number; turn: number; w0?: number; w1?: number; out?: number; x: number; y: number; s?: number; r?: number; pose: Pose; who: Kind | 'both'; from?: P; lines?: string[]}> = ({t, a, turn, w0 = -2, w1 = -1, out = 1e9, x, y, s = 1, r = -3, pose, who, from = [900, 700], lines}) => {
  if (t < a || t > out + 0.5) return null;
  const k = a < 0 ? 1 : pr(t, a, a + 0.5, eo), u = pr(t, turn, turn + 0.42, eio), g = Math.cos(u * Math.PI), q = pr(t, out, out + 0.45, ei), lift = 1 + Math.sin(u * Math.PI) * 0.08;
  return <g transform={`translate(${x + (1 - k) * from[0]} ${y + (1 - k) * from[1] + q * 1300 + sn(t, 4) * 4}) rotate(${r + (1 - k) * 28 + q * 30 + sn(t, 5.2) * 0.6}) scale(${s * lift * Math.max(0.02, Math.abs(g))} ${s * lift})`}>{g > 0 ? <CardFront t={t} pose={pose} /> : <CardBack who={who} p={cl((t - w0) / (w1 - w0))} lines={lines} />}</g>;
};

/* ---- weather ---- */
export const Snowfall: React.FC<{t: number; n?: number; o?: number; vx?: number; vy?: number; r?: number; seed?: number}> = ({t, n = 70, o = 1, vx = -40, vy = 170, r = 7, seed = 0}) => (
  <g fill="#fff" stroke="#a9cbe6" strokeWidth={1.5} opacity={o}>{[...Array(n)].map((_, i) => { const k = 0.5 + rnd(i * 3.1 + seed), w = (q: number, m: number) => ((q % m) + m) % m; return <circle key={i} cx={w(rnd(i + seed) * 2020 + vx * k * t + sn(t, 3 + k, i) * 22, 2020) - 50} cy={w(rnd(i * 7.7 + seed) * 1160 + vy * k * t, 1160) - 40} r={r * k} />; })}</g>
);
export const Gust: React.FC<{t: number; o: number; c?: string; n?: number; v?: number; dots?: string}> = ({t, o, c = '#f3cf8a', n = 26, v = 1900, dots}) => o <= 0 ? null : (
  <g opacity={o}>
    <g stroke={c} fill="none" strokeLinecap="round">{[...Array(n)].map((_, i) => { const x = ((rnd(i) * 3000 + t * v * (0.7 + rnd(i * 5) * 0.6)) % 3000) - 700, y = rnd(i * 3) * 1040 + 20, l = 160 + rnd(i * 7) * 300; return <path key={i} d={`M${x} ${y}q${l * 0.3} -26 ${l * 0.6} -4t${l * 0.5} -4`} strokeWidth={5 + rnd(i * 2) * 11} opacity={0.4 + rnd(i * 9) * 0.45} />; })}</g>
    {dots && <g fill={dots}>{[...Array(90)].map((_, i) => <circle key={i} cx={((rnd(i * 4) * 2300 + t * v * (0.6 + rnd(i) * 0.7)) % 2300) - 150} cy={rnd(i * 11) * 1080} r={3 + rnd(i * 6) * 7} />)}</g>}
  </g>
);
export const Puff: React.FC<{t: number; a: number; x: number; y: number; r?: number; c?: string; e?: string; n?: number; d?: number}> = ({t, a, x, y, r = 160, c = '#fff', e = '#b9d3ea', n = 12, d = 0.9}) => {
  const q = (t - a) / d;
  if (q <= 0 || q >= 1) return null;
  return <g>{[0, 1].map((ink) => <g key={ink} fill={ink ? c : e}>{[...Array(n)].map((_, i) => { const g = (i / n) * Math.PI * 2 + rnd(i) * 0.5, k = eo(q) * r * (0.7 + rnd(i * 3) * 0.6); return <circle key={i} cx={x + Math.cos(g) * k * 1.3} cy={y + Math.sin(g) * k * 0.7 - q * 26} r={Math.max(0, r * 0.36 * (0.6 + rnd(i * 7) * 0.8) * cl((1 - q) * 1.5) + (ink ? 0 : 5) * cl((1 - q) * 6))} />; })}</g>)}</g>;
};
export const Sunny: React.FC<{x: number; y: number; r: number; t?: number; face?: number; hot?: number}> = ({x, y, r, t = 0, face = 0, hot = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r * (1.9 + hot * 0.5)} fill="#fff3a8" opacity={0.35} /><g transform={`rotate(${t * 9})`} fill="#ffb52e">{[...Array(12)].map((_, i) => <path key={i} transform={`rotate(${i * 30})`} d={`M${-r * 0.16} ${-r * 1.08}L0 ${-r * (1.42 + 0.09 * sn(t, 1, i / 2) + hot * 0.16)}L${r * 0.16} ${-r * 1.08}Z`} />)}</g>
    <circle r={r} fill="url(#cSun)" stroke="#f08a1d" strokeWidth={r * 0.05} />
    {face > 0 && <g strokeLinecap="round"><ellipse cx={-r * 0.34} cy={-r * 0.1} rx={r * 0.13} ry={r * 0.17 * (t % 3.7 < 0.14 ? 0.1 : 1)} fill={INK} /><ellipse cx={r * 0.34} cy={-r * 0.1} rx={r * 0.13} ry={r * 0.17 * (t % 3.7 < 0.14 ? 0.1 : 1)} fill={INK} /><circle cx={-r * 0.3} cy={-r * 0.16} r={r * 0.045} fill="#fff" /><circle cx={r * 0.38} cy={-r * 0.16} r={r * 0.045} fill="#fff" /><path d={`M${-r * 0.36} ${r * 0.2}Q0 ${r * 0.72} ${r * 0.36} ${r * 0.2}Z`} fill="#a8391f" stroke={INK} strokeWidth={r * 0.05} strokeLinejoin="round" /><ellipse cx={-r * 0.62} cy={r * 0.16} rx={r * 0.15} ry={r * 0.09} fill="#ff7a3d" opacity={0.7} /><ellipse cx={r * 0.62} cy={r * 0.16} rx={r * 0.15} ry={r * 0.09} fill="#ff7a3d" opacity={0.7} /></g>}
  </g>
);

/* ---- signs of the two deserts ---- */
export const Milestone: React.FC<{x: number; y: number; s?: number; children: [string, string]}> = ({x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cy={4} rx={200} ry={20} fill="#7a4518" opacity={0.25} /><path d="M-160 4V-210C-160 -300 -96 -344 0 -344C96 -344 160 -300 160 -210V4Z" fill="url(#cStone)" stroke={INK} strokeWidth={7} /><path d="M-157 -214C-154 -300 -94 -341 0 -341C94 -341 154 -300 157 -214Z" fill="#f6b92b" stroke={INK} strokeWidth={6} /><path d="M-136 -20V-196" stroke="#fff" strokeWidth={12} opacity={0.7} strokeLinecap="round" /><g transform="translate(0 -272)" fill={INK}><path d="M-34 24C-36 -6 -14 -4 -8 -24C0 -40 14 -24 12 -8C20 -4 34 0 34 24Z" /></g><Txt x={0} y={-124} s={84} c="#9a3a1c">{children[0]}</Txt><Txt x={0} y={-42} s={74} c="#9a3a1c">{children[1]}</Txt><path d="M-196 10C-150 -26 -110 -10 -70 -14C-20 -22 40 -4 90 -16C140 -24 170 0 200 10Z" fill="#eab865" stroke="#c98f45" strokeWidth={4} /></g>
);
export const WoodSign: React.FC<{t: number; x: number; y: number; s?: number; children: string; icicle?: number}> = ({t, x, y, s = 1, children, icicle = 0}) => {
  const w = widthOf(children, 84) + 110;
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-22 6V-330H22V6Z" fill="url(#cWood)" stroke={INK} strokeWidth={7} /><path d={`M${-w / 2} -318L${w / 2 - 8} -326L${w / 2 + 14} -250L${w / 2} -178L${-w / 2 + 6} -172L${-w / 2 - 12} -250Z`} fill="url(#cWood)" stroke={INK} strokeWidth={7} /><path d={`M${-w / 2 + 24} -296Q0 -286 ${w / 2 - 30} -300M${-w / 2 + 20} -194Q0 -206 ${w / 2 - 30} -196`} stroke="#8b5327" strokeWidth={5} fill="none" /><Txt x={2} y={-211} s={84} c="#5c3315">{children}</Txt><Txt x={0} y={-215} s={84} c={CREAM}>{children}</Txt><path d={`M${-w / 2 - 14} -304C${-w / 2} -352 ${-w * 0.2} -346 ${-w * 0.1} -356C${w * 0.1} -374 ${w * 0.3} -346 ${w / 2} -346C${w / 2 + 26} -340 ${w / 2 + 18} -312 ${w / 2 + 4} -308C${w * 0.3} -316 ${w * 0.2} -296 ${w * 0.08} -308C${-w * 0.1} -318 ${-w * 0.2} -294 ${-w * 0.32} -306C${-w * 0.4} -312 ${-w / 2} -292 ${-w / 2 - 14} -304Z`} fill="url(#cSnow)" stroke="#9fc0dc" strokeWidth={5} />{icicle > 0 && [0, 1, 2].map((i) => <Icicle key={i} t={t} x={-w * 0.32 + i * w * 0.3} y={-178} s={0.7 + rnd(i) * 0.4} />)}<path d="M-90 10C-60 -24 -20 -14 10 -24C50 -30 76 -8 96 10Z" fill="url(#cSnow)" stroke="#9fc0dc" strokeWidth={5} /></g>;
};
export const Icicle: React.FC<{t: number; x: number; y: number; s?: number; a?: number; face?: number; look?: number}> = ({t, x, y, s = 1, a = 0, face = 0, look = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round"><path d="M-30 -6C-26 40 -10 96 0 150C10 96 26 40 30 -6Z" fill="url(#cIce)" stroke="#3f7fa8" strokeWidth={6} /><path d="M-14 8C-12 40 -6 66 -3 88" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />
    {face > 0 && <g><circle cx={-10} cy={24} r={9} fill="#fff" stroke={INK} strokeWidth={3.5} /><circle cx={12} cy={24} r={9} fill="#fff" stroke={INK} strokeWidth={3.5} /><circle cx={-10 + look * 4} cy={25} r={4.5} fill={INK} /><circle cx={12 + look * 4} cy={25} r={4.5} fill={INK} /><path d="M-6 46q7 9 14 0" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" /></g>}</g>
);

/* ---- small animals ---- */
const Dot: React.FC<{t: number; x: number; y: number; r: number; lx?: number; ly?: number; seed?: number; wide?: number}> = ({t, x, y, r, lx = 0, ly = 0, seed = 0, wide = 1}) => { const shut = (t + seed) % 2.9 < 0.13; return shut ? <path d={`M${x - r} ${y}q${r} ${r * 0.8} ${2 * r} 0`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" /> : <g><circle cx={x} cy={y} r={r * wide} fill="#fff" stroke={INK} strokeWidth={3.5} /><circle cx={x + lx * r * 0.4} cy={y + ly * r * 0.4} r={r * 0.56} fill={INK} /><circle cx={x + lx * r * 0.4 - r * 0.2} cy={y + ly * r * 0.4 - r * 0.2} r={r * 0.17} fill="#fff" /></g>; };
export const Cup: React.FC<{t: number; x: number; y: number; s?: number; steam?: number}> = ({t, x, y, s = 1, steam = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">{steam > 0 && [-10, 12].map((q, i) => <path key={i} d={`M${q} -40q${sn(t, 1.4, i) * 12} -16 0 -30t0 -26`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.85 * steam} />)}<ellipse cy={6} rx={48} ry={9} fill="#fff" stroke={INK} strokeWidth={4.5} /><path d="M30 -26c26 -4 26 26 -4 22" fill="none" stroke={INK} strokeWidth={11} /><path d="M30 -26c26 -4 26 26 -4 22" fill="none" stroke="#fff" strokeWidth={4} /><path d="M-34 -36H34C34 -8 22 4 0 4C-22 4 -34 -8 -34 -36Z" fill="#fff" stroke={INK} strokeWidth={5} /><path d="M-32 -22H32" stroke="#e4583f" strokeWidth={7} /><ellipse cy={-36} rx={34} ry={8} fill="#b0642c" stroke={INK} strokeWidth={4.5} /></g>;
/** up = 1: it stands on its hind legs */
export const Lizard: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; up?: number; cup?: number; lx?: number; ly?: number; wide?: number; run?: number}> = ({t, x, y, s = 1, flip, up = 1, cup = 0, lx = 0.5, ly = -0.3, wide = 1, run = 0}) => {
  const st = run * Math.sin(t * 26) * 16;
  return (
    <g transform={`translate(${x} ${y - run * Math.abs(Math.sin(t * 26)) * 6}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={4} rx={80} ry={9} fill="#3a2440" opacity={0.18} />
      <path d={`M-20 -34C-70 -10 -110 -4 -150 -${22 + 10 * sn(t, 1.3)}`} stroke={INK} strokeWidth={26} fill="none" /><path d={`M-20 -34C-70 -10 -110 -4 -150 -${22 + 10 * sn(t, 1.3)}`} stroke="#e59a3c" strokeWidth={15} fill="none" />
      {[-14 + st, 24 - st].map((q, i) => <g key={i}><path d={`M${i * 18 - 6} -36L${q} -4h20`} stroke={INK} strokeWidth={20} fill="none" /><path d={`M${i * 18 - 6} -36L${q} -4h20`} stroke="#d98a30" strokeWidth={10} fill="none" /></g>)}
      <g transform={`rotate(${mix(62, 0, up)} 0 -40)`}><path d="M-30 -36C-36 -90 -26 -140 6 -146C38 -140 40 -86 32 -40C22 -20 -20 -20 -30 -36Z" fill="#f0ab4d" stroke={INK} strokeWidth={6} /><path d="M4 -128C22 -110 26 -70 20 -34C10 -28 0 -28 -6 -34C2 -70 0 -100 4 -128Z" fill="#fff0cf" /><path d="M-24 -110l12 6M-28 -86l13 5M-28 -62l12 4" stroke="#b7641c" strokeWidth={7} />
        <g transform={`rotate(${mix(-62, 0, up)} 6 -150)`}><path d="M-28 -160C-30 -196 14 -208 44 -192C70 -184 86 -170 82 -156C74 -138 30 -132 4 -136C-16 -138 -28 -146 -28 -160Z" fill="#f0ab4d" stroke={INK} strokeWidth={6} /><path d="M80 -160C60 -148 40 -146 22 -152" stroke={INK} strokeWidth={4.5} fill="none" /><Dot t={t} x={28} y={-188} r={15} lx={lx} ly={ly} seed={0.7} wide={wide} /><Dot t={t} x={-2} y={-186} r={16} lx={lx} ly={ly} seed={0.7} wide={wide} /></g>
      </g>
      {cup > 0 ? <><path d="M10 -96L64 -84" stroke={INK} strokeWidth={18} /><path d="M10 -96L64 -84" stroke="#e59a3c" strokeWidth={9} /><Cup t={t} x={86} y={-90} s={0.8} steam={cup - 1} /></> : up > 0.5 && <><path d={`M14 -96L48 ${-70 + sn(t, 1.6) * 6}`} stroke={INK} strokeWidth={18} /><path d={`M14 -96L48 ${-70 + sn(t, 1.6) * 6}`} stroke="#e59a3c" strokeWidth={9} /></>}
    </g>
  );
};
export const Marmot: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; lx?: number; ly?: number; wide?: number; drum?: number; shrug?: number; cup?: boolean; dizzy?: number}> = ({t, x, y, s = 1, flip, lx = 0, ly = 0, wide = 1, drum = 0, shrug = 0, cup, dizzy = 0}) => {
  const b = drum ? Math.abs(Math.sin(t * 17)) : 0, arm = (d: number) => { const h = drum ? -70 - (d > 0 ? b : 1 - b) * 46 : shrug ? -112 : -74 + sn(t, 2.2, d) * 3, q = `M${d * 34} -98L${d * (drum ? 66 : shrug ? 80 : 46)} ${h}`; return <g key={d}><path d={q} stroke={INK} strokeWidth={28} /><path d={q} stroke="#c08a52" strokeWidth={17} /></g>; };
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s * (1 - b * 0.04)}) rotate(${dizzy * sn(t, 0.5) * 8})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={4} rx={76} ry={10} fill="#3a2440" opacity={0.18} />
      <path d="M-30 -4h-26M30 -4h26" stroke={INK} strokeWidth={24} /><path d="M-30 -4h-26M30 -4h26" stroke="#8d5c33" strokeWidth={13} />
      <path d="M-56 -30C-64 -110 -46 -176 0 -178C46 -176 64 -110 56 -30C48 4 -48 4 -56 -30Z" fill="#c08a52" stroke={INK} strokeWidth={6.5} /><path d="M-34 -28C-40 -74 -22 -96 0 -96C22 -96 40 -74 34 -28C28 -10 -28 -10 -34 -28Z" fill="#f3d6a4" />
      <circle cx={-38} cy={-168} r={13} fill="#8d5c33" stroke={INK} strokeWidth={5} /><circle cx={38} cy={-168} r={13} fill="#8d5c33" stroke={INK} strokeWidth={5} />
      <ellipse cy={-128} rx={27} ry={18} fill="#f3d6a4" /><ellipse cy={-138} rx={10} ry={7} fill={INK} /><path d={wide > 1.2 ? 'M-7 -120a7 8 0 1 0 14 0a7 8 0 1 0 -14 0' : 'M0 -130v8q-8 8 -14 2M0 -122q8 8 14 2'} stroke={INK} strokeWidth={4} fill={wide > 1.2 ? '#7b2a2c' : 'none'} /><path d="M-6 -118h12v12h-12Z" fill="#fffbe9" stroke={INK} strokeWidth={3} opacity={wide > 1.2 ? 0 : 1} />
      <Dot t={t} x={-22} y={-152} r={12} lx={lx} ly={ly} seed={1.9} wide={wide} /><Dot t={t} x={22} y={-152} r={12} lx={lx} ly={ly} seed={1.9} wide={wide} />
      {arm(-1)}{arm(1)}{cup && <Cup t={t} x={62} y={-66} s={0.62} steam={0} />}
    </g>
  );
};
export const Penguin: React.FC<{t: number; x: number; y: number; s?: number; suit?: number; open?: number; mood?: number; lx?: number; ly?: number; wave?: number; flip?: boolean}> = ({t, x, y, s = 1, suit = 1, open = 0, mood = 1, lx = 0, ly = 0, wave = 0, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${sn(t, 1.6) * 2})`} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={4} rx={84} ry={11} fill="#3a2440" opacity={0.18} />
    <path d="M-44 0C-50 -18 -12 -20 -8 0ZM44 0C50 -18 12 -20 8 0Z" fill="#ff9b2e" stroke={INK} strokeWidth={5} />
    <path d="M-66 -40C-82 -130 -60 -232 0 -234C60 -232 82 -130 66 -40C56 -2 -56 -2 -66 -40Z" fill="#2c3e60" stroke={INK} strokeWidth={6.5} /><path d="M-46 -40C-58 -110 -48 -180 -20 -186C-8 -188 -4 -176 0 -170C4 -176 8 -188 20 -186C48 -180 58 -110 46 -40C38 -12 -38 -12 -46 -40Z" fill="#fffdf6" />
    <Dot t={t} x={-20} y={-168} r={11} lx={lx} ly={ly} seed={1.1} /><Dot t={t} x={20} y={-168} r={11} lx={lx} ly={ly} seed={1.1} /><path d={`M-34 ${-188 - (mood < 0 ? -5 : 1)}L-10 ${-188 - (mood < 0 ? 7 : 6)}M34 ${-188 - (mood < 0 ? -5 : 1)}L10 ${-188 - (mood < 0 ? 7 : 6)}`} stroke="#8fb0d8" strokeWidth={5} />
    <path d={mood > 0 ? 'M-15 -152Q0 -160 15 -152L0 -130Z' : 'M-14 -148Q0 -158 14 -148L0 -136Z'} fill="#ff9b2e" stroke={INK} strokeWidth={4.5} />
    <path d={`M-62 -150C-96 -120 -98 -90 -92 ${-70 + sn(t, 1.9) * 4}C-76 -84 -64 -96 -58 -112Z`} fill="#2c3e60" stroke={INK} strokeWidth={6} /><g transform={`rotate(${-wave * (105 + sn(t, 0.5) * 20)} 60 -146)`}><path d="M62 -150C96 -120 98 -90 92 -66C76 -80 64 -92 58 -112Z" fill="#2c3e60" stroke={INK} strokeWidth={6} /></g>
    <path d="M-52 -124C-20 -108 20 -108 52 -124L54 -104C20 -88 -20 -88 -54 -104Z" fill="#e4583f" stroke={INK} strokeWidth={5} /><path d="M20 -100l8 44l22 -6l-8 -44Z" fill="#e4583f" stroke={INK} strokeWidth={5} />
    {suit > 0 && <Suitcase x={-108} y={0} s={0.7} c="#e9a44c" open={open} stuff="#c6ecff" />}
  </g>
);
export const Suitcase: React.FC<{x: number; y: number; s?: number; c?: string; open?: number; stuff?: string}> = ({x, y, s = 1, c = '#e4583f', open = 0, stuff = '#8fc3e8'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round"><ellipse cy={4} rx={100} ry={10} fill="#3a2440" opacity={0.18} />
    {open > 0 && <><g transform={`translate(-84 -72) rotate(${-open * 78})`}><rect x={0} y={-50} width={168} height={50} rx={12} fill={c} stroke={INK} strokeWidth={6} /><rect x={10} y={-12} width={148} height={10} fill="#fff3d3" /></g><path d="M-70 -70q14 -34 32 -6q14 -40 38 0q20 -34 36 2q16 -20 30 6Z" fill={stuff} stroke={INK} strokeWidth={5} /></>}
    <path d={open > 0 ? 'M-84 -70H84V-12Q84 0 72 0H-72Q-84 0 -84 -12Z' : 'M-72 -120H72Q84 -120 84 -108V-12Q84 0 72 0H-72Q-84 0 -84 -12V-108Q-84 -120 -72 -120Z'} fill={c} stroke={INK} strokeWidth={6} />
    {open <= 0 && <><path d="M-28 -122v-18q0 -10 10 -10h36q10 0 10 10v18" fill="none" stroke={INK} strokeWidth={10} /><path d="M-82 -72H82" stroke={INK} strokeWidth={4} /></>}
    <path d="M-52 0V-66M52 0V-66" stroke="#fff3d3" strokeWidth={13} opacity={0.85} />{open <= 0 && <path d="M-52 -78V-117M52 -78V-117" stroke="#fff3d3" strokeWidth={13} opacity={0.85} />}<rect x={-13} y={-82} width={26} height={20} rx={4} fill="#ffd23a" stroke={INK} strokeWidth={4} /></g>
);

/* ---- the mail plane, facing right. 0,0 = the middle of the body; the wheels stand at y = 158 ---- */
export const Plane: React.FC<{t: number; x: number; y: number; s?: number; a?: number; flip?: boolean; sag?: number; splay?: number; spin?: number; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; inside?: any; hole?: number; cap?: boolean; sq?: number}> = ({t, x, y, s = 1, a = 0, flip, sag = 0, splay = 0, spin = 1, mood = 'happy2', was, since, lx = 0, ly = 0, inside, hole = 0, cap = true, sq = 0}) => {
  const id = React.useId().replace(/\W/g, ''), g = (X: number, Y: number) => `${X} ${(Y + sag * (1 - (X / 310) ** 2) * 60 - sag * Math.abs(X / 310) * 24).toFixed(1)}`, gy = (X: number, Y: number) => Y + sag * (1 - (X / 310) ** 2) * 60 - sag * Math.abs(X / 310) * 24;
  const body = `M${g(-312, -46)}C${g(-220, -66)} ${g(-140, -92)} ${g(-40, -96)}L${g(120, -98)}C${g(220, -96)} ${g(296, -66)} ${g(306, 0)}C${g(300, 60)} ${g(230, 86)} ${g(140, 88)}C${g(0, 92)} ${g(-170, 50)} ${g(-312, -6)}Z`;
  const wheel = (X: number, d: number) => <g transform={`translate(${X} ${gy(X, 74)}) rotate(${d * splay * 44})`}><path d="M0 0V52" stroke={INK} strokeWidth={20} /><path d="M0 0V52" stroke="#e6c48d" strokeWidth={9} /><circle cy={56} r={29} fill="#3a4660" stroke={INK} strokeWidth={6} /><circle cy={56} r={12} fill="#f6d9a0" stroke={INK} strokeWidth={5} /></g>;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s * (1 - sq)})`} strokeLinejoin="round" strokeLinecap="round">
      <path d={`M${g(-292, -30)}L${g(-352, -168)}C${g(-326, -190)} ${g(-280, -180)} ${g(-262, -160)}L${g(-196, -70)}Z`} fill="url(#cCoral)" stroke={INK} strokeWidth={7} />
      {inside}
      {cap && <g><clipPath id={id}><rect x={20} y={-420} width={214} height={gy(150, -60) + 420} /></clipPath><g clipPath={`url(#${id})`}><Cap t={t} id="fly" x={166} y={gy(150, 210)} gh={500} mood={mood} was={was} since={since} lx={lx} ly={ly} /></g></g>}
      {wheel(-40, 1)}
      <path d={body} fill="url(#cCream)" stroke={INK} strokeWidth={8} />
      <clipPath id={id + 'b'}><path d={body} /></clipPath>
      <g clipPath={`url(#${id}b)`}><path d={`M${g(-330, 0)}C${g(-160, 40)} ${g(60, 60)} ${g(320, 30)}L${g(320, 120)}L${g(-330, 120)}Z`} fill="url(#cBlue)" /><path d={`M${g(-330, -6)}C${g(-160, 34)} ${g(60, 54)} ${g(320, 24)}`} stroke="#fff" strokeWidth={9} fill="none" /><path d={`M${g(-280, -48)}C${g(-140, -80)} ${g(0, -80)} ${g(140, -80)}`} stroke="#fff" strokeWidth={12} fill="none" opacity={0.9} /></g>
      {/* an envelope: this is the mail plane */}
      <g transform={`translate(-88 ${gy(-88, -24)}) rotate(${-2 - sag * 5})`}><rect x={-46} y={-30} width={92} height={60} rx={6} fill="#fff" stroke={INK} strokeWidth={5} /><path d="M-44 -27L0 6L44 -27" fill="none" stroke="#e4583f" strokeWidth={6} /></g>
      <path d={`M${g(218, -92)}L${g(250, -146)}`} stroke={INK} strokeWidth={9} /><path d={`M${g(206, -92)}L${g(238, -150)}L${g(252, -146)}L${g(246, -86)}Z`} fill="#c6ecff" opacity={0.75} stroke={INK} strokeWidth={4} />
      <path d={`M${g(22, -96)}Q${g(120, -78)} ${g(216, -94)}`} stroke="#b0713a" strokeWidth={14} fill="none" /><path d={`M${g(22, -96)}Q${g(120, -78)} ${g(216, -94)}`} stroke={INK} strokeWidth={4} fill="none" transform="translate(0 9)" />
      {hole > 0 && <g fill="url(#cCream)" stroke={INK} strokeWidth={5}>{[-172, -136, -100, -60, -22, 10].map((q, i) => <path key={i} d={`M${q - 24} ${gy(q, -84)}L${q - 6 + (i - 2.5) * 9} ${gy(q, -96) - 40 * hole - rnd(i) * 22}L${q + 20} ${gy(q, -86)}Z`} />)}</g>}
      <g transform={`translate(34 ${gy(34, 22)}) rotate(${sag * 7})`}><path d="M-120 6C-90 -26 96 -30 140 -6C150 8 120 26 60 28C-20 32 -110 28 -120 6Z" fill="url(#cCoral)" stroke={INK} strokeWidth={7} /><path d="M-92 0C-50 -16 60 -18 112 -6" stroke="#ffc1b2" strokeWidth={7} fill="none" /></g>
      {wheel(96, -1)}
      <g transform={`translate(312 ${gy(306, -2)})`}><path d="M-6 -20C22 -18 34 -8 36 0C34 8 22 18 -6 20Z" fill="url(#cCoral)" stroke={INK} strokeWidth={6} />{spin > 0 ? <ellipse cx={26} rx={13} ry={126} fill="#fff" opacity={0.4 + 0.2 * Math.sin(t * 60)} stroke="#d5a466" strokeWidth={4} /> : <path d="M18 -118C34 -90 34 -30 26 0C34 30 34 90 18 118C8 90 14 30 18 0C14 -30 8 -90 18 -118Z" fill="url(#cWood)" stroke={INK} strokeWidth={5} />}</g>
    </g>
  );
};
/** a cloth banner towed behind the plane; right end at x,y. The word is painted on the cloth and waves with it */
export const Banner: React.FC<{t: number; x: number; y: number; s?: number; c?: string; children: string}> = ({t, x, y, s = 150, c = '#e4583f', children}) => {
  const w = widthOf(children, s, 0.03) + s * 1.0, h = s * 1.5, wave = (q: number) => Math.sin(q * 0.0085 + t * 4.2) * 15, n = 24, X0 = -w - 80;
  const up = [...Array(n + 1)].map((_, i) => { const q = X0 + (w * i) / n; return [q, wave(q)] as P; }), id = React.useId().replace(/\W/g, '');
  const cloth = `M${up.map((p) => `${p[0].toFixed(1)} ${(p[1] - h / 2).toFixed(1)}`).join('L')}L${[...up].reverse().map((p) => `${p[0].toFixed(1)} ${(p[1] + h / 2).toFixed(1)}`).join('L')}L${(X0 + s * 0.42).toFixed(1)} ${wave(X0).toFixed(1)}Z`;
  let L = X0 + s * 0.62;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <path d={`M0 0L-80 ${wave(-80) - h / 2 + 8}M0 0L-80 ${wave(-80) + h / 2 - 8}`} stroke={INK} strokeWidth={6} />
      <path d={cloth} fill="#2b1a10" opacity={0.18} transform="translate(8 14)" />
      <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={X0} x2={X0 + 370} y1="0" y2="0" spreadMethod="reflect"><stop offset="0" stopColor="#fff" stopOpacity=".2" /><stop offset=".5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#3a0c10" stopOpacity=".16" /></linearGradient>
      <path d={cloth} fill={c} stroke={INK} strokeWidth={7} /><path d={cloth} fill={`url(#${id})`} /><path d={`M${up.map((p) => `${p[0].toFixed(1)} ${(p[1] - h / 2 + 15).toFixed(1)}`).join('L')}`} stroke="#ffd9a0" strokeWidth={5} fill="none" strokeDasharray="16 10" />
      <g data-word={children}>{[...children].map((ch, i) => { const q = widthOf(ch, s), m = L + q / 2, r = (Math.atan((wave(m + 5) - wave(m - 5)) / 10) * 180) / Math.PI; L += q + s * 0.03; return <g key={i} transform={`translate(${m} ${wave(m) + s * 0.35}) skewY(${r})`}><text textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s * K} fill="#7a1f1a" opacity={0.45} y={5}>{ch}</text><text textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s * K} fill={CREAM}>{ch}</text></g>; })}</g>
    </g>
  );
};
export const bannerWidth = (q: string, s = 150) => widthOf(q, s, 0.03) + s + 80;

/* ---- sand and snow ---- */
export const Castle: React.FC<{t: number; x: number; y: number; s?: number; eyes?: number; lx?: number; ly?: number; p?: number}> = ({t, x, y, s = 1, eyes = -1, lx = 0, ly = 0, p = 1}) => {
  const tower = (X: number, w: number, h: number, cone = true) => <g key={X}><path d={`M${X - w} 0V${-h}h${w * 0.5}v-16h${w * 0.36}v16h${w * 0.28}v-16h${w * 0.36}v16h${w * 0.5}V0Z`} fill="url(#cSand)" stroke="#8a5322" strokeWidth={7} />{cone && <path d={`M${X - w * 0.78} ${-h - 14}L${X} ${-h - 118}L${X + w * 0.78} ${-h - 14}Z`} fill="url(#cSand)" stroke="#8a5322" strokeWidth={7} />}<path d={`M${X - w + 12} -10V${-h + 14}`} stroke="#fff0c4" strokeWidth={9} opacity={0.75} /></g>;
  return (
    <g transform={`translate(${x} ${y}) scale(${s} ${s * p})`} strokeLinejoin="round"><ellipse cy={6} rx={400} ry={28} fill="#7a4518" opacity={0.25} />
      {tower(-250, 62, 270)}{tower(250, 62, 270)}<path d="M-210 0V-210h44v-26h40v26h50v-26h44v26h64v-26h44v26h50v-26h40v26h44V0Z" fill="url(#cSand)" stroke="#8a5322" strokeWidth={7} />{tower(-112, 74, 372)}{tower(112, 74, 372)}
      <path d="M-46 0V-74C-46 -122 46 -122 46 -74V0Z" fill="#9c5c26" stroke="#8a5322" strokeWidth={7} /><path d="M-24 -4V-84M0 -4V-104M24 -4V-84" stroke="#c98540" strokeWidth={6} />
      {[-190, -160, 160, 190].map((q) => <path key={q} d={`M${q} -120v-34`} stroke="#9c5c26" strokeWidth={13} strokeLinecap="round" />)}
      {[...Array(26)].map((_, i) => <circle key={i} cx={-290 + rnd(i) * 580} cy={-14 - rnd(i * 3) * 190} r={3.4} fill="#b97532" opacity={0.6} />)}
      <path d="M112 -486V-590" stroke={INK} strokeWidth={9} strokeLinecap="round" /><path d={`M114 -588Q${150} ${-600 + sn(t, 0.8) * 12} 196 -566Q150 ${-556 + sn(t, 0.8) * 8} 114 -540Z`} fill="#e4583f" stroke={INK} strokeWidth={6} />
      {/* the two windows are eyes */}
      {[-112, 112].map((q) => eyes < 0 ? <path key={q} d={`M${q - 24} -240V-280C${q - 24} -308 ${q + 24} -308 ${q + 24} -280V-240Z`} fill="#9c5c26" stroke="#8a5322" strokeWidth={6} /> : <g key={q}><clipPath id={`ce${q}`}><ellipse cx={q} cy={-270} rx={42} ry={Math.max(0.5, 42 * eyes)} /></clipPath><ellipse cx={q} cy={-270} rx={42} ry={Math.max(4, 42 * eyes)} fill="#fffaf0" stroke={INK} strokeWidth={7} /><g clipPath={`url(#ce${q})`}><circle cx={q + lx * 14} cy={-270 + ly * 14} r={24} fill="#3a2014" /><circle cx={q + lx * 14 - 8} cy={-279 + ly * 14} r={8} fill="#fff" /></g></g>)}
      <path d="M-420 14C-360 -22 -300 -4 -240 -18C-140 -34 -60 -6 20 -16C140 -34 220 -8 290 -22C360 -28 400 0 430 14Z" fill="url(#cSand)" stroke="#b97532" strokeWidth={5} />
    </g>
  );
};
export const Mound: React.FC<{x: number; y: number; w: number; h: number; c?: 'cSnow' | 'cSand'}> = ({x, y, w, h, c = 'cSnow'}) => <path d={`M${x - w} ${y}C${x - w * 0.7} ${y - h * 0.3} ${x - w * 0.5} ${y - h * 0.95} ${x - w * 0.16} ${y - h * 0.86}C${x} ${y - h * 1.12} ${x + w * 0.2} ${y - h} ${x + w * 0.34} ${y - h * 0.8}C${x + w * 0.6} ${y - h * 0.8} ${x + w * 0.7} ${y - h * 0.2} ${x + w} ${y}Z`} fill={`url(#${c})`} stroke={c === 'cSnow' ? '#9fc0dc' : '#b97532'} strokeWidth={5} strokeLinejoin="round" />;
/** head first in the snow: four legs stick out. y = the snow */
export const LegsUp: React.FC<{t: number; x: number; y: number; s?: number; kick?: number; droop?: number}> = ({t, x, y, s = 1, kick = 0, droop = 0}) => {
  const id = React.useId().replace(/\W/g, ''), f = [0, 1, 2, 3].map((i) => [(i % 2 ? 26 : -26) + sn(t, 1.1 + i * 0.2, i * 0.3) * (8 + 30 * kick) + (i < 2 ? 34 : -34), 10 + i * 6 + kick * 26 * Math.sin(t * 13 + i * 1.7) + droop * 60] as P);
  return <g><clipPath id={id}><rect x={x - 700} y={y - 900} width={1400} height={905} /></clipPath><g clipPath={`url(#${id})`}><Camel t={t} kind="toofan" x={x} y={y - 292 * s} s={s} a={180} feet={f} shadow={false} breath={0} /></g><Mound x={x} y={y + 40 * s} w={330 * s} h={94 * s} /></g>;
};

/* ---- trees. snow 0..1; the deodar can drop its load, the flat one bends ---- */
export const FlatTree: React.FC<{t: number; x: number; y: number; s?: number; snow?: number; bend?: number; sad?: number}> = ({t, x, y, s = 1, snow = 0, bend = 0, sad = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cy={4} rx={190} ry={18} fill="#2c4a78" opacity={0.18} />
    <path d={`M-34 8C-22 -120 ${-26 + bend * 30} -240 ${-20 + bend * 60} ${-390 + bend * 60}H${26 + bend * 60}C${34 + bend * 30} -240 26 -120 40 8Z`} fill="url(#cWood)" stroke={INK} strokeWidth={8} />
    <g transform={`translate(${bend * 62} ${bend * 74}) rotate(${bend * 13 + sn(t, 4) * 0.5} 0 -400)`}>
      <path d={`M-14 -372L-150 -424M16 -372L156 -424`} stroke={INK} strokeWidth={28} /><path d="M-14 -372L-150 -424M16 -372L156 -424" stroke="#a5683a" strokeWidth={16} />
      <path d={`M-300 ${-424 + bend * 46}C-330 ${-470 + bend * 40} -290 -520 -230 -512H230C296 -520 330 ${-466 + bend * 40} 300 ${-420 + bend * 46}C260 ${-396 + bend * 40} 210 -410 160 -402C90 -388 40 -406 0 -400C-60 -390 -110 -408 -170 -400C-220 -394 -270 ${-398 + bend * 40} -300 ${-424 + bend * 46}Z`} fill="url(#cLeaf)" stroke={INK} strokeWidth={8} /><path d="M-250 -490H230" stroke="#8fd3a8" strokeWidth={14} strokeLinecap="round" opacity={0.75} />
      {[1, 0].map((ink) => [...Array(11)].map((_, i) => { const u = (i - 5) / 5; return <ellipse key={ink + '-' + i} cx={u * 262} cy={-412 + bend * 44 * u * u + rnd(i) * 8} rx={36 + rnd(i * 3) * 6} ry={27 + rnd(i * 5) * 7} fill={ink ? INK : i % 2 ? '#2a7760' : '#2f8267'} stroke={ink ? INK : 'none'} strokeWidth={ink ? 15 : 0} />; }))}
      {[...Array(11)].map((_, i) => { const u = (i - 5) / 5; return <path key={'h' + i} d={`M${u * 262 - 20} ${-420 + bend * 44 * u * u + rnd(i) * 8}q10 -12 26 -8`} stroke="#5fae86" strokeWidth={6} fill="none" strokeLinecap="round" />; })}
      {[...Array(14)].map((_, i) => <path key={i} d={`M${-250 + i * 38} ${-446 + rnd(i) * 24}q9 12 18 0`} stroke="#1f5f52" strokeWidth={6} fill="none" strokeLinecap="round" />)}
      {snow > 0 && <path d={`M-306 -500C-316 ${-520 - 70 * snow} -220 ${-524 - 150 * snow} -130 ${-520 - 190 * snow}C-40 ${-524 - 250 * snow} 70 ${-524 - 240 * snow} 140 ${-520 - 180 * snow}C230 ${-520 - 140 * snow} 320 ${-516 - 60 * snow} 306 -498C260 -484 220 -500 170 -490C100 -478 60 -500 0 -490C-70 -480 -120 -500 -180 -490C-230 -482 -270 -486 -306 -500Z`} fill="url(#cSnow)" stroke="#9fc0dc" strokeWidth={6} />}
      <g opacity={1}><circle cx={-32} cy={-456} r={15} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={32} cy={-456} r={15} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={-32 + sn(t, 3) * 3} cy={-456 - sad * 6} r={8} fill={INK} /><circle cx={32 + sn(t, 3) * 3} cy={-456 - sad * 6} r={8} fill={INK} /><path d={sad > 0.4 ? 'M-16 -426q16 -14 32 0' : 'M-14 -434q14 12 28 0'} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />{sad > 0.4 && <path d="M-52 -484l28 -8M52 -484l-28 -8" stroke={INK} strokeWidth={6} strokeLinecap="round" />}</g>
    </g></g>
);
const TIER: [number, number, number][] = [[-120, 262, 150], [-226, 224, 140], [-326, 184, 132], [-420, 142, 124], [-508, 98, 118]]; // y of the skirt, half width, height
/** drop: 0 on the branches .. 1 gone; it slides down the slopes, all together */
export const Deodar: React.FC<{t: number; x: number; y: number; s?: number; snow?: number; drop?: number; happy?: number; shake?: number}> = ({t, x, y, s = 1, snow = 0, drop = 0, happy = 0, shake = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t * 40) * shake * 1.6 + sn(t, 5) * 0.4})`} strokeLinejoin="round"><ellipse cy={4} rx={210} ry={18} fill="#2c4a78" opacity={0.18} />
    <path d="M-28 8L-18 -200H18L28 8Z" fill="url(#cWood)" stroke={INK} strokeWidth={8} />
    {TIER.map(([Y, w, h], i) => {
      const b = `M0 ${Y - h}C${w * 0.24} ${Y - h * 0.5} ${w * 0.6} ${Y - h * 0.14} ${w} ${Y + 26}C${w * 0.8} ${Y + 20} ${w * 0.72} ${Y + 34} ${w * 0.6} ${Y + 14}C${w * 0.46} ${Y + 30} ${w * 0.34} ${Y + 22} ${w * 0.22} ${Y + 6}C${w * 0.1} ${Y + 20} ${-w * 0.1} ${Y + 20} ${-w * 0.22} ${Y + 6}C${-w * 0.34} ${Y + 22} ${-w * 0.46} ${Y + 30} ${-w * 0.6} ${Y + 14}C${-w * 0.72} ${Y + 34} ${-w * 0.8} ${Y + 20} ${-w} ${Y + 26}C${-w * 0.6} ${Y - h * 0.14} ${-w * 0.24} ${Y - h * 0.5} 0 ${Y - h}Z`;
      const q = cl(drop * 1.5 - (4 - i) * 0.12), T = 34 * snow;
      return <g key={i}><path d={b} fill="url(#cLeaf)" stroke={INK} strokeWidth={8} /><path d={`M${-w * 0.16} ${Y - h * 0.5}C${-w * 0.34} ${Y - h * 0.22} ${-w * 0.5} ${Y - 6} ${-w * 0.68} ${Y + 4}M${w * 0.16} ${Y - h * 0.5}C${w * 0.34} ${Y - h * 0.22} ${w * 0.5} ${Y - 6} ${w * 0.68} ${Y + 4}`} stroke="#8fd3a8" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} />
        {snow > 0 && q < 1 && [-1, 1].map((d) => <path key={d} transform={`translate(${d * w * 0.9 * q} ${h * 0.95 * q}) rotate(${d * q * 5} ${d * w * 0.5} ${Y - h * 0.3})`} opacity={cl((1 - q) * 14)} d={`M0 ${Y - h - (i === 4 ? T * 0.6 : 0)}C${d * w * 0.24} ${Y - h * 0.56 - T} ${d * w * 0.6} ${Y - h * 0.2 - T} ${d * w * 0.94} ${Y + 14 - T * 0.4}C${d * w * 0.98} ${Y + 26} ${d * w * 0.86} ${Y + 20} ${d * w * 0.76} ${Y + 6}C${d * w * 0.56} ${Y + 4} ${d * w * 0.5} ${Y - h * 0.1} ${d * w * 0.4} ${Y - h * 0.18}C${d * w * 0.24} ${Y - h * 0.3} ${d * w * 0.14} ${Y - h * 0.5} 0 ${Y - h + 12}Z`} fill="url(#cSnow)" stroke="#9fc0dc" strokeWidth={5} />)}</g>;
    })}
    <g transform="translate(0 -250)"><circle cx={-26} r={15} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={26} r={15} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={-26 + sn(t, 3.4) * 3} cy={happy * -2} r={8} fill={INK} /><circle cx={26 + sn(t, 3.4) * 3} cy={happy * -2} r={8} fill={INK} /><path d={happy > 0.5 ? 'M-20 24Q0 52 20 24Z' : 'M-14 26q14 12 28 0'} stroke={INK} strokeWidth={6} fill={happy > 0.5 ? '#7b2a2c' : 'none'} strokeLinecap="round" /></g>
  </g>
);

/* ---- the wrong idea, tested ---- */
export const Tap: React.FC<{t: number; x: number; y: number; s?: number; a?: number; turn?: number; drip?: number}> = ({t, x, y, s = 1, a = 0, turn = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a})`} strokeLinejoin="round" strokeLinecap="round"><path d="M-70 -18H40C84 -18 96 6 96 46H52C52 26 46 20 30 20H-70Z" fill="url(#cSteel)" stroke={INK} strokeWidth={7} /><rect x={-86} y={-30} width={26} height={62} rx={6} fill="url(#cSteel)" stroke={INK} strokeWidth={6} /><path d="M-50 -6H36C58 -6 72 4 78 22" stroke="#fff" strokeWidth={8} fill="none" /><path d="M10 -20V-48" stroke={INK} strokeWidth={16} /><g transform={`translate(10 -54) scale(${Math.cos(turn)} 1)`}><path d="M-46 0H46" stroke={INK} strokeWidth={26} /><path d="M-46 0H46" stroke="#e4583f" strokeWidth={14} /></g><ellipse cx={74} cy={47} rx={22} ry={6} fill="#5f7788" stroke={INK} strokeWidth={5} /></g>
);
/** a hump that is a lunch box: x,y = the foot of the hump. open 0..1 */
export const LunchHump: React.FC<{t: number; x: number; y: number; s?: number; open: number; c: string; lo: string; word?: string; full?: number}> = ({x, y, s = 1, open, c, lo, word, full = 1}) => {
  const id = React.useId().replace(/\W/g, ''), items = full;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      {/* the lid tips away from us; when it stands up we see its inside */}
      <g transform={`translate(0 ${-56 - 62 * cl(open * 2 - 1)}) scale(1 ${Math.max(0.03, Math.abs(1 - 2 * open)) * (open > 0.5 ? 1.12 : 1)})`}>
        <path d={open > 0.5 ? 'M-128 62C-126 -70 -62 -118 0 -118C62 -118 126 -70 128 62Z' : 'M-128 0C-118 -70 -58 -112 0 -112C62 -112 118 -70 128 0Z'} fill={open > 0.5 ? '#fff3d3' : c} stroke={INK} strokeWidth={7} />
        {open > 0.5 && <path d="M-108 52C-106 -58 -52 -98 0 -98C52 -98 106 -58 108 52Z" fill="#ffe3ab" stroke="#d9a95c" strokeWidth={4} />}
        {word && open > 0.5 && <Txt x={0} y={-24} s={60} c="#a83a22">{word}</Txt>}
      </g>
      <path d="M-128 -56H128C140 -30 150 0 160 36H-160C-150 0 -140 -30 -128 -56Z" fill={c} /><path d="M-160 36C-150 0 -140 -30 -128 -56H128C140 -30 150 0 160 36" fill="none" stroke={INK} strokeWidth={7} /><path d="M-122 -50H122L128 -24H-128Z" fill="#fff3d3" stroke={INK} strokeWidth={5} opacity={cl(open * 3)} />
      {open > 0.1 && <g opacity={cl(open * 3)}><clipPath id={id}><rect x={-160} y={-190} width={320} height={148} /></clipPath><g clipPath={`url(#${id})`} transform={`translate(0 ${(1 - items) * 70})`}><g stroke={INK} strokeWidth={5}><circle cx={-82} cy={-58} r={33} fill="#f2b45a" /><path d="M-104 -66q10 -12 22 -10M-92 -48q12 6 24 -4" fill="none" stroke="#b9702a" /><path d="M-34 -46C-44 -92 -12 -104 2 -82C16 -104 48 -92 38 -46Z" fill="#e4583f" /><path d="M2 -84q0 -16 12 -22" fill="none" /><path d="M58 -46V-92H72V-104H98V-92H112V-46Z" fill="#7fc4ec" /><path d="M58 -74H112" stroke="#fff" /></g></g></g>}
      <path d="M-112 6C-60 22 60 22 112 6" stroke={lo} strokeWidth={14} fill="none" opacity={0.5} /><rect x={-16} y={-68} width={32} height={26} rx={6} fill="#ffd23a" stroke={INK} strokeWidth={5} opacity={1 - cl(open * 4)} />
    </g>
  );
};
/** snow lands on the captain: a snowman with goggles */
export const SnowCap: React.FC<{t: number; x: number; y: number; s?: number; look?: number; burst?: number}> = ({t, x, y, s = 1, look = 0, burst = 0}) => burst >= 1 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + burst * 0.3)} ${s * (1 - burst * 0.5)})`} opacity={1 - burst} strokeLinejoin="round" strokeLinecap="round"><ellipse cy={6} rx={190} ry={18} fill="#2c4a78" opacity={0.2} />
    <path d="M-160 4C-210 -90 -160 -220 -70 -232H70C160 -220 210 -90 160 4C100 26 -100 26 -160 4Z" fill="url(#cSnow)" stroke="#8fb4d4" strokeWidth={7} /><path d="M-96 -220C-126 -290 -86 -410 0 -414C86 -410 126 -290 96 -220C50 -196 -50 -196 -96 -220Z" fill="url(#cSnow)" stroke="#8fb4d4" strokeWidth={7} />
    <path d="M-96 -228C-50 -200 50 -200 96 -228L100 -200C50 -172 -50 -172 -100 -200Z" fill="#f4e3bd" stroke={INK} strokeWidth={6} /><path d="M40 -186l14 92l44 -8l-16 -96Z" fill="#f4e3bd" stroke={INK} strokeWidth={6} />
    <path d="M-100 -326H100" stroke="#6b4327" strokeWidth={24} /><g stroke={INK} strokeWidth={5}><circle cx={-42} cy={-322} r={40} fill="#d9a441" /><circle cx={42} cy={-322} r={40} fill="#d9a441" /></g><circle cx={-42} cy={-322} r={28} fill="#eaf8ff" stroke={INK} strokeWidth={4} /><circle cx={42} cy={-322} r={28} fill="#eaf8ff" stroke={INK} strokeWidth={4} />
    {(t % 1.5 < 0.12) ? <path d="M-60 -322h36M24 -322h36" stroke={INK} strokeWidth={7} /> : <><circle cx={-42 + look * 10} cy={-322} r={13} fill="#3a1c14" /><circle cx={42 + look * 10} cy={-322} r={13} fill="#3a1c14" /><circle cx={-47 + look * 10} cy={-327} r={4} fill="#fff" /><circle cx={37 + look * 10} cy={-327} r={4} fill="#fff" /></>}
    <path d="M-20 -262h40" stroke="#a8553c" strokeWidth={8} /></g>
);
/** prickly pear: flat pads, the cactus that grows in India today */
export const Cactus: React.FC<{x: number; y: number; s?: number; k?: number}> = ({x, y, s = 1, k = 1}) => <g transform={`translate(${x} ${y}) scale(${s} ${s * k})`} strokeLinejoin="round" strokeLinecap="round">{([[0, -58, 46, 62, 0], [-56, -128, 37, 48, -34], [50, -138, 40, 52, 26], [-2, -176, 36, 48, -4], [92, -208, 28, 37, 34]] as number[][]).map(([X, Y, a, b, g], i) => <g key={i} transform={`translate(${X} ${Y}) rotate(${g})`}><ellipse rx={a} ry={b} fill="#3f9a6c" stroke={INK} strokeWidth={6} /><path d={`M${-a * 0.5} ${b * 0.3}Q${-a * 0.66} ${-b * 0.4} ${-a * 0.1} ${-b * 0.72}`} stroke="#8fd3a8" strokeWidth={6} fill="none" />{[[0.1, -0.2], [0.4, 0.2], [-0.1, 0.4], [0.35, -0.5]].map(([u, v], j) => <path key={j} d={`M${u * a} ${v * b}l-5 -7m5 7l6 -7`} stroke="#fff3d3" strokeWidth={3} />)}</g>)}<circle cx={-6} cy={-228} r={12} fill="#ff7fa3" stroke={INK} strokeWidth={5} /><circle cx={112} cy={-240} r={11} fill="#ff7fa3" stroke={INK} strokeWidth={5} /></g>;
/** a dry desert bush; cold = a tuft of straw-coloured grass */
export const Bush: React.FC<{t: number; x: number; y: number; s?: number; cold?: boolean}> = ({t, x, y, s = 1, cold}) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinecap="round" fill="none"><ellipse cy={3} rx={90} ry={9} fill="#3a2440" opacity={0.18} />{[1, 0].map((k) => <g key={k} stroke={k ? INK : cold ? '#d3a95a' : '#8a6a3a'} strokeWidth={k ? 15 : 7}>{[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${i * 7} 0Q${i * 12} ${-70 - rnd(i + 9) * 30} ${i * 24 + sn(t, 3, i * 0.1) * 5} ${-120 - rnd(i + 5) * 50 + Math.abs(i) * 14}`} />)}</g>)}{!cold && [...Array(22)].map((_, i) => <ellipse key={i} cx={(rnd(i) - 0.5) * 190} cy={-66 - rnd(i * 3) * 90 + Math.abs(rnd(i) - 0.5) * 60} rx={13} ry={8} transform={`rotate(${rnd(i * 5) * 60 - 30} 0 -90)`} fill={i % 2 ? '#7fae5a' : '#5f9448'} stroke={INK} strokeWidth={3.5} />)}</g>;
