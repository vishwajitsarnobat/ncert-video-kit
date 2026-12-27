// Faces for people painted in the storybook style: blank painted heads get eyes, brows, nose and lips that look painted too.
// Reuse in another film: copy this file, measure one Head for each picture (see the note on Head) and draw
// <PaintedFace t={t} head={HEADS.girl} mood="happy" /> inside the same <g> as the picture, in the picture's own pixels.
// Everything is a function of t: blinks and small eye movements come from `seed`.
import React from 'react';
import {cl, eio, mix, mixc, rnd, type Mood} from '@kit';

/** Measured on the picture (npm run film -- grid <film>, then open the head large):
 *  x = the middle of the skull at eye height: front view, the middle of the face; turned head, near the middle of the visible cheek
 *  y = the eye line: the top half of the ear, or the dent in the outline of a turned face
 *  r = half the width of the face at the eyes;  nose, lips = how far below the eye line they sit
 *  turn = degrees the head looks to the right of the screen (minus = left), about 30 for a three-quarter view
 *  tilt = degrees the head leans (clockwise);  skin = the colour of the painted cheek */
export type Head = {x: number; y: number; r: number; nose: number; lips: number; turn?: number; tilt?: number; skin: string; build: keyof typeof BUILDS};

/** Proportions, for a face with r = 100. a = half the eye, up/down = how far it opens, iris, lash = weight of the lid line, jaw = how wide the mouth opens,
 *  gap = eye to brow, brow = its weight, set = degrees from the nose to an eye, wing = half the nose, lip = degrees to a mouth corner */
const BUILDS = {
  child: {a: 27.5, up: 17, down: 11, iris: 18, lash: 4.6, flick: 1.5, gap: 36, brow: 6.4, bw: 30, jaw: 1, set: 28, wing: 11, lip: 15, full: 1, hair: '#191a2e', age: 0, blush: 0.2},
  woman: {a: 26.5, up: 13.5, down: 8.5, iris: 14.6, lash: 5, flick: 4, gap: 32, brow: 6, bw: 31, jaw: 0.85, set: 28, wing: 12, lip: 17, full: 1.25, hair: '#231a1e', age: 0, blush: 0.16},
  grandmother: {a: 24, up: 11.5, down: 7.5, iris: 12.8, lash: 3.2, flick: 1, gap: 30, brow: 6, bw: 29, jaw: 0.85, set: 27, wing: 15, lip: 17, full: 0.8, hair: '#a9a9ae', age: 1, blush: 0.15},
  man: {a: 25, up: 11.5, down: 7.5, iris: 12.8, lash: 3.6, flick: 0.5, gap: 29, brow: 10, bw: 34, jaw: 0.62, set: 29, wing: 17, lip: 15, full: 0.7, hair: '#d3d4d6', age: 0.75, blush: 0},
  // added: a child whose cheeks are already painted rosy, and a man with dark hair
  rosy: {a: 27.5, up: 17, down: 11, iris: 18, lash: 4.6, flick: 1.5, gap: 36, brow: 6.4, bw: 30, jaw: 1, set: 28, wing: 11, lip: 15, full: 1, hair: '#191a2e', age: 0, blush: 0},
  youngman: {a: 25, up: 11.5, down: 7.5, iris: 12.8, lash: 3.6, flick: 0.5, gap: 29, brow: 10, bw: 34, jaw: 0.62, set: 29, wing: 17, lip: 15, full: 0.7, hair: '#241d1f', age: 0, blush: 0},
};
/** open = the lids, arc = closed eyes curve up (laughing), cheek = the lower lid rises, bi/bo = inner and outer end of the brow go up,
 *  smile = corners up, gape = how far the mouth opens, w = its width, skew = one corner higher */
type Look = {open: number; arc: number; cheek: number; bi: number; bo: number; smile: number; gape: number; w: number; skew: number};
const look = (o: Partial<Look>): Look => ({open: 0.93, arc: 0, cheek: 0, bi: 0, bo: 0, smile: 4, gape: 0, w: 1, skew: 0, ...o});
const LOOKS: Record<Mood, Look> = {
  calm: look({}),
  happy2: look({open: 0.95, cheek: 0.18, bi: 2, bo: 3, smile: 8, w: 1.2}),
  happy: look({open: 0.88, cheek: 0.55, bi: 3, bo: 3, smile: 8, gape: 9, w: 1.25}),
  laugh: look({open: 0, arc: 1, bi: 6, bo: 5, smile: 8, gape: 23, w: 1.35}),
  shock: look({open: 1.14, bi: 9, bo: 8, smile: 0, gape: 13, w: 0.55}),
  worry: look({open: 0.95, bi: 9, bo: -4, smile: -4, w: 0.85}),
  sly: look({open: 0.76, cheek: 0.3, bi: -1.5, bo: 4, smile: 6, w: 1.1, skew: 5}),
  sour: look({open: 0.6, cheek: 0.3, bi: -5, bo: 0, smile: -4, w: 0.8}),
};
const DEG = Math.PI / 180;
const n1 = (v: number) => Math.round(v * 10) / 10;
type Pt = [number, number];
const pt = (p: Pt) => `${n1(p[0])} ${n1(p[1])}`;

/** 0 open .. 1 shut: falls fast, opens slower, about every three seconds, sometimes twice in a row */
export const blinks = (t: number, seed = 0.5) => {
  const beat = 3.1 + (seed % 1) * 0.9,
    k = Math.floor(t / beat + seed),
    from = (k - seed) * beat + 0.4 + rnd(k * 7 + seed * 100) * (beat - 1.3);
  const one = (d: number) => (d < 0 || d > 0.3 ? 0 : d < 0.09 ? eio(d / 0.09) : 1 - eio((d - 0.12) / 0.18));
  return Math.max(one(t - from), rnd(k * 13 + seed * 50) > 0.75 ? one(t - from - 0.36) : 0);
};
/** the eyes rest on something, then jump a little: [x, y] */
const wander = (t: number, seed: number): Pt => {
  const beat = 1.35,
    k = Math.floor(t / beat + seed),
    p = eio(cl((t / beat + seed - k) * beat / 0.09));
  const at = (i: number): Pt => [(rnd(i * 3 + seed * 90) - 0.5) * 0.26, (rnd(i * 5 + seed * 70) - 0.5) * 0.16];
  return [mix(at(k - 1)[0], at(k)[0], p), mix(at(k - 1)[1], at(k)[1], p)];
};

/** was + p: the face it is changing from, and how far the change has come (0..1). lx, ly = where the eyes look, -1..1, on the screen */
export const PaintedFace: React.FC<{t: number; head: Head; mood?: Mood; was?: Mood; p?: number; lx?: number; ly?: number; seed?: number}> = ({t, head, mood = 'calm', was = mood, p = 1, lx = 0, ly = 0, seed = 0.5}) => {
  const id = React.useId().replace(/\W/g, ''),
    b = BUILDS[head.build],
    from = LOOKS[was],
    to = LOOKS[mood],
    m = Object.fromEntries(Object.keys(to).map((k) => [k, mix(from[k as keyof Look], to[k as keyof Look], p)])) as Look;
  m.gape *= b.jaw;
  const turn = (head.turn || 0) * DEG,
    s = Math.sign(turn), // which way the nose points
    side = Math.abs(Math.sin(turn)),
    u = 100;
  /** a point on the head: degrees round from the nose, height below the eye line, how far it stands out */
  const on = (deg: number, y: number, out = 1): Pt => [u * out * Math.sin(turn + deg * DEG), y];
  const k = head.r / 100,
    ny = head.nose / k,
    my = head.lips / k,
    [wx, wy] = wander(t, seed),
    shut = blinks(t, seed);
  const line = mixc(head.skin, '#4a1f14', 0.62),
    shade = mixc(head.skin, '#a04a30', 0.5),
    lip = mixc(head.skin, '#a8383c', 0.5),
    dark = '#1a1a2c';

  const eye = (d: number) => {
    const [ex] = on(d * b.set, 0),
      c = Math.cos(turn + d * b.set * DEG) / Math.cos(8 * DEG); // seen from the side, an eye is narrower
    const q = (x: number, y: number): Pt => [d * x * c, y];
    const e = m.open * (1 - shut),
      rest = mix(b.down * 0.75, -b.up * 0.7, m.arc),
      top = mix(rest, -b.up, e),
      low = mix(rest, b.down * (1 - m.cheek * 0.75), Math.min(1, e));
    const a = b.a,
      inn = q(-a, 3.5),
      out = q(a, -2.5);
    const curve = (y: number, lift = 0) => [q(-a * 0.5, (y - lift) * 1.33 - 0.3), q(a * 0.42, (y - lift * 1.5) * 1.33)];
    const [t1, t2] = curve(top),
      [l1, l2] = curve(low),
      [h1, h2] = curve(top, b.lash),
      shape = `M${pt(inn)}C${pt(t1)} ${pt(t2)} ${pt(out)}C${pt(l2)} ${pt(l1)} ${pt(inn)}Z`,
      name = `eye-${id}-${d > 0 ? 'r' : 'l'}`;
    const ix = cl(lx * 0.75 + wx, -1, 1) * a * 0.3 * c,
      iy = -1.5 + cl(ly * 0.8 + wy, -1, 1) * 4,
      r = b.iris;
    const fold = curve(mix(top, -b.up, 0.45), b.lash + 5);
    const by = -b.gap;
    return (
      <g key={d} transform={`translate(${n1(ex)} 0)`}>
        {/* the socket: a breath of shade under the brow, so the eye sits in the face */}
        <path d={`M${pt(q(-a * 0.95, -4))}C${pt(q(-a * 0.6, -b.up * 2.1))} ${pt(q(a * 0.6, -b.up * 2.2))} ${pt(q(a * 1.08, -5))}Z`} fill={shade} opacity={0.2} />
        {e > 0.06 && (
          <g>
            <clipPath id={name}>
              <path d={shape} />
            </clipPath>
            <path d={shape} fill="#f8ebdd" />
            <g clipPath={`url(#${name})`}>
              <ellipse cx={ix} cy={iy} rx={r * mix(1, c, 0.8)} ry={r} fill="#3a1c14" />
              <ellipse cx={ix} cy={iy + 1.5} rx={(r - 2.4) * mix(1, c, 0.8)} ry={r - 2.4} fill="#74401f" />
              <ellipse cx={ix} cy={iy + r * 0.5} rx={r * 0.62 * mix(1, c, 0.8)} ry={r * 0.36} fill="#a9652f" opacity={0.85} />
              <ellipse cx={ix} cy={iy} rx={r * 0.5 * mix(1, c, 0.8)} ry={r * 0.52} fill="#190d10" />
              <path d={`M${pt(inn)}C${pt(t1)} ${pt(t2)} ${pt(out)}`} fill="none" stroke="#3b1d20" strokeWidth={b.lash * 1.5} opacity={0.3} />
              <circle cx={ix - r * 0.32} cy={Math.max(iy - r * 0.3, top + r * 0.42)} r={r * 0.23} fill="#fffaf2" />
            </g>
            <path d={`M${pt(q(-a * 0.45, low * 0.84))}Q${pt(q(a * 0.25, low * 1.22))} ${pt(q(a * 0.94, 0))}`} fill="none" stroke={line} strokeWidth={2.2} strokeLinecap="round" opacity={0.75} />
          </g>
        )}
        {/* the upper lid: one brush stroke, thin at the nose, heavy outside */}
        <path d={`M${pt(inn)}C${pt(t1)} ${pt(t2)} ${pt(out)}L${pt(q(a + b.flick, mix(-6, 1, shut) - m.arc * -5))}C${pt(h2)} ${pt(h1)} ${pt(inn)}Z`} fill={dark} stroke={dark} strokeWidth={1.4} strokeLinejoin="round" />
        {e > 0.3 && <path d={`M${pt(q(-a * 0.7, -b.up * 0.75 - b.lash))}C${pt(fold[0])} ${pt(fold[1])} ${pt(q(a * 0.98, -b.up * 0.5 - b.lash))}`} fill="none" stroke={line} strokeWidth={2.2} strokeLinecap="round" opacity={0.5} />}
        {b.age > 0 && (
          <g fill="none" stroke={shade} strokeWidth={2.4} strokeLinecap="round" opacity={0.75 * b.age}>
            <path d={`M${pt(q(-a * 0.6, b.down + 7))}Q${pt(q(a * 0.1, b.down + 14))} ${pt(q(a * 0.75, b.down + 6))}`} />
            {b.age === 1 && <path d={`M${pt(q(a + 8, -5))}L${pt(q(a + 17, -10))}M${pt(q(a + 8, 2))}L${pt(q(a + 18, 4))}`} />}
          </g>
        )}
        {/* the brow: full near the nose, drawn out to a point */}
        <path
          d={`M${pt(q(-b.bw * 0.92, by - 1 - m.bi))}C${pt(q(-b.bw * 0.4, by - 7 - m.bi * 0.7))} ${pt(q(b.bw * 0.3, by - 8 - m.bo))} ${pt(q(b.bw * 1.08, by + 6 - m.bo))}C${pt(q(b.bw * 0.35, by - 8 - m.bo + b.brow * 0.9))} ${pt(q(-b.bw * 0.35, by - 7 - m.bi * 0.7 + b.brow * 1.15))} ${pt(q(-b.bw * 0.9, by - 1 - m.bi + b.brow * 0.75))}Q${pt(q(-b.bw * 1.02, by - 1 - m.bi + b.brow * 0.4))} ${pt(q(-b.bw * 0.92, by - 1 - m.bi))}Z`}
          fill={b.hair}
          stroke={b.age === 1 ? mixc(b.hair, '#5a4038', 0.4) : 'none'}
          strokeWidth={1.4}
        />
      </g>
    );
  };

  // nose: only its underside and the side in shade
  const tip = on(0, ny, 1.2)[0],
    base = on(0, ny, 1.04)[0],
    w = b.wing;
  const nose = s ? (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${n1(on(-4, 0)[0] - s * 2)} ${n1(ny * 0.3)}Q${n1(base - s * 1)} ${n1(ny * 0.65)} ${n1(base - s * w)} ${n1(ny - 3)}Q${n1(base)} ${n1(ny + 6)} ${n1(tip)} ${n1(ny - 1)}Q${n1(tip - s * 9)} ${n1(ny * 0.7)} ${n1(on(-4, 0)[0] - s * 2)} ${n1(ny * 0.3)}Z`} fill={shade} opacity={0.3} />
      <path d={`M${n1(on(3, 0)[0] + s * 3)} ${n1(ny * 0.42)}Q${n1(tip - s * 5)} ${n1(ny * 0.68)} ${n1(tip + s * 2)} ${n1(ny - 7)}Q${n1(tip + s * 3)} ${n1(ny + 1)} ${n1(tip - s * 7)} ${n1(ny + 2)}`} stroke={line} strokeWidth={3} />
      <path d={`M${n1(base - s * w * 0.95)} ${n1(ny - 7)}q${-s * 5} 5 ${s * 2} 8q${s * 4} 1 ${s * 8} -1`} stroke={line} strokeWidth={2.8} />
    </g>
  ) : (
    <g fill="none" stroke={line} strokeLinecap="round">
      <path d={`M${w * 0.2} ${n1(ny * 0.35)}Q${w * 0.5} ${n1(ny * 0.7)} ${w} ${n1(ny - 4)}Q${w * 0.5} ${n1(ny + 5)} ${-w * 0.5} ${n1(ny + 3)}Q${w * 0.3} ${n1(ny - 4)} ${w * 0.2} ${n1(ny * 0.35)}Z`} fill={shade} stroke="none" opacity={0.34} />
      <path d={`M${-w * 0.45} ${n1(ny + 1)}Q0 ${n1(ny + 6)} ${w * 0.45} ${n1(ny + 1)}`} strokeWidth={3} />
      <path d={`M${-w * 0.95} ${n1(ny - 7)}q-4 5 1 8M${w * 0.95} ${n1(ny - 7)}q4 5 -1 8`} strokeWidth={2.6} opacity={0.8} />
    </g>
  );

  // mouth: a seam with soft lips; it opens downwards
  const wide = b.lip * m.w,
    L = on(-wide, my - m.smile - (s > 0 ? 0 : m.skew)),
    R = on(wide, my - m.smile - (s > 0 ? m.skew : 0)),
    C = on(0, 0, 1.05)[0],
    hw = (R[0] - L[0]) / 2,
    sag = my + m.smile * 0.75,
    deep = sag + m.gape * 1.5,
    c1 = mix(L[0], C, 0.55),
    c2 = mix(R[0], C, 0.55),
    seam = `M${pt(L)}C${n1(c1)} ${n1(sag)} ${n1(c2)} ${n1(sag)} ${pt(R)}`,
    // a round mouth for a gasp, a wide bowl for a laugh
    round = cl((1 - m.w) * 2) * cl(m.gape / 8),
    upY = sag - round * m.gape * 0.7,
    bowl = `M${pt(L)}C${n1(c1)} ${n1(upY)} ${n1(c2)} ${n1(upY)} ${pt(R)}C${n1(R[0] - hw * 0.12)} ${n1(deep)} ${n1(L[0] + hw * 0.12)} ${n1(deep)} ${pt(L)}Z`;
  const f = b.full;
  const mouth = (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${pt([L[0] + hw * 0.16, L[1] + 2])}C${n1(c1)} ${n1(deep + 9 * f)} ${n1(c2)} ${n1(deep + 9 * f)} ${pt([R[0] - hw * 0.16, R[1] + 2])}C${n1(c2)} ${n1(sag)} ${n1(c1)} ${n1(sag)} ${pt([L[0] + hw * 0.16, L[1] + 2])}Z`} fill={lip} opacity={0.62} />
      <path d={`M${pt(L)}Q${n1(mix(L[0], C, 0.6))} ${n1(upY - 7 * f)} ${n1(C)} ${n1(upY - 4.5 * f)}Q${n1(mix(R[0], C, 0.6))} ${n1(upY - 7 * f)} ${pt(R)}C${n1(c2)} ${n1(upY)} ${n1(c1)} ${n1(upY)} ${pt(L)}Z`} fill={lip} opacity={0.75} />
      {m.gape > 1.5 && (
        <g>
          <clipPath id={`mouth-${id}`}>
            <path d={bowl} />
          </clipPath>
          <path d={bowl} fill="#5c1d24" />
          <g clipPath={`url(#mouth-${id})`}>
            <ellipse cx={C} cy={mix(sag, deep, 0.78)} rx={hw * 0.6} ry={m.gape * 0.42} fill="#c9595c" />
            {m.w > 0.9 && <path d={`${seam}L${pt([R[0], R[1] - 14])}H${n1(L[0])}Z`} fill="#fff6ea" transform={`translate(0 ${n1(Math.min(6, m.gape * 0.38))})`} />}
          </g>
          <path d={bowl} fill="none" stroke={mixc(line, '#5c1d24', 0.5)} strokeWidth={2.6} />
        </g>
      )}
      {m.gape <= 1.5 && <path d={seam} fill="none" stroke={mixc(line, '#6a1f20', 0.4)} strokeWidth={3.6} />}
      {/* the corners tuck in */}
      <path d={`M${pt([L[0] - 2, L[1] - 3])}q-2 3 1 6M${pt([R[0] + 2, R[1] - 3])}q2 3 -1 6`} fill="none" stroke={line} strokeWidth={2.2} opacity={0.6 * cl(m.w)} />
    </g>
  );
  return (
    <g transform={`translate(${head.x} ${head.y}) rotate(${head.tilt || 0}) scale(${k})`}>
      <radialGradient id={`blush-${id}`}>
        <stop offset="0.2" stopColor="#d2453c" />
        <stop offset="1" stopColor="#d2453c" stopOpacity="0" />
      </radialGradient>
      {b.blush > 0 &&
        [-1, 1].map((d) => {
          const c = Math.cos(turn + d * 38 * DEG);
          return c < 0.45 ? null : <ellipse key={d} cx={on(d * 36, 0)[0]} cy={ny * 0.86} rx={30 * c} ry={20} fill={`url(#blush-${id})`} opacity={b.blush * (1 + 0.5 * m.cheek)} />;
        })}
      {nose}
      {mouth}
      {/* the far eye first */}
      {(s < 0 ? [-1, 1] : [1, -1]).map(eye)}
    </g>
  );
};

/** Only the eyes, for a head whose brows, nose and mouth are painted and whose spectacle lenses are blank (the judge).
 *  lens = the middle of each lens, r = half a lens, tilt = how the head leans. wide: 1 = calm, 1.25 = amazed, 0.6 = squinting */
export const LensEyes: React.FC<{t: number; lens: [Pt, Pt]; r?: number; tilt?: number; lx?: number; ly?: number; wide?: number; seed?: number}> = ({t, lens, r = 26, tilt = 0, lx = 0, ly = 0, wide = 1, seed = 0.5}) => {
  const id = React.useId().replace(/\W/g, ''),
    [wx, wy] = wander(t, seed),
    open = cl(wide * 0.8, 0, 1.05) * (1 - blinks(t, seed)),
    a = r * 0.66,
    up = -r * 0.44 * open,
    low = r * 0.3 * open;
  return (
    <g>
      {lens.map(([x, y], i) => {
        const shape = `M${-a} 1C${-a * 0.5} ${n1(up * 1.33)} ${a * 0.45} ${n1(up * 1.33)} ${a} 0C${a * 0.45} ${n1(low * 1.33)} ${-a * 0.5} ${n1(low * 1.33)} ${-a} 1Z`;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${tilt})`}>
            <clipPath id={`lens-${id}-${i}`}>
              <path d={shape} />
            </clipPath>
            <path d={shape} fill="#f8ebdd" />
            <g clipPath={`url(#lens-${id}-${i})`}>
              <g transform={`translate(${n1(cl(lx * 0.75 + wx, -1, 1) * a * 0.35)} ${n1(cl(ly * 0.8 + wy, -1, 1) * 3)})`}>
                <circle r={r * 0.36} fill="#3a1c14" />
                <circle r={r * 0.2} fill="#190d10" />
                <circle cx={-r * 0.12} cy={-r * 0.12} r={r * 0.08} fill="#fffaf2" />
              </g>
            </g>
            <path d={`M${-a} 1C${-a * 0.5} ${n1(up * 1.33)} ${a * 0.45} ${n1(up * 1.33)} ${a} 0`} fill="none" stroke="#1a1a2c" strokeWidth={r * 0.13} strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
};
