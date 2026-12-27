// Animals, plants and objects drawn in code. They all share one brown outline with the painted people, light from the upper left.
import React from 'react';
import {blink, cl, mix, rnd, sn} from '@kit';
import {CREAM, INK, fluff, useId} from './cast';
import {Txt, widthOf} from './text';

const J = {strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
type At = {x: number; y: number; s?: number; a?: number};
const T = ({x, y, s = 1, a = 0}: At, flip = false) => `translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`;

/** two round cartoon eyes for animals and things */
export const Eyes: React.FC<{t: number; gap: number; r: number; lx?: number; ly?: number; lid?: number; happy?: boolean; seed?: number; wide?: number; tilt?: number}> = ({t, gap, r, lx = 0, ly = 0, lid = 0, happy, seed = 0, wide = 0, tilt = 0}) => {
  const id = useId(), R = r * (1 + wide * 0.25), q = Math.max(lid, blink(t, seed));
  return <g>{[-1, 1].map((d) => happy ? <path key={d} d={`M${d * gap - r * 0.7} ${r * 0.3}Q${d * gap} ${-r * 0.8} ${d * gap + r * 0.7} ${r * 0.3}`} stroke={INK} strokeWidth={r * 0.32} fill="none" strokeLinecap="round" /> : (
    <g key={d} transform={`translate(${d * gap} 0)`}><clipPath id={id + (d < 0 ? 'l' : 'r')}><circle r={R} /></clipPath><circle r={R} fill="#fffdf4" stroke={INK} strokeWidth={r * 0.24} />
      <g clipPath={`url(#${id}${d < 0 ? 'l' : 'r'})`}><circle cx={lx * R * 0.42} cy={ly * R * 0.42} r={R * 0.52 * (1 - wide * 0.25)} fill="#2a1a16" /><circle cx={lx * R * 0.42 - R * 0.17} cy={ly * R * 0.42 - R * 0.2} r={R * 0.16} fill="#fff" />
        {q > 0.02 && <g transform={`rotate(${tilt * d})`}><rect x={-R * 1.6} y={-R * 2} width={R * 3.2} height={R * (1 + 2 * q)} fill="#b98a5a" stroke={INK} strokeWidth={r * 0.2} /></g>}{q > 0.9 && <path d={`M${-R * 0.72} ${R * 0.12}Q0 ${R * 0.72} ${R * 0.72} ${R * 0.12}`} stroke={INK} strokeWidth={r * 0.26} fill="none" strokeLinecap="round" />}</g></g>
  ))}</g>;
};

/* ---- things he eats ---- */
export const Lump: React.FC<At & {k?: number}> = ({k = 0, ...q}) => (
  <g transform={T(q)} {...J}><path d={['M-34 -8L-14 -32L18 -28L36 -2L22 26L-18 28Z', 'M-32 4L-22 -26L8 -34L34 -12L28 22L-8 30Z', 'M-36 -2L-8 -30L26 -24L32 8L6 30L-26 22Z'][k % 3]} fill="url(#coal)" stroke={INK} strokeWidth={5} /><path d="M-18 -12L-6 -22L10 -18" stroke="#c9c4d8" strokeWidth={5} fill="none" opacity={0.8} /><path d="M-6 6L8 -2L20 8" stroke="#2c2738" strokeWidth={4} fill="none" opacity={0.6} /></g>
);
/** a turned piano leg that can bend like a noodle; from 0,0 down `len`, bend sideways */
export const NoodleLeg: React.FC<At & {t: number; len: number; bend?: number}> = ({t, len, bend = 1, ...q}) => {
  const N = 14, p = (u: number): [number, number] => [Math.sin(u * 5 + t * 13) * 26 * bend * u + u * u * 40, u * len];
  const pts = [...Array(N + 1)].map((_, i) => p(i / N)), line = 'M' + pts.map((o) => o.map((v) => v.toFixed(1)).join(' ')).join('L'), [ex, ey] = p(1);
  const n = Math.max(1, Math.round(len / 46)), bead = [...Array(n)].map((_, i) => ({c: p((i + 0.5) / n), k: i % 2}));
  return len < 4 ? null : (
    <g transform={T(q)} {...J}>
      <path d={line} stroke={INK} strokeWidth={42} fill="none" />{bead.map((b, i) => <ellipse key={i} cx={b.c[0]} cy={b.c[1]} rx={b.k ? 35 : 28} ry={b.k ? 19 : 11} fill={INK} />)}
      <path d={line} stroke="#8a4a2a" strokeWidth={30} fill="none" />{bead.map((b, i) => <ellipse key={i} cx={b.c[0]} cy={b.c[1]} rx={b.k ? 29 : 22} ry={b.k ? 14 : 7} fill={b.k ? '#a45c34' : '#f0bf4c'} />)}
      <path d={line} stroke="#dba072" strokeWidth={6} fill="none" transform="translate(-9 0)" opacity={0.85} />
      <g transform={`translate(${ex} ${ey + 4})`}><path d="M-26 -14H26L20 12H-20Z" fill="url(#brass)" stroke={INK} strokeWidth={5} /><circle cy={26} r={19} fill="url(#brassG)" stroke={INK} strokeWidth={6} /><circle cy={26} r={5} fill={INK} /></g>
    </g>
  );
};
export const Piano: React.FC<At & {t?: number; play?: boolean}> = ({t = 0, play, ...q}) => (
  <g transform={T(q)} {...J}>
    {[-150, 20, 178].map((x) => <g key={x}><path d={`M${x - 20} -110H${x + 20}L${x + 11} -14H${x - 11}Z`} fill="url(#walnut)" stroke={INK} strokeWidth={6} /><circle cx={x} cy={-9} r={11} fill="url(#brassG)" stroke={INK} strokeWidth={5} /></g>)}
    <path d="M-150 -196L-60 -420Q110 -440 226 -330L214 -196Z" fill="url(#walnut)" stroke={INK} strokeWidth={7} /><path d="M-122 -210L-46 -396Q90 -412 190 -330" fill="none" stroke="#d99a68" strokeWidth={6} opacity={0.7} />
    <path d="M150 -206L96 -372" stroke={INK} strokeWidth={9} />
    <path d="M-216 -204Q-216 -214 -204 -214H214Q250 -204 248 -158Q246 -102 206 -100H-200Q-216 -100 -216 -112Z" fill="url(#walnut)" stroke={INK} strokeWidth={7} />
    <path d="M-196 -198H196Q222 -192 226 -166" stroke="#e0a675" strokeWidth={7} fill="none" opacity={0.75} />
    <rect x={-246} y={-184} width={170} height={36} rx={5} fill="#fffdf4" stroke={INK} strokeWidth={5} />
    {[...Array(8)].map((_, i) => <g key={i}><path d={`M${-226 + i * 20} -184V-148`} stroke={INK} strokeWidth={3} />{i % 4 !== 3 && <rect x={-231 + i * 20} y={-184 + (play && Math.sin(t * 16 + i * 2) > 0.5 ? 5 : 0)} width={11} height={20} fill="#2c2030" />}</g>)}
  </g>
);
export const Door: React.FC<At> = (q) => (
  <g transform={T(q)} {...J}><rect x={-78} y={-330} width={156} height={330} rx={8} fill="url(#hull)" stroke={INK} strokeWidth={7} /><path d="M-52 -302H52V-168H-52ZM-52 -140H52V-26H-52Z" fill="none" stroke="#d9a53c" strokeWidth={7} /><rect x={-42} y={-292} width={84} height={114} rx={4} fill="#a9dcf0" stroke="#d9a53c" strokeWidth={5} /><path d="M-30 -210L20 -280" stroke="#fff" strokeWidth={9} opacity={0.8} /><circle cx={56} cy={-156} r={10} fill="url(#brassG)" stroke={INK} strokeWidth={4} /></g>
);
export const Chair: React.FC<At> = (q) => (
  <g transform={T(q)} {...J}><path d="M-52 -96L-62 0M52 -96L62 0M-34 -96L-38 -20M34 -96L38 -20" stroke={INK} strokeWidth={17} /><path d="M-52 -96L-62 0M52 -96L62 0M-34 -96L-38 -20M34 -96L38 -20" stroke="#e8b84a" strokeWidth={9} /><path d="M-58 -118Q-76 -238 0 -250Q76 -238 58 -118Z" fill="url(#brass)" stroke={INK} strokeWidth={6} /><path d="M-40 -128Q-52 -218 0 -228Q52 -218 40 -128Z" fill="url(#red)" stroke={INK} strokeWidth={4} /><rect x={-68} y={-126} width={136} height={34} rx={15} fill="url(#red)" stroke={INK} strokeWidth={6} /><path d="M-52 -116H40" stroke="#ffc0ae" strokeWidth={6} /></g>
);
export const Sheet: React.FC<At> = (q) => (
  <g transform={T(q)} {...J}><path d="M-50 -64Q-10 -74 50 -62L46 62Q4 52 -48 66Z" fill="#fffdf4" stroke={INK} strokeWidth={5} />{[-36, 4, 40].map((y) => <g key={y} stroke="#8a6a4a" strokeWidth={2.5}>{[-7, 0, 7].map((k) => <path key={k} d={`M-38 ${y + k}Q0 ${y + k - 5} 38 ${y + k}`} fill="none" />)}</g>)}{[[-22, -32], [6, -40], [24, 2], [-14, 8], [2, 42], [26, 36]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={6} ry={4.5} fill={INK} /><path d={`M${x + 5} ${y}v-20`} stroke={INK} strokeWidth={3} /></g>)}</g>
);

/* ---- the engine room ---- */
/** a ship's bell on a bracket. x,y = where it hangs; swing in degrees; the rope ends at 0,300 */
export const Bell: React.FC<At & {swing?: number; pull?: number; rope?: number}> = ({swing = 0, pull = 0, rope = 170, ...q}) => (
  <g transform={T(q)} {...J}>
    <path d="M-64 -16H64V4H-64Z" fill="url(#brass)" stroke={INK} strokeWidth={6} />
    <g transform={`rotate(${swing})`}>
      <path d={`M0 128V${rope + 40 + pull}`} stroke={INK} strokeWidth={15} /><path d={`M0 128V${rope + 40 + pull}`} stroke="#fff3d3" strokeWidth={7} strokeDasharray="12 5" /><path d={`M-13 ${rope + 36 + pull}H13L18 ${rope + 78 + pull}H-18Z`} fill="url(#red)" stroke={INK} strokeWidth={5} />
      <g transform={`rotate(${-swing * 0.6} 0 40)`}><circle cy={136} r={17} fill="url(#iron)" stroke={INK} strokeWidth={5} /></g>
      <path d="M-20 6H20V26H-20Z" fill="url(#brass)" stroke={INK} strokeWidth={6} />
      <path d="M-46 32Q0 8 46 32Q54 92 82 118Q86 130 74 130H-74Q-86 130 -82 118Q-54 92 -46 32Z" fill="url(#brassG)" stroke={INK} strokeWidth={7} /><path d="M-50 100H50" stroke="#b97d24" strokeWidth={7} /><path d="M-26 40Q-32 78 -46 98" stroke="#fffbe0" strokeWidth={10} fill="none" />
    </g>
  </g>
);
/** a sack with the word on it. full 0..1 */
export const Sack: React.FC<At & {full?: number; word?: string; empty?: boolean}> = ({full = 1, word = 'Coal', empty, ...q}) => {
  const h = mix(86, 210, full), w = mix(118, 104, full);
  return (
    <g transform={T(q)} {...J}>
      {full > 0.3 && !empty && <g transform={`translate(0 ${-h})`}>{[[-46, 6, 0], [0, -14, 1], [46, 4, 2], [-22, 10, 1], [26, 12, 0]].map(([x, y, k], i) => <Lump key={i} x={x} y={y} s={0.9} k={k} a={i * 40} />)}</g>}
      <path d={`M${-w + 24} ${-h + 4}Q0 ${-h + 26} ${w - 24} ${-h + 4}Q${w + 10} ${-h * 0.5} ${w} -8Q0 10 ${-w} -8Q${-w - 10} ${-h * 0.5} ${-w + 24} ${-h + 4}Z`} fill="url(#sack)" stroke={INK} strokeWidth={7} />
      <path d={`M${-w + 20} ${-h + 8}Q0 ${-h + 34} ${w - 20} ${-h + 8}`} stroke={INK} strokeWidth={17} fill="none" /><path d={`M${-w + 20} ${-h + 8}Q0 ${-h + 34} ${w - 20} ${-h + 8}`} stroke="#f3dcae" strokeWidth={9} fill="none" />
      <path d={`M${-w + 16} -30Q${-w + 4} ${-h * 0.5} ${-w + 34} ${-h * 0.8}`} stroke="#fbe6bb" strokeWidth={8} fill="none" opacity={0.7} />
      <Txt x={0} y={-h * 0.4 + 18} s={mix(52, 62, full)} c={INK}>{word}</Txt>
    </g>
  );
};
/** a steel drum; level 0..1 = how full, seen through a window */
export const Drum: React.FC<At & {level?: number; word: string}> = ({level = 1, word, ...q}) => (
  <g transform={T(q)} {...J}><path d="M-150 -262V-16Q0 22 150 -16V-262Z" fill="url(#red)" stroke={INK} strokeWidth={7} /><ellipse cy={-262} rx={150} ry={29} fill="#ffb09c" stroke={INK} strokeWidth={7} /><ellipse cx={-44} cy={-264} rx={24} ry={8} fill={INK} />
    {[-204, -66].map((y) => <path key={y} d={`M-150 ${y}Q0 ${y + 38} 150 ${y}`} stroke={INK} strokeWidth={13} fill="none" />)}{[-204, -66].map((y) => <path key={y} d={`M-147 ${y}Q0 ${y + 38} 147 ${y}`} stroke="#ff9c84" strokeWidth={5} fill="none" />)}
    <path d="M-134 -236V-206M-134 -178V-74M-134 -44V-24" stroke="#ffd0c2" strokeWidth={9} opacity={0.7} />
    <Txt x={0} y={-108} s={48} c={CREAM}>{word}</Txt>
    <g transform="translate(112 -36)"><circle r={20} fill="#fffbea" stroke={INK} strokeWidth={5} /><path d="M0 0V-14" stroke="#e4583f" strokeWidth={5} transform={`rotate(${mix(-120, 60, level)})`} /></g></g>
);
/** a gas cylinder; level as on the drum */
export const Cylinder: React.FC<At & {level?: number; words: [string, string]}> = ({level = 1, words, ...q}) => (
  <g transform={T(q)} {...J}><rect x={-26} y={-352} width={52} height={40} rx={8} fill="url(#brass)" stroke={INK} strokeWidth={6} /><path d="M-46 -362H46" stroke={INK} strokeWidth={20} /><path d="M-46 -362H46" stroke="#e4583f" strokeWidth={10} /><path d="M-122 -10V-236Q-122 -318 0 -322Q122 -318 122 -236V-10Q0 18 -122 -10Z" fill="url(#gas)" stroke={INK} strokeWidth={7} /><path d="M-104 -28V-232Q-100 -284 -40 -298" stroke="#e6fbff" strokeWidth={12} fill="none" opacity={0.8} /><path d="M-121 -60Q0 -34 121 -60" stroke={INK} strokeWidth={5} fill="none" />
    <Txt x={0} y={-176} s={48} c="#fffef8">{words[0]}</Txt><Txt x={0} y={-118} s={48} c="#fffef8">{words[1]}</Txt>
    <g transform="translate(0 -262)"><circle r={24} fill="#fffbea" stroke={INK} strokeWidth={5} /><path d="M0 0V-16" stroke="#e4583f" strokeWidth={5} transform={`rotate(${mix(-120, 60, level)})`} /></g></g>
);
/** an open wooden crate, painted. The front board hides what stands in it */
export const Crate: React.FC<At & {w: number; h?: number; word: string; ts?: number; part?: 'back' | 'front'}> = ({w, h = 150, word, ts = 80, part, ...q}) => (
  <g transform={T(q)} {...J}>
    {part !== 'front' && <path d={`M${-w / 2 + 24} ${-h - 46}H${w / 2 - 24}V-20H${-w / 2 + 24}Z`} fill="#7c4a22" stroke={INK} strokeWidth={6} />}
    {part !== 'back' && <g><rect x={-w / 2} y={-h} width={w} height={h} rx={8} fill="url(#wood)" stroke={INK} strokeWidth={7} /><path d={`M${-w / 2 + 6} ${-h / 2}H${w / 2 - 6}`} stroke="#7c4a22" strokeWidth={4} opacity={0.45} /><path d={`M${-w / 2 + 60} ${-h + 18}q90 8 170 0M${w / 2 - 240} ${-h * 0.2}q90 -8 180 2`} stroke="#7c4a22" strokeWidth={4} fill="none" opacity={0.5} /><path d={`M${-w / 2 + 12} ${-h + 11}H${w / 2 - 12}`} stroke="#ffd59a" strokeWidth={6} opacity={0.8} />
      {[-1, 1].map((d) => <g key={d}><rect x={d * (w / 2 - 22) - 24} y={-h - 8} width={48} height={h + 16} rx={6} fill="url(#wood)" stroke={INK} strokeWidth={6} />{[-h + 16, -20].map((y) => <circle key={y} cx={d * (w / 2 - 22)} cy={y} r={6} fill="#fff0ae" stroke={INK} strokeWidth={3} />)}</g>)}
      <Txt x={0} y={-h / 2 + ts * 0.37 + 3} s={ts} c="#ffdca4">{word}</Txt><Txt x={0} y={-h / 2 + ts * 0.37} s={ts} c="#4a2410">{word}</Txt></g>}
  </g>
);
/** a sand-glass; run 0..1 = how much sand has fallen; turn in degrees */
export const Sandglass: React.FC<At & {t: number; run: number; turn?: number; slow?: boolean}> = ({t, run, turn = 0, slow, ...q}) => {
  const id = useId(), k = cl(run);
  return (
    <g transform={T(q)} {...J}><g transform={`rotate(${turn})`}>
      <path d="M-62 -112H62Q62 -40 10 0Q62 40 62 112H-62Q-62 40 -10 0Q-62 -40 -62 -112Z" fill="#e6f8ff" stroke={INK} strokeWidth={6} />
      <clipPath id={id}><path d="M-57 -108H57Q57 -40 7 0Q57 40 57 108H-57Q-57 40 -7 0Q-57 -40 -57 -108Z" /></clipPath>
      <g clipPath={`url(#${id})`}><path d={`M-70 ${mix(-92, 0, k)}Q0 ${mix(-92, 0, k) + 14 * k} 70 ${mix(-92, 0, k)}V4H-70Z`} fill="#ffc44a" /><path d={`M-90 112Q0 ${mix(112, -10, k)} 90 112Z`} fill="#ffc44a" stroke="#d98f22" strokeWidth={3} />{!slow && k > 0 && k < 1 && <path d="M0 -4V100" stroke="#ffc44a" strokeWidth={7} />}{slow && <circle cy={((t * 60) % 90) + 6} r={5} fill="#d98f22" />}</g>
      <path d="M-42 -96Q-44 -44 -14 -14" stroke="#fff" strokeWidth={8} fill="none" />
      {[-1, 1].map((d) => <rect key={d} x={-82} y={d * 122 - 14} width={164} height={28} rx={9} fill="url(#wood)" stroke={INK} strokeWidth={6} />)}{[-1, 1].map((d) => <path key={d} d={`M${d * 72} -108V108`} stroke={INK} strokeWidth={14} />)}{[-1, 1].map((d) => <path key={d} d={`M${d * 72} -106V106`} stroke="#e8b84a" strokeWidth={6} />)}
    </g></g>
  );
};
/** the same spoon in two materials: from the tip of the handle at 0,0 up to the bowl */
export const Spoon: React.FC<At & {kind: 'wood' | 'plastic'}> = ({kind, ...q}) => {
  const d = 'M-15 -8Q-10 -150 -13 -258Q-66 -290 -64 -362Q-58 -446 0 -448Q58 -446 64 -362Q66 -290 13 -258Q10 -150 15 -8Q0 10 -15 -8Z';
  return <g transform={T(q)} {...J}><path d={d} fill={`url(#${kind})`} stroke={INK} strokeWidth={7} /><path d="M-42 -362Q-38 -424 0 -426Q38 -424 42 -362Q40 -300 0 -292Q-40 -300 -42 -362Z" fill={kind === 'wood' ? '#a86a30' : '#c22d5a'} opacity={0.5} />{kind === 'wood' ? <path d="M-4 -20Q2 -130 -4 -250M5 -60Q8 -150 4 -230M-24 -330Q-30 -370 -16 -400M8 -320Q20 -360 10 -404" stroke="#8a5424" strokeWidth={4} fill="none" opacity={0.8} /> : <path d="M-6 -30Q-3 -140 -6 -240M-34 -340Q-36 -392 -12 -410" stroke="#fff" strokeWidth={9} fill="none" opacity={0.85} />}</g>;
};
export const Spanner: React.FC<At> = (q) => (
  <g transform={T(q)} {...J}><path d="M-13 0V-190Q-50 -210 -44 -262L-16 -232H14L42 -262Q50 -210 13 -190V0Q0 14 -13 0Z" fill="url(#brass)" stroke={INK} strokeWidth={6} /></g>
);
export const Shovel: React.FC<At> = (q) => (
  <g transform={T(q)} {...J}><path d="M0 0V-190" stroke={INK} strokeWidth={22} /><path d="M0 0V-190" stroke="#d99a56" strokeWidth={12} /><path d="M-30 6H30" stroke={INK} strokeWidth={22} /><path d="M-30 6H30" stroke="#e4583f" strokeWidth={12} /><path d="M-48 -184H48V-270Q30 -306 0 -316Q-30 -306 -48 -270Z" fill="url(#iron)" stroke={INK} strokeWidth={6} /><path d="M-30 -200V-262" stroke="#c9c7d6" strokeWidth={8} /></g>
);

/* ---- animals ---- */
/** crawls to the right. x,y = the ground under its middle; wave 0..1; spin = turns of the shell; stretch 0..1 */
export const Snail: React.FC<At & {t: number; wave?: number; spin?: number; lx?: number; crawl?: number; flip?: boolean; happy?: boolean; ly?: number}> = ({t, wave = 0, spin = 0, lx = 0.5, ly = 0, crawl = 0, flip, happy, ...q}) => {
  const st = 1 + crawl * 0.07 * Math.sin(t * 13), c = spin ? Math.cos(spin * Math.PI * 2) : 1, stalk = (d: number) => [96 + d * 20 + sn(t, 1.9, d * 0.2) * 3, -138 + (d > 0 ? 6 : 0)];
  return (
    <g transform={T(q, flip)} {...J}><g transform={`scale(${st} ${2 - st})`}>
      <path d="M-128 -2Q-70 -36 -10 -34Q50 -30 56 -78Q66 -112 98 -108Q134 -100 126 -60Q116 -4 66 0Q-30 6 -128 -2Z" fill="url(#slug)" stroke={INK} strokeWidth={6} />
      {[-1, 1].map((d) => { const [X, Y] = stalk(d); return <g key={d}><path d={`M${92 + d * 10} -100L${X} ${Y + 14}`} stroke={INK} strokeWidth={14} /><path d={`M${92 + d * 10} -100L${X} ${Y + 14}`} stroke="#d8cf78" strokeWidth={6} /><circle cx={X} cy={Y} r={15} fill="#fffdf4" stroke={INK} strokeWidth={4.5} />{happy ? <path d={`M${X - 8} ${Y + 3}q8 -11 16 0`} stroke={INK} strokeWidth={4} fill="none" /> : <circle cx={X + lx * 6} cy={Y + ly * 6} r={7} fill="#2a1a16" />}</g>; })}
      <path d="M88 -58Q104 -44 118 -62" stroke={INK} strokeWidth={5} fill="none" /><ellipse cx={82} cy={-70} rx={9} ry={6} fill="#f08a6a" opacity={0.7} />
      <g transform={`translate(-24 -84) scale(${Math.abs(c) < 0.12 ? 0.12 : c} 1)`}><circle r={68} fill="url(#shell)" stroke={INK} strokeWidth={7} /><path d="M52 12Q40 58 -8 50Q-52 38 -44 -8Q-34 -46 4 -42Q38 -34 32 4Q24 30 -2 24Q-22 16 -16 -4Q-8 -18 6 -10" stroke={INK} strokeWidth={7} fill="none" /><path d="M-46 -30Q-32 -54 -4 -58" stroke="#fff3d6" strokeWidth={9} fill="none" /></g>
      {wave > 0.02 && <g transform={`translate(66 -44) rotate(${-34 + Math.sin(t * 15) * 24 * wave}) scale(${wave})`}><path d="M0 0L6 -54" stroke={INK} strokeWidth={19} /><path d="M0 0L6 -54" stroke="#d8cf78" strokeWidth={10} /><circle cx={7} cy={-62} r={17} fill="#f0e78f" stroke={INK} strokeWidth={5} /></g>}
    </g></g>
  );
};
/** sits facing right, feet at x,y. ring = the smoke ring round its neck 0..1, flap 0..1, up = feathers held up as fingers */
export const Gull: React.FC<At & {t: number; ring?: number; flap?: number; lx?: number; ly?: number; lid?: number; wide?: number; flip?: boolean; up?: number; children?: React.ReactNode}> = ({t, ring = 0, flap = 0, lx = 0, ly = 0, lid = 0, wide = 0, flip, up = 0, children, ...q}) => {
  const f = Math.sin(t * 17) * 46 * flap;
  return (
    <g transform={T(q, flip)} {...J}>
      {flap < 0.5 && <path d="M-16 -26V0M14 -26V0M-28 2H-6M2 2H26" stroke="#f0902e" strokeWidth={8} />}
      <path d="M-128 -58L-60 -84Q-30 -122 22 -116Q70 -104 62 -58Q44 -18 -10 -20Q-62 -22 -128 -58Z" fill="url(#white)" stroke={INK} strokeWidth={6} />
      {flap > 0.02 && <path d={`M-10 -96Q${-60} ${-150 - f} ${-130} ${-150 - f * 1.6}Q${-90} ${-80 - f * 0.4} 6 -66Z`} fill="#b9c9d8" stroke={INK} strokeWidth={6} />}
      <path d="M30 -104Q20 -186 74 -190Q128 -186 118 -132Q108 -92 62 -80Z" fill="url(#white)" stroke={INK} strokeWidth={6} />
      <path d="M110 -150Q152 -150 160 -132Q150 -122 112 -124Z" fill="#ffb52e" stroke={INK} strokeWidth={5} /><path d="M114 -136H150" stroke={INK} strokeWidth={4} />
      <g transform="translate(84 -152)"><Eyes t={t} gap={15} r={14} lx={lx} ly={ly} lid={lid} wide={wide} seed={0.8} /></g>
      {flap < 0.5 && <path d="M-84 -66Q-40 -106 20 -84Q10 -44 -40 -42Q-66 -46 -84 -66Z" fill="#b9c9d8" stroke={INK} strokeWidth={5} />}
      {up > 0 && [...Array(up)].map((_, i) => <path key={i} d="M0 0Q-11 -40 0 -78Q11 -40 0 0Z" transform={`translate(-6 -84) rotate(${(i - (up - 1) / 2) * 24 - 8})`} fill="#dbe6ef" stroke={INK} strokeWidth={5} />)}
      {ring > 0 && <g transform={`translate(66 -100) scale(${ring}) rotate(12)`}><ellipse rx={56} ry={22} fill="none" stroke={INK} strokeWidth={37} /><ellipse rx={56} ry={22} fill="none" stroke="#c3bccb" strokeWidth={27} /><path d="M-50 -8Q0 -34 50 -8" stroke="#eeeaf2" strokeWidth={9} fill="none" /></g>}
      {children}
    </g>
  );
};
export const Fish: React.FC<At & {t: number; flip?: boolean; c?: string; lx?: number}> = ({t, flip, c = '#ffb13c', lx = 0.4, ...q}) => (
  <g transform={T(q, flip)} {...J}><path d={`M-52 0L-104 ${-34 + sn(t, 0.5) * 14}Q-88 0 -104 ${34 + sn(t, 0.5) * 14}Z`} fill="#f0803a" stroke={INK} strokeWidth={6} /><path d="M-70 0Q-20 -58 50 -36Q84 -16 82 4Q70 40 10 42Q-40 38 -70 0Z" fill={c} stroke={INK} strokeWidth={6} /><path d="M-6 -38Q-14 -4 -4 38M-34 -26Q-40 0 -32 24" stroke="#fff6d8" strokeWidth={9} fill="none" /><circle cx={46} cy={-10} r={15} fill="#fffdf4" stroke={INK} strokeWidth={4} /><circle cx={46 + lx * 6} cy={-9} r={7} fill="#2a1a16" /><path d="M66 14q8 2 12 -4" stroke={INK} strokeWidth={4.5} fill="none" /></g>
);
/** the anchor: proud, in a red tie. x,y = the ring on top */
export const Anchor: React.FC<At & {t: number; feel?: 'proud' | 'happy'; lx?: number; ly?: number; tie?: number}> = ({t, feel = 'proud', lx = 0, ly = 0, tie = 0, ...q}) => (
  <g transform={T(q)} {...J}>
    {[INK, '#6d6a7c'].map((c, i) => <path key={i} d="M0 60V440M-190 270Q-170 440 0 452Q170 440 190 270M-96 118H96" stroke={c} strokeWidth={i ? 40 : 56} fill="none" />)}
    {[-1, 1].map((d) => <path key={d} d={`M${d * 190} 214L${d * 238} 306L${d * 142} 306Z`} fill="url(#iron)" stroke={INK} strokeWidth={8} />)}
    <path d="M-12 200V420M-176 300Q-150 420 -20 436" stroke="#b9b6c8" strokeWidth={10} fill="none" opacity={0.7} />
    <circle cy={24} r={34} fill="none" stroke={INK} strokeWidth={26} /><circle cy={24} r={34} fill="none" stroke="#8d8a99" strokeWidth={12} />
    <ellipse cy={166} rx={92} ry={84} fill="url(#iron)" stroke={INK} strokeWidth={8} /><path d="M-60 124Q-40 98 -8 96" stroke="#d6d4e0" strokeWidth={11} fill="none" />
    <g transform="translate(0 154)"><Eyes t={t} gap={34} r={24} lx={lx} ly={ly} lid={feel === 'proud' ? 0.32 : 0.05} seed={0.3} /></g>
    <path d={feel === 'proud' ? 'M-22 206Q4 218 28 200' : 'M-28 198Q0 230 28 198Z'} stroke={INK} strokeWidth={8} fill={feel === 'proud' ? 'none' : '#7a2430'} />
    <g transform={`translate(0 250) rotate(${tie})`}><path d="M-15 24L-36 150L0 188L36 150L15 24Z" fill="url(#red)" stroke={INK} strokeWidth={7} /><path d="M-24 70L20 96M-30 108L28 138" stroke="#ffd34d" strokeWidth={9} /><path d="M-24 -8H24L14 30H-14Z" fill="#f2705c" stroke={INK} strokeWidth={7} /></g>
    <path d="M-60 236L-10 252L-44 282ZM60 236L10 252L44 282Z" fill="#fffdf4" stroke={INK} strokeWidth={6} />
  </g>
);

/* ---- plants ---- */
/** a tree with a face. lift 0..1 = it holds up its roots like a skirt; fear 0..1 */
export const Tree: React.FC<At & {t: number; c?: string; seed?: number; lift?: number; fear?: number; lx?: number; ly?: number; step?: number; happy?: boolean; blank?: boolean}> = ({t, c = 'leafA', seed = 0, lift = 0, fear = 0, lx = 0, ly = 0, step = 0, happy, blank, ...q}) => (
  <g transform={T(q)} {...J}>
    <ellipse cy={4} rx={86} ry={13} fill="#3f6a3a" opacity={0.3} />
    {lift > 0.02 && [-1, 1].map((d) => <g key={d} transform={`translate(${d * 20} ${-Math.max(0, Math.sin(step * Math.PI * 2 + (d > 0 ? Math.PI : 0))) * 24})`}><path d={`M0 -40V-8`} stroke={INK} strokeWidth={20} /><path d="M0 -40V-8" stroke="#d9a877" strokeWidth={11} /><path d="M-14 0Q-14 -16 4 -16Q24 -14 24 0Z" fill="#d9a877" stroke={INK} strokeWidth={5} /></g>)}
    <g transform={`translate(0 ${-34 * lift}) rotate(${sn(t, 3.4 + rnd(seed), rnd(seed * 3)) * 1.6 + fear * Math.sin(t * 40) * 1.2})`}>
      <path d={`M-20 -190L-24 -52Q-34 -22 ${-62 - 12 * lift} 0Q-34 ${-10 + 4 * lift} -22 0Q0 ${-12 + 6 * lift} 22 0Q38 ${-10 + 4 * lift} ${62 + 12 * lift} 0Q34 -22 24 -52L20 -190Z`} fill="url(#bark)" stroke={INK} strokeWidth={6} /><path d="M-8 -150Q-12 -90 -14 -40M8 -120Q8 -70 14 -36" stroke="#75482a" strokeWidth={4} fill="none" opacity={0.7} />
      {lift > 0.02 && [-1, 1].map((d) => <g key={d}><path d={`M${d * 22} -128Q${d * 88} -96 ${d * 62} -22`} stroke={INK} strokeWidth={17} fill="none" /><path d={`M${d * 22} -128Q${d * 88} -96 ${d * 62} -22`} stroke="#b57f50" strokeWidth={8} fill="none" /></g>)}
      <path d={fluff(102, 10, t, seed, 0.27, 1.12, 1)} transform="translate(0 -262)" fill={`url(#${c})`} stroke={INK} strokeWidth={7} />
      <path d="M-74 -308Q-54 -344 -14 -350M-88 -256Q-90 -276 -84 -288" stroke="#fbffd8" strokeWidth={10} fill="none" opacity={0.7} />
      {!blank && <g transform="translate(0 -266)"><Eyes t={t} gap={27} r={20} lx={lx} ly={ly} wide={fear} happy={happy} seed={rnd(seed) * 3} />{fear > 0.4 ? <ellipse cy={42} rx={11} ry={14} fill="#5a2230" stroke={INK} strokeWidth={4} /> : <path d="M-16 34Q0 50 16 34" stroke={INK} strokeWidth={6} fill="none" />}<ellipse cx={-52} cy={20} rx={11} ry={7} fill="#f08a6a" opacity={0.6} /><ellipse cx={52} cy={20} rx={11} ry={7} fill="#f08a6a" opacity={0.6} /></g>}
    </g>
  </g>
);
export const Stump: React.FC<At> = (q) => <g transform={T(q)} {...J}><path d="M-44 -46L-50 -10Q-60 0 -78 4H78Q60 0 50 -10L44 -46Z" fill="url(#bark)" stroke={INK} strokeWidth={6} /><ellipse cy={-46} rx={44} ry={15} fill="#f0cd98" stroke={INK} strokeWidth={6} /><ellipse cy={-46} rx={22} ry={7} fill="none" stroke="#b98a5a" strokeWidth={4} /></g>;
/** grow 0..1: two seed leaves first, then a third and a fourth */
export const Seedling: React.FC<At & {t: number; grow: number; face?: 'happy' | 'shock' | null; lx?: number; ly?: number}> = ({t, grow, face, lx = 0, ly = 0, ...q}) => {
  const h = mix(46, 150, grow), leaf = (k: number, a: number, y: number, c: string) => k <= 0 ? null : <path d="M0 0Q18 -46 70 -44Q66 4 0 0Z" transform={`translate(0 ${y}) scale(${a * k} ${k})`} fill={`url(#${c})`} stroke={INK} strokeWidth={5} />;
  return <g transform={T(q)} {...J}><g transform={`rotate(${sn(t, 2.7) * 3})`}><path d={`M0 0Q6 ${-h / 2} 0 ${-h}`} stroke={INK} strokeWidth={16} fill="none" /><path d={`M0 0Q6 ${-h / 2} 0 ${-h}`} stroke="#7cc04c" strokeWidth={8} fill="none" />{leaf(cl(grow * 3 - 0.7), -1, -h * 0.45, 'leafB')}{leaf(cl(grow * 3 - 1.8), 1, -h * 0.6, 'leafB')}{leaf(1, 1, -h, 'leafA')}{leaf(1, -1, -h, 'leafA')}{face && <g transform={`translate(0 ${-h - 4})`}><circle r={30} fill="url(#leafC)" stroke={INK} strokeWidth={5} /><g transform="translate(0 -5)"><Eyes t={t} gap={11} r={9} lx={lx} ly={ly} wide={face === 'shock' ? 1 : 0} seed={1} /></g>{face === 'shock' ? <ellipse cy={14} rx={5} ry={7} fill="#5a2230" /> : <path d="M-8 11Q0 19 8 11" stroke={INK} strokeWidth={4} fill="none" />}</g>}</g></g>;
};
/** the wind: a swirl with a cheeky face. blow 0..1, tired 0..1, sniff = cheeks fill */
export const Wind: React.FC<At & {t: number; blow?: number; tired?: number; puff?: number; lx?: number; ly?: number; wink?: boolean; flip?: boolean; o?: number}> = ({t, blow = 0, tired = 0, puff = 0, lx = 0.3, ly = 0, wink, flip, o = 1, ...q}) => (
  <g transform={T(q, flip)} opacity={o} {...J}>
    {[INK, '#e9f9ff'].map((c, k) => <g key={k} fill="none" stroke={k ? c : '#3f86b4'} strokeWidth={k ? 13 : 23}>{[0, 1, 2].map((i) => { const w = sn(t, 1.7, i * 0.3) * 12; return <path key={i} d={[`M-90 40Q-190 ${70 + w} -300 ${30 + w}Q-372 ${0 + w} -346 ${-52 + w}Q-316 ${-86 + w} -286 ${-50 + w}`, `M-96 0Q-220 ${-20 + w} -300 ${-104 + w}Q-330 ${-150 + w} -290 ${-172 + w}Q-250 ${-172 + w} -256 ${-134 + w}`, `M-70 74Q-150 ${128 + w} -240 ${112 + w}Q-290 ${104 + w} -286 ${146 + w}Q-262 ${168 + w} -242 ${146 + w}`][i]} />; })}</g>)}
    <path d={fluff(116, 10, t * 1.6, 4, 0.25, 1.06, 0.95)} fill="url(#wind)" stroke="#3f86b4" strokeWidth={8} />
    <path d="M-20 -118Q-6 -178 44 -160Q70 -136 40 -124" stroke="#3f86b4" strokeWidth={19} fill="none" /><path d="M-20 -118Q-6 -178 44 -160Q70 -136 40 -124" stroke="#e9f9ff" strokeWidth={9} fill="none" />
    <g transform="translate(18 -26)">{wink ? <g stroke={INK} strokeWidth={8} fill="none"><circle cx={-32} r={23} fill="#fffdf4" strokeWidth={5} /><circle cx={-28} r={12} fill={INK} stroke="none" /><path d="M14 2Q32 -14 52 2" /></g> : <Eyes t={t} gap={32} r={23} lx={lx} ly={ly} lid={tired * 0.55} seed={2.2} />}
      <path d={`M-60 ${-40 + tired * 8}Q-34 ${-58 + tired * 14} -10 ${-40 - tired * 6}M12 ${-40 - tired * 6}Q36 ${-58 + tired * 14} 60 ${-40 + tired * 8}`} stroke="#3f86b4" strokeWidth={9} fill="none" /></g>
    {[-1, 1].map((d) => <circle key={d} cx={18 + d * 64} cy={26} r={20 + puff * 24} fill="#ff9d9d" opacity={0.5 + 0.2 * puff} />)}
    {blow > 0.1 || puff > 0.3 ? <ellipse cx={20} cy={44} rx={16 + blow * 6} ry={13 + blow * 12} fill="#4a5a8a" stroke={INK} strokeWidth={6} /> : tired > 0.3 ? <path d={`M-4 52Q20 ${30} 44 52Q36 ${74 + sn(t, 0.5) * 6} 20 ${76 + sn(t, 0.5) * 6}Q4 72 -4 52Z`} fill="#e8687a" stroke={INK} strokeWidth={6} /> : <path d="M-14 38Q20 78 56 34Q24 52 -14 38Z" fill="#7a3040" stroke={INK} strokeWidth={6} />}
    {blow > 0.05 && [0, 1, 2, 3].map((i) => { const p = (t * 2.6 + i / 4) % 1; return <path key={i} d={`M${60 + p * 260} ${44 + (i - 1.5) * 44 * (0.4 + p)}q40 -14 90 0`} stroke="#ffffff" strokeWidth={11} fill="none" opacity={blow * Math.sin(p * 3.14)} />; })}
  </g>
);

/* ---- under the ground ---- */
/** a lump of coal, asleep in a nightcap */
export const Coaly: React.FC<At & {t: number; wake?: number; talk?: number; parcel?: number; lx?: number; ly?: number; wave?: number; arms?: boolean}> = ({t, wake = 0, talk = 0, parcel = 0, lx = 0, ly = 0, wave = 0, arms = true, ...q}) => (
  <g transform={T(q)} {...J}><g transform={`scale(${1 + sn(t, 3) * 0.012} ${1 - sn(t, 3) * 0.016})`}>
    <path d="M-150 -8L-168 -96L-112 -196L-10 -226L104 -204L164 -110L144 -10Q0 18 -150 -8Z" fill="url(#coal)" stroke={INK} strokeWidth={8} /><path d="M-134 -104L-96 -176L-22 -200M-112 -196L-60 -140L-10 -226M104 -204L70 -150" stroke="#b9b3cc" strokeWidth={7} fill="none" opacity={0.6} />
    <g transform="translate(0 -122)"><Eyes t={t} gap={46} r={31} lx={lx} ly={ly} lid={mix(1, 0.34, wake)} tilt={6} seed={1.7} /></g>
    {[-1, 1].map((d) => <ellipse key={d} cx={d * 92} cy={-74} rx={20} ry={12} fill="#f08a8a" opacity={0.75} />)}
    {talk > 0.05 ? <ellipse cy={-58} rx={24 + 8 * talk} ry={5 + 24 * talk} fill="#7a2f40" stroke="#1d1626" strokeWidth={6} /> : <path d="M-18 -62Q0 -50 18 -62" stroke="#efeaf6" strokeWidth={7} fill="none" />}
    <g transform="translate(0 -196)"><path d={`M-122 22Q-104 -76 6 -120Q90 -150 ${168 + sn(t, 3) * 5} -84L${176 + sn(t, 3) * 5} -36Q120 -70 84 -46Q104 -10 116 22Z`} fill="url(#pink)" stroke={INK} strokeWidth={7} /><path d="M-82 -36L62 -64M-40 -86L90 -92" stroke="#fff3f0" strokeWidth={15} opacity={0.85} /><path d={fluff(24, 8, t, 3, 0.3)} transform={`translate(${176 + sn(t, 3) * 6} -22)`} fill="#fffdf4" stroke={INK} strokeWidth={5} /><rect x={-134} y={8} width={262} height={36} rx={18} fill="#fffdf4" stroke={INK} strokeWidth={6} /></g>
    {parcel > 0 && <g transform={`translate(0 ${mix(70, 44, parcel)}) scale(${parcel * 0.74})`}><Parcel x={0} y={0} s={1} /></g>}
    {arms && [-1, 1].map((d) => { const up = d > 0 ? wave : 0, X = d * mix(66, 210, up), Y = mix(-10, -170 + Math.sin(t * 13) * 16, up); return <g key={d}><path d={`M${d * 146} -60Q${d * mix(150, 210, up)} ${mix(-6, -90, up)} ${X} ${Y}`} stroke={INK} strokeWidth={26} fill="none" /><path d={`M${d * 146} -60Q${d * mix(150, 210, up)} ${mix(-6, -90, up)} ${X} ${Y}`} stroke="#6b6580" strokeWidth={15} fill="none" /><circle cx={X} cy={Y} r={20} fill="#8c8799" stroke={INK} strokeWidth={6} /></g>; })}
  </g></g>
);
export const Parcel: React.FC<At> = (q) => (
  <g transform={T(q)} {...J}><rect x={-62} y={-88} width={124} height={90} rx={7} fill="url(#sack)" stroke={INK} strokeWidth={6} /><path d="M0 -88V2M-62 -44H62" stroke="#e4583f" strokeWidth={12} /><path d="M0 -88Q-44 -132 -46 -96Q-40 -84 0 -88Q44 -132 46 -96Q40 -84 0 -88Z" fill="#f2705c" stroke={INK} strokeWidth={5} /></g>
);
export const Lamp: React.FC<At & {t: number}> = ({t, ...q}) => (
  <g transform={T(q)} {...J}><path d="M-34 -108Q0 -150 34 -108" stroke={INK} strokeWidth={8} fill="none" /><rect x={-36} y={-108} width={72} height={86} rx={16} fill="#fff6c2" stroke={INK} strokeWidth={6} /><path d={`M-14 -34Q-18 -58 ${sn(t, 0.8) * 4} ${-88 + sn(t, 0.6) * 3}Q20 -58 14 -34Z`} fill="#ff9c2e" /><path d="M-6 -34Q-8 -48 0 -62Q9 -48 6 -34Z" fill="#fff3a6" /><rect x={-44} y={-24} width={88} height={24} rx={8} fill="url(#brass)" stroke={INK} strokeWidth={6} /></g>
);
/** ground cut open: soft layers from y0 down. A picture, not to scale */
export const Earth: React.FC<{y0: number; hs?: number[]; cs?: string[]; x0?: number; x1?: number; seed?: number; grass?: boolean}> = ({y0, hs = [120, 170, 150, 200, 160, 220], cs = ['#c98e58', '#e3b176', '#f3d39c', '#e0a98a', '#cbb2cf', '#b7a3c8'], x0 = -200, x1 = 2120, seed = 0, grass = true}) => {
  let y = y0;
  const wave = (Y: number, k: number) => { let d = `M${x0} ${Y}`; for (let i = 0; i < 8; i++) { const a = x0 + ((x1 - x0) / 8) * i, b = a + (x1 - x0) / 8; d += `Q${(a + b) / 2} ${Y + (rnd(i * 3 + k * 7 + seed) - 0.5) * 54} ${b} ${Y}`; } return d; };
  const all = hs.map((h, i) => { const Y = y; y += h; return {Y, h, i}; });
  return (
    <g {...J}>{all.map(({Y, i}) => <g key={i}><path d={`${wave(Y, i)}V${y + 60}H${x0}Z`} fill={cs[i % cs.length]} stroke={INK} strokeWidth={5} /></g>)}
      {all.map(({Y, h, i}) => <g key={i}>{[...Array(9)].map((_, k) => { const X = mix(x0, x1, (k + rnd(k * 3 + i + seed)) / 9), Q = Y + h * (0.35 + 0.4 * rnd(k * 5 + i)); return k % 3 === 2 ? <path key={k} d={`M${X - 40} ${Q}q40 -12 84 0`} stroke="#fff" strokeWidth={6} opacity={0.35} fill="none" /> : <ellipse key={k} cx={X} cy={Q} rx={12 + 16 * rnd(k + i)} ry={8 + 8 * rnd(k * 2 + i)} fill="#fff" opacity={0.28} />; })}</g>)}
      {grass && <g><path d={`${wave(y0 - 12, 0)}L${x1} ${y0 + 30}H${x0}Z`} fill="url(#grass)" stroke={INK} strokeWidth={5} />{[...Array(46)].map((_, i) => { const X = mix(x0, x1, i / 46) + rnd(i) * 30; return <path key={i} d={`M${X} ${y0 - 4}q-3 -24 -12 -34M${X} ${y0 - 4}q5 -20 13 -28`} stroke="#4f8f3a" strokeWidth={6} fill="none" />; })}</g>}
    </g>
  );
};
/** plants of a very old swamp: tall ferns and horsetails (no animals) */
export const OldPlant: React.FC<At & {t: number; kind: number}> = ({t, kind, ...q}) => (
  <g transform={T(q)} {...J}><g transform={`rotate(${sn(t, 3.1, kind * 0.17) * 2.5})`}>
    {kind % 2 ? <g><path d="M0 0V-330" stroke={INK} strokeWidth={26} /><path d="M0 0V-330" stroke="#6aa84f" strokeWidth={16} />{[-60, -120, -180, -240, -296].map((y, i) => <g key={y}>{[-1, 1].map((d) => <path key={d} d={`M0 ${y}Q${d * (58 - i * 7)} ${y - 8} ${d * (86 - i * 12)} ${y - 44}`} stroke="#3f8a4a" strokeWidth={11} fill="none" />)}<path d={`M-13 ${y}H13`} stroke={INK} strokeWidth={5} /></g>)}<ellipse cy={-342} rx={15} ry={28} fill="#c98a4a" stroke={INK} strokeWidth={5} /></g>
      : <g>{[-62, -34, -8, 18, 42, 66].map((a, i) => <g key={a} transform={`rotate(${a})`}><path d={`M0 0Q${a * 0.3} -110 ${a * 0.9} -214`} stroke={INK} strokeWidth={11} fill="none" /><path d={`M0 0Q${a * 0.3} -110 ${a * 0.9} -214`} stroke="#5fa845" strokeWidth={5} fill="none" />{[50, 82, 114, 146, 178].map((y, k) => <g key={y}>{[-1, 1].map((d) => <path key={d} d={`M0 0Q${d * 18} -20 ${d * (40 - k * 5)} -14Q${d * 20} 6 0 0Z`} transform={`translate(${a * 0.9 * (y / 214) ** 1.6} ${-y})`} fill={`url(#leaf${'AB'[i % 2]})`} stroke={INK} strokeWidth={3} />)}</g>)}</g>)}</g>}
  </g></g>
);

/* ---- small things ---- */
/** writing that hangs on a cloth: every letter follows the wave */
export const clothY = (t: number, x: number, w: number, amp = 11) => Math.sin(x / 74 - t * 5.4) * amp * cl(x / w + 0.12);
export const Flag: React.FC<{t: number; a: number; x: number; y: number; word: string; c: string; fg?: string; s?: number; h?: number; pole?: number; up?: number}> = ({t, a, x, y, word, c, fg = CREAM, s = 72, h = s * 1.75, pole = 0, up}) => {
  // x,y = the top corner at the pole
  const k = up ?? 1, w = widthOf(word, s) + s * 1.5, N = 18, L = [...word];
  if (t < a) return null;
  const top = [...Array(N + 1)].map((_, i) => { const X = (w * i) / N; return [X * k, clothY(t, X, w)]; });
  let X = s * 0.62;
  const d = 'M' + top.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') + `L${(w + s * -0.1) * k} ${clothY(t, w, w) + h / 2}L` + [...top].reverse().map((p) => `${p[0].toFixed(1)} ${(p[1] + h).toFixed(1)}`).join('L') + 'Z';
  return (
    <g transform={`translate(${x} ${y})`} {...J}>
      {pole > 0 && <g><path d={`M0 -26V${pole}`} stroke={INK} strokeWidth={19} /><path d={`M0 -26V${pole}`} stroke="#e8b84a" strokeWidth={9} /><circle cy={-34} r={15} fill="url(#brassG)" stroke={INK} strokeWidth={5} /></g>}
      <path d={d} transform="translate(6 11)" fill="#2b1a10" opacity={0.16} /><path d={d} fill={c} stroke={INK} strokeWidth={6} />
      <path d={'M' + top.slice(1, -1).map((p) => `${p[0].toFixed(1)} ${(p[1] + 13).toFixed(1)}`).join('L')} stroke="#fff" strokeWidth={6} opacity={0.4} fill="none" />
      {k > 0.6 && L.map((ch, i) => { const cw = widthOf(ch, s), cx = X + cw / 2; X += cw; const y0 = clothY(t, cx, w), sl = (clothY(t, cx + 6, w) - clothY(t, cx - 6, w)) / 12; return <g key={i} transform={`translate(${cx * k} ${y0 + h / 2 + s * 0.36}) rotate(${Math.atan(sl) * 57.3})`}><Txt x={0} y={4} s={s} c="rgba(43,26,16,.35)">{ch}</Txt><Txt x={0} y={0} s={s} c={fg}>{ch}</Txt></g>; })}
    </g>
  );
};
export const Thought: React.FC<{t: number; x: number; y: number; k: number; r?: number; from: [number, number]; sx?: number; sy?: number; children?: React.ReactNode}> = ({t, x, y, k, r = 260, from, sx = 1.4, sy = 0.86, children}) => {
  const id = useId(), d = fluff(r, 13, t, 5, 0.2, sx, sy);
  return k <= 0.01 ? null : (
    <g>{[0.2, 0.42, 0.66].map((q, i) => <circle key={q} cx={mix(from[0], x, q)} cy={mix(from[1], y + r * 0.5, q)} r={(12 + i * 11) * cl(k * 3 - i * 0.4)} fill="#fff" stroke={INK} strokeWidth={5} />)}
      <g transform={`translate(${x} ${y}) scale(${k})`}><path d={d} fill="#fff" stroke={INK} strokeWidth={8} /><clipPath id={id}><path d={d} transform="scale(.965)" /></clipPath><g clipPath={`url(#${id})`}>{children}</g></g></g>
  );
};
export const Bank: React.FC<{t: number; y: number; x0?: number; x1?: number; seed?: number; shift?: number}> = ({t, y, x0 = -200, x1 = 2120, seed = 0, shift = 0}) => (
  <g {...J}>
    <path d={`M${x0} ${y}H${x1}V${y + 300}H${x0}Z`} fill="url(#stone)" stroke={INK} strokeWidth={6} />
    <path d={`M${x0} ${y + 34}H${x1}`} stroke={INK} strokeWidth={5} /><path d={`M${x0} ${y + 13}H${x1}`} stroke="#fff" strokeWidth={9} opacity={0.8} />
    {[...Array(16)].map((_, i) => { const w = 170, X = x0 + ((((i * w - shift) % (16 * w)) + 16 * w) % (16 * w)); return <g key={i}><path d={`M${X} ${y + 36}V${y + 110}M${X + 85} ${y + 110}V${y + 190}`} stroke={INK} strokeWidth={4} opacity={0.5} />{i % 3 === seed % 3 && <g transform={`translate(${X + 50} ${y + 112})`}>{[-30, -8, 16, 38].map((a, k) => <path key={k} d="M0 0Q-9 -30 0 -52Q9 -30 0 0Z" transform={`rotate(${a + sn(t, 2.8, k * 0.2) * 4})`} fill="url(#leafB)" stroke={INK} strokeWidth={3} />)}<circle cx={14} cy={-52} r={11} fill="#ff8a6c" stroke={INK} strokeWidth={3} /><circle cx={-24} cy={-44} r={9} fill="#ffd23e" stroke={INK} strokeWidth={3} /></g>}</g>; })}
    <path d={`M${x0} ${y + 110}H${x1}`} stroke={INK} strokeWidth={4} opacity={0.5} />
  </g>
);
