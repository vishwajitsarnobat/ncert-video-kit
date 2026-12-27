// "Who Took the Treehouse Roof?"  One scene per line of script.txt; every moment sits on a spoken word.
import React from 'react';
import {Confetti, Glow, L, LE, Pic, Rays, Sparks, back, cl, ei, eio, eo, kf, mix, pr, rnd, sn, wd, type P, type Scene} from '@kit';
import {Txt, INK} from './text';
import {Plate, Puff, Wet} from './wet';
import {
  Badge, Bang, Beam, Below, Box, Cake, Clock, CORAL, Cube, Cup, Drop, Duck, Face, FarRain, Feet, Glass, Hornbill, Hugged, Jar, Kettle, Kid, LINE, Lying, NAVY, Note, OutRoof, Paint, Paw, Puddle, Roof, ROOF_Y, RoomRain, Set,
  Sheet, Splash, Spoon, Stool, Table, Tinku, Tub, Twinkle, Up, Wanted, breathe, bump, popIn, ring, shake, type Mat, type V,
} from './cast';

type T = {t: number};
const WIDE: V = {cx: 960, cy: 540, z: 1.03};
/** a slow push: from view a to view b between two moments */
const push = (t: number, a: number, b: number, v: V, w: V, e = eio): V => { const p = e(cl((t - a) / (b - a))); return {cx: mix(v.cx, w.cx, p), cy: mix(v.cy, w.cy, p), z: mix(v.z, w.z, p)}; };
const FLOOR = 988;
/** the dotted ghost of a missing roof */
const Ghost: React.FC<{t: number; o?: number}> = ({t, o = 1}) => <path d="M128 236L236 84H1684L1792 236Z" fill="#fff" fillOpacity={0.16 * o} stroke="#fff" strokeWidth={9} strokeDasharray="34 24" strokeDashoffset={-t * 40} opacity={o} strokeLinejoin="round" />;
const OutGhost: React.FC<{t: number; o?: number}> = ({t, o = 1}) => <path d="M340 326Q960 246 1580 326L1470 150Q960 96 450 150Z" fill="#fff" fillOpacity={0.18 * o} stroke="#fff" strokeWidth={9} strokeDasharray="34 24" strokeDashoffset={-t * 40} opacity={o} strokeLinejoin="round" />;
const Leaf: React.FC<{x: number; y: number; a: number; s?: number}> = ({x, y, a, s = 1}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M-34 0Q0 -30 36 0Q0 26 -34 0Z" fill="#8fc653" stroke={LINE} strokeWidth={4} /><path d="M-30 0H30" stroke="#4f7f2c" strokeWidth={3} /></g>;

/* 0 ---- a puddle where a roof should be */
const S0: React.FC<T> = ({t}) => {
  const today = wd(0, 'Today') - 0.1, pud = wd(0, 'puddle'), lad = wd(0, 'ladder'), foot = wd(0, 'footprints'), mon = wd(0, 'Just') - 0.12, lick = wd(0, 'licking'), caught = wd(0, 'floor') + 0.35, who = wd(0, 'So') - 0.1;
  if (t >= who) {
    const p = cl((t - who) / 1.7);
    return <g><Paint /><Up t={t} v={push(t, who, who + 1.8, {cx: 960, cy: 620, z: 1.35}, {cx: 960, cy: 540, z: 1.03}, eo)} behind={<><Hornbill t={t} x={mix(420, 1010, eo(p))} y={430} s={1.25} fly={1} mood="shock" lx={0} ly={0.9} /><Leaf x={1290 + sn(t, 1.2) * 50} y={mix(120, 760, p)} a={sn(t, 1) * 50} s={1.4} /></>} /></g>;
  }
  if (t >= mon) {
    const lk = t > lick && t < caught, hide = pr(t, caught + 0.15, who - 0.12);
    return (
      <g><Paint /><Set id="room" blur={1} v={breathe(t, push(t, mon, who, {cx: 960, cy: 620, z: 1.25}, {cx: 960, cy: 640, z: 1.5}))}>
        <Table y={760} /><Puddle t={t} x={960} y={930} s={1.6} />
        <Tinku t={t} x={960} y={915} s={1.75} arms={lk ? 'back' : undefined} mood={t < lick ? 'joy' : t < caught ? 'bliss' : 'guilty'} head={lk ? [0, 54 + sn(t, 0.32) * 9] : [0, 0]} sy={lk ? 0.94 : 1} tongue={lk ? 0.75 + 0.25 * sn(t, 0.32, 0.25) : t >= caught ? 1 - hide : 0} l={lk ? [-74, 2] : t >= caught ? [mix(-74, -20, hide), mix(0, -112, hide)] : [-50, -34]} r={lk ? [74, 2] : t >= caught ? [mix(74, 20, hide), mix(0, -112, hide)] : [50, -34]} />
      </Set></g>
    );
  }
  const y0 = t < today, v = y0 ? push(t, 0, today, {cx: 960, cy: 300, z: 1.32}, {cx: 960, cy: 330, z: 1.2}) : push(t, today + 0.35, today + 1.15, {cx: 960, cy: 330, z: 1.2}, WIDE);
  // yesterday he sat on it; today there is nothing to sit on. He notices, looks at us, and only then falls
  const drop = today + 0.62, land = pud - 0.02, fallY = mix(ROOF_Y, 952, cl((t - drop) / (land - drop)) ** 2), birdX = 300 + t * 330;
  const tinku = y0 ? <Tinku t={t} x={1130} y={ROOF_Y} s={0.92} mood={t > today - 0.7 ? 'bliss' : 'calm'} lx={cl((birdX - 1130) / 300, -1, 1)} ly={0.2} tilt={cl((birdX - 1130) / 60, -9, 9)} />
    : t < drop ? <Tinku t={t} x={1130 + Math.sin(t * 60) * 2} y={ROOF_Y} s={0.92} mood={t < today + 0.3 ? 'calm' : 'shock'} ly={t < today + 0.3 ? 1 : 0} tail={0.9} />
    : t < land ? <Tinku t={t} x={1130} y={fallY} s={0.92} sy={1.2} mood="shock" legs="fly" l={[-84, -196]} r={[84, -196]} />
    : <Tinku t={t} x={1130} y={954} s={0.98} sy={1 - 0.36 * bump(t, land, land + 0.3)} mood={t < lad ? 'shock' : t < foot ? 'calm' : 'sly'} lx={t < foot ? -0.9 : 0} ly={t < foot ? -0.4 : 0.2} />;
  return (
    <g><Paint /><Set id="room" v={breathe(t, shake(shake(v, t, today, 16), t, land, 9))}>
      {y0 ? <Roof t={t} kind="sugar" behind={<Hornbill t={t} x={birdX} y={150} s={0.5} />} /> : <Ghost t={t} o={pr(t, today + 0.1, today + 0.4)} />}
      {y0 && tinku}{y0 && <Sparks t={t} n={12} x={250} y={70} w={1420} h={160} r={26} c="#ffffff" />}
      {!y0 && <><Puddle t={t} x={1130} y={966} s={1.15} />{t >= drop && tinku}{t > drop && t < land && <Beam />}<Splash t={t} a={land} x={1130} y={940} n={18} v={560} />{t < drop && tinku}<Puff t={t} a={today} x={960} y={150} w={760} h={30} s={0.8} />
        <Kid t={t} id="gasp" x={1530} y={FLOOR} gh={600} mood="shock" lx={t < lad ? -0.2 : -0.9} ly={t < lad ? -0.9 : t < foot ? -0.2 : 0.7} lean={2.5 * bump(t, today, today + 0.8)} />
        {t > lad - 0.1 && t < foot - 0.1 && <g transform={`translate(820 ${FLOOR - 20}) scale(${popIn(t, lad - 0.1, 0.25)})`} opacity={1 - pr(t, lad + 0.4, lad + 0.7)} stroke="#fff" strokeWidth={15} strokeDasharray="30 18" strokeLinecap="round" fill="none"><path d="M-60 0L-40 -620M70 0L50 -620M-56 -100H64M-54 -220H62M-50 -340H60M-46 -460H56M-44 -570H54" /></g>}
        {t > lad + 0.4 && <Puff t={t} a={lad + 0.42} x={820} y={680} w={90} h={260} s={0.7} />}
        {t > foot - 0.1 && [0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${650 + i * 76} ${i % 2 ? 1004 : 956}) rotate(80) scale(${popIn(t, foot - 0.1 + i * 0.05, 0.2)})`} opacity={1 - pr(t, foot + 0.4, foot + 0.65)} fill="none" stroke="#fff" strokeWidth={7} strokeDasharray="13 8"><ellipse rx={19} ry={30} /><ellipse cy={50} rx={14} ry={13} /></g>)}
      </>}
    </Set></g>
  );
};

/* 1 ---- how lovely it was */
const S1: React.FC<T> = ({t}) => {
  const a = L(1) - 0.32, lie = wd(1, 'You') - 0.15, six = wd(1, 'And', 2) - 0.12, hit = wd(1, 'six!'), bird = wd(1, 'watching');
  if (t >= six) return (
    <g><Paint /><Set id="outside" blur={1} v={breathe(t, push(t, six, LE(1) + 0.4, WIDE, {cx: 980, cy: 520, z: 1.12}))}>
      <Clock t={t} x={1250} y={440} s={2 + bump(t, hit, hit + 0.4) * 0.2} h={kf(t, [[six, 3.1], [hit, 6]], ei)} />{t > hit && <Bang t={t} a={hit} x={1250} y={440} r={420} n={16} />}
      <Kid t={t} id="gasp" x={600} y={1180} gh={960} mood={t > hit ? 'shock' : 'worry'} was="worry" since={hit} lx={t > hit + 0.25 ? 0 : 0.8} ly={-0.2} lean={-2 * bump(t, hit, hit + 0.4)} />
    </Set></g>
  );
  if (t >= lie) return <g><Paint /><Up t={t} kind="sugar" v={push(t, lie, six, WIDE, {cx: 960, cy: 500, z: 1.12})} behind={<><Hornbill t={t} x={mix(330, 1500, cl((t - lie) / (six - lie)))} y={400 + sn(t, 3) * 20} s={1.2} /><Hornbill t={t} x={mix(80, 1150, cl((t - lie) / (six - lie)))} y={600} s={0.9} seed={0.4} /></>} front={<Feet t={t} y={1010} />} /></g>;
  const v = push(t, a, a + 3.2, {cx: 700, cy: 420, z: 1.42}, WIDE, eo);
  return (
    <g><Paint /><Set id="outside" v={breathe(t, v)}><OutRoof t={t} /><Sparks t={t} n={9} x={420} y={110} w={1080} h={170} r={22} c="#ffffff" />
      <Hornbill t={t} x={kf(t, [[bird - 1.4, 2100], [bird + 0.1, 1290]], eo)} y={kf(t, [[bird - 1.4, 60], [bird + 0.1, 92]], eo)} s={0.52} fly={t < bird + 0.1 ? 1 : 0} flip lx={0.8} ly={0.7} />
      {/* he would like to be watched too */}
      <Tinku t={t} x={900} y={250 - 34 * Math.abs(sn(t, 0.5)) * pr(t, bird, bird + 0.3)} s={0.6} mood={t > bird ? 'joy' : 'calm'} lx={0.9} l={t > bird ? [-112, -104 + 70 * sn(t, 0.25)] : [-46, -34]} r={t > bird ? [112, -104 + 70 * sn(t, 0.25)] : [46, -34]} legs={t > bird ? 'fly' : 'sit'} hat={<path d="M-6 -64Q-40 -120 -10 -128Q14 -118 4 -64Z" fill="#4a5570" stroke={LINE} strokeWidth={5} />} />
      <Hornbill t={t} x={mix(-240, 1500, cl((t - bird + 0.4) / 2.4))} y={545} s={0.42} seed={0.3} />
    </Set></g>
  );
};

/* 2 ---- the suspect */
const S2: React.FC<T> = ({t}) => {
  const tin = wd(2, 'Tinku,"'), sits = wd(2, 'Tinku', 2), ch = wd(2, 'Chairs') - 0.12, ca = wd(2, 'Cakes') - 0.12, ha = wd(2, "Naina's") - 0.12, but = wd(2, 'But') - 0.1, whole = wd(2, 'whole');
  if (t >= but) return (
    <g><Paint /><Set id="outside" v={breathe(t, push(t, whole - 0.1, whole + 0.7, {cx: 960, cy: 260, z: 3.1}, {cx: 960, cy: 500, z: 1.04}, eio))}><OutGhost t={t} o={pr(t, whole, whole + 0.3)} />
      <Tinku t={t} x={960} y={300} s={0.62} mood={t < whole + 0.3 ? 'calm' : 'shock'} ly={t < whole ? 0 : -0.9} l={t > whole ? [-104, -120] : [-46, -34]} r={t > whole ? [104, -120] : [46, -34]} />
    </Set></g>
  );
  if (t >= ha) return (
    <g><Paint /><Set id="nook" blur={1} v={breathe(t, {cx: 960, cy: 540, z: 1.04})}>
      <Kid t={t} id="glad" x={960} y={1890} gh={1500} mood="sour" lx={0.3} ly={-0.9} seed={0.2} />
      <path d="M684 520Q960 424 1204 520Q1130 578 944 572T684 520Z" fill="#f7dc9a" stroke={LINE} strokeWidth={6} />
      <Tinku t={t} x={940} y={492 - 60 * (1 - popIn(t, ha, 0.3))} s={1.35} sy={1 - 0.25 * bump(t, ha, ha + 0.3)} mood="joy" />
      <g stroke={LINE} strokeWidth={6} strokeLinejoin="round"><path d="M786 528Q766 470 806 452Q836 486 880 492Q940 500 1000 490Q1046 482 1074 450Q1118 474 1098 528Q940 574 786 528Z" fill="#fbe7b2" /><path d="M784 512Q940 556 1100 512L1098 530Q940 576 786 530Z" fill={CORAL} strokeWidth={4} /><path d="M818 470l8 26M1064 470l-8 26M860 496l6 18M1016 494l-6 18" stroke="#c99a4c" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M720 524Q750 548 800 556M1168 524Q1140 546 1090 556" fill="none" stroke="#c99a4c" strokeWidth={5} strokeLinecap="round" /></g>
    </Set></g>
  );
  if (t >= ca) return (
    <g><Paint /><Set id="nook" blur={1} v={WIDE}><Table y={820} />
      <Tinku t={t} x={960} y={mix(700, 812, popIn(t, ca, 0.25))} s={1.35} sy={1 - 0.3 * bump(t, ca, ca + 0.28)} mood="bliss" face={<><circle cx={34} cy={24} r={11} fill="#ffb3c9" /><circle cx={-30} cy={34} r={8} fill="#ffb3c9" /></>} /><Cake x={960} y={960} s={2.5} dent={1} />
      {[...Array(9)].map((_, i) => { const d = t - ca; return <circle key={i} cx={960 + (i - 4) * (60 + d * 260)} cy={730 - d * 620 + d * d * 1700 - rnd(i) * 40} r={12 + rnd(i * 3) * 9} fill="#ffb3c9" stroke={LINE} strokeWidth={4} />; })}
    </Set></g>
  );
  if (t >= ch) return (
    <g><Paint /><Set id="room" blur={1} v={WIDE}><g stroke={LINE} strokeWidth={8} strokeLinejoin="round"><path d="M730 210Q960 130 1190 210V690H730Z" fill="#f0705a" /><path d="M770 240Q960 176 1150 240V640H770Z" fill="#ff9a86" strokeWidth={5} /><path d="M700 690H1220V800H700Z" fill="#f0705a" /><path d="M740 800V1040H790L800 800ZM1180 800V1040H1130L1120 800Z" fill="#b8743a" /></g>
      <Tinku t={t} x={960} y={700} s={1.7} sy={1 - 0.3 * bump(t, ch, ch + 0.28)} mood="calm" l={[-120, -60]} r={[120, -60]} />
    </Set></g>
  );
  const look = t > tin && t < sits;
  return (
    <g><Paint /><Set id="room" v={breathe(t, push(t, tin - 0.2, tin + 0.5, {cx: 1010, cy: 600, z: 1.3}, {cx: 1090, cy: 600, z: 1.35}))}>
      <Puddle t={t} x={1130} y={1010} s={0.7} /><Kid t={t} id="blame" x={815} y={FLOOR} gh={600} mood={t < sits ? 'sour' : 'sly'} lx={0.9} ly={0.1} lean={3 * bump(t, tin - 0.2, tin + 0.35)} />
      <Stool x={1400} y={805} s={1.05} /><Tinku t={t} x={1400} y={808} s={1.15} mood={t < tin ? 'calm' : look ? 'shock' : 'guilty'} lx={look ? (t < tin + 0.55 ? -0.9 : 1) : t < tin ? -0.5 : 0} tilt={look && t > tin + 0.55 ? 14 : 0} r={look && t > tin + 0.4 ? [14, -80] : [46, -34]} />
    </Set></g>
  );
};

/* 3 ---- the prettiest sheet in the shop */
const S3: React.FC<T> = ({t}) => {
  const hard = wd(3, 'Hard'), shiny = wd(3, 'Shiny'), clear = wd(3, 'Clear'), but = wd(3, 'But') - 0.12, it = wd(3, 'It') - 0.1, sug = wd(3, 'sugar');
  if (t >= it) {
    const o = pr(t, sug - 0.12, sug + 0.16, eo);
    return (
      <g><Paint /><Set id="room" blur={1} v={breathe(t, shake(push(t, it, sug, {cx: 960, cy: 560, z: 1.06}, {cx: 1010, cy: 590, z: 1.42}), t, sug, 12))}><Table y={800} />
        <Tinku t={t} x={960} y={655 + 130 * (1 - popIn(t, wd(3, 'label') - 0.1, 0.4))} s={1.15} mood={t > sug ? 'guilty' : 'calm'} ly={t > sug ? 0 : 0.8} tail={0} />
        <Box x={940} y={910} s={2.15} open={o} />{t > sug && <Twinkle x={1210} y={600} r={34 * bump(t, sug, sug + 0.6)} />}
      </Set></g>
    );
  }
  if (t >= but) {
    const x = 1010, k = 640 / 760;
    return (
      <g><Paint /><Set id="room" v={breathe(t, push(t, but, it, {cx: 1000, cy: 640, z: 1.25}, {cx: 1080, cy: 700, z: 1.6}))}>
        <Kid t={t} id="box" x={x} y={FLOOR} gh={640} mood={t > wd(3, 'finds') ? 'shock' : 'calm'} was="calm" since={wd(3, 'finds')} lx={0.5} ly={0.9} />
        <g transform={`translate(${x + (178 - 140) * k + 12} ${FLOOR - (598 - 298) * k}) scale(${popIn(t, but)})`}><Box x={6} y={2} s={0.52} print={0} /></g>
        <Tinku t={t} x={1480} y={FLOOR - 10} s={0.95} mood="sly" lx={-0.9} />
      </Set></g>
    );
  }
  const tap = Math.max(bump(t, hard, hard + 0.2), 0);
  return (
    <g><Paint /><Set id="nook" blur={1} v={breathe(t, push(t, L(3), but, WIDE, {cx: 1060, cy: 520, z: 1.14}))}>
      <Shop t={t} /><Table y={900} />
      <Cake x={1270} y={880} s={1.75} /><g transform={`translate(1270 930) rotate(${ring(t, hard, 7, 6) * 2})`}><path d="M-276 -30V-640Q-276 -664 -252 -664H252Q276 -664 276 -640V-30Z" fill="#ffd9e6" opacity={0.3} /><path d="M-276 -30V-640Q-276 -664 -252 -664H252Q276 -664 276 -640V-30Z" fill="url(#gGlass)" /><path d="M-240 -40L10 -650H110L-140 -40ZM-90 -40L160 -650H190L-60 -40Z" fill="#fff" opacity={0.6} /><path d="M-276 -30V-640Q-276 -664 -252 -664H252Q276 -664 276 -640V-30Z" fill="none" stroke="#c9668b" strokeWidth={11} strokeLinejoin="round" /><path d="M-70 -664Q-150 -740 -160 -670Q-120 -630 0 -660Q120 -630 160 -670Q150 -740 70 -664Q0 -690 -70 -664Z" fill={CORAL} stroke={LINE} strokeWidth={6} strokeLinejoin="round" /><circle cy={-664} r={24} fill="#ff8a72" stroke={LINE} strokeWidth={6} /></g>
      <Bang t={t} a={hard} x={1020} y={560} r={120} />{t > shiny && [0, 1, 2].map((i) => <Twinkle key={i} x={1110 + i * 160} y={330 + (i % 2) * 180} r={56 * bump(t, shiny + i * 0.08, shiny + 0.5 + i * 0.08)} />)}
      <Kid t={t} id="gasp" x={560} y={1210} gh={990} mood={t < hard ? 'happy2' : 'happy'} was="happy2" since={hard} lx={0.9} lean={2 * tap} />
    </Set></g>
  );
};

/** striped awning, shelves, cakes: a cake shop, if only somebody had looked */
const Shop: React.FC<T> = ({t}) => <g stroke={LINE} strokeWidth={6} strokeLinejoin="round">
  <g transform="translate(-760 0)"><Pic id="nook_blur" x={-96} y={-54} w={2112} /></g>
  <path fillRule="evenodd" d="M-120 -80H2060V960H-120ZM56 690V330Q56 190 186 190T316 330V690Z" fill="#fff0dc" stroke="none" /><path d="M-120 700H2060V960H-120Z" fill="#ffd3dd" stroke="none" /><path d="M-120 700H2060" stroke="#e79ab0" strokeWidth={10} />
  <path d="M56 690V330Q56 190 186 190T316 330V690Z" fill="none" stroke={LINE} strokeWidth={26} /><path d="M56 690V330Q56 190 186 190T316 330V690Z" fill="none" stroke="#d79a5b" strokeWidth={15} /><path d="M186 200V690M56 450H316" stroke="#d79a5b" strokeWidth={9} />
  {[330, 600].map((y, k) => <g key={y}><rect x={760} y={y} width={1260} height={26} rx={8} fill="#d79a5b" />{[850, 1030, 1560, 1740, 1900].map((x, i) => (i + k) % 2 ? <Cake key={x} x={x} y={y} s={0.58} /> : <g key={x} transform={`translate(${x} ${y})`}><path d="M0 0V-70" strokeWidth={9} /><circle cy={-104} r={46} fill={['#ffb3c9', '#bfe8f8', '#ffd97a'][(i + k) % 3]} /><path d="M0 -104m-26 0a26 26 0 1 1 26 26a13 13 0 1 1 0 -26" fill="none" stroke="#fff" strokeWidth={8} /></g>)}</g>)}
  {[...Array(20)].map((_, i) => <path key={i} d={`M${-110 + i * 108} -60H${-2 + i * 108}V${128 + sn(t, 2.6, i * 0.1) * 3}a54 42 0 0 1 -108 0Z`} fill={i % 2 ? '#fffaf0' : '#f0705a'} />)}
</g>;

/* 4 ---- sugar meets water */
const S4: React.FC<T> = ({t}) => {
  const drop = wd(4, 'into'), wat = wd(4, 'water,'), dis = wd(4, 'disappears.'), gone = wd(4, 'dissolves.'), so = wd(4, 'So') - 0.12, sol = wd(4, 'soluble'), night = wd(4, 'And', 2) - 0.12, rain = wd(4, 'rained.'), lot = wd(4, 'lot.');
  if (t >= night) {
    const thin = cl((t - rain + 0.5) / 1.7);
    return (
      <g><Paint /><Set id="outside" wash="#7d94e6" o={0.42} v={breathe(t, push(t, night, lot + 0.3, WIDE, {cx: 960, cy: 400, z: 1.32}))}>
        <OutRoof t={t} thin={thin} /><Tinku t={t} x={1330} y={318} s={0.68} mood={thin > 0.55 ? 'bliss' : 'shock'} ly={0.9} tongue={thin > 0.55 ? 0.6 + 0.4 * sn(t, 0.35) : 0} r={[56, -205]} lx={-0.6} hold={<g transform="translate(20 -236)"><path d="M-130 24Q-40 -76 130 -4Q30 40 -130 24Z" fill="#7cc04a" stroke={LINE} strokeWidth={6} /><path d="M-110 20Q10 -10 116 -2" fill="none" stroke="#4f7f2c" strokeWidth={5} /></g>} />
      </Set><FarRain t={t} o={0.95 * pr(t, night, night + 0.4)} n={t > lot - 0.2 ? 240 : 130} /></g>
    );
  }
  if (t >= so) {
    const S = 'soluble';
    return (
      <g><Paint /><Floor />
        <Puddle t={t} x={430} y={270} s={1.05} k={mix(1, 0.72, pr(t, so, sol + 0.6))} /><Puddle t={t} x={1510} y={930} s={0.7} />
        <Wet t={t} a={sol - 0.35} word={S} x={960} y={600} s={330} />
        <ellipse cx={1590} cy={420} rx={130} ry={16} fill={LINE} opacity={0.22} /><Tinku t={t} x={1590} y={420} s={1.15} mood="calm" lx={-0.8} ly={0.9} tongue={0.5 + 0.4 * sn(t, 0.4)} />
      </g>
    );
  }
  const g = cl((t - wat - 0.35) / (gone - wat + 0.3)), inn = t > wat - 0.05, sw = pr(t, wat + 0.1, wat + 0.5) * (1 - pr(t, gone + 0.4, gone + 0.9));
  const cx = inn ? sn(t, 0.8) * 60 * sw : 0, cy = inn ? mix(-290, -120, eo(cl((t - wat) / 0.6))) : kf(t, [[L(4) - 0.3, -540], [drop, -560], [drop + 0.12, -640], [wat - 0.05, -330]], ei);
  return (
    <g><Paint /><Set id="nook" blur={1} v={breathe(t, push(t, L(4), so, {cx: 960, cy: 500, z: 1.06}, {cx: 960, cy: 600, z: 1.3}))}><Table y={840} />
      <Glass t={t} x={960} y={930} s={1.35} swirl={sw}>
        {g < 1 && inn && <Cube t={t} x={cx} y={cy} s={0.85} mood={g < 0.2 ? 'shock' : g < 0.5 ? 'worry' : 'happy2'} gone={g} a={sn(t, 1.1) * 14 * sw} />}
        {inn && [...Array(26)].map((_, i) => { const q = cl((t - wat - 0.4 - rnd(i) * 1.0) / 0.9); return q <= 0 || q >= 1 ? null : <rect key={i} x={cx * (1 - q) + (rnd(i * 3) - 0.5) * 220 * q} y={cy + (rnd(i * 7) - 0.4) * 200 * q} width={12 * (1 - q) + 1} height={12 * (1 - q) + 1} rx={3} fill="#fff" stroke="#d99ab2" strokeWidth={2} />; })}
      </Glass>
      {!inn && <Cube t={t} x={960} y={930 + cy * 1.35} s={1.15} mood="happy" />}
      <Splash t={t} a={wat - 0.05} x={960} y={480} n={16} v={620} />
      <Spoon x={1060 + sn(t, 0.8) * 60 * sw} y={mix(760, 800, sw)} a={14 + sn(t, 0.8) * 7 * sw} s={1.25} />
    </Set></g>
  );
};

/** the bedroom floor, close: boards of different woods, grain, nails, and the light of a round window */
const Floor: React.FC = () => <g>{[-50, 210, 470, 730, 990].map((y, k) => { const cut = [620, 1430, 300, 1080, 760][k]; return <g key={y}><rect x={-20} y={y} width={cut + 20} height={260} fill={['#eebf82', '#e6b273', '#f1c68c', '#e9b87a', '#eec088'][k]} /><rect x={cut} y={y} width={1960 - cut} height={260} fill={['#e4ae6e', '#f0c387', '#e8b678', '#efc188', '#e2ab6b'][k]} />{[...Array(5)].map((_, i) => <path key={i} d={`M-20 ${y + 36 + i * 46}Q${300 + rnd(k * 9 + i) * 500} ${y + 14 + i * 46} 960 ${y + 40 + i * 44}T1940 ${y + 30 + i * 46}`} fill="none" stroke="#a96f36" strokeWidth={3} opacity={0.3} />)}<path d={`M${cut} ${y}V${y + 260}M-20 ${y + 260}H1940`} stroke="#8a5528" strokeWidth={7} opacity={0.75} /><path d={`M-20 ${y + 6}H1940`} stroke="#ffe5bb" strokeWidth={5} opacity={0.7} />{[-26, 26].map((d) => [44, 216].map((q) => <circle key={d + q * 9} cx={cut + d} cy={y + q} r={6} fill="#8a5528" />))}</g>; })}<radialGradient id="sunpool"><stop offset="0" stopColor="#fffbe6" stopOpacity={0.6} /><stop offset="1" stopColor="#fffbe6" stopOpacity={0} /></radialGradient><ellipse cx={900} cy={560} rx={1150} ry={640} fill="url(#sunpool)" /></g>;

/* 5 ---- a job, and a queue */
const SEAT = [560, 860, 1160, 1460];
const S5: React.FC<T> = ({t}) => {
  const only = wd(5, 'There', 2) - 0.12, want = wd(5, 'Wanted,') - 0.14, and = wd(5, 'And') - 0.12, q = wd(5, 'queue');
  if (t >= and) {
    const who: Mat[] = ['cloth', 'steel', 'frost'], snap = popIn(t, wd(5, 'interview.') - 0.15, 0.3);
    return (
      <g><Paint /><Set id="room" v={breathe(t, push(t, and, LE(5), {cx: 960, cy: 600, z: 1.12}, {cx: 1040, cy: 650, z: 1.24}))}>
        {SEAT.map((x, i) => <g key={i}><Stool x={x + 60} y={800} s={0.98} />{i < 3 ? <Sheet t={t} kind={who[i]} x={x + 60} y={790 - 30 * bump(t, q + i * 0.14, q + 0.3 + i * 0.14)} s={1.12} a={(i - 1) * 7 * (1 - snap) + sn(t, 1.4, i * 0.3) * 3 * (1 - snap)} mood={snap > 0.5 ? 'calm' : 'happy2'} lx={snap > 0.5 ? 0 : i === 0 ? 0.9 : i === 2 ? -0.9 : 0.6} shine={i === 1 ? (t - q) / 0.5 : 0} seed={i * 0.7} /> : <Twinkle x={x + 116} y={590} r={26 * bump(t, wd(5, 'an', 2), wd(5, 'an', 2) + 0.7)} />}</g>)}
      </Set></g>
    );
  }
  if (t >= want) return (
    <g><Paint /><Set id="outside" blur={1} v={breathe(t, push(t, want, and, WIDE, {cx: 960, cy: 530, z: 1.08}))}><Wanted t={t} a={want} x={960} y={520} s={1.5} /></Set></g>
  );
  if (t >= only) return (
    <g><Paint /><Set id="outside" v={breathe(t, push(t, only, want, {cx: 960, cy: 300, z: 1.45}, WIDE))}><OutGhost t={t} /><Tinku t={t} x={1290} y={312} s={0.62} mood="calm" lx={-0.6} ly={-0.5} l={[-20, -110]} /></Set></g>
  );
  const slip = pr(t, wd(5, 'thief.') + 0.05, wd(5, 'thief.') + 0.28, ei);
  return (
    <g><Paint /><Set id="room" v={breathe(t, {cx: 1130, cy: 620, z: 1.38})}><Puddle t={t} x={1120} y={1000} s={0.6} />
      <Kid t={t} id="glad" x={1480} y={FLOOR} gh={600} mood="worry" lx={-0.8} ly={0.3} /><Stool x={960} y={805} s={1.05} />
      <Tinku t={t} x={960} y={808} s={1.15} mood={slip > 0.5 ? 'guilty' : 'bliss'} tilt={sn(t, 1) * 5 * (1 - slip)} hold={<g transform={`translate(${26 * slip} ${-250 + 22 * slip}) rotate(${24 * slip + ring(t, wd(5, 'thief.') + 0.2, 4, 5) * 16})`}><ellipse rx={46} ry={13} fill="none" stroke="#ffd23a" strokeWidth={11} /><ellipse rx={46} ry={13} fill="none" stroke="#fff6c9" strokeWidth={4} /></g>} />
    </Set></g>
  );
};

/* 6 ---- what must it do? */
const Pic3: React.FC<{t: number; a: number; x: number; y: number; r?: number; ok?: number; children: any}> = ({t, a, x, y, r = 0, children}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${popIn(t, a - 0.1)})`} strokeLinejoin="round"><rect x={-125} y={-140} width={260} height={290} rx={20} fill={LINE} opacity={0.2} /><rect x={-130} y={-150} width={260} height={290} rx={20} fill="#fffaec" stroke={LINE} strokeWidth={7} /><rect x={-108} y={-128} width={216} height={216} rx={12} fill="#bfe8f8" stroke={LINE} strokeWidth={4} /><circle cy={-150} r={15} fill={CORAL} stroke={LINE} strokeWidth={5} />{children}</g>;
const S6: React.FC<T> = ({t}) => {
  const b = wd(6, 'birds.'), r = wd(6, 'rain.'), tk = wd(6, 'Tinku.'), hard = wd(6, 'Hard,'), soft = wd(6, 'soft,'), clear = wd(6, 'clear,'), sol = wd(6, 'soluble.'), each = wd(6, 'Each') - 0.12, prop = wd(6, 'property');
  if (t < hard - 0.15) return (
    <g><Paint /><Set id="room" v={breathe(t, push(t, L(6), b, {cx: 960, cy: 470, z: 1.12}, {cx: 1000, cy: 560, z: 1.06}))}>
      <Ghost t={t} o={0.9} /><Kid t={t} id={t < r - 0.7 ? 'spy' : 'glad'} x={1490} y={1010} gh={690} mood={t > tk ? 'worry' : 'calm'} was="calm" since={tk} lx={t < b ? -0.2 : -0.9} ly={t < b ? -0.9 : 0.2} />
      {t < b && <g><Tinku t={t} x={760} y={930 + 330 * (1 - popIn(t, wd(6, 'must'), 0.4)) + 360 * pr(t, b - 0.42, b - 0.14, ei)} s={1.35} mood="calm" l={[-24, -168]} r={[24, -168]} tail={0} tilt={sn(t, 1.5) * 12} arms="front" /></g>}
      <Table y={905} />
      <Pic3 t={t} a={b} x={400} y={760} r={-4}><g transform="translate(-14 -14)"><Hornbill t={t} x={0} y={0} s={0.52} /></g></Pic3>
      <Pic3 t={t} a={r} x={760} y={775} r={2}><Drop x={-40} y={-50} r={22} /><Drop x={36} y={-20} r={30} /><Drop x={-24} y={40} r={20} /></Pic3>
      <g transform={`translate(${Math.sin(t * 40) * 5 * bump(t, tk, tk + 0.5)} 0)`}><Pic3 t={t} a={tk} x={1120} y={760} r={-2}><Tinku t={t} x={0} y={78} s={0.82} mood="joy" tail={0.8} /></Pic3></g>
    </Set></g>
  );
  const kn = bump(t, hard, hard + 0.22), on = (a: number) => popIn(t, a - 0.12, 0.3);
  return (
    <g><Paint /><Set id="nook" blur={1} v={breathe(t, push(t, hard, LE(6), WIDE, {cx: 960, cy: 560, z: 1.045}))}><Table y={800} />
      <g transform={`translate(330 868) scale(${on(hard)})`}><Sheet t={t} kind="steel" x={0} y={0} s={1.75} limbs={false} mood={kn ? 'shock' : 'happy2'} /></g><Bang t={t} a={hard + 0.05} x={450} y={560} r={150} />
      <g transform={`translate(750 868) scale(${on(soft)}) scale(${1 + 0.22 * bump(t, soft, soft + 0.5)} ${1 - 0.36 * bump(t, soft, soft + 0.5)})`}><Sheet t={t} kind="cloth" x={0} y={0} s={1.75} limbs={false} mood="happy2" bow={0} /></g>
      <g transform={`translate(1170 868) scale(${on(clear)})`}><Hornbill t={t} x={-16} y={-150} s={0.7} fly={0} mood="happy2" /><Sheet t={t} kind="glass" x={0} y={0} s={1.75} limbs={false} face={0} shine={(t - clear) / 0.5} /></g>
      <g transform={`translate(1590 858) scale(${on(sol)})`}><ellipse cy={10} rx={mix(40, 170, pr(t, sol + 0.2, each + 1.6))} ry={mix(8, 28, pr(t, sol + 0.2, each + 1.6))} fill="#bfe6fa" stroke="#4a9cc6" strokeWidth={5} /><g transform={`translate(0 0) scale(1 ${mix(1, 0.32, pr(t, sol + 0.2, each + 1.8))})`}><Cube t={t} x={0} y={-104} s={1.65} mood={t < sol + 0.3 ? 'happy' : 'worry'} /></g></g>
      {t > prop - 0.15 && <Plate t={t} a={prop - 0.15} x={960} y={958} s={90}>property</Plate>}
    </Set></g>
  );
};

/* ---- the interview room, used by lines 7 to 10 ---- */
type Who = {mood?: any; was?: any; since?: number; lx?: number; ly?: number; wink?: number; id?: any; lean?: number; over?: any; seed?: number};
const TUB = 1230, AY = 860, NA = 1630;
const Room: React.FC<{t: number; v: V; naina?: Who | null; ayaan?: Who | null; tub?: any; slosh?: number; back?: any; children?: any; front?: any}> = ({t, v, naina = {}, ayaan = {}, tub, slosh = 0, back: far, children, front}) => (
  <g><Paint /><Set id="room" v={v}>
    {far}{children}
    <Tub t={t} x={TUB} y={1000} s={0.92} inside={tub ?? <Duck t={t} x={70} y={-196} s={0.8} />} slosh={slosh} />
    {naina && <Kid t={t} id="glad" x={NA} y={FLOOR} gh={590} lx={-0.7} ly={-0.8} seed={0.2} {...naina} />}
    {ayaan && <Kid t={t} id="hug" x={AY} y={FLOOR + 16} gh={590} lx={0.4} ly={-0.8} seed={0.8} held={<Hugged kind="box" />} {...ayaan} />}{ayaan && ayaan.id === 'raise' && <Box x={AY - 150} y={FLOOR + 14} s={0.4} print={0} />}
    {front}
  </Set></g>
);
/** the hornbill that tests every roof: it flies along behind the sheet */
const Tester: React.FC<{t: number; a: number; b: number; y?: number}> = ({t, a, b, y = 158}) => t < a || t > b ? null : <Hornbill t={t} x={mix(-120, 2040, (t - a) / (b - a))} y={y} s={0.56} mood="calm" />;

/* 7 ---- cloth */
const S7: React.FC<T> = ({t}) => {
  const a = L(7) - 0.3, land = wd(7, 'cotton') + 0.45, soft = wd(7, 'Soft,'), pol = wd(7, 'polite.'), rain = wd(7, 'rain.') - 0.35, drip = wd(7, 'Drip.'), tin = wd(7, 'Tinku.'), boing = wd(7, 'Boing!'), spl = wd(7, 'Splash!'), he = wd(7, 'He') - 0.05, next = wd(7, 'Next!');
  const hit = tin + 0.18, sag = t < hit ? 0 : t < boing ? kf(t, [[hit, 0], [hit + 0.2, 92], [hit + 0.4, 86], [hit + 0.58, 168], [boing, 160]], eio) : 160 * ring(t + 0.028, boing, 4.4, 5), up = pr(t, boing + 0.06, boing + 0.42, ei);
  const air = t < hit ? mix(-160, ROOF_Y, ei(cl((t - tin + 0.35) / 0.53))) : ROOF_Y + sag * 0.92;
  const fall = t > boing && t < spl;
  const wet = t > spl + 0.3;
  const v = t < he ? shake(breathe(t, {cx: 1000, cy: kf(t, [[tin - 0.6, 540], [tin - 0.1, 400], [boing - 0.1, 400], [boing + 0.12, 330], [spl - 0.25, 360], [spl + 0.1, 540]]), z: 1.05}), t, spl, 20) : push(t, he, he + 0.8, {cx: 1000, cy: 540, z: 1.05}, {cx: 1100, cy: 690, z: 1.62});
  const V2 = t > next - 0.1 ? push(t, next - 0.1, next + 0.25, {cx: 1100, cy: 690, z: 1.62}, {cx: 1000, cy: 540, z: 1.05}) : v;
  if (t > drip - 0.12 && t < wd(7, 'In', 2) - 0.08) { // one drop, one nose
    const d = cl((t - drip + 0.12) / 0.24), hitN = t > drip + 0.12;
    return <g><Paint /><Set id="room" blur={1} v={breathe(t, {cx: 960, cy: 540, z: 1.05 + 0.05 * cl((t - drip) / 0.5)})}><Kid t={t} id="hug" x={960} y={1570} gh={1600} mood={hitN ? 'sour' : 'calm'} was="calm" since={drip + 0.12} lx={0} ly={hitN ? 0.6 : -1} seed={0.8} held={<Hugged kind="box" />} shut={hitN && t < drip + 0.24 ? 1 : 0} dip={0.02 * bump(t, drip + 0.12, drip + 0.4)} over={hitN ? <Drop x={107} y={137} r={6} /> : undefined} />{!hitN && <Drop x={964} y={mix(-60, 560, d * d)} r={30} />}<Splash t={t} a={drip + 0.12} x={964} y={575} n={9} v={520} /></Set></g>;
  }
  return (
    <Room t={t} v={V2} slosh={t > spl ? Math.exp(-(t - spl) * 1.2) * 1.5 : 0}
      back={<><Tester t={t} a={soft - 0.6} b={soft + 2.2} /><RoomRain t={t} a={rain} b={next} roof={false} /></>}
      naina={{mood: t > spl ? 'shock' : t > rain + 0.6 ? 'sour' : 'happy2', was: 'happy2', since: rain + 0.6, lx: -0.7, ly: t > spl ? 0.4 : -0.8}}
      ayaan={{mood: wet ? 'sour' : t > drip ? 'worry' : 'happy2', lx: wet ? 0 : 0.5, ly: wet ? 0 : t > drip ? -0.2 : -0.9, over: wet ? <Wetness t={t} /> : t > drip && <g><Drop x={108} y={mix(-60, 128, ei(cl((t - drip) / 0.22)))} r={t < drip + 0.24 ? 7 : 8} /></g>}}
      tub={t >= spl ? <><Tinku t={t} x={-20} y={-128 - 120 * bump(t, spl, spl + 0.5)} s={0.92} mood={t < he + 0.2 ? 'shock' : 'bliss'} l={[-120, -44]} r={[120, -44]} tail={0} hat={t > he - 0.1 && <Duck t={t} x={0} y={-60} s={0.62} />} /></> : undefined}
      front={<><Splash t={t} a={spl} x={TUB} y={820} n={40} v={1050} /><Splash t={t} a={spl + 0.05} x={TUB - 60} y={820} n={20} v={950} to={-0.5} /></>}>
      {t > tin - 0.4 && t < boing && <Tinku t={t} x={TUB} y={air} s={0.86} mood={t < hit ? 'joy' : 'shock'} legs={t < hit ? 'fly' : 'sit'} l={t < hit ? [-90, -180] : [-74, -236 + sn(t, 0.16) * 8]} r={t < hit ? [90, -180] : [74, -236 - sn(t, 0.16) * 8]} />}
      <Roof t={t} kind="cloth" lift={kf(t, [[a, 560], [land, 0]], back) + up * 760} tilt={up * -14} sag={cl(sag, 0, 215)} sx={TUB} wet={pr(t, rain, tin)} face={t > hit ? 'shock' : t > pol - 0.5 ? 'happy2' : 'calm'} fx={430} />
      {fall && <Tinku t={t} x={TUB} y={t < boing + 0.22 ? mix(210, 60, eo(cl((t - boing) / 0.22))) : mix(60, 830, cl((t - boing - 0.22) / (spl - boing - 0.22)) ** 2)} s={0.86} sy={1.18} legs="fly" mood="shock" l={[-96, -190]} r={[96, -190]} a={t < boing + 0.22 ? 0 : 16} />}
      <Beam /><Badge t={t} a={soft} b={boing + 0.02} kind="cloth" x={420} y={430} s={84}>soft</Badge>
      <RoomRain t={t} a={rain + 0.25} b={next} leak={0.95} />
      <Beam />{sag > 62 && t < boing + 0.3 && <Sag x={TUB} d={sag} />}
    </Room>
  );
};
const Sag: React.FC<{x: number; d: number}> = ({x, d}) => { const p = `M${x - 330} 322C${x - 220} 330 ${x - 160} ${318 + d} ${x} ${322 + d}S${x + 220} 330 ${x + 330} 322Z`; return <g strokeLinejoin="round"><path d={p} fill="url(#gCheck)" /><path d={p} fill="url(#gFold)" /><path d={`M${x - 78} ${300 + d * 0.72}q-6 40 26 48M${x + 78} ${300 + d * 0.72}q6 40 -26 48`} stroke="#b3402b" strokeWidth={6} fill="none" strokeLinecap="round" /><path d={p} fill="none" stroke={LINE} strokeWidth={6} /></g>; };
/** hair flattened, drops running */
const Wetness: React.FC<T> = ({t}) => <g>{[...Array(9)].map((_, i) => { const p = (t * 1.1 + rnd(i)) % 1; return <Drop key={i} x={30 + rnd(i * 3) * 160} y={70 + p * 330} r={6.5} />; })}<path d="M48 78C50 46 76 34 106 35C140 34 162 48 165 78L161 93Q155 86 153 78Q150 92 142 98Q140 86 134 79Q130 92 120 99Q116 88 111 80Q105 92 93 98Q92 88 88 80Q80 92 69 97Q71 86 66 80Q60 90 54 93Z" fill="#2a2321" /><path d="M66 74Q72 54 90 46M92 74Q96 56 108 46M118 74Q120 58 126 48M142 74Q144 62 138 52" stroke="#5a5150" strokeWidth={3.4} fill="none" strokeLinecap="round" /></g>;

/* 8 ---- steel */
const S8: React.FC<T> = ({t}) => {
  const a = L(8) - 0.3, hard = wd(8, 'hard,'), lus = wd(8, 'lustrous.'), shy = wd(8, 'shiny.'), sit = wd(8, 'sits.'), bong = wd(8, 'Bong!'), rain = wd(8, 'No') - 0.1, again = wd(8, 'comes') + 0.05, but = wd(8, 'But') - 0.1, opq = wd(8, 'opaque.');
  if (t >= but) return (
    <g><Paint /><Up t={t} kind="steel" slide={pr(t, but + 0.25, wd(8, 'see') + 0.05, eio)} v={breathe(t, {cx: 960, cy: 540, z: 1.03})} etch="opaque" at={opq - 0.1}
      behind={<><Hornbill t={t} x={820 + (t - but) * 160} y={400} s={1.35} mood="happy2" /><Hornbill t={t} x={1240 + (t - but) * 90} y={650} s={1} seed={0.4} /></>}
      on={<g transform="translate(960 420) scale(4.4)"><Face t={t} r={62} mood={t > opq ? 'happy2' : 'calm'} lx={0} skin="#c9d8e2" ink={NAVY} /></g>} /></g>
  );
  const hop = 120 * Math.max(bump(t, again - 0.42, again), 0), y = t < bong ? kf(t, [[sit - 0.7, -160], [sit, ROOF_Y - 90], [bong - 0.12, ROOF_Y - 130], [bong, ROOF_Y]], ei) : ROOF_Y - hop;
  const sh = ring(t, bong, 15, 3) + ring(t, again, 15, 3), buzz = Math.abs(ring(t, bong, 0.01, 3)) + 0;
  void buzz;
  const shiv = (t > bong ? Math.exp(-(t - bong) * 2.6) : 0) + (t > again ? Math.exp(-(t - again) * 2.6) : 0);
  return (
    <Room t={t} v={t < sit - 0.4 ? breathe(t, push(t, lus - 0.3, shy, {cx: 1000, cy: 540, z: 1.05}, {cx: 800, cy: 330, z: 1.24})) : shake(shake(breathe(t, push(t, sit - 0.4, sit + 0.2, {cx: 800, cy: 330, z: 1.24}, {cx: 1100, cy: 305, z: 1.22})), t, bong, 26, 0.6), t, again, 20, 0.6)}
      back={<><Tester t={t} a={hard - 1} b={hard + 2} /><RoomRain t={t} a={rain} roof={false} /></>}
      naina={{mood: t > bong ? 'shock' : 'happy2', id: 'glad'}} ayaan={{id: t > bong && t < bong + 0.9 ? 'hug' : 'raise', mood: t > bong && t < bong + 0.9 ? 'shock' : 'happy', lx: 0.5, ly: -0.9}}>
      <Roof t={t} kind="steel" lift={kf(t, [[a, 560], [hard - 0.45, 0]], back)} shiver={sh} shine={t < shy - 0.1 ? (t - lus) / 0.7 : (t - shy + 0.1) / 0.6} face={t < sit ? 'calm' : t > bong && t < rain ? 'shock' : 'happy2'} fx={640} />
      <g transform={`translate(${shiv * Math.sin(t * 110) * 10} 0)`}>{t > sit - 0.7 && <>{shiv > 0.12 && [-1, 1].map((d) => <g key={d} opacity={0.3}><Tinku t={t} x={TUB + d * shiv * 26} y={y} s={0.92} mood="shock" /></g>)}<Tinku t={t} x={TUB} y={y} s={0.92} mood={t < bong ? 'calm' : t < bong + 0.5 ? 'shock' : 'joy'} legs={y < ROOF_Y - 30 ? 'fly' : 'sit'} l={t > bong + 0.5 ? [-78, -150] : [-50, -40]} r={t > bong + 0.5 ? [78, -150] : [50, -40]} /></>}</g>
      <Beam /><RoomRain t={t} a={rain + 0.1} />
      <Bang t={t} a={bong} x={TUB} y={190} r={270} n={14} d={0.6} /><Bang t={t} a={again} x={TUB} y={190} r={230} n={14} d={0.6} /><Bang t={t} a={hard} x={960} y={230} r={150} />
      {[0, 1, 2].map((i) => t > shy && <Twinkle key={i} x={300 + i * 340} y={150 + (i % 2) * 40} r={46 * bump(t, shy + i * 0.1, shy + 0.5 + i * 0.1)} />)}
      <Badge t={t} a={lus - 0.05} b={sit - 0.2} kind="steel" x={760} y={435} s={88}>lustrous</Badge>
    </Room>
  );
};

/* 9 ---- frosted glass */
const Banana: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = 0, s = 1}) => <path transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} d="M-80 -10Q0 60 90 -30L100 -14Q40 96 -84 26Z" fill="#ffd23a" stroke={LINE} strokeWidth={6} strokeLinejoin="round" />;
const S9: React.FC<T> = ({t}) => {
  const a = L(9) - 0.3, hard = wd(9, 'Hard,'), ins = wd(9, 'insoluble,'), but = wd(9, 'But') - 0.1, trl = wd(9, 'translucent.'), not = wd(9, 'not', 2), is = wd(9, 'that') - 0.28, bus = wd(9, 'A', 2) - 0.1, no = wd(9, 'No.') - 0.12, tin = wd(9, 'Tinku.');
  if (t >= bus && t < no) return (
    <g><Paint /><Set id="room" blur={1} v={breathe(t, push(t, bus, no, WIDE, {cx: 1000, cy: 480, z: 1.14}))}>
      <Kid t={t} id="spy" x={860} y={1560} gh={1300} mood="shock" lean={2} /><Kid t={t} id="hug" x={1480} y={1330} gh={1060} seed={0.1} held={<Hugged kind="box" />} mood="shock" lx={-0.4} ly={-0.9} />
    </Set></g>
  );
  if (t >= but) {
    const scratch = t > no && t < tin - 0.05 ? 1 : 0, sit = popIn(t, is + 0.02, 0.35), peek = popIn(t, tin - 0.1, 0.28), turn = 1 - pr(t, tin - 0.3, tin - 0.1, ei), p = cl((t - but) / (is - but));
    return (
      <g><Paint /><Up t={t} kind="frost" v={breathe(t, t < is ? {cx: 960, cy: 540, z: 1.03} : push(t, is, tin, {cx: 960, cy: 520, z: 1.06}, {cx: 960, cy: 480, z: 1.22}))} etch={t < is ? 'translucent' : undefined} at={trl - 0.1}
        behind={t < is ? <><Hornbill t={t} x={mix(300, 1700, p)} y={380} s={1.5} /><Hornbill t={t} x={mix(100, 1350, p)} y={620} s={1.1} seed={0.4} /></> : <g transform={`translate(${960 * (1 - turn)} ${-500 * (1 - sit)}) scale(${turn} 1)`} opacity={turn > 0.02 ? 1 : 0}><Below t={t} x={960} y={470} s={1.7} bus={0.1} scratch={scratch} /><Banana x={1290} y={420} a={-8} s={1.9} /></g>}
        on={t >= is && peek > 0 && <g filter="url(#fog2)"><g transform={`translate(960 1030) scale(${2.7 * peek} 2.7)`}><Tinku t={t} x={0} y={0} mood="joy" l={[-96, -150]} r={[96, -150]} tail={0} hold={<Banana x={128} y={-172} a={-24} s={0.62} />} /></g></g>} /></g>
    );
  }
  return (
    <Room t={t} v={breathe(t, push(t, hard, but, {cx: 1000, cy: 540, z: 1.05}, {cx: 900, cy: 340, z: 1.2}))}
      back={<RoomRain t={t} a={ins - 0.5} roof={false} />} naina={{mood: 'happy2'}} ayaan={{id: 'raise', mood: 'happy', ly: -0.9}}>
      <Roof t={t} kind="frost" lift={kf(t, [[a, 560], [wd(9, 'glass.') + 0.35, 0]], back)} behind={<Tester t={t} a={hard - 0.5} b={but + 0.8} />} face="calm" fx={1480} />
      <Beam /><RoomRain t={t} a={ins - 0.4} /><Bang t={t} a={hard} x={960} y={230} r={150} /><Badge t={t} a={ins - 0.05} kind="frost" x={760} y={435} s={88}>insoluble</Badge>
      {[...Array(8)].map((_, i) => { const p = (t * 1.2 + rnd(i)) % 1; return t < ins ? null : <Drop key={i} x={130 + (i % 2) * 1660} y={250 + p * 520} r={12} />; })}
    </Room>
  );
};

/* 10 ---- nobody saw it come in */
const S10: React.FC<T> = ({t}) => {
  const no = wd(10, 'Nobody') - 0.1, come = wd(10, 'come'), it = wd(10, 'It', 2) - 0.1, tr = wd(10, 'transparent,'), rain = wd(10, 'Rain') - 0.15, tin = wd(10, 'Tinku') - 0.35, sits = wd(10, 'sits.'), waits = wd(10, 'waits.'), noth = wd(10, 'Nothing'), hap = wd(10, 'happens.'), hired = wd(10, 'Hired!');
  if (t >= hired - 0.42) return <Hire t={t} a={hired - 0.42} hired={hired} />;
  const ev = wd(10, 'Everybody') + 0.02;
  if (t >= ev && t < noth - 0.14) { // the reaction: two faces, one eye each
    const w = pr(t, ev + 0.06, ev + 0.24);
    return <g><Paint /><Set id="room" blur={1} v={breathe(t, push(t, ev, noth, {cx: 960, cy: 540, z: 1.04}, {cx: 960, cy: 520, z: 1.12}))}><Kid t={t} id="hug" x={640} y={1510} gh={1330} mood="worry" wink={w} lx={0.5} ly={-1} seed={0.8} lean={-1.5 + sn(t, 0.13) * 0.25} held={<Hugged kind="box" />} /><Kid t={t} id="glad" x={1300} y={1640} gh={1330} mood="worry" wink={w} lx={-0.5} ly={-1} seed={0.2} lean={1.5 + sn(t, 0.15) * 0.25} /><Duck t={t * 0.2} x={985} y={1080} s={2.2} /></Set></g>;
  }
  if (t >= tin) {
    const y = mix(-150, ROOF_Y + 8, eio(cl((t - tin) / (ev - 0.03 - tin)))), w = pr(t, sits, sits + 0.3) * (1 - pr(t, hap + 0.35, hap + 0.5)), lf = cl((t - waits - 0.1) / (hap + 0.15 - waits - 0.1));
    return (
      <Room t={t} v={push(t, tin, waits + 0.6, {cx: 1060, cy: 400, z: 1.1}, {cx: 1130, cy: 300, z: 1.3})} naina={{mood: 'worry', wink: w, ly: -0.9}} ayaan={{mood: 'worry', wink: w, ly: -0.9}} tub={<Duck t={t * 0.2} x={70} y={-196} s={0.8} />} back={<RoomRain t={t} a={tin - 1} b={waits} roof={false} />}>
        <Roof t={t} kind="glass" behind={<Tester t={t} a={tin - 1} b={waits + 0.1} y={150} />} />
        <Tinku t={t * 0.4} x={TUB} y={y} s={0.92} mood={t > hap + 0.3 ? 'joy' : 'shock'} legs={y < ROOF_Y - 24 ? 'fly' : 'sit'} l={[-88, -120]} r={[88, -120]} ly={0.9} />
        <Beam /><RoomRain t={t} a={tin - 1} b={waits} />
        <Leaf x={TUB - 170 + sn(t, 1.3) * 60 * (1 - lf)} y={mix(-200, 200, lf)} a={sn(t, 1.1) * 40 * (1 - lf)} />
      </Room>
    );
  }
  if (t >= it) return (
    <g><Paint /><Up t={t} kind="glass" v={breathe(t, push(t, it, tin, WIDE, {cx: 960, cy: 520, z: 1.08}))} etch="transparent" at={tr - 0.08} rain={pr(t, rain, rain + 0.3)}
      behind={<><Hornbill t={t} x={mix(300, 1560, (t - it) / (tin - it))} y={360} s={1.5} mood="happy2" /><Hornbill t={t} x={mix(60, 1240, (t - it) / (tin - it))} y={600} s={1.1} seed={0.4} /></>} /></g>
  );
  const f = pr(t, wd(10, 'saw'), wd(10, 'saw') + 0.3);
  return (
    <g><Paint /><Set id="room" v={breathe(t, push(t, no - 0.2, come, {cx: 1010, cy: 600, z: 1.18}, {cx: 1180, cy: 660, z: 1.6}))}>
      <Kid t={t} id="glad" x={1560} y={FLOOR} gh={600} mood={f > 0.5 ? 'shock' : 'worry'} was="worry" since={wd(10, 'saw') + 0.1} lx={f > 0.3 ? -0.9 : sn(t, 1.6) > 0 ? -0.9 : 0.8} ly={0.1} />
      <Kid t={t} id="box" x={760} y={FLOOR + 10} gh={600} mood={f > 0.5 ? 'shock' : 'calm'} lx={0.9} ly={0.2} />
      <Stool x={1180} y={800} s={1.05} /><Sheet t={t} kind="glass" x={1180} y={788} s={1.3} o={mix(0.1, 1, f)} face={f} mood="happy2" lx={0} wave={f > 0.5 ? 1 : 0} shine={(t - no) / 0.7} />{t > no && <Twinkle x={1270} y={520} r={42 * bump(t, no + 0.1, no + 0.8)} />}
    </Set></g>
  );
};
/** the board gets its stamp; the next scene starts on the same picture */
const Hire: React.FC<{t: number; a: number; hired: number; best?: number}> = ({t, a, hired, best = 1e9}) => (
  <g><Set id="outside" blur={1} v={shake(breathe(t, {cx: 960, cy: 540, z: 1.05}), t, hired + 0.1, 18)}><Paint /><Confetti t={t} a={hired + 0.1} x={1240} y={430} n={70} v={1500} /><Bang t={t} a={hired + 0.1} x={1240} y={430} r={640} n={18} d={0.6} /><Wanted t={t} a={a - 0.3} x={1240} y={430} s={1.15} stamp={hired} />
    {t > best ? <><Kid t={t} id="hug" x={430} y={1200} gh={960} mood="laugh" lx={0} lean={sn(t, 0.9) * 2} held={<Hugged kind="glass" />} />{[0, 1, 2].map((i) => <Twinkle key={i} x={[318, 560, 330][i]} y={[830, 900, 1010][i]} r={26 * Math.max(0, sn(t, 1.1, i * 0.33))} />)}</> : <Kid t={t} id="raise" x={430} y={1200} gh={960} mood="happy" lx={0.6} ly={-0.3} />}
  </Set></g>
);

/* 11 ---- glass for everything */
const S11: React.FC<T> = ({t}) => {
  const so = wd(11, 'So') - 0.12, bonk = wd(11, 'Bonk.'), tow = wd(11, 'towel.') - 0.1, sq = wd(11, 'Squeak.'), so2 = wd(11, 'And') - 0.12, c = [wd(11, 'Clink,'), wd(11, 'clink,', 2), wd(11, 'clink.', 3)], oh = wd(11, 'Oh,') - 0.15, hired = wd(10, 'Hired!');
  if (t < so) return <Hire t={t} a={hired - 0.42} hired={hired} best={L(11) - 0.05} />;
  if (t < tow) {
    const p = pr(t, bonk - 0.3, bonk, ei), lift = t < bonk ? 6 + 15 * (1 - p) : 6 + 4 * bump(t, bonk, bonk + 0.25), pil = popIn(t, wd(11, 'pillow.') - 0.2);
    return (
      <g><Paint /><Set id="room" blur={1} v={shake(breathe(t, push(t, so, bonk, WIDE, {cx: 840, cy: 600, z: 1.16})), t, bonk, 24)}>
        <g stroke={LINE} strokeWidth={7} strokeLinejoin="round"><path d="M1716 1000V1090H1772V1000M196 1000V1090H256V1000" fill="#97592a" /><path d="M176 480Q176 414 236 414Q296 414 296 480V1010H176Z" fill="url(#gWood)" /><path d="M200 500Q200 446 236 446T272 500V980" fill="none" stroke="#97592a" strokeWidth={5} opacity={0.6} /><path d="M1700 706Q1700 670 1748 670T1796 706V1010H1700Z" fill="url(#gWood)" /><path d="M296 806Q900 786 1700 806V950H296Z" fill="#fffaf0" /><path d="M330 836Q520 822 700 836M420 890Q600 874 800 892" fill="none" stroke="#d9cbb4" strokeWidth={6} strokeLinecap="round" /><path d="M900 800Q1300 786 1712 802L1716 980Q1310 1012 884 976Z" fill="#f0705a" /><path d="M900 800Q1300 786 1712 802L1713 838Q1300 822 897 836Z" fill="#ffd9cf" strokeWidth={5} /><path d="M1010 850Q1000 910 1014 966M1220 850Q1234 910 1216 976M1440 850Q1428 910 1446 978M1610 850Q1622 910 1606 970" fill="none" stroke="#c9503c" strokeWidth={6} strokeLinecap="round" /><path d="M276 950H1720V1010H276Z" fill="#b8743a" /><path d="M290 964H1706" stroke="#e3a864" strokeWidth={6} /></g>
        <Lying t={t} x={1385} y={812} s={1.85} a={lift} ouch={t > bonk ? 1 : 0} />
        <g transform={`translate(420 800) scale(${pil})`}><path d="M-140 -10Q-160 -50 -136 -96Q0 -120 136 -96Q160 -50 140 -10Q0 6 -140 -10Z" fill="#c9eefb" fillOpacity={0.72} stroke="#2f7fa3" strokeWidth={7} strokeLinejoin="round" /><path d="M-110 -80Q-30 -96 40 -92M-116 -60L-108 -34" stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" /></g>
        <Bang t={t} a={bonk} x={430} y={620} r={260} />{t > bonk && [0, 1, 2].map((i) => <Twinkle key={i} x={400 + Math.cos(t * 5 + i * 2.1) * 190} y={440 + Math.sin(t * 5 + i * 2.1) * 34} r={34} c="#ffd23a" />)}
      </Set></g>
    );
  }
  if (t < so2) {
    const rub = t > sq - 0.25 ? sn(t, 0.34) : 0;
    return (
      <g><Paint /><Set id="nook" blur={1} v={breathe(t, {cx: 960, cy: 540, z: 1.05})}>
        <Kid t={t} id="hug" x={960} y={1500} gh={1560} mood={t > sq ? 'sour' : 'happy2'} was="happy2" since={sq} lx={t > sq ? 0 : 0.6} lean={rub * 2} over={<Wetness t={t} />} held={<g transform={`translate(${rub * 15} 0) rotate(${rub * 5} 105 270)`}><Hugged kind="glass" /></g>} />
        {t > sq - 0.1 && [-1, 1].map((d) => <g key={d} transform={`translate(${960 + d * 330} 830)`} stroke="#fff" strokeWidth={13} strokeLinecap="round">{[-30, 0, 30].map((q) => <path key={q} d={`M${d * (10 + Math.abs(rub) * 20)} ${q}L${d * (66 + Math.abs(rub) * 30)} ${q * 1.7}`} />)}</g>)}
      </Set></g>
    );
  }
  if (t < oh) {
    const foot = (d: number, i: number) => { const up = d < 0 ? Math.max(bump(t, c[0] - 0.24, c[0]), bump(t, c[2] - 0.24, c[2])) : bump(t, c[1] - 0.24, c[1]); return (
      <g transform={`translate(${960 + d * 210} ${900 - up * 90}) rotate(${d * -up * 12})`} strokeLinejoin="round" key={i}><g transform={`scale(${d} 1)`}><path d="M-70 -900V34Q-70 60 -46 60H160Q196 58 192 32Q180 -26 72 -52V-900Z" fill="#cf8a5a" stroke={LINE} strokeWidth={7} /><path d="M-66 -900V30Q-66 54 -44 56H-20Q-36 20 -34 -60V-900Z" fill="#a9623c" opacity={0.45} /><path d="M128 14q6 12 2 24M150 20q6 10 2 20M170 28q4 6 2 12" fill="none" stroke={LINE} strokeWidth={5} strokeLinecap="round" /><path d="M-96 -420H98V-76Q216 -46 224 36Q226 86 180 88H-62Q-96 86 -96 46Z" fill="#c9eefb" fillOpacity={0.3} stroke="#2f7fa3" strokeWidth={9} /><path d="M-104 -424H106V-384H-104Z" fill="#d9f6ff" fillOpacity={0.75} stroke="#2f7fa3" strokeWidth={7} /><path d="M-74 -360V10" stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={0.9} /><path d="M-46 -360V-190M150 -26Q186 -4 196 26" stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.85} /></g></g>); };
    return (
      <g><Paint /><Set id="room" blur={1} v={breathe(t, {cx: 960, cy: 560, z: 1.05})}><Table y={900} />
        {[-1, 1].map(foot)}<path d="M640 -60H1280V330Q1160 350 1046 330L960 200L874 330Q760 350 640 330Z" fill="#35588f" stroke={LINE} strokeWidth={7} /><path d="M648 296Q760 318 866 300M1054 300Q1160 318 1272 296M960 -60V190" fill="none" stroke="#234069" strokeWidth={6} /><path d="M700 -60V250M1210 -60V250" stroke="#5178b4" strokeWidth={14} opacity={0.5} />
        {c.map((q, i) => <g key={i}><Bang t={t} a={q} x={i === 1 ? 1280 : 640} y={960} r={170} c="#ffffff" />{t > q && <Note x={[380, 1520, 470][i]} y={[520, 480, 260][i] - (t - q) * 130} s={2.1 * popIn(t, q, 0.25)} c={['#e4583f', '#2f8f6b', '#b0569b'][i]} a={sn(t, 0.8) * 9} />}</g>)}
      </Set></g>
    );
  }
  return (
    <g><Paint /><Set id="room" v={breathe(t, push(t, oh, LE(11) + 0.5, {cx: 1060, cy: 620, z: 1.3}, {cx: 1060, cy: 600, z: 1.42}))}>
      <Kid t={t} id="hug" x={900} y={FLOOR} gh={620} held={<Hugged kind="glass" />} mood="worry" lx={0.7} ly={-0.2} lean={sn(t, 0.25) * 1.2} over={<g><circle cx={68} cy={70} r={0} /><path d="M52 60Q42 26 74 30Q92 14 104 40" fill="none" stroke="#ff8b7a" strokeWidth={0} /></g>} />
      <Kid t={t} id="glad" x={1370} y={FLOOR} gh={620} mood="sour" was="calm" since={oh} lx={-0.9} ly={0.3} lean={-1.5} />
      <Tinku t={t} x={1130} y={FLOOR} s={0.85} mood="joy" lx={-0.3} l={[-18, -112]} />
    </Set></g>
  );
};

/* 12 ---- no material is best at everything */
const Crown: React.FC<{x: number; y: number; a?: number}> = ({x, y, a = 0}) => <path transform={`translate(${x} ${y}) rotate(${a})`} d="M-70 0L-84 -84L-36 -44L0 -104L36 -44L84 -84L70 0Z" fill="url(#gBrass)" stroke={LINE} strokeWidth={7} strokeLinejoin="round" />;
const S12: React.FC<T> = ({t}) => {
  const no = wd(12, 'No'), best = wd(12, 'best'), ev = wd(12, 'everything.'), first = wd(12, 'First') - 0.12, job = wd(12, 'job'), then = wd(12, 'Then'), prop = wd(12, 'properties.');
  const X = [390, 780, 1170, 1560], K4: Mat[] = ['cloth', 'steel', 'frost', 'glass'];
  const hop = kf(t, [[no, X[3]], [best - 0.1, X[3]], [best + 0.25, X[2]], [ev, X[1]], [ev + 0.4, X[0]], [first, X[0]], [first + 0.5, 2300]], eio), hy = 440 - 130 * Math.abs(Math.sin(((hop - X[0]) / 390) * Math.PI));
  const card = kf(t, [[first, 2150], [job, 1560], [then, 1560], [then + 0.22, 1170], [then + 0.44, 1170], [then + 0.62, 780], [then + 0.8, 780], [prop, 390]], eio), fit = t > prop, up = 1 - pr(t, first, first + 0.4) * 0;
  
  return (
    <g><Paint /><Set id="nook" blur={1} v={breathe(t, push(t, first, LE(12), {cx: 960, cy: 540, z: 1.04}, {cx: 940, cy: 540, z: 1.06}))}><Table y={870} />
      {fit && <Rays x={X[0]} y={640} c="#fff2a8" o={0.45} a={t * 14} n={12} r={1500} />}
      {X.map((x, i) => { const near = t > first + 0.3 && Math.abs(card - x) < 60 && !(i === 0), under = Math.abs(hop - x) < 70 && t < first; return <Sheet key={i} t={t} kind={K4[i]} x={x} y={960 - (i === 0 && fit ? 50 * Math.abs(Math.sin((t - prop) * 7)) : 0)} s={1.5} a={near ? Math.sin(t * 22) * 4 : 0} mood={i === 0 && fit ? 'laugh' : under ? 'happy' : near ? 'worry' : 'calm'} lx={cl(((t < first ? hop : card) - x) / 400, -1, 1)} ly={-0.6} seed={i * 0.6} />; })}
      {t < first + 0.6 && <Crown x={hop} y={hy + 190} a={sn(t, 0.7) * 8} />}
      {t > first && <g transform={`translate(${card} ${300 + (fit ? 0 : sn(t, 1.2) * 8)}) scale(${1 + 0.16 * bump(t, prop, prop + 0.35)}) rotate(${sn(t, 2) * 3})`} strokeLinejoin="round"><rect x={-150} y={-165} width={300} height={330} rx={22} fill="#fffaec" stroke={fit ? '#2f8f6b' : LINE} strokeWidth={fit ? 16 : 8} /><rect x={-122} y={-138} width={244} height={276} rx={14} fill="#bfe8f8" stroke={LINE} strokeWidth={4} /><Tinku t={t} x={0} y={128} s={0.98} mood="sad" tail={0.6} hold={<>{[...Array(7)].map((_, i) => { const p = (t * 1.1 + rnd(i)) % 1; return <Drop key={i} x={-74 + i * 25} y={-190 + p * 190} r={9} />; })}</>} /></g>}
      {t > then && t < prop && [2, 1].map((i, k) => <g key={i} />)}
    </Set></g>
  );
};

/* 13 ---- everybody gets a job */
const S13: React.FC<T> = ({t}) => {
  const cl0 = wd(13, 'Cloth') - 0.12, tow = wd(13, 'towel.'), st = wd(13, 'Steel') - 0.12, ket = wd(13, 'kettle.'), fr = wd(13, 'Frosted') - 0.12, win = wd(13, 'window.'), and = wd(13, 'And') - 0.12;
  if (t >= fr) {
    const pane = pr(t, fr + 0.3, win - 0.15, eio), close = t >= and;
    return (
      <g><Paint /><Set id="nook" v={breathe(t, close ? {cx: 1010, cy: 510, z: 1.08} : push(t, fr, win, WIDE, {cx: 960, cy: 480, z: 1.12}))}>
        <clipPath id="win"><rect x={594} y={78} width={732} height={718} /></clipPath>
        <g clipPath="url(#win)">
          <g transform={`translate(0 ${-760 * (1 - pane)})`}><Pic id="nook_blur" x={-96} y={-54} w={2112} /><rect x={594} y={78} width={732} height={718} fill="#eef7fb" opacity={0.6} /><g filter="url(#fog)">{pane >= 1 && <PinkBlur t={t} o={pr(t, win - 0.1, win + 0.3)} />}</g><rect x={594} y={78} width={732} height={718} fill="#f6fbfd" opacity={0.22} />{[...Array(120)].map((_, i) => <circle key={i} cx={600 + rnd(i) * 720} cy={84 + rnd(i * 5) * 706} r={1.5 + rnd(i * 3) * 3} fill="#fff" opacity={0.85} />)}<path d="M594 790H1326" stroke="#9cc6d8" strokeWidth={10} /></g>
        </g>
        {t > win && [...Array(9)].map((_, i) => { const p = (t * 0.3 + rnd(i)) % 1; return <g key={i} transform={`translate(${620 + rnd(i * 3) * 700 + sn(t, 2, rnd(i)) * 14} ${780 - p * 640})`} opacity={Math.sin(p * Math.PI)}><circle r={12 + rnd(i * 5) * 20} fill="#fff" fillOpacity={0.3} stroke="#7dbfdc" strokeWidth={4} /><path d="M-7 -7q3 -5 8 -5" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" /></g>; })}
        {t > win && [0, 1, 2].map((i) => { const p = ((t - win) * 0.42 + i * 0.33) % 1; return <Note key={i} x={1380 + i * 60 + sn(t, 1.3, i * 0.3) * 24} y={620 - p * 470} s={1.7 * Math.sin(p * Math.PI)} c={['#e4583f', '#2f8f6b', '#b0569b'][i]} />; })}
        {close && <Kid t={t} id="glad" x={430} y={1480} gh={1160} mood="laugh" was="calm" since={and + 0.3} lx={0} seed={0.2} />}
        {close && <Kid t={t} id="hug" x={1600} y={1420} gh={1060} held={<Hugged kind="towel" />} mood="happy2" was="calm" since={and + 0.5} lx={-0.4} seed={0.7} />}
      </Set></g>
    );
  }
  if (t >= st) return (
    <g><Paint /><Set id="nook" blur={1} v={breathe(t, push(t, st, fr, WIDE, {cx: 960, cy: 600, z: 1.16}))}><Table y={840} />
      {t < ket - 0.2 ? <Sheet t={t} kind="steel" x={960} y={930} s={2} mood="happy2" shine={(t - st) / 0.5} a={360 * ei(cl((t - ket + 0.55) / 0.35))} /> : <><Kettle t={t} x={960} y={930} s={2 * (0.6 + 0.4 * popIn(t, ket - 0.2, 0.3))} mood="happy" tilt={sn(t, 0.18) * 1.5} /><Puff t={t} a={ket - 0.22} x={960} y={720} w={260} h={170} /></>}
      <Cup t={t} x={1500} y={970} s={0.75} />
    </Set></g>
  );
  if (t >= cl0) {
    const on = popIn(t, tow - 0.2, 0.35), rub = t > tow && t < tow + 0.6 ? Math.sin(t * 40) * 6 : 0;
    return (
      <g><Paint /><Set id="nook" blur={1} v={breathe(t, push(t, cl0, st, WIDE, {cx: 960, cy: 600, z: 1.18}))}><Table y={860} /><Puddle t={t} x={960} y={960} s={1.1} k={1 - 0.6 * on} />
        <g transform={`translate(${rub} 0)`}><Tinku t={t} x={960} y={950} s={2} mood={on > 0.5 ? 'bliss' : 'sad'} tail={on > 0.5 ? 0 : 1} hold={on < 0.5 ? <>{[...Array(8)].map((_, i) => { const p = (t * 1.1 + rnd(i)) % 1; return <Drop key={i} x={-74 + i * 22} y={-200 + p * 200} r={8} />; })}</> : <g strokeLinejoin="round"><path d="M-96 -112Q0 -84 96 -112L120 2Q0 26 -120 2Z" fill="url(#gCheck)" stroke={LINE} strokeWidth={5} /><path d="M-96 -112Q0 -84 96 -112L120 2Q0 26 -120 2Z" fill="url(#gFold)" /></g>} hat={on > 0.5 && <g strokeLinejoin="round"><path d="M-66 -8Q-76 -72 0 -78Q76 -72 66 -8Q40 -40 0 -40T-66 -8Z" fill="url(#gCheck)" /><path d="M10 -76Q50 -116 60 -80Q40 -66 10 -76Z" fill="#f0705a" /></g>} /></g>
      </Set></g>
    );
  }
  return (
    <g><Paint /><Set id="room" v={breathe(t, {cx: 1030, cy: 640, z: 1.22})}>{SEAT.map((x, i) => <g key={i}><Stool x={x + 60} y={800} s={0.98} /><Sheet t={t} kind={(['cloth', 'steel', 'frost', 'glass'] as Mat[])[i]} x={x + 60} y={790 - 60 * Math.abs(Math.sin((t - L(13)) * 6 + i * 0.8))} s={1.12} mood="laugh" wave={1} seed={i} /></g>)}</Set><Confetti t={t} a={wd(13, 'job.') - 0.3} x={960} y={200} n={50} v={900} /></g>
  );
};
/** only a colour, never a person: rosy steam and bubbles before the pane is down */
const PinkBlur: React.FC<{t: number; o: number}> = ({t, o}) => <g opacity={o} transform={`translate(${960 + sn(t, 1.6) * 46} ${600 - Math.abs(sn(t, 0.8)) * 26}) rotate(${sn(t, 1.6) * 7})`}><path d="M-190 190C-230 20 -120 -20 -96 -110C-60 -210 80 -210 104 -100C124 -10 230 30 190 190Z" fill="#ff7fa4" /><circle cx={250} cy={130} r={52} fill="#ffcf3a" /></g>;

/* 14, 15 ---- which jar? */
const JX = [400, 1040, 1500], CHEF = <g strokeLinejoin="round"><path d="M-52 -44V-86Q-92 -94 -78 -132Q-58 -160 -32 -142Q0 -176 32 -142Q62 -160 78 -132Q92 -94 52 -86V-44Q0 -30 -52 -44Z" fill="#fffdf8" /><path d="M-52 -62Q0 -48 52 -62" fill="none" strokeWidth={4} /></g>;
const Jars: React.FC<{t: number; tap?: number[]; glow?: number; pull?: number}> = ({t, tap = [-9, -9, -9], glow = 0, pull = 0}) => <g>{glow > 0 && <><Glow x={JX[2]} y={740} r={420 * glow} c="#fff2a8" /><Rays x={JX[2]} y={720} c="#fff2a8" o={0.4 * glow} a={t * 14} n={12} r={1500} /></>}{JX.map((x, i) => <Jar key={i} t={t} kind={(['tin', 'frost', 'glass'] as const)[i]} x={x} y={940 - (i === 2 ? glow * 26 : 0)} s={1.42 + (i === 2 ? glow * 0.12 : 0)} spice={['#c9402c', '#c9402c', '#f2a81d'][i]} a={ring(t, tap[i], 5, 6) * 5 + (i === 1 ? pull : 0)} />)}</g>;
const Ladle: React.FC<{a: P; b: P}> = ({a, b}) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), g = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI; return <g transform={`translate(${a[0]} ${a[1]}) rotate(${g})`} stroke={LINE} strokeWidth={5} strokeLinejoin="round"><rect x={-44} y={-9} width={d + 20} height={18} rx={9} fill="url(#gWood)" /><ellipse cx={d - 8} rx={36} ry={27} fill="#d79a5b" /><ellipse cx={d - 6} rx={23} ry={16} fill="#b8743a" stroke="none" /><circle r={25} fill="url(#gTan)" strokeWidth={6} /></g>; };
const S14: React.FC<T> = ({t}) => {
  const see = wd(14, 'see'), op = wd(14, 'opening'), which = wd(14, 'Which', 2), end = LE(14), tap = [end + 0.45, end + 0.95, end + 1.45], i = t < tap[0] - 0.2 ? -1 : t < tap[1] - 0.2 ? 0 : t < tap[2] - 0.2 ? 1 : 2;
  const reach = wd(14, 'without'), lid = wd(14, 'lid.'), near = t > see && t < reach, pull = t >= reach && t < lid ? 1 : 0; void op;
  const cam = t < which ? push(t, L(14), see + 1, {cx: 960, cy: 520, z: 1.05}, {cx: 960, cy: 600, z: 1.16}) : push(t, which, end, {cx: 960, cy: 600, z: 1.16}, {cx: 960, cy: 560, z: 1.06});
  const lk = i >= 0 ? (i - 1) * 0.9 : near ? sn(t, 1.4) : 0;
  return (
    <g><Paint /><Set id="nook" v={breathe(t, cam)}><Table y={850} />
      <Jars t={t} tap={tap} pull={pull ? Math.sin(t * 46) * 2.2 : 0} />
      <Tinku t={t} x={715} y={870} s={1.7} shut={pull} mood={pull ? 'guilty' : t > lid && t < which ? 'sad' : 'calm'} hat={CHEF} lx={lk} ly={near || i >= 0 ? 0.6 : 0} tilt={near ? sn(t, 1.4) * 8 : pull ? -9 + Math.sin(t * 46) * 2 : 0} tail={0.6} r={pull ? [124 + Math.sin(t * 46) * 2, -206] : i > 0 ? [90, -100] : [46, -34]} l={i === 0 ? [-90, -100] : [-46, -34]} />
      {i >= 0 && <Ladle a={i === 0 ? [715 - 90 * 1.7, 870 - 100 * 1.7] : [715 + 90 * 1.7, 870 - 100 * 1.7]} b={[i === 0 ? JX[0] + 118 : JX[i] - 118, 720 + 60 * (1 - pr(t, tap[i] - 0.18, tap[i], ei)) + Math.abs(ring(t, tap[i], 3, 6)) * -36]} />}
      {tap.map((q, k) => <Bang key={k} t={t} a={q} x={k === 0 ? JX[0] + 118 : JX[k] - 118} y={720} r={90} />)}
    </Set></g>
  );
};
const S15: React.FC<T> = ({t}) => {
  const g = wd(15, 'Transparent!'), ins = wd(15, 'insoluble,') - 0.2, we = wd(15, 'We') - 0.1, les = wd(15, 'lesson.');
  if (t < ins) return <g><Paint /><Set id="nook" v={breathe(t, push(t, g - 0.2, ins, {cx: 960, cy: 560, z: 1.06}, {cx: 1075, cy: 590, z: 1.2}))}><Table y={850} /><Jars t={t} glow={popIn(t, g - 0.05)} /><Tinku t={t} x={715} y={870} s={1.7} mood="joy" hat={CHEF} lx={0.9} l={[-90, -170]} r={[90, -170]} tail={0.6} />{t > g && <Sparks t={t} n={12} x={1260} y={440} w={380} h={460} r={26} c="#ffffff" />}</Set></g>;
  const s = cl((t - ins - 0.35) / 1.8);
  return (
    <g><Paint /><Set id="nook" blur={1} v={breathe(t, push(t, ins, LE(15) + 0.4, WIDE, {cx: 960, cy: 580, z: 1.12}))}><Table y={850} />
      <Bowl x={1310} y={990}><Jar t={t} kind="glass" x={0} y={-60} s={1.45} spice="#f2a81d" /></Bowl>
      <Bowl x={610} y={990}><g transform={`translate(0 -60)`}><g opacity={1 - cl(s * 1.6 - 0.6)} transform={`scale(${1 + s * 0.35} ${1 - s * 0.7})`}><path d="M-145 0V-330Q-145 -368 -110 -368H110Q145 -368 145 -330V0Z" fill="#ffe3ee" stroke="#c9668b" strokeWidth={8} strokeLinejoin="round" /><path d="M-124 -368H124V-430H-124Z" fill="#ffc3d8" stroke="#c9668b" strokeWidth={8} strokeLinejoin="round" /><g transform="translate(0 -190)"><Face t={t} r={110} mood={s < 0.1 ? 'happy2' : 'worry'} skin="#ffe3ee" ink={NAVY} /></g></g>{s > 0.1 && [...Array(9)].map((_, i) => { const p = (t * 0.9 + rnd(i)) % 1; return <rect key={i} x={(rnd(i * 3) - 0.5) * 280} y={-160 * (1 - s) + p * 60 - 40} width={13} height={13} rx={3} fill="#fff" stroke="#c9668b" strokeWidth={3} opacity={1 - p} />; })}</g></Bowl>
      <Tinku t={t} x={960} y={880 + 200 * (1 - popIn(t, we - 0.1, 0.35))} s={1.6} mood={t < we + 0.5 ? 'sly' : 'guilty'} lx={t < les ? -0.9 : 0} hat={CHEF} tongue={t > we && t < les ? 0.5 + 0.4 * sn(t, 0.4) : 0} tail={0} l={t < les ? [-110, -60] : [-18, -112]} />
    </Set></g>
  );
};
const Bowl: React.FC<{x: number; y: number; children: any}> = ({x, y, children}) => <g transform={`translate(${x} ${y})`} strokeLinejoin="round"><ellipse cy={4} rx={260} ry={22} fill={LINE} opacity={0.2} /><ellipse cy={-150} rx={290} ry={44} fill="#e8f7fd" stroke="#3f8fb0" strokeWidth={6} />{children}<path d="M-284 -140Q-250 -100 0 -96T284 -140C276 -40 200 0 130 0H-130C-200 0 -276 -40 -284 -140Z" fill="#8fd3f0" fillOpacity={0.72} /><path d="M-290 -150C-290 -40 -200 0 -130 0H130C200 0 290 -40 290 -150" fill="none" stroke="#3f8fb0" strokeWidth={8} strokeLinecap="round" /><path d="M-256 -110Q-236 -40 -176 -26" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" /></g>;

/* 16 ---- six o'clock */
const S16: React.FC<T> = ({t}) => {
  const a = L(16) - 0.32, down = wd(16, 'Down') - 0.45, the = wd(16, 'The', 2) - 0.12, two = wd(16, 'Two') - 0.25, tin = wd(16, 'Tinku,'), sit = wd(16, 'sitting.');
  if (t < down) return <g><Paint /><Set id="outside" blur={1} wash="#ffc78a" o={0.16} v={breathe(t, WIDE)}><Clock t={t} x={960} y={610} s={2.05 + 0.1 * bump(t, wd(16, "o'clock."), wd(16, "o'clock.") + 0.4)} h={kf(t, [[a, 5.86], [wd(16, 'Six') + 0.05, 6]], ei)} /><Tinku t={t} x={960} y={312} s={0.95} mood="calm" ly={0.9} /></Set></g>;
  if (t < the) return <g><Paint /><Set id="outside" wash="#9db4ee" o={0.24} v={breathe(t, push(t, down, the, {cx: 960, cy: 420, z: 1.3}, WIDE))}><g style={{filter: 'hue-rotate(-140deg) saturate(.8)'}}><OutRoof t={t} /></g>{[...Array(22)].map((_, i) => { const p = (t * 2.2 + rnd(i)) % 1, X = 360 + i * 57; return <g key={i} opacity={1 - p}><path d={`M${X} ${255 - 60 * (1 - ((X - 960) / 620) ** 2) + 20}q-14 -${26 * p} -22 -${10 * p}M${X} ${255 - 60 * (1 - ((X - 960) / 620) ** 2) + 20}q14 -${26 * p} 22 -${10 * p}`} stroke="#fff" strokeWidth={5} fill="none" /></g>; })}<Glow x={955} y={600} r={240} c="#ffe08a" o={0.8} /><Glow x={1300} y={600} r={170} c="#ffe08a" o={0.8} /></Set><FarRain t={t} o={0.9} n={150} /></g>;
  const land = tin - 0.05, k = t < sit - 0.5 ? 1 : 1;
  const drop = pr(t, land - 0.25, land + 0.05, ei), sq = 1 - 0.28 * bump(t, land + 0.02, land + 0.35) - 0.1 * bump(t, sit, sit + 0.3);
  void k;
  return (
    <g><Paint /><Up t={t} kind="glass" wash={0.2} rain={0.95} v={breathe(t, shake(push(t, the, LE(16), WIDE, {cx: 960, cy: 510, z: 1.08}), t, land + 0.02, 10))} front={<Feet t={t} y={1010} />}
      behind={<><Hornbill t={t} x={mix(-100, 1500, cl((t - two) / 2.6))} y={250} s={1.1} mood="happy2" /><Hornbill t={t} x={mix(2050, 420, cl((t - two) / 2.6))} y={735} s={1} flip seed={0.4} mood="happy2" /></>}
      on={t > land - 0.25 && <Below t={t} x={960} y={mix(-260, 440, drop)} s={1.55} k={sq} />} /></g>
  );
};

/* 17 ---- the sugar again */
const S17: React.FC<T> = ({t}) => {
  const a = L(17) - 0.32, goes = wd(17, 'goes,'), dis = wd(17, 'disappears.'), and = wd(17, 'And', 3) - 0.12, nob = wd(17, 'nobody'), it = wd(17, 'it.', 3), card = LE(17) + 0.5;
  if (t < and) {
    const inn = t > goes, g = cl((t - goes - 0.25) / (dis + 0.35 - goes - 0.25));
    return (
      <g><Paint /><Set id="nook" blur={1} v={breathe(t, push(t, a, and, WIDE, {cx: 960, cy: 600, z: 1.2}))}><Table y={840} />
        <Kettle t={t} x={400} y={900} s={1.15} mood="happy" />
        <Cup t={t} x={1040} y={960} s={1.75}>{inn && g < 1 && <><clipPath id="tea"><rect x={-150} y={-420} width={300} height={214} /></clipPath><g clipPath="url(#tea)"><Cube t={t} x={sn(t, 1.2) * 10} y={mix(-250, -190, g)} s={0.6} mood={g < 0.3 ? 'happy2' : 'laugh'} gone={g} a={sn(t, 1.4) * 8} /></g></>}{inn && <ellipse cy={-212} rx={40 + ((t - goes) * 120) % 100} ry={7 + ((t - goes) * 20) % 17} fill="none" stroke="#f0b27a" strokeWidth={5} opacity={0.8 * (1 - (((t - goes) * 1.2) % 1))} />}</Cup>
        {!inn && <Cube t={t} x={kf(t, [[a, 1560], [wd(17, 'Into') - 0.1, 1560], [goes, 1040]], eio)} y={kf(t, [[a, 800], [wd(17, 'Into') - 0.1, 800], [wd(17, 'tea'), 330], [goes, 560]], eio)} s={1.05} mood="happy" a={kf(t, [[wd(17, 'Into'), 0], [goes, 360]])} lx={-0.8} />}
        <Splash t={t} a={goes} x={945} y={580} n={5} v={400} to={-0.7} c="#d98a4b" /><Splash t={t} a={goes} x={1135} y={580} n={5} v={400} to={0.7} c="#d98a4b" />
        {t < wd(17, 'Into') && <g transform="translate(1560 930)"><ellipse cy={4} rx={110} ry={12} fill={LINE} opacity={0.2} /><ellipse cy={-50} rx={120} ry={16} fill="#e9dcc8" stroke={LINE} strokeWidth={6} /><path d="M-120 -50C-112 -6 -70 0 -50 0H50C70 0 112 -6 120 -50Q0 -20 -120 -50Z" fill="#fffaf0" stroke={LINE} strokeWidth={6} strokeLinejoin="round" /></g>}
      </Set></g>
    );
  }
  const guilty = t > nob + 0.25;
  return (
    <g><Paint /><Set id="room" v={breathe(t, push(t, and, it + 0.3, {cx: 1010, cy: 570, z: 1.14}, {cx: 1140, cy: 690, z: 1.5}))}>
      <Roof t={t} kind="glass" /><Beam />
      <Kid t={t} id="glad" x={1530} y={FLOOR} gh={600} mood={guilty ? 'sly' : 'calm'} was="calm" since={nob + 0.25} lx={-0.9} ly={0.7} /><Kid t={t} id="box" x={780} y={FLOOR + 10} gh={600} mood={guilty ? 'sly' : 'calm'} was="calm" since={nob + 0.25} lx={0.95} ly={0.6} />
      <Stool x={1195} y={805} s={1.05} />
      <Tinku t={t} x={1195} y={808} s={1.3} mood={guilty ? 'guilty' : 'bliss'} lx={0} r={guilty ? [mix(70, 60, 0), -70] : [92, -94]} l={guilty && t > it ? [-60, -10] : [-46, -34]} face={<>{[...Array(9)].map((_, i) => <circle key={i} cx={-20 + i * 5} cy={34 + Math.sin(i) * 9} r={3.6} fill="#fff" stroke="#d9b7a0" strokeWidth={1} />)}</>} hold={<g transform={guilty ? 'translate(74 -72) rotate(24)' : 'translate(26 -120) rotate(110)'}><Spoon x={0} y={guilty ? -54 : 0} a={guilty ? 180 : 0} s={0.36} heap={guilty ? 0 : 1} /></g>} />
    </Set>
    {t > card && <><Tray t={t} a={card} /></>}
    </g>
  );
};
/** the last picture: the tea tray, turned to us, with the two questions on its paper */
const Tray: React.FC<{t: number; a: number}> = ({t, a}) => {
  const k = pr(t, a, a + 0.55, back), one = popIn(t, a + 0.35), two = popIn(t, a + 0.7);
  return (
    <g><rect width={1920} height={1080} fill="#fff1cf" opacity={0.5 * cl((t - a) / 0.4)} />
      <g transform={`translate(0 ${(1 - k) * 1150})`} strokeLinejoin="round">
        {[-1, 1].map((d) => <path key={d} d={`M${960 + d * 790} 400q${d * 120} 0 ${d * 120} 140t${d * -120} 140`} fill="none" stroke={LINE} strokeWidth={46} />)}{[-1, 1].map((d) => <path key={d} d={`M${960 + d * 790} 400q${d * 120} 0 ${d * 120} 140t${d * -120} 140`} fill="none" stroke="#eab84a" strokeWidth={30} />)}
        <rect x={160} y={112} width={1600} height={870} rx={90} fill={LINE} opacity={0.22} /><rect x={160} y={92} width={1600} height={870} rx={90} fill="url(#gWood)" stroke={LINE} strokeWidth={9} /><rect x={196} y={128} width={1528} height={798} rx={64} fill="#b8743a" stroke={LINE} strokeWidth={5} />
        <rect x={226} y={158} width={1468} height={738} rx={48} fill="#fffaec" /><rect x={248} y={180} width={1424} height={694} rx={36} fill="none" stroke="#f0705a" strokeWidth={6} strokeDasharray="4 18" strokeLinecap="round" />
        <g transform={`translate(420 350) scale(${one})`}><path d="M-104 6L0 -92L104 6" fill="none" stroke={LINE} strokeWidth={34} strokeLinecap="round" /><path d="M-104 6L0 -92L104 6" fill="none" stroke={CORAL} strokeWidth={21} strokeLinecap="round" strokeDasharray="34 30" /><path d="M-74 0V92H74V0L0 -68Z" fill="#ffd97a" stroke={LINE} strokeWidth={7} /><path d="M-24 92V34H24V92" fill="#97592a" stroke={LINE} strokeWidth={6} /></g>
        <g opacity={cl(one)} transform={`translate(${(1 - cl(one)) * 40} 0)`}><Txt x={600} y={390} s={118} c={INK} anchor="start">What is the job?</Txt></g>
        <g transform={`translate(0 0)`}><g transform={`translate(352 772) scale(${0.72 * two})`}><Sheet t={t} kind="cloth" x={0} y={0} s={1} limbs={false} mood="happy2" /></g><g transform={`translate(496 772) scale(${0.72 * popIn(t, a + 0.82)})`}><Sheet t={t} kind="steel" x={0} y={0} s={1} limbs={false} mood="happy2" seed={1.3} /></g></g>
        <g opacity={cl(two)} transform={`translate(${(1 - cl(two)) * 40} 0)`}><Txt x={600} y={650} s={104} c={INK} anchor="start">Which properties</Txt><Txt x={600} y={775} s={104} c={INK} anchor="start">does it need?</Txt></g>
        <g transform="translate(1590 0)"><Tinku t={t} x={0} y={918} s={0.8} flip mood={t > a + 2.3 ? 'bliss' : 'guilty'} r={[66, -96]} hold={<Spoon x={68} y={-60} s={0.36} />} /></g>
      </g>
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0}, {C: S1, from: ['#bfe8f8', 960, 520]}, {C: S2, from: ['#ffd97a', 1250, 520]}, {C: S3, from: ['#ffc3d8', 960, 300]}, {C: S4, from: ['#ffb3c9', 1060, 560]}, {C: S5, from: ['#b9c6f5', 1100, 420]},
  {C: S6, from: ['#fff3d3', 1300, 600]}, {C: S7, from: ['#ff9a86', 960, 1000]}, {C: S8, from: ['#dce8f0', 1100, 200]}, {C: S9, from: ['#ffffff', 960, 480]}, {C: S10, k: 'dis'}, {C: S11, k: 'cut'},
  {C: S12, from: ['#d9f4fd', 960, 600]}, {C: S13, from: ['#ffd97a', 420, 600]}, {C: S14, from: ['#ffc3d8', 960, 420]}, {C: S15, k: 'cut'}, {C: S16, from: ['#fff2a8', 960, 600]}, {C: S17, from: ['#ffd9a8', 960, 480]},
];
void Paw;
