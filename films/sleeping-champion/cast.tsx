// The cast, the scoreboard and the water. People and places are painted (pictures.json); the cat, the cup, the fish and all
// machinery are drawn here. World: y = 0 is the water line = score zero; one step is STEP; x = 0 is the scoreboard post.
import React from 'react';
import {PaintedFace, type Head} from './faces';
import {STEP, shown, type Who} from './scores';
import {Glow, Motes, Pic, Spark, back, cl, eio, eo, hOf, mix, pr, rnd, sc, sn, type Mood, type P} from '@kit';
import {Txt, fontFamily, widthOf} from './text';

export const NAVY = '#17324d', LINE = '#5b2c17', CORAL = '#ef5b43', GREEN = '#1f9d63';
export type V = {cx: number; cy: number; z: number};
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const bump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));

/* measured on the pictures with work/tools/heads.py */
export const HEADS: Record<string, Head> = {
  tara: {x: 204, y: 190, r: 94, nose: 46, lips: 72, skin: '#d18b5e', build: 'child'},
  tarabuzz: {x: 346, y: 196, r: 94, nose: 46, lips: 74, turn: 30, tilt: 6, skin: '#d0885c', build: 'child'},
  taradown: {x: 420, y: 206, r: 94, nose: 46, lips: 74, turn: 30, tilt: 10, skin: '#d2895f', build: 'child'},
  taracheer: {x: 422, y: 188, r: 94, nose: 46, lips: 72, skin: '#ce8a5f', build: 'child'},
  taralaugh: {x: 226, y: 190, r: 94, nose: 46, lips: 72, turn: -28, tilt: 3, skin: '#d2895d', build: 'child'},
  kabirbuzz: {x: 386, y: 208, r: 96, nose: 48, lips: 77, turn: -30, tilt: -6, skin: '#d18d62', build: 'child'},
  kabirdance: {x: 338, y: 268, r: 95, nose: 47, lips: 77, turn: -10, tilt: 3, skin: '#cf8f65', build: 'child'},
  kabirup: {x: 238, y: 200, r: 97, nose: 44, lips: 72, turn: -30, tilt: 8, skin: '#d08f63', build: 'child'},
  judge: {x: 279, y: 170, r: 96, nose: 46, lips: 73, turn: 30, skin: '#d18d5f', build: 'woman'},
  judgebook: {x: 281, y: 182, r: 100, nose: 46, lips: 71, turn: -28, tilt: -3, skin: '#d39067', build: 'woman'},
};
const TALL: Record<string, number> = {judge: 1.3, judgebook: 1.3};
const RIM: Record<string, [number, number, number]> = {judge: [361, 169, 30], judgebook: [193, 187, 31]};
export const KID = 262; // how tall a standing child is in the world: two steps
const RULER = 1268;
export type Act = {id: string; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; lean?: number; dip?: number; seed?: number};
/** x,y = between the feet; gh = the height of Tara standing there */
export const Kid: React.FC<Act & {t: number; x: number; y: number; gh: number}> = ({t, id, x, y, gh, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0, lean = 0, dip = 0, seed = 0.5}) => {
  const W = 1 / sc(id, 1), H = hOf(id, W), k = (gh / RULER) * (TALL[id] || 1);
  return (
    <g transform={`translate(${x} ${y}) skewX(${-lean}) scale(${k * (1 + dip * 0.3)} ${k * (1 - dip) * (1 + sn(t, 2.8, seed) * 0.004)}) translate(${-W / 2} ${-H})`}>
      <Pic id={id} x={0} y={0} w={W} />
      <PaintedFace t={t} head={HEADS[id]} mood={mood} was={was} p={pr(t, since, since + 0.22, eio)} lx={lx} ly={ly} seed={seed} />
      {/* the far rim of the spectacles was lost in the cut */}
      {RIM[id] && <ellipse cx={RIM[id][0]} cy={RIM[id][1]} rx={RIM[id][2]} ry={33} fill="none" stroke="#70481d" strokeWidth={5} />}
    </g>
  );
};

/* ---- colours ---- */
const G: React.FC<{id: string; c: string[]; h?: boolean}> = ({id, c, h}) => (
  <linearGradient id={id} x1="0" x2={h ? 1 : 0} y1="0" y2={h ? 0 : 1}>
    {c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}
  </linearGradient>
);
const R: React.FC<{id: string; c: string[]}> = ({id, c}) => (
  <radialGradient id={id} cx=".38" cy=".25" r=".9">
    {c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}
  </radialGradient>
);
export const Paint: React.FC = () => (
  <defs>
    <R id="cFur" c={['#ffcf7d', '#f7a53c', '#dd7a22']} />
    <R id="cCream" c={['#ffffff', '#fff0d6', '#f3d3a4']} />
    <G id="cGold" c={['#fff2ac', '#f6c343', '#c98a1c']} />
    <G id="cGoldH" h c={['#d99a26', '#fff0a6', '#f3bd3c', '#b97a16']} />
    <G id="cSlab" c={['#ffffff', '#fdf6e6', '#e8d5ae']} />
    <G id="cPost" h c={['#e6edf5', '#ffffff', '#ffffff', '#d5e0ec']} />
    <R id="cGlass" c={['rgba(255,255,255,.34)', 'rgba(230,250,255,.10)', 'rgba(190,238,250,.42)']} />
    <R id="cOcto" c={['#ffb3a1', '#f4745f', '#cf4a45']} />
    <R id="cTurtle" c={['#c9f29a', '#7fc957', '#4a9a3d']} />
    <R id="cShell" c={['#ffd98c', '#dd9440', '#a8622a']} />
    <R id="cRed" c={['#ff9d86', '#ee4a37', '#b72a23']} />
    <G id="cSun" c={['#fff6c9', '#ffd97a']} />
  </defs>
);

/* ---- numbers: the sign is drawn, thick and long, so that nobody can miss it ---- */
export const nWide = (n: number, s: number) => String(Math.abs(n)).length * s * 0.66 + (n ? s * 0.62 : 0);
export const N: React.FC<{n: number; x?: number; y?: number; s: number; c?: string; edge?: string; sign?: number}> = ({n, x = 0, y = 0, s, c = NAVY, edge, sign = 1}) => {
  const d = String(Math.abs(n)), w = s * 0.46, W = widthOf(d, s, 0) + (n ? w + s * 0.12 : 0), h = s * 0.16, X = -W / 2 + w / 2;
  const bars = (g: number) => (
    <g transform={`translate(${X} 0) scale(${sign})`}>
      <rect x={-w / 2 - g} y={-h / 2 - g} width={w + 2 * g} height={h + 2 * g} rx={h * 0.25 + g} />
      {n > 0 && <rect x={-h / 2 - g} y={-w / 2 - g} width={h + 2 * g} height={w + 2 * g} rx={h * 0.25 + g} />}
    </g>
  );
  const tx = n ? X + w / 2 + s * 0.12 + widthOf(d, s, 0) / 2 : 0;
  return (
    <g transform={`translate(${x} ${y})`} data-num={n}>
      {edge && n !== 0 && <g fill={edge}>{bars(s * 0.1)}</g>}
      {edge && <g stroke={edge} strokeWidth={s * 0.2} strokeLinejoin="round"><Txt x={tx} y={s * 0.355} s={s} c={edge}>{d}</Txt></g>}
      {n !== 0 && <g fill={c}>{bars(0)}</g>}
      <Txt x={tx} y={s * 0.355} s={s} c={c}>{d}</Txt>
    </g>
  );
};
/** a white card in the storybook outline */
export const Card: React.FC<{x: number; y: number; w: number; h: number; k?: number; r?: number; c?: string; edge?: string; children?: any}> = ({x, y, w, h, k = 1, r = 0, c = '#fffdf6', edge = NAVY, children}) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>
      <rect x={-w / 2} y={-h / 2 + 7} width={w} height={h} rx={Math.min(26, h * 0.28)} fill={NAVY} opacity={0.18} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={Math.min(26, h * 0.28)} fill={c} stroke={edge} strokeWidth={6} />
      {children}
    </g>
  );
/** a painted wooden sign with two nails */
export const Words: React.FC<{x: number; y: number; s?: number; k?: number; c?: string; fg?: string; children: string}> = ({x, y, s = 50, k = 1, c = '#fff3d3', fg = '#4a2a14', children}) => {
  const w = widthOf(children, s) + s * 1.7, h = s * 1.7;
  return k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${(x % 2 ? 1 : -1) * 1.4}) scale(${k})`} strokeLinejoin="round">
      <rect x={-w / 2} y={-h / 2 + 10} width={w} height={h} rx={s * 0.3} fill="#2b1a10" opacity={0.22} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={s * 0.3} fill={c} stroke="#4a2a14" strokeWidth={6} />
      <path d={`M${-w / 2 + 18} ${-h / 2 + 12}H${w / 2 - 18}`} stroke="#fff" strokeWidth={5} opacity={0.45} strokeLinecap="round" />
      {[-1, 1].map((d) => <circle key={d} cx={d * (w / 2 - s * 0.36)} r={6.5} fill="#f3c247" stroke="#4a2a14" strokeWidth={3.5} />)}
      <Txt x={0} y={s * 0.35} s={s} c={fg}>{children}</Txt>
    </g>
  );
};
export const Tick: React.FC<{x: number; y: number; s: number; ok?: boolean}> = ({x, y, s, ok}) => (
  <g transform={`translate(${x} ${y})`} fill="none" stroke="#fff" strokeWidth={s * 0.26} strokeLinecap="round" strokeLinejoin="round">
    <circle r={s} fill={ok ? GREEN : CORAL} stroke="#fff" strokeWidth={s * 0.12} />
    <path d={ok ? `M${-s * 0.45} ${s * 0.02}L${-s * 0.1} ${s * 0.38}L${s * 0.48} ${-s * 0.34}` : `M${-s * 0.36} ${-s * 0.36}L${s * 0.36} ${s * 0.36}M${s * 0.36} ${-s * 0.36}L${-s * 0.36} ${s * 0.36}`} />
  </g>
);

/* ---- the cat. base at y = 0, about 200 wide ---- */
const ear = 'M-15 6C-16 -14 -8 -30 0 -36C10 -28 18 -10 17 8Z';
const twitch = (t: number) => { const c = (t + 1.1) % 4.7; return c < 0.42 ? Math.sin((c / 0.42) * Math.PI * 3) * 15 * (1 - c / 0.42) : 0; };
/** its head alone, around 0,0. eye: 0 asleep .. 1 the right eye open */
export const CatHead: React.FC<{t: number; eye?: number}> = ({t, eye = 0}) => (
  <g stroke={LINE} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    <g transform="translate(-25 -24) rotate(-16)"><path d={ear} fill="url(#cFur)" /><path d="M-7 2C-7 -9 -4 -18 0 -23C5 -17 9 -8 9 3Z" fill="#ffb4a2" stroke="none" /></g>
    <g transform={`translate(25 -24) rotate(${16 + twitch(t)})`}><path d={ear} fill="url(#cFur)" /><path d="M-7 2C-7 -9 -4 -18 0 -23C5 -17 9 -8 9 3Z" fill="#ffb4a2" stroke="none" /></g>
    <path d="M-46 2C-47 -24 -26 -37 0 -37C26 -37 47 -24 46 2C45 26 24 35 0 35C-24 35 -45 26 -46 2Z" fill="url(#cFur)" />
    <g stroke="#c8641b" strokeWidth={5} fill="none"><path d="M0 -33V-19M-12 -31L-10 -21M12 -31L10 -21M-43 -5L-33 -3M-43 7L-34 6M43 -5L33 -3M43 7L34 6" /></g>
    <ellipse cx={-9} cy={16} rx={13} ry={10.5} fill="#fff4df" stroke="none" /><ellipse cx={9} cy={16} rx={13} ry={10.5} fill="#fff4df" stroke="none" />
    <ellipse cx={-28} cy={13} rx={8} ry={5} fill="#f4705a" opacity={0.35} stroke="none" /><ellipse cx={28} cy={13} rx={8} ry={5} fill="#f4705a" opacity={0.35} stroke="none" />
    <path d="M-29 -3Q-20 6 -11 -3" fill="none" strokeWidth={4.5} />
    {eye < 0.15 ? <path d="M11 -3Q20 6 29 -3" fill="none" strokeWidth={4.5} /> : (
      <g><ellipse cx={20} cy={-3} rx={11} ry={11 * eye} fill="#fdfbe6" strokeWidth={3.5} /><ellipse cx={18} cy={-3} rx={6.5} ry={8.5 * eye} fill="#58a33c" stroke="none" /><ellipse cx={18} cy={-3} rx={2.6} ry={7.5 * eye} fill="#1c1a1a" stroke="none" /><path d={`M8 ${-3 - 11 * eye * 0.55}Q20 ${-6 - 12 * eye} 32 ${-3 - 11 * eye * 0.55}`} fill="none" strokeWidth={5} /></g>
    )}
    <path d="M-5 7H5L0 12.5Z" fill="#e2604e" strokeWidth={2.5} /><path d="M0 13V16M0 16Q-6 22 -12 17M0 16Q6 22 12 17" fill="none" strokeWidth={3} />
    <g strokeWidth={1.8} opacity={0.65}><path d="M-30 14L-58 9M-30 19L-57 22M30 14L58 9M30 19L57 22" /></g>
  </g>
);
export const Cat: React.FC<{t: number; x: number; y: number; s?: number; eye?: number; face?: number; roll?: number}> = ({t, x, y, s = 1, eye = 0, face = 1, roll = 0}) => {
  const b = 1 + sn(t, 3.4) * 0.028;
  return (
    <g data-cat="1" transform={`translate(${x} ${y}) scale(${s * face} ${s * (1 - roll * 0.16)})`}>
      <ellipse cx={0} cy={1} rx={104} ry={7} fill={NAVY} opacity={0.16} />
      <g stroke={LINE} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
        <g transform={`scale(1 ${b})`}>
          <path d="M-78 0C-96 -44 -48 -98 14 -98C78 -98 112 -48 96 0Z" fill="url(#cFur)" />
          <g stroke="#c8641b" strokeWidth={8} fill="none"><path d="M8 -93Q15 -76 11 -60M35 -91Q43 -74 38 -56M60 -80Q68 -66 62 -48M80 -61Q85 -51 82 -38" /></g>
          <path d="M34 0C28 -34 62 -52 84 -36" fill="none" />
        </g>
        <path d="M92 -14C100 8 60 2 20 -4" fill="none" strokeWidth={27} /><path d="M92 -14C100 8 60 2 20 -4" fill="none" stroke="#f3a040" strokeWidth={19} />
        <path d="M38 -1L20 -4" stroke="#fff0d6" strokeWidth={19} fill="none" />
        <ellipse cx={-30} cy={-8} rx={21} ry={9.5} fill="url(#cCream)" /><ellipse cx={-72} cy={-8} rx={20} ry={9.5} fill="url(#cCream)" />
      </g>
      <g transform={`translate(-50 ${-41 - sn(t, 3.4, -0.06) * 1.6}) rotate(-5)`}><CatHead t={t} eye={eye} /></g>
    </g>
  );
};
/** a snore: a bubble that grows, and a drifting z */
export const Snore: React.FC<{t: number; x: number; y: number; s?: number; o?: number}> = ({t, x, y, s = 1, o = 1}) => (
  <g opacity={o}>
    {[0, 1, 2].map((i) => {
      const p = (t / 3.4 + i / 3) % 1;
      return <g key={i} transform={`translate(${x - (24 + p * 66 + sn(p, 0.7) * 7) * s} ${y - p * 105 * s}) scale(${(0.4 + p * 0.75) * s})`} opacity={Math.sin(p * Math.PI)}>
        <text fontFamily={fontFamily} fontWeight={800} fontSize={36} fill="#fff" stroke={NAVY} strokeWidth={8} paintOrder="stroke" strokeLinejoin="round">z</text></g>;
    })}
  </g>
);

/* ---- the gold cup. base at y = 0, 130 high ---- */
export const Cup: React.FC<{t: number; x: number; y: number; s?: number; a?: number; children?: any}> = ({t, x, y, s = 1, a = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={LINE} strokeWidth={4} strokeLinejoin="round">
    <path d="M-46 -108C-86 -112 -80 -58 -34 -58M46 -108C86 -112 80 -58 34 -58" fill="none" strokeWidth={17} /><path d="M-46 -108C-86 -112 -80 -58 -34 -58M46 -108C86 -112 80 -58 34 -58" fill="none" stroke="#f3bd3c" strokeWidth={9} />
    <ellipse cx={0} cy={-122} rx={52} ry={9} fill="#a96f14" />
    {children}
    <path d="M-52 -122C-52 -66 -30 -48 -11 -42L-9 -26H9L11 -42C30 -48 52 -66 52 -122Q0 -106 -52 -122Z" fill="url(#cGoldH)" />
    <path d="M-34 -104C-32 -82 -26 -70 -18 -62" fill="none" stroke="#fff8cf" strokeWidth={7} strokeLinecap="round" />
    <rect x={-26} y={-28} width={52} height={11} rx={4} fill="url(#cGoldH)" /><rect x={-37} y={-18} width={74} height={18} rx={4} fill="#28507a" />
    <g stroke="none"><Spark x={30} y={-92} r={10 + 6 * sn(t, 1.7)} c="#fffbe0" /></g>
  </g>
);
/** the cat asleep in the cup: head and paws over the rim, tail over the other side */
export const CatCup: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g data-cat="1">
    <Cup t={t} x={x} y={y} s={s}>
      <g strokeLinecap="round">
        <path d="M34 -120C74 -150 90 -112 78 -84" fill="none" strokeWidth={24} /><path d="M34 -120C74 -150 90 -112 78 -84" fill="none" stroke="#f3a040" strokeWidth={16} />
        <path d={`M-48 -118C-46 ${-164 - 3 * sn(t, 3.4)} 46 ${-168 - 3 * sn(t, 3.4)} 50 -118Z`} fill="url(#cFur)" />
        <path d="M22 -152Q27 -143 25 -134M36 -144Q40 -137 38 -128" stroke="#c8641b" strokeWidth={6} fill="none" />
      </g>
    </Cup>
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`translate(-15 ${-142 - sn(t, 3.4, -0.06) * 1.6}) rotate(-7) scale(.92)`}><CatHead t={t} /></g>
      <g stroke={LINE} strokeWidth={4}><path d="M-46 -116Q-46 -88 -34 -88Q-23 -88 -23 -114Z" fill="url(#cCream)" /><path d="M8 -112Q8 -86 19 -86Q31 -86 31 -113Z" fill="url(#cCream)" /></g>
    </g>
  </g>
);
export const Cable: React.FC<{x: number; y: number; a?: number}> = ({x, y, a = 0}) => (
  <g transform={`translate(${x} ${y - 1500}) rotate(${a})`} stroke={LINE} strokeWidth={3}>
    <path d="M0 0V1330" stroke={LINE} strokeWidth={9} /><path d="M0 0V1330" stroke="#f6c343" strokeWidth={4} />
    <path d="M0 1328L-52 1378M0 1328L52 1378" fill="none" strokeWidth={6} /><circle cx={0} cy={1328} r={9} fill="url(#cGold)" />
  </g>
);

/* ---- animals that follow ---- */
export const Fish: React.FC<{t: number; x: number; y: number; s?: number; face?: number; kind?: number; ly?: number}> = ({t, x, y, s = 1, face = 1, kind = 0, ly = 0}) => {
  const [a, b, c] = [['#ffd75e', '#f39a24', '#fff3c0'], ['#ff9a86', '#e8533f', '#ffe0d6'], ['#8fd8ff', '#2f8fd0', '#e4f7ff']][kind % 3];
  return (
    <g transform={`translate(${x} ${y + sn(t, 2.1, kind * 0.3) * 5}) scale(${s * face} ${s})`} stroke={LINE} strokeWidth={3.5} strokeLinejoin="round">
      <path d="M-34 0L-64 -22Q-54 0 -64 22Z" fill={b} transform={`translate(-34 0) scale(${0.85 + 0.15 * sn(t, 0.5)} 1) translate(34 0)`} />
      <path d="M-12 -24Q4 -44 22 -22Z" fill={b} /><path d="M-40 0C-24 -34 26 -36 46 0C26 36 -24 34 -40 0Z" fill={a} />
      <path d="M-4 -26Q8 0 -4 26M-20 -20Q-10 0 -20 20" stroke={c} strokeWidth={6} fill="none" />
      <circle cx={24} cy={-7} r={9.5} fill="#fff" strokeWidth={2.5} /><circle cx={27} cy={-7 + ly * 3.5} r={5} fill="#1c1a2a" stroke="none" /><circle cx={25} cy={-9 + ly * 3} r={1.8} fill="#fff" stroke="none" />
      <path d="M34 10Q39 8 41 5" fill="none" strokeWidth={3} />
    </g>
  );
};
export const Turtle: React.FC<{t: number; x: number; y: number; s?: number; happy?: number}> = ({t, x, y, s = 1, happy = 0}) => (
  <g transform={`translate(${x} ${y - happy * 8 * Math.abs(sn(t, 1))}) scale(${s})`} stroke={LINE} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-62 -14Q-82 -10 -86 0H-42ZM34 -12Q30 0 32 0H76Q72 -14 60 -18Z" fill="url(#cTurtle)" />
    <g transform={`rotate(${sn(t, 3) * 2} 70 -40)`}><path d="M52 -24C62 -70 74 -96 104 -92C134 -88 134 -50 108 -46C94 -44 88 -30 82 -14Z" fill="url(#cTurtle)" />
      <circle cx={108} cy={-74} r={9} fill="#fff" strokeWidth={3} /><circle cx={110} cy={-74} r={4.6} fill="#1c1a2a" stroke="none" /><path d={`M${106 - happy * 4} -58Q116 ${-54 + happy * 8} 125 -61`} fill="none" /></g>
    <path d="M-74 -14C-70 -84 60 -92 74 -14Z" fill="url(#cShell)" /><path d="M-40 -58L-14 -36L-22 -14M-14 -36H22L36 -14M22 -36L44 -60M-14 -36L-4 -74M22 -36L10 -74" fill="none" stroke="#8d4d1e" strokeWidth={4} /><path d="M-80 -14H80" strokeWidth={14} /><path d="M-78 -14H78" stroke="#f4cd86" strokeWidth={7} />
  </g>
);
export const Octopus: React.FC<{t: number; x: number; y: number; s?: number; sad?: number}> = ({t, x, y, s = 1, sad = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={LINE} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    {[-3, -2, -1, 0, 1, 2, 3, 4].map((i) => { const X = (i - 0.5) * 21, e = X * 1.32 + sn(t, 2.6, i * 0.2) * 4, d = `M${X * 0.55} -52C${X * 0.9} -30 ${e * 0.9} -26 ${e} -9`; return <g key={i} fill="none"><path d={d} strokeWidth={24} /><path d={d} stroke="#ee6d5a" strokeWidth={16} /></g>; })}
    <path d="M-52 -50C-74 -128 -40 -158 0 -158C40 -158 74 -128 52 -50Q0 -34 -52 -50Z" fill="url(#cOcto)" />
    {[-1, 1].map((d) => <g key={d}><circle cx={d * 20} cy={-108} r={13} fill="#fff" strokeWidth={3} /><circle cx={d * 20} cy={-108 - 4 * sad} r={6.5} fill="#1c1a2a" stroke="none" /><circle cx={d * 20 - 2} cy={-111 - 4 * sad} r={2.2} fill="#fff" stroke="none" /><path d={`M${d * 32} ${-128 + 7 * sad}L${d * 12} ${-126 - 8 * sad}`} fill="none" strokeWidth={5} /></g>)}
    <path d={`M-13 ${-86 + sad * 5}Q0 ${-76 - sad * 14} 13 ${-86 + sad * 5}`} fill="none" />
    {/* eight medals, worn with pride */}
    {[...Array(8)].map((_, i) => { const X = (i - 3.5) * 13.6, Y = -58 + 5 * Math.cos(X / 28) + (i % 2) * 11; return <g key={i} transform={`translate(${X} ${Y}) rotate(${sn(t, 2, i * 0.1) * 5})`}><path d="M-5 -13H5L3 0H-3Z" fill={i % 2 ? '#3f86d8' : '#37a36b'} strokeWidth={2} /><circle cy={5} r={7} fill="url(#cGold)" strokeWidth={2.2} /></g>; })}
  </g>
);

/* ---- the water, the sky, the camera ---- */
/** the painted lagoon, pinned to the water line: sky above y = 0, water below, whatever the camera does */
export const Sea: React.FC<{t: number; v: V; warm?: number; plain?: number}> = ({t, v, warm = 0, plain = 0}) => {
  const yW = 540 - v.cy * v.z, s = cl(1.14 + 0.3 * (v.z - 0.6), 1.14, 1.75), W = 1920 * s, H = 1080 * s, soft = cl((v.z - 1.5) / 0.7);
  const x = 960 - W / 2 + cl(-v.cx * v.z * 0.22, -(W - 1920) / 2, (W - 1920) / 2);
  const up = yW < 1080 ? yW : Math.min(H, 1080 + (yW - 1080) * 0.4), dn = yW > 0 ? yW : Math.max(1080 - H, yW * 0.35);
  const deep = cl((v.cy / STEP - 4.5) / 3);
  const pic = (id: string, y: number, o = 1) => <g opacity={o}>{soft < 1 && <Pic id={id} x={x} y={y} w={W} />}{soft > 0 && <Pic id={id + '_blur'} x={x} y={y} w={W} op={soft} />}</g>;
  return (
    <g>
      <rect width={1920} height={1080} fill="#8fd8f0" />
      {up > 0 && pic('arena', up - H)}
      {warm > 0 && up > 0 && <rect width={1920} height={Math.min(1080, up)} fill="#ffa63c" opacity={0.6 * warm} style={{mixBlendMode: 'soft-light'}} />}
      {yW < 1080 && pic('under', dn)}
      {yW < 1080 && deep > 0 && pic('deep', dn, deep)}
      {yW < 1080 && <g><clipPath id="wet"><rect y={Math.max(0, yW)} width={1920} height={1080} /></clipPath><g clipPath="url(#wet)"><rect width={1920} height={1080} fill="#d9fbff" opacity={0.13} /><Motes t={t} n={26} c="#ffffff" o={0.55} r={4} vx={5} vy={-34} /></g></g>}
      {plain > 0 && <Pic id="arena_blur" x={-250} y={-20} w={2420} op={plain} />}
      {plain > 0 && <rect width={1920} height={1080} fill="#f4fcff" opacity={0.42 * plain} />}
    </g>
  );
};
/** the surface, drawn in front of everything: the flat bright line is exactly zero */
export const Surface: React.FC<{t: number; o?: number; glow?: number}> = ({t, o = 1, glow = 0}) => {
  const w = (a: number, per: number, y: number) => 'M-2400 ' + y + [...Array(49)].map((_, i) => `L${-2400 + i * 100} ${y + sn(t + i * 0.55, per) * a}`).join('');
  return (
    <g opacity={o} fill="none">
      <path d={w(4, 3.3, 5) + 'V30H-2400Z'} fill="#e8fdff" opacity={0.4} />
      <path d={w(4, 2.6, 11)} stroke="#ffffff" strokeWidth={3} opacity={0.6} />
      <path d="M-2400 0H2400" stroke="#ffffff" strokeWidth={6 + glow * 8} />
      {glow > 0 && <path d="M-2400 0H2400" stroke="#ffd23a" strokeWidth={5} opacity={glow} />}
    </g>
  );
};
export const World: React.FC<{v: V; children: any}> = ({v, children}) => <g transform={`translate(960 540) scale(${v.z}) translate(${-v.cx} ${-v.cy})`}>{children}</g>;
export const on = (v: V, x: number, y: number): P => [960 + (x - v.cx) * v.z, 540 + (y - v.cy) * v.z];

/* ---- the scoreboard ---- */
export const HALF = 64; // half the width of the post
/** one post, every step the same height. turn: 0 upright .. 1 lying down, clockwise, so up becomes right. lit(n) = how brightly a number shines */
export const Post: React.FC<{t: number; top?: number; low?: number; turn?: number; lit?: (n: number) => number; sign?: number; grid?: number; every?: number; wide?: number; fs?: number}> = ({t, top = 4, low = -11, turn = 0, lit = () => 0, sign = 1, grid = 0.5, every = 1, wide = HALF, fs = 66}) => {
  const ns = [...Array(top - low + 1)].map((_, i) => low + i), a = turn * 90, y0 = -(top + 0.62) * STEP, y1 = -(low - 0.62) * STEP;
  return (
    <g data-post={turn.toFixed(4)} transform={`rotate(${a})`}>
      {grid > 0 && ns.map((n) => <path key={n} d={`M-760 ${-n * STEP}H860`} stroke="#ffffff" strokeWidth={n ? 3 : 5} strokeDasharray="4 16" strokeLinecap="round" opacity={grid * (n ? 0.75 : 1)} />)}
      <rect x={-wide + 8} y={y0 + 8} width={wide * 2} height={y1 - y0} rx={30} fill={NAVY} opacity={0.16} />
      <rect x={-wide} y={y0} width={wide * 2} height={y1 - y0} rx={30} fill="url(#cPost)" stroke="#b67d1d" strokeWidth={5} /><rect x={-wide + 8} y={y0 + 8} width={wide * 2 - 16} height={y1 - y0 - 16} rx={24} fill="none" stroke="#f3c247" strokeWidth={5} />
      <path d={`M${-wide * 0.45} ${y0 - 12}L0 ${y0 - 52}L${wide * 0.45} ${y0 - 12}ZM${-wide * 0.45} ${y1 + 12}L0 ${y1 + 52}L${wide * 0.45} ${y1 + 12}Z`} fill="url(#cGold)" stroke="#b67d1d" strokeWidth={5} strokeLinejoin="round" />
      {ns.map((n) => {
        const L = cl(lit(n)), big = n % every === 0;
        return (
          <g key={n} data-tick={n} transform={`translate(0 ${-n * STEP})`}>
            <path d={`M${-wide} 0H${-wide + (big ? 17 : 24)}M${wide} 0H${wide - (big ? 17 : 24)}`} stroke={NAVY} strokeWidth={6} />
            {big && <g transform={`rotate(${-a}) scale(${1 + L * 0.16})`}>
              {L > 0 && <rect x={-wide + 14} y={-fs * 0.62} width={wide * 2 - 28} height={fs * 1.24} rx={18} fill="#ffd84d" opacity={L} />}
              <N n={n} s={fs * (Math.abs(n) > 9 ? 0.8 : 1)} c={n < 0 ? '#c22f20' : n > 0 ? '#14784a' : NAVY} sign={n < 0 ? sign : 1} />
            </g>}
          </g>
        );
      })}
    </g>
  );
};
const Buzzer: React.FC<{x: number; h: number; hit: number}> = ({x, h, hit}) => (
  <g transform={`translate(${x} 0)`} stroke={LINE} strokeWidth={3} strokeLinejoin="round">
    <path d={`M-14 0L-6 ${-h + 13}H6L14 0Z`} fill="url(#cGoldH)" /><rect x={-20} y={-h + 7} width={40} height={11} rx={5} fill="url(#cSlab)" />
    <path d={`M-15 ${-h + 7}Q-14 ${-h - 6 + hit * 7} 0 ${-h - 6 + hit * 7}Q14 ${-h - 6 + hit * 7} 15 ${-h + 7}Z`} fill="url(#cRed)" />
  </g>
);
export const XS: Record<Who, number> = {tara: -430, cat: 240, kabir: 560};
const HAND: Record<string, [number, number]> = {tara: [58, 122], kabir: [-78, 98]};
/** a platform on the scoreboard. Its top edge IS the score. Under water a dry glass bubble closes over it. */
export const Platform: React.FC<{t: number; who: Who; s: number; act?: Act | null; children?: any; plaque?: number; buzz?: number; hit?: number; arm?: number; at?: P; hot?: number; half?: number; side?: number; air?: number}> = ({t, who, s, act, children, plaque = 1, buzz = 1, hit = 0, arm = 1, at, hot = 0, half = 118, side = 0, air = 1}) => {
  const [x, y] = at || [XS[who], -s * STEP], dome = cl(-s * 2.2) * air, n = shown(s), d = Math.sign(x) || 1, id = 'd' + who;
  const DY = -126, DR = 168;
  return (
    <g data-who={who} data-score={s.toFixed(4)} data-turned={at ? 1 : 0} transform={`translate(${x} ${y})`}>
      {arm > 0 && <g opacity={arm}><path d={`M${-d * half} 9H${-x + d * (HALF + 16)}`} stroke="#b67d1d" strokeWidth={13} /><path d={`M${-d * half} 8H${-x + d * (HALF + 16)}`} stroke="#f8d468" strokeWidth={6} /><path d={`M${-x + d * (HALF + 2)} 0L${-x + d * (HALF + 30)} -15V15Z`} fill={CORAL} stroke="#fff" strokeWidth={3} strokeLinejoin="round" /></g>}
      {dome > 0 && <g opacity={dome}><clipPath id={id}><rect x={-200} y={-320} width={400} height={320} /></clipPath><circle clipPath={`url(#${id})`} cx={0} cy={DY} r={DR} fill="url(#cGlass)" /></g>}
      {buzz > 0 && who !== 'cat' && <g transform={`scale(1 ${buzz})`}><Buzzer x={HAND[who][0]} h={HAND[who][1]} hit={hit} /></g>}
      {act && <Kid t={t} x={0} y={2} gh={KID} {...act} />}
      {children}
      <rect x={-half} y={0} width={half * 2} height={24} rx={8} fill="url(#cSlab)" stroke={LINE} strokeWidth={4} /><rect x={-half + 3} y={15} width={half * 2 - 6} height={7} rx={3} fill="#f3bd3c" />
      <path d={`M${-half * 0.62} 25L${-half * 0.4} 42H${half * 0.4}L${half * 0.62} 25Z`} fill="url(#cGoldH)" stroke={LINE} strokeWidth={4} strokeLinejoin="round" />
      {dome > 0 && (
        <g opacity={dome}>
          <g clipPath={`url(#${id})`}>
            <circle cx={0} cy={DY} r={DR} fill="none" stroke="#ffffff" strokeWidth={7} opacity={0.95} /><circle cx={0} cy={DY} r={DR - 7} fill="none" stroke="#8fdcef" strokeWidth={3} opacity={0.8} />
            <path d={`M-128 -190A140 140 0 0 1 -62 -248`} fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.9} /><circle cx={-138} cy={-160} r={7} fill="#fff" opacity={0.9} />
          </g>
        </g>
      )}
      {plaque > 0 && (
        <g transform={side ? `translate(${side} 0) scale(${plaque})` : `translate(0 36) scale(${plaque})`} data-plaque={n}>
          <g transform="translate(0 46)">
            {hot > 0 && <Glow x={0} y={0} r={150 * hot} c="#fff2a8" o={hot} />}
            <rect x={-66} y={-42} width={132} height={84} rx={20} fill="#fffdf6" stroke={n < 0 ? CORAL : n > 0 ? GREEN : NAVY} strokeWidth={7} /><N n={n} s={70} c={n < 0 ? '#c22f20' : n > 0 ? '#14784a' : NAVY} />
          </g>
        </g>
      )}
    </g>
  );
};
export const Splash: React.FC<{t: number; a: number; x: number; y?: number}> = ({t, a, x, y = 0}) => {
  const p = (t - a) / 0.8;
  if (p < 0 || p > 1) return null;
  return <g>{[...Array(16)].map((_, i) => { const d = (i / 15 - 0.5) * 2, h = 110 * (1 - d * d * 0.6) * (0.6 + rnd(i) * 0.6); return <circle key={i} cx={x + d * (120 + 90 * p)} cy={y - h * 4 * p * (1 - p)} r={(5 + rnd(i * 3) * 8) * (1 - p)} fill="#fff" stroke="#7fd3ea" strokeWidth={2} />; })}</g>;
};
/** steps counted one by one from a platform up to the surface */
export const Climb: React.FC<{t: number; x: number; from: number; times: number[]; k: number; c?: string; side?: number; word?: boolean}> = ({t, x, from, times, k, c = CORAL, side = 1, word = true}) => {
  const n = times.filter((a) => t >= a).length;
  if (!n) return null;
  return (
    <g data-climb={n} fill="none" strokeLinecap="round">
      {times.slice(0, n).map((a, i) => { const y = (from - i) * STEP, p = pr(t, a, a + 0.18, eo), d = `M${x} ${y}Q${x + side * 62} ${y - STEP / 2} ${x} ${y - STEP * p}`; return <g key={i}><path d={d} stroke="#fff" strokeWidth={20 * Math.max(1, k * 0.8)} /><path d={d} stroke={c} strokeWidth={11 * Math.max(1, k * 0.8)} /></g>; })}
      {word && <g transform={`translate(${x + side * (90 + 75 * k)} ${(from / 2) * STEP}) scale(${k * (1 + 0.15 * bump(t, times[n - 1], times[n - 1] + 0.2))})`}><Card x={0} y={0} w={200} h={76} edge={c}><Txt x={0} y={16} s={44} c={NAVY}>{n + (n === 1 ? ' step' : ' steps')}</Txt></Card></g>}
    </g>
  );
};
/** the band: instruments on a raft that play themselves */
export const Band: React.FC<{t: number; x: number; y: number; stop: number}> = ({t, x, y, stop}) => {
  const on = 1 - pr(t, stop, stop + 0.15), b = Math.abs(sn(t, 0.54)) * on, droop = pr(t, stop + 0.15, stop + 0.6, back) * 24;
  const horn = (X: number, f: number, k: number) => (
    <g transform={`translate(${X} ${-54 - b * 12 * k}) rotate(${-24 * f + droop * f}) scale(${f} 1)`} stroke={LINE} strokeWidth={4} strokeLinejoin="round">
      <path d="M-62 -4H22C40 -6 50 -14 62 -30V30C50 14 40 6 22 4H-62Z" fill="url(#cGold)" /><rect x={-34} y={2} width={42} height={20} rx={10} fill="none" strokeWidth={13} /><rect x={-34} y={2} width={42} height={20} rx={10} fill="none" stroke="#f3bd3c" strokeWidth={6} /><path d="M-28 -6V-16M-14 -6V-16M0 -6V-16" strokeWidth={7} />
      {on > 0.5 && <g stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={b}><path d="M76 -26L96 -38M80 0H104M76 26L96 38" /></g>}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-190} y={0} width={380} height={22} rx={9} fill="#c98a4a" stroke={LINE} strokeWidth={4} />
      {horn(-104, -1, 1)}{horn(104, 1, 0.7)}
      <g stroke={LINE} strokeWidth={4}><rect x={-46} y={-66} width={92} height={62} rx={8} fill="url(#cRed)" /><ellipse cx={0} cy={-66} rx={46} ry={12} fill="#fff8e6" /><path d="M-46 -50L-23 -12L0 -46L23 -12L46 -50" fill="none" stroke="#ffe08a" />
        <path d={`M-52 ${-116 + b * 30}L-14 ${-74 - (1 - b) * 18 * on}M52 ${-86 - b * 30}L14 ${-74 - b * 18}`} strokeWidth={8} strokeLinecap="round" /></g>
    </g>
  );
};
