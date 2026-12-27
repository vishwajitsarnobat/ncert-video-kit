// "Why Does the Snail's Boat Keep Sinking?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Glow, L, LE, Motes, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene} from '@kit';
import {Board, Recap, Ribbon} from './text';
import {
  Ant, Behind, Blob, Bub, Bubbles, Cloth, Cup, DEEP, Deep, Dip, Drip, FLOOR, FoilBall, Frog, HAND, Hat, Kid, Pad, Paint, Pebble, Pumpkin, PUMP_WL, RIM, Scene2,
  Speed, Splash, Spoon, Table, Up, WL, World, Zoom, arc, at, boing, lin, popIn, wave, type Look2,
} from './cast';
import {Balance, Butterfly, DECK, Fan, Jetty, Mud, PaperBoat, Petals, Ship, Tadpole, Thought, Trophy} from './props';

type S = React.FC<{t: number}>;
const BALL = 0.85, // the foil ball, drawn so that the floating cup pushes away about 2.7 times its volume
  LOAD = 72; // how deep the foil boat sits with the captain in it
/** falls faster and faster, then drifts to rest */
const sinkY = (t: number, a: number, b: number, y0: number, y1: number) => { const k = cl((t - a) / (b - a)); return mix(y0, y1, k < 0.85 ? (k * k) / 0.81 : 0.892 + 0.108 * eo((k - 0.85) / 0.15)); };
/** the camera goes down together with the thing that sinks */
const ride = (t: number, a: number, b: number, y: number, v: ReturnType<typeof fly>) => (t > a && t < b ? {...v, cy: y + sn(t, 5.9, 0.3) * 6} : v);
/** the mouth opens on every spoken word of the order */
const talk = (t: number, a: number) => (t < a ? 0 : Math.abs(Math.sin((t - a) * 11)) * cl((a + 1 - t) * 4));
const Dust: React.FC<{t: number; a: number; x: number; y: number; s?: number}> = ({t, a, x, y, s = 1}) => {
  const k = (t - a) / 1.1;
  return k < 0 || k > 1 ? null : <g>{[...Array(9)].map((_, i) => <circle key={i} cx={x + (i - 4) * 44 * s * (0.5 + eo(k))} cy={y - 14 - rnd(i) * 60 * s * eo(k)} r={(26 + 20 * rnd(i * 3)) * s * (1 - k * 0.4)} fill="#e9dcb4" opacity={0.75 * (1 - k)} />)}</g>;
};
/** the uncle never leaves the pond when Meher is near it */
const Uncle: React.FC<{t: number; x?: number; y?: number; gh?: number; mood?: any; was?: any; since?: number; lx?: number; ly?: number; lean?: number; dip?: number}> = ({t, x = 1490, y = 1440, gh = 1050, ...q}) => <Kid t={t} id="uncle" x={x} y={y} gh={gh} mood="happy2" lx={-0.5} ly={0.5} seed={0.8} {...q} />;

/* 0: the bottom of a pond */
const S0: S = ({t}) => {
  const up = wd(0, 'snail') - 0.12, full = wd(0, 'Full'), stop = wd(0, 'What'), boat = wd(0, 'boat'), wrong = wd(0, 'wrong');
  const rise = pr(t, up, up + 0.75, back), v = knock(fly(t, [[0, 700, 1850, 1.85], [1.1, 720, 1800, 1.6], [3.6, 720, 1770, 1.42], [full, 730, 1770, 1.44], [stop, 730, 1770, 1.46], [wrong + 0.35, 1165, 1780, 1.2], [9, 1180, 1780, 1.26]]), t, full, 14, 0.6);
  const shout = t > full && t < stop - 0.1, X = 700, wind = pr(t, full - 0.35, full - 0.05), look = pr(t, stop + 0.2, stop + 0.6);
  return (
    <g>
      <Paint />
      <Deep t={t} v={v} over={
        <g>
          <Bubbles t={t} x={X + 90} y={1760} n={6} w={90} h={620} r={18} b={full} />
          {[...Array(12)].map((_, i) => { const a = full + i * 0.09, q = (t - a) / 1.7; return q > 0 && q < 1 ? <Bub key={i} x={X + 150 + eo(q) * (150 + 60 * rnd(i)) + Math.sin(t * 6 + i) * 10} y={1810 - q * (260 + 180 * rnd(i * 3))} r={(12 + 22 * rnd(i * 5)) * (1 - q * 0.3)} /> : null; })}
          <Motes t={t} n={26} c="#ffffff" o={0.5} r={3} />
        </g>
      }>
        {/* the boat that went wrong */}
        <g transform={`translate(0 ${boing(t, boat, 0.3) * -5})`}><Cup t={t} x={1690} y={FLOOR + 34} r={-21 + boing(t, boat, 0.3) * 3} s={0.95} name /></g>
        <Mud x={1710} y={FLOOR + 36} w={250} h={62} />
        {t > boat && <g><Bubbles t={t} x={1660} y={1790} n={5} w={70} h={420} r={24} a={boat} b={boat + 0.7} v={420} /></g>}
        <Tadpole t={t} x={kf(t, [[2.0, 1900], [3.7, 1130], [6.3, 1120], [7.6, 400]], eio)} y={1660 + sn(t, 1.9) * 16} s={0.8} flip lx={t > 3.7 && t < 6.3 ? 1 : 0.2} />
        <clipPath id="ground"><path d={`M0 0H2000V${FLOOR + 40}H0Z`} /></clipPath>
        <g clipPath="url(#ground)"><Zoom t={t} x={X} y={mix(FLOOR + 225, FLOOR + 6, rise)} s={1.05} sq={-0.16 * (1 - rise) + 0.13 * wind * (t < full ? 1 : 0) + (t > full ? -0.1 * boing(t, full, 0.4, 3) : 0)}
          mood={shout ? 'shout' : t < up + 0.5 ? 'shock' : t > stop + 0.1 ? (t > boat - 0.1 ? 'sad' : 'calm') : 'stern'} talk={talk(t, full)} arm={t > full - 0.05 && t < stop + 0.1 ? 4 + boing(t, full, 0.25) * 9 : null} sway={shout ? 14 : look * 6}
          lx={t > stop ? (t > boat + 0.25 ? 0 : 0.9 * look) : t > 3 && t < 4.2 ? 0 : 0.5} ly={t > boat + 0.25 ? 0.1 : 0} hat={[0, t < up ? 26 + Math.abs(sn(t, 0.5)) * -14 : boing(t, up + 0.45, 0.3) * -8]} hatR={t < up ? -9 : boing(t, up, 0.5, 3) * 12} /></g>
        <Mud x={X - 6} y={FLOOR + 34} w={260} h={84} />
        <Dust t={t} a={up} x={X} y={FLOOR - 10} />
        <Dust t={t} a={full} x={X} y={FLOOR - 10} s={0.8} />
      </Deep>
    </g>
  );
};

/* 1: Captain Zoom, and the great boat race */
const PAD0: P = [960, 946];
const S1: S = ({t}) => {
  const cap = wd(1, 'Captain'), wet = wd(1, 'wet'), but = wd(1, 'But'), but2 = but - 0.08, race = wd(1, 'race'), lose = wd(1, 'losing'), and = wd(1, 'and'), a0 = L(1) - 0.32, fall = wd(1, 'mind') + 0.05;
  if (t < but2) {
    const land = cap, p = t < land ? arc(t, a0 + 0.22, land, [760, 1560], PAD0, 330) : PAD0, k = cl((t - a0) / (land - a0));
    const v = knock(knock(fly(t, [[a0, 760, 1700, 1.4], [a0 + 0.55, 900, 900, 1.1], [land, 960, 800, 1.25], [wd(1, 'pond'), 960, 770, 1.42], [wet, 960, 760, 1.5], [but, 970, 760, 1.56]]), t, land, 14), t, fall + 0.1, 10, 0.6);
    const soak = cl((t - fall) / 0.12) * (1 - pr(t, fall + 0.65, fall + 0.95)), wetNow = t > fall + 0.1;
    return (
      <g>
        <Paint />
        <Deep t={t} v={v} amp={7 + 14 * soak} back={<Behind><Frog t={t} x={1640} y={RIM(1640) + 10} s={0.42} lx={-1} /></Behind>} over={
          <g>
            <Splash t={t} a={a0 + 0.42} x={850} y={WL} s={1} seed={3} />
            {/* a big leaf tips over */}
            <g transform={`translate(${1558 + 620 * (1 - pr(t, wd(1, 'does') + 0.15, wd(1, 'does') + 0.6))} ${374 - 300 * (1 - pr(t, wd(1, 'does') + 0.15, wd(1, 'does') + 0.6))}) rotate(${mix(4, -16, pr(t, fall - 0.35, fall, eio)) + boing(t, fall + 0.3, 0.5, 3) * 5})`} strokeLinejoin="round"><path d="M260 -30Q20 -170 -520 60Q-250 150 -40 92Q120 60 260 -30Z" fill="url(#cLeaf)" stroke="#2d5b33" strokeWidth={8} /><path d="M250 -24Q0 -60 -490 62M80 -44L20 -100M-60 -34L-130 -78M-190 -8L-260 -30M40 -40L20 60M-100 -26L-130 80" stroke="#d5f09a" strokeWidth={6} fill="none" opacity={0.8} /></g>
            {t > fall && t < fall + 0.95 && (() => {
              // the water runs off the tip, over the hat and down the shell
              const top = mix(585, 945, pr(t, fall + 0.62, fall + 0.95, ei)), low = mix(585, 945, pr(t, fall, fall + 0.16, ei)), wob = (i: number) => Math.sin(t * 38 + i * 2) * 7, wd2 = (y: number) => (y < 640 ? mix(24, 74, (y - 585) / 55) : mix(74, 118, (y - 640) / 305)), cx = (y: number) => mix(1078, 1082, (y - 585) / 360), ys = [...Array(9)].map((_, i) => mix(top, low, i / 8));
              if (low - top < 12) return null;
              const side = (k: number) => ys.map((y, i) => `${cx(y) + k * wd2(y) + wob(i + k)} ${y}`);
              return <g strokeLinejoin="round" strokeLinecap="round"><path d={`M${side(-1).join('L')}Q${cx(low)} ${low + 46} ${side(1).reverse().join('L')}Q${cx(top)} ${top - 26} ${side(-1)[0]}Z`} fill="#8fdcf2" stroke="#fff" strokeWidth={7} opacity={0.72} />{[-0.5, 0, 0.5].map((k) => <path key={k} d={`M${ys.map((y, i) => `${cx(y) + k * wd2(y) + wob(i + 3 + k * 5) * 0.6} ${y}`).join('L')}`} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="60 46" strokeDashoffset={-t * 900 + k * 70} opacity={0.75} />)}</g>;
            })()}
            {t > fall && <Splash t={t} a={fall + 0.08} x={960} y={930} s={0.9} seed={7} d={0.9} />}
            {wetNow && [0, 1, 2, 3].map((i) => { const q = (t * 1.3 + i * 0.27) % 1; return <Drip key={i} x={[1010, 1112, 860, 800][i]} y={mix([690, 700, 760, 860][i], 940, q * q)} r={10} o={t > fall + 0.6 ? 1 - q * 0.5 : 0} />; })}
          </g>
        }>
          <Pad x={PAD0[0]} y={PAD0[1] + 8 + boing(t, land, 0.4) * 14} w={250} />
          <Zoom t={t} x={p[0]} y={p[1] + (t > land ? boing(t, land, 0.4) * 14 : 0)} r={t < land ? (1 - k) * -360 : 0} s={1} sq={t > land ? boing(t, land, 0.32, 5) * 0.22 : -0.1} mood={t < land ? 'shock' : wetNow && t > wet + 0.25 ? 'smug' : 'stern'} lx={t > wet + 0.2 ? 0 : 0.3}
            salute={t > land && t < wd(1, 'pond') ? pr(t, land, land + 0.2, back) : 0} hat={[0, soak * 12 + (t < land ? -26 : 0)]} hatR={wetNow ? 7 : 0} medal />
          {t > wet + 0.4 && <path d={`M1130 838Q${1180 + 20} ${800} ${1130 + 170 * cl((t - wet - 0.4) * 4)} ${838 + 90 * cl((t - wet - 0.4) * 4) ** 2}`} fill="none" stroke="#bdeeff" strokeWidth={13} strokeLinecap="round" />}
        </Deep>
        <Ribbon t={t} a={cap} b={wd(1, 'does') + 0.1} x={960} y={200} s={92} c="#24457a">Captain Zoom</Ribbon>
      </g>
    );
  }
  if (t < and - 0.12) {
    const v = fly(t, [[but, 960, 610, 1.1], [race, 960, 600, 1.05], [17, 960, 600, 1.07]]);
    return (
      <g>
        <Paint />
        <World v={v}>
          <Scene2 id="finish" flip />
          <Crowd t={t} jump={1} />
          <Cloth t={t} x0={208} x1={1724} y={576} h={118} q="START" s={92} />
          <Pad x={830} y={872} w={120} /><Pad x={1150} y={900} w={140} /><Pad x={960} y={1000} w={270} />
          {[[770, 868], [830, 872], [890, 866], [1080, 896], [1150, 900], [1215, 894], [800, 996], [880, 1004], [960, 1008], [1040, 1004], [1120, 996]].map(([x, y], i) => <Ant key={x} t={t} x={x} y={y} s={0.95} seed={i + 60} jump={1} flag={i % 2 ? HUES[i % 4] : null} flip={x > 960} />)}
          <Cheer t={t} jump={1} />
        </World>
        <Confetti t={t} a={wd(1, 'great')} x={330} y={760} n={26} v={900} seed={2} /><Confetti t={t} a={wd(1, 'boat')} x={1600} y={760} n={26} v={900} seed={8} />
      </g>
    );
  }
  const v = fly(t, [[and - 0.12, 960, 760, 1.55], [lose, 1000, 740, 1.75], [19.4, 1010, 730, 1.95]]), g = pr(t, lose - 0.05, lose + 0.25);
  return (
    <g>
      <Paint />
      <Deep t={t} v={v} blur={1}>
        <Pad x={960} y={954} w={330} />
        <Zoom t={t} x={910} y={946} s={1.1} mood={t > lose - 0.05 ? 'glare' : 'smug'} lx={t > lose + 0.25 ? 0 : t > lose - 0.05 ? 0.9 : 0.4} ly={t > lose - 0.05 ? 0 : 0.7} rub={t < lose - 0.05 ? t : undefined} medal sway={g * 8} />
        <Ant t={t} x={1215} y={952} s={1} bored lx={-1} />
      </Deep>
      {t < lose + 0.1 && <Sparks t={t} n={5} x={1070} y={790} w={130} h={110} c="#fffbe0" r={24} />}
    </g>
  );
};
/** ants on the lily pads and along the rim of the flipped "finish" picture */
const HUES = ['#f2a81d', '#d8452f', '#3a7fc4', '#ffffff'];
const Crowd: React.FC<{t: number; jump: number; lx?: number; shock?: boolean}> = ({t, jump, lx, shock}) => <g>{[...Array(15)].map((_, i) => { const x = 330 + i * 90 + rnd(i) * 20; return <Ant key={i} t={t} x={x} y={772 + ((x - 960) / 960) ** 2 * 22} s={0.5} seed={i + 1} jump={jump} flag={i % 3 ? null : HUES[i % 4]} flip={i % 2 === 0} lx={(lx ?? 0) * (i % 2 === 0 ? -1 : 1)} shock={shock} />; })}</g>;
const Cheer: React.FC<{t: number; jump: number; flip?: boolean; lx?: number; shock?: boolean}> = ({t, jump, flip, lx = 0, shock}) => <g>{([[1470, 938], [1540, 948], [1610, 936], [590, 878], [520, 882], [330, 915], [255, 925]] as P[]).map(([x, y], i) => <Ant key={i} t={t} x={flip ? 1920 - x : x} y={y} s={0.92} seed={i + 20} jump={jump} flag={HUES[i % 4]} flip={i % 2 === 1} lx={lx * (i % 2 ? -1 : 1)} shock={shock} />)}</g>;

/* 2: light things float, says Meher */
const S2: S = ({t}) => {
  const she = wd(2, 'So') - 0.1, go = wd(2, 'Full') - 0.16, glub = wd(2, 'Glub'), boats = wd(2, 'builds') - 0.05, peb = wd(2, 'tiny');
  if (t < she) {
    const v = fly(t, [[18.4, 975, 594, 1.035], [21, 960, 594, 1.045], [boats, 950, 594, 1.035], [she, 940, 594, 1.05]], 0.5);
    const k = popIn(t, L(2) - 0.05, 0.4) * (1 - pr(t, boats - 0.35, boats - 0.1, ei));
    return (
      <g>
        <Paint />
        <World v={v}>
          <Scene2 id="glasshouse" />
          {[0, 1, 2].map((i) => { const a = boats + i * 0.2, q = popIn(t, a, 0.3), x = 800 + i * 215; return q > 0 && <Dip key={i} t={t} x={x} y={858 - (i % 2) * 34} w={62} o={0.3}><PaperBoat x={x} y={866 - (i % 2) * 34 + sn(t, 1.7, i * 0.3) * 4} s={0.95 * q} r={sn(t, 2.1, i * 0.4) * 5} c={['#ffd45e', '#ff9f8a', '#8fd6f0'][i]} /></Dip>; })}
          <Kid t={t} id="uncle" x={1560} y={1104} gh={890} mood="happy2" lx={-0.8} ly={0.2} seed={0.8} />
          <Kid t={t} id="explain" x={390} y={1102} gh={890} mood={t > boats ? 'happy' : 'happy2'} was="happy2" since={boats} lx={0.5} ly={t > boats ? 0.4 : -0.4} lean={pr(t, wd(2, 'sink'), wd(2, 'sink') + 0.2) * 2 - pr(t, wd(2, 'float'), wd(2, 'float') + 0.2) * 3} />
          {k > 0 && [[600, 540, 18], [645, 485, 28]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r * k} fill="#fffdf6" stroke="#5f86a8" strokeWidth={7} />)}
          <Thought t={t} x={1000} y={348} k={k} sink={wd(2, 'sink')} float={wd(2, 'float')} />
        </World>
      </g>
    );
  }
  if (t < go) {
    const [hx, hy] = at('drop', 660, 1180, 1050, ...HAND.drop, sn(t, 3) * 0.5);
    const v = fly(t, [[she, 900, 700, 1.18], [peb - 0.35, 910, 705, 1.2], [peb + 0.1, 1010, 730, 1.4], [go, 1010, 733, 1.43]]);
    return (
      <g>
        <Paint />
        <Deep t={t} v={v} back={<Behind><Uncle t={t} /><Kid t={t} id="drop" x={660} y={1180} gh={1050} lean={sn(t, 3) * 0.5} mood="happy2" lx={0.7} ly={0.2} /></Behind>}>
          <Pad x={1130} y={952} w={150} />
          <Zoom t={t} x={1125} y={946} s={0.62} flip mood={t > peb + 0.3 ? 'smug' : 'stern'} lx={0.8} ly={-0.6} arm={null} salute={pr(t, peb + 0.3, peb + 0.5)} medal />
          <Pebble x={hx} y={hy + 34} s={0.24} />
          {t > peb && <Sparks t={t} n={5} x={hx - 70} y={hy - 30} w={140} h={110} c="#ffffff" r={20} />}
        </Deep>
      </g>
    );
  }
  return <Sink t={t} go={go} off={wd(2, 'ahead') + 0.02} hit={glub - 0.12} thing={<Pebble x={0} y={0} name />} top={124} hatLag={0.12} />;
};
/** the captain gives his order, slides off the jetty on something and goes straight down. hatLag = how much later the hat arrives */
const Sink: React.FC<{t: number; go: number; off: number; hit: number; thing: React.ReactNode; top: number; hatLag: number; low?: number; old?: React.ReactNode}> = ({t, go, off, hit, thing, top, hatLag, low = 0, old}) => {
  const lip = off + 0.17, x = kf(t, [[go, 560], [off - 0.12, 600], [lip, 905], [lip + 0.2, 960]], lin), deck = WL - 78 - low;
  const wet = lip + 0.12, y = t < lip ? deck : t < wet ? mix(deck, WL + 60, ((t - lip) / 0.12) ** 2) : sinkY(t, wet, hit, WL + 60, FLOOR - low), down = t > wet;
  const v = knock(ride(t, wet, hit, y - 165, fly(t, [[go, 740, 790 - (top - 124) * 1.3, 1.42], [off, 840, 790 - (top - 124) * 1.5, 1.38], [lip, 890, 800 - (top - 124) * 1.4, 1.35], [wet, 960, 855, 1.35], [hit, 960, 1790, 1.4], [hit + 1.2, 960, 1790, 1.55]])), t, hit, 22);
  const hatY = hatLag > 0.3 ? kf(t, [[wet, y - top - 250], [wet + 0.15, WL + 20], [hit + hatLag, FLOOR - low - top - 236]], lin) : 0, hatNow = hatLag > 0.3 && t > wet && t < hit + hatLag;
  return (
    <g>
      <Paint />
      <Deep t={t} v={v} amp={down ? 16 : 6} back={<Behind><Kid t={t} id="drop" x={320} y={1180} gh={1050} mood={down ? 'shock' : 'happy2'} was="happy2" since={wet} lx={0.9} ly={0.6} /></Behind>} over={
        <g>
          <Splash t={t} a={wet - 0.02} x={960} y={WL} s={1.1} seed={5} />
          {down && t < hit + 0.3 && <Bubbles t={t} x={x} y={y - 120} n={14} w={260} h={420} r={22} v={520} />}
          {t > hit + 0.1 && <Bubbles t={t} x={x + 130} y={y - top - 110} n={4} w={30} h={420} r={26} v={300} a={hit + 0.1} />}
        </g>
      }>
        {old}
        <Jetty x={890} bend={t > off && t < lip + 0.05 ? 14 : boing(t, lip + 0.05, 0.22) * -12} />
        <g transform={`translate(${x} ${y}) rotate(${down && t < hit ? sn(t, 0.5) * 3 : 0})`}>
          {thing}
          <Zoom t={t} x={-6} y={-top} s={0.92} mood={t > hit + 0.25 ? 'stern' : 'shout'} talk={talk(t, go + 0.16)} arm={3 + (t > hit ? boing(t, hit, 0.3) * 8 : 0)} lx={t > hit + 0.3 ? 0 : 0.7} hat={hatNow ? null : [0, down && t < hit ? -44 : t < hit + hatLag + 0.02 && hatLag < 0.3 ? 0 : boing(t, hit + hatLag, 0.24) * -14]} sq={t > hit ? boing(t, hit, 0.3, 5) * 0.18 : down ? -0.08 : 0} />
        </g>
        {hatNow && <Hat x={x + 110 + Math.sin((t - wet) * 7) * 46} y={hatY} r={Math.sin((t - wet) * 7) * 20} s={0.92} />}
        <Dust t={t} a={hit} x={960} y={FLOOR} s={1.2} />
      </Deep>
    </g>
  );
};

/* 3: Splash! */
const S3: S = ({t}) => {
  const hit = wd(3, 'Splash'), under = wd(3, 'in') - 0.1, heavy = wd(3, 'heavier'), rise = wd(3, 'And'), pop = wd(3, 'floats'), stare = wd(3, 'The', 2) - 0.02;
  if (t < under) {
    const fl = cl((t - hit) / 1.5), v = knock(fly(t, [[28.3, 960, 600, 1.03], [hit + 0.4, 960, 590, 1.03], [under, 960, 600, 1.04]]), t, hit, 34, 0.8);
    const up = (i: number): [number, number, number] => { const k = cl(fl * (0.92 + 0.16 * rnd(i))), slow = k < 0.5 ? 0.5 * Math.sin(k * Math.PI) ** 0.7 : 1 - 0.5 * Math.sin(k * Math.PI) ** 0.7; return [slow, Math.sin(slow * Math.PI), k]; };
    const fallP = pr(t, hit - 0.34, hit, (q) => q * q);
    return (
      <g>
        <Paint />
        <World v={v}>
          <Scene2 id="glasshouse" />
          <ellipse cx={960} cy={820} rx={300 + 500 * cl(t - hit)} ry={(300 + 500 * cl(t - hit)) * 0.1} fill="none" stroke="#fff" strokeWidth={12} opacity={t > hit ? 0.8 * (1 - cl(t - hit)) : 0} />
          {t < hit + 0.05 && <Pumpkin t={t} x={mix(1130, 960, fallP)} y={mix(330, 800, fallP)} s={0.62} r={mix(-40, 12, fallP)} mood="oops" />}
          <Splash t={t} a={hit - 0.02} x={960} y={850} s={2.2} n={30} d={1.5} />
          {t > hit + 0.5 && <Bubbles t={t} x={960} y={860} n={8} w={280} h={60} r={24} v={90} />}
          {[...Array(9)].map((_, i) => { const [k, h] = up(i), x = mix(700 + i * 62, 330 + i * 160, k); return <g key={i} transform={`translate(${x} ${mix(830, 860, k) - h * (360 + 200 * rnd(i * 3))}) rotate(${k * (i % 2 ? 360 : -360)})`}><Ant t={t} x={0} y={30} s={0.85} seed={i} jump={0} flag={i % 3 ? null : HUES[i % 4]} shock lx={0} /></g>; })}
          {(() => { const [k, h] = up(4); return <Zoom t={t} x={mix(960, 800, k)} y={mix(840, 850, k) - h * 560} r={k * 360} s={0.62} mood="shock" lx={0} hat={[0, -h * 60]} />; })()}
          <Kid t={t} id="laugh" x={300} y={1106} gh={860} mood="laugh" was="shock" since={hit + 0.35} lean={-3 * boing(t, hit, 0.8, 2)} />
          <Kid t={t} id="unclewow" x={1530} y={1106} gh={860} mood="shock" lx={-0.7} lean={2 + 2 * boing(t, hit, 0.6, 2)} seed={0.8} />
        </World>
      </g>
    );
  }
  if (t < stare) {
    const Y = t < rise ? mix(1000, 1716, pr(t, under - 0.15, heavy, (q) => 1 - (1 - q) ** 2)) : t < pop ? mix(1716, WL - PUMP_WL * 0.8 - 50, pr(t, rise, pop, (q) => q ** 1.6)) : WL - PUMP_WL * 0.8 - 50 * Math.cos((t - pop) * 7) * Math.exp(-(t - pop) * 3.2);
    const v = knock(knock(fly(t, [[under, 960, 1200, 1.1], [heavy - 0.3, 900, 1690, 1.25], [rise, 900, 1690, 1.32], [pop - 0.05, 960, 872, 1.1], [stare, 960, 860, 1.1]]), t, heavy, 24), t, pop, 20);
    return (
      <g>
        <Paint />
        <Deep t={t} v={v} amp={t > pop ? 20 : 10} over={<g>{t < pop && <Bubbles t={t} x={960} y={Y + (t > rise ? 260 : -60)} n={18} w={420} h={600} r={30} v={620} />}</g>}
          back={<Behind><Uncle t={t} x={1600} y={1490} mood="shock" /><Kid t={t} id="laugh" x={330} y={1200} gh={1050} mood="laugh" /></Behind>}>
          <Pebble x={560} y={FLOOR + 4 - Math.max(0, boing(t, heavy, 0.7, 2.4)) * (t > heavy ? 90 : 0) * cl((t - heavy) * 8)} s={0.55} r={t > heavy ? boing(t, heavy, 0.5, 3) * 14 : 0} />
          <Splash t={t} a={pop - 0.06} x={960} y={WL + 6} s={2.3} n={26} seed={4} />
          <Pumpkin t={t} x={960} y={Y} s={0.88} r={t > pop ? 6 * Math.sin((t - pop) * 4) * Math.exp(-(t - pop) * 1.5) : sn(t, 1.4) * 4} mood={t < heavy + 0.2 ? 'oops' : t < pop ? 'peek' : 'sleep'} lx={t < rise ? -1 : 0} />
          <Dust t={t} a={heavy} x={960} y={FLOOR} s={2} />
        </Deep>
      </g>
    );
  }
  const long = wd(3, 'long'), hard = wd(3, 'hard'), v = fly(t, [[stare, 990, 830, 1.24], [long, 900, 820, 1.4], [hard, 820, 790, 1.62], [38, 770, 760, 2.05]]);
  const turn = pr(t, stare + 0.25, stare + 0.55), cam = pr(t, hard, hard + 0.45);
  return (
    <g>
      <Paint />
      <Deep t={t} v={v} amp={7} blur={pr(t, hard, 37.2)}>
        <Pumpkin t={t} x={1260} y={WL - PUMP_WL * 0.95 + sn(t, 2.6) * 9} s={0.95} r={sn(t, 3.7) * 3.5} zz />
        <Pad x={650} y={952 + sn(t, 2.6, 0.3) * 5} w={230} />
        <Zoom t={t} x={640} y={946 + sn(t, 2.6, 0.3) * 5} s={1.05} mood={t < stare + 0.25 ? 'shock' : 'glare'} lx={mix(-0.2, 1, turn) * (1 - cam)} ly={0.02} sway={turn * 26 * (1 - cam)} seed={0.9} hatR={6} />
        {[0, 1].map((i) => { const a = long + 0.1 + i * 1.05, q = (t - a) / 0.5; return q > 0 && q < 1 ? <Drip key={i} x={840} y={mix(742, 938, q * q)} r={12} /> : null; })}
      </Deep>
    </g>
  );
};

/* 4: heavy or light is not the whole story; a tight ball */
const S4: S = ({t}) => {
  const light = wd(4, 'light'), not = wd(4, 'not'), story = wd(4, 'story'), meh = wd(4, 'Meher') - 0.12, sq = wd(4, 'kitchen') + 0.1, ball = wd(4, 'ball'), go = wd(4, 'Full') - 0.14;
  if (t < meh) {
    const v = fly(t, [[37.3, 1050, 800, 1.3], [light - 0.2, 1080, 810, 1.32], [light + 0.18, 960, 1760, 1.45], [not - 0.05, 960, 1770, 1.5], [not + 0.38, 760, 800, 1.5], [meh, 740, 790, 1.72]]);
    const k = pr(t, story - 0.15, story + 0.25, back);
    return (
      <g>
        <Paint />
        <Deep t={t} v={v}>
          <Pumpkin t={t} x={1260} y={WL - PUMP_WL * 0.95 + sn(t, 2.6) * 9} s={0.95} r={sn(t, 3.7) * 3.5} zz />
          <Pad x={650} y={952} w={230} />
          <Zoom t={t} x={640} y={946} s={1.05} mood={t > story ? 'sad' : 'calm'} lx={t > story ? 0 : t < light ? 1 : 0.2} ly={t < light ? 0 : t < not + 0.6 ? 0.9 : 0} knot={k * 1.05 + (t > story ? boing(t, story + 0.2, 0.3) * 0.15 : 0)} arm={t > story ? 20 + boing(t, story, 0.4) * 14 : null} hatR={t > story ? Math.sin((t - story) * 6) * 9 : 0} />
          <Pebble x={960} y={FLOOR} s={1} name />
          <Bubbles t={t} x={1010} y={1820} n={3} w={60} h={500} r={16} />
          <Tadpole t={t} x={1210} y={1850 + sn(t, 1.6) * 10} s={0.9} flip lx={0.8} />
        </Deep>
      </g>
    );
  }
  if (t < go) {
    const id = t < sq ? 'bend' : t < ball - 0.22 ? 'squeeze' : 'drop', shake = id === 'squeeze' ? Math.sin(t * 60) * 3 : 0;
    const v = fly(t, [[meh, 880, 650, 1.36], [sq, 880, 660, 1.42], [ball - 0.25, 880, 650, 1.5], [ball, 960, 690, 1.5], [go, 970, 695, 1.56]]);
    const [bx, by] = at('bend', 850, 1140, 1050, ...HAND.bend), [hx, hy] = at('squeeze', 850, 1180, 1050, ...HAND.squeeze), [dx, dy] = at('drop', 760, 1180, 1050, ...HAND.drop), c = pr(t, wd(4, 'sheet'), sq);
    return (
      <g>
        <Paint />
        <Deep t={t} v={v} back={
          <Behind>
            {id === 'bend' && <Kid t={t} id="bend" x={850} y={1140} gh={1050} mood="happy2" ly={0.8} />}
            {id === 'squeeze' && <Kid t={t} id="squeeze" x={850 + shake} y={1180} gh={1050} mood="sour" ly={0.7} lx={0.2} dip={0.02 + 0.015 * Math.sin(t * 24)} />}
            {id === 'drop' && <Kid t={t} id="drop" x={760} y={1180} gh={1050} mood="happy" lx={0.8} ly={0.3} />}
          </Behind>
        } over={
          <g>
            {id === 'bend' && <g transform={`translate(${bx} ${by - 14}) rotate(${Math.sin(t * 34) * c * 2}) scale(${mix(1.24, 0.95, c)} ${mix(0.82, 0.74, c)})`} strokeLinejoin="round"><path d={`M-88 -70L-30 ${-76 + c * 16}L34 -70L88 ${-74 + c * 10}L${92 - c * 10} 66L30 ${72 - c * 14}L-28 66L-90 72Z`} fill="url(#cFoilB)" stroke="#3b2618" strokeWidth={5} /><path d="M-60 -40L-10 20L40 -30L74 30M-70 40L-20 10L30 50" fill="none" stroke="#fff" strokeWidth={6} opacity={0.8} /><path d="M-30 -76L-10 20M34 -70L30 50" stroke="#7288a0" strokeWidth={3} opacity={0.6} /></g>}
            {id === 'squeeze' && <FoilBall x={hx + 4 + shake} y={hy + 8} s={mix(0.33, 0.25, pr(t, sq, ball - 0.22))} r={Math.sin(t * 24) * 14} />}
            {id === 'squeeze' && [...Array(7)].map((_, i) => { const q = (t * 2.4 + i * 0.3) % 1, g = i * 0.9; return <path key={i} transform={`translate(${hx + Math.cos(g) * (40 + q * 70)} ${hy + 14 + Math.sin(g) * (10 + q * 45)}) rotate(${i * 50 + q * 200}) scale(${1 - q})`} d="M-9 -7L11 -3L-2 12Z" fill="#f4f8fb" stroke="#3b2618" strokeWidth={2.500} />; })}
            {id === 'drop' && <g><Glow x={dx} y={dy + 14} r={120} c="#ffffff" o={0.7} /><FoilBall x={dx} y={dy + 14} s={0.27 * popIn(t, ball - 0.22, 0.25)} r={t * 30} /><Sparks t={t} n={6} x={dx - 90} y={dy - 80} w={180} h={170} c="#ffffff" r={24} /></g>}
          </g>
        }>
          <Pad x={1190} y={952} w={140} />
          <Zoom t={t} x={1190} y={946} s={0.6} flip mood={id === 'squeeze' ? 'shock' : 'stern'} lx={0.8} ly={-0.6} />
        </Deep>
      </g>
    );
  }
  return <Sink t={t} go={go} off={wd(4, 'ahead') - 0.16} hit={wd(4, 'ahead') + 0.52} thing={<FoilBall x={0} y={-83} s={BALL} name />} top={158} hatLag={0.62} old={<Pebble x={560} y={FLOOR + 10} s={1} name />} />;
};

/* 5: the same foil, with its sides up */
const S5: S = ({t}) => {
  const an = wd(5, 'another') - 0.2, same = wd(5, 'just'), s2 = wd(5, 'same'), bend = wd(5, 'bends'), cup = wd(5, 'cup'), it = wd(5, 'It') - 0.08, fl = wd(5, 'floats'), bal = wd(5, 'The', 3) - 0.06, wt = wd(5, 'weight'), only = wd(5, 'Only'), sh = wd(5, 'shape');
  if (t < it) {
    const v = fly(t, [[46.6, 960, 556, 1.03], [same, 960, 568, 1.06], [bend, 960, 560, 1.06], [cup, 960, 556, 1.08], [it, 960, 556, 1.09]], 0.5);
    const meet = pr(t, same - 0.02, s2 + 0.02), back2 = pr(t, s2 + 0.35, bend - 0.05), open = popIn(t, same - 0.45, 0.3), crush = pr(t, s2 + 0.3, s2 + 0.6), away = pr(t, s2 + 0.55, bend + 0.1);
    const y2 = mix(806, 968, meet * (1 - back2)) + 4, rollIn = pr(t, an + 0.25, same - 0.42, eo);
    const up = kf(t, [[bend - 0.05, 0], [wd(5, 'up') + 0.1, 0.42], [wd(5, 'sides'), 0.5], [wd(5, 'sides') + 0.25, 0.85], [cup - 0.05, 0.85], [cup + 0.2, 1]], back), flat = open > 0 && crush < 1;
    return (
      <g>
        <Paint />
        <World v={v}>
          <Scene2 id="glasshouse" blur={1} />
          <Kid t={t} id="bend" x={960} y={1240} gh={1560} mood={t > cup ? 'happy' : 'happy2'} was="happy2" since={cup} ly={t > cup + 0.3 ? 0 : 0.8} lean={up > 0.02 && t < cup ? Math.sin(t * 12) * 0.5 : 0} />
          <Table y={770} />
          {flat && <g transform={`translate(960 980) scale(${mix(0.3, 0.7, open) * (1 - crush * 0.6)} ${mix(0.3, 0.7, open)})`}><Cup t={t} x={0} y={0} up={0} seed={3} /></g>}
          {!flat && open <= 0 && <FoilBall x={mix(1900, 960, rollIn)} y={930} s={BALL * 0.8} r={-rollIn * 560} />}
          {t > an && <g><ellipse cx={960} cy={y2 + 4} rx={mix(156, 116, up)} ry={18} fill="#6b5a45" opacity={0.2} /><Cup t={t} x={960} y={y2} up={up} s={0.7 * popIn(t, an, 0.3)} seed={9} r={t > bend && t < cup ? Math.sin(t * 40) * 0.8 : 0} /></g>}
          {!flat && open > 0 && <FoilBall x={mix(960, 1500, away)} y={930} s={BALL * 0.8} r={away * 400} />}
          {/* laid on the first sheet: exactly the same size */}
          {t > s2 - 0.05 && t < s2 + 0.42 && <g opacity={1 - pr(t, s2 + 0.2, s2 + 0.42)}><path d="M-175 -56H175L188 52H-188Z" transform={`translate(960 968) scale(${1 + pr(t, s2, s2 + 0.4) * 0.16})`} fill="none" stroke="#fff8c8" strokeWidth={14} strokeLinejoin="round" /></g>}
          {t > s2 - 0.05 && t < s2 + 0.6 && <Sparks t={t} n={8} x={720} y={860} w={480} h={140} c="#fffbe0" r={30} />}
          {t > cup && <Sparks t={t} n={7} x={760} y={620} w={400} h={200} c="#ffffff" r={30} />}
          <Zoom t={t} x={330} y={960} s={1.05} shadow mood={t > cup ? 'joy' : t > same && t < bend ? 'shock' : 'stern'} lx={0.8} ly={0.1} salute={t > cup + 0.1 ? pr(t, cup + 0.1, cup + 0.3) : 0} medal />
          <Ant t={t} x={1630} y={960} s={1.2} flip lx={1} jump={t > cup ? 1 : 0} seed={4} />
        </World>
      </g>
    );
  }
  if (t < bal) {
    const land = fl - 0.08, d = t < land ? mix(-420, LOAD, ((t - it) / (land - it)) ** 2) : LOAD + boing(t, land, 0.5, 3) * 26;
    const v = knock(fly(t, [[it, 940, 760, 1.18], [land, 940, 770, 1.2], [bal, 940, 775, 1.27]]), t, land, 12);
    return (
      <g>
        <Paint />
        <Deep t={t} v={v} amp={t > land ? 13 : 6} back={<Behind><Uncle t={t} mood="happy" /><Kid t={t} id="delight" flip x={390} y={1150} gh={1050} mood="happy" lx={0.6} ly={0.7} /><Frog t={t} x={1780} y={RIM(1780) + 8} s={0.44} lx={-1} /></Behind>}>
          <Splash t={t} a={land - 0.02} x={960} y={WL + 4} s={1.7} seed={9} />
          <Cup t={t} x={960} y={WL + d} name r={sn(t, 1.5) * 2.5}><Zoom t={t} x={-6} y={-92} s={0.86} mood={t < land + 0.35 ? 'shock' : 'joy'} lx={0} hat={[0, t < land ? -30 : -Math.abs(boing(t, land, 0.5, 4)) * 30]} /></Cup>
        </Deep>
      </g>
    );
  }
  const tip = t < wt + 0.1 ? 5 * Math.sin((t - bal) * 9) * (1 - pr(t, bal, wt + 0.1)) : 0, p = t > only ? Math.abs(Math.sin((t - only) * 3.4)) : 0;
  const v = fly(t, [[bal, 960, 590, 1.03], [wt, 960, 590, 1.06], [57.6, 960, 590, 1.08]], 0.6);
  return (
    <g>
      <Paint />
      <World v={v}>
        <Scene2 id="glasshouse" blur={1} />
        <g transform={`translate(1640 ${mix(960, 806, pr(t, only - 0.3, only + 0.1, back))})`}><Frog t={t} x={0} y={0} s={0.62} lx={-0.8} ly={-0.3} /></g>
        <Table y={770} />
        <Balance t={t} x={960} y={936} tip={tip} card="same weight" ca={wt - 0.5}
          left={<g>{t > sh - 0.1 && <circle cy={-80} r={106 + p * 14} fill="none" stroke="#ff7a4d" strokeWidth={9} strokeDasharray="26 16" />}<FoilBall x={0} y={-82} s={BALL} /></g>}
          right={<g>{t > sh - 0.1 && <path d="M-232 -176Q-222 14 -140 14H140Q222 14 232 -176Z" transform={`translate(0 6) scale(${0.72 * (1 + p * 0.05)})`} fill="none" stroke="#ff7a4d" strokeWidth={12} strokeDasharray="34 22" />}<Cup t={t} x={0} y={0} s={0.64} /></g>} />
        <Zoom t={t} x={310} y={968} s={0.95} shadow mood={t > wd(5, 'different') ? 'shock' : 'calm'} lx={t > wd(5, 'different') + 0.25 ? 0 : Math.sin((t - bal) * 4.2) > 0 ? 1 : 0.35} ly={-0.5} medal />
      </World>
    </g>
  );
};

/* 6: why */
const S6: S = ({t}) => {
  const c0 = wd(6, 'The') - 0.12;
  if (t < c0) {
    const v = fly(t, [[56.8, 960, 1080, 1.4], [58.2, 960, 1100, 1.6]]), a = L(6);
    return (
      <g>
        <Paint />
        <Deep t={t} v={v} over={<Bubbles t={t} x={900} y={1240} n={5} w={60} h={270} r={18} />}>
          <Zoom t={t} x={960} y={WL + 6} r={180} flip s={1.05} mood={t > a + 0.3 ? 'calm' : 'shock'} lx={0} ly={-0.1} hat={t > a + 0.25 ? null : [0, 0]} arm={t > a ? -20 + boing(t, a, 0.4, 3) * 16 : null} />
          {t > a + 0.25 && <Hat x={850 + Math.sin((t - a) * 6) * 30} y={1300 + (t - a - 0.25) * 330} r={Math.sin((t - a) * 6) * 24} />}
        </Deep>
      </g>
    );
  }
  const push = wd(6, 'pushes'), wide = wd(6, 'wide'), hol = wd(6, 'hollow'), p2 = wd(6, 'pushes', 2), more = wd(6, 'more'), wat = wd(6, 'water', 2), p3 = wd(6, 'pushes', 3), hard = wd(6, 'harder'), hold = wd(6, 'holds'), up = wd(6, 'up');
  const BX = 520, CX = 1290, d0 = 62;
  const by = t < push ? mix(560, WL - 40, pr(t, c0, push - 0.1, ei)) : kf(t, [[push - 0.1, WL - 40], [push + 0.35, WL + 130], [wide, WL + 200], [wat, WL + 236], [hold, WL + 300], [up + 0.7, WL + 860]], t > hold ? ei : eio);
  const cy = t < p2 - 0.05 ? mix(mix(380, 790, pr(t, wide - 0.2, wide + 0.25)), WL, pr(t, wide + 0.2, p2 - 0.05, eio)) : WL + d0 + boing(t, p2 + 0.05, 0.6, 3) * 14 - 8 * Math.max(0, Math.sin(cl((t - hold) / 0.5) * Math.PI)) + (t > up ? 10 + boing(t, up, 0.4, 4) * 12 : 0);
  const v = knock(fly(t, [[c0, 640, 900, 1.4], [push, 620, 980, 1.42], [wide - 0.1, 660, 990, 1.4], [hol, 1000, 970, 1.15], [more, 990, 1000, 1.14], [wat, 930, 1120, 1.06], [up, 940, 1110, 1.08], [68.8, 1040, 1080, 1.2]]), t, p2, 12);
  const work = pr(t, wat - 0.1, p3 + 0.1), tired = work;
  // one drop pushed aside by the ball, three by the cup
  const drop1: P = [mix(BX + mix(0, -225, pr(t, push, push + 0.5, eo)), BX, tired), mix(WL + mix(90, 120, pr(t, push, push + 0.5)), by + 312, tired)];
  const drops = ([[-335, 100], [335, 100], [345, 275]] as P[]).map(([x, y], i) => { const a = p2 + [0, 0.12, 0.62][i], k = pr(t, a, a + 0.5, eo), to = ([[-168, 178], [168, 178], [0, 402]] as P[])[i]; return {a, x: mix(CX + x * k, CX + to[0], work), y: mix(WL + 60 + (y - 60) * k, cy + to[1], work)}; });
  return (
    <g>
      <Paint />
      <Deep t={t} v={v} amp={5} tint={0.12} over={
        <g>
          <Splash t={t} a={push - 0.1} x={BX} y={WL} s={0.5} n={9} seed={2} /><Splash t={t} a={p2 - 0.08} x={CX} y={WL + 4} s={1.45} n={18} seed={6} />
          {t > push && <Blob t={t} x={drop1[0]} y={drop1[1]} s={0.86 * popIn(t, push, 0.2)} mood={t < push + 1 ? 'hey' : work > 0.5 ? 'tired' : 'happy'} r={work < 0.5 ? -10 : 0} seed={0.2} reach={work * 14} />}
          <Up t={t} a={p3 - 0.05} x={BX} y={by + 212} h={88} w={50} />
          <FoilBall x={BX} y={by} s={BALL} r={t < push ? t * 60 : by * 0.12} seed={4} />
          {t > hold && <Bubbles t={t} x={BX} y={by - 80} n={7} w={120} h={400} r={16} v={420} />}
          {drops.map((q, i) => t > q.a && <Blob key={i} t={t} x={q.x} y={q.y} s={0.86 * popIn(t, q.a, 0.2)} mood={t < q.a + 0.55 ? 'hey' : work > 0.6 ? (t > up ? 'happy' : 'push') : 'happy'} seed={i * 0.37} reach={work * (i < 2 ? 16 : 4)} r={work < 0.5 ? (i ? 9 : -9) : 0} />)}
          <Up t={t} a={hard - 0.12} x={CX} y={cy + 286} h={262} w={72} />
          <Cup t={t} x={CX} y={cy} cut>
            {t > hol - 0.05 && t < p2 + 0.3 && <Glow x={0} y={-90} r={200} c="#ffe27a" o={0.9 * Math.sin(cl((t - hol + 0.05) / (p2 + 0.35 - hol)) * Math.PI)} />}
            {t > up - 0.35 && <Zoom t={t} x={-6} y={t < up ? mix(-560, -12, ((t - up + 0.35) / 0.35) ** 2) : -12} s={0.8} mood="smug" lx={0} salute={pr(t, up + 0.05, up + 0.25)} sq={t > up ? boing(t, up, 0.3) * 0.2 : -0.1} />}
          </Cup>
        </g>
      } />
    </g>
  );
};

/* 7: you are a boat */
const S7: S = ({t}) => {
  const fist = wd(7, 'fist'), glub = wd(7, 'Glub'), now = wd(7, 'make', 2), bowl = wd(7, 'bowl'), you = wd(7, 'You'), boat = wd(7, 'boat');
  const down = pr(t, glub - 0.06, glub + 0.42, ei), up = pr(t, now - 0.05, bowl + 0.2, back), low = t < now - 0.1, dy = low ? down * 620 : (1 - up) * 620;
  const lean = low ? 0 : pr(t, you, you + 0.4) * Math.sin((t - you) * 2.7) * 4.5, GH = 1240, X = low ? 830 : 960, Y = 1200 + dy + (low ? 0 : Math.abs(lean) * 1.4);
  const [px, py] = at('bowl', X, Y, GH, ...HAND.bowl, lean);
  const v = knock(fly(t, [[68.1, 960, 640, 1.12], [fist, 980, 640, 1.3], [glub, 980, 650, 1.32], [now, 960, 650, 1.24], [bowl + 0.3, 960, 640, 1.34], [boat, 960, 640, 1.36], [75.2, 960, 640, 1.42]]), t, glub + 0.3, 10);
  return (
    <g>
      <Paint />
      <Deep t={t} v={v} amp={t > glub && t < now ? 13 : 7} back={
        <g>
          <Behind>
            <Uncle t={t} x={1500} y={1345} mood={t > glub + 0.1 && t < now ? 'shock' : 'happy2'} was={t > now ? 'shock' : 'happy2'} since={t > now ? now : glub + 0.1} lx={-0.8} ly={0.3} />
            <Frog t={t} x={410} y={RIM(410) + 8 + (low ? pr(t, glub + 0.12, glub + 0.4, ei) : 1 - pr(t, bowl, bowl + 0.35, back)) * 170} s={0.6} lx={0.8} r={low ? 0 : lean * 1.6} grin={t > you ? 2 : 1} />
            {low ? <Kid t={t} id="fist" x={X} y={Y} gh={GH} mood={t > glub - 0.1 ? 'shock' : t > fist ? 'sly' : 'happy2'} was={t > glub - 0.1 ? 'sly' : 'happy2'} since={t > glub - 0.1 ? glub - 0.1 : fist} lx={t > fist && t < glub ? 0 : 0.5} dip={t > fist - 0.05 && t < glub ? 0.012 * Math.sin(t * 50) * (1 - pr(t, fist, fist + 0.5)) : 0} />
              : <Kid t={t} id="bowl" x={X} y={Y} gh={GH} mood={t > you ? 'laugh' : 'happy'} was="happy" since={you} lean={lean} />}
            {!low && (
              <g transform={`translate(${px} ${py - 2}) rotate(${lean * 1.3})`}>
                <Zoom t={t} x={0} y={0} s={0.5} mood={t > boat ? 'smug' : t > you ? 'stern' : 'shock'} lx={0} salute={pr(t, boat, boat + 0.2, back)} />
              </g>
            )}
          </Behind>
        </g>
      } over={
        <g>
          {t > glub + 0.15 && t < now + 0.5 && <g><Bubbles t={t} x={1000} y={WL + 60} n={9} w={330} h={190} r={26} v={240} a={glub + 0.15} b={now} /></g>}
          {t > you && <g>{[0, 1].map((i) => <path key={i} d={`M${620 - i * 60} ${700 + i * 40}q-26 24 0 48M${1300 + i * 60} ${700 + i * 40}q26 24 0 48`} stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t * 5.4 + i)} />)}</g>}
        </g>
      } />
    </g>
  );
};

/* 8: the race */
const RX = 700; // the captain's place in the race: he hardly leaves it
const S8: S = ({t}) => {
  const beg = wd(8, 'begins'), win = wd(8, 'The', 2) - 0.1, snail = wd(8, 'snail'), then = wd(8, 'Then') - 0.08, frog = wd(8, 'frog'), jump = wd(8, 'jumps'), inn = wd(8, 'in') + 0.08, nob = wd(8, 'Nobody') - 0.1, inv = wd(8, 'invited'), f2 = wd(8, 'frog', 2);
  const x = RX + (t - 74) * 5, rows = t < win ? 0 : t < then ? 1 : t < nob ? 2 : 3;
  const v = rows === 0 ? knock(fly(t, [[74.4, 960, 760, 1], [beg, 960, 770, 1.03], [win, 900, 790, 1.1]]), t, beg, 14)
    : rows === 1 ? fly(t, [[win, 760, 800, 1.55], [snail - 0.3, 790, 800, 1.6], [then, 760, 800, 1.5]])
    : rows === 2 ? knock(fly(t, [[then, 1210, 760, 1.3], [jump - 0.1, 1200, 760, 1.3], [inn, 860, 790, 1.4], [nob, 840, 800, 1.5]]), t, inn, 24)
    : fly(t, [[nob, 800, 800, 1.65], [inv, 800, 800, 1.7], [f2, 790, 790, 1.8], [83.8, 780, 780, 2]]);
  const landed = t > inn, depth = landed ? mix(LOAD, 138, pr(t, inn, inn + 0.15)) + boing(t, inn, 0.5, 2.6) * 20 : LOAD + sn(t, 1.6) * 4;
  // the leap, in slow motion at the top
  const J = cl((t - jump + 0.1) / (inn - jump + 0.1)), [fx, fy] = arc(J, 0, 1, [1500, 940], [x + 110, WL + 138 - 86], 330), hop = landed ? Math.max(0, Math.sin(cl((t - inn) / 0.55) * Math.PI)) * 150 : 0;
  const lf = kf(t, [[win + 0.55, -120], [snail - 0.25, 640], [then, 1500]], lin), droop = cl((t - snail - 0.1) / 0.6), crouch = rows === 2 ? pr(t, frog - 0.1, frog + 0.2) * (1 - pr(t, jump - 0.12, jump - 0.08)) : 0;
  const side = pr(t, inv - 0.1, inv + 0.4), cam = pr(t, f2 - 0.1, f2 + 0.3);
  return (
    <g>
      <Paint />
      <Deep t={t} v={v} air="finish" flip amp={landed ? 16 : 8} blur={rows === 1 ? 0.5 : 0} back={rows !== 1 && <g><Crowd t={t} jump={landed ? 0 : 1} shock={landed} /></g>} over={
        <g>
          {rows === 1 && <g>{t < snail + 0.8 && <Speed t={t} x={x - 230} y={840} w={620} droop={droop} />}</g>}
          {rows === 1 && [0, 1, 2].map((i) => <path key={i} d={`M${x + 238 + i * 26} ${WL - 6 - i * 4}q20 -16 40 0`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8 - i * 0.2} />)}
        </g>
      }>
        {rows === 0 && <Cloth t={t} x0={208} x1={1724} y={576} h={118} q="START" s={92} />}
        {/* the others: a paper boat and an ant asleep on a leaf */}
        {rows === 0 && <g><PaperBoat x={350} y={WL + 14 + sn(t, 1.5) * 4} s={1.1} r={sn(t, 1.9) * 5} c="#8fd6f0" /><Ant t={t} x={350} y={WL - 24} s={0.9} seed={5} jump={0.5} /></g>}
        {rows !== 3 && <g>
          <Pad x={1500} y={948 + (t > jump ? boing(t, jump, 0.4) * 18 : crouch * 8)} w={170} />
          {rows === 0 && <Pad x={1130} y={950} w={150} />}{rows === 0 && [1080, 1140, 1200].map((q, i) => <Ant key={q} t={t} x={q} y={946} s={1} seed={i + 40} jump={1} flag={HUES[i]} flip={i === 1} />)}
        </g>}
        {rows === 1 && <g transform={`translate(${lf} ${WL + sn(t, 1.4) * 4}) rotate(${sn(t, 1.2) * 4})`}><path d="M-130 0Q-60 -46 40 -30Q110 -20 150 -52Q130 22 40 26Q-70 34 -130 0Z" fill="url(#cLeaf)" stroke="#2d5b33" strokeWidth={6} strokeLinejoin="round" /><path d="M-120 0Q20 -8 146 -50" stroke="#d5f09a" strokeWidth={5} fill="none" /><g transform="rotate(-78) translate(16 -20)"><Ant t={t} x={0} y={0} s={0.9} seed={7} bored /></g></g>}
        <Splash t={t} a={inn - 0.02} x={x} y={WL + 4} s={2} n={24} seed={11} />
        <Cup t={t} x={rows === 0 ? 700 : x} y={WL + depth * (rows === 0 ? 0.72 : 1)} s={rows === 0 ? 0.72 : 1} name r={landed ? sn(t, 1.3) * 3 + boing(t, inn, 0.5, 3) * 8 : sn(t, 1.6) * 2}>
          {landed && <Frog t={t} x={112} y={-88} s={0.7} crouch={Math.max(0, boing(t, inn, 0.3, 5)) * 0.8} lx={t > inv ? -0.7 * (1 - cam) : 0.1} ly={0} grin={t > nob ? 1 : 2} sheepish={cam} />}
          <Zoom t={t} x={landed ? -88 : -6} y={-92 - hop} s={landed ? 0.78 : 0.86} r={hop * 0.08} mood={landed ? (t < inn + 0.7 ? 'shock' : 'glare') : rows === 1 && t > snail + 0.5 ? 'smug' : 'shout'} talk={rows < 2 ? talk((t % 1.2) + 5, 5) * 0.7 : 0} arm={landed ? null : 5 + (rows === 1 ? Math.sin(t * 22) * 2 : 0)} lx={rows === 3 ? mix(0.3, 1, side) * (1 - cam) : landed ? 0.8 : 0.8} sway={rows === 1 ? (1 - droop) * -26 : rows === 3 ? side * 16 * (1 - cam) : 0} hat={[landed ? 0 : 0, -hop * 0.5]} />
        </Cup>
        {rows === 2 && !landed && <Frog t={t} x={t < jump - 0.1 ? 1500 : fx} y={t < jump - 0.1 ? 940 + crouch * 6 : fy} s={0.76} crouch={crouch} leap={t < jump - 0.1 ? 0 : Math.sin(J * Math.PI) ** 0.6} grin={2} r={t < jump - 0.1 ? 0 : mix(-24, 6, J)} lx={-0.9} ly={t < jump ? 0 : 0.5} flip={false} />}
      </Deep>
      {rows === 0 && <g><Confetti t={t} a={beg} x={300} y={640} n={24} v={900} seed={3} /><Confetti t={t} a={beg + 0.08} x={1620} y={640} n={24} v={900} seed={5} /></g>}
    </g>
  );
};

/* 9: in comes the water */
const S9: S = ({t}) => {
  const inn = wd(9, 'comes'), wat = wd(9, 'water'), full = wd(9, 'full'), not = wd(9, 'not'), more = wd(9, 'more'), go = wd(9, 'Full', 2), glub = wd(9, 'Glub'), X = 860, off = more - 0.02, hit = glub - 0.42;
  const fill = kf(t, [[inn, 0], [wat, 0.16], [wd(9, 'boat'), 0.45], [wd(9, 'is'), 0.82], [not + 0.2, 1]], lin), sunk = t > off;
  const y = sunk ? sinkY(t, off, hit, WL + 168, FLOOR - 4) : WL + mix(mix(138, 148, pr(t, inn - 0.35, inn)), 168, fill) + sn(t, 1.4) * 2, tilt = sunk ? mix(-3, -15, pr(t, off, hit)) : -2 - 7 * pr(t, inn - 0.35, inn) * (1 - fill) + sn(t, 1.7) * 0.8;
  const v = knock(ride(t, off, hit, y - 180, fly(t, [[82.7, X, 900, 1.5], [wat, X - 20, 920, 1.62], [not, X, 920, 1.62], [off, X, 948, 1.5], [hit, X + 90, 1771, 1.26], [91.4, X + 90, 1771, 1.34]])), t, hit, 22);
  const pour = cl((t - inn + 0.12) * 5) * (1 - pr(t, not, not + 0.3)), bail = t > wd(9, 'And') && t < not + 0.1, bk = bail ? Math.sin((t - 85) * 12) : 0;
  // the captain, the frog and the hat get off at the bottom
  const o = pr(t, hit - 0.15, hit + 0.2, eo), zx = mix(X - 92, 700, o), fx = mix(X + 104, 990, o), hl = glub + 0.02;
  return (
    <g>
      <Paint />
      <Deep t={t} v={v} air="finish" flip amp={sunk ? 14 : 7} tint={0.14} over={
        <g>
          {!sunk && <Cup t={t} x={X} y={y} cut fill={fill} r={tilt}>
            <Frog t={t} x={108} y={-12} s={0.68} crouch={bail ? 0.3 * Math.abs(bk) : 0} lx={bail ? 0.5 : -0.8} ly={bail ? 0.4 : 0.6} grin={bail ? 0 : 1} />
            <Zoom t={t} x={-86} y={-12} s={0.76} mood={t < wat ? 'shock' : 'glare'} lx={t < wat ? -1 : t > not ? 0 : 0.9} ly={t < wat ? 0.2 : 0} hat={bail ? null : [0, 0]} />
          </Cup>}
          {bail && <g transform={`translate(${X + 176 + bk * 34} ${y - 210 + bk * 46}) rotate(${180 + bk * 50})`}><Hat x={0} y={0} s={0.86} /></g>}
          {bail && [0, 1, 2, 3].map((i) => { const q = ((t - 85) * 1.9 + i * 0.25) % 1; return <Drip key={i} x={X + 230 + q * 170} y={y - 240 - Math.sin(q * 3.14) * 90 + q * 120} r={11} o={1 - q * 0.5} />; })}
          {pour > 0 && <g>
            <path d={`M${X - 520} ${WL + 2}Q${X - 340} ${WL - 20} ${X - 236} ${WL - 24}Q${X - 176} ${WL - 20} ${X - 158 + Math.sin(t * 30) * 5} ${Math.min(y - 6, y - 12 - fill * 150 + 10)}Q${X - 176} ${y - 2 - fill * 150} ${X - 192} ${Math.min(y - 10, y - 16 - fill * 150 + 10)}Q${X - 190} ${WL + 8} ${X - 232} ${WL + 8}Q${X - 330} ${WL + 24} ${X - 520} ${WL + 26}Z`} fill="url(#cPour)" opacity={pour} />
            <path d={`M${X - 520} ${WL + 2}Q${X - 340} ${WL - 20} ${X - 236} ${WL - 24}Q${X - 176} ${WL - 20} ${X - 158 + Math.sin(t * 30) * 5} ${Math.min(y - 6, y - 12 - fill * 150 + 10)}`} fill="none" stroke="#f2fdff" strokeWidth={7} strokeLinecap="round" opacity={pour} />
            <path d={`M${X - 330 + Math.sin(t * 9) * 8} ${WL - 4}Q${X - 250} ${WL - 12} ${X - 214} ${WL - 6}`} fill="none" stroke="#f2fdff" strokeWidth={4} strokeLinecap="round" opacity={pour * 0.7} />
            {[0, 1, 2, 3, 4].map((i) => { const q = (t * 2 + i * 0.2) % 1; return <Drip key={i} x={X - 190 + (rnd(i) - 0.5) * 130 * q + 20} y={y - 30 - fill * 150 - Math.sin(q * 3.14) * 70} r={9} o={pour * (1 - q)} />; })}
          </g>}
          <Splash t={t} a={off - 0.02} x={X} y={WL} s={1.2} seed={12} />
          {sunk && t < hit + 0.4 && <Bubbles t={t} x={X} y={y - 200} n={18} w={460} h={500} r={28} v={560} />}
          {t > hl && <Bubbles t={t} x={840} y={1700} n={3} w={20} h={420} r={30} v={260} a={hl} />}
        </g>
      }>
        {sunk && o <= 0 && <Cup t={t} x={X} y={y} name r={tilt}>
          <Frog t={t} x={112} y={-88} s={0.7} lx={-0.6} ly={-0.6} grin={0} crouch={0.2} />
          <Zoom t={t} x={-88} y={-92} s={0.78} mood={t > go - 0.05 ? 'shout' : 'glare'} talk={talk(t, go)} arm={t > go - 0.08 ? 24 : null} lx={0.5} hat={null} />
        </Cup>}
        {sunk && t < hl && o <= 0 && <Hat x={X + 20 + Math.sin((t - off) * 7) * 40} y={mix(WL - 150, FLOOR - 380, pr(t, off, hl, lin))} r={Math.sin((t - off) * 7) * 22} s={0.8} />}
        {sunk && o > 0 && <g>
          <Cup t={t} x={mix(X, 1335, o)} y={y + mix(0, 34, o)} name r={mix(tilt, 21, o)} />
          <Frog t={t} x={fx} y={y + mix(-86, 6, o)} s={0.9} lx={t > hl ? 0 : -0.6} ly={t > hl + 0.1 ? -0.9 : 0} grin={0} leap={t < hit - 0.1 ? 0.25 : 0} />
          <Zoom t={t} x={zx} y={y + mix(-92, 6, o)} s={0.95} mood={t > go - 0.05 && t < hit + 0.45 ? 'shout' : 'glare'} talk={talk(t, go)} arm={t > go - 0.08 && t < glub + 0.05 ? 5 + boing(t, go, 0.3) * 8 : null} lx={t > glub ? 0 : 0.8} hat={null} sq={t > hit ? boing(t, hit, 0.3) * 0.16 : 0} />
          {t < hl ? <Hat x={mix(X + 20, fx, pr(t, hit - 0.2, hl)) + Math.sin((t - off) * 7) * 40 * (1 - pr(t, hit, hl))} y={mix(WL - 150, FLOOR - 380, pr(t, off, hl, lin)) + 178 * pr(t, hit - 0.1, hl, ei)} r={Math.sin((t - off) * 7) * 22} s={0.92} /> : <Hat x={fx} y={FLOOR - 190 + boing(t, hl, 0.24) * -14} s={0.92} r={-4} />}
          <Dust t={t} a={hit} x={X} y={FLOOR} s={1.6} />
        </g>}
      </Deep>
    </g>
  );
};

/* 10: your turn */
const BOWLX = 1190;
/** a bowl on a rope, Meher, her uncle and everybody else around it */
const Ring: React.FC<{t: number; y: number; r?: number; rope?: boolean; look: number; cheer?: number; who?: 'explain' | 'delight'}> = ({t, y, r = 0, rope = true, look, cheer = 0}) => (
  <g>
    {rope && <g><path d={`M${BOWLX} -60V${y - 330}M${BOWLX} ${y - 330}L${BOWLX - 226} ${y - 172}M${BOWLX} ${y - 330}L${BOWLX + 226} ${y - 172}`} stroke="#3b2618" strokeWidth={13} strokeLinecap="round" /><path d={`M${BOWLX} -60V${y - 330}M${BOWLX} ${y - 330}L${BOWLX - 226} ${y - 172}M${BOWLX} ${y - 330}L${BOWLX + 226} ${y - 172}`} stroke="#e6c48d" strokeWidth={6} strokeLinecap="round" strokeDasharray="13 4" /></g>}
    <g transform={`rotate(${r} ${BOWLX} -60)`}><Cup t={t} x={BOWLX} y={y} bowl /></g>
    <Pad x={690} y={952} w={260} />
    <Zoom t={t} x={610} y={946 - Math.abs(Math.sin(t * 9)) * 26 * cheer} s={0.8} mood={cheer ? 'joy' : 'calm'} lx={look} ly={-0.25 * look} hatR={cheer * Math.sin(t * 9) * 8} />
    <Frog t={t} x={835} y={948 - Math.abs(Math.sin(t * 8 + 1)) * 34 * cheer} s={0.6} lx={look} ly={-0.4 * look} grin={cheer ? 2 : 0} />
  </g>
);
const S10: S = ({t}) => {
  const sp = wd(10, 'A') - 0.08, dr = wd(10, 'spoon') + 0.05, sinks = wd(10, 'sinks'), b = wd(10, 'A', 2) - 0.1, hv = wd(10, 'heavier'), put = wd(10, 'Put'), on = wd(10, 'water'), em = wd(10, 'empty'), will = wd(10, 'Will');
  if (t < sp) {
    const v = fly(t, [[90.3, 960, 640, 1.2], [92, 940, 650, 1.32]]);
    return (
      <g><Paint /><Deep t={t} v={v} back={<Behind><Uncle t={t} x={1330} y={1410} lx={0} ly={0} /><Kid t={t} id="explain" x={820} y={1180} gh={1150} mood="happy" was="happy2" since={wd(10, 'turn')} lx={-0.3} lean={2.5 * boing(t, wd(10, 'turn'), 0.7, 2)} /></Behind>}>{null}</Deep></g>
    );
  }
  if (t < b) {
    const [hx, hy] = at('drop', 660, 1180, 1050, ...HAND.drop), wet = dr + 0.22, hit = sinks + 0.12, falling = t > dr, y = t < wet ? mix(hy + 104, WL + 40, cl((t - dr) / 0.22) ** 2) : sinkY(t, wet, hit, WL + 40, FLOOR - 40);
    const v = knock(fly(t, [[sp, 900, 740, 1.4], [dr, 930, 760, 1.45], [wet, 950, 960, 1.4], [mix(wet, hit, 0.85), 950, 1700, 1.4], [hit, 940, 1790, 1.42], [b, 930, 1780, 1.5]]), t, hit, 14);
    return (
      <g>
        <Paint />
        <Deep t={t} v={v} back={<Behind><Kid t={t} id="drop" x={660} y={1180} gh={1050} mood="happy2" lx={0.7} ly={0.5} /></Behind>} over={<g><Splash t={t} a={wet - 0.03} x={hx} y={WL} s={0.7} seed={3} />{falling && t < hit && <Bubbles t={t} x={hx} y={y - 60} n={8} w={70} h={300} r={16} v={500} />}</g>}>
          <Spoon x={falling ? hx : hx} y={falling ? y - 60 : hy + 104} r={falling ? (t > hit ? 7 + boing(t, hit, 0.16, 3) * 14 : sn(t, 0.6) * 10) : sn(t, 1.4) * 3} s={0.8} />
          <Mud x={hx} y={FLOOR + 20} w={110} h={34} />
          <Zoom t={t} x={hx - 270} y={FLOOR + 6} s={0.95} mood={t > hit ? 'shock' : 'glare'} lx={t > hit ? 0.9 : 0} ly={0} hat={[0, t > hit ? boing(t, hit, 0.3) * -10 : 0]} />
          <Frog t={t} x={hx + 260} y={FLOOR + 6} s={0.85} lx={t > hit ? -0.9 : 0.3} grin={0} crouch={t > hit ? Math.max(0, boing(t, hit, 0.4, 4)) * 0.5 : 0} />
          <Dust t={t} a={hit} x={hx} y={FLOOR} s={0.8} />
        </Deep>
      </g>
    );
  }
  const y = kf(t, [[b, 660], [hv - 0.02, 660], [hv + 0.16, 740], [put, 720], [on + 0.3, 850], [120, 850]], eio) + (t > hv && t < put + 0.2 ? boing(t, hv + 0.14, 0.4, 3) * 26 : 0) + sn(t, 2.3) * 4;
  const cam = t > will ? [0, 1, 1, 0, 1, 0, 1][Math.floor((t - will) / 0.42) % 7] : 0, e = popIn(t, em, 0.35);
  const v = fly(t, [[b, 960, 590, 1.09], [hv, 960, 620, 1.09], [on, 960, 640, 1.08], [will, 960, 600, 1.02], [100.6, 960, 605, 1.05]]);
  return (
    <g>
      <Paint />
      <Deep t={t} v={v} back={<Behind><Uncle t={t} x={1620} y={1330} lx={-0.8} ly={0.2} mood={t > hv && t < put ? 'worry' : 'happy2'} was="happy2" since={hv} /><Kid t={t} id="explain" x={330} y={1180} gh={1050} mood={t > will ? 'sly' : 'happy2'} was="happy2" since={will} lx={t > will ? 0 : 0.8} ly={0} /></Behind>}>
        <Ring t={t} y={y} r={sn(t, 3.1) * 0.9} look={cam ? 0 : 1} />
        {t > em - 0.05 && t < em + 2.4 && <Butterfly t={t} x={BOWLX - 40 + Math.sin((t - em) * 4) * 70 - (t - em) * 60} y={y - 160 - (t - em) * 270} s={0.9 * e} />}
      </Deep>
      <Board t={t} a={will - 0.05} x={560} y={190} s={92} room={800}>Will it float?</Board>
    </g>
  );
};

/* 11: yes! */
const S11: S = ({t}) => {
  const yes = wd(11, 'Yes'), it = wd(11, 'It') - 0.05, hol = wd(11, 'hollow'), like = wd(11, 'like'), bt = wd(11, 'boat');
  if (t < it) {
    const y = t < yes ? mix(850, WL + 92, cl((t - 100.24) / (yes - 100.24)) ** 1.6) : WL + 92 + boing(t, yes, 0.5, 3.4) * 26, v = knock(fly(t, [[100.2, 960, 605, 1.05], [yes, 960, 615, 1.06], [it, 960, 625, 1.08]]), t, yes, 14);
    return (
      <g>
        <Paint />
        <Deep t={t} v={v} amp={t > yes ? 15 : 6} back={<Behind><Uncle t={t} x={1620} y={1330} mood="happy" lx={-0.8} /><Kid t={t} id="delight" flip x={330} y={1150} gh={1050} mood="laugh" lx={0.6} ly={0.5} /></Behind>}>
          <Splash t={t} a={yes - 0.03} x={BOWLX} y={WL + 4} s={1.6} seed={4} />
          <Ring t={t} y={y} rope={t < yes} look={0} cheer={t > yes ? 1 : 0} />
        </Deep>
        <Confetti t={t} a={yes} x={420} y={760} n={30} v={1000} seed={6} /><Confetti t={t} a={yes + 0.05} x={1560} y={700} n={30} v={1000} seed={9} />
      </g>
    );
  }
  const v = fly(t, [[it, 1180, 980, 1.38], [like - 0.1, 1160, 980, 1.36], [like + 0.35, 930, 1010, 1.16], [104, 930, 1000, 1.24]]), c1 = popIn(t, like - 0.05, 0.4), g = (a: number) => 0.55 + 0.4 * Math.sin((t - a) * 6);
  return (
    <g>
      <Paint />
      <Deep t={t} v={v} tint={0.12} over={
        <g>
          {[-140, 140].map((d) => <Blob key={d} t={t} x={1280 + d} y={WL + 262} s={0.86} mood="push" seed={d} reach={12} />)}
          <Cup t={t} x={1280} y={WL + 92 + sn(t, 1.8) * 4} cut bowl>{t > hol - 0.05 && <Glow x={0} y={-88} r={230} c="#ffd23a" o={g(hol)} />}</Cup>
          {c1 > 0 && <g>
            <Splash t={t} a={like + 0.2} x={600} y={WL} s={1.1} seed={2} />
            {[-140, 140].map((d) => <Blob key={d} t={t} x={600 + d} y={WL + 244} s={0.86 * c1} mood="push" seed={d + 3} reach={12} />)}
            <Cup t={t} x={600} y={WL + mix(-330, LOAD, pr(t, like - 0.1, like + 0.22, (q) => q * q)) + boing(t, like + 0.22, 0.5, 3) * 14 + sn(t, 1.8, 0.4) * 4} cut><Glow x={0} y={-88} r={230} c="#ffd23a" o={g(hol) * cl((t - like) * 3)} /><Zoom t={t} x={-6} y={-12} s={0.8} mood={t > bt ? 'joy' : 'shock'} lx={t > bt ? 0 : 0.8} salute={pr(t, bt, bt + 0.2)} /></Cup>
          </g>}
        </g>
      } />
    </g>
  );
};

/* 12: the winner */
const S12: S = ({t}) => {
  const who = wd(12, 'who'), the = wd(12, 'The', 2), pk = wd(12, 'pumpkin'), was = wd(12, 'It') - 0.08, not = wd(12, 'not'), last = wd(12, 'in'), clunk = not + 0.02;
  if (t < was) {
    const x = kf(t, [[wd(12, 'race') + 0.3, -330], [pk + 0.1, 640], [was + 0.4, 1130]], lin), seen = t > the - 0.15, v = fly(t, [[103.2, 960, 720, 1.02], [the - 0.3, 940, 740, 1.05], [was, 980, 740, 1.12]]);
    return (
      <g>
        <Paint />
        <Deep t={t} v={v} air="finish" amp={6} back={<g><Crowd t={t} jump={t > pk + 0.25 ? 1 : 0} lx={t < pk ? -1 : 0} shock={seen && t < pk + 0.25} /></g>}>
          <Pad x={1530} y={950} w={190} />
          {[1450, 1530, 1610].map((q, i) => <Ant key={q} t={t} x={q} y={946} s={1.05} seed={i + 50} jump={t > pk + 0.25 ? 1 : 0} flag={HUES[i]} flip lx={t < pk + 0.2 ? 1 : 0} shock={seen && t < pk + 0.25} />)}
          {t < the + 0.2 && <g transform={`translate(${1500 - (t - 103.2) * 260} ${620 + (t - 103.2) * 130 + sn(t, 0.9) * 24}) rotate(${t * 120})`}><path d="M0 -20Q22 -6 11 18Q0 26 -11 18Q-22 -6 0 -20Z" fill="#ffd45e" stroke="#3b2618" strokeWidth={4} /></g>}
          <Cloth t={t} x0={196} x1={1712} y={574} h={118} q="FINISH" s={92} c="#24457a" />
          <Pumpkin t={t} x={x} y={WL - PUMP_WL * 0.66 + 8 + sn(t, 1.9) * 6} s={0.62} r={-13 + sn(t, 2.7) * 4} zz />
        </Deep>
        <Confetti t={t} a={pk + 0.2} x={400} y={700} n={26} v={900} seed={2} /><Confetti t={t} a={pk + 0.28} x={1560} y={700} n={26} v={900} seed={5} />
      </g>
    );
  }
  const v = knock(fly(t, [[was, 1010, 780, 1.3], [last, 960, 780, 1.4], [109.3, 900, 770, 1.6]]), t, clunk, 14), P0: P = [1230, WL - PUMP_WL * 0.95 + sn(t, 2.6) * 7], g = sn(t, 3.2) * 3 - 8, ty = t < clunk ? mix(-900, -262, ((t - was) / (clunk - was)) ** 2) : -262 - Math.abs(boing(t, clunk, 0.42, 4)) * 0;
  return (
    <g>
      <Paint />
      <Deep t={t} v={v}>
        <g transform={`translate(${P0[0]} ${P0[1]}) rotate(${g + (t > clunk ? boing(t, clunk, 0.5, 3) * 5 : 0)})`}><Pumpkin t={t} x={0} y={0} s={0.95} zz /><Trophy x={-46} y={ty + 6} s={1} r={t > clunk ? -10 + boing(t, clunk, 0.3, 3) * 12 : -20} /></g>
        <Pad x={620} y={952} w={260} />
        <Zoom t={t} x={570} y={946} s={0.98} mood={t > last - 0.1 ? 'sad' : 'shock'} lx={t > last + 0.1 ? 0 : 1} ly={t > last ? 0 : -0.3} sway={t > last ? 0 : 16} hatR={8} />
        <Ant t={t} x={800} y={946} s={1.1} seed={4} jump={1} flag="#f2a81d" lx={1} />
      </Deep>
      {t > clunk && t < clunk + 0.9 && <Sparks t={t} n={8} x={980} y={150} w={420} h={330} c="#fffbe0" r={34} />}
    </g>
  );
};

/* 13: a new captain */
const S13: S = ({t}) => {
  const day = wd(13, 'Next'), flag = wd(13, 'flag') - 0.05, cap = wd(13, 'captain') - 0.25, go = wd(13, 'Full'), it = wd(13, 'It'), move = wd(13, 'move'), he = wd(13, 'He') - 0.08, end = LE(13) + 0.35;
  const s = 1.02, PX = 930, PY = WL - PUMP_WL * s, close = t > he, shout = t > go - 0.04 && t < go + 1, fire = go + 0.12;
  const v = close ? fly(t, [[he, 1090, 560, 1.75], [end, 1095, 555, 1.84]]) : knock(fly(t, [[108.4, 960, 700, 1.08], [flag, 960, 640, 1.1], [cap + 0.3, 960, 640, 1.13], [go, 960, 640, 1.13], [it - 0.1, 960, 640, 1.1], [move + 0.35, 960, 640, 0.92], [he, 960, 640, 0.92]]), t, fire, 18, 0.7);
  const rise = pr(t, cap, cap + 0.4, back), joy = t > he + 0.1;
  return (
    <g>
      <Paint />
      <Deep t={t} v={v} amp={4} blur={close ? 1 : 0} back={!close && <Behind>
        <Uncle t={t} x={1590} y={1370} mood={t > it ? 'calm' : 'happy2'} /><Kid t={t} id="laugh" x={300} y={1200} gh={1050} mood="laugh" was="happy2" since={go} />
        {[...Array(5)].map((_, i) => <Ant key={i} t={t} x={560 + i * 60} y={RIM(560 + i * 60) + 6} s={0.7} seed={i + 3} jump={t > it && t < he ? 0 : 0.8} bored={t > move} flag={HUES[i % 4]} />)}
      </Behind>} over={<Petals t={t} a={fire} x={PX + 330} y={PY - 230} n={60} v={1300} dir={0.75} life={6} />}>
        {!close && <Pad x={1600} y={952} w={170} />}{!close && <Frog t={t} x={1600} y={946} s={0.62} lx={-0.9} ly={-0.3} grin={shout ? 2 : 1} />}
        <Ship t={t} x={PX} y={PY + sn(t, 3) * 3} s={s} flag={flag} gear={popIn(t, wd(13, 'and') + 0.1, 0.4)} fire={fire} spin={t > go ? 300 * (1 - Math.exp(-(t - go) * 1.6)) : 0} zz={!close}>
          {rise > 0 && <g transform={`translate(${DECK.x + 14} ${mix(60, DECK.y, rise)})`}><Zoom t={t} x={0} y={0} s={0.74} mood={joy ? 'joy' : shout ? 'shout' : t > move ? 'smug' : 'stern'} talk={talk(t, go)} arm={joy ? null : t > go - 0.04 ? 6 + boing(t, go, 0.3) * 9 : null} salute={t < go - 0.1 ? pr(t, cap + 0.3, cap + 0.5, back) : 0} lx={joy || t > move ? 0 : 0.7} tears={joy ? cl((t - he - 0.1) * 2) : 0} hatR={joy ? -10 + Math.sin(t * 15) * 4 : 0} hat={[joy ? -5 : 0, joy ? -4 : 0]} sway={joy ? -10 : 0} sq={rise < 1 ? -0.1 : 0} /></g>}
        </Ship>
        {close && <g><path d="M1330 640V900" stroke="#3b2618" strokeWidth={17} /><path d="M1330 640V900" stroke="#c98647" strokeWidth={7} /><Fan t={t} x={1330} y={590} s={0.8} /></g>}
        {close && <g stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.85}>{[0, 1, 2].map((i) => { const q = (t * 1.8 + i * 0.33) % 1; return <path key={i} d={`M${1274 - q * 56} ${562 + i * 28}h${-34 * Math.sin(q * 3.14)}`} />; })}</g>}
      </Deep>
      <Recap t={t} a={end} rows={[
        {q: 'Heavy or light is not the whole story', pic: <g transform="translate(0 14)"><Pumpkin t={t} x={-22} y={0} s={0.17} mood="none" /><Pebble x={52} y={36} s={0.22} /></g>},
        {q: 'A tight ball of foil sinks', pic: <FoilBall x={0} y={0} s={0.52} />},
        {q: 'The same foil, made hollow, floats', pic: <Cup t={t} x={0} y={24} s={0.25} />},
        {q: 'A hollow shape pushes away more water', pic: <Blob t={t} x={0} y={0} s={0.56} />},
      ]} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0}, {C: S1, k: 'cut'}, {C: S2, from: ['#ffd45e', 960, 500]}, {C: S3, k: 'cut'}, {C: S4, k: 'cut'}, {C: S5, from: ['#cfe0ec', 960, 560]}, {C: S6, k: 'cut'},
  {C: S7, from: ['#ffe27a', 960, 500]}, {C: S8, from: ['#8fd6f0', 700, 640]}, {C: S9, k: 'cut'}, {C: S10, from: ['#ffd45e', 900, 560]}, {C: S11, k: 'cut'}, {C: S12, from: ['#ff9f8a', 960, 560]}, {C: S13, from: ['#8fd6f0', 960, 560]},
];
void DEEP; void wave; void back;
