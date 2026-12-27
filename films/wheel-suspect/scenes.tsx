// "Who Is Turning the Giant Wheel?"  One scene per line of script.txt. The Sun is in every outdoor shot from the first second.
import React from 'react';
import {Glow, L, LE, Poof, Rays, Shimmer, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {Pop} from './text';
import {
  AGAIN, Deck, Falling, Key, Balloon, Banner, Beam, Bench, Bucket, Bulb, CALM, Card, Cloth, Coal, Corn, Cuffs, Cushion, Cuts, FREEZE, Fan, Flag, Flash, Gull, HAND, Heap, Horn, Iris, Kite, LN, Lamp, Lolly, MILLSTOP, Motor, Nip, Note, POWER, Paint,
  Panels, Person, Ring, Pinwheel, Popcorn, Pot, Ribbon, Rice, Scarf, Set, Shade, Straw, Sun, Switch, Tickets, Water, WHEELSTOP, WR, WX, WY, Wheel, Wind, Windmill, Wire, airT, bump, go, handAt, knob, lin, millA, popIn,
  rim, spot, wheelA, windAt, type Look, type WheelP,
} from './cast';

type T = {t: number};
const hop = (t: number, a: number, d = 0.4, h = 60) => h * bump(t, a, a + d);

/* ---- the fair ---- */
const MX = 1345, MY = 990, MS = 0.74, DISC: P = [MX, MY - 210 * MS];
const FWIRE = `M2080 1010Q1800 1046 1600 1012T${MX + 60} ${MY - 40}`;
const FSUN: P = [500, 185];
const Fair: React.FC<{t: number; v: View; wheel?: Partial<WheelP>; sun?: P | null; sl?: Look; slx?: number; sly?: number; motor?: Look; mlx?: number; mly?: number; blur?: number; gold?: number; behind?: any; notes?: boolean; children?: any; on?: any}> = ({t, v, wheel, sun = FSUN, sl = 'whistle', slx = 0.8, sly = -0.8, motor = 'smile', mlx = 0, mly = 0, blur = 0, gold = POWER(t), behind, notes, children, on}) => {
  const ang = wheel?.ang ?? wheelA(t);
  return (
    <Set id="fair" v={v} blur={blur}>
      <Shimmer t={t} y0={828} y1={895} x0={440} x1={1300} n={22} c="#ffffff" />
      {sun && <Sun t={t} x={sun[0]} y={sun[1]} r={66} look={sl} lx={slx} ly={sly} />}
      {notes && sun && <Note t={t} x={sun[0] + 62} y={sun[1] + 20} s={0.8} n={3} />}
      {behind}
      {/* the belt from the motor to the wheel */}
      <path d={`M${WX + 34} ${WY - 40}L${DISC[0] + 22} ${DISC[1] - 30}M${WX - 34} ${WY + 40}L${DISC[0] - 22} ${DISC[1] + 30}`} stroke={LN} strokeWidth={9} strokeLinecap="round" />
      <Wheel t={t} {...wheel} ang={ang} />
      <Wire t={t} d={FWIRE} w={10} o={gold} from={0} to={gold > 0 ? 1 : 0} />
      <Shade x={MX} y={MY + 2} w={100} />
      <Motor t={t} x={MX} y={MY} s={MS} ang={ang * 9} look={motor} lx={mlx} ly={mly} hum={gold}>{on}</Motor>
      {children}
    </Set>
  );
};

/* 0  Somebody is turning this giant wheel. But nobody is pushing it. So who is doing it? */
const S0: React.FC<T> = ({t}) => {
  const no = wd(0, 'But') - 0.15, who = wd(0, 'So') - 0.1;
  const v = fly(t, [[0, 900, 250, 1.75], [0.5, 900, 270, 1.7], [1.9, 960, 540, 1.03], [no, 960, 540, 1.03], [no + 0.8, 930, 880, 2.1], [who - 0.1, 930, 880, 2.15], [who + 0.75, 960, 540, 1.03]]);
  // a gull looks for the person who pushes, and has to duck when a cabin passes
  const look = kf(t, [[no, 0], [no + 0.5, -1], [no + 0.95, -1], [no + 1.15, 1], [no + 1.6, 1], [who, 0]]);
  return (
    <g><Paint />
      <Fair t={t} v={v} notes wheel={{look: 'sleepy', ly: 0.3}}>
        <Gull t={t} x={930} y={985 - hop(t, who, 0.4, 46)} s={0.62} look={t > who - 0.2 ? 'shock' : 'smile'} lx={t > who - 0.1 ? 0 : look} ly={t > who ? 0 : -0.3} flip={look < 0} />
      </Fair>
    </g>
  );
};

/* 1  This is a case for Inspector Nip ... "Wheel! You are under arrest!" "Me?" yawns the wheel ... The motor turns me. */
const S1: React.FC<T> = ({t}) => {
  const nip = wd(1, 'Nip') - 0.1, crab = wd(1, 'crab'), walk = wd(1, 'walks') - 0.25, all = wd(1, 'arrests'), W = wd(1, 'Wheel') - 0.3, click = wd(1, 'arrest'), me = wd(1, 'Me') - 0.25, yawn = wd(1, 'yawns'), I = wd(1, 'I'), mot = wd(1, 'motor') - 0.15;
  const x = t < nip ? go(t, L(1) - 0.7, nip, 250, 720) : t < walk ? 720 : go(t, walk, W + 0.1, 720, 1330);
  const v = fly(t, [[L(1) - 0.4, 520, 900, 2.1], [nip, 700, 900, 2.1], [crab, 725, 880, 2.55], [walk, 725, 880, 2.5], [all, 1010, 900, 1.95], [W, 1200, 900, 1.95]], 0.6);
  const cuffed = (gx: number) => t > walk + ((gx - 720) / 610) * (W - walk) - 0.05;
  const a0 = 104 - wheelA(click), cg = ((a0 + wheelA(t)) * Math.PI) / 180, cp: P = [WX + Math.cos(cg) * WR, WY + Math.sin(cg) * WR];
  const w = knock(fly(t, [[W, 930, 860, 1.75], [click - 0.1, 930, 850, 1.7], [click + 0.12, 930, 850, 1.75], [me, 950, 640, 1.25]]), t, click, 8);
  const z = fly(t, [[me, 960, 462, 2.9], [yawn, 960, 470, 3.1], [mot, 970, 500, 2.6], [mot + 0.75, 1290, 860, 2.0], [LE(1) + 0.6, 1300, 860, 2.05]]);
  const point = pr(t, mot - 0.1, mot + 0.4, back);
  return (
    <g><Paint />
      <Cuts t={t} list={[
        [0, () => (
          <Fair t={t} v={v} sl="smile" slx={0.6} sly={0.7}>
            {/* everybody */}
            {[[905, 'gull'], [1040, 'bucket'], [1180, 'pot']].map(([gx, k]: any, i) => (
              <g key={k}>
                {k === 'gull' && <Gull t={t} x={gx} y={940 - hop(t, walk + 0.75, 0.3, 26)} s={0.5} look={cuffed(gx) ? 'shock' : 'smile'} lx={-0.8} flip />}
                {k === 'bucket' && <Bucket x={gx} y={942} s={0.62} />}
                {k === 'pot' && <g transform={`translate(${gx} 942)`}><Flag t={t} x={0} y={0} s={0.7} wind={1} c="#7fd8ad" /></g>}
                {cuffed(gx) && <g transform={`translate(${gx} ${940}) scale(${popIn(t, walk + ((gx - 720) / 610) * (W - walk) - 0.05, 0.25)})`}><Cuffs p={[-14, i === 1 ? -92 : -24]} q={[24, i === 1 ? -60 : 2]} r={12} open2={0.4} sag={6} /></g>}
              </g>
            ))}
            {t < nip && <Nip t={t} x={x} y={1046} s={0.62} shadow={false} />}
            {/* a low dune: at first only the hat can be seen */}
            <path d={`M120 1200Q180 ${960} 420 ${948}T800 ${952}Q960 962 1010 1200Z`} transform={`translate(0 ${pr(t, walk, walk + 0.8) * 0})`} fill="#f3d9a0" stroke="#d9b271" strokeWidth={4} /><path d="M230 982Q420 962 620 968M520 1004Q700 990 850 1000" fill="none" stroke="#e2bf80" strokeWidth={5} strokeLinecap="round" />
            {t >= nip && <Nip t={t} x={x} y={kf(t, [[nip, 1046], [nip + 0.22, 985], [walk, 985], [walk + 0.5, 1000]], lin)} up={hop(t, nip, 0.42, 120)} s={0.62} sq={0.25 * bump(t, nip + 0.38, nip + 0.6)} cuffs={t > nip + 0.4} look={t > crab - 0.1 && t < walk ? 'sly' : t < crab ? 'grin' : 'sly'} lx={t > walk ? 0.8 : 0} hat={hop(t, nip + 0.15, 0.5, 34)}
              l={t > crab && t < walk ? [-128, -150 + Math.sin(t * 14) * 14] : undefined} r={t > crab && t < walk ? [128, -150 - Math.sin(t * 14) * 14] : undefined} />}
          </Fair>
        )],
        [W, () => (
          <Fair t={t} v={w} sl="smile" slx={0.6} sly={0.7} wheel={{look: 'sleepy', ly: 0.9, lx: -0.2}}>
            <Nip t={t} x={kf(t, [[W, 800], [W + 0.35, 860]])} y={1000} up={hop(t, click - 0.32, 0.55, 74)} s={0.46} look={t > click ? 'grin' : 'flat'} talk={t < click - 0.1} lx={0.4} ly={-0.9} r={t < click - 0.3 ? [120, -215 + sn(t, 0.4) * 8] : t < click + 0.1 ? [120, -230] : undefined} cuffs={t < click} hat={hop(t, click, 0.4, 24)} />
            {t >= click && <Cuffs p={cp} q={[cp[0] + 6 + sn(t, 1.2) * 7, cp[1] + 54]} r={12} open2={0.6} sag={0} />}
            {t >= click && <Poof t={t} a={click} x={cp[0]} y={cp[1]} r={26} n={7} c="#ffffff" />}
          </Fair>
        )],
        [me, () => (
          <Fair t={t} v={z} sl="smile" slx={0.6} sly={0.7} motor={t > mot + 0.6 ? 'shock' : 'smile'} mlx={-0.7} mly={-0.4} wheel={{look: t > yawn - 0.05 && t < I - 0.1 ? 'yawn' : t < me + 0.75 ? 'talk' : 'sleepy', ly: t > mot ? 0.9 : 0.3, lx: t > mot ? 0.9 : 0, point}}>
            <Nip t={t} x={1130} y={1000} s={0.46} lx={1} ly={-0.4} look="sly" cuffs />
          </Fair>
        )],
      ]} />
    </g>
  );
};

/* ---- the ticket office: the switch is on its wall side, the panels hide behind its sign ---- */
const SW = {x: 800, y: 985, s: 0.95, post: 304}, OSUN: P = [330, 190];
const OP = {x: 446, y: 992, k: 0.42};
const FROMHILL = `M2080 1000Q1700 1050 1300 1016T${SW.x} 975V${SW.y - 330}`, TOFAIR = `M${SW.x - 10} ${SW.y - 330}V975Q500 1060 200 1022T-140 1010`, ROOF = `M960 420V470H870V${SW.y - 370}H${SW.x + 60}`;
const Office: React.FC<{t: number; v: View; sun?: P; sl?: Look; slx?: number; sly?: number; on?: number; sw?: Look; swx?: number; swy?: number; nod?: number; shake?: number; gold?: number; sign?: number; up?: number; shine?: number; joined?: number; panelLook?: Look; behind?: any; children?: any; blur?: number}> = ({t, v, sun = OSUN, sl = 'whistle', slx = 0.8, sly = -0.8, on = 1, sw = 'flat', swx = 0, swy = 0, nod, shake, gold = 1, sign = 0, up = 0, shine = 0, joined = 0, panelLook = 'smile', behind, children, blur}) => (
  <Set id="office" v={v} blur={blur}>
    <Sun t={t} x={sun[0]} y={sun[1]} r={76} look={sl} lx={slx} ly={sly} />
    {behind}
    <Panels t={t} x={960} y={440} s={0.98} n={3} up={up} shine={shine} face={up > 0} look={panelLook} lx={-0.6} ly={-0.5} />
    {/* the sign folds flat on the roof and shows what stood behind it */}
    {sign < 0.97 && <g transform={`translate(0 438) scale(1 ${1 - sign}) translate(0 -438)`}><Tickets x={960} y={438} s={0.98} /></g>}
    <Wire t={t} d={FROMHILL} w={11} o={joined ? 0 : gold} to={joined || !gold ? 0 : 1} />
    {joined > 0 && <Wire t={t} d={ROOF} w={11} to={joined} />}
    <Wire t={t} d={TOFAIR} w={11} o={gold} to={gold > 0 ? 1 : 0} />
    <Shade x={SW.x} y={SW.y} w={70} />
    <Switch t={t} {...SW} on={on} look={sw} lx={swx} ly={swy} nod={nod} shake={shake} />
    {children}
  </Set>
);

/* 2  So he arrests the motor. "Not me" ... So he arrests the switch. "Not me" ... "I only say yes or no." */
const S2: React.FC<T> = ({t}) => {
  const a = wd(2, 'arrests'), m = wd(2, 'motor'), nm = wd(2, 'Not'), I = wd(2, 'I'), el = wd(2, 'electricity'), so = wd(2, 'So', 2) - 0.15, a2 = wd(2, 'arrests', 2), sw = wd(2, 'switch'), nm2 = wd(2, 'Not', 2), yes = wd(2, 'yes'), no = wd(2, 'no');
  const v = fly(t, [[L(2) - 0.4, 1290, 860, 2.0], [a, 1300, 840, 2.3], [nm, 1340, 820, 2.2], [I, 1345, 850, 2.45], [el, 1440, 880, 1.95], [so, 1480, 890, 1.9]]);
  const spin = pr(t, m - 0.1, m + 0.9, ei) * 60 + Math.max(0, t - m - 0.9) * 330;
  const w = fly(t, [[so, 700, 760, 1.55], [a2, 740, 700, 1.7], [sw, 760, 660, 1.95], [LE(2) + 0.7, 770, 650, 2.1]]);
  const k = knob(SW.x, SW.y, SW.s, 1, SW.post), hang = pr(t, a2 + 0.1, a2 + 0.45, eo);
  const nod = bump(t, yes - 0.12, yes + 0.14) + bump(t, yes + 0.14, yes + 0.4), shake = t > no - 0.1 && t < no + 0.75 ? Math.sin((t - no + 0.1) * 15) : 0;
  return (
    <g><Paint />
      <Cuts t={t} list={[
        [0, () => (
          <Fair t={t} v={v} motor={t < a ? 'worry' : t > nm && t < nm + 0.6 ? 'talk' : t > I && t < el + 1 ? 'talk' : 'smile'} mlx={t < m ? -0.9 : 0} mly={t > m && t < I ? -0.7 : 0} wheel={{look: 'sly', lx: 0.8, ly: 0.8}}>
            {t > el - 0.2 && <Sparks t={t} n={7} x={1440} y={950} w={330} h={90} c="#ffffff" r={18} />}
            {t < m - 0.1 ? <Nip t={t} x={go(t, L(2) - 0.4, a, 1090, 1205)} y={1000} s={0.46} lx={1} up={hop(t, a - 0.1, 0.5, 60)} r={t > a - 0.1 ? [126, -210] : undefined} cuffs look="sly" /> : (
              <g transform={`translate(${DISC[0]} ${DISC[1]}) rotate(${spin - 62})`}>
                <Cuffs p={[-32, 0]} q={[-84, 0]} r={12} sag={0} />
                <g transform="translate(-136 34)"><Nip t={t} x={0} y={0} s={0.42} shadow={false} look="dizzy" step={t * 90} r={[122, -84]} l={[-130, -150]} hat={22 + 8 * sn(t, 0.5)} /></g>
              </g>
            )}
          </Fair>
        )],
        [so, () => (
          <Office t={t} v={w} sw={t < sw ? 'flat' : t > nm2 && t < nm2 + 0.6 ? 'talk' : t > wd(2, 'I', 2) && t < yes ? 'talk' : t > no - 0.1 ? 'sly' : 'smile'} swx={-0.7} swy={t > a2 ? 0.7 : 0} nod={nod} shake={shake} sl="smile" slx={0.7} sly={0.6}>
            {hang <= 0 ? <Nip t={t} x={go(t, so, a2, 420, 560)} y={1000} s={0.55} look={t < so + 0.55 ? 'dizzy' : 'sly'} a={Math.sin(t * 9) * 9 * (1 - pr(t, so, a2))} lx={0.8} ly={-0.8} r={[110, -200]} cuffs /> : (
              <g transform={`translate(${k[0] + shake * 12 * SW.s} ${k[1] + 18 + nod * 20 * SW.s}) rotate(${Math.sin((t - a2) * 4.4) * 13 * Math.exp(-(t - a2) * 0.35) + (t > yes ? Math.sin((t - yes) * 12) * 9 * Math.exp(-(t - yes) * 1.4) : 0) + (t > no ? Math.sin((t - no) * 15) * 30 * Math.exp(-(t - no) * 1.1) : 0)})`}>
                <Cuffs p={[0, 0]} q={[0, 46]} r={16} sag={0} />
                <Nip t={t} x={-62} y={46 + 122} s={0.55} shadow={false} step={t * 150} r={[112, -212]} look={t > yes && t < no ? 'grin' : t > no + 0.1 ? 'dizzy' : 'sly'} lx={0.8} ly={-0.7} hat={14 * nod + (t > no ? 16 * Math.abs(shake) : 0)} />
              </g>
            )}
          </Office>
        )],
      ]} />
    </g>
  );
};

/* 3  They are all passing something along. Energy. Energy makes things move, light up, make sounds, and get hot or cold ... */
const S3: React.FC<T> = ({t}) => {
  const pass = wd(3, 'passing') - 0.35, along = wd(3, 'along'), E = wd(3, 'Energy') - 0.12, E2 = wd(3, 'Energy', 2) - 0.2, mv = wd(3, 'move') - 0.05, li = wd(3, 'light'), so = wd(3, 'sounds') - 0.1, hot = wd(3, 'hot') - 0.1, cold = wd(3, 'cold') - 0.1, but = wd(3, 'But') - 0.2;
  const v = fly(t, [[L(3) - 0.4, 960, 540, 1.1], [E, 960, 560, 1.03], [E2, 960, 560, 1.06]]), u = fly(t, [[E2, 960, 540, 1.03], [but, 960, 560, 1.08]]), w = fly(t, [[but, 960, 560, 1.03], [but + 0.6, 960, 560, 1.06], [LE(3) + 0.6, 1010, 580, 1.2]]);
  // a golden parcel goes from hand to hand: switch, motor, wheel
  const q1 = pr(t, pass, pass + 0.55, lin), q2 = pr(t, pass + 0.62, along + 0.05, lin), px = q2 > 0 ? mix(1010, 590, q2) : mix(1560, 1010, q1), py = 400 - Math.sin((q2 > 0 ? q2 : q1) * Math.PI) * 120;
  const seen = t > E + 0.35 && t < E2 + 0.4;
  const three = (view: View, away: boolean, nip: boolean) => (
    <Set id="fair" v={view} blur={1}>
      <Sun t={t} x={1290} y={150} r={62} look="whistle" lx={0.8} ly={-0.8} />
      <Wheel t={t} x={400} y={430} R={470} look={away ? 'whistle' : 'smile'} lx={away ? -0.9 : 0.7} ly={away ? -0.8 : -0.3} />
      <Deck y={792} /><Shade x={1010} y={834} w={170} /><Shade x={1560} y={834} w={95} />
      <Motor t={t} x={1010} y={830} s={1.28} ang={wheelA(t) * 9} look={away ? 'whistle' : 'smile'} lx={away ? 0.9 : t < pass + 0.6 ? 0.8 : -0.8} ly={-0.7} />
      <Switch t={t} x={1560} y={830} s={1.3} on={1} look={away ? 'whistle' : 'flat'} lx={away ? 0.9 : -0.6} ly={-0.7} />
      {away && <><Note t={t} x={520} y={400} s={1.1} /><Note t={t + 0.4} x={1110} y={640} s={1.1} /><Note t={t + 0.8} x={1640} y={520} s={1.1} /></>}
      {t < E && t > pass - 0.3 && <g transform={`translate(${px} ${py}) scale(${popIn(t, pass - 0.3)}) rotate(${t * 240})`}><Glow x={0} y={0} r={120} c="#ffe36a" /><circle r={40} fill="url(#cSun)" stroke="#e8902a" strokeWidth={6} /><path d="M8 -26L-16 6H0L-8 28L18 -6H2Z" fill="#fff" stroke="#e8902a" strokeWidth={4} strokeLinejoin="round" /></g>}
      <Ribbon t={t} y={915} left w={152} s={128} amp={20} head={nip ? 1 : pr(t, E - 0.55, E + 0.15, eo)} word="energy" show={pr(t, E - 0.1, E + 0.15)} wordX={960} />
    </Set>
  );
  return (
    <g><Paint />
      <Cuts t={t} list={[
        [0, () => three(v, seen, false)],
        [E2, () => (
          <Set id="fair" v={u} blur={1}>
            <Sun t={t} x={1120} y={140} r={62} look="whistle" lx={-0.8} ly={-0.8} />
            <Bulb x={680} y={440} s={5} on={pr(t, li, li + 0.12)} />
            <path d="M680 -60V410" stroke={LN} strokeWidth={9} />
            <Ribbon t={t} y={918} left w={142} amp={16} word="energy" s={104} wordX={1130} />
            <Pinwheel x={290} y={850} s={1.5} ang={-80 * Math.max(0, t - mv) - 640 * Math.max(0, t - mv)} />
            <Horn t={t} x={1030} y={850} s={1.35} pole={250} loud={pr(t, so, so + 0.15)} />
            <Pot t={t} x={1370} y={850} s={1.2} hot={pr(t, hot, hot + 0.2)} />
            <Lolly t={t} x={1650} y={850} s={1.35} k={popIn(t, cold)} />
            <Nip t={t} x={go(t, E2, but, 120, 600)} y={1030} s={0.62} look="grin" lx={0.4} ly={-0.8} />
          </Set>
        )],
        [but, () => (<g>{three(w, true, true)}</g>)],
      ]} />
      {t > but && (() => { const [nx, ny] = spot(w, 1300, 835); return <Nip t={t} x={nx + go(t, but, but + 1.2, 60, 0)} y={ny} s={0.75} look="sly" lx={kf(t, [[but + 0.6, -0.9], [but + 0.8, -0.9], [but + 1, 0.9], [but + 1.5, 0.9], [but + 1.7, 0]])} />; })()}
    </g>
  );
};

/* 4  At the fair, electricity gives light, and sound. And in the popcorn machine, heat. "Popcorn!" ... */
const PX = 1010, PY = 985;
const S4: React.FC<T> = ({t}) => {
  const li = wd(4, 'light') - 0.1, so = wd(4, 'sound') - 0.1, inn = wd(4, 'And', 1), heat = wd(4, 'heat') - 0.15, P0 = wd(4, 'Popcorn') - 0.15, p1 = wd(4, 'Pop'), p2 = wd(4, 'Pop', 2), p3 = wd(4, 'Pop', 3), p4 = wd(4, 'pop', 4), p5 = wd(4, 'pop', 5), some = wd(4, 'Some'), calm = wd(4, 'cannot');
  const v = knock(fly(t, [[L(4) - 0.4, 960, 520, 1.03], [li, 930, 510, 1.07], [so + 0.5, 960, 530, 1.03], [inn, 960, 540, 1.05], [heat, PX, 720, 1.7], [P0, PX - 90, 740, 1.6], [p1, PX - 90, 740, 1.65], [p5, PX - 60, 700, 1.5], [some + 0.3, 960, 540, 1.05]]), t, p5, 22, 0.7);
  const fill = kf(t, [[heat, 0.12], [p1, 0.2], [p5, 0.95]], lin), jam = pr(t, p4, p5, ei);
  const kern = (a: number, dx: number, h: number, i: number) => { const d = t - a; return d < 0 || d > 1.1 ? null : <Corn key={i} x={PX + dx * d * 1.5} y={PY - 330 - h * Math.sin(Math.min(1, d / 0.9) * Math.PI * 0.72) + d * d * 180} r={1.2} a={d * 400} />; };
  const N = 24, M = 14; // the flood: it bursts out of the machine and piles up from the floor
  const [ox, oy] = spot(v, PX, PY - 340), up = pr(t, calm - 0.25, calm + 0.2, back);
  return (
    <g><Paint />
      <Set id="fair" v={v} blur={0.25}>
        <Sun t={t} x={420} y={150} r={66} look={t > p5 - 0.3 ? 'shock' : 'whistle'} lx={0.8} ly={t > p5 ? 0.4 : -0.8} />
        <Wheel t={t} x={560} y={600} R={250} look="sleepy" />
        {/* lamps on a string light up one after another */}
        <path d="M-60 330Q480 520 960 350T2000 330" fill="none" stroke={LN} strokeWidth={7} />
        {[80, 260, 450, 650, 850, 1080, 1290, 1500, 1720, 1880].map((q, i) => <Bulb key={q} x={q} y={[366, 401, 416, 401, 367, 330, 322, 325, 326, 328][i] + 8} s={0.95} on={pr(t, li + i * 0.05, li + i * 0.05 + 0.12)} c={['#ffe36a', '#ffb39f', '#a9e6ff', '#b8f2c9'][i % 4]} />)}
        <Horn t={t} x={1480} y={1000} s={1.1} pole={330} loud={pr(t, so, so + 0.15) * (1 - pr(t, inn + 0.6, inn + 1.2))} lx={-0.5} />
        <Shade x={PX} y={PY} w={130} />
        <Popcorn t={t} x={PX} y={PY} fill={fill} heat={pr(t, heat, heat + 0.4)} shake={kf(t, [[P0, 0], [p1, 0.25], [p3, 0.5], [p5, 1.6]])} look={t < P0 ? 'smile' : t < p1 ? 'shock' : t < p3 ? 'worry' : 'shock'} lx={-0.8} ly={0.3} lid={pr(t, p5 - 0.05, p5 + 0.5, eo) * 700 + 10 * bump(t, p1, p1 + 0.2) + 14 * bump(t, p2, p2 + 0.2) + 24 * bump(t, p3, p3 + 0.2) + 34 * bump(t, p4, p4 + 0.2)} />
        {kern(p1, -170, 170, 0)}{kern(p2, 150, 230, 1)}{kern(p3, -260, 260, 2)}{kern(p3 + 0.1, 230, 280, 3)}{[0, 1, 2, 3, 4, 5].map((i) => kern(p4 + i * 0.05, (rnd(i) - 0.5) * 700, 300 + 120 * rnd(i * 3), 10 + i))}
        <Nip t={t} x={go(t, inn + 0.4, P0 - 0.1, 420, 700)} y={1000} s={0.82} look={t < P0 ? 'sly' : t < p1 ? 'flat' : t < p3 ? 'flat' : 'shock'} talk={t > P0 && t < p1 - 0.35} lx={0.9} ly={t > p1 ? -0.6 : -0.2} r={t > P0 && t < p1 ? [150, -190 + sn(t, 0.4) * 8] : undefined} cuffs={t > P0 - 0.3} hat={hop(t, p2, 0.3, 30) + hop(t, p3, 0.3, 40)} a={-8 * jam} />
      </Set>
      {t > p5 - 0.05 && (
        <g>
          {[...Array(N * M)].map((_, i) => {
            const c = i % N, r = Math.floor(i / N), tx = c * 84 - 10 + (r % 2) * 42 + (rnd(i) - 0.5) * 24, ty = 1090 - r * 84 + (rnd(i * 3) - 0.5) * 24, a = p5 + r * 0.022 + rnd(i * 7) * 0.3, q = pr(t, a, a + 0.36 + 0.14 * rnd(i * 11), lin);
            return q <= 0 ? null : <Corn key={i} x={mix(ox, tx, q)} y={mix(oy, ty, q * q) - Math.sin(q * Math.PI) * (120 + 420 * rnd(i * 13))} r={mix(0.8, 2.1 + rnd(i * 9) * 0.5, q)} a={rnd(i * 5) * 360 + (1 - q) * 300} />;
          })}
          {up > 0 && (
            <g>
              <Nip t={t} x={960} y={1010 + (1 - up) * 620} s={2.5} shadow={false} look={t < calm + 0.55 ? 'flat' : 'worry'} lx={0} ly={t < calm + 0.5 ? -0.9 : 0} topper={<g transform="translate(0 -122)"><Corn x={0} y={0} r={1.7} a={-14} /></g>} />
              {[...Array(26)].map((_, i) => <Corn key={i} x={440 + (i % 13) * 88 + rnd(i) * 30} y={930 + Math.floor(i / 13) * 96 + rnd(i * 3) * 26 + (1 - up) * 90} r={2.4} a={rnd(i * 5) * 360} />)}
            </g>
          )}
        </g>
      )}
    </g>
  );
};

/* ---- the hill: a cable rail runs up to the windmill, the sea and the Sun are on the left ---- */
const HX = 1500, HY = 778, HS = 0.8, HSUN: P = [470, 392];
const ground = (x: number) => 960 - 200 * Math.pow(cl((x - 180) / 1250), 0.8);
const RAIL = 118, rail = (x: number) => ground(x) - RAIL; // the cable's height
const xsH = [...Array(28)].map((_, i) => HX - 30 - i * 60);
const HWIRE = `M${HX} ${HY - 150}L` + xsH.map((x) => `${x} ${rail(x).toFixed(1)}`).join('L'); // from the windmill down to the fair
const Hill: React.FC<{t: number; v: View; mill?: Look; mlx?: number; mly?: number; sun?: P; sl?: Look; slx?: number; sly?: number; from?: number; gold?: number; behind?: any; children?: any; blur?: number; tower?: any}> = ({t, v, mill = 'smile', mlx = -0.4, mly = 0.3, sun = HSUN, sl = 'whistle', slx = 0.8, sly = -0.8, from = 0, gold = 1, behind, children, blur, tower}) => (
  <Set id="hill" v={v} blur={blur}>
    <Sun t={t} x={sun[0]} y={sun[1]} r={72} look={sl} lx={slx} ly={sly} />
    {behind}
    <Shade x={HX} y={HY} w={90} />
    {[180, 480, 780, 1080, 1380].map((x) => <g key={x}><path d={`M${x} ${ground(x) + 14}V${rail(x)}`} stroke={LN} strokeWidth={17} strokeLinecap="round" /><path d={`M${x} ${ground(x) + 14}V${rail(x)}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" /></g>)}
    <Windmill t={t} x={HX} y={HY} s={HS} look={mill} lx={mlx} ly={mly}>{tower}</Windmill>
    <Wire t={t} d={HWIRE} w={11} from={from} to={gold > 0 ? 1 : 0} o={gold} />
    {children}
  </Set>
);

/* 5  But where does the electricity come from? The inspector follows the wire. Sideways. Up the hill, to a big white windmill ... */
const S5: React.FC<T> = ({t}) => {
  const where = wd(5, 'where'), fol = wd(5, 'The', 2) - 0.2, side = wd(5, 'Sideways'), upp = wd(5, 'Up') - 0.1, wm = wd(5, 'windmill'), when = wd(5, 'When') - 0.15, spins = wd(5, 'spins'), mk = wd(5, 'makes'), got = wd(5, 'Got');
  const v = fly(t, [[L(5) - 0.4, 1480, 850, 1.5], [where, 1500, 900, 1.75], [fol, 1540, 900, 1.85]]);
  const x = kf(t, [[fol, 150], [side, 470], [upp, 640], [wm - 0.2, 1240], [when, 1290]], lin), gx = 600;
  const w = fly(t, [[fol, 480, 690, 1.6], [side - 0.1, 540, 660, 1.62], [upp - 0.1, 640, 650, 1.6], [upp + 0.7, 900, 600, 1.25], [wm, 1000, 540, 1.05], [when + 0.2, 1020, 520, 1.1], [mk + 0.3, 1260, 540, 1.3], [got - 0.3, 1400, 640, 1.8], [LE(5) + 0.6, 1420, 640, 1.9]]);
  const gj = pr(t, side + 0.1, side + 0.95, lin), turn = bump(t, upp + 0.75, upp + 1.55); // the gull hops over him; later he looks back, and a kite covers the Sun
  const kx = kf(t, [[upp, 40], [upp + 0.7, HSUN[0]], [upp + 1.7, HSUN[0] + 6], [upp + 3, 860]]);
  return (
    <g><Paint />
      <Cuts t={t} list={[
        [0, () => (
          <Fair t={t} v={v} motor="smile" mlx={0.8}>
            <Nip t={t} x={1540} y={960} s={0.55} look="flat" lx={kf(t, [[where, -0.2], [where + 0.4, 0.8]])} ly={0.7} topper={<g transform="translate(0 -122)"><Corn x={0} y={0} r={1.7} a={-14} /></g>} r={[120, -40]} l={t > where + 0.5 ? [-60, -122] : undefined} />
          </Fair>
        )],
        [fol, () => (
          <Hill t={t} v={w} mill={t > got - 0.1 ? 'shock' : t > wm ? 'smile' : 'smile'} from={t > when && t < mk + 0.5 ? 0 : 0} sl={turn > 0.1 ? 'worry' : 'whistle'} slx={turn > 0.1 ? 0.9 : 0.8}
            behind={<Kite t={t} x={kx} y={HSUN[1] + 4} s={0.95} a={6} />}>
            {/* electricity leaves the windmill: a bright burst runs down the wire */}
            {t > spins - 0.1 && t < got + 1 && [0, 1, 2].map((i) => { const q = cl((t - mk - i * 0.24) / 1.1), X = mix(HX - 30, 500, q); return q <= 0 || q >= 1 ? null : <Flash key={i} x={X} y={rail(X)} r={64} a={t * 200} />; })}
            <Gull t={t} x={gx + (gj > 0 ? -gj * 150 : 0)} y={rail(gx - gj * 150) - Math.sin(gj * Math.PI) * 270} s={0.72} look={t > side - 0.6 ? 'shock' : 'smile'} lx={gj > 0.5 ? 0.9 : -0.9} ly={gj > 0 && gj < 1 ? 0.8 : 0} fly={gj > 0 && gj < 1 ? 1 : 0} flip={gj <= 0.5} />
            {t < got - 0.1 ? <Nip t={t} x={x} y={t < when ? rail(x) - 4 : mix(rail(x) - 4, ground(1370) + 4, pr(t, when, when + 0.35, ei)) } s={0.58} shadow={false} a={t < when ? sn(t, 0.9) * 4 - 6 : 0} look={turn > 0.2 ? 'flat' : t < side ? 'sly' : 'sly'} lx={turn > 0.15 ? -1 : 0.9} ly={t > wm - 0.1 ? -0.9 : 0} l={[-140, -128 + sn(t, 0.9) * 26]} r={[140, -128 - sn(t, 0.9) * 26]} hat={8 * bump(t, side, side + 0.3)} />
              : <Nip t={t} x={mix(1300, 1390, pr(t, got - 0.1, got + 0.2, eo))} y={ground(1390) + 8} up={hop(t, got - 0.1, 0.35, 70)} s={0.58} look="grin" lx={0.8} ly={-0.8} r={[118, -150]} hat={hop(t, got + 0.15, 0.5, 26)} />}
            {t > got + 0.15 && <Cuffs p={[1470, 672]} q={[1520, 672]} r={17} sag={5} />}
          </Hill>
        )],
      ]} />
    </g>
  );
};

/* 6  "Not me," says the windmill. "The wind pushes me." Aha! So the wind is a source of energy. "Nobody move!" ... the wind stops moving. */
/* "source of energy" belongs to the wind: a long cloth that it blows in, high above the wind lines and far from the windmill. No wind, no banner: it drops limp with the kite */
const Words: React.FC<{t: number}> = ({t}) => {
  const a = airT(t), on = wd(6, 'wind', 2) - 0.27, k = pr(t, on, on + 0.55, eio), fall = t > CALM ? cl((t - CALM - 0.15) / 0.95) : 0, limp = eio(fall);
  return <Cloth t={a} x={mix(200, 545, k) + 45 * fall} y={mix(230, 118, k) + 5 * sn(a, 2.3) + 862 * fall * fall} k={t < on ? 0 : mix(0.08, 1, k)} a={(1 - k) * -14 + 0.5 * sn(a, 2.9) + 10 * Math.sin(fall * 6) * (1 - fall)} word="source of energy" s={78} limp={limp} />;
};
const Air: React.FC<{t: number; still?: boolean}> = ({t}) => { // everything the wind carries
  const a = airT(t), w = windAt(t), fall = t > CALM && t < WHEELSTOP + 20 ? cl(t - CALM - 0.15) : 0;
  const drop = (y: number, g: number) => Math.min(g, y + 760 * fall * fall);
  return (
    <g>
      <Flag t={a} x={1080} y={ground(1080) + 10} s={1.15} wind={w} c="#f27a63" h={210} /><Flag t={a + 1} x={1790} y={ground(1500) + 24} s={1.15} wind={w} c="#5cb8e8" h={210} />
      <Straw x={860 + (a - FREEZE) * 230} y={drop(500 + Math.sin(a * 3) * 40, ground(860) - 6)} s={0.95} a={fall > 0.5 ? 0 : a * 170} />
      <Words t={t} />
      <Gull t={t > CALM ? t : a} x={1190 + (a - FREEZE) * 70} y={365 + sn(a, 2.5) * 14 + (t > CALM ? 30 * bump(t, CALM, CALM + 0.6) : 0)} s={0.95} fly={1} look={t > FREEZE ? 'shock' : 'smile'} lx={t > FREEZE ? -0.2 : 0.6} ly={t > FREEZE ? 0.6 : 0} />
    </g>
  );
};
const S6: React.FC<T> = ({t}) => {
  const wind = wd(6, 'The', 2) - 0.1, aha = wd(6, 'Aha') - 0.1, so = wd(6, 'So') - 0.05, nob = wd(6, 'Nobody') - 0.25, ins = wd(6, 'inspector'), and = wd(6, 'And') - 0.1;
  const v = fly(t, [[L(6) - 0.4, 1450, 480, 1.5], [wind, 1430, 470, 1.45], [wind + 0.9, 1100, 520, 1.12], [aha, 1220, 560, 1.25], [so, 1210, 555, 1.25], [so + 0.5, 890, 474, 1.15], [nob, 890, 472, 1.16]]);
  const w = fly(t, [[nob, 960, 520, 1.05], [FREEZE, 960, 520, 1.03], [ins + 0.15, 960, 520, 1.04], [ins + 0.65, 1330, 640, 2.0], [and + 0.13, 1330, 645, 2.08], [and + 0.6, 960, 535, 1.06], [LE(6) + 0.7, 960, 570, 1.1]]);
  const fall = pr(t, CALM, CALM + 0.75, lin);
  return (
    <g><Paint />
      <Cuts t={t} list={[
        [0, () => (
          <Hill t={t} v={v} mill={t < aha && t > L(6) && !(t > wd(6, 'me') + 0.4 && t < wind) ? 'talk' : 'smile'} mlx={-0.7} mly={t > wind && t < aha ? 0 : 0.7} behind={<><Kite t={t} x={760} y={300} s={0.8} a={12} />{t > wind - 0.3 && <Wind t={t} y0={200} y1={620} n={5} o={pr(t, wind - 0.3, wind + 0.2)} />}</>}>
            <Words t={t} />
            <Nip t={t} x={1300} y={ground(1300) + 12} s={0.58} look={t > aha ? 'grin' : 'sly'} lx={t > so ? -0.9 : 0.8} ly={-0.9} up={hop(t, aha, 0.45, 80)} hat={hop(t, aha + 0.1, 0.6, 50) + 6 * sn(t, 0.4) * windAt(t)} l={t > aha ? [-130, -190] : undefined} />
          </Hill>
        )],
        [nob, () => (
          <Hill t={t} v={w} mill={t > CALM ? 'worry' : t > FREEZE ? 'shock' : 'smile'} mlx={-0.6} mly={0.5} sl={t > FREEZE && t < CALM + 0.6 ? 'shock' : 'whistle'} behind={<><Kite t={airT(t)} x={760} y={300 + 420 * fall * fall} s={0.8} a={12 + 60 * fall} /><Wind t={airT(t)} y0={230} y1={640} n={6} drop={fall} floor={900} o={1 - pr(t, CALM + 1.1, CALM + 1.7)} /></>}>
            <Air t={t} />
            <Nip t={t} x={1290} y={ground(1290) + 12} s={0.58} look={t < FREEZE ? 'flat' : t < ins ? 'sly' : 'worry'} talk={t > nob + 0.2 && t < FREEZE + 0.1} lx={t < ins ? kf(t, [[FREEZE + 0.2, -0.9], [FREEZE + 0.5, 0.9]]) : t > and + 0.3 ? -0.7 : 0} ly={t > and + 0.3 ? -0.4 : 0} l={t > nob + 0.1 && t < ins ? [-150, -175] : undefined} r={t > nob + 0.1 && t < ins ? [150, -175] : undefined} />
          </Hill>
        )],
      ]} />
    </g>
  );
};

/* 7  Oh dear. The windmill stops. The wheel stops too, with Grandpa at the very top. No energy goes in, so nothing comes out ... */
const TOP: P = [WX, WY - WR + 46];
const S7: React.FC<T> = ({t}) => {
  const mill = wd(7, 'windmill') - 0.3, wh = wd(7, 'The', 2) - 0.1, wi = wd(7, 'with'), no = wd(7, 'No') - 0.2, inn = wd(7, 'in') , noth = wd(7, 'nothing'), take = wd(7, 'Take') - 0.2, knit = wd(7, 'He') - 0.1;
  const v = fly(t, [[L(7) - 0.4, 1330, 640, 2.0], [mill, 1330, 640, 2.06], [mill + 0.55, 1420, 500, 1.35], [MILLSTOP, 1380, 520, 1.3], [wh, 1200, 560, 1.15]]);
  const w = fly(t, [[wh, 960, 560, 1.1], [WHEELSTOP, 960, 500, 1.15], [wi + 0.1, 960, 480, 1.2], [wi + 1.1, TOP[0], TOP[1] + 20, 3.1], [no, TOP[0], TOP[1] + 20, 3.3]]);
  const u = fly(t, [[no, 1300, 870, 2.0], [take, 1290, 870, 2.25]]);
  const g = fly(t, [[take, 960, 180, 7], [knit, 960, 181, 6.6], [knit + 0.95, 960, 330, 1.75], [LE(7) + 0.7, 960, 350, 1.6]], 0.25);
  const len = kf(t, [[WHEELSTOP, 2], [take, 5], [knit, 6], [LE(7) + 0.5, 34]], lin), knock2 = hop(t, inn - 0.25, 0.22, 16) + hop(t, inn, 0.22, 16);
  return (
    <g><Paint />
      <Cuts t={t} list={[
        [0, () => (
          <Hill t={t} v={v} mill={t > MILLSTOP - 0.5 ? 'sad' : 'worry'} mlx={0} mly={0.6} from={pr(t, wd(7, 'stops') + 0.05, wh, eio)} sl="whistle" behind={<Kite t={FREEZE} x={760} y={720} s={0.8} a={72} />}>
            <Air t={t} />
            <Nip t={t} x={1290} y={ground(1290) + 12} s={0.58} look="worry" lx={t > mill ? 0.8 : 0} ly={t > mill ? -0.9 : 0.1} l={[-66, -128]} r={[66, -128]} />
          </Hill>
        )],
        [wh, () => <Fair t={t} v={w} wheel={{look: t > WHEELSTOP ? 'flat' : 'shock', ly: -0.9, scarf: len, mood: 'shock', gmood: t > wi + 0.9 ? 'happy' : 'calm'}} gold={0} motor="sleepy" sl="smile" slx={0.8} sly={0.2} />],
        [no, () => (
          <Fair t={t} v={u} gold={0} motor={t > noth ? 'sad' : 'sleepy'} wheel={{look: 'sleepy', ly: 0.7, scarf: len}}>
            {/* he knocks on it; all that comes out is a little dust */}
            <Nip t={t} x={1530} y={1005} s={0.56} look={t > noth ? 'worry' : 'flat'} lx={t > noth + 0.5 ? 0 : -0.9} ly={t > noth + 0.5 ? 0 : -0.3} l={[-150 - knock2, -120]} />
            {[0, 1, 2].map((i) => <Poof key={i} t={t} a={noth + i * 0.16} x={DISC[0] - 30 + i * 30} y={DISC[1] - 46} r={24} n={6} c="#e9dcc0" seed={i} />)}
          </Fair>
        )],
        [take, () => <Fair t={t} v={g} blur={1 - pr(t, knit + 0.2, knit + 0.8)} gold={0} sl="smile" slx={0.8} sly={0.4} wheel={{look: t > knit + 1.1 ? 'worry' : 'flat', ly: -1, scarf: len, grandpa: t < knit - 0.45 ? 'gwave' : t < wd(7, 'scarf') - 0.15 ? 'gknit' : 'gscarf', gmood: t < knit - 0.45 ? 'laugh' : 'happy2', knits: true, mood: 'worry'}} />],
      ]} />
    </g>
  );
};

/* 8  Then something shines on the ticket office. Solar panels! They turn sunlight into electricity. Click! The wheel moves again ... */
const S8: React.FC<T> = ({t}) => {
  const sh = wd(8, 'shines') - 0.1, sol = wd(8, 'Solar') - 0.1, they = wd(8, 'They') - 0.1, into = wd(8, 'into'), click = wd(8, 'Click'), wh = wd(8, 'The', 2) - 0.12, down = wd(8, 'Down') - 0.15, sc = wd(8, 'The', 3) - 0.1, take = wd(8, 'takes');
  const v = knock(fly(t, [[L(8) - 0.4, 720, 560, 1.2], [sh, 740, 540, 1.22], [sh + 0.7, 960, 400, 1.6], [sol, 960, 400, 1.6], [sol + 0.3, 960, 380, 1.55], [they, 800, 360, 1.25], [into, 760, 480, 1.2], [click - 0.55, 700, 640, 1.4], [click, 690, 645, 1.43], [wh, 690, 645, 1.45]]), t, click, 9);
  const tilt = pr(t, sol - 0.4, sol + 0.1, ei), up = pr(t, sol - 0.05, sol + 0.4, back), beam = pr(t, they, they + 0.7), join = pr(t, into - 0.1, click - 0.35, lin), on = pr(t, click - 0.12, click + 0.06, ei), seen = t < sol;
  const w = fly(t, [[wh, 960, 480, 1.25], [AGAIN, 960, 500, 1.2], [down, 960, 540, 1.05]]);
  const d = fly(t, [[down, 960, 830, 2.7], [sc - 0.25, 900, 868, 2.8], [sc + 0.35, 830, 740, 1.46], [LE(8) + 0.7, 800, 745, 1.56]]);
  const ang2 = mix(148, 180, pr(t, down - 0.2, sc, eo)), heap = pr(t, sc + 0.3, wd(8, 'longer') + 0.1, lin), NX = 720;
  const hb = heap;
  return (
    <g><Paint />
      <Cuts t={t} list={[
        [0, () => (
          <Office t={t} v={v} on={on} gold={t > click ? 1 : 0} sign={tilt} up={up} shine={cl(beam + pr(t, sol, sol + 0.3))} joined={t > into - 0.1 ? Math.max(0.01, join) : 0} panelLook={t < they ? 'grin' : 'smile'} sw={t > click ? 'grin' : 'sleepy'} swx={-0.6}
            sl={t > they ? 'smile' : seen ? 'worry' : 'whistle'} slx={t > they ? 0.9 : 0.8} sly={t > they ? 0.5 : -0.4}
            behind={<>
              <Beam t={t} a={[OSUN[0] + 80, OSUN[1] + 26]} b={[960, 356]} k={beam} w={84} />
              {/* he turns round, and a balloon happens to pass */}
              <Balloon t={t} x={OSUN[0] + kf(t, [[L(8) - 0.4, 160], [L(8), 10], [sh + 0.2, 0], [sol, -20], [they + 0.4, -160]])} y={OSUN[1] + 6 - Math.max(0, t - sol) * 130} s={1.12} />
            </>}>
            {t > sh - 0.05 && t < sol + 1 && <Flash x={572} y={418} r={165 * bump(t, sh - 0.05, sh + 0.75) + 130 * bump(t, sh + 0.75, sh + 1.45)} a={t * 40} />}
            <Person t={t} id="opswitch" {...OP} mood={t > click ? 'happy' : 'calm'} was="calm" since={click} lx={0.6} lean={9.3 * on} />
            <Nip t={t} x={kf(t, [[sh + 0.1, 640], [sol, 660]])} y={1016} s={0.52} look={t < sh ? 'worry' : t < sol ? 'flat' : t < sol + 0.8 ? 'shock' : 'grin'} lx={t < sh ? -0.9 : 0.6} ly={t < sh ? 0 : -1} hat={hop(t, sol, 0.5, 50)} />
          </Office>
        )],
        [wh, () => <Fair t={t} v={w} motor="grin" mly={-0.6} mlx={-0.6} sl="smile" wheel={{look: t > AGAIN ? 'grin' : 'smile', scarf: 34, grandpa: 'gscarf', gmood: 'laugh', mood: 'laugh'}}><Poof t={t} a={AGAIN} x={MX} y={MY - 210} r={40} c="#ffffff" /></Fair>],
        [down, () => (
          <Fair t={t} v={d} motor="grin" mlx={-0.8} sl="smile" slx={0.5} sly={0.9} wheel={{ang: ang2, look: 'smile', ly: 0.9, gmood: t > sc ? 'laugh' : 'happy', grandpa: t > sc + 0.1 ? 'gwave' : 'gscarf'}}>
            <Person t={t} id="oplaugh" x={430} y={1002} k={0.31} mood={t > sc + 0.5 ? 'laugh' : 'happy2'} was="happy2" since={sc + 0.5} lx={0.8} />
            {t > sc && <Falling t={t} x={NX} y0={-120} y1={mix(-120, 950, pr(t, sc, sc + 0.42, ei))} />}
            {hb < 0.5 && <Nip t={t} x={NX} y={1000} s={0.58} look={t < sc + 0.3 ? 'grin' : hb > 0.25 ? 'worry' : 'shock'} lx={t < sc ? 0.7 : 0} ly={t < sc ? -0.4 : -1} sq={0.18 * pr(t, sc + 0.6, take + 0.6)} />}
            {/* the scarf keeps coming, and coming */}
            {t > sc && <Heap x={NX} y={1008} k={cl(hb * 1.05)} s={0.86} />}
            {hb >= 0.5 && <g transform={`translate(${NX + 10} ${1008 - 118 * 1.0 - 60 * hb}) rotate(-9)`}><g transform="translate(0 122) scale(.58)"><Hat t={t} /></g></g>}
          </Fair>
        )],
      ]} />
    </g>
  );
};
/** only his hat, on top of the heap */
const Hat: React.FC<T> = ({t}) => (
  <g transform={`translate(0 ${-204 + sn(t, 0.5) * 5})`} stroke={LN} strokeWidth={6} strokeLinejoin="round">
    {[-32, 32].map((d) => <g key={d}><circle cx={d} cy={48} r={28} fill={LN} /><circle cx={d} cy={48} r={23} fill="#fff" /><circle cx={d + sn(t, 1.4) * 8} cy={48} r={11} fill="#2c1a2b" stroke="none" /></g>)}
    <path d="M-74 0Q-92 -92 -46 -112Q-14 -122 0 -104Q16 -122 48 -112Q92 -92 74 0Z" fill="url(#cHat)" /><path d="M-79 -26Q0 -4 79 -26L75 2Q0 20 -75 2Z" fill="url(#cBrass)" strokeWidth={5} /><path d="M-140 2Q-146 -16 -112 -14Q0 14 112 -14Q146 -16 140 2Q96 32 0 32Q-96 32 -140 2Z" fill="url(#cHat)" />
  </g>
);

/* 9  Much of our electricity comes from burning coal, and that makes smoke. Sunlight, wind and flowing water ... clean energy. */
const S9: React.FC<T> = ({t}) => {
  const coal = wd(9, 'burning') - 0.2, smoke = wd(9, 'smoke') - 0.2, sun = wd(9, 'Sunlight') - 0.2, wind = wd(9, 'wind') - 0.2, wat = wd(9, 'flowing') - 0.2, wo = wd(9, 'without'), cle = wd(9, 'clean') - 0.25;
  const v = fly(t, [[L(9) - 0.4, 380, 760, 1.6], [coal, 420, 740, 1.55], [smoke + 0.3, 480, 645, 1.3], [sun, 700, 600, 1.16], [sun + 0.6, 900, 600, 1.17], [wind + 0.2, 1290, 595, 1.14], [wat + 0.5, 1250, 605, 1.17], [wo, 1230, 600, 1.15], [cle, 1000, 555, 1.04], [LE(9) + 0.7, 1010, 555, 1.06]]);
  return (
    <g><Paint />
      <Set id="hill" v={v}>
        <Sun t={t} x={900} y={250} r={72} look={t > sun && t < wind ? 'smile' : 'whistle'} lx={t > sun && t < wind ? 0.2 : 0.8} ly={t > sun && t < wind ? 0.9 : -0.8} />
        <Beam t={t} a={[905, 335]} b={[930, 800]} k={pr(t, sun, sun + 0.4) * (1 - pr(t, cle - 0.5, cle - 0.1))} w={90} />
        <Shade x={330} y={982} w={260} />
        <Coal t={t} x={300} y={984} s={0.76} />
        <Banner t={t} a={[672, 585]} b={[1462, 585]} k={pr(t, cle, cle + 0.5, eo)} word="clean energy" s={86} wind={windAt(t)} />
        {t > cle - 0.2 && [672, 1462].map((q, i) => { const y1 = i ? 830 : 925, y0 = mix(y1, 572, pr(t, cle - 0.2, cle + 0.1, eo)); return <g key={q}><path d={`M${q} ${y1}V${y0}`} stroke={LN} strokeWidth={17} strokeLinecap="round" /><path d={`M${q} ${y1}V${y0}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" /></g>; })}
        <Windmill t={t} x={1715} y={808} s={0.7} look={t > wind ? 'grin' : 'smile'} lx={-0.6} ly={0.4} />
        {t > wind - 0.2 && <Wind t={t} y0={200} y1={420} n={3} x0={1310} o={pr(t, wind - 0.2, wind + 0.3) * (1 - pr(t, wat, wat + 0.5))} w={20} />}
        <Panels t={t} x={930} y={912} s={0.62} n={2} up={1} shine={pr(t, sun, sun + 0.4)} />
        <Water t={t} x={1310} y={985} s={0.84} ang={Math.max(0, t - L(9)) * 60} look={t > wat ? 'grin' : 'smile'} />
        <Nip t={t} x={t < sun ? 640 : go(t, sun, wat + 0.6, 640, 1060)} y={1022} s={0.5} up={t > cle ? Math.abs(Math.sin((t - cle) * 7)) * 34 : 0} look={t < sun ? 'worry' : 'grin'} lx={t < sun ? -0.9 : 0.8} ly={-0.6} l={t < sun && t > smoke ? [-44, -92] : undefined} r={t < sun && t > smoke ? [44, -92] : undefined} />
      </Set>
    </g>
  );
};

/* ---- clue cards ---- */
const CS: P = [1410, 330]; // the Sun's card
const SunCard: React.FC<{t: number; k: number; look?: Look; s?: number; x?: number; y?: number}> = ({t, k, look = 'smile', s = 1.55, x = CS[0], y = 130}) => <Card t={t} x={x} y={y} s={s} k={k}><Sun t={t} x={0} y={0} r={48} look={look} lx={look === 'whistle' ? 0.8 : -0.5} ly={look === 'whistle' ? -0.8 : 0.2} glow={0} /></Card>;

/* 10  Now, the clues. The panels get their energy from the Sun. And the wind? The Sun warms the land and the air ... */
const S10: React.FC<T> = ({t}) => {
  const now = L(10) - 0.1, clu = wd(10, 'clues') - 0.1, pan = wd(10, 'panels') - 0.15, fr = wd(10, 'from'), sun1 = wd(10, 'Sun') - 0.15, wi = wd(10, 'wind') - 0.15, sun2 = wd(10, 'Sun', 2) - 0.1, land = wd(10, 'land') - 0.2, air = wd(10, 'air') - 0.1, mov = wd(10, 'sets'), ag = wd(10, 'The', 9) - 0.05;
  const v = fly(t, [[now, 960, 552, 1.02], [pan, 965, 550, 1.04], [sun1 + 0.3, 960, 548, 1.02], [wi, 960, 552, 1.03], [land - 0.3, 960, 550, 1.02], [air, 960, 550, 1.04], [ag - 0.1, 960, 550, 1.02], [ag + 0.4, 985, 552, 1.05], [LE(10) + 0.7, 985, 552, 1.06]]);
  const heat = pr(t, land, land + 0.4), rise = pr(t, air, air + 0.5), blow = pr(t, mov, mov + 0.5);
  const A = `M${CS[0]} ${CS[1]}Q1000 60 470 200`, B = `M${CS[0]} ${CS[1]}Q1240 700 880 700`, Cc = 'M880 700Q640 780 420 700';
  const back1 = 1 - pr(t, fr - 0.2, sun1 + 0.1), back2 = 1 - pr(t, wi + 0.5, sun2 + 0.2), back3 = 1 - pr(t, land - 0.1, land + 0.7);
  return (
    <g><Paint />
      <Set id="hill" v={v} blur={0.85}>
        <Sun t={t} x={1745} y={300} r={62} look={t > ag ? 'shock' : 'whistle'} lx={t > ag ? -0.7 : 0.8} ly={t > ag ? 0.2 : -0.8} />
        <path d="M-60 60Q960 150 1980 50" fill="none" stroke={LN} strokeWidth={9} />
        {t > wi - 0.3 && <path d="M-60 540Q560 610 1240 470" fill="none" stroke={LN} strokeWidth={9} />}
        {back1 < 1 && <Wire t={t} d={A} w={11} from={back1} />}
        {back2 < 1 && <Wire t={t} d={Cc} w={11} from={back2} />}
        {back3 < 1 && <Wire t={t} d={B} w={11} from={back3} />}
        {/* the first "clue" on the string is a gull that somebody pegged up by its feet */}
        {t < pan + 1.5 && (() => { const free = pan - 0.1, f = pr(t, free, free + 0.3, lin), q = pr(t, free + 0.3, free + 1.3, ei), gy = 116 + 150 * Math.sin(f * Math.PI * 0.5); return <g>
          <Gull t={t} x={1010 + q * 260} y={gy - q * 620 - (f > 0.5 ? 40 : 0)} s={1.9} a={(1 - f) * (180 + Math.sin((t - now) * 4) * 9 + Math.sin((t - clu) * 22) * 14 * bump(t, clu, clu + 0.6))} fly={f > 0.5 ? 1 : 0} look={t > clu ? 'shock' : 'smile'} lx={t < clu ? 0 : -0.6} ly={t < clu ? 0 : -0.8} />
          <rect x={1000} y={86} width={20} height={50} rx={5} fill="url(#cWood)" stroke={LN} strokeWidth={4.5} transform={`rotate(${f * 40} 1010 100)`} /></g>; })()}
        <Card t={t} x={380} y={84} s={1.25} k={popIn(t, pan)} seed={0.3}><Panels t={t} x={0} y={56} s={0.72} n={1} up={1} shine={1} /></Card>
        <Card t={t} x={340} y={571} s={1.25} k={popIn(t, wi)} seed={0.6}>
{[[-58, 1], [-8, 0], [44, 2]].map(([gy, k], i) => { const dx = sn(t, 1.7, i * 0.33) * 13; return <g key={i} transform={`translate(${dx} ${gy})`} fill="none" strokeLinecap="round" strokeLinejoin="round">{[['#3d9fce', 21], ['#ffffff', 11]].map(([col, w]: any) => <path key={col} d={k === 1 ? 'M-78 14Q-30 -14 14 6T64 -8Q84 -30 62 -36T44 -20' : k === 2 ? 'M-60 8Q-20 -16 22 4T72 0' : 'M-80 10Q-34 -16 10 6T78 -2'} stroke={col} strokeWidth={w} />)}</g>; })}
        </Card>
        {t > land - 0.5 && (
          <Card t={t} x={840} y={552} s={1.35} k={popIn(t, sun2 + 0.05)} seed={0.1}>
            <path d="M-108 40Q-20 22 108 44V98H-108Z" fill={heat > 0.4 ? '#ffb25e' : '#8fd06a'} stroke={LN} strokeWidth={4} /><path d="M-108 74Q-60 62 -10 76T108 76V98H-108Z" fill={heat > 0.4 ? '#f79a48' : '#7bc058'} />
            {heat > 0 && [-60, 0, 60].map((q, i) => { const p = (t * 0.8 + i / 3) % 1; return <path key={q} d={`M${q} ${30 - p * 18}q9 -8 0 -17t0 -17`} fill="none" stroke="#ff7a3c" strokeWidth={6} strokeLinecap="round" opacity={heat * Math.sin(p * Math.PI)} />; })}
            {rise > 0 && [-66, 0, 66].map((q, i) => { const p = (t * 0.6 + i * 0.37) % 1; return <g key={q} transform={`translate(${q} ${10 - p * 84})`} opacity={rise * Math.sin(p * Math.PI)}><path d="M0 24V-10M-14 4L0 -14L14 4" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /><path d="M0 24V-10M-14 4L0 -14L14 4" fill="none" stroke="#2f86c4" strokeWidth={6.5} strokeLinecap="round" strokeLinejoin="round" /></g>; })}
            {blow > 0 && [0, 1].map((i) => { const p = (t * 0.7 + i / 2) % 1; return <g key={i} transform={`translate(${mix(-90, 40, p)} ${28 + i * 24})`} opacity={blow * Math.sin(p * Math.PI)}><path d="M-22 0H22M8 -12L24 0L8 12" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /><path d="M-22 0H22M8 -12L24 0L8 12" fill="none" stroke="#2f86c4" strokeWidth={6.5} strokeLinecap="round" strokeLinejoin="round" /></g>; })}
          </Card>
        )}
        <SunCard t={t} k={popIn(t, sun1) * (1 + 0.16 * bump(t, sun2, sun2 + 0.4) + 0.22 * bump(t, ag, ag + 0.4))} look={t > ag ? 'whistle' : 'smile'} />
        <Nip t={t} x={t < pan ? 780 : go(t, pan, sun1, 780, 1200) + (t > wi ? go(t, wi, wi + 0.7, 0, 260) : 0) } y={1042} s={0.8} look={t > ag ? 'shock' : t < clu ? 'sly' : t < clu + 0.75 ? 'shock' : 'flat'} lx={t > ag ? 0 : t < clu ? 0 : t < pan ? 0.6 : t < sun1 ? -0.7 : t > sun2 && t < ag ? -0.8 : -0.5} ly={t < clu ? 0 : -0.9} up={hop(t, ag, 0.4, 70)} hat={hop(t, ag, 0.6, 60)} lens={t > now} />
      </Set>
    </g>
  );
};

/* 11  One suspect is left. Grandpa. He has been knitting all day, and nobody has plugged him in. Where does his energy come from? */
const BX = 960, BY = 1000, GK = 0.6;
const S11: React.FC<T> = ({t}) => {
  const left = wd(11, 'left'), gr = wd(11, 'Grandpa') - 0.2, he = wd(11, 'He') - 0.1, and = wd(11, 'and') - 0.1, plug = wd(11, 'plugged') - 0.05, inn = wd(11, 'in') + 0.05, wh = wd(11, 'Where') - 0.1, en = LE(11), end = L(12) - 0.32;
  const v = fly(t, [[L(11) - 0.4, 330, 850, 2.4], [left, 332, 845, 2.4], [gr, 334, 840, 2.4], [gr + 0.4, 930, 625, 1.36], [and, 940, 625, 1.38], [inn, 1080, 640, 1.45], [wh, 1080, 640, 1.45], [wh + 0.8, 940, 628, 1.36], [end + 0.6, 950, 632, 1.47]]);
  const behind = t > and && t < inn - 0.15, x = kf(t, [[L(11) - 0.4, 330], [left + 0.2, 400], [gr, 400], [he + 0.3, 560], [and, 600]]), bx = kf(t, [[and, 700], [and + 0.25, 758], [plug - 0.2, 758], [plug + 0.12, 1205], [inn - 0.15, 1222]]);
  const peek = pr(t, wh + 0.5, wh + 1, back);
  return (
    <g><Paint />
      <Set id="fair" v={v} blur={0.75}>
        <Sun t={t} x={470} y={400} r={66} look={t > en ? 'whistle' : 'smile'} lx={0.8} ly={t > en ? -0.8 : 0.5} />
        <Wheel t={t} x={1500} y={430} R={230} look="sleepy" />
        <Shade x={BX} y={BY + 6} w={360} />
        <Bench x={BX} y={BY} />
        {/* he balances along the top of the bench, behind Grandpa's back */}
        {behind && <Nip t={t} x={bx} y={676 - 50 * bump(t, and, and + 0.25)} s={0.76} shadow={false} look="flat" lx={t < plug - 0.05 ? 0.95 : -0.95} ly={0.75} />}
        <Person t={t} id="gknit" x={BX} y={BY + 34} k={GK} mood={t > plug + 0.2 && t < wh ? 'shock' : t > en + 0.4 ? 'happy' : 'happy2'} was="happy2" since={t > en ? en + 0.4 : plug + 0.2} lx={t > gr + 0.3 && t < and ? -0.8 : t > plug && t < wh + 0.3 ? 0.8 : t > wh ? 0.9 : 0} ly={0.5} />
        {t >= inn - 0.15 ? (
          <Nip t={t} x={t < wh + 0.5 ? 1300 : go(t, wh + 0.5, wh + 1.4, 1300, 1215)} y={1004} s={0.8} look={t < wh ? 'flat' : t < en ? 'sly' : 'sly'} lx={t < wh + 0.2 ? 0 : t > en + 1.3 ? 0 : -0.9} ly={t < wh ? 0 : -0.7} l={t < wh + 0.5 ? [-110, -76] : undefined} r={t < wh + 0.5 ? [110, -76] : undefined} lens={peek > 0.5} up={t < inn + 0.3 ? hop(t, inn - 0.15, 0.4, 110) : 0} />
        ) : t <= and ? <Nip t={t} x={x} y={1010} s={0.8} look="sly" lx={0.9} ly={-0.3} lens /> : null}
        {/* only a cushion: he looks at us, and throws it over his shoulder */}
        {t >= inn - 0.15 && (() => { const q = pr(t, wh + 0.3, wh + 0.85, lin); return <>{q >= 1 && <Shade x={1545} y={1006} w={75} />}<Cushion x={mix(1300, 1545, q)} y={mix(960, 950, q) - Math.sin(q * Math.PI) * 230 - (t < inn + 0.3 ? hop(t, inn - 0.15, 0.4, 110) : 0) - 12 * bump(t, wh + 0.85, wh + 1.05)} s={0.78} a={-6 + q * 366} /></>; })()}
      </Set>
    </g>
  );
};

/* 12  His lunch! Food is a source of energy. And it began with plants, which make their food with sunlight. The Sun. Again! */
const S12: React.FC<T> = ({t}) => {
  const lun = wd(12, 'lunch') - 0.1, food = wd(12, 'Food') - 0.1, src = wd(12, 'source'), and = wd(12, 'And') - 0.15, pl = wd(12, 'plants') - 0.1, mk = wd(12, 'make') - 0.2, sl = wd(12, 'sunlight'), the = wd(12, 'The') - 0.15, ag = wd(12, 'Again') - 0.1;
  const Y = BY + 34, box = handAt('geat', BX, Y, GK, HAND.lunch);
  const v = fly(t, [[L(12) - 0.4, 950, 630, 1.4], [lun, 960, 626, 1.34], [food, 965, 626, 1.35], [and, 960, 628, 1.38]]);
  const w = fly(t, [[and, 940, 610, 1.26], [pl, 930, 605, 1.22], [mk, 940, 590, 1.14], [sl, 900, 560, 1.06], [the, 860, 540, 1.04]]);
  const u = knock(fly(t, [[the, 960, 520, 1.16], [ag, 960, 530, 1.06], [LE(12) + 0.7, 960, 510, 1.05]]), t, ag, 14);
  const glow = pr(t, src - 0.1, src + 0.7);
  const S: P = [960, 330], e3: P[] = [[250, 965], [960, 890], [1660, 935]];
  return (
    <g><Paint />
      <Cuts t={t} list={[
        [0, () => (
          <Set id="fair" v={v} blur={0.75}>
            <Sun t={t} x={470} y={400} r={66} look="worry" lx={0.9} ly={0.4} />
            <Shade x={BX} y={BY + 6} w={360} /><Bench x={BX} y={BY} />
            {glow > 0 && <Glow x={BX} y={740} r={330 * glow} c="#ffe36a" o={0.9} />}
            <Person t={t} id="geat" x={BX} y={Y} k={GK} mood={t > lun ? 'laugh' : 'happy2'} was="happy2" since={lun + 0.4} ly={0.8} />
            {[0, 1, 2, 3].map((i) => { const q = cl((t - src - i * 0.2) / 0.9); return q <= 0 || q >= 1 ? null : <Flash key={i} x={mix(box[0], BX, q)} y={mix(box[1], 700, q) - Math.sin(q * Math.PI) * 50} r={30} a={t * 160} />; })}
            {t > lun && <Sparks t={t} n={5} x={box[0] - 90} y={box[1] - 90} w={200} h={110} c="#ffffff" r={13} />}
            <Shade x={1545} y={1006} w={75} /><Cushion x={1545} y={950} s={0.78} />
            <Nip t={t} x={1215} y={1004} s={0.8} look={t > lun ? 'shock' : 'sly'} lx={-0.9} ly={-0.6} hat={hop(t, lun, 0.5, 50)} lens={t < lun} />
          </Set>
        )],
        [and, () => (
          <Set id="hill" v={w}>
            <Sun t={t} x={440} y={300} r={86} look={t > mk ? 'smile' : 'whistle'} lx={0.7} ly={t > mk ? 0.7 : -0.8} />
            <Beam t={t} a={[520, 350]} b={[1010, 760]} k={pr(t, mk, mk + 0.6)} w={190} n={5} />
            {[[700, 930, 0.62], [860, 900, 0.7], [1290, 890, 0.72], [1470, 880, 0.64], [1640, 900, 0.7]].map(([x, y, s], i) => <Rice key={i} t={t} x={x} y={y} s={s} seed={i * 0.2} />)}
            <Rice t={t} x={1060} y={950} s={1.05 * (0.9 + 0.1 * pr(t, mk + 0.4, sl + 0.3, back))} face look={t > mk + 0.3 ? 'grin' : 'smile'} lx={-0.7} ly={-0.8} />
            {/* sunlight becomes food in the leaves */}
            {t > mk + 0.4 && [0, 1, 2, 3, 4].map((i) => { const p = (t * 0.8 + i * 0.21) % 1; return <circle key={i} cx={mix(1060 + (i - 2) * 80, 1066, p)} cy={mix(690, 820, p)} r={13 * Math.sin(p * Math.PI)} fill="#ffe36a" stroke="#e8902a" strokeWidth={4} />; })}
            <Nip t={t} x={go(t, and, mk, 720, 850)} y={1040} s={0.6} look={t > sl - 0.2 ? 'shock' : 'sly'} lx={t > sl - 0.2 ? -0.9 : 0.8} ly={-0.8} lens={t < sl - 0.2} />
          </Set>
        )],
        [the, () => (
          <Set id="hill" v={u} blur={1}>
            <Rays x={S[0]} y={S[1]} n={18} r={1700} c="#fff3b0" o={0.26} a={t * 8} />
            {e3.map((e, i) => <Wire key={i} t={t} d={`M${S[0]} ${S[1]}Q${mix(S[0], e[0], 0.3)} ${mix(S[1], e[1], 0.75)} ${e[0]} ${e[1] - [120, 160, 250][i]}`} w={14} from={1 - pr(t, the - 0.1 + i * 0.1, the + 0.45 + i * 0.1)} />)}
            <Sun t={t} x={S[0]} y={S[1]} r={150} look={t < ag ? 'smile' : t < ag + 0.55 ? 'shock' : 'whistle'} lx={t < ag + 0.55 ? 0 : 0.9} ly={t < ag + 0.55 ? 0.5 : -0.8} sq={0.12 * bump(t, ag, ag + 0.3)} />
            <Shade x={e3[0][0]} y={e3[0][1] + 42} w={150} /><Shade x={e3[2][0]} y={e3[2][1] + 60} w={80} />
            <Panels t={t} x={e3[0][0]} y={e3[0][1] + 40} s={1.15} n={1} up={1} shine={1} />
            <Windmill t={t} x={e3[1][0]} y={1130} s={0.62} look="grin" ly={-0.8} lx={0} />
            <g transform={`translate(${e3[2][0]} ${e3[2][1]})`}><Rice t={t} x={0} y={60} s={0.85} face look="grin" lx={-0.6} ly={-0.8} /></g>
            <Nip t={t} x={1310} y={1010} s={0.8} look={t > ag ? 'shock' : 'flat'} lx={-0.7} ly={-0.9} up={hop(t, ag, 0.4, 90)} hat={hop(t, ag, 0.6, 70)} l={t > ag ? [-130, -200] : undefined} r={t > ag ? [130, -200] : undefined} />
          </Set>
        )],
      ]} />
    </g>
  );
};

/* 13  So do not stop at the switch. Follow the energy back. */
const S13: React.FC<T> = ({t}) => {
  const stop = wd(13, 'stop'), sw = wd(13, 'switch') - 0.1, fo = wd(13, 'Follow') - 0.15, bk = wd(13, 'back');
  const v = fly(t, [[L(13) - 0.4, 600, 640, 1.22], [stop, 760, 645, 1.26], [sw, 900, 650, 1.32], [fo, 930, 645, 1.3], [bk, 1290, 615, 1.2], [LE(13) + 0.7, 1310, 610, 1.18]]);
  const x = kf(t, [[L(13) - 0.4, 420], [sw - 0.2, 770], [fo, 770], [bk + 0.35, 1540], [bk + 0.9, 1640]], lin);
  return (
    <g><Paint />
      <Set id="fair" v={v} blur={0.9}>
        <Sun t={t} x={1540} y={345} r={74} look={t > fo + 0.3 ? 'worry' : 'whistle'} lx={t > fo ? -0.8 : -0.8} ly={t > fo ? 0.8 : -0.8} />
        <Wire t={t} d="M2100 640Q1800 900 1500 930T1060 905" w={14} />
        <Wire t={t} d="M960 905Q820 960 660 930T560 905" w={14} /><Wire t={t} d="M960 925Q640 1010 420 980T250 900" w={14} />
        <Lamp t={t} x={250} y={910} s={1.05} look="smile" lx={0.7} /><Fan t={t} x={570} y={910} s={1.05} look="smile" lx={0.7} />
        <Switch t={t} x={1010} y={930} s={1.05} look={t > sw - 0.2 && t < fo ? 'talk' : 'smile'} lx={t > fo ? 0.9 : -0.5} ly={-0.5} shake={t > stop - 0.35 && t < sw + 0.4 ? Math.sin((t - stop) * 14) * 0.8 : 0} />
        <Nip t={t} x={x} y={1022} s={0.74} look={t < sw ? 'sly' : t < fo ? 'flat' : 'sly'} lx={0.9} ly={t < fo ? -0.6 : -0.4} lens hat={hop(t, sw, 0.35, 26)} />
      </Set>
    </g>
  );
};

/* 14  And who is turning the giant wheel? Look behind you, Inspector. It has been there all day, looking innocent. "Sun! ..." */
const S14: React.FC<T> = ({t}) => {
  const look = wd(14, 'Look'), beh = wd(14, 'behind'), you = wd(14, 'you'), it = wd(14, 'It') - 0.2, inno = wd(14, 'innocent'), sun = wd(14, 'Sun') - 0.35, ar = wd(14, 'arrest');
  const v = fly(t, [[L(14) - 0.4, 960, 540, 1.03], [look - 0.2, 960, 540, 1.03], [look + 0.5, 820, 540, 1.15], [it, 800, 540, 1.17], [it + 0.9, 600, 330, 2.1], [inno, 560, 300, 2.4], [sun, 560, 300, 2.5]]);
  const w = knock(fly(t, [[sun, 820, 550, 1.1], [ar, 800, 550, 1.13], [LE(14) + 0.7, 780, 550, 1.18]]), t, ar + 0.1, 10);
  // the wrong way, twice; then slowly up
  const lx = kf(t, [[L(14), 0], [look - 0.1, 0], [beh, 1], [you + 0.05, 1], [you + 0.2, -0.2], [you + 0.45, 1], [it + 0.1, 1], [it + 0.6, -0.9]]), X = kf(t, [[look, 850], [beh + 0.1, 900], [you + 0.1, 900], [you + 0.5, 960]]);
  return (
    <g><Paint />
      <Cuts t={t} list={[
        [0, () => (
          <Fair t={t} v={v} notes wheel={{look: 'sleepy', ly: 0.3}}>
            <Nip t={t} x={X} y={1000} s={0.62} look={t > look ? 'flat' : 'sly'} lx={lx} ly={t > it ? -1 : 0} lens={t < look} l={t > look ? [-120, -120] : undefined} />
          </Fair>
        )],
        [sun, () => (
          <Fair t={t} v={w} sl={t < ar ? 'whistle' : 'shock'} slx={t < ar ? 0.8 : 0.4} sly={t < ar ? -0.8 : 0.9} wheel={{look: t > ar ? 'grin' : 'shock', lx: -0.9, ly: 0.2, mood: 'laugh', gmood: 'laugh'}}>
            <Nip t={t} x={730} y={1000} s={0.95} up={hop(t, ar - 0.1, 0.5, 110) + hop(t, ar + 0.45, 0.4, 60)} look="flat" talk={t < ar + 0.3} lx={-0.8} ly={-1} l={[-150, -230 + sn(t, 0.35) * 10]} r={[130, -170]} hat={hop(t, ar, 0.5, 30)} />
            {(() => { const u = hop(t, ar - 0.1, 0.5, 110) + hop(t, ar + 0.45, 0.4, 60), cx = 730 - 176, cy = 1000 - u - 285 + sn(t, 0.35) * 10; return <Cuffs p={[cx, cy]} q={[cx - 6 + sn(t, 0.8) * 12, cy + 74]} r={25} open={0.7} open2={0.7} sag={0} />; })()}
          </Fair>
        )],
      ]} />
    </g>
  );
};

/* 15  But the Sun just slides down behind the sea. It has escaped. Never mind, Inspector. It will be back in the morning. */
const SEA = 757;
const S15: React.FC<T> = ({t}) => {
  const sl = wd(15, 'slides') - 0.25, sea = wd(15, 'sea') + 0.15, esc = wd(15, 'escaped'), snap = esc + 0.42, never = wd(15, 'Never'), ins = wd(15, 'Inspector'), it = wd(15, 'It', 2), off = LE(15) + 0.9;
  const y = kf(t, [[L(15) - 0.4, 470], [sl, 585], [sl + 0.35, 612], [sea, 985]], lin), v = knock(fly(t, [[L(15) - 0.4, 960, 580, 1.15], [sl, 960, 600, 1.2], [sea, 960, 640, 1.3], [esc, 960, 760, 1.7], [never, 960, 780, 1.9], [it, 980, 740, 1.6], [off, 980, 600, 1.1], [off + 3, 960, 560, 1.03]]), t, snap, 6);
  const X = t < off ? 960 : go(t, off, off + 3.6, 960, 1430), gx = kf(t, [[never - 0.3, 1560], [ins, 1215]]), tied = t >= snap, pull = pr(t, sea - 0.1, sea + 0.32), rx = mix(960, X - 34, pull), ry = mix(585, 940, pull), rr = mix(152, 30, pull);
  return (
    <g><Paint />
      <Set id="sunset" v={v}>
        <clipPath id="sky"><rect x={-100} y={-60} width={2120} height={SEA + 60} /></clipPath>
        <g clipPath="url(#sky)"><Sun t={t} x={960} y={y} r={118} look={t < sl ? 'whistle' : 'sly'} lx={t < sl ? 0.8 : -0.5} ly={t < sl ? -0.8 : 0.7} /></g>
        {/* its reflection on the water */}
        {y < 900 && <g opacity={0.75}>{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={960 - (120 - i * 16) + sn(t, 2, i * 0.2) * 14} y={SEA + 14 + i * 24} width={(120 - i * 16) * 2} height={10} rx={5} fill="#fff3b0" />)}</g>}
        <Shimmer t={t} y0={775} y1={900} n={40} c="#fff6d8" />
        {t > never - 0.3 && <Gull t={t} x={t < off ? gx : gx + (X - 960)} y={1000 - (t < ins ? 150 * (1 - pr(t, never - 0.3, ins)) : 0) - Math.abs(Math.sin(t * 7)) * (t > off ? 26 : 0)} s={0.95} flip={t < off} hold={<Key t={t} s={0.62} />} fly={t < ins - 0.05 ? 1 : 0} lx={t < off ? 0.4 : 0.8} ly={0.3} />}
        <Nip t={t} x={X} y={1010} s={0.9} look={t < sea ? 'flat' : t < snap ? 'shock' : t < ins + 0.15 ? 'worry' : t < off ? 'shock' : 'flat'} lx={t < sea ? 0.4 : t > snap && t < ins ? 0 : t > ins && t < it + 0.5 ? 0.9 : t < off - 0.35 ? 0 : 0.9} ly={t < sea ? -0.8 : t > snap + 0.2 && t < never + 0.3 ? 0.9 : 0} sq={0.1 * bump(t, snap, snap + 0.25)} hat={hop(t, snap, 0.45, 46)} up={t > off ? Math.abs(Math.sin(t * 8)) * 7 : 0}
          l={tied ? [-34, -62] : [mix(-150, -92, pull), mix(-300, -72, pull)]} r={tied ? [34, -62] : [mix(150, 92, pull), mix(-300, -72, pull)]} />
        {/* the cuffs: held up round the Sun, then closed on himself */}
        {!tied ? (pull < 0.95 ? (
          <g fill="none">
            <path d={`M${960 + rr * 0.86} ${ry + rr * 0.5}Q${1130 - pull * 80} ${ry + 150} ${mix(1225, X + 60, pull)} ${mix(690, 930, pull)}`} stroke={LN} strokeWidth={15} strokeLinecap="round" /><path d={`M${960 + rr * 0.86} ${ry + rr * 0.5}Q${1130 - pull * 80} ${ry + 150} ${mix(1225, X + 60, pull)} ${mix(690, 930, pull)}`} stroke="#dfe9f3" strokeWidth={7} strokeDasharray="10 9" />
            <Ring x={mix(1240, X + 60, pull)} y={mix(728, 940, pull)} r={36} open={0.5} />
            <circle cx={960} cy={ry} r={rr} stroke={LN} strokeWidth={mix(42, 16, pull)} /><circle cx={960} cy={ry} r={rr} stroke="#dfe9f3" strokeWidth={mix(27, 9, pull)} /><path d={`M${960 - rr * 0.8} ${ry - rr * 0.6}A${rr} ${rr} 0 0 1 ${960 - rr * 0.2} ${ry - rr * 0.98}`} stroke="#fff" strokeWidth={9 * (1 - pull) + 2} strokeLinecap="round" />
          </g>
        ) : <Cuffs p={[rx, ry]} q={[X + 42, 940]} r={30} open={0.6 * (1 - pr(t, snap - 0.15, snap))} sag={10} />)
          : <Cuffs p={[X - 36, 1010 - 58 - (t > off ? Math.abs(Math.sin(t * 8)) * 7 : 0)]} q={[X + 36, 1010 - 58 - (t > off ? Math.abs(Math.sin(t * 8)) * 7 : 0)]} r={22} sag={9} />}
        {t > snap && <Poof t={t} a={snap} x={X} y={940} r={50} n={8} c="#ffffff" />}
      </Set>
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0}, {C: S1, from: ['#ffe08a', 520, 700]}, {C: S2, k: 'cut'}, {C: S3, from: ['#ffd447', 960, 900]}, {C: S4, from: ['#f27a63', 960, 420]}, {C: S5, from: ['#fff4cf', 960, 700]}, {C: S6, k: 'cut'}, {C: S7, k: 'cut'},
  {C: S8, from: ['#ffffff', 960, 400]}, {C: S9, from: ['#a29bb5', 500, 700]}, {C: S10, from: ['#ffd447', 960, 300]}, {C: S11, from: ['#7fd8ad', 700, 800]}, {C: S12, k: 'cut'}, {C: S13, from: ['#ffd447', 960, 330]}, {C: S14, from: ['#ffffff', 960, 460]}, {C: S15, from: ['#ffcf6a', 560, 300]},
];
export {Pop, Iris, millA, rim};
