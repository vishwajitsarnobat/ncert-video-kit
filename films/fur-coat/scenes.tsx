// "Why Is My Sandwich Wearing a Fur Coat?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Cross, Drop, GOLD, Glow, L, LE, Motes, Poof, Rays, Shimmer, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {Board, Flags, Pop, Recap, Ribbon, Txt} from './text';
import {
  Air, Bead, Bell, Bin, COUNTER, Cake, Calendar, Cushion, Dish, Fridge, Front, Frost, Fuzz, HAND, Heater, Idli, Iris, Jar, Kid, LENS, Microscope, Milk, NAVY, Paint, Papad, Puff, Review, Sandwich, Scope,
  Services, Set, Sign, Sofa, Sol, Stars5, Steam, Table, Tap, Thermo, Win, at, fluff, lin, popIn, shelfY, spot,
} from './cast';

type T = {t: number};
/** 0 before a, up at the middle, 0 after b: hops, squashes, flashes */
const bump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));
/** a fall that lands at moment b and squashes there: [height above the ground, squash] */
const land = (t: number, a: number, b: number, h: number): [number, number] => [h * (1 - cl((t - a) / (b - a)) ** 2), 0.3 * bump(t, b - 0.02, b + 0.22) - 0.1 * bump(t, b + 0.2, b + 0.42)];
const quad = (a: P, c: P, b: P, q: number): P => [(1 - q) ** 2 * a[0] + 2 * q * (1 - q) * c[0] + q * q * b[0], (1 - q) ** 2 * a[1] + 2 * q * (1 - q) * c[1] + q * q * b[1]];
/** people and things that stand behind the kitchen counter */
const Behind: React.FC<{id: string; children: any}> = ({id, children}) => (
  <g>
    <clipPath id={id}>
      <rect x={-300} y={-600} width={2600} height={COUNTER + 600} />
    </clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);
/** a white burst behind the thing to look at */
const Halo: React.FC<{t: number; x: number; y: number; r?: number; o?: number; rays?: number}> = ({t, x, y, r = 420, o = 1, rays = 0.24}) => (
  <g opacity={o}>
    <Glow x={x} y={y} r={r} c="#ffffff" o={0.95} />
    {rays > 0 && <Rays x={x} y={y} n={16} r={2300} c="#fff6cf" o={rays} a={t * 9} />}
  </g>
);

/* 0  There is a sandwich in this palace, and it is wearing a fur coat. You hid it behind a cushion, three days ago. */
const SX = 960, SY = 800; // where the sandwich sits on the sofa
const S0: React.FC<T> = ({t}) => {
  const drop = wd(0, 'wearing') - 0.1,
    pose = wd(0, 'fur'),
    you = wd(0, 'You') - 0.2,
    hide = wd(0, 'cushion') - 0.35,
    d3 = wd(0, 'three');
  const v = knock(fly(t, [[0, 960, 520, 1.03], [wd(0, 'palace'), 960, 600, 1.2], [drop, 960, 690, 1.75], [pose + 0.2, 960, 690, 1.95], [you + 0.3, 960, 690, 1.85]]), t, drop + 0.5, 9);
  // somebody peeps over the cushion, twice, and ducks again
  const peek = pr(t, 0.15, 0.45, back) * (1 - pr(t, 1.25, 1.45, ei)) + pr(t, wd(0, 'palace') - 0.2, wd(0, 'palace') + 0.1, back) * (1 - pr(t, drop - 0.45, drop - 0.2, ei));
  const f = pr(t, drop, drop + 0.5, ei), // the cushion falls away
    back2 = pr(t, you, you + 0.6, ei);
  // three days ago: she is already at the sofa, the cushion on her palms. She looks round, draws back, tips it over the sandwich, pats it tight
  const w = fly(t, [[you, 820, 640, 1.3], [hide, 850, 650, 1.38], [d3, 870, 650, 1.46], [LE(0) + 0.6, 960, 690, 1.75]]);
  // the same view, three days later: a ring opens from the cushion and nobody is there
  const later = pr(t, d3 - 0.16, d3 + 0.34, ei),
    down = hide + 0.22, // the cushion lands
    GX = 690,
    gh = 820,
    lean = kf(t, [[you, 1], [hide - 0.36, 0], [hide - 0.08, -5], [down, 10], [down + 0.14, 12], [down + 0.42, 5], [d3 + 0.3, 6]]),
    dip = kf(t, [[you, 0], [hide - 0.36, 0], [hide - 0.08, 0.035], [down, 0.045], [down + 0.42, 0.01]]),
    [hx, hy] = at('sneak', GX, 1010, gh, ...HAND.sneak, lean, dip),
    tip = pr(t, hide - 0.06, down, ei),
    ca = mix(-9, 0, tip) + 5 * bump(t, down - 0.12, down + 0.12),
    glance = kf(t, [[you, 0.7], [you + 0.3, 0.7], [you + 0.4, -0.9], [hide - 0.4, -0.9], [hide - 0.28, 0.8], [down + 0.25, 0.8], [down + 0.33, -0.7], [d3 + 0.3, -0.7]]),
    days = cl((t - d3) / 0.42, 0, 2.99),
    day = 1 + Math.floor(days);
  return (
    <g>
      <Paint />
      {back2 < 1 && (
        <Set id="sitting" v={v}>
          <Shimmer t={t} y0={575} y1={680} n={26} c="#ffffff" />
          <Sofa x={960} y={790} />
          <Cushion x={640} y={796} s={0.86} a={-8} c="#ffd261" />
          <Cushion x={1300} y={796} s={0.86} a={9} c="#c9a4ee" />
          <Halo t={t} x={SX} y={680} r={360} o={pr(t, pose, pose + 0.3)} />
          {t > pose && <Sparks t={t} n={12} x={700} y={480} w={520} h={300} c="#ffffff" r={24} />}
          <Sandwich t={t} x={SX} y={SY - 4 * Math.abs(sn(t, 1.2)) - 165 * peek} s={0.74} fur={0.55} coat={1} mood={t < drop ? 'worry' : t < drop + 0.5 ? 'shock' : 'sly'} shades={t > pose} lx={t < drop ? sn(t, 1.3) : 0} a={t > pose ? sn(t, 2.2) * 4 : 0} sq={0.1 * bump(t, pose, pose + 0.3)} />
          {f < 1 && <Cushion x={960 + bump(t, wd(0, 'sandwich'), wd(0, 'sandwich') + 0.5) * Math.sin(t * 40) * 9 + f * 150} y={824 + f * 420} s={1.04} a={f * 70} />}
        </Set>
      )}
      <Iris id="i0" x={960} y={620} p={back2} c="#ffd95a">
        <Set id="sitting" v={w}>
          <Shimmer t={t} y0={575} y1={680} n={26} c="#ffffff" />
          <Sofa x={960} y={790} />
          <Cushion x={640} y={796} s={0.86} a={-8} c="#ffd261" />
          <Cushion x={1300} y={796} s={0.86} a={9} c="#c9a4ee" />
          <Sandwich t={t} x={SX} y={SY} s={0.74} mood={t > hide - 0.3 ? 'worry' : 'happy2'} lx={-0.6} />
          <Cushion x={mix(hx + 140, 960, tip)} y={mix(hy + 4, 812, tip)} s={1.02} a={ca} sq={0.2 * bump(t, down, down + 0.24) + 0.07 * bump(t, down + 0.24, down + 0.42)} />
          <Kid t={t} id="sneak" x={GX} y={1010} gh={gh} lean={lean} dip={dip} mood={t > down ? 'happy' : 'sly'} was="sly" since={down} lx={glance} />
        </Set>
        <Iris id="i0b" x={spot(w, 960, 690)[0]} y={spot(w, 960, 690)[1]} p={later} c="#ffffff">
          <Set id="sitting" v={w}>
            <Shimmer t={t} y0={575} y1={680} n={26} c="#ffffff" />
            {/* three days: the Sun crosses the windows three times */}
            {t > d3 && <Glow x={mix(220, 1700, days % 1)} y={330 - Math.sin((days % 1) * Math.PI) * 130} r={230} c="#fff0a0" />}
            <Sofa x={960} y={790} />
            <Cushion x={640} y={796} s={0.86} a={-8} c="#ffd261" />
            <Cushion x={1300} y={796} s={0.86} a={9} c="#c9a4ee" />
            <Sandwich t={t} x={SX} y={SY} s={0.74} fur={cl((t - d3) / 1.2) * 0.95} mood={t > d3 + 0.7 ? 'sly' : 'worry'} lx={-0.4} />
            <Cushion x={960} y={812 + 520 * pr(t, d3 + 0.18, d3 + 0.68, ei)} s={1.02} />
          </Set>
        </Iris>
        <Calendar x={1480} y={300} s={1.25} n={day} word={day > 1 ? 'DAYS' : 'DAY'} k={popIn(t, d3 - 0.15)} flip={(days % 1) * 2.4} />
        <Front t={t} v={w} />
      </Iris>
    </g>
  );
};

/* 1  But Grandmother's mango pickle is two months old, and still delicious. So why did the new food go bad first? */
const S1: React.FC<T> = ({t}) => {
  const two = wd(1, 'two'),
    yum = wd(1, 'delicious') - 0.1,
    why = wd(1, 'So') - 0.25,
    nw = wd(1, 'new'),
    bad = wd(1, 'bad'),
    p = pr(t, why, why + 0.55, ei);
  const v = fly(t, [[L(1) - 0.4, 960, 560, 1.05], [wd(1, 'pickle'), 950, 600, 1.3], [two, 970, 620, 1.35], [yum - 0.3, 1000, 650, 1.36], [why + 0.6, 1010, 650, 1.42]]);
  const w = fly(t, [[why, 960, 660, 1.5], [why + 0.8, 960, 600, 1.15], [nw, 910, 650, 1.25], [bad + 0.3, 930, 640, 1.2], [LE(1) + 0.7, 960, 620, 1.15]]);
  const lift = pr(t, yum - 0.7, yum - 0.2, back),
    X = 900,
    [jx, jy] = at('dadi', X, 1330, 1000, ...HAND.dadi),
    hopp = pr(t, yum - 0.45, yum + 0.1, lin),
    [mx, my] = quad([jx + 10, jy - 70], [jx + 190, jy - 420], [jx + 330, 908], hopp),
    months = Math.round(mix(1, 60, pr(t, two - 0.5, two + 0.5)));
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="kitchen" v={v}>
          <Behind id="b1">
            <Kid t={t} id="dadi" x={X} y={1330 - 7 * Math.abs(sn(t, 1.6))} gh={1000} mood={t > yum ? 'laugh' : 'happy2'} was="happy2" since={yum} lx={0.3} ly={0.5} />
          </Behind>
          <Jar t={t} x={jx + 10} y={jy + 90 + 26} s={0.92} lid={lift * 60} oil={1} />
          {/* a piece of pickle hops out of the jar and onto a plate */}
          <ellipse cx={jx + 330} cy={952} rx={130} ry={20} fill="url(#fBrass)" stroke={NAVY} strokeWidth={6} />
          {lift > 0 && <Halo t={t} x={jx + 330} y={890} r={210 * cl(hopp * 2 - 1)} rays={0} />}
          {hopp > 0 && (
            <g transform={`translate(${mx} ${my}) rotate(${hopp * 360}) scale(${1 + 0.2 * bump(t, yum + 0.1, yum + 0.4)} ${1 - 0.2 * bump(t, yum + 0.1, yum + 0.4)})`}>
              <rect x={-52} y={-40} width={104} height={80} rx={24} fill="url(#fMango)" stroke={NAVY} strokeWidth={6} />
              <path d="M-38 -33H38" stroke="#5f9d3b" strokeWidth={13} strokeLinecap="round" />
              <path d="M-32 -8Q-36 14 -20 22" stroke="#fff3c0" strokeWidth={9} fill="none" strokeLinecap="round" />
            </g>
          )}
          {t > yum + 0.1 && <Sparks t={t} n={7} x={jx + 220} y={790} w={220} h={130} c="#ffffff" r={22} />}
          <Dish x={250} y={940} k={0} s={1.1} />
          <Dish x={1640} y={950} k={2} s={1.1} />
        </Set>
      )}
      {p < 1 && <Calendar x={1530} y={330} s={1.35} n={months} word="DAYS" k={popIn(t, two - 0.5) * (1 - pr(t, why, why + 0.3))} />}
      <Iris id="i1" x={960} y={620} p={p} c="#ffd95a">
        <Set id="kitchen" v={w} blur={0.7}>
          <ellipse cx={660} cy={958} rx={210} ry={26} fill="url(#fBrass)" stroke={NAVY} strokeWidth={6} />
          <ellipse cx={1290} cy={958} rx={210} ry={26} fill="url(#fBrass)" stroke={NAVY} strokeWidth={6} />
          <Sandwich t={t} x={660} y={946} s={1.12} fur={mix(0.25, 1, pr(t, nw, bad + 0.4))} mood={t > bad ? 'worry' : 'shock'} lx={0.8} a={Math.sin(t * 40) * 1.6 * bump(t, bad, bad + 0.7)} />
          {t > bad && <Steam2 t={t} x={650} y={650} />}
          <Jar t={t} x={1290} y={946} s={1.3} mood={t > nw ? 'sly' : 'happy2'} lx={-0.8} a={sn(t, 1.9) * 2} />
          {t > nw && <Sparks t={t} n={8} x={1130} y={600} w={320} h={300} c="#ffffff" r={22} />}
          <Calendar x={350} y={700} s={0.82} n={3} word="DAYS" k={popIn(t, why + 0.5)} />
          <Calendar x={1565} y={700} s={0.82} n={60} word="DAYS" k={popIn(t, why + 0.7)} />
        </Set>
        <Pop t={t} a={wd(1, 'why')} x={975} y={210} s={170} c={GOLD}>
          WHY?
        </Pop>
      </Iris>
    </g>
  );
};
/** the smell of something that has gone off */
const Steam2: React.FC<{t: number; x: number; y: number; w?: number}> = ({t, x, y, w = 230}) => (
  <g>
    {[0, 1, 2, 3].map((i) => {
      const p = (t * 0.5 + i / 4) % 1;
      return <path key={i} d={`M${x + (i / 3 - 0.5) * w} ${y - p * 120}q34 -28 0 -60t0 -60`} stroke="#a6cf5c" strokeWidth={17} strokeLinecap="round" fill="none" opacity={Math.sin(p * Math.PI) * 0.9} />;
    })}
  </g>
);

/* 2  Food does not count birthdays. Something moved in. Meet Mister Fuzz. */
const S2: React.FC<T> = ({t}) => {
  const no = wd(2, 'not'),
    bd = wd(2, 'birthdays') + 0.15,
    some = wd(2, 'Something') - 0.3,
    moved = wd(2, 'moved'),
    meet = wd(2, 'Meet'),
    fz = wd(2, 'Fuzz');
  const v = fly(t, [[L(2) - 0.4, 960, 600, 1.12], [bd, 900, 640, 1.3], [some, 800, 730, 1.7], [some + 0.6, 712, 800, 9]]);
  const p = pr(t, some + 0.1, some + 0.6, ei),
    [ix, iy] = spot(v, 712, 800);
  const w = knock(knock(fly(t, [[some, 960, 620, 1.7], [some + 0.9, 960, 560, 1.12], [moved + 0.2, 930, 640, 1.2], [meet, 960, 690, 1.35], [fz + 0.2, 980, 690, 1.7], [LE(2) + 0.7, 980, 690, 1.78]]), t, moved + 0.22, 12), t, meet + 0.1, 16);
  const [bh, bs] = land(t, some + 0.35, moved + 0.2, 760),
    [fh, fs] = land(t, moved + 0.25, meet + 0.1, 820),
    bow = bump(t, meet + 0.45, fz + 0.25),
    hop = pr(t, bd - 0.1, bd + 0.6, eo);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="kitchen" v={v} blur={0.7}>
          <Sandwich t={t} x={700} y={946} s={1.12} fur={0.6} mood={t > no ? 'worry' : 'happy2'} hat={hop > 0.02 ? 0 : popIn(t, L(2) - 0.2)} />
          <Jar t={t} x={1290} y={946} s={1.3} mood={t > no ? 'shock' : 'happy2'} hat={hop > 0.02 ? 0 : popIn(t, L(2) - 0.1)} />
          {/* the party hats fly off: birthdays do not matter */}
          {hop > 0.02 &&
            [[700, 650, -1, '#f2705c'], [1290, 610, 1, '#6fb9ee']].map(([x, y, d, c]: any, i) => (
              <path key={i} d="M-46 0L0 -104L46 0Q0 16 -46 0Z" fill={c} stroke={NAVY} strokeWidth={6} strokeLinejoin="round" transform={`translate(${x + d * hop * 520} ${y - Math.sin(hop * 2.4) * 420}) rotate(${d * hop * 420})`} />
            ))}
          <Confetti t={t} a={L(2) - 0.1} x={1000} y={420} n={36} v={700} />
          <g transform={`translate(995 940) scale(${popIn(t, L(2) - 0.1)})`}>
            <Cake x={0} y={0} s={0.86} />
            {[-60, 0, 60].map((q, i) => (
              <g key={q}>
                <rect x={q - 7} y={-216} width={14} height={62} rx={5} fill={['#6fb9ee', '#ffd261', '#c9a4ee'][i]} stroke={NAVY} strokeWidth={4} />
                {t < no + i * 0.12 && <Drop x={q} y={-232} r={11} />}
                {t < no + i * 0.12 && <path d={`M${q} ${-258 + sn(t, 0.3, i) * 3}Q${q + 17} -232 ${q} -220Q${q - 17} -232 ${q} -258`} fill="#ff9d2e" stroke="#ffe08a" strokeWidth={5} />}
                {t >= no + i * 0.12 && <Poof t={t} a={no + i * 0.12} x={q} y={-240} r={50} n={6} c="#ffffff" seed={i} />}
              </g>
            ))}
          </g>
        </Set>
      )}
      <Iris id="i2" x={ix} y={iy} p={p} c="#ffe6b0">
        <Set id="crumb" v={w}>
          {/* first his suitcase, then his bell, then the guest himself */}
          <g transform={`translate(640 ${930 - bh}) scale(1.5) scale(${1 + bs * 0.5} ${1 - bs}) translate(0 -86)`} stroke={NAVY} strokeWidth={5}>
            <path d="M-24 22V4Q0 -14 24 4V22" fill="none" />
            <rect x={-62} y={20} width={124} height={66} rx={12} fill="url(#fCoral)" />
            <path d="M-34 20V86M34 20V86" stroke="#ffe08a" strokeWidth={9} />
            <circle cy={52} r={12} fill="#fff" strokeWidth={3} />
          </g>
          <Poof t={t} a={moved + 0.18} x={640} y={925} r={190} c="#fff3cf" />
          <Halo t={t} x={980} y={760} r={480} o={pr(t, meet, fz)} />
          {t > moved + 0.25 && (
            <Fuzz t={t} x={980} y={930} s={1.15} up={fh} sq={fs} a={bow * 24} mood={t > fz ? 'sly' : fh > 5 ? 'shock' : 'happy2'} lx={0.1} l={[-112 + bow * 60, 70 - bow * 40]} r={[mix(116, 128, bow), t > fz ? -46 : 40]} bell={t > fz ? cl(1.4 - (t - fz)) + 0.02 : 0.02} />
          )}
          <Poof t={t} a={meet + 0.08} x={980} y={925} r={260} c="#fff3cf" seed={5} />
        </Set>
        <Air t={t} />
        <Ribbon t={t} a={fz - 0.3} x={960} y={170} s={100}>
          MISTER FUZZ
        </Ribbon>
        <Front t={t} v={w} side={1} c="#ffd261" />
      </Iris>
    </g>
  );
};

/* 3  He is a microbe, a living thing too small to see without a microscope. Microbes are everywhere. In air, in water, in soil, even inside you. */
const S3: React.FC<T> = ({t}) => {
  const mic = wd(3, 'microbe'),
    small = wd(3, 'small') - 0.2,
    scope = wd(3, 'microscope') - 0.3,
    ev = wd(3, 'Microbes') - 0.25,
    air = wd(3, 'air') - 0.15,
    wat = wd(3, 'water') - 0.15,
    soil = wd(3, 'soil') - 0.15,
    you = wd(3, 'inside') - 0.2;
  const v = fly(t, [[L(3) - 0.4, 980, 690, 1.6], [mic + 0.5, 960, 660, 1.3], [small + 0.4, 960, 560, 1.03]]);
  const k = 1 - pr(t, small, small + 0.8), // he shrinks away: the camera is really pulling back
    q = pr(t, small + 0.25, small + 0.95, eio);
  const w = fly(t, [[small, 800, 640, 1.25], [scope, 940, 600, 1.05], [ev, 960, 600, 1.07]]);
  const p = pr(t, ev, ev + 0.55, ei);
  const u = fly(t, [[ev, 960, 480, 1.04], [air + 0.1, 760, 330, 1.45], [wat, 960, 600, 1.55], [soil, 420, 690, 1.6], [you, 1240, 700, 1.35], [LE(3) + 0.7, 1240, 690, 1.45]]);
  const [lx, ly] = at('check', 1180, 1380, 1330, ...HAND.check);
  return (
    <g>
      <Paint />
      {q < 1 && (
        <Set id="crumb" v={v}>
          <Halo t={t} x={980} y={760} r={480} o={k} />
          <Fuzz t={t} x={980} y={930} s={1.15 * Math.max(0.02, k)} mood={t > mic && t < small ? 'happy2' : t > small ? 'worry' : 'sly'} r={[126, 20 + sn(t, 0.5) * 22]} />
        </Set>
      )}
      <Iris id="i3" x={960} y={620} p={q} c="#ffffff">
        <Set id="kitchen" v={w}>
          <Behind id="b3">
            <Kid t={t} id="check" x={400} y={1240} gh={1150} mood={t > scope + 0.3 ? 'shock' : 'calm'} was="calm" since={scope + 0.3} lx={0.8} ly={0.5} />
          </Behind>
          <Microscope x={880} y={950} s={1.12} />
          <Sandwich t={t} x={815} y={800} s={0.24} fur={0.7} mood={null} shadow={false} />
          <path d={`M930 690L${mix(930, 1190, popIn(t, scope))} ${mix(690, 350, popIn(t, scope))}V${mix(690, 790, popIn(t, scope))}Z`} fill="#fff6c4" opacity={0.75} />
          <Scope id="sc3" x={1430} y={560} r={280 * popIn(t, scope)} bg="#fff1cf">
            {[...Array(9)].map((_, i) => (
              <ellipse key={i} cx={(rnd(i) - 0.5) * 560} cy={(rnd(i * 5) - 0.5) * 520} rx={54} ry={42} fill="#f5d69a" />
            ))}
            <Fuzz t={t} x={0} y={170} s={1.12} mood="happy2" l={[-128, -50 + sn(t, 0.45) * 24]} shadow={false} />
          </Scope>
        </Set>
      </Iris>
      <Ribbon t={t} a={mic} b={small + 0.3} x={960} y={180} s={106} c="#2f8f6b">
        microbe
      </Ribbon>
      <Iris id="i3b" x={960} y={500} p={p} c="#ffd95a">
        <Set id="terrace" v={u}>
          <Shimmer t={t} y0={560} y1={625} n={34} c="#ffffff" />
          {/* in air */}
          {[...Array(9)].map((_, i) => (
            <Puff key={i} t={t} x={430 + i * 82 + sn(t, 3, rnd(i)) * 24} y={200 + rnd(i * 3) * 210} r={32 * popIn(t, wd(3, 'everywhere') - 0.3 + i * 0.07)} seed={i} kind={i % 4} joy={i % 3 === 0} />
          ))}
          {/* in water: they swim, half under */}
          {[...Array(6)].map((_, i) => (
            <g key={i}>
              <Puff t={t} x={700 + i * 105 + sn(t, 2.6, rnd(i)) * 14} y={592 + (i % 2) * 22} r={27 * popIn(t, wat + i * 0.05)} seed={i + 20} kind={(i + 1) % 4} />
              <path d={`M${664 + i * 105} ${606 + (i % 2) * 22}q18 -12 36 0t36 0`} stroke="#ffffff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={popIn(t, wat + i * 0.05)} />
            </g>
          ))}
          {/* in soil */}
          <g transform="translate(330 960)">
            <path d="M-120 -170H120L90 0H-90Z" fill="url(#fCoral)" stroke={NAVY} strokeWidth={7} strokeLinejoin="round" />
            <ellipse cy={-170} rx={120} ry={26} fill="#a8744a" stroke={NAVY} strokeWidth={7} />
            <path d="M0 -176Q-6 -260 -76 -300Q-86 -226 0 -214Q10 -300 84 -330Q92 -250 0 -232" fill="#79cf83" stroke={NAVY} strokeWidth={6} strokeLinejoin="round" />
            {[-72, -30, 28, 70].map((x, i) => (
              <Puff key={x} t={t} x={x} y={-180} r={24 * popIn(t, soil + i * 0.06)} seed={i + 40} kind={(i + 2) % 4} joy={i === 1} />
            ))}
          </g>
          {/* even inside you */}
          <Kid t={t} id="stop" x={1240} y={1010} gh={840} mood={t > you + 0.2 ? 'shock' : 'happy2'} was="happy2" since={you + 0.2} ly={t > you ? 0.9 : 0} />
          <Scope id="sc4" x={1232} y={735} r={92 * popIn(t, you)} bg="#ffd9dc">
            {[...Array(5)].map((_, i) => (
              <Puff key={i} t={t} x={-46 + (i % 3) * 46} y={-22 + Math.floor(i / 3) * 52} r={23} seed={i + 60} kind={(i + 1) % 4} joy={i === 1} />
            ))}
          </Scope>
        </Set>
        <Front t={t} v={u} side={1} />
      </Iris>
    </g>
  );
};

/* 4  But Mister Fuzz is fussy. To him, food is a hotel, and he wants three things. Water. Air. And a nice warm room. */
const DESK = 1290;
const Desk: React.FC<{t: number; ring?: number}> = ({t, ring = 0}) => (
  <g transform={`translate(${DESK} 940)`} stroke={NAVY} strokeWidth={7} strokeLinejoin="round">
    <ellipse cy={2} rx={250} ry={20} fill="#6d7fb5" opacity={0.28} stroke="none" />
    <path d="M-220 -196H220V0H-220Z" fill="#fff3d2" />
    <path d="M-184 -160H-72V-30H-184ZM-56 -160H56V-30H-56ZM72 -160H184V-30H72Z" fill="#ffdf9d" strokeWidth={4} />
    <rect x={-246} y={-226} width={492} height={38} rx={16} fill="url(#fBrass)" />
    <Bell t={t} x={-120} y={-246} s={0.8} ring={ring} />
  </g>
);
/** the hotel room with everything he asked for; it is still there in the next scene */
const Room: React.FC<{t: number; wa: number; ai: number; wm: number}> = ({t, wa, ai, wm}) => (
  <g>
            <path d="M330 862Q340 960 470 960H610Q740 960 752 862Z" fill="#ffffff" stroke={NAVY} strokeWidth={8} strokeLinejoin="round" transform={`translate(0 ${(1 - popIn(t, wa - 0.1)) * 300})`} />
            <Tap t={t} x={566} y={650} s={1.15 * popIn(t, wa - 0.05)} flow={pr(t, wa + 0.05, wa + 0.3)} turn={pr(t, wa, wa + 0.4) * 2} fall={172} />
            {t > wa + 0.2 && <path d={`M346 ${880 + sn(t, 0.8) * 3}q48 -20 96 0t96 0t96 0t96 0L728 900Q700 948 610 948H470Q370 948 346 880Z`} fill="#7fd3f7" stroke="#2f8fc9" strokeWidth={4} opacity={popIn(t, wa + 0.2)} />}
            <Win t={t} x={960} y={660} s={1.5 * popIn(t, ai - 0.05)} open={pr(t, ai + 0.05, ai + 0.35, back)} />
            <Heater t={t} x={1430} y={830} s={1.35 * popIn(t, wm - 0.05)} on={pr(t, wm + 0.1, wm + 0.5)} />
  </g>
);
const S4: React.FC<T> = ({t}) => {
  const fussy = wd(4, 'fussy'),
    hotel = wd(4, 'hotel') - 0.1,
    three = wd(4, 'three') - 0.15,
    wa = wd(4, 'Water') - 0.12,
    ai = wd(4, 'Air') - 0.12,
    wm = wd(4, 'warm') - 0.2;
  const v = fly(t, [[L(4) - 0.4, 880, 720, 1.55], [fussy, 900, 700, 1.45], [hotel, 960, 560, 1.03], [three, 1000, 555, 1.17], [wa - 0.1, 1000, 555, 1.17], [wa + 0.15, 620, 640, 1.4], [ai, 960, 590, 1.4], [wm, 1300, 640, 1.4], [LE(4), 1300, 640, 1.42], [LE(4) + 0.6, 960, 560, 1.08]]);
  const x = kf(t, [[L(4) - 0.3, 520], [fussy, 860], [hotel, 1000]]),
    walking = t < hotel ? 1 : 0,
    ring = bump(t, three - 0.5, three + 0.4),
    sit = pr(t, wm + 0.1, wm + 0.5, eio);
  // from "Water" on he tries each thing in turn
  const fx = kf(t, [[wa - 0.35, 1000], [wa + 0.15, 500], [ai - 0.1, 500], [ai + 0.2, 850], [wm - 0.1, 850], [wm + 0.25, 1160]]);
  const run = [wa, ai, wm].some((q) => t > q - 0.35 && t < q + 0.25) ? 1 : 0;
  return (
    <g>
      <Paint />
      <Set id="lobby" v={v}>
        <Rays x={960} y={-60} n={12} r={1300} c="#fff6cf" o={0.3} a={t * 3} />
        {/* the sign goes up when he says so */}
        <g transform={`translate(960 ${mix(-160, 210, pr(t, hotel - 0.2, hotel + 0.35, back) * (1 - pr(t, wa - 0.35, wa, ei)))})`}>
          <path d="M-230 -300V-60M230 -300V-60" stroke={NAVY} strokeWidth={8} />
          <rect x={-390} y={-76} width={780} height={152} rx={36} fill="#ffffff" stroke={NAVY} strokeWidth={9} />
          <rect x={-370} y={-56} width={740} height={112} rx={26} fill="none" stroke="#eab84a" strokeWidth={8} />
          <Txt x={0} y={34} s={96} c="#d6503f">
            HOTEL FOOD
          </Txt>
        </g>
        {t < wa && <Desk t={t} ring={ring} />}
        {/* water, air, warmth: each is built where he runs to */}
        {t > wa - 0.1 && (
          <g>
            <Room t={t} wa={wa} ai={ai} wm={wm} />
            {sit > 0 && (
              <g transform={`translate(1160 940) scale(${sit})`} stroke={NAVY} strokeWidth={7} strokeLinejoin="round">
                <path d="M-150 -60V-270Q-150 -320 -96 -320H96Q150 -320 150 -270V-60Z" fill="#ff9f8a" />
                <rect x={-120} y={-108} width={240} height={74} rx={24} fill="#ffb8a6" />
              </g>
            )}
          </g>
        )}
        <Fuzz
          t={t}
          x={t < three ? x : fx}
          y={t > wa && t < ai - 0.1 ? 930 : 940}
          s={1.05}
          go={walking || run}
          pace={run ? 3.6 : 1.7}
          flip={t > wa - 0.35 && t < wa + 0.15}
          up={sit * 74 + bump(t, wa + 0.1, wa + 0.4) * 90}
          mood={t < fussy + 0.4 ? 'sly' : t < wa ? 'sly' : t > wm + 0.4 ? 'happy' : 'happy2'}
          shut={t > fussy && t < fussy + 0.5 ? 1 : 0}
          lx={0.7}
          bag={t < three}
          r={t > fussy - 0.2 && t < hotel ? [96, -40 + sn(t, 0.36) * 26] : ring > 0 ? [116, -44 + ring * 26] : undefined}
        />
      </Set>
      <Board t={t} a={wa} b={ai - 0.02} x={500} y={190} s={117}>
        WATER
      </Board>
      <Board t={t} a={ai} b={wm - 0.1} x={960} y={190} s={117}>
        AIR
      </Board>
      <Board t={t} a={wm} x={1330} y={190} s={117}>
        WARMTH
      </Board>
      <Motes t={t} n={24} c="#ffffff" o={0.7} />
    </g>
  );
};

/* 5  Your sandwich had all three. Five stars! So he stayed, and grew into a crowd of thousands. That furry patch is mould. It changes the smell and the taste. Never eat it. */
const S5: React.FC<T> = ({t}) => {
  const all = wd(5, 'all') - 0.3,
    five = wd(5, 'Five') - 0.1,
    stay = wd(5, 'stayed') - 0.1,
    grew = wd(5, 'grew') - 0.1,
    thou = wd(5, 'thousands'),
    out = wd(5, 'furry') - 0.55,
    mould = wd(5, 'mould'),
    smell = wd(5, 'smell'),
    taste = wd(5, 'taste'),
    never = wd(5, 'Never') - 0.2;
  const v = knock(fly(t, [[L(5) - 0.4, 960, 560, 1.08], [five, 960, 640, 1.2], [stay, 960, 700, 1.3], [grew, 960, 700, 1.3], [thou, 960, 560, 1.03], [out + 0.5, 960, 600, 1.1]]), t, five + 0.1, 8);
  const p = pr(t, out, out + 0.55, ei),
    c = Math.max(0, (t - grew) / (thou + 0.3 - grew)),
    n = Math.floor(170 * cl(c) ** 1.7);
  const w = fly(t, [[out, 800, 760, 2.6], [mould, 860, 715, 1.6], [smell, 900, 660, 1.3], [taste, 930, 660, 1.25], [never, 960, 600, 1.08], [LE(5) + 0.7, 980, 600, 1.14]]);
  const say = pr(t, never, never + 0.4, back);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="lobby" v={v}>
          <Halo t={t} x={960} y={760} r={600} o={pr(t, five, five + 0.3) * (1 - pr(t, grew, thou))} />
          <Room t={t} wa={0} ai={0} wm={0} />
          {/* first one, then a crowd: rows from the back to the front */}
          {[...Array(n)].map((_, i) => {
            const j = i, // the front rows fill first
              row = Math.floor(j / 17),
              col = j % 17,
              born = pr(cl(c) ** 1.7 * 170, i, i + 8, eo);
            return <Puff key={i} t={t} x={col * 124 - 50 + (row % 2) * 60 + (rnd(j) - 0.5) * 34} y={940 - row * 66 + (rnd(j * 3) - 0.5) * 20} r={mix(56, 34, row / 9) * born} seed={j} kind={0} joy={j % 4 === 0} />;
          }).reverse()}
          {t < grew + 0.7 && <Fuzz t={t} x={960} y={950} s={1.15 * (1 - pr(t, grew + 0.4, grew + 0.7, ei))} mood={t > stay ? 'happy' : t > five ? 'laugh' : 'happy2'} up={bump(t, five, five + 0.45) * 90} l={t > five && t < stay ? [-110, -70] : undefined} r={t > five && t < stay ? [110, -70] : undefined} sq={0.18 * bump(t, stay, stay + 0.4)} />}
          <Confetti t={t} a={five} x={960} y={500} n={60} />
        </Set>
      )}
      {p < 1 && t < five - 0.05 && <Services t={t} x={960} y={230} s={1.05} a={all} />}
      {p < 1 && t >= five - 0.05 && t < grew + 0.2 && <Stars5 t={t} a={five} x={960} y={130} n={5} s={84} step={0.09} />}
      <Pop t={t} a={thou - 0.1} b={out + 0.2} x={960} y={190} s={150} c={GOLD}>
        THOUSANDS!
      </Pop>
      <Iris id="i5" x={960} y={560} p={p} c="#dff3e6">
        <Set id="kitchen" v={w} blur={0.8}>
          <Behind id="b5">{t > smell - 0.35 && <Kid t={t} id={t > never ? 'stop' : 'pinch'} x={450} y={1250 + 900 * (1 - pr(t, smell - 0.35, smell + 0.12, back))} lean={t > never ? 5 * (1 - say) : -4 * pr(t, smell, smell + 0.4)} gh={1150} mood="worry" lx={0.8} ly={0.4} />}</Behind>
          <ellipse cx={980} cy={962} rx={270} ry={30} fill="url(#fBrass)" stroke={NAVY} strokeWidth={6} />
          <Sandwich t={t} x={960} y={948} s={1.45} fur={mix(0.75, 1, pr(t, out, mould))} mood={t > never ? 'shock' : 'worry'} lx={t > never ? -0.9 : 0.2} a={sn(t, 2.6) * 1.5} />
          {t > smell - 0.2 && <Steam2 t={t} x={960} y={570} w={420} />}
          {/* the taste goes: the smile on the tomato-red tongue turns green */}
          {t > taste - 0.25 && t < never + 0.2 && (
            <g transform={`translate(1500 640) scale(${popIn(t, taste - 0.25) * (1 - pr(t, never, never + 0.2))}) rotate(${sn(t, 0.5) * 5})`} stroke={NAVY} strokeWidth={8} strokeLinejoin="round">
              <path d="M-150 -70Q0 -130 150 -70Q130 30 0 30Q-130 30 -150 -70Z" fill="#8f2440" />
              <path d="M-128 -62Q0 -110 128 -62L122 -40Q0 -82 -122 -40Z" fill="#fff" strokeWidth={4} />
              <path d="M-76 -14Q-86 150 0 154Q86 150 76 -14Q0 -44 -76 -14Z" fill={t > taste ? '#a8cf62' : '#ff8f96'} />
              <path d="M0 -8V84" strokeWidth={6} />
            </g>
          )}
          <Cross t={t} a={never + 0.15} x={1300} y={640} s={110} />
        </Set>
        <Board t={t} a={mould - 0.1} b={never} x={960} y={150} s={125}>
          MOULD
        </Board>
        <Ribbon t={t} a={never + 0.05} x={960} y={150} s={103}>
          NEVER EAT IT
        </Ribbon>
      </Iris>
    </g>
  );
};

/* 6  Into the bin it goes. But the family feast is in one hour, and Mister Fuzz needs a new hotel. */
const TY = 800; // the top of the feast table
const S6: React.FC<T> = ({t}) => {
  const bin = wd(6, 'bin'),
    goes = wd(6, 'goes'),
    feast = wd(6, 'But') - 0.3,
    hour = wd(6, 'hour') - 0.4,
    fz = wd(6, 'Mister') - 0.3,
    hot = wd(6, 'hotel');
  const v = knock(fly(t, [[L(6) - 0.4, 900, 620, 1.25], [bin, 980, 660, 1.25], [goes + 0.2, 1040, 700, 1.36], [feast + 0.5, 1060, 700, 1.42]]), t, goes, 14);
  const p = pr(t, feast, feast + 0.55, ei),
    [hx, hy] = at('pinch', 720, 1010, 860, ...HAND.pinch),
    fall = pr(t, bin - 0.25, goes - 0.05, lin),
    toss = quad([hx + 6, hy + 150], [1140, hy - 170], [1140, 940], fall); // up, over and in
  const w = fly(t, [[feast, 960, 520, 1.03], [hour + 0.4, 960, 530, 1.07], [fz + 0.5, 940, 560, 1.14]]);
  const run = pr(t, fz, LE(6) + 0.3, lin),
    q = pr(t, fz - 0.05, fz + 0.45, ei); // the family sets off, and the next shot is already down at the table
  const z = fly(t, [[fz - 0.05, 760, 740, 1.45], [fz + 0.6, 800, 740, 1.55], [hot, 1100, 730, 1.45], [LE(6) + 0.7, 1160, 700, 1.3]]);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="sitting" v={v}>
          <Shimmer t={t} y0={575} y1={680} n={26} c="#ffffff" />
          <Bin x={1140} y={960} s={1.05} open={pr(t, bin - 0.6, bin - 0.3, back) * (1 - pr(t, goes - 0.05, goes + 0.12, ei))} shake={Math.sin(t * 46) * 4 * bump(t, goes, goes + 0.4)} />
          {fall < 1 && (
            <g>
              <clipPath id="inbin">
                <path d={fall > 0.52 ? 'M-400 -400H2400V700H1250Q1140 716 1030 700H-400Z' : 'M-400 -400H2400V1500H-400Z'} />
              </clipPath>
              <g clipPath="url(#inbin)">
                <Sandwich t={t} x={toss[0]} y={toss[1]} s={0.6} fur={1} mood="worry" shadow={false} a={sn(t, 1.1) * 5 + fall * 50} />
                {fall < 0.1 && <Steam2 t={t} x={hx + 6} y={hy - 10} w={120} />}
              </g>
            </g>
          )}
          <Kid t={t} id="pinch" x={720} y={1010} gh={860} a={-2 + sn(t, 1.4)} mood={t > goes ? 'happy' : 'worry'} lx={0.9} ly={0.3} />
          <Poof t={t} a={goes} x={1140} y={680} r={170} c="#ffffff" />
        </Set>
      )}
      <Iris id="i6" x={960} y={600} p={p} c="#ffd95a">
        <Set id="terrace" v={w}>
          <Shimmer t={t} y0={560} y1={625} n={34} c="#ffffff" />
          <Family t={t} mood={t > hour ? 'worry' : 'happy2'} was="happy2" since={hour} jolt={bump(t, hour, hour + 0.3)} go={pr(t, fz - 0.5, fz - 0.28) * -0.4 + pr(t, fz - 0.28, fz + 0.15, ei) * 1.4} />
          <Feast t={t} />
        </Set>
        <Front t={t} v={w} />
        <Iris id="i6b" x={spot(w, 345, TY)[0]} y={spot(w, 345, TY)[1]} p={q} c="#ffd95a">
          <Set id="terrace" v={z}>
            <Shimmer t={t} y0={560} y1={625} n={34} c="#ffffff" />
            <Feast t={t} />
            <Sign t={t} x={680} y={TY - 110} s={0.6} a={fz + 0.1} h={60} />
            <Sign t={t} x={1170} y={TY - 174} s={0.6} a={fz + 0.25} h={50} />
            {/* he strolls along the cloth, looking at the signs */}
            <Fuzz t={t} x={mix(345, 1010, run)} y={TY + 14} s={0.56} go={1} pace={2.3} bag mood={t > hot - 0.2 ? 'happy2' : 'sly'} lx={0.8} ly={-0.6} r={[108, -40]} />
          </Set>
          <Front t={t} v={z} />
        </Iris>
        {/* one hour to go */}
        <g transform={`translate(1220 215) scale(${popIn(t, hour) * 0.72 * (1 - pr(t, fz, fz + 0.3))}) rotate(${Math.sin(t * 30) * 5 * bump(t, hour, hour + 0.8)})`} stroke={NAVY} strokeWidth={9}>
          <circle cx={-92} cy={-128} r={42} fill="url(#fCoral)" />
          <circle cx={92} cy={-128} r={42} fill="url(#fCoral)" />
          <circle r={150} fill="#fffdf6" />
          <path d="M0 0V-118A118 118 0 1 1 -1 -118Z" fill="#ffd261" stroke="none" opacity={0.75} />
          <path d="M0 0V-104M0 0L56 -34" strokeWidth={15} strokeLinecap="round" />
          <circle r={13} fill={NAVY} />
        </g>
        <Pop t={t} a={hour} b={fz + 0.15} x={882} y={185} s={92} c={GOLD}>
          1 HOUR!
        </Pop>
      </Iris>
    </g>
  );
};
const Feast: React.FC<T> = ({t}) => (
  <g>
    <Table x0={300} x1={1620} y={TY} h={190} />
    <Dish x={420} y={TY - 12} k={3} />
    <Papad x={680} y={TY - 26} w={116} n={5} />
    <Dish x={920} y={TY - 12} k={0} s={0.9} />
    <Jar t={t} x={1170} y={TY - 12} s={0.66} />
    <Dish x={1430} y={TY - 12} k={3} />
  </g>
);
/** everybody behind the feast table. jolt = they start up; go = they lean off to both sides (below 0: getting ready). Nobody leaves: the shot changes */
const Family: React.FC<{t: number; mood?: any; was?: any; since?: number; cheer?: boolean; jolt?: number; go?: number}> = ({t, mood = 'happy2', was, since, cheer, jolt = 0, go = 0}) => (
  <g>
    <Kid t={t} id="papa" x={520} y={984 - jolt * 26} gh={800} mood={mood} was={was} since={since} lx={mix(0.6, -0.8, cl(go))} seed={0.2} a={sn(t, 3.4) * 0.8} lean={-8 * go} dip={0.03 * bump(-go, 0, 0.8)} />
    <Kid t={t} id="dadi" x={1400} y={984 - jolt * 18} gh={740} mood={mood} was={was} since={since} lx={mix(-0.6, 0.8, cl(go))} seed={0.8} a={sn(t, 3, 0.4) * 0.8} lean={7 * go} dip={0.03 * bump(-go, 0, 0.8)} />
    <Kid t={t} id={cheer ? 'cheer' : 'stop'} x={960} y={984 - jolt * 34 - (cheer ? Math.abs(sn(t, 1.1)) * 60 : 0)} gh={800} mood={cheer ? 'laugh' : mood} was={cheer ? 'laugh' : was} since={since} lx={0.8 * cl(go)} lean={10 * go} dip={0.04 * bump(-go, 0, 0.8)} />
  </g>
);

/* 7  He tries a papad. He turns on the tap. Nothing. The Sun has dried the water away. One star. */
const S7: React.FC<T> = ({t}) => {
  const pap = wd(7, 'papad') - 0.1,
    turn = wd(7, 'turns') - 0.1,
    no = wd(7, 'Nothing') - 0.05,
    sun = wd(7, 'Sun') - 0.35,
    away = wd(7, 'away'),
    one = wd(7, 'One') - 0.2;
  const v = fly(t, [[L(7) - 0.4, 760, 700, 1.5], [pap, 720, 740, 1.7], [pap + 0.55, 690, 760, 5]]);
  const p = pr(t, pap + 0.1, pap + 0.6, ei),
    [ix, iy] = spot(v, 690, 760);
  const w = knock(fly(t, [[pap, 960, 620, 1.4], [turn, 960, 640, 1.2], [no, 1040, 660, 1.55], [sun, 1040, 660, 1.6], [one - 0.1, 960, 640, 1.2], [LE(7) + 0.7, 930, 640, 1.16]]), t, no + 0.2, 7);
  const q = pr(t, sun, sun + 0.5, ei) * (1 - pr(t, one - 0.35, one, eio));
  const u = fly(t, [[sun, 960, 520, 1.05], [away, 960, 580, 1.2]]);
  const dry = pr(t, sun + 0.3, away + 0.3);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="terrace" v={v}>
          <Shimmer t={t} y0={560} y1={625} n={34} c="#ffffff" />
          <Table x0={300} x1={1620} y={TY} h={190} />
          <Dish x={1000} y={TY - 12} k={0} />
          <Jar t={t} x={1300} y={TY - 12} s={0.66} />
          <Papad x={690} y={TY - 30} w={150} n={6} />
          <Sign t={t} x={690} y={TY - 140} s={0.7} h={60} />
          <Fuzz t={t} x={mix(420, 560, pr(t, L(7) - 0.3, pap, lin))} y={TY + 14} s={0.56} go={1} pace={2.6} bag mood="happy2" lx={0.9} />
        </Set>
      )}
      <Iris id="i7" x={ix} y={iy} p={p} c="#ffe08a">
        <Set id="papadroom" v={w}>
          <Rays x={290} y={250} n={14} r={2600} c="#fff6cf" o={0.3} a={t * 4} />
          {/* a dry tub under a dry tap */}
          <path d="M880 866Q890 986 1020 986H1230Q1360 986 1372 866Z" fill="url(#fPapad)" stroke={NAVY} strokeWidth={8} strokeLinejoin="round" />
          <Tap t={t} x={1070} y={620} s={1.25} flow={0} turn={pr(t, turn, no, lin) * 3} />
          {/* nothing but a puff of dust */}
          <Poof t={t} a={no + 0.1} x={1190} y={720} r={70} n={8} c="#f3c878" />
          <Poof t={t} a={no + 0.45} x={1190} y={740} r={46} n={6} c="#f3c878" seed={3} />
          <Fuzz
            t={t} x={t > one - 0.3 ? 640 : 820} y={985} s={1.12}
            mood={t < no ? 'happy2' : t < sun ? 'shock' : 'worry'} lx={t > one - 0.3 ? 0.6 : 0.8} ly={t > turn && t < sun ? -0.5 : 0}
            r={t > turn - 0.1 && t < no + 0.1 ? [150 + sn(t, 0.3) * 14, -118 + sn(t, 0.3, 0.25) * 10] : t > no && t < one ? [116, 10] : undefined}
            a={t > no && t < sun ? 8 : 0} go={t < turn - 0.15 ? 1 : 0} wear="none"
          />
        </Set>
        <Motes t={t} n={34} c="#fff3b8" o={0.9} r={4.5} vy={-6} />
        <Pop t={t} a={no} b={sun + 0.25} x={960} y={170} s={150} c="#ffffff">
          NOTHING
        </Pop>
        <Review t={t} a={one} x={560} y={300} n={1} title="PAPAD INN" s={1.05} />
      </Iris>
      {/* how the water went: papads drying on the terrace, the Sun drinking up the drops */}
      <Iris id="i7b" x={1190} y={600} p={q} c="#ffd95a">
        <Set id="terrace" v={u}>
          <Sol t={t} x={960} y={290} r={118 + 8 * dry} mood={t > away - 0.2 ? 'laugh' : 'happy2'} ly={0.8} />
          <Rays x={960} y={290} n={18} r={2300} c="#fff3a0" o={0.3} a={t * 6} />
          <path d="M250 830H1670L1760 990H160Z" fill="#ffffff" stroke={NAVY} strokeWidth={6} strokeLinejoin="round" />
          <path d="M262 846H1658" stroke="#f0bc42" strokeWidth={8} />
          {[430, 780, 1140, 1490].map((x, i) => (
            <g key={x}>
              <Papad x={x} y={915} w={150} seed={i * 4} />
              <ellipse cx={x} cy={912} rx={128} ry={22} fill="#7fd3f7" opacity={0.55 * (1 - dry)} />
            </g>
          ))}
          {[...Array(16)].map((_, i) => {
            const s0 = sun + 0.25 + (i % 4) * 0.22 + rnd(i) * 0.2,
              k = pr(t, s0, s0 + 1, eio),
              x0 = [430, 780, 1140, 1490][Math.floor(i / 4)] + (rnd(i * 3) - 0.5) * 190;
            return t < s0 ? null : <Bead key={i} t={t} x={mix(x0, 960 + (rnd(i) - 0.5) * 120, k ** 1.5)} y={mix(890, 370, k)} r={36 * (1 - 0.6 * k)} o={(1 - k) * 5} seed={i} />;
          })}
        </Set>
      </Iris>
    </g>
  );
};

/* 8  He tries the pickle. Juicy! But a thick blanket of oil keeps the air out. No stars. */
const S8: React.FC<T> = ({t}) => {
  const pick = wd(8, 'pickle') - 0.1,
    juicy = wd(8, 'Juicy') - 0.1,
    thick = wd(8, 'thick') - 0.25,
    oil = wd(8, 'oil'),
    air = wd(8, 'air') - 0.35,
    none = wd(8, 'No') - 0.2;
  const v = fly(t, [[L(8) - 0.4, 1100, 660, 1.35], [pick, 1180, 660, 1.6], [pick + 0.5, 1180, 700, 5]]);
  const p = pr(t, pick + 0.15, pick + 0.6, ei),
    [ix, iy] = spot(v, 1180, 700),
    jump = pr(t, L(8) - 0.1, pick + 0.2, lin),
    [jx, jy] = quad([880, TY + 14], [1040, 260], [1180, TY - 150], jump);
  const w = knock(fly(t, [[pick, 960, 640, 1.5], [juicy, 960, 700, 1.4], [thick, 960, 640, 1.15], [oil, 960, 520, 1.08], [air + 0.4, 960, 430, 1.2], [none, 960, 560, 1.1], [LE(8) + 0.7, 930, 590, 1.14]]), t, thick + 0.75, 12);
  const o = pr(t, thick, thick + 0.8, eio), // the golden layer slides over
    gasp = t > air;
  const surf = (x: number, k = 0) => 370 + sn(t, 2.7, x * 0.0012 + k) * 9;
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="terrace" v={v}>
          <Shimmer t={t} y0={560} y1={625} n={34} c="#ffffff" />
          <Table x0={300} x1={1620} y={TY} h={190} />
          <Papad x={690} y={TY - 30} w={150} n={6} />
          <Dish x={1440} y={TY - 12} k={1} />
          <Fuzz t={t} x={jx} y={jy} s={mix(0.56, 0.36, jump)} a={jump * 360} mood="laugh" shadow={false} l={[-104, -60]} r={[104, -60]} />
          <Jar t={t} x={1180} y={TY - 12} s={0.95} lid={150 * bump(t, L(8) - 0.4, pick + 0.6)} />
        </Set>
      )}
      <Iris id="i8" x={ix} y={iy} p={p} c="#ffc55c">
        <Set id="jar" v={w}>
          {/* juice to splash in: he has his water */}
          <Shimmer t={t} y0={840} y1={1060} n={40} c="#fff3b0" o={0.8} />
          {[...Array(12)].map((_, i) => {
            const d = t - juicy - rnd(i) * 0.12,
              x0 = 900 + (rnd(i * 3) - 0.5) * 220;
            return d < 0 || d > 1 ? null : <Drop key={i} x={x0 + (rnd(i * 7) - 0.5) * 900 * d} y={900 - 760 * d + 1100 * d * d} r={38} o={cl((1 - d) * 3)} />;
          })}
          <g transform={`translate(960 ${mix(-420, 0, o)})`}>
            {/* the blanket of oil, with a folded edge like a duvet */}
            <rect x={-1100} y={-400} width={2200} height={620} fill="#dff4ff" />
            <path d="M-1100 214H1100" stroke="#ffffff" strokeWidth={26} />
            <path d={`M-1100 200H1100V${surf(1100)}` + [...Array(12)].map((_, i) => `Q${1008 - i * 183.3} ${surf(i, 0.2) + 74} ${916.7 - i * 183.3} ${surf(i)}`).join('') + 'Z'} fill="url(#fOil)" stroke={NAVY} strokeWidth={7} strokeLinejoin="round" />
            {/* quilted, like a thick duvet */}
            <g stroke="#ffe99a" strokeWidth={7} strokeLinecap="round" opacity={0.75} fill="none">
              {[...Array(12)].map((_, i) => (
                <path key={i} d={`M${-1008 + i * 183.3} ${214}L${-916.7 + i * 183.3} ${290}L${-1008 + i * 183.3} ${366}M${-916.7 + i * 183.3} ${290}L${-825 + i * 183.3} ${214}M${-916.7 + i * 183.3} ${290}L${-825 + i * 183.3} ${366}`} />
              ))}
            </g>
            <path d="M-900 226H-380M-250 226H-140" stroke="#fff6cf" strokeWidth={16} strokeLinecap="round" />
          </g>
          {/* air knocks from above and bounces off */}
          {o > 0.9 &&
            [...Array(7)].map((_, i) => {
              const q = ((t - thick) * 0.9 + i / 7) % 1,
                y = 192 - Math.abs(Math.sin(q * Math.PI)) * 85;
              return (
                <g key={i} transform={`translate(${330 + i * 210} ${y - 36}) scale(${1 + 0.14 * bump(q, 0.9, 1)} 1)`} opacity={pr(t, thick + 0.7, thick + 1)}>
                  <path d={fluff(40, 9, t, i)} fill="#ffffff" stroke="#4fa8da" strokeWidth={6} />
                  <circle cx={-12} cy={-4} r={5} fill={NAVY} />
                  <circle cx={12} cy={-4} r={5} fill={NAVY} />
                  <path d="M-8 14Q0 6 8 14" stroke={NAVY} strokeWidth={5} fill="none" strokeLinecap="round" />
                </g>
              );
            })}
          <Fuzz
            t={t} x={900} y={950} s={1.32} wear="none"
            up={bump(t, juicy, juicy + 0.5) * 120 + (gasp && t < none ? 30 + 12 * sn(t, 0.7) : 0)}
            mood={t < thick ? 'laugh' : t < oil ? 'happy2' : t < none ? 'shock' : 'worry'} ly={t > thick ? -0.9 : 0} lx={0.1}
            l={t < thick ? [-118, -56] : gasp && t < none ? [-46, 58] : undefined}
            r={t < thick ? [118, -56] : t > oil - 0.2 && t < none ? [92, -150] : undefined}
            a={gasp && t < none ? sn(t, 0.36) * 5 : 0}
          />
          {/* juicy pieces of mango bobbing in front of him */}
          {[[420, 1010, 78], [640, 1046, 60], [1190, 1040, 66], [1400, 1000, 84], [1590, 1050, 58]].map(([x, y, q], i) => (
            <g key={x} transform={`translate(${x} ${y + sn(t, 2.2, i * 0.23) * 10 - 70 * bump(t, juicy + i * 0.04, juicy + 0.5 + i * 0.04)}) rotate(${sn(t, 3.1, i * 0.3) * 9 + i * 14 - 24})`}>
              <rect x={-q} y={-q * 0.72} width={q * 2} height={q * 1.44} rx={q * 0.42} fill="url(#fMango)" stroke={NAVY} strokeWidth={6} />
              <path d={`M${-q * 0.72} ${-q * 0.6}H${q * 0.72}`} stroke="#6fae4a" strokeWidth={q * 0.24} strokeLinecap="round" />
              <path d={`M${-q * 0.6} ${-q * 0.1}Q${-q * 0.66} ${q * 0.3} ${-q * 0.3} ${q * 0.42}`} stroke="#fff3c0" strokeWidth={q * 0.12} fill="none" strokeLinecap="round" />
            </g>
          ))}
        </Set>
        <Pop t={t} a={juicy} b={thick + 0.2} x={960} y={180} s={160} c="#ffffff" edge="#c2581a">
          JUICY!
        </Pop>
        <Pop t={t} a={oil - 0.1} b={air + 0.1} x={960} y={330} s={150} c={GOLD}>
          OIL
        </Pop>
        <Board t={t} a={air + 0.15} b={none + 0.05} x={960} y={390} s={117}>
          NO AIR
        </Board>
        <Review t={t} a={none} x={1400} y={600} n={0} title="PICKLE PALACE" s={0.98} r={4} />
      </Iris>
    </g>
  );
};

/* 9  Then, the fridge. Milk! Cake! Water and air! He runs in, dressed for the beach. Oh. Far too cold. He can hardly grow at all. */
const S9: React.FC<T> = ({t}) => {
  const fr = wd(9, 'fridge') - 0.15,
    milk = wd(9, 'Milk') - 0.12,
    cake = wd(9, 'Cake') - 0.12,
    wat = wd(9, 'Water') - 0.12,
    air = wd(9, 'air') - 0.12,
    runs = wd(9, 'runs') - 0.3,
    oh = wd(9, 'Oh') - 0.05,
    cold = wd(9, 'cold') - 0.1,
    hard = wd(9, 'hardly') - 0.15;
  const v = fly(t, [[L(9) - 0.4, 960, 560, 1.1], [fr, 1080, 560, 1.25], [milk - 0.05, 1140, 620, 1.36], [milk + 0.3, 1180, 520, 3.4]]);
  const p = pr(t, milk - 0.15, milk + 0.25, ei),
    [ix, iy] = spot(v, 1180, 520),
    open = pr(t, fr, fr + 0.45, back);
  const w = knock(fly(t, [[milk - 0.2, 960, 620, 1.35], [wat, 960, 600, 1.1], [runs, 960, 600, 1.05], [oh - 0.2, 860, 690, 1.35], [oh + 0.1, 860, 720, 1.75], [cold + 0.4, 900, 680, 1.4], [hard, 900, 690, 1.38], [LE(9) + 0.7, 935, 695, 1.42]]), t, oh, 14);
  const x = mix(-150, 860, pr(t, runs, oh - 0.05, (q) => q * (2 - q))),
    ice = t < oh ? 0 : pr(t, oh, cold + 0.4),
    g = 0.42 * pr(t, hard, LE(9) + 0.4, eo); // a new one tries to bud, and gets almost nowhere
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="kitchen" v={v}>
          <Behind id="b9">
            <Fridge t={t} x={1180} y={930} open={open}>
              <Milk x={-96} y={shelfY(0)} s={0.5} />
              <Cake x={66} y={shelfY(0)} s={0.52} />
              <Dish x={-60} y={shelfY(1)} s={0.7} k={0} />
              <Dish x={90} y={shelfY(1)} s={0.6} k={1} />
            </Fridge>
          </Behind>
          <Fuzz t={t} x={700} y={950} s={0.85} mood={t > fr ? 'shock' : 'sly'} lx={0.9} ly={-0.6} bag r={t > fr ? [112, -70] : undefined} up={bump(t, fr + 0.1, fr + 0.5) * 80} />
        </Set>
      )}
      <Iris id="i9" x={ix} y={iy} p={p} c="#ffffff">
        <Set id="fridge" v={w}>
          <g transform={`translate(1360 945) scale(${popIn(t, milk)})`}>
            <Milk x={0} y={0} s={1.7} />
          </g>
          <g transform={`translate(1640 930) scale(${popIn(t, cake)})`}>
            <Cake x={0} y={0} s={1.3} />
          </g>
          {/* there is water, and there is air */}
          <g transform={`translate(${430} 610) scale(${popIn(t, wat)})`}>
            {[-90, 0, 90].map((q, i) => (
              <Bead key={q} t={t} x={q} y={(i % 2) * -34 + sn(t, 1.6, i / 3) * 10} r={50} seed={i} />
            ))}
          </g>
          {t > air &&
            [0, 1, 2].map((i) => <path key={i} d={`M${mix(640, 760, popIn(t, air + i * 0.06)) - 120} ${480 + i * 62}q56 -40 112 0t112 0q40 -30 12 -52`} stroke="#7cc9ee" strokeWidth={17} fill="none" strokeLinecap="round" opacity={popIn(t, air + i * 0.06) * (1 - pr(t, oh, cold))} transform={`translate(${sn(t, 1.4, i * 0.2) * 12 + 70} 0)`} />)}
          {t > runs && (
            <Fuzz
              t={t} x={x} y={945} s={1.1} wear="beach" go={t < oh - 0.05 ? 1 : 0} pace={3.4}
              mood={t < oh ? 'laugh' : t < cold ? 'shock' : 'worry'} lx={t > hard ? 0.9 : 0.3} ly={t > hard ? 0.4 : 0}
              cold={ice} a={t < oh ? 8 : 0} sq={0.16 * bump(t, oh - 0.05, oh + 0.25)}
              l={t < oh ? [-116, -60 + sn(t, 0.3) * 20] : t > cold ? [-34, 74] : undefined} r={t < oh ? [116, -60 - sn(t, 0.3) * 20] : t > cold ? [34, 78] : undefined}
            />
          )}
          {/* what happened in the sandwich in no time, hardly happens here */}
          {t > hard && (
            <g>
              <Puff t={t} x={1040} y={918} r={60 * g} seed={2} kind={0} />
              <circle cx={1040} cy={900} r={74} fill="none" stroke="#4fa8da" strokeWidth={7} strokeDasharray="16 15" opacity={0.9} />
            </g>
          )}
        </Set>
        {t > oh && <Frost t={t} o={0.95 * ice} />}
        <Thermo x={mix(1290, 1135, pr(t, cold, cold + 0.4, eio))} y={390} s={1.35} p={mix(0.82, 0.1, pr(t, oh, cold + 0.5))} k={popIn(t, oh)} />
        <Pop t={t} a={cold} b={hard} x={600} y={170} s={138} c="#d4f3ff">
          TOO COLD!
        </Pop>
        <Ribbon t={t} a={hard + 0.1} x={620} y={170} s={87} c="#3a7fc4">
          hardly grows
        </Ribbon>
      </Iris>
    </g>
  );
};

/* 10  So that is the secret. Take away water, or air, or warmth, and food lasts longer. That is food preservation. */
const HX = [480, 960, 1440];
const S10: React.FC<T> = ({t}) => {
  const sec = wd(10, 'secret') - 0.2,
    cut = [wd(10, 'water') - 0.05, wd(10, 'air') - 0.05, wd(10, 'warmth') - 0.05],
    lasts = wd(10, 'lasts') - 0.15,
    pres = wd(10, 'preservation') - 0.45;
  const v = knock(knock(knock(fly(t, [[L(10) - 0.4, 960, 560, 1.03], [sec, 960, 600, 1.12], [cut[0] - 0.2, 620, 620, 1.3], [cut[1], 960, 620, 1.3], [cut[2], 1290, 620, 1.3], [lasts + 0.3, 960, 580, 1.08], [LE(10) + 0.7, 960, 570, 1.12]]), t, cut[0], 10), t, cut[1], 10), t, cut[2], 10);
  // he is thrown out of one hotel after the other, and rolls off the table at the end
  const pts: P[] = [[HX[0], 650], [715, TY + 10], [HX[1] - 10, 610], [1195, TY + 10], [HX[2], 610], [1700, 900]],
    at_ = [cut[0], (cut[0] + cut[1]) / 2, cut[1], (cut[1] + cut[2]) / 2, cut[2], cut[2] + 0.55];
  let fx = pts[0][0],
    fy = pts[0][1] - 0;
  for (let i = 0; i < 5; i++)
    if (t >= at_[i]) {
      const q = cl((t - at_[i]) / (at_[i + 1] - at_[i]));
      fx = mix(pts[i][0], pts[i + 1][0], q);
      fy = mix(pts[i][1], pts[i + 1][1], q) - Math.sin(q * Math.PI) * 130;
    }
  const old = Math.round(mix(1, 60, pr(t, lasts, lasts + 1.2)));
  return (
    <g>
      <Paint />
      <Set id="terrace" v={v}>
        <Shimmer t={t} y0={560} y1={625} n={34} c="#ffffff" />
        <Table x0={120} x1={1760} y={TY} h={190} />
        <Papad x={HX[0]} y={TY - 34} w={180} n={8} />
        <Jar t={t} x={HX[1]} y={TY - 12} s={0.98} mood={t > cut[1] ? 'sly' : null} />
        <g transform={`translate(${HX[2]} ${TY - 8}) scale(.4)`}>
          <Fridge t={t} x={0} y={0} open={0.5 * (1 - pr(t, cut[2] + 0.1, cut[2] + 0.35, back))}>
            <Milk x={-90} y={shelfY(0)} s={0.6} />
            <Cake x={74} y={shelfY(0)} s={0.56} />
            <Dish x={0} y={shelfY(1)} s={0.9} k={1} />
          </Fridge>
        </g>
        {HX.map((x, i) => (
          <g key={x}>
            <Services t={t} x={x} y={395} s={0.72} a={sec + i * 0.12} step={0.06} miss={i} off={cut[i]} />
            <Sign t={t} x={x + [-275, -215, -190][i]} y={TY - 10} s={0.62} a={L(10) - 0.2 + i * 0.1} shut={cut[i] + 0.05} h={130} />
            <Poof t={t} a={cut[i]} x={x} y={[650, 620, 600][i]} r={150} c="#ffffff" seed={i} />
          </g>
        ))}
        {t > cut[0] - 1.2 && t < cut[2] + 0.62 && <Fuzz t={t} x={fx} y={fy + 60} s={0.5 * popIn(t, cut[0] - 1.2)} a={t < cut[0] ? 0 : (t - cut[0]) * 560} mood={t < cut[0] ? 'happy2' : 'shock'} shadow={false} l={t < cut[0] ? undefined : [-118, -40]} r={t < cut[0] ? undefined : [118, -40]} />}
        {t > lasts &&
          HX.map((x, i) => (
            <g key={x}>
              <Sparks t={t} n={5} x={x - 150} y={540} w={300} h={220} c="#ffffff" r={24} seed={i * 9} />
            </g>
          ))}
      </Set>
      {t > lasts && t < pres + 0.1 && <Calendar x={960} y={915} s={1.05} n={old} word={old > 1 ? 'DAYS' : 'DAY'} k={popIn(t, lasts) * (1 - pr(t, pres - 0.15, pres + 0.1, ei))} flip={old < 60 ? (((t - lasts) * 5) % 1) * 2.4 : 0} />}
      <Board t={t} a={sec} b={cut[0] - 0.25} x={960} y={95} s={81}>
        THE SECRET
      </Board>
      <Flags t={t} a={pres} x={960} y={122} s={94}>
        FOOD PRESERVATION
      </Flags>
      <Front t={t} v={v} />
    </g>
  );
};

/* 11  Longer, but not for ever. So always check. And be nice to his cousins. They puff up your idlis. */
const S11: React.FC<T> = ({t}) => {
  const ever = wd(11, 'ever'),
    chk = wd(11, 'always') - 0.3,
    cous = wd(11, 'And') - 0.25,
    cz = wd(11, 'cousins') - 0.25,
    puff = wd(11, 'puff') - 0.1;
  const gh = 1150;
  const reach = pr(t, chk, chk + 0.5, eio),
    lean = kf(t, [[L(11) - 0.4, -3], [chk - 0.12, -4], [chk + 0.08, -7], [chk + 0.5, 9], [wd(11, 'check') + 0.1, 8.4], [cous + 0.4, 9.4]]),
    GX = 650,
    [lx, ly] = at('check', GX, 1310, gh, ...HAND.check, lean),
    r = LENS * (gh / 1783) * 0.8;
  const v = fly(t, [[L(11) - 0.4, 980, 600, 1.1], [ever, 1050, 650, 1.25], [chk + 0.4, 900, 640, 1.35], [cous, 900, 640, 1.42], [cous + 0.5, 900, 640, 1.45]]);
  const p = pr(t, cous, cous + 0.55, ei);
  const w = fly(t, [[cous, 960, 620, 1.35], [cz + 0.3, 960, 640, 1.15], [puff, 960, 690, 1.35], [LE(11) + 0.7, 960, 680, 1.22]]);
  const up = pr(t, puff, puff + 0.8, back);
  // the hand of the calendar runs on: nothing lasts for ever
  const day = Math.round(mix(60, 99, pr(t, L(11) - 0.2, ever + 0.2, lin)));
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="kitchen" v={v}>
          <Behind id="b11">
            <Kid t={t} id="check" x={GX} y={1310} gh={gh} lean={lean} mood={t > chk + 0.5 ? 'happy2' : 'calm'} was="calm" since={chk + 0.5} lx={0.9} ly={0.5} />
          </Behind>
          <Papad x={1390} y={925} w={150} n={6} />
          <Dish x={1650} y={950} k={0} />
          <Jar t={t} x={1010} y={950} s={1.15} mood={t < chk ? (t > ever - 0.3 ? 'worry' : 'happy2') : t > wd(11, 'check') ? 'happy2' : 'shock'} lx={t > chk ? -0.8 : 0.5} a={t > chk ? 0 : sn(t, 1.6) * 2} />
          {/* what the lens sees: clean, golden, no fur */}
          {reach > 0.05 && (
            <g opacity={cl(reach * 2)}>
              <Scope id="sc11" x={lx} y={ly} r={r * 1.4} bg="#ffb545">
                <path d={`M-200 -40Q-60 ${-52 + sn(t, 2) * 5} 0 -42T200 -42V-200H-200Z`} fill="url(#fOil)" stroke="#d68712" strokeWidth={4} />
                {[[-66, 24, -14], [12, 6, 20], [70, 58, -8], [-12, 78, 34]].map(([x, y, a], i) => (
                  <g key={i} transform={`translate(${x - (lx - 847) * 0.3} ${y}) rotate(${a})`}>
                    <rect x={-36} y={-27} width={72} height={54} rx={17} fill="url(#fMango)" stroke="#b9551a" strokeWidth={5} />
                    <path d="M-26 -23H26" stroke="#5f9d3b" strokeWidth={10} strokeLinecap="round" />
                  </g>
                ))}
              </Scope>
              <Sparks t={t} n={6} x={lx - 100} y={ly - 100} w={200} h={200} c="#ffffff" r={22} />
            </g>
          )}
          {t > wd(11, 'check') && (
            <g transform={`translate(1270 540) scale(${popIn(t, wd(11, 'check'))})`}>
              <circle r={84} fill="#3dbb79" stroke="#ffffff" strokeWidth={12} />
              <path d="M-38 2L-10 32L42 -30" stroke="#fff" strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )}
        </Set>
      )}
      {p < 1 && <Calendar x={1590} y={290} s={1.2} n={day} word="DAYS" k={popIn(t, L(11) - 0.1) * (1 - pr(t, chk, chk + 0.3))} flip={day < 99 ? (((t - L(11)) * 5 + 5) % 1) * 2.4 : 0} />}
      <Board t={t} a={chk + 0.3} b={cous + 0.15} x={1000} y={112} s={83}>
        ALWAYS CHECK
      </Board>
      <Iris id="i11" x={960} y={640} p={p} c="#ffd95a">
        <Set id="kitchen" v={w} blur={0.8}>
          <Behind id="b11b">
            <Kid t={t} id="dadi" x={1480} y={1340} gh={1000} mood={t > puff ? 'laugh' : 'happy2'} was="happy2" since={puff} lx={-0.8} ly={0.5} />
          </Behind>
          {/* a brass idli stand; the cousins work underneath, in chef hats */}
          <Steam t={t} x={820} y={620} n={7} w={760} o={0.9 * up} />
          <path d="M330 912H1310L1270 962H370Z" fill="url(#fBrass)" stroke={NAVY} strokeWidth={7} strokeLinejoin="round" />
          {[470, 700, 940, 1170].map((x, i) => {
            const k = pr(t, puff + i * 0.09, puff + 0.6 + i * 0.09, back);
            return <Idli key={x} t={t} x={x} y={896 - 10 * bump(t, puff + i * 0.09, puff + 0.7)} puff={mix(0.06, 1, k)} s={1.08} face={k > 0.8} />;
          })}
          {[...Array(9)].map((_, i) => {
            const h = popIn(t, cz + i * 0.05),
              push = pr(t, puff, puff + 0.6, back);
            return <Puff key={i} t={t} x={400 + i * 106} y={mix(1010, 1000, push) - Math.abs(sn(t, 0.6, i * 0.13)) * 26 * push} r={40 * h} seed={i + 80} kind={1 + (i % 3)} hat joy={i % 2 === 0 || t > puff} />;
          })}
        </Set>
        <Ribbon t={t} a={cz} b={puff} x={760} y={170} s={81} c="#b0569b">
          HELPFUL COUSINS
        </Ribbon>
        <Pop t={t} a={puff + 0.1} x={800} y={170} s={160} c="#ffffff">
          PUFF!
        </Pop>
      </Iris>
    </g>
  );
};

/* 12  The feast is saved. Your new sandwich goes in the fridge. And now, the only one in a fur coat is Mister Fuzz. */
const S12: React.FC<T> = ({t}) => {
  const saved = wd(12, 'saved') - 0.1,
    your = wd(12, 'Your') - 0.3,
    goes = wd(12, 'goes') - 0.1,
    shut = wd(12, 'fridge') + 0.35,
    now = wd(12, 'only') - 0.75,
    fur = wd(12, 'fur') - 0.1,
    fz = wd(12, 'Fuzz');
  const v = fly(t, [[L(12) - 0.4, 960, 530, 1.08], [saved, 960, 535, 1.03], [your + 0.5, 960, 535, 1.07]]);
  const p = pr(t, your, your + 0.5, ei);
  const u = knock(fly(t, [[your, 860, 560, 1.1], [goes, 980, 560, 1.2], [shut, 1080, 560, 1.3], [now, 1100, 540, 1.4], [now + 0.5, 1180, 520, 3]]), t, shut + 0.12, 10);
  const q = pr(t, now, now + 0.5, ei),
    [ix, iy] = spot(u, 1180, 520);
  const w = fly(t, [[now, 960, 600, 1.1], [fur, 900, 660, 1.3], [fz, 860, 690, 1.65], [LE(12) + 0.9, 860, 690, 1.7]]);
  const gx = 770,
    lean = kf(t, [[your, 0], [goes - 0.15, 0], [goes + 0.05, -4], [goes + 0.42, 11], [shut - 0.12, 9], [shut, 4]]),
    [hx, hy] = at('sneak', gx, 1240, 1150, ...HAND.sneak, lean),
    put = pr(t, goes + 0.3, wd(12, 'fridge') - 0.05, eio), // it leaves her palms at the end of the reach
    [sx, sy] = quad([hx + 10, hy + 40], [1130, hy - 50], [1180, 930 + shelfY(1)], put),
    open = 1 - pr(t, shut, shut + 0.18, ei);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="terrace" v={v}>
          <Shimmer t={t} y0={560} y1={625} n={34} c="#ffffff" />
          <Family t={t} mood="laugh" cheer />
          <Table x0={300} x1={1620} y={TY} h={190} />
          <Dish x={420} y={TY - 12} k={3} lift={90 * pr(t, saved, saved + 0.4, back)} />
          <Papad x={660} y={TY - 26} w={116} n={5} />
          <g transform={`translate(910 ${TY - 16})`}>
            <ellipse rx={150} ry={16} fill="url(#fBrass)" stroke={NAVY} strokeWidth={5} />
            {[-88, 0, 88].map((x, i) => (
              <Idli key={x} t={t} x={x} y={-10} puff={1} s={0.46} face={i === 1} />
            ))}
          </g>
          <Jar t={t} x={1170} y={TY - 12} s={0.66} mood="laugh" />
          <Dish x={1430} y={TY - 12} k={3} lift={90 * pr(t, saved + 0.1, saved + 0.5, back)} />
          <Confetti t={t} a={saved} x={960} y={420} n={90} v={1200} />
        </Set>
      )}
      {p < 1 && <Front t={t} v={v} />}
      <Iris id="i12" x={960} y={640} p={p} c="#ffd95a">
        <Set id="kitchen" v={u}>
          <Behind id="b12">
            <Fridge t={t} x={1180} y={930} open={open}>
              <Milk x={-96} y={shelfY(0)} s={0.5} />
              <Cake x={66} y={shelfY(0)} s={0.52} />
              {put >= 1 && <Sandwich t={t} x={0} y={shelfY(1)} s={0.52} mood="happy2" lx={-0.6} shadow={false} />}
            </Fridge>
            <Kid t={t} id={t > shut ? 'cheer' : 'sneak'} x={t > shut ? 700 : gx} lean={t > shut ? 0 : lean} y={1240 - (t > shut ? Math.abs(sn(t - shut, 1.1)) * 70 : 0)} gh={1150} mood={t > shut ? 'laugh' : 'happy2'} was="happy2" since={shut} lx={t > shut ? 0 : 0.9} ly={-0.1} />
          </Behind>
          {put < 1 && <Sandwich t={t} x={sx} y={sy} s={0.52} mood="happy2" lx={0.5} shadow={false} />}
        </Set>
      </Iris>
      <Iris id="i12b" x={ix} y={iy} p={q} c="#ffffff">
        <Set id="fridge" v={w}>
          <Halo t={t} x={860} y={760} r={480} o={pr(t, fur, fur + 0.3)} />
          <Milk x={1370} y={945} s={1.6} />
          <Sandwich t={t} x={1640} y={955} s={1.15} mood="happy2" lx={-0.9} />
          {t > fz && <Sparks t={t} n={12} x={620} y={540} w={480} h={340} c="#ffc928" r={28} />}
          {/* the coat has moved from the food to the microbe */}
          <Fuzz t={t} x={860} y={945} s={1.18} wear={t > fur ? 'coat' : 'none'} cold={t > fur ? 0.6 : 1} mood={t > fz ? 'sly' : t > fur ? 'happy2' : 'worry'} lx={t > fz ? 0.1 : 0.6} sq={0.2 * bump(t, fur, fur + 0.35)} l={t > fz ? [-138, 40] : undefined} r={t > fz ? [104, -96] : undefined} a={t > fz ? -5 + sn(t, 2.4) * 2 : 0} />
          <Poof t={t} a={fur - 0.12} x={860} y={800} r={190} n={12} c="#ffffff" />
        </Set>
        <Frost t={t} />
      </Iris>
      <Recap
        t={t}
        a={LE(12) + 1}
        rows={['Tiny microbes spoil our food.', 'They need water, air and warmth.', 'Take one away and food lasts longer.', 'Dry it, cover it in oil, or chill it.', 'Never eat mouldy food.']}
      />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffb54a', 960, 640]},
  {C: S2, from: ['#ffd95a', 960, 600]},
  {C: S3, k: 'dis'},
  {C: S4, from: ['#86e6b4', 948, 605]},
  {C: S5, from: ['#ffb04a', 1300, 640]},
  {C: S6, from: ['#cfe9dc', 960, 640]},
  {C: S7, from: ['#ffd95a', 760, 640]},
  {C: S8, from: ['#ffe08a', 960, 640]},
  {C: S9, from: ['#ffc02e', 960, 600]},
  {C: S10, from: ['#d4f3ff', 900, 640]},
  {C: S11, from: ['#ffd95a', 960, 560]},
  {C: S12, from: ['#ffffff', 900, 640]},
];
