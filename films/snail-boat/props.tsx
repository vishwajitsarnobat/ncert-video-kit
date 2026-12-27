// The smaller things of this film: a jetty, a balance, a trophy, a flag, a cannon that fires petals.
import React from 'react';
import {boing, OUT, Pumpkin, WL} from './cast';
import {back, cl, eo, mix, pr, rnd, sn} from '@kit';
import {CREAM, INK, Txt, widthOf} from './text';

/** a little wooden jetty over the water, its end at x */
export const Jetty: React.FC<{x: number; bend?: number}> = ({x, bend = 0}) => (
  <g strokeLinejoin="round">
    {[x - 90, x - 560].map((q) => <g key={q}><rect x={q} y={WL - 60} width={34} height={1090} fill="url(#cWood)" stroke={OUT} strokeWidth={6} /></g>)}
    <path d={`M-200 ${WL - 76}H${x - 160}Q${x - 60} ${WL - 76} ${x} ${WL - 76 + bend}V${WL - 40 + bend}Q${x - 60} ${WL - 40} ${x - 160} ${WL - 40}H-200Z`} fill="url(#cWood)" stroke={OUT} strokeWidth={7} />
    <path d={`M-200 ${WL - 62}H${x - 24}`} stroke="#f4cf98" strokeWidth={6} opacity={0.8} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${x - 150 - i * 170} ${WL - 74}v32`} stroke={OUT} strokeWidth={4.500} opacity={0.6} />)}
  </g>
);
export const Tadpole: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; lx?: number}> = ({t, x, y, s = 1, flip, lx = 0}) => {
  const w = Math.sin(t * 13) * 16;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
      <path d={`M-24 -8Q-66 ${-20 + w} -108 ${w * 1.200}Q-66 ${16 + w * 0.6} -24 12Z`} fill="#7ab85a" stroke={OUT} strokeWidth={5} />
      <ellipse rx={40} ry={33} fill="url(#cFrog)" stroke={OUT} strokeWidth={6} />
      {[2, 25].map((q) => <g key={q}><circle cx={q} cy={-12} r={12} fill="#fff" stroke={OUT} strokeWidth={4} /><circle cx={q + lx * 5} cy={-11} r={6} fill="#1b1010" /></g>)}
      <path d="M8 12h12" stroke={OUT} strokeWidth={5} />
    </g>
  );
};
export const PaperBoat: React.FC<{x: number; y: number; s?: number; r?: number; c?: string}> = ({x, y, s = 1, r = 0, c = '#ffd45e'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" stroke={OUT} strokeWidth={6}>
    <path d="M-46 -34L0 -112L46 -34Z" fill="#fff" /><path d="M0 -112L46 -34H4Z" fill="#dfe6ee" stroke="none" />
    <path d="M-96 -50L0 -34L96 -50L58 2H-58Z" fill={c} /><path d="M-96 -50L0 -34L-58 2Z" fill="#fff" opacity={0.35} stroke="none" />
  </g>
);
/** what Meher believes: a rock goes down, a feather stays up */
export const Thought: React.FC<{t: number; x: number; y: number; k: number; sink: number; float: number}> = ({t, x, y, k, sink, float}) => {
  if (k <= 0) return null;
  const d = pr(t, sink, sink + 0.55, (q) => q * q), f = pr(t, float, float + 0.9, eo);
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-300 60C-390 40 -390 -80 -290 -90C-290 -170 -160 -200 -110 -150C-70 -210 70 -210 110 -152C170 -196 290 -160 290 -84C390 -70 384 50 300 62C290 140 150 170 100 130C50 176 -60 176 -104 130C-160 172 -290 140 -300 60Z" fill="#fffdf6" stroke="#5f86a8" strokeWidth={8} />
      <clipPath id="think"><path d="M-300 60C-390 40 -390 -80 -290 -90C-290 -170 -160 -200 -110 -150C-70 -210 70 -210 110 -152C170 -196 290 -160 290 -84C390 -70 384 50 300 62C290 140 150 170 100 130C50 176 -60 176 -104 130C-160 172 -290 140 -300 60Z" /></clipPath>
      <g clipPath="url(#think)">
        <path d={`M-400 ${-8 + Math.sin(t * 3) * 4}Q-300 -24 -200 -8T0 -8T200 -8T400 -8V240H-400Z`} fill="#6fd0ea" opacity={0.8} stroke="#fff" strokeWidth={7} />
        {t > sink + 0.1 && [0, 1, 2].map((i) => { const q = cl((t - sink - 0.15 - i * 0.12) / 0.8); return q > 0 && q < 1 ? <circle key={i} cx={-160 + (i - 1) * 30} cy={70 - q * 90} r={9 * (1 - q) + 3} fill="#fff" opacity={0.9} /> : null; })}
      </g>
      <g transform={`translate(-150 ${mix(-70, 96, d)}) rotate(${d * 12})`}><path d="M-66 28C-84 -8 -52 -58 -14 -54C28 -66 76 -24 64 22C58 42 -50 46 -66 28Z" fill="#8894a3" stroke={OUT} strokeWidth={7} /><path d="M-46 -8Q-34 -34 -8 -36" stroke="#e8eef3" strokeWidth={8} fill="none" /></g>
      <g transform={`translate(${160 + Math.sin(t * 2.4) * 26 * (1 - f)} ${mix(-108, -20 + Math.sin(t * 3) * 4, f)}) rotate(${mix(-34 + Math.sin(t * 2.4) * 22, -4, f)})`}><path d="M-78 8C-50 -34 40 -42 84 -20C60 20 -20 30 -78 8Z" fill="#ff9f8a" stroke={OUT} strokeWidth={6} /><path d="M-96 16Q0 -2 70 -16M-20 0L-6 -20M20 -8L34 -26" stroke={OUT} strokeWidth={4.500} fill="none" /></g>
    </g>
  );
};
/** a brass balance; tip = degrees. The two pans hang where at() says */
export const PAN = {x: 330, y: 176};
export const Balance: React.FC<{t: number; x: number; y: number; tip?: number; left: React.ReactNode; right: React.ReactNode; card?: string; ca?: number}> = ({x, y, t, tip = 0, left, right, card, ca = 0}) => {
  const g = (tip * Math.PI) / 180, dx = Math.cos(g) * PAN.x, dy = Math.sin(g) * PAN.x, top = -530, cw = card ? widthOf(card, 60) + 70 : 0;
  const k = card && t > ca ? pr(t, ca, ca + 0.4, back) : 0;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={6} rx={230} ry={20} fill="#7d6a4c" opacity={0.25} />
      <path d="M-190 0Q-180 -44 -60 -52Q-22 -58 -20 -110V-520H20V-110Q22 -58 60 -52Q180 -44 190 0Z" fill="url(#cBrassH)" stroke={OUT} strokeWidth={7} />
      {[-1, 1].map((d) => {
        const px = d * dx, py = top + d * dy;
        return (
          <g key={d}>
            <path d={`M${px} ${py}L${px - 150} ${py + PAN.y}M${px} ${py}L${px + 150} ${py + PAN.y}`} stroke={OUT} strokeWidth={8} /><path d={`M${px} ${py}L${px - 150} ${py + PAN.y}M${px} ${py}L${px + 150} ${py + PAN.y}`} stroke="#eebd4b" strokeWidth={3.500} />
            <g transform={`translate(${px} ${py + PAN.y - 2})`}>{d < 0 ? left : right}</g>
            <path d={`M${px - 170} ${py + PAN.y}H${px + 170}Q${px + 120} ${py + PAN.y + 52} ${px} ${py + PAN.y + 52}Q${px - 120} ${py + PAN.y + 52} ${px - 170} ${py + PAN.y}Z`} fill="url(#cBrass)" stroke={OUT} strokeWidth={7} />
          </g>
        );
      })}
      <g transform={`translate(0 ${top}) rotate(${tip})`}><path d={`M${-PAN.x} -9Q0 -34 ${PAN.x} -9V9Q0 4 ${-PAN.x} 9Z`} fill="url(#cBrass)" stroke={OUT} strokeWidth={7} /><path d="M0 0V96" stroke={OUT} strokeWidth={12} /><path d="M0 0V90" stroke="#d8452f" strokeWidth={5} /></g>
      <circle cy={top} r={27} fill="url(#cBrass)" stroke={OUT} strokeWidth={7} />
      <path d={`M0 ${top + 104}l-15 26h30Z`} fill="#d8452f" stroke={OUT} strokeWidth={5} />
      {card && k > 0 && (
        <g transform={`translate(0 -196) rotate(${boing(t, ca, 0.6, 3) * 4}) scale(${k})`}><rect x={-cw / 2 + 5} y={-46} width={cw} height={108} rx={14} fill="#2b1a10" opacity={0.2} /><rect x={-cw / 2} y={-54} width={cw} height={108} rx={14} fill="#fff3d3" stroke={OUT} strokeWidth={6.500} />{[-1, 1].map((d) => <circle key={d} cx={d * (cw / 2 - 16)} cy={-38} r={6} fill="#d99a2c" stroke={OUT} strokeWidth={3} />)}<Txt x={0} y={21} s={60} c={INK}>{card}</Txt></g>
      )}
    </g>
  );
};
export const Trophy: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" stroke={OUT} strokeWidth={7}>
    <path d="M-62 -178C-118 -182 -112 -104 -46 -96M62 -178C118 -182 112 -104 46 -96" fill="none" strokeWidth={20} strokeLinecap="round" /><path d="M-62 -178C-118 -182 -112 -104 -46 -96M62 -178C118 -182 112 -104 46 -96" fill="none" stroke="#eebd4b" strokeWidth={9} />
    <path d="M-68 -200H68C68 -120 44 -76 14 -66V-34H46V0H-46V-34H-14V-66C-44 -76 -68 -120 -68 -200Z" fill="url(#cBrass)" /><path d="M-46 -184Q-44 -124 -22 -96" stroke="#fffbe0" strokeWidth={11} fill="none" strokeLinecap="round" />
    <path d="M0 -172l11 23 25 3-18 18 4 25-22-12-22 12 4-25-18-18 25-3Z" fill="#fff6cf" strokeWidth={4.500} />
  </g>
);
/** the pumpkin as a ship. Origin as Pumpkin; the captain is drawn at deck */
export const DECK = {x: 116, y: -190};
export const Ship: React.FC<{t: number; x: number; y: number; s?: number; flag: number; gear?: number; fire?: number; spin?: number; children?: React.ReactNode; zz?: boolean}> = ({t, x, y, s = 1, flag, gear = 0, fire = 1e9, spin = 0, children, zz}) => {
  const f = t < flag ? 0 : pr(t, flag, flag + 0.45, back), kick = t > fire ? Math.exp(-(t - fire) * 5) * 24 : 0, w = (u: number) => Math.sin(u * 5 - t * 7) * 9 * u;
  const wave = (d: number, y0: number) => [0, 0.25, 0.5, 0.75, 1].map((u) => `${u === 0 && d > 0 ? 'M' : 'L'}${4 + (d > 0 ? u : 1 - u) * 190} ${y0 + w(d > 0 ? u : 1 - u)}`).join('');
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      {f > 0 && (
        <g transform={`translate(-130 -170) scale(1 ${f})`}>
          <path d="M0 0V-330" stroke={OUT} strokeWidth={18} /><path d="M0 0V-326" stroke="#e2aa66" strokeWidth={9} />
          <g transform="scale(-1 1)"><path d={wave(1, -322) + wave(-1, -200) + 'Z'} fill="#24457a" stroke={OUT} strokeWidth={6} /><g transform={`translate(100 ${-258 + w(0.5)}) scale(.34)`}><path d="M-120 60C-90 40 20 44 60 40C80 0 70 -30 100 -36C132 -38 130 0 118 30C112 54 90 62 70 62Z" fill="#fff" /><circle cx={-22} cy={-16} r={68} fill="#ffd45e" /><path d="M-22 -16q20 -14 28 8q-4 34 -40 26q-34 -20 -14 -56q34 -34 70 -2" fill="none" stroke="#24457a" strokeWidth={13} /></g></g>
          <circle cy={-334} r={13} fill="url(#cBrass)" stroke={OUT} strokeWidth={5} />
        </g>
      )}
      {gear > 0 && ( // the cannon that fires petals
        <g transform={`translate(${290 - kick} ${-104}) rotate(-24) scale(${gear})`}><path d="M-60 -30H60Q74 0 60 30H-60Q-84 0 -60 -30Z" fill="#5a6b80" stroke={OUT} strokeWidth={7} /><path d="M48 -38H72V38H48Z" fill="url(#cBrass)" stroke={OUT} strokeWidth={6} /><path d="M-44 -16H34" stroke="#c7d3df" strokeWidth={9} /></g>
      )}
      {children}
      <Pumpkin t={t} x={0} y={0} name zz={zz} />
      {gear > 0 && (
        <g transform={`translate(268 -168) scale(${gear * 0.8}) rotate(${spin})`}><circle r={52} fill="none" stroke={OUT} strokeWidth={24} /><circle r={52} fill="none" stroke="#c98647" strokeWidth={12} />{[0, 1, 2, 3].map((i) => <g key={i} transform={`rotate(${i * 45})`}><path d="M0 -78V78" stroke={OUT} strokeWidth={15} /><path d="M0 -76V76" stroke="#c98647" strokeWidth={6} /></g>)}<circle r={15} fill="url(#cBrass)" stroke={OUT} strokeWidth={5} /></g>
      )}
    </g>
  );
};
/** petals thrown from x,y at moment a */
export const Petals: React.FC<{t: number; a: number; x: number; y: number; n?: number; dir?: number; seed?: number; v?: number; life?: number}> = ({t, a, x, y, n = 40, dir = 0.5, seed = 0, v = 1000, life = 4}) => {
  const d = t - a;
  if (d < 0 || d > life) return null;
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const g = -1.57 + dir + (rnd(i + seed) - 0.5) * 1.300, sp = v * (0.3 + 0.8 * rnd(i * 3 + seed)), dr = (1 - Math.exp(-2.6 * d)) / 2.6;
        return <path key={i} d="M0 -16Q17 -6 9 14Q0 20 -9 14Q-17 -6 0 -16Z" fill={['#ff8fae', '#ffd45e', '#ff7a4d', '#ffffff', '#c79bf0'][i % 5]} stroke={OUT} strokeWidth={2} opacity={cl((life - d) * 2)} transform={`translate(${x + Math.cos(g) * sp * dr + sn(t, 1.700, i * 0.2) * 22} ${y + Math.sin(g) * sp * dr + 105 * d * d}) rotate(${d * 200 * (rnd(i * 5) - 0.5) + i * 40}) scale(${1.300} ${1.300 * Math.cos(d * 4 + i)})`} />;
      })}
    </g>
  );
};
/** a very small fan that makes a very small wind */
export const Fan: React.FC<{t: number; x: number; y: number; s?: number; on?: number}> = ({t, x, y, s = 1, on = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={OUT} strokeWidth={6}>
    <path d="M-34 100Q-30 78 -7 76V40H7V76Q30 78 34 100Z" fill="#e4583f" />
    <circle r={52} fill="#eaf8ff" fillOpacity={0.6} />{[0, 1, 2].map((i) => <ellipse key={i} cx={0} cy={-24} rx={14} ry={23} fill="#7fd0ef" strokeWidth={4} transform={`rotate(${t * 1100 * on + i * 120})`} />)}<circle r={9} fill="url(#cBrass)" strokeWidth={4} /><circle r={52} fill="none" /><path d="M-52 0H52M0 -52V52" strokeWidth={3} />
  </g>
);
export const Butterfly: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => {
  const k = 0.35 + 0.65 * Math.abs(Math.sin(t * 13));
  return <g transform={`translate(${x} ${y}) rotate(-12) scale(${s})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round">{[-1, 1].map((d) => <g key={d} transform={`scale(${d * k} 1)`}><path d="M4 0C20 -48 66 -52 62 -14C60 6 30 8 4 4Z" fill="#ffd45e" /><path d="M4 4C28 4 50 18 40 36C28 50 8 30 4 12Z" fill="#ff9f8a" /></g>)}<path d="M0 -18V24M0 -18l-9 -16M0 -18l9 -16" strokeWidth={7} strokeLinecap="round" fill="none" /></g>;
};
/** a heap of soft mud */
export const Mud: React.FC<{x: number; y: number; w: number; h?: number}> = ({x, y, w, h = 60}) => (
  <g transform={`translate(${x} ${y})`}><path d={`M${-w} ${h * 0.5}Q${-w * 0.8} ${-h * 0.1} ${-w * 0.45} ${-h * 0.4}Q${-w * 0.2} ${-h} ${w * 0.05} ${-h * 0.8}Q${w * 0.3} ${-h * 1.050} ${w * 0.52} ${-h * 0.45}Q${w * 0.85} ${-h * 0.2} ${w} ${h * 0.5}Q0 ${h * 1.1} ${-w} ${h * 0.5}Z`} fill="#d9caa2" stroke="#8c7a52" strokeWidth={6} strokeLinejoin="round" /><path d={`M${-w * 0.4} ${-h * 0.2}Q${-w * 0.1} ${-h * 0.62} ${w * 0.2} ${-h * 0.5}`} fill="none" stroke="#f1e6c4" strokeWidth={8} strokeLinecap="round" /></g>
);
export {CREAM};
