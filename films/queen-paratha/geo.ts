// Every paratha in the film is cut by arithmetic from one circle of radius 100. count-check.mjs measures the same pieces.
export type Pt = [number, number];
const N = 180;
export const DISC: Pt[] = [...Array(N)].map((_, i) => [100 * Math.cos((i / N) * 2 * Math.PI), 100 * Math.sin((i / N) * 2 * Math.PI)]);
/** keeps the side of a straight cut where (x,y)·(cos a, sin a) <= d; a in degrees, d in hundredths of the radius */
export const keep = (poly: Pt[], a: number, d: number): Pt[] => {
  const nx = Math.cos((a * Math.PI) / 180), ny = Math.sin((a * Math.PI) / 180), out: Pt[] = [];
  poly.forEach((p, i) => {
    const q = poly[(i + 1) % poly.length], u = p[0] * nx + p[1] * ny - d, v = q[0] * nx + q[1] * ny - d;
    if (u <= 0) out.push(p);
    if (u < 0 !== v < 0 && u !== v) { const k = u / (u - v); out.push([p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]); }
  });
  return out;
};
/** the other side of the same cut */
export const rest = (poly: Pt[], a: number, d: number) => keep(poly, a + 180, -d);
export const area = (p: Pt[]) => Math.abs(p.reduce((s, q, i) => { const r = p[(i + 1) % p.length]; return s + q[0] * r[1] - r[0] * q[1]; }, 0) / 2);
/** the part of a whole paratha, in hundredths */
export const share = (p: Pt[]) => (100 * area(p)) / area(DISC);
export const middle = (p: Pt[]): Pt => {
  let A = 0, X = 0, Y = 0;
  p.forEach((q, i) => { const r = p[(i + 1) % p.length], c = q[0] * r[1] - r[0] * q[1]; A += c; X += (q[0] + r[0]) * c; Y += (q[1] + r[1]) * c; });
  return [X / (3 * A), Y / (3 * A)];
};
export const path = (p: Pt[]) => 'M' + p.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L') + 'Z';

/* line 2: the carpet and the crumb: cut 9 tenths of the way from the middle to the edge */
export const CARPET = keep(DISC, 0, 90), CRUMB = rest(DISC, 0, 90);
/* line 5: looks close: cut 1 tenth of the way from the middle */
export const BIGGER = keep(DISC, 0, 10), SMALLER = rest(DISC, 0, 10);
/* true halves: straight through the middle */
export const LEFT = keep(DISC, 0, 0), RIGHT = rest(DISC, 0, 0), TOP = keep(DISC, 90, 0), BOTTOM = rest(DISC, 90, 0);
/* line 9: three hurried cuts, four pieces, no two alike */
export const CUTS: [number, number][] = [[10, -50], [-14, 18], [17, 68]];
const [c1, c2, c3] = CUTS;
export const WILD = [keep(DISC, ...c1), keep(rest(DISC, ...c1), ...c2), keep(rest(DISC, ...c2), ...c3), rest(DISC, ...c3)];
/* true quarters: two cuts through the middle, at right angles. Order: top left, top right, bottom right, bottom left */
export const QUARTERS = [keep(TOP, 0, 0), rest(TOP, 0, 0), rest(BOTTOM, 0, 0), keep(BOTTOM, 0, 0)];
