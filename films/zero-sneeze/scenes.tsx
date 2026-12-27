import React from 'react';
import timing from '@film/data/timing.json';
import {Bg, Txt, cl, L, LE, type Scene} from '@kit';

// Placeholder: shows each line as text, so you can watch the timing before any scene is drawn.
// Replace it with one real scene per line. See docs/SCENES.md and films/moon-demo/scenes.tsx.
const lines = timing.lines as {text: string}[];
const COLORS = ['#14506a', '#7a3b2e', '#2f5d3a', '#4a3a6e'];

const placeholder =
  (i: number): React.FC<{t: number}> =>
  ({t}) => {
    const rows = lines[i].text.match(/.{1,42}(\s|$)/g) || [];
    return (
      <g>
        <Bg id={'p' + i} a={COLORS[i % 4]} b="#07202b" />
        <Txt x={960} y={200} s={44} o={0.6}>{`line ${i}`}</Txt>
        {rows.map((r, k) => (
          <Txt key={k} x={960} y={400 + k * 86} s={60}>
            {r.trim()}
          </Txt>
        ))}
        <rect x={360} y={960} width={1200 * cl((t - L(i)) / (LE(i) - L(i)))} height={10} rx={5} fill="#ffd23a" />
      </g>
    );
  };

export const SCENES: Scene[] = lines.map((_, i) => ({C: placeholder(i), from: [COLORS[(i + 1) % 4], 960, 540]}));
