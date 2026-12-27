// Toofan and Momo. Toofan: ONE hump, long legs, short sandy hair, proud eyelashes. Momo: TWO humps, short legs, long dark hair.
// Both are one puppet. Every foot is a point; the knee is worked out from it, so a planted foot never slides.
import React from 'react';
import {cl, mix, rnd, sn, type P} from '@kit';

export const INK = '#4a2a14';
export type Kind = 'toofan' | 'momo';
const D = {
  toofan: {c: '#e6b26a', hi: '#f8d79a', lo: '#c4873f', far: '#bd8543', muz: '#f3cf97', lash: 1, up: 150, low: 148, w: 34, foot: 37,
    hips: [[92, -302], [128, -306], [-118, -310], [-84, -314]] as P[], head: [262, -560] as P, neck: [[120, -362], [240, -300], [212, -440]] as P[], nw: [104, 62], hs: 1.25,
    body: 'M-176 -332C-188 -396 -150 -434 -92 -434C-30 -438 40 -436 92 -430C138 -424 166 -396 166 -356C164 -300 118 -272 60 -264C0 -254 -62 -264 -112 -276C-154 -288 -174 -304 -176 -332Z'},
  momo: {c: '#8a5733', hi: '#b57c4d', lo: '#613821', far: '#5d3720', muz: '#c4946a', lash: 0.6, up: 88, low: 86, w: 40, foot: 37,
    hips: [[104, -178], [142, -182], [-132, -184], [-94, -188]] as P[], head: [290, -385] as P, neck: [[136, -258], [262, -190], [240, -290]] as P[], nw: [128, 82], hs: 1.22,
    body: 'M-196 -236C-208 -306 -164 -346 -100 -346C-30 -350 50 -348 104 -342C160 -336 190 -302 188 -250C184 -190 132 -164 66 -158C0 -148 -70 -156 -126 -166C-172 -178 -194 -202 -196 -236Z'},
};
const f1 = (v: number) => Math.round(v * 10) / 10;
const bez = (a: P, b: P, c: P, d: P, q: number): P => {
  const r = 1 - q, k = [r * r * r, 3 * r * r * q, 3 * r * q * q, q * q * q];
  return [0, 1].map((i) => k[0] * a[i] + k[1] * b[i] + k[2] * c[i] + k[3] * d[i]) as P;
};
/** a bent tube that gets thinner: a neck */
export const tube = (a: P, b: P, c: P, d: P, w0: number, w1: number, n = 16) => {
  const L: string[] = [], R: string[] = [];
  for (let i = 0; i <= n; i++) {
    const q = i / n, p = bez(a, b, c, d, q), e = bez(a, b, c, d, q + 0.01), g = Math.atan2(e[1] - p[1], e[0] - p[0]), w = mix(w0, w1, Math.pow(q, 0.7)) / 2;
    L.push(`${f1(p[0] + Math.sin(g) * w)} ${f1(p[1] - Math.cos(g) * w)}`);
    R.unshift(`${f1(p[0] - Math.sin(g) * w)} ${f1(p[1] + Math.cos(g) * w)}`);
  }
  return `M${L.join('L')}L${R.join('L')}Z`;
};
const hump = (x: number, y: number, w: number, h: number, lean = 0) =>
  `M${x - w} ${y + 24}C${x - w * 0.62} ${y - h * 0.1} ${x - w * 0.55 + lean} ${y - h} ${x + lean} ${y - h}C${x + w * 0.55 + lean} ${y - h} ${x + w * 0.62} ${y - h * 0.1} ${x + w} ${y + 24}Z`;
export const HUMPX = {toofan: [-10], momo: [-92, 72]};

/** hanging locks of hair between two points */
export const Locks: React.FC<{t: number; a: P; b: P; n: number; len: number; w?: number; c: string; wind?: number; seed?: number; ink?: number; bow?: number}> = ({t, a, b, n, len, w = 34, c, wind = 0, seed = 0, ink = 5, bow = 0}) => (
  <g fill={c} stroke={INK} strokeWidth={ink} strokeLinejoin="round">
    {[...Array(n)].map((_, i) => {
      const q = n > 1 ? i / (n - 1) : 0.5, x = mix(a[0], b[0], q), y = mix(a[1], b[1], q) + Math.sin(q * Math.PI) * bow, l = len * (0.75 + 0.5 * rnd(i * 3 + seed)), s = sn(t, 2.1 - Math.min(1.3, Math.abs(wind) * 0.02), i * 0.13 + seed) * (6 + Math.abs(wind) * 0.35) + wind * (0.8 + rnd(i + seed) * 0.4);
      return <path key={i} d={`M${f1(x - w / 2)} ${f1(y - 14)}C${f1(x - w * 0.55 + s * 0.2)} ${f1(y + l * 0.4)} ${f1(x + s * 0.7 - 8)} ${f1(y + l * 0.7)} ${f1(x + s)} ${f1(y + l - Math.abs(s) * 0.4)}C${f1(x + s * 0.5 + w * 0.3)} ${f1(y + l * 0.7)} ${f1(x + w * 0.55 + s * 0.2)} ${f1(y + l * 0.4)} ${f1(x + w / 2)} ${f1(y - 14)}Z`} />;
    })}
  </g>
);

export type Look = {
  lx?: number; ly?: number; /** 0 open .. 1 shut */ lid?: number; /** inner end of the brow: + worried, - cross */ brow?: number; gape?: number; smile?: number;
  /** teeth rattle */ chatter?: number; shades?: number; pencil?: boolean; ears?: number; blow?: number; blush?: number; big?: number;
};
const blinkAt = (t: number, seed: number) => { const c = (t + seed * 1.7) % 3.4; return c < 0.18 ? Math.sin((c / 0.18) * Math.PI) : 0; };

/** the head, facing right; 0,0 = where the neck meets it */
export const Head: React.FC<{t: number; kind: Kind; look?: Look; wind?: number; pass?: 'ink' | 'fill' | 'all'}> = ({t, kind, look = {}, wind = 0, pass = 'all'}) => {
  const d = D[kind], id = React.useId().replace(/\W/g, ''), {lx = 0.2, ly = 0, lid = kind === 'toofan' ? 0.32 : 0.16, brow = 0, smile = 0.3, chatter = 0, shades = 0, pencil, ears = 0, blow = 0, blush = 0, big = 1} = look;
  const rat = chatter * Math.abs(Math.sin(t * 34)), gape = Math.max(look.gape ?? 0, chatter * 0.32 * rat + chatter * 0.12), jaw = gape * 26, shut = Math.max(lid, blinkAt(t, kind === 'momo' ? 1 : 0.3));
  const skull = 'M-44 -6C-50 -46 -18 -66 18 -64C52 -62 66 -44 90 -34C126 -22 146 0 140 24C134 44 104 46 74 42C48 40 26 42 4 42C-26 42 -42 24 -44 -6Z';
  const low = 'M14 26C40 32 84 32 124 28C132 44 118 58 92 60C60 62 26 58 14 26Z';
  const ear = (x: number, y: number, r: number, c: string) => (
    <g transform={`translate(${x} ${y}) rotate(${r + ears * -34 + sn(t, 3.7) * 4 - (t % 4.3 < 0.18 ? 14 : 0)})`}><path d="M-13 8C-22 -14 -14 -38 2 -46C16 -32 18 -8 11 10Z" fill={c} stroke={INK} strokeWidth={6} /><path d="M-5 2C-9 -12 -5 -24 2 -32C8 -20 8 -8 5 2Z" fill="#d98f7a" opacity={0.7} /></g>
  );
  const eye = (x: number, y: number, r0: number, n: number) => {
    const r = r0 * big, k = 1 - shut, ex = x + lx * r * 0.34, ey = y + ly * r * 0.34 + shut * r * 0.12;
    return (
      <g key={n}>
        <clipPath id={`${id}e${n}`}><circle cx={x} cy={y} r={r} /></clipPath>
        <circle cx={x} cy={y} r={r} fill="#fffaf0" stroke={INK} strokeWidth={5.5} />
        <g clipPath={`url(#${id}e${n})`}>
          <circle cx={ex} cy={ey} r={r * 0.58} fill="#3a2014" /><circle cx={ex - r * 0.18} cy={ey - r * 0.22} r={r * 0.19} fill="#fff" /><circle cx={ex + r * 0.2} cy={ey + r * 0.2} r={r * 0.09} fill="#fff" opacity={0.8} />
          <path d={`M${x - r - 4} ${y - r - 6}H${x + r + 4}V${f1(y - r + 2 * r * (1 - k))}Q${x} ${f1(y - r + 2 * r * (1 - k) + r * 0.3 * k)} ${x - r - 4} ${f1(y - r + 2 * r * (1 - k))}Z`} fill={d.lo} />
        </g>
        <path d={`M${x - r} ${f1(y - r + 2 * r * (1 - k))}Q${x} ${f1(y - r + 2 * r * (1 - k) + r * 0.3 * k)} ${x + r} ${f1(y - r + 2 * r * (1 - k))}`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" opacity={shut > 0.04 ? 1 : 0} />
        <path d={[-1, 0, 1].map((q) => `M${f1(x + r * (0.35 + q * 0.42))} ${f1(y - r + 2 * r * (1 - k) + 2)}q${4 + q * 6} ${-6 + shut * 14} ${10 + q * 8} ${f1(-9 * d.lash - 4 + shut * 17)}`).join('')} stroke={INK} strokeWidth={4.5} fill="none" strokeLinecap="round" />
        <path d={`M${x - r * 0.8} ${y - r - 9 - brow * (n ? 11 : -5)}Q${x} ${y - r - 17} ${x + r * 0.8} ${y - r - 9 - brow * (n ? -5 : 11)}`} stroke={d.lo} strokeWidth={8} fill="none" strokeLinecap="round" />
      </g>
    );
  };
  if (pass === 'ink') return <path d={skull} transform={`scale(${d.hs})`} strokeWidth={11 / d.hs} />;
  return (
    <g transform={`scale(${d.hs})`} strokeLinejoin="round">
      {ear(-14, -58, -28, d.far)}
      <g transform={`rotate(${jaw} 16 28) translate(0 ${blow * 2})`}>
        <path d={low} fill={d.muz} stroke={INK} strokeWidth={7} />
        {gape > 0.08 && <><path d="M26 28C54 36 90 35 120 30L112 40C84 48 48 46 26 28Z" fill="#7b2a2c" />{(chatter > 0 || gape > 0.3) && [70, 84, 98].map((x) => <rect key={x} x={x} y={21} width={12} height={13} rx={3} fill="#fffbe9" stroke={INK} strokeWidth={3} />)}</>}
      </g>
      {gape > 0.08 && (chatter > 0 || gape > 0.3) && [76, 92, 108].map((x) => <rect key={x} x={x} y={36} width={14} height={14} rx={3} fill="#fffbe9" stroke={INK} strokeWidth={3} />)}
      {pass === 'all' && <path d={skull} fill={INK} stroke={INK} strokeWidth={11} />}
      <path d={skull} fill={d.c} />
      <clipPath id={id + 's'}><path d={skull} /></clipPath>
      <g clipPath={`url(#${id}s)`}>
        <ellipse cx={106} cy={24} rx={58} ry={44} fill={d.muz} /><path d="M-40 -40C-10 -72 40 -66 86 -36" stroke={d.hi} strokeWidth={14} fill="none" opacity={0.7} /><path d="M-50 34C-10 52 40 46 74 44" stroke={d.lo} strokeWidth={16} fill="none" opacity={0.5} />
        {blush > 0 && <ellipse cx={36} cy={10} rx={26} ry={15} fill="#ff6a4d" opacity={blush * 0.6} />}
      </g>
      {/* nostril, and the split lip */}
      <path d="M112 -8q12 -4 16 6" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M134 14q-6 8 -8 24" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
      <path d={`M134 34C112 ${42 + smile * 4} 84 ${40 + smile * 6} 62 ${f1(36 - smile * 12)}`} stroke={INK} strokeWidth={5.5} fill="none" strokeLinecap="round" />
      <path d={`M66 ${f1(28 - smile * 12)}q-9 5 -8 ${f1(8 + smile * 5)}`} stroke={INK} strokeWidth={4.5} fill="none" strokeLinecap="round" />
      {ear(-36, -42, -46, d.c)}
      {eye(56, -40, 17, 0)}
      {eye(14, -34, 22, 1)}
      {shades > 0 && (
        <g transform={`translate(0 ${(1 - shades) * -90}) rotate(${(1 - shades) * -20})`} stroke={INK} strokeWidth={6}>
          <path d="M-34 -44L-6 -44" stroke="#e4583f" strokeWidth={8} /><path d="M-12 -54H40V-34C40 -14 26 -8 12 -8C-4 -8 -12 -20 -12 -34Z" fill="#26364f" /><path d="M44 -58H80V-40C80 -24 70 -18 60 -18C50 -18 44 -28 44 -40Z" fill="#26364f" /><path d="M-2 -46l16 0l-12 22Z" fill="#8fc3e8" stroke="none" opacity={0.8} /><path d="M52 -50l12 0l-8 16Z" fill="#8fc3e8" stroke="none" opacity={0.8} /><path d="M38 -46H46" stroke="#e4583f" />
        </g>
      )}
      {kind === 'toofan' ? (
        <path d="M-20 -62C-24 -84 -6 -92 4 -84C6 -96 24 -96 24 -82C34 -86 40 -74 32 -64C14 -72 -4 -70 -20 -62Z" fill={d.lo} stroke={INK} strokeWidth={5.5} />
      ) : (
        <g><Locks t={t} a={[-26, -62]} b={[42, -64]} n={6} len={38} w={24} c="#4e2c18" wind={6 + wind * 0.5} seed={4} /><path d="M-40 -48C-46 -86 -6 -98 14 -88C40 -92 58 -74 50 -56C20 -68 -16 -66 -40 -48Z" fill="#5d3720" stroke={INK} strokeWidth={5.5} /><path d="M-22 -66C-8 -82 10 -82 32 -74" stroke="#8a5733" strokeWidth={5} fill="none" strokeLinecap="round" /></g>
      )}
      {pencil && <g transform="translate(118 40) rotate(24)"><path d="M-46 -7H66L88 0L66 7H-46Z" fill="#f2a81d" stroke={INK} strokeWidth={5} /><path d="M66 -7L88 0L66 7Z" fill="#fbe3bd" stroke={INK} strokeWidth={4} /><path d="M80 -3L89 0L80 3Z" fill={INK} /><path d="M-46 -7h-13v14h13Z" fill="#e4583f" stroke={INK} strokeWidth={5} /></g>}
      {pencil && <path d="M62 38C84 46 112 44 136 34" stroke={d.muz} strokeWidth={9} fill="none" strokeLinecap="round" />}
    </g>
  );
};

/** where the feet go when it has walked `go` units: a foot on the ground stays where it is */
export const gait = (go: number, step: number, lift: number): P[] =>
  [0.06, 0.56, 0, 0.5].map((o) => {
    const q = (((go / step + o) % 1) + 1) % 1, st = 0.62;
    if (q < st) return [step * (st / 2 - q), 0];
    const r = (q - st) / (1 - st), e = (1 - Math.cos(r * Math.PI)) / 2;
    return [step * (-st / 2 + e * st), -Math.sin(r * Math.PI) * lift];
  }) as P[];

export type CamelProps = {
  t: number; kind: Kind; x: number; y: number; s?: number; flip?: boolean; a?: number; /** squash: + flat, - tall */ sq?: number;
  look?: Look; /** the head moves by this much, and turns */ hx?: number; hy?: number; ha?: number;
  /** distance walked, in its own units */ go?: number | null; /** foot offsets [fore near, fore far, hind near, hind far] */ feet?: P[]; /** the body moves over planted feet */ bx?: number; by?: number;
  humps?: number[]; wind?: number; glow?: {legs?: number; feet?: number; hump?: number; hair?: number}; snow?: number; shiver?: number; tail?: number; shadow?: boolean; hair?: number; breath?: number;
};
export const Camel: React.FC<CamelProps> = ({t, kind, x, y, s = 1, flip, a = 0, sq = 0, look, hx = 0, hy = 0, ha = 0, go = null, feet, bx = 0, by = 0, humps, wind = 0, glow = {}, snow = 0, shiver = 0, tail = 0, shadow = true, hair = 1, breath = 1}) => {
  const d = D[kind], id = React.useId().replace(/\W/g, ''), momo = kind === 'momo';
  const F = feet || (go !== null ? gait(go, momo ? 190 : 300, momo ? 34 : 60) : [[0, 0], [0, 0], [0, 0], [0, 0]]) as P[];
  const bob = (go !== null ? Math.abs(Math.sin((go / (momo ? 190 : 300)) * Math.PI * 2)) * (momo ? 6 : 10) : 0) + sn(t, 2.9, momo ? 0.3 : 0) * 2.5 * breath, sh = shiver * Math.sin(t * 71) * 4;
  const X = bx + sh, Y = by - bob, H: P = [d.head[0] + hx + X + (go !== null ? Math.sin((go / (momo ? 190 : 300)) * Math.PI * 2) * 8 : 0), d.head[1] + hy + Y + sn(t, 3.4) * 3 * breath];
  const N = d.neck, na: P = [N[0][0] + X, N[0][1] + Y], nb: P = [N[1][0] + X + hx * 0.35, N[1][1] + Y + hy * 0.25], nc: P = [N[2][0] + X + hx * 0.8, N[2][1] + Y + hy * 0.75];
  const neck = tube(na, nb, nc, [H[0] - 4, H[1] + 8], d.nw[0], d.nw[1]);
  const hh = humps || (momo ? [0.85, 0.85] : [1]), hy0 = momo ? -336 : -424;
  const hp = HUMPX[kind].map((q, i) => hump(q, hy0, momo ? 88 : 104, Math.max(8, (momo ? 128 : 134) * (hh[i] ?? 1)) * (1 + sn(t, 2.9, i * 0.2) * 0.012), (1 - Math.min(1, hh[i] ?? 1)) * -14 + sh * 1.5));
  const leg = (i: number) => {
    const h: P = [d.hips[i][0] + X, d.hips[i][1] + Y], f: P = [d.hips[i][0] + F[i][0], F[i][1] - 16], L = Math.hypot(f[0] - h[0], f[1] - h[1]), k = Math.max(1, (L + 1) / (d.up + d.low)), u = d.up * k, l = d.low * k;
    const c = cl((u * u + L * L - l * l) / (2 * u * L), -1, 1), g = Math.atan2(f[1] - h[1], f[0] - h[0]) + Math.acos(c) * (i < 2 ? -1 : 1) * 1, n: P = [h[0] + Math.cos(g) * u, h[1] + Math.sin(g) * u];
    return {h, n, f, path: `M${f1(h[0])} ${f1(h[1])}L${f1(n[0])} ${f1(n[1])}L${f1(f[0])} ${f1(f[1])}`, tilt: F[i][1] < -2 ? cl(-F[i][1] * 0.25, 0, 26) : 0};
  };
  const Foot: React.FC<{i: number; ink?: boolean; c: string}> = ({i, ink, c}) => {
    const q = leg(i), w = d.foot;
    const p = `M${-w} 16C${-w - 5} -2 ${-w * 0.45} -14 0 -15C${w * 0.7} -14 ${w + 14} 0 ${w + 9} 16Z`;
    return <g transform={`translate(${f1(q.f[0])} ${f1(q.f[1])}) rotate(${q.tilt})`}>{ink ? <path d={p} /> : <><path d={p} fill={c} stroke="none" /><path d={`M${w * 0.52} 14q2 -11 -4 -17`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" /><path d={`M${-w + 4} 12H${w + 4}`} stroke={d.lo} strokeWidth={6} opacity={0.55} /></>}</g>;
  };
  const Leg: React.FC<{i: number; ink?: boolean; c: string}> = ({i, ink, c}) => {
    const q = leg(i), w = d.w + (ink ? 13 : 0);
    return (
      <g fill="none" strokeLinecap="round" strokeLinejoin="round" stroke={ink ? INK : c}>
        <path d={`M${f1(q.h[0])} ${f1(q.h[1])}L${f1(q.n[0])} ${f1(q.n[1])}`} strokeWidth={w * 1.2} /><path d={q.path} strokeWidth={w * 0.86} />
        <circle cx={f1(q.n[0])} cy={f1(q.n[1])} r={w * 0.56} fill={ink ? INK : c} stroke="none" />
        {!ink && <path d={`M${f1(q.n[0] - 9)} ${f1(q.n[1] + 5)}q9 7 18 0`} stroke={d.lo} strokeWidth={5} />}
      </g>
    );
  };
  const G = (o: number | undefined, w: number, p: string[], key: string) => !!o && o > 0 && <g key={key} opacity={o} fill="#ffe066" stroke="#ffe066" strokeLinejoin="round" strokeLinecap="round">{([[w + 66, 0.35, '#ffffff'], [w + 42, 0.7, '#fff9cf'], [w + 18, 1, '#ffcf1a']] as [number, number, string][]).map(([q, op, gc]) => p.map((v, i) => <path key={i + 'g' + q} d={v} stroke={gc} strokeWidth={q} opacity={op} fill="none" />))}</g>;
  const footP = [0, 1, 2, 3].map((i) => { const q = leg(i); return `M${f1(q.f[0] - d.foot + 6)} ${f1(q.f[1] + 4)}h${d.foot * 2}`; });
  const ht = `translate(${f1(H[0])} ${f1(H[1])}) rotate(${ha})`, hc = momo ? '#6d4126' : '#c4873f', L = hair;
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${a}) scale(${(flip ? -s : s) * (1 + sq * 0.6)} ${s * (1 - sq)})`} strokeLinejoin="round">
      {shadow && <ellipse cx={10} cy={4} rx={momo ? 235 : 215} ry={19} fill="#3a2440" opacity={0.2} />}
      {G(glow.legs, d.w, [0, 1, 2, 3].map((i) => leg(i).path), 'l')}{G(glow.feet, 26, footP, 'f')}{G(glow.hump, 0, hp, 'h')}
      {glow.hair ? G(glow.hair, 20, [d.body, neck, ...hp], 'r') : null}
      {[1, 3].map((i) => <g key={i}><g fill={INK} stroke={INK} strokeWidth={12}><Leg i={i} ink c="" /><Foot i={i} ink c="" /></g><Leg i={i} c={d.far} /><Foot i={i} c={d.far} /></g>)}
      <g transform={`translate(${X - (momo ? 186 : 170)} ${Y + (momo ? -288 : -376)}) rotate(${sn(t, 1.7) * 9 + tail})`}><path d={`M8 0C-22 14 -26 60 -20 ${momo ? 92 : 116}`} stroke={INK} strokeWidth={23} fill="none" strokeLinecap="round" /><path d={`M8 0C-22 14 -26 60 -20 ${momo ? 92 : 116}`} stroke={d.c} strokeWidth={12} fill="none" strokeLinecap="round" /><path d={`M-34 ${momo ? 78 : 104}C-44 ${momo ? 116 : 136} -30 ${momo ? 140 : 160} -18 ${momo ? 150 : 166}C-6 ${momo ? 136 : 152} -2 ${momo ? 108 : 130} -8 ${momo ? 78 : 104}Z`} fill={d.lo} stroke={INK} strokeWidth={6} /></g>
      {momo && L > 0 && <g transform={`translate(${X} ${Y})`}><Locks t={t} a={[-176, -196]} b={[172, -196]} n={11} len={92 * L} w={46} c="#6d4126" wind={wind} seed={1} bow={26} ink={6} /></g>}
      <g fill={INK} stroke={INK} strokeWidth={12}>
        <path d={d.body} transform={`translate(${X} ${Y})`} />{hp.map((p, i) => <path key={i} d={p} transform={`translate(${X} ${Y})`} />)}<path d={neck} />
        {[0, 2].map((i) => <g key={i}><Leg i={i} ink c="" /><Foot i={i} ink c="" /></g>)}
        <g transform={ht}><Head t={t} kind={kind} pass="ink" /></g>
      </g>
      <g fill={d.c}><path d={d.body} transform={`translate(${X} ${Y})`} />{hp.map((p, i) => <path key={i} d={p} transform={`translate(${X} ${Y})`} />)}<path d={neck} /></g>
      <clipPath id={id + 'b'}><path d={d.body} />{hp.map((p, i) => <path key={i} d={p} />)}</clipPath>
      <g transform={`translate(${X} ${Y})`}><g clipPath={`url(#${id}b)`} fill="none" strokeLinecap="round">
        {/* light from above, shade below */}
        {HUMPX[kind].map((q, i) => { const h = (momo ? 128 : 134) * (hh[i] ?? 1), w = momo ? 82 : 104; return <g key={i}><path d={`M${q - w * 0.62} ${hy0 - h * 0.12}C${q - w * 0.42} ${hy0 - h * 0.74} ${q - w * 0.2} ${hy0 - h * 0.9} ${q + w * 0.2} ${hy0 - h * 0.94}`} stroke={d.hi} strokeWidth={24} opacity={0.85} /><path d={`M${q + w * 0.74} ${hy0 + 14}C${q + w * 0.6} ${hy0 - h * 0.3} ${q + w * 0.52} ${hy0 - h * 0.6} ${q + w * 0.3} ${hy0 - h * 0.86}`} stroke={d.lo} strokeWidth={20} opacity={0.4} /></g>; })}
        <path d={momo ? 'M-200 -180C-110 -132 90 -132 194 -200' : 'M-186 -300C-110 -242 80 -236 170 -318'} stroke={d.lo} strokeWidth={56} opacity={0.5} />
        {!momo && [...Array(16)].map((_, i) => <path key={i} d={`M${-140 + rnd(i) * 270} ${-300 - rnd(i * 3) * 190}q5 9 1 17`} stroke={d.lo} strokeWidth={4.5} opacity={0.55} />)}
      </g></g>
      {momo && L > 0 && <g transform={`translate(${X} ${Y})`}>
        <g stroke={d.lo} strokeWidth={5.5} fill="none" strokeLinecap="round" opacity={0.8}>{[...Array(24)].map((_, i) => <path key={i} d={`M${-168 + (i % 12) * 29 + rnd(i) * 12} ${-316 + Math.floor(i / 12) * 62 + rnd(i * 5) * 26}q${6 + wind * 0.25} 22 ${2 + wind * 0.5} ${44 - Math.abs(wind) * 0.2}`} />)}</g>
        <g stroke={d.hi} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7}>{[...Array(11)].map((_, i) => <path key={i} d={`M${-154 + i * 29} ${-306 + rnd(i * 7) * 70}q${6 + wind * 0.25} 16 ${2 + wind * 0.4} 32`} />)}</g>
        {hp.map((_, i) => hh[i] > 0.2 && <path key={'c' + i} d={`M${HUMPX.momo[i] - 34} ${hy0 - 128 * hh[i] + 22}C${HUMPX.momo[i] - 32} ${hy0 - 128 * hh[i] - 16} ${HUMPX.momo[i] + 30} ${hy0 - 128 * hh[i] - 18} ${HUMPX.momo[i] + 36} ${hy0 - 128 * hh[i] + 22}Z`} fill="#5d3720" stroke={INK} strokeWidth={5} />)}
        {hp.map((_, i) => hh[i] > 0.2 && <Locks key={i} t={t} a={[HUMPX.momo[i] - 22, hy0 - 128 * hh[i] + 18]} b={[HUMPX.momo[i] + 24, hy0 - 128 * hh[i] + 18]} n={3} len={24} w={22} c="#5d3720" wind={wind * 0.6 - 8} seed={i * 5 + 2} ink={4.5} />)}
      </g>}
      {[0, 2].map((i) => <g key={i}><Leg i={i} c={d.c} /><Foot i={i} c={d.c} /></g>)}
      {momo && L > 0 && [0, 2].map((i) => <Locks key={i} t={t} a={[d.hips[i][0] + X - 22, d.hips[i][1] + Y + 18]} b={[d.hips[i][0] + X + 24, d.hips[i][1] + Y + 18]} n={3} len={66 * L} w={34} c={d.c} wind={wind * 0.8} seed={i + 8} ink={5} />)}
      {momo && L > 0 && [0, 1, 2, 3, 4].map((i) => { const p = bez(na, nb, nc, H, 0.24 + i * 0.15); return <Locks key={i} t={t} a={[p[0] - 4 + i * 2, p[1] + 30 - i * 3]} b={[p[0] + 34, p[1] + 24 - i * 4]} n={2} len={72 * L} w={32} c={hc} wind={wind} seed={i * 3} ink={5} />; })}
      {snow > 0 && <g fill="#fff" stroke="#b9d3ea" strokeWidth={5} opacity={cl(snow * 2)}>{HUMPX[kind].map((q, i) => { const T = hy0 - (momo ? 128 : 134) * (hh[i] ?? 1); return <path key={i} transform={`translate(${X} ${Y})`} d={`M${q - 52} ${T + 34}C${q - 56} ${T - 8 - snow * 20} ${q + 50} ${T - 14 - snow * 22} ${q + 56} ${T + 30}C${q + 40} ${T + 24} ${q + 34} ${T + 46} ${q + 20} ${T + 34}C${q + 6} ${T + 22} ${q - 6} ${T + 50} ${q - 22} ${T + 36}C${q - 32} ${T + 28} ${q - 40} ${T + 42} ${q - 52} ${T + 34}Z`} />; })}</g>}
      <g transform={ht}><Head t={t} kind={kind} look={look} wind={wind} pass="fill" />{snow > 0 && <path transform={`scale(${d.hs})`} d={`M-26 -70C-26 ${-88 - snow * 12} 34 ${-92 - snow * 12} 38 -70C24 -76 18 -62 6 -70C-6 -76 -14 -62 -26 -70Z`} fill="#fff" stroke="#b9d3ea" strokeWidth={4} opacity={cl(snow * 2)} />}</g>
    </g>
  );
};
/** where a point of the head (its own units) is in the scene, for things it holds, steam, bubbles */
export const headAt = (p: {kind: Kind; x: number; y: number; s?: number; flip?: boolean; hx?: number; hy?: number; ha?: number; bx?: number; by?: number}, px = 0, py = 0): P => {
  const d = D[p.kind], g = ((p.ha || 0) * Math.PI) / 180, q = [px * d.hs, py * d.hs], X = d.head[0] + (p.hx || 0) + (p.bx || 0) + q[0] * Math.cos(g) - q[1] * Math.sin(g), Y = d.head[1] + (p.hy || 0) + (p.by || 0) + q[0] * Math.sin(g) + q[1] * Math.cos(g), s = p.s ?? 1;
  return [p.x + (p.flip ? -X : X) * s, p.y + Y * s];
};
/** only a head on a neck that comes up out of something */
export const HeadOut: React.FC<{t: number; kind: Kind; x: number; y: number; s?: number; flip?: boolean; up?: number; look?: Look; ha?: number; wind?: number; bend?: number}> = ({t, kind, x, y, s = 1, flip, up = 1, look, ha = 0, wind, bend = 60}) => {
  const d = D[kind], h = 190 * up, n = tube([0, 60], [bend, -h * 0.2], [-10, -h * 0.6], [30, -h + 10], d.nw[1] * 1.25, d.nw[1]);
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><path d={n} fill={INK} stroke={INK} strokeWidth={12} strokeLinejoin="round" /><g transform={`translate(34 ${-h}) rotate(${ha})`}><g fill={INK} stroke={INK}><Head t={t} kind={kind} pass="ink" /></g></g><path d={n} fill={d.c} /><g transform={`translate(34 ${-h}) rotate(${ha})`}><Head t={t} kind={kind} look={look} wind={wind} pass="fill" /></g></g>;
};
export const COLORS = D;
