// "What Does This Grumpy Door Want?"  One scene per line of script.txt.
import React from 'react';
import {L, LE, Motes, Pic, Rays, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, sn, wd, type P, type Scene, type View} from '@kit';
import {Txt} from './text';
import {LONG, SHORT, long, longAt, openAt, short, shortAt, tied, zoyaAt} from './turns';
import {
  Arm, Broom, Cherry, Crane, DH, DW, Drips, Eyes, Flower, Frame, Halo, INK, IceCream, Iris, Jet, KEY, Kid, LD, Leaf, Mirror, NAVY, Paint, Paper, PART, Plan, Portrait, Puddle, Puff, Rug, SD, Set, Spoon, Steps, Tape, TapeCase, Twinkle, Umbrella,
  at, bump, dir, flowerAt, lin, popIn, slice, arc, type Act, type Dial, type Look,
} from './cast';

type T = {t: number};
const FX = 960, FY = 940; // the foot of the door in the hall
const FL: P = [612, 480], FR: P = [1308, 480]; // where the two brass flowers live
const DEV = 430, ZOYA = 1490, FLOOR = 1010;
const Air: React.FC<T & {n?: number}> = ({t, n = 24}) => <Motes t={t} n={n} c="#fff3bf" o={0.55} r={3.2} />;
/** a flower comes out at a, squirts at s, and goes back at b */
const outAt = (t: number, a: number, b: number) => pr(t, a, a + 0.35, back) * (1 - pr(t, b, b + 0.4, ei));
const chargeAt = (t: number, s: number) => cl((t - s + 0.42) / 0.38) * (t < s ? 1 : cl(1 - (t - s) / 0.12));
/** where somebody's face is */
const faceAt = (id: string, x: number, flip = false, lean = 0): P => at(id, x, FLOOR, ({ask: 340, front: 208, wet: 366, devstick: 219, zoyastick: 211} as Record<string, number>)[id], 270, {flip, lean});

/** the hall. Everything on it is pinned to the painting; the door's hands always follow turns.ts */
type HallP = T & {v: View; look?: Look; L?: Dial; S?: Dial; wiggleL?: number; wiggleS?: number; wave?: number; string?: number; shake?: number; heart?: number; fl?: number; fr?: number; cl?: number; cr?: number; see?: P; sad?: number; mirror?: React.ReactNode; behind?: React.ReactNode; children?: any; blur?: number; tilt?: number; broomLen?: number; broom?: boolean};
const Hall: React.FC<HallP> = ({t, v, look, L: Ld, S, wiggleL, wiggleS, wave = 0, string = 6, shake = 0, heart = 0, fl = 0, fr = 0, cl: c1 = 0, cr: c2 = 0, see = [0, 0], sad = 0, mirror, behind, children, blur = 0, tilt = 0, broomLen = 230, broom = tied(t)}) => {
  const q = openAt(t), dx = shake * Math.sin(t * 62) * 11;
  return (
    <Set id="hall" v={v} blur={blur}>
      <Mirror x={410} y={330} r={118}>{mirror ?? <g transform="translate(46 26) scale(0.165)"><Plan t={t} open={q} r={900} /></g>}</Mirror>
      <Portrait t={t} x={1500} y={330} />
      <g transform={`translate(${FX + dx} ${FY}) rotate(${shake * Math.sin(t * 47) * 0.7 + tilt})`}>
        <path d={`M-352 0H352L380 26H-380Z`} fill={INK} opacity={0.13} />
        {q > 0.001 && (
          <g>
            <clipPath id="gap"><rect x={-DW / 2} y={-DH} width={DW} height={DH + 4} /></clipPath>
            <g clipPath="url(#gap)"><Pic id="icekitchen_blur" x={-430} y={-810} w={1500} /><rect x={-DW / 2} y={-DH} width={40} height={DH + 4} fill={INK} opacity={0.14} />{behind}</g>
          </g>
        )}
        <Leaf t={t} open={q} long={longAt(t)} short={shortAt(t)} look={look} L={Ld} S={S} wiggleL={wiggleL} wiggleS={wiggleS} />
        <Frame t={t} heart={heart} />
        {/* in front of the frame: it sticks out over it */}
        {broom && <g transform={`translate(${SD[0]} ${SD[1]}) rotate(${shortAt(t) * 360 + (wiggleS || 0)})`}><Broom len={broomLen} wave={wave} string={string} /></g>}
        <Flower t={t} x={FL[0] - FX} y={FL[1] - FY} d={-1} out={fl} charge={c1} look={see} sad={sad} />
        <Flower t={t} x={FR[0] - FX} y={FR[1] - FY} d={1} out={fr} charge={c2} look={[-see[0], see[1]]} sad={sad} />
      </g>
      {children}
    </Set>
  );
};
const jetL = (b: P): [P, P] => [flowerAt(FL[0], FL[1], -1, 1), b], jetR = (b: P): [P, P] => [flowerAt(FR[0], FR[1], 1, 1), b];
const bored: Look = {lid: 0.5, brow: -0.5, smile: -0.7};

/* 0  This door will not open. It has a long hand, a short hand, and a very bad temper. And behind it, the mango ice cream is melting. What does it want? */
const S0: React.FC<T> = ({t}) => {
  const lo = wd(0, 'long') - 0.25, sh = wd(0, 'short') - 0.35, temper = wd(0, 'very') - 0.1, away = wd(0, 'temper') + 0.1, key = wd(0, 'behind') - 0.35, drip = wd(0, 'melting') - 0.1, what = wd(0, 'What') - 0.3;
  const kx = FX + KEY[0], ky = FY + KEY[1];
  const v = fly(t, [[0, 960, 400, 1.75], [lo - 0.35, 960, 395, 1.85], [lo + 0.35, 960, 730, 2.3], [sh - 0.05, 960, 730, 2.35], [sh + 0.5, 960, 260, 2.6], [temper, 960, 270, 2.65], [temper + 0.5, 960, 380, 2], [key - 0.1, 960, 385, 2.05], [key + 0.6, kx, ky, 9]], 0.6);
  const v2 = fly(t, [[what, 960, 400, 2], [what + 1, 960, 520, 1.22], [LE(0) + 0.8, 960, 520, 1.17]]);
  const p = pr(t, key + 0.35, key + 0.85, ei), q = pr(t, what, what + 0.45, ei);
  const look: Look = t < temper ? {lid: kf(t, [[0, 0.05], [0.35, 0.05], [0.8, 0.72]]), brow: -0.8, smile: -0.8, lx: kf(t, [[1.2, 0], [1.5, 0], [lo, 0], [lo + 0.3, 0.1]]), ly: t > lo && t < sh ? 0.8 : t >= sh ? -0.9 : 0.1}
    : {lid: kf(t, [[temper, 0.8], [away - 0.1, 0.8], [away + 0.25, 0.42]]), brow: kf(t, [[temper, -1.1], [away, -1.1], [away + 0.3, 0.1]]), smile: -0.8, lx: kf(t, [[away, 0], [away + 0.35, 1.1]]), ly: kf(t, [[away, 0.1], [away + 0.2, -0.9], [away + 0.4, -0.5]]), nose: 1.2 * bump(t, away - 0.35, away + 0.05) * Math.sin(t * 40)};
  const tw = (a: number) => (t > a && t < a + 0.6 ? Math.sin((t - a) * 32) * 9 * (1 - (t - a) / 0.6) : 0);
  return (
    <g>
      <Paint />
      {p < 1 && <Hall t={t} v={v} look={look} wiggleL={tw(lo + 0.25)} wiggleS={tw(sh + 0.35)} L={{glow: bump(t, lo + 0.1, lo + 1.1)}} S={{glow: bump(t, sh + 0.2, sh + 1.2)}} />}
      {p > 0 && t > key + 0.3 && <Puff t={t} a={away - 0.2} x={930} y={420} d={-1} />}
      <Iris x={960} y={540} p={p} c="#ffe28a">
        {q < 1 && (
          <Set id="icekitchen" v={fly(t, [[key, 420, 700, 1.75], [what + 0.5, 455, 745, 2]])} blur={1}>
            <Halo t={t} x={430} y={740} r={330} o={0.7} />
            <IceCream t={t} x={430} y={945} s={0.92} melt={kf(t, [[key, 0.1], [what, 0.7]], lin)} drip={cl((t - drip) / 0.5)} ly={0.3} />
            <Puddle t={t} x={495} y={946} p={0.34 * pr(t, drip + 0.4, drip + 0.9, eo)} w={200} />
          </Set>
        )}
        <Iris x={960} y={620} p={q} c="#8ff0e4">
          <Hall t={t} v={v2} look={{lid: 0.75, brow: kf(t, [[what + 0.6, -0.5], [what + 1, 1]]), smile: -0.5, lx: kf(t, [[what + 0.8, -0.7], [what + 1.1, 0]])}}>
            <Kid t={t} id="squeeze" x={DEV} y={FLOOR} mood="calm" lx={0.8} ly={-0.4} />
            <Kid t={t} id="front" x={ZOYA} y={FLOOR} mood="sly" lx={-0.8} ly={-0.2} flip seed={0.2} />
          </Hall>
        </Iris>
      </Iris>
      <Air t={t} />
    </g>
  );
};

/* the first squirt runs from the end of line 1 into line 2 */
const Please: React.FC<T & {v: View; more?: Partial<HallP>}> = ({t, v, more}) => {
  const no = wd(1, 'No'), hit = wd(1, 'Squirt'), ask = wd(1, 'Please') - 0.1, lean = kf(t, [[ask, 0], [ask + 0.3, 5], [no, 4], [hit, 4], [hit + 0.12, -9], [hit + 0.6, 1]]), f = faceAt('ask', DEV, false, lean), wet = t > hit + 0.1;
  const [a, b] = jetL(f);
  return (
    <Hall t={t} v={knock(v, t, no, 9, 0.35)} shake={0.7 * bump(t, no - 0.02, no + 0.4)} fl={outAt(t, hit - 0.75, hit + 1.15)} cl={chargeAt(t, hit)} see={[-0.8, 0.8]}
      look={{lid: kf(t, [[ask, 0.6], [no - 0.3, 0.75], [no + 0.2, 0.55], [hit + 0.3, 0.42]]), brow: t < no - 0.3 ? 0.5 : -0.8, smile: t > hit + 0.5 ? 0.25 : -0.7, lx: kf(t, [[no + 0.3, -0.95], [hit + 0.7, -0.95], [hit + 1, 0.05]]), ly: 0.45}} {...more}>
      <Kid t={t} id="ask" x={DEV} y={FLOOR} mood={wet ? 'happy2' : 'happy'} was="happy" since={hit} lx={0.7} ly={-0.3} lean={lean} />
      {wet && <Drips t={t} x={f[0] - 6} y={f[1] - 40} w={100} h={120} n={9} o={cl((t - hit - 0.4) * 4)} />}
      <Kid t={t} id="front" x={ZOYA} y={FLOOR} flip mood={wet ? 'laugh' : 'calm'} was="calm" since={hit + 0.15} lx={0.9} seed={0.2} />
      <Jet t={t} s={hit} a={a} b={b} />
    </Hall>
  );
};
const PLEASE = (t: number) => fly(t, [[wd(1, 'Please') - 0.5, 790, 590, 1.25], [wd(1, 'No'), 740, 580, 1.42], [wd(1, 'Squirt') + 0.7, 690, 590, 1.55], [wd(2, 'Turn') + 0.25, 700, 590, 1.55], [wd(2, 'both') + 0.35, 960, 500, 1.26], [wd(2, 'Then') - 0.1, 960, 500, 1.32], [wd(2, 'Then') + 0.65, 470, 335, 2.9], [LE(2) + 0.8, 460, 335, 3.1]]);

/* 1  Zoya and Dev's aunt is an inventor. Other people buy a lock. She built a door with opinions. "Please open," says Dev. "No." Squirt! */
const S1: React.FC<T> = ({t}) => {
  const aunt = wd(1, 'aunt') - 0.35, other = wd(1, 'Other') - 0.25, lock = wd(1, 'buy') - 0.05, she = wd(1, 'She') - 0.08, op = wd(1, 'opinions') - 0.1;
  const v = fly(t, [[L(1) - 0.4, 960, 540, 1.04], [aunt, 760, 520, 1.25], [aunt + 0.05, 760, 520, 1.25]]);
  const w = fly(t, [[other, 640, 700, 2.6], [lock + 0.3, 640, 730, 3.6], [she + 0.5, 640, 730, 3.7]]);
  const u = fly(t, [[aunt - 0.1, 1440, 360, 2.3], [other + 0.4, 1470, 345, 2.7]]);
  const p = pr(t, aunt - 0.1, aunt + 0.35, ei), q = pr(t, other - 0.1, other + 0.35, ei), r = pr(t, she, she + 0.45, ei), k = popIn(t, lock, 0.3);
  const late = t > wd(1, 'Please') - 0.5;
  return (
    <g>
      <Paint />
      {p < 1 && <Set id="house" v={v}>{[0, 1, 2].map((i) => { const c = (t * 0.5 + i / 3) % 1; return <circle key={i} cx={250 + 40 * c + 8 * sn(t, 2, i)} cy={75 - 110 * c} r={12 + 26 * c} fill="#fff" opacity={0.85 * (1 - c)} />; })}</Set>}
      <Iris x={860} y={600} p={p} c="#fff1cf">
        {q < 1 && <Hall t={t} v={u} look={bored}><Halo t={t} x={1500} y={330} r={260} o={0} /><Twinkle t={t} a={wd(1, 'inventor') - 0.1} x={1545} y={250} r={34} /></Hall>}
        <Iris x={960} y={560} p={q} c="#ffd98a">
          {r < 1 && (
            <Set id="house" v={w}>
              {/* what other people buy */}
              {k > 0 && <g transform={`translate(652 742) rotate(${Math.sin((t - lock) * 16) * 16 * Math.exp(-(t - lock) * 4)}) scale(${0.62 * k})`} strokeLinejoin="round"><path d="M-22 0V-26A22 22 0 0 1 22 -26V0" fill="none" stroke={INK} strokeWidth={18} /><path d="M-22 0V-26A22 22 0 0 1 22 -26V0" fill="none" stroke="#d3e2ec" strokeWidth={9} /><rect x={-38} y={-6} width={76} height={62} rx={12} fill="url(#gBrass)" stroke={INK} strokeWidth={5} /><path d="M0 14A8 8 0 0 1 5 28L8 42H-8L-5 28A8 8 0 0 1 0 14Z" fill={INK} /><path d="M-26 6H6" stroke="#fffbe0" strokeWidth={5} strokeLinecap="round" /></g>}
              <Twinkle t={t} a={lock + 0.15} x={675} y={740} r={16} />
            </Set>
          )}
          <Iris x={960} y={600} p={r} c="#8ff0e4">
            {late ? <Please t={t} v={PLEASE(t)} /> : (
              <Hall t={t} v={fly(t, [[she, 960, 520, 1.55], [she + 1, 960, 540, 1.1], [wd(1, 'Please') - 0.5, 790, 590, 1.25]])} tilt={1.2 * bump(t, op, op + 0.7)} look={{lid: kf(t, [[op - 0.3, 0.5], [op, 0.95], [op + 0.5, 0.6]]), brow: kf(t, [[op - 0.2, -0.4], [op + 0.1, 1], [op + 0.6, 0.5]]), smile: -0.6, lx: kf(t, [[she, 0.9], [op, 0], [op + 0.6, -0.9]]), ly: kf(t, [[op, 0], [op + 0.6, 0.45]])}}>
                <Kid t={t} id="ask" x={DEV} y={FLOOR} mood="happy" lx={0.7} ly={-0.3} /><Kid t={t} id="front" x={ZOYA} y={FLOOR} flip mood="calm" lx={0.9} seed={0.2} />
              </Hall>
            )}
          </Iris>
        </Iris>
      </Iris>
      <Air t={t} />
    </g>
  );
};

/* 2  "Turn both my hands by the same amount," says the door. "Then I will open by that much too." */
const S2: React.FC<T> = ({t}) => {
  const both = wd(2, 'both') + 0.25, same = wd(2, 'same') - 0.1, then = wd(2, 'Then') + 0.4, much = wd(2, 'that') - 0.3;
  const g = pr(t, both, both + 0.3) * (1 - pr(t, then - 0.4, then)), tw = Math.sin((t - both) * 16) * 6 * g * cl(1 - (t - both) / 1.6);
  const look: Partial<HallP> = t < wd(1, 'Squirt') + 0.8 ? {} : {look: {lid: 0.72, brow: kf(t, [[same, -0.3], [same + 0.3, 0.7]]), smile: -0.2, lx: t > then - 0.1 ? -1 : 0, ly: t > then ? -0.2 : kf(t, [[both - 0.2, 0], [both, 0.7], [same - 0.3, 0.7], [same, 0]])}};
  const sweep = pr(t, much, much + 0.9);
  return (
    <g>
      <Paint />
      <Please t={t} v={PLEASE(t)} more={{...look, L: {glow: g}, S: {glow: g}, wiggleL: tw, wiggleS: tw, mirror: <g transform="translate(46 26) scale(0.165)"><Plan t={t} open={0} r={900} bold={2.6} path={0.125 * sweep} ghost={0.125 * sweep} eyes={[0, 0]} /></g>}} />
      <Air t={t} />
    </g>
  );
};

/* 3  Easy! Dev turns the long hand, and measures how far its tip went. Then he turns the short hand, until its tip goes just as far. The tape says yes. "No." Squirt! */
const TAPE = (LONG * 2 * Math.PI) / 8; // the way the long tip went; the same as half a circle of the short one
const Argue: React.FC<T & {v: View; more?: Partial<HallP>}> = ({t, v, more}) => {
  const yes = wd(3, 'yes') - 0.15, no = wd(3, 'No'), hit = wd(3, 'Squirt'), id = t > hit + 0.12 ? 'wet' : 'ask', lean = kf(t, [[yes - 0.3, 0], [yes, 5], [hit, 4], [hit + 0.12, -8], [hit + 0.5, 0]]), f = faceAt(id, DEV, false, lean), [a, b] = jetL(f);
  const nod = t > yes - 0.45 && t < no ? 26 * Math.max(0, Math.sin((t - yes + 0.45) * 11)) : 0;
  return (
    <Hall t={t} v={knock(v, t, no, 20, 0.5)} shake={1.5 * bump(t, no - 0.03, no + 0.5)} fl={outAt(t, hit - 0.55, hit + 0.9)} cl={chargeAt(t, hit)} see={[-0.9, 0.9]} L={{trail: 1}} S={{trail: 1}}
      look={{lid: kf(t, [[yes, 0.55], [yes + 0.4, 0.8], [no, 0.95], [no + 0.6, 0.45]]), brow: t < no - 0.2 ? 0.2 : -1.1, smile: -0.9, lx: kf(t, [[yes - 0.3, -0.5], [yes, -1]]), ly: 0.6}} {...more}>
      <Steps x={672} y={992} h={250} />
      <TapeCase t={t} x={672} y={700} s={1.05} nod={nod} happy={t > no ? -0.7 : 1} lx={t > yes + 0.5 ? 0.9 : t > no ? -0.7 : 0} ly={t > no ? -0.3 : 0} />
      <Kid t={t} id={id} x={DEV} y={FLOOR} mood={t > hit + 0.1 ? 'worry' : 'happy'} was={t > hit + 0.1 ? 'shock' : 'happy'} since={hit + 0.6} lx={0.7} lean={lean} />
      {t > hit + 0.3 && <Drips t={t} x={DEV} y={600} w={130} h={330} n={10} />}
      <Kid t={t} id="front" x={ZOYA} y={FLOOR} flip mood={t > hit ? 'worry' : 'happy2'} was="happy2" since={hit} lx={0.9} seed={0.2} />
      <Jet t={t} s={hit} a={a} b={b} />
    </Hall>
  );
};
const ARGUE = (t: number) => fly(t, [[wd(3, 'The', 3) - 0.3, 760, 560, 1.5], [wd(3, 'yes'), 770, 570, 1.45], [wd(3, 'No') + 0.2, 800, 550, 1.3], [L(4) + 0.4, 780, 560, 1.34]]);
const S3: React.FC<T> = ({t}) => {
  const m = wd(3, 'measures') - 0.2, then = wd(3, 'Then') - 0.2, d = wd(3, 'The', 3) - 0.35;
  const x = 1128, y = 1016, lp = pr(t, long.a(), long.b()), lean = mix(-6.2, 6.8, lp), dip = 0.09 * lp;
  const v = fly(t, [[L(3) - 0.4, 1040, 640, 1.35], [long.a() - 0.1, 1030, 680, 1.75], [long.b(), 1030, 700, 1.85], [m + 0.5, 1035, 720, 2.35], [then + 0.4, 1035, 720, 2.45]]);
  const w = fly(t, [[then, 975, 262, 2.7], [short.a(), 965, 250, 3], [short.b(), 965, 245, 3.25], [d + 0.4, 965, 245, 3.3]]);
  const roll = pr(t, m + 0.15, wd(3, 'went') - 0.05), p = pr(t, then, then + 0.42, ei), q = pr(t, d, d + 0.42, ei);
  const sq = shortAt(t), wrap = sq * 2 * Math.PI * SHORT, [cx, cy] = dir((roll) / 8, LONG + 34);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Hall t={t} v={v} look={{lid: 0.55, brow: 0.3, smile: -0.4, lx: 0.4, ly: 1}} L={{trail: 1}}>
          {roll > 0 && <g transform={`translate(${FX} ${FY + LD[1] - LONG})`}><Tape len={Math.max(1, TAPE * roll)} r={LONG} w={17} /></g>}
          <Kid t={t} id="tape" x={x} y={y} flip mood={t > m ? 'happy' : 'happy2'} was="happy2" since={m} lx={-0.9} ly={0.1} lean={lean} dip={dip} />
          {roll > 0 && <TapeCase t={t} x={FX + cx} y={FY + LD[1] + cy} s={0.42} a={(roll / 8) * 360} lx={0.6} happy={1} />}
        </Hall>
      )}
      <Iris x={960} y={500} p={p} c="#ffe28a">
        {q < 1 && (
          <Hall t={t} v={w} look={{lid: 0.7, brow: -0.2, smile: -0.4, lx: -0.8, ly: -0.8}} S={{trail: 1}} L={{trail: 1}}>
            <Steps x={835} y={985} h={411} />
            <g transform={`translate(${FX + SD[0]} ${FY + SD[1] - SHORT})`}><Tape len={TAPE} r={SHORT} w={9} wrap={wrap} /></g>
            <Kid t={t} id="tape" x={835} y={574} mood={t > short.b() ? 'happy' : 'happy2'} was="happy2" since={short.b()} lx={0.9} ly={0.1} shade={0} lean={kf(t, [[short.a() - 0.3, -1], [short.a() + 0.35, 2.4], [short.a() + 0.8, -3]])} />
            <Twinkle t={t} a={short.b()} x={FX} y={FY + SD[1] + SHORT} r={16} />
          </Hall>
        )}
        <Iris x={960} y={520} p={q} c="#ffd98a"><Argue t={t} v={ARGUE(t)} /></Iris>
      </Iris>
      <Air t={t} />
    </g>
  );
};

/* 4  So Zoya ties a broom to the short hand. "Now I have a broom," says the door. "Still no." Squirt! Squirt! */
const Twice: React.FC<T & {v: View}> = ({t, v}) => {
  const a = wd(4, 'Squirt'), b = wd(4, 'Squirt', 2), dl = kf(t, [[a, 2], [a + 0.12, -8], [a + 0.6, 0]]), zl = kf(t, [[b, 0], [b + 0.12, 8], [b + 0.6, 0]]), [a0, a1] = jetL(faceAt('wet', DEV, false, dl)), zf = faceAt('front', ZOYA, true, zl), [b0, b1] = jetR(zf);
  return (
    <Hall t={t} v={knock(knock(v, t, a, 7), t, b, 7)} fl={outAt(t, a - 0.75, b + 0.8)} fr={outAt(t, a - 0.6, b + 1)} cl={chargeAt(t, a)} cr={chargeAt(t, b)} see={[-0.8, 0.8]} L={{trail: 1}} S={{trail: 1}} look={{lid: 0.5, brow: -0.6, smile: t > b + 0.3 ? 0.2 : -0.6, lx: kf(t, [[a - 0.2, 0], [a, -1], [b - 0.15, -1], [b + 0.05, 1], [b + 0.7, 0]]), ly: 0.3}}>
      <Kid t={t} id="wet" x={DEV} y={FLOOR} mood={t > a ? 'shock' : 'worry'} was={t > a ? 'worry' : undefined} since={a + 0.05} lx={0.6} lean={dl} />
      <Drips t={t} x={DEV} y={600} w={130} h={330} n={10} />
      <Kid t={t} id="front" x={ZOYA} y={FLOOR} flip mood={t > b + 0.05 ? 'sour' : t > a ? 'laugh' : 'calm'} was={t > b + 0.05 ? 'laugh' : 'calm'} since={t > b + 0.05 ? b + 0.05 : a + 0.05} lx={0.9} seed={0.2} lean={zl} />
      {t > b + 0.3 && <Drips t={t} x={ZOYA} y={590} w={110} h={300} n={9} />}
      <Jet t={t} s={a} a={a0} b={a1} /><Jet t={t} s={b} a={b0} b={b1} />
    </Hall>
  );
};
const TWICE = (t: number) => fly(t, [[wd(4, 'Squirt') - 1, 960, 540, 1.12], [LE(4), 960, 560, 1.08], [wd(5, 'Look') + 0.1, 960, 560, 1.08], [wd(5, 'down') + 0.35, 962, 960, 2.5], [wd(5, 'Zoya'), 962, 965, 2.56]]);
const S4: React.FC<T> = ({t}) => {
  const tie = wd(4, 'Zoya') - 0.1, br = wd(4, 'broom') - 0.55, st = wd(4, 'the') - 0.25, now = wd(4, 'Now') - 0.3, sweep = wd(4, 'broom', 2) - 0.25, calm = wd(4, 'door') + 0.1, two = wd(4, 'Squirt') - 0.95;
  const p = pr(t, tie, tie + 0.4, ei), up = pr(t, br, br + 0.45, back), [hx, hy] = [850, 634];
  const sw = t > sweep && t < sweep + 0.95 ? Math.sin((t - sweep) * 15) * 1.1 : 0, tick = bump(t, sweep + 0.1, sweep + 0.8);
  const sneeze = kf(t, [[sweep + 0.75, 0], [calm - 0.1, 1], [calm + 0.12, 1], [calm + 0.3, 0]]);
  return (
    <g>
      <Paint />
      {p < 1 && <Argue t={t} v={ARGUE(t)} />}
      {p > 0 && t < now && (
        <Iris x={960} y={480} p={p} c="#ffd98a">
          <Hall t={t} v={fly(t, [[tie, 970, 330, 1.9], [now, 965, 320, 2.25]])} broom={t > br} broomLen={mix(20, 230, up)} string={6 * pr(t, st, wd(4, 'hand') + 0.1, lin)} look={{lid: 0.7, brow: 0.4, smile: -0.5, lx: 0.1, ly: 0.9, cross: 0.4 * up}} S={{trail: 1}} L={{trail: 1}}>
            <Steps x={hx} y={985} h={985 - hy} />
            <Kid t={t} id="reach" x={hx} y={hy} mood="sly" lx={0.9} ly={-0.4} seed={0.2} shade={0} lean={1.5 * Math.sin((t - st) * 9) * pr(t, st, st + 0.2)} />
          </Hall>
        </Iris>
      )}
      {t >= now && t < two && (
        <Hall t={t} v={fly(t, [[now, 960, 350, 1.9], [sweep, 960, 390, 2.25], [calm, 960, 395, 2.7], [calm + 0.35, 960, 395, 2.35], [two, 960, 395, 2.3]])} wave={sw} S={{trail: 1}} L={{trail: 1}}
          look={{lid: t > calm + 0.2 ? 0.5 : mix(0.65, 0.12, Math.max(sneeze, 0.4 * tick)), brow: t > calm + 0.2 ? -0.3 : 0.2 + sneeze * 0.9, smile: -0.6, mouth: sneeze * 0.95, nose: tick * Math.sin(t * 34) * 1.2 + sneeze * 0.8, cross: t > calm + 0.2 ? 0 : tick, ly: t > calm + 0.2 ? 0 : 0.3}}>
          <Puff t={t} a={sweep + 0.25} x={985} y={492} s={0.8} /><Puff t={t} a={sweep + 0.45} x={935} y={492} d={-1} s={0.8} />
        </Hall>
      )}
      {t >= two && <Twice t={t} v={TWICE(t)} />}
      <Air t={t} />
    </g>
  );
};

/* Zoya turns on her round rug: four poses, changed while the rug turns. She faces the door when we see her back. */
const RUG: P = [1190, 1004];
const pose = (q: number): [string, boolean, number] => { const p = ((q % 1) + 1) % 1, i = Math.floor(p * 4 + 0.5) % 4, off = Math.abs(p * 4 + 0.5 - Math.floor(p * 4 + 0.5) - 0.5) * 2; return [['back', 'side', 'front', 'side'][i], i === 3, 1 - 0.16 * off * off]; };
const Turning: React.FC<T & {v: View; q: number; ring: number; glow?: number; look: Look; heart?: number; mood?: Act['mood']; children?: any; puff?: number}> = ({t, v, q, ring, glow = 0, look, heart, mood = 'sour', children, puff = 0}) => {
  const [id, flip, wide] = pose(q);
  return (
    <Hall t={t} v={v} look={look} heart={heart} L={{trail: 1}} S={{trail: 1}}>
      <Puddle t={t} x={830} y={938} p={kf(t, [[wd(5, 'Something') - 0.3, 0], [wd(5, 'out') + 0.5, 0.75], [LE(6), 1]])} w={190} />
      <Cherry t={t} x={kf(t, [[wd(5, 'yellow'), 800], [wd(5, 'out') + 0.4, 885], [LE(6), 760]])} y={962} s={0.62 * popIn(t, wd(5, 'yellow') - 0.05)} />
      <Kid t={t} id="wet" x={560} y={FLOOR} mood={t > wd(6, 'faces') ? 'happy2' : 'worry'} was="worry" since={wd(6, 'faces')} lx={0.9} />
      <Rug t={t} x={RUG[0]} y={RUG[1]} q={q} ring={ring} glow={glow} />
      <Kid t={t} id={id} x={RUG[0]} y={RUG[1]} flip={flip} wide={wide} mood={mood} seed={0.2} dip={0.012 * Math.abs(Math.sin(t * 9)) * puff} shade={0.16} />
      {children}
    </Hall>
  );
};
const TURN = (t: number) => fly(t, [[wd(5, 'Zoya') - 0.3, 1050, 690, 1.45], [wd(5, 'back'), 1080, 680, 1.38], [wd(5, 'last') - 0.2, 1040, 624, 1.2], [wd(5, 'half'), 1050, 628, 1.22], [L(6), 1040, 628, 1.22], [wd(6, 'full'), 1050, 632, 1.24], [wd(6, 'Lovely') - 0.6, 1040, 632, 1.24], [wd(6, 'Lovely') - 0.05, 960, 330, 1.62], [wd(6, 'But') - 0.25, 960, 330, 1.68], [wd(6, 'nowhere') - 0.2, 1190, 768, 1.74], [wd(6, 'She', 3) - 0.25, 1190, 766, 1.8], [wd(6, 'only') + 0.1, 1080, 652, 1.3]]);

/* 5  Look down there! Something yellow is creeping out. Zoya has had enough. She turns her back on the door. "At last," it says. "A half turn." */
const S5: React.FC<T> = ({t}) => {
  const z = wd(5, 'Zoya') - 0.3, p = pr(t, z, z + 0.4, ei), q = zoyaAt(t), last = wd(5, 'At') - 0.1, half = wd(5, 'half') - 0.1;
  return (
    <g>
      <Paint />
      {p < 1 && (t < wd(5, 'down') ? <Twice t={t} v={TWICE(t)} /> : (
        <Hall t={t} v={TWICE(t)} look={bored} L={{trail: 1}} S={{trail: 1}}>
          <Puddle t={t} x={890} y={938} p={kf(t, [[wd(5, 'down') + 0.1, 0], [wd(5, 'Something') - 0.2, 0.2], [wd(5, 'creeping'), 0.5], [wd(5, 'out') + 0.6, 0.95]])} w={250} />
          <Cherry t={t} x={kf(t, [[wd(5, 'yellow') - 0.2, 872], [z + 0.4, 1000]], lin)} y={mix(945, 968, pr(t, wd(5, 'yellow') - 0.2, wd(5, 'creeping')))} s={0.85 * popIn(t, wd(5, 'yellow') - 0.2, 0.5)} />
          <Kid t={t} id="wet" x={DEV} y={FLOOR} mood="worry" /><Kid t={t} id="front" x={ZOYA} y={FLOOR} flip mood="sour" seed={0.2} />
        </Hall>
      ))}
      <Iris x={960} y={560} p={p} c="#ffd98a">
        <Turning t={t} v={TURN(t)} q={q} ring={q} glow={bump(t, half, half + 0.9)} puff={t < wd(5, 'She') ? 1 : 0} look={{lid: kf(t, [[last - 0.3, 0.45], [last + 0.1, 1]]), brow: kf(t, [[last - 0.3, -0.5], [last + 0.1, 1]]), smile: kf(t, [[last - 0.2, -0.6], [last + 0.3, 0.45]]), lx: 0.6, ly: 0.8}}>
          {[0, 0.45].map((d) => <g key={d}><Puff t={t} a={wd(5, 'had') + d} x={RUG[0] + 40} y={610} s={0.7} /><Puff t={t} a={wd(5, 'had') + d} x={RUG[0] - 40} y={610} d={-1} s={0.7} /></g>)}
        </Turning>
      </Iris>
      <Air t={t} />
    </g>
  );
};

/* 6  She keeps turning, until she faces it again. "And that is a full turn. Lovely." But Zoya went nowhere. She only turned. */
const S6: React.FC<T> = ({t}) => {
  const full = wd(6, 'full') - 0.1, love = wd(6, 'Lovely') - 0.2, but = wd(6, 'But') + 0.1, on = wd(6, 'only') - 0.25, more = pr(t, on, on + 1.05, eio), q = zoyaAt(t) + more;
  const warm = pr(t, love, love + 0.4) * (1 - pr(t, but + 0.2, but + 0.8));
  return (
    <g>
      <Paint />
      <Turning t={t} v={TURN(t)} q={q} ring={more > 0 ? Math.max(0.004, more) : zoyaAt(t)} glow={bump(t, full, full + 0.9) + 0.6 * bump(t, on + 0.8, on + 1.5)} heart={popIn(t, love, 0.4) * (1 - 0.6 * pr(t, but + 1, but + 1.8))} mood="happy2"
        look={{lid: 0.95, brow: 0.9, smile: mix(0.45, 1, warm), lx: 0.6, ly: 0.8, happy: warm, mouth: 0.25 * warm}}>
        {warm > 0 && [0, 1, 2, 3, 4].map((i) => { const k = (t - love - i * 0.22) / 1.6; return k > 0 && k < 1 && <path key={i} d="M0 22C-34 0 -26 -24 -11 -22C-4 -21 0 -14 0 -10C0 -14 4 -21 11 -22C26 -24 34 0 0 22Z" transform={`translate(${780 + i * 90 + 18 * sn(t, 1.2, i * 0.3)} ${330 - k * 230}) scale(${(0.6 + 0.15 * (i % 3)) * Math.sin(k * 3.14)})`} fill="#ff6f91" stroke={INK} strokeWidth={5} />; })}
      </Turning>
      <Sparks t={t} n={8} x={500} y={200} w={900} h={600} c="#fffbe0" r={13} />
      <Air t={t} n={34} />
    </g>
  );
};

/* 7  So do not ask how far the tip went. Ask how much of a full turn the hand made. An angle is an amount of turn. */
const S7: React.FC<T> = ({t}) => {
  const off = wd(7, 'went') - 0.05, ask = wd(7, 'Ask', 2) - 0.2, a = wd(7, 'much') - 0.1, b = wd(7, 'the', 2) - 0.05, an = wd(7, 'An') - 0.4, am = wd(7, 'amount') - 0.1;
  const v = fly(t, [[L(7) - 0.4, 990, 760, 1.98], [ask, 990, 768, 2.06], [b - 0.1, 975, 768, 2.12], [b + 0.45, 965, 255, 3.3], [an, 965, 255, 3.4], [an + 0.8, 960, 500, 1.24], [LE(7) + 0.7, 960, 500, 1.3]]);
  const fall = Math.max(0, t - off), trail = 1 - pr(t, off, off + 0.6), re = t > am ? pr(t, am, wd(7, 'turn', 2) + 0.1) : 1, [cx, cy] = dir(1 / 8, LONG + 38), drop = Math.min(230 - cy, 900 * fall * fall);
  return (
    <g>
      <Paint />
      <Hall t={t} v={v} L={{trail, part: t > am ? re : pr(t, a, a + 1)}} S={{trail, part: t > am ? re : pr(t, b + 0.2, b + 0.9)}} look={{lid: 0.85, brow: 0.6, smile: 0.2, lx: t > an ? 0 : 0.2, ly: t > b && t < an ? -1 : t > an ? 0 : 0.9}}>
        {trail > 0 && <g transform={`translate(${FX} ${FY + LD[1] - LONG + 500 * fall * fall}) rotate(${fall * 50})`} opacity={cl(1.4 - fall * 1.6)}><Tape len={TAPE} r={LONG} w={17} /></g>}
        <TapeCase t={t} x={FX + cx + 90 * cl(fall * 1.4) + 14} y={FY + LD[1] + cy + drop - Math.abs(Math.sin(fall * 9)) * 40 * Math.exp(-fall * 3) * (fall > 0.55 ? 1 : 0)} s={0.62} a={45 * (1 - cl(fall * 2)) + 360 * pr(t, off, off + 0.6)} happy={t > off ? -1 : 0.6} ly={-0.6} lx={-0.4} />
      </Hall>
      <Air t={t} />
    </g>
  );
};

/* 8  So they fold a paper circle in half, and again, and again. Eight equal parts. Each one is one-eighth of a full turn. */
const Folding: React.FC<{r: number; f: [number, number, number]}> = ({r, f}) => {
  const c = (x: number) => Math.cos(Math.PI * x), face = '#fffdf3', bk = '#ffe3b8', S = {stroke: INK, strokeWidth: 6, strokeLinejoin: 'round' as const};
  const crease = <g stroke="#b9a377" strokeWidth={4} strokeDasharray="16 10"><path d={`M0 0V${-r}`} opacity={f[1] > 0 ? 0 : 1} /></g>;
  if (f[1] <= 0) return <g>{<path d={slice(r, 0.5, 1)} fill={face} {...S} />}<g transform={`scale(${c(f[0])} 1)`}><path d={slice(r, 0, 0.5)} fill={f[0] > 0.5 ? bk : face} {...S} /></g>{crease}</g>;
  if (f[2] <= 0) return <g><path d={slice(r, 0.75, 1)} fill={bk} {...S} /><g transform={`scale(1 ${c(f[1])})`}><path d={slice(r, 0.5, 0.75)} fill={f[1] > 0.5 ? face : bk} {...S} /></g></g>;
  return <g><path d={slice(r, 0.875, 1)} fill={face} {...S} /><g transform={`rotate(-45) scale(${c(f[2])} 1) rotate(45)`}><path d={slice(r, 0.75, 0.875)} fill={f[2] > 0.5 ? bk : face} {...S} /></g></g>;
};
const S8: React.FC<T> = ({t}) => {
  const a = wd(8, 'half') - 0.45, b = wd(8, 'again') - 0.3, c = wd(8, 'again', 2) - 0.3, un = wd(8, 'Eight') - 0.4, eq = wd(8, 'equal') - 0.05, one = wd(8, 'Each') + 0.1, r = 330;
  const u = 1 - pr(t, un, un + 0.45, eio), f: [number, number, number] = [Math.min(pr(t, a, a + 0.5), cl(u * 3)), Math.min(pr(t, b, b + 0.45), cl(u * 3 - 1)), Math.min(pr(t, c, c + 0.45), cl(u * 3 - 2))];
  const n = f[0] + f[1] + f[2], lit = t < eq ? 0 : cl((t - eq) / 0.15, 0, 8), solo = pr(t, one + 0.2, one + 0.7), pop = popIn(t, wd(8, 'one-eighth') - 0.1, 0.4);
  const X = 960 + 30 * f[0] - 100 * f[2], Y = 520 + 90 * f[1], k = 1 + 0.1 * n + 0.02 * sn(t, 2.6);
  const ex = cl((X - 960) / 80 + 0.4 * sn(t, 0.9), -1, 1);
  return (
    <g>
      <Paint />
      <Hall t={t} v={fly(t, [[L(8) - 0.4, 960, 470, 1.2], [LE(8) + 0.7, 960, 480, 1.32]])} blur={1} look={{lid: 0.9, brow: kf(t, [[a, 0.2], [un, 0.4], [un + 0.4, 1]]), smile: 0.2, lx: ex, ly: 0.5}} />
      <Halo t={t} x={960} y={530} r={620} o={0.5} rays={false} />
      <Kid t={t} id="reach" x={360} y={1240} gh={920} mood={t > un ? 'happy' : 'happy2'} was="happy2" since={un} lx={0.9} ly={0} seed={0.2} lean={kf(t, [[a - 0.3, 0], [a, 3], [b, 0], [b + 0.2, 3], [c, 0], [c + 0.2, 3], [un, 4], [un + 0.4, -2]])} />
      <Kid t={t} id="ask" x={1560} y={1240} gh={920} flip mood={t > un ? 'happy' : 'happy2'} was="happy2" since={un + 0.1} lx={-0.9} ly={-0.1} lean={kf(t, [[b, 0], [b + 0.3, -3], [un, -3], [un + 0.4, 1]])} />
      <g transform={`translate(${X} ${Y}) scale(${k * popIn(t, L(8) - 0.25, 0.45)}) rotate(${2 * sn(t, 3.1)})`}>
        {n < 0.001 && <circle cx={8} cy={16} r={r} fill={INK} opacity={0.16} />}
        {n > 0.001 ? <Folding r={r} f={f} /> : t < un ? <Paper r={r} creases={0} /> : <g><Paper r={r} lit={1} frac={pop} /><Paper r={r} lit={lit} o={1 - solo} /></g>}
      </g>
      {lit > 0 && lit < 8 && (() => { const [x, y] = dir((Math.floor(lit) + 0.5) / 8, r * 0.7); return <circle cx={X + x} cy={Y + y} r={30 * (lit % 1)} fill="#fff" opacity={1 - (lit % 1)} />; })()}
      <Air t={t} />
    </g>
  );
};

/* 9  The long hand made one-eighth. The short hand made four-eighths! That is a half turn. And the broom changed nothing. */
const S9: React.FC<T> = ({t}) => {
  const one = wd(9, 'one-eighth') - 0.15, go = wd(9, 'The', 2) + 0.08, four = wd(9, 'made', 2) - 0.05, half = wd(9, 'half') - 0.15, br = wd(9, 'And') - 0.25, no = wd(9, 'nothing') - 0.15;
  const v = fly(t, [[L(9) - 0.4, 960, 735, 1.95], [one, 960, 735, 2.25], [go, 960, 735, 2.3], [go + 0.55, 960, 222, 4.6], [br, 960, 222, 4.9], [br + 0.6, 960, 320, 2.2], [LE(9) + 0.7, 960, 325, 2.3]]);
  const n = t < four ? 0 : cl((t - four) / 0.2, 0, 4), slide = 1 - pr(t, L(9) - 0.2, L(9) + 0.35, back);
  return (
    <g>
      <Paint />
      <Hall t={t} v={v} L={{paper: pr(t, one, one + 0.25), papero: 1 - cl(slide)}} S={{paper: n, papero: pr(t, go + 0.1, go + 0.5), glow: 0.5 * bump(t, half, half + 0.9)}} wiggleS={0} wave={0.35 * Math.sin((t - no) * 14) * bump(t, no - 0.1, no + 0.7)}
        look={{lid: t > br ? 0.6 : 0.9, brow: t > br ? 0.1 : 0.7, smile: t > br ? 0.35 : 0, lx: 0, ly: t < go ? 1 : t < br ? -1 : 0.1, cross: t > br && t < no + 0.4 ? 0.6 : 0}}>
        {pr(t, one + 0.1, one + 0.4) > 0 && t < go + 0.6 && <g transform={`translate(${FX} ${FY + LD[1]})`}><FracIn s={32 * popIn(t, one + 0.1, 0.35) * (1 - pr(t, go - 0.12, go + 0.1, ei))} /></g>}
        {t > half && t < br + 0.3 && <g transform={`translate(${FX} ${FY + SD[1]})`}><path d={arc(SHORT + 3, 0, 0.5 * pr(t, half, half + 0.45))} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" /><path d={arc(SHORT + 3, 0, 0.5 * pr(t, half, half + 0.45))} fill="none" stroke="#ffb52e" strokeWidth={2.6} strokeLinecap="round" /></g>}
      </Hall>
      {slide > 0.01 && <g transform={`translate(${mix(960, 960, slide)} ${mix(560, 520, slide)})`} opacity={cl(slide * 1.6)}><Paper r={330} lit={1} frac={1} /></g>}
      <Air t={t} />
    </g>
  );
};
const FracIn: React.FC<{s: number}> = ({s}) => { const [x, y] = dir(1 / 16, LONG * 0.66); return s <= 0 ? null : <FracG x={x} y={y} s={s} />; };
const FracG: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y})`} data-word="1/8"><Txt x={0} y={-s * 0.2} s={s}>1</Txt><rect x={-s * 0.42} y={-s * 0.07} width={s * 0.84} height={s * 0.12} rx={s * 0.05} fill="#fff" /><Txt x={0} y={s * 0.88} s={s}>8</Txt></g>
);

/* 10  So back comes the short hand, to one-eighth. The same turn, so the same angle. Longer arms do not make a bigger angle. Umbrellas up! */
const UMB = {dev: [219, 461], zoya: [211, 512]} as Record<string, [number, number]>;
const Ready: React.FC<T & {v: View}> = ({t, v}) => {
  const a = wd(10, 'Umbrellas') + 0.05, up = wd(10, 'up') - 0.05, click = wd(11, 'Click'), low = click + 0.75, q = openAt(t);
  const od = popIn(t, a, 0.3) * (1 - pr(t, low, low + 1)), oz = popIn(t, up, 0.3) * (1 - pr(t, low + 0.25, low + 1.3)), tense = pr(t, up, up + 0.3) * (1 - pr(t, low - 0.2, low + 0.5));
  const out = pr(t, a + 0.15, a + 0.9, eio) * (1 - pr(t, low + 0.5, low + 1.1)), shrug = pr(t, click + 0.45, click + 0.75);
  const dl = -2 * tense, zl = 2 * tense, dD = at('devstick', DEV, FLOOR, ...UMB.dev, {lean: dl, dip: 0.05 * tense}), zD = at('zoyastick', ZOYA, FLOOR, ...UMB.zoya, {flip: true, lean: zl, dip: 0.05 * tense});
  const drop = Math.max(0, t - click), fallen = Math.min(1, drop / 0.42), bx = mix(FX, 1190, fallen), by = mix(FY + SD[1], 1000, fallen * fallen);
  return (
    <Hall t={t} v={knock(v, t, click, 6, 0.3)} fl={out} fr={out} cl={0.5 * bump(t, click - 0.5, click + 0.2)} cr={0.5 * bump(t, click - 0.5, click + 0.2)} see={shrug > 0.5 ? [0.9, 0] : [-0.9, 0.5]} sad={shrug} tilt={0}
      look={{lid: kf(t, [[a, 0.7], [click, 0.7], [click + 0.2, 1]]), brow: kf(t, [[click, -0.3], [click + 0.3, 0.9]]), smile: kf(t, [[click, -0.3], [click + 0.4, 0.5]]), lx: 0.7 * Math.sin(t * 1.9), ly: 0.2}}>
      <Kid t={t} id="devstick" x={DEV} y={FLOOR} mood={t > low + 0.3 ? 'happy' : t > click - 0.1 ? 'worry' : 'sly'} was={t > low + 0.3 ? 'worry' : 'sly'} since={t > low + 0.3 ? low + 0.3 : click - 0.1} lx={0.9} ly={-0.3} lean={dl} dip={0.05 * tense} />
      <Kid t={t} id="zoyastick" x={ZOYA} y={FLOOR} flip mood={t > low + 0.5 ? 'happy' : t > click - 0.1 ? 'worry' : 'sly'} was={t > low + 0.5 ? 'worry' : 'sly'} since={t > low + 0.5 ? low + 0.5 : click - 0.1} lx={-0.9} ly={-0.3} lean={zl} dip={0.05 * tense} seed={0.2} />
      <Umbrella t={t} x={dD[0]} y={dD[1]} open={od} a={mix(46, 42, cl(od))} s={1.2} c={['#ffb52e', '#fff3d3']} />
      <Umbrella t={t} x={zD[0]} y={zD[1]} open={oz} a={mix(-46, -42, cl(oz))} s={1.2} c={['#ff7d5c', '#ffe9f0']} />
      {t > click && <g transform={`translate(${bx} ${by}) rotate(${mix(45, 82, fallen) + (fallen >= 1 ? 6 * Math.exp(-(drop - 0.42) * 6) * Math.sin(drop * 30) : 0)})`}><Broom len={230} string={0} /></g>}
      {q > 0 && <Rays x={760} y={600} n={10} r={500} c="#fffbe0" o={0.12 * bump(t, click + 1.2, click + 3)} a={t * 8} />}
    </Hall>
  );
};
const READY = (t: number) => fly(t, [[wd(10, 'Umbrellas') - 0.4, 960, 560, 1.06], [wd(11, 'Click') - 0.1, 960, 575, 1.16], [wd(11, 'The'), 960, 570, 1.18], [wd(11, 'by') + 0.7, 900, 560, 1.3], [wd(11, 'Less') - 0.35, 880, 550, 1.32], [wd(11, 'Less') + 0.1, 410, 330, 4]], 0.5);
const S10: React.FC<T> = ({t}) => {
  const back0 = wd(10, 'back') - 0.1, two = wd(10, 'The', 2) - 0.35, meet = wd(10, 'turn') - 0.1, ang = wd(10, 'angle') - 0.1, lon = wd(10, 'Longer') - 0.05, not = wd(10, 'not') - 0.1, um = wd(10, 'Umbrellas') - 0.4;
  const s = shortAt(t), p = pr(t, two, two + 0.45, ei), q = pr(t, um, um + 0.35, ei), R = 640, X = 700, Y = 905, m = pr(t, meet - 0.35, meet + 0.25, back), g = pr(t, lon, lon + 0.9), arm = mix(R / 4, 800, g), pulse = bump(t, ang, ang + 0.5) + bump(t, not, not + 0.5) + bump(t, not + 0.6, not + 1.1);
  const passing = s < 0.44 && s > 0.27 && t < two;
  return (
    <g>
      <Paint />
      {p < 1 && <Hall t={t} v={fly(t, [[L(10) - 0.4, 960, 325, 2.3], [back0 + 0.4, 1010, 240, 1.95], [two + 0.4, 1010, 235, 2.05]])} S={{paper: s * 8}} L={{paper: 1}} look={{lid: passing ? 0.04 : 0.85, brow: passing ? -0.8 : 0.6, smile: passing ? -0.8 : 0.15, lx: kf(t, [[back0, 0], [back0 + 1.4, 0.9]]), ly: kf(t, [[back0, 0.9], [back0 + 1.5, -1]])}} wave={passing ? -0.9 : -0.35 * bump(t, back0, back0 + 1.9)} />}
      <Iris x={1080} y={440} p={p} c="#ffd98a">
        {q < 1 && (
          <g>
            <Set id="hall" v={fly(t, [[two, 960, 540, 1.1], [um + 0.4, 990, 520, 1.24]])} blur={1} />
            <Halo t={t} x={X + 190} y={Y - 380} r={820} o={0.8} rays={false} />
            <g transform={`translate(${X} ${Y})`} strokeLinejoin="round" strokeLinecap="round">
              <path d={slice(R, 0, 1 / 8)} transform="translate(12 18)" fill={INK} opacity={0.18} /><path d={slice(R, 0, 1 / 8)} fill="#ffa98f" stroke={INK} strokeWidth={9} />
              <g transform={`translate(${dir(1 / 16, R * 0.66).join(' ')})`}><Eyes t={t} s={2.1} gap={27} lx={-0.4} ly={0.8} brow={-0.4} seed={1} /><path d="M-24 50Q0 74 24 50" fill="none" stroke={INK} strokeWidth={8} /></g>
              {/* the arms of the little one grow; its angle stays */}
              <g transform={`translate(${mix(760, 0, m)} ${mix(-260, 0, m)}) rotate(${mix(28, 0, m)}) scale(${1 + 0.05 * pulse})`}>
                {g > 0 && [0, 1 / 8].map((a) => { const [x, y] = dir(a, arm); return <g key={a}><path d={`M0 0L${x} ${y}`} stroke="#fff" strokeWidth={24} /><path d={`M0 0L${x} ${y}`} stroke="#2f7fd0" strokeWidth={13} /><circle cx={x} cy={y} r={16} fill="#2f7fd0" stroke="#fff" strokeWidth={6} /></g>; })}
                <path d={slice(R / 4, 0, 1 / 8)} fill="#ff6a45" stroke={INK} strokeWidth={8} />
                {pulse > 0 && <path d={arc(R / 4 + 26, 0, 1 / 8)} fill="none" stroke="#fff" strokeWidth={16 * pulse} />}
              </g>
            </g>
            <TapeCase t={t} x={1500} y={860} s={2.1} happy={t > ang ? 1 : -0.8} lx={-0.9} ly={-0.3} nod={t > not ? 10 * Math.sin((t - not) * 9) * cl(1.6 - (t - not)) : 0} a={-3} />
            {m > 0.9 && <Twinkle t={t} a={meet + 0.15} x={X} y={Y - 20} r={90} />}
          </g>
        )}
        <Iris x={960} y={560} p={q} c="#8ff0e4"><Ready t={t} v={READY(t)} /></Iris>
      </Iris>
      <Air t={t} />
    </g>
  );
};

/** a word on the floor tiles, seen from above */
const Floor: React.FC<T & {a: number; off: number; x: number; y: number; s: number; children: string}> = ({t, a, off, x, y, s, children}) => { const k = popIn(t, a, 0.4) * (1 - pr(t, off, off + 0.18, ei)); return k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${k})`} data-word={children}><g stroke="#fffdf3" strokeWidth={s * 0.2} strokeLinejoin="round"><Txt x={0} y={s * 0.35} s={s} c="#fffdf3">{children}</Txt></g><Txt x={0} y={s * 0.35} s={s} c={NAVY}>{children}</Txt></g>; };
const PlanShot: React.FC<T & {part: number; marks?: number; eyes?: P; x?: number; children?: any; k?: number}> = ({t, part, marks = 0, eyes = [0, 0], x = 1250, children, k = 1.4}) => (
  <g transform={`translate(${x} 880) scale(${k * (1 + 0.006 * sn(t, 4))})`}><Plan t={t} open={openAt(t)} part={part} marks={marks} eyes={eyes} />{children}</g>
);
/* 11  Click! The door opens, by one-eighth of a turn. Less than a quarter turn is an acute angle. Too thin for Dev. "Breathe in," says the door. */
const S11: React.FC<T> = ({t}) => {
  const less = wd(11, 'Less') - 0.15, ac = wd(11, 'acute') - 0.15, too = wd(11, 'Too') + 0.1, br = wd(11, 'Breathe') - 0.1, inn = wd(11, 'in') - 0.1;
  const p = pr(t, less, less + 0.4, ei), q = pr(t, too, too + 0.4, ei), thin = pr(t, inn, inn + 0.45, back), push = bump(t, too + 0.35, too + 0.75);
  return (
    <g>
      <Paint />
      {p < 1 && <Ready t={t} v={READY(t)} />}
      <Iris x={960} y={540} p={p} c="#efbf4e">
        {q < 1 && <PlanShot t={t} part={pr(t, less + 0.3, less + 0.9)} marks={pr(t, wd(11, 'quarter') - 0.2, wd(11, 'quarter') + 0.3)} eyes={[-0.8, 0.6]}><Floor t={t} a={ac} off={too - 0.14} x={-318} y={-68} s={52}>Acute angle</Floor></PlanShot>}
        <Iris x={820} y={560} p={q} c="#ffd98a">
          <Hall t={t} v={fly(t, [[too, 840, 600, 1.9], [br, 860, 520, 2.15], [LE(11) + 0.7, 860, 520, 2.3]])} look={{lid: 0.6, brow: 0.5, smile: 0.1, lx: -1, ly: 0.8}}
            behind={<Kid t={t} id="squeeze" x={-184 + 3 * push} y={-6} gh={560} wide={mix(1.12 + 0.04 * push, 0.78, thin)} mood={t > inn ? 'shock' : 'worry'} was="worry" since={inn} lx={0.9} ly={-0.4} lean={2.5 * push} dip={-0.02 * thin} />}>
            <Kid t={t} id="front" x={1500} y={FLOOR} flip mood="laugh" seed={0.2} />
          </Hall>
        </Iris>
      </Iris>
      <Air t={t} n={12} />
    </g>
  );
};

/* 12  Now you be the door. Arms together, straight in front. Open one of them a quarter turn. That is a right angle. Click! */
const S12: React.FC<T> = ({t}) => {
  const arms = L(12) - 0.05, tog = wd(12, 'together') - 0.05, st = wd(12, 'straight') - 0.1, rt = wd(12, 'right') - 0.15, click = wd(12, 'Click') - 0.02, q = Math.max(0, (openAt(t) - 1 / 8) * 2), X = 780, Y = 900, T0 = 182;
  const inn = pr(t, arms, arms + 0.6, back), apart = mix(9, 0, pr(t, tog, tog + 0.35, back)) * (1 - 0), len = 640 * mix(0.93, 1, pr(t, st, st + 0.3, back)), k = bump(t, click, click + 0.5), wob = 0.5 * sn(t, 3.4);
  return (
    <g>
      <Paint />
      <defs><pattern id="tiles" x={X % T0} y={Y % T0} width={T0} height={T0} patternUnits="userSpaceOnUse"><rect width={T0} height={T0} fill="#fbefd8" /><path d={`M0 0H${T0}M0 0V${T0}`} stroke="#d9bf93" strokeWidth={7} /><path d={`M10 12H${T0 - 14}`} stroke="#fff" strokeWidth={5} opacity={0.8} /></pattern></defs>
      <g transform={`translate(960 540) scale(${1.02 + 0.02 * pr(t, L(12), LE(12) + 1.6, lin) + 0.012 * k}) translate(-960 -540)`}>
        <rect x={-100} y={-100} width={2120} height={1280} fill="url(#tiles)" />
        <circle cx={300} cy={200} r={520} fill="#fff" opacity={0.35} />
        <g transform={`translate(${X} ${Y})`}>
          {q > 0.01 && <path data-wedge={(q / 1).toFixed(4)} d={slice(540, 0, q)} fill={PART} opacity={0.6} stroke="#b83f28" strokeWidth={8} strokeLinejoin="round" />}
          {t > rt && <path d="M0 -92H92V0" fill="none" stroke="#fff" strokeWidth={16 + 8 * k} strokeLinejoin="round" opacity={pr(t, rt, rt + 0.25)} />}
          {t > rt && <path d="M0 -92H92V0" fill="none" stroke={NAVY} strokeWidth={8} strokeLinejoin="round" opacity={pr(t, rt, rt + 0.25)} />}
          <Floor t={t} a={rt} off={L(13) - 0.52} x={238} y={-226} s={64}>Right angle</Floor>
          <g transform={`translate(0 ${mix(860, 0, inn)})`}><g transform={`rotate(${-apart + wob * (q > 0.4 ? 0 : 0.3)})`}><Arm len={len} d={-1} /></g><g transform={`rotate(${q * 360 + apart})`} data-hand="arm" data-turn={q.toFixed(4)}><Arm len={len} d={1} /></g></g>
        </g>
        <g transform={`translate(1560 300) scale(${popIn(t, L(12) - 0.3, 0.4)})`}><Mirror x={0} y={0} r={200}><g transform="translate(78 62) scale(0.29)"><Plan t={t} open={openAt(t)} part={pr(t, wd(12, 'Open'), wd(12, 'Open') + 0.3)} r={900} eyes={[-0.6, 0.9]} /></g></Mirror></g>
        {k > 0 && <Halo t={t} x={X} y={Y} r={260} o={k * 0.8} />}
        <Twinkle t={t} a={click} x={X + 92} y={Y - 92} r={70} /><Twinkle t={t} a={click + 0.1} x={1560} y={300} r={80} />
      </g>
    </g>
  );
};

/* the ice-cream kitchen from the other side: the same door, opening towards us */
const KX = 865, KY = 884;
const KF: [number, number, number][] = [[KX + 316, 420, 1], [KX + 316, 640, 1], [KX + 150, 96, 1], [KX + 372, 60, 1], [KX - 20, 92, -1]];
const Kitchen: React.FC<T & {v: View; look: Look; lean?: number; out?: (i: number) => number; charge?: (i: number) => number; heart?: number; shake?: number; see?: P; children?: any; before?: any}> = ({t, v, look, lean = 0, out = () => 0, charge = () => 0, heart = 0, shake = 0, see = [0.8, 0.5], children, before}) => (
  <Set id="icekitchen" v={v} flip>
    <g transform={`translate(${KX + shake * Math.sin(t * 60) * 9} ${KY})`}>
      <clipPath id="kgap"><rect x={-DW / 2} y={-DH} width={DW} height={DH + 4} /></clipPath>
      <g clipPath="url(#kgap)"><Pic id="hall_blur" x={-345} y={-806} w={1500} /></g>
      <Frame t={t} heart={heart} />
    </g>
    {before}
    {KF.map(([x, y, d], i) => <Flower key={i} t={t} x={x} y={y} d={d} out={out(i)} charge={charge(i)} look={see} reach={i === 3 ? 60 : 78} />)}
    <g transform={`translate(${KX + shake * Math.sin(t * 60) * 9} ${KY}) translate(-280 0) skewX(${-lean}) translate(280 0)`}><Leaf t={t} back open={openAt(t)} long={longAt(t)} short={shortAt(t)} L={{part: 1}} S={{part: 1}} look={look} /></g>
    {children}
  </Set>
);
/* 13  A bit wider, but less than a half turn, is an obtuse angle. The door is enjoying this. */
const S13: React.FC<T> = ({t}) => {
  const ob = wd(13, 'obtuse') - 0.15, sh = wd(13, 'The') + 0.22, half = wd(13, 'half') - 0.25, en = wd(13, 'enjoying') - 0.2, p = pr(t, sh, sh + 0.45, ei), hip = pr(t, en - 0.15, en + 0.35, back);
  return (
    <g>
      <Paint />
      {p < 1 && <PlanShot t={t} x={1000} k={1.36} part={1} marks={0.5 + 0.5 * pr(t, half, half + 0.3)} eyes={[0, -0.8]}><Floor t={t} a={ob} off={sh - 0.14} x={-246} y={-190} s={56}>Obtuse angle</Floor></PlanShot>}
      <Iris x={700} y={560} p={p} c="#ffd98a">
        <Kitchen t={t} v={fly(t, [[sh, 900, 540, 1.06], [en, 760, 540, 1.16], [LE(13) + 0.7, 740, 540, 1.24]])} lean={-5 * hip + 1.5 * sn(t, 1.4) * hip} heart={0.7 * hip} look={{lid: kf(t, [[en, 0.8], [en + 0.3, 0.48]]), brow: hip, smile: mix(0.2, 0.9, hip), lx: kf(t, [[en, -0.5], [en + 0.35, 0.6]]), ly: 0}}
          before={<g><Rays x={390} y={520} n={12} r={900} c="#fffbe0" o={0.35 * hip} a={t * 10} /></g>}>
          <Kid t={t} id="zoyajoy" x={960} y={1030} mood="laugh" seed={0.2} dip={0.03 * Math.abs(Math.sin(t * 7))} /><Kid t={t} id="squeeze" x={1200} y={1030} flip mood="happy" lx={-0.9} />
          {[0, 1, 2, 3, 4].map((i) => <Twinkle key={i} t={t} a={en + i * 0.27} x={[95, 610, 95, 560, 610][i]} y={[690, 330, 480, 740, 560][i]} r={70} />)}
        </Kitchen>
      </Iris>
      <Air t={t} />
    </g>
  );
};

/* 14, 15  the giant crane and the teaspoon, on the hill */
const CR: P = [430, 905], SP: P = [1370, 742];
const Hill: React.FC<T & {v: View; crane: number; spoon: number; pc?: number; ps?: number; po?: number; hook?: number; lc?: P; ls?: P; blink?: number; smug?: number; grow?: number; hop?: number; mood?: number; children?: any}> = ({t, v, crane, spoon, pc = 0, ps = 0, po = 0, hook = 0, lc = [0, 0], ls = [0, 0], blink = 0, smug = 0.6, grow = 0, hop = 0, mood = 0.5, children}) => (
  <Set id="hillside" v={v}>
    <ellipse cx={CR[0]} cy={CR[1] + 108} rx={210} ry={18} fill="#2f6b2a" opacity={0.28} />
    <Crane t={t} x={CR[0]} y={CR[1]} len={700} q={crane} paper={pc} po={po} hook={hook} look={lc} blink={blink} smug={smug} grow={grow} />
    {/* tea on the grass */}
    <ellipse cx={1450} cy={1014} rx={260} ry={18} fill="#2f6b2a" opacity={0.28} />
    <g strokeLinejoin="round"><path d="M1300 790L1270 1010M1600 790L1630 1010" stroke={INK} strokeWidth={24} strokeLinecap="round" /><path d="M1300 790L1270 1010M1600 790L1630 1010" stroke="#fff3da" strokeWidth={13} strokeLinecap="round" />
      <rect x={1196} y={758} width={508} height={36} rx={14} fill="url(#gWoodV)" stroke={INK} strokeWidth={7} />
      <path d="M1200 772Q1220 838 1262 794Q1300 850 1344 794Q1390 850 1430 794Q1476 850 1518 794Q1560 850 1604 794Q1660 850 1700 772Z" fill="#ff8d6b" stroke={INK} strokeWidth={6} />
      <path d="M1226 690H1312L1300 748Q1298 756 1288 756H1250Q1240 756 1238 748Z" fill="#fffdf3" stroke={INK} strokeWidth={6} /><path d="M1226 704Q1196 702 1202 724Q1208 744 1238 738" fill="none" stroke={INK} strokeWidth={8} /><ellipse cx={1269} cy={690} rx={43} ry={9} fill="#c9793a" stroke={INK} strokeWidth={5} />
      {[0, 1].map((i) => { const c = (t * 0.45 + i / 2) % 1; return <path key={i} d={`M${1256 + i * 24} ${676 - c * 60}q10 -14 0 -28t0 -28`} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={Math.sin(c * 3.14)} />; })}
    </g>
    <Spoon t={t} x={SP[0]} y={SP[1] - hop} len={220} q={spoon} paper={ps} po={po} look={ls} mood={mood} />
    {children}
  </Set>
);
const craneAt = (t: number) => pr(t, wd(14, 'turns') - 0.15, wd(14, 'one-eighth') + 0.25) / 8, spoonAt = (t: number) => pr(t, wd(14, 'turns', 2) - 0.1, wd(14, 'quarter') + 0.1) / 4;
const HILL = (t: number) => fly(t, [[L(14) - 0.4, 960, 560, 1.06], [wd(14, 'giant'), 880, 560, 1.09], [wd(14, 'one-eighth') + 0.5, 885, 560, 1.12], [wd(14, 'teaspoon') + 0.2, 1440, 680, 2], [wd(14, 'quarter') + 0.2, 1450, 680, 2.1], [wd(14, 'makes') + 0.2, 960, 560, 1.06], [L(15) - 0.3, 960, 570, 1.13], [wd(15, 'teaspoon') + 0.4, 1330, 640, 1.5], [wd(15, 'turn') + 0.3, 1330, 640, 1.52], [wd(15, 'one-eighth') - 0.1, 900, 560, 1.12], [wd(15, 'longer') + 0.3, 960, 560, 1.12], [wd(15, 'Squirt') - 0.4, 980, 640, 1.23], [LE(15) + 0.7, 970, 642, 1.26]], 0.7);
/* 14  Your turn. A giant crane turns by one-eighth. A teaspoon turns by a quarter. Who makes the bigger angle? */
const S14: React.FC<T> = ({t}) => {
  const who = wd(14, 'Who') - 0.1, beat = t > who + 0.3 ? Math.sin((t - who) * Math.PI * 2) : 0, bk = t > who + 0.5 ? Math.pow(Math.max(0, beat), 3) * 0.6 : 0;
  return (<g><Paint /><Hill t={t} v={HILL(t)} crane={craneAt(t)} spoon={spoonAt(t)} lc={t > who ? [0, 0.1] : [0.7, 0.8]} ls={t > who ? [0, 0] : [-0.8, -0.6]} smug={t > who ? 1 : 0.5} mood={t > who ? 0.2 : 0.8} blink={0} hop={14 * bk} /></g>);
};
/* 15  The teaspoon! A quarter turn is more than one-eighth. The crane is only longer. Squirt! Sorry, crane. */
const S15: React.FC<T> = ({t}) => {
  const yes = wd(15, 'teaspoon') - 0.1, q = wd(15, 'quarter') - 0.1, e = wd(15, 'one-eighth') - 0.15, lon = wd(15, 'longer') - 0.3, hit = wd(15, 'Squirt'), sorry = wd(15, 'Sorry');
  const hook = 190 * kf(t, [[lon + 0.1, 0], [hit - 0.35, 1], [hit + 0.05, 1], [hit + 0.3, 0.8]]), grow = 0, tip: P = [CR[0] + 495, CR[1] - 495 + 104 + hook], f: P = [1140, 965];
  const d = t - hit, bl = d > 0 && d < 0.5 ? 1 : d >= 0.5 && d < 1.9 ? (Math.sin(d * 9) > 0.55 ? 1 : 0) : 0;
  return (
    <g>
      <Paint />
      <Hill t={t} v={knock(HILL(t), t, hit, 8)} crane={1 / 8} spoon={1 / 4} po={pr(t, yes + 0.5, yes + 1)} ps={t < q ? 0 : cl((t - q) / 0.25, 0, 2)} pc={t < e ? 0 : cl((t - e) / 0.25, 0, 1)} hop={70 * bump(t, yes, yes + 0.45) + 26 * bump(t, yes + 0.45, yes + 0.75)} hook={hook} grow={grow} blink={bl} smug={kf(t, [[e, 1], [e + 0.3, -0.6], [lon, 0.8], [hit, 0.8], [hit + 0.1, -1]])} mood={1.1} lc={t > lon ? [0.8, 0.5] : [0.8, 0.8]} ls={t > lon ? [-0.9, -0.5] : [0, 0]}>
        <Sparks t={t} n={t > yes && t < q + 1 ? 8 : 0} x={1300} y={440} w={380} h={300} c="#fffbe0" r={24} />
        <g transform={`translate(0 0)`}><Flower t={t} x={f[0] + 60} y={f[1] + 60} d={-1} out={outAt(t, hit - 0.8, sorry + 1.6)} charge={chargeAt(t, hit)} look={[-0.7, -0.9]} sad={0.4 * pr(t, sorry, sorry + 0.3)} /></g>
        <Jet t={t} s={hit} a={[f[0] - 14, f[1] + 40]} b={tip} lift={40} />
        {d > 0.3 && <Drips t={t} x={tip[0]} y={tip[1] + 20} w={110} h={190} n={9} />}
      </Hill>
    </g>
  );
};

/* 16  And the ice cream? Their aunt is drinking it. She came in by the back door. It has a handle. */
const S16: React.FC<T> = ({t}) => {
  const au = wd(16, 'Their') - 0.3, dr = wd(16, 'drinking') - 0.1, bk = wd(16, 'by') - 0.3, ha = wd(16, 'It', 1), han = wd(16, 'has') - 0.25;
  void ha;
  const v = fly(t, [[L(16) - 0.4, 230, 880, 2.95], [au, 230, 880, 3.05], [au + 0.7, 662, 700, 1.52], [bk, 662, 700, 1.56], [bk + 0.7, 1060, 540, 1.45], [han, 1070, 550, 1.5], [han + 0.7, 1270, 570, 3], [LE(16) + 0.7, 1270, 570, 3.2]]);
  const sip = t > dr && t < dr + 1.3 ? Math.sin((t - dr) * 26) * 0.6 : 0, fly1 = (t - bk) / 2.4;
  return (
    <g>
      <Paint />
      <Set id="icekitchen" v={v}>
        {fly1 > 0 && fly1 < 1 && <g transform={`translate(${mix(860, 1120, fly1)} ${440 - 60 * Math.sin(fly1 * 7)}) scale(0.9)`}><path d="M0 0Q-26 -30 -30 -4Q-26 14 0 4Q26 14 30 -4Q26 -30 0 0Z" fill="#ff8fb0" stroke={INK} strokeWidth={4} transform={`scale(${0.35 + 0.65 * Math.abs(Math.sin(t * 16))} 1)`} /><path d="M0 -8V12" stroke={INK} strokeWidth={5} strokeLinecap="round" /></g>}
        <Twinkle t={t} a={han + 0.55} x={1290} y={560} r={36} /><Twinkle t={t} a={han + 1} x={1262} y={596} r={26} />
        <Empty t={t} x={290} y={985} />
        <g transform={`translate(${sip} 0)`}><Kid t={t} id="aunt" x={770} y={1035} gh={600} mood={t > dr + 1.35 ? 'happy' : 'happy2'} was="happy2" since={dr + 1.35} lx={t > dr + 1.3 ? 0.9 : -0.6} ly={0} seed={0.7} /></g>
        <Kid t={t} id="front" x={1530} y={1030} flip mood={t > bk + 0.5 ? 'sour' : 'shock'} was="shock" since={bk + 0.5} lx={0.9} seed={0.2} /><Kid t={t} id="squeeze" x={1390} y={1030} flip mood="shock" lx={-0.9} ly={-0.2} />
      </Set>
      <Air t={t} />
    </g>
  );
};
/** the tub, licked clean */
const Empty: React.FC<T & {x: number; y: number}> = ({t, x, y}) => { const d = (t * 0.6) % 1; return (
  <g transform={`translate(${x} ${y}) scale(0.66)`} strokeLinejoin="round" strokeLinecap="round"><ellipse rx={190} ry={18} cy={2} fill={INK} opacity={0.16} />
    <ellipse cy={-146} rx={166} ry={24} fill="#3f8f78" stroke={INK} strokeWidth={8} /><ellipse cy={-138} rx={120} ry={10} fill="#ffc63d" />
    <path d="M-168 -146Q0 -108 168 -146L138 -8Q136 0 126 0H-126Q-136 0 -138 -8Z" fill="url(#gTub)" stroke={INK} strokeWidth={8} /><path d="M-134 -112L-116 -26" stroke="#fff" strokeWidth={11} opacity={0.75} />
    <path d="M55 -122V-84A15 15 0 0 0 85 -84V-126Z" fill="#ffc63d" stroke={INK} strokeWidth={5} /><path d="M0 -20C11 -4 13 12 0 14C-13 12 -11 -4 0 -20Z" transform={`translate(70 ${mix(-60, 0, d * d)}) scale(${cl(d * 5)})`} fill="#ffc63d" stroke={INK} strokeWidth={5} />
    <Eyes t={t} y={-68} s={1.5} gap={24} ly={-0.5} brow={-1} seed={2} /><path d="M-15 -30Q0 -42 15 -30" fill="none" stroke={INK} strokeWidth={6} /></g>); };

/* 17  "You can shut now," says Dev. "Please?" Wait for it. "No." Squirt! */
const S17: React.FC<T> = ({t}) => {
  const pl = wd(17, 'Please') - 0.1, wait = wd(17, 'Wait') - 0.1, it = wd(17, 'it') + 0.05, no = wd(17, 'No'), hit = wd(17, 'Squirt'), end = hit + 2.2, last = hit + 3.55, D0 = 1090, Y = 1030;
  const v = knock(fly(t, [[L(17) - 0.4, 840, 560, 1.12], [pl + 0.3, 860, 560, 1.18], [wait + 0.2, 615, 505, 1.44], [it + 0.1, 610, 500, 1.47], [no, 460, 398, 2.05], [hit - 0.35, 460, 398, 2.1], [hit, 960, 540, 1.04], [end - 0.3, 960, 545, 1.08], [end + 0.4, 500, 300, 1.86], [last + 1.5, 500, 300, 1.9]]), t, hit, 14);
  const lean = kf(t, [[pl - 0.1, 0], [pl + 0.2, -6], [hit, -4], [hit + 0.12, 9], [hit + 0.7, 0]]), wet = t > hit + 0.14, face = at(wet ? 'wet' : 'ask', D0, Y, wet ? 366 : 340, 270, {flip: true, lean}), smile = kf(t, [[wait + 0.2, -0.5], [no - 0.1, 1]]), wink = pr(t, end + 0.7, end + 0.85) * (1 - pr(t, end + 1.15, end + 1.3));
  const zu = at('zoyastick', 1440, Y, ...UMB.zoya, {flip: true}), uo = popIn(t, hit - 0.12, 0.22) * (1 - pr(t, hit + 1.4, hit + 2.2)), outs = (i: number) => outAt(t, it + 0.1 + i * 0.13, i === 4 ? 1e4 : hit + 1.5 + i * 0.1), lens = t - last;
  return (
    <g>
      <Paint />
      <Kitchen t={t} v={v} heart={0.8 * pr(t, no, no + 0.4)} out={outs} charge={(i) => Math.max(chargeAt(t, hit), i === 4 ? chargeAt(t, last) : 0)} see={t > end ? [0, 0] : [0.9, 0.8]} lean={-3 * pr(t, end, end + 0.5, back)}
        look={{lid: wink > 0.5 ? 0.04 : kf(t, [[pl, 0.65], [wait, 0.5], [no, 0.85], [hit + 0.4, 0.6]]), brow: kf(t, [[pl, 0], [pl + 0.3, 0.6], [wait + 0.2, 0.2], [no, 0.9]]), smile: t > hit ? 0.9 : smile, lx: kf(t, [[L(17), 0.9], [wait, 0.9], [wait + 0.5, 0.1], [hit - 0.1, 0.1], [hit, 1], [end, 1], [end + 0.4, 0.1]]), ly: 0.1, mouth: 0.35 * bump(t, hit + 0.2, hit + 1.6) * Math.abs(Math.sin(t * 14))}}>
        <Kid t={t} id={wet ? 'wet' : 'ask'} x={D0} y={Y} flip mood={t > hit + 0.9 ? 'laugh' : wet ? 'shock' : 'happy2'} was={wet ? 'shock' : 'happy2'} since={hit + 0.9} lx={-0.8} ly={-0.2} lean={lean} />
        {t > hit + 0.4 && <Drips t={t} x={D0} y={620} w={140} h={340} n={12} />}
        <Kid t={t} id="zoyastick" x={1440} y={Y} flip mood={t > hit + 0.2 ? 'laugh' : 'sly'} was="sly" since={hit + 0.2} lx={0.9} seed={0.2} dip={0.02 * Math.abs(Math.sin(t * 11)) * pr(t, hit + 0.2, hit + 0.5)} />
        <Umbrella t={t} x={zu[0]} y={zu[1]} open={uo} a={mix(-46, -42, cl(uo))} s={1.2} c={['#ff7d5c', '#ffe9f0']} />
        {KF.map(([x, y, d], i) => <Jet key={i} t={t} s={hit + i * 0.05} dur={1.1} a={flowerAt(x, y, d, 1, i === 3 ? 60 : 78)} b={[face[0] + (i - 2) * 10, face[1] + (i - 2) * 14]} lift={40 + i * 14} w={22} />)}
        <Puddle t={t} x={830} y={960} p={0.7} w={150} /><Cherry t={t} x={kf(t, [[L(17), 770], [end, 880]], lin)} y={985} s={0.6} />
      </Kitchen>
      {/* and one for us */}
      {lens > -0.06 && lens < 0.55 && (() => { const g = cl((lens + 0.06) / 0.16), o = 1 - cl((lens - 0.2) / 0.3), [fx0, fy0] = [960 + (KF[4][0] - 78 - v.cx) * v.z, 540 + (KF[4][1] - 14 - v.cy) * v.z], X = mix(fx0, 960, g), Y = mix(fy0, 560, g), R = 20 + 1250 * g * g; return (
        <g opacity={o}><path d={`M${fx0 - 10} ${fy0}L${X - R * 0.95} ${Y}H${X + R * 0.95}L${fx0 + 10} ${fy0}Z`} fill="#8fdcf7" stroke="#2f8fc4" strokeWidth={8} /><circle cx={X} cy={Y} r={R} fill="#8fdcf7" stroke="#2f8fc4" strokeWidth={8} /><circle cx={X} cy={Y} r={R * 0.8} fill="#c9f1fd" /><circle cx={X} cy={Y} r={R * 0.45} fill="#f2fdff" /></g>); })()}
      {lens > 0.1 && <g>{[...Array(26)].map((_, i) => { const a = i * 2.4, R = 90 + 38 * i, x = 960 + Math.cos(a) * R, y = 520 + Math.sin(a) * R * 0.62, k = pr(t, last + 0.1 + (i % 5) * 0.02, last + 0.28 + (i % 5) * 0.03, back), g = Math.max(0, lens - 0.3) ** 2 * (30 + (i % 4) * 26); return <g key={i} transform={`translate(${x} ${y + g}) scale(${k * (0.8 + (i % 4) * 0.35)})`}><path d="M0 -46C30 -40 48 -10 42 18C34 50 -28 54 -42 20C-52 -12 -28 -46 0 -46Z" fill="#c9f1fd" opacity={0.86} stroke="#5cb7dc" strokeWidth={5} /><path d="M-22 -14Q-14 -30 4 -30" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" /></g>; })}</g>}
      <Air t={t} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0}, {C: S1, from: ['#9adcf5', 960, 560]}, {C: S2, k: 'cut'}, {C: S3, from: ['#ffd98a', 700, 460]}, {C: S4, k: 'cut'}, {C: S5, k: 'cut'}, {C: S6, k: 'cut'}, {C: S7, from: ['#fff1cf', 960, 600]}, {C: S8, from: ['#ffe28a', 960, 520]},
  {C: S9, k: 'cut'}, {C: S10, k: 'cut'}, {C: S11, k: 'cut'}, {C: S12, from: ['#fbefd8', 860, 540]}, {C: S13, from: ['#bfe9d8', 1560, 300]}, {C: S14, from: ['#9adcf5', 500, 520]}, {C: S15, k: 'cut'}, {C: S16, from: ['#ffd98a', 960, 560]}, {C: S17, from: ['#bfe9d8', 960, 560]},
] as Scene[];

