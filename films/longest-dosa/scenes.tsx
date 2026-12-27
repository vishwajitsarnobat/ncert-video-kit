// "Why Did the Biggest Number Get the Smallest Piece?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Glow, L, LE, Layer, Motes, Place, Rays, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {CREAM, Flags, INK, Pop, Recap, Ribbon, Board, Txt, widthOf} from './text';
import {
  Ant, BearHead, Bell, Bunty, CM, CORAL, Cable, Car, Card, Chef, Cloud, DX, Dosa, Fork, GOLD, Guest, Gust, Halo, Hat, Kid, LEN, Measure, NAVY, Napkin, PLUM, Paint, Pencil, Plate, RH, RY, Rail, Ring, Seen, Slice, Spoon, Steam, Swish, TEAL, TY, Table, Throne, TopHat, Umbrella,
  blown, bump, hop, popIn, type Act, type Bear, type Bit,
} from './cast';

type T = {t: number};
/** the exact burst of each sneeze: measured on the recording, a little after the word begins */
export const BURST = {2: wd(2, 'Achoo') + 0.42, 9: wd(9, 'Achoo') + 0.36, 17: wd(17, 'Achoo') + 0.16};
export const AH: [number, number] = [wd(8, 'Ah') - 0.24, wd(8, 'Ah') + 0.22];

const Air: React.FC<T> = ({t}) => <Motes t={t} n={22} c="#fff6cf" o={0.55} r={3.2} />;
/** the terrace, and things in front of it */
const Set: React.FC<{v: View; id?: string; children?: any; back?: any; d?: number}> = ({v, id = 'terrace', children, back: far, d = 0.4}) => <g><Place id={id} v={v} d={d}>{far}</Place><Layer v={v}><Seen.Provider value={v}>{children}</Seen.Provider></Layer></g>;
/** whoever stands behind the table is hidden below its top */
const Behind: React.FC<{children: any; y?: number}> = ({children, y = 790}) => { const id = React.useId().replace(/\W/g, ''); return <g><clipPath id={id}><rect x={-1500} y={-1500} width={5000} height={1500 + y} /></clipPath><g clipPath={`url(#${id})`}>{children}</g></g>; };
const BX = 1330, BS = 1.12, BY = 1000;
const Bun: React.FC<Partial<Bear> & T> = (q) => <Bunty x={BX} y={BY} s={BS} L={[-190, -330]} R={[190, -330]} {...q} />;
const Di: React.FC<Act & T & {x: number; y?: number; gh?: number}> = ({y = 1010, gh = 650, ...q}) => <Kid y={y} gh={gh} {...q} />;
/** the chef appears wherever the next cut is, so he never has to walk. xs = where the blade comes down */
const Chop: React.FC<T & {hits: number[]; xs: number[]; many?: number[][]; until?: number}> = ({t, hits, xs, many, until = 1e9}) => {
  if (t > until) return null;
  let i = hits.findIndex((h) => t < h + 0.17); if (i < 0) i = hits.length - 1;
  const left = xs[i] < 700; // near the left end he stands on the other side of the cut, so all of him is in the picture
  return <Chef t={t} x={xs[i] + (left ? 357 : -357)} flip={left} y={1080} gh={650} hits={[hits[i]]} rest={t > hits[hits.length - 1] + 0.3 ? 'chefshow' : 'chefup'} mood={t > hits[hits.length - 1] + 0.3 ? 'happy' : 'happy2'} />;
};
/** the guests who take the other parts away: each part hops on to a plate, then guest and part sink behind the table */
const share = (t: number, a: number, i: number, away: number, mine = 1): Bit => {
  if (i < mine) return {};
  const b = a + (i - mine) * 0.07, h = hop(t, b, 0.4, 90), g = pr(t, away, away + 0.5, ei);
  return {dy: -212 * h.p + h.up + 520 * g, dx: 0, o: g >= 1 ? 0 : 1};
};
const Takers: React.FC<T & {n: number; a: number; away: number; mine?: number; s?: number}> = ({t, n, a, away, mine = 1, s = 1.36}) => (
  <g>{[...Array(n - mine)].map((_, j) => { const i = j + mine, p = LEN / n, up = pr(t, a - 0.45 + j * 0.05, a - 0.05 + j * 0.05, back), g = pr(t, away, away + 0.5, ei); return g >= 1 ? null : <Guest key={i} t={t} k={i + n} x={DX + (i + 0.5) * p - 34 * s} y={742 + 330 * (1 - up) + 520 * g} s={s} up={1} hat={false} legs={false} mood={t > a + 0.3 ? 'happy' : 'wow'} />; })}</g>
);
const lightUp = (t: number, a: number, d: number, n: number, i: number) => bump(t, a + (i / n) * d, a + (i / n) * d + 0.42);

/* ---- the ninety-nine: 84 on the terrace, 15 in five cable cars ---- */
const CROWD = [...Array(84)].map((_, i) => ({i, x: 44 + (i % 28) * 68 + (Math.floor(i / 28) % 2 ? 30 : 0), y: 520 + Math.floor(i / 28) * 84, k: i * 5 + Math.floor(i / 28) * 2 + (i % 3)}));
const CARS = [0, 1, 2, 3, 4];
const carX = (i: number) => 150 + i * 405;
const Crowd: React.FC<T & {rise?: (i: number) => number; hats?: number; plates?: number; mood?: 'happy' | 'gasp' | 'wow'; up?: number; food?: (i: number) => number; still?: boolean; look?: number; bench?: number; skip?: number[]}> = ({t, bench, skip = [], rise, hats = 1e9, plates = 1e9, mood, up = 1, food, still, look}) => (
  <g>
    {[0, 1, 2].map((row) => {
      const y = 520 + row * 84, up1 = bench == null ? 1 : pr(t, bench + (2 - row) * 0.12, bench + 0.4 + (2 - row) * 0.12, back), dn = (1 - up1) * 560;
      return (
        <g key={row}>
          {CROWD.slice(row * 28, row * 28 + 28).map(({i, x, y: Y, k}) => { const r = rise ? rise(i) : 1; return r <= 0 || skip.includes(i) ? null : <Guest key={i} t={t} k={k} x={x} y={Y + (1 - r) * 100 + dn} s={0.66} up={up * cl(r)} mood={mood} hat={t < hats + x / 5200} plate={t < plates + x / 5200} food={food ? food(i) : 0} still={still} look={look} legs={false} />; })}
          <g transform={`translate(0 ${dn})`}><rect x={-60} y={y - 5} width={2040} height={row === 2 ? 190 : 120} fill={['#ffd9a0', '#ffe6bd', '#fff1d6'][row]} stroke={INK} strokeWidth={5} /><path d={`M-60 ${y + 7}H1980`} stroke="#fff" strokeWidth={6} opacity={0.7} /></g>
        </g>
      );
    })}
    {t > hats && CROWD.map(({i, x, y, k}) => { const a = hats + x / 5200, b = blown(t, a, k, 1.15); return t < a || t > a + 1.2 ? null : <g key={'h' + i} transform={`translate(${x + (b.dx || 0)} ${y - 72 + (b.dy || 0)}) rotate(${b.r || 0})`}><Hat k={k} s={0.62} /></g>; })}
    {t > plates && CROWD.map(({i, x, y, k}) => { const a = plates + x / 5200, b = blown(t, a, k + 9, 1.2); return t < a || t > a + 1.25 ? null : <g key={'p' + i} transform={`translate(${x + 24 + (b.dx || 0)} ${y - 96 + (b.dy || 0)}) rotate(${b.r || 0})`}><Plate r={26} k={k} f={0.35} /></g>; })}
  </g>
);
const Sky: React.FC<T & {at?: (i: number) => number; mood?: 'happy' | 'gasp' | 'wow'; swing?: number; still?: boolean}> = ({t, at, mood, swing = 0, still}) => (
  <g><Cable a={[-260, 20]} b={[2180, 60]} sag={16} />{CARS.map((i) => { const q = at ? at(i) : 0; return <Car key={i} t={still ? 0.4 : t} x={carX(i) + q} y={34 + (carX(i) + q) * 0.012 + 12} s={0.78} c={i % 2} seed={i + 1} mood={mood} swing={swing} />; })}</g>
);
const BigPlate: React.FC<{y?: number; r?: number; x?: number}> = ({y = 728, r = 560, x = 960}) => <g transform={`translate(${x} ${y})`}><ellipse cx={0} cy={30} rx={r * 0.9} ry={26} fill="#5b2c17" opacity={0.25} /><Plate r={r} f={0.095} k={0} /></g>;
/** a plate seen from the front, rolling like a wheel */
const Wheel: React.FC<{x: number; y: number; r: number; a: number}> = ({x, y, r, a}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeWidth={9}><circle r={r} fill="url(#gPlate)" /><circle r={r * 0.9} fill="none" stroke={CORAL} strokeWidth={r * 0.05} /><circle r={r * 0.62} fill="#fbfdff" stroke="#b9cfe4" strokeWidth={6} />{[...Array(12)].map((_, i) => <g key={i} transform={`rotate(${i * 30}) translate(0 ${-r * 0.76})`}><path d="M0 -26Q26 0 0 26Q-26 0 0 -26Z" fill={i % 2 ? GOLD : TEAL} strokeWidth={5} /></g>)}</g>
);
const Balloon: React.FC<T & {x: number; y: number; r: number; q: string; c: string; k?: number}> = ({t, x, y, r, q, c, k = 1}) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${sn(t, 3, r) * 3}) scale(${k})`} stroke={INK} strokeWidth={6} strokeLinejoin="round"><path d={`M0 ${r * 1.12}q-12 60 6 120t-4 90`} fill="none" strokeWidth={4} /><path d={`M0 ${r * 1.02}l-13 22h26Z`} fill={c} /><ellipse rx={r} ry={r * 1.08} fill={c} /><path d={`M${-r * 0.6} ${-r * 0.3}Q${-r * 0.5} ${-r * 0.72} ${-r * 0.1} ${-r * 0.8}`} stroke="#fff" strokeWidth={r * 0.1} fill="none" opacity={0.75} strokeLinecap="round" /><Txt x={0} y={r * 0.42} s={r * 1.16} c="#fff">{q}</Txt></g>
);
const Flash: React.FC<{o: number; c?: string}> = ({o, c = '#fff'}) => (o <= 0 ? null : <rect width={1920} height={1080} fill={c} opacity={cl(o)} />);

/* 0 ---- the hunt for the dosa */
const AX = 1236, AY = 1050;
const S0: React.FC<T> = ({t}) => {
  const plate = wd(0, 'plate') - 0.3, spoon = wd(0, 'spoon') - 0.3, chair = wd(0, 'chair') - 0.45, there = wd(0, 'there') - 0.1, low = wd(0, 'lower') - 0.12, ant = wd(0, 'ant'), what = wd(0, 'What') - 0.18;
  if (t > what) {
    const z = mix(4.6, 5.3, cl((t - what) / 1.8));
    return (
      <g><Paint /><Place id="terrace_blur" v={{cx: 960, cy: 540, z: 1.3}} />
        <g transform={`translate(1270 640) scale(${z}) translate(0 20)`}><BearHead t={t} mood="sad" lx={-0.35} ly={0.95} hat={0} /></g>
        <ellipse cx={400} cy={1010} rx={190} ry={18} fill="#24415f" opacity={0.2} /><Ant t={t} x={400} y={1012} s={2.7} ring lx={0.3} ly={t > wd(0, 'wrong') ? -0.9 : 0.1} mood={t > wd(0, 'wrong') ? 'shy' : 'happy'} />
      </g>
    );
  }
  const v = fly(t, [[0, 960, 545, 1.0], [plate - 0.1, 960, 546, 1.03], [plate + 0.35, 960, 700, 1.75], [spoon, 1000, 700, 1.75], [spoon + 0.35, 1490, 470, 1.9], [chair, 1490, 450, 1.9], [chair + 0.5, 960, 420, 1.0], [there, 960, 430, 1.02], [there + 0.45, 905, 690, 1.85], [wd(0, 'dosa') + 0.1, 1180, 690, 1.85], [low, 1190, 696, 1.85], [low + 0.45, AX, AY - 50, 4.4], [what, AX, AY - 52, 4.9]], 0.5);
  const hunt = t > there + 0.2 ? kf(t, [[there + 0.2, -0.9], [wd(0, 'dosa') + 0.1, 0.9]]) : 0;
  return (
    <g><Paint />
      <Set v={v}>
        <Throne x={960} y={1010} s={0.98} part="back" />
        <Bun t={t} x={960} y={985} mood={t > low ? 'sad' : t > there ? 'smile' : 'grin'} lx={hunt} ly={t > there ? 0.8 : 0} R={[330, -300]} L={[-215, -300]} front={<g transform="translate(330 -330)"><Spoon x={0} y={-30} s={0.86} r={7 + sn(t, 3) * 2} /></g>} />
        <Table nums={0} /><BigPlate />
        <Card x={262} y={592} s={0.76} r={-3} bot="100" stand />{t > low && <g opacity={pr(t, low, low + 0.25)}><rect x={400} y={1012} width={1700} height={400} fill="#f1e2cc" /><path d="M400 1012H2100M1080 1012L1050 1100M1300 1012L1340 1100M1180 1048H1300" stroke="#d3bd9f" strokeWidth={4} fill="none" /></g>}
        <ellipse cx={AX} cy={AY} rx={42} ry={6} fill="#24415f" opacity={0.25} /><Ant t={t} x={AX} y={AY} s={0.68} ring lx={t > ant ? 0 : 0.6} ly={-0.2} />
      </Set><Air t={t} />
    </g>
  );
};

/* 1 ---- the café in the clouds */
const S1: React.FC<T> = ({t}) => {
  const a = L(1) - 0.32, this_ = wd(1, 'This') - 0.2, you = wd(1, 'You') - 0.2, and = wd(1, 'And') - 0.2, two = wd(1, 'two') - 0.1, long = wd(1, 'long') + 0.25;
  if (t < and) {
    const v = t < you ? fly(t, [[a, 700, 640, 1.5], [this_, 760, 620, 1.25], [this_ + 0.8, 960, 540, 1.04], [you, 1000, 530, 1.1]]) : fly(t, [[you, 960, 540, 1.1], [and, 1080, 470, 1.35]]);
    const p = cl((t - you + 0.6) / (and - you + 0.9)), cx = mix(260, 1330, p), cy = mix(610, 210, p);
    return (
      <g><Paint /><Place id="valley" v={v} d={1} />
        {t < you ? <>
          {[0, 1, 2].map((i) => <Cloud key={i} t={t + i} x={mix([300, 1500, 900][i], [-500, 2500, 700][i], pr(t, a + 0.1, this_ + 1.1))} y={[760, 700, 980][i]} s={[2.1, 2.3, 2.2][i]} />)}
          <Board t={t} a={this_ + 0.15} b={you + 0.05} x={820} y={330} s={150}>Cloud Café</Board>
        </> : <>
          <Cable a={[-200, 782]} b={[2100, -78]} sag={4} />
          <Car t={t} x={cx} y={cy} s={1.35} c={1} seed={2} n={0}>
            <Guest t={t} k={1} x={-88} y={322} s={0.95} up={0.3} plate={false} legs={false} /><g transform="translate(40 338) scale(.36)"><Bunty t={t} x={0} y={0} mood="smile" lx={0.6} hat={0.42} legs={false} L={[-150, -330]} R={[190, -300]} /></g>
          </Car>
          <Cloud t={t} x={mix(1500, 200, p)} y={960} s={2} />
        </>}
        <Motes t={t} n={20} c="#ffffff" />
      </g>
    );
  }
  const g = pr(t, two, long, eio), v = fly(t, [[and, 680, 575, 1.28], [wd(1, 'every') - 0.1, 700, 580, 1.26], [wd(1, 'every') + 0.55, 960, 545, 1.0], [LE(1) + 0.4, 960, 545, 1.015]]);
  return (
    <g><Paint />
      <Set v={v}>
        <Behind><Chef t={t} x={560} y={1035} gh={650} mood="happy" lx={0.6} ly={0.3} /></Behind>
        <Table />
        {g > 0 && <Dosa w={Math.max(60, LEN * g)} end={g >= 1} />}
        {g < 1 && <g transform={`translate(${DX + Math.max(60, LEN * g)} ${TY - mix(74, 32, g)}) rotate(${g * 1300})`}><Slice r={mix(74, 32, g)} /></g>}
        {g > 0 && <Steam t={t} x={mix(300, 960, g)} y={660} n={4} w={190} />}
        {t > long && <Sparks t={t} n={9} x={DX} y={640} w={LEN} h={90} r={20} c="#fffbe0" />}
      </Set><Air t={t} />
    </g>
  );
};

/* 2 ---- Bunty believes in big */
const S2: React.FC<T> = ({t}) => {
  const hat = wd(2, 'hat') - 0.12, spoon = wd(2, 'spoon') - 0.12, sz = wd(2, 'sneeze') - 0.1, B = BURST[2], sorry = wd(2, 'Sorry') - 0.1, name = wd(2, 'Bunty');
  const H = mix(1, 1.75, popIn(t, hat, 0.4)), sp = popIn(t, spoon, 0.4), inh = pr(t, sz, B - 0.08, eio), go = cl((t - B) / 0.12), back2 = pr(t, sorry + 0.15, sorry + 0.9, eo);
  const v = knock(fly(t, [[L(2) - 0.4, 960, 600, 1.22], [hat - 0.2, 960, 560, 1.12], [spoon, 960, 530, 1.02], [sz, 960, 530, 1.02], [B - 0.05, 970, 500, 1.14], [B + 0.3, 960, 540, 1.0], [LE(2) + 0.6, 960, 540, 1.04]]), t, B, 30, 0.6);
  const mood = t < hat - 0.3 ? 'smile' : t < sz ? 'grin' : t < B - 0.04 ? 'inhale' : t < B + 0.62 ? 'sneeze' : 'sorry';
  const own = blown(t, B + 0.02, 4, 1);
  return (
    <g><Paint />
      <Set v={v}>
        <Cloud t={t} x={1610 + (t < sorry ? (t > B ? 2200 * cl((t - B) / 0.9) ** 1.6 : 0) : mix(900, 0, back2))} y={250} s={1.05} mood={t < B - 0.1 ? 'calm' : t < sorry ? 'shock' : 'cross'} lx={-0.8} />
        {[190, 400, 1520, 1740].map((x, i) => { const b = blown(t, B + 0.05 + x / 7000, i + 2, 1); return <g key={x}><ellipse cx={x} cy={1012} rx={70} ry={9} fill="#24415f" opacity={0.16} /><Guest t={t} k={[7, 8, 11, 13][i]} x={x} y={1010} s={1.5} plate={false} hat={t < B + 0.05 + x / 7000} mood={t > B ? 'wow' : 'happy'} look={x < 960 ? 0.9 : -0.9} />{t >= B + 0.05 + x / 7000 && b.dx < 2300 && <g transform={`translate(${x + b.dx} ${850 + b.dy}) rotate(${b.r})`}><Hat k={[7, 8, 11, 13][i]} s={1.25} /></g>}</g>; })}
        <ellipse cx={950} cy={1015} rx={240} ry={20} fill="#24415f" opacity={0.18} />
        <Bunty t={t} x={950} y={1012} s={1.03} mood={mood} hat={t < B ? H : 0} hr={mix(0, -13, inh) * (1 - go) + 16 * bump(t, B - 0.02, B + 0.7)} hx={mix(0, -26, inh) * (1 - go) + 40 * bump(t, B - 0.02, B + 0.6)} sq={-0.05 * inh * (1 - go) + 0.09 * bump(t, B, B + 0.4)} twitch={inh * (1 - go)}
          L={t > sorry ? [-96, -352] : t > hat && t < spoon ? [-150, -610] : [-205, -170]} R={sp > 0 ? [300, -300] : [205, -170]} front={sp > 0 && <Spoon x={300} y={-340 + (1 - sp) * 500} s={0.98 * Math.max(0.1, sp)} r={10 + 25 * bump(t, B, B + 0.8)} />} />
        {t >= B && t < B + 1 && <g transform={`translate(${960 + own.dx} ${1012 - 581 + own.dy * 0.8}) rotate(${own.r}) scale(1.03)`}><TopHat h={1.75} /></g>}
        {[...Array(9)].map((_, i) => { const b = blown(t, B + i * 0.03, i, 1.1); return t < B || b.dx > 2400 ? null : <Napkin key={i} x={-60 + i * 130 + b.dx} y={900 - (i % 3) * 90 + b.dy} r={b.r} s={1.3} />; })}
        <Ribbon t={t} a={name - 0.1} b={hat - 0.1} x={960} y={890} s={120}>Bunty</Ribbon>
      </Set>
      <Gust t={t} a={B} d={0.95} /><Air t={t} />
    </g>
  );
};

/* 3 ---- the order card */
const S3: React.FC<T> = ({t}) => {
  const a = L(3) - 0.32, card = wd(3, 'card') + 0.05, one = wd(3, 'one'), line = wd(3, 'line') - 0.05, box = wd(3, 'empty') - 0.05, write = wd(3, 'Write'), two = wd(3, 'two') - 0.12;
  const x = mix(2350, 960, pr(t, a + 0.05, card, eo)), sw = 14 * Math.sin((t - card) * 5) * Math.exp(-Math.max(0, t - card) * 2.2) * (t > card - 0.3 ? 1 : 0), v = fly(t, [[a, 960, 540, 1.05], [box, 960, 560, 1.08], [LE(3) + 0.4, 960, 540, 1.02]]);
  return (
    <g><Paint /><Place id="terrace_blur" v={v} d={1} /><Halo x={960} y={540} r={760} o={0.8} />
      <Layer v={v}>
        {[2, 3, 4, 5, 6, 7].map((n, i) => { const b = two + [0, 0.1, 0.42, 0.32, 0.84, 0.6][i]; return t < b ? null : <Balloon key={n} t={t} x={960 + [-352, 610, -340, 800, -352, 440][i] + sn(t, 2.4, i / 6) * 14} y={1150 - (t - b) * 520 - 130 * pr(t, b, b + 0.4)} r={86} q={String(n)} c={[CORAL, TEAL, '#3a7fc4', GOLD, '#b0569b', '#2f8f6b'][i]} />; })}
        <Rail y={150} />
        <g transform={`rotate(${sw} ${x} 150)`}><Card t={t} x={x} y={150 + 192 * 1.72} s={1.72} topK={1 + 0.22 * bump(t, one - 0.05, one + 0.45)} bar={t < line ? 1 : pr(t, line, line + 0.3)} box={t < box ? 0 : popIn(t, box)} boxFace={t < box ? 0 : pr(t, box + 0.25, box + 0.4)} /></g>
        {t > write && <Pencil x={1180 + sn(t, 0.5) * 9} y={690 + (1 - popIn(t, write)) * 500} s={1.2} r={38 + sn(t, 0.5) * 5} />}
      </Layer>
      <g transform={`translate(255 ${1460 - 510 * popIn(t, write - 0.1, 0.5)}) scale(1.02)`}><BearHead t={t} mood="smile" lx={0.9} ly={-0.8} hat={0.8} /></g>
    </g>
  );
};

/* 4 ---- Diya: five parts */
const S4: React.FC<T> = ({t}) => {
  const five = wd(4, 'five'), so = wd(4, 'So') - 0.18, c0 = wd(4, 'cuts') + 0.02, hits = [0, 1, 2, 3].map((i) => c0 + i * 0.36), eq = wd(4, 'five', 2) - 0.02, and = wd(4, 'and') - 0.15, fifth = wd(4, 'One-fifth') - 0.12, forty = wd(4, 'Forty') - 0.05;
  const n = hits.filter((h) => t >= h).length, away = fifth - 0.35;
  if (t < so) {
    const v = fly(t, [[L(4) - 0.4, 640, 560, 1.4], [so, 680, 560, 1.52]]);
    return <g><Paint /><Set v={v}><Di t={t} x={430} id={t < five + 0.35 ? 'diyawrite' : 'diya'} mood={t < five + 0.35 ? 'calm' : 'happy2'} lx={0.5} ly={t < five + 0.35 ? 0.7 : 0} gh={680} /><Table /><Dosa x={1010} w={700} /><Card t={t} x={780} y={576} s={0.98} r={-2} bot={t > five - 0.05 ? '5' : undefined} botK={popIn(t, five - 0.05)} boxFace={1} c={TEAL} stand /></Set><Air t={t} /></g>;
  }
  const v = t < and ? knock(fly(t, [[so, 960, 545, 1.0], [and, 960, 550, 1.02]]), t, hits[Math.max(0, n - 1)], 9, 0.2) : fly(t, [[and, 960, 540, 1.02], [fifth, 960, 540, 1.02], [fifth + 0.55, 545, 668, 1.5], [LE(4) + 0.5, 560, 678, 1.52]]);
  const cutN = n >= 4 ? 5 : 0, xs = [1, 2, 3, 4].map((i) => DX + (i * LEN) / 5);
  return (
    <g><Paint />
      <Set v={v}>
        {t < and ? <Behind><Chop t={t} hits={hits} xs={xs} /></Behind> : <Behind><Takers t={t} n={5} a={and + 0.35} away={away} /><Dosa n={5} bit={(i) => (i && t > and + 0.75 + (i - 1) * 0.07 ? share(t, and + 0.35, i, away) : null)} /></Behind>}
        {t >= and && <Di t={t} x={350} id={t > fifth ? 'diyacheer' : 'diya'} mood={t > fifth ? 'happy' : 'happy2'} lx={0.2} ly={0.5} gh={680} />}
        <Table />
        {t >= and && <g transform={`translate(${DX + 150} ${TY + 2})`}><Plate r={112} f={0.12} k={1} /></g>}
        {cutN ? <Dosa n={5} bit={(i) => i && t > and + 0.75 + (i - 1) * 0.07 ? null : ({...(t > and ? share(t, and + 0.35, i, away) : {dx: (i - 2) * 5}), hot: t < and ? lightUp(t, eq, 1.05, 5, i) : i === 0 ? 0.5 + 0.3 * sn(t, 1.2) : 0})} /> : <Dosa />}
        {!cutN && xs.slice(0, n).map((x) => <path key={x} d={`M${x} ${TY - 68}V${TY + 2}`} stroke={INK} strokeWidth={9} />)}
        {hits.map((h, i) => <Swish key={i} t={t} a={h} x={xs[i]} y={TY - 40} s={0.8} />)}
        {t > fifth && <Card x={790} y={570} k={popIn(t, fifth)} s={0.98} r={2} bot="5" c={TEAL} stand />}
        <Measure t={t} a={forty} w={40 * CM} s={74}>40 cm</Measure>
      </Set><Air t={t} />
    </g>
  );
};

/* 5 ---- nine is bigger than five */
const S5: React.FC<T> = ({t}) => {
  const nine = wd(5, 'Nine') - 0.12, five = wd(5, 'five') - 0.12, so = wd(5, 'So') - 0.12, w9 = wd(5, 'nine', 2) - 0.05, send = wd(5, 'sends') - 0.12, hit = wd(5, 'plate') + 0.05;
  if (t < send) {
    const v = fly(t, [[L(5) - 0.4, 930, 540, 1.32], [nine, 960, 520, 1.14], [so, 1000, 540, 1.2], [send, 1040, 560, 1.34]]), up = t > so ? (t - so) * 1500 : 0;
    return (
      <g><Paint />
        <Set v={v}>
          <Bun t={t} x={960} mood={t < nine ? 'sly' : t < so ? 'grin' : 'sly'} lx={t < nine ? -1 : t < five ? 0.8 : t < so ? -0.7 : 0.7} ly={t < nine ? 0.4 : t < so ? -0.5 : 0.7} hx={t < nine ? -50 * pr(t, L(5), L(5) + 0.4) : 0} hr={t < nine ? -7 : 0} L={t > five && t < so ? [-262, -437] : [-205, -300]} R={t > nine && t < so ? [371, -318] : [205, -300]} />
          <Balloon t={t} x={1370} y={330 - up} r={176} q="9" c={CORAL} k={popIn(t, nine, 0.5)} /><Balloon t={t} x={660} y={290 - up} r={84} q="5" c={TEAL} k={popIn(t, five, 0.4)} />
          <Table />
          <g transform={`translate(${t > so ? -900 * pr(t, so, so + 0.4, ei) : 0} 0)`}><Card x={400} y={592} s={0.84} r={-3} bot="5" c={TEAL} stand /></g>
          {t > so && <Card t={t} x={1430} y={575} k={popIn(t, so)} s={0.98} r={2} bot={t > w9 ? '9' : undefined} botK={popIn(t, w9)} boxFace={1} stand />}
        </Set><Air t={t} />
      </g>
    );
  }
  const p = cl((t - send) / (hit - send)), x = mix(-900, 1300, p ** 1.15) + (t > hit ? 60 * bump(t, hit, hit + 0.3) : 0), R = 640, bell = cl((t - hit) / 0.55);
  const v = knock({cx: 960, cy: 540, z: 1.0}, t, hit, 34, 0.5);
  return (
    <g><Paint />
      <Set v={v}>
        <Bun t={t} x={440} y={1010} s={0.95} mood="grin" lx={0.9} ly={-0.4} hat={1.25} R={[210, -430]} /><Table />
        <path d="M1700 -40V150Q1700 176 1726 176" stroke={INK} strokeWidth={14} fill="none" strokeLinecap="round" />
        <Wheel x={x} y={430} r={R} a={(x / R) * 57.3} />
        <Bell x={1712 - 130 * bell} y={176 + 330 * bell * bell * 3 - 260 * bell} s={1.5} r={-260 * bell} />
      </Set>
      {t > hit && <g transform={`translate(1640 250)`} stroke="#fff6cf" strokeWidth={14} strokeLinecap="round" opacity={1 - cl((t - hit) / 0.4)}>{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d="M0 -60V-130" transform={`rotate(${i * 60})`} />)}</g>}
    </g>
  );
};

/* 6 ---- nine parts; and no more under the plate */
const S6: React.FC<T> = ({t}) => {
  const H = [wd(6, 'Chop'), wd(6, 'chop', 2), wd(6, 'chop', 3)].map((h) => h + 0.05), nine = wd(6, 'Nine') - 0.05, and = wd(6, 'and') - 0.15, one = wd(6, 'one') - 0.02, ninth = wd(6, 'One-ninth') - 0.1, about = wd(6, 'About') - 0.12, w22 = wd(6, 'twenty-two') - 0.05, look = wd(6, 'Bunty') - 0.2, no = wd(6, 'No') - 0.12, all = wd(6, 'That') - 0.1;
  const p9 = LEN / 9;
  if (t < and + 0.42) {
    const n = H.filter((h) => t >= h).length, cuts = [0, 3, 6, 8][n], v = knock(fly(t, [[L(6) - 0.4, 960, 545, 1.0], [and, 960, 550, 1.02]]), t, H[Math.max(0, n - 1)], 14, 0.25), g = [[1, 2, 3], [4, 5, 6], [7, 8]];
    return (
      <g><Paint /><Set v={v}>
        <Behind>{t < nine + 0.25 ? <Chop t={t} hits={H} xs={[2, 5, 7.5].map((i) => DX + i * p9)} /> : <Takers t={t} n={9} a={nine + 0.65} away={99} s={1.14} />}</Behind>
        <Table />{cuts < 8 ? <><Dosa />{[...Array(cuts)].map((_, i) => <path key={i} d={`M${DX + (i + 1) * p9} ${TY - 68}V${TY + 2}`} stroke={INK} strokeWidth={9} />)}</> : <Dosa n={9} bit={(i) => ({dx: (i - 4) * 3, dy: share(t, nine + 0.65, i, 99).dy ? share(t, nine + 0.65, i, 99).dy + (i ? 24 * pr(t, nine + 0.65, nine + 1) : 0) : 0, hot: lightUp(t, nine - 0.1, 0.7, 9, i)})} />}
        {g.map((q, k) => q.map((i) => <Swish key={i} t={t} a={H[k] + (i % 3) * 0.02} x={DX + i * p9} y={TY - 40} s={0.8} />))}
      </Set><Air t={t} /></g>
    );
  }
  if (t < about) {
    const f = cl((t - and - 0.45) / (one - and - 0.45)), y = mix(-60, 700, f * f), b = 26 * Math.abs(Math.sin((t - one) * 13)) * Math.exp(-(t - one) * 8) * (t > one ? 1 : 0), v = fly(t, [[and, 960, 540, 1.02], [ninth, 960, 560, 1.12], [about, 960, 560, 1.16]]);
    return (
      <g><Paint /><Set v={v}>
        <Bun t={t} x={960} mood={t < one ? 'grin' : 'shock'} ly={mix(-1, 0.95, f)} hat={1.25} L={[-240, -330]} R={[330, -310]} front={<Spoon x={330} y={-350} s={0.8} r={8} />} /><Table nums={0} /><BigPlate r={680} />
        <g transform={`translate(960 ${y - b + 32})`}><Dosa x={-p9 / 2} y={0} w={p9} end={false} /></g>
        {t > one && t < one + 0.4 && <g transform="translate(960 716)" stroke={CORAL} strokeWidth={6} strokeLinecap="round" opacity={1 - (t - one) / 0.4}>{[-1, 1].map((d) => <path key={d} d={`M${d * 104} -20l${d * 34} -14M${d * 104} 4h${d * 38}`} />)}</g>}
        {t > ninth && <Card x={420} y={586} k={popIn(t, ninth)} s={0.88} r={-3} bot="9" stand />}
      </Set><Air t={t} /></g>
    );
  }
  if (t < look) {
    const v = fly(t, [[about, 720, 600, 1.34], [look, 712, 604, 1.4]]);
    return <g><Paint /><Set v={v}><Bun t={t} x={730} y={1040} mood="flat" lx={-0.8} ly={0.95} hat={1.25} hx={-20} L={[-200, -350]} /><Table /><Dosa w={p9} end={false} bit={() => ({hot: 0.45})} /><Measure t={t} a={w22} w={p9} s={70} dx={60}>22 cm</Measure></Set><Air t={t} /></g>;
  }
  const up = pr(t, look + 0.15, look + 0.55, back) * (1 - pr(t, all - 0.02, all + 0.16, ei)), stare = pr(t, no, no + 0.15), v = fly(t, [[look, 960, 540, 1.06], [no, 960, 530, 1.1], [all, 960, 500, 1.24], [LE(6) + 0.4, 960, 500, 1.46]], 0.3);
  return (
    <g><Paint /><Set v={v}>
      <Bun t={t} x={960} mood={t < no ? 'soft' : 'flat'} lx={stare ? 0 : -0.7} ly={stare ? 0 : 1} hx={mix(-40, 0, stare)} hr={mix(-7, 0, stare) * up} hat={1.25} L={[mix(-200, -330, up), mix(-330, -640, up)]} R={[mix(200, 330, up), mix(-330, -640, up)]} /><Table />
      <g transform={`translate(0 ${-455 * up}) rotate(${-3 * up} 960 728)`}><BigPlate /><g transform="translate(960 718)"><Dosa x={-p9 / 2} y={0} w={p9} end={false} /></g></g>
    </Set><Air t={t} /></g>
  );
};

/* 7 ---- one hundred; look behind you */
const S7: React.FC<T> = ({t}) => {
  const w = wd(7, 'hundred') - 0.05, but = wd(7, 'But') - 0.15, beh = wd(7, 'behind') - 0.25, g99 = wd(7, 'Ninety-nine') - 0.1, has = wd(7, 'has') - 0.1, pl = wd(7, 'plate') - 0.05, need = wd(7, 'bigger');
  if (t < but) {
    const v = fly(t, [[L(7) - 0.4, 960, 520, 1.2], [need, 960, 530, 1.12], [w - 0.7, 1000, 540, 1.13], [but, 1050, 560, 1.26]]);
    return (
      <g><Paint /><Set v={v}>
        <Cloud t={t} x={2150 - 560 * bump(t, need - 0.1, wd(7, 'one') + 0.1)} y={215} s={0.9} mood="cross" lx={-0.9} />
        <Bun t={t} x={900} mood={t < wd(7, 'So') ? 'shock' : 'sly'} lx={t > wd(7, 'So') ? 0.8 : 0} ly={t > wd(7, 'So') ? 0.6 : 0} hat={mix(1.25, 1.5, popIn(t, need, 0.4))} L={t < wd(7, 'So') ? [-230, -430 - 30 * Math.abs(sn(t, 0.5))] : [-205, -300]} R={t < wd(7, 'So') ? [230, -430 - 30 * Math.abs(sn(t, 0.5))] : [250, -330]} /><Table />
        {t > wd(7, 'So') - 0.1 && <Card t={t} x={1370} y={575} k={popIn(t, wd(7, 'So') - 0.1)} s={1.02} r={2} bot={t > w ? '100' : undefined} botK={popIn(t, w)} boxFace={1} stand />}
      </Set><Air t={t} /></g>
    );
  }
  const v = fly(t, [[but, 960, 560, 1.3], [beh, 960, 545, 1.22], [beh + 0.7, 960, 520, 1.0], [LE(7) + 0.4, 960, 515, 1.02]], 0.4);
  return (
    <g><Paint /><Set v={v}>
      <Sky t={t} at={(i) => 2300 * (1 - pr(t, beh + (4 - (4 - i)) * 0.26, beh + 0.85 + i * 0.26, eo))} />
      <Crowd t={t} bench={g99 - 0.55} rise={(i) => popIn(t, g99 + rnd(i * 3) * 1.15, 0.4)} up={mix(0.15, 1, pr(t, has, has + 0.4, back))} />
      <Bun t={t} x={960} mood={t < pl ? 'grin' : 'shock'} lx={t < pl ? 0 : 1} ly={0} hat={1.5} sq={0.03 * bump(t, pl, pl + 0.3)} /><Table /><Dosa />
      <Card x={1500} y={600} s={0.8} r={2} bot="100" stand />
    </Set></g>
  );
};

/* 8 ---- a hundred parts, and nobody breathes */
const S8: React.FC<T> = ({t}) => {
  const a = L(8), end = wd(8, 'chop') + 0.25, hun = wd(8, 'hundred') - 0.1, fl = wd(8, 'parts') - 0.55, bun = wd(8, 'Bunty') - 0.12, one = wd(8, 'one') + 0.05, hth = wd(8, 'One-hundredth') - 0.12, two = wd(8, 'Two') - 0.1, but = wd(8, 'But') - 0.05;
  if (t < bun) {
    const k = Math.floor(100 * cl((t - a) / (end - a))), st = Math.min(4, Math.floor(k / 20)), v = knock(fly(t, [[a - 0.4, 960, 560, 1.12], [hun, 960, 560, 1.08], [bun, 960, 520, 1.0]]), t, end, 16, 0.3);
    const land = (i: number) => fl + i * 0.0062 + 0.42;
    return (
      <g><Paint /><Set v={v}>
        <Sky t={t} mood="wow" /><Crowd t={t} mood={t < end ? 'wow' : 'happy'} food={(i) => popIn(t, land(i + 1), 0.2)} />
        <Behind><Chef t={t} x={DX + (st * 20 + 10) * 15 + (st < 2 ? 357 : -357)} flip={st < 2} y={1080} gh={650} fast={[a - 0.1, end]} hits={[end]} mood="happy" /></Behind>
        <Table />
        {k < 100 && <Dosa x={DX + k * 15} w={LEN - k * 15} />}
        {t < end && [...Array(5)].map((_, i) => <Swish key={i} t={t} a={t - 0.02 - i * 0.02} x={DX + k * 15 - i * 26} y={TY - 40} s={0.7} />)}
        <Dosa n={100} bit={(i) => { if (i >= k) return null; if (i === 0) return {hot: t > hun ? 1 : 0}; const b = fl + i * 0.0062, p = cl((t - b) / 0.42); if (p >= 1) return null; const jump = -26 * bump(t, a + (i / 100) * (end - a), a + (i / 100) * (end - a) + 0.25); const g = i <= 84 ? CROWD[i - 1] : {x: carX((i - 85) % 5), y: 330}; return {dx: (g.x + 24 - (DX + (i + 0.5) * 15)) * p, dy: jump + (g.y - 104 - (TY - 32)) * p - 260 * Math.sin(p * Math.PI) * (p > 0 ? 1 : 0), r: 540 * p, s: mix(1, 0.62, p)}; }} />
      </Set></g>
    );
  }
  if (t < two) {
    const f = cl((t - bun) / (one - bun)), y = mix(-60, 706, f * f), v = fly(t, [[bun, 960, 540, 1.0], [one, 960, 560, 1.05], [one + 0.9, 960, 560, 1.38], [two, 960, 560, 1.42]]);
    return (
      <g><Paint /><Set v={v}>
        <Sky t={t} /><Crowd t={t} food={() => 1} />
        <Bun t={t} x={960} mood={t < one ? 'smile' : 'sad'} ly={mix(-1, 0.95, f)} hat={1.5} /><Table nums={0} /><BigPlate r={800} />
        <g transform={`translate(960 ${y}) rotate(${(1 - f) * 500})`}><Ring r={30} /><Ring r={30} front /></g>
        <Card x={650} y={606} k={1 + 0.14 * bump(t, hth, hth + 0.4)} s={0.7} r={-3} bot="100" stand />
      </Set></g>
    );
  }
  if (t < but) {
    // very close to the ruler: 56 pixels are one centimetre; the slice is 2 cm long and as thick as the dosa
    const c = 56, x0 = 780, y0 = 700, p = popIn(t, two), k = popIn(t, two + 0.02), z = 1 + (t - two) * 0.03;
    return (
      <g><Paint /><Place id="terrace_blur" v={{cx: 960, cy: 600, z: 1.5}} />
        <g transform={`translate(1330 395) scale(2.3)`}><BearHead t={t} mood="sad" lx={-0.95} ly={0.7} hat={0} /></g>
        <g transform={`translate(960 540) scale(${z}) translate(-960 -540)`}>
          <rect x={-100} y={y0 - 60} width={2120} height={70} fill="url(#gWood)" stroke={INK} strokeWidth={8} />
          <rect x={-100} y={y0} width={2120} height={420} fill="url(#gBrass)" stroke={INK} strokeWidth={10} /><path d={`M-100 ${y0 + 16}H2020`} stroke="#fff8d2" strokeWidth={8} />
          {[...Array(32)].map((_, i) => <path key={i} d={`M${x0 - 672 + i * c} ${y0 + 6}v${(i - 12) % 10 === 0 ? 96 : (i - 12) % 5 === 0 ? 70 : 42}`} stroke={INK} strokeWidth={(i - 12) % 10 ? 5 : 9} opacity={i < 12 ? 0 : 1} />)}
          <Txt x={x0 - 44} y={y0 + 104} s={70} c={INK}>0</Txt>
          <g transform={`translate(${x0 + c} ${y0 - 60}) scale(${p})`}><rect x={-c} y={-478} width={c * 2} height={478} rx={20} fill="url(#gDosa)" stroke={INK} strokeWidth={9} /><path d="M-34 -440V-40" stroke="#fff0bd" strokeWidth={13} strokeLinecap="round" opacity={0.85} />{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={12 + (i % 2) * 14} cy={-420 + i * 88} rx={13} ry={18} fill="#b8691f" opacity={0.42} />)}</g>
          <rect x={x0} y={y0 + 24} width={c * 2 * cl(p)} height={52} fill={CORAL} stroke={INK} strokeWidth={6} />
          <g transform={`translate(${x0 + c + 150} ${y0 + 76}) scale(${k}) rotate(${sn(t, 3)})`}><path d="M-120 0V54M90 0V54" stroke={INK} strokeWidth={10} /><rect x={-200} y={48} width={400} height={180} rx={28} fill={CREAM} stroke={INK} strokeWidth={9} /><rect x={-186} y={62} width={372} height={152} rx={18} fill="none" stroke={CORAL} strokeWidth={5} /><Txt x={0} y={182} s={124} c={INK}>2 cm</Txt></g>
        </g>
      </g>
    );
  }
  // the held breath: the whole world is a photograph, except one nose
  const T0 = but, a1 = pr(t, AH[0], AH[0] + 0.24), a2 = pr(t, AH[1], AH[1] + 0.24), dip = 1 - 0.7 * bump(t, AH[0] + 0.26, AH[1] + 0.05), br = (a1 * 0.5 + a2 * 0.5) * dip;
  const v = {cx: 960, cy: mix(560, 510, cl((t - but) / 2.4)), z: mix(1.04, 1.38, eio(cl((t - but) / 2.4)))};
  return (
    <g><Paint /><Set v={v}>
      <Sky t={T0} mood="gasp" still /><Crowd t={T0} mood="gasp" food={() => 1} still look={0} />
      <Bun t={T0} x={960} still mood={t < AH[0] ? 'shock' : 'inhale'} twitch={t < AH[0] ? 0.5 * cl((t - wd(8, 'nobody')) / 0.5) : 1} hr={-13 * br} hx={-20 * br} hy={-26 * br} sq={-0.06 * br} hat={1.5} L={[-200, -330]} R={[200, -330]} /><Table nums={0} /><BigPlate r={800} /><g transform="translate(960 706)"><Ring r={30} /><Ring r={30} front /></g>
    </Set></g>
  );
};

/* 9 ---- everything goes */
const S9: React.FC<T> = ({t}) => {
  const B = BURST[9], hats = wd(9, 'hats') - 0.42, pl = wd(9, 'plates') - 0.5, fly1 = wd(9, 'And') + 0.12, ant = wd(9, 'ant') - 0.05, thank = wd(9, 'thank') - 0.1, lv = wd(9, 'and', 2) - 0.12;
  if (t < fly1) {
    const v = knock(knock(fly(t, [[L(9) - 0.4, 960, 510, 1.38], [B, 960, 510, 1.38], [B + 0.35, 960, 520, 1.0], [fly1, 960, 510, 1.0]], 0.4), t, B, 40, 0.7), t, pl, 18, 0.4), pb = blown(t, pl + 0.1, 3, 1), cb = blown(t, pl + 0.22, 1, 1), rb = pr(t, B, B + 0.6, eo);
    return (
      <g><Paint /><Set v={v}>
        <Cloud t={t} x={1560 + 1900 * cl((t - B) / 1.1) ** 1.6} y={400} s={0.9} mood="shock" lx={-0.8} />
        <Sky t={t} mood="wow" swing={-24 * Math.sin((t - B) * 5) * Math.exp(-(t - B) * 1.1) * (t > B ? 1 : 0)} /><Crowd t={t} mood="wow" hats={t < B ? 1e9 : hats} plates={t < B ? 1e9 : pl} look={0.8} />
        <Bun t={t} x={960} legs mood={t < B - 0.03 ? 'inhale' : t < B + 0.75 ? 'sneeze' : 'sorry'} hr={t < B ? -13 : 17 * bump(t, B - 0.02, B + 0.8)} hx={34 * bump(t, B - 0.02, B + 0.7)} twitch={t < B ? 1 : 0} sq={0.1 * bump(t, B, B + 0.4)} hat={t < hats ? 1.5 : 0} lx={0.9} ly={t > B + 0.8 ? -0.8 : 0} />
        {t > hats && blown(t, hats, 4, 1.1).dx < 2400 && <g transform={`translate(${970 + (blown(t, hats, 4, 1.1).dx || 0)} ${1000 - 631 + (blown(t, hats, 4, 1.1).dy || 0)}) rotate(${blown(t, hats, 4, 1.1).r || 0}) scale(1.12)`}><TopHat h={1.5} /></g>}
        <Table nums={t > pl + 0.55 ? 1 : 0} cloth={(cb.dx || 0) > 2300 ? {o: 0} : cb} />
        {(pb.dx || 0) < 2300 && <g transform={`translate(${pb.dx || 0} ${pb.dy || 0}) rotate(${(pb.r || 0) * 0.3} 960 728)`}><BigPlate r={800} /></g>}
        <g transform={`translate(${960 + 60 * rb} ${706 - 900 * rb}) rotate(${rb * 900})`}><Ring r={30} /><Ring r={30} front /></g>
        {[...Array(26)].map((_, i) => { const b = blown(t, B + i * 0.05, i, 1.2); return t < B + i * 0.05 || (b.dx || 0) > 2400 ? null : <Napkin key={i} x={-200 + rnd(i) * 1300 + (b.dx || 0)} y={1000 - rnd(i * 3) * 700 + (b.dy || 0)} r={b.r} s={1.1 + rnd(i * 5)} c={['#fffdf6', '#ffd9cf', '#fff0b8'][i % 3]} />; })}
      </Set><Gust t={t} a={B} d={1.5} n={34} /><Gust t={t} a={pl} d={0.8} /></g>
    );
  }
  if (t < lv) {
    const p = cl((t - fly1) / (ant - fly1)), ry = kf(t, [[fly1, 430], [fly1 + 0.5, 210], [ant, 1]], eio), rx = mix(-330, 0, p), on = t >= ant, bow = pr(t, thank, thank + 0.25) * (1 - pr(t, thank + 0.55, thank + 0.8)), gx = 600, S = 4.2;
    const drop = kf(t, [[fly1, -40], [fly1 + 0.45, 170], [ant, 745]], ei);
    return (
      <g><Paint /><Place id="terrace_blur" v={fly(t, [[fly1, 960, 400, 1.5], [ant, 960, 660, 1.6], [lv, 960, 660, 1.65]])} d={1} />
        <g transform={`translate(1575 ${770 + 800 * (1 - Math.min(1, popIn(t, ant + 0.1, 0.5)))}) scale(1.75)`}><BearHead t={t} mood={t > thank ? 'sad' : 'shock'} lx={-1} ly={0.3} hat={0} /></g><rect x={0} y={960} width={1920} height={140} fill="#f4e7d4" /><path d="M0 960H1920" stroke="#fff" strokeWidth={8} />
        <ellipse cx={gx} cy={985} rx={210} ry={18} fill="#24415f" opacity={0.2} />
        <g transform={`translate(0 ${on ? -34 * bump(t, ant, ant + 0.25) : 0})`}><Ant t={t} x={gx} y={985} s={S} ring={on} lx={on ? 0.3 : -0.2} ly={on ? 0.1 : mix(-1, -0.3, p)} bow={bow} /></g>
        {!on && <g transform={`translate(${gx + rx} ${drop}) rotate(${(1 - p) * 1080 * (1 - p)}) scale(${S})`}><Ring r={44} flat={0.36 + 0.4 * Math.abs(Math.sin(p * 9)) * (1 - p)} /><Ring r={44} front /></g>}
        {void ry}
      </g>
    );
  }
  const q = cl((t - lv) / (LE(9) + 0.6 - lv)), X = mix(700, 1180, q), Y = mix(330, 240, q);
  return (
    <g><Paint /><Place id="valley" v={fly(t, [[lv, 900, 560, 1.1], [LE(9) + 0.5, 960, 540, 1.2]])} d={1} /><Cable a={[-200, 500]} b={[2100, 66]} sag={3} />
      <Car t={t} x={X} y={Y} s={1.6} c={1} seed={3} n={0}><Ant t={t} x={0} y={244} s={0.62} ring lx={-0.4} arm={[62, -112 - 14 * sn(t, 0.45)]} /></Car><Cloud t={t} x={mix(300, 100, q)} y={900} s={1.7} mood="cross" lx={0.9} />
    </g>
  );
};

/* 10 ---- the denominator */
const S10: React.FC<T> = ({t}) => {
  const den = wd(10, 'denominator') - 0.08, it = wd(10, 'It') - 0.12, bun = wd(10, 'Bunty') - 0.15, he = wd(10, 'He') - 0.1, ord = wd(10, 'ordered'), n2 = wd(10, 'equal') - 0.1, n3 = wd(10, 'whole') - 0.05;
  if (t < it) {
    const v = fly(t, [[L(10) - 0.4, 960, 540, 1.0], [it, 960, 545, 1.05]]);
    return (
      <g><Paint /><Place id="terrace_blur" v={v} d={1} /><Layer v={v}><Rail y={110} /><Halo x={1210} y={600} r={330} o={0.9 * pr(t, wd(10, 'below'), wd(10, 'below') + 0.4)} />
        <Card x={1210} y={417} s={1.6} bot="100" botK={1 + 0.13 * bump(t, wd(10, 'line') - 0.1, wd(10, 'line') + 0.5)} />
        <Di t={t} x={600} y={1248} gh={900} id="diyapoint" mood={t > wd(10, 'That') ? 'happy' : 'calm'} was="calm" since={wd(10, 'That')} lx={0.8} ly={0.2} />
        <Ribbon t={t} a={den} x={1300} y={850} s={98} r={-2}>denominator</Ribbon>
      </Layer></g>
    );
  }
  if (t < bun) {
    const N = t < n2 ? 5 : t < n3 ? 9 : 100, s = t < n2 ? it : t < n3 ? n2 : n3, q = String(N), v = {cx: 960, cy: 540, z: 1 + (t - it) * 0.01};
    return (
      <g><Paint /><Place id="wood" v={v} d={1} /><Layer v={v}>
        <Card x={960} y={400} s={1.5} bot={q} botK={0.6 + 0.4 * popIn(t, s, 0.3)} c={[TEAL, CORAL, PLUM][N === 5 ? 0 : N === 9 ? 1 : 2]} />
        <Dosa y={930} h={150} n={N} bit={(i) => ({dx: N === 100 ? 0 : (i - (N - 1) / 2) * 4, dy: -22 * bump(t, s + (i / N) * 0.25, s + (i / N) * 0.25 + 0.3)})} />
      </Layer></g>
    );
  }
  const op = pr(t, ord - 0.05, ord + 0.25, back), v = knock(fly(t, [[bun, 960, 540, 1.0], [he, 990, 560, 1.06], [LE(10) + 0.5, 1040, 560, 1.12]]), t, ord, 12), cx = 1270, cy = 480, cs = 1.75;
  return (
    <g><Paint /><Place id="terrace_blur" v={v} d={1} /><Layer v={v}><Rail y={cy - 192 * cs} />
      <Bunty t={t} x={500} y={1130} s={1.42} mood={t < he ? 'sad' : t < ord ? 'soft' : 'shock'} lx={0.9} ly={t < he ? -0.1 : 0.2} hat={0} L={[-190, -190]} R={t > ord ? [170, -390] : [195, -190]} />
      <Card x={cx} y={cy} s={cs} bot={op > 0 ? ' ' : '100'} />
      {op > 0 && <g transform={`translate(${cx} ${cy}) scale(${cs})`}>
        <path d="M-104 34H104V164H-104Z" fill="#fff0b8" stroke={INK} strokeWidth={6} />
        {[-1, 1].map((d) => { const id = 'dr' + (d + 1); return <g key={d}><clipPath id={id}><rect x={d < 0 ? -104 : 0} y={34} width={104} height={130} /></clipPath><g transform={`translate(${d * 104} 0) scale(${1 - op * 1.32} 1) skewY(${d * 9 * op}) translate(${-d * 104} 0)`}><g clipPath={`url(#${id})`}><rect x={-104} y={34} width={208} height={130} fill={CREAM} stroke={INK} strokeWidth={9} />{op < 0.6 && <Txt x={0} y={131} s={100} c={PLUM}>100</Txt>}</g></g></g>; })}
      </g>}
      {[...Array(26)].map((_, i) => { const b = ord + 0.12 + i * 0.055, d = t - b; if (d < 0) return null; const vx = (rnd(i * 3) - 0.62) * 1050, vy = -260 - 420 * rnd(i * 7), X = cx + vx * d, Y0 = cy + 270 + vy * d + 1500 * d * d; const fl = 1010 + 60 * rnd(i); return <Guest key={i} t={t} k={i * 3 + 1} x={cl(X, 760, 1830)} y={Math.min(Y0, fl)} s={mix(0.5, 1.15, cl(d * 2.4))} mood="happy" />; })}
    </Layer></g>
  );
};

/* 11 ---- 1/9 is less than 1/5 */
const S11: React.FC<T> = ({t}) => {
  const less = wd(11, 'less') - 0.12, fifth = wd(11, 'one-fifth') - 0.1, more = wd(11, 'More') - 0.18, each = wd(11, 'each') - 0.1, small = wd(11, 'smaller') - 0.1;
  if (t < more) {
    const v = fly(t, [[L(11) - 0.4, 960, 540, 1.0], [more, 960, 540, 1.05]]);
    return (
      <g><Paint /><Place id="terrace_blur" v={v} d={1} /><Halo x={960} y={520} r={820} o={0.7} /><Layer v={v}><Rail y={150} />
        <Card x={480} y={150 + 192 * 1.7} s={1.7} bot="9" r={sn(t, 3)} /><Fork x={960} y={500 - 1000 * (1 - popIn(t, less, 0.45))} s={1.45} /><Card x={1440} y={150 + 192 * 1.7} s={1.7} bot="5" c={TEAL} r={-sn(t, 3.3)} topK={1 + 0.15 * bump(t, fifth, fifth + 0.5)} botK={1 + 0.15 * bump(t, fifth, fifth + 0.5)} />
        {[480, 1440].map((x) => <rect key={x} x={x - 260} y={960} width={520} height={30} rx={11} fill="url(#gWood)" stroke={INK} strokeWidth={6} />)}
        <Dosa x={480 - 125} y={960} w={LEN / 9 * 1.5} h={96} end={false} bit={() => ({hot: 0.35})} /><Dosa x={1440 - 225} y={960} w={LEN / 5 * 1.5} h={96} end={false} bit={() => ({hot: 0.35})} />
      </Layer></g>
    );
  }
  const v = fly(t, [[more, 960, 540, 1.0], [LE(11) + 0.4, 960, 540, 1.02]], 0.4);
  return (
    <g><Paint /><Place id="wood" v={v} d={1} /><Layer v={v}>{[5, 9, 100].map((n, i) => { const b = more + i * 0.24, y = 292 + i * 312, k = popIn(t, b, 0.4), g = pr(t, each + i * 0.18, each + i * 0.18 + 0.25); return (
      <g key={n} transform={`translate(${(1 - k) * -2000} 0)`}><Card x={170} y={y - 62} s={0.7} bot={String(n)} c={[TEAL, CORAL, PLUM][i]} /><Dosa x={320} y={y} w={LEN} h={124} n={n} bit={(j) => (j ? {} : {hot: g * (0.8 + 0.2 * sn(t, 0.9)), dy: -36 * g - 16 * bump(t, small + i * 0.12, small + i * 0.12 + 0.4)})} /></g>); })}</Layer></g>
  );
};

/* 12 ---- fractional unit; numerator */
const S12: React.FC<T> = ({t}) => {
  const lift = wd(12, 'called') - 0.25, fu = wd(12, 'fractional') - 0.12, and = wd(12, 'And') - 0.02, num = wd(12, 'numerator') - 0.1, c = [wd(12, 'counts') - 0.05, wd(12, 'how') - 0.02, wd(12, 'many') - 0.02];
  if (t < and) {
    const v = fly(t, [[L(12) - 0.4, 960, 560, 1.0], [lift, 960, 560, 1.03], [and, 960, 545, 1.08]]), p = pr(t, lift, lift + 0.5, back), k = popIn(t, fu, 0.4), W = widthOf('fractional unit', 108) + 120;
    return (
      <g><Paint /><Place id="wood" v={v} d={1} /><Layer v={v}>
        <Dosa y={930} h={150} n={5} bit={(i) => ({dx: (i - 2) * 7, dy: i === 2 ? -230 * p : -12 * bump(t, L(12) + 0.3 + i * 0.12, L(12) + 0.65 + i * 0.12), hot: i === 2 ? 0.5 * p : 0, r: i === 2 ? sn(t, 3) * 1.2 : 0})} />
        <ellipse cx={960} cy={880} rx={130 * p} ry={14} fill="#5b2c17" opacity={0.2} />
        <Ant t={t} x={1052 + 420 * (1 - pr(t, L(12) - 0.1, wd(12, 'parts') - 0.1))} y={781 - 230 * p - Math.abs(Math.sin((t - L(12)) * 11)) * 26 * (t < wd(12, 'parts') - 0.1 ? 1 : 0)} s={0.84} face={-1} lx={0.5} ly={t > lift ? 0.8 * bump(t, lift, fu + 0.3) - 0.9 * pr(t, fu + 0.3, fu + 0.4) : 0} mood={t > lift && t < fu ? 'shy' : 'happy'} />
        {k > 0 && <g transform={`translate(960 ${548 - (1 - k) * 700})`}><path d="M0 8V-330" stroke={INK} strokeWidth={20} strokeLinecap="round" /><path d="M0 8V-330" stroke="#f3d6a2" strokeWidth={10} strokeLinecap="round" /><g transform={`rotate(${sn(t, 2.4) * 1.2} 0 -260)`}><path d={`M${-W / 2} -350Q${-W / 4} -372 0 -350T${W / 2} -350V-190Q${W / 4} -168 0 -190T${-W / 2} -190Z`} fill={TEAL} stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d={`M${-W / 2 + 20} -330Q${-W / 4} -350 0 -330T${W / 2 - 20} -330`} stroke="#fff" strokeWidth={6} opacity={0.4} fill="none" /><Txt x={0} y={-234} s={108} c={CREAM}>fractional unit</Txt></g><circle cy={-366} r={17} fill={GOLD} stroke={INK} strokeWidth={6} /></g>}
      </Layer></g>
    );
  }
  const n = 1 + (t > c[1] ? 1 : 0) + (t > c[2] ? 1 : 0), v = fly(t, [[and, 960, 540, 1.0], [LE(12) + 0.4, 960, 540, 1.02]], 0.5);
  return (
    <g><Paint /><Place id="terrace_blur" v={v} d={1} /><Layer v={v}><Rail y={104} /><Halo x={600} y={300} r={290} o={0.9 * pr(t, wd(12, 'top') - 0.1, wd(12, 'top') + 0.3)} />
      <Ribbon t={t} a={num} x={1225} y={280} s={104} c="#3a7fc4">numerator</Ribbon>
      <Card x={600} y={104 + 192 * 1.4} s={1.4} top={String(n)} bot="5" c={TEAL} topK={n === 1 ? 1 + 0.2 * bump(t, wd(12, 'top'), wd(12, 'top') + 0.5) + 0.2 * bump(t, c[0], c[0] + 0.35) : 0.6 + 0.4 * popIn(t, c[n - 1], 0.3)} />
      <rect x={DX - 60} y={968} width={LEN + 120} height={36} rx={14} fill="url(#gWood)" stroke={INK} strokeWidth={7} />
      <Dosa y={968} h={150} n={5} bit={(i) => ({dx: (i - 2) * 5, hot: i < 3 ? pr(t, c[i], c[i] + 0.15) * 0.9 : 0, dy: i < 3 ? 14 * bump(t, c[i], c[i] + 0.25) : 0})} />
      {(() => { const J = (i: number) => pr(t, c[i] - 0.24, c[i], eio), h = (i: number) => Math.sin(J(i) * Math.PI), X = 168 + 182 * J(0) + 305 * J(1) + 305 * J(2), Y = mix(968, 818, eo(J(0))) - 34 * (h(0) + h(1) + h(2)) + 14 * c.reduce((q, b) => q + bump(t, b, b + 0.25), 0), top = t > wd(12, 'top') && t < c[0] - 0.24;
        return <Ant t={t} x={X} y={Y} s={0.85} lx={top ? 0.9 : t > c[2] + 0.2 ? 0 : 0.5} ly={top ? -0.9 : 0} arm={t > c[2] ? [30, -150 - 10 * sn(t, 0.4)] : undefined} />; })()}
    </Layer></g>
  );
};

/* 13 ---- one half, and the giant chair */
const S13: React.FC<T> = ({t}) => {
  const tk = wd(13, 'takes') - 0.15, two = wd(13, 'two') - 0.05, one = wd(13, 'One') - 0.2, ch = wd(13, 'chop') + 0.03, half = wd(13, 'One-half') - 0.1, m = wd(13, 'whole') - 0.1, it = wd(13, 'gets') - 0.12;
  if (t < one) {
    const v = fly(t, [[L(13) - 0.4, 960, 540, 1.2], [one, 1040, 560, 1.38]]);
    return <g><Paint /><Set v={v}><Bun t={t} x={870} hat={0} mood={t < two ? 'soft' : 'smile'} lx={0.8} ly={0.6} R={[240, -340]} /><Table /><Card t={t} x={1360} y={575} k={popIn(t, tk)} s={1.02} r={2} bot={t > two ? '2' : undefined} botK={popIn(t, two)} boxFace={1} stand /></Set><Air t={t} /></g>;
  }
  if (t < it) {
    const cut = t > ch, v = knock(fly(t, [[one, 960, 545, 1.0], [half, 960, 550, 1.01], [m + 0.4, 770, 600, 1.2], [it, 760, 605, 1.24]]), t, ch, 20, 0.35), op = pr(t, half + 0.05, half + 0.5, eio);
    return (
      <g><Paint /><Set v={v}>
        <Behind>{t < half ? <Chop t={t} hits={[ch]} xs={[960]} /> : <Guest t={t} k={4} x={1335 - 48} y={742 + 340 * (1 - popIn(t, half, 0.4))} s={1.4} hat={false} legs={false} mood="wow" />}</Behind>
        {t >= half && <Bun t={t} x={620} hat={0} mood="joy" L={[-230, -430 - 26 * Math.abs(sn(t, 0.7))]} R={[230, -430 - 26 * Math.abs(sn(t, 0.7))]} />}
        <Table />{cut ? <Dosa n={2} bit={(i) => (i ? {dx: 14, dy: -218 * op - 60 * Math.sin(op * Math.PI)} : {hot: t > half ? 0.4 : 0})} /> : <Dosa />}<Swish t={t} a={ch} x={960} y={TY - 40} />
        {t > half && <Card x={1090} y={594} k={popIn(t, half + 0.1)} s={0.84} r={2} bot="2" stand />}
        <Measure t={t} a={m} w={LEN / 2} s={84}>1 m</Measure>
      </Set><Air t={t} /></g>
    );
  }
  const g = wd(13, 'giant'), v = fly(t, [[it, 960, 560, 1.12], [LE(13) + 0.4, 960, 540, 1.0]]), dr = pr(t, it - 0.1, g, back);
  return (
    <g><Paint /><Set v={v}><ellipse cx={1130} cy={1012} rx={330} ry={22} fill="#24415f" opacity={0.18} />
      <Throne x={1130} y={1010} s={0.94} /><g transform={`translate(1130 ${700 - 700 * (1 - dr)}) rotate(${-90 + sn(t, 2.6) * 1.2})`}><Dosa x={0} y={25} w={585} h={50} end={false} /></g>
 {t > wd(13, 'chair') - 0.1 && <g transform={`translate(1130 ${118 - 260 * (1 - pr(t, wd(13, 'chair') - 0.1, wd(13, 'chair') + 0.12, ei))}) rotate(6) scale(.6 .5)`}><TopHat h={1} /></g>}
      {dr >= 0.9 && <g transform="translate(1130 372)" stroke={INK} strokeWidth={6} strokeLinejoin="round"><path d="M0 0L-58 -30Q-70 0 -58 30ZM0 0L58 -30Q70 0 58 30Z" fill={CORAL} /><circle r={15} fill={CORAL} /></g>}
      <Sparks t={t} n={8} x={960} y={150} w={340} h={500} r={22} c="#fffbe0" />
      <ellipse cx={540} cy={1012} rx={210} ry={18} fill="#24415f" opacity={0.18} /><Bunty t={t} x={540} y={1010} s={1.02} hat={0} mood="smile" lx={0.9} lean={-5 * pr(t, g, g + 0.3)} hr={8 * pr(t, g, g + 0.3)} L={[-190, -170]} R={[150, -250]} front={<g transform="translate(92 -190)"><path d="M-50 -46H50V66Q0 84 -50 66Z" fill="#fffdf6" stroke={INK} strokeWidth={6} /><path d="M-50 48Q0 66 50 48" stroke={CORAL} strokeWidth={7} fill="none" /></g>} />
    </Set><Air t={t} /></g>
  );
};

/* 14, 15 ---- your turn */
const QX = 640, QW = 1160, Y1 = 400, Y2 = 840;
const Shelf: React.FC<{y: number}> = ({y}) => <g stroke={INK} strokeWidth={7} strokeLinejoin="round"><rect x={40} y={y + 14} width={1840} height={40} rx={12} fill="#24415f" opacity={0.16} stroke="none" /><rect x={40} y={y} width={1840} height={40} rx={12} fill="url(#gWood)" /><path d={`M58 ${y + 11}H1862`} stroke="#f1c48a" strokeWidth={4} opacity={0.8} />{[110, 1810].map((x) => <path key={x} d={`M${x} ${y + 40}v28q0 14 -14 14h28q-14 0 -14 -14`} fill="none" />)}</g>;
const Quiz: React.FC<T & {n: [number, number]; hot?: number; da: Act; bm: Bear['mood']; blx?: number; join?: number; c1: number; c2: number; kids?: number; children?: any}> = ({t, n, hot = 0, da, bm, blx = 0.6, c1, c2, children}) => (
  <g><Place id="terrace_blur" v={fly(t, [[L(14), 960, 540, 1.05], [LE(15), 960, 540, 1.15]])} d={1} />
    <Behind y={Y1 + 6}><Di t={t} x={da.id === 'diyacheer' ? 236 : 222} y={680} gh={530} {...da} /></Behind>
    <Behind y={Y2 + 6}><Bunty t={t} x={200} y={1030} s={0.72} hat={0.75} mood={bm} lx={blx} ly={0.1} lean={-3} L={[-150, -330]} R={[150, -300]} /></Behind>
    <Shelf y={Y1} /><Shelf y={Y2} />
    {[Y1, Y2].map((y, i) => <Dosa key={y} x={QX} y={y} w={QW} h={120} n={n[i]} bit={(j) => ({dx: 0, hot: j < 2 && n[i] > 1 ? hot * 0.85 : 0})} />)}
    <Card x={520} y={Y1 - 150} k={popIn(t, c1)} s={0.73} top="2" bot="5" c={TEAL} stand /><Card x={520} y={Y2 - 150} k={popIn(t, c2)} s={0.73} top="2" bot="7" stand />
    {children}
  </g>
);
/** the ant inspects the long dosa: hops along it, looks both ways, then asks us */
const Judge: React.FC<T> = ({t}) => {
  const a = L(14) + 0.5, stop = wd(14, 'length') + 0.2, who = wd(14, 'Who') - 0.1, sh = wd(14, 'Shout') - 0.1, di = wd(15, 'Diya') + 0.05, p = pr(t, a, stop, (q: number) => q), win = t > di;
  const up = p > 0 && p < 1 ? Math.abs(Math.sin(p * Math.PI * 7)) * 34 : win && t < wd(15, 'because') ? Math.abs(Math.sin((t - di) * 7)) * 52 * cl((di + 1.6 - t) * 2) : t > sh && !win ? Math.abs(Math.sin((t - sh) * 7.5)) * 12 : 0;
  return <Ant t={t} x={mix(2010, 1470, p)} y={Y1 - 118 - up} s={0.95} face={t < stop ? -1 : 1} lx={p < 1 ? 0.7 : t < who ? kf(t, [[stop, -0.9], [wd(14, 'one') - 0.1, -0.9], [wd(14, 'one') + 0.1, 0.4], [who, 0.4]]) : 0} ly={t > stop && t < who ? 0.8 : 0} arm={win ? [44, -150] : t > sh ? [58, -118 - 12 * Math.abs(sn(t, 0.84))] : undefined} />;
};
const S14: React.FC<T> = ({t}) => {
  const same = wd(14, 'same') - 0.12, d5 = wd(14, 'two-fifths') - 0.1, d7 = wd(14, 'two-sevenths') - 0.1, who = wd(14, 'Who') - 0.1, sh = wd(14, 'Shout') - 0.1, end = L(15) - 0.32, p = cl((t - sh) / (end - sh)), ln = pr(t, same, same + 0.4) * (1 - pr(t, d5 - 0.5, d5 - 0.2));
  return (
    <g><Paint /><Quiz t={t} n={[1, 1]} c1={d5} c2={d7} da={{id: 'diya', mood: 'happy2', lx: t > sh ? 0 : 0.7, ly: 0.3, lean: t > who ? 4 * sn(t, 2.2) : 0}} bm={t > sh ? 'grin' : t > d7 ? 'sly' : 'smile'} blx={t > sh ? 0 : 0.8}>
      <Judge t={t} />
      {ln > 0 && [QX, QX + QW].map((x) => <path key={x} d={`M${x} ${Y1 - 160}V${Y1 - 160 + (Y2 - Y1 + 190) * ln}`} stroke={CORAL} strokeWidth={9} strokeDasharray="24 15" strokeLinecap="round" />)}
      {t > who && <g transform={`translate(1200 ${560}) scale(${popIn(t, who)})`}>
        <g transform={`rotate(${t > sh ? sn(t, 0.42) * 9 : 0} 0 -30)`}><Bell x={0} y={-62} s={1.75} /></g>
        {t > sh && <g><circle cx={210} cy={20} r={64} fill={CREAM} stroke={INK} strokeWidth={8} /><path d={`M210 20V-32A52 52 0 ${p < 0.5 ? 1 : 0} 0 ${210 - 52 * Math.sin(2 * Math.PI * (1 - p) * 0.999)} ${20 - 52 * Math.cos(2 * Math.PI * (1 - p) * 0.999)}Z`} fill={CORAL} /><circle cx={210} cy={20} r={8} fill={INK} /></g>}
        {t > sh && [-1, 1].map((d) => <path key={d} d={`M${d * 112 - (d > 0 ? 6 : 0)} -30q${d * 16} 40 0 80`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.4 + 0.6 * Math.abs(sn(t, 0.42))} />)}
      </g>}
    </Quiz></g>
  );
};
const S15: React.FC<T> = ({t}) => {
  const di = wd(15, 'Diya') + 0.05, cut = wd(15, 'They') - 0.25, two = wd(15, 'two') - 0.05, big = wd(15, 'bigger') - 0.15, be = wd(15, 'because') - 0.12, few = wd(15, 'fewer') - 0.1;
  if (t < be) {
    const k = pr(t, big, big + 0.35), e5 = QX + (QW * 2) / 5, e7 = QX + (QW * 2) / 7;
    return (
      <g><Paint /><Quiz t={t} n={t > cut ? [5, 7] : [1, 1]} hot={pr(t, two, two + 0.25)} c1={-1} c2={-1} da={{id: t > di ? 'diyacheer' : 'diya', mood: 'laugh', was: 'happy2', since: di, dip: 0.04 * bump(t, di, di + 0.3)}} bm={t < big ? 'shock' : 'soft'} blx={t < big ? 0.4 : 0.8}>
        <Judge t={t} />
        {t > cut && t < cut + 0.3 && [[5, Y1], [7, Y2]].map(([n, y]) => [...Array(n - 1)].map((_, i) => <Swish key={y + '' + i} t={t} a={cut + 0.03} x={QX + ((i + 1) * QW) / n} y={y - 40} s={0.6} />))}
        {k > 0 && <g strokeLinecap="round"><path d={`M${e5} ${Y1 - 150}V${Y1 - 150 + (Y2 - Y1 + 190) * k}M${e7} ${Y2 - 160}V${Y2 + 34}`} stroke={INK} strokeWidth={15} /><path d={`M${e5} ${Y1 - 150}V${Y1 - 150 + (Y2 - Y1 + 190) * k}`} stroke="#5cc9b8" strokeWidth={7} /><path d={`M${e7} ${Y2 - 160}V${Y2 + 34}`} stroke="#ff8f76" strokeWidth={7} />{k >= 1 && <g><path d={`M${e7 + 22} ${Y2 - 200}H${e5 - 22}M${e7 + 46} ${Y2 - 222}L${e7 + 22} ${Y2 - 200}L${e7 + 46} ${Y2 - 178}M${e5 - 46} ${Y2 - 222}L${e5 - 22} ${Y2 - 200}L${e5 - 46} ${Y2 - 178}`} stroke={INK} strokeWidth={12} fill="none" /></g>}</g>}
      </Quiz>{t > di && <Confetti t={t} a={di} x={1210} y={60} n={50} v={1000} />}</g>
    );
  }
  const v = fly(t, [[be, 960, 540, 1.0], [LE(15) + 0.4, 960, 540, 1.02]], 0.5);
  return (
    <g><Paint /><Place id="terrace_blur" v={v} d={1} /><Halo x={960} y={330} r={700} o={0.7} /><Layer v={v}><Rail y={74} />
      <Card x={560} y={74 + 192 * 1.22} s={1.22} top="2" bot="5" c={TEAL} /><Fork x={960} y={320} s={1.15} d={-1} k={popIn(t, be + 0.05, 0.45)} /><Card x={1360} y={74 + 192 * 1.22} s={1.22} top="2" bot="7" />
      {[[5, 800, TEAL], [7, 1000, CORAL]].map(([n, y]) => <g key={n as number}><rect x={DX - 50} y={y as number} width={LEN + 100} height={26} rx={10} fill="url(#gWood)" stroke={INK} strokeWidth={6} /><Dosa y={y as number} h={122} n={n as number} bit={(i) => ({hot: i < 2 ? 0.85 : 0, dy: n === 5 ? -20 * bump(t, few + i * 0.08, few + i * 0.08 + 0.35) : 0})} /></g>)}
    </Layer></g>
  );
};

/* 16 ---- sunset */
const S16: React.FC<T> = ({t}) => {
  const card = wd(16, 'card') - 0.2, bun = wd(16, 'Bunty') - 0.2, two = wd(16, 'two') - 0.1, but = wd(16, 'But') - 0.15, so = wd(16, 'So') - 0.2, w = wd(16, 'one', 3) - 0.05;
  const v = t < bun ? fly(t, [[L(16) - 0.4, 960, 500, 1.0], [bun, 990, 540, 1.1]]) : t < but ? fly(t, [[bun, 1130, 570, 1.5], [but, 1130, 565, 1.56]]) : t < so ? fly(t, [[but, 960, 520, 1.12], [so, 960, 470, 1.0]]) : fly(t, [[so, 1150, 570, 1.5], [LE(16) + 0.5, 1190, 565, 1.75]]);
  const ghost = bump(t, two, but - 0.02), swing = sn(t, 3.4) * 5;
  return (
    <g><Paint /><Set v={v} id="sunset">
      <Cable a={[-200, 110]} b={[2120, 150]} sag={24} /><g transform={`rotate(${swing * 0.25} 560 140)`}><Car t={t} x={420} y={132} s={0.66} c={0} seed={2} n={0} swing={swing} /></g>
      <Bun t={t} x={960} hat={0} mood={t < bun ? 'soft' : t < but ? 'flat' : t < so ? 'sad' : t < w ? 'soft' : 'smile'} lx={t < but || t > so ? 0.8 : kf(t, [[but, -0.9], [so - 0.6, 0.9]])} ly={t < but || t > so ? 0.6 : -0.1} R={t > bun && t < but || t > so ? [225, -345] : [180, -300]} /><Table /><Dosa />
      {t > card && <Card t={t} x={1390} y={594} k={popIn(t, card, 0.45)} s={0.86} r={2} bot={t > w ? '100' : undefined} botK={popIn(t, w)} boxFace={ghost > 0.1 ? 0 : 1} stand>{ghost > 0 && t < w && <Txt x={0} y={140} s={116} c={CORAL} o={0.6 * ghost}>2</Txt>}</Card>}
      {((t > bun && t < but) || t > so) && <Pencil x={1330 - 82 * pr(t, w + 0.15, w + 0.4) + sn(t, 0.6) * 5} y={664 - 70 * pr(t, w + 0.15, w + 0.4)} s={0.62} r={-34 + sn(t, 0.6) * 3} />}
    </Set><Motes t={t} n={26} c="#fff0b8" o={0.7} r={4} vx={6} vy={-9} /></g>
  );
};

/* 17 ---- the biggest party in the hills */
const Drum: React.FC<T & {x: number; y: number; s?: number; k: number}> = ({t, x, y, s = 1, k}) => { const b = Math.abs(sn(t, 0.56, k * 0.25)); return <g transform={`translate(${x} ${y}) scale(${s})`}><Guest t={t} k={k} x={0} y={0} s={1.5} plate={false} /><g transform={`translate(0 -40) scale(${1 + 0.06 * (1 - b)} ${1 - 0.05 * (1 - b)})`} stroke={INK} strokeWidth={6} strokeLinejoin="round"><path d="M-62 -26Q0 -8 62 -26V34Q0 56 -62 34Z" fill={k % 2 ? CORAL : TEAL} /><path d="M-60 -14L-30 40L0 -8L30 40L60 -14" fill="none" stroke={GOLD} strokeWidth={6} /><ellipse cx={0} cy={-27} rx={62} ry={15} fill="#fff6e2" /></g>{[-1, 1].map((d) => <g key={d} transform={`translate(${d * 30} ${-74 - 34 * Math.abs(sn(t, 0.56, k * 0.25 + (d > 0 ? 0.25 : 0)))}) rotate(${d * 28})`}><path d="M0 0V-62" stroke={INK} strokeWidth={13} strokeLinecap="round" /><path d="M0 0V-62" stroke="#f3d6a2" strokeWidth={6} strokeLinecap="round" /><circle r={11} fill={CORAL} stroke={INK} strokeWidth={5} /></g>)}</g>; };
const S17: React.FC<T> = ({t}) => {
  const a = L(17) - 0.32, some = wd(17, "somebody's") - 0.2, tr = wd(17, 'trumpet') - 0.05, bun = wd(17, 'Bunty') - 0.18, big = wd(17, 'biggest') - 0.25, and = wd(17, 'And', 5) - 0.15, um = wd(17, 'umbrella') - 0.05, B = BURST[17], card = B + 0.9;
  const hb = a + 0.95; // his hat comes home too
  const party = (v: View, children?: any, sway = 0) => (
    <Set v={v} id="sunset"><Sky t={t} at={(i) => (t < some ? 2300 * (1 - pr(t, a + 0.15 + i * 0.16, a + 1.0 + i * 0.16, eo)) : 0)} swing={sway} /><Crowd t={t} skip={t < some || t > big ? [56, 83] : []} bench={a + 0.1} rise={(i) => popIn(t, a + 0.5 + rnd(i * 3) * 0.8, 0.35)} />{children}</Set>
  );
  const conf = <><Confetti t={t} a={a + 0.5} x={960} y={-60} n={90} v={1500} life={4} /><Confetti t={(t - a) % 3.2} a={0.1} x={960} y={-80} n={80} v={1500} life={3.1} seed={9} /></>;
  let el: any;
  if (t < some) el = <>{party(fly(t, [[a, 960, 520, 1.12], [some, 960, 540, 1.0]]), <>{t < hb && <g transform={`translate(971 ${mix(-420, 366, pr(t, hb - 0.45, hb, ei))}) rotate(${(1 - pr(t, hb - 0.45, hb)) * 300}) scale(1.12)`}><TopHat /></g>}<Bun t={t} x={960} hat={t < hb ? 0 : 1} ly={t < hb ? -0.8 : 0} mood={t < a + 0.9 ? 'shock' : 'joy'} L={[-240, -440]} R={[240, -440]} sq={0.03 * sn(t, 0.56) + 0.1 * bump(t, hb, hb + 0.25)} /><Table nums={0} /><Dosa n={100} /><Drum t={t} x={250} y={1028 + 500 * (1 - popIn(t, wd(17, 'with'), 0.4))} s={1.25} k={8} /><Drum t={t} x={1690} y={1028 + 500 * (1 - popIn(t, wd(17, 'drums') - 0.1, 0.4))} s={1.25} k={11} /></>)}{conf}<Layer v={fly(t, [[a, 960, 520, 1.12], [some, 960, 540, 1.0]])}><Card x={1390} y={594} s={0.86} r={2} bot="100" stand /></Layer></>;
  else if (t < bun) {
    const v = fly(t, [[some, 960, 540, 1.0], [tr, 940, 540, 1.04], [bun, 920, 540, 1.1]]), pu = pr(t, tr, tr + 0.75, eo);
    el = <><Place id="sunset" v={v} d={1} /><Layer v={v}><Cable a={[-300, 150]} b={[2200, 190]} sag={18} /><Car t={t} x={640 - 560 * pu} y={176} s={1.35} c={0} seed={4} mood={t > tr ? 'wow' : 'happy'} swing={26 * bump(t, tr, tr + 0.9)} />
      <ellipse cx={1420} cy={1040} rx={250} ry={22} fill="#7a3f5a" opacity={0.2} /><Kid t={t} id="granny" x={1420} y={1040} gh={800} mood={t > tr ? 'laugh' : 'happy2'} lx={-0.7} lean={3 * bump(t, tr - 0.35, tr) - 5 * bump(t, tr, tr + 0.6)} dip={0.03 * bump(t, tr, tr + 0.3)} />
      {t > tr && [0, 1, 2, 3].map((i) => { const q = cl((t - tr - i * 0.07) / 0.6); return q <= 0 || q >= 1 ? null : <path key={i} d={`M${1010 - 420 * q} ${330 - 60 * q - 110 * (0.4 + q)}Q${930 - 470 * q} ${320 - 60 * q} ${1010 - 420 * q} ${330 - 60 * q + 110 * (0.4 + q)}`} stroke="#fff6cf" strokeWidth={24 * (1 - q) + 5} fill="none" strokeLinecap="round" />; })}
      {[0, 1, 2].map((i) => { const q = cl((t - tr - 0.05 - i * 0.12) / 0.9); return q <= 0 || q >= 1 ? null : <g key={i} transform={`translate(${980 - 480 * q} ${300 - 150 * q + i * 60 + sn(t, 0.5, i / 3) * 20}) rotate(${-14 + i * 12}) scale(${1.3 + q * 0.5})`} opacity={1 - q * 0.5} stroke={INK} strokeWidth={5}><path d="M18 -4V-84L58 -96V-22" fill="none" strokeWidth={10} /><ellipse cx={2} cy={0} rx={19} ry={14} fill={GOLD} /><ellipse cx={42} cy={-18} rx={19} ry={14} fill={GOLD} /></g>; })}
      <Drum t={t} x={330} y={1012} s={1.4} k={9} /></Layer></>;
  } else if (t < big) {
    const v = fly(t, [[bun, 960, 480, 1.35], [big, 960, 500, 1.5]]);
    el = party(v, <><Bun t={t} x={960} hat={1} mood="joy" lx={0.6} L={[-200, -300]} R={[270, -420]} front={<g transform="translate(270 -470)"><Plate r={84} f={0.24} k={0} /><g transform="translate(0 -12)"><Ring r={27} /><Ring r={27} front /></g></g>} /><Table /></>);
  } else if (t < and) {
    const v = fly(t, [[big, 960, 520, 1.2], [big + 0.7, 960, 530, 1.0], [and, 960, 530, 1.02]]);
    el = <>{party(v, <><Di t={t} x={430} id="diyacheer" mood="laugh" gh={700} dip={0.03 * Math.abs(sn(t, 1.1))} /><Bun t={t} x={960} hat={1} mood="joy" L={[-240, -430 - 24 * sn(t, 0.56)]} R={[240, -430 + 24 * sn(t, 0.56)]} hr={5 * sn(t, 1.12)} /><Behind><Chef t={t} x={1500} y={1130} gh={650} mood="laugh" /></Behind><Table nums={0} /><Drum t={t} x={170} y={1040} s={1.1} k={8} /><Drum t={t} x={1770} y={1040} s={1.1} k={11} /></>, 5 * sn(t, 1.12))}{conf}</>;
  } else {
    const op = popIn(t, um, 0.35), z = t < B ? mix(1, 1.05, cl((t - and) / 2)) : 1.05, inh = cl((t - um - 0.3) / 0.6);
    el = <g transform={`translate(${960 + (t > B ? Math.sin(t * 90) * 22 * cl(1 - (t - B) / 0.6) : 0)} 540) scale(${z}) translate(-960 -540)`}><Place id="sunset_blur" v={{cx: 960, cy: 600, z: 1.35}} />
      <Bunty t={t} x={960} y={1226} s={2.05} mood={t < um + 0.3 ? 'joy' : t < B - 0.03 ? 'inhale' : 'sneeze'} hat={0} twitch={t > um + 0.3 && t < B ? 1 : 0} hr={-9 * inh * (t < B ? 1 : 0) + 8 * bump(t, B, B + 0.6)} hy={-14 * inh * (t < B ? 1 : 0)} L={[-250, -190]} R={[250, -190]} legs={false} />
      <rect x={-40} y={842} width={2000} height={300} fill="#ffe6c4" /><path d="M-40 842H1960" stroke="#fff" strokeWidth={8} /><ellipse cx={960} cy={1004} rx={520} ry={20} fill="#7a3f5a" opacity={0.2} />
      {[...Array(10)].map((_, i) => { const d = i < 5 ? -1 : 1, j = i % 5; return <Ant key={i} t={t} x={960 + d * (128 + j * 74)} y={1000 + (j % 2) * 10} s={0.9} seed={i + 1} lx={-d * 0.7} ly={-0.5} />; })}
      <Ant t={t} x={960} y={1010} s={1.7} arm={[48, -84]} ly={-0.3}><g transform={`translate(48 -78) scale(${t < um - 0.35 ? 0 : 1})`}><g transform={`scale(${mix(1, 1.85, op)} ${mix(1, 1.2, op)})`}><Umbrella open={op} /></g></g></Ant>
    </g>;
  }
  const wp = cl((t - B) / 0.8), tag = popIn(t, card, 0.5);
  return (
    <g><Paint />{t < card + 0.3 && el}
      <Gust t={t} a={B} d={1} />
      {t > B && t < card + 0.4 && [...Array(70)].map((_, i) => { const q = cl((t - B - rnd(i) * 0.45) / 0.6); return q <= 0 ? null : <Napkin key={i} x={mix(960 + (rnd(i * 3) - 0.5) * 300, rnd(i * 7) * 2100 - 90, eo(q))} y={mix(560, rnd(i * 11) * 1200 - 60, eo(q))} r={q * 400 * (rnd(i) - 0.5) + i * 30} s={mix(0.6, 5.2, q)} c={['#fffdf6', '#fff4dd', '#fffaf0'][i % 3]} />; })}
      <Flash o={pr(t, B + 0.5, card)} c="#fff8e6" />{void wp}
      {t > card && <EndCard t={t} a={card} k={tag} />}
    </g>
  );
};
/** the last thing to read, printed on a café napkin, with the proof beside it */
const EndCard: React.FC<T & {a: number; k: number}> = ({t, a, k}) => (
  <g><Place id="wood" v={fly(t, [[a, 960, 540, 1.05], [a + 4, 960, 540, 1.1]])} d={1} op={pr(t, a, a + 0.3)} />
    <g transform={`translate(960 ${540 - 1150 * (1 - k)}) rotate(${-1.2 + (1 - k) * 9})`} strokeLinejoin="round">
      <path d="M-800 -430Q-400 -462 0 -436T800 -440Q776 0 806 428Q400 452 0 430T-804 436Q-776 0 -800 -430Z" transform="translate(12 20)" fill="#5b2c17" opacity={0.2} />
      <path d="M-800 -430Q-400 -462 0 -436T800 -440Q776 0 806 428Q400 452 0 430T-804 436Q-776 0 -800 -430Z" fill="#fffdf6" stroke={INK} strokeWidth={8} /><path d="M-756 -388Q-380 -416 0 -394T756 -396Q734 0 760 386Q380 406 0 388T-760 392Q-734 0 -756 -388Z" fill="none" stroke={CORAL} strokeWidth={9} />
      <Txt x={0} y={-226} s={118} c={INK}>More equal parts,</Txt><Txt x={0} y={-82} s={118} c={CORAL}>smaller parts</Txt>
      {[5, 9].map((n, i) => { const b = a + 0.75 + i * 0.45; return <g key={n} transform={`translate(0 ${58 + i * 190})`}><g transform="translate(-590 24)"><Txt x={0} y={-16} s={78} c={INK}>1</Txt><rect x={-42} y={0} width={84} height={9} rx={4.5} fill={INK} /><Txt x={0} y={76} s={78} c={i ? CORAL : TEAL}>{n}</Txt></g><Dosa x={-490} y={76} w={1130} h={92} n={n} bit={(j) => ({hot: j ? 0 : 0.85 * pr(t, b, b + 0.2), dy: j ? 0 : -16 * bump(t, b, b + 0.4)})} /></g>; })}
    </g>
    <g transform={`translate(${1836} ${1046 + 300 * (1 - popIn(t, a + 1.1))})`}><Ant t={t} x={0} y={0} s={1.0} ring lx={-0.8} ly={-0.3} arm={[62, -112 - 12 * sn(t, 0.5)]} /></g>
  </g>
);

export const SCENES: Scene[] = [
  {C: S0}, {C: S1, from: ['#ffffff', 960, 540]}, {C: S2, from: ['#ffd97a', 960, 560]}, {C: S3, from: ['#fff8e4', 1500, 400]}, {C: S4, from: ['#ffd23a', 700, 560]}, {C: S5, from: ['#5cc9b8', 560, 600]},
  {C: S6, k: 'cut'}, {C: S7, from: ['#ff9a83', 960, 480]}, {C: S8, from: ['#fff3b8', 960, 700]}, {C: S9, k: 'cut'}, {C: S10, from: ['#bfe6fb', 1180, 300]}, {C: S11, from: ['#fff8e4', 1270, 560]},
  {C: S12, from: ['#ffd97a', 700, 540]}, {C: S13, from: ['#5cc9b8', 720, 400]}, {C: S14, from: ['#ff9a83', 1130, 500]}, {C: S15, from: ['#ffd23a', 200, 300]}, {C: S16, from: ['#ffcf9a', 960, 540]}, {C: S17, from: ['#ff9a83', 1390, 600]},
];
void [Glow, Rays, Flags, Pop, Recap, back, NAVY, RH, RY, ei, Ring];
