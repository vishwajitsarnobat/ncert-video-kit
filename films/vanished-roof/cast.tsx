// The cast, the roof sheets and the props. People and places are painted (pictures.json); everything else is drawn here.
import React, {useId} from 'react';
import {PaintedFace, type Head} from './faces';
import {Eye, Pic, back, cl, ei, eio, eo, hOf, mix, pr, rnd, sc, sn, type Mood, type P, type View} from '@kit';
import {Txt, fit, fontFamily, K, INK} from './text';

export const NAVY = '#17324d', CORAL = '#e4583f', LINE = '#3a2414';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const bump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));
/** a ringing that dies away */
export const ring = (t: number, a: number, f = 9, k = 3) => (t < a ? 0 : Math.sin((t - a) * f * 6.283) * Math.exp(-(t - a) * k));
const uid = () => useId().replace(/\W/g, '');

/* ==== measured on the pictures (work/check/heads.jpg). Run work/tools/degreen.py after every "cut". ==== */
const W1 = '#d08a5a';
export const HEADS: Record<string, Head> = {
  gasp: {x: 206, y: 112, r: 42, nose: 22, lips: 39, skin: W1, build: 'woman'},
  blame: {x: 186, y: 107, r: 41, nose: 22, lips: 38, turn: 28, mouth: -9, skin: W1, build: 'woman'},
  spy: {x: 140, y: 106, r: 38, nose: 22, lips: 31, turn: 16, skin: W1, build: 'woman'},
  glad: {x: 163, y: 110, r: 41, nose: 22, lips: 39, turn: -28, mouth: 13, skin: W1, build: 'woman'},
  box: {x: 104, y: 112, r: 43, nose: 21, lips: 35, turn: 26, skin: W1, build: 'child'},
  raise: {x: 125, y: 113, r: 46, nose: 21, lips: 35, turn: 12, tilt: -9, skin: W1, build: 'child'},
  hug: {x: 107, y: 114, r: 46, nose: 21, lips: 35, skin: W1, build: 'child'},
};
/** his two arms in the picture "hug", so that a flat thing can be hugged for real: behind the arms, in front of the shirt */
const ARMS = 'M12 243L24 239L36 242L47 248L87 243L97 230L115 218L122 221L121 230L143 229L148 234L152 243L150 256L143 266L130 270L97 268L60 282L45 287L22 287L11 276ZM191 246L198 270L198 286L186 296L165 302L124 310L104 320L82 321L74 315L65 303L67 291L80 288L97 287L87 280L87 274L97 274L112 278L122 285L140 278L160 268V257L175 248Z';
/** flat things for those arms, in the picture's own pixels */
export const Hugged: React.FC<{kind: 'box' | 'glass' | 'towel'}> = ({kind}) => kind === 'box'
  ? <g stroke={LINE} strokeWidth={3} strokeLinejoin="round"><rect x={37} y={190} width={136} height={156} rx={5} fill="#ffb3c9" /><path d="M37 202H173" stroke="#fff" strokeDasharray="9 6" /><path d="M148 190V346" stroke={CORAL} strokeWidth={12} /><path d="M62 334h30l-4 -14h-22Z" fill="#fff3d3" /><path d="M56 320q4 -14 21 -14t21 14Z" fill="#fffafc" /></g>
  : kind === 'towel' ? <g stroke={LINE} strokeWidth={3} strokeLinejoin="round"><path d="M40 192Q105 178 170 192L176 350Q105 364 34 350Z" fill="url(#gCheck)" /><path d="M40 192Q105 178 170 192L176 350Q105 364 34 350Z" fill="url(#gFold)" /></g>
  : <g strokeLinejoin="round"><rect x={24} y={186} width={162} height={176} rx={9} fill="#d9f3fc" fillOpacity={0.5} stroke="#2f7fa3" strokeWidth={4} /><path d="M40 350L112 198H134L62 350ZM74 350L146 198H153L81 350Z" fill="#fff" opacity={0.75} /><path d="M34 194H164" stroke="#fff" strokeWidth={4} strokeLinecap="round" /></g>;
type Id = 'gasp' | 'blame' | 'spy' | 'glad' | 'box' | 'raise' | 'hug';
const RULER = 760; // Naina's height in the picture; Ayaan is drawn on the same sheet, at the same scale
type KidP = {t: number; id: Id; x: number; y: number; gh: number; mood?: Mood; was?: Mood; since?: number; lx?: number; ly?: number; a?: number; lean?: number; dip?: number; seed?: number; shut?: number; wink?: number; flip?: boolean; over?: any; held?: any};
/** x,y = between the feet; gh = how tall Naina would stand there. Nobody walks: lean and dip only. `over` = things in the picture's own pixels, in front */
export const Kid: React.FC<KidP> = ({t, id, x, y, gh, mood = 'calm', was = mood, since = 0, lx = 0, ly = 0, a = 0, lean = 0, dip = 0, seed = 0.5, shut, wink, flip, over, held}) => {
  const aid = uid();
  const W = 1 / sc(id, 1), H = hOf(id, W), k = gh / RULER;
  return (
    <g>
      <ellipse cx={x} cy={y - 4} rx={gh * 0.17} ry={gh * 0.022} fill={LINE} opacity={0.2} />
      <g transform={`translate(${x} ${y}) rotate(${a}) skewX(${-lean}) scale(${k * (1 + dip * 0.3) * (flip ? -1 : 1)} ${k * (1 - dip) * (1 + sn(t, 2.8, seed) * 0.003)}) translate(${-W / 2} ${-H})`}>
        <Pic id={id} x={0} y={0} w={W} />
        <PaintedFace t={t} head={HEADS[id]} mood={mood} was={was} p={pr(t, since, since + 0.2, eio)} lx={flip ? -lx : lx} ly={ly} seed={seed} shut={shut} wink={wink} only={id === 'spy' ? 'mouth' : undefined} />
        {held && id === 'hug' && <g>{held}<clipPath id={'arms' + aid}><path d={ARMS} /></clipPath><g clipPath={`url(#arms${aid})`}><Pic id="hug" x={0} y={0} w={W} /></g></g>}
        {over}
      </g>
    </g>
  );
};
/** the lying boy, in the picture's own pixels (641 x 189), with a profile face that looks up */
export const Lying: React.FC<{t: number; x: number; y: number; s: number; a?: number; ouch?: number; shut?: boolean}> = ({t, x, y, s, a = 0, ouch = 0, shut}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s}) translate(-600 -128)`}>
    <Pic id="lie" x={0} y={0} w={1 / sc('lie', 1)} />
    <g fill="none" stroke="#1a1a2c" strokeLinecap="round">
      {ouch > 0 ? <><path d="M100 53L114 60L101 68" strokeWidth={4.2} /><path d="M88 47Q90 58 86 70" strokeWidth={4.4} /></>
        : shut ? <><path d="M106 50Q117 58 107 70" strokeWidth={4.2} /><path d="M90 50Q93 60 89 70" strokeWidth={4} /></>
        : <><ellipse cx={108} cy={59} rx={5.5} ry={9} fill="#f8ebdd" stroke="#1a1a2c" strokeWidth={2.4} /><circle cx={105} cy={58} r={4.2} fill="#3a1c14" stroke="none" /><path d="M89 50Q92 60 88 70" strokeWidth={4} /></>}
      <path d={ouch > 0 ? 'M150 46Q160 52 155 60Q148 56 150 46Z' : 'M153 43Q149 52 155 60'} stroke="#7c3030" strokeWidth={3} fill={ouch > 0 ? '#5c1d24' : 'none'} />
    </g>
  </g>
);

/* ---- places ---- */
export type V = {cx: number; cy: number; z: number};
const HEAD = 270;
const pin = (v: V, head = 0) => { const z = Math.max(1.02, v.z); return {z, cx: 960 + cl(v.cx - 960, -(1050 - 960 / z), 1050 - 960 / z), cy: 540 + cl(v.cy - 540, -(588 + head - 540 / z), 588 - 540 / z)}; };
export const breathe = (t: number, v: V): V => ({cx: v.cx + sn(t, 7.3) * 5, cy: v.cy + sn(t, 5.9) * 3, z: v.z * (1 + sn(t, 8.7) * 0.004)});
export const shake = (v: V, t: number, a: number, size = 14, d = 0.4): V => { const k = t < a || t > a + d ? 0 : (1 - (t - a) / d) ** 2 * size; return {...v, cx: v.cx + Math.sin(t * 91) * k, cy: v.cy + Math.cos(t * 77) * k}; };
export const Set: React.FC<{id: string; v: V; blur?: number; children?: any; wash?: string; o?: number}> = ({id, v, blur = 0, children, wash, o = 0}) => {
  const f = pin(v, id === 'room' ? HEAD : 0), cid = uid();
  return (
    <g transform={`translate(960 540) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>
      {id === 'room' && f.cy - 540 / f.z < -53 && <g><clipPath id={cid}><rect x={-96} y={-54 - HEAD - 6} width={2112} height={HEAD + 8} /></clipPath><g clipPath={`url(#${cid})`}><g transform="translate(0 -107) scale(1 -1)"><Pic id={blur ? id + '_blur' : id} x={-96} y={-54} w={2112} /></g></g></g>}
      <Pic id={blur ? id + '_blur' : id} x={-96} y={-54} w={2112} />
      {wash && <rect x={-96} y={-54} width={2112} height={1188} fill={wash} opacity={o} />}
      {children}
    </g>
  );
};
export const Paint: React.FC = () => (
  <defs>
    <filter id="fog" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="15" /></filter>
    <filter id="fog2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7" /></filter>
    <radialGradient id="gFur" cx=".38" cy=".25" r=".9"><stop offset="0" stopColor="#b98050" /><stop offset=".6" stopColor="#8f5b35" /><stop offset="1" stopColor="#6d4226" /></radialGradient>
    <radialGradient id="gTan" cx=".4" cy=".25" r=".9"><stop offset="0" stopColor="#ffe6c2" /><stop offset="1" stopColor="#e8b984" /></radialGradient>
    <linearGradient id="gSteel" x1="0" y1="0" x2="1" y2=".5"><stop offset="0" stopColor="#a9bccb" /><stop offset=".22" stopColor="#f4fafd" /><stop offset=".4" stopColor="#b3c6d4" /><stop offset=".62" stopColor="#e3eef5" /><stop offset=".8" stopColor="#9db3c4" /><stop offset="1" stopColor="#cfdee8" /></linearGradient>
    <linearGradient id="gBrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff0b0" /><stop offset=".5" stopColor="#eab84a" /><stop offset="1" stopColor="#b57a25" /></linearGradient>
    <linearGradient id="gCopper" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c7693c" /><stop offset=".25" stopColor="#ffc59a" /><stop offset=".55" stopColor="#dd8350" /><stop offset="1" stopColor="#a34e2a" /></linearGradient>
    <linearGradient id="gWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2c78a" /><stop offset="1" stopColor="#c98c4d" /></linearGradient>
    <linearGradient id="gWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d6f3ff" /><stop offset="1" stopColor="#7cc6ea" /></linearGradient>
    <linearGradient id="gFrost" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#d5e9f2" /></linearGradient>
    <linearGradient id="gGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity=".42" /><stop offset=".35" stopColor="#dff6ff" stopOpacity=".12" /><stop offset="1" stopColor="#bfeaff" stopOpacity=".3" /></linearGradient>
    <linearGradient id="gBird" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a5570" /><stop offset="1" stopColor="#1f2740" /></linearGradient>
    <linearGradient id="gBeak" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe27a" /><stop offset="1" stopColor="#f09a24" /></linearGradient>
    <pattern id="gCheck" width="64" height="64" patternUnits="userSpaceOnUse"><rect width="64" height="64" fill="#fff6ea" /><rect width="32" height="64" fill="#f0705a" opacity=".5" /><rect width="64" height="32" fill="#f0705a" opacity=".5" /></pattern>
    <linearGradient id="gFold" x1="0" y1="0" x2="1" y2="0" spreadMethod="reflect">{[0, 0.2, 0.4, 0.6, 0.8, 1].map((q, i) => <stop key={q} offset={q} stopColor={i % 2 ? '#7a2c1c' : '#ffffff'} stopOpacity={i % 2 ? 0.2 : 0.25} />)}</linearGradient>
  </defs>
);

/** a cartoon face for a thing (a sheet, a kettle, a cube): inked eyes that blink, two brows, one mouth. r = the size of the face */
export const Face: React.FC<{t: number; r: number; mood?: Mood; lx?: number; ly?: number; skin?: string; ink?: string; gap?: number; seed?: number}> = ({t, r, mood = 'calm', lx = 0, ly = 0, ink = NAVY, gap = 0.33, seed = 0}) => {
  const k = r / 100, ph = (t + seed * 1.7) % 3.7, blink = mood === 'shock' ? 0 : ph < 0.17 ? Math.sin((ph / 0.17) * Math.PI) : 0, shut = mood === 'laugh' || blink > 0.75, big = mood === 'shock' ? 1.2 : mood === 'sour' ? 0.78 : 1, e = 17 * big * (1 - blink);
  const brow: Partial<Record<Mood, number[]>> = {shock: [-2, 0], worry: [-3, 8], sour: [3, -8], sly: [0, -5]}, b = brow[mood];
  return (
    <g transform={`scale(${k})`} stroke={ink} strokeLinecap="round" strokeLinejoin="round" fill="none">
      {[-1, 1].map((d) => <g key={d} transform={`translate(${d * gap * 100} -8)`}>
        {shut ? <path d={mood === 'laugh' ? 'M-13 5Q0 -13 13 5' : 'M-13 0Q0 8 13 0'} strokeWidth={6} />
          : <><ellipse rx={13.5 * Math.min(big, 1.1)} ry={e} fill="#fffef8" strokeWidth={3.6} /><ellipse cx={lx * 4.5} cy={ly * 5 * (1 - blink)} rx={mood === 'shock' ? 5.5 : 7.6} ry={Math.min(e * 0.72, mood === 'shock' ? 6.5 : 9.6)} fill={ink} stroke="none" /><circle cx={lx * 4.5 + 2.6} cy={ly * 5 - 3.4} r={blink > 0.3 ? 0 : 2.7} fill="#fff" stroke="none" /></>}
        {b && <path d={`M${-d * 11} ${-27 + b[0] - b[1] / 2}L${d * 13} ${-27 + b[0] + b[1] / 2}`} strokeWidth={6} />}
      </g>)}
      {mood === 'laugh' || mood === 'happy' ? <path d="M-20 24Q0 31 20 24Q17 50 0 50T-20 24Z" fill="#8c2f3a" strokeWidth={5} /> : mood === 'shock' ? <ellipse cy={33} rx={8} ry={11} fill="#8c2f3a" strokeWidth={5} />
        : <path d={mood === 'worry' ? 'M-14 36Q0 24 14 36' : mood === 'sour' ? 'M-13 33Q0 28 13 33' : mood === 'sly' ? 'M-13 28Q6 38 18 22' : 'M-17 25Q0 40 17 25'} strokeWidth={6} />}
    </g>
  );
};

/* ---- Tinku: x,y = where he sits. About 225 tall at s = 1 ---- */
export type TM = 'calm' | 'joy' | 'shock' | 'guilty' | 'sly' | 'bliss' | 'sad';
type TinkuP = {t: number; x: number; y: number; s?: number; sy?: number; a?: number; mood?: TM; lx?: number; ly?: number; l?: P; r?: P; tongue?: number; legs?: 'sit' | 'fly'; flip?: boolean; shut?: number; head?: P; tilt?: number; hat?: any; face?: any; hold?: any; tail?: number; seed?: number; arms?: 'front' | 'back'};
export const Tinku: React.FC<TinkuP> = ({t, x, y, s = 1, sy = 1, a = 0, mood = 'calm', lx = 0, ly = 0, l = [-46, -34], r = [46, -34], tongue = 0, legs = 'sit', flip, shut = 0, head = [0, 0], tilt = 0, hat, face, hold, tail = 1, seed = 0, arms}) => {
  const br = 1 + sn(t, 2.3, seed) * 0.012, ph = (t + seed) % 3.4, blink = mood !== 'shock' && ph < 0.16 ? Math.sin((ph / 0.16) * Math.PI) : 0;
  const c = mood === 'bliss' || mood === 'joy' ? 1 : Math.max(shut, blink), happy = mood === 'bliss' || mood === 'joy', w = sn(t, 2.1, seed) * 14;
  const arm = (h: P, d: number) => { const p: P = [d * 40, -104], e: P = [mix(p[0], h[0], 0.45) + d * 30, mix(p[1], h[1], 0.5) + 12], q = `M${p[0]} ${p[1]}Q${e[0]} ${e[1]} ${h[0]} ${h[1]}`;
    return <g key={d} fill="none" strokeLinecap="round"><path d={q} stroke={LINE} strokeWidth={30} /><path d={q} stroke="#94603a" strokeWidth={21} /><circle cx={h[0]} cy={h[1]} r={16} fill="url(#gTan)" stroke={LINE} strokeWidth={4.5} /></g>; };
  const brow = {calm: [0, 0], joy: [4, 0], shock: [12, 0], guilty: [6, -9], sly: [2, 8], bliss: [2, 0], sad: [2, -12]}[mood];
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -s : s) * (2 - sy > 0.4 ? 1 + (1 - sy) * 0.6 : 1)} ${s * sy})`} strokeLinejoin="round">
      <g fill="none" strokeLinecap="round" transform={`scale(${tail} 1)`}><path d={`M44 -18C120 ${0 + w * 0.3} 150 ${-70 + w} 116 ${-112 + w}C96 ${-138 + w} 66 ${-112 + w} 88 ${-92 + w}`} stroke={LINE} strokeWidth={23} /><path d={`M44 -18C120 ${0 + w * 0.3} 150 ${-70 + w} 116 ${-112 + w}C96 ${-138 + w} 66 ${-112 + w} 88 ${-92 + w}`} stroke="#94603a" strokeWidth={14} /></g>
      <g stroke={LINE} strokeWidth={5}>
        {legs === 'fly' && [-1, 1].map((d) => { const k = sn(t, 0.3, d * 0.25) * 10; return <g key={d}><path d={`M${d * 28} -30Q${d * 70} ${-20 + k} ${d * 78} ${22 + k}`} fill="none" strokeWidth={31} strokeLinecap="round" /><path d={`M${d * 28} -30Q${d * 70} ${-20 + k} ${d * 78} ${22 + k}`} fill="none" stroke="#94603a" strokeWidth={22} strokeLinecap="round" /><ellipse cx={d * 82} cy={32 + k} rx={24} ry={14} fill="url(#gTan)" transform={`rotate(${d * 30} ${d * 82} ${32 + k})`} /></g>; })}
        <ellipse cx={0} cy={-64} rx={56} ry={62 * br} fill="url(#gFur)" /><ellipse cx={0} cy={-58} rx={37} ry={45 * br} fill="url(#gTan)" stroke="none" />
        {legs === 'sit' && [-1, 1].map((d) => <g key={d}><ellipse cx={d * 46} cy={-22} rx={35} ry={23} fill="url(#gFur)" transform={`rotate(${d * 14} ${d * 46} -22)`} /><path d={`M${d * 42} 0H${d * 84}Q${d * 96} -2 ${d * 90} -14Q${d * 70} -26 ${d * 44} -16Q${d * 34} -6 ${d * 42} 0Z`} fill="url(#gTan)" /><path d={`M${d * 74} -14V-5M${d * 83} -12V-4`} strokeWidth={3} strokeLinecap="round" /></g>)}
      </g>
      {arms !== 'front' && arm(l, -1)}{arms === 'back' && arm(r, 1)}
      <g transform={`translate(${head[0]} ${-160 + head[1]}) rotate(${tilt + sn(t, 3.7, seed) * 1.6})`} stroke={LINE} strokeWidth={5}>
        {[-1, 1].map((d) => <g key={d}><circle cx={d * 62} cy={0} r={22} fill="url(#gFur)" /><circle cx={d * 62} cy={1} r={12} fill="#e9a988" stroke="none" /></g>)}
        <path d="M-58 4C-62 -46 -30 -64 -8 -62Q-14 -76 -4 -84Q0 -74 6 -80Q14 -74 10 -62C34 -62 62 -44 58 4C56 42 30 54 0 54S-56 42 -58 4Z" fill="url(#gFur)" />
        <path d="M0 -26C-14 -44 -46 -36 -44 -6C-43 10 -48 20 -42 32C-32 50 32 50 42 32C48 20 43 10 44 -6C46 -36 14 -44 0 -26Z" fill="url(#gTan)" strokeWidth={3} />
        <g stroke="none">
          {[-1, 1].map((d) => c > 0.9 ? <path key={d} d={`M${d * 21 - 12} ${happy ? 0 : -4}Q${d * 21} ${happy ? -16 : 8} ${d * 21 + 12} ${happy ? 0 : -4}`} fill="none" stroke={LINE} strokeWidth={5} strokeLinecap="round" />
            : <g key={d}><ellipse cx={d * 21} cy={-6} rx={12.5} ry={(mood === 'shock' ? 18 : 15) * (1 - c)} fill="#fffdf6" stroke={LINE} strokeWidth={3} /><ellipse cx={d * 21 + lx * 5} cy={-6 + ly * 6 * (1 - c)} rx={mood === 'shock' ? 5 : 7.5} ry={(mood === 'shock' ? 6 : 8.5) * (1 - c)} fill="#24140c" /><circle cx={d * 21 + lx * 5 + 2.6} cy={-9 + ly * 6} r={2.6 * (1 - c)} fill="#fff" /></g>)}
          {[-1, 1].map((d) => <path key={d} d={`M${d * 10} ${-30 - brow[0] + (mood === 'sly' ? brow[1] * 0.6 : brow[1] * 0.6)}L${d * 32} ${-30 - brow[0] - brow[1] * 0.6}`} stroke={LINE} strokeWidth={5.5} strokeLinecap="round" />)}
          <path d="M-7 12Q0 8 7 12Q4 19 0 19T-7 12Z" fill={LINE} />
          {tongue > 0 && <path d={`M-9 30V${32 + 26 * tongue}Q0 ${46 + 30 * tongue} 9 ${32 + 26 * tongue}V30Z`} fill="#f27a86" stroke={LINE} strokeWidth={3} />}
          {mood === 'joy' ? <path d="M-20 26Q0 32 20 26Q16 48 0 48T-20 26Z" fill="#7c2430" stroke={LINE} strokeWidth={4} /> : mood === 'shock' ? <ellipse cy={35} rx={8} ry={11} fill="#7c2430" stroke={LINE} strokeWidth={4} />
            : <path d={mood === 'guilty' ? 'M-18 32q6 -7 12 0t12 0t12 0' : mood === 'sad' ? 'M-16 36Q0 24 16 36' : mood === 'sly' ? 'M-14 30Q6 40 22 24' : 'M-19 27Q0 42 19 27'} fill="none" stroke={LINE} strokeWidth={5} strokeLinecap="round" />}
          {(mood === 'bliss' || mood === 'joy' || mood === 'guilty') && [-1, 1].map((d) => <ellipse key={d} cx={d * 34} cy={16} rx={9} ry={6} fill="#ee7d62" opacity={0.5} />)}
          {face}
        </g>
        {hat}
      </g>
      {arms === 'front' && arm(l, -1)}{arms !== 'back' && arm(r, 1)}
      {hold}
    </g>
  );
};
/** Tinku on a glass roof, seen from the bed below: a furry bottom and two flat feet. peek = he bends down to look at us */
export const Below: React.FC<{t: number; x: number; y: number; s?: number; k?: number; peek?: number; scratch?: number; bus?: number}> = ({t, x, y, s = 1, k = 1, peek = 0, scratch = 0, bus = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + bus * 0.75) * (2 - k)} ${s * (1 - bus * 0.12) * k})`} stroke={LINE} strokeWidth={6} strokeLinejoin="round">
    <path d={`M20 -90C60 -200 160 -190 ${150 + sn(t, 2) * 12} -110`} fill="none" strokeWidth={36} strokeLinecap="round" opacity={1 - bus} /><path d={`M20 -90C60 -200 160 -190 ${150 + sn(t, 2) * 12} -110`} fill="none" stroke="#94603a" strokeWidth={24} strokeLinecap="round" opacity={1 - bus} />
    {scratch > 0 && <g><path d={`M-90 -40Q-210 -70 ${-190 + Math.sin(t * 26) * 14} 40`} fill="none" strokeWidth={42} strokeLinecap="round" /><path d={`M-90 -40Q-210 -70 ${-190 + Math.sin(t * 26) * 14} 40`} fill="none" stroke="#94603a" strokeWidth={30} strokeLinecap="round" /></g>}
    <ellipse rx={138} ry={112} fill="url(#gFur)" />
    <path d="M0 -84V-10" strokeWidth={5} opacity={0.5} strokeLinecap="round" /><ellipse cx={-46} cy={-30} rx={54} ry={48} fill="#e7a98a" stroke="none" opacity={0.85} /><ellipse cx={46} cy={-30} rx={54} ry={48} fill="#e7a98a" stroke="none" opacity={0.85} />
    <path d="M-36 -50q-12 10 -10 26M56 -50q-12 10 -10 26" stroke="#fff" strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" />
    {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 98} 96) rotate(${d * -14 + sn(t, 1.3, d * 0.2) * 3})`}><path d="M-36 -8C-40 60 40 60 36 -8C36 -46 -36 -46 -36 -8Z" fill="url(#gTan)" />{[-30, -10, 10, 30].map((q) => <circle key={q} cx={q} cy={-46 + Math.abs(q) * 0.25} r={12} fill="url(#gTan)" strokeWidth={5} />)}<ellipse cy={18} rx={20} ry={14} fill="#eba98d" stroke="none" opacity={0.7} /></g>)}
    {peek > 0 && <g transform={`translate(0 ${70 + peek * 110}) rotate(180) scale(1.25)`}><g transform="translate(0 0)"><MonkeyFace t={t} /></g></g>}
  </g>
);
const MonkeyFace: React.FC<{t: number}> = ({t}) => (
  <g transform="translate(0 160)"><clipPath id="mf"><rect x={-100} y={-260} width={200} height={156} /></clipPath><g clipPath="url(#mf)" stroke="none"><Tinku t={t} x={0} y={0} mood="joy" l={[-46, -20]} r={[46, -20]} tail={0} /></g></g>
);

/* ---- a great hornbill, flying to the right. s = 1 is about 330 long ---- */
export const Hornbill: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; a?: number; fly?: number; mood?: Mood; lx?: number; ly?: number; seed?: number}> = ({t, x, y, s = 1, flip, a = 0, fly = 1, mood = 'calm', lx = 0.4, ly = 0, seed = 0}) => {
  const f = fly ? sn(t, 0.62, seed) : 0;
  const wing = (k: number, c: string) => <path d={`M-30 -14C${-50} ${-40 * k} ${-96} ${-128 * k} ${-128} ${-150 * k}Q-108 ${-104 * k} -112 ${-96 * k}Q-84 ${-90 * k} -84 ${-70 * k}Q-56 ${-60 * k} -50 ${-34 * k}Q10 ${-30 * k} 46 -6Z`} fill={c} />;
  return (
    <g transform={`translate(${x} ${y + (fly ? f * 9 : 0)}) rotate(${a}) scale(${flip ? -s : s} ${s})`} stroke="#12182b" strokeWidth={5} strokeLinejoin="round">
      {fly > 0 && wing(0.55 + f * 0.75, '#39435e')}
      <path d="M-76 -2L-176 -24Q-190 4 -174 26L-76 18Z" fill="#fff8ea" /><path d="M-128 -13L-150 -18L-148 21L-126 20Z" fill="#1f2740" stroke="none" />
      <path d="M-86 6C-70 -40 10 -46 64 -26C84 -8 70 26 30 36C-20 48 -76 40 -86 6Z" fill="url(#gBird)" />
      <path d="M30 -30C54 -58 88 -62 100 -40C108 -16 84 8 52 14C40 0 32 -12 30 -30Z" fill="#fff3cf" />
      <circle cx={96} cy={-42} r={29} fill="#2a3350" />
      <path d="M112 -56C150 -66 200 -46 214 0C184 -18 150 -20 114 -22Z" fill="url(#gBeak)" /><path d="M92 -66C108 -92 156 -88 172 -62C152 -58 128 -56 110 -54Z" fill="#ffd34d" /><path d="M116 -26C150 -26 180 -16 200 2C170 -4 142 -8 116 -14Z" fill="#e98a1f" />
      <g stroke="none"><Eye x={100} y={-46} r={11} ry={mood === 'shock' ? 15 : 12} lx={lx} ly={ly} p={mood === 'shock' ? 0.36 : 0.58} skin="#2a3350" w="#fff" pc="#12182b" closed={mood === 'laugh' ? 1 : 0} happy={mood === 'laugh'} line="#fff" /></g>
      {fly > 0 && wing(0.75 + f * 0.95, 'url(#gBird)')}
      {fly > 0 ? <path d="M-10 -20Q-60 -44 -84 -70" fill="none" stroke="#fff3cf" strokeWidth={9} strokeLinecap="round" opacity={0.9} transform={`scale(1 ${0.75 + f * 0.95})`} /> : <><path d="M-50 -8Q-6 26 44 0" fill="none" stroke="#fff3cf" strokeWidth={8} strokeLinecap="round" /><path d="M-8 36V58M-22 60H8M18 34V58M4 60H34" stroke="#d98b2e" strokeWidth={8} strokeLinecap="round" /></>}
    </g>
  );
};

/* ---- the roof in the bedroom: a sloping sheet on the front beam ---- */
export type Mat = 'cloth' | 'steel' | 'frost' | 'glass' | 'sugar';
const Q = {f: 236, b: 84, fl: 128, fr: 1792, bl: 236, br: 1684};
export const ROOF_Y = 178; // where somebody sits on it
const Glints: React.FC<{t: number; n?: number}> = ({t, n = 3}) => <g fill="#fff" opacity={0.7}>{[...Array(n)].map((_, i) => { const X = 330 + i * 480 + sn(t, 6, i * 0.3) * 24; return <path key={i} d={`M${X} 228L${X + 92} 92H${X + 150}L${X + 58} 228ZM${X + 84} 228L${X + 176} 92H${X + 194}L${X + 102} 228Z`} opacity={0.75} />; })}</g>;
/** kind, lift = how far above the frame it hangs, sag = how deep somebody sinks it, behind = what flies past on the far side */
export const Roof: React.FC<{t: number; kind: Mat; lift?: number; sag?: number; sx?: number; shiver?: number; behind?: any; wet?: number; o?: number; shine?: number; tilt?: number; face?: Mood | null; fx?: number; flx?: number}> = ({t, kind, lift = 0, sag = 0, sx = 960, shiver = 0, behind, wet = 0, o = 1, shine = 0, tilt = 0, face = null, fx = 430, flx = 0}) => {
  const id = uid(), j = shiver * 9, dip = Math.min(sag, 62);
  const top = (d: number) => `M${Q.fl} ${Q.f + d}L${Q.bl} ${Q.b + d}${kind === 'cloth' ? `C${sx - 300} ${Q.b + d} ${sx - 130} ${Q.b + d + dip} ${sx} ${Q.b + d + dip}S${sx + 300} ${Q.b + d} ${Q.br} ${Q.b + d}` : `H${Q.br}`}L${Q.fr} ${Q.f + d}Z`;
  return (
    <g opacity={o}>
      <g fill="none" stroke={LINE} strokeWidth={9}>{[[Q.bl + 40, Q.b], [Q.br - 40, Q.b], [Q.fl + 40, Q.f - 12], [Q.fr - 40, Q.f - 12]].map(([X, Y], i) => <path key={i} d={`M${X} ${Y - lift}L${mix(X, 960, 0.35)} ${-400 - lift * 0.4}`} opacity={cl(lift / 60)} />)}</g>
      <g transform={`translate(0 ${-lift + ring(t, 0, 0)}) rotate(${tilt} 960 200)`}>
        <clipPath id={id}><path d={top(0)} /></clipPath>
        {/* the underside, seen through the gap below the beam */}
        {lift < 8 && kind !== 'glass' && kind !== 'sugar' && <path d="M244 324Q960 450 1702 324Z" fill={kind === 'steel' ? '#93a9ba' : kind === 'cloth' ? '#e9a897' : '#eef7fb'} opacity={kind === 'frost' ? 0.72 : 1} />}
        {shiver !== 0 && [-1, 1].map((d) => <path key={d} d={top(d * j)} fill="none" stroke={NAVY} strokeWidth={5} opacity={0.4} />)}
        <g transform={`translate(0 ${j * 0.4})`}>
          {kind === 'cloth' && <><path d={top(0)} fill="url(#gCheck)" /><path d={top(0)} fill="url(#gFold)" />{wet > 0 && <g clipPath={`url(#${id})`}>{[...Array(16)].map((_, i) => <ellipse key={i} cx={220 + rnd(i * 3) * 1480} cy={110 + rnd(i * 7) * 110} rx={64 * cl(wet * 2 - rnd(i))} ry={20 * cl(wet * 2 - rnd(i))} fill="#a5402f" opacity={0.28} />)}</g>}</>}
          {kind === 'steel' && <><path d={top(0)} fill="url(#gSteel)" /><g clipPath={`url(#${id})`}>{[...Array(9)].map((_, i) => <path key={i} d={`M${240 + i * 180} 84L${128 + i * 208} 236`} stroke="#7f97a9" strokeWidth={4} opacity={0.6} />)}{shine > 0 && shine < 1 && <path d={`M${mix(-200, 1900, shine)} 260L${mix(-60, 2040, shine)} 60H${mix(180, 2280, shine)}L${mix(40, 2140, shine)} 260Z`} fill="#fff" opacity={0.95} />}</g></>}
          {kind === 'frost' && <g clipPath={`url(#${id})`}><g transform={`translate(0 ${lift})`}><Pic id="room_blur" x={-96} y={-54} w={2112} /></g><g filter="url(#fog)">{behind}</g><rect x={0} y={0} width={1920} height={300} fill="#f3fafd" opacity={0.6} /><g fill="#fff" opacity={0.75}>{[...Array(90)].map((_, i) => <circle key={i} cx={130 + rnd(i) * 1660} cy={86 + rnd(i * 5) * 150} r={1.5 + rnd(i * 3) * 2.5} />)}</g></g>}
          {(kind === 'glass' || kind === 'sugar') && <g clipPath={`url(#${id})`}>{behind}<path d={top(0)} fill="url(#gGlass)" />{kind === 'sugar' && <path d={top(0)} fill="#ffd9e6" opacity={0.28} />}<Glints t={t} /></g>}
          {kind !== 'cloth' ? <><path d={`M${Q.fl} ${Q.f}H${Q.fr}V${Q.f + 15}H${Q.fl}Z`} fill={kind === 'steel' ? '#8aa2b4' : kind === 'frost' ? '#d3e9f2' : kind === 'sugar' ? '#ffd3e2' : '#8fd6ee'} stroke={LINE} strokeWidth={3} opacity={kind === 'glass' ? 0.9 : 1} /><path d={`M${Q.fl + 14} ${Q.f + 4}H${Q.fr - 14}`} stroke="#fff" strokeWidth={4} opacity={0.9} /></>
            : <path d={`M${Q.fl} ${Q.f}${[...Array(26)].map((_, i) => `q32 ${22 + sn(t, 1.6, i * 0.16) * 6} 64 0`).join('')}`} fill="#f0705a" stroke={LINE} strokeWidth={4} />}
          <path d={top(0)} fill="none" stroke={kind === 'glass' || kind === 'sugar' ? '#3f8fb0' : LINE} strokeWidth={kind === 'glass' || kind === 'sugar' ? 4 : 6} strokeLinejoin="round" />
          {face && <g transform={`translate(${fx} 156) scale(1 .9)`}><Face t={t} r={145} mood={face} lx={flx} ly={0.4} skin={kind === 'steel' ? '#c9d8e2' : '#fff0e6'} ink={NAVY} gap={0.36} seed={0.3} /></g>}
        </g>
      </g>
    </g>
  );
};
/** the painted beam once more, in front of whoever sinks behind it */
export const Beam: React.FC = () => { const id = uid(); return <g><clipPath id={id}><rect x={-96} y={250} width={2112} height={75} /></clipPath><g clipPath={`url(#${id})`}><Pic id="room" x={-96} y={-54} w={2112} /></g></g>; };
/** rain over the bedroom. stop = the roof holds it; leak 0..1 = how much comes through */
export const RoomRain: React.FC<{t: number; a: number; b?: number; leak?: number; roof?: boolean}> = ({t, a, b = 1e9, leak = 0, roof = true}) => {
  const o = pr(t, a, a + 0.3) * (1 - pr(t, b - 0.3, b));
  if (o <= 0) return null;
  return (
    <g opacity={o} strokeLinecap="round" fill="none">
      {[...Array(120)].map((_, i) => { const X = rnd(i * 7) * 2000 - 40, end = roof ? 96 + rnd(i * 5) * 128 : 240, sp = 0.42 + rnd(i) * 0.14, p = (t / sp + rnd(i * 3)) % 1, y = mix(-360, end, p); return <g key={i}><path d={`M${X} ${y}l-7 -40`} stroke="#fff" strokeWidth={7} opacity={0.45} /><path d={`M${X} ${y}l-7 -40`} stroke="#4f9fcb" strokeWidth={3.5} />{roof && p < 0.4 && <path d={`M${X - 12 - p * 16} ${end - 8 - p * 22}l-3 -4M${X + 12 + p * 16} ${end - 8 - p * 22}l3 -4`} stroke="#fff" strokeWidth={5} opacity={1 - p * 2.5} />}</g>; })}
      {leak > 0 && [...Array(26)].map((_, i) => { if (rnd(i * 11) > leak) return null; const X = 760 + rnd(i * 13) * 900, sp = 0.75 + rnd(i) * 0.4, p = (t / sp + rnd(i * 3)) % 1, y = mix(350, 985, p * p); return <g key={i}><Drop x={X} y={y} r={11} />{p < 0.25 && <ellipse cx={X} cy={985} rx={10 + p * 120} ry={3 + p * 22} stroke="#5fb0da" strokeWidth={4} opacity={1 - p * 4} />}</g>; })}
    </g>
  );
};
export const Drop: React.FC<{x: number; y: number; r: number; c?: string}> = ({x, y, r, c = '#6fc0ea'}) => <g transform={`translate(${x} ${y}) scale(${r / 10})`}><path d="M0 -17C4 -8 10 -3 10 4A10 10 0 0 1 -10 4C-10 -3 -4 -8 0 -17Z" fill={c} stroke={c === '#6fc0ea' ? '#2d7fae' : '#8a4a1e'} strokeWidth={2.4} /><ellipse cx={-3.6} cy={4} rx={2.4} ry={4} fill="#fff" opacity={0.9} /></g>;

/* ---- looking up from the bed ---- */
const PANE = 'M112 98H1806L1582 953H345Z';
export const Up: React.FC<{t: number; v: V; kind?: Mat | null; behind?: any; rain?: number; on?: any; etch?: string; at?: number; front?: any; slide?: number; clear?: number; wash?: number}> = ({t, v, kind = null, behind, rain = 0, on, etch, at = 0, front, slide = 1, clear = 0, wash = 0}) => {
  const id = uid(), id2 = uid(), foggy = kind === 'frost';
  const drops = rain > 0 && <g opacity={rain}>{[...Array(34)].map((_, i) => { const sp = 0.9 + rnd(i) * 0.7, p = (t / sp + rnd(i * 3)) % 1, k = Math.floor(t / sp + rnd(i * 3)), X = 300 + rnd(i * 5 + k * 3) * 1320, Y = 150 + rnd(i * 9 + k * 7) * 740; return <g key={i} transform={`translate(${X} ${Y + (p > 0.35 ? (p - 0.35) * 90 : 0)})`}>{p < 0.35 ? <><circle r={10 + p * 130} fill="none" stroke="#fff" strokeWidth={6 * (1 - p * 2.8)} opacity={0.9} /><circle r={9} fill="#bfe6fa" stroke="#4f9fcb" strokeWidth={3} /></> : <g opacity={1 - (p - 0.35) / 0.65}><path d="M0 -40V0" stroke="#fff" strokeWidth={7} opacity={0.55} strokeLinecap="round" /><circle r={11} fill="#c9ecfc" stroke="#4f9fcb" strokeWidth={3} /><circle cx={-3} cy={-3} r={3.4} fill="#fff" /></g>}</g>; })}</g>;
  return (
    <Set id="skyup" v={v}>
      <clipPath id={id}><path d={PANE} /></clipPath>
      <clipPath id={id2}><rect x={0} y={98 - 900 * (1 - slide)} width={1920} height={870} /></clipPath>
      <g clipPath={`url(#${id})`}>
        {!foggy && behind}
        {wash > 0 && <rect width={1920} height={1080} fill="#8fb6e0" opacity={wash} />}
        {foggy && slide >= 1 && <><Pic id="skyup_blur" x={-96} y={-54} w={2112} /><g filter="url(#fog)">{behind}</g><rect width={1920} height={1080} fill="#f3fafd" opacity={0.5 - clear * 0.2} /><g fill="#fff" opacity={0.8}>{[...Array(230)].map((_, i) => <circle key={i} cx={110 + rnd(i) * 1700} cy={98 + rnd(i * 5) * 860} r={1.5 + rnd(i * 3) * 3} />)}</g></>}
        <g clipPath={`url(#${id2})`}>
          {kind === 'steel' && <><rect width={1920} height={1080} fill="url(#gSteel)" />{[0, 1, 2, 3, 4].map((i) => <g key={i}><path d={`M${330 + i * 315} 98V960`} stroke="#8199ab" strokeWidth={7} />{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={330 + i * 315} cy={160 + k * 180} r={10} fill="#dfeaf1" stroke="#6b8396" strokeWidth={4} />)}</g>)}</>}
          {kind === 'cloth' && <><g transform="scale(1.6)"><rect width={1200} height={680} fill="url(#gCheck)" /></g><rect width={1920} height={1080} fill="url(#gFold)" /><rect width={1920} height={1080} fill="#8a3524" opacity={0.1} /></>}
          {(kind === 'glass' || kind === 'sugar') && <><rect width={1920} height={1080} fill="url(#gGlass)" />{kind === 'sugar' && <rect width={1920} height={1080} fill="#ffd9e6" opacity={0.14} />}<g fill="#fff" opacity={0.42}><path d="M250 953L640 98H760L370 953ZM420 953L810 98H846L456 953ZM1330 953L1650 98H1720L1400 953Z" /></g></>}
          {on}{drops}
        </g>
        {kind && <path d="M112 98H1806" stroke="#5c3b1f" strokeWidth={16} opacity={0.25} />}
        {etch && t >= at && <Etched t={t} a={at} kind={kind as Mat}>{etch}</Etched>}
      </g>
      {front}
    </Set>
  );
};
/** a word cut into the sheet itself */
const Etched: React.FC<{t: number; a: number; kind: Mat; children: string}> = ({t, a, kind, children}) => {
  const k = popIn(t, a, 0.4), c = kind === 'steel' ? '#2f4a60' : kind === 'frost' ? '#1f6a92' : '#ffffff', e = kind === 'steel' ? '#ffffff' : kind === 'frost' ? '#ffffff' : '#1f6a92', s = 118;
  return (
    <g transform={`translate(985 828) scale(${k})`} fontFamily={fontFamily} fontWeight={800} fontSize={s * K} textAnchor="middle" strokeLinejoin="round">
      {kind === 'steel' ? <><rect x={-300} y={-84} width={600} height={168} rx={22} fill="#e6eff5" stroke="#6b8396" strokeWidth={6} />{[-272, 272].map((q) => <circle key={q} cx={q} r={9} fill="#b7c9d6" stroke="#6b8396" strokeWidth={4} />)}<text y={s * 0.35 + 5} fill={e} opacity={0.95}>{children}</text><text y={s * 0.35} fill={c}>{children}</text></> : <><text y={s * 0.35} fill={e} stroke={e} strokeWidth={kind === 'frost' ? 16 : 20} opacity={kind === 'frost' ? 0.8 : 1}>{children}</text><text y={s * 0.35} fill={c}>{children}</text></>}
    </g>
  );
};
/** two pairs of feet under a blanket, at the foot of the bed */
export const Feet: React.FC<{t: number; y?: number}> = ({t, y = 1000}) => (
  <g stroke={LINE} strokeWidth={6} strokeLinejoin="round">
    {[[640, '#c98454', 0], [800, '#c98454', 0.3], [1120, '#a9683e', 0.6], [1280, '#a9683e', 0.8]].map(([X, c, q], i) => <g key={i} transform={`translate(${X} ${y - 40}) rotate(${(i % 2 ? 9 : -9) + sn(t, 1.7, q as number) * 5})`}><path d="M-46 70V-20C-50 -76 50 -76 46 -20V70Z" fill={c as string} />{[-32, -14, 3, 19, 33].map((d, k) => <circle key={k} cx={(i % 2 ? 1 : -1) * d} cy={-66 + Math.abs(d + 12) * 0.36} r={k ? 11 : 16} fill={c as string} strokeWidth={5} />)}<path d="M-20 10q20 12 40 0" fill="none" strokeWidth={4} opacity={0.5} /></g>)}
    <path d={`M380 1150C400 ${y + 10} 560 ${y - 14} 720 ${y + 6}S880 ${y + 34} 960 ${y + 30}S1100 ${y - 8} 1210 ${y + 2}S1520 ${y + 10} 1540 1150Z`} fill="#fffaf0" /><path d={`M392 1120C480 ${y + 60} 1440 ${y + 60} 1530 1120V1160H392Z`} fill="#f0705a" stroke="none" />
  </g>
);

/* ---- the roof outside ---- */
export const OutRoof: React.FC<{t: number; k?: number; thin?: number}> = ({t, k = 1, thin = 0}) => {
  if (k <= 0 || thin >= 1) return null;
  const hole = [...Array(9)].map((_, i) => ({x: 560 + i * 100, y: 190 + rnd(i * 3) * 90, r: 90 * cl(thin * 1.8 - rnd(i * 5) * 0.7)}));
  const d = 'M340 326Q960 246 1580 326L1470 150Q960 96 450 150Z';
  return (
    <g opacity={k * (1 - cl(thin * 1.6 - 0.9))}>
      <mask id="melt" maskUnits="userSpaceOnUse" x={300} y={60} width={1320} height={420}><rect x={300} y={60} width={1320} height={420} fill="#fff" />{hole.map((h, i) => <ellipse key={i} cx={h.x} cy={h.y} rx={h.r} ry={h.r * 0.6} fill="#000" />)}</mask>
      <g mask="url(#melt)"><path d={d} fill="#ffe3ee" opacity={0.5} /><path d={d} fill="url(#gGlass)" /><g fill="#fff" opacity={0.75}><path d="M600 288L720 118H800L690 280ZM720 278L830 116H852L744 275ZM1240 288L1330 128H1390L1310 296Z" /></g><path d={d} fill="none" stroke="#c9668b" strokeWidth={6} strokeLinejoin="round" /><path d="M340 326Q960 246 1580 326V340Q960 260 340 340Z" fill="#ffc3d8" stroke="#c9668b" strokeWidth={3} /></g>
      {thin > 0 && [...Array(12)].map((_, i) => { const p = (t * 1.5 + rnd(i)) % 1, X = 400 + i * 102; return <Drop key={i} x={X} y={330 - 60 * (1 - Math.abs(X - 960) / 640) + p * 150} r={12 * (1 - p * 0.6)} c="#ffc3d8" />; })}
    </g>
  );
};
export const FarRain: React.FC<{t: number; o?: number; n?: number}> = ({t, o = 1, n = 130}) => <g opacity={o} strokeLinecap="round">{[...Array(n)].map((_, i) => { const q = rnd(i * 4), y = ((rnd(i * 3) * 1300 + t * (1100 + 700 * q)) % 1300) - 120, X = rnd(i * 7) * 2100 - 40; return <path key={i} d={`M${X} ${y}l-10 -${44 + q * 40}`} stroke={i % 3 ? '#eaf7ff' : '#8cc7ea'} strokeWidth={3 + q * 3} opacity={0.75} />; })}</g>;

/* ---- the applicants: a sheet of each material, with manners. x,y = the middle of its bottom edge ---- */
export const Sheet: React.FC<{t: number; kind: Mat; x: number; y: number; s?: number; mood?: Mood; lx?: number; ly?: number; a?: number; bow?: number; wave?: number; o?: number; face?: number; shine?: number; seed?: number; limbs?: boolean}> = ({t, kind, x, y, s = 1, mood = 'happy2', lx = 0, ly = 0, a = 0, bow = 0, wave = 0, o = 1, face = 1, shine = 0, seed = 0, limbs = true}) => {
  const id = uid(), br = sn(t, 2.4, seed) * 2, w = 92, h = 236, soft = kind === 'cloth', b = bow * 40;
  const d = soft ? `M${-w + b * 0.2} 0Q${-w - 10} ${-h * 0.5} ${-w + b + 4} ${-h + b * 0.8}q23 ${-12 - br} 46 0t46 0t46 0t46 0Q${w + 12} ${-h * 0.5} ${w} 0q-23 12 -46 0t-46 0t-46 0t-46 0Z` : `M${-w} -10V${-h + 14}Q${-w} ${-h} ${-w + 14} ${-h}H${w - 14}Q${w} ${-h} ${w} ${-h + 14}V-10Q${w} 0 ${w - 10} 0H${-w + 10}Q${-w} 0 ${-w} -10Z`;
  const fill = {cloth: 'url(#gCheck)', steel: 'url(#gSteel)', frost: 'url(#gFrost)', glass: 'url(#gGlass)', sugar: '#ffe3ee'}[kind], line = kind === 'glass' ? '#2f7fa3' : LINE;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o} strokeLinejoin="round">
      {limbs && <g fill="none" stroke={line} strokeWidth={9} strokeLinecap="round"><path d={`M${-w + 4} -110q-34 24 -30 62`} /><path d={wave ? `M${w - 4} -120q40 -20 ${40 + sn(t, 0.35) * 12} -78` : `M${w - 4} -110q34 24 30 62`} /><path d="M-34 -4V34h-20M34 -4V34h20" /></g>}
      <clipPath id={id}><path d={d} /></clipPath>
      <path d={d} fill={fill} opacity={kind === 'frost' ? 0.93 : 1} />{soft && <path d={d} fill="url(#gFold)" />}
      <g clipPath={`url(#${id})`}>{kind === 'glass' && <g fill="#fff" opacity={0.8}><path d="M-84 -20L30 -240H64L-50 -20ZM-34 -20L80 -240H90L-24 -20Z" /></g>}{kind === 'frost' && [...Array(40)].map((_, i) => <circle key={i} cx={(rnd(i) - 0.5) * 180} cy={-rnd(i * 3) * 230} r={2.2} fill="#a9cddd" opacity={0.6} />)}{shine > 0 && shine < 1 && <path d={`M${mix(-260, 160, shine)} 10L${mix(-160, 260, shine)} -250h70L${mix(-190, 230, shine)} 10Z`} fill="#fff" />}</g>
      <path d={d} fill="none" stroke={line} strokeWidth={6} />{!soft && <path d={`M${-w + 14} ${-h + 12}H${w - 24}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.9} />}
      {face > 0 && <g transform={`translate(${b * 0.6} ${-136 + b * 0.5})`} opacity={face}><Face t={t} r={112} mood={mood} lx={lx} ly={ly} skin={kind === 'steel' ? '#d3e0e9' : kind === 'glass' ? '#d9f3fc' : '#fff'} ink={NAVY} seed={seed} /></g>}
    </g>
  );
};
export const Stool: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={LINE} strokeWidth={6} strokeLinejoin="round"><ellipse cx={0} cy={176} rx={110} ry={13} fill={LINE} stroke="none" opacity={0.2} /><path d="M-56 24L-78 174H-60L-34 24ZM56 24L78 174H60L34 24Z" fill="#b8743a" /><path d="M-62 110H62" strokeWidth={13} /><path d="M-62 110H62" stroke="#d79a5b" strokeWidth={5} /><ellipse cy={18} rx={92} ry={22} fill="#97592a" /><ellipse cy={6} rx={92} ry={22} fill="url(#gWood)" /></g>;

/* ---- props ---- */
/** x,y = the middle of the floor under it. `inside` sits in the water */
export const Tub: React.FC<{t: number; x: number; y: number; s?: number; inside?: any; slosh?: number}> = ({t, x, y, s = 1, inside, slosh = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={LINE} strokeWidth={6} strokeLinejoin="round">
    <ellipse cy={2} rx={215} ry={18} fill={LINE} stroke="none" opacity={0.2} />
    <ellipse cy={-196} rx={222} ry={36} fill="#a34e2a" /><ellipse cy={-190} rx={200} ry={27} fill="url(#gWater)" strokeWidth={3} />
    {inside}
    <path d={`M-201 ${-184 + Math.sin(t * 9) * slosh * 5}Q-100 ${-168 + Math.sin(t * 9 + 1) * slosh * 12} 0 ${-166 - Math.sin(t * 9) * slosh * 12}T201 ${-184 + Math.cos(t * 9) * slosh * 5}L190 -150H-190Z`} fill="#a9dff5" stroke="none" />
    <path d="M-222 -196C-214 -20 -160 -14 -120 -12H120C160 -14 214 -20 222 -196C160 -150 -160 -150 -222 -196Z" fill="url(#gCopper)" /><path d="M-196 -150C-186 -80 -170 -50 -150 -40" fill="none" stroke="#ffe2c8" strokeWidth={10} strokeLinecap="round" opacity={0.8} /><path d="M-130 -10L-146 6H-100L-96 -10ZM130 -10L146 6H100L96 -10Z" fill="url(#gBrass)" />
  </g>
);
export const Duck: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => <g transform={`translate(${x} ${y + sn(t, 1.4) * 3}) rotate(${sn(t, 1.9) * 5}) scale(${s})`} stroke={LINE} strokeWidth={5} strokeLinejoin="round"><path d="M-44 0C-60 -34 -30 -30 -14 -28C-30 -66 34 -74 34 -36C40 -14 34 0 24 0Z" fill="#ffd23a" /><path d="M32 -46L58 -40L34 -32Z" fill="#f08a2e" /><circle cx={16} cy={-46} r={5} fill={LINE} stroke="none" /></g>;
export const Puddle: React.FC<{t: number; x: number; y: number; s?: number; k?: number}> = ({t, x, y, s = 1, k = 1}) => <g transform={`translate(${x} ${y}) scale(${s * k} ${s * k})`}><path d="M-230 4C-240 -30 -150 -34 -110 -40C-50 -54 20 -34 80 -42C150 -50 250 -26 236 6C226 36 130 30 70 40C0 52 -80 34 -140 36C-190 38 -226 28 -230 4Z" fill="#8fd0ee" stroke="#4a9cc6" strokeWidth={5} /><path d="M-170 -4C-120 -24 -60 -20 -10 -24M60 -20Q120 -26 170 -10" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" /><ellipse cx={sn(t, 5) * 6} cy={8} rx={60 + ((t * 40) % 80)} ry={10 + ((t * 8) % 16)} fill="none" stroke="#fff" strokeWidth={4} opacity={0.7 * (1 - ((t * 0.5) % 1))} /></g>;
/** a wooden table top, close to the camera; its back edge is at y */
export const Table: React.FC<{y: number}> = ({y}) => <g><rect x={-60} y={y} width={2040} height={1200 - y} fill="url(#gWood)" />{[...Array(7)].map((_, i) => <path key={i} d={`M-60 ${y + 36 + i * 46}Q500 ${y + 22 + i * 48} 980 ${y + 40 + i * 46}T1980 ${y + 32 + i * 47}`} fill="none" stroke="#a96f36" strokeWidth={3} opacity={0.35} />)}<path d={`M-60 ${y}H1980`} stroke={LINE} strokeWidth={6} /><path d={`M-60 ${y + 9}H1980`} stroke="#ffe3b5" strokeWidth={9} opacity={0.8} /></g>;
/** a glass of water. x,y = middle of its foot */
export const Glass: React.FC<{t: number; x: number; y: number; s?: number; swirl?: number; children?: any; front?: any}> = ({t, x, y, s = 1, swirl = 0, children, front}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={2} rx={150} ry={18} fill={LINE} opacity={0.2} />
    <path d="M-150 -330L-122 -14Q-118 0 -100 0H100Q118 0 122 -14L150 -330Q0 -300 -150 -330Z" fill="#a5dcf5" opacity={0.75} />
    <clipPath id="inGlass"><path d="M-178 -640L-122 -14Q-118 0 -100 0H100Q118 0 122 -14L178 -640Z" /></clipPath>
    <g clipPath="url(#inGlass)">{children}</g>
    <ellipse cy={-330} rx={150} ry={26} fill="#d9f4ff" stroke="#5aaed4" strokeWidth={4} />{swirl > 0 && <g fill="none" stroke="#fff" strokeWidth={6} opacity={swirl} strokeLinecap="round">{[0, 1, 2].map((i) => <ellipse key={i} cy={-326 + i * 4} rx={116 - i * 34} ry={18 - i * 5} strokeDasharray="70 60" strokeDashoffset={-t * 340 - i * 40} />)}</g>}
    {front}
    <path d="M-168 -440L-122 -14Q-118 0 -100 0H100Q118 0 122 -14L168 -440" fill="none" stroke="#3f8fb0" strokeWidth={7} strokeLinecap="round" /><ellipse cy={-440} rx={168} ry={28} fill="none" stroke="#3f8fb0" strokeWidth={6} /><path d="M-136 -400L-108 -70" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.85} />
  </g>
);
export const Spoon: React.FC<{x: number; y: number; a?: number; s?: number; heap?: number}> = ({x, y, a = 0, s = 1, heap = 0}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={LINE} strokeWidth={5} strokeLinejoin="round"><path d="M-7 -34L-9 -300Q0 -322 9 -300L7 -34Z" fill="url(#gSteel)" /><ellipse rx={32} ry={44} fill="url(#gSteel)" /><ellipse cy={3} rx={21} ry={31} fill="#b7c9d6" stroke="none" />{heap > 0 && <path d="M-24 6Q-10 -30 0 -26T24 6Q0 36 -24 6Z" fill="#fff" strokeWidth={4} />}</g>;
/** a sugar cube with nerves of steel. gone 0..1: the face goes last */
export const Cube: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; gone?: number; a?: number; lx?: number; ly?: number}> = ({t, x, y, s = 1, mood = 'happy', gone = 0, a = 0, lx = 0, ly = 0}) => {
  const k = 1 - gone * 0.45;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <g opacity={1 - cl(gone * 1.35)} transform={`scale(${k})`} stroke="#b88a9a" strokeWidth={5} strokeLinejoin="round"><path d="M-62 -56L-40 -84H80L62 -56Z" fill="#ffffff" /><path d="M62 -56L80 -84V34L62 62Z" fill="#f3d3de" /><rect x={-62} y={-56} width={124} height={118} rx={10 + gone * 40} fill="#fffafc" />{[...Array(16)].map((_, i) => <rect key={i} x={-54 + rnd(i) * 100} y={-48 + rnd(i * 3) * 98} width={7} height={7} fill="#f2c9d8" stroke="none" />)}</g>
      <g opacity={1 - cl(gone * 3 - 2)}><Face t={t} r={82} mood={mood} lx={lx} ly={ly} skin="#fffafc" ink={NAVY} /></g>
    </g>
  );
};
/** the cake-shop box. open 0..1: the paper flap that hides the label swings away */
export const Box: React.FC<{x: number; y: number; s?: number; open?: number; print?: number; a?: number}> = ({x, y, s = 1, open = 0, print = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={LINE} strokeWidth={5} strokeLinejoin="round">
    <path d="M-150 -170L-118 -204H182L150 -170Z" fill="#ffdbe6" /><path d="M150 -170L182 -204V-36L150 0Z" fill="#e88aa8" /><rect x={-150} y={-170} width={300} height={170} fill="#ffb3c9" /><path d="M-150 -150H150" stroke="#fff" strokeWidth={5} opacity={0.7} strokeDasharray="16 10" />
    <g transform="translate(-92 -76)"><path d="M-30 0H30L22 40H-22Z" fill="#fff3d3" strokeWidth={4} /><path d="M-38 0Q-40 -24 -18 -26Q-10 -52 10 -40Q36 -40 34 -16Q46 0 34 2H-34Z" fill="#fffafc" strokeWidth={4} /><circle cy={-44} r={9} fill={CORAL} strokeWidth={4} /></g>
    <g transform="translate(48 -82)"><rect x={-80} y={-44} width={160} height={88} rx={8} fill="#fffaf0" strokeWidth={4} /><g stroke="none"><Txt x={0} y={18} s={fit('Sugar', 60, 136)} c="#b8335c">Sugar</Txt></g>{open < 1 && <g transform={`translate(0 -44) scale(1 ${Math.cos(open * Math.PI * 0.5 * 1.0)})`}><rect x={-84} y={-2} width={168} height={94} rx={8} fill="#ffd97a" strokeWidth={4} /><path d="M-30 20L0 60L30 20" fill="none" stroke="#c98a1c" strokeWidth={8} strokeLinecap="round" /></g>}</g>
    {print > 0 && <Paw x={-20} y={-28} s={0.62} o={print} />}
  </g>
);
export const Paw: React.FC<{x: number; y: number; s?: number; a?: number; o?: number; c?: string}> = ({x, y, s = 1, a = -18, o = 1, c = '#a55b33'}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} fill={c} stroke="none" opacity={o}><ellipse rx={20} ry={17} />{[-24, -9, 8, 23].map((d, i) => <ellipse key={i} cx={d} cy={-26 + Math.abs(d) * 0.35} rx={7} ry={11} transform={`rotate(${d} ${d} -20)`} />)}</g>;
export const Clock: React.FC<{t: number; x: number; y: number; s?: number; h: number}> = ({t, x, y, s = 1, h}) => <g transform={`translate(${x} ${y}) rotate(${sn(t, 2.4) * 2}) scale(${s})`} stroke={LINE} strokeWidth={6}><path d="M0 -150V-900" strokeWidth={10} /><circle r={150} fill="url(#gBrass)" /><circle r={122} fill="#fffaf0" />{[...Array(12)].map((_, i) => <path key={i} d={`M0 ${i % 3 ? -104 : -98}V-112`} strokeWidth={i % 3 ? 5 : 10} strokeLinecap="round" transform={`rotate(${i * 30})`} />)}<g transform="translate(0 78)"><circle r={24} fill={CORAL} strokeWidth={5} /><path d="M-12 6Q0 -20 12 6Z" fill="#fff" stroke="none" /></g><path d="M0 10V-62" strokeWidth={13} strokeLinecap="round" transform={`rotate(${h * 30})`} /><path d="M0 14V-92" strokeWidth={8} strokeLinecap="round" transform={`rotate(${h * 360})`} /><circle r={9} fill={CORAL} /></g>;
/** a name badge that hangs from the front edge of the roof sheet on two cords */
export const Badge: React.FC<{t: number; a: number; b?: number; kind: Mat; x?: number; children: string; y?: number; s?: number}> = ({t, a, b = 1e9, kind, x = 960, children, y = 415, s = 74}) => {
  if (t < a || t > b) return null;
  const k = popIn(t, a, 0.4) * (1 - pr(t, b - 0.2, b, ei)), z = fit(children, s, 520), w = [...children].length * z * 0.62 + z * 1.2, h = z * 1.5, r = Math.sin((t - a) * 5.4) * 8 * Math.exp(-(t - a) * 1.7);
  const cloth = kind === 'cloth', fill = {cloth: '#fff6ea', steel: 'url(#gSteel)', frost: 'url(#gFrost)', glass: '#d9f4fd', sugar: '#fff'}[kind], c = {cloth: '#b3402b', steel: '#2f4a60', frost: '#1f6a92', glass: '#175d86', sugar: '#b8335c'}[kind];
  return (
    <g transform={`translate(${x} ${mix(240, y, k)}) rotate(${r} 0 ${240 - y})`}>
      <path d={`M${-w * 0.34} ${-h / 2}V${248 - y}M${w * 0.34} ${-h / 2}V${248 - y}`} stroke={LINE} strokeWidth={9} /><path d={`M${-w * 0.34} ${-h / 2}V${248 - y}M${w * 0.34} ${-h / 2}V${248 - y}`} stroke="#f0d9a6" strokeWidth={4} />
      <g transform={`scale(${Math.max(k, 0)})`}><rect x={-w / 2 + 5} y={-h / 2 + 9} width={w} height={h} rx={cloth ? 10 : 16} fill={LINE} opacity={0.22} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={cloth ? 10 : 16} fill={fill} stroke={LINE} strokeWidth={6} />{cloth ? <rect x={-w / 2 + 11} y={-h / 2 + 11} width={w - 22} height={h - 22} rx={6} fill="none" stroke="#f0705a" strokeWidth={5} strokeDasharray="15 9" /> : <path d={`M${-w / 2 + 16} ${-h / 2 + 12}H${w / 2 - 16}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.9} />}
        {!cloth && <Txt x={0} y={z * 0.35 + 3} s={z} c="#ffffff">{children}</Txt>}<Txt x={0} y={z * 0.35} s={z} c={c}>{children}</Txt></g>
    </g>
  );
};
/** the painted job board. stamp = when "Hired!" lands on it */
export const Wanted: React.FC<{t: number; a: number; x: number; y: number; s?: number; stamp?: number}> = ({t, a, x, y, s = 1, stamp = 1e9}) => {
  if (t < a) return null;
  const k = pr(t, a, a + 0.45, back), r = Math.sin((t - a) * 4.6) * 6 * Math.exp(-(t - a) * 1.3) + sn(t, 5) * 0.6, q = t < stamp ? 0 : 1 + 1.4 * (1 - pr(t, stamp, stamp + 0.12, ei));
  return (
    <g transform={`translate(${x} ${y - (1 - k) * 1000}) rotate(${r} 0 -900) scale(${s})`} strokeLinejoin="round">
      <path d="M-300 -190V-1400M300 -190V-1400" stroke={LINE} strokeWidth={17} /><path d="M-300 -190V-1400M300 -190V-1400" stroke="#e6c48d" strokeWidth={9} strokeDasharray="15 5" />
      <rect x={-430} y={-200} width={880} height={430} rx={30} fill={LINE} opacity={0.2} /><rect x={-440} y={-215} width={880} height={430} rx={30} fill="#b8743a" stroke={LINE} strokeWidth={8} /><rect x={-404} y={-180} width={808} height={360} rx={14} fill="#fffaec" stroke={LINE} strokeWidth={5} />
      {[[-380, -156], [380, -156], [-380, 156], [380, 156]].map(([X, Y], i) => <circle key={i} cx={X} cy={Y} r={11} fill="url(#gBrass)" stroke={LINE} strokeWidth={3} />)}
      <Txt x={0} y={-50} s={fit('Wanted: one roof', 96, 700)} c={INK}>Wanted: one roof</Txt>
      <g stroke={LINE} strokeWidth={7} opacity={q ? 0.25 : 1}><path d="M-120 130L0 30L120 130" fill="none" strokeLinecap="round" strokeDasharray="20 16" stroke={CORAL} strokeWidth={12} /><path d="M-80 140V108M80 140V108" strokeLinecap="round" /></g>
      {q > 0 && <g transform={`translate(20 78) rotate(-6) scale(${q * 0.92})`} opacity={cl((t - stamp) / 0.06)}><rect x={-215} y={-72} width={430} height={144} rx={20} fill="#fffaec" fillOpacity={0.85} stroke="#d0342c" strokeWidth={12} /><Txt x={0} y={42} s={118} c="#d0342c">Hired!</Txt></g>}
    </g>
  );
};
export const Cake: React.FC<{x: number; y: number; s?: number; dent?: number}> = ({x, y, s = 1, dent = 0}) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={LINE} strokeWidth={5} strokeLinejoin="round"><ellipse cy={4} rx={150} ry={18} fill="#fffaf0" /><path d="M-120 0V-90H120V0Q0 20 -120 0Z" fill="#ffd9a0" /><path d="M-120 -50Q0 -30 120 -50" stroke={CORAL} strokeWidth={10} fill="none" /><path d={`M-120 -90Q${-60} ${-90 + dent * 46} 0 ${-90 + dent * 52}T120 -90V-70q-15 22 -30 0t-30 0t-30 0t-30 0t-30 0t-30 0t-30 0t-30 0Z`} fill="#ffb3c9" />{!dent && <><path d="M-120 -90Q0 -118 120 -90Q0 -70 -120 -90Z" fill="#ffd0de" /><circle cy={-110} r={16} fill={CORAL} /></>}</g>;
export const Kettle: React.FC<{t: number; x: number; y: number; s?: number; tilt?: number; mood?: Mood}> = ({t, x, y, s = 1, tilt = 0, mood = 'happy2'}) => <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`} stroke={LINE} strokeWidth={6} strokeLinejoin="round"><ellipse cx={6} cy={4} rx={168} ry={15} fill={LINE} stroke="none" opacity={0.2} />{[0, 1, 2].map((i) => { const p = (t * 0.6 + i / 3) % 1; return <circle key={i} cx={214 + p * 50 + sn(t, 1.2, i * 0.3) * 8} cy={-196 - p * 120} r={12 + p * 24} fill="#fff" stroke="none" opacity={0.75 * (1 - p)} />; })}<path d="M-96 -200C-110 -320 110 -320 96 -200" fill="none" stroke={LINE} strokeWidth={26} /><path d="M-96 -200C-110 -320 110 -320 96 -200" fill="none" stroke="#c98a4d" strokeWidth={15} /><path d="M110 -90Q160 -100 186 -186L216 -176Q196 -50 120 -36Z" fill="url(#gSteel)" /><path d="M-130 0C-160 -120 -120 -204 0 -208C120 -204 160 -120 130 0Q0 16 -130 0Z" fill="url(#gSteel)" /><path d="M-60 -206Q0 -240 60 -206Z" fill="#c2d2dd" /><circle cy={-232} r={14} fill={CORAL} /><g transform="translate(-8 -104)"><Face t={t} r={130} mood={mood} skin="#dbe6ee" ink={NAVY} /></g></g>;
/** a spice jar. x,y = middle of its foot; soggy = it is made of sugar after all */
export const Jar: React.FC<{t: number; kind: 'tin' | 'frost' | 'glass'; x: number; y: number; s?: number; spice?: string; a?: number; soggy?: number}> = ({t, kind, x, y, s = 1, spice = '#f2a81d', a = 0, soggy = 0}) => {
  const d = 'M-100 -14V-226Q-100 -250 -76 -254H76Q100 -250 100 -226V-14Q100 0 84 0H-84Q-100 0 -100 -14Z', heap = <g><path d="M-100 0V-130Q-50 -166 0 -150T100 -136V0Z" fill={spice} />{[...Array(26)].map((_, i) => <circle key={i} cx={-90 + rnd(i) * 180} cy={-8 - rnd(i * 3) * 116} r={5} fill="#7a3a12" opacity={0.35} />)}</g>;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s} ${s * (1 - soggy * 0.75)})`} strokeLinejoin="round" opacity={1 - cl(soggy * 2 - 1)}>
      <ellipse cy={3} rx={118} ry={14} fill={LINE} opacity={0.2} /><clipPath id={'jar' + kind}><path d={d} /></clipPath>
      {kind === 'tin' ? <><path d={d} fill="url(#gSteel)" /><path d="M-100 -60H100M-100 -196H100" stroke="#7f97a9" strokeWidth={5} /></> : <g clipPath={`url(#jar${kind})`}>{kind === 'frost' ? <><rect x={-110} y={-260} width={220} height={270} fill="#e3f1f7" /><g filter="url(#fog)">{heap}</g><rect x={-110} y={-260} width={220} height={270} fill="#f6fbfd" opacity={0.42} /></> : <><rect x={-110} y={-260} width={220} height={270} fill="#d9f3fc" opacity={0.6} />{heap}<path d="M-76 -230V-30" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.75} /><path d="M-50 -230V-90" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.75} /></>}</g>}
      <path d={d} fill="none" stroke={kind === 'glass' ? '#2f7fa3' : LINE} strokeWidth={6} /><path d="M-86 -254H86V-290Q86 -304 70 -304H-70Q-86 -304 -86 -290Z" fill="url(#gBrass)" stroke={LINE} strokeWidth={6} /><path d="M-60 -290V-266M-20 -290V-266M20 -290V-266M60 -290V-266" stroke="#9a6a1e" strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};
export const Cup: React.FC<{t: number; x: number; y: number; s?: number; children?: any}> = ({t, x, y, s = 1, children}) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={LINE} strokeWidth={6} strokeLinejoin="round"><ellipse cy={4} rx={230} ry={30} fill="#fffaf0" /><ellipse cy={-2} rx={150} ry={16} fill="#e9dcc8" stroke="none" /><path d="M150 -170Q246 -190 226 -100Q206 -46 122 -56" fill="none" strokeWidth={34} /><path d="M150 -170Q246 -190 226 -100Q206 -46 122 -56" fill="none" stroke="#fffaf0" strokeWidth={21} /><ellipse cy={-220} rx={170} ry={36} fill="#f6ead6" /><ellipse cy={-212} rx={152} ry={27} fill="#c9793a" strokeWidth={3} />{children}<path d="M-170 -220C-160 -60 -110 0 -70 0H70C110 0 160 -60 170 -220C120 -174 -120 -174 -170 -220Z" fill="#fffaf0" /><path d="M-152 -150Q0 -108 152 -150" fill="none" stroke={CORAL} strokeWidth={12} />{[0, 1, 2].map((i) => { const p = (t * 0.45 + i / 3) % 1; return <path key={i} d={`M${-60 + i * 60} ${-240 - p * 90}q18 -22 0 -44t0 -44`} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.85 * Math.sin(p * Math.PI)} />; })}</g>;
export const Note: React.FC<{x: number; y: number; s?: number; c?: string; a?: number}> = ({x, y, s = 1, c = CORAL, a = 0}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M12 0V-70L56 -82V-14" fill="none" stroke={NAVY} strokeWidth={15} strokeLinejoin="round" /><path d="M12 0V-70L56 -82V-14" fill="none" stroke={c} strokeWidth={8} strokeLinejoin="round" /><ellipse cx={0} cy={2} rx={17} ry={13} fill={c} stroke={NAVY} strokeWidth={4} /><ellipse cx={44} cy={-12} rx={17} ry={13} fill={c} stroke={NAVY} strokeWidth={4} /></g>;
/** a gang of water drops that fly from one point and fall */
export const Splash: React.FC<{t: number; a: number; x: number; y: number; n?: number; v?: number; to?: number; c?: string}> = ({t, a, x, y, n = 26, v = 900, to = 0, c}) => { const d = t - a; if (d < 0 || d > 1.2) return null; return <g>{[...Array(n)].map((_, i) => { const g = -Math.PI / 2 + (rnd(i) - 0.5) * 2.1 + to, sp = v * (0.45 + rnd(i * 3) * 0.7), X = x + Math.cos(g) * sp * d, Y = y + Math.sin(g) * sp * d + 1250 * d * d; return <Drop key={i} x={X} y={Y} r={(9 + rnd(i * 5) * 13) * cl((1.2 - d) * 3)} c={c} />; })}</g>; };
/** lines that burst out of a knock */
export const Bang: React.FC<{t: number; a: number; x: number; y: number; r?: number; c?: string; n?: number; d?: number}> = ({t, a, x, y, r = 120, c = '#ffd23a', n = 10, d = 0.45}) => { const p = (t - a) / d; if (p < 0 || p > 1) return null; const q = eo(p); return <g strokeLinecap="round">{[...Array(n)].map((_, i) => { const g = (i / n) * 6.283 + 0.2, X = Math.cos(g), Y = Math.sin(g); return <g key={i}><path d={`M${x + X * r * (0.45 + q * 0.4)} ${y + Y * r * (0.45 + q * 0.4)}L${x + X * r * (0.6 + q * 0.7)} ${y + Y * r * (0.6 + q * 0.7)}`} stroke={LINE} strokeWidth={17 * (1 - p)} /><path d={`M${x + X * r * (0.45 + q * 0.4)} ${y + Y * r * (0.45 + q * 0.4)}L${x + X * r * (0.6 + q * 0.7)} ${y + Y * r * (0.6 + q * 0.7)}`} stroke={c} strokeWidth={10 * (1 - p)} /></g>; })}</g>; };
export const Twinkle: React.FC<{x: number; y: number; r: number; c?: string; a?: number}> = ({x, y, r, c = '#fff', a = 0}) => r <= 0 ? null : <path transform={`translate(${x} ${y}) rotate(${a}) scale(${r})`} d="M0-1Q.12-.12 1 0Q.12.12 0 1Q-.12.12-1 0Q-.12-.12 0-1Z" fill={c} stroke="#3f8fb0" strokeWidth={0.04} />;
export {eio, eo, ei};
