// Big words, number rows and the last card, with every letter at its natural width.
// Used in place of the kit's Pop and Recap: those press each word into a guessed width, which bends the letters.
import React from 'react';
import {GOLD, back, ei, eo, fontFamily, pr, sn} from '@kit';

/* how wide each sign is in the kit's font, in thousandths of the text size */
// prettier-ignore
const W: Record<string, number> = {" ": 291, "!": 301, "\"": 462, "#": 730, "$": 647, "%": 897, "&": 752, "'": 242, "(": 369, ")": 369, "*": 453, "+": 609, ",": 283, "-": 388, ".": 283, "/": 415, "0": 685, "1": 405, "2": 599, "3": 603, "4": 700, "5": 607, "6": 649, "7": 632, "8": 669, "9": 649, ":": 283, ";": 283, "<": 609, "=": 609, ">": 609, "?": 597, "@": 1036, "A": 786, "B": 769, "C": 730, "D": 826, "E": 672, "F": 642, "G": 770, "H": 806, "I": 339, "J": 557, "K": 752, "L": 610, "M": 954, "N": 806, "O": 846, "P": 737, "Q": 846, "R": 740, "S": 647, "T": 635, "U": 786, "V": 766, "W": 1184, "X": 737, "Y": 693, "Z": 679, "[": 389, "\\": 415, "]": 389, "^": 610, "_": 500, "`": 600, "a": 628, "b": 695, "c": 603, "d": 698, "e": 642, "f": 406, "g": 705, "h": 696, "i": 313, "j": 320, "k": 677, "l": 313, "m": 1045, "n": 696, "o": 666, "p": 695, "q": 695, "r": 443, "s": 547, "t": 447, "u": 692, "v": 620, "w": 956, "x": 619, "y": 620, "z": 556, "{": 414, "|": 314, "}": 414, "~": 609, "°": 417, "¼": 1050, "½": 1050, "¾": 1050, "×": 609, "÷": 609, "–": 500, "—": 1000, "‘": 283, "’": 283, "“": 545, "”": 545, "…": 858, "−": 609};
const GAP = 0.035; // a little air between letters, so that outlines do not swallow them
/** the true width of a piece of text at size s */
export const widthOf = (q: string, s: number, gap = GAP) => [...q].reduce((n, ch) => n + (W[ch] ?? 700) / 1000 + gap, -gap) * s;
/** the largest size, up to s, at which the text fits in `room` */
export const fit = (q: string, s: number, room: number, gap = GAP) => Math.min(s, (s * room) / widthOf(q, s, gap));

type Bit = {q: string; s?: number; c?: string; a?: number};
/** one line made of pieces that arrive one after another and never touch: <Line bits={[{q:'10',a:3},{q:'and',s:80},{q:'4'}]} />
 *  `halo` puts a white band between the letter and the dark edge. The whole line shrinks to fit `room`. */
export const Line: React.FC<{t: number; a?: number; b?: number; x: number; y: number; s?: number; c?: string; edge?: string; halo?: boolean; r?: number; room?: number; space?: number; bits: Bit[]}> = ({
  t, a = 0, b = 1e9, x, y, s = 120, c = '#ffffff', edge = '#0b1f33', halo = false, r = 0, room = 1720, space = 0.34, bits,
}) => {
  const from = Math.min(...bits.map((q) => q.a ?? a));
  if (t < from || t > b) return null;
  const size = bits.map((q) => q.s ?? s), wide = bits.map((q, i) => widthOf(q.q, size[i])), sp = s * space,
    all = wide.reduce((p, q) => p + q, 0) + sp * (bits.length - 1), k = Math.min(1, room / all), out = pr(t, b - 0.22, b, ei);
  let X = -all / 2;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.1) * 4}) rotate(${r + sn(t, 4.3) * 0.5}) scale(${k * (1 - out)})`} fontFamily={fontFamily} fontWeight={800} textAnchor="start" strokeLinejoin="round">
      {bits.map((q, i) => {
        const at = q.a ?? a + i * 0.09, p = t < at ? 0 : pr(t, at, at + 0.38, back), cx = X + wide[i] / 2, z = size[i], col = q.c ?? c;
        X += wide[i] + sp;
        const T = {x: -wide[i] / 2, y: s * 0.36, fontSize: z, letterSpacing: z * GAP};
        return (
          <g key={i} transform={`translate(${cx} ${(1 - p) * 60}) scale(${p}) rotate(${(1 - p) * -14})`}>
            <text {...T} fill={edge} stroke={edge} strokeWidth={z * (halo ? 0.23 : 0.2)}>{q.q}</text>
            {halo && <text {...T} fill="#fff" stroke="#fff" strokeWidth={z * 0.13}>{q.q}</text>}
            <text {...T} fill={col}>{q.q}</text>
          </g>
        );
      })}
    </g>
  );
};
/** big words that jump in one after another. The same use as the kit's Pop. */
export const Pop: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; edge?: string; r?: number; room?: number; children: string}> = ({children, ...q}) => (
  <Line {...q} s={q.s ?? 84} bits={children.trim().split(/\s+/).map((w) => ({q: w}))} />
);
/** the last card. Rows fill the card and are large enough for a phone; keep each to about 34 letters, 5 rows at most. */
export const Recap: React.FC<{t: number; a: number; rows: string[]; veil?: string}> = ({t, a, rows, veil = '#bfe6f5'}) => {
  if (t < a) return null;
  const p = pr(t, a, a + 0.5, eo), n = rows.length, step = Math.min(150, 690 / n), s = Math.min(62, step * 0.46, ...rows.map((q) => fit(q, 62, 1290, 0))), top = 300 + (690 - step * (n - 1)) / 2;
  return (
    <g opacity={p} fontFamily={fontFamily} fontWeight={800}>
      <rect width={1920} height={1080} fill={veil} opacity={0.78} />
      <g transform={`translate(0 ${(1 - p) * 40})`}>
        <rect x={170} y={80} width={1580} height={920} rx={40} fill="#fffaf0" />
        <path d="M170 230V120a40 40 0 0 1 40 -40H1710a40 40 0 0 1 40 40V230Z" fill={GOLD} />
        <text x={960} y={184} textAnchor="middle" fontSize={84} letterSpacing={3} fill="#3a2400">REMEMBER</text>
        {rows.map((q, i) => {
          const k = pr(t, a + 0.5 + i * 0.4, a + 0.9 + i * 0.4, eo), y = top + i * step;
          return (
            <g key={i} opacity={k} transform={`translate(${(1 - k) * 30} ${y - 25})`}>
              <circle cx={275} r={s * 0.68} fill={GOLD} />
              <text x={275} y={s * 0.29} textAnchor="middle" fontSize={s * 0.82} fill="#3a2400">{i + 1}</text>
              <text x={355} y={s * 0.35} fontSize={s} fill="#17364a">{q}</text>
            </g>
          );
        })}
      </g>
    </g>
  );
};
