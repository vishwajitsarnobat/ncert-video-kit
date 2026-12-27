// The cast, the slide and the pool. People and places are painted (pictures.json); Bijli, the otter, the slide and all that
// has to move or be measured is drawn here. One metre is 100 units, the hinge of the slide is at 0,0 and y grows downwards.
import React from 'react';
import {PaintedFace, type Head} from './faces';
import {K, Txt, widthOf} from './text';
import {Eye, Pic, back, cl, ei, eio, eo, hOf, mix, pr, rnd, sc, sn, type Mood, type P, type View} from '@kit';
import {D, FAN, PIECE, bump, pop, tip} from './angle';

export const INK = '#3b2a35';

/* ==== MEASURED on the painted pictures (full size). HEADS = the blank faces (see Head in faces.tsx). ==== */
export const HEADS: Record<string, Head> = {
  sanameasure: {x: 404, y: 199, r: 93, nose: 46, lips: 75, turn: 25, tilt: 9, skin: '#cf8b5f', build: 'child'},
  sanaalarm: {x: 371, y: 255, r: 92, nose: 46, lips: 76, turn: 10, tilt: -7, skin: '#cf8b5f', build: 'child'},
  sanadraw: {x: 310, y: 205, r: 93, nose: 46, lips: 75, turn: 25, tilt: 10, skin: '#cf8b5f', build: 'child'},
  sanashow: {x: 447, y: 190, r: 96, nose: 48, lips: 78, turn: -3, skin: '#cf8b5f', build: 'child'},
  sanalaugh: {x: 172, y: 176, r: 92, nose: 44, lips: 73, turn: -20, tilt: 5, skin: '#cf8b5f', build: 'child'},
  sanaask: {x: 359, y: 192, r: 98, nose: 49, lips: 80, skin: '#cf8b5f', build: 'child'},
  vikrambig: {x: 598, y: 198, r: 88, nose: 40, lips: 78, skin: '#cf8d60', build: 'man'},
  vikramwheel: {x: 512, y: 195, r: 86, nose: 40, lips: 74, turn: -28, tilt: 3, skin: '#cf8d60', build: 'man'},
  vikramsure: {x: 356, y: 199, r: 88, nose: 40, lips: 76, skin: '#cf8d60', build: 'man'},
  vikramoops: {x: 357, y: 206, r: 86, nose: 40, lips: 84, skin: '#cf8d60', build: 'man'},
  vikramsorry: {x: 210, y: 211, r: 84, nose: 42, lips: 75, turn: -24, tilt: -8, skin: '#cf8d60', build: 'man'},
};
const SANA = 0.86; // Sana is twelve: her head reaches Vikram's shoulder
export const GH = 215; // how tall Vikram stands in the world
type Id = keyof typeof HEADS;
const RULER = hOf('vikramsure', 1 / sc('vikramsure', 1));
const sizeOf = (id: Id) => ((id as string).startsWith('sana') ? SANA : 1);
/** x,y = between the feet; gh = how tall Vikram would stand there, so everybody keeps their size.
 *  Nobody walks: people act with lean (degrees to the right, the feet stay flat) and dip (0..1, the knees give).
 *  was, since = the mood before, and when it changes. flip = the picture mirrored (never one with writing on it). */
export const Kid: React.FC<{t: number; id: Id; x: number; y: number; gh?: number; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; lean?: number; dip?: number; seed?: number; flip?: boolean; shadow?: boolean}> = ({
  t, id, x, y, gh = GH, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0, lean = 0, dip = 0, seed = 0.5, flip, shadow = true,
}) => {
  const W = 1 / sc(id as string, 1), H = hOf(id as string, W), k = (gh / RULER) * sizeOf(id), f = flip ? -1 : 1;
  return (
    <g transform={`translate(${x} ${y})`}>
      {shadow && <ellipse cy={-2} rx={gh * 0.24} ry={gh * 0.035} fill="#6b5a78" opacity={0.3} />}
      <g transform={`skewX(${-lean}) scale(${f * k * (1 + dip * 0.3)} ${k * (1 - dip) * (1 + sn(t, 2.8, seed) * 0.003)}) translate(${-W / 2} ${-H})`}>
        <Pic id={id as string} x={0} y={0} w={W} />
        <PaintedFace t={t} head={HEADS[id]} mood={mood} was={was} p={pr(t, since, since + 0.22, eio)} lx={lx * f} ly={ly} seed={seed} />
      </g>
    </g>
  );
};

/* ---- colours ---- */
const G2: React.FC<{id: string; c: string[]}> = ({id, c}) => (
  <radialGradient id={id} cx=".36" cy=".26" r=".9">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</radialGradient>
);
const V2: React.FC<{id: string; c: string[]}> = ({id, c}) => (
  <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</linearGradient>
);
export const Paint: React.FC = () => (
  <defs>
    <G2 id="cHide" c={['#8d8aa6', '#5f5c78', '#413e57']} />
    <G2 id="cMuz" c={['#c3bfd2', '#9a96b0', '#77738f']} />
    <V2 id="cHorn" c={['#f3e6c8', '#bfa67f', '#6f5a4a']} />
    <G2 id="cOtter" c={['#c08a5c', '#93603c', '#6e4429']} />
    <V2 id="cCream" c={['#fff3da', '#ecd2a6']} />
    <V2 id="cSand" c={['#ffe9b4', '#f4cb82', '#dfa75a']} />
    <V2 id="cDeck" c={['#fffaf0', '#f3e7d0']} />
    <V2 id="cWall" c={['#fbf1dd', '#ecdcbf']} />
    <V2 id="cBank" c={['#fde9ba', '#f0cc88']} />
    <V2 id="cDeep" c={['#4fd0e4', '#2aa6d0', '#1c82b8']} />
    <V2 id="cTop" c={['#a6eef2', '#62d6e6']} />
    <V2 id="cTile" c={['#c9f1f2', '#8fd9e2']} />
    <V2 id="cP0" c={['#ff9c86', '#f2654e', '#cf4536']} />
    <V2 id="cP1" c={['#ffe08a', '#ffc02e', '#e8961a']} />
    <V2 id="cP2" c={['#8fe9df', '#35c4bd', '#1c958f']} />
    <V2 id="cP3" c={['#cdb6ff', '#9b7be6', '#7354bd']} />
    <V2 id="cWood" c={['#d79a58', '#a9672f']} />
    <V2 id="cSteel" c={['#ffffff', '#d3e2ec', '#8fa9bb']} />
    <V2 id="cTrunk" c={['#c89262', '#8d5c3a']} />
    <G2 id="cSun" c={['#fffbe2', '#ffe27a', '#ffb52e']} />
    <G2 id="cMelon" c={['#ff8a86', '#f7505a', '#e63a4a']} />
    <radialGradient id="cFan" gradientUnits="userSpaceOnUse" cx="0" cy="0" r={FAN}><stop offset="0.1" stopColor="#fff6c4" /><stop offset="0.65" stopColor="#ffd84a" /><stop offset="1" stopColor="#ffb21e" /></radialGradient>
  </defs>
);

/* ---- the place ---- */
export type Spot = 'pool' | 'evening';
const HOR = {pool: 770, evening: 783};
/** the painting far behind: its horizon follows the ground of the world, and high up it melts into the painting of the open sky */
export const Backdrop: React.FC<{v: View; id: Spot; blur?: number}> = ({v, id, blur = 0}) => {
  const zb = cl(1.04 + (v.z - 0.6) * 0.2, 1.04, 1.45), ground = 540 - v.cy * v.z;
  const hs = Math.min(id === 'evening' ? ground - 20 * zb : 540 + (ground - 540) * 0.7, ground - 20, (HOR[id] + 50) * zb), y = Math.max(hs, 1080 - 364 * zb > ground ? ground - 364 * zb : -1e9) - HOR[id] * zb;
  const room = (2112 * zb - 1920) / 2, X = 960 - cl(v.cx * v.z * 0.12, -room, room), high = id === 'pool' ? cl((-v.cy - 640) / 260) : 0;
  const up = cl((-v.cy - 640) * 0.05 * v.z, 0, 50);
  return (
    <g>
      {high < 1 && <g transform={`translate(${X} ${y}) scale(${zb})`}>{blur < 1 && <Pic id={id} x={-1056} y={-54} w={2112} />}{blur > 0 && <Pic id={id + '_blur'} x={-1056} y={-54} w={2112} op={blur} />}</g>}
      {high > 0 && <g transform={`translate(${X} ${1080 - 1120 * zb + up}) scale(${zb})`} opacity={high}><Pic id={blur > 0.5 ? 'sky_blur' : 'sky'} x={-1056} y={-54} w={2112} /></g>}
    </g>
  );
};
export const Cam: React.FC<{v: View; children: any}> = ({v, children}) => <g transform={`translate(960 540) scale(${v.z}) translate(${-v.cx} ${-v.cy})`}>{children}</g>;
/** where a point of the world is on the screen */
export const spot = (v: View, x: number, y: number): P => [960 + (x - v.cx) * v.z, 540 + (y - v.cy) * v.z];

export const PL = -1250, PR = -330, WY = 52, FLOOR = 372; // the pool: left, right, the waterline of whoever floats, the floor
const wave = (t: number, amp: number, y: number) => {
  let d = `M${PL} ${y}`;
  for (let x = PL; x <= PR; x += 30) d += `L${x} ${(y + Math.sin(x * 0.021 + t * 2.3) * amp + Math.sin(x * 0.047 - t * 3.1) * amp * 0.5).toFixed(1)}`;
  return d;
};
/** the deck on the right, the sandy bank on the left, and the pool between them, cut open like an aquarium. level: 1 full, 0 empty */
export const Ground: React.FC<{t: number; level?: number; warm?: number; amp?: number}> = ({t, level = 1, amp = 3}) => {
  const tiles: number[] = []; for (let x = -330; x < 3300; x += 118) tiles.push(x);
  const sy = mix(FLOOR, 6, level);
  return (
    <g strokeLinejoin="round">
      {/* the empty box of the pool */}
      <rect x={PL} y={-14} width={PR - PL} height={FLOOR + 90} fill="url(#cTile)" />
      <g stroke="#ffffff" strokeWidth={3} opacity={0.6}>
        {[...Array(16)].map((_, i) => <path key={i} d={`M${PL + 62 * i + 30} 0V${FLOOR - 40}`} />)}
        {[...Array(6)].map((_, i) => <path key={i} d={`M${PL} ${i * 58 + 26}H${PR}`} />)}
      </g>
      <path d={`M${PL} ${FLOOR + 40}L${PL + 60} ${FLOOR - 40}H${PR - 60}L${PR} ${FLOOR + 40}Z`} fill="#b8eaec" stroke="#7cc7d2" strokeWidth={3} />
      {level > 0.02 && <><path d={`${wave(t, amp * 0.6, sy)}L${PR} ${FLOOR + 40}H${PL}Z`} fill="url(#cTop)" />
        <g fill="#ffffff" opacity={0.6}>{[...Array(13)].map((_, i) => <rect key={i} x={PL + 40 + rnd(i) * 810 + sn(t, 4, rnd(i * 3)) * 22} y={sy + 10 + rnd(i * 5) * 30} width={(30 + rnd(i * 7) * 60) * (0.5 + 0.5 * Math.abs(sn(t, 3, rnd(i * 9))))} height={4} rx={2} />)}</g></>}
      {/* the bank */}
      <path d={`M-3400 -16Q-2600 -34 -1900 -18T${PL - 6} -10L${PL + 14} 96H-3400Z`} fill="url(#cBank)" />
      <g fill="#d9a75e" opacity={0.55}>{[...Array(46)].map((_, i) => <ellipse key={i} cx={-1290 - rnd(i) * 900} cy={2 + rnd(i * 3) * 84} rx={5 + rnd(i * 5) * 5} ry={2.4} />)}</g>
      {/* the deck */}
      <rect x={PR} y={-26} width={3600} height={124} fill="url(#cDeck)" />
      <g stroke="#dccbae" strokeWidth={2.6}>{tiles.map((x) => <path key={x} d={`M${x} -26L${x + (x - 200) * 0.09} 98`} />)}<path d={`M${PR} 8H3300M${PR} 48H3300`} opacity={0.8} /></g>
      <path d={`M${PR} -26H3300`} stroke="#fff" strokeWidth={5} />
      <ellipse cx={20} cy={16} rx={150} ry={10} fill="#8d7c96" opacity={0.18} />
    </g>
  );
};
/** the water in front of whoever swims, and the cut stone in front of everything */
export const Front: React.FC<{t: number; level?: number; amp?: number}> = ({t, level = 1, amp = 4}) => {
  const sy = mix(FLOOR + 6, WY, level), bricks: [number, number][] = [];
  for (let r = 0; r < 7; r++) for (let x = -330 + (r % 2) * 90; x < 3300; x += 180) bricks.push([x, 146 + r * 74]);
  return (
    <g strokeLinejoin="round">
      {level > 0.02 && (
        <g>
          <path d={`${wave(t, amp, sy)}L${PR} ${FLOOR + 40}H${PL}Z`} fill="url(#cDeep)" opacity={0.8} />
          <path d={wave(t, amp, sy)} fill="none" stroke="#f4ffff" strokeWidth={6} opacity={0.9} />
          <g fill="none" stroke="#d8fbff" strokeWidth={5} strokeLinecap="round" opacity={0.42}>
            {[...Array(10)].map((_, i) => { const x = PL + 60 + rnd(i * 3) * 780 + sn(t, 6, rnd(i)) * 26, y = sy + 50 + rnd(i * 7) * (FLOOR - sy - 70); return y > sy + 20 && <path key={i} d={`M${x} ${y}q18 -10 36 0t36 0`} />; })}
          </g>
          {[...Array(9)].map((_, i) => { const p = (t * 0.22 + rnd(i * 5)) % 1; return <circle key={i} cx={PL + 70 + rnd(i * 11) * 780 + sn(t, 2, rnd(i)) * 8} cy={mix(FLOOR, sy + 12, p)} r={3 + rnd(i) * 5} fill="none" stroke="#e8feff" strokeWidth={2.5} opacity={0.8 * (1 - p * 0.4)} />; })}
        </g>
      )}
      {/* the frame of the cut: floor, bank, wall */}
      <path d={`M${PL - 26} ${FLOOR + 34}H${PR + 26}V1400H${PL - 26}Z`} fill="url(#cWall)" stroke={INK} strokeWidth={0} />
      <path d={`M${PL} ${FLOOR + 36}H${PR}`} stroke="#ffffff" strokeWidth={8} />
      <path d={`M-3400 96H${PL}V1400H-3400Z`} fill="#efcb8a" /><path d={`M-3400 130Q-2600 118 -1900 136T${PL} 128V178Q-1700 196 -2300 176T-3400 186Z`} fill="#e3b46c" opacity={0.7} />
      <path d={`M${PL} 90V${FLOOR + 36}`} stroke="#c99a55" strokeWidth={9} />
      <rect x={PR} y={96} width={3600} height={1300} fill="url(#cWall)" />
      <g stroke="#dfcbaa" strokeWidth={3} fill="none">{bricks.map(([x, y], i) => <path key={i} d={`M${x} ${y}V${y + 74}`} />)}{[...Array(7)].map((_, i) => <path key={i} d={`M${PR} ${146 + i * 74}H3300`} />)}</g>
      <rect x={PR - 8} y={94} width={3600} height={22} rx={6} fill="#fffdf6" stroke="#cdb994" strokeWidth={3} />
      {[...Array(76)].map((_, i) => <rect key={i} x={PR + i * 46} y={120} width={42} height={20} rx={3} fill={['#4fc6d2', '#8fe0e0', '#3aa9c4'][i % 3]} />)}
      <path d={`M${PR} 96V${FLOOR + 36}`} stroke="#cdb994" strokeWidth={8} />
    </g>
  );
};
export const Palm: React.FC<{t: number; x: number; y?: number; h?: number; s?: number; bend?: number; seed?: number; warm?: boolean}> = ({t, x, y = -10, h = 620, s = 1, bend = 40, seed = 0, warm}) => {
  const tx = bend + sn(t, 5, seed) * 6, g = warm ? ['#9c8a3a', '#7d7430', '#c0a24a'] : ['#58ab52', '#3b8b49', '#86c95d'];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <path d={`M-20 0Q${-14} ${-h * 0.5} ${tx - 9} ${-h}H${tx + 9}Q${12} ${-h * 0.5} 20 0Z`} fill="url(#cTrunk)" stroke="#6b4329" strokeWidth={4} />
      <g stroke="#7a4e30" strokeWidth={3.5} fill="none" opacity={0.6}>{[...Array(11)].map((_, i) => { const p = (i + 1) / 12, c = tx * p * p; return <path key={i} d={`M${c - 15 + p * 5} ${-h * p}q${15 - p * 5} 9 ${30 - p * 10} 0`} />; })}</g>
      <g transform={`translate(${tx} ${-h})`}>
        {[-172, -8, -148, -32, -122, -58, -92, 14, 166].map((a, i) => {
          const l = 210 - (i % 3) * 22;
          return (
            <g key={i} transform={`rotate(${a + sn(t, 3.4, seed + i * 0.13) * 3})`}>
              <path d={`M0 -6Q${l * 0.5} ${a > -90 && a < 90 ? -46 : -52} ${l} ${a > -90 && a < 90 ? 34 : -34 }Q${l * 0.86} 0 ${l * 0.8} ${a > -90 && a < 90 ? 30 : -30}L${l * 0.66} ${a > -90 && a < 90 ? 6 : -8}L${l * 0.6} ${a > -90 && a < 90 ? 26 : -20}L${l * 0.45} 0L${l * 0.38} 20L${l * 0.25} 2L0 8Z`} fill={g[i % 3]} stroke="#2f6b3a" strokeWidth={3} />
            </g>
          );
        })}
        {[-12, 8, 0].map((q, i) => <circle key={i} cx={q} cy={8 + i * 5} r={13} fill="#a5683a" stroke="#6b4329" strokeWidth={3} />)}
      </g>
    </g>
  );
};

/* ---- the slide and what measures it ---- */
/** the golden fan: the angle itself. Always the same radius; one thin line for every degree when `ticks` is on */
export const Fan: React.FC<{th: number; r?: number; ticks?: number; o?: number; glow?: number; lit?: number}> = ({th, r = FAN, ticks = 0, o = 1, glow = 0, lit = 1e9}) => {
  if (th <= 0.05 || o <= 0) return null;
  const [ex, ey] = tip(r, th), n = Math.min(th, lit), [lx, ly] = tip(r, n), k = r / FAN;
  return (
    <g opacity={o} data-fan={th.toFixed(3)} data-r={r}>
      {glow > 0 && <path d={`M0 0L${r * 1.1} 0A${r * 1.1} ${r * 1.1} 0 0 0 ${ex * 1.1} ${ey * 1.1}Z`} fill="#fff3a8" opacity={0.55 * glow} stroke="#fff3a8" strokeWidth={16 * k} strokeLinejoin="round" />}
      {lit < th && <path d={`M0 0L${r} 0A${r} ${r} 0 0 0 ${ex} ${ey}Z`} fill="#fff6d2" opacity={0.75} />}
      <g transform={`scale(${k})`}><path d={`M0 0L${FAN} 0A${FAN} ${FAN} 0 0 0 ${lx / k} ${ly / k}Z`} fill="url(#cFan)" /></g>
      {ticks > 0 && [...Array(Math.floor(th + 0.01))].map((_, i) => { const [x, y] = tip(r, i); return <path key={i} d={`M${x * 0.16} ${y * 0.16}L${x} ${y}`} stroke="#c97a12" strokeWidth={i % 10 ? 0.7 * k : 1.5 * k} opacity={ticks} />; })}
      <path d={`M${r} 0A${r} ${r} 0 0 0 ${ex} ${ey}`} fill="none" stroke="#e08a12" strokeWidth={6 * k} strokeLinecap="round" />
    </g>
  );
};
/** the slide: pieces of equal length on one hinge. Its middle line goes exactly through the hinge at the angle th. */
export const Slide: React.FC<{t: number; th: number; p: number[]; water?: boolean; seat?: boolean; over?: React.ReactNode}> = ({t, th, p, water = true, seat = true, over}) => {
  const n = p.filter((q) => q >= 1).length, len = n * PIECE, [ex, ey] = tip(len, th);
  return (
    <g strokeLinejoin="round" data-slide={th.toFixed(3)} data-len={len}>
      <g transform={`rotate(${-th}) scale(1 1.35)`}>
        {p.map((q, i) => q > 0 && (
          <g key={i} transform={`translate(${i * PIECE + (1 - q) * 520} ${(1 - q) * -60}) rotate(${(1 - q) * 14})`} opacity={cl(q * 6)}>
            <path d={`M2 -17H${PIECE - 2}V9Q${PIECE - 2} 18 ${PIECE - 12} 18H12Q2 18 2 9Z`} fill={`url(#cP${i})`} stroke={INK} strokeWidth={4.5} />
            <path d={`M4 -21H${PIECE - 4}`} stroke={INK} strokeWidth={13} strokeLinecap="round" /><path d={`M4 -21H${PIECE - 4}`} stroke="#fffaf0" strokeWidth={6.5} strokeLinecap="round" />
            <path d={`M22 -11H${PIECE - 22}`} stroke="#fff" strokeWidth={3.5} strokeLinecap="round" opacity={0.5} />
            {[...Array(13)].map((_, k) => <circle key={k} cx={26 + k * 21} cy={10.5} r={2.6} fill="#fff" opacity={0.7} />)}
            {i > 0 && <g><rect x={-11} y={-27} width={22} height={48} rx={7} fill="url(#cSteel)" stroke={INK} strokeWidth={4} /><circle cy={-14} r={3.6} fill={INK} /><circle cy={9} r={3.6} fill={INK} /></g>}
          </g>
        ))}
        {water && [...Array(n * 5)].map((_, i) => { const q = 1 - ((t * 0.5 + i / (n * 5)) % 1); return <rect key={i} x={q * len} y={-30} width={26} height={6} rx={3} fill="#e6fcff" stroke="#7fd3ea" strokeWidth={1.5} opacity={cl(q * 10) * cl((1 - q) * 10) * 0.95} />; })}
        {/* the middle line: this is what we measure */}
        <path d={`M0 0H${len - 6}`} stroke="#fffdf0" strokeWidth={5.5} strokeLinecap="round" />
      </g>
      {seat && len > 0 && <Seat x={ex} y={ey} />}
      {over}
      {/* the hinge */}
      <path d="M-50 24Q-42 4 -24 2H24Q42 4 50 24Z" fill="url(#cSteel)" stroke={INK} strokeWidth={4.5} />
      <g transform={`rotate(${-th * 2})`}>{[...Array(8)].map((_, i) => <rect key={i} x={-6} y={-25} width={10} height={11} rx={3} fill="#ffcf4a" stroke={INK} strokeWidth={3} transform={`rotate(${i * 45})`} />)}<circle r={18} fill="#ffcf4a" stroke={INK} strokeWidth={4} /><circle r={6.5} fill="#fff" stroke={INK} strokeWidth={4} /></g>
    </g>
  );
};
/** the little seat at the end always stays level, like the seat of a big wheel */
const Seat: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-16 4L-34 -20H34L16 4Z" fill="url(#cSteel)" stroke={INK} strokeWidth={4} /><circle r={9} fill="#ffcf4a" stroke={INK} strokeWidth={4} />
    <rect x={-78} y={-34} width={156} height={16} rx={8} fill="url(#cWood)" stroke={INK} strokeWidth={4.5} />
    <path d="M-66 -29H66" stroke="#ffd9a0" strokeWidth={3.5} strokeLinecap="round" opacity={0.8} />
  </g>
);
export const SEAT = -34; // whoever sits on the seat sits this far above the end of the middle line
/** a round wooden board that hangs at the hinge and turns like a scoreboard. flips = the moments it turns */
export const Dial: React.FC<{t: number; q: string | null; flips?: number[]; x?: number; y?: number}> = ({t, q, flips = [], x = 0, y = 200}) => {
  const f = flips.find((a) => t > a - 0.16 && t < a + 0.2), k = f === undefined ? 1 : Math.max(0.04, Math.abs(Math.cos(((t - f + 0.16) / 0.36) * Math.PI)));
  const last = flips.filter((a) => a <= t).pop() ?? -9, sw = Math.sin((t - last) * 9) * 4 * Math.exp(-(t - last) * 2.4) + sn(t, 4.2) * 0.8, r = 110;
  return (
    <g transform={`translate(${x} 20) rotate(${sw}) translate(0 ${y - 20})`}>
      <path d={`M-44 ${-r + 14}L-20 ${-y + 26}M44 ${-r + 14}L20 ${-y + 26}`} stroke={INK} strokeWidth={10} /><path d={`M-44 ${-r + 14}L-20 ${-y + 26}M44 ${-r + 14}L20 ${-y + 26}`} stroke="#e6c48d" strokeWidth={5} strokeDasharray="10 3" />
      <circle cy={10} r={r} fill="#6b5a78" opacity={0.25} />
      <g transform={`scale(1 ${k})`}>
        <circle r={r} fill="url(#cWood)" stroke={INK} strokeWidth={6} /><circle r={r - 14} fill="#fff6df" stroke="#8a5424" strokeWidth={5} />
        <path d={`M${-r * 0.6} ${-r * 0.42}Q0 ${-r * 0.62} ${r * 0.6} ${-r * 0.42}M${-r * 0.55} ${r * 0.5}Q0 ${r * 0.62} ${r * 0.55} ${r * 0.5}`} stroke="#ecd8ae" strokeWidth={4} fill="none" />
        {q && <g data-dial={q}><Txt x={3} y={27} s={76} c="#8a3f12">{q}</Txt></g>}
      </g>
      {[-44, 44].map((a) => <circle key={a} cx={a} cy={-r + 16} r={6} fill="#ffcf4a" stroke={INK} strokeWidth={3} />)}
    </g>
  );
};
/** the wheel with its post, a mast for the flags, and the chain that runs to the hinge */
export const VX = 760, WX = VX + 62, WYY = -9, MAST = 960;
export const Wheel: React.FC<{t: number; a: number; drum?: boolean; chain?: boolean}> = ({a, drum, chain = true}) => (
  <g strokeLinejoin="round">
    {chain && <g><path d={`M46 44H${WX}`} stroke={INK} strokeWidth={9} strokeLinecap="round" /><path d={`M46 44H${WX}`} stroke="#c9d6df" strokeWidth={4.5} strokeDasharray="9 6" strokeDashoffset={a * 1.4} strokeLinecap="round" /></g>}
    <path d={`M${WX - 9} -10L${WX - 20} 88H${WX + 20}L${WX + 9} -10Z`} fill="url(#cWood)" stroke={INK} strokeWidth={4.5} />
    <g transform={`translate(${WX} ${WYY}) rotate(${a})`}>
      <circle r={51} fill="none" stroke={INK} strokeWidth={17} /><circle r={51} fill="none" stroke="#f2654e" strokeWidth={9} /><circle r={53} fill="none" stroke="#ffb09f" strokeWidth={2.5} />
      {[0, 60, 120].map((q) => <g key={q} transform={`rotate(${q})`}><path d="M-49 0H49" stroke={INK} strokeWidth={9} /><path d="M-49 0H49" stroke="#ffcf4a" strokeWidth={4.5} /></g>)}
      {[...Array(6)].map((_, i) => <circle key={i} cx={Math.cos((i * 60 + 30) * D) * 51} cy={Math.sin((i * 60 + 30) * D) * 51} r={5} fill="#fff" stroke={INK} strokeWidth={2.5} />)}
      <circle r={drum ? 19 : 13} fill={drum ? 'url(#cWood)' : '#fff'} stroke={INK} strokeWidth={4.5} />{drum && <circle r={11} fill="none" stroke="#fff0c9" strokeWidth={3} strokeDasharray="6 3" />}
    </g>
  </g>
);
export const Mast: React.FC<{h?: number}> = ({h = 400}) => (
  <g strokeLinejoin="round"><ellipse cx={MAST} cy={88} rx={36} ry={8} fill="#6b5a78" opacity={0.28} />
    <rect x={MAST - 7} y={-h} width={14} height={h + 86} rx={5} fill="url(#cSteel)" stroke={INK} strokeWidth={4.5} /><circle cx={MAST} cy={-h - 8} r={13} fill="#ffcf4a" stroke={INK} strokeWidth={4.5} /><rect x={MAST - 24} y={72} width={48} height={16} rx={5} fill="#a9672f" stroke={INK} strokeWidth={4.5} /></g>
);
/** a cloth pennant that runs up the mast, with its word waving on it; x,y = where it is tied (the left end) */
export const Pennant: React.FC<{t: number; a: number; b: number; x?: number; y?: number; s?: number; c: string; children: string}> = ({t, a, b, x = MAST + 8, y = -300, s = 80, c, children}) => {
  if (t < a || t > b) return null;
  const up = pr(t, a, a + 0.42, back), down = pr(t, b - 0.22, b, ei), Y = mix(y + 330, y, up) + down * 330, w = widthOf(children, s) + s * 1.35, h = s * 1.7, N = 26;
  const wv = (u: number) => Math.sin(u * 5.4 - t * 5.2) * 9 * u + Math.sin(u * 9 - t * 7) * 3 * u;
  const edge = (d: number) => [...Array(N + 1)].map((_, i) => { const u = i / N; return `${(u * w).toFixed(1)} ${((d * h) / 2 * (1 - 0.06 * u) + wv(u)).toFixed(1)}`; });
  const E = edge(-1), F = edge(1).reverse(), o = cl(up * 2) * (1 - down);
  let X = s * 0.5;
  return (
    <g transform={`translate(${x} ${Y})`} opacity={o} strokeLinejoin="round" data-flag={children}>
      <path d={`M${E.join('L')}L${w - s * 0.55} ${wv(0.93).toFixed(1)}L${F.join('L')}Z`} fill={c} stroke={INK} strokeWidth={5} />
      <path d={`M${E.map((q) => { const [a0, b0] = q.split(' ').map(Number); return `${a0} ${b0 + 13}`; }).slice(1, N - 1).join('L')}`} fill="none" stroke="#fff" strokeWidth={4.5} opacity={0.5} strokeLinecap="round" />
      {[...children].map((ch, i) => { const cw = widthOf(ch, s), u = (X + cw / 2) / w, q = <g key={i} transform={`translate(${X + cw / 2} ${wv(u) + s * 0.35}) rotate(${(Math.cos(u * 5.4 - t * 5.2) * 48.6 * u) / w * 57 * 0.8})`}><Txt x={0} y={0} s={s} c="#fffdf2">{ch}</Txt></g>; X += cw; return ch === ' ' ? null : q; })}
      {[-0.36, 0.36].map((q) => <circle key={q} cx={0} cy={q * h} r={6} fill="#ffcf4a" stroke={INK} strokeWidth={3} />)}
    </g>
  );
};
/** the clear protractor. Its centre is at 0,0 and its zero lies along the ground on the right */
export const Protractor: React.FC<{x?: number; y?: number; r?: number; a?: number; o?: number; hot?: number}> = ({x = 0, y = 0, r = 200, a = 0, o = 1, hot}) => {
  const k = r / 200;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`} opacity={o} strokeLinejoin="round" data-protractor={r}>
      <path fillRule="evenodd" d="M200 0A200 200 0 0 0 -200 0V20Q-200 26 -194 26H194Q200 26 200 20ZM92 0A92 92 0 0 0 -92 0Z" fill="#d9f6ff" opacity={0.42} />
      <path d="M200 0A200 200 0 0 0 -200 0V20Q-200 26 -194 26H194Q200 26 200 20Z" fill="none" stroke="#2f7fa8" strokeWidth={5} />
      <path d="M-92 0A92 92 0 0 1 92 0Z" fill="none" stroke="#2f7fa8" strokeWidth={3} opacity={0.8} />
      <path d="M-186 -40A190 190 0 0 1 -60 -178" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.75} />
      {[...Array(181)].map((_, i) => { const l = i % 10 ? (i % 5 ? 9 : 14) : 21, c = Math.cos(i * D), s = Math.sin(i * D); return <path key={i} d={`M${c * 197} ${-s * 197}L${c * (197 - l)} ${-s * (197 - l)}`} stroke="#1f5f86" strokeWidth={i % 10 ? 1.1 : 2.6} />; })}
      {[0, 30, 60, 90, 120, 150, 180].map((d) => { const R = d === 0 || d === 180 ? 146 : 148, up = d === 0 || d === 180 ? 13 : 0; return <Txt key={d} x={Math.cos(d * D) * R} y={-Math.sin(d * D) * R + 14 - up} s={hot === d ? 40 : 34} c={hot === d ? '#c2410c' : '#174f73'}>{d}</Txt>; })}
      <path d="M-12 0H12M0 -12V6" stroke="#c2410c" strokeWidth={3.5} />
    </g>
  );
};

/* ---- Bijli ---- */
type BP = {t: number; lx?: number; ly?: number; lid?: number; mood?: 'calm' | 'wide' | 'joy'; say?: number; ears?: number; chew?: number; wink?: number; goggles?: boolean};
/** her head; 0,0 is between the eyes */
export const BHead: React.FC<BP> = ({t, lx = 0, ly = 0, lid = 0.46, mood = 'calm', say = 0, ears = 0, chew = 1, wink = 0, goggles = true}) => {
  const bite = (1 - say) * chew, jx = Math.sin(t * 5.2) * 7 * bite, jy = Math.abs(Math.cos(t * 5.2)) * 5 * bite + say * 25, wide = mood === 'wide', flick = bump((t + 0.8) % 3.7, 0, 0.35) * 16;
  return (
    <g strokeLinejoin="round" strokeLinecap="round" stroke={INK} strokeWidth={5}>
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${d * 34} -34C${d * 74} -30 ${d * 116} -52 ${d * 104} -98C${d * 102} -110 ${d * 90} -108 ${d * 89} -96C${d * 86} -70 ${d * 62} -62 ${d * 24} -58Z`} fill="url(#cHorn)" />
          <path d={`M${d * 60} -56l${d * 7} 17M${d * 78} -66l${d * 14} 13M${d * 88} -80l${d * 15} 5`} strokeWidth={2.6} opacity={0.55} fill="none" />
          <g transform={`translate(${d * 52} -16) rotate(${d * (26 - ears * 62 + (d > 0 ? flick : flick * 0.4) * -1)})`}><path d={`M0 -10Q${d * 34} -26 ${d * 62} -4Q${d * 38} 20 0 12Z`} fill="url(#cHide)" /><path d={`M${d * 8} -2Q${d * 32} -12 ${d * 50} -3Q${d * 30} 9 ${d * 8} 6Z`} fill="#e39aa6" stroke="none" /></g>
        </g>
      ))}
      <path d="M-50 -34C-52 -74 52 -74 50 -34C60 -6 56 26 44 44H-44C-56 26 -60 -6 -50 -34Z" fill="url(#cHide)" />
      <path d="M-20 -62Q-14 -84 -2 -64Q4 -90 12 -64Q24 -78 20 -56Q0 -46 -20 -62Z" fill="#35324a" strokeWidth={4} />
      {/* the jaw goes round and round */}
      <path d={`M${-34 + jx} 48Q${-34 + jx} ${80 + jy} ${jx} ${80 + jy}Q${34 + jx} ${80 + jy} ${34 + jx} 48Z`} fill="#8a86a1" />
      {say > 0.05 && <><path d={`M-28 58Q0 50 28 58Q24 ${66 + say * 26} 0 ${68 + say * 27}Q-24 ${66 + say * 26} -28 58Z`} fill="#6b1f33" strokeWidth={3.5} /><path d={`M-14 ${66 + say * 20}Q0 ${56 + say * 20} 14 ${66 + say * 20}Q0 ${72 + say * 24} -14 ${66 + say * 20}Z`} fill="#ff8a8f" stroke="none" /></>}
      <path d="M-58 30C-62 2 62 2 58 30C62 66 30 66 0 64C-30 66 -62 66 -58 30Z" fill="url(#cMuz)" />
      {[-1, 1].map((d) => <ellipse key={d} cx={d * 23} cy={27} rx={8.5} ry={6.5} fill="#34303f" stroke="none" transform={`rotate(${d * 24} ${d * 23} 27)`} />)}
      <path d="M-24 13Q-34 8 -42 16" stroke="#fff" strokeWidth={4} opacity={0.5} fill="none" />
      {say < 0.05 && <path d={`M-32 ${48 + jy * 0.4}Q0 ${58 + jy * 0.6} 34 ${47 + jy * 0.3}`} fill="none" strokeWidth={3.6} opacity={0.75} />}
      {/* a stalk of grass, always */}
      {chew > 0 && say < 0.3 && <g transform={`translate(${38 + jx * 0.6} ${50 + jy * 0.4}) rotate(${-14 + jx * 2.2})`}><path d="M0 0Q22 -4 44 6" stroke="#4d9a3f" strokeWidth={5} fill="none" /><path d="M44 6Q62 -8 66 8Q56 18 44 6Z" fill="#ffd84a" strokeWidth={3} /></g>}
      {/* eyes, and the red swimming goggles over them */}
      {[-1, 1].map((d) => <Eye key={d} x={d * 25} y={-16} r={wide ? 17 : 15.5} ry={wide ? 19 : 16} lx={lx} ly={ly} p={wide ? 0.42 : 0.6} lid={wide || mood === 'joy' ? 0 : lid} skin="#6d6a86" closed={mood === 'joy' ? 1 : d > 0 ? Math.max(wink, blinkOf(t)) : blinkOf(t)} happy={mood === 'joy'} w="#fffaf0" pc="#2a2036" line={INK} />)}
      {goggles && (
        <g fill="none">
          <path d="M-46 -20Q-60 -24 -62 -30M46 -20Q60 -24 62 -30" strokeWidth={9} /><path d="M-8 -19Q0 -26 8 -19" strokeWidth={13} /><path d="M-8 -19Q0 -26 8 -19" stroke="#f0453a" strokeWidth={6} />
          {[-1, 1].map((d) => <g key={d}><path d={`M${d * 5} -20C${d * 4} -42 ${d * 50} -44 ${d * 50} -18C${d * 50} 8 ${d * 8} 10 ${d * 5} -20Z`} fill="#c9f4ff" fillOpacity={0.24} strokeWidth={13} /><path d={`M${d * 5} -20C${d * 4} -42 ${d * 50} -44 ${d * 50} -18C${d * 50} 8 ${d * 8} 10 ${d * 5} -20Z`} stroke="#f0453a" strokeWidth={7} /></g>)}
          <path d="M-42 -28Q-36 -36 -26 -37M12 -29Q20 -36 30 -36" stroke="#fff" strokeWidth={4} opacity={0.9} />
        </g>
      )}
    </g>
  );
};
const blinkOf = (t: number) => { const c = (t + 0.6) % 3.4; return c < 0.26 ? Math.sin((c / 0.26) * Math.PI) : 0; };
const Hoof: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4.5} strokeLinejoin="round"><path d="M-19 -4Q-22 24 -16 26H-3L0 12L3 26H16Q22 24 19 -4Q0 -12 -19 -4Z" fill="#33303d" /><path d="M-13 3Q-14 14 -12 18" stroke="#8c889c" strokeWidth={3} fill="none" /></g>
);
/** Bijli sitting; 0,0 is where she sits. kick = how her legs hang and swing, reach = front legs up, sq = squash (minus = stretch) */
export const Bijli: React.FC<BP & {x: number; y: number; s?: number; a?: number; sq?: number; kick?: number; fwd?: number; reach?: number; tilt?: number; hy?: number}> = ({x, y, s = 0.9, a = 0, sq = 0, kick = 1, fwd = 0, reach = 0, tilt = 0, hy = 0, ...q}) => {
  const {t} = q, sw = (d: number) => sn(t, 2.6, d * 0.13) * 7 * kick, br = 1 + sn(t, 3.2) * 0.012;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (1 + sq * 0.55)} ${s * (1 - sq)})`} strokeLinejoin="round" strokeLinecap="round" stroke={INK} strokeWidth={5}>
      <path d={`M58 -34Q104 -30 ${112 + sn(t, 1.9) * 8} ${-62 + sn(t, 1.9) * 10}`} fill="none" strokeWidth={13} /><path d={`M58 -34Q104 -30 ${112 + sn(t, 1.9) * 8} ${-62 + sn(t, 1.9) * 10}`} fill="none" stroke="#5f5c78" strokeWidth={6} /><circle cx={113 + sn(t, 1.9) * 8} cy={-68 + sn(t, 1.9) * 10} r={11} fill="#35324a" strokeWidth={4} />
      <g transform={`scale(${br} ${2 - br})`}>
        <path d="M-78 -46C-84 -118 -56 -150 0 -150C56 -150 84 -118 78 -46C76 -4 44 4 0 4C-44 4 -76 -4 -78 -46Z" fill="url(#cHide)" />
        <path d="M-46 -40C-46 -84 46 -84 46 -40C44 -8 -44 -8 -46 -40Z" fill="#a5a1ba" stroke="none" opacity={0.7} />
      </g>
      {[-1, 1].map((d) => { const fx = d * (40 + fwd * 8) + sw(d) * (1 - fwd), fy = mix(44, -8, fwd); return <g key={d}><path d={`M${d * 42} -14Q${d * 52} ${fy * 0.4} ${fx} ${fy}`} fill="none" strokeWidth={43} /><path d={`M${d * 42} -14Q${d * 52} ${fy * 0.4} ${fx} ${fy}`} fill="none" stroke="#625f7c" strokeWidth={34} /><Hoof x={fx} y={fy + 4} a={sw(d) * 1.5 + fwd * d * 14} s={1 + fwd * 0.2} /></g>; })}
      {[-1, 1].map((d) => { const hx = mix(d * 50, d * 96, reach), hyy = mix(-30, -196, reach) + (reach > 0 ? sn(t, 0.3, d * 0.2) * 8 * reach : 0); return <g key={d}><path d={`M${d * 60} -100Q${d * mix(82, 106, reach)} ${mix(-66, -130, reach)} ${hx} ${hyy}`} fill="none" strokeWidth={35} /><path d={`M${d * 60} -100Q${d * mix(82, 106, reach)} ${mix(-66, -130, reach)} ${hx} ${hyy}`} fill="none" stroke="#716e8b" strokeWidth={26} /><Hoof x={hx} y={hyy} a={reach > 0.5 ? 180 + d * 20 : d * 12} s={0.82} /></g>; })}
      <g transform={`translate(0 ${-152 + hy}) rotate(${tilt + sn(t, 4.1) * 1.4}) scale(0.92)`}><BHead {...q} /></g>
    </g>
  );
};
/** Bijli on her four feet, from the side, facing right; 0,0 is on the floor under her middle */
export const BStand: React.FC<BP & {x: number; y: number; s?: number; step?: number; tilt?: number; hy?: number; flip?: boolean}> = ({x, y, s = 0.9, step = 0, tilt = 0, hy = 0, flip, ...q}) => {
  const {t} = q;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round" strokeLinecap="round" stroke={INK} strokeWidth={5}>
      <ellipse rx={150 * s} ry={13 * s} fill="#6b5a78" opacity={0.3} stroke="none" />
      <g transform={`scale(${flip ? -s : s} ${s})`}>
        <path d={`M-116 -136Q-150 -120 ${-146 + sn(t, 1.7) * 12} -72`} fill="none" strokeWidth={13} /><path d={`M-116 -136Q-150 -120 ${-146 + sn(t, 1.7) * 12} -72`} fill="none" stroke="#5f5c78" strokeWidth={6} /><circle cx={-146 + sn(t, 1.7) * 12} cy={-66} r={12} fill="#35324a" strokeWidth={4} />
        {[-34, 104].map((lx, i) => <g key={lx}><path d={`M${lx} -70V-26`} strokeWidth={44} /><path d={`M${lx} -70V-26`} stroke="#4b4862" strokeWidth={35} /><Hoof x={lx} y={-26} /></g>)}
        <path d="M-122 -118C-122 -178 -60 -186 0 -178C64 -190 120 -172 122 -116C124 -58 70 -52 0 -50C-74 -50 -122 -58 -122 -118Z" fill="url(#cHide)" />
        <path d="M-70 -66C-40 -50 50 -50 84 -68" fill="none" stroke="#a5a1ba" strokeWidth={13} opacity={0.6} />
        {[-92, 50].map((lx, i) => { const l = step * Math.max(0, sn(t, 1.8, i * 0.5)) * 12; return <g key={lx}><path d={`M${lx} -80V${-26 - l}`} strokeWidth={46} /><path d={`M${lx} -80V${-26 - l}`} stroke="#625f7c" strokeWidth={37} /><Hoof x={lx} y={-26 - l} /></g>; })}
        <g transform={`translate(134 ${-172 + hy}) rotate(${tilt}) scale(${flip ? -1 : 1} 1)`}><BHead {...q} lx={(q.lx || 0) * (flip ? -1 : 1)} /></g>
      </g>
    </g>
  );
};

/* ---- the otter ---- */
export type OMood = 'calm' | 'cross' | 'shock' | 'joy' | 'awe';
/** 0,0 is between its feet; about 105 tall. l, r = where the paws are */
export const Otter: React.FC<{t: number; x: number; y: number; s?: number; a?: number; mood?: OMood; lx?: number; ly?: number; l?: P; r?: P; goggles?: boolean; flip?: boolean; sq?: number; say?: number; shadow?: boolean; tilt?: number; wet?: number}> = ({t, x, y, s = 1, a = 0, mood = 'calm', lx = 0, ly = 0, l = [-26, -34], r = [26, -34], goggles, flip, sq = 0, say = 0, shadow = true, tilt = 0}) => {
  const br = sn(t, 2.2) * 1.2, big = mood === 'shock' || mood === 'awe';
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round" strokeLinecap="round" stroke={INK} strokeWidth={3.6}>
      {shadow && <ellipse rx={34 * s} ry={5 * s} fill="#6b5a78" opacity={0.3} stroke="none" />}
      <g transform={`rotate(${a}) scale(${(flip ? -s : s) * (1 + sq * 0.5)} ${s * (1 - sq)})`}>
        <path d={`M12 -12Q44 -2 ${62 + sn(t, 1.4) * 4} ${-18 + sn(t, 1.4) * 5}Q50 6 10 2Z`} fill="url(#cOtter)" />
        <path d={`M-23 -8C-30 -40 -22 -66 0 -68C22 -66 30 -40 23 -8Q14 0 0 0Q-14 0 -23 -8Z`} fill="url(#cOtter)" /><path d="M-13 -8C-17 -34 -12 -54 0 -56C12 -54 17 -34 13 -8Q0 -2 -13 -8Z" fill="url(#cCream)" stroke="none" />
        {[-1, 1].map((d) => <path key={d} d={`M${d * 6} -1Q${d * 8} -9 ${d * 18} -8Q${d * 30} -5 ${d * 28} 1Z`} fill="#6e4429" />)}
        {[-1, 1].map((d) => { const [px, py] = d < 0 ? l : r; return <g key={d}><path d={`M${d * 18} -50Q${(d * 24 + px) / 2 + d * 8} ${(-50 + py) / 2 + 4} ${px} ${py}`} fill="none" strokeWidth={15} /><path d={`M${d * 18} -50Q${(d * 24 + px) / 2 + d * 8} ${(-50 + py) / 2 + 4} ${px} ${py}`} fill="none" stroke="#a06c44" strokeWidth={8.5} /><circle cx={px} cy={py} r={6.5} fill="#6e4429" strokeWidth={3} /></g>; })}
        <g transform={`translate(0 ${-82 + br}) rotate(${tilt})`}>
          {[-1, 1].map((d) => <circle key={d} cx={d * 21} cy={-15} r={7} fill="#93603c" />)}
          <path d="M-29 2C-32 -34 32 -34 29 2C29 20 14 23 0 23C-14 23 -29 20 -29 2Z" fill="url(#cOtter)" /><path d="M-22 9C-22 -3 -8 -3 0 1C8 -3 22 -3 22 9C22 20 10 21 0 21C-10 21 -22 20 -22 9Z" fill="url(#cCream)" stroke="none" />
          {[-1, 1].map((d) => <Eye key={d} x={d * 11} y={-9} r={big ? 9.4 : 7.6} ry={big ? 10.6 : 8.4} lx={lx * (flip ? -1 : 1)} ly={ly} p={mood === 'awe' ? 0.72 : big ? 0.4 : 0.66} skin="#93603c" lid={mood === 'cross' ? 0.3 : 0} la={mood === 'cross' ? d * -16 : 0} closed={mood === 'joy' ? 1 : blinkOf(t * 1.1 + 1.7)} happy={mood === 'joy'} w="#fffaf0" pc="#231a26" line={INK} brow={mood === 'cross' ? [0.1, d * -20] : big ? [0.35, d * 6] : null} bc="#4a2c1b" />)}
          <path d="M-6.5 -1Q0 -5 6.5 -1Q3 6 0 6Q-3 6 -6.5 -1Z" fill="#2d2028" strokeWidth={2} />
          {say > 0.05 || mood === 'shock' ? <ellipse cy={13} rx={mix(4, 7, say)} ry={mix(5, 8, say)} fill="#6b1f33" strokeWidth={2.4} /> : <path d={mood === 'cross' ? 'M-8 15Q0 9 8 15' : 'M-9 9Q-5 14 0 9Q5 14 9 9'} fill="none" strokeWidth={3} />}
          <path d="M-20 6L-39 2M-20 10L-38 13M20 6L39 2M20 10L38 13" strokeWidth={1.8} opacity={0.7} fill="none" />
          {goggles && <g fill="none"><path d="M-20 -11L-30 -14M20 -11L30 -14" strokeWidth={5} /><path d="M-3 -10H3" strokeWidth={6} />{[-1, 1].map((d) => <g key={d}><circle cx={d * 11.5} cy={-9.5} r={11} fill="#c9f4ff" fillOpacity={0.25} strokeWidth={6.5} /><circle cx={d * 11.5} cy={-9.5} r={11} stroke="#f0453a" strokeWidth={3.6} /></g>)}</g>}
        </g>
      </g>
    </g>
  );
};

/* ---- small actors and props ---- */
/** a snail that faces right. v = how wide its eye stalks open, hide = back in its house */
export const Snail: React.FC<{t: number; x: number; y: number; s?: number; v?: number; hide?: number; flip?: boolean; look?: number}> = ({t, x, y, s = 1, v = 0.3, hide = 0, flip, look = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round" stroke={INK} strokeWidth={3.4}>
    <ellipse cx={4} rx={42} ry={4} fill="#6b5a78" opacity={0.3} stroke="none" />
    {hide < 0.98 && <g transform={`translate(${-hide * 30} 0) scale(${1 - hide * 0.6} ${1 - hide * 0.5})`}>
      <path d={`M-40 0Q-34 -11 -8 -11Q16 -12 22 -26Q34 -36 42 -22Q46 -6 34 0Z`} fill="#f4c58f" />
      {[-1, 1].map((d) => { const g = (90 - 14 - (d < 0 ? v * 74 : 0)) * D, X = 34 + Math.cos(g) * 26, Y = -26 - Math.sin(g) * 26; return <g key={d}><path d={`M34 -26L${X} ${Y}`} strokeWidth={6} /><path d={`M34 -26L${X} ${Y}`} stroke="#f4c58f" strokeWidth={2.4} /><circle cx={X} cy={Y - 3} r={6.4} fill="#fff" strokeWidth={2.6} /><circle cx={X + 1.6 + look} cy={Y - 3} r={3} fill={INK} stroke="none" /></g>; })}
      <path d="M36 -10q5 2 7 -2" fill="none" strokeWidth={2.6} />
    </g>}
    <g transform={`translate(-8 -24) rotate(${sn(t, 1.2) * 2})`}><circle r={22} fill="#ef7f6a" /><path d="M0 0Q8 -8 0 -12Q-13 -12 -13 1Q-11 15 4 14Q18 10 16 -6" fill="none" stroke="#a5402f" strokeWidth={4} /><path d="M-14 -11Q-8 -18 0 -18" stroke="#fff" strokeWidth={3.4} opacity={0.6} fill="none" /></g>
  </g>
);
export const Duck: React.FC<{t: number; x: number; y: number; s?: number; a?: number; flip?: boolean}> = ({x, y, s = 1, a = 0, flip}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={s > 3 ? 1.7 : 3.8} strokeLinejoin="round">
    <path d="M-34 -14Q-46 -34 -30 -30Q-14 -24 0 -28Q34 -26 30 -8Q26 4 -4 4Q-28 4 -34 -14Z" fill="url(#cP1)" /><path d="M-14 -14Q2 -24 12 -10Q2 0 -14 -14Z" fill="#ffd96a" strokeWidth={s > 3 ? 1.4 : 3} /><circle cx={20} cy={-40} r={17} fill="url(#cP1)" /><path d="M34 -42Q50 -42 50 -35Q42 -30 32 -33Z" fill="#f2654e" strokeWidth={s > 3 ? 1.4 : 3} /><circle cx={24} cy={-44} r={4} fill={INK} stroke="none" /><circle cx={25.5} cy={-45.5} r={1.4} fill="#fff" stroke="none" />
  </g>
);
export const Leaf: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeLinejoin="round" strokeLinecap="round"><path d="M0 0V-22" strokeWidth={6} /><path d="M0 0V-22" stroke="#4d9a3f" strokeWidth={3} /><path d="M-24 -21Q-14 -42 8 -40Q26 -36 28 -22Q6 -14 -24 -21Z" fill="#7ac455" strokeWidth={3} /><path d="M-18 -23Q4 -32 24 -24" fill="none" stroke="#3b8b49" strokeWidth={2.4} /></g>
);
const Tower: React.FC<{x: number; w: number; h: number; cone?: number; flag?: string; seed?: number; t: number}> = ({x, w, h, cone = 0, flag, t}) => (
  <g transform={`translate(${x} 0)`}>
    <path d={`M${-w / 2 - 4} 0L${-w / 2 + 3} ${-h}H${w / 2 - 3}L${w / 2 + 4} 0Z`} fill="url(#cSand)" />
    {[-1, 0, 1].map((i) => <rect key={i} x={i * w * 0.36 - w * 0.12} y={-h - w * 0.2} width={w * 0.24} height={w * 0.24} rx={2} fill="#ffe3a4" />)}
    <path d={`M${-w * 0.1} ${-h * 0.58}q${w * 0.1} ${-w * 0.22} ${w * 0.2} 0v${w * 0.22}h${-w * 0.2}Z`} fill="#a8713a" strokeWidth={2.4} />
    {cone > 0 && <><path d={`M${-w * 0.42} ${-h - w * 0.16}L0 ${-h - w * 0.16 - cone}L${w * 0.42} ${-h - w * 0.16}Z`} fill="#fbd592" />{flag && <><path d={`M0 ${-h - w * 0.16 - cone}V${-h - w * 0.16 - cone - 26}`} strokeWidth={3} /><path d={`M0 ${-h - w * 0.16 - cone - 26}q10 ${-3 + sn(t, 0.9) * 3} 22 ${3 + sn(t, 0.9) * 2}q-10 6 -22 10Z`} fill={flag} strokeWidth={2.6} /></>}</>}
  </g>
);
/** 0,0 = the middle of its foot. k: 1 small (90 tall), 2 the wide one with a wall (230 tall), 3 tall, 4 magnificent (330 tall) */
export const Castle: React.FC<{t: number; x: number; y: number; k: 1 | 2 | 3 | 4; s?: number; sx?: number; sy?: number; hole?: number}> = ({t, x, y, k, s = 1, sx = 1, sy = 1, hole = 0}) => {
  const id = React.useId().replace(/\W/g, '');
  const body = (
    <g stroke={INK} strokeWidth={3.8} strokeLinejoin="round">
      {k === 1 && <><Tower t={t} x={0} w={52} h={48} cone={24} flag="#f2654e" /><path d="M-46 2Q-30 -16 0 -12Q32 -16 46 2Z" fill="#f4cb82" strokeWidth={3} /></>}
      {k === 2 && <><Tower t={t} x={-92} w={62} h={150} cone={44} flag="#f2654e" /><Tower t={t} x={92} w={62} h={150} cone={44} flag="#35c4bd" /><path d="M-78 0V-176H78V0Z" fill="url(#cSand)" />{[-3, -2, -1, 0, 1, 2, 3].map((i) => <rect key={i} x={i * 22 - 8} y={-192} width={16} height={20} rx={2} fill="#ffe3a4" strokeWidth={3} />)}<path d="M-66 -150H66M-70 -30H70" stroke="#d9a35a" strokeWidth={3} strokeDasharray="13 8" /></>}
      {k === 3 && <><Tower t={t} x={-62} w={50} h={120} cone={38} /><Tower t={t} x={62} w={50} h={120} cone={38} /><Tower t={t} x={0} w={66} h={200} cone={62} flag="#f2654e" /><path d="M-84 0V-56H84V0Z" fill="url(#cSand)" /><path d="M-16 0V-22Q0 -44 16 -22V0Z" fill="#a8713a" strokeWidth={3} />{[-54, 54].map((q) => <path key={q} d={`M${q - 9} -26q9 -14 18 0q-9 8 -18 0Z`} fill="#ff9fb0" strokeWidth={2.4} />)}</>}
      {k === 4 && <><Tower t={t} x={-150} w={52} h={110} cone={42} flag="#35c4bd" /><Tower t={t} x={150} w={52} h={110} cone={42} flag="#35c4bd" /><Tower t={t} x={-84} w={58} h={178} cone={56} flag="#ffc02e" /><Tower t={t} x={84} w={58} h={178} cone={56} flag="#ffc02e" /><Tower t={t} x={0} w={84} h={250} cone={86} flag="#f2654e" />
        <path d="M-172 0V-62H172V0Z" fill="url(#cSand)" /><path d="M-22 0V-32Q0 -60 22 -32V0Z" fill="#a8713a" strokeWidth={3} />{[-120, -62, 62, 120].map((q, i) => <path key={q} d={`M${q - 11} -30q11 -17 22 0q-11 10 -22 0Z`} fill={i % 2 ? '#ff9fb0' : '#9fe3ee'} strokeWidth={2.6} />)}<path d="M-172 -52H172" stroke="#d9a35a" strokeWidth={3} strokeDasharray="13 8" /></>}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s * sx} ${s * sy})`}>
      {hole > 0 ? <><mask id={'h' + id} maskUnits="userSpaceOnUse" x={-300} y={-420} width={600} height={440}><rect x={-300} y={-420} width={600} height={440} fill="#fff" /><g transform={`translate(0 -14) scale(${0.72 * hole})`}><Shape /></g></mask><g mask={`url(#h${id})`}>{body}</g><g transform={`translate(0 -14) scale(${0.72 * hole})`} opacity={0.9}><g mask="none"><Shape line /></g></g></> : body}
    </g>
  );
};
/** the outline of a sitting buffalo, for the hole she leaves */
const SHAPE = 'M-52 0C-88 -8 -88 -70 -74 -112C-84 -118 -96 -116 -106 -122C-104 -140 -78 -148 -56 -146C-58 -160 -56 -172 -50 -182C-76 -182 -106 -196 -98 -238C-94 -250 -84 -246 -82 -236C-78 -216 -54 -210 -26 -208C-10 -216 10 -216 26 -208C54 -210 78 -216 82 -236C84 -246 94 -250 98 -238C106 -196 76 -182 50 -182C56 -172 58 -160 56 -146C78 -148 104 -140 106 -122C96 -116 84 -118 74 -112C88 -70 88 -8 52 0Z';
const Shape: React.FC<{line?: boolean}> = ({line}) => <path d={SHAPE} fill={line ? 'none' : '#000'} stroke={line ? '#b9803f' : '#000'} strokeWidth={line ? 9 : 0} strokeLinejoin="round" />;
export const Heap: React.FC<{x: number; y: number; w?: number; h?: number}> = ({x, y, w = 260, h = 60}) => (
  <g stroke={INK} strokeWidth={3.8} strokeLinejoin="round"><path d={`M${x - w / 2} ${y}Q${x - w * 0.34} ${y - h * 0.7} ${x - w * 0.14} ${y - h * 0.8}Q${x} ${y - h * 1.25} ${x + w * 0.16} ${y - h * 0.75}Q${x + w * 0.36} ${y - h * 0.6} ${x + w / 2} ${y}Z`} fill="url(#cSand)" /><path d={`M${x - w * 0.2} ${y - h * 0.3}q${w * 0.06} ${-h * 0.2} ${w * 0.12} 0M${x + w * 0.1} ${y - h * 0.25}q${w * 0.05} ${-h * 0.2} ${w * 0.1} 0`} fill="none" stroke="#c98f48" strokeWidth={3.4} /></g>
);
export const Raft: React.FC<{t: number; x: number; y: number; a?: number}> = ({t, x, y, a = 0}) => (
  <g transform={`translate(${x} ${y + sn(t, 3) * 3}) rotate(${a + sn(t, 4) * 0.8})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    {[...Array(7)].map((_, i) => <rect key={i} x={-168 + i * 48} y={-10} width={48} height={24} rx={9} fill="url(#cWood)" />)}<path d="M-166 0H166" stroke="#ffe6b8" strokeWidth={5} strokeDasharray="8 40" />
  </g>
);
/** a crown of water thrown up at x,y. big = how high */
export const Splash: React.FC<{t: number; a: number; x: number; y: number; big?: number; n?: number; d?: number}> = ({t, a, x, y, big = 200, n = 22, d = 0.9}) => {
  const p = (t - a) / d;
  if (p < 0 || p > 1) return null;
  return (
    <g>
      {[-1, -0.55, 0, 0.55, 1].map((q, i) => { const h = big * (1 - Math.abs(q) * 0.4) * Math.sin(Math.min(1, p * 1.25) * Math.PI) * 0.8, w = big * 0.36; return h > 1 && <path key={i} d={`M${x + q * big * 0.4 - w / 2} ${y}Q${x + q * big * (0.4 + p * 0.3)} ${y - h * 1.3} ${x + q * big * (0.5 + p * 0.5) + w * 0.2} ${y - h}Q${x + q * big * 0.5 + w * 0.3} ${y - h * 0.5} ${x + q * big * 0.4 + w / 2} ${y}Z`} fill="#bff2fa" stroke="#4db9d8" strokeWidth={3.5} />; })}
      {[...Array(n)].map((_, i) => { const g = (rnd(i * 3 + a) - 0.5) * 2, vx = g * big * 1.5, vy = big * (2 + rnd(i * 7 + a) * 2.4), q = p * d; return <circle key={i} cx={x + vx * q} cy={y - vy * q + big * 3.4 * q * q} r={(4 + rnd(i) * 7) * (1 - p * 0.5) * cl(big / 160, 0.5, 1.6)} fill="#dcf9ff" stroke="#4db9d8" strokeWidth={2.4} />; })}
    </g>
  );
};
export const Puff: React.FC<{t: number; a: number; x: number; y: number; r?: number; c?: string; n?: number; d?: number}> = ({t, a, x, y, r = 90, c = '#f8dca4', n = 12, d = 0.8}) => {
  const p = (t - a) / d;
  if (p < 0 || p > 1) return null;
  return <g fill={c} stroke="#c9995a" strokeWidth={2.4}>{[...Array(n)].map((_, i) => { const g = rnd(i + a) * Math.PI * 2, q = eo(p) * r * (0.5 + rnd(i * 3)); return <circle key={i} cx={x + Math.cos(g) * q * 1.3} cy={y - Math.abs(Math.sin(g)) * q + p * p * r * 0.5} r={r * 0.24 * (1 - p) * (0.6 + rnd(i * 5))} />; })}</g>;
};
/** a round window that opens on another place */
export const Iris: React.FC<{id: string; x: number; y: number; p: number; c?: string; children: any}> = ({id, x, y, p, c = '#ffffff', children}) =>
  p <= 0 ? null : p >= 1 ? <g>{children}</g> : (
    <g><clipPath id={id}><circle cx={x} cy={y} r={p * 2150} /></clipPath><g clipPath={`url(#${id})`}>{children}</g><circle cx={x} cy={y} r={p * 2150} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 8} /></g>
  );
export {K, pop, bump, eo};
