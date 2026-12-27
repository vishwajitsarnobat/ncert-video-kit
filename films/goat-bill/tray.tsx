// The butter tray: 18 rows, 5 packets in each. It slides apart, moves, and grows two rows of nothing.
// Real packets are gold and solid; pretend ones are dotted outlines and have no shadow. count-check.mjs counts them on every screen.
import React from 'react';
import {cl, type P} from '@kit';
import {LINE} from './cast';

export const PW = 100, PH = 46; // one packet and its share of the tray
export type Cell = {g?: number; d?: number; h?: number; s?: number}; // g = lit up, d = faded, h = hop (pixels), s = size
/** the middle of a packet, inside a part whose first packet's corner is at x,y */
export const mid = (x: number, y: number, r: number, c: number, r0 = 1): P => [x + (c - 0.5) * PW, y + (r - r0 + 0.5) * PH];
/** one part of the tray: rows r0..r1 with `cols` packets each. top/bot = thickness of its wooden edges */
export const Part: React.FC<{x: number; y: number; r0?: number; r1?: number; cols?: number; top?: number; bot?: number; cell?: (r: number, c: number) => Cell; wide?: number; children?: any; k?: string}> = ({x, y, r0 = 1, r1 = 18, cols = 5, top = 62, bot = 18, cell, wide, children, k = 'big'}) => {
  const W = (wide ?? cols) * PW, H = (r1 - r0 + 1) * PH, S = 18;
  return (
    <g data-part={k} strokeLinejoin="round">
      <rect x={x - S + 8} y={y - top + 14} width={W + 2 * S} height={H + top + bot} rx={14} fill="#5a3416" opacity={0.3} />
      <rect x={x - S} y={y - top} width={W + 2 * S} height={H + top + bot} rx={13} fill="url(#woodT)" stroke={LINE} strokeWidth={5} />
      <path d={`M${x - S + 12} ${y - top + 8}H${x + W + S - 12}`} stroke="#f0bd7c" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
      <rect x={x - 3} y={y - 3} width={W + 6} height={H + 6} rx={6} fill="#fff3d6" stroke="#7d4a20" strokeWidth={3} />
      <rect x={x - 3} y={y - 3} width={W + 6} height={9} fill="#7d4a20" opacity={0.25} />
      {[...Array(r1 - r0 + 1)].map((_, i) => [...Array(cols)].map((__, j) => {
        const r = r0 + i, c = j + 1, q = cell?.(r, c) || {}, [px, py] = mid(x, y, r, c, r0), s = q.s ?? 1;
        return s <= 0 ? null : (
          <g key={r + '-' + c} data-pk={k} transform={`translate(${px} ${py - (q.h || 0)})${s !== 1 ? ` scale(${s})` : ''}`}>
            <use href="#pk" />
            {(q.d || 0) > 0.02 && <rect x={-47} y={-22} width={94} height={43} rx={8} fill="#fff3d6" opacity={cl(q.d!) * 0.74} />}
            {(q.g || 0) > 0.02 && <g opacity={cl(q.g!)}><rect x={-47} y={-22} width={94} height={42} rx={9} fill="#fff9b8" opacity={0.42} /><rect x={-46} y={-21} width={92} height={40} rx={8} fill="none" stroke="#ff5a36" strokeWidth={5} /></g>}
          </g>
        );
      }))}
      {children}
    </g>
  );
};
/** a pretend packet: 0,0 = its middle. bitten 0..1 */
export const Ghost: React.FC<{x: number; y: number; s?: number; o?: number; a?: number; w?: number; h?: number}> = ({x, y, s = 1, o = 1, a = 0, w = 90, h = 38}) => o <= 0 ? null : (
  <g data-ghost="1" transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={7} fill="#ffffff" opacity={0.8} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={7} fill="none" stroke="#2b5fa8" strokeWidth={4.5} strokeDasharray="10 7" />
  </g>
);
