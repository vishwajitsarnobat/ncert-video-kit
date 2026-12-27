// Two ways of writing that belong to one scene each: water on floorboards, and an engraved brass plate.
import React from 'react';
import {back, pr, sn} from '@kit';
import {K, Txt, fontFamily, widthOf} from './text';
import {Drop, LINE} from './cast';
/** the word, drawn in the wet, letter by letter, by a drop that runs ahead */
export const Wet: React.FC<{t: number; a: number; word: string; x: number; y: number; s: number}> = ({t, a, word, x, y, s}) => {
  if (t < a) return null;
  const L = [...word], all = widthOf(word, s, 0.03), D = 0.85; let X = x - all / 2;
  const put = L.map((ch, i) => { const w = widthOf(ch, s), cx = X + w / 2; X += w + 0.03 * s; return {ch, cx, k: pr(t, a + (i / L.length) * D, a + ((i + 1) / L.length) * D + 0.12, back)}; });
  const p = Math.min(1, (t - a) / D);
  return (
    <g fontFamily={fontFamily} fontWeight={800} fontSize={s * K} textAnchor="middle" strokeLinejoin="round" data-word={word}>
      {put.map((l, i) => l.k > 0 && <g key={i} transform={`translate(${l.cx} ${y + s * 0.35}) scale(${l.k})`}><text fill="#1c5f8a" stroke="#1c5f8a" strokeWidth={26}>{l.ch}</text><text fill="#6fc3ea" stroke="#6fc3ea" strokeWidth={9}>{l.ch}</text><text fill="#c4ebfb" y={-7} x={-4} stroke="none" opacity={0.75} transform="scale(.965)">{l.ch}</text></g>)}
      {p < 1 && <Drop x={x - all / 2 + all * p} y={y - 40 + sn(t, 0.2) * 30} r={36} />}
      {[...Array(6)].map((_, i) => <ellipse key={i} cx={x - all / 2 + (i + 0.5) * (all / 6)} cy={y + s * 0.62 + (i % 2) * 26} rx={(14 + i * 3) * pr(t, a + 0.3 + i * 0.1, a + 0.6 + i * 0.1)} ry={(8 + i) * pr(t, a + 0.3 + i * 0.1, a + 0.6 + i * 0.1)} fill="#8fd0ee" stroke="#4a9cc6" strokeWidth={4} />)}
    </g>
  );
};
/** an engraved brass plate that is screwed on to the desk */
export const Plate: React.FC<{t: number; a: number; x: number; y: number; s?: number; children: string}> = ({t, a, x, y, s = 96, children}) => {
  const k = pr(t, a, a + 0.35, back), w = widthOf(children, s) + s * 1.7, h = s * 1.4;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} strokeLinejoin="round"><rect x={-w / 2 + 4} y={-h / 2 + 8} width={w} height={h} rx={16} fill={LINE} opacity={0.3} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill="url(#gBrass)" stroke={LINE} strokeWidth={6} /><rect x={-w / 2 + 11} y={-h / 2 + 11} width={w - 22} height={h - 22} rx={9} fill="none" stroke="#8a5a16" strokeWidth={4} opacity={0.7} />
      {[-1, 1].map((d) => <g key={d}><circle cx={d * (w / 2 - 36)} r={13} fill="#d9a53c" stroke={LINE} strokeWidth={4} /><path d={`M${d * (w / 2 - 36) - 7} -5L${d * (w / 2 - 36) + 7} 5`} stroke={LINE} strokeWidth={4} /></g>)}
      <Txt x={0} y={s * 0.35 + 4} s={s} c="#fff6cf">{children}</Txt><Txt x={0} y={s * 0.35} s={s} c="#4a2a08">{children}</Txt></g>
  );
};
/** a soft cloud that something vanishes in */
export const Puff: React.FC<{t: number; a: number; x: number; y: number; w: number; h?: number; s?: number}> = ({t, a, x, y, w, h = 40, s = 1}) => {
  const p = (t - a) / 0.85; if (p < 0 || p > 1) return null;
  const e = 1 - (1 - p) ** 3, puffs = [...Array(18)].map((_, i) => { const g = i * 2.4; return {x: x + Math.cos(g) * w * (0.35 + (0.65 * ((i * 7) % 18)) / 18) + Math.cos(g) * 90 * e, y: y + Math.sin(g) * h + Math.sin(g) * 90 * e - p * 40, r: (52 + ((i * 5) % 9) * 8) * s * Math.min(1, 0.55 + p * 4) * Math.max(0, 1 - Math.max(0, p - 0.15 - (i % 5) * 0.05) / 0.62) ** 0.7}; }).filter((q) => q.r > 1);
  return <g>{puffs.map((q, i) => <circle key={i} cx={q.x} cy={q.y} r={q.r + 5} fill="#8fb9d3" />)}{puffs.map((q, i) => <circle key={i} cx={q.x} cy={q.y} r={q.r} fill="#dcecf6" />)}{puffs.map((q, i) => <circle key={i} cx={q.x - q.r * 0.1} cy={q.y - q.r * 0.12} r={q.r * 0.84} fill="#ffffff" />)}</g>;
};
