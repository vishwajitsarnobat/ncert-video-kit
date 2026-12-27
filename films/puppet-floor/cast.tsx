// The cast and props of this film. Mira, her grandmother and the palace are painted; the puppets, the king, the rope of lights,
// the stage and the food are drawn here, so that they can act.
import React from 'react';
import {PaintedFace, blinks, type Head} from './faces';
import {INK, CREAM, Txt, fit, widthOf} from './text';
import {Pic, back, cl, ei, eio, eo, hOf, mix, mixc, pr, rnd, sc, sn, type Mood, type View} from '@kit';
import {U, along, lengthOf, loop, type Pt} from './stage';

export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
const n1 = (v: number) => Math.round(v * 10) / 10;
const uid = () => React.useId().replace(/\W/g, '');

/* ==== measured on the painted pictures; measure again if the sheet is ever bought again ==== */
const SKIN = '#cf8a5e';
export const HEADS: Record<string, Head> = {
  proud: {x: 632, y: 226, r: 108, nose: 53, lips: 90, skin: SKIN, build: 'child'},
  cheeks: {x: 330, y: 228, r: 104, nose: 52, lips: 88, skin: SKIN, build: 'child'},
  joy: {x: 537, y: 226, r: 108, nose: 53, lips: 90, skin: SKIN, build: 'child'},
  wonder: {x: 352, y: 212, r: 104, nose: 52, lips: 88, turn: 30, skin: SKIN, build: 'child'},
  pull: {x: 322, y: 218, r: 104, nose: 52, lips: 88, turn: 30, skin: SKIN, build: 'child'},
};
const SIZE = {proud: 1, cheeks: 1, joy: 1, wonder: 1, pull: 1, dadi: 1.18, dadilaugh: 1.18};
export type Id = keyof typeof SIZE;
const RULER = 1531;
/** the grandmother's face is painted, without eyes in one pose: she looks down at the lights */
const DadiEyes: React.FC<{t: number; ly?: number}> = ({t, ly = 0}) => {
  const s = blinks(t, 0.3);
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {([[391, 219, 0.62], [487, 211, 1]] as const).map(([x, y, w], i) => {
        const a = 25 * w, o = 9 * (1 - s) + 0.5, name = `dadi${i}`;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(-5)`}>
            <clipPath id={name}><path d={`M${-a} 3Q0 ${-o * 1.7} ${a} 0Q0 ${o * 1.5} ${-a} 3Z`} /></clipPath>
            <path d={`M${-a} 3Q0 ${-o * 1.7} ${a} 0Q0 ${o * 1.5} ${-a} 3Z`} fill="#f8ebdd" />
            <g clipPath={`url(#${name})`}><circle cx={-a * 0.3} cy={3 + ly} r={9.5} fill="#5a2f1a" /><circle cx={-a * 0.3} cy={3 + ly} r={5} fill="#1a0f10" /><circle cx={-a * 0.3 - 3} cy={ly} r={2.2} fill="#fff" /></g>
            <path d={`M${-a - 1} 3Q0 ${-o * 1.7} ${a + 2} 0`} fill="none" stroke="#2a1a1c" strokeWidth={4.6} />
            <path d={`M${-a * 0.7} ${o + 5}Q0 ${o + 10} ${a * 0.8} ${o + 3}`} fill="none" stroke="#9a5a40" strokeWidth={2.4} opacity={0.6} />
          </g>
        );
      })}
    </g>
  );
};
/** the sheet gave this one pose short sleeves and pink ties: long turquoise sleeves with gold cuffs, and gold ties, as in all the others */
const Sleeves: React.FC = () => (
  <g strokeLinejoin="round">
    {(['M543 456L600 482L742 497L748 556L620 552L512 540Z', 'M352 526L412 552L604 550L616 606L500 632L412 642L296 600Z']).map((d, i) => {
      const [a, b, c, e] = i ? [604, 550, 616, 606] : [742, 497, 748, 556];
      return <g key={i}><path d={d} fill="#2aa7b8" stroke="#12454f" strokeWidth={6} /><path d={i ? 'M320 600L412 628L500 618L612 594L616 606L500 632L412 642L296 600Z' : 'M516 534L620 540L746 546L748 556L620 552L512 540Z'} fill="#227d9a" /><path d={i ? 'M362 540L412 562L590 561' : 'M556 472L604 491L728 505'} stroke="#5cc9d3" strokeWidth={7} fill="none" strokeLinecap="round" />
        <path d={`M${a - 34} ${b - (i ? 0 : 3)}L${a} ${b}L${c} ${e}L${c - 38} ${e + (i ? 9 : -1)}Z`} fill="#eebf5a" stroke="#12454f" strokeWidth={5} /><path d={`M${a - 17} ${b}L${c - 19} ${e + (i ? 4 : 0)}`} stroke="#fff3c8" strokeWidth={6} strokeDasharray="1 13" strokeLinecap="round" /></g>;
    })}
    {([[110, 522, 12], [459, 467, -10]] as const).map(([x, y, a]) => <g key={x} transform={`translate(${x} ${y}) rotate(${a})`}><ellipse rx={27} ry={22} fill="#171829" /><rect x={-24} y={-9} width={48} height={18} rx={9} fill="#eebf5a" stroke="#5a2a18" strokeWidth={4} /></g>)}
  </g>
);
/** x,y = between the feet; gh = how tall Mira would stand there. Nobody travels: they lean (degrees) and dip (0..1). */
export const Kid: React.FC<{t: number; id: Id; x: number; y: number; gh: number; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; lean?: number; dip?: number; flip?: boolean; seed?: number; shadow?: boolean}> = ({t, id, x, y, gh, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0, lean = 0, dip = 0, flip, seed = 0.5, shadow = true}) => {
  const W = 1 / sc(id, 1), H = hOf(id, W), k = (gh / RULER) * SIZE[id];
  return (
    <g transform={`translate(${x} ${y})`}>
      {shadow && <ellipse cy={-4} rx={gh * (id === 'pull' ? 0.27 : 0.17)} ry={gh * 0.022} fill="#7a5a3a" opacity={0.28} />}
      <g transform={`scale(${flip ? -1 : 1} 1) skewX(${-lean}) scale(${k * (1 + dip * 0.3)} ${k * (1 - dip) * (1 + sn(t, 2.8, seed) * 0.003)}) translate(${-W / 2} ${-H})`}>
        <Pic id={id} x={0} y={0} w={W} />
        {id === 'pull' && <Sleeves />}
        {HEADS[id] && <PaintedFace t={t} head={HEADS[id]} mood={mood} was={was} p={pr(t, since, since + 0.22, eio)} lx={flip ? -lx : lx} ly={ly} seed={seed} />}
        {id === 'dadi' && <DadiEyes t={t} ly={2} />}
      </g>
    </g>
  );
};
/** where a pixel of a person's picture lands */
export const at = (id: Id, x: number, y: number, gh: number, px: number, py: number, lean = 0): Pt => {
  const W = 1 / sc(id, 1), k = (gh / RULER) * SIZE[id], up = (hOf(id, W) - py) * k;
  return [x + (px - W / 2) * k + up * Math.tan((lean * Math.PI) / 180), y - up];
};

/* ---- colours, once in every scene ---- */
const G: React.FC<{id: string; c: string[]; flat?: boolean}> = ({id, c, flat}) => flat ? (
  <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</linearGradient>
) : (
  <radialGradient id={id} cx=".36" cy=".28" r=".85">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</radialGradient>
);
const COATS = [['#ff8fa3', '#e2435f'], ['#ffd257', '#f0941f'], ['#6fd3ee', '#2183bd'], ['#b79af2', '#7550c4'], ['#8fdc9a', '#2f9a63'], ['#ff9f6b', '#de5a2c']];
export const Paint: React.FC = () => (
  <defs>
    {COATS.map(([a, b], i) => <G key={i} id={`coat${i}`} c={[b, a, a, b]} flat />)}
    <G id="royal" c={['#9c1642', '#e0305c', '#ff6f8b', '#c41f4c']} flat />
    <G id="wood" c={['#f6c48d', '#e0995a', '#b96f38']} />
    <G id="wood2" c={['#e0a068', '#bf7a44', '#965528']} />
    <G id="gold" c={['#fff3b4', '#fcc93f', '#d6891b']} />
    <G id="goldf" c={['#d6891b', '#ffe28a', '#fcc93f', '#c8791a']} flat />
    <G id="fried" c={['#ffdf94', '#f0a53c', '#c8721f']} />
    <radialGradient id="bulb"><stop offset="0" stopColor="#fffbe0" /><stop offset=".3" stopColor="#ffe27a" stopOpacity=".85" /><stop offset="1" stopColor="#ffc83a" stopOpacity="0" /></radialGradient>
    <pattern id="weave" width={132} height={132} patternUnits="userSpaceOnUse" patternTransform="translate(27 9)">
      {([[33, 33], [99, 99]] as Pt[]).map(([a, b]) => <g key={a} transform={`translate(${a} ${b})`}>{[0, 60, 120].map((q) => <ellipse key={q} rx={21} ry={6} transform={`rotate(${q})`} fill="#4fb6c6" />)}<circle r={5.5} fill="#ffe08a" /></g>)}
      {([[99, 33], [33, 99]] as Pt[]).map(([a, b]) => <path key={a} transform={`translate(${a} ${b})`} d="M0 -13L9 0L0 13L-9 0Z" fill="#a4e6ea" />)}
    </pattern>
    <linearGradient id="fade" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="-92" y2="-185"><stop offset="0" stopColor="#fff3c8" stopOpacity="0.95" /><stop offset="1" stopColor="#fff3c8" stopOpacity="0" /></linearGradient>
    <linearGradient id="tile" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#f7e2ba" /></linearGradient>
    <linearGradient id="tile2" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#ffeebf" /><stop offset="1" stopColor="#fbd488" /></linearGradient>
  </defs>
);

/* ---- places ---- */
const pin = (v: View) => {
  const z = Math.max(1.02, v.z);
  return {z, cx: 960 + cl(v.cx - 960, -(1050 - 960 / z), 1050 - 960 / z), cy: 540 + cl(v.cy - 540, -(588 - 540 / z), 588 - 540 / z)};
};
/** a painted place with the action pinned to it. blur = the soft copy, for close-ups */
export const Set: React.FC<{id: string; v: View; blur?: number; children?: any}> = ({id, v, blur = 0, children}) => {
  const f = pin(v);
  return (
    <g transform={`translate(960 540) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>
      {blur < 1 && <Pic id={id} x={-96} y={-54} w={2112} />}
      {blur > 0 && <Pic id={id + '_blur'} x={-96} y={-54} w={2112} op={blur} />}
      {children}
    </g>
  );
};
/** the big silk carpet the stage is laid on, seen from above */
export const Carpet: React.FC<{x?: number; y?: number; w?: number; h?: number}> = ({x = 960, y = 540, w = 1330, h = 968}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2 + 8} y={-h / 2 + 14} width={w} height={h} rx={26} fill="#6b4a2a" opacity={0.25} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill="#f7a13d" stroke={INK} strokeWidth={5} />
    <rect x={-w / 2 + 13} y={-h / 2 + 13} width={w - 26} height={h - 26} rx={18} fill="#ef5f6b" />
    <rect x={-w / 2 + 26} y={-h / 2 + 26} width={w - 52} height={h - 52} rx={12} fill="#7ad3dc" stroke="#ffe08a" strokeWidth={5} />
    <rect x={-w / 2 + 26} y={-h / 2 + 26} width={w - 52} height={h - 52} rx={12} fill="url(#weave)" />
    <rect x={-w / 2 + 19.5} y={-h / 2 + 19.5} width={w - 39} height={h - 39} rx={15} fill="none" stroke="#ffe9ad" strokeWidth={6} strokeDasharray="0.1 19" strokeLinecap="round" />
    <rect x={-w / 2 + 46} y={-h / 2 + 46} width={w - 92} height={h - 92} rx={8} fill="none" stroke="#ef5f6b" strokeWidth={7} />
    {[-1, 1].flatMap((a) => [-1, 1].map((b) => (
      <g key={a + ',' + b} transform={`translate(${a * (w / 2 - 78)} ${b * (h / 2 - 78)})`} fill="#ffe08a" opacity={0.8}>
        {[0, 45, 90, 135].map((r) => <ellipse key={r} rx={30} ry={9} transform={`rotate(${r})`} />)}<circle r={9} fill="#ef5f6b" />
      </g>
    )))}
  </g>
);
/** the floor of the stage: real squares of one metre, cut off by the rope. Everything here is centred on cx,cy. */
export const Floor: React.FC<{w: number; h: number; u?: number; cx?: number; cy?: number; glow?: number; children?: any}> = ({w, h, u = U, cx = 960, cy = 540, glow = 0, children}) => {
  const id = uid(), x = cx - (w * u) / 2, y = cy - (h * u) / 2;
  return (
    <g>
      <rect x={x + 6} y={y + 12} width={w * u} height={h * u} fill="#17505c" opacity={0.25} />
      <clipPath id={id}><rect x={x} y={y} width={w * u} height={h * u} /></clipPath>
      <g clipPath={`url(#${id})`}>
        {[...Array(Math.ceil(h - 0.001))].flatMap((_, r) => [...Array(Math.ceil(w - 0.001))].map((_, c) => (
          <rect key={c + ',' + r} data-tile={u} x={x + c * u} y={y + r * u} width={u} height={u} fill={(c + r) % 2 ? 'url(#tile2)' : 'url(#tile)'} stroke="#c8893a" strokeWidth={Math.max(1.5, u * 0.022)} />
        )))}
        {glow > 0 && <rect x={x} y={y} width={w * u} height={h * u} fill="#ffb52e" opacity={0.55 * glow} />}
        {children}
      </g>
    </g>
  );
};
/** the rope of lights along any path. run = a bright spark at this part of the way (0..1), lit = how much of it is lit */
export const Rope: React.FC<{t: number; p: Pt[]; cx?: number; cy?: number; metres: number; run?: number; lit?: number; s?: number; c?: string}> = ({t, p, cx = 960, cy = 540, metres, run = -1, lit = 1, s = 1, c = '#2b7fb0'}) => {
  const d = 'M' + p.map(([x, y]) => `${n1(x)} ${n1(y)}`).join('L'), n = metres * 2, N = [...Array(n)].map((_, i) => along(p, (i + 0.5) / n));
  return (
    <g transform={`translate(${cx} ${cy})`} strokeLinejoin="round" strokeLinecap="round" fill="none">
      <path d={d} transform={`translate(${3 * s} ${8 * s})`} stroke="#3a2a1a" strokeWidth={13 * s} opacity={0.2} />
      <path d={d} data-rope={Math.round(lengthOf(p) * 100) / 100} stroke={INK} strokeWidth={14 * s} />
      <path d={d} stroke={c} strokeWidth={8.5 * s} />
      <path d={d} stroke="#fff" strokeWidth={8.5 * s} strokeDasharray={`${3 * s} ${11 * s}`} opacity={0.4} strokeLinecap="butt" />
      {N.map(([x, y], i) => {
        const q = (i + 0.5) / n, on = q <= lit ? 1 : 0, tw = 0.75 + 0.25 * Math.sin(t * 5 + i * 1.9), near = run < 0 ? 0 : Math.exp(-(((q - run) * n) ** 2) / 5);
        return (
          <g key={i}>
            {on > 0 && <circle cx={n1(x)} cy={n1(y)} r={(25 * tw + near * 40) * s} fill="url(#bulb)" />}
            <circle cx={n1(x)} cy={n1(y)} r={(8 + near * 7) * s} fill={on ? '#fff6c2' : '#d9c9a4'} stroke="#a8641a" strokeWidth={2.6 * s} />
          </g>
        );
      })}
    </g>
  );
};
export const Loop: React.FC<{t: number; w: number; h: number; u?: number; cx?: number; cy?: number; run?: number; lit?: number; s?: number; c?: string}> = ({w, h, u = U, ...q}) => <Rope {...q} p={loop(w, h, u)} metres={Math.round(2 * (w + h))} />;

/* ---- writing on things ---- */
/** a brass tag that hangs from the rope: x,y = where it is tied */
export const Brass: React.FC<{t: number; x: number; y: number; children: string; s?: number; dx?: number; dy?: number; hit?: number; k?: number}> = ({t, x, y, children, s = 50, dx = -112, dy = 0, hit = -9, k = 1}) => {
  if (k <= 0.3) return null;
  const w = (widthOf(children, s) + s * 0.95) , h = s * 1.42, e = Math.max(0, t - hit), j = hit > 0 && t > hit ? Math.sin(e * 16) * 0.13 * Math.exp(-e * 5) : 0, X = x + dx * cl(k), Y = y + dy * cl(k), side = Math.sign(dx);
  return (
    <g strokeLinejoin="round">
      <path d={`M${x} ${y}L${X - side * (w / 2 - 8) * cl(k)} ${Y - (dy ? h * 0.2 : 0)}`} stroke={INK} strokeWidth={8} /><path d={`M${x} ${y}L${X - side * (w / 2 - 8) * cl(k)} ${Y - (dy ? h * 0.2 : 0)}`} stroke="#f0d08a" strokeWidth={3.5} />
      <g transform={`translate(${X} ${Y}) rotate(${sn(t, 3.4) * 1.5}) scale(${k * (1 + j)})`}>
        <rect x={-w / 2 + 3} y={-h / 2 + 8} width={w} height={h} rx={h * 0.28} fill="#2b1a10" opacity={0.22} />
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.28} fill="url(#goldf)" stroke={INK} strokeWidth={5} />
        <rect x={-w / 2 + 8} y={-h / 2 + 8} width={w - 16} height={h - 16} rx={h * 0.2} fill="none" stroke="#fff6cc" strokeWidth={2.5} opacity={0.8} />
        <Txt x={0} y={s * 0.36} s={s} c="#5a2d0c">{children}</Txt>
      </g>
    </g>
  );
};
/** a small silk flag standing at the middle of a side; x,y = the middle of the flag */
export const Silk: React.FC<{t: number; x: number; y: number; children: string; s?: number; c?: string; k?: number; hot?: number; stem?: 'down' | 'left'}> = ({t, x, y, children, s = 50, c = '#e4583f', k = 1, hot = 0, stem = 'down'}) => {
  if (k <= 0.01) return null;
  const w = widthOf(children, s) + s * 0.8, h = s * 1.32, f = (q: number) => Math.sin(t * 4 + q) * 3.5;
  const body = `M${-w / 2} ${-h / 2}C${-w / 6} ${-h / 2 + f(0)} ${w / 6} ${-h / 2 - f(1)} ${w / 2} ${-h / 2 + f(2)}V${h / 2 + f(2)}C${w / 6} ${h / 2 - f(1)} ${-w / 6} ${h / 2 + f(0)} ${-w / 2} ${h / 2}Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${k * (1 + hot * 0.16)})`} strokeLinejoin="round" strokeLinecap="round">
      <path d={stem === 'down' ? `M${-w / 2} ${-h / 2 - 8}V${h / 2 + 18}` : `M${-w / 2} ${-h / 2 - 8}V${h / 2 + 10}`} stroke={INK} strokeWidth={11} /><path d={stem === 'down' ? `M${-w / 2} ${-h / 2 - 8}V${h / 2 + 18}` : `M${-w / 2} ${-h / 2 - 8}V${h / 2 + 10}`} stroke="#ffd45c" strokeWidth={5} />
      <path d={body} transform="translate(4 8)" fill="#2b1a10" opacity={0.18} />
      <path d={body} fill={hot > 0 ? mixc(c, c === '#2f7fc4' ? '#49b4f2' : '#ff8a4a', cl(hot) * 0.7) : c} stroke={INK} strokeWidth={4.5} />
      <Txt x={0} y={s * 0.35} s={s} c={CREAM}>{children}</Txt>
    </g>
  );
};
/** the drum that counts the puppets: x,y = the middle of its skin */
export const Drum: React.FC<{t: number; x: number; y: number; n?: number | null; hit?: number; r?: number; k?: number; roll?: number; c?: string}> = ({t, x, y, n = null, hit = 9, r = 92, k = 1, roll = 0, c = '#d63f5c'}) => {
  if (k <= 0.01) return null;
  const j = 1 + 0.09 * Math.exp(-hit * 9) + roll * Math.sin(t * 60) * 0.012, q = n === null ? '' : String(n);
  return (
    <g data-drum={n ?? undefined} transform={`translate(${x} ${y}) scale(${k * j})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={6} cy={r * 0.72} rx={r * 1.05} ry={r * 0.6} fill="#6b4a2a" opacity={0.25} />
      <path d={`M${-r} 0V${r * 0.52}A${r} ${r * 0.8} 0 0 0 ${r} ${r * 0.52}V0Z`} fill={c} stroke={INK} strokeWidth={5} />
      {[-0.8, -0.45, 0, 0.45, 0.8].map((a, i) => <path key={i} d={`M${a * r} ${Math.sqrt(1 - a * a) * r * 0.9}l${i % 2 ? -9 : 9} ${r * 0.36}`} stroke="#ffe08a" strokeWidth={5} />)}
      <circle r={r} fill="url(#goldf)" stroke={INK} strokeWidth={5} /><circle r={r * 0.86} fill="#fff8e6" stroke="#c8893a" strokeWidth={4} />
      <circle r={r * 0.68} fill="none" stroke="#f2ddb0" strokeWidth={4} />
      {q && <Txt x={0} y={r * 0.34} s={r * 0.94} c="#a8203f">{q}</Txt>}
      {roll > 0 && [-1, 1].map((d) => <g key={d} transform={`translate(${d * r * 1.15} ${-r * 0.95}) rotate(${d * (28 + 16 * Math.sin(t * 34 + d))})`}><path d={`M0 0V${r * 0.95}`} stroke={INK} strokeWidth={13} /><path d={`M0 0V${r * 0.95}`} stroke="#f0b45c" strokeWidth={7} /><circle cy={r * 0.95} r={12} fill={CREAM} stroke={INK} strokeWidth={4} /></g>)}
    </g>
  );
};

/* ---- the puppets ---- */
/** the back of a turning head: hair or a scarf slides over it from behind. r = radius of the head, front = cos of the turn */
const Nape: React.FC<{y: number; r: number; front: number; sd: number; c: string}> = ({y, r, front, sd, c}) => {
  const id = uid(), x = -(Math.sign(sd) || 1) * r * (1 + front) * 1.03;
  return front > 0.96 ? null : <g><clipPath id={id}><circle cy={y} r={r - 1.2} /></clipPath><g clipPath={`url(#${id})`}><circle cx={n1(x)} cy={y} r={r} fill={c} />{[-0.45, 0, 0.45].map((q) => <path key={q} d={`M${n1(x + q * r)} ${y - r}Q${n1(x + q * r * 1.5)} ${y} ${n1(x + q * r)} ${y + r}`} stroke={INK} strokeWidth={1.3} opacity={0.35} fill="none" />)}</g></g>;
};
type Eyes = {lx?: number; ly?: number};
/** a wooden string puppet, 100 tall, standing on 0,0. turn = degrees it has spun, squash -0.5..0.5, arms = how high (0 down .. 1 up) */
export const Puppet: React.FC<Eyes & {t: number; x: number; y: number; id: number; s?: number; turn?: number; whirl?: number; squash?: number; sx?: number; arms?: number; joy?: number; dizzy?: boolean; oh?: boolean; string?: number; shadow?: number; a?: number; cone?: boolean; stand?: boolean; tag?: string}> = ({t, x, y, id, s = 1, turn = 0, whirl = 0, squash = 0, sx = 1, arms = 0.12, joy = 0, dizzy, oh, string = 90, lx = 0, ly = 0, shadow = 1, a = 0, cone, stand, tag}) => {
  const g = (turn * Math.PI) / 180, front = Math.cos(g), sd = Math.sin(g) * 15, col = id % 6, lady = id % 3 === 1, dark = id % 4 === 2, hem = 27 + whirl * 9, sway = sn(t, 2.3, rnd(id)) * 1.6, shut = blinks(t, rnd(id * 7));
  const arm = arms + sn(t, 1.7, rnd(id * 3)) * 0.03, hand = (d: number): Pt => [d * (22 + 13 * Math.sin(Math.min(1, arm) * Math.PI) + whirl * 6), -38 - arm * 46];
  return (
    <g transform={`translate(${n1(x)} ${n1(y)})`} data-p={stand ? tag || 'stand' : undefined}>
      {shadow > 0 && <ellipse rx={27 * s * sx} ry={7 * s} fill="#7a4a1a" opacity={0.3 * shadow} />}
      <g transform={`rotate(${n1(a + sway)}) scale(${s * sx * (1 + squash * 0.5)} ${s * (1 - squash)})`} strokeLinejoin="round" strokeLinecap="round">
        {string > 0 && <g stroke={string < 200 ? 'url(#fade)' : '#fff3c8'} strokeWidth={1.5} opacity={0.85}><path d={`M0 -92L0.5 ${-92 - Math.max(string, 95)}`} />{[-1, 1].map((d) => <path key={d} d={`M${n1(hand(d)[0])} ${n1(hand(d)[1])}L${d * 7} ${-92 - Math.max(string, 95)}`} />)}</g>}
        {/* the coat */}
        <path d={`M-9 -48Q-15 -24 ${-hem} -5Q${-hem * 0.5} 3 0 -1Q${hem * 0.5} 3 ${hem} -5Q15 -24 9 -48Z`} fill={`url(#coat${col})`} stroke={INK} strokeWidth={2.6} />
        <path d={`M${-hem + 2} -9Q${-hem * 0.5} -2 0 -5Q${hem * 0.5} -2 ${hem - 2} -9`} stroke="#ffe08a" strokeWidth={3.6} fill="none" />
        {[-0.5, 0, 0.5].map((q) => <path key={q} d={`M${n1(q * 10 + sd * 0.2)} -40L${n1(q * hem * 1.1 + sd * 0.5)} -12`} stroke={INK} strokeWidth={1.3} opacity={0.35} fill="none" />)}
        <path d="M-10 -47Q0 -42 10 -47" stroke="#fff3c8" strokeWidth={4.5} fill="none" />
        {[-1, 1].map((d) => {
          const [hx, hy] = hand(d);
          return <g key={d}><path d={`M${d * 7} -55Q${n1(d * 22)} ${n1(mix(-46, hy, 0.5))} ${n1(hx)} ${n1(hy)}`} stroke={INK} strokeWidth={9.6} fill="none" /><path d={`M${d * 7} -55Q${n1(d * 22)} ${n1(mix(-46, hy, 0.5))} ${n1(hx)} ${n1(hy)}`} stroke={COATS[col][0]} strokeWidth={5.4} fill="none" /><circle cx={n1(hx)} cy={n1(hy)} r={4.4} fill={dark ? '#bf7a44' : '#e0995a'} stroke={INK} strokeWidth={2} />
            {cone && d > 0 && <Cone x={hx} y={hy} s={0.34} c={id % 3} />}</g>;
        })}
        {lady && <path d="M-19 -76Q-25 -52 -16 -44H16Q25 -52 19 -76Z" fill={COATS[(col + 3) % 6][1]} stroke={INK} strokeWidth={2.4} />}
        <circle cy={-70} r={17.5} fill={dark ? 'url(#wood2)' : 'url(#wood)'} stroke={INK} strokeWidth={2.6} />
        <Nape y={-70} r={17.5} front={front} sd={sd} c={lady ? COATS[(col + 3) % 6][1] : '#3a2630'} />
        {front > 0.05 ? (
          <g transform={`translate(${n1(sd)} -70) scale(${n1(front * 10) / 10 || 0.1} 1)`}>
            {[-6.6, 6.6].map((d) => dizzy ? <path key={d} d={`M${d - 3.4} -4.4l6.8 6.8m0 -6.8l-6.8 6.8`} stroke={INK} strokeWidth={2.2} /> : (
              <g key={d}><ellipse cx={d} cy={-1} rx={4.7} ry={Math.max(0.4, (oh ? 5.8 : 4.6) * (1 - shut) * (1 - joy * 0.45))} fill="#fff" stroke={INK} strokeWidth={1.7} />{shut < 0.6 && <circle cx={d + lx * 2.3} cy={-1 + ly * 2.2} r={2.4} fill={INK} />}<path d={`M${d - 4.5} ${-9 - (oh ? 2 : 0)}Q${d} ${-12 - (oh ? 2 : 0)} ${d + 4.5} ${-9 - (oh ? 2 : 0)}`} stroke={INK} strokeWidth={1.9} fill="none" /></g>
            ))}
            {!lady && id % 2 === 0 && <path d="M0 5Q-6 2.5 -11 5.5M0 5Q6 2.5 11 5.5" stroke={INK} strokeWidth={3} fill="none" />}
            {oh ? <ellipse cy={10} rx={3} ry={3.8} fill="#7b2230" /> : <path d={`M-4.5 8.6Q0 ${10.5 + joy * 6} 4.5 8.6${joy > 0.3 ? 'Z' : ''}`} fill={joy > 0.3 ? '#7b2230' : 'none'} stroke={INK} strokeWidth={1.8} />}
            {lady && <circle cy={-10} r={1.9} fill="#c41f4c" />}
          </g>
        ) : null}
        {lady ? <path d="M-19 -68Q-21 -91 0 -91Q21 -91 19 -68Q12 -83 0 -83Q-12 -83 -19 -68Z" fill={COATS[(col + 3) % 6][1]} stroke={INK} strokeWidth={2.4} /> : (
          <g><path d="M-19 -77Q-22 -96 0 -96Q22 -96 19 -77Q0 -86 -19 -77Z" fill={COATS[(col + 2) % 6][0]} stroke={INK} strokeWidth={2.5} /><path d="M-15 -82Q0 -92 16 -84M-12 -89Q2 -95 14 -88" stroke={COATS[(col + 2) % 6][1]} strokeWidth={2.4} fill="none" /><circle cx={n1(sd * 0.8)} cy={-86} r={2.9} fill="url(#gold)" stroke={INK} strokeWidth={1.2} /></g>
        )}
      </g>
    </g>
  );
};

/* ---- the king ---- */
type Face = {lid: number; brow: number; curl: number; gape: number; smile: number; wide: number};
const KF: Record<string, Face> = {
  proud: {lid: 0.52, brow: 3, curl: 0.55, gape: 0, smile: 0.25, wide: 1},
  shock: {lid: 0, brow: -5, curl: 1.3, gape: 0.75, smile: 0, wide: 1.22},
  sulk: {lid: 0.42, brow: 7, curl: -0.75, gape: 0, smile: -0.9, wide: 1},
  sly: {lid: 0.36, brow: 2, curl: 0.95, gape: 0, smile: 1, wide: 1},
  happy: {lid: 0.12, brow: -3, curl: 1.15, gape: 0.6, smile: 1, wide: 1.06},
  shout: {lid: 0.1, brow: 6, curl: 0.95, gape: 1, smile: 0, wide: 1.05},
  hush: {lid: 1, brow: -1, curl: 0.35, gape: 0, smile: 0.7, wide: 1},
  hope: {lid: 0, brow: -6, curl: 0.25, gape: 0.14, smile: 0.5, wide: 1.18},
};
export type KMood = keyof typeof KF;
export type Pose = 'fold' | 'wave' | 'up' | 'hang' | 'shrug' | 'point';
const POSE: Record<Exclude<Pose, 'fold'>, [Pt, Pt]> = {wave: [[-30, -44], [40, -92]], up: [[-38, -96], [38, -96]], hang: [[-31, -28], [31, -28]], shrug: [[-43, -58], [43, -58]], point: [[-30, -42], [46, -66]]};
/** the puppet king, 118 tall with his crown, standing (or hanging) with his hem on 0,0. string = how long his strings are. turn as for a puppet */
export const King: React.FC<Eyes & {t: number; x: number; y: number; s?: number; mood?: KMood; was?: KMood; since?: number; pose?: Pose; turn?: number; a?: number; squash?: number; sx?: number; string?: number; shadow?: number; whirl?: number; kick?: number; stand?: boolean; blinky?: boolean; cone?: boolean}> = ({t, x, y, s = 1, mood = 'proud', was = mood, since = 0, pose = 'fold', turn = 0, a = 0, squash = 0, sx = 1, string = 400, shadow = 0, whirl = 0, lx = 0, ly = 0, kick = 0, stand, blinky = true, cone}) => {
  const p = pr(t, since, since + 0.18, eo), F = Object.fromEntries(Object.keys(KF.proud).map((k) => [k, mix(KF[was][k as keyof Face], KF[mood][k as keyof Face], p)])) as Face;
  const g = (turn * Math.PI) / 180, front = Math.cos(g), sd = Math.sin(g) * 17, id = uid(), lid = Math.max(F.lid, blinky ? blinks(t, 0.77) : 0), hem = 31 + whirl * 10, sw = kick * Math.sin(t * 13) * 7;
  const wv = pose === 'wave' ? Math.sin(t * 9) * 7 : 0, hs: [Pt, Pt] = pose === 'fold' ? [[-24, -50], [24, -50]] : [POSE[pose][0], [POSE[pose][1][0] + wv, POSE[pose][1][1]]];
  const top = -118, coat = `M-12 -52Q-17 -26 ${-hem + sw} -5Q${-hem * 0.5 + sw} 4 ${sw} -1Q${hem * 0.5 + sw} 4 ${hem + sw} -5Q17 -26 12 -52Z`;
  const sleeve = (q: string) => <><path d={q} stroke={INK} strokeWidth={12.5} fill="none" /><path d={q} stroke="#ff6f8b" strokeWidth={8} fill="none" /></>;
  const m = F.curl;
  return (
    <g transform={`translate(${n1(x)} ${n1(y)})`} data-p={stand ? 'stand' : undefined} data-king="1">
      {shadow > 0 && <ellipse rx={30 * s} ry={8 * s} fill="#7a4a1a" opacity={0.3 * shadow} />}
      <g transform={`rotate(${n1(a)}) scale(${s * sx * (1 + squash * 0.5)} ${s * (1 - squash)})`} strokeLinejoin="round" strokeLinecap="round">
        {string > 0 && <g stroke={INK} strokeWidth={2.6} opacity={0.5}>{[0, -1, 1].map((d) => <path key={d} d={d ? `M${n1(hs[d < 0 ? 0 : 1][0])} ${n1(hs[d < 0 ? 0 : 1][1])}L${d * 16} ${top - string}` : `M0 ${top + 14}V${top - string}`} />)}</g>}
        {string > 0 && <g stroke="#ffe9ad" strokeWidth={1.5}>{[0, -1, 1].map((d) => <path key={d} d={d ? `M${n1(hs[d < 0 ? 0 : 1][0])} ${n1(hs[d < 0 ? 0 : 1][1])}L${d * 16} ${top - string}` : `M0 ${top + 14}V${top - string}`} />)}</g>}
        {/* cape, then coat */}
        <path d={`M-14 -58Q-34 -30 ${-hem - 8 + sw * 1.4} 1Q${sw} 10 ${hem + 8 + sw * 1.4} 1Q34 -30 14 -58Z`} fill="#4a3aa8" stroke={INK} strokeWidth={2.8} />
        <path d={coat} fill="url(#royal)" stroke={INK} strokeWidth={2.8} />
        <path d={`M${-hem + 2 + sw} -10Q${-hem * 0.5 + sw} -1 ${sw} -6Q${hem * 0.5 + sw} -1 ${hem - 2 + sw} -10`} stroke="#ffd45c" strokeWidth={5} fill="none" />
        {front > 0 && <g transform={`translate(${n1(sd * 0.5)} 0)`}><path d={`M0 -50L${sw * 0.7} -8`} stroke="#ffd45c" strokeWidth={4} />{[-42, -30, -19].map((q) => <circle key={q} cy={q} cx={sw * (0.75 + q / 70) * 0.6} r={2.8} fill="#fff6cc" stroke={INK} strokeWidth={1.3} />)}</g>}
        {pose !== 'fold' && ([-1, 1] as const).map((d, i) => <g key={d}>{sleeve(`M${d * 10} -58Q${n1(mix(d * 26, hs[i][0], 0.35))} ${n1(mix(-46, hs[i][1], 0.45))} ${n1(hs[i][0])} ${n1(hs[i][1])}`)}<circle cx={n1(hs[i][0])} cy={n1(hs[i][1])} r={6} fill="#e0995a" stroke={INK} strokeWidth={2.4} />{cone && d > 0 && <Cone x={hs[i][0]} y={hs[i][1]} s={0.42} c={0} />}</g>)}
        {pose === 'fold' && front > -0.2 && <g>{sleeve('M-13 -59Q-29 -48 -16 -43L10 -46')}{sleeve('M13 -59Q29 -48 16 -41L-9 -42')}<circle cx={-12} cy={-42} r={5.4} fill="#e0995a" stroke={INK} strokeWidth={2.2} /></g>}
        {front < 0 && <path d={`M-14 -58Q-34 -30 ${-hem - 8 + sw * 1.4} 1Q${sw} 10 ${hem + 8 + sw * 1.4} 1Q34 -30 14 -58Z`} transform={`scale(${n1(mix(0.55, 1, cl(-front * 2)) * 10) / 10} 1)`} fill="#4a3aa8" stroke={INK} strokeWidth={2.8} />}
        {front < 0 && <path d={`M-9 -50L${-hem * 0.6} -4M0 -50L${sw} 0M9 -50L${hem * 0.6} -4`} stroke="#ffd45c" strokeWidth={2} opacity={0.7} fill="none" />}
        {/* pearls */}
        {front >= 0 && [-10, -5, 0, 5, 10].map((q) => <circle key={q} cx={q} cy={-56.5 + (1 - (q / 11) ** 2) * 4} r={2.7} fill="#fffdf2" stroke={INK} strokeWidth={1.1} />)}
        <path d="M-20 -92Q-27 -66 -18 -62H18Q27 -66 20 -92Z" fill="#241a28" stroke={INK} strokeWidth={2} />
        <ellipse cy={-78} rx={20.5} ry={20} fill="url(#wood)" stroke={INK} strokeWidth={2.8} />
        <Nape y={-78} r={20.5} front={front} sd={sd} c="#33232f" />
        {front > 0.05 && (
          <g transform={`translate(${n1(sd)} -78) scale(${Math.max(0.08, front)} 1)`}>
            {[-12, 12].map((d) => <circle key={d} cx={d} cy={5} r={4.4} fill="#f0705c" opacity={0.55} />)}
            {[-7.6, 7.6].map((d, i) => {
              const r = 6.2 * F.wide, cut = -r - 1 + lid * (r * 2 + 1.4);
              if (lid > 0.7) return <g key={d}><path d={`M${d - 6.4} -3Q${d} 3.6 ${d + 6.4} -3`} stroke="#241a28" strokeWidth={3} fill="none" /><path d={`M${d - 5} -1L${d - 7.4} 1.6M${d + 5} -1L${d + 7.4} 1.6`} stroke="#241a28" strokeWidth={1.9} /><path d={`M${d - 6} -12Q${d} -15.5 ${d + 6} -12`} stroke="#241a28" strokeWidth={3.6} fill="none" /></g>;
              return (
                <g key={d}>
                  <clipPath id={`k${id}${i}`}><ellipse cx={d} cy={-3} rx={r * 0.92} ry={r} /></clipPath>
                  <ellipse cx={d} cy={-3} rx={r * 0.92} ry={r} fill="#fff" />
                  <g clipPath={`url(#k${id}${i})`}><circle cx={d + lx * 2.8} cy={-3 + ly * 2.8} r={3.2} fill="#2b1420" /><circle cx={d + lx * 2.8 - 1} cy={-4.2 + ly * 2.8} r={1} fill="#fff" /><rect x={d - 9} y={-13} width={18} height={Math.max(0, cut + 10)} fill="#cf8447" /><path d={`M${d - 9} ${n1(-3 + cut)}H${d + 9}`} stroke={INK} strokeWidth={2} /></g>
                  <ellipse cx={d} cy={-3} rx={r * 0.92} ry={r} fill="none" stroke={INK} strokeWidth={1.9} />
                  <path d={`M${d - 6} ${n1(-12.5 - (d < 0 ? F.brow * -0.45 : F.brow * 0.45))}Q${d} -15.5 ${d + 6} ${n1(-12.5 - (d < 0 ? F.brow * 0.45 : F.brow * -0.45) + 0)}`} transform={`translate(0 ${F.wide > 1.1 ? -3 : 0})`} stroke="#241a28" strokeWidth={3.6} fill="none" />
                </g>
              );
            })}
            {F.gape > 0.05 ? <path d={`M${-6 - F.smile * 3} 11Q0 ${n1(12 - F.smile * 1.5)} ${6 + F.smile * 3} 11Q${5 + F.smile * 2} ${n1(12 + F.gape * 13)} 0 ${n1(12 + F.gape * 13)}Q${-5 - F.smile * 2} ${n1(12 + F.gape * 13)} ${-6 - F.smile * 3} 11Z`} fill="#7b1f30" stroke={INK} strokeWidth={2} /> : <path d={`M-6 ${n1(13 - F.smile)}Q0 ${n1(13 + F.smile * 3.4)} 6 ${n1(13 - F.smile)}`} stroke={INK} strokeWidth={2.4} fill="none" />}
            <ellipse cy={3.4} rx={4.4} ry={5} fill="#e8a469" stroke={INK} strokeWidth={1.9} />
            {/* the enormous moustache: its tips say how he feels */}
            {[-1, 1].map((d) => <path key={d} d={`M0 8Q${d * 9} 4 ${d * 17} ${n1(10 - m * 1.5)}Q${d * 27} ${n1(13 - m * 5)} ${d * 30} ${n1(6 - m * 13)}Q${d * 31} ${n1(1 - m * 13)} ${d * 25.5} ${n1(3 - m * 11)}Q${d * 29} ${n1(18 - m * 2)} ${d * 15} ${n1(16.5 - m)}Q${d * 5} 16 0 11Z`} fill="#241a28" stroke={INK} strokeWidth={1.6} />)}
          </g>
        )}
        {/* the crown, always slightly too big */}
        <g transform={`rotate(${n1(sn(t, 3.1) * 1.6)} 0 -92)`}>
          <path d="M-22 -91L-27 -112L-14 -103L0 -121L14 -103L27 -112L22 -91Q0 -98 -22 -91Z" fill="url(#gold)" stroke={INK} strokeWidth={2.8} />
          <path d="M-22 -91Q0 -98 22 -91L21.500 -86Q0 -93 -21.500 -86Z" fill="#ffd45c" stroke={INK} strokeWidth={2.2} />
          {([[-27, -113], [0, -122], [27, -113]] as Pt[]).map(([a, b], i) => <circle key={i} cx={a} cy={b} r={3.5} fill={['#5fd0e6', '#ff5d7c', '#5fd0e6'][i]} stroke={INK} strokeWidth={1.8} />)}
          <circle cx={n1(sd * 0.8)} cy={-99} r={3.8} fill="#ff5d7c" stroke={INK} strokeWidth={1.6} />
        </g>
      </g>
    </g>
  );
};

/* ---- the ball of puppets ---- */
export const ARMS = 72;
/** all thirty-six in one ball, r = its radius: thirty-six heads, seventy-two arms, one crown on top */
export const Ball: React.FC<{t: number; x: number; y: number; r: number; a?: number; sq?: number; king?: KMood}> = ({t, x, y, r, a = 0, sq = 0, king = 'shock'}) => (
  <g transform={`translate(${x} ${y}) scale(${1 + sq * 0.4} ${1 - sq})`} strokeLinejoin="round" strokeLinecap="round">
    <g transform={`rotate(${n1(a)}) scale(${r / 100})`}>
      {[...Array(ARMS)].map((_, i) => {
        const g = (i / ARMS) * Math.PI * 2, q = 113 + 13 * rnd(i * 3), w = sn(t, 0.7 + rnd(i) * 0.5, rnd(i * 9)) * 0.06, X = Math.cos(g + w) * q, Y = Math.sin(g + w) * q;
        return <g key={i} data-arm="1"><path d={`M${n1(Math.cos(g) * 80)} ${n1(Math.sin(g) * 80)}Q${n1(Math.cos(g + w * 5) * 98)} ${n1(Math.sin(g + w * 5) * 98)} ${n1(X)} ${n1(Y)}`} fill="none" stroke={INK} strokeWidth={6.6} /><path d={`M${n1(Math.cos(g) * 80)} ${n1(Math.sin(g) * 80)}Q${n1(Math.cos(g + w * 5) * 98)} ${n1(Math.sin(g + w * 5) * 98)} ${n1(X)} ${n1(Y)}`} fill="none" stroke={COATS[i % 6][0]} strokeWidth={3.8} /><circle cx={n1(X)} cy={n1(Y)} r={3.9} fill="#e0995a" stroke={INK} strokeWidth={1.6} /></g>;
      })}
      <circle r={99} fill="url(#royal)" stroke={INK} strokeWidth={3.5} />
      {[...Array(26)].map((_, i) => { const g = i * 2.4, q = 88 * Math.sqrt((i + 0.5) / 26); return <path key={i} d="M-26 12Q0 -26 26 12Q0 22 -26 12Z" transform={`translate(${n1(Math.cos(g) * q)} ${n1(Math.sin(g) * q)}) rotate(${n1(i * 77)})`} fill={`url(#coat${i % 6})`} stroke={INK} strokeWidth={1.8} />; })}
      {[...Array(35)].map((_, i) => { const g = i * 2.39996 + 0.6, q = 87 * Math.sqrt((i + 0.7) / 35), dark = i % 4 === 2; return (
        <g key={i} transform={`translate(${n1(Math.cos(g) * q)} ${n1(Math.sin(g) * q)}) rotate(${n1((rnd(i) - 0.5) * 220)}) scale(.62)`}>
          <circle r={16} fill={dark ? 'url(#wood2)' : 'url(#wood)'} stroke={INK} strokeWidth={2.8} />
          <path d="M-17 -5Q-19 -22 0 -22Q19 -22 17 -5Q0 -14 -17 -5Z" fill={COATS[(i + 2) % 6][0]} stroke={INK} strokeWidth={2.4} />
          {[-6, 6].map((d) => i % 3 ? <g key={d}><circle cx={d} cy={-1} r={5} fill="#fff" stroke={INK} strokeWidth={1.6} /><circle cx={d + Math.cos(t * 9 + i) * 2.2} cy={-1 + Math.sin(t * 9 + i) * 2.2} r={2.2} fill={INK} /></g> : <path key={d} d={`M${d - 3} -4l6 6m0 -6l-6 6`} stroke={INK} strokeWidth={2.2} />)}
          <ellipse cy={9} rx={3} ry={3.6} fill="#7b2230" />
        </g>); })}
      <g fill="none" stroke="#fff3c8" strokeWidth={2.2} opacity={0.95}>{[0, 36, 72, 108, 144].map((q) => <ellipse key={q} rx={98} ry={34} transform={`rotate(${q})`} />)}</g>
    </g>
    <g transform={`rotate(${n1(a)})`}><King t={t} x={0} y={-r * 0.72} s={r / 105} mood={king} pose="up" string={0} blinky={false} /></g>
  </g>
);

/* ---- food ---- */
export const Samosa: React.FC<{t: number; x: number; y: number; s?: number; a?: number; fear?: number; seed?: number}> = ({t, x, y, s = 1, a = 0, fear = 0, seed = 0}) => (
  <g transform={`translate(${x} ${y - Math.abs(Math.sin(t * 11 + seed)) * 14 * fear}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 -76Q10 -74 48 -10Q52 0 40 2Q0 9 -40 2Q-52 0 -48 -10Q-10 -74 0 -76Z" fill="url(#fried)" stroke={INK} strokeWidth={4.5} />
    <path d="M-34 -8Q0 0 34 -8M-8 -58L4 -46" stroke="#a85a16" strokeWidth={3} fill="none" opacity={0.7} />
    {[-11, 11].map((d) => <g key={d}><ellipse cx={d} cy={-30} rx={8} ry={8 + fear * 3} fill="#fff" stroke={INK} strokeWidth={2.4} /><circle cx={d - 3.5 * fear} cy={-30} r={3.8} fill={INK} /></g>)}
    {fear > 0.2 ? <ellipse cy={-12} rx={6} ry={5 + 2 * Math.sin(t * 14 + seed)} fill="#7b2230" stroke={INK} strokeWidth={2} /> : <path d="M-6 -14Q0 -8 6 -14" stroke={INK} strokeWidth={3} fill="none" />}
  </g>
);
/** a tea trolley of samosas that has decided to leave. x,y = the floor under its middle; roll = how far it has gone */
export const Trolley: React.FC<{t: number; x: number; y: number; s?: number; roll?: number; fear?: number}> = ({t, x, y, s = 1, roll = 0, fear = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t * 17) * 1.4 * fear})`} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={2} rx={190} ry={16} fill="#7a5a3a" opacity={0.28} />
    <path d="M-150 -40V-230M150 -40V-230M150 -230Q196 -238 192 -282" stroke={INK} strokeWidth={17} fill="none" /><path d="M-150 -40V-230M150 -40V-230M150 -230Q196 -238 192 -282" stroke="#fcc93f" strokeWidth={9} fill="none" />
    <Samosa t={t} x={-88} y={-240} seed={1} fear={fear} a={-5} /><Samosa t={t} x={0} y={-240} seed={2.2} fear={fear} /><Samosa t={t} x={88} y={-240} seed={3.7} fear={fear} a={6} /><Samosa t={t} x={-44} y={-296} seed={5} fear={fear * 0.6} s={0.95} /><Samosa t={t} x={46} y={-296} seed={0.4} fear={fear * 0.6} s={0.95} />
    <rect x={-172} y={-242} width={344} height={22} rx={11} fill="url(#goldf)" stroke={INK} strokeWidth={5} /><path d="M-160 -220Q-120 -178 -80 -220Q-40 -178 0 -220Q40 -178 80 -220Q120 -178 160 -220Z" fill="#ef5f6b" stroke={INK} strokeWidth={4.5} />
    <rect x={-166} y={-92} width={332} height={18} rx={9} fill="url(#goldf)" stroke={INK} strokeWidth={5} />
    {[-90, 0, 90].map((q, i) => <g key={q} transform={`translate(${q} -92)`}><path d="M-26 0Q-30 -44 0 -44Q30 -44 26 0Z" fill={['#5fc4dc', '#fff8e4', '#5fc4dc'][i]} stroke={INK} strokeWidth={4.5} /><circle cy={-50} r={7} fill="#fcc93f" stroke={INK} strokeWidth={3.5} /></g>)}
    {[-140, 140].map((q) => <g key={q} transform={`translate(${q} -30) rotate(${roll * 1.8})`}><circle r={31} fill="#fff8e4" stroke={INK} strokeWidth={8} />{[0, 60, 120].map((g) => <path key={g} d="M-26 0H26" transform={`rotate(${g})`} stroke="#c8791a" strokeWidth={5} />)}<circle r={8} fill="#fcc93f" stroke={INK} strokeWidth={3} /></g>)}
  </g>
);
const ICE = [['#ff9fb8', '#f0708f'], ['#fff3cf', '#efcf8a'], ['#a5e6c4', '#62bd90']];
export const Cone: React.FC<{x: number; y: number; s?: number; c?: number}> = ({x, y, s = 1, c = 0}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={4}>
    <path d="M-17 -26L0 16L17 -26Z" fill="url(#fried)" /><path d="M-20 -26Q-24 -56 0 -58Q24 -56 20 -26Q12 -17 5 -25Q-4 -15 -11 -24Q-17 -18 -20 -26Z" fill={ICE[c][0]} /><circle cy={-60} r={6} fill="#e0305c" strokeWidth={3} /><path d="M-9 -47Q-3 -52 4 -50" stroke="#fff" fill="none" strokeWidth={4} strokeLinecap="round" />
  </g>
);
/** an ice cream cart, x,y = the floor under its middle */
export const Cart: React.FC<{t: number; x: number; y: number; s?: number; roll?: number}> = ({t, x, y, s = 1, roll = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={3} rx={125} ry={13} fill="#7a5a3a" opacity={0.28} />
    <path d="M-86 -140V-300M86 -140V-300" stroke={INK} strokeWidth={13} /><path d="M-86 -140V-300M86 -140V-300" stroke="#fff8e4" strokeWidth={6} />
    {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${-126 + i * 42} -300L${-96 + i * 32} -362H${-64 + i * 32}L${-84 + i * 42} -300Q${-105 + i * 42} -276 ${-126 + i * 42} -300Z`} fill={i % 2 ? '#fff8e4' : '#ef5f6b'} stroke={INK} strokeWidth={4.5} />)}
    <rect x={-112} y={-150} width={224} height={116} rx={16} fill="#5fc4dc" stroke={INK} strokeWidth={6} /><path d="M-100 -122H100" stroke="#fff" strokeWidth={9} opacity={0.5} />
    <Cone x={0} y={-68} s={1} c={0} />{[-62, 62].map((q, i) => <Cone key={q} x={q} y={-68} s={0.8} c={i + 1} />)}
    {[-60, 0, 60].map((q, i) => <g key={q}><path d={`M${q - 24} -150Q${q - 26} -${188 + i % 2 * 6} ${q} -190Q${q + 26} -188 ${q + 24} -150Z`} fill={ICE[i][0]} stroke={INK} strokeWidth={4.5} /></g>)}
    <rect x={-120} y={-160} width={240} height={17} rx={8} fill="url(#goldf)" stroke={INK} strokeWidth={5} />
    {[-66, 66].map((q) => <g key={q} transform={`translate(${q} -28) rotate(${roll})`}><circle r={28} fill="#fff8e4" stroke={INK} strokeWidth={7} />{[0, 60, 120].map((g) => <path key={g} d="M-22 0H22" transform={`rotate(${g})`} stroke="#c8791a" strokeWidth={4} />)}</g>)}
  </g>
);
/** the long hook every theatre keeps for kings. x,y = the inside of the hook; it comes from the left (d=-1) or the right (d=1) */
export const Hook: React.FC<{x: number; y: number; d?: number; s?: number}> = ({x, y, d = 1, s = 1}) => {
  const q = `M${d * 1500} -26H0A34 34 0 1 0 ${-d * 4} 42`;
  return <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" strokeLinecap="round"><path d={q.replace('A34 34 0 1 0', d > 0 ? 'A34 34 0 1 0' : 'A34 34 0 1 1')} stroke={INK} strokeWidth={24} /><path d={q.replace('A34 34 0 1 0', d > 0 ? 'A34 34 0 1 0' : 'A34 34 0 1 1')} stroke="#f0b45c" strokeWidth={14} /><path d={`M${d * 1500} -30H${d * 20}`} stroke="#ffe2a0" strokeWidth={4} /></g>;
};
/** twinkles in the little mirrors of the walls */
export const Mirrors: React.FC<{t: number; n?: number; o?: number; y1?: number; lit?: number}> = ({t, n = 46, o = 1, y1 = 640, lit = 1}) => (
  <g fill="#fffdf0">{[...Array(n)].map((_, i) => {
    const x = rnd(i * 3.7) * 1920, y = rnd(i * 5.3) * y1, on = cl(lit * 1.3 - x / 1920 * 0.9) > 0.05 ? 1 : 0, k = Math.max(0, sn(t, 1.6 + rnd(i) * 2, rnd(i * 8))) ** 3 * (10 + 16 * rnd(i * 2)) * on;
    return k < 1 ? null : <path key={i} opacity={o} d={`M${n1(x)} ${n1(y - k)}L${n1(x + k * 0.18)} ${n1(y - k * 0.18)}L${n1(x + k)} ${n1(y)}L${n1(x + k * 0.18)} ${n1(y + k * 0.18)}L${n1(x)} ${n1(y + k)}L${n1(x - k * 0.18)} ${n1(y + k * 0.18)}L${n1(x - k)} ${n1(y)}L${n1(x - k * 0.18)} ${n1(y - k * 0.18)}Z`} />;
  })}</g>
);
/** silk curtains that open: p = 0 shut .. 1 open */
export const Curtains: React.FC<{t: number; p: number}> = ({t, p}) => p >= 1 ? null : (
  <g>{[-1, 1].map((d) => (
    <g key={d} transform={`translate(${960 + d * p * 1040} 0) scale(${d} 1)`}>
      {[...Array(9)].map((_, i) => <path key={i} d={`M${i * 118 - 6} -20H${i * 118 + 120}Q${i * 118 + 108 + sn(t, 2.4, i * 0.2) * 9} 560 ${i * 118 + 120} 1100H${i * 118 - 6}Z`} fill={i % 2 ? '#ef5f6b' : '#f77f86'} stroke="#c93c50" strokeWidth={3} />)}
      <path d="M0 -20V1100" stroke="#ffd45c" strokeWidth={26} /><path d="M0 -20V1100" stroke={INK} strokeWidth={3} strokeDasharray="10 14" opacity={0.4} />
    </g>
  ))}</g>
);
/** rose petals thrown at somebody who thinks he has earned them; x,y = where they fall round */
export const Petals: React.FC<{t: number; a: number; x: number; y: number; n?: number; w?: number; h?: number; s?: number}> = ({t, a, x, y, n = 26, w = 220, h = 190, s = 1}) => t < a ? null : (
  <g>{[...Array(n)].map((_, i) => {
    const e = t - a - rnd(i * 7) * 1.5, k = e / (1.1 + rnd(i) * 0.5);
    return e < 0 || k > 1.25 ? null : <path key={i} transform={`translate(${n1(x + (rnd(i * 3) - 0.5) * w + Math.sin(e * 5 + i) * 9)} ${n1(y - h + k * h)}) rotate(${n1(e * 200 + i * 40)}) scale(${s})`} opacity={cl((1.25 - k) * 6)} d="M0 -7Q8 -6 6 2Q3 8 0 7Q-7 5 -6 -2Q-5 -7 0 -7Z" fill={['#ff5d7c', '#ffb0c0', '#ffc83a'][i % 3]} stroke={INK} strokeWidth={1.2} />;
  })}</g>
);
/** a small carpet that rolls itself out from left to right, with two woven rows; x,y = its middle */
export const Runner: React.FC<{t: number; a: number; x: number; y: number; w: number; h: number; rows: {q: string; pic: React.ReactNode}[]; s: number}> = ({t, a, x, y, w, h, rows, s}) => {
  const p = pr(t, a, a + 0.6, eio), id = uid(), W = w * p, L = x - w / 2, step = h * 0.42;
  return t < a ? null : (
    <g strokeLinejoin="round">
      <rect x={L + 7} y={y - h / 2 + 11} width={W} height={h} rx={12} fill="#0d4450" opacity={0.28} />
      <clipPath id={id}><rect x={L - 30} y={y - h / 2 - 6} width={W + (p < 1 ? 30 : 60)} height={h + 12} /></clipPath>
      <g clipPath={`url(#${id})`}>
        {[...Array(11)].map((_, i) => <path key={i} d={`M${L + 4} ${y - h / 2 + 14 + i * (h - 28) / 10}h-22M${L + w - 4} ${y - h / 2 + 14 + i * (h - 28) / 10}h22`} stroke="#ffe08a" strokeWidth={6} strokeLinecap="round" />)}
        <rect x={L} y={y - h / 2} width={w} height={h} rx={10} fill="#a81f45" stroke={INK} strokeWidth={6} />
        <rect x={L + 14} y={y - h / 2 + 14} width={w - 28} height={h - 28} rx={6} fill="none" stroke="#ffd45c" strokeWidth={5} />
        <rect x={L + 24} y={y - h / 2 + 24} width={w - 48} height={h - 48} rx={4} fill="none" stroke="#ff8fa3" strokeWidth={3} strokeDasharray="4 11" />
        {rows.map((r, i) => { const Y = y + (i - (rows.length - 1) / 2) * step; return <g key={i}><g transform={`translate(${L + 175} ${Y})`}>{r.pic}</g><Txt x={L + 315} y={Y + s * 0.35 + 4} s={s} c="#5c0f26" anchor="start">{r.q}</Txt><Txt x={L + 315} y={Y + s * 0.35} s={s} c={CREAM} anchor="start">{r.q}</Txt></g>; })}
      </g>
      {p < 1 && <g><rect x={L + W - 24} y={y - h / 2 - 8} width={48} height={h + 16} rx={22} fill="#c93a5e" stroke={INK} strokeWidth={6} /><path d={`M${L + W - 8} ${y - h / 2 + 8}V${y + h / 2 - 8}`} stroke="#ff9fb8" strokeWidth={6} strokeLinecap="round" /></g>}
    </g>
  );
};
export {fit, ei};
