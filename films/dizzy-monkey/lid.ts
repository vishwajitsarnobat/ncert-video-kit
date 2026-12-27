// The lid, drawn from the one formula in shape-check.mjs. Radius 1, centre 0,0, screen angles: clockwise, 0° at the top.
// The whole figure is laid so that the tip of an arm points exactly at 0°, 90°, 180° and 270°.
export const HUB = 0.24, WIDTH = 23, BEND = 55;
const OFF = -90 - BEND, D = Math.PI / 180;
export type Pt = [number, number];
const at = (r: number, a: number): Pt => [r * Math.cos((a + OFF) * D), r * Math.sin((a + OFF) * D)];
const path = (() => {
  const out: Pt[] = [], n = 16;
  for (let k = 0; k < 4; k++) {
    const A = k * 90;
    for (let i = 0; i <= n; i++) { const r = HUB + ((1 - HUB) * i) / n; out.push(at(r, A + BEND * r * r - WIDTH)); }
    for (let i = 1; i < 10; i++) out.push(at(1, A + BEND - WIDTH + (2 * WIDTH * i) / 10));
    for (let i = n; i >= 0; i--) { const r = HUB + ((1 - HUB) * i) / n; out.push(at(r, A + BEND * r * r + WIDTH)); }
    const s = A + BEND * HUB * HUB + WIDTH, e = A + 90 + BEND * HUB * HUB - WIDTH;
    for (let i = 1; i < 6; i++) out.push(at(HUB, s + ((e - s) * i) / 6));
  }
  return out;
})();
const str = (p: Pt[], R: number) => 'M' + p.map(([x, y]) => `${(x * R).toFixed(1)} ${(y * R).toFixed(1)}`).join('L') + 'Z';
const memo: Record<string, string> = {};
/** the outline of lid, hole, windmill and paper copy: always this one path */
export const lidPath = (R: number) => (memo[R] ??= str(path, R));
/** one arm alone (k = 0 is the arm at the top) */
export const armPath = (R: number, k: number) => {
  const p: Pt[] = [], n = 14, A = k * 90;
  for (let i = 0; i <= n; i++) { const r = 0.2 + (0.8 * i) / n; p.push(at(r, A + BEND * r * r - WIDTH)); }
  for (let i = 1; i < 10; i++) p.push(at(1, A + BEND - WIDTH + (2 * WIDTH * i) / 10));
  for (let i = n; i >= 0; i--) { const r = 0.2 + (0.8 * i) / n; p.push(at(r, A + BEND * r * r + WIDTH)); }
  return str(p, R);
};
/** the line along the middle of arm k, from the hub to near the tip */
export const spine = (R: number, k: number, to = 0.86): Pt[] =>
  Array.from({length: 13}, (_, i) => { const r = 0.12 + ((to - 0.12) * i) / 12, [x, y] = at(r, k * 90 + BEND * r * r); return [x * R, y * R] as Pt; });
/** a point of the lid on the screen: r 0..1, arm k, the lid turned by `rot` */
export const armPoint = (R: number, k: number, r: number, rot = 0): Pt => {
  const [x, y] = at(r, k * 90 + BEND * r * r + rot); return [x * R, y * R];
};
/** a line of light along the leading edge of arm k */
export const shine = (R: number, k: number) => 'M' + Array.from({length: 11}, (_, i) => { const r = 0.34 + 0.056 * i, [x, y] = at(r, k * 90 + BEND * r * r - WIDTH * 0.66); return `${(x * R).toFixed(1)} ${(y * R).toFixed(1)}`; }).join('L');
