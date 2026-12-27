// The River Queen from outside, her big wheel, and the biggest pyjamas on the river. She always sails to the right; the wind comes from behind.
import React from 'react';
import {cl, mix, rnd, sn, type P} from '@kit';
import {INK, fluff, useId} from './cast';
import {Txt} from './text';

const J = {strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
/** the paddle wheel; g = degrees turned */
export const Wheel: React.FC<{x: number; y: number; r: number; g: number}> = ({x, y, r, g}) => (
  <g transform={`translate(${x} ${y})`} {...J}><g transform={`rotate(${g})`}>
    {[...Array(12)].map((_, i) => <g key={i} transform={`rotate(${i * 30})`}><path d={`M0 0V${-r * 0.9}`} stroke={INK} strokeWidth={r * 0.1} /><path d={`M0 0V${-r * 0.9}`} stroke="#ffb09c" strokeWidth={r * 0.045} /><rect x={-r * 0.17} y={-r * 1.06} width={r * 0.34} height={r * 0.2} rx={r * 0.03} fill="url(#red)" stroke={INK} strokeWidth={r * 0.032} /></g>)}
    {[0.84, 0.5].map((k) => <g key={k} fill="none"><circle r={r * k} stroke={INK} strokeWidth={r * 0.13} /><circle r={r * k} stroke="#e4583f" strokeWidth={r * 0.075} /></g>)}
    <circle r={r * 0.17} fill="url(#brassG)" stroke={INK} strokeWidth={r * 0.04} /><circle r={r * 0.05} fill={INK} /></g></g>
);
export const Spray: React.FC<{t: number; x: number; y: number; s?: number; o?: number; dir?: number}> = ({t, x, y, s = 1, o = 1, dir = -1}) => o <= 0.02 ? null : (
  <g opacity={cl(o)}>{[...Array(16)].map((_, i) => { const p = (t * 1.5 + rnd(i)) % 1, v = 0.5 + rnd(i * 3); return <circle key={i} cx={x + dir * (40 + 150 * v) * p * s} cy={y - (150 * v * p - 190 * p * p) * s} r={(5 + 11 * rnd(i * 5)) * s * (1 - p * 0.5)} fill="#ffffff" stroke="#8fcbe8" strokeWidth={2.5 * s} opacity={1 - p * p} />; })}</g>
);
/** smoke that drifts ahead, because the wind comes from behind */
export const Smoke: React.FC<{t: number; x: number; y: number; k?: number; s?: number}> = ({t, x, y, k = 1, s = 1}) => k <= 0.02 ? null : (
  <g opacity={cl(k * 2)}>{[...Array(8)].map((_, i) => { const p = (t * 0.32 + i / 8) % 1; return <path key={i} d={fluff((18 + 52 * p) * s, 7, t, i, 0.3)} transform={`translate(${x + (190 * p * p + 60 * p) * s} ${y - 190 * p * s})`} fill="#ffffff" stroke="#b9c6d6" strokeWidth={4} opacity={(1 - p) * 0.95} />; })}</g>
);

export const Ship: React.FC<{
  t: number; x: number; y: number; s?: number; a?: number; wheel?: number; smoke?: number; go?: number; face?: React.ReactNode; deck?: React.ReactNode; roof?: React.ReactNode; mast?: React.ReactNode; bare?: boolean; glow?: number; front?: React.ReactNode; tall?: number; behind?: React.ReactNode; name?: boolean;
}> = ({t, x, y, s = 1, a = 0, wheel = 0, smoke = 0, go = 0, face, deck, roof, mast, bare, glow = 0, front, tall = 430, behind, name = true}) => {
  const id = useId(), hull = 'M-622 -132L-590 44Q-586 66 -560 66H470Q612 44 706 -196Q600 -140 480 -134Z', win = glow > 0 ? '#ffe9a6' : '#a9dcf0';
  return (
    <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 4.4) * 0.5}) scale(${s})`} {...J}>
      <ellipse cx={20} cy={66} rx={720} ry={20} fill="#2f6f9a" opacity={0.28} />
      {behind}
      {/* flags from the mast to bow and stern */}
      {!mast && [[-600, -140], [690, -196]].map(([X, Y], k) => <g key={k}><path d={`M60 ${-430 - tall}Q${(60 + X) / 2} ${(-430 - tall + Y) / 2 + 70} ${X} ${Y}`} stroke={INK} strokeWidth={4} fill="none" />{[...Array(11)].map((_, i) => { const u = (i + 1) / 12, v = 1 - u, X0 = v * v * 60 + 2 * v * u * ((60 + X) / 2) + u * u * X, Y0 = v * v * (-430 - tall) + 2 * v * u * ((-430 - tall + Y) / 2 + 70) + u * u * Y; return <path key={i} d="M-15 0H15L4 36Z" transform={`translate(${X0} ${Y0}) rotate(${-12 + sn(t, 1.3, i * 0.21) * 12})`} fill={['#e4583f', '#ffc93c', '#2f8f6b', '#3a7fc4'][i % 4]} stroke={INK} strokeWidth={3.5} />; })}</g>)}
      <path d={`M60 -420V${-452 - tall}`} stroke={INK} strokeWidth={24} /><path d={`M60 -420V${-452 - tall}`} stroke="#d99a56" strokeWidth={13} /><circle cx={60} cy={-462 - tall} r={15} fill="url(#brassG)" stroke={INK} strokeWidth={5} />
      {/* two funnels */}
      {[-300, -170].map((X, i) => <g key={X}><Smoke t={t + i * 0.7} x={X} y={-690} k={smoke} /><path d={`M${X - 34} -420L${X - 30} -664H${X + 30}L${X + 34} -420Z`} fill="url(#red)" stroke={INK} strokeWidth={7} /><path d={`M${X - 33} -500H${X + 33}M${X - 32} -540H${X + 32}`} stroke="#ffd34d" strokeWidth={12} /><path d={`M${X - 46} -664H${X + 46}L${X + 34} -692H${X - 34}Z`} fill="url(#navy)" stroke={INK} strokeWidth={6} /><path d={`M${X - 18} -640V-440`} stroke="#ffc0ae" strokeWidth={9} opacity={0.8} /></g>)}
      {roof}
      {/* upper saloon */}
      <rect x={-420} y={-424} width={640} height={136} fill="url(#hull)" stroke={INK} strokeWidth={7} />
      {[...Array(8)].map((_, i) => <path key={i} d={`M${-394 + i * 77} -304V-366Q${-370 + i * 77} -404 ${-346 + i * 77} -366V-304Z`} fill={bare ? '#8a7a94' : win} stroke="#d9a53c" strokeWidth={6} />)}
      <path d="M-448 -424H250L236 -452H-434Z" fill="url(#red)" stroke={INK} strokeWidth={6} />
      {/* the pilot house */}
      <rect x={104} y={-556} width={130} height={104} fill="url(#hull)" stroke={INK} strokeWidth={6} /><rect x={122} y={-536} width={94} height={46} rx={6} fill={win} stroke="#d9a53c" strokeWidth={6} /><path d="M84 -556H254L236 -584H102Z" fill="url(#red)" stroke={INK} strokeWidth={6} />
      {/* main saloon */}
      <rect x={-500} y={-288} width={820} height={154} fill="url(#hull)" stroke={INK} strokeWidth={7} />
      {[...Array(10)].map((_, i) => i % 5 === 2 ? <g key={i}>{bare ? <path d={`M${-478 + i * 79} -136V-256H${-418 + i * 79}V-136Z`} fill="#6b5a78" stroke="#d9a53c" strokeWidth={6} /> : <path d={`M${-478 + i * 79} -136V-256H${-418 + i * 79}V-136ZM${-448 + i * 79} -256V-136`} fill="#fffdf4" stroke="#d9a53c" strokeWidth={6} />}</g> : <path key={i} d={`M${-476 + i * 79} -156V-228Q${-449 + i * 79} -270 ${-422 + i * 79} -228V-156Z`} fill={bare ? '#8a7a94' : win} stroke="#d9a53c" strokeWidth={6} />)}
      <path d="M-524 -288H342L330 -312H-512Z" fill="url(#brass)" stroke={INK} strokeWidth={5} />
      {deck}
      {/* the hull */}
      <path d={hull} fill="url(#hull)" stroke={INK} strokeWidth={8} />
      <clipPath id={id}><path d={hull} /></clipPath><g clipPath={`url(#${id})`}><path d="M-700 22H800V120H-700Z" fill="url(#red)" /><path d="M-700 16H800" stroke="#e8b84a" strokeWidth={11} /><path d="M-640 -112Q300 -100 740 -178" stroke="#e8b84a" strokeWidth={10} fill="none" /></g>
      {/* railing on the bow */}
      <g stroke={INK} strokeWidth={11}><path d="M340 -196H470Q590 -200 690 -250" fill="none" /></g><path d="M340 -196H470Q590 -200 690 -250" fill="none" stroke="#e8b84a" strokeWidth={5} />
      {[360, 408, 456, 504, 552, 600, 648].map((X) => <path key={X} d={`M${X} ${-138 - Math.max(0, X - 500) * 0.17}V${-196 - Math.max(0, X - 480) ** 1.55 * 0.013}`} stroke={INK} strokeWidth={8} />)}
      {/* Bholu's round window */}
      <circle cx={72} cy={-38} r={84} fill="url(#brass)" stroke={INK} strokeWidth={7} /><circle cx={72} cy={-38} r={66} fill={bare ? '#e9d8c4' : '#ffe3b0'} stroke={INK} strokeWidth={5} />
      <clipPath id={id + 'w'}><circle cx={72} cy={-38} r={64} /></clipPath><g clipPath={`url(#${id}w)`}>{face && <g transform="translate(72 -38)">{face}</g>}</g>
      {[...Array(8)].map((_, i) => <circle key={i} cx={72 + Math.cos(i * 0.785) * 75} cy={-38 + Math.sin(i * 0.785) * 75} r={4.5} fill={INK} />)}
      {name && <Txt x={386} y={-22} s={68} c="#17325c">River Queen</Txt>}
      <Wheel x={-330} y={-26} r={150} g={wheel} />
      <path d="M-496 -40A166 166 0 0 1 -164 -40" stroke={INK} strokeWidth={26} fill="none" /><path d="M-496 -40A166 166 0 0 1 -164 -40" stroke="#f0bf4c" strokeWidth={14} fill="none" />
      <Spray t={t} x={-420} y={40} s={1.1} o={go} />
      <g opacity={0.95}>{[...Array(9)].map((_, i) => <path key={i} d={`M${-640 + i * 150 + sn(t, 2.2, i * 0.2) * 14} ${66 + (i % 2) * 7}q38 ${-15 - go * 8} 78 0`} stroke="#ffffff" strokeWidth={9} fill="none" />)}{go > 0.1 && <path d={`M560 62Q660 ${20 - go * 26} 726 40Q700 70 640 74Z`} fill="#fff" stroke="#8fcbe8" strokeWidth={4} opacity={cl(go)} />}</g>
      {front}
    </g>
  );
};

/** the captain's pyjamas on a yard. x,y = the middle of the yard; fill 0 = hangs limp, 1 = full of wind; open 0..1 unfolds them; glow = lanterns shine through */
export const Pyjamas: React.FC<{t: number; x: number; y: number; s?: number; fill?: number; open?: number; glow?: number; a?: number}> = ({t, x, y, s = 1, fill = 1, open = 1, glow = 0, a = 0}) => {
  const id = useId(), f = fill, lim = 1 - cl(f);
  const w = (X: number, Y: number): P => {
    const u = cl(Y / 780), belly = Math.sin(u * Math.PI * 0.86), fl = Math.sin(u * 7 - t * (6 + 3 * f)) * (7 + 9 * u) * (0.35 + f);
    return [X * (1 - lim * 0.28 * u - lim * 0.1) * (1 + 0.09 * f * belly) + f * (150 * belly + 70 * u * u) + fl, Y * (1 - 0.07 * f) + lim * 34 * u + Math.abs(X) * lim * 0.12 * (1 - u)];
  };
  const pts = (a0: P[]) => { const out: P[] = []; a0.forEach((p, i) => { const q = a0[(i + 1) % a0.length], n = Math.max(1, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 34)); for (let k = 0; k < n; k++) out.push(w(mix(p[0], q[0], k / n), mix(p[1], q[1], k / n))); }); return out; };
  const path = (a0: P[]) => 'M' + pts(a0).map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';
  const line = (a0: P[]) => path(a0).slice(0, -1);
  const drop = lim * 96, top: P[] = [[-92, 0], [-400, 0], [-420, 60], [-404 + drop * 0.4, 150 + drop], [-300 + drop * 0.1, 158 + drop], [-214, 150], [-206, 392], [206, 392], [214, 150], [300 - drop * 0.1, 158 + drop], [404 - drop * 0.4, 150 + drop], [420, 60], [400, 0], [92, 0], [0, 54]];
  const legs: P[] = [[-190, 380], [-206, 560], [-236, 760], [-40, 776], [0, 520], [40, 776], [236, 760], [206, 560], [190, 380]];
  const spot = (X: number, Y: number, r: number, i: number) => { const [p, q] = w(X, Y); return <ellipse key={i} cx={p} cy={q} rx={r * (1 - lim * 0.2)} ry={r} fill={i % 3 ? '#fff6ea' : '#ffd34d'} />; };
  const spots = [...Array(64)].map((_, i) => [-400 + (i % 11) * 80 + (Math.floor(i / 11) % 2) * 40, 40 + Math.floor(i / 11) * 132, 25 + 5 * rnd(i)]);
  const cuff = (a0: P[]) => <path d={path(a0)} fill="#fff6ea" stroke={INK} strokeWidth={6} />;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...J}>
      <g transform={`scale(${mix(0.34, 1, cl(open * 1.6))} ${Math.max(0.06, open)})`}>
        {glow > 0 && <path d={path([[-420, -20], [420, -20], [300, 800], [-300, 800]])} fill="#fff0b0" opacity={0.35 * glow} />}
        {[legs, top].map((q, i) => <g key={i}><path d={path(q)} fill="url(#pink)" stroke={INK} strokeWidth={8} /><clipPath id={id + i}><path d={path(q)} /></clipPath><g clipPath={`url(#${id}${i})`}>{spots.map(([X, Y, r], k) => spot(X, Y, r, k))}<path d={line([[-150, 0], [-176, 200], [-170, 420], [-190, 760]]).replace(/L[^L]*$/, '')} stroke="#c94a72" strokeWidth={16} fill="none" opacity={0.0} /><path d={path([[120, 0], [440, 0], [440, 800], [190, 800], [150, 400]])} fill="#b83a6a" opacity={0.16} /></g></g>)}
        <path d={path([[-196, 372], [196, 372], [196, 404], [-196, 404]])} fill="#e8558a" stroke={INK} strokeWidth={6} />
        {cuff([[-240, 742], [-36, 758], [-36, 792], [-246, 778]])}{cuff([[36, 758], [240, 742], [246, 778], [36, 792]])}
        {cuff([[-424, 34 + drop * 0.2], [-386, 30 + drop * 0.2], [-374 + drop * 0.4, 158 + drop], [-412 + drop * 0.4, 158 + drop]])}{cuff([[386, 30 + drop * 0.2], [424, 34 + drop * 0.2], [412 - drop * 0.4, 158 + drop], [374 - drop * 0.4, 158 + drop]])}
        <path d={line([[0, 54], [0, 220], [0, 392]]).split('L').slice(0, 11).join('L')} stroke={INK} strokeWidth={5} fill="none" />
        {[110, 190, 270, 346].map((Y) => { const [p, q] = w(18, Y); return <circle key={Y} cx={p} cy={q} r={13} fill="url(#brassG)" stroke={INK} strokeWidth={4} />; })}
        {[-1, 1].map((d) => <path key={d} d={path([[0, 58], [d * 96, -6], [d * 132, 66], [d * 60, 124]])} fill="#fff6ea" stroke={INK} strokeWidth={6} />)}
        <path d={path([[74, 150], [164, 150], [160, 236], [118, 252], [78, 236]])} fill="#ff9dba" stroke={INK} strokeWidth={5} />
      </g>
      <path d="M-450 0H450" stroke={INK} strokeWidth={30} /><path d="M-450 0H450" stroke="url(#wood)" strokeWidth={18} /><path d="M-448 -4H448" stroke="#f0c88a" strokeWidth={5} />
      {[-450, 450].map((X) => <circle key={X} cx={X} r={17} fill="url(#brassG)" stroke={INK} strokeWidth={5} />)}
      {[-300, -150, 150, 300].map((X) => <path key={X} d={`M${X - 9} -14V20M${X + 9} -14V20`} stroke="#fff3d3" strokeWidth={6} />)}
    </g>
  );
};
