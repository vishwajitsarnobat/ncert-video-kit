// The cast: Meera and Nani are painted (pictures.json); the ducklings, the train and the props are drawn here so that they can act.
import React from 'react';
import {PaintedFace, type Head} from './faces';
import {COACH, SLEEPY, seat} from './roll';
import {Pic, back, cl, ei, eio, fontFamily, hOf, mix, pr, rnd, sc, sn, type Mood, type P, type View} from '@kit';

export const NAVY = '#17324d';
const LINE = '#a8641a';

/* ==== MEASURED on the painted pictures at full size. HEADS: see faces.tsx. HAT = the middle of the flat top of the cap and its lean ==== */
const kid = {nose: 52, lips: 86, skin: '#cf8a5c', build: 'child' as const};
const gran = {nose: 48, lips: 82, skin: '#c67c54', build: 'grandmother' as const};
export const HEADS: Record<string, Head> = {
  calm: {x: 264, y: 278, r: 110, ...kid},
  count: {x: 270, y: 276, r: 100, turn: 28, ...kid},
  oh: {x: 235, y: 272, r: 108, ...kid},
  joy: {x: 377, y: 280, r: 110, tilt: -4, ...kid},
  up: {x: 436, y: 278, r: 110, ...kid},
  watch: {x: 288, y: 222, r: 98, turn: -28, ...gran},
  cord: {x: 330, y: 226, r: 98, turn: -28, ...gran},
  tea: {x: 366, y: 226, r: 98, turn: -28, ...gran},
};
export const HAT: Record<string, [number, number, number]> = {calm: [264, 34, 0], count: [268, 42, -9], oh: [235, 34, 0], joy: [374, 36, -4], up: [436, 34, 0], watch: [285, 32, 0], cord: [340, 34, 6], tea: [352, 36, 7]};
const GIRL = 0.8;
const SIZE = {calm: GIRL, count: GIRL, oh: GIRL, joy: GIRL, up: GIRL, watch: 1, cord: 1, tea: 1};
export const PAPER: P = [267, 724]; // the middle of the paper on her board, in "calm"
export type Id = keyof typeof SIZE;
const RULER = hOf('watch', 1 / sc('watch', 1));
const skew = (lean: number) => Math.tan((lean * Math.PI) / 180);
/** x,y = between the feet; gh = how tall Nani would stand there. on = drawn in the pixels of the picture, e.g. a duck on the hat */
export const Kid: React.FC<{t: number; id: Id; x: number; y: number; gh: number; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; a?: number; lean?: number; dip?: number; seed?: number; on?: any}> = ({t, id, x, y, gh, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0, a = 0, lean = 0, dip = 0, seed = 0.5, on}) => {
  const W = 1 / sc(id, 1), H = hOf(id, W), k = (gh / RULER) * SIZE[id];
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) skewX(${-lean}) scale(${k * (1 + dip * 0.3)} ${k * (1 - dip) * (1 + sn(t, 2.8, seed) * 0.003)}) translate(${-W / 2} ${-H})`}>
      <Pic id={id} x={0} y={0} w={W} />
      <PaintedFace t={t} head={HEADS[id]} mood={mood} was={was} p={pr(t, since, since + 0.22, eio)} lx={lx} ly={ly} seed={seed} />
      {on}
    </g>
  );
};
/** where a pixel of a person's picture lands */
export const at = (id: Id, x: number, y: number, gh: number, px: number, py: number, lean = 0): P => {
  const W = 1 / sc(id, 1), k = (gh / RULER) * SIZE[id], up = (hOf(id, W) - py) * k;
  return [x + (px - W / 2) * k + up * skew(lean), y - up];
};
export const kOf = (id: Id, gh: number) => (gh / RULER) * SIZE[id];
export const HATDUCK = 2.35; // the sleeper's size, in the pixels of the picture
/** the sleeper, on a hat; use as "on" of a Kid */
export const OnHat: React.FC<{t: number; id: Id; wake?: number; zz?: number}> = ({t, id, wake = 0, zz = 0}) => {
  const [x, y, a] = HAT[id];
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${HATDUCK})`}>
      <Duck t={t} i={SLEEPY} asleep wake={wake} />
      {zz > 0 && [0, 1, 2].map((k) => {
        const u = (t * 0.45 + k / 3) % 1;
        return <text key={k} x={44 + u * 34 + sn(t, 1.6, k * 0.3) * 4} y={-52 - u * 62} fontFamily={fontFamily} fontWeight={800} fontSize={15 + u * 15} fill="#2f6fc4" stroke="#fff" strokeWidth={5} paintOrder="stroke" opacity={Math.sin(u * Math.PI) * zz}>z</text>;
      })}
    </g>
  );
};

/* ---- colours ---- */
const V2: React.FC<{id: string; c: string[]}> = ({id, c}) => (
  <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</linearGradient>
);
const DOWN = [['#fff7b8', '#ffdf5c', '#f0ae2c'], ['#fffbd2', '#ffe98a', '#efbf49'], ['#fff0a0', '#ffd23f', '#eb9c22']];
export const Paint: React.FC = () => (
  <defs>
    {DOWN.map((c, i) => (
      <radialGradient key={i} id={'down' + i} cx=".4" cy=".25" r=".85">{c.map((q, k) => <stop key={k} offset={[0, 0.5, 1][k]} stopColor={q} />)}</radialGradient>
    ))}
    <V2 id="cRed" c={['#ff7d6b', '#ec4b42', '#c9342f']} />
    <V2 id="cBlue" c={['#6cbcf5', '#3a8fdc', '#2769b5']} />
    <V2 id="cGreen" c={['#ffd56a', '#f7b32e', '#d98a14']} />
    <V2 id="cRoof" c={['#ffffff', '#f3ead3', '#d8c8a4']} />
    <V2 id="cGold" c={['#fff0b0', '#eab84a', '#b77c22']} />
    <V2 id="cPane" c={['#dff5ff', '#bfe6f8']} />
    <V2 id="cLit" c={['#fffbe0', '#ffe07a']} />
    <V2 id="cCoral" c={['#ffd3c7', '#ff9a83']} />
    <V2 id="cChina" c={['#ffffff', '#e9f3fb', '#b9d3e8']} />
    <V2 id="cBed" c={['#fffdf6', '#efe4cd', '#cdbb98']} />
  </defs>
);

/* ---- the ducklings ---- */
/** scarf, its pattern colour, size, plumpness, tuft, shade of down */
const LOOKS: [string, string, number, number, number, number][] = [
  ['#e8453c', '#ffffff', 1.0, 1.0, 0, 0], ['#2f7fd6', '#ffffff', 0.93, 1.07, 1, 1], ['#37a862', '#fff2a8', 1.05, 0.96, 2, 2], ['#8a5bd0', '#ffffff', 0.96, 1.0, 0, 1],
  ['#f07f2a', '#ffffff', 1.02, 1.08, 1, 0], ['#e85a9b', '#ffffff', 0.92, 1.0, 2, 1], ['#17a2a8', '#ffffff', 1.0, 0.95, 0, 2], ['#1f3f78', '#ffd84a', 1.05, 1.03, 1, 0],
  ['#a8322f', '#ffe9b0', 0.94, 1.1, 2, 0], ['#6fbf3a', '#ffffff', 0.98, 1.0, 0, 1], ['#ff6f61', '#1f3f78', 1.03, 1.0, 2, 2], ['#3bb4e6', '#e8453c', 0.95, 1.05, 1, 0],
  ['#b0479f', '#ffe9b0', 1.0, 0.97, 0, 2], ['#e8453c', '#ffd84a', 1.0, 1.05, 2, 0],
];
export const Duck: React.FC<{t: number; i: number; face?: 1 | -1; run?: number; fly?: number; asleep?: boolean; wake?: number; cheer?: number; bag?: boolean; look?: number; up?: number}> = ({t, i, face = 1, run = 0, fly = 0, asleep, wake = 0, cheer = 0, bag = true, look = 0, up = 0}) => {
  const [scarf, spot, size, fat, tuft, down] = LOOKS[i], fill = `url(#down${down})`;
  const bl = (t + i * 0.77) % (2.6 + rnd(i) * 1.4), shut = bl < 0.15 ? Math.sin((bl / 0.15) * Math.PI) : 0;
  const w = Math.sin(t * (13 + (i % 3)) + i * 2), tail = sn(t, 0.45 + rnd(i) * 0.3, i * 0.3) * (run || fly || cheer ? 14 : 5);
  const hair = ['M0 0Q-7 -15 3 -22M3 0Q5 -13 14 -17', 'M0 0Q-13 -9 -13 -19M2 0Q-2 -14 4 -22M4 0Q9 -11 17 -14', 'M1 0Q0 -17 11 -20Q15 -13 8 -11'][tuft];
  const band = (d: string, id: string) => (
    <g>
      <path d={d} fill={scarf} stroke={NAVY} strokeWidth={2.2} strokeOpacity={0.55} strokeLinejoin="round" />
      <clipPath id={id}><path d={d} /></clipPath>
      <g clipPath={`url(#${id})`}>
        {i % 2 ? [-30, -18, -6, 6, 18, 30, 42].map((x) => <circle key={x} cx={x} cy={(x / 12) % 2 ? -52 : -57} r={2.4} fill={spot} />) : [-34, -20, -6, 8, 22, 36].map((x) => <path key={x} d={`M${x} -70l8 34`} stroke={spot} strokeWidth={3.6} />)}
      </g>
    </g>
  );
  const eye = (x: number, r = 1) => (
    <g key={x} transform={`translate(${x} -88)`}>
      <ellipse rx={5.8 * r} ry={Math.max(0.7, 7.4 * (1 - shut) * (cheer > 0.5 ? 0.12 : 1))} fill="#2a1a16" />
      {shut < 0.4 && cheer < 0.5 && <g><circle cx={-1.6 + look * 1.6} cy={-2.8 - up * 1.4} r={2.3} fill="#fff" /><circle cx={2} cy={2.6} r={1.1} fill="#fff" opacity={0.8} /></g>}
    </g>
  );
  if (asleep) {
    const br = sn(t, 2.6), a = wake;
    return (
      <g data-duck={i} data-state="asleep">
        <g transform={`scale(${1 + br * 0.012} ${1 + br * 0.035})`} strokeLinejoin="round" strokeLinecap="round">
          <path d="M-46 -22Q-62 -34 -58 -44Q-48 -40 -38 -36Q-20 -54 8 -50Q40 -46 44 -20Q42 2 0 2Q-42 2 -46 -22Z" fill={fill} stroke={LINE} strokeWidth={3} />
          <path d="M-30 -24Q-12 -40 4 -24Q-4 -6 -20 -8Q-30 -12 -30 -24Z" fill="#ffe98a" stroke={LINE} strokeWidth={2.4} />
        </g>
        <g transform={`translate(0 ${-br * 1.6})`} strokeLinejoin="round" strokeLinecap="round">
          <path d={`M4 -8Q26 4 48 -10L46 -20Q26 -6 6 -20Z`} fill={scarf} stroke={NAVY} strokeWidth={2.2} strokeOpacity={0.55} />
          <path d={`M12 -10l-8 ${17 + br * 2}l11 3l5 -17Z`} fill={scarf} stroke={NAVY} strokeWidth={2.2} strokeOpacity={0.55} />
          <g transform={`translate(28 -34) rotate(${8 - a * 8})`}>
            <g transform="translate(-2 -26) rotate(-12)"><path d={hair} fill="none" stroke={LINE} strokeWidth={3} /></g>
            <ellipse rx={29} ry={27} fill={fill} stroke={LINE} strokeWidth={3} />
            {a > 0.05 ? <g><ellipse cx={-7} cy={-3} rx={5.8} ry={7.2 * a} fill="#2a1a16" /><circle cx={-9} cy={-3 - 3 * a} r={2.2 * a} fill="#fff" /></g> : <path d="M-14 -3Q-8 4 -1 -2" fill="none" stroke="#2a1a16" strokeWidth={3} />}
            <path d="M15 -2Q20 4 25 -1" fill="none" stroke="#2a1a16" strokeWidth={3} />
            <ellipse cx={-14} cy={8} rx={6} ry={4} fill="#ff8f6b" opacity={0.5} />
            <path d="M0 7Q10 0 22 6Q26 11 18 14Q8 17 1 13Q-3 10 0 7Z" fill="#ff9d2e" stroke="#b9560f" strokeWidth={2.2} />
          </g>
        </g>
      </g>
    );
  }
  const lift = Math.max(run, fly, cheer);
  return (
    <g data-duck={i} transform={`scale(${face * size} ${size})`} strokeLinejoin="round" strokeLinecap="round">
      {[-1, 1].map((d) => {
        const st = run ? Math.sin(t * 17 + i + (d > 0 ? Math.PI : 0)) : 0;
        return <g key={d} transform={`translate(${d * 13 + st * 9 - 1} ${-Math.max(0, st) * 7 - fly * 5}) rotate(${fly * 30})`}><path d="M0 -14V-4" stroke="#e07a1c" strokeWidth={5.5} /><path d="M-6 0Q-5 -8 1 -8Q12 -6 14 0Z" fill="#ff9d2e" stroke="#b9560f" strokeWidth={2} /></g>;
      })}
      <g transform={`rotate(${run ? w * 5 : sn(t, 1.9, rnd(i)) * 2.5}) scale(${fat} 1)`}>
        <path transform={`rotate(${tail} -34 -34)`} d="M-30 -46Q-46 -62 -56 -58Q-52 -40 -36 -26Z" fill={fill} stroke={LINE} strokeWidth={3} />
        <path d="M-42 -34Q-40 -64 0 -62Q42 -62 42 -34Q40 -6 0 -6Q-40 -6 -42 -34Z" fill={fill} stroke={LINE} strokeWidth={3} />
        <ellipse cx={14} cy={-26} rx={20} ry={15} fill="#fffbe0" opacity={0.6} />
        {bag && <g><path d="M-24 -56Q-2 -30 26 -24" fill="none" stroke="#8a5a2c" strokeWidth={3} /><rect x={18} y={-32} width={19} height={16} rx={4} fill={spot === '#ffffff' ? '#f6d9a4' : spot} stroke="#8a5a2c" strokeWidth={2.2} /><path d="M18 -26H37" stroke="#8a5a2c" strokeWidth={2} /></g>}
        <g transform={`translate(-14 -44) rotate(${lift ? -34 + w * 34 : sn(t, 1.4, rnd(i * 4)) * 5})`}><path d="M6 -6Q-24 -10 -28 10Q-24 24 -6 20Q10 16 6 -6Z" fill="#ffe27a" stroke={LINE} strokeWidth={2.6} /></g>
      </g>
      <g transform={`translate(0 ${-Math.abs(sn(t, 1.3, rnd(i))) * 1.5}) rotate(${sn(t, 2.3, rnd(i * 6)) * 4 + (run ? w * 3 : 0)} 10 -60)`}>
        <path d={`M-12 -56l-14 ${12 + w * 4 * (0.3 + lift)}l5 11l17 -15Z`} fill={scarf} stroke={NAVY} strokeWidth={2.2} strokeOpacity={0.55} />
        <g transform="translate(6 -113)"><path d={hair} fill="none" stroke={LINE} strokeWidth={3.4} /></g>
        <circle cx={10} cy={-84} r={32} fill={fill} stroke={LINE} strokeWidth={3} />
        <ellipse cx={-2} cy={-103} rx={11} ry={5.5} fill="#fff" opacity={0.55} transform="rotate(-24 -2 -103)" />
        {band('M-17 -64Q8 -46 36 -62L37 -52Q8 -35 -18 -53Z', `sc${i}${asleep ? 'z' : ''}`)}
        {[-8, 38].map((x) => <ellipse key={x} cx={x} cy={-75} rx={6} ry={4.4} fill="#ff8f6b" opacity={0.55} />)}
        {eye(3)}
        {eye(30, 0.88)}
        <g transform="translate(18 -76)">
          {(cheer > 0.3 || fly > 0.3) && <path d="M-9 1Q2 17 13 1Z" fill="#a83a22" stroke="#b9560f" strokeWidth={2} />}
          <path d="M-13 -1Q-5 -9 2 -8Q11 -9 17 -1Q11 6 2 5Q-7 6 -13 -1Z" fill="#ff9d2e" stroke="#b9560f" strokeWidth={2.2} />
          <path d="M-8 -3Q2 -6 10 -3" fill="none" stroke="#ffc66e" strokeWidth={2} />
        </g>
      </g>
    </g>
  );
};
export const Shade: React.FC<{x: number; y: number; r?: number; o?: number}> = ({x, y, r = 42, o = 0.24}) => <ellipse cx={x} cy={y + 2} rx={Math.max(4, r)} ry={Math.max(2, r * 0.22)} fill="#4a4a86" opacity={cl(o)} />;

/* ---- the train ---- */
const Wheel: React.FC<{x: number; y: number; r: number; a: number}> = ({x, y, r, a}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <circle r={r} fill="#3d4f6b" stroke={NAVY} strokeWidth={4} /><circle r={r * 0.66} fill="#f3ead3" /><circle r={r * 0.24} fill="url(#cGold)" stroke={NAVY} strokeWidth={2} />
    {[0, 1, 2, 3].map((k) => <path key={k} d={`M0 ${-r * 0.66}V${r * 0.66}`} stroke="#3d4f6b" strokeWidth={r * 0.11} transform={`rotate(${k * 45})`} />)}
  </g>
);
/** glow(n) = how strongly window n is lit, tone(n) = its colour; who(n) = what sits there; door 0 open .. 1 shut */
export const Coach: React.FC<{t: number; x: number; y: number; red?: boolean; glow?: (n: number) => number; tone?: (n: number) => string; who?: (n: number) => any; door?: number; puff?: number; roll?: number; mark?: (n: number) => any}> = ({x, y, red, glow = () => 0, tone = () => 'url(#cLit)', who, door = 1, puff = 0, roll = 0, mark}) => {
  const {w, h, win, hi} = COACH, id = red ? 'r' : 'b';
  return (
    <g transform={`translate(${x + w / 2} ${y + h}) scale(${1 + puff * 0.012} ${1 + puff * 0.03}) translate(${-w / 2} ${-h})`} strokeLinejoin="round">
      {[110, 210, w - 210, w - 110].map((q) => <Wheel key={q} x={q} y={h + 4} r={34} a={roll} />)}
      <rect x={6} y={h - 16} width={w - 12} height={20} rx={6} fill="#3d4f6b" stroke={NAVY} strokeWidth={4} />
      <rect x={0} y={22} width={w} height={h - 34} rx={26} fill={red ? 'url(#cRed)' : 'url(#cBlue)'} stroke={NAVY} strokeWidth={6} />
      <path d={`M10 ${h - 66}H${w - 10}`} stroke="url(#cGold)" strokeWidth={9} /><path d={`M10 ${h - 66}H${w - 10}`} stroke="#f3c65a" strokeWidth={7} />
      <path d={`M22 36H${w - 22}`} stroke="#fff" strokeWidth={6} opacity={0.35} strokeLinecap="round" />
      <path d={`M-10 24Q-8 -2 34 -6H${w - 34}Q${w + 8} -2 ${w + 10} 24Q${w + 8} 34 ${w - 6} 34H6Q-8 34 -10 24Z`} fill="url(#cRoof)" stroke={NAVY} strokeWidth={6} />
      {[...Array(10)].map((_, n) => {
        const [sx, sy] = seat(n), g = glow(n);
        return (
          <g key={n} transform={`translate(${sx} ${sy})`}>
            <rect x={-win / 2 - 5} y={-hi - 5} width={win + 10} height={hi + 10} rx={24} fill="#fffaf0" stroke={NAVY} strokeWidth={5} />
            <clipPath id={`w${id}${n}`}><rect x={-win / 2 + 3} y={-hi + 3} width={win - 6} height={hi - 6} rx={17} /></clipPath>
            <g clipPath={`url(#w${id}${n})`}>
              <rect x={-win / 2} y={-hi} width={win} height={hi} fill="url(#cPane)" />
              <rect x={-win / 2} y={-hi} width={win} height={hi} fill={tone(n)} opacity={cl(g)} />
              <rect x={-34} y={-46} width={68} height={60} rx={16} fill={red ? '#f6a596' : '#8fc4ee'} stroke={red ? '#d9705f' : '#5a9bd4'} strokeWidth={3} />
              {who?.(n)}
            </g>
            <path d={`M${-win / 2 + 14} -4H${win / 2 - 14}`} stroke="url(#cGold)" strokeWidth={1} />
            <rect x={-win / 2 - 9} y={-3} width={win + 18} height={12} rx={6} fill="#f3c65a" stroke={NAVY} strokeWidth={4} />
            {mark?.(n)}
          </g>
        );
      })}
      {/* the door at the end */}
      <rect x={w - 60} y={66} width={42} height={h - 86} rx={12} fill="#5a4636" stroke={NAVY} strokeWidth={5} />
      <rect x={w - 60} y={66 + (1 - door) * 0} width={mix(9, 42, door)} height={h - 86} rx={Math.min(12, mix(4, 12, door))} fill={red ? '#ff8d7b' : '#7cc3f5'} stroke={NAVY} strokeWidth={5} />
      {door > 0.6 && <circle cx={w - 28} cy={220} r={6} fill="#f3c65a" stroke={NAVY} strokeWidth={3} />}
    </g>
  );
};
export const TENDER = 330, ENGINE = 480 + TENDER;
/** the engine looks to the left; x = its left end, y = the top of a coach beside it. nani = the picture in the cab */
export const Engine: React.FC<{t: number; x: number; y: number; nani: Id; mood?: Mood; lx?: number; ly?: number; toot?: number; roll?: number; pull?: number}> = ({t, x, y, nani, mood = 'happy2', lx = -0.4, ly = 0, toot = 0, roll = 0, pull = 0}) => {
  const h = COACH.h;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      {[0, 1, 2, 3, 4].map((k) => {
        const u = (t * 0.55 + k / 5) % 1;
        return <circle key={k} cx={76 + u * 150 + sn(t, 2, k * 0.3) * 6} cy={66 - u * 170} r={16 + u * 40} fill="#fff" opacity={(1 - u) * 0.85 * cl(u * 6)} />;
      })}
      {toot > 0 && [0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={208 + Math.cos(k * 1.1) * 60 * (1 - toot)} cy={96 - (1 - toot) * (70 + 22 * k)} r={14 + (1 - toot) * 34} fill="#fff" opacity={toot * 0.95} />)}
      <Wheel x={92} y={h - 26} r={60} a={roll * 0.6} /><Wheel x={222} y={h - 26} r={60} a={roll * 0.6} /><Wheel x={390} y={h + 4} r={34} a={roll} />
      <path d={`M-22 ${h}L18 ${h - 58}H60V${h}Z`} fill="#e8453c" stroke={NAVY} strokeWidth={6} />
      {/* the tender: low, so that nothing big stands behind Meera */}
      <path d={`M450 ${h - 20}H${ENGINE + 10}`} stroke={NAVY} strokeWidth={14} />{[560, 700].map((q) => <Wheel key={q} x={q} y={h + 4} r={34} a={roll} />)}
      <path d="M506 252Q540 214 580 232Q620 196 664 226Q710 206 752 252Z" fill="#b9773a" stroke={NAVY} strokeWidth={6} />{[540, 590, 640, 690].map((q) => <circle key={q} cx={q + 8} cy={244} r={17} fill="#e6b174" stroke="#8a5a2c" strokeWidth={4} />)}
      <rect x={488} y={250} width={286} height={h - 262} rx={18} fill="url(#cGreen)" stroke={NAVY} strokeWidth={6} /><path d="M508 270H754" stroke="#fff" strokeWidth={7} opacity={0.45} strokeLinecap="round" />
      {/* chimney, bell, boiler */}
      <path d="M52 190L58 104H100L106 190Z" fill="#3a8fdc" stroke={NAVY} strokeWidth={6} /><rect x={42} y={78} width={74} height={32} rx={10} fill="url(#cGold)" stroke={NAVY} strokeWidth={6} />
      <path d="M176 184Q176 128 208 128Q240 128 240 184Z" fill="url(#cGold)" stroke={NAVY} strokeWidth={6} /><rect x={200} y={98} width={16} height={34} rx={6} fill="url(#cGold)" stroke={NAVY} strokeWidth={4} />
      <rect x={18} y={176} width={250} height={150} rx={34} fill="url(#cGreen)" stroke={NAVY} strokeWidth={6} />
      <path d="M46 196H240" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.5} />
      {[96, 166].map((q) => <path key={q} d={`M${q} 178V324`} stroke="#c97a10" strokeWidth={7} opacity={0.7} />)}
      <circle cx={24} cy={236} r={30} fill="#fffbe0" stroke={NAVY} strokeWidth={6} /><circle cx={18} cy={230} r={11} fill="#fff" />
      <rect x={10} y={318} width={440} height={34} rx={10} fill="#e8453c" stroke={NAVY} strokeWidth={6} />
      {/* the cab: open at the side */}
      <rect x={236} y={-28} width={224} height={350} fill="#d6eef9" />
      <clipPath id="cab"><path d="M212 -40H452V250H212Z" /></clipPath>
      <path d="M296 -20V40" stroke="#8a5a2c" strokeWidth={0} />
      <g clipPath="url(#cab)">
        {pull > 0 && <path d={`M262 -30V${4 + pull * 16}`} stroke="#8a5a2c" strokeWidth={6} />}
        <Kid t={t} id={nani} x={nani === 'cord' ? 364 : 372} y={nani === 'cord' ? 600 + pull * 9 : 522} gh={nani === 'cord' ? 600 : 545} mood={mood} lx={lx} ly={ly} seed={0.2} />
      </g>
      <path d={`M236 238H460V330H236Z`} fill="url(#cGreen)" stroke={NAVY} strokeWidth={6} /><path d="M252 256H444" stroke="#fff" strokeWidth={7} opacity={0.45} strokeLinecap="round" />
      <path d="M236 238V-24M460 238V-24" stroke={NAVY} strokeWidth={20} strokeLinecap="round" /><path d="M236 238V-24M460 238V-24" stroke="#f7b32e" strokeWidth={9} strokeLinecap="round" />
      <path d="M210 -26Q214 -58 250 -62H446Q484 -58 488 -26Q486 -16 476 -16H222Q212 -16 210 -26Z" fill="url(#cRed)" stroke={NAVY} strokeWidth={6} />
    </g>
  );
};

/* ---- words and numbers ---- */
export const Big: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; r?: number; beat?: number; children: any}> = ({t, a, b = 1e9, x, y, s = 150, c = '#e8453c', r = 0, beat = -9, children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.3, back) * (1 - pr(t, b - 0.18, b, ei)), k = t > beat && t < beat + 0.4 ? Math.sin(((t - beat) / 0.4) * Math.PI) * 0.22 : 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${Math.max(0, p * (1 + k))})`} fontFamily={fontFamily} fontWeight={800} fontSize={s} textAnchor="middle" letterSpacing={s * (children === '13' ? -0.045 : 0.035)}>
      <text y={s * 0.36} fill={NAVY} stroke={NAVY} strokeWidth={s * 0.23} strokeLinejoin="round" opacity={0.9}>{children}</text>
      <text y={s * 0.36} fill={c} stroke="#fff" strokeWidth={s * 0.14} strokeLinejoin="round" paintOrder="stroke">{children}</text>
    </g>
  );
};
/** a round number tag; x,y = its middle */
export const Tag: React.FC<{x: number; y: number; s?: number; r?: number; c?: string; o?: number; children: any}> = ({x, y, s = 1, r = 0, c = '#e8453c', o = 1, children}) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
      <circle r={37} fill={c} stroke={NAVY} strokeWidth={5} /><circle r={29} fill="#fffaf0" />
      <text textAnchor="middle" y={15} fontFamily={fontFamily} fontWeight={800} fontSize={String(children).length > 1 ? 36 : 42} fill={NAVY}>{children}</text>
    </g>
  );
/** the sign on a coach roof */
export const Roof: React.FC<{x: number; y: number; s?: number; sq?: number; c?: string; children: any}> = ({x, y, s = 1, sq = 0, c = '#e8453c', children}) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * (1 + sq * 0.25)} ${s * (1 - sq * 0.35)})`}>
      <path d="M-54 0V-16M54 0V-16" stroke={NAVY} strokeWidth={12} strokeLinecap="round" />
      <rect x={-92} y={-136} width={184} height={122} rx={28} fill="#fffaf0" stroke={NAVY} strokeWidth={6} /><rect x={-80} y={-124} width={160} height={98} rx={19} fill="none" stroke={c} strokeWidth={7} />
      <text textAnchor="middle" y={-39} fontFamily={fontFamily} fontWeight={800} fontSize={98} fill={c}>{children}</text>
    </g>
  );

/* ---- places and props ---- */
const pin = (v: View) => {
  const z = Math.max(1.02, v.z);
  return {z, cx: 960 + cl(v.cx - 960, -(1050 - 960 / z), 1050 - 960 / z), cy: 540 + cl(v.cy - 540, -(588 - 540 / z), 588 - 540 / z)};
};
/** a painted place with the action pinned to it. behind = things that stand behind the line y = edge, which is painted over them again */
export const Set: React.FC<{id: string; v: View; blur?: number; behind?: any; edge?: number; children?: any}> = ({id, v, blur = 0, behind, edge = 0, children}) => {
  const f = pin(v), pic = (<g>{blur < 1 && <Pic id={id} x={-96} y={-54} w={2112} />}{blur > 0 && <Pic id={id + '_blur'} x={-96} y={-54} w={2112} op={blur} />}</g>);
  return (
    <g transform={`translate(960 540) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>
      {pic}
      {behind}
      {edge > 0 && <g><clipPath id={'edge' + id}><rect x={-96} y={edge} width={2112} height={1140 - edge} /></clipPath><g clipPath={`url(#edge${id})`}>{pic}</g></g>}
      {children}
    </g>
  );
};
export const spot = (v: View, x: number, y: number): P => {
  const f = pin(v);
  return [960 + (x - f.cx) * f.z, 540 + (y - f.cy) * f.z];
};
export const Planter: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <Shade x={0} y={0} r={190} />
    {[...Array(26)].map((_, i) => {
      const X = -150 + (i % 13) * 25, Y = -96 - rnd(i) * 62 + (i > 12 ? 26 : 0);
      return (
        <g key={i} transform={`translate(${X + sn(t, 3, rnd(i)) * 3} ${Y})`}>
          <path d={`M0 0Q${-8 + rnd(i) * 16} 40 ${-X * 0.08} 90`} stroke="#4c9a52" strokeWidth={7} fill="none" /><ellipse cx={13} cy={32} rx={20} ry={9} fill="#6cbf63" transform="rotate(-30 13 32)" /><ellipse cx={-13} cy={42} rx={20} ry={9} fill="#57a957" transform="rotate(30 -13 42)" />
          {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={Math.cos(k * 1.257) * 11} cy={Math.sin(k * 1.257) * 11} r={9} fill={['#ff8b78', '#ffd24a', '#ffffff'][i % 3]} stroke={['#d95f4d', '#dd9f1e', '#c9d3dc'][i % 3]} strokeWidth={1.6} />)}
          <circle r={7} fill={i % 3 === 1 ? '#e8772e' : '#ffc93a'} />
        </g>
      );
    })}
    <path d="M-184 -78H184L170 0H-170Z" fill="url(#cBed)" stroke="#8b7550" strokeWidth={5} strokeLinejoin="round" /><rect x={-194} y={-94} width={388} height={28} rx={10} fill="url(#cBed)" stroke="#8b7550" strokeWidth={5} />
  </g>
);
export const Teapot: React.FC<{t: number; x: number; y: number; s?: number; lid: number}> = ({t, x, y, s = 1, lid}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={4} rx={130} ry={16} fill="#5a6a96" opacity={0.25} />
    <path d="M96 -120Q186 -150 176 -76Q166 -34 92 -44" fill="none" stroke="#4d7fb5" strokeWidth={26} /><path d="M96 -120Q186 -150 176 -76Q166 -34 92 -44" fill="none" stroke="#e9f3fb" strokeWidth={16} />
    <path d="M-88 -58Q-140 -60 -156 -128L-186 -140Q-180 -152 -150 -150Q-122 -146 -84 -104Z" fill="url(#cChina)" stroke="#4d7fb5" strokeWidth={5} />
    <path d="M-104 -84Q-104 -156 0 -156Q104 -156 104 -84Q104 -6 0 -4Q-104 -6 -104 -84Z" fill="url(#cChina)" stroke="#4d7fb5" strokeWidth={5} />
    {[-60, 0, 60].map((q) => <g key={q} transform={`translate(${q} ${-70 + Math.abs(q) * 0.05})`}>{[0, 1, 2, 3, 4].map((k) => <ellipse key={k} cy={-13} rx={6.5} ry={11} fill="#5b9ad8" transform={`rotate(${k * 72})`} />)}<circle r={6} fill="#ffd24a" /></g>)}
    <ellipse cy={-152} rx={58} ry={11} fill="#8b6a4a" stroke="#4d7fb5" strokeWidth={5} opacity={lid > 0.02 ? 1 : 0} />
    {lid > 0.15 && [0, 1, 2, 3, 4, 5].map((k) => { const u = (t * 0.6 + k / 6) % 1; return <circle key={k} cx={sn(t, 1.8, k * 0.2 + u) * (12 + 30 * u)} cy={-158 - u * 170} r={14 + u * 28} fill="#fff" stroke="#cfe0ec" strokeWidth={3} opacity={(1 - u) * cl(lid * 1.4) * 0.95} />; })}
    <g transform={`translate(${lid * 60} ${-lid * 118}) rotate(${lid * 24 + sn(t, 0.5) * 3 * lid} 0 -150)`}>
      <path d="M-66 -148Q-52 -186 0 -186Q52 -186 66 -148Q0 -134 -66 -148Z" fill="url(#cChina)" stroke="#4d7fb5" strokeWidth={5} /><circle cy={-196} r={13} fill="#ffd24a" stroke="#4d7fb5" strokeWidth={5} />
    </g>
  </g>
);
const SEATS = ['#ff8b78', '#6cbcf5', '#ffd24a', '#8fd08a', '#c9a4ee'];
export const Cushion: React.FC<{x: number; y: number; n: number; sq?: number}> = ({x, y, n, sq = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${1 + sq * 0.12} ${1 - sq * 0.3})`}>
    <ellipse cy={8} rx={68} ry={14} fill="#39713c" opacity={0.28} />
    <path d="M-62 -8Q-70 -30 -46 -30Q0 -36 46 -30Q70 -30 62 -8Q68 12 46 11Q0 16 -46 11Q-68 12 -62 -8Z" fill={SEATS[n % 5]} stroke={NAVY} strokeOpacity={0.65} strokeWidth={4} />
    <path d="M-44 -20Q0 -27 44 -20" stroke="#fff" strokeWidth={5} opacity={0.55} fill="none" strokeLinecap="round" />
  </g>
);
