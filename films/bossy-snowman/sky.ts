// The one sky of this film. The camera looks south: east is on the left, west on the right.
// The Sun, the top of the tower and the tip of the shadow always lie on one straight line. Checked by sun-check.mjs.
export type Pt = [number, number];
/** the tower: middle of its foot, height, in the coordinates of the painted meadow */
export const TX = 960, TB = 850, TH = 300, TT = TB - TH;
const up = (h: number) => Math.sin((Math.PI * (h - 6)) / 12);
/** where the Sun stands at hour h (sun time, 6 = sunrise, 18 = sunset) */
export const sunAt = (h: number): Pt => [960 - 840 * Math.cos((Math.PI * (h - 6)) / 12), 440 - 360 * up(h)];
/** the shadow of the tower's top on the grass, at hour h (from 6:30 to 17:30) */
export const tipAt = (h: number): Pt => {
  const [sx, sy] = sunAt(h), y = TB + 8 + 95 * Math.max(0, up(h)) ** 2.2;
  return [TX + ((TX - sx) * (y - TT)) / (TT - sy), y];
};
export const hull = (p: Pt[]): Pt[] => {
  const q = [...p].sort((a, b) => a[0] - b[0] || a[1] - b[1]), c = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (r: Pt[]) => { const o: Pt[] = []; for (const z of r) { while (o.length > 1 && c(o[o.length - 2], o[o.length - 1], z) <= 0) o.pop(); o.push(z); } return o.slice(0, -1); };
  return [...half(q), ...half([...q].reverse())];
};
/** the tower's shadow; grow = 0..1 how far it is unrolled from the foot */
export const band = (h: number, grow = 1): Pt[] => {
  const [x, y] = tipAt(h), dx = (x - TX) * grow, dy = (y - TB) * grow, foot: Pt[] = [[-50, -24], [50, -24], [54, 26], [-54, 26]];
  return hull([...foot.map(([a, b]) => [TX + a, TB + b] as Pt), ...foot.map(([a, b]) => [TX + a * 1.1 + dx * 0.72, TB + b * 1.1 + dy * 0.72] as Pt), [TX + dx, TB + dy]]);
};
/** the shadow of a small thing: its foot, half its width and its height */
export const cast = (h: number, x: number, y: number, r: number, tall: number): Pt[] => {
  const [a, b] = tipAt(h), k = Math.min(tall / TH, 420 / Math.max(1, Math.abs(a - TX))), dx = (a - TX) * k, dy = (b - TB) * k;
  const ring = (cx: number, cy: number, q: number): Pt[] => [...Array(12)].map((_, i) => [cx + Math.cos((i * Math.PI) / 6) * q, cy + Math.sin((i * Math.PI) / 6) * q * 0.36]);
  return hull([...ring(x, y, r), ...ring(x + dx, y + dy, r * 0.8)]);
};
/** 0 = in the sun, 1 = in the tower's shadow, with a soft edge */
export const shadeAt = (h: number, x: number, y: number, soft = 16): number => {
  const p = band(h);
  let d = 1e9;
  p.forEach((a, i) => { const b = p[(i + 1) % p.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; d = Math.min(d, ((b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0])) / l); });
  return Math.min(1, Math.max(0, 0.5 + d / soft));
};
/** the turn of the clock's hands, in degrees from 12: [hour hand, minute hand] */
export const handsAt = (h: number): Pt => [(h % 12) * 30, (h % 1) * 360];
