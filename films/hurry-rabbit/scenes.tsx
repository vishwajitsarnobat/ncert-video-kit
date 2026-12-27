// "Is It Ready Yet?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Glow, L, LE, Motes, Pic, Rays, Spark, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, mixc, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {Board, Line, Point, Ribbon, Txt} from './text';
import {Bars, BedFront, Dash, Dirt, INK, Iris, Jaldi, Kid, LettuceFront, Moon, Paint, Set, Shade, Snail, Sun, at, bump, lin, popIn, ring, spot, type JaldiProps} from './cast';
import {Book, Bubbles, Calendar, Carrot, CarrotTop, Clock, Fork, GlassRain, LABELS, Labels, Mound, PAINT, Plate, PlantLabel, Pot, ROWC, Radish, RadishTop, Seed, SignBoard, Spring, Sprout, Tab, Tub, Wet, Zzz, cell} from './props';
import {DAYS_IN_MONTH, ROWS, bathMinutes, eatMinutes, hops, monthRows, sunAt, sunrises, weekDays} from './numbers';

type T = {t: number};
const mp = (a: P, b: P, p: number): P => [mix(a[0], b[0], p), mix(a[1], b[1], p)];
/** which shot is on at t: the last one that has started */
const shots = (t: number, list: [number, () => React.ReactNode][]) => { let k = 0; list.forEach(([a], i) => { if (t >= a) k = i; }); return list[k][1](); };
const Air: React.FC<T & {n?: number}> = ({t, n = 22}) => <Motes t={t} n={n} c="#fff6cf" o={0.6} r={3.4} />;
const REST: P[] = [[-58, -78], [58, -78]];

/* ---- where things stand ----
   inside: soil at 872, Leela behind the bed (k .6, feet 1120), Jaldi .62     bed (close): soil at 930, Leela k .95, feet 1375, Jaldi .98
   wall: floor at 1045, Leela k .54, Grandfather k .645, Jaldi .54            the carrot grows at x = 960 in "bed", 1560 in "inside" */
const S = 872, B = 930, FLOOR = 1045, CX = 1560;
const pushed = () => [wd(2, 'minutes'), wd(3, 'hours'), wd(4, 'days'), wd(8, 'weeks'), wd(9, 'months')];

/** his dinner things in his paws: how far each has arrived, 0..1 */
const dinner = (t: number, plate: number, fork: number, gleam = 0, low = 0): Partial<JaldiProps> => ({
  L: mp(REST[0], [-104, -112], plate), R: mp(REST[1], [138 + low * 26, -112 + low * 26], fork),
  mid: <g>{fork > 0 && <g transform={`translate(${mix(58, 140 + low * 28, fork)} ${mix(-78, -126 + low * 26, fork)}) rotate(${mix(80, 14 + low * 34, fork)}) scale(${Math.min(1, fork * 1.5)})`}><Fork gleam={gleam} s={1.05} /></g>}</g>,
  over: <g>{plate > 0 && <g transform={`translate(${mix(-58, -112, plate)} ${mix(-78, -128, plate)}) rotate(${mix(-90, -4, plate) + sn(t, 1.7) * 2}) scale(${Math.min(1, plate * 1.5)})`}><Plate /></g>}</g>,
});

/* 0  This rabbit planted a carrot one minute ago. Now he has a plate, a fork and a napkin. Is it ready? */
const S0: React.FC<T> = ({t}) => {
  const pat = wd(0, 'planted'), car = wd(0, 'carrot'), one = wd(0, 'one'), now = wd(0, 'Now') - 0.15, pl = wd(0, 'plate') - 0.12, fk = wd(0, 'fork') - 0.1, nk = wd(0, 'napkin') - 0.05, is = wd(0, 'Is'), rd = wd(0, 'ready');
  const v = knock(fly(t, [[0, 905, 720, 1.66], [one, 905, 715, 1.7], [now, 880, 700, 1.7], [nk + 0.3, 880, 690, 1.75], [is, 930, 720, 1.75], [rd + 0.55, 960, 560, 1.06]], 0.6), t, nk, 10);
  const pats = bump(t, 0.1, 0.45) + bump(t, 0.5, 0.85) + bump(t, pat - 0.1, pat + 0.25) + bump(t, car - 0.08, car + 0.25), look = pr(t, one - 0.1, one + 0.15) * (1 - pr(t, now - 0.3, now));
  const p = popIn(t, pl), f = popIn(t, fk), lean = pr(t, is - 0.15, is + 0.15, back) * (1 - pr(t, rd + 0.35, rd + 0.6));
  const working = t < one - 0.1, d = dinner(t, p, f, bump(t, fk + 0.2, fk + 0.8), lean);
  const wrist = look > 0.05;
  return (
    <g>
      <Paint />
      <Set id="bed" v={v}>
        <Glow x={960} y={860} r={330} c="#fff3c4" o={0.55} />
        <Snail t={t} x={1330 - t * 3} y={B - 8} s={0.85} flip lx={-0.8} feel={t > nk && t < nk + 0.8 ? 'shock' : 'calm'} />
        <Jaldi t={t} x={760} y={B + 6} s={0.98} a={lean * 9} feel={t > rd - 0.05 ? 'huge' : working ? 'bliss' : t > nk ? 'happy' : wrist ? 'shock' : 'happy'} lx={t > rd + 0.5 ? 0 : 0.7} ly={t > rd + 0.5 ? 0 : 0.8} turn={t > rd + 0.5 ? 0 : 0.8} talk={bump(t, rd, rd + 0.35)} head={[lean * 14 + pats * 8, lean * 34 + pats * 12, lean * 8]} sq={pats * 0.05 + ring(t, nk, 6, 7) * 0.06} ears={[14, 14 + pats * 14]} bend={[14, 20 + lean * 40]} bib={popIn(t, nk, 0.25)}
          {...(t > pl ? d : working ? {L: mp([20, -120], [128, -52], pats), R: mp([110, -130], [176, -44], pats)} : wrist ? {L: mp(REST[0], [-6, -112], look), R: [38 + sn(t, 0.22) * 6, -122]} : {})} />
        <Mound x={965} y={B - 2} s={0.95} q={pats} />
        {[pat + 0.05, car + 0.08].map((a) => <Dirt key={a} t={t} a={a} x={965} y={B - 20} n={8} v={260} s={0.8} />)}
      </Set>
      <Air t={t} />
    </g>
  );
};

/* 1  His name is Jaldi. It means hurry. All day long, in the glass garden, he asks one question. "Ready?" */
const S1: React.FC<T> = ({t}) => {
  const nm = wd(1, 'Jaldi') - 0.12, hu = wd(1, 'hurry') - 0.1, all = wd(1, 'All') - 0.12, he = wd(1, 'he') - 0.12, rd = wd(1, 'Ready');
  return (
    <g>
      <Paint />
      {shots(t, [
        [0, () => {
          const v = fly(t, [[L(1) - 0.4, 960, 620, 1.3], [hu, 960, 610, 1.36], [all, 960, 600, 1.4]]), go = cl((t - hu) / (all - hu)), zip = t > hu, right = Math.cos(go * Math.PI * 4) > 0;
          return (
            <g>
              <Set id="inside" v={v}>
                {!zip && <Jaldi t={t} x={960} y={S + 6} s={0.84} feel={t > nm ? 'happy' : 'calm'} sq={ring(t, nm, 4, 6) * 0.09} L={t > nm ? [-34, -132] : REST[0]} R={t > nm ? [120, -240 + sn(t, 0.3) * 14] : REST[1]} ears={[14 + bump(t, nm, nm + 0.5) * 20, 14]} />}
                {zip && [0.05, 0.028, 0].map((q, i) => { const g = Math.max(0, go - q), x = 960 + Math.sin(g * Math.PI * 4) * 440; return <g key={i} opacity={i === 2 ? 1 : 0.22 + i * 0.12}><Dash t={t} x={x} y={S + 6} s={0.95} p={0.5 + 0.5 * Math.sin(t * 40)} flip={!right} feel="happy" shade={i === 2 ? 0.2 : 0} /></g>; })}
                {zip && [...Array(9)].map((_, i) => { const a = hu + (i / 9) * (all - hu), g = (a - hu) / (all - hu), q = cl((t - a) / 0.45); return t > a && q < 1 ? <circle key={i} cx={960 + Math.sin(g * Math.PI * 4) * 440 - (Math.cos(g * Math.PI * 4) > 0 ? 80 : -80)} cy={S - 20 - q * 40} r={14 + q * 36} fill="#e9d6bd" stroke="#a98a68" strokeWidth={3} opacity={1 - q} /> : null; })}
              </Set>
              <Ribbon t={t} a={nm} b={all} x={960} y={165} s={112}>Jaldi</Ribbon>
              <Ribbon t={t} a={hu} b={all} x={960} y={345} s={78} c="#2f8f6b" r={1.5}>hurry</Ribbon>
            </g>
          );
        }],
        [all, () => {
          const v = fly(t, [[all, 960, 560, 1.03], [he, 960, 562, 1.1]]), u = (t - all) / (he - all), lap = u * 3.5, g = lap % 1, front = g < 0.62, q = g / 0.62, x = mix(300, 1640, q), y = 905 + Math.sin(q * Math.PI) * 60;
          return (
            <Set id="hill" v={v}>
              <Sun t={t} x={mix(180, 1760, u)} y={420 - Math.sin(u * Math.PI) * 215} r={74} feel={'happy'} lx={mix(1, -1, u)} ly={0.8} />
              <Snail t={t} x={1190 + u * 24} y={930} s={0.46} lx={front ? (x < 1190 ? -1 : 1) : 0.4} />
              {front && [0.05, 0.025, 0].map((d, i) => { const k = Math.max(0, q - d); return <g key={i} opacity={i === 2 ? 1 : 0.25}><Dash t={t} x={mix(300, 1640, k)} y={905 + Math.sin(k * Math.PI) * 60} s={0.5} p={0.5 + 0.5 * Math.sin(t * 44)} a={mix(6, -6, k)} shade={i === 2 ? 0.25 : 0} /></g>; })}
              {front && [...Array(6)].map((_, i) => { const k = q - 0.05 - i * 0.05; return k > 0 ? <circle key={i} cx={mix(300, 1640, k)} cy={890 + Math.sin(k * Math.PI) * 60 - i * 5} r={12 + i * 5} fill="#fff" opacity={0.6 - i * 0.09} /> : null; })}
            </Set>
          );
        }],
        [he, () => {
          const v = fly(t, [[he, 960, 620, 1.12], [rd - 0.3, 960, 610, 1.2]]), ups = [wd(1, 'asks') - 0.12, wd(1, 'one') - 0.02, wd(1, 'question') - 0.05], feels = ['huge', 'sly', 'happy'] as const;
          return (
            <Set id="inside" v={v}>
              {[470, 960, 1450].map((x, i) => {
                const k = popIn(t, ups[i], 0.2) * (i < 2 ? 1 - pr(t, ups[i + 1] - 0.05, ups[i + 1] + 0.08, ei) : 1);
                return (
                  <g key={x}>
                    {k > 0 && <Jaldi t={t} x={x} y={S + mix(200, -18, k)} s={0.95} feel={feels[i]} a={[-8, 0, 9][i]} seed={i} talk={bump(t, ups[i] + 0.1, ups[i] + 0.4)} hat={i === 1 ? <g transform="translate(0 -74)"><RadishTop t={t} g={0.55} s={0.9} /></g> : null} L={[-80, -150]} R={[80, -150]} shade={0} />}
                    <Pot x={x} y={S + 14} s={1.35}>{i === 0 ? <g transform="translate(-52 0)"><Sprout t={t} g={1} s={0.8} /></g> : i === 2 ? <g transform="translate(56 0)"><CarrotTop t={t} g={0.2} s={0.72} /></g> : null}</Pot>
                    {k > 0.5 && [-1, 1].map((d) => <ellipse key={d} cx={x + d * 62} cy={S - 172} rx={24} ry={18} fill="#fff" stroke={INK} strokeWidth={6} />)}
                  </g>
                );
              })}
              <Snail t={t} x={1210} y={S + 6} s={0.7} flip={t < ups[2]} lx={0.9} feel={t > ups[2] ? 'shock' : 'calm'} />
            </Set>
          );
        }],
        [rd - 0.3, () => {
          // he runs into the glass of the camera: nose flat, breath on the pane
          const hit = rd - 0.1, k = pr(t, rd - 0.3, hit, ei), z = t < hit ? mix(0.9, 4.3, k) : 4.3 + ring(t, hit, 4, 5) * 0.25, slide = pr(t, rd + 0.1, L(2), ei) * 46;
          return (
            <g>
              <Set id="inside" v={knock({cx: 960, cy: 560, z: 1.2}, t, hit, 22)} blur={1} />
              <g transform={`translate(960 ${560 + slide}) scale(${z})`}>
                <Jaldi t={t} x={0} y={232} feel="huge" press={t > hit ? 1 : 0} sq={t > hit ? ring(t, hit, 4, 5) * 0.12 + 0.03 : -0.08} talk={bump(t, rd, rd + 0.35)} L={[-118, -200]} R={[118, -200]} ears={[34, 34]} bend={[40, 40]} shade={0} seed={0.9} />
              </g>
              {t > hit && [[610, 720], [1310, 720]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y + slide} rx={150 * pr(t, hit, hit + 0.4)} ry={90 * pr(t, hit, hit + 0.4)} fill="#ffffff" opacity={0.4 * (1 - 0.5 * bump(t, hit + 0.3, hit + 1))} />)}
              <path d="M120 0L420 1080M240 0L540 1080" stroke="#fff" strokeWidth={26} opacity={0.28} />
            </g>
          );
        }],
      ])}
      <Air t={t} />
    </g>
  );
};

/** Leela behind the bed in "inside" */
const LI: React.FC<any> = (q) => <><Kid y={1120} k={0.6} {...q} /><BedFront id="inside" /></>;
const LB: React.FC<any> = (q) => <><Kid y={1375} k={0.95} {...q} /><BedFront id="bed" /></>;

/* 2  "No," says Leela. "Some things take minutes. Go and have a bath." Splish, splosh, ten minutes. "Ready?" No. */
const S2: React.FC<T> = ({t}) => {
  const no = wd(2, 'No'), some = wd(2, 'Some') - 0.2, mi = wd(2, 'minutes'), go = wd(2, 'Go') - 0.12, bath = wd(2, 'bath'), spl = wd(2, 'Splish'), splo = wd(2, 'splosh'), ten = wd(2, 'ten') - 0.1, rd = wd(2, 'Ready'), no2 = wd(2, 'No', 2);
  return (
    <g>
      <Paint />
      {shots(t, [
        [0, () => {
          const hit = no - 0.05, v = knock(fly(t, [[L(2) - 0.4, 820, 590, 1.45], [some, 800, 600, 1.4], [some + 0.45, 640, 610, 1.22], [go, 640, 610, 1.24]]), t, mi, 12), lean = -2.5 * bump(t, hit, hit + 0.4);
          const [hx, hy] = at('no', 720, 1120, 0.6, 836, 280, lean), stuck = t < some + 0.1, fall = pr(t, some + 0.1, some + 0.42, ei), flyin = pr(t, L(2) - 0.35, hit, ei);
          const x = stuck ? mix(1500, hx + 112, flyin) : hx + 120, y = stuck ? hy + 92 : mix(hy + 92, S + 6, fall);
          return (
            <Set id="inside" v={v}>
              <LI t={t} id="no" x={720} lean={lean} mood={t > some ? 'happy2' : 'calm'} since={some} lx={0.7} ly={t > some ? 0.5 : 0} />
              <Labels t={t} when={pushed().slice(0, 1)} />
              {t < some + 0.42 ? <Dash t={t} x={x} y={y} s={0.66} flip p={0.5 + 0.5 * Math.sin(t * 34)} feel={t > hit ? 'strain' : 'happy'} sq={t > hit ? -0.12 : 0} /> : <Jaldi t={t} x={x} y={S + 6} s={0.66} feel={t > mi - 0.05 ? 'shock' : 'flat'} sq={ring(t, some + 0.42, 4, 6) * 0.12} lx={-0.9} ly={-0.2} turn={-0.9} ears={[16, 40]} bend={[16, 60]} />}
              {t > hit && stuck && [0, 1, 2].map((i) => <path key={i} d={`M${x + 120 + i * 26} ${y - 80 + i * 26}h${30 + 20 * Math.abs(sn(t, 0.2, i * 0.3))}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.8} />)}
              <Snail t={t} x={1180} y={S + 4} s={0.6} flip lx={-0.9} />
            </Set>
          );
        }],
        [go, () => {
          // go and have a bath: he checks under his arm
          const sn_ = wd(2, 'have') - 0.05, v = fly(t, [[go, 960, 700, 1.7], [bath, 960, 690, 1.85]]), k = pr(t, go + 0.05, sn_, back), ugh = t > bath - 0.1;
          return (
            <Set id="bed" v={v}>
              <Jaldi t={t} x={960} y={B} s={0.98} feel={ugh ? 'dizzy' : 'flat'} armsBack head={ugh ? [-14, 0, sn(t, 0.4) * 6] : [k * 18, k * 22, k * 20]} R={[mix(58, 176, k), mix(-78, -262, k)]} L={[-46, -110]} ears={[14 + (ugh ? 40 : 0), 10]} bend={[10, ugh ? 60 : 12]} lx={0.8} ly={0.8} />
              {[[-60, -150], [40, -60], [-20, -40], [70, -110], [30, -270], [-52, -230]].map(([x, y], i) => <path key={i} d="M-10 0C-12 -9 8 -12 12 -3C13 7 -8 10 -10 0Z" transform={`translate(${960 + x} ${B + y})`} fill="#a77b55" opacity={0.75} />)}
              {[0, 1, 2].map((i) => { const q = (t * 0.8 + i / 3) % 1; return <path key={i} d="M0 0q14 -16 0 -32t0 -32" transform={`translate(${1086 + i * 42} ${B - 170 - q * 70})`} fill="none" stroke="#8cbf4a" strokeWidth={8} strokeLinecap="round" opacity={Math.sin(q * Math.PI) * k} />; })}
              <Snail t={t} x={1290} y={B} s={0.8} flip lx={-0.8} feel={ugh ? 'shock' : 'calm'} hide={pr(t, bath, bath + 0.2) * 0.75} />
            </Set>
          );
        }],
        [spl - 0.32, () => {
          const v = knock(fly(t, [[spl - 0.32, 990, 560, 1.08], [splo, 960, 560, 1.08], [rd - 0.1, 880, 558, 1.1], [L(3), 880, 558, 1.11]]), t, spl, 14);
          const tx = kf(t, [[spl, 1440], [splo, 1340], [rd - 0.15, 830], [rd + 0.2, 800]], eio), rock = sn(t, 1.05) * 3 * (1 - pr(t, rd - 0.2, rd + 0.1)), foam = kf(t, [[spl, 0], [splo + 0.3, 1.15], [ten + 0.3, 1.35], [no2, 1.3], [no2 + 0.35, 0.8]]);
          const dive = pr(t, spl - 0.3, spl, lin), sink = pr(t, no2 - 0.02, no2 + 0.3, ei), row = Math.sin(t * 7);
          return (
            <Set id="wall" v={v}>
              <Clock x={985} y={246} r={134} min={bathMinutes(t)} hour={4 + bathMinutes(t) / 60} arc={[0, bathMinutes(t)]} />
              <Kid t={t} id="no" x={250} y={FLOOR + 4} k={0.54} mood={t > no2 - 0.05 ? 'sly' : 'happy2'} was="happy2" since={no2 - 0.05} lx={0.8} ly={0.3} lean={3 * bump(t, no2 - 0.1, no2 + 0.35)} />
              {/* the wet floor */}
              <ellipse cx={mix(1440, 1100, pr(t, spl, ten + 0.5))} cy={1052} rx={380 * pr(t, spl, splo)} ry={20} fill="#bfe3f4" opacity={0.75} />
              {t < spl && <Dash t={t} x={1700 - 260 * dive} y={560 + dive * dive * 260 - 150 * Math.sin(dive * Math.PI)} s={0.6} flip a={-dive * 50} p={1} feel="shock" />}
              {t >= spl && (
                <Tub t={t} x={tx} y={FLOOR - 4 - Math.abs(sn(t, 1.05)) * 5} s={0.92} a={rock} foam={foam} inside={
                  <g transform={`translate(0 ${sink * 230})`}>
                    {/* only two ears and two eyes come out of the tower of foam */}
                    <Jaldi t={t} x={0} y={-212} s={0.84} shade={0} legs={false} feel={t > no2 ? 'sad' : t > rd - 0.1 ? 'huge' : 'bliss'} talk={bump(t, rd, rd + 0.35)} lx={t > rd - 0.1 ? -0.8 : 0} R={[150, -120 + row * 30]} L={[-120, -90]} ears={[12 + row * 4, 12]} bend={[16, 16]}
                      mid={t > splo && t < rd ? <g transform={`translate(170 ${-120 + row * 30}) rotate(${-24 + row * 16})`}><rect x={-8} y={-110} width={16} height={220} rx={8} fill="url(#wood)" stroke={INK} strokeWidth={5} /><rect x={-24} y={90} width={48} height={52} rx={10} fill="#eab84a" stroke={INK} strokeWidth={5} /></g> : null}
                      hat={<g fill="url(#foam)" stroke="#8fb4cc" strokeWidth={4}>{[[-30, -72, 26], [4, -92, 32], [34, -70, 24]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r * cl((t - spl) * 2)} />)}</g>} />
                  </g>} />
              )}
              {t >= ten && <g transform={`translate(${tx} ${FLOOR - 134}) rotate(${rock})`}><Line t={t} a={ten} x={0} y={0} s={62} c="#2f7fc0" edge="#ffffff" bits={[{q: '10'}, {q: 'minutes', a: ten + 0.12}]} /></g>}
              {t > spl && t < spl + 1 && [...Array(18)].map((_, i) => { const d = t - spl, g = -Math.PI * (0.1 + 0.8 * rnd(i)), u = 500 + rnd(i * 3) * 500, y = 760 + Math.sin(g) * u * d + 900 * d * d; return y > 1050 ? null : <path key={i} transform={`translate(${1440 + Math.cos(g) * u * d} ${y}) scale(${12 + rnd(i * 7) * 12})`} d="M0-1.4C.5-.5 .8 0 .8.4A.8.8 0 0 1-.8.4C-.8 0-.5-.5 0-1.4Z" fill="#cfeeff" stroke="#6fa6c4" strokeWidth={0.18} />; })}
              <Bubbles t={t} a={spl + 0.2} x={tx} y={760} n={16} w={520} h={520} />
            </Set>
          );
        }],
      ])}
      <Air t={t} />
    </g>
  );
};

/** the mirrored print: a true mirror of the sign's own letters */
const Print: React.FC = () => <g transform="translate(0 -58) scale(-1 1)"><Wet s={36} drips={false} shine={false} /></g>;

/* 3  "Some things take hours. This paint needs a few hours to dry." Jaldi waits one minute. Then he sits on it. Now the sign says carrots, and so does Jaldi. */
const S3: React.FC<T> = ({t}) => {
  const hr = wd(3, 'hours'), thi = wd(3, 'This') - 0.15, dry = wd(3, 'dry'), wa = wd(3, 'Jaldi') - 0.15, one = wd(3, 'one'), then = wd(3, 'Then') - 0.1, sit = wd(3, 'sits'), it = wd(3, 'it') + 0.2, now = wd(3, 'Now') - 0.2, says = wd(3, 'says'), and = wd(3, 'and') - 0.1, so = wd(3, 'so'), j2 = wd(3, 'Jaldi', 2);
  const lying = (x: number, y: number, press: number) => (
    <g>
      <Pot x={x - 205} y={B + 12} s={0.78} /><Pot x={x + 205} y={B + 12} s={0.78} />
      <g transform={`translate(${x} ${y + press * 10})`}>
        <path d={`M-318 30L-282 -50H282L318 30V52H-318Z`} fill="#8f5a2c" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M-318 30H318" stroke={INK} strokeWidth={5} />
        <path d="M-318 30L-282 -50H282L318 30Z" fill="url(#wood)" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M-290 20L-262 -41H262L290 20Z" fill="#fffaf0" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <g transform="translate(0 -9) scale(1.02 .46)"><Wet s={104} drips={false} /></g>
      </g>
    </g>
  );
  return (
    <g>
      <Paint />
      {shots(t, [
        [0, () => {
          const v = knock(fly(t, [[L(3) - 0.4, 700, 620, 1.36], [hr, 640, 620, 1.36], [thi, 620, 625, 1.42]]), t, hr, 12), fluff = 1 - pr(t, hr - 0.1, hr + 0.4);
          return (
            <Set id="inside" v={v}>
              <Labels t={t} when={pushed().slice(0, 2)} />
              {/* fresh from the bath: a ball of fluff, which shakes itself flat */}
              <g transform={`translate(${870 + sn(t, 0.09) * 7 * bump(t, L(3) + 0.1, L(3) + 0.8)} 0)`}>
                {fluff > 0 && [...Array(16)].map((_, i) => <circle key={i} cx={Math.cos((i / 16) * 6.283) * 84 * fluff} cy={S - 88 + Math.sin((i / 16) * 6.283) * 92 * fluff} r={32 * fluff} fill="url(#fur)" stroke={INK} strokeWidth={5} />)}
                <Jaldi t={t} x={0} y={S + 6} s={0.8} fat={0.5 * fluff} feel={t > hr - 0.05 ? 'shock' : 'bliss'} lx={-0.8} turn={t > hr - 0.05 ? -0.9 : 0} ears={[20 - 10 * fluff, 20]} bend={[14, 14]} />
              </g>
              {t < L(3) + 1 && [...Array(14)].map((_, i) => { const d = cl((t - L(3) - 0.05) / 0.7), g = (i / 14) * 6.283; return d > 0 && d < 1 ? <circle key={i} cx={870 + Math.cos(g) * (90 + 240 * d)} cy={S - 120 + Math.sin(g) * (80 + 170 * d) + d * d * 90} r={9 * (1 - d * 0.6)} fill="#d6f0ff" stroke="#6fa6c4" strokeWidth={2.5} /> : null; })}
              <Snail t={t} x={1130} y={S + 4} s={0.62} flip lx={-0.9} feel="calm" />
            </Set>
          );
        }],
        [thi, () => {
          const v = fly(t, [[thi, 1140, 600, 1.42], [wa, 1130, 600, 1.45]]), stroke = Math.sin((t - thi) * 8), lean = -0.8 + stroke * 0.8;
          const [bx, by] = at('brush', 750, 1120, 0.6, 716, 458, 0), n = pr(t, thi + 0.1, wd(3, 'hours', 2), lin);
          return (
            <Set id="inside" v={v}>
              <LI t={t} id="brush" x={750} lean={lean} mood="happy2" lx={0.7} ly={0.5} />
              <g transform={`translate(${bx + 160} ${by + 8}) scale(.8)`}><SignBoard first={n} stick={340} /></g>
              <clipPath id="handfront"><rect x={bx - 230} y={by - 160} width={330} height={230} /></clipPath>
              <g clipPath="url(#handfront)"><Kid t={t} id="brush" x={750} y={1120} k={0.6} lean={lean} mood="happy2" lx={0.7} ly={0.5} /></g>
              <Mound x={bx + 160} y={S} s={0.6} />
              <Jaldi t={t} x={1500} y={S + 6} s={0.66} feel="huge" lx={-0.9} ly={-0.3} turn={-0.9} L={[-30, -130]} R={[24, -128]} sq={Math.abs(sn(t, 0.5)) * 0.04} />
            </Set>
          );
        }],
        [wa, () => {
          const X = 800, Y = 790, v = knock(fly(t, [[wa, 980, 700, 1.36], [then, 960, 620, 1.28], [sit - 0.05, 900, 600, 1.3], [sit + 0.2, 850, 640, 1.5], [it, 830, 610, 1.85], [now, 820, 590, 2]]), t, sit + 0.05, 16);
          const up = pr(t, then, sit, lin), on = t >= sit, tap = Math.max(0, Math.sin(t * 22)), min = pr(t, one, wd(3, 'minute') + 0.2, lin);
          return (
            <Set id="bed" v={v}>
              {lying(X, Y, ring(t, sit, 4, 5))}
              <Clock x={1420} y={B - 72} r={84} min={min} hour={5} arc={[0, min]} a={-6} />
              <Jaldi t={t} x={on ? X : mix(1225, X, up)} y={on ? Y + 6 : mix(B, Y + 6, up) - Math.sin(up * Math.PI) * 150} s={0.98} shade={on ? 0 : 0.24 * (1 - up)} sq={on ? 0.06 + ring(t, sit, 3.5, 5) * 0.2 : up > 0 ? -0.07 : 0} feel={t > it ? 'guilty' : on ? 'bliss' : t > one ? 'sly' : 'flat'} lx={t > it ? 0 : on ? 0 : 0.9} ly={t > it ? 0.1 : 0.4} turn={on ? 0 : t > one ? -0.7 : 0.8} feet={[0, on || up > 0 ? 0 : tap * 16]} L={on ? [-88, -34] : [-30, -112]} R={on ? [88, -34] : [30, -108]} ears={[14, 14]} bend={[t > it ? 70 : 12, t > it ? 50 : 14]} />
              {on && t < sit + 0.7 && [-1, 1].flatMap((d) => [0, 1, 2, 3].map((i) => { const q = (t - sit) / 0.7, g = 0.35 + i * 0.28; return <ellipse key={d + '' + i} cx={X + d * (100 + Math.cos(g) * 230 * q)} cy={Y + 8 - Math.sin(g) * 190 * q + 320 * q * q} rx={9 - i} ry={12 - i} fill={PAINT} stroke="#b84f12" strokeWidth={2.5} />; }))}
              <Snail t={t} x={1590} y={B + 4} s={0.8} flip lx={-0.9} feel={on ? 'shock' : 'calm'} />
            </Set>
          );
        }],
        [now, () => {
          // the sign, up in his paws ...
          const v = fly(t, [[now, 960, 640, 1.12], [and, 960, 640, 1.18]]), k = popIn(t, now, 0.3);
          return (
            <Set id="bed" v={v}>
              <Glow x={960} y={600} r={430} c="#fff3c4" o={0.7} />
              <Jaldi t={t} x={960} y={B} s={1.25} feel="guilty" lx={0} ly={0.5} head={[0, -4, sn(t, 1.2) * 3]} ears={[24, 24]} bend={[60, 60]} armsBack L={[-60, -90]} R={[60, -90]} />
              <g transform={`translate(960 ${mix(1150, 800, k)}) rotate(${ring(t, now + 0.2, 3, 4) * 4 + sn(t, 3) * 0.8}) scale(1.32)`}>
                <SignBoard />
                {[-1, 1].map((d) => <g key={d}><ellipse cx={d * 215} cy={-80} rx={30} ry={21} fill="#fff" stroke={INK} strokeWidth={5.5} /><path d={`M${d * 215 - 9} -76v9M${d * 215 + 6} -76v9`} stroke={INK} strokeWidth={3} /></g>)}
              </g>
            </Set>
          );
        }],
        [and, () => {
          // ... and he turns round
          const turn = pr(t, and + 0.05, so + 0.05, eio), bk = turn > 0.5, sx = Math.max(0.08, Math.abs(1 - 2 * turn)), v = fly(t, [[and, 960, 660, 1.15], [so + 0.1, 960, 640, 1.24], [L(4) - 0.3, 960, 650, 1.3]]), peek = t > j2 + 0.15, wag = sn(t, 0.36) * 4 * pr(t, so + 0.1, so + 0.4);
          return (
            <Set id="bed" v={v}>
              <Glow x={960} y={780} r={430} c="#fff3c4" o={0.7} />
              <g transform={`translate(${960 + wag * 3} 0) scale(${sx} 1)`}>
                <Jaldi t={t} x={0} y={B + 40} s={1.5} a={wag * 0.7} view={bk ? 'back' : 'front'} fat={0.42} feel={peek ? 'shock' : 'guilty'} peek={peek} turn={peek ? 0.8 : 0} ly={peek ? 0.9 : 0.2} lx={peek ? 0.6 : 0} print={<Print />} L={bk ? [-88, -196] : REST[0]} R={bk ? [88, -196] : REST[1]} ears={[14, 14]} bend={peek ? [6, 6] : [40, 40]} sq={ring(t, so + 0.05, 3, 5) * 0.05} />
              </g>
              <Snail t={t} x={1440} y={B + 30} s={0.95} flip lx={-0.9} ly={0.2} feel={bk ? 'shock' : 'calm'} />
            </Set>
          );
        }],
      ])}
      <Air t={t} />
    </g>
  );
};

/** the five window panes of "bed", one for each sunrise */
const PANES = [681, 866, 1055, 1236, 1449];
/* 4  "Some things take days. This radish seed needs a few days, just to peep out." One, two, three, four, five. Hello, little leaf! */
const S4: React.FC<T> = ({t}) => {
  const da = wd(4, 'days'), thi = wd(4, 'This') - 0.12, seed = wd(4, 'seed'), few = wd(4, 'few'), peep = wd(4, 'peep') - 0.1, one = wd(4, 'One') - 0.35, hi = wd(4, 'Hello');
  return (
    <g>
      <Paint />
      {shots(t, [
        [0, () => {
          const v = knock(fly(t, [[L(4) - 0.4, 700, 600, 1.34], [thi, 700, 600, 1.36]]), t, da, 12);
          return (
            <Set id="inside" v={v}>
              <Labels t={t} when={pushed().slice(0, 3)} />
              <Jaldi t={t} x={1060} y={S + 6 - bump(t, da - 0.02, da + 0.4) * 90} s={0.8} feel={t > da - 0.05 ? 'shock' : 'huge'} lx={-0.8} turn={-0.8} talk={bump(t, L(4), L(4) + 0.4)} sq={-0.1 * bump(t, da, da + 0.4) + ring(t, da + 0.4, 4, 6) * 0.1} ears={[16, 16 + 30 * bump(t, da, da + 0.6)]} />
              <Snail t={t} x={1250} y={S + 4} s={0.6} flip lx={-0.9} />
            </Set>
          );
        }],
        [thi, () => {
          const drop = few - 0.1, v = fly(t, [[thi, 900, 700, 1.92], [seed + 0.2, 910, 700, 1.92], [drop + 0.3, 930, 740, 1.6], [one, 930, 700, 1.4]]), q = pr(t, drop, drop + 0.32, ei), k = t > drop + 0.32, pat = bump(t, drop + 0.45, drop + 0.65) + bump(t, drop + 0.7, drop + 0.9), lie = pr(t, peep, peep + 0.3);
          return (
            <Set id="bed" v={v}>
              <Mound x={985} y={B} s={0.72 * popIn(t, drop + 0.36, 0.25)} q={pat} />
              {!k && <ellipse cx={985} cy={B - 6} rx={34} ry={9} fill="#3b2416" />}
              <Jaldi t={t} x={800} y={B + 4} s={0.98} a={lie * 12} sq={lie * 0.12} feel={t > peep ? 'huge' : k ? 'happy' : 'happy'} lx={0.8} ly={0.7} turn={0.8} head={[lie * 36, lie * 54, lie * 10]} R={k ? mp([120, -130], [176, -60], pat) : mp([96, -206], [150, -160], q)} L={[-40, -90]} bend={[14 + lie * 40, 14 + lie * 50]} />
              {/* the seed on his paw is tiny, so it shines */}
              {!k && <g><Glow x={mix(908, 985, q)} y={mix(B - 226, B - 10, q)} r={40} c="#fff3a8" o={0.8} /><Seed x={mix(908, 985, q)} y={mix(B - 226, B - 10, q)} s={1.1} a={q * 300} /></g>}
            </Set>
          );
        }],
        [one, () => {
          const n = sunrises(t + 0.12), v = fly(t, [[one, 960, 540, 1.04], [L(5), 960, 545, 1.06]], 0.4), g = popIn(t, hi, 0.4), night = [0, 1, 2, 3, 4].reduce((m, i) => Math.max(m, bump(t, sunAt(i) - 0.32, sunAt(i) + 0.02)), 0);
          const pose: Partial<JaldiProps>[] = [
            {feel: 'huge', head: [36, 50, 14], a: 10, bend: [40, 60]}, {feel: 'flat', head: [0, 0, 0], L: [-30, -112], R: [30, -108]}, {feel: 'sly', a: 0, head: [24, 20, 16], R: [60, -200], turn: 0.8, lx: 1},
            {feel: 'sleep', head: [8, 26, 18], bend: [90, 90]}, {feel: 'dizzy', head: [0, 6, -14], ears: [40, 40], bend: [60, 30]}, {feel: 'sad', head: [30, 34, 10], a: 6, bend: [70, 70]},
          ];
          const J: Partial<JaldiProps> = t > hi - 0.05 ? {feel: 'happy', turn: 0.8, lx: 0.9, ly: 0.7, head: [22, 26, 8], L: [-110, -250 + sn(t, 0.25) * 20], R: [140, -230 + sn(t, 0.25, 0.5) * 20], armsBack: true, sq: ring(t, hi, 3, 4) * 0.12} : pose[Math.min(5, n)];
          return (
            <Set id="bed" v={v} tint="#a58be0" to={night * 0.26}>
              {PANES.map((x, i) => { const a = sunAt(i) - 0.22, k = t < a ? 0 : pr(t, a, sunAt(i) + 0.06, back); return k > 0 ? <Sun key={x} t={t} x={x} y={mix(720, 300, k)} r={54}><g data-sun={i + 1}><Txt x={0} y={33} s={94} c="#5a2f0c">{i + 1}</Txt></g></Sun> : null; })}
              <Bars id="bed" />
              <Glow x={985} y={B - 60} r={260} c="#fff3c4" o={0.4 + 0.4 * g} />
              {g > 0 && <g transform={`translate(985 ${B - 14}) rotate(${bump(t, hi + 0.35, hi + 0.85) * 16})`}><Sprout t={t} g={g} s={1.5} /></g>}
              <Mound x={985} y={B} s={0.72} q={bump(t, hi - 0.2, hi + 0.1) * -0.6} />
              <Dirt t={t} a={hi} x={985} y={B - 20} n={12} v={300} s={0.8} />
              <Jaldi t={t} x={720} y={B + 4} s={0.98} lx={0.6} ly={0.6} {...J} seed={n} />
              <Snail t={t} x={1260} y={B + 4} s={0.85} flip lx={-0.8} feel={t > hi ? 'happy' : 'sleep'} />
              {t > hi && <Sparks t={t} n={8} x={880} y={B - 260} w={220} h={200} c="#ffffff" r={20} />}
            </Set>
          );
        }],
      ])}
      <Air t={t} />
    </g>
  );
};

/** the young radish: two leaves and a root as thin as a thread; 0,0 = where he holds the stem */
const Baby: React.FC<T & {droop: number; l?: number}> = ({t, droop, l = 150}) => (
  <g strokeLinecap="round" fill="none">
    <Sprout t={t} g={1} s={1.5} droop={droop} />
    <path d={`M0 6C${8 + sn(t, 0.9) * 8} ${l * 0.35} ${-10 + sn(t, 0.9, 0.2) * 10} ${l * 0.7} ${sn(t, 0.9, 0.4) * 16} ${l}`} stroke={INK} strokeWidth={8} /><path d={`M0 6C${8 + sn(t, 0.9) * 8} ${l * 0.35} ${-10 + sn(t, 0.9, 0.2) * 10} ${l * 0.7} ${sn(t, 0.9, 0.4) * 16} ${l}`} stroke="#ffb7cd" strokeWidth={3.6} />
  </g>
);
/* 5  Jaldi is so happy that he pulls it up to check. Pop! Now we must plant another one. */
const S5: React.FC<T> = ({t}) => {
  const hap = wd(5, 'happy'), he = wd(5, 'he') - 0.12, up = wd(5, 'up'), chk = wd(5, 'check'), pop = wd(5, 'Pop'), now = wd(5, 'Now') - 0.08, must = wd(5, 'must') - 0.08, pl = wd(5, 'plant');
  return (
    <g>
      <Paint />
      {shots(t, [
        [0, () => {
          const v = fly(t, [[L(5) - 0.4, 960, 620, 1.2], [he, 960, 650, 1.32]]), n = (t - L(5) + 0.4) * 2.3, h = Math.abs(Math.sin(n * Math.PI)), k = Math.floor(n), x = 985 + (k % 2 ? 1 : -1) * 255 * Math.cos((n % 1) * Math.PI) * -1;
          return (
            <Set id="bed" v={v}>
              <Rays x={985} y={700} n={14} r={1300} c="#fff6cf" o={0.3} a={t * 14} />
              <BedFront id="bed" />
              <g transform={`translate(985 ${B - 14}) rotate(${sn(t, 0.87) * 10})`}><Sprout t={t} g={1} s={1.5} /></g>
              <Mound x={985} y={B} s={0.72} />
              <Jaldi t={t} x={x} y={B + 14 - h * 170} s={0.98} a={sn(t, 0.87) * 10} feel={t > hap ? 'bliss' : 'happy'} sq={0.12 - h * 0.2} L={[-124, -262 + h * 30]} R={[124, -262 + h * 30]} ears={[20 + h * 20, 20 + h * 20]} bend={[50 - h * 60, 50 - h * 60]} shade={0.24 - h * 0.14} />
              <Snail t={t} x={1420} y={B + 4 - bump(t % 0.87, 0, 0.4) * 14} s={0.9} flip lx={-0.8} feel="happy" />
              <Confetti t={t} a={hap} x={985} y={600} n={26} v={620} />
            </Set>
          );
        }],
        [he, () => {
          const v = knock(fly(t, [[he, 930, 740, 1.75], [pop - 0.1, 930, 700, 2], [pop + 0.12, 940, 640, 1.6], [now, 940, 640, 1.66]]), t, pop, 14), pull = kf(t, [[he + 0.1, 0], [up, 0.45], [chk + 0.2, 0.6], [pop - 0.06, 1]]), out = t >= pop, hold = pr(t, pop, pop + 0.22, back), y = B - 60 - pull * 120;
          const g = guiltyAt(t, pop);
          return (
            <Set id="bed" v={v}>
              <Glow x={960} y={700} r={330} c="#fff3c4" o={0.6} />
              {!out && <g transform={`translate(985 ${y + 52})`}><g transform={`scale(${1 - pull * 0.1} ${1 + pull * 0.25})`}><Sprout t={t} g={1} s={1.5} /></g><path d={`M0 6V${B - y - 60}`} stroke={INK} strokeWidth={12 - pull * 5} /><path d={`M0 0V${B - y - 60}`} stroke="#c7e79a" strokeWidth={6 - pull * 3} /></g>}
              <Mound x={985} y={B} s={0.72} q={out ? 0.5 : -pull * 0.6} />
              <Jaldi t={t} x={mix(850, 860, hold)} y={B + 6} s={0.98} a={out ? ring(t, pop, 3, 5) * 6 : -pull * 13} sq={out ? ring(t, pop, 4, 6) * 0.14 : pull * 0.05 + sn(t, 0.08) * 0.01 * pull} feel={out ? (t < pop + 0.12 ? 'shock' : 'guilty') : pull > 0.15 ? 'strain' : 'happy'} lx={out ? (g ? 0 : 0.9) : 0.9} ly={out ? 0 : 0.6} turn={out ? (g ? 0 : 0.7) : 0.7} ears={[14, 14]} bend={out && t > pop + 0.12 ? [70, 80] : [-20 * pull + 10, -20 * pull + 10]}
                L={out ? [-52, -84] : [mix(60, 100, 1 - pull), mix(-86, -120, pull)]} R={out ? mp([120, -190], [158, -214], hold) : [mix(118, 142, 1 - pull), mix(-74, -112, pull)]} mid={out ? <g transform="translate(158 -226) scale(.82)"><Baby t={t} droop={pr(t, pop + 0.15, pop + 0.5)} /></g> : null} />
              <Dirt t={t} a={pop} x={985} y={B - 20} n={14} v={380} s={0.8} />
              <Snail t={t} x={1230} y={B + 4} s={0.85} flip lx={-0.8} feel={out ? 'shock' : 'calm'} />
            </Set>
          );
        }],
        [now, () => {
          const v = fly(t, [[now, 900, 540, 1.12], [must, 900, 545, 1.14], [must + 0.4, 930, 556, 1.17], [L(6), 935, 556, 1.19]]), d = t > must, q = pr(t, pl - 0.05, pl + 0.32, ei), k = t > pl + 0.32, px = 1025;
          return (
            <Set id="bed" v={v}>
              <LB t={t} id={d ? 'down' : 'ohno'} x={d ? 700 : 760} mood={d ? 'happy2' : 'shock'} was={d ? 'worry' : undefined} since={must} lx={d ? 0.7 : 0.4} ly={0.7} lean={d ? 2 * bump(t, pl - 0.1, pl + 0.3) : 0} dip={0.02 * bump(t, now, now + 0.3)} />
              <Pot x={px} y={B + 20} s={0.98} sq={ring(t, pl + 0.32, 4, 7) * 0.08}>{k && <g transform="scale(.6)"><Mound x={0} y={6} s={1} /></g>}</Pot>
              {!k && t > must + 0.1 && <g><Glow x={px} y={mix(700, B - 124, q)} r={44} c="#fff3a8" o={0.8} /><Seed x={px} y={mix(700, B - 124, q)} s={1.3} a={q * 260} /></g>}
              <Jaldi t={t} x={1330} y={B + 10} s={0.98} feel={k ? 'huge' : 'guilty'} lx={-0.8} ly={d ? 0.2 : -0.4} turn={-0.8} L={k ? [-58, -78] : [-168, -194]} R={[40, -86]} mid={k ? null : <g transform="translate(-168 -206) scale(.82)"><Baby t={t} droop={1} /></g>} bend={k ? [10, 10] : [70, 70]} />
              <Dirt t={t} a={pl + 0.34} x={px} y={B - 130} n={6} v={200} s={0.6} />
            </Set>
          );
        }],
      ])}
      <Air t={t} />
    </g>
  );
};
const guiltyAt = (t: number, pop: number) => t > pop + 0.32;

/* 6  So he spins the hands of the clock. Ready? Boing! No. You can push a clock. You cannot push time. */
const S6: React.FC<T> = ({t}) => {
  const sp = wd(6, 'spins') - 0.1, rd = wd(6, 'Ready'), bo = wd(6, 'Boing'), you = wd(6, 'You') - 0.15, push = wd(6, 'push'), clk = wd(6, 'clock', 2), you2 = wd(6, 'You', 2) - 0.12, push2 = wd(6, 'push', 2), tm = wd(6, 'time');
  const CKX = 1130, CKY = 440, R = 215;
  return (
    <g>
      <Paint />
      {shots(t, [
        [0, () => {
          const turns = t < sp ? 0 : 7.2 * cl((t - sp) / (bo - sp)) ** 1.7, min = 8 + turns * 60, hr = 9 + min / 60, out = t >= bo, v = knock(fly(t, [[L(6) - 0.4, 1080, 540, 1.22], [sp, 1090, 520, 1.34], [rd - 0.2, 1100, 500, 1.45], [bo, 1090, 520, 1.36], [bo + 0.25, 1060, 540, 1.12], [you, 1060, 560, 1.14]]), t, bo, 26, 0.6);
          const a = min * 6, k = R / 200, hx = CKX + Math.sin((a * Math.PI) / 180) * 120 * k, hy = CKY - Math.cos((a * Math.PI) / 180) * 120 * k, sl = t < bo ? 0 : 270 * pr(t, bo, bo + 0.12, eo) * (1 + ring(t, bo + 0.12, 3.4, 3) * 0.35), speed = cl((t - sp) / 1.2);
          const fl = cl((t - bo) / 0.75), jx = mix(CKX - 40, 860, fl), jy = mix(CKY - 70, S + 6, fl * fl) - Math.sin(fl * Math.PI) * 30;
          return (
            <Set id="inside" v={v}>
              {/* the real Sun outside: it does not move at all */}
              <Sun t={1} x={1440} y={250} r={56} feel={out ? 'flat' : 'calm'} lx={-0.8} ly={0.3} rays={false} />
              <Bars id="inside" />
              <Pot x={1480} y={S + 14} s={0.8}><g transform="scale(.6)"><Mound x={0} y={6} /></g></Pot>
              <Mound x={CX + 90} y={S + 4} s={0.6} />
              <g stroke={INK} strokeLinejoin="round"><rect x={CKX - 17} y={CKY + 190} width={34} height={S - CKY - 180} fill="url(#brass)" strokeWidth={6} /><path d={`M${CKX - 74} ${S + 8}Q${CKX - 60} ${S - 26} ${CKX - 17} ${S - 34}H${CKX + 17}Q${CKX + 60} ${S - 26} ${CKX + 74} ${S + 8}Z`} fill="url(#brass)" strokeWidth={6} /></g>
              <Clock x={CKX} y={CKY} r={R} min={out ? 32 + ring(t, bo, 2.5, 2.5) * 8 : min} hour={out ? 5.4 + ring(t, bo, 2, 2.5) : hr} numbers={out ? 0 : 12} a={out ? ring(t, bo, 5, 5) * 7 : speed * Math.sin(t * 60) * 1.2} />
              {/* he rides on the long hand like a fan */}
              {!out && (t > sp - 0.45 ? [0.05, 0.025, 0].map((d, i) => {
                const b = t - d, tu = b < sp ? 0 : 7.2 * cl((b - sp) / (bo - sp)) ** 1.7, g = (8 + tu * 60) * 6, on = pr(t, sp - 0.45, sp - 0.05, eio), X = CKX + Math.sin((g * Math.PI) / 180) * (88 * k + 150 * Math.max(speed, 0.2)), Y = CKY - Math.cos((g * Math.PI) / 180) * (88 * k + 150 * Math.max(speed, 0.2));
                return i < 2 && speed < 0.3 ? null : <g key={i} opacity={i === 2 ? 1 : 0.2 + i * 0.1}><Jaldi t={t} x={mix(1300, X, on)} y={mix(S + 6, Y, on) - Math.sin(on * Math.PI) * 120 + 150 * on * (1 - speed) * 0} s={0.5} a={g + 180 + (1 - on) * (180 - (g % 360))} shade={0} feel={t > rd - 0.05 ? 'dizzy' : speed > 0.4 ? 'happy' : 'sly'} talk={bump(t, rd, rd + 0.35)} L={[-30, -300]} R={[30, -300]} ears={[14 + speed * 26, 14 + speed * 26]} bend={[speed * 50, speed * 50]} head={[0, 20, 0]} /></g>;
              }) : <Jaldi t={t} x={1300} y={S + 6} s={0.62} feel="sly" lx={-0.8} ly={-0.8} turn={-0.7} L={[-26, -128]} R={[20 + sn(t, 0.25) * 8, -126]} />)}
              {!out && speed > 0.25 && <g fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={speed * 0.75}>{[0, 1, 2].map((i) => { const g = a - 70 - i * 95, r = R * 0.62 + i * 26, p = (q: number) => `${CKX + Math.sin((q * Math.PI) / 180) * r} ${CKY - Math.cos((q * Math.PI) / 180) * r}`; return <path key={i} d={`M${p(g)}A${r} ${r} 0 0 1 ${p(g + 56)}`} />; })}</g>}
              {out && <g transform={`translate(${CKX} ${CKY}) rotate(${-14 + ring(t, bo + 0.1, 2.6, 2.4) * 22})`}><Spring l={sl} w={40} n={8} /><g transform={`translate(0 ${-sl})`}><circle r={20} fill="url(#brass)" stroke={INK} strokeWidth={6} /></g></g>}
              {/* the numbers rain down */}
              {out && [...Array(12)].map((_, i) => {
                const g = ((i + 1) / 6) * Math.PI, d = t - bo, vx = Math.sin(g) * 210 + (rnd(i) - 0.5) * 160, vy = -330 - rnd(i * 3) * 330, X = CKX + Math.sin(g) * 126 + vx * d, Y0 = CKY - Math.cos(g) * 126 + vy * d + 900 * d * d, Y = Math.min(S - 6 + rnd(i * 5) * 14, Y0);
                return <g key={i} transform={`translate(${X - (Y0 > Y ? vx * Math.max(0, d - 0.95) : 0)} ${Y}) rotate(${Y0 > Y ? rnd(i * 9) * 70 - 35 : d * 400 * (rnd(i * 2) - 0.5)})`}><Txt x={0} y={17} s={50} c={INK}>{i + 1}</Txt></g>;
              })}
              {out && <Jaldi t={t} x={jx} y={jy} s={0.66} a={fl < 1 ? fl * 360 : 0} feel="dizzy" sq={fl >= 1 ? ring(t, bo + 0.75, 4, 5) * 0.2 : -0.08} L={fl < 1 ? [-120, -210] : [-70, -40]} R={fl < 1 ? [120, -210] : [70, -40]} ears={[34, 30]} bend={[60, 40]} head={[0, 0, sn(t, 0.7) * 8]} />}
              <Snail t={t} x={1330} y={S + 4} s={0.62} flip lx={-0.7} ly={-0.6} feel={out ? 'shock' : 'calm'} hide={out ? 0.7 * bump(t, bo, bo + 1.4) : 0} />
            </Set>
          );
        }],
        [you, () => {
          // you can push a clock: one finger, and round it goes
          const v = fly(t, [[you, 960, 690, 1.5], [you2, 980, 690, 1.62]]), g = t < push ? 0 : 1.15 * eo(cl((t - push) / 1.15)), bonk = t > clk + 0.02 ? 1 : 0, poke = bump(t, push - 0.15, push + 0.3);
          return (
            <Set id="bed" v={v}>
              <Clock x={1080} y={B - 190} r={200} min={43 + g * 57} hour={4 + g} numbers={0} a={-8} />
              <g transform={`translate(1080 ${B - 190}) rotate(${60 + ring(t, push, 2, 2) * 12})`}><Spring l={215} w={30} n={7} /></g>
              <Jaldi t={t} x={740} y={B + 6} s={0.98} a={poke * 5 - bonk * ring(t, clk, 3, 4) * 12} feel={bonk ? 'dizzy' : t > push + 0.1 ? 'happy' : 'sly'} lx={0.9} turn={0.8} R={mp([110, -160], [186, -176], poke)} L={[-52, -84]} sq={ring(t, clk, 4, 5) * 0.1 * bonk} />
              {[[600, 3], [900, 7], [1290, 5], [1390, 12]].map(([x, q], i) => <g key={i} transform={`translate(${x} ${B + 44}) rotate(${i * 50 - 60})`}><g stroke="#fff6df" strokeWidth={9} strokeLinejoin="round" paintOrder="stroke"><Txt x={0} y={17} s={60} c={INK}>{q}</Txt></g></g>)}
              {bonk > 0 && [0, 1, 2].map((i) => <Spark key={i} x={745 + Math.cos(t * 5 + i * 2.1) * 105} y={B - 330 + Math.sin(t * 5 + i * 2.1) * 26} r={26} c="#ffd23a" />)}
            </Set>
          );
        }],
        [you2, () => {
          // you cannot push time: the Sun does not move, however hard he pushes
          const v = fly(t, [[you2, 960, 560, 1.12], [L(7), 960, 540, 1.16]], 0.3), p = pr(t, push2 - 0.35, push2), sl = pr(t, tm + 0.3, L(7), ei), slip = Math.sin(t * 26) * p * (1 - sl);
          return (
            <Set id="bed" v={v}>
              <Sun t={1} x={960} y={400} r={150} feel={t > push2 - 0.1 ? 'flat' : 'calm'} lx={0} ly={t > push2 - 0.1 ? 1 : 0.2} rays={false} />
              <g opacity={0.9}>{[...Array(12)].map((_, i) => <path key={i} transform={`translate(960 400) rotate(${i * 30})`} d="M-20 -172L0 -228L20 -172Z" fill="#ffc93c" stroke="#c97a17" strokeWidth={6} strokeLinejoin="round" />)}</g>
              <Bars id="bed" />
              <Mound x={1330} y={B + 14} s={0.8} />
              <Jaldi t={t} x={860} y={B - 10 + sl * 26} s={1.12} view="back" a={12 * p * (1 - sl)} sq={-0.12 * p + sl * 0.25} L={[-46, mix(-150, -345, p * (1 - sl * 0.7))]} R={[70, mix(-150, -345, p * (1 - sl * 0.7))]} feet={[Math.max(0, slip) * 26, Math.max(0, -slip) * 26]} ears={[20 + p * 52, 20 + p * 52]} bend={[20 + p * 40, 20 + p * 40]} />
              {p > 0.8 && sl < 0.2 && [...Array(6)].map((_, i) => { const q = (t * 2.4 + i / 6) % 1; return <path key={i} d="M-9 3L-4 -8L7 -7L10 4L1 9Z" transform={`translate(${800 - q * 150 - i * 8} ${B - 10 - Math.sin(q * Math.PI) * 70}) rotate(${q * 300})`} fill="#7a4d30" stroke="#4a2c1b" strokeWidth={2.5} />; })}
              <Snail t={t} x={1190} y={B + 4} s={0.95} flip lx={-0.8} ly={-0.3} />
            </Set>
          );
        }],
      ])}
      <Air t={t} />
    </g>
  );
};

const CAX = 985, CAY = 235, C = 118;
const sq = (i: number): P => { const [x, y] = cell(i, C); return [CAX + x, CAY + y]; };
const WeekLine: React.FC<T & {a: [number, number, number]}> = ({t, a}) => <Line t={t} x={CAX} y={CAY + 66} s={66} c="#ffffff" bits={[{q: '7', a: a[0]}, {q: 'days', a: a[0] + 0.06}, {q: '=', a: a[1]}, {q: '1', a: a[2]}, {q: 'week', a: a[2] + 0.05}]} />;
/* 7  Grandfather hangs up a calendar. One square is one day. Seven days make one week. */
const S7: React.FC<T> = ({t}) => {
  const ha = wd(7, 'hangs'), ca = wd(7, 'calendar') - 0.05, one = wd(7, 'One') - 0.18, sqr = wd(7, 'square'), day = wd(7, 'day'), sev = wd(7, 'Seven'), mk = wd(7, 'make'), wk = wd(7, 'one', 3);
  return (
    <g>
      <Paint />
      {shots(t, [
        [0, () => {
          const land = ca + 0.28, roll = t < ca ? 0.07 : 0.07 + 0.93 * pr(t, ca, land, ei), v = knock(fly(t, [[L(7) - 0.4, 930, 576, 1.1], [ca, 940, 576, 1.1], [land + 0.1, 960, 570, 1.06], [one, 960, 570, 1.07]]), t, land, 12), bonk = t > land - 0.06;
          return (
            <Set id="wall" v={v}>
              <Jaldi t={t} x={1210} y={FLOOR} s={0.62} feel={bonk ? 'dizzy' : 'huge'} ly={-0.8} lx={-0.4} sq={bonk ? 0.24 * (1 - pr(t, land + 0.25, land + 0.6)) + ring(t, land, 4, 4) * 0.1 : 0} bend={bonk ? [80, 80] : [8, 8]} ears={bonk ? [60, 60] : [12, 12]} />
              <g transform={`translate(${CAX} ${CAY}) rotate(${ring(t, ha, 2, 2) * 1.5})`} opacity={1}><Calendar t={t} c={C} roll={Math.min(1, roll) } /></g>
              <Kid t={t} id="hang" x={838} y={FLOOR + 5} k={0.645} mood="happy2" lx={0.6} ly={t > ca ? 0.9 : -0.4} lean={1.5 * bump(t, ha - 0.2, ha + 0.4)} seed={0.2} />
              {bonk && [0, 1, 2].map((i) => <Spark key={i} x={1210 + Math.cos(t * 6 + i * 2.1) * 90} y={FLOOR - 40 + Math.sin(t * 6 + i * 2.1) * 20} r={24} c="#ffd23a" />)}
            </Set>
          );
        }],
        [one, () => {
          const n = weekDays(t), v = fly(t, [[one, 945, 574, 1.1], [sev, 955, 574, 1.09], [L(8), 960, 574, 1.08]]), [x1, y1] = sq(0);
          const pop = (i: number) => (i === 0 && t < sev ? 1 + 0.1 * bump(t, sqr, sqr + 0.4) + 0.03 * sn(t, 0.8) : i < 7 ? 1 + 0.18 * bump(t, sev + i * 0.13 - 0.02, sev + i * 0.13 + 0.25) : 1);
          return (
            <Set id="wall" v={v}>
              <Kid t={t} id="granlaugh" x={330} y={FLOOR + 5} k={0.645} mood={t > sev ? 'laugh' : 'happy'} was="happy" since={sev} lx={0.6} seed={0.2} lean={1.5 * sn(t, 1.6)} dip={0.01 * Math.max(0, sn(t, 0.4))} />
              <g transform={`translate(${CAX} ${CAY})`}><Calendar t={t} c={C} fill={t < sev ? 0 : n} now={t < sev && t >= sqr ? 0 : -1} pop={pop} /></g>
              <Point t={t} a={sqr + 0.1} b={sev - 0.1} x={x1 + 30} y={y1 - 34} dx={250} dy={-112} s={56}>1 day</Point>
              {t >= sev && <WeekLine t={t} a={[sev, mk, wk]} />}
              <Snail t={t} x={1480} y={FLOOR + 6} s={0.8} flip lx={-0.8} ly={-0.7} feel="happy" />
              <Jaldi t={t} x={1590} y={FLOOR} s={0.62} feel={t > sev ? 'happy' : 'calm'} lx={-0.9} ly={-0.7} turn={-0.8} L={[-50, -110]} R={[56, -100]} />
            </Set>
          );
        }],
      ])}
      <Air t={t} />
    </g>
  );
};

/** Jaldi hopping along the calendar in line 8 */
const hopper = (t: number) => {
  const R = ROWS();
  for (let r = 0; r < 3; r++) {
    const [a, b] = R[r], next = r < 2 ? R[r + 1][0] : 1e9;
    if (t < a && r === 0) return {x: sq(0)[0] - 190, y: sq(0)[1] + 50, a: 0, sq: 0.1, down: false, p: 0};
    if (t < next) {
      const u = 7 * cl((t - a) / (b - a)), i = Math.min(7, Math.floor(u)), f = u - i, X = (k: number) => (k < 0 ? sq(r * 7)[0] - C : sq(r * 7 + k)[0]), y = sq(r * 7)[1] + 50;
      if (u < 7) return {x: mix(X(i - 1), X(i), f), y: y - Math.sin(f * Math.PI) * 58, a: mix(-16, 16, f), sq: 0.12 - Math.sin(f * Math.PI) * 0.18, down: false, p: Math.sin(f * Math.PI)};
      // at the end of the row: flat on his face, then one big jump back to the start of the next row
      const jump = r < 2 ? cl((t - (next - 0.13)) / 0.13) : 0, y2 = r < 2 ? sq(r * 7 + 7)[1] + 50 : y, s = cl((t - b) / 0.08);
      if (jump > 0) return {x: mix(X(6), sq(r * 7 + 7)[0] - C, jump), y: mix(y, y2, jump) - Math.sin(jump * Math.PI) * 70, a: -10, sq: -0.1, down: false, p: 1};
      return {x: X(6) + 8 * s, y: y - 24, a: 62 * s, sq: ring(t, b, 5, 7) * 0.25, down: true, p: 1};
    }
  }
  return {x: 0, y: 0, a: 0, sq: 0, down: false, p: 0};
};
/* 8  The new radish needs about three weeks. Hop with him! One week. Two weeks. Three weeks. Pull! A fat, pink radish. Crunch! */
const S8: React.FC<T> = ({t}) => {
  const wk = wd(8, 'weeks'), hop = wd(8, 'Hop') - 0.42, pull = wd(8, 'Pull'), a_ = wd(8, 'A'), rad = wd(8, 'radish', 2), cr = wd(8, 'Crunch'), R = ROWS();
  return (
    <g>
      <Paint />
      {shots(t, [
        [0, () => {
          const v = knock(fly(t, [[L(8) - 0.4, 1010, 590, 1.36], [wk, 1010, 590, 1.36], [hop, 1010, 590, 1.38]]), t, wk, 12), g = 0.35 + 0.65 * popIn(t, L(8) + 0.1, 0.5);
          return (
            <Set id="inside" v={v}>
              <Labels t={t} when={pushed().slice(0, 4)} from={2} />
              <Pot x={1190} y={S + 14} s={0.86}><Sprout t={t} g={g} s={1.05} /></Pot>
              <Jaldi t={t} x={1370} y={S + 6} s={0.8} feel={t > wk - 0.05 ? 'shock' : 'huge'} lx={-0.9} ly={t > wk - 0.05 ? -0.5 : 0.4} turn={-0.8} L={[-124, -96]} R={[24, -120]} head={t > wk - 0.05 ? [0, 0, 0] : [-24, 20, -10]} bend={[14, 14]} ears={[14, 14 + 24 * bump(t, wk, wk + 0.5)]} />
            </Set>
          );
        }],
        [hop, () => {
          const n = hops(t), h = hopper(t), v = fly(t, [[hop, 990, 576, 1.08], [pull - 0.25, 1000, 578, 1.09]], 0.4), row = R.filter(([, b]) => t >= b).length, g = [0.12, 0.4, 0.72, 1][row], g0 = [0.12, 0.12, 0.4, 0.72][row], gg = row ? mix(g0, g, popIn(t, R[row - 1][1], 0.35)) : g;
          return (
            <Set id="wall" v={v}>
              <g transform={`translate(${CAX} ${CAY})`}><Calendar t={t} c={C} fill={n} pop={(i) => (i === n - 1 ? 1.08 : 1)} /></g>
              <WeekLine t={t} a={[0, 0, 0]} />
              {[0, 1, 2].map((r) => <Tab key={r} t={t} a={[wd(8, 'One'), wd(8, 'Two'), wd(8, 'Three', 2)][r] + 0.05} x={CAX + 3.5 * C + 21} y={sq(r * 7)[1]} s={45} c={ROWC[r]}>{['1 week', '2 weeks', '3 weeks'][r]}</Tab>)}
              {/* the radish grows a little with every row */}
              <Pot x={330} y={FLOOR + 6} s={1.15} sq={row ? ring(t, R[row - 1][1], 4, 6) * 0.08 : 0}><g transform="translate(0 4)">{gg < 0.2 ? <Sprout t={t} g={1} s={1.05} /> : <RadishTop t={t} g={gg} s={1.15} />}{gg > 0.5 && <path d={`M${-60 * gg} 8Q0 ${-44 * gg} ${60 * gg} 8Z`} fill="url(#pink)" stroke={INK} strokeWidth={5} />}</g></Pot>
              <Dash t={t} x={h.x} y={h.y} s={0.42} a={h.a} p={h.p} sq={h.sq} feel={h.down ? 'faint' : 'happy'} />
              {R.map(([, b], r) => t > b && t < b + 0.35 && [0, 1, 2, 3].map((i) => { const q = (t - b) / 0.35; return <Spark key={r + '' + i} x={sq(r * 7 + 6)[0] + 48 + Math.cos(i * 1.4 - 1.6) * 74 * q} y={sq(r * 7 + 6)[1] + 20 + Math.sin(i * 1.4 - 1.6) * 60 * q} r={20 * (1 - q)} c="#ffffff" />; }))}
              <Snail t={t} x={560} y={FLOOR + 8} s={0.8} lx={0.9} ly={-0.8} feel="happy" />
            </Set>
          );
        }],
        [pull - 0.3, () => {
          const out = a_ - 0.04, up = pr(t, out, out + 0.3, back), st = pr(t, pull - 0.2, out, eio), v = knock(knock(fly(t, [[pull - 0.3, 960, 556, 1.1], [out, 970, 566, 1.15], [out + 0.35, 950, 545, 1.06], [cr - 0.36, 950, 550, 1.1], [cr - 0.35, 1190, 670, 1.7], [L(9), 1200, 680, 1.8]]), t, out, 18), t, cr, 14), eat = t > cr - 0.35, bite = t >= cr ? 1 : 0, px = 1120;
          return (
            <Set id="bed" v={v}>
              {t > out && !eat && <Rays x={px} y={420} n={16} r={1300} c="#fff6cf" o={0.32} a={t * 12} />}
              {!eat && <LB t={t} id="cheer" x={620} mood={t > out ? 'laugh' : 'happy'} was="happy" since={out} lx={0.6} dip={0.025 * Math.max(0, sn(t, 0.42))} lean={2 * sn(t, 0.84)} />}
              <Pot x={px} y={B + 26 - st * 16 * (t < out ? 1 : 0)} s={0.95} sq={t < out ? -st * 0.08 : ring(t, out, 4, 6) * 0.14}>{t < out && <g transform={`translate(0 ${6 - st * 46})`}><g transform={`scale(1 ${1 + st * 0.12})`}><RadishTop t={t} g={1} s={1} /></g><path d="M-72 10Q0 -56 72 10Z" fill="url(#pink)" stroke={INK} strokeWidth={5} /></g>}</Pot>
              {t < out ? (
                // he stands on the rim of the pot and heaves
                <Jaldi t={t} x={px} y={B - 118 - st * 14} s={0.98} feel="strain" shade={0} sq={-st * 0.1 + sn(t, 0.09) * 0.012} L={[-26, -46]} R={[26, -46]} head={[0, 18, sn(t, 0.1) * 2]} ears={[22 + st * 14, 22 + st * 14]} bend={[-20, -20]} />
              ) : (
                <Jaldi t={t} x={1270} y={B + 8 - bump(t, out, out + 0.4) * 150} s={0.98} feel={bite ? 'happy' : eat ? 'huge' : 'happy'} chew={bite > 0} full={bite * 0.9} fat={bite * 0.15} sq={ring(t, out + 0.4, 4, 5) * 0.12 + ring(t, cr, 5, 6) * 0.06} lx={eat ? -0.6 : 0} ly={eat ? 0.3 : -0.9} turn={eat ? -0.35 : 0} L={eat ? [-150, -96] : [-104, -432]} R={eat ? [-20, -84] : [104, -432]} armsBack={!eat} ears={eat ? [14, 14] : [62, 62]} bend={eat ? [10, 10] : [30, 30]}
                  over={<g transform={eat ? `translate(${mix(-104, -84, bump(t, cr - 0.3, cr + 0.28))} ${mix(-150, -186, bump(t, cr - 0.3, cr + 0.28))}) rotate(-38) scale(.88)` : `translate(0 ${mix(-300, -520, up)}) scale(1)`}><Radish t={t} bite={bite} /></g>} />
              )}
              <Dirt t={t} a={out} x={px} y={B - 110} n={18} v={560} />
              {bite > 0 && [...Array(9)].map((_, i) => { const d = t - cr, g = rnd(i) * 6.283; return d < 0.6 ? <circle key={i} cx={1200 + Math.cos(g) * 260 * d} cy={B - 190 + Math.sin(g) * 200 * d + 600 * d * d} r={8 - i * 0.4} fill={i % 2 ? '#ee4f86' : '#fff'} stroke={INK} strokeWidth={2.5} /> : null; })}
              <Confetti t={t} a={out + 0.05} x={px} y={520} n={36} v={900} life={2.2} />
            </Set>
          );
        }],
      ])}
      <Air t={t} />
    </g>
  );
};

/* 9  "And my carrot?" Longer, says Leela. Two or three months. One month is about four weeks. Jaldi falls flat into the lettuce. */
const S9: React.FC<T> = ({t}) => {
  const mine = wd(9, 'my'), car = wd(9, 'carrot'), lo = wd(9, 'Longer') - 0.15, mo = wd(9, 'months'), one = wd(9, 'One') - 0.2, mon = wd(9, 'month'), ab = wd(9, 'about') - 0.05, pages = wd(9, 'weeks') + 0.12, ja = wd(9, 'Jaldi') - 0.12, fa = wd(9, 'falls'), hit = wd(9, 'into') + 0.02;
  return (
    <g>
      <Paint />
      {shots(t, [
        [0, () => {
          const v = fly(t, [[L(9) - 0.4, 1000, 690, 1.5], [lo, 1010, 710, 1.7]]), p = pr(t, mine - 0.05, mine + 0.2, back);
          return (
            <Set id="bed" v={v}>
              <g transform={`translate(960 ${B - 14}) rotate(${ring(t, car, 2, 3) * 10})`}><CarrotTop t={t} g={0.16} s={1.25} /></g>
              <Mound x={960} y={B} s={0.95} />
              <Jaldi t={t} x={1230} y={B + 8} s={0.98} feel={t > car - 0.1 ? 'huge' : 'happy'} full={0.9 * (1 - pr(t, L(9), L(9) + 0.25))} talk={bump(t, car, car + 0.4)} lx={t > car + 0.35 ? 0 : -0.9} ly={t > car + 0.35 ? -0.4 : 0.8} turn={-0.8} L={mp(REST[0], [-150, -96], p)} R={[36, -120]} bend={[10, 24]} head={[-10 * p, 12 * p, -6 * p]} />
              <Snail t={t} x={690} y={B + 4} s={0.85} lx={0.9} />
            </Set>
          );
        }],
        [lo, () => {
          const v = knock(fly(t, [[lo, 1370, 570, 1.5], [mo - 0.35, 1330, 575, 1.4], [one, 1310, 575, 1.4]]), t, mo, 14);
          return (
            <Set id="inside" v={v}>
              <LI t={t} id="down" x={1450} mood={t > mo ? 'happy' : 'happy2'} was="happy2" since={mo} lx={0.8} ly={0.6} lean={1.6 * bump(t, lo + 0.1, lo + 0.6)} />
              <g transform={`translate(1668 ${S - 6})`}><CarrotTop t={t} g={0.16} s={0.8} /></g><Mound x={1668} y={S + 4} s={0.6} />
              <Labels t={t} when={pushed()} from={3} />
              <Jaldi t={t} x={1800} y={S + 6} s={0.66} feel={t > mo ? 'shock' : 'huge'} lx={-0.9} ly={t > mo ? -0.6 : -0.3} turn={-0.8} ears={[14, 14]} bend={[t > mo ? -10 : 10, 10]} />
            </Set>
          );
        }],
        [one, () => {
          const rows = monthRows(t), big = t < pages, v = fly(t, [[one, 900, 572, 1.07], [pages, 895, 576, 1.08], [pages + 0.3, 965, 548, 1.02], [ja, 965, 550, 1.03]], 0.4), y4 = (sq(0)[1] + sq(27)[1]) / 2, k = pr(t, ab, ab + 0.35, back);
          return (
            <Set id="wall" v={v}>
              {big ? (
                <g>
                  <g transform={`translate(${CAX} ${CAY})`}><Calendar t={t} c={C} fill={rows * 7} pop={(i) => 1 + 0.12 * bump(t, wd(9, 'One') + 0.1 + (Math.floor(i / 7) + 1) * 0.255 - 0.02, wd(9, 'One') + 0.1 + (Math.floor(i / 7) + 1) * 0.255 + 0.2) * (i < 28 ? 1 : 0)} /></g>
                  <Line t={t} a={mon - 0.08} x={CAX} y={CAY + 66} s={70} bits={[{q: '1'}, {q: 'month', a: mon}]} />
                  {k > 0 && (
                    <g>
                      <path d={`M556 ${sq(0)[1] - 44}Q528 ${sq(0)[1] - 44} 528 ${sq(0)[1]}V${y4 - 34}Q528 ${y4} 504 ${y4}Q528 ${y4} 528 ${y4 + 34}V${sq(27)[1]}Q528 ${sq(27)[1] + 44} 556 ${sq(27)[1] + 44}`} fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" /><path d={`M556 ${sq(0)[1] - 44}Q528 ${sq(0)[1] - 44} 528 ${sq(0)[1]}V${y4 - 34}Q528 ${y4} 504 ${y4}Q528 ${y4} 528 ${y4 + 34}V${sq(27)[1]}Q528 ${sq(27)[1] + 44} 556 ${sq(27)[1] + 44}`} fill="none" stroke="#fb8c2c" strokeWidth={7} strokeLinecap="round" />
                      <g transform={`translate(330 ${y4}) rotate(${ring(t, ab, 3, 4) * 5}) scale(${k})`} stroke={INK} strokeLinejoin="round">
                        <rect x={-160} y={-92} width={320} height={190} rx={26} fill="#2f2030" opacity={0.2} stroke="none" /><rect x={-160} y={-100} width={320} height={190} rx={26} fill="url(#wood)" strokeWidth={6} /><rect x={-146} y={-86} width={292} height={162} rx={17} fill="#fff9e8" strokeWidth={3.5} />
                        <g stroke="none"><Txt x={0} y={-12} s={58} c="#24476b">about</Txt><Txt x={0} y={54} s={58} c="#24476b">4 weeks</Txt></g>
                      </g>
                    </g>
                  )}
                </g>
              ) : (
                [0, 1, 2].map((i) => { const a = pages + i * 0.15, q = pr(t, a, a + 0.22, eo); return t > a && <g key={i} transform={`translate(${465 + i * 505} ${150}) rotate(${ring(t, a, 3, 5) * 5}) scale(1 ${q})`}><Calendar t={t} c={67} fill={28} tint={['#4f9fd0', '#f2a75a', '#9a86d6'][i]} /></g>; })
              )}
              {!big && <Jaldi t={t} x={960} y={FLOOR + 6} s={0.92} feel="shock" ly={-1} lx={sn(t, 0.7)} head={[0, 0, sn(t, 0.7) * 8]} L={[-92, -190]} R={[92, -190]} ears={[14, 14]} bend={[-10, -10]} sq={-0.05} />}
              {big && <Snail t={t} x={330} y={FLOOR + 8} s={0.9} lx={0.8} ly={-0.8} />}
            </Set>
          );
        }],
        [ja, () => {
          // stiff as a board, and over he goes
          const u = cl((t - fa - 0.05) / (hit - fa - 0.05)), tip = 86 * u ** 2.4, down = t >= hit, v = knock(fly(t, [[ja, 1200, 600, 1.3], [fa + 0.2, 1240, 610, 1.3], [hit, 1390, 660, 1.36], [LE(9), 1420, 680, 1.5]]), t, hit, 26, 0.6), ear = pr(t, wd(9, 'lettuce') + 0.05, wd(9, 'lettuce') + 0.35, back);
          return (
            <Set id="bed" v={v}>
              <g transform={`translate(960 ${B - 14})`}><CarrotTop t={t} g={0.16} s={1.25} /></g><Mound x={960} y={B} s={0.95} />
              <Jaldi t={t} x={1300} y={B - (down ? 6 : 0)} s={0.98} a={tip + (down ? ring(t, hit, 4, 5) * 5 : -4 * bump(t, ja + 0.1, fa + 0.1))} feel="faint" L={[-46, -52]} R={[46, -52]} ears={[8, 8]} bend={[0, 0]} feet={[0, 0]} sq={down ? ring(t, hit, 4, 5) * 0.06 : -0.05} shade={0.2} />
              <LettuceFront side="r" />
              {down && [...Array(12)].map((_, i) => { const d = t - hit, g = -Math.PI * (0.15 + 0.7 * rnd(i)), u2 = 300 + 420 * rnd(i * 3), Y = B - 120 + Math.sin(g) * u2 * d + 420 * d * d; return Y > B + 60 ? null : <path key={i} d="M0 0C14 -26 48 -28 62 -4C46 16 14 18 0 0Z" transform={`translate(${1620 + Math.cos(g) * u2 * d} ${Y}) rotate(${d * 260 * (rnd(i * 5) - 0.5) + i * 30}) scale(${0.6 + rnd(i * 9) * 0.6})`} fill={i % 2 ? 'url(#leaf)' : 'url(#leafD)'} stroke={INK} strokeWidth={4} />; })}
              {/* one lettuce leaf settles on his nose; a white flag of surrender */}
              {ear > 0 && <g transform={`translate(1470 ${B - 60}) rotate(${mix(80, 6, ear) + sn(t, 0.5) * 8})`}><path d="M0 0V-190" stroke={INK} strokeWidth={13} strokeLinecap="round" /><path d="M0 0V-190" stroke="#d59a59" strokeWidth={6} strokeLinecap="round" /><path d={`M2 -188Q${40} ${-204 + sn(t, 0.4) * 8} 78 -184T140 -182V-118Q104 ${-108 + sn(t, 0.4) * 8} 72 -120T2 -122Z`} fill="#fff" stroke={INK} strokeWidth={5} strokeLinejoin="round" /></g>}
              <Snail t={t} x={1130} y={B + 6} s={0.95} lx={0.9} feel={down ? 'shock' : 'calm'} />
            </Set>
          );
        }],
      ])}
      <Air t={t} />
    </g>
  );
};

/* 10  But he waits. He tells it a story. The story puts him to sleep. */
const S10: React.FC<T> = ({t}) => {
  const a0 = L(10) - 0.32, he = wd(10, 'He', 2) - 0.1, sto = wd(10, 'story'), puts = wd(10, 'puts'), sl = wd(10, 'sleep') - 0.1;
  const u = cl((t - a0) / (L(11) - a0)), g = mix(0.16, 0.72, eio(cl((t - a0) / 4.6))), rain = 1 - pr(t, puts - 0.4, puts + 0.4), tint = 0.05 + 0.13 * pr(t, a0, puts);
  const v = fly(t, [[a0, 900, 560, 1.1], [he, 900, 600, 1.3], [sl, 880, 640, 1.42], [L(11), 880, 640, 1.48]]), book = t > he, zz = t > sl, nod = kf(t, [[sto + 0.6, 0], [puts, 0.35], [puts + 0.2, 0.05], [sl - 0.1, 0.6], [sl + 0.1, 1]]);
  const flip = cl(((t - he) % 0.62) / 0.3), op = book && t < puts ? flip : t < puts + 0.7 && t > puts ? cl((t - puts) / 0.6) : 0;
  return (
    <g>
      <Paint />
      <Set id="bed" v={v} tint="#8f86d8" to={tint}>
        {/* days and nights go by behind the glass */}
        {[0, 1, 2].map((i) => { const q = u * 3 - i, x = mix(380, 1540, q), y = 640 - Math.sin(cl(q) * Math.PI) * 235; return q > 0 && q < 1 ? (i === 1 ? <Sun key={i} t={t} x={x} y={y} r={60} lx={-0.6} ly={0.8} /> : <Moon key={i} t={t} x={x} y={y} r={58} />) : null; })}
        {u > 0.99 && <Moon t={t} x={1240} y={430} />}
        <GlassRain t={t} o={rain} />
        <Bars id="bed" />
        <Glow x={900} y={760} r={380} c="#fff0b8" o={0.65} />
        <g transform={`translate(960 ${B - 14}) rotate(${book && !zz ? -5 + sn(t, 1.3) * 3 : 0})`}><CarrotTop t={t} g={g} s={1.25} /></g>
        <Mound x={960} y={B} s={0.95 + g * 0.15} />
        <Jaldi t={t} x={700} y={B + 8} s={0.98} feel={zz ? 'sleep' : nod > 0.3 ? 'sleep' : book ? (t > sto + 0.1 ? 'happy' : 'calm') : 'sad'} lx={book ? (sn(t, 1.1) > 0 ? 0.9 : 0.1) : 0.5} ly={book ? 0.8 : -0.2} turn={0.4} head={[nod * 18, nod * 40, nod * 20]} L={book ? [-54, -92] : [-18, -112]} R={book ? [92, -92 + (op > 0 ? -20 * bump(op, 0, 1) : 0)] : [18, -112]} bend={[12 + nod * 70, 16 + nod * 80]} ears={[14 + nod * 20, 14 + nod * 20]} talk={book && !zz && nod < 0.3 ? Math.abs(sn(t, 0.42)) * 0.7 : 0}
          mid={book ? <g transform={`translate(18 -96) rotate(${zz ? 6 : 0}) scale(${popIn(t, he)})`}><Book flip={op} /></g> : null}
          hat={!book ? <g transform="translate(0 -66) rotate(-6)"><path d="M-104 10C-70 -56 60 -64 108 6C60 -10 -50 -8 -104 10Z" fill="url(#leaf)" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M-90 4Q0 -40 96 0" fill="none" stroke="#d9f39a" strokeWidth={4} /></g> : null} />
        {zz && <Zzz t={t} a={sl} x={806} y={B - 172} />}
        <Snail t={t} x={1180} y={B + 6} s={0.95} flip lx={-0.8} feel={t > puts ? 'sleep' : 'calm'} cap={t > puts - 0.1} />
      </Set>
    </g>
  );
};

/* ---- the three round windows ---- */
const Shirt: React.FC<T> = ({t}) => {
  const q = (t * 1.5) % 1, k = Math.floor(t * 1.5) % 6;
  return (
    <g stroke={INK} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-62 -128L-128 -96L-168 20L-116 42L-92 -12V150H92V-12L116 42L168 20L128 -96L62 -128Q0 -78 -62 -128Z" fill="#ffd34d" strokeWidth={7} />
      <path d="M-62 -128Q0 -78 62 -128L36 -138Q0 -108 -36 -138Z" fill="#ef5a48" strokeWidth={6} /><path d="M0 -92V150" strokeWidth={4} />
      {[-50, 0].map((y) => <circle key={y} cx={14} cy={y} r={8} fill="#fff" strokeWidth={4} />)}
      <path d="M-92 118H92" stroke="#ef5a48" strokeWidth={6} strokeDasharray="17 12" /><path d="M40 20H78V64Q58 78 40 64Z" fill="#fff3c0" strokeWidth={5} />
      <path d="M46 28H72M46 62Q58 72 72 62" stroke="#ef5a48" strokeWidth={4} strokeDasharray="7 6" />
      {/* the needle goes in and out along the last seam */}
      <g transform={`translate(${-76 + k * 28 + q * 28} ${118 - Math.sin(q * Math.PI) * 54}) rotate(${mix(-40, 40, q)})`}><path d="M-60 -34C-110 -90 -150 -20 -190 -70" fill="none" stroke="#ef5a48" strokeWidth={5} /><path d="M-64 -38L16 10" strokeWidth={13} /><path d="M-64 -38L14 9" stroke="#dbe8f1" strokeWidth={6} /></g>
    </g>
  );
};
/** a tree through the year: w = 0 summer .. 1 winter. 0,0 = the foot of its trunk */
const Tree: React.FC<T & {w: number}> = ({t, w}) => {
  const leaf = 1 - pr(w, 0.45, 0.85, lin), c = w < 0.4 ? mixc('#5bb045', '#f0a02c', cl(w / 0.4)) : mixc('#f0a02c', '#d8662e', cl((w - 0.4) / 0.3));
  return (
    <g stroke={INK} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-58 -186L-84 -262M-100 -230L-142 -262M-120 -200L-158 -188M-34 -300L-62 -352M-34 -300L-14 -356M-14 -238L22 -286M96 -260L78 -318M96 -260L136 -292M110 -210L152 -226M60 -206L52 -258" fill="none" strokeWidth={15} /><path d="M-58 -186L-84 -262M-100 -230L-142 -262M-120 -200L-158 -188M-34 -300L-62 -352M-34 -300L-14 -356M-14 -238L22 -286M96 -260L78 -318M96 -260L136 -292M110 -210L152 -226M60 -206L52 -258" fill="none" stroke="#a87443" strokeWidth={7} />
      <g fill="none"><path d="M0 0C6 -60 -4 -110 0 -170M0 -120C-30 -170 -70 -180 -100 -230M0 -150C30 -200 70 -205 96 -260M0 -170C-10 -220 -30 -250 -34 -300M-60 -190L-120 -200M54 -205L110 -210" strokeWidth={30} /><path d="M0 0C6 -60 -4 -110 0 -170M0 -120C-30 -170 -70 -180 -100 -230M0 -150C30 -200 70 -205 96 -260M0 -170C-10 -220 -30 -250 -34 -300M-60 -190L-120 -200M54 -205L110 -210" stroke="#a87443" strokeWidth={18} /></g>
      {leaf > 0.02 && [[-96, -226, 74], [92, -240, 76], [-34, -296, 82], [40, -300, 74], [0, -220, 84]].map(([x, y, r], i) => <circle key={i} cx={x + sn(t, 3, i * 0.2) * 3} cy={y} r={r * cl(leaf * 1.5 - i * 0.1)} fill={c} strokeWidth={6} />)}
      {leaf > 0.02 && [[-110, -250, 26], [70, -270, 26], [-44, -330, 30]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r * cl(leaf * 1.5 - i * 0.1)} fill="#fff" opacity={0.2} stroke="none" />)}
      {w > 0.25 && w < 0.98 && [...Array(12)].map((_, i) => { const q = (t * 0.7 + rnd(i)) % 1; return <path key={i} d="M0 0C10 -16 30 -16 38 0C28 12 10 12 0 0Z" transform={`translate(${-150 + rnd(i * 3) * 300 + sn(t, 1.4, i * 0.2) * 24} ${mix(-250, 4, q)}) rotate(${t * 160 + i * 40}) scale(.7)`} fill={i % 2 ? '#f0a02c' : '#e2703a'} strokeWidth={4} opacity={cl(leaf * 2.4 + 0.1)} />; })}
      {w > 0.8 && [[-34, -302], [96, -262], [-100, -232], [110, -212], [-120, -202]].map(([x, y], i) => <path key={i} d={`M${x - 22} ${y}Q${x} ${y - 24} ${x + 22} ${y}Z`} fill="#fff" stroke="#8fb4cc" strokeWidth={4} opacity={cl((w - 0.8) * 6)} />)}
    </g>
  );
};
const winterOf = (t: number, a: number, d: number) => { const q = ((t - a) % (d * 1.35)) / d; return cl(q); };
const Season: React.FC<T & {w: number; r: number}> = ({t, w, r}) => (
  <g>
    <rect x={-r} y={-r} width={2 * r} height={2 * r} fill={mixc('#8fd6f7', '#dfe6f7', w)} />
    <g transform={`translate(${mix(-120, 130, w)} ${mix(-150, -60, w)}) scale(${mix(1, 0.6, w)})`}><Sun t={t} x={0} y={0} r={42} feel="happy" /></g>
    <path d={`M${-r} 90Q-80 30 60 96T${r} 70V${r}H${-r}Z`} fill={mixc('#86cf5a', '#ffffff', cl(w * 1.3 - 0.3))} stroke={INK} strokeWidth={5} />
    <g transform="translate(10 150) scale(.86)"><Tree t={t} w={w} /></g>
    {w > 0.7 && [...Array(16)].map((_, i) => { const q = (t * 0.4 + rnd(i)) % 1; return <circle key={i} cx={-r + rnd(i * 3) * 2 * r} cy={-r + q * 2 * r} r={6} fill="#fff" opacity={cl((w - 0.7) * 5)} />; })}
  </g>
);
const Brusher: React.FC<T & {go?: number}> = ({t, go = 1}) => {
  const m = Math.sin(t * 24) * 20 * go;
  return (
    <g>
      <Jaldi t={t} x={0} y={262} s={1.15} feel="happy" shade={0} L={[-60, -80]} R={[78 + m * 0.6, -196]} over={<g transform={`translate(${26 + m} -196)`}><rect x={-34} y={-9} width={130} height={17} rx={8} fill="#4f9fd0" stroke={INK} strokeWidth={5} /><rect x={-38} y={-26} width={44} height={20} rx={5} fill="#fff" stroke={INK} strokeWidth={4.5} /></g>} />
      {[[-34, -6, 17], [-14, 6, 20], [12, 2, 19], [36, -8, 16], [0, 18, 15]].map(([x, y, r], i) => <circle key={i} cx={x + sn(t, 0.3, i * 0.2) * 3 * go} cy={52 + y} r={r} fill="url(#foam)" stroke="#8fb4cc" strokeWidth={4} />)}
    </g>
  );
};
const PORT = [400, 960, 1520], PY = 526, PR = 232;
const Port: React.FC<{x: number; k: number; bg: string; children: any}> = ({x, k, bg, children}) => {
  const id = React.useId().replace(/\W/g, '');
  return k <= 0 ? null : (
    <g transform={`translate(${x} ${PY}) scale(${k})`}>
      <circle cx={6} cy={14} r={PR + 26} fill="#2f2030" opacity={0.2} />
      <circle r={PR + 24} fill="url(#brass)" stroke={INK} strokeWidth={8} /><clipPath id={id}><circle r={PR} /></clipPath>
      <g clipPath={`url(#${id})`}><rect x={-PR} y={-PR} width={PR * 2} height={PR * 2} fill={bg} />{children}</g>
      <circle r={PR} fill="none" stroke={INK} strokeWidth={7} />{[...Array(8)].map((_, i) => <circle key={i} cx={Math.cos((i * Math.PI) / 4 + 0.39) * (PR + 12)} cy={Math.sin((i * Math.PI) / 4 + 0.39) * (PR + 12)} r={6} fill="#a86c1c" />)}
      <path d={`M${-PR * 0.72} ${-PR * 0.44}Q${-PR * 0.5} ${-PR * 0.76} ${-PR * 0.2} ${-PR * 0.86}`} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.6} />
    </g>
  );
};
/* 11  Your turn. Which one takes months? Brushing your teeth, stitching a shirt, or summer turning into winter? */
const S11: React.FC<T> = ({t}) => {
  const wh = wd(11, 'Which'), mo = wd(11, 'months') - 0.1, br = wd(11, 'Brushing') - 0.12, st = wd(11, 'stitching') - 0.1, su = wd(11, 'summer') - 0.25, wi = wd(11, 'winter') + 0.5;
  return (
    <g>
      <Paint />
      {shots(t, [
        [0, () => {
          const v = fly(t, [[L(11) - 0.4, 900, 520, 1.2], [mo - 0.2, 960, 530, 1.1], [br - 0.25, 970, 530, 1.12]]);
          return (
            <g>
              <Set id="bed" v={v}>
                <LB t={t} id="wonder" x={700} mood={t > wh ? 'happy2' : 'happy'} was="happy" since={wh} lx={0.75} ly={0} lean={-1.5 * bump(t, wh - 0.1, wh + 0.5)} />
                <Jaldi t={t} x={1260} y={B + 10} s={0.98} feel="sly" lx={0} R={[150, -200 + sn(t, 0.5) * 6]} L={[-20, -130]} head={[0, 0, 6]} ears={[14, 14]} bend={[10, 50]} />
                <Snail t={t} x={1500} y={B + 8} s={0.95} flip lx={-0.4} />
              </Set>
              <Board t={t} a={mo} x={1450} y={210} s={104} room={620}>months?</Board>
            </g>
          );
        }],
        [br - 0.22, () => {
          const at_ = t > wi ? [-0.9, 0, 0.9][Math.floor((t - wi) / 0.45) % 3] : t > su ? 0.9 : t > st ? 0.3 : -0.9;
          return (
            <g>
              <Set id="wall" v={{cx: 700, cy: 640, z: 1.36 + sn(t, 9) * 0.004}} />
              <Port x={PORT[0]} k={popIn(t, br, 0.4)} bg="#ffd9e2"><g transform="translate(0 60)"><Brusher t={t} /></g></Port>
              <Port x={PORT[1]} k={popIn(t, st, 0.4)} bg="#d3efe4"><Shirt t={t} /></Port>
              <Port x={PORT[2]} k={popIn(t, su, 0.4)} bg="#8fd6f7"><Season t={t} w={winterOf(t, su + 0.2, 1.9)} r={PR} /></Port>
              <Board t={t} a={mo - 5} x={960} y={150} s={92} room={620}>months?</Board>
              <Jaldi t={t} x={680} y={1050} s={0.64} feel={t > wi ? 'sly' : 'calm'} lx={at_} ly={-0.9} turn={at_ * 0.7} L={[-40, -86]} R={[34 + sn(t, 0.35) * 5, -172]} ears={[20, 20]} bend={[70, 76]} />
              <Snail t={t} x={1240} y={1050} s={0.95} lx={at_} ly={-0.8} />
            </g>
          );
        }],
      ])}
    </g>
  );
};

/* 12  Summer into winter! If brushing your teeth takes months, please stop. */
const S12: React.FC<T> = ({t}) => {
  const iff = wd(12, 'If') - 0.15, mon = wd(12, 'months'), pls = wd(12, 'please') - 0.06, stop = wd(12, 'stop'), a0 = L(12) - 0.32;
  return (
    <g>
      <Paint />
      {shots(t, [
        [0, () => {
          const w = cl((t - a0 - 0.35) / (iff - a0 - 0.55)), v = fly(t, [[a0, 960, 560, 1.12], [iff, 960, 540, 1.03]]);
          return (
            <Set id="hill" v={v} tint={mixc('#ffb347', '#eef3ff', cl(w * 2 - 0.7))} to={w < 0.35 ? w * 0.6 : 0.21 + (w - 0.35) * 0.66}>
              <g transform={`translate(${mix(210, 330, w)} ${mix(190, 270, w)}) scale(${mix(1.4, 0.9, w)})`}><Sun t={t} x={0} y={0} r={64} feel={w < 0.6 ? 'happy' : 'calm'} lx={0.6} ly={0.6} /></g>
              <Shade x={1470} y={960} w={150} /><g transform="translate(1470 960) scale(1.7)"><Tree t={t} w={w} /></g>
              {w > 0.6 && [...Array(46)].map((_, i) => { const q = (t * (0.25 + rnd(i) * 0.2) + rnd(i * 3)) % 1; return <circle key={i} cx={rnd(i * 7) * 1920 + sn(t, 3, rnd(i)) * 26} cy={q * 1100} r={5 + rnd(i * 5) * 8} fill="#fff" stroke="#b9d3e6" strokeWidth={2} opacity={cl((w - 0.6) * 4)} />; })}
              <PlantLabel t={t} a={a0 + 0.55} x={420} y={960} h={120} w="months" k={1.55} />
              <Jaldi t={t} x={840} y={985} s={0.9} feel={w > 0.75 ? 'shock' : 'happy'} lx={0.8} ly={-0.6} turn={0.7} a={w > 0.75 ? sn(t, 0.07) * 1.6 : 0} L={w > 0.75 ? [-14, -120] : [-110, -250]} R={w > 0.75 ? [16, -118] : [110, -250]} hat={w > 0.7 ? <g transform={`translate(0 ${-76 - (1 - popIn(t, a0 + 0.35 + 0.7 * (iff - a0 - 0.55), 0.2)) * 200})`}><path d="M-72 8C-72 -56 72 -56 72 8Z" fill="#ef5a48" stroke={INK} strokeWidth={6} /><path d="M-78 6H78" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M-78 6H78" stroke="#fff" strokeWidth={15} strokeLinecap="round" /></g> : null} />
              <Snail t={t} x={1130} y={990} s={0.95} cap={w > 0.7} flip lx={-0.6} feel="happy" />
            </Set>
          );
        }],
        [iff, () => {
          const v = knock(fly(t, [[iff, 960, 460, 1.7], [iff + 0.5, 960, 480, 1.6], [mon, 960, 540, 1.04], [pls, 960, 545, 1.05], [stop + 0.1, 960, 500, 1.3]]), t, pls, 8), go = t < pls ? 1 : 0, m = Math.sin(t * (t < pls ? 22 : 0)) * 22 * go, y = FLOOR + 6, X = 960;
          return (
            <Set id="wall" v={v}>
              {/* months of cobwebs */}
              <g stroke="#93a4b8" strokeWidth={4} fill="none" opacity={0.95}>
                <path d="M985 130L560 330M985 130L700 560M985 130L1330 380M985 130L1250 560" /><path d="M880 180Q900 240 866 260Q900 300 902 300M780 226Q830 330 800 400M1070 192Q1040 250 1070 290M1180 270Q1130 340 1130 400" /><path d="M620 302Q690 400 726 512" />
                <path d={`M700 ${560}V${700 + sn(t, 2.4) * 30}`} />
              </g>
              <g transform={`translate(700 ${716 + sn(t, 2.4) * 30})`} stroke={INK} strokeWidth={5}><path d="M-34 -14Q-22 -26 -10 -8M-36 6Q-22 -4 -10 4M34 -14Q22 -26 10 -8M36 6Q22 -4 10 4" fill="none" /><circle r={19} fill="#7a68b8" /><circle cx={-7} cy={-3} r={6} fill="#fff" strokeWidth={2.5} /><circle cx={7} cy={-3} r={6} fill="#fff" strokeWidth={2.5} /><circle cx={-5} cy={-2} r={2.6} fill={INK} stroke="none" /><circle cx={9} cy={-2} r={2.6} fill={INK} stroke="none" /></g>
              <Jaldi t={t} x={X} y={y} s={1.5} feel={go ? 'flat' : 'guilty'} lx={0} ly={0} L={[-66, -96]} R={[82 + m * 0.6, -190]} ears={[24, 24]} bend={[60, 74]} seed={0.4}
                over={
                  <g stroke={INK} strokeLinejoin="round" strokeLinecap="round">
                    {/* the beard: it reaches the floor and goes on */}
                    <path d={`M-74 -206C-96 -150 -78 -90 -92 -40C-100 -14 -150 -6 -190 -6C-150 14 -60 12 0 12C80 14 170 14 226 -4C176 -4 118 -10 98 -40C80 -90 98 -150 74 -206C52 -176 -52 -176 -74 -206Z`} fill="#eef0f8" strokeWidth={6.5} />
                    <path d={`M-48 -170Q-60 -100 -52 -20M-16 -166Q-22 -80 -14 0M18 -166Q26 -80 16 0M50 -170Q62 -100 54 -20M-120 -2Q-80 2 -50 0M150 0Q100 4 60 0`} fill="none" stroke="#b3bad3" strokeWidth={5} />
                    <g transform={`translate(${24 + m} -194)`}><rect x={-20} y={-6} width={84} height={12} rx={6} fill="#4f9fd0" strokeWidth={4.5} /><rect x={-24} y={-19} width={30} height={15} rx={4} fill="#fff" strokeWidth={4} /></g>
                    {[[-30, -200, 13], [-12, -192, 15], [10, -194, 13]].map(([x, yy, r], i) => <circle key={i} cx={x + sn(t, 0.3, i * 0.3) * 2 * go} cy={yy} r={r} fill="url(#foam)" stroke="#8fb4cc" strokeWidth={3.5} />)}
                    <circle cx={82 + m * 0.6} cy={-190} r={19} fill="#fff" strokeWidth={5.5} />
                  </g>
                } />
              {/* his brows have grown too */}
              {/* calendar pages fall like leaves */}
              {[...Array(6)].map((_, i) => { const q = ((t * 0.34 + i * 0.39) % 1), x = [190, 1700, 470, 1450, 330, 1580][i]; return Math.abs(x - 960) < 260 ? null : <g key={i} transform={`translate(${x + sn(t, 1.6, rnd(i)) * 50} ${-90 + q * 1200}) rotate(${sn(t, 1.9, i * 0.3) * 24}) scale(1 ${0.75 + 0.25 * sn(t, 1.2, i * 0.2)})`}><Calendar t={t} c={26} fill={30} numbers={false} tint={['#4f9fd0', '#f2a75a', '#9a86d6', '#7cc46a'][i % 4]} /></g>; })}
              <Snail t={t} x={1370} y={FLOOR + 8} s={0.95} flip lx={go ? -0.8 : 0} ly={go ? -0.4 : 0} feel={go ? 'sleep' : 'shock'} />
            </Set>
          );
        }],
      ])}
    </g>
  );
};

/** the big one: long as a boat */
const BIG = {l: 560, w: 118};
/* 13  At last, Leela asks him. "Ready?" Pull! Pull! Pop! It is bigger than he is. */
const S13: React.FC<T> = ({t}) => {
  const lee = wd(13, 'Leela'), rd = wd(13, 'Ready'), p1 = wd(13, 'Pull'), p2 = wd(13, 'Pull', 2), pop = wd(13, 'Pop'), big = wd(13, 'bigger');
  return (
    <g>
      <Paint />
      {shots(t, [
        [0, () => {
          const v = fly(t, [[L(13) - 0.4, 1400, 720, 1.72], [lee - 0.15, 1390, 710, 1.8], [lee - 0.14, 960, 555, 1.06], [p1 - 0.2, 980, 565, 1.1]]), ask = t > rd - 0.05, sip = bump(t, L(13) + 0.1, L(13) + 0.9);
          return (
            <Set id="bed" v={v}>
              <Glow x={960} y={720} r={420} c="#fff3c4" o={0.6} />
              <LB t={t} id="down" x={570} mood={ask ? 'happy' : 'happy2'} was="happy2" since={rd - 0.05} lx={0.9} ly={ask ? 0.1 : 0.4} lean={2.5 * pr(t, rd - 0.2, rd + 0.1, back)} />
              <g transform={`translate(990 ${B - 10})`}><CarrotTop t={t} g={1} s={1.35} /></g>
              <path d={`M890 ${B + 4}Q900 ${B - 46} 990 ${B - 48}Q1080 ${B - 46} 1090 ${B + 4}Z`} fill="url(#orange)" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><Mound x={990} y={B + 22} s={1.5} />
              {/* this time he is not in a hurry at all: tea, and a cushion */}
              <ellipse cx={1390} cy={B + 6} rx={135} ry={26} fill="#7d6fd0" stroke={INK} strokeWidth={6} />
              <Jaldi t={t} x={1390} y={B - 6} s={0.98} shade={0} feel={ask ? 'shock' : 'bliss'} lx={-0.9} ly={-0.2} turn={ask ? -0.8 : 0} L={ask ? [-96, -170] : [-24, mix(-120, -168, sip)]} R={ask ? [96, -170] : [24, mix(-116, -164, sip)]} sq={ask ? ring(t, rd - 0.05, 4, 5) * -0.14 : 0} ears={[14, 14 + (ask ? 0 : 6)]} bend={ask ? [-12, -12] : [16, 60]}
                over={<g transform={ask ? `translate(${mix(0, 150, cl((t - rd) / 0.5))} ${mix(-140, -60, cl((t - rd) / 0.5) ** 2) - 90 * bump(t, rd - 0.05, rd + 0.5)}) rotate(${cl((t - rd) / 0.5) * 200})` : `translate(0 ${mix(-126, -174, sip)})`} opacity={ask ? 1 - pr(t, rd + 0.35, rd + 0.5) : 1}><path d="M-25 -16H25Q24 22 10 24H-10Q-24 22 -25 -16Z" fill="#fff" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M25 -8q18 2 2 20" fill="none" stroke={INK} strokeWidth={5} /><path d="M-22 -2H22" stroke="#4f9fd0" strokeWidth={5} />{!ask && [0, 1].map((i) => <path key={i} d="M0 0q8 -10 0 -20t0 -20" transform={`translate(${-8 + i * 16} ${-24 - ((t * 26 + i * 14) % 24)})`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.8} />)}</g>} />
              <Snail t={t} x={1180} y={B + 16} s={0.8} lx={0.9} feel="calm" />
            </Set>
          );
        }],
        [p1 - 0.22, () => {
          // three heaves; the snail pulls too
          const out = pop - 0.04, h1 = bump(t, p1 - 0.05, p1 + 0.42), h2 = bump(t, p2 - 0.05, p2 + 0.42), last = pr(t, out - 0.24, out, ei), st = Math.max(h1 * 0.55, h2 * 0.8, last), f = cl((t - out) / 0.62), done = t >= out;
          const X = 1010, rise = done ? (f < 1 ? Math.sin(f * Math.PI * 0.62) / Math.sin(Math.PI * 0.62) : 1) : 0, over = done ? 150 * Math.sin(cl(f) * Math.PI) : 0;
          const v = knock(knock(fly(t, [[p1 - 0.22, 960, 660, 1.35], [p2, 960, 650, 1.45], [out - 0.01, 960, 640, 1.5], [out, 960, 540, 1.03], [L(14), 960, 540, 1.05]]), t, out, 20), t, out + 0.62, 16);
          const ty = done ? B + 40 - rise * (BIG.l + 10) - over + 0 : B - 20 - st * 40, swg = done ? sn(t, 1.5) * 7 * cl((t - out) * 2) : 0;
          return (
            <Set id="bed" v={v}>
              {done && <Rays x={X} y={480} n={18} r={1500} c="#fff3b8" o={0.4} a={t * 12} />}
              {done && <LB t={t} id="cheer" x={430} mood="laugh" was="happy" since={out} dip={0.03 * Math.max(0, sn(t, 0.42))} lean={2 * sn(t, 0.84)} />}
              {/* the hole hides what is still in the ground */}
              <clipPath id="ground"><rect x={-96} y={-1200} width={2112} height={1200 + B + 26} /></clipPath>
              <g clipPath="url(#ground)"><g transform={`translate(${X} ${ty}) rotate(${done ? ring(t, out + 0.62, 2.4, 3) * 5 : sn(t, 0.09) * st})`}><Carrot t={t} l={BIG.l} w={BIG.w} top={1} sway={1 + st * 2} /></g></g>
              <Mound x={X} y={B + 30} s={done ? 1.7 : 1.5} q={-st * 0.4} />
              {!done ? (
                <Jaldi t={t} x={X - 165} y={B + 4} s={0.98} a={-st * 17} feel="strain" sq={st * 0.06} turn={0.6} L={[112, -96 - st * 26]} R={[146, -128 - st * 34]} ears={[16, 16]} bend={[10 - 40 * st, 10 - 40 * st]} />
              ) : (
                // he hangs from the leaves
                <g transform={`translate(${X + 104} ${ty - 190}) rotate(${swg})`}><Jaldi t={t} x={0} y={330} s={0.98} shade={0} feel={t > big - 0.1 ? 'happy' : 'shock'} lx={-0.8} ly={0.7} turn={-0.6} L={[-92, -318]} R={[92, -322]} armsBack head={[0, 14, 0]} ears={[60, 60]} bend={[40, 40]} feet={[Math.max(0, sn(t, 0.36)) * 18, Math.max(0, -sn(t, 0.36)) * 18]} /></g>
              )}
              <Dirt t={t} a={out} x={X} y={B} n={26} v={760} s={1.2} />
              {/* the snail helps */}
              {!done && <g><path d={`M1040 ${B - 70}Q1150 ${B - 24 - st * 30} 1256 ${B - 44}`} fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" /><path d={`M1040 ${B - 70}Q1150 ${B - 24 - st * 30} 1256 ${B - 44}`} fill="none" stroke="#e6c48d" strokeWidth={5} strokeLinecap="round" /></g>}
              <Snail t={t} x={(done ? 1400 : 1290) + st * 12} y={B + 10} s={0.95} flip={done} lx={done ? -0.7 : 0.5} ly={done ? -0.8 : 0} feel={done ? 'shock' : 'calm'} a={done ? 0 : -st * 8} />
              <Confetti t={t} a={out + 0.05} x={X} y={420} n={60} v={1200} life={2.4} />
            </Set>
          );
        }],
      ])}
      <Air t={t} />
    </g>
  );
};

const YX = 1722;
/** the stick for "years": it leaves the picture */
const YearStick: React.FC<{up: number; y?: number; top?: number}> = ({up, y = S, top = 2400}) => up <= 0 ? null : (
  <g stroke={INK} strokeLinejoin="round"><clipPath id="ys"><rect x={YX - 60} y={-2500} width={120} height={2500 + y + 6} /></clipPath>
    <g clipPath="url(#ys)"><g transform={`translate(0 ${(1 - up) * 1000})`}><rect x={YX - 21} y={y - top} width={42} height={top + 40} fill="url(#wood)" strokeWidth={6} />{[...Array(12)].map((_, i) => <path key={i} d={`M${YX - 7} ${y - 40 - i * 150}v-70M${YX + 8} ${y - 100 - i * 150}v-46`} stroke="#9c632f" strokeWidth={4} strokeLinecap="round" opacity={0.6} />)}</g></g>
    <path d={`M${YX - 52} ${y + 8}C${YX - 44} ${y - 12} ${YX - 16} ${y - 18} ${YX} ${y - 16}C${YX + 18} ${y - 18} ${YX + 44} ${y - 10} ${YX + 54} ${y + 8}Q${YX} ${y + 20} ${YX - 52} ${y + 8}Z`} fill="url(#soil)" stroke="#4a2c1b" strokeWidth={4} /></g>
);
/* 14  Nearly three months to grow. Three minutes to eat. Then he plants a mango seed, and gets his plate. Oh, Jaldi. That takes years. */
const S14: React.FC<T> = ({t}) => {
  const mo = wd(14, 'months'), thr = wd(14, 'Three', 2) - 0.18, eat = wd(14, 'eat'), then = wd(14, 'Then') - 0.12, pl = wd(14, 'plants'), man = wd(14, 'mango'), sd = wd(14, 'seed'), gets = wd(14, 'gets') - 0.1, plate = wd(14, 'plate') - 0.12, oh = wd(14, 'Oh') - 0.12, that = wd(14, 'That') - 0.12, yr = wd(14, 'years'), card = yr + 2.35;
  return (
    <g>
      <Paint />
      {shots(t, [
        [0, () => {
          const v = fly(t, [[L(14) - 0.4, 960, 540, 1.06], [thr, 960, 550, 1.14]]), j = Math.abs(sn(t, 0.7));
          return (
            <Set id="bed" v={v}>
              <Kid t={t} id="plate" x={960} y={1375} k={0.95} mood={t > mo ? 'happy' : 'laugh'} was="laugh" since={mo} ly={0.4} dip={0.012 * bump(t, L(14), L(14) + 0.4)} />
              {/* the carrot on the plate, in front of her, far too long for it */}
              <g transform={`translate(1190 716) rotate(${84 + sn(t, 1.4) * 1})`}><Carrot t={t} l={BIG.l} w={92} top={0.62} /></g>
              <BedFront id="bed" />
              {/* three pages of the calendar */}
              {[0, 1, 2].map((i) => { const k = popIn(t, wd(14, 'three') + i * 0.13, 0.3); return k > 0 && <g key={i} transform={`translate(${1306 + i * 172} 190) rotate(${sn(t, 2.6, i * 0.2) * 2}) scale(${k})`}><Calendar t={t} c={21} fill={28} numbers={false} tint={['#4f9fd0', '#f2a75a', '#9a86d6'][i]} /></g>; })}
              <Jaldi t={t} x={420} y={B + 14 - j * 110} s={0.98} feel="huge" lx={0.9} ly={-0.5} turn={0.8} sq={0.1 - j * 0.16} bib={1} {...dinner(t, 0, 1)} L={[-110, -220]} shade={0.24 - j * 0.12} />
              <Snail t={t} x={1500} y={B + 10} s={0.95} flip bib lx={-0.8} ly={-0.6} feel="happy" />
            </Set>
          );
        }],
        [thr, () => {
          // round and round, like corn on the cob
          const u = cl((t - thr - 0.05) / (then - 0.2 - thr)), v = knock(fly(t, [[thr, 960, 560, 1.02], [then, 960, 560, 1.07]], 0.4), t, thr + 0.1, 8), rows = 6, r = u * rows, i = Math.min(rows - 1, Math.floor(r)), f = r - i, dir = i % 2 ? -1 : 1, sx = u >= 1 ? 0 : (f - 0.5) * 2 * dir * -130, thick = mix(100, 13, u), gone = u >= 1, m = eatMinutes(t);
          return (
            <g>
              <Set id="bed" v={v} blur={1}>
                <Glow x={900} y={560} r={560} c="#fff3c4" o={0.7} />
                <Jaldi t={t} x={860} y={1290} s={2.35} shade={0} feel={gone ? 'bliss' : 'happy'} chew={!gone} full={0.8} fat={u * 0.7} bib={1} L={[-126 + sx / 2.35, -184]} R={[122 + sx / 2.35, -184]} ears={[16, 16]} bend={[14 + sn(t, 0.2) * 8, 14 - sn(t, 0.2) * 8]} head={[0, 0, sn(t, 0.16) * 2]}
                  mid={
                    <g transform={`translate(${sx / 2.35} -190) scale(${0.72 / 2.35} ${1 / 2.35})`} stroke={INK} strokeLinejoin="round">
                      <g transform={`translate(${-430} 0) rotate(-90)`}><CarrotTop t={t} g={0.45} s={1} /></g>
                      <path d={`M-430 ${-thick * 0.8}Q-440 0 -430 ${thick * 0.8}C-300 ${thick * 1.06} -60 ${thick * 0.95} 120 ${thick * 0.72}Q300 ${thick * 0.45} 420 ${thick * 0.1}Q440 0 420 ${-thick * 0.1}Q300 ${-thick * 0.45} 120 ${-thick * 0.72}C-60 ${-thick * 0.95} -300 ${-thick * 1.06} -430 ${-thick * 0.8}Z`} fill={u > 0.75 ? '#ffd79a' : 'url(#orange)'} strokeWidth={8} />
                      {u > 0.06 && [...Array(9)].map((_, k) => <path key={k} d={`M${-380 + k * 84} ${-thick * 0.62}q26 ${thick * 0.5} 58 0`} fill="#ffd79a" strokeWidth={5} opacity={k / 9 < u * 3 ? 1 : 0} />)}
                    </g>} />
                {!gone && [...Array(16)].map((_, k) => { const q = (t * 2.6 + rnd(k)) % 1, g = rnd(k * 3 + Math.floor(t * 2.6 + rnd(k))) * 6.283; return <path key={k} d="M-9 3L-4 -8L7 -7L10 4L1 9Z" transform={`translate(${860 + Math.cos(g) * 420 * q} ${820 + Math.sin(g) * 200 * q + 420 * q * q}) rotate(${q * 400}) scale(${1.5 - q})`} fill={k % 2 ? '#fb8c2c' : '#ffd79a'} stroke="#b84f12" strokeWidth={2.5} />; })}
              </Set>
              <Clock x={1590} y={310} r={170} min={m} hour={1} arc={[0, m]} />
              <g transform="translate(1590 565)"><path d="M-110 -84V-30M110 -84V-30" stroke={INK} strokeWidth={7} opacity={t > wd(14, 'minutes') ? 1 : 0} /><Tab t={t} a={wd(14, 'minutes') - 0.12} x={-172} y={0} s={60} c="#ffd25e">3 minutes</Tab></g>
            </g>
          );
        }],
        [then, () => {
          const drop = sd + 0.1, q = pr(t, drop, drop + 0.3, ei), k = t > drop + 0.3, pat = bump(t, drop + 0.42, drop + 0.62), p = popIn(t, gets), f = popIn(t, gets + 0.12), v = knock(fly(t, [[then, 900, 720, 1.55], [gets, 890, 700, 1.6], [plate + 0.2, 900, 690, 1.72], [oh, 905, 690, 1.76]]), t, plate + 0.1, 8), d = dinner(t, p, f, bump(t, gets + 0.3, gets + 0.8));
          return (
            <Set id="bed" v={v}>
              <Glow x={960} y={860} r={330} c="#fff3c4" o={0.55} />
              <Mound x={985} y={B - 2} s={0.95 * popIn(t, drop + 0.34, 0.25)} q={pat} />{!k && <ellipse cx={985} cy={B - 8} rx={60} ry={13} fill="#3b2416" />}
              <Jaldi t={t} x={750} y={B + 6} s={0.98} fat={0.75} feel={t > plate ? 'huge' : t > gets ? 'happy' : 'bliss'} lx={0.6} ly={0.8} turn={0.7} bib={popIn(t, plate + 0.05, 0.25)} sq={ring(t, plate + 0.05, 5, 6) * 0.06} {...(t > gets ? d : {L: [40, -150], R: k ? mp([150, -130], [212, -52], pat) : mp([130, -206], [170, -170], q)})} />
              {!k && <Seed kind="mango" x={mix(900, 985, q)} y={mix(B - 226, B - 14, q)} s={0.92} a={-12 + q * 60} />}
              <Dirt t={t} a={drop + 0.3} x={985} y={B - 20} n={10} v={300} />
              <Snail t={t} x={1310} y={B - 6} s={0.9} flip bib lx={-0.8} feel={t > gets ? 'shock' : 'calm'} />
            </Set>
          );
        }],
        [oh, () => {
          const v = fly(t, [[oh, 960, 545, 1.1], [that, 960, 550, 1.14]]), d = dinner(t, 1, 1);
          return (
            <Set id="bed" v={v}>
              <LB t={t} id="ohno" x={1290} mood="happy2" was="worry" since={oh + 0.4} lx={-0.5} ly={0.6} lean={1.5 * sn(t, 0.8)} />
              <Mound x={960} y={B - 2} s={0.95} />
              <Jaldi t={t} x={640} y={B + 6} s={0.98} fat={0.7} feel="huge" lx={0.6} ly={0.8} turn={0.7} bib={1} {...d} head={[16, 18, 8]} />
              <Snail t={t} x={330} y={B + 6} s={0.9} bib lx={0.8} />
            </Set>
          );
        }],
        [that, () => {
          // the last stick comes up through the roof
          const cut = yr - 0.18;
          if (t < cut) {
            const up = pr(t, that + 0.12, cut + 0.1, ei), v = knock(fly(t, [[that, 1400, 560, 1.25], [cut, 1420, 480, 1.3]]), t, that + 0.12, 14);
            return (
              <Set id="inside" v={v}>
                <Labels t={t} when={pushed()} from={3} /><Mound x={CX} y={S + 4} s={0.6} />
                <YearStick up={up} />
                <Jaldi t={t} x={1440} y={S + 6} s={0.62} fat={0.7} feel="shock" lx={0.9} ly={-1} turn={0.7} bib={1} {...dinner(t, 1, 1)} />
              </Set>
            );
          }
          const k = pr(t, cut, yr + 0.12, back), top = mix(330, -50, k), tilt = 108 * pr(t, cut, cut + 0.55, eo);
          return (
            <g transform={`translate(0 ${tilt})`}>
            {/* more sky: the top of the painting again, upside down */}
            <g transform="translate(0 2) scale(1 -1)"><Set id="hill" v={{cx: 960, cy: 540, z: 1.02}} /></g>
            <Set id="hill" v={{cx: 960, cy: 540, z: 1.02}}>
              <Sun t={t} x={1500} y={130} r={84} feel={t > yr ? 'shock' : 'calm'} lx={-1} ly={0.1} />
              <g transform={`translate(${kf(t, [[cut, 500], [card, 640]], lin)} ${330 + sn(t, 1.3) * 12})`} stroke={INK} strokeWidth={5} strokeLinejoin="round"><path d="M-34 0Q-10 -26 26 -10L48 -4L28 6Q0 26 -34 0Z" fill="#4f86b8" /><path d={`M-6 -6Q${-26} ${-50 + sn(t, 0.3) * 44} -44 ${-44 + sn(t, 0.3) * 60}Q-30 -12 8 -4Z`} fill="#8fc0e8" /><circle cx={24} cy={-7} r={3.4} fill={INK} stroke="none" /></g>
              {/* the stick stands behind the front of the roof */}
              <g stroke={INK} strokeLinejoin="round">
                <rect x={939} y={top + 150} width={42} height={Math.max(20, 110 - top)} fill="url(#wood)" strokeWidth={6} />
                <path d="M902 262L920 240L936 256L952 232L970 254L988 236L1016 264Q960 284 902 262Z" fill="#dff2fb" strokeWidth={5} />
              </g>
              {[...Array(12)].map((_, i) => { const d = t - cut, g = -Math.PI * (0.08 + 0.84 * rnd(i)), u = 260 + 380 * rnd(i * 3), Y = 250 + Math.sin(g) * u * d + 520 * d * d; return Y > 900 ? null : <path key={i} d="M-14 8L0 -16L16 6Z" transform={`translate(${960 + Math.cos(g) * u * d} ${Y}) rotate(${d * 500 * (rnd(i) - 0.5)})`} fill="#e8f7ff" stroke="#6fa6c4" strokeWidth={4} strokeLinejoin="round" />; })}
              <g transform={`translate(960 ${top + 126}) rotate(${ring(t, yr + 0.1, 2.4, 2.5) * 5 + sn(t, 5) * 0.5})`} stroke={INK} strokeLinejoin="round">
                <rect x={-216} y={-92} width={432} height={196} rx={32} fill="#2f2030" opacity={0.16} stroke="none" /><rect x={-216} y={-104} width={432} height={196} rx={32} fill="url(#wood)" strokeWidth={7} /><rect x={-201} y={-89} width={402} height={166} rx={21} fill="#fff9e8" strokeWidth={4} />
                <g stroke="none"><Txt x={0} y={34} s={124} c="#24476b">years</Txt></g>
              </g>
            </Set>
            </g>
          );
        }],
        [card, () => {
          // the last card is the garden itself: every label he has collected, and the same rabbit in front of the same bare soil
          const v = {cx: 949 + sn(t, 9) * 3, cy: 540, z: 1.02} as View, look = t > card + 1.1, e = ((t - card) % 2.6) / 2.6;
          return (
            <g>
              <Set id="inside" v={v}>
                <Labels t={t} when={pushed()} />
                <YearStick up={1} />
                <Mound x={1604} y={S + 4} s={0.5} />
                <Jaldi t={t} x={1450} y={S + 10} s={0.62} fat={0.6} feel={look ? (t > card + 3.4 ? 'huge' : 'flat') : 'huge'} lx={look ? 0 : 0.9} ly={look ? 0 : 0.8} turn={look ? 0 : 0.8} bib={1} {...dinner(t, 1, 1, bump(e, 0.2, 0.5))} head={look ? [0, 0, 0] : [16, 16, 8]} bend={look ? [30, 60] : [12, 12]} />
                <Snail t={t} x={1610} y={960 - 60} s={0.5} flip bib lx={-0.6} feel="calm" />
              </Set>
              <Board t={t} a={card + 0.12} x={830} y={165} s={84} room={1100}>7 days = 1 week</Board>
            </g>
          );
        }],
      ])}
      <Air t={t} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0}, {C: S1, from: ['#ffd25e', 760, 700]}, {C: S2, k: 'zoom', from: ['#ffffff', 960, 600]}, {C: S3, from: ['#dff3ff', 800, 700]}, {C: S4, from: ['#ffb27a', 960, 760]}, {C: S5, k: 'cut'}, {C: S6, from: ['#ffd25e', 1010, 760]},
  {C: S7, from: ['#ffe9a8', 960, 440]}, {C: S8, k: 'zoom', from: ['#ffffff', 960, 520]}, {C: S9, k: 'cut'}, {C: S10, k: 'dis'}, {C: S11, from: ['#c9b6f2', 820, 620]}, {C: S12, k: 'zoom', from: ['#8fd6f7', PORT[2], PY]}, {C: S13, from: ['#a9dc8c', 960, 540]}, {C: S14, k: 'cut'},
];
