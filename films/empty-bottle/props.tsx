// Small sets and props that belong to one or two scenes.
import React from 'react';
import {Pic, back, cl, ei, mix, pr, rnd, sn} from '@kit';
import {Txt, widthOf} from './text';
import {Bird, Bottle, INK, RED, SECTOR, Tomato, Towel, Wheel, blob, type Sector} from './cast';

/** the sign over the belt: painted metal on two chains. x,y = its middle */
export const HangSign: React.FC<{t: number; a: number; x: number; y: number; q: Sector; s?: number}> = ({t, a, x, y, q, s = 90}) => {
  if (t < a) return null;
  const w = widthOf(q, s) + s * 1.1, h = s * 1.6, k = pr(t, a, a + 0.4, back), sw = Math.sin((t - a) * 5) * 6 * Math.exp(-(t - a) * 1.6) + sn(t, 4.4) * 0.6;
  return (
    <g transform={`translate(${x} ${mix(-300, y, k)}) rotate(${sw} 0 ${-y - 60})`} strokeLinejoin="round">
      {[-1, 1].map((d) => <g key={d}><path d={`M${d * w * 0.36} ${-h / 2}V${-y - 200}`} stroke={INK} strokeWidth={13} /><path d={`M${d * w * 0.36} ${-h / 2}V${-y - 200}`} stroke="#dbe6ef" strokeWidth={7} strokeDasharray="14 5" /></g>)}
      <rect x={-w / 2} y={-h / 2 + 11} width={w} height={h} rx={26} fill={INK} opacity={0.2} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill={SECTOR[q]} stroke={INK} strokeWidth={7} />
      <rect x={-w / 2 + 13} y={-h / 2 + 13} width={w - 26} height={h - 26} rx={16} fill="none" stroke="#fff" strokeWidth={4} opacity={0.55} />
      {[-1, 1].map((d) => <circle key={d} cx={d * w * 0.36} cy={-h / 2 + 2} r={11} fill="#dbe6ef" stroke={INK} strokeWidth={4} />)}
      <Txt x={0} y={s * 0.35 + 4} s={s} c="rgba(30,15,40,.35)">{q}</Txt><Txt x={0} y={s * 0.35} s={s} c="#fffdf2">{q}</Txt>
    </g>
  );
};
/** six o'clock: a clock with marks and no numbers */
export const Clock: React.FC<{t: number; x: number; y: number; r?: number}> = ({t, x, y, r = 84}) => (
  <g transform={`translate(${x} ${y}) rotate(${sn(t, 3.2) * 1.5} 0 -120)`} strokeLinecap="round">
    <path d={`M0 ${-r}V-170`} stroke={INK} strokeWidth={11} /><path d={`M0 ${-r}V-170`} stroke="#f0c04a" strokeWidth={5} />
    <circle r={r} fill="url(#mGold)" stroke={INK} strokeWidth={6} /><circle r={r * 0.82} fill="#fffdf2" stroke={INK} strokeWidth={4} />
    {[...Array(12)].map((_, i) => <path key={i} d={`M0 ${-r * 0.7}V${-r * (i % 3 ? 0.63 : 0.52)}`} stroke={INK} strokeWidth={i % 3 ? 4 : 8} transform={`rotate(${i * 30})`} />)}
    <path d={`M0 0V${r * 0.42}`} stroke={INK} strokeWidth={11} /><path d={`M0 0V${-r * 0.6}`} stroke={RED} strokeWidth={7} /><circle r={8} fill={INK} />
  </g>
);
export const LunchBox: React.FC<{x: number; y: number; flat?: number}> = ({x, y, flat = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${1 + flat * 0.6} ${1 - flat * 0.8})`} strokeLinejoin="round">
    <path d="M-30 -88Q-30 -118 0 -118Q30 -118 30 -88" fill="none" stroke={INK} strokeWidth={17} /><path d="M-30 -88Q-30 -118 0 -118Q30 -118 30 -88" fill="none" stroke="#ffcc3f" strokeWidth={8} />
    <rect x={-74} y={-90} width={148} height={90} rx={18} fill="#ff8fa0" stroke={INK} strokeWidth={6} /><path d="M-74 -56H74" stroke={INK} strokeWidth={5} /><rect x={-12} y={-66} width={24} height={20} rx={5} fill="#ffcc3f" stroke={INK} strokeWidth={4} />
    <path d="M-58 -76H36" stroke="#fff" strokeWidth={7} opacity={0.6} strokeLinecap="round" /><path d="M0 -14C-22 -28 -14 -44 0 -34C14 -44 22 -28 0 -14Z" fill="#fff" opacity={0.95} />
  </g>
);
/** a slice of bread that has had enough */
export const Slice: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <path d="M-40 30V-14Q-56 -22 -46 -40Q-32 -50 0 -48Q32 -50 46 -40Q56 -22 40 -14V30Z" fill="#8ed15a" stroke={INK} strokeWidth={4} transform="translate(7 7)" />
    <path d="M-40 30V-14Q-56 -22 -46 -40Q-32 -50 0 -48Q32 -50 46 -40Q56 -22 40 -14V30Z" fill="#ffe8b8" stroke="#a8641f" strokeWidth={6} />
  </g>
);
/** a plant in a pot; droop 0..1 */
export const Pot: React.FC<{t: number; x: number; y: number; droop: number}> = ({t, x, y, droop}) => {
  const g = mix(0, 118, droop), b = sn(t, 2) * 2;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={2} rx={74} ry={10} fill="#33406e" opacity={0.25} />
      <path d={`M0 -90Q0 ${-150} ${mix(0, 52, droop)} ${mix(-240, -176, droop)}`} stroke="#22662f" strokeWidth={13} fill="none" /><path d={`M0 -90Q0 ${-150} ${mix(0, 52, droop)} ${mix(-240, -176, droop)}`} stroke="#5fbb4f" strokeWidth={7} fill="none" />
      <g transform={`translate(${mix(0, 52, droop)} ${mix(-240, -176, droop)}) rotate(${g + b})`}>
        <path d="M0 0Q-44 -10 -52 -46Q-10 -44 0 0M0 0Q44 -10 52 -46Q10 -44 0 0" fill={droop > 0.5 ? '#a9b85a' : '#6cc757'} stroke="#22662f" strokeWidth={5} />
        <circle cy={-30} r={22} fill={droop > 0.5 ? '#e8b06a' : '#ff9db0'} stroke={INK} strokeWidth={4} /><circle cy={-30} r={9} fill="#ffcc3f" />
      </g>
      <path d="M-58 -92H58L44 0H-44Z" fill="#e4764c" stroke={INK} strokeWidth={6} /><rect x={-66} y={-104} width={132} height={26} rx={9} fill="#f08d62" stroke={INK} strokeWidth={6} />
    </g>
  );
};
export const Can: React.FC<{t: number; x: number; y: number; a?: number; pour?: number}> = ({t, x, y, a = 0, pour = 0}) => (
  <g>
    {pour > 0 && [...Array(7)].map((_, i) => { const q = (t * 1.8 + i / 7) % 1; return <path key={i} d="M0 -9Q8 2 0 7Q-8 2 0 -9Z" transform={`translate(${x + 104 + q * 34 + (i % 3) * 7} ${y + 30 + q * 130})`} fill="#5cc3f0" stroke="#2a86b8" strokeWidth={2} opacity={pour} />; })}
    <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round">
      <path d="M44 -10L98 -50L112 -36L46 34Z" fill="#59b8e8" stroke={INK} strokeWidth={5} /><path d="M92 -62L122 -30" stroke={INK} strokeWidth={13} strokeLinecap="round" />
      <path d="M-46 -20Q-100 -10 -44 34" fill="none" stroke={INK} strokeWidth={12} /><rect x={-50} y={-42} width={100} height={88} rx={14} fill="#59b8e8" stroke={INK} strokeWidth={6} /><path d="M-32 -26V24" stroke="#fff" strokeWidth={8} opacity={0.6} strokeLinecap="round" />
    </g>
  </g>
);
/** a chair that somebody has tried to make; broken 0..1 */
export const Chair: React.FC<{x: number; y: number; broken: number}> = ({x, y, broken: b}) => {
  const bar = (px: number, py: number, w: number, h: number, a: number, dx: number) => <g transform={`translate(${px + dx * b} ${mix(py, -12, b)}) rotate(${a * b})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={7} fill="url(#mWood)" stroke={INK} strokeWidth={5} /></g>;
  return <g transform={`translate(${x} ${y})`}><ellipse cy={2} rx={90} ry={10} fill="#33406e" opacity={0.22} />{bar(-52, -48, 20, 96, 84, -70)}{bar(52, -48, 20, 96, -78, 76)}{bar(-52, -160, 20, 130, 96, -20)}{bar(0, -196, 124, 24, 8, 60)}{bar(0, -104, 134, 24, -4, 0)}</g>;
};
export const Hammer: React.FC<{x: number; y: number; a: number}> = ({x, y, a}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round"><rect x={-9} y={-112} width={18} height={130} rx={8} fill="url(#mWood)" stroke={INK} strokeWidth={5} /><path d="M-36 -136H26L46 -122V-104H-36Z" fill="url(#mSteel)" stroke={INK} strokeWidth={5} /></g>
);
/** a small open shop front with a striped awning; the keeper is drawn by the scene, between back and front */
export const Stall: React.FC<{x: number; y: number; part: 'back' | 'front'; c?: string; w?: number; counter?: boolean; top?: number}> = ({x, y, part, c = '#ff8a73', w = 520, counter = true, top = 0}) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    {part === 'back' ? (
      <g>
        <ellipse cy={2} rx={w / 2 + 30} ry={14} fill="#33406e" opacity={0.22} />
        <rect x={-w / 2} y={-520 - top} width={w} height={520 + top} fill="#fff1d2" stroke={INK} strokeWidth={6} /><rect x={-w / 2 + 28} y={-400 - top} width={w - 56} height={400 + top} fill="#cfe9ee" stroke={INK} strokeWidth={4} />
        <path d={`M${-w / 2 + 28} -250H${w / 2 - 28}`} stroke="#b87a3f" strokeWidth={11} opacity={0} />
      </g>
    ) : (
      <g>
        {counter && <><rect x={-w / 2 - 12} y={-176} width={w + 24} height={176} fill="url(#mWood)" stroke={INK} strokeWidth={6} />{[-0.36, -0.18, 0, 0.18, 0.36].map((q) => <path key={q} d={`M${q * w} -150V-8`} stroke="#7a4823" strokeWidth={4} opacity={0.6} />)}<rect x={-w / 2 - 24} y={-194} width={w + 48} height={28} rx={9} fill="#f3d19a" stroke={INK} strokeWidth={6} /></>}
        {!counter && [-1, 1].map((d) => <rect key={d} x={d * (w / 2 - 12) - 16} y={-430 - top} width={32} height={430 + top} fill="#ffd98a" stroke={INK} strokeWidth={5} />)}
        {[...Array(7)].map((_, i) => { const u = (w + 60) / 7, X = -(w + 60) / 2 + i * u; return <path key={i} transform={`translate(0 ${-top})`} d={`M${X + 12} -540H${X + u + (i === 6 ? -12 : 0)}L${X + u} -420Q${X + u / 2} -372 ${X} -420Z`} fill={i % 2 ? '#fffaf0' : c} stroke={INK} strokeWidth={5} />; })}
      </g>
    )}
  </g>
);
/** six empty bottles, or full ones, in a crate: for the bed of the truck (0,0 = the middle of the bed) */
export const Crate: React.FC<{t: number; fill: number; n?: number; h?: number; ribbon?: number}> = ({t, fill, n = 6, h = 178, ribbon = 0}) => (
  <g>{[...Array(n)].map((_, i) => <Bottle key={i} t={t} x={(i - (n - 1) / 2) * 54} y={-Math.abs(sn(t, 0.36, i * 0.23)) * 9} h={h} fill={fill} a={sn(t, 0.4, i * 0.3) * 3} ribbon={ribbon} />)}</g>
);
export const Mirror: React.FC<{x: number; y: number; a?: number}> = ({x, y, a = -14}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}><path d="M0 34V104" stroke={INK} strokeWidth={17} strokeLinecap="round" /><path d="M0 34V104" stroke="#ffcc3f" strokeWidth={9} strokeLinecap="round" /><ellipse rx={36} ry={44} fill="url(#mGold)" stroke={INK} strokeWidth={5} /><ellipse rx={26} ry={34} fill="url(#mGlass)" stroke={INK} strokeWidth={3} /><path d="M-14 12L10 -22M-4 20L16 -8" stroke="#fff" strokeWidth={5} strokeLinecap="round" /></g>
);
/** on the beach: the bird has the good towel */
export const BirdTowel: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g>
    <g transform={`translate(${x} ${y}) scale(1.15 0.9)`}><Towel x={0} y={0} s={1.1} /></g>
    <path d={`M${x + 58} ${y - 4}L${x + 30} ${y - 190}`} stroke={INK} strokeWidth={9} strokeLinecap="round" /><path d={`M${x + 58} ${y - 4}L${x + 30} ${y - 190}`} stroke="#fff" strokeWidth={4} />
    <g transform={`translate(${x + 30} ${y - 190}) rotate(-9)`} strokeLinejoin="round">
      <path d="M-116 34Q-100 -56 0 -58Q100 -56 116 34Q96 16 78 34Q58 14 39 34Q20 14 0 34Q-20 14 -39 34Q-58 14 -78 34Q-96 16 -116 34Z" fill="#ff8a73" stroke={INK} strokeWidth={5} /><path d="M-39 34Q-30 -40 0 -58Q30 -40 39 34Q20 14 0 34Q-20 14 -39 34ZM-116 34Q-92 -40 -36 -52Q-74 -20 -78 34Q-96 16 -116 34ZM116 34Q92 -40 36 -52Q74 -20 78 34Q96 16 116 34Z" fill="#fffaf0" stroke={INK} strokeWidth={4} />
    </g>
    <Bird t={t} x={x - 16} y={y + 2} s={0.9} shades />
  </g>
);
/** the whole screen full of ketchup */
export const RedScreen: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect width={1920} height={1080} fill="#df3526" />
    {[...Array(26)].map((_, i) => <path key={i} d={blob(70 + 120 * rnd(i * 3), 11, i, 0.3)} transform={`translate(${rnd(i) * 1920} ${rnd(i * 7) * 1080 + t * 3})`} fill={i % 2 ? '#c9281d' : '#ec4a35'} opacity={0.75} />)}
    {[...Array(16)].map((_, i) => { const x = rnd(i * 5) * 1860 + 30, y = rnd(i * 11) * 980 + 40; return <path key={i} d={`M${x} ${y}q${30 + 40 * rnd(i)} -34 ${90 + 60 * rnd(i)} -18`} stroke="#ffb4a0" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.85} />; })}
  </g>
);
/** a round picture of a place, framed, for the map */
export const Disc: React.FC<{id: string; name: string; x: number; y: number; r: number; dx?: number; dy?: number; w?: number; children?: any}> = ({id, name, x, y, r, dx = 0, dy = 0, w = 900, children}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cy={r * 0.98} rx={r * 0.95} ry={r * 0.2} fill="#33406e" opacity={0.25} />
    <clipPath id={name}><circle r={r} /></clipPath>
    <circle r={r + 13} fill="#fffdf2" stroke={INK} strokeWidth={6} />
    <g clipPath={`url(#${name})`}><Pic id={id} x={-w / 2 + dx} y={-w * 0.28 + dy} w={w} />{children}</g>
    <circle r={r} fill="none" stroke={INK} strokeWidth={6} />
  </g>
);
/** the tomato plant that grows while we watch. grow 0..1; pick: the tomato has gone */
export const Plant: React.FC<{t: number; grow: number; ripe: number; picked?: boolean}> = ({t, grow: g, ripe, picked}) => {
  const sw = sn(t, 3) * 5, top = mix(880, 330, g), C: [number, number][] = [[1040, 930], [1010, 930 - (930 - top) * 0.28], [1060 + sw, 930 - (930 - top) * 0.62], [1010 + sw, top]];
  /** a point of the stem as it is now, so that the leaves always sit on it */
  const on = (u: number) => [0, 1].map((i) => (1 - u) ** 3 * C[0][i] + 3 * u * (1 - u) ** 2 * C[1][i] + 3 * u * u * (1 - u) * C[2][i] + u ** 3 * C[3][i]);
  const leaf = (u: number, from: number, a: number, s: number) => { const [x, y] = on(u), k = cl((g - from) * 3.2); return k <= 0 ? null : <path d="M0 0Q-34 -34 -6 -92Q8 -112 14 -92Q46 -40 0 0Z" transform={`translate(${x} ${y}) rotate(${a + sw * 0.5}) scale(${s * k})`} fill="#63b84d" stroke="#22662f" strokeWidth={5} strokeLinejoin="round" />; };
  const d = `M${C[0]}C${C[1]} ${C[2]} ${C[3]}`, [bx, by] = on(0.6), ty = 612 + by - 591;
  return (
    <g strokeLinecap="round">
      <path d={d} stroke="#22662f" strokeWidth={26} fill="none" /><path d={d} stroke="#5fae48" strokeWidth={16} fill="none" />
      {leaf(0.3, 0.02, -62, 1.4)}{leaf(0.4, 0.1, 58, 1.3)}{leaf(0.66, 0.25, -50, 1.5)}{leaf(0.78, 0.4, 44, 1.5)}{leaf(0.94, 0, -34, 1.3)}{leaf(0.98, 0, 24, 1.2)}
      {g > 0.6 && <path d={`M${bx} ${by}Q${bx - 76} ${by - 30} ${930 + sw} ${ty + 8}`} stroke="#22662f" strokeWidth={12} fill="none" />}
      {!picked && g > 0.6 && (
        <g transform={`translate(${930 + sw} ${ty}) scale(${mix(0.3, 1.75, ripe)}) translate(0 92)`}>
          <ellipse cy={-37} rx={43} ry={37} fill="#8fd05a" stroke="#22662f" strokeWidth={5} /><path d="M-30 -48Q-32 -36 -25 -24" stroke="#fff" strokeWidth={6} fill="none" opacity={0.7} />
          <g opacity={cl(ripe * 1.8 - 0.7)}><Tomato x={0} y={0} /></g>
        </g>
      )}
    </g>
  );
};
export const Jack: React.FC<{x: number; y: number; h: number}> = ({x, y, h}) => (
  <g strokeLinejoin="round"><path d={`M${x - 44} ${y}L${x} ${y - h / 2}L${x - 30} ${y - h}H${x + 30}L${x} ${y - h / 2}L${x + 44} ${y}Z`} fill="#ff8a73" stroke={INK} strokeWidth={6} /><rect x={x - 60} y={y - 12} width={120} height={16} rx={5} fill="url(#mSteel)" stroke={INK} strokeWidth={5} /><rect x={x - 40} y={y - h - 8} width={80} height={14} rx={5} fill="url(#mSteel)" stroke={INK} strokeWidth={5} /></g>
);
/** a tiny music note, for a wheel that whistles */
export const Note: React.FC<{x: number; y: number; s?: number; a?: number; o?: number}> = ({x, y, s = 1, a = 0, o = 1}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o}><path d="M8 0V-46L36 -38" stroke={INK} strokeWidth={7} fill="none" strokeLinejoin="round" /><ellipse cx={-2} cy={2} rx={13} ry={10} fill={INK} /></g>;
export {Wheel, ei};
