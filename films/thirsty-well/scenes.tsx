// "It Rained All Night. Why Is the Well Dry?"  One scene per line of script.txt.
import React from 'react';
import {Glow, L, LE, Motes, Rays, Shimmer, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {Recap, Txt, fit} from './text';
import {
  Above, BOT, Balti, Cloud, Cut, Drop, Duck, Fall, Ground, Hit, INK, Inside, Iris, Kid, Mop, PITX, Paint, Plate, Pool, ROWS, SURF, Set, Sinking, Sofa, Splash, TileWord, Tree, Truck, WLITE, WR, WX, Well,
  at, bump, crackAt, gapAt, lin, popIn, spot,
} from './cast';

type T = {t: number};
const GH = 600; // Mrs Rao, standing in the garden
const hard = (x: number) => Math.pow(x, 2.4); // a fall
const DRY = 1010; // the groundwater while the hotel takes too much: well below the bottom of the well

/** Balti falls down the well and lands on dry stones. dents = how many she has before */
const Fallen: React.FC<{t: number; a: number; hit: number; dents: number; helmet?: number; mood?: any; lx?: number; ly?: number; damp?: number; after?: number; children?: any}> = ({t, a, hit, dents, helmet = 0, mood, lx = 0, ly = 0, damp = 0, children}) => {
  const p = pr(t, a, hit, hard), sc = p * 3000, down = t >= hit, d = t - hit, sq = down ? 0.34 * Math.exp(-d * 9) * Math.cos(d * 26) : -0.06 * p;
  const k = down ? Math.exp(-d * 8) * 26 : 0;
  return (
    <g transform={`translate(${Math.sin(t * 91) * k} ${Math.cos(t * 77) * k})`}>
      <Inside t={t} scroll={sc} sky={mix(1, 0.3, p)} floor={735 + 3000 - sc} damp={damp} dim={0.16 * pr(t, a, hit)}>
        {!down && [...Array(12)].map((_, i) => { const y = 1200 - ((t * 2400 * (0.7 + rnd(i)) + rnd(i * 3) * 1500) % 1500); return <path key={i} d={`M${200 + rnd(i * 7) * 1520} ${y}v${190 * p}`} stroke="#e8ecff" strokeWidth={7} strokeLinecap="round" opacity={0.55 * p} />; })}
        <Balti t={t} x={960} y={600 + (down ? 0 : sn(t, 0.7) * 6)} s={1.75} a={down ? -5 : Math.sin(t * 9) * 4} rope={700} dents={dents + (down ? 1 : 0)} helmet={helmet} cover={1 - pr(t, hit + 0.12, hit + 0.34, back)} mood={mood ?? (down ? (d < 0.5 ? 'dizzy' : 'flat') : 'worry')} lx={lx} ly={ly} big={down ? 1.12 : 1} shake={down ? 0 : 1} sq={sq} />
        <Hit t={t} a={hit} x={960} y={730} s={1.5} />
        {children}
      </Inside>
    </g>
  );
};
/** water over the tiles, ankle-deep */
const Flood: React.FC<T> = ({t}) => (
  <g><path d="M-100 868H2020V1140H-100Z" fill="#4db6ec" opacity={0.62} /><Shimmer t={t} y0={876} y1={1075} c="#eafaff" o={0.8} n={70} /></g>
);
/** the well with Balti hanging over its mouth */
const Hang: React.FC<{t: number; x?: number; y?: number; s?: number; by?: number; turn?: number; b?: any; well?: any}> = ({t, x = 900, y = 985, s = 1.18, by = -330, turn = 0, b = {}, well = {}}) => (
  <Well t={t} x={x} y={y} s={s} turn={turn} {...well}><Balti t={t} x={0} y={by} s={0.86} rope={by + 520} {...b} /></Well>
);

/* 0  It rained all night. The garden is a lake, and the sofa is floating out of the gate. But the well is empty. How? */
const S0: React.FC<T> = ({t}) => {
  const but = wd(0, 'But') - 0.25, em = wd(0, 'empty') - 0.75, how = wd(0, 'How');
  const x = kf(t, [[0, 1040], [wd(0, 'sofa'), 1220], [wd(0, 'gate') + 0.5, 1990]], lin), bob = sn(t, 1.9) * 9;
  const v = fly(t, [[0, 900, 800, 1.6], [wd(0, 'garden') - 0.2, 940, 720, 1.35], [wd(0, 'lake') + 0.1, 960, 560, 1.03], [wd(0, 'floating'), 1130, 640, 1.13], [but, 1190, 650, 1.16], [but + 0.6, 560, 690, 1.65], [em + 0.45, 560, 745, 4.2]], 0.7);
  const p = pr(t, em, em + 0.45, ei), [ix, iy] = spot(v, 560, 745);
  return (
    <g><Paint />
      {p < 1 && <Set id="tiles" v={v}>
        <Well t={t} x={560} y={985} s={1.18} /><Flood t={t} />
        {/* a duckling is towed along on a string */}
        <path d={`M${x - 212} ${950 + bob}Q${x - 290} ${1000 - bob} ${x - 352} ${986 - bob}`} stroke={INK} strokeWidth={8} fill="none" /><path d={`M${x - 212} ${950 + bob}Q${x - 290} ${1000 - bob} ${x - 352} ${986 - bob}`} stroke="#fff6e2" strokeWidth={4} fill="none" />
        <Duck t={t} x={x - 390} y={1030 - bob} s={0.62} a={sn(t, 1.4) * 9} seed={0.7} look={1} quack={bump((t * 0.8) % 1, 0, 0.3)} />
        <Sofa t={t} x={x} y={1005 + bob} s={0.95} a={sn(t, 2.7) * 3.5} captain />
        <path d={`M${x - 250} ${1004}q250 -26 500 0`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.75} strokeLinecap="round" /><path d={`M${x - 330} ${1030}q-120 -8 -210 10M${x - 320} 1052q-80 0 -150 12`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" />
      </Set>}
      <Iris id="i0" x={ix} y={iy} p={p} c="#fff6e2">
        <Inside t={t} scroll={0} sky={0.42} floor={800}>
          <Balti t={t} x={960} y={470 + sn(t, 1.3) * 8} s={1.6} rope={600} mood={t > how - 0.05 ? 'o' : 'worry'} ly={t > how - 0.05 ? 0 : 1} shake={0.8} big={t > how - 0.05 ? 1.18 : 1} a={sn(t, 1.7) * 3} />
        </Inside>
      </Iris>
    </g>
  );
};

/* 1  Balti the bucket found out first. She hates the dark. "I can't look!" she says. Down she goes. Clonk. */
const S1: React.FC<T> = ({t}) => {
  const hate = wd(1, 'hates') - 0.15, cant = wd(1, 'can\'t') - 0.1, down = wd(1, 'Down') - 0.05, hit = wd(1, 'Clonk');
  const v = fly(t, [[L(1) - 0.4, 900, 560, 1.5], [L(1) + 0.4, 900, 580, 1.9], [hate, 900, 630, 2], [cant, 900, 645, 2.25], [down, 900, 645, 2.3], [down + 0.35, 900, 740, 3.6]], 0.6);
  const p = pr(t, down + 0.1, down + 0.38, ei), hi = bump(t, wd(1, 'bucket') - 0.1, wd(1, 'bucket') + 0.4);
  return (
    <g><Paint />
      {p < 1 && <Set id="tiles" v={v} blur={0.6}><Flood t={t} />
        <Hang t={t} by={-330 + kf(t, [[down - 0.12, 0], [down, -22], [down + 0.35, 260]], hard)} turn={t > down ? (t - down) * 900 : 0} b={{mood: t > hate ? 'worry' : 'smile', ly: t > hate && t < cant ? 1 : 0, cover: pr(t, cant, cant + 0.2, back), shake: t > hate ? 0.7 : 0, sq: -0.12 * hi, a: sn(t, 1.8) * 4, big: 1 + 0.15 * pr(t, hate, hate + 0.2)}} />
      </Set>}
      <Iris id="i1" x={960} y={560} p={p} c="#fff6e2"><Fallen t={t} a={down + 0.1} hit={hit} dents={0} /></Iris>
    </g>
  );
};

/* 2  This is a grand garden hotel. Mrs Rao, the manager, hates mud. So she has put down shiny new tiles, from wall to wall. */
const S2: React.FC<T> = ({t}) => {
  const open = wd(2, 'grand') - 0.15, rao = wd(2, 'Mrs') - 0.25, mud = wd(2, 'mud'), mops = mud + 0.3, so = wd(2, 'put') - 0.12, a = wd(2, 'shiny') - 0.1, z = wd(2, 'wall', 2) + 0.15;
  const p = pr(t, open, open + 0.6, ei), q = pr(t, so, so + 0.45, ei);
  const v = fly(t, [[open, 960, 300, 2], [open + 1.1, 960, 480, 1.25], [rao, 960, 500, 1.12], [rao + 0.5, 1290, 690, 1.6], [mud - 0.35, 1290, 690, 1.62], [mud - 0.05, 1185, 730, 1.5], [so, 1180, 725, 1.52]], 0.7);
  const w = knock(fly(t, [[so, 960, 640, 1.2], [z, 960, 560, 1.04]], 0.6), t, z, 10);
  const mx = 985, my = 985, X = mix(-140, 2060, pr(t, a, z, lin));
  return (
    <g><Paint />
      {p < 1 && <Fallen t={t} a={0} hit={wd(1, 'Clonk')} dents={0} ly={-1} mood={t > wd(1, 'Clonk') + 0.45 ? 'flat' : 'dizzy'} />}
      <Iris id="i2" x={960} y={60} p={p} c="#bfeaff">
        {q < 1 && <Set id="tiles" v={v}>
          <Well t={t} x={390} y={960} s={1.1} />
          <Sparks t={t} n={12} x={300} y={870} w={1400} h={190} c="#ffffff" r={24} />
          {t > mud && <g transform={`translate(${mx} ${my}) scale(${popIn(t, mud, 0.16)})`} opacity={1 - pr(t, mops + 0.35, mops + 0.6)}><path d="M-46 4Q-52 -16 -22 -14Q-10 -28 10 -16Q44 -22 46 0Q50 18 16 16Q-6 26 -20 16Q-44 20 -46 4Z" fill="#7a4a28" stroke={INK} strokeWidth={5} /><ellipse cx={-12} cy={-4} rx={12} ry={4} fill="#b98456" /></g>}
          <Kid t={t} id={t > mud + 0.12 ? 'shocked' : 'proud'} x={1330} y={1000} gh={GH} mood={t > mud + 0.12 ? 'shock' : 'happy2'} lx={t > mud ? -0.9 : 0} ly={t > mud ? 0.6 : 0} lean={t > mud ? -3 * Math.exp(-(t - mud) * 4) + Math.sin(t * 50) * 0.5 * cl((mud + 0.7 - t) * 3) : sn(t, 3) * 0.6} />
          {[0, 1, 2, 3, 4].map((i) => { const b = mops + i * 0.045, k = pr(t, b, b + 0.14, hard), out = 0; if (t < b) return null; return <Mop key={i} x={mx + (i - 2) * 62 + Math.sin(t * 26 + i) * 24 * cl((t - b - 0.14) * 6)} y={mix(-300, my + 18 - Math.abs(i - 2) * 14, k) + out} a={(i - 2) * 5 + Math.sin(t * 26 + i) * 4} s={0.85} c={['#e4583f', '#35bfb4', '#ffd23a', '#35bfb4', '#e4583f'][i]} />; })}
        </Set>}
        <Iris id="i2b" x={960} y={760} p={q} c="#fff6e2">
          <Set id="lawn" v={w} />
          <clipPath id="tl"><path d={`M-200 -200H${spot(w, X, 0)[0]}L${spot(w, X - 60, 0)[0]} 1300H-200Z`} /></clipPath>
          <g clipPath="url(#tl)"><Set id="tiles" v={w} /></g>
          <Set2 v={w}>
            {t < z + 0.2 && [...Array(9)].map((_, i) => { const y = 872 + i * 26, s = 0.6 + i * 0.1, f = ((t * 6 + rnd(i)) % 1); return <g key={i} transform={`translate(${X - i * 7 + 20 + f * 34} ${y - 70 * s * (1 - f)}) rotate(${70 * (1 - f)}) scale(${s})`}><rect x={-50} y={-14} width={100} height={28} fill={i % 2 ? '#7fcfcb' : '#fff6e3'} stroke={INK} strokeWidth={6} /></g>; })}
            <Kid t={t} id="proud" x={960} y={1010} gh={GH} mood="happy" since={so} />
          </Set2>
          {t > z - 0.2 && <Sparks t={t} n={12} x={200} y={860} w={1500} h={180} c="#ffffff" r={26} />}
        </Iris>
      </Iris>
    </g>
  );
};
/** the same camera as Set, with no picture */
const Set2: React.FC<{v: View; children: any}> = ({v, children}) => { const [a, b] = spot(v, 0, 0), z = Math.max(1.02, v.z); return <g transform={`translate(${a} ${b}) scale(${z})`}>{children}</g>; };

/* 3  "A well is only a big cup," she says. "So fill it up!" In goes a whole truck of water. Glug, glug, glug. The well burps. */
const S3: React.FC<T> = ({t}) => {
  const cup = wd(3, 'cup') - 0.3, fill = wd(3, 'So') - 0.1, go = wd(3, 'In') - 0.25, g = [wd(3, 'Glug'), wd(3, 'glug', 2), wd(3, 'glug', 3)], burp = wd(3, 'burps') + 0.05;
  const WXX = 620, v = knock(fly(t, [[L(3) - 0.4, 1000, 640, 1.35], [cup, 940, 660, 1.45], [go - 0.01, 940, 650, 1.42], [go, 760, 640, 1.3], [go + 0.7, 1010, 600, 1.12], [g[0] - 0.35, 960, 600, 1.12], [g[0] + 0.1, 650, 800, 1.7], [g[2], 620, 840, 1.95], [burp - 0.1, 620, 850, 2.05], [burp + 0.12, 680, 740, 1.4], [LE(3) + 0.6, 680, 730, 1.36]], 0.6), t, burp, 22);
  const tr = kf(t, [[go, 2700], [go + 1.0, 1460]], eo), flow = cl((t - wd(3, 'water') + 0.15) * 5) * cl((g[2] + 0.45 - t) * 6);
  const ch = kf(t, [[g[0] - 0.1, 0], [g[0] + 0.12, 0.42], [g[1] - 0.05, 0.36], [g[1] + 0.12, 0.72], [g[2] - 0.05, 0.66], [g[2] + 0.14, 1.05], [burp, 1.15], [burp + 0.1, 0]]), bd = t - burp;
  const awake = pr(t, wd(3, 'truck') - 0.2, wd(3, 'truck') + 0.1);
  const out = pr(t, go + 0.1, go + 0.3);
  return (
    <g><Paint />
      <Set id="tiles" v={v} blur={0}>
        {t > go && <Truck t={t} x={tr} y={1010} s={0.98} roll={(tr - 1460) / 1.1} />}
        <Well t={t} x={WXX} y={985} s={1.12} cup={t < go ? popIn(t, cup, 0.4) * (1 - out) : 0} face={awake} cheeks={Math.min(ch, 1.15)} mouth={bd > 0 ? cl(1 - (bd - 0.55) * 3) * (0.85 + 0.15 * Math.sin(t * 46)) : 0} sq={bd > 0 ? -0.1 * Math.exp(-bd * 6) * Math.cos(bd * 22) : 0.05 * Math.sin(ch * 3)} look={t < g[0] ? 1 : 0}>
          {t > cup && t < go && <Balti t={t} x={0} y={-332} s={0.8} dents={1} rope={196} lx={0.8} mood={t > fill ? 'worry' : 'flat'} />}
        </Well>
        {/* the hose: from the top of the tank into the well */}
        {t > go + 0.7 && t < burp - 0.15 && <g fill="none" strokeLinecap="round"><path d={`M${tr - 90} 640C${tr - 260} 380 640 420 622 ${732}`} stroke={INK} strokeWidth={46} /><path d={`M${tr - 90} 640C${tr - 260} 380 640 420 622 ${732}`} stroke="#ff9d3c" strokeWidth={32} />
          {flow > 0 && <path d={`M${tr - 90} 640C${tr - 260} 380 640 420 622 ${732}`} stroke="#ffc787" strokeWidth={40} strokeDasharray="46 90" strokeDashoffset={-t * 420} />}
          {flow > 0 && [...Array(9)].map((_, i) => { const q = (t * 2.2 + i / 9) % 1; return <ellipse key={i} cx={622 + (rnd(i) - 0.5) * 330 * q} cy={742 - Math.sin(q * 3.1) * 80} rx={11} ry={15} fill="url(#dropg)" stroke="#1c7fc6" strokeWidth={3} opacity={flow} />; })}</g>}
        {t < go && <Kid t={t} id="proud" x={1260 } y={1000} gh={GH} mood={t > fill ? 'happy' : 'happy2'} was="happy2" since={fill} lx={-0.9} dip={0.03 * bump(t, fill, fill + 0.35)} seed={0.3} />}
        {bd > 0 && <g>
          {[0, 1, 2].map((i) => { const q = cl((bd - i * 0.07) / 0.7); return q > 0 && q < 1 ? <ellipse key={i} cx={WXX} cy={925 + 45 * q} rx={60 + 330 * q} ry={24 + 42 * q} fill="none" stroke="#ffffff" strokeWidth={18 * (1 - q)} /> : null; })}
          {[...Array(12)].map((_, i) => { const g0 = -Math.PI * (0.15 + 0.7 * rnd(i)), q = bd * (500 + 500 * rnd(i * 3)); return <ellipse key={i} cx={WXX + Math.cos(g0) * q} cy={900 + Math.sin(g0) * q + 900 * bd * bd} rx={9} ry={12} fill="url(#dropg)" />; })}
          {/* out comes a duck, over the top, and lands on the truck */}
          {(() => { const q = cl(bd / 0.6), land = bd - 0.6; return <Duck t={t} x={mix(WXX + 20, 1150, q)} y={mix(750, 652, q) - Math.sin(q * Math.PI) * 190} s={mix(0.7, 1.25, cl(bd * 2.6))} a={land > 0 ? 0 : -360 * (1 - q)} sq={land > 0 ? 0.35 * Math.exp(-land * 8) * Math.cos(land * 24) : -0.1} quack={land > 0.1 ? 1 : 0.6} flip={land > 0} />; })()}
        </g>}
      </Set>
    </g>
  );
};

/* 4  Next morning. "I can't look!" Clonk. Where did all that water go? */
const S4: React.FC<T> = ({t}) => {
  const hel = wd(4, 'morning') - 0.05, cant = wd(4, 'can\'t') - 0.1, down = wd(4, 'look') + 0.12, hit = wd(4, 'Clonk'), wh = wd(4, 'Where');
  const v = fly(t, [[L(4) - 0.4, 900, 520, 1.6], [hel, 900, 625, 2], [cant, 900, 645, 2.2], [down + 0.25, 900, 720, 3.6]], 0.6), p = pr(t, down, down + 0.24, ei);
  return (
    <g><Paint />
      {p < 1 && <Set id="tiles" v={v} blur={0.5}><Glow x={1500} y={160} r={330} c="#fff3b0" o={0.9} /><Rays x={1500} y={160} c="#fff6cf" o={0.25} a={t * 5} />
        <Hang t={t} by={-330 + 260 * pr(t, down, down + 0.25, hard)} turn={t > down ? (t - down) * 900 : 0} b={{dents: 1, helmet: pr(t, hel, hel + 0.22, hard), sq: 0.16 * bump(t, hel + 0.2, hel + 0.42), mood: 'worry', cover: pr(t, cant, cant + 0.18, back), shake: t > cant ? 1 : 0, ly: t < hel ? 0.6 : 0}} />
      </Set>}
      <Iris id="i4" x={960} y={560} p={p} c="#fff6e2">
        <Fallen t={t} a={down} hit={hit} dents={1} helmet={1} damp={1} mood={t > wh ? 'o' : undefined} lx={t > wh ? kf(t, [[wh, -1], [wh + 0.5, -1], [wh + 0.65, 1], [wh + 1.15, 1], [wh + 1.3, 0]]) : 0} ly={t > wh + 1.2 ? 0 : 0.2}>
          {/* only a damp patch and one last drop */}
          {t > wh && [0, 1].map((i) => { const q = ((t - wh) * 0.9 + i * 0.5) % 1; return <Drop key={i} t={t} x={i ? 1650 : 330} y={420 + i * 60 + q * q * 330} s={0.55} mood="sad" />; })}
        </Fallen>
      </Iris>
    </g>
  );
};

/* 5  Anvi, who is ten, looks closely. The wall of the well is full of little gaps. So water can get out, into the dry ground. Can it also get in? */
const gapsY = [...Array(8)].map((_, i) => SURF - 126 + (i + 5) * 46 - 4);
const S5: React.FC<T> = ({t}) => {
  const near = wd(5, 'looks') - 0.2, wall = wd(5, 'The') - 0.3, gaps = wd(5, 'gaps') - 0.35, out = wd(5, 'water') - 0.15, dry = wd(5, 'dry') - 0.2, inn = wd(5, 'Can') - 0.15, last = wd(5, 'in') - 0.1;
  const v = fly(t, [[L(5) - 0.4, 780, 620, 1.35], [near, 790, 640, 1.5], [near + 0.7, 745, 740, 1.75], [wall, 750, 745, 1.8], [wall + 0.4, 900, 760, 2.7]], 0.6), p = pr(t, wall, wall + 0.42, ei);
  const c = fly(t, [[wall, 1020, 470, 2.6], [out, 1060, 640, 2.8], [dry, 1130, 660, 2.3], [inn, 1130, 650, 2.35], [LE(5) + 0.6, 1090, 640, 2.7]], 0.6);
  return (
    <g><Paint />
      {p < 1 && <Set id="tiles" v={v}>
        <Hang t={t} x={960} s={1.12} b={{dents: 2, helmet: 1, lx: -0.9, ly: 0.7, mood: 'calm'}} />
        <Kid t={t} id="lean" x={600} y={1000} gh={GH} mood={t > near ? 'worry' : 'calm'} was="calm" since={near} lx={0.8} ly={0.4} lean={4 * pr(t, near, near + 0.5, eio)} />
      </Set>}
      <Iris id="i5" x={960} y={640} p={p} c="#f3e6cd">
        <Cut v={c}><Above /><Ground t={t} lev={DRY} cover="tiles" />
          {gapsY.map((y, i) => <g key={i}>
            {/* the gaps light up one after another */}
            {t > gaps && <ellipse cx={WX + WR + 18} cy={y} rx={30} ry={11} fill="#fffbe0" stroke="#ff8b2c" strokeWidth={4} opacity={bump(t, gaps + i * 0.07, gaps + 1 + i * 0.07)} />}
            {t > out && (() => { const a = out + i * 0.16, q = t < inn ? pr(t, a, a + 2, eio) : 1, back0 = pr(t, last, last + 0.55, eio), g = gapAt(Math.max(0, i - 1), WX + WR + 130 + rnd(i) * 130), x = mix(WX + 40, g[0], q) - back0 * 30; return t > a ? <Drop t={t} x={x} y={mix(y, g[1], cl(q * 1.6 - 0.6)) - (t > inn ? Math.abs(Math.sin((t - inn) * 6 + i)) * 7 : 0)} s={0.42} look={t > inn ? -1 : t > dry + 0.5 ? sn(t, 1.4, i * 0.21) : 1} mood={t > inn ? 'o' : 'smile'} seed={i} a={sn(t, 0.9, i * 0.3) * 7 * cl(q * 4 - 3) + (t > inn ? -1 : 1) * 14 * (1 - back0 * 2) * bump(q, 0, 1)} /> : null; })()}
          </g>)}
        </Cut>
      </Iris>
    </g>
  );
};

/* 6  She fills a glass with sand. Is it full? Watch. Water still finds room, in the tiny gaps between the grains. */
const GX = 1090, GY = 930, GW = 150, GHH = 330;
const Glass: React.FC<{t: number; sand: number; water: number}> = ({t, sand, water}) => {
  const top = -20 - (GHH - 54) * sand, wy = -20 - (GHH - 54) * water, id = 'gls';
  return (
    <g transform={`translate(${GX} ${GY})`} strokeLinejoin="round">
      <ellipse cy={2} rx={GW * 0.95} ry={18} fill="#28406a" opacity={0.25} /><clipPath id={id}><path d={`M${-GW + 10} ${-GHH}L${-GW + 34} -20Q0 0 ${GW - 34} -20L${GW - 10} ${-GHH}Z`} /></clipPath>
      <path d={`M${-GW} ${-GHH}L${-GW + 24} -8Q0 14 ${GW - 24} -8L${GW} ${-GHH}Z`} fill="#eaf8ff" opacity={0.6} />
      <g clipPath={`url(#${id})`}><path d={`M-200 40V${top}Q-60 ${top - 16} 0 ${top - (sand < 1 ? 26 : 10)}T200 ${top}V40Z`} fill="#fff3d8" />
        <rect x={-200} y={wy} width={400} height={400} fill="#2c9fe3" opacity={water > 0 ? 1 : 0} />
        {[...Array(300)].map((_, i) => { const j = Math.floor(i / 15), k = i % 15, x = -150 + k * 21 + (j % 2 ? 10 : 0), y = -14 - j * 14.4; return y > top - 8 ? <ellipse key={i} cx={x + (rnd(i) - 0.5) * 4} cy={y} rx={9.6} ry={7} fill={['#f3cf8c', '#e4b566', '#fae0ae'][Math.floor(rnd(i * 7) * 3)]} /> : null; })}
        {water > 0 && <rect x={-200} y={wy} width={400} height={400} fill="#3aa6ea" opacity={0.3} />}</g>
      <path d={`M${-GW} ${-GHH}L${-GW + 24} -8Q0 14 ${GW - 24} -8L${GW} ${-GHH}`} fill="none" stroke={INK} strokeWidth={8} /><ellipse cy={-GHH} rx={GW} ry={16} fill="none" stroke={INK} strokeWidth={7} /><path d={`M${-GW + 26} ${-GHH + 40}L${-GW + 44} -60`} stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.85} />
    </g>
  );
};
const BIG: [number, number, number, number][] = [];
for (let j = 0; j < 7; j++) for (let k = -1; k < 10; k++) BIG.push([k * 236 + (j % 2 ? 118 : 0) + (rnd(j * 9 + k) - 0.5) * 22, -20 + j * 196, 112 + rnd(k * 5 + j) * 8, k + j * 3 + 30]);
const S6: React.FC<T> = ({t}) => {
  const full = wd(6, 'Is') - 0.2, watch = wd(6, 'Watch') - 0.05, dive = wd(6, 'finds') - 0.35, sand = pr(t, L(6) + 0.1, wd(6, 'sand') + 0.3, lin), wat = pr(t, watch + 0.45, LE(6) + 0.2, lin);
  const v = fly(t, [[L(6) - 0.4, 1205, 705, 1.8], [full - 0.01, 1205, 725, 1.72], [full, 960, 525, 1.04], [watch, 960, 520, 1.03], [dive, 965, 520, 1.05], [dive + 0.1, 1040, 640, 1.5], [dive + 0.5, GX, 800, 5]], 0.5);
  const p = pr(t, dive + 0.1, dive + 0.5, ei), w = fly(t, [[dive, 960, 480, 1.25], [LE(6) + 0.6, 960, 600, 1]], 0.6), lev = kf(t, [[dive, 900], [LE(6) + 0.1, 120]], lin);
  const kx = 650, [jx, jy] = at('pour', kx, 1167, 1500, [707, 446]);
  return (
    <g><Paint />
      {p < 1 && <Set id="pool" v={v} blur={0.75}>
        {t >= full && <Kid t={t} id="pour" x={kx} y={1167} gh={1500} mood={t > watch ? 'happy2' : 'sly'} was="sly" since={watch} lx={0.7} ly={0.6} lean={2 * pr(t, watch + 0.2, watch + 0.6)} shade={false} />}
        {/* the stone table in front */}
        <path d="M-200 922H2120V1240H-200Z" fill="url(#rimtop)" stroke={INK} strokeWidth={8} /><path d="M-200 944H2120" stroke="#fff" strokeWidth={8} opacity={0.7} />
        {t < wd(6, 'sand') + 0.3 && <g>{[...Array(70)].map((_, i) => { const q = (t * 2.4 + rnd(i)) % 1; return <ellipse key={i} cx={GX + (rnd(i * 3) - 0.5) * 44} cy={mix(150, GY - 40 - 270 * sand, q)} rx={7} ry={8} fill={['#f3cf8c', '#e4b566', '#fae0ae'][i % 3]} />; })}</g>}
        {t > watch + 0.25 && (() => { const y1 = GY - 300, f = pr(t, watch + 0.25, watch + 0.5, ei); return <g fill="none" strokeLinecap="round"><path d={`M${jx} ${jy}Q${GX - 10} ${jy + 10} ${GX} ${mix(jy + 20, y1, f)}`} stroke="#1c7fc6" strokeWidth={34} /><path d={`M${jx} ${jy}Q${GX - 10} ${jy + 10} ${GX} ${mix(jy + 20, y1, f)}`} stroke="#6fcbfa" strokeWidth={24} /><path d={`M${jx} ${jy - 4}Q${GX - 14} ${jy + 6} ${GX - 5} ${mix(jy + 20, y1, f)}`} stroke="#fff" strokeWidth={5} opacity={0.8} strokeDasharray="40 26" strokeDashoffset={-t * 300} /></g>; })()}
        <Glass t={t} sand={sand} water={wat * 0.7} />
        <Balti t={t} x={1490} y={835} s={1.35} dents={2} mood={t > watch + 0.6 ? 'o' : 'smile'} big={1 + 0.42 * pr(t, watch + 0.5, dive, eio)} lx={-1} ly={0.1} sq={-0.05 * pr(t, watch + 0.5, watch + 0.8, back)} />
      </Set>}
      <Iris id="i6" x={960} y={560} p={p} c="#f3cf8c">
        <Cut v={w}>
          <rect x={-400} y={-400} width={2800} height={2000} fill="#fff4dc" /><path d={`M-400 ${lev}${[...Array(29)].map((_, i) => `L${-400 + i * 100} ${lev + Math.sin(i * 1.3 + t * 3) * 12}`).join('')}V1700H-400Z`} fill="#2c9fe3" />
          {/* thin streams that find their way down */}
          {[1, 3, 5, 7].map((k) => { let d = ''; for (let j = 0; j < 7; j++) { const x = k * 236 + (j % 2 ? 118 : 0) + 118, y = -20 + j * 196; d += `${j ? 'L' : 'M'}${x} ${y}L${x - (j % 2 ? 118 : -118) * 0.5} ${y + 98}`; } return <path key={k} d={d} stroke="#5cc0f5" strokeWidth={44} fill="none" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - pr(t, dive + k * 0.06, dive + 1.5 + k * 0.06, lin)} />; })}
          {BIG.map(([x, y, r, s], i) => <g key={i}><path d={(() => { const m = 9; let d = ''; const q = (n: number) => { const g = (n / m) * 6.283 + rnd(s) * 6, k = r * (0.93 + 0.13 * rnd(s + (n % m) * 7)); return [x + Math.cos(g) * k, y + Math.sin(g) * k * 0.94]; }; const h = (n: number) => { const a = q(n), b = q(n + 1); return `${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2}`; }; d = 'M' + h(0); for (let n = 1; n <= m; n++) d += `Q${q(n)[0]} ${q(n)[1]} ${h(n)}`; return d + 'Z'; })()} fill={['#f3cf8c', '#e8bc72', '#fae0ae', '#eec784'][s % 4]} stroke="#8a5a30" strokeWidth={7} /><path d={`M${x - 66} ${y - 26}Q${x - 46} ${y - 68} ${x} ${y - 74}`} stroke="#fffaf0" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.85} /></g>)}
          {[0, 1, 2].map((i) => { const a = dive + 0.35 + i * 0.55, u = (t - a) * 1.5; if (u < 0 || u > 5.4) return null; const j = Math.floor(u), f = u - j, k = 2 + i * 2, X = (n: number) => k * 236 + (n % 2 ? 118 : 0) + 118 - (n % 2 ? 0 : 0); return <Drop key={i} t={t} x={mix(X(j), X(j + 1), f)} y={-20 + (j + f) * 196} s={0.82} ly={1} mood={f > 0.35 && f < 0.7 ? 'o' : 'smile'} seed={i} />; })}
        </Cut>
      </Iris>
    </g>
  );
};

/* 7  Under your feet, too. Rain soaks into the soil, and sinks through gaps and cracks, deep down. The water stored there is called groundwater. */
const S7: React.FC<T> = ({t}) => {
  const cut = wd(7, 'feet') + 0.25, rain = wd(7, 'Rain') - 0.1, soak = wd(7, 'soaks') + 0.1, soil = wd(7, 'soil'), gap = wd(7, 'gaps') - 0.7, cr = wd(7, 'cracks') - 0.1, join = wd(7, 'down') + 0.15, gw = wd(7, 'groundwater') - 0.3, lev = 1130;
  const p = pr(t, cut, cut + 0.45, ei), v = fly(t, [[L(7) - 0.4, 760, 740, 1.4], [L(7) + 0.35, 760, 760, 1.5], [cut + 0.05, 760, 765, 1.55], [cut + 0.45, 745, 900, 2.1]], 0.5);
  // the way of one drop: down the soil, from gap to gap in the gravel, then along a crack in the rock
  const way: [number, P][] = [[soak - 0.35, [880, 60]], [soak, [880, SURF - 22]], [soak + 0.35, [880, SURF - 16]], [soil + 0.2, [874, 455]]];
  for (let j = 0; j < ROWS; j++) way.push([mix(gap, cr - 0.05, (j + 0.5) / ROWS), gapAt(j, 868)]);
  for (let b = 0; b < 3; b++) way.push([mix(cr + 0.1, join, b / 2), crackAt(4, b)]);
  way.push([join + 0.5, [crackAt(4, 2)[0], lev + 40]]);
  const X = kf(t, way.map((q) => [q[0], q[1][0]] as [number, number]), lin), Y = kf(t, way.map((q) => [q[0], q[1][1]] as [number, number]), lin);
  const zoom = kf(t, [[cut, 1.35], [rain, 1.35], [soak + 0.3, 2.3], [cr, 2.5], [join + 0.2, 2.1], [gw - 0.3, 1.45]]), follow = cl((t - soak + 0.5) / 0.6) * (1 - pr(t, join + 0.2, gw)), c: View = {cx: mix(mix(960, 960, 0), X, follow) + sn(t, 6) * 6, cy: mix(t < join ? 330 : 1170, Y + 20, follow), z: zoom};
  return (
    <g><Paint />
      {p < 1 && <Set id="lawn" v={v}><Kid t={t} id="point" x={760} y={1010} gh={GH} mood="happy2" flip lx={-0.4} ly={0.8} /></Set>}
      <Iris id="i7" x={960} y={820} p={p} c="#a6dd58">
        <Cut v={c}><Above /><Cloud x={620} y={60} s={1.1} c="#e4ecf8" /><Cloud x={1130} y={20} s={1.4} c="#d3dff2" /><Cloud x={1560} y={90} s={1} c="#e4ecf8" />
          <Ground t={t} lev={lev} well={false} cover="grass" />
          {t > rain - 0.3 && <Fall t={t} n={90} o={cl((t - rain + 0.3) * 3)} />}
          <Sinking t={t} lev={lev} n={70} x0={100} x1={1820} speed={0.3} o={cl((t - soak) * 2)} />
          <Drop t={t} x={X} y={Y} s={kf(t, [[soak - 0.35, 0.75], [soak, 0.75], [soil, 0.36], [cr, 0.3], [join, 0.3], [join + 0.5, 0.4]])} ly={1} look={sn(t, 1)} mood={t > join ? 'smile' : t > gap && t < cr ? 'o' : 'smile'} a={t < join ? Math.sin(t * 8) * 9 : 0} />
          {t > join + 0.4 && [...Array(9)].map((_, i) => <Drop key={i} t={t + i} x={crackAt(4, 2)[0] + (i - 4) * 128 + (i === 4 ? 60 : 0)} y={lev + 30 + (i % 2) * 24 + sn(t, 1.6, i * 0.2) * 5} s={0.4 * popIn(t, join + 0.4 + i * 0.04)} look={i < 4 ? 1 : -1} seed={i} />)}
          <TileWord t={t} a={gw} x={960} y={1290} s={96}>groundwater</TileWord>
        </Cut>
      </Iris>
    </g>
  );
};

/* 8  A secret lake? Mostly, no. It is more like a wet sponge. And a well is a hole that goes down into the wet part. Water creeps in. */
const HOLES: [number, number, number][] = [[-150, -60, 26], [-80, 30, 34], [-20, -70, 22], [50, 20, 30], [120, -50, 28], [160, 50, 20], [-170, 50, 18], [10, 74, 18], [90, -90, 14], [-100, -100, 14]];
const Sponge: React.FC<{t: number; x: number; y: number; s?: number; a?: number; press?: number; wet?: number}> = ({t, x, y, s = 1, a = 0, press = 0, wet = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (1 + press * 0.22)} ${s * (1 - press * 0.42)})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-220 -120Q-232 -140 -200 -142H200Q232 -140 222 -114L214 110Q214 138 182 138H-184Q-214 138 -216 108Z" fill="url(#sponge)" stroke={INK} strokeWidth={9} />
    {HOLES.map(([a0, b, r], i) => <g key={i}><ellipse cx={a0} cy={b} rx={r} ry={r * 0.82} fill={wet ? '#2c9fe3' : '#cf8f25'} stroke="#c98a22" strokeWidth={6} />{wet > 0 && <path d={`M${a0 - r * 0.5} ${b - r * 0.2}q${r * 0.3} ${-r * 0.4} ${r * 0.8} ${-r * 0.3}`} stroke="#d9f5ff" strokeWidth={5} fill="none" />}</g>)}
    {[-1, 1].map((d) => <g key={d}><circle cx={d * 46 - 10} cy={-20} r={25} fill="#fff" stroke={INK} strokeWidth={6} />{press > 0.3 ? <path d={`M${d * 46 - 24} -30l28 10l-28 10`} transform={d > 0 ? `translate(${2 * (d * 46 - 10)} 0) scale(-1 1)` : undefined} stroke={INK} strokeWidth={6} fill="none" /> : <circle cx={d * 46 - 10} cy={-18} r={11} fill="#21304f" />}</g>)}
    <path d={press > 0.3 ? 'M-34 30Q-20 18 -8 30T18 30' : 'M-34 24Q-10 48 14 24'} stroke={INK} strokeWidth={8} fill="none" />
  </g>
);
const S8: React.FC<T> = ({t}) => {
  const no = wd(8, 'no') - 0.2, sp = wd(8, 'sponge') - 0.2, well = wd(8, 'well') - 0.5, hole = wd(8, 'well') + 0.02, wet = wd(8, 'wet', 2) + 0.35, cr = wd(8, 'Water') + 0.1, lev = 640;
  const wx = kf(t, [[no - 0.25, -400], [no + 0.65, 1520]], eio), press = bump(t, sp - 0.15, sp + 0.5) + 0.7 * bump(t, sp + 0.5, sp + 0.95), gone = pr(t, well, well + 0.4, ei);
  const v = fly(t, [[L(8) - 0.4, 960, 620, 1.25], [no, 960, 640, 1.15], [no + 0.8, 960, 660, 1.1], [well, 960, 660, 1.1], [hole, 960, 560, 1.15], [wet, 960, 640, 1.3], [cr, 960, 660, 1.75], [LE(8) + 0.6, 960, 660, 1.85]], 0.6);
  const dig = kf(t, [[hole, 0], [wet, 1]], (x) => x), inside = kf(t, [[cr, BOT - 2], [LE(8) + 0.15, lev]], eo), sw = t < well;
  return (
    <g><Paint />
      <Cut v={v}><Above /><Ground t={t} lev={lev} well={t > hole - 0.05} dig={dig} inside={inside} cover="grass" head={t > wet}>
          {/* a duck in a hard hat digs, and is still down there when the water comes */}
          {t > hole + 0.1 && (() => { const bot = mix(SURF, BOT, dig), wetY = Math.min(bot - (dig > 0.98 ? 16 : 2), inside + 20), dg = t < wet, k = popIn(t, hole + 0.1, 0.3); return <g transform={`translate(${WX - 14} ${wetY}) scale(${k * 0.92})`}><Duck t={t} x={0} y={0} s={1} a={dg ? Math.sin(t * 17) * 9 : sn(t, 1.6) * 6} look={1} quack={!dg && inside < bot - 30 ? bump((t * 1.6) % 1, 0, 0.4) : 0} seed={0.5} />
            <g transform={dg ? `rotate(${Math.sin(t * 17) * 9})` : `rotate(${sn(t, 1.6) * 6})`} strokeLinejoin="round"><path d="M-8 -104C-8 -146 64 -146 64 -104Z" fill="url(#helmet)" stroke={INK} strokeWidth={5} /><path d="M-18 -104H78" stroke={INK} strokeWidth={13} strokeLinecap="round" /><path d="M-18 -104H78" stroke="#ffd23a" strokeWidth={6} strokeLinecap="round" />
              {dg && <g transform={`translate(52 -36) rotate(${18 + Math.sin(t * 17) * 26})`}><path d="M0 -34V22" stroke={INK} strokeWidth={13} strokeLinecap="round" /><path d="M0 -34V22" stroke="#d9a566" strokeWidth={6} strokeLinecap="round" /><path d="M-15 14H15V34Q0 54 -15 34Z" fill="#c6d4df" stroke={INK} strokeWidth={5} /></g>}</g></g>; })()}
        </Ground>
        {t > hole && t < wet + 0.1 && [...Array(14)].map((_, i) => { const q = (t * 2 + rnd(i)) % 1, d = i % 2 ? 1 : -1; return <circle key={i} cx={WX + d * (70 + 200 * q * rnd(i * 3))} cy={SURF - 130 - Math.sin(q * 3.14) * 170 + q * 100} r={8 + rnd(i * 5) * 9} fill={['#b87a48', '#f0cf9a', '#a5683a'][i % 3]} stroke={INK} strokeWidth={3} />; })}
        {t > wet && [...Array(10)].map((_, i) => { const d = i % 2 ? 1 : -1, q = (t * 0.9 + i * 0.1) % 1, y = lev + 20 + Math.floor(i / 2) * 32, x = WX + d * mix(WR + LINW + 70, WR - 26, q); return <path key={i} d={`M${x} ${y}q${-d * 13} -9 ${-d * 24} 0q${d * 11} 9 ${d * 24} 0Z`} fill="#eaf9ff" stroke="#12598f" strokeWidth={2.5} opacity={Math.sin(q * 3.14)} />; })}
        {/* an honest little sign in the ground: this drawing is not to scale */}
        {t > sp && t < wet && <g transform={`translate(500 556) rotate(-2) scale(${popIn(t, sp) * (1 - pr(t, wet - 0.25, wet, ei))})`}><path d="M0 40V92" stroke={INK} strokeWidth={11} strokeLinecap="round" /><rect x={-168} y={-44} width={336} height={88} rx={20} fill="#fffdf6" stroke={INK} strokeWidth={6} /><rect x={-157} y={-33} width={314} height={66} rx={13} fill="none" stroke="#a5683a" strokeWidth={5} /><Txt x={0} y={16} s={46} c="#6b3f1c">not to scale</Txt></g>}
      </Cut>
      {/* the wrong idea: a dark lake with a rowing boat. The sponge wipes it away */}
      {wx < 1500 && (
        <g><clipPath id="lk"><path d={`M${Math.max(-10, wx)} -20H1940V1100H${Math.max(-10, wx)}Z`} /></clipPath>
          <g clipPath="url(#lk)">
            <Cut v={v}><Above /><Ground t={t} lev={1500} well={false} cover="grass" />
              <path d="M150 640C180 500 520 470 960 480C1420 466 1740 510 1780 650C1800 850 1500 960 960 950C420 960 130 850 150 640Z" fill="#6c62b4" stroke={INK} strokeWidth={9} />
              <path d="M300 520l22 70l24 -76M560 494l26 92l26 -94M1240 488l24 74l26 -72M1520 510l22 60l24 -52" fill="#8d6a55" stroke={INK} strokeWidth={5} />
              <path d="M152 700Q560 680 960 702T1784 700C1760 870 1480 956 960 950C440 956 170 860 152 700Z" fill="#2f6fc4" /><path d="M260 760h180M700 800h240M1200 760h200M900 880h220M480 860h150" stroke="#8fc6ff" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
              <g transform={`translate(${900 + (t - L(8)) * 46} ${712 + sn(t, 1.7) * 6}) rotate(${sn(t, 2.1) * 3})`} strokeLinejoin="round"><Glow x={118} y={-90} r={190} c="#ffe9a0" o={0.9} /><Duck t={t} x={-10} y={0} s={0.95} hat look={1} /><path d="M-150 -26H150Q120 40 70 42H-74Q-124 40 -150 -26Z" fill="url(#wood)" stroke={INK} strokeWidth={7} /><path d={`M-30 6L${-110 + sn(t, 1.1) * 40} 70`} stroke={INK} strokeWidth={16} strokeLinecap="round" /><path d={`M-30 6L${-110 + sn(t, 1.1) * 40} 70`} stroke="#eebf83" strokeWidth={8} strokeLinecap="round" /><path d="M118 -26V-76" stroke={INK} strokeWidth={8} /><rect x={102} y={-116} width={32} height={42} rx={8} fill="#ffe07a" stroke={INK} strokeWidth={6} /></g>
            </Cut>
          </g></g>
      )}
      {t > no - 0.3 && gone < 1 && <g>
        <Sponge t={t} x={kf(t, [[no - 0.25, -300], [no + 0.65, 1500], [no + 1, 1440]])} y={(t < no + 0.65 ? 520 + Math.sin((t - no) * 17) * 230 : mix(520, 640, pr(t, no + 0.65, no + 1))) + press * 40 + gone * 900} s={kf(t, [[no + 0.5, 1.6], [no + 1, 1.25]])} press={cl(press)} />
        {press > 0.1 && [...Array(12)].map((_, i) => { const d = i % 2 ? 1 : -1, q = ((t - sp) * 1.6 + rnd(i)) % 1; return <ellipse key={i} cx={1440 + d * (260 + q * 110)} cy={620 + (i % 6) * 26 + q * q * 260} rx={11} ry={16} fill="url(#dropg)" stroke="#1c7fc6" strokeWidth={3} opacity={cl(press * 2) * (1 - q)} />; })}
      </g>}
    </g>
  );
};
const LINW = 36;

/* 9  But take out too much, and the water level sinks, until it is below the bottom of the well. Clonk. */
const levAt9 = (t: number) => kf(t, [[wd(9, 'take'), 590], [wd(9, 'level'), 650], [wd(9, 'until') + 0.2, 770], [wd(9, 'bottom') + 0.4, DRY]], (x) => x);
const S9: React.FC<T> = ({t}) => {
  const hit = wd(9, 'Clonk'), lev = levAt9(t), left = 612, look = hit - 0.75, fall = hit - 0.2;
  const y = t < fall ? Math.min(lev - 34, left) + (lev < left + 34 ? sn(t, 1.2) * 5 : 0) + (t > look ? Math.sin(t * 40) * 3 : 0) : mix(left, BOT - 72, pr(t, fall, hit, hard)), alone = lev > left + 40, d = t - hit;
  const v = knock(fly(t, [[L(9) - 0.4, 960, 600, 1.35], [wd(9, 'water'), 1050, 660, 1.35], [wd(9, 'until'), 1050, 720, 1.3], [wd(9, 'bottom'), 1000, 760, 1.35], [look, 975, 755, 1.86], [LE(9) + 0.9, 975, 758, 1.92]], 0.6), t, hit, 14);
  return (
    <g><Paint />
      <Cut v={v}><Above /><Ground t={t} lev={lev} cover="tiles">
        <Balti t={t} x={WX + 22 + (alone && t < fall ? Math.sin(t * 14) * 4 : 0)} y={y} s={0.74} dents={t >= hit ? 3 : 2} mood={t >= hit ? (d < 0.4 ? 'dizzy' : 'flat') : t > look ? 'o' : alone ? 'worry' : 'smile'} ly={t > look + 0.35 && t < hit ? 0 : t > look ? 1 : 0} big={t > look && t < hit ? 1.25 : 1} a={alone && t < look ? Math.sin(t * 15) * 9 : sn(t, 1.6) * 4} sq={d > 0 ? 0.3 * Math.exp(-d * 9) * Math.cos(d * 26) : 0} drip={alone && t < hit} />
        <Hit t={t} a={hit} x={WX} y={BOT - 10} s={0.6} />
      </Ground>
        {/* a pump pipe takes water out of the well, faster than the ground can bring it */}
        <g fill="none" strokeLinecap="round"><path d={`M${WX - 75} ${BOT - 30}V${SURF - 170}Q${WX - 75} ${SURF - 210} ${WX - 106} ${SURF - 210}H200`} stroke={INK} strokeWidth={34} /><path d={`M${WX - 75} ${BOT - 30}V${SURF - 170}Q${WX - 75} ${SURF - 210} ${WX - 106} ${SURF - 210}H200`} stroke="#35bfb4" strokeWidth={23} />{lev < BOT - 20 && <path d={`M${WX - 75} ${BOT - 30}V${SURF - 170}Q${WX - 75} ${SURF - 210} ${WX - 106} ${SURF - 210}H200`} stroke="#c9f7f1" strokeWidth={17} strokeDasharray="34 70" strokeDashoffset={-t * 260} />}</g>
        {/* the plate stands on the blue line in the ground and sinks with it */}
        {t > wd(9, 'water') - 0.35 && <g><path d={`M1272 ${lev - 50}V${lev}`} stroke={INK} strokeWidth={11} /><ellipse cx={1272} cy={lev} rx={34} ry={13} fill="#ff8b2c" stroke={INK} strokeWidth={5} /><Plate t={t} x={1272} y={lev - 92} k={popIn(t, wd(9, 'water') - 0.35)} /></g>}
      </Cut>
    </g>
  );
};

/* 10  Who took so much? The fountain. The swimming pool. And the other swimming pool, for the rubber ducks. But then it rained! Why did that not help? */
const DX = 420, DY = 1010;
const DuckPool: React.FC<T & {empty?: boolean; rain?: number}> = ({t, rain = 0}) => (
  <g transform={`translate(${DX} ${DY})`} strokeLinejoin="round">
    <ellipse cy={18} rx={236} ry={40} fill="#28406a" opacity={0.25} /><ellipse rx={226} ry={56} fill="#fff6e3" stroke={INK} strokeWidth={6} /><ellipse cy={-8} rx={196} ry={42} fill="#38bce6" stroke={INK} strokeWidth={5} /><path d="M-120 -14h70M20 4h90M-30 -30h60" stroke="#e4fbff" strokeWidth={6} strokeLinecap="round" />
    <g transform="translate(-150 -30)"><path d="M0 10V-190" stroke={INK} strokeWidth={13} /><path d="M0 10V-190" stroke="#fff" strokeWidth={7} /><path d="M-90 -150Q0 -260 90 -150Q60 -166 30 -150Q0 -166 -30 -150Q-60 -166 -90 -150Z" fill="#ff8f7d" stroke={INK} strokeWidth={6} /><path d="M-30 -150Q-20 -200 0 -206Q20 -200 30 -150Q0 -166 -30 -150Z" fill="#fff6e3" stroke={INK} strokeWidth={5} /></g>
    {[[-92, -6, 0.7, 0], [44, -20, 0.62, 1], [122, 6, 0.76, 0]].map(([x, y, s, f], i) => <Duck key={i} t={t} x={x} y={y + sn(t, 1.7, i * 0.3) * 4} s={s} a={-8 + sn(t, 2.3, i * 0.2) * 3} flip={!!f} shades seed={i} sq={rain ? 0.05 * Math.sin(t * 12 + i) : 0} />)}
    <g transform="translate(196 -30)"><path d="M-14 -40L-8 0H8L14 -40Z" fill="#ffb347" stroke={INK} strokeWidth={4} /><path d="M2 -40L14 -72" stroke="#e4583f" strokeWidth={6} /></g>
  </g>
);
const FX = 280; // the painted fountain
const Jets: React.FC<T & {o: number}> = ({t, o}) => o <= 0 ? null : (
  <g opacity={o} fill="none" strokeLinecap="round">
    {[[-1, 300, 40, 590], [1, 300, 40, 590], [-1, 590, 80, 760], [1, 590, 80, 760], [-1, 585, 60, 755], [1, 585, 60, 755], [-1, 745, 130, 905], [1, 745, 130, 905]].map(([d, y0, w, y1], i) => { const x0 = 278 + d * [18, 18, 80, 80, 60, 60, 150, 150][i], D = `M${x0} ${i < 2 ? 330 : y0}Q${x0 + d * w} ${y0 - (i < 2 ? 90 : 20)} ${x0 + d * w * (i < 2 ? 1.5 : 0.7)} ${y1}`; return <g key={i}><path d={D} stroke="#4fb8ee" strokeWidth={18} opacity={0.85} /><path d={D} stroke="#eafaff" strokeWidth={8} strokeDasharray="26 22" strokeDashoffset={-t * 330 + i * 9} /></g>; })}
    {[...Array(16)].map((_, i) => { const q = (t * 1.3 + rnd(i)) % 1, d = rnd(i * 3) - 0.5; return <circle key={i} cx={278 + d * 420 * q} cy={330 - Math.sin(q * 3.1) * 120 + q * q * 520} r={8} fill="#c9f0ff" stroke="#1c7fc6" strokeWidth={2.5} />; })}
  </g>
);
const S10: React.FC<T> = ({t}) => {
  const f = wd(10, 'fountain') - 0.3, po = wd(10, 'swimming') - 0.2, ot = wd(10, 'other') - 0.25, du = wd(10, 'rubber') - 0.4, ra = wd(10, 'then') - 0.2, why = wd(10, 'Why') - 0.2;
  const v = fly(t, [[L(10) - 0.4, 960, 560, 1.05], [f, 760, 560, 1.1], [f + 0.5, 340, 560, 1.75], [po, 350, 590, 1.8], [po + 0.5, 1330, 790, 1.6], [ot, 1300, 780, 1.6], [ot + 0.6, 600, 860, 1.7], [du + 0.3, 420, 930, 2.3], [ra, 430, 900, 2.2], [ra + 0.7, 900, 560, 1.05], [why, 940, 580, 1.08], [why + 0.5, 880, 590, 1.6], [LE(10) + 0.6, 880, 590, 1.66]], 0.7);
  const wet = pr(t, ra + 0.2, ra + 0.7), det = popIn(t, L(10) + 0.12, 0.4) * (1 - pr(t, f - 0.1, f + 0.2, ei)), eyeX = Math.sin((t - L(10)) * 3.4) > 0 ? -1 : 1;
  return (
    <g><Paint />
      <Set id="pool" v={v} blur={0}>
        <Shimmer t={t} y0={760} y1={1000} x0={900} x1={1850} n={46} c="#ffffff" o={0.65} />
        <Jets t={t} o={pr(t, f, f + 0.35)} />
        {t > po + 0.3 && t < ra && <g><Duck t={t} x={1500 + sn(t, 6) * 60} y={900} s={0.7} shades look={1} a={sn(t, 2) * 5} /><path d={`M${1420 + sn(t, 6) * 60} 902q80 14 160 0`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" /></g>}
        {t > po + 0.45 && <DuckPool t={t} rain={wet} />}
        <g opacity={wet}>
          <rect x={-100} y={-60} width={2120} height={1200} fill="#9db7e6" opacity={0.28} />
          {[[330, 150, 1.05], [800, 118, 1.2], [1290, 150, 1.05], [1730, 125, 1.15]].map(([x, y, s], i) => <Cloud key={i} x={x + (1 - wet) * (i < 2 ? -900 : 900)} y={y} s={s} c={i % 2 ? '#c5d2ea' : '#dbe4f5'} />)}
        </g>
        {t > ra + 0.1 && <Kid t={t} id="puzzled" x={860} y={905} gh={760} mood="worry" lx={0} ly={-0.2} lean={2 * sn(t, 2.4)} />}
        {wet > 0 && <Fall t={t} n={90} y0={-60} y1={1080} o={wet} w={5} />}
      </Set>
      {/* Balti the detective looks for the thief */}
      {det > 0 && <g transform={`translate(1010 ${mix(1420, 880, det)}) rotate(${eyeX * 4})`}><Balti t={t} x={0} y={0} s={1.75} dents={3} mood="flat" lx={eyeX} />
        <g transform={`translate(${eyeX * 51} -17)`} strokeLinecap="round"><path d="M52 58L118 132" stroke={INK} strokeWidth={34} /><path d="M52 58L118 132" stroke="#b87b3f" strokeWidth={20} /><circle r={82} fill="#eaf8ff" stroke={INK} strokeWidth={26} /><circle r={82} fill="none" stroke="#ffd977" strokeWidth={13} /><ellipse rx={64} ry={66} fill="#fff" stroke={INK} strokeWidth={6} /><circle cx={eyeX * 20} cy={4} r={31} fill="#21304f" /><circle cx={eyeX * 20 - 11} cy={-9} r={11} fill="#fff" /><path d="M-48 -44Q-28 -66 -4 -68" stroke="#fff" strokeWidth={9} fill="none" /></g></g>}
    </g>
  );
};

/* 11  Look. Rain lands on the tiles, and it cannot soak in. So it runs away, down the drain. It even takes the sofa. */
const DRX = 1700;
const S11: React.FC<T> = ({t}) => {
  const lands = wd(11, 'lands') - 0.1, can = wd(11, 'cannot') - 0.1, run = wd(11, 'runs') - 0.2, dr = wd(11, 'drain') - 0.6, so = wd(11, 'It', 3) - 0.35;
  const v = fly(t, [[L(11) - 0.4, 960, 620, 1.05], [lands, 700, 420, 1.7], [can, 640, 440, 2.1], [run, 660, 440, 1.9], [run + 0.8, 1100, 440, 1.5], [dr + 0.3, 1540, 470, 1.8], [so, 1500, 470, 1.6], [so + 0.5, 960, 560, 1.06], [LE(11) + 0.6, 1000, 550, 1.06]], 0.6);
  const st = pr(t, run - 0.1, run + 0.5), sx = kf(t, [[so - 0.1, -300], [LE(11) + 0.6, 1500]], lin);
  const hops = [290, 410, 530, 650, 768];
  return (
    <g><Paint />
      <Cut v={v}><Above /><rect x={-600} y={-1200} width={3200} height={1560} fill="#9db7e6" opacity={0.22} />{[[300, 0, 1.4], [860, -40, 1.7], [1420, 0, 1.4], [1900, -30, 1.5]].map(([x, y, s], i) => <Cloud key={i} x={x + sn(t, 9, i * 0.2) * 20} y={y} s={s} c={i % 2 ? '#c5d2ea' : '#dbe4f5'} />)}
        <Ground t={t} lev={DRY} cover="tiles" />
        {/* the drain and its pipe */}
        <path d={`M${DRX} ${SURF + 10}V${SURF + 130}Q${DRX} ${SURF + 170} ${DRX + 40} ${SURF + 170}H2500`} stroke={INK} strokeWidth={78} fill="none" /><path d={`M${DRX} ${SURF + 10}V${SURF + 130}Q${DRX} ${SURF + 170} ${DRX + 40} ${SURF + 170}H2500`} stroke="#aeb9d6" strokeWidth={62} fill="none" />
        {st > 0 && <path d={`M${DRX} ${SURF - 10}V${SURF + 130}Q${DRX} ${SURF + 170} ${DRX + 40} ${SURF + 170}H2500`} stroke="#43aeea" strokeWidth={40} fill="none" opacity={st} />}{st > 0 && <path d={`M${DRX} ${SURF - 10}V${SURF + 130}Q${DRX} ${SURF + 170} ${DRX + 40} ${SURF + 170}H2500`} stroke="#d9f5ff" strokeWidth={8} fill="none" opacity={st} strokeDasharray="50 60" strokeDashoffset={-t * 500} />}
        <rect x={DRX - 46} y={SURF - 16} width={92} height={18} fill="#5b6788" stroke={INK} strokeWidth={5} />{[-24, 0, 24].map((q) => <path key={q} d={`M${DRX + q} ${SURF - 14}v14`} stroke="#d5dcef" strokeWidth={6} />)}
        <clipPath id="round"><path d={`M-600 -900H${WX - 130}V900H-600ZM${WX + 130} -900H2600V900H${WX + 130}Z`} /></clipPath>
        {st > 0 && <g clipPath="url(#round)"><path d={`M-400 ${SURF - 14}V${SURF - 14 - 20 * st}${[...Array(60)].map((_, i) => `L${-400 + i * 36} ${SURF - 14 - 20 * st + Math.sin(i * 0.9 - t * 9) * 4}`).join('')}L${DRX} ${SURF - 14}Z`} fill="#43aeea" stroke="#1c7fc6" strokeWidth={4} opacity={0.92} /><path d={`M-400 ${SURF - 24}H${DRX - 40}`} stroke="#eafaff" strokeWidth={5} strokeDasharray="60 50" strokeDashoffset={-t * 520} strokeLinecap="round" /></g>}
        <Fall t={t} n={110} splash />
        {/* five drops try to get in: they bounce, they knock, they give up and skate away */}
        <g clipPath="url(#round)">{hops.map((x, i) => { const a = lands + i * 0.12, k = t - a; if (k < -0.3) return null; const y0 = SURF - 38, y = k < 0 ? mix(-60, y0, 1 + k / 0.3) : y0 - Math.abs(Math.sin(cl(k * 2.4, 0, 3.14 * 3) )) * 90 * Math.exp(-k * 1.5), slide = Math.max(0, t - run - i * 0.06), X = Math.min(DRX + 10, x + 520 * slide + 260 * slide * slide), fallen = X >= DRX ? 1 : 0; return fallen ? null : <Drop key={i} t={t} x={X} y={y} s={0.62} ly={t > can && t < run ? 1 : 0} look={t > run ? 1 : 0} mood={t > run ? 'smile' : t > can ? 'sad' : 'o'} a={t > run ? 16 : t > can ? Math.sin(t * 22 + i) * 7 : 0} seed={i} />; })}</g>
        {t > so - 0.2 && <Sofa t={t} x={sx} y={SURF - 18 + sn(t, 0.9) * 4} s={0.7} a={sn(t, 1.3) * 3} trip />}
      </Cut>
    </g>
  );
};

/* 12  "My beautiful tiles," says Mrs Rao, very quietly. Crack! Up they come. In go grass, and trees, and a pit full of stones, where rain can soak in. The fountain takes a holiday. */
const Mud: React.FC<{k: number; at?: P}> = ({k, at: q = [168, 188]}) => k <= 0 ? null : <g transform={`translate(${q[0]} ${q[1]}) scale(${k})`}><path d="M-13 1Q-15 -11 -2 -11Q12 -14 14 -1Q15 11 2 11Q-11 13 -13 1Z" fill="#7a4a28" stroke={INK} strokeWidth={3} /><ellipse cx={-3} cy={-4} rx={4} ry={2} fill="#c79468" /></g>;
/** close up: a small hammer, one shiny tile, and what is under it */
const Smash: React.FC<T & {a: number}> = ({t, a}) => {
  const d = t - a, hit = d >= 0, k = hit ? Math.exp(-d * 9) * 30 : 0, rot = hit ? 7 * Math.exp(-d * 14) : mix(20, 0, pr(t, a - 0.12, a, hard)) + 5 * pr(t, a - 0.3, a - 0.12) * (1 - pr(t, a - 0.12, a));
  const X = (u: number, j: number) => 960 + u * (330 + j * 130), Y = (j: number) => 250 + j * 150 + j * j * 26;
  return (
    <g transform={`translate(${Math.sin(t * 90) * k} ${Math.cos(t * 77) * k}) translate(960 640) scale(${1 + 0.06 * cl(d * 4 + 1)}) translate(-960 -640)`} strokeLinejoin="round" strokeLinecap="round">
      <rect x={-100} y={-100} width={2120} height={1300} fill="#f3ead2" />
      {[-2, -1, 0, 1, 2, 3].map((j) => [-4, -3, -2, -1, 0, 1, 2, 3].map((u) => <path key={j + ':' + u} d={`M${X(u - 0.5, j)} ${Y(j)}H${X(u + 0.5, j)}L${X(u + 0.5, j + 1)} ${Y(j + 1)}H${X(u - 0.5, j + 1)}Z`} fill={(j + u + 20) % 2 ? '#fff6e3' : '#86d3cd'} stroke={INK} strokeWidth={6} />))}
      {[-2, -1, 0, 1, 2].map((u) => <path key={u} d={`M${X(u - 0.36, 1.2)} ${Y(1.16)}H${X(u, 1.2)}`} stroke="#fff" strokeWidth={13} opacity={0.85} />)}
      {hit && <g><path d="M960 640L820 600L690 632L540 590M960 640L870 730L700 760L610 850M960 640L1070 560L1200 580L1330 520M960 640L1090 720L1240 712L1380 800M960 640L930 520L980 420M960 640L985 790L930 930" fill="none" stroke={INK} strokeWidth={20} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - pr(t, a, a + 0.09)} /><path d="M900 634Q880 590 940 592Q990 566 1020 610Q1060 640 1010 672Q960 706 920 676Z" fill="#7a4a28" stroke={INK} strokeWidth={8} /></g>}
      {hit && [...Array(16)].map((_, i) => { const g = -Math.PI * (0.06 + 0.88 * rnd(i * 5)), v = 900 + 900 * rnd(i), m = i % 3 === 0; return <path key={i} d={m ? 'M-20 0Q-16 -20 4 -18Q24 -12 18 8Q0 24 -20 0Z' : 'M-34 -24L32 -18L10 30Z'} fill={m ? '#7a4a28' : i % 2 ? '#86d3cd' : '#fff6e3'} stroke={INK} strokeWidth={7} transform={`translate(${960 + Math.cos(g) * v * d} ${620 + Math.sin(g) * v * d + 1200 * d * d}) rotate(${d * 900 * (rnd(i) - 0.5)})`} />; })}
      {/* the hammer turns about a hand that is out of the picture */}
      <g transform={`rotate(${rot} 1900 330)`}>
        <path d="M1010 470L2100 250" stroke={INK} strokeWidth={76} /><path d="M1010 470L2100 250" stroke="#c98a4b" strokeWidth={56} /><path d="M1040 452L2100 238" stroke="#eebf83" strokeWidth={12} />
        <path d="M880 392L1000 366L1050 570L1056 626L916 640L904 586Z" fill="url(#steel)" stroke={INK} strokeWidth={11} /><path d="M880 392Q900 250 1040 236Q980 300 1000 366Z" fill="url(#steel)" stroke={INK} strokeWidth={11} /><path d="M912 410L938 560" stroke="#fff" strokeWidth={14} opacity={0.8} />
      </g>
    </g>
  );
};
const Banner: React.FC<T & {a: number}> = ({t, a}) => {
  const k = popIn(t, a, 0.4), z = fit('CLOSED FOR A HOLIDAY', 56, 590), w = sn(t, 2.4) * 5;
  return k <= 0 ? null : (
    <g transform={`scale(1 ${k})`} strokeLinejoin="round"><path d={`M-330 -58Q-160 ${-32 + w} 0 -50T330 -58L324 54Q160 ${80 - w} 0 62T-324 54Z`} fill="#2b1a10" opacity={0.2} transform="translate(6 12)" /><path d={`M-330 -58Q-160 ${-32 + w} 0 -50T330 -58L324 54Q160 ${80 - w} 0 62T-324 54Z`} fill="#fffaf0" stroke={INK} strokeWidth={6} /><path d={`M-314 -41Q-160 ${-15 + w} 0 -33T314 -41M-308 37Q-160 ${63 - w} 0 45T308 37`} fill="none" stroke="#35bfb4" strokeWidth={6} />
      <Txt x={0} y={22} s={z} c="#d8442f">CLOSED FOR A HOLIDAY</Txt>{[-1, 1].map((d) => <circle key={d} cx={d * 320} cy={-48} r={8} fill="#ffd977" stroke={INK} strokeWidth={4} />)}</g>
  );
};
const S12: React.FC<T> = ({t}) => {
  const crack = wd(12, 'Crack'), back1 = crack + 0.3, up = wd(12, 'Up') - 0.1, grass = wd(12, 'grass') - 0.25, tree = wd(12, 'trees') - 0.3, pit = wd(12, 'pit') - 0.45, soak = wd(12, 'rain') - 0.2, ho = wd(12, 'The') - 0.35;
  const MX = 1120, v = knock(fly(t, [[L(12) - 0.4, 1120, 640, 1.4], [wd(12, 'Rao'), 1090, 610, 2.1], [wd(12, 'quietly') + 0.3, 1085, 615, 2.15], [crack - 0.3, 1090, 640, 1.9], [back1 - 0.01, 1090, 640, 1.9], [back1, 1090, 615, 2.1], [up + 1.2, 1090, 620, 2.2], [grass + 0.75, 960, 580, 1.06], [tree, 960, 570, 1.05], [pit, 960, 580, 1.08]], 0.4), t, crack, 18);
  const nose = crack + 0.42, sm = up + 1.05, r = pr(t, up, grass + 0.6, lin) * 2300, p = pr(t, pit, pit + 0.4, ei), q = pr(t, ho, ho + 0.4, ei);
  const [fx, fy] = spot(v, MX - 170, 985);
  const c = fly(t, [[pit, 1250, 480, 1.25], [soak, 1330, 520, 1.45], [ho + 0.4, 1330, 600, 1.4]], 0.6), w = fly(t, [[ho, 520, 590, 1.35], [LE(12) + 0.7, 490, 580, 1.45]], 0.7);
  const id = t > sm ? 'smiling' : 'hammer';
  const nosePt: P = id === 'smiling' ? [168, 188] : [232, 198];
  return (
    <g><Paint />
      {p < 1 && <g>
        <Set id="tiles" v={v} />
        {r > 0 && <g><clipPath id="gr"><circle cx={fx} cy={fy} r={r} /></clipPath><g clipPath="url(#gr)"><Set id="lawn" v={v} /></g></g>}
        <Set2 v={v}>
          {/* tiles jump out of the ground in a wave */}
          {[...Array(46)].map((_, i) => { const x = rnd(i * 3) * 1900, y = 880 + rnd(i * 7) * 180, dist = Math.hypot(x - 950, (y - 985) * 2), a = up + (dist * 1.9) / 2300 * (grass + 0.6 - up), d = t - a; if (d < 0 || d > 1.1) return null; return <g key={i} transform={`translate(${x} ${y - 900 * d + 850 * d * d}) rotate(${d * 420 * (rnd(i) - 0.5) * 2}) scale(${0.6 + (y - 880) / 300})`}><rect x={-52} y={-30} width={104} height={60} fill={i % 2 ? '#7fcfcb' : '#fff6e3'} stroke={INK} strokeWidth={6} /></g>; })}
          <Well t={t} x={300} y={960} s={1.1} />
          <Tree t={t} x={640} y={925} s={0.85} grow={popIn(t, tree, 0.5)} seed={0.1} /><Tree t={t} x={850} y={900} s={0.6} grow={popIn(t, tree + 0.15, 0.5)} seed={0.5} /><Tree t={t} x={1560} y={940} s={0.95} grow={popIn(t, tree + 0.28, 0.5)} seed={0.8} />
          <Kid t={t} id={id} x={MX} y={1000} gh={GH} mood={t > sm ? 'happy2' : t > nose ? 'shock' : 'worry'} was={t > sm ? 'calm' : 'worry'} since={t > sm ? sm + 0.15 : nose} lx={-0.6} ly={t > nose && t < sm ? 0.9 : 0.4} lean={kf(t, [[crack - 0.75, 0], [crack - 0.32, 7], [back1 - 0.01, 7], [back1, 0], [nose, 0], [nose + 0.07, 6], [nose + 0.45, 0]])} slow={t > sm ? 0.8 : 0.22}>
            <Mud k={popIn(t, nose, 0.18)} at={nosePt} />
          </Kid>
          {/* one tile has a passenger */}
          {(() => { const d = t - up - 0.3; return d > 0 && d < 1.15 ? <g transform={`translate(${760 + 40 * d} ${930 - 1330 * d + 1200 * d * d}) rotate(${-8 + d * 14})`}><rect x={-62} y={-20} width={124} height={40} fill="#7fcfcb" stroke={INK} strokeWidth={6} /><path d="M-46 -8H10" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.8} /><Duck t={t} x={0} y={-18} s={0.95} look={1} quack={1} sq={-0.12 * cl(1 - d * 1.6)} hat /></g> : null; })()}
          {t > back1 && t < nose && (() => { const f = (t - back1) / (nose - back1), [nx, ny] = at('hammer', MX, 1000, GH, [232, 198]); return <ellipse cx={mix(930, nx, f)} cy={mix(900, ny, f) - Math.sin(f * 3.14) * 60} rx={11} ry={11} fill="#7a4a28" stroke={INK} strokeWidth={3} />; })()}
        </Set2>
        {t > crack - 0.3 && t < back1 && <Smash t={t} a={crack} />}
      </g>}
      <Iris id="i12" x={1200} y={760} p={p} c="#a6dd58">
        {q < 1 && <Cut v={c}><Above /><Cloud x={1150} y={90} s={1.1} c="#e4ecf8" /><Cloud x={1560} y={60} s={1.3} c="#d3dff2" /><Ground t={t} lev={DRY} cover="grass" pit={pr(t, pit + 0.1, soak - 0.1, lin)} /><Tree t={t} x={1700} y={SURF - 10} s={0.62} seed={0.3} />
          <Fall t={t} n={100} o={cl((t - soak + 0.2) * 4)} /><Sinking t={t} lev={DRY} n={60} x0={1080} x1={1880} speed={0.45} o={cl((t - soak) * 2)} />
          {[...Array(12)].map((_, i) => { const u = (t * 0.55 + rnd(i)) % 1; return <path key={i} d={`M${PITX - 70 + rnd(i * 5) * 140} ${SURF + 10 + u * 420}q6 10 0 14q-6 -4 0 -14Z`} fill="#5cc4fb" stroke="#12598f" strokeWidth={3} opacity={cl((t - soak) * 2)} />; })}
        </Cut>}
        <Iris id="i12b" x={960} y={560} p={q} c="#ffd98a">
          <Set id="pool" v={w} blur={0}><Glow x={1500} y={60} r={300} c="#fff3b0" />
            {/* the fountain on holiday: hat, dark glasses, and a banner */}
            <g transform={`translate(${FX - 2} 330) rotate(${-8 + sn(t, 2.6) * 2})`} strokeLinejoin="round"><path d="M-104 6Q0 40 104 6Q70 -14 48 -16Q46 -74 0 -76Q-46 -74 -48 -16Q-70 -14 -104 6Z" fill="#ffd977" stroke={INK} strokeWidth={6} /><path d="M-49 -20Q0 0 49 -20L48 -36Q0 -18 -48 -36Z" fill="#e4583f" stroke={INK} strokeWidth={4} /></g>
            <g transform={`translate(${FX} 650) rotate(${sn(t, 2.6) * 2})`} strokeLinejoin="round"><path d="M-84 -16H84" stroke="#1c2440" strokeWidth={13} />{[-1, 1].map((d) => <g key={d}><path d={`M${d * 44 - 40} -20H${d * 44 + 40}Q${d * 44 + 38} 32 ${d * 44} 34Q${d * 44 - 38} 32 ${d * 44 - 40} -20Z`} fill="#27305c" stroke="#1c2440" strokeWidth={5} /><path d={`M${d * 44 - 20} 8L${d * 44 + 6} -14`} stroke="#9fd4ff" strokeWidth={9} strokeLinecap="round" /></g>)}</g>
            <g transform="translate(722 790)">{([[-338, 176], [338, 96]] as P[]).map(([a, b]) => <g key={a} strokeLinecap="round"><ellipse cx={a} cy={b + 2} rx={34} ry={9} fill="#28406a" opacity={0.28} /><path d={`M${a} ${b}V-96`} stroke={INK} strokeWidth={20} /><path d={`M${a} ${b}V-96`} stroke="#d9a566" strokeWidth={11} /><circle cx={a} cy={-100} r={13} fill="#ffd977" stroke={INK} strokeWidth={5} /></g>)}<Banner t={t} a={ho + 0.15} /></g>
          </Set>
        </Iris>
      </Iris>
    </g>
  );
};

/* 13  Your turn. Rain falls on a concrete car park, and on a field of grass. Which one helps the well?   14  The grass! There, the rain can soak in. */
const Car: React.FC<{x: number; y: number; s?: number; c: string; flip?: boolean; duck?: any}> = ({x, y, s = 1, c, flip, duck}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round"><path d="M-130 -24V-62Q-128 -84 -92 -88L-58 -128Q-50 -138 -34 -138H44Q58 -138 68 -126L98 -88Q132 -82 134 -56V-24Z" fill={c} /><path d="M-72 -88L-42 -122H2V-88ZM16 -122H44L72 -88H16Z" fill="#d6f1ff" />{duck}<path d="M-116 -66H-60" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.7} />{[-78, 80].map((q) => <g key={q}><circle cx={q} cy={-22} r={26} fill="#2f3656" /><circle cx={q} cy={-22} r={11} fill="#dfe6f2" /></g>)}</g>
);
const Split: React.FC<T & {shown: number}> = ({t, shown}) => {
  const rain = wd(13, 'Rain') - 0.1, con = wd(13, 'concrete') - 0.35, fie = wd(13, 'on', 2) - 0.1, lev = mix(DRY, 690, pr(t, L(14) + 0.2, LE(14) + 0.5, eio));
  const open = (k: number) => pr(t, k, k + 0.5, back), a = open(L(13) - 0.05), z = 0.98 + 0.05 * pr(t, con, LE(13) + 2, eio) , soak = wd(14, 'There') - 0.1, gz = pr(t, soak, soak + 0.8);
  const cloth = (id: string) => { const y0 = SURF + 26, d = shown * 1000; return <g transform={`translate(0 ${d})`}><path d={`M300 ${y0}H1620V1400H300Z`} fill={id === 'c' ? '#ff9d86' : '#ffd05e'} stroke={INK} strokeWidth={6} />{[...Array(12)].map((_, i) => <path key={i} d={`M${340 + i * 112} ${y0 + 4}q${10 + sn(t, 3, i * 0.2) * 7} 400 0 1000`} stroke="#8a3a2a" strokeWidth={12} opacity={0.14} fill="none" />)}<path d={`M300 ${y0}H1620`} stroke="#8d5729" strokeWidth={22} /><path d={`M300 ${y0 - 4}H1620`} stroke="#dba869" strokeWidth={8} /><g transform={`translate(960 ${y0 + 262}) scale(${1 + 0.06 * Math.sin(t * 6)}) rotate(${sn(t, 1.6) * 5})`}><circle r={104} fill="#fffaf0" stroke={INK} strokeWidth={8} /><Txt x={0} y={56} s={156} c="#1769b8">?</Txt></g></g>; };
  const side = (id: 'c' | 'g') => {
    const X = id === 'c' ? 0 : 960, lit = id === 'g' ? gz : 0;
    return (
      <g transform={`translate(${(id === 'c' ? -1 : 1) * (1 - a) * 1000} 0)`}><clipPath id={'sp' + id}><rect x={X} y={0} width={960} height={1080} /></clipPath>
        <g clipPath={`url(#sp${id})`}><g transform={`translate(${X + 480} 540) scale(${z * (1 + 0.05 * lit)}) translate(-960 -490)`}>
          <Above /><Cloud x={760} y={150} s={0.95} c="#dbe4f5" /><Cloud x={1160} y={130} s={1.05} c="#c5d2ea" />
          <Ground t={t} lev={id === 'c' ? DRY : lev} cover={id === 'c' ? 'concrete' : 'grass'} />
          {id === 'c' ? <g><Car x={660} y={SURF - 14 - 26 * Math.abs(Math.sin((t - con) * 9)) * cl((con + 0.9 - t) * 3) * (t > con ? 1 : 0)} s={0.92} c="#ff7b6b" duck={<Duck t={t} x={22} y={-86} s={0.42} shades look={1} />} /><Car x={1290} y={SURF - 14} s={0.92} c="#4fb8e8" flip /></g> : <g><Tree t={t} x={640} y={SURF - 10} s={0.62} seed={0.2} /><Tree t={t} x={1310} y={SURF - 10} s={0.55} seed={0.6} />
            {t > fie && (() => { const k = popIn(t, fie, 0.35), j = shown > 0 ? Math.abs(Math.sin((t - L(14)) * 6)) * 40 : 0; return <g transform={`translate(1180 ${SURF - 16 - j}) scale(${k})`}><path d="M-34 -50V-150" stroke={INK} strokeWidth={8} /><path d="M-112 -138Q-34 -236 44 -138Q18 -150 -8 -138Q-34 -150 -60 -138Q-86 -150 -112 -138Z" fill="#ff8f7d" stroke={INK} strokeWidth={5} /><Duck t={t} x={0} y={0} s={0.7} flip seed={0.3} look={1} quack={j > 20 ? 1 : 0} /></g>; })()}</g>}
          {shown > 0 && id === 'g' && <Sinking t={t} lev={lev} n={70} x0={480} x1={1440} speed={0.5} r={7} />}
          {shown > 0 && id === 'c' && <path d={`M440 ${SURF - 22}H${WX - 134}M${WX + 134} ${SURF - 22}H1500`} stroke="#43aeea" strokeWidth={14} strokeDasharray="90 30" strokeDashoffset={t * 420} strokeLinecap="round" />}
          <Fall t={t} n={80} x0={440} x1={1480} splash={id === 'c'} o={cl((t - rain) * 3)} />
          {shown < 1 && cloth(id)}
        </g></g>
        <rect x={X + 6} y={6} width={948} height={1068} rx={10} fill="none" stroke="#fffaf0" strokeWidth={14} /></g>
    );
  };
  const which = wd(13, 'Which') - 0.2, look = shown > 0 ? 1 : t < con ? 0 : t < fie ? -1 : t < which ? 1 : Math.sin((t - which) * 2.6) > 0 ? -1 : 1, by = mix(1300, 930, popIn(t, L(13) + 0.35, 0.45));
  return (
    <g><Paint /><rect width={1920} height={1080} fill="#bfeaff" />{side('c')}{side('g')}
      {/* Balti looks from one to the other, like the viewer */}
      <Balti t={t} x={960} y={by - (shown > 0 ? Math.abs(Math.sin((t - L(14)) * 7)) * 46 * cl((LE(14) - t) * 1.2) : 0)} s={1.2} dents={3} lx={look} ly={shown > 0 ? -0.3 : -0.5} mood={shown > 0 ? 'grin' : t > which ? 'o' : 'smile'} big={t > which && !shown ? 1.15 : 1} a={look * 7} />
    </g>
  );
};
const S13: React.FC<T> = ({t}) => <Split t={t} shown={0} />;
const S14: React.FC<T> = ({t}) => <Split t={t} shown={pr(t, L(14) - 0.15, L(14) + 0.4, ei) + 0.0001} />;

/* 15  That night, it rains again. The sofa stays at home. Down goes Balti. "I can't look!" Clonk. Sorry, Balti. Water sinks through the ground slowly. */
const S15: React.FC<T> = ({t}) => {
  const sofa = wd(15, 'sofa') - 0.35, cut = wd(15, 'Down') - 0.25, cant = wd(15, 'can\'t') - 0.1, fall = wd(15, 'look') + 0.15, hit = wd(15, 'Clonk'), sorry = wd(15, 'Sorry') - 0.1, wat = wd(15, 'Water') - 0.15;
  const v = fly(t, [[L(15) - 0.4, 960, 540, 1.04], [sofa - 0.01, 980, 575, 1.12], [sofa, 1290, 760, 1.62], [cut, 1300, 760, 1.8]], 0.6), p = pr(t, cut, cut + 0.4, ei), d = t - hit;
  const y = kf(t, [[cut + 0.2, SURF - 150], [fall, SURF + 40]], eio) + (t > fall ? (BOT - 80 - (SURF + 40)) * pr(t, fall, hit, hard) : 0), lev = kf(t, [[cut, 925], [LE(15) + 0.6, 890]], lin);
  const c = knock(fly(t, [[cut, 960, 420, 1.35], [fall, 960, 470, 1.7], [hit, 960, 720, 1.75], [sorry, 960, 720, 2.3], [wat, 960, 725, 2.4], [wat + 0.8, 1010, 700, 1.25], [LE(15) + 0.6, 1010, 700, 1.3]], 0.6), t, hit, 14);
  return (
    <g><Paint />
      {p < 1 && <Set id="lawn" v={v} blur={0}>
        <rect x={-100} y={-60} width={2120} height={1200} fill="#1f2a6b" opacity={0.62} />
        {/* night: a crescent moon and a few stars */}
        {[[120, 60, 7], [560, 95, 6], [840, 60, 8], [1330, 50, 7], [1740, 80, 8], [1840, 190, 6]].map(([x, y0, r], i) => <circle key={i} cx={x} cy={y0} r={r * 1.3 * (1 + 0.2 * sn(t, 2 + i * 0.3))} fill="#fff6c9" />)}
        <g transform="translate(690 128) rotate(-22)"><Glow x={0} y={0} r={170} c="#fffbe0" o={0.5} /><path d="M20 -58A62 62 0 1 0 20 58A66 66 0 0 1 20 -58Z" fill="#fff3b8" stroke="#e9cf7c" strokeWidth={6} strokeLinejoin="round" /></g>
        {[[400, 145, 0.85], [1180, 105, 0.95], [1520, 140, 0.85]].map(([x, y0, s], i) => <Cloud key={i} x={x} y={y0} s={s} c={i % 2 ? '#7f8fcb' : '#93a3da'} />)}
        <Fall t={t} n={100} y0={-60} y1={1070} w={5} /><Well t={t} x={480} y={960} s={1.1} />
        <Tree t={t} x={1660} y={960} s={1.15} seed={0.4} />
        <Sofa t={t} x={1290} y={1000} s={0.9} captain />
        {/* tied to the tree with a ribbon */}
        <path d={`M1480 900Q1570 ${948 + sn(t, 1.8) * 5} 1652 880`} stroke={INK} strokeWidth={17} fill="none" /><path d={`M1480 900Q1570 ${948 + sn(t, 1.8) * 5} 1652 880`} stroke="#e4583f" strokeWidth={10} fill="none" />
        <g transform="translate(1656 878)" stroke={INK} strokeWidth={5} fill="#e4583f" strokeLinejoin="round"><path d="M0 0Q-46 -40 -52 -4Q-44 26 0 0ZM0 0Q46 -40 52 -4Q44 26 0 0Z" /><path d="M-4 6L-24 52L-6 44L4 10L24 54L10 2Z" /><circle r={11} /></g>
        <rect x={-100} y={-60} width={2120} height={1200} fill="#1f2a6b" opacity={0.16} />
      </Set>}
      <Iris id="i15" x={600} y={640} p={p} c="#fff6e2">
        <Cut v={c}><Above /><rect x={-600} y={-1200} width={3200} height={1560} fill="#1f2a6b" opacity={0.6} /><Cloud x={640} y={60} s={1.2} c="#93a3da" /><Cloud x={1330} y={40} s={1.4} c="#7f8fcb" />
          <Ground t={t} lev={lev} cover="grass" pit={1} ropeTo={y - 100} turn={-y * 2}>
            <Balti t={t} x={WX} y={y} s={0.8} dents={d >= 0 ? 4 : 3} rope={90} cover={d < 0 ? pr(t, cant, cant + 0.2, back) : 1 - pr(t, hit + 0.15, hit + 0.35, back)} mood={d >= 0 ? (d < 0.5 ? 'dizzy' : 'flat') : 'worry'} ly={t > wat ? 1 : 0} shake={t > cut + 0.4 && d < 0 ? 0.7 : 0} sq={d > 0 ? 0.32 * Math.exp(-d * 9) * Math.cos(d * 26) : 0} a={d > 0 ? -5 : sn(t, 1) * 3} />
            <Hit t={t} a={hit} x={WX} y={BOT - 10} s={0.62} />
          </Ground>
          <Fall t={t} n={90} /><Sinking t={t} lev={lev} n={80} speed={0.09} r={7} />
        </Cut>
      </Iris>
    </g>
  );
};

/* 16  So they wait. All through the rainy season, the ground drinks. And one quiet morning, down she goes. "I can't look! I can't look!" */
const levAt16 = (t: number) => kf(t, [[L(16) - 0.3, 890], [wd(16, 'All'), 870], [wd(16, 'And') + 0.1, 600]], eio);
const S16: React.FC<T> = ({t}) => {
  const all = wd(16, 'All') - 0.2, one = wd(16, 'one') - 0.35, down = wd(16, 'down') - 0.1, dark = down + 0.55, lev = levAt16(t), day = pr(t, all, one, lin) * 3, rainy = (day % 1) < 0.6 ? Math.sin(cl((day % 1) / 0.6) * Math.PI) : 0;
  const v = fly(t, [[L(16) - 0.4, 1000, 575, 1.03], [one, 980, 575, 1.06]], 0.5), p = pr(t, one, one + 0.45, ei), w = fly(t, [[one, 960, 560, 1.05], [down - 0.1, 930, 580, 1.35], [dark + 0.35, 920, 720, 3.4]], 0.6), q = pr(t, dark, dark + 0.4, ei);
  const c1 = wd(16, 'can\'t') - 0.1, c2 = wd(16, 'can\'t', 2) - 0.05;
  return (
    <g><Paint />
      {p < 1 && <Cut v={v}><Above />
        <g transform={`rotate(${-70 + ((day * 1.0) % 1) * 140} 960 1100)`}><Glow x={960} y={40} r={420} c="#fff3b0" o={0.95 * (1 - rainy)} /></g>
        <rect x={-600} y={-1200} width={3200} height={1560} fill="#8ea9e0" opacity={0.3 * rainy} />
        <g opacity={0.25 + 0.75 * rainy}>{[[360, 60, 1.3], [900, 20, 1.5], [1500, 60, 1.4]].map(([x, y, s], i) => <Cloud key={i} x={x + (1 - rainy) * (i < 1 ? -420 : 420)} y={y} s={s} c={i % 2 ? '#c5d2ea' : '#dbe4f5'} />)}</g>
        <Ground t={t} lev={lev} cover="grass" pit={1} /><Tree t={t} x={420} y={SURF - 10} s={0.5 + 0.12 * day} seed={0.2} /><Tree t={t} x={1720} y={SURF - 10} s={0.46 + 0.12 * day} seed={0.6} />
        {/* Balti waits on the grass with a duck; an umbrella for the rain */}
        <Balti t={t} x={636} y={SURF - 68} s={0.72} dents={4} mood={rainy > 0.3 ? 'flat' : 'calm'} ly={-0.6} seed={0.3} /><Duck t={t} x={752} y={SURF - 14} s={0.62} flip look={1} />
        <g transform={`translate(636 ${SURF - 120}) scale(${popIn(rainy, 0.1, 0.3)})`}><path d="M0 -24V-110" stroke={INK} strokeWidth={8} /><path d="M-110 -90Q0 -210 110 -90Q82 -106 55 -90Q28 -106 0 -90Q-28 -106 -55 -90Q-82 -106 -110 -90Z" fill="#ff8f7d" stroke={INK} strokeWidth={6} /></g>
        <Fall t={t} n={100} o={rainy} /><Sinking t={t} lev={lev} n={90} speed={0.35} r={7} />
      </Cut>}
      <Iris id="i16" x={960} y={400} p={p} c="#fff3b0">
        {q < 1 && <Set id="lawn" v={w} blur={0}><Glow x={1560} y={150} r={330} c="#fff3b0" /><Motes t={t} n={24} c="#fff3bf" o={0.7} />
          <Hang t={t} x={920} y={980} s={1.12} by={-330 + 200 * pr(t, down, dark + 0.3, ei)} turn={t > down ? (t - down) * 260 : 0} b={{dents: 4, mood: 'worry', ly: t > down - 0.6 ? 1 : 0, shake: 0.5}} />
          <Kid t={t} id="lean" x={600} y={995} gh={GH} mood="calm" lx={0.8} ly={0.4} /><Kid t={t} id="smiling" x={1300} y={990} gh={GH} mood="calm" lx={-0.8} ly={0.3} seed={0.2}><Mud k={1} /></Kid>
        </Set>}
        <Iris id="i16b" x={960} y={540} p={q} c="#8f97cf">
          {/* dark and still: we listen */}
          <Inside t={t} scroll={(t - dark) * 330} sky={mix(0.75, 0.24, pr(t, dark, LE(16) + 1.2, lin))} dim={0.42 * pr(t, dark + 0.2, LE(16) + 0.4)}>
            <Balti t={t} x={960} y={540 + sn(t, 1.4) * 8} s={1.5} rope={700} dents={4} cover={pr(t, c1, c1 + 0.2, back) - 0.9 * bump(t, c1 + 0.75, c2 + 0.12)} mood="worry" ly={1} shake={t > LE(16) + 0.15 ? 0.15 : 0.9} a={sn(t, 1.9) * 4} sq={-0.05 * bump(t, c2, c2 + 0.4)} />
          </Inside>
        </Iris>
      </Iris>
    </g>
  );
};

/* 17  Splash. The well has water again. And Balti? She has opened one eye. She has met the rubber ducks. Now she won't come out. */
const S17: React.FC<T> = ({t}) => {
  const sp = wd(17, 'Splash') - 0.05, has = wd(17, 'well') - 0.2, and = wd(17, 'And') - 0.1, eye = wd(17, 'opened') - 0.05, met = wd(17, 'met') - 0.35, now = wd(17, 'Now') - 0.15, wont = wd(17, 'won\'t'), end = LE(17) + 0.35;
  const W = 660, k = t < sp ? 0 : Math.exp(-(t - sp) * 5) * 24, float = t > now + 0.1, tug = bump(t, wont - 0.1, wont + 0.35) + bump(t, wont + 0.4, wont + 0.85);
  const by = kf(t, [[L(17) - 0.4, 250], [sp, W], [sp + 0.35, W + 330], [has, W - 90], [has + 0.35, W - 22]]) + (t > has ? sn(t, 1.9) * 9 : 0), z = kf(t, [[sp, 1], [and - 0.2, 1.05], [and + 0.4, 1.5], [met, 1.5], [met + 0.5, 1.02], [now, 1.02], [end, 1.1]]);
  const BA = mix(sn(t, 2.1) * 5, -56 + sn(t, 2.4) * 5 + Math.sin(t * 24) * 7 * tug, pr(t, now + 0.05, now + 0.5, back)), BX = 960 + (float ? sn(t, 4) * 40 : 0), BY = by - tug * 42 + (float ? 8 : 0);
  const p = pr(t, end, end + 0.5, ei), v = fly(t, [[end, 960, 560, 1.1], [end + 3, 960, 540, 1.03]], 0.6);
  const ducks: [number, number, number, number][] = [[300, 706, 1.7, 0], [585, 690, 1.25, 0], [1400, 692, 1.3, 1], [1640, 706, 1.75, 1], [1216, 668, 0.95, 1]];
  return (
    <g><Paint />
      {p < 1 && <g transform={`translate(${960 + Math.sin(t * 91) * k} ${620 + Math.cos(t * 77) * k}) scale(${z}) translate(-960 -620)`}>
        <Inside t={t} scroll={400} sky={0.62} dim={0.3 * (1 - pr(t, sp, sp + 0.3))}>
          {t > has && <Sparks t={t} n={10} x={300} y={300} w={1320} h={300} c="#ffffff" r={20} />}
          {ducks.map(([x, y, s, f], i) => { const a = met + i * 0.1, q = pr(t, a, a + 0.42, back); return t > a ? <Duck key={i} t={t} x={x} y={mix(1250, y + 60, q) + sn(t, 1.8, i * 0.23) * 10} s={s} flip={!!f} a={sn(t, 2.2, i * 0.3) * 6} shades={t > now && i % 2 === 0} quack={bump((t * 1.4 + i * 0.3) % 1, 0, 0.3)} seed={i} look={1} /> : null; })}
          {/* somebody up there pulls the rope: she will not come */}
          {t > now - 0.1 && (() => { const g = (BA * Math.PI) / 180, ax = BX + 225 * Math.sin(g), ay = BY - 225 * Math.cos(g), D = `M${ax} ${ay}Q${ax - 60 * (1 - tug)} ${ay - 200} 960 -40`; return <g fill="none"><path d={D} stroke={INK} strokeWidth={19} /><path d={D} stroke="#e6c48d" strokeWidth={10} strokeDasharray="18 6" /></g>; })()}
          <Balti t={t} x={BX} y={BY} s={1.5} dents={4} a={BA} rope={t < sp + 0.2 ? 900 : t > now - 0.1 ? 1 : undefined}
            cover={t < and ? 1 : 1 - pr(t, eye - 0.35, eye - 0.05, back)} shut={t < eye ? [1, 1] : t < met + 0.45 ? [0, 1] : [0, 0]} big={t > eye ? 1.12 : 1} lx={t > met + 0.1 && t < now ? sn(t, 1.3) : 0} mood={t < and ? 'worry' : t < eye ? 'flat' : t < met + 0.45 ? 'o' : 'grin'} shades={float} sq={0.06 * tug} />
        </Inside>
        {t > sp - 0.1 && <Pool t={t} y={W + 60 * pr(t, sp + 0.1, sp + 0.7)} />}
        <Splash t={t} a={sp} x={960} y={W + 40} s={1.55} />
        {ducks.map(([x], i) => <Splash key={i} t={t} a={met + i * 0.1} x={x} y={W + 90} s={0.5} />)}
      </g>}
      <Iris id="i17" x={960} y={120} p={p} c="#bfeaff">
        <Set id="lawn" v={v} blur={0}>
          <Well t={t} x={960} y={985} s={1.1} face={1} look={bump(t, end + 0.5, end + 1.7) * 0.4} sq={0.05 * bump(t, end + 0.5, end + 0.75)}>
            {/* Balti peeps out, sees everybody waiting, and goes straight back in */}
            {(() => { const u = kf(t, [[end + 0.55, 0], [end + 0.8, 1], [end + 1.25, 1], [end + 1.45, 0]]), look = kf(t, [[end + 0.8, -1], [end + 1, -1], [end + 1.08, 1], [end + 1.25, 1]]); return u > 0 ? <g><Balti t={t} x={0} y={mix(20, -252, u)} s={0.84} dents={4} mood="grin" lx={look} big={1.15} a={look * 5} drip /><Duck t={t} x={-112} y={mix(60, -190, u)} s={0.6} shades look={1} /></g> : null; })()}
          </Well><Kid t={t} id="cheer" x={420} y={1010} gh={GH} mood="happy" /><Kid t={t} id="smiling" x={1500} y={1000} gh={GH} mood="happy2" lx={-0.5}><Mud k={1} /></Kid>
        </Set>
        <Recap t={t} a={end + 1.75} rows={[
          {q: 'Rain soaks into open ground', pic: <g transform="scale(.95)"><path d="M-54 6H54V50H-54Z" fill="#b87a48" stroke={INK} strokeWidth={5} /><path d="M-54 8L-44 -10L-34 6L-24 -12L-14 6L-2 -12L8 6L18 -12L30 6L40 -10L54 8V18H-54Z" fill="#7cc443" stroke="#3f7d2b" strokeWidth={4} /><Drop t={t} x={0} y={-36} s={0.5} /></g>},
          {q: 'It fills the gaps: groundwater', pic: <g><rect x={-54} y={-46} width={108} height={96} rx={12} fill="#2c9fe3" stroke={INK} strokeWidth={5} />{[[-28, -22], [4, -24], [34, -20], [-36, 6], [-10, 4], [20, 6], [-24, 32], [6, 32], [34, 32]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={13} ry={11} fill={i % 2 ? '#f0cf9a' : '#e2b679'} stroke="#7a4c2c" strokeWidth={2.5} />)}</g>},
          {q: 'A well reaches down into it', pic: <Balti t={t} x={0} y={8} s={0.6} dents={4} mood="grin" />},
        ]} />
      </Iris>
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0}, {C: S1, from: ['#fff6e2', 960, 470]}, {C: S2, k: 'cut'}, {C: S3, from: ['#7fcfcb', 960, 760]}, {C: S4, from: ['#ffd23a', 700, 400]}, {C: S5, from: ['#ffd23a', 960, 620]},
  {C: S6, from: ['#f3cf8c', 960, 540]}, {C: S7, from: ['#a6dd58', 960, 700]}, {C: S8, from: ['#1f7bcc', 960, 800]}, {C: S9, k: 'dis'}, {C: S10, from: ['#35bfb4', 300, 500]}, {C: S11, from: ['#c5d2ea', 960, 160]},
  {C: S12, from: ['#fff6e2', 960, 500]}, {C: S13, from: ['#ffd05e', 960, 540]}, {C: S14, k: 'cut'}, {C: S15, from: ['#6f86e0', 960, 300]}, {C: S16, k: 'dis'}, {C: S17, k: 'cut'},
];
