// The lid, and every claim the film makes about turning, flipping and folding it. Run: node films/dizzy-monkey/shape-check.mjs
// Centre 0,0. Radius 1. Seen from above with its yellow top up. A small hub and four arms that bend as they go out.
const HUB = 0.24,
  WIDTH = 23, // half the width of an arm, in degrees
  BEND = 55; // how far the tip of an arm has bent, in degrees
const deg = 180 / Math.PI;
const near = (a) => Math.abs((((a % 90) + 135) % 90) - 45); // distance to the nearest arm, in degrees
const lid = (r, a) => r <= 1 && (r < HUB || near(a - BEND * r * r) < WIDTH);
const flipped = (r, a) => lid(r, -a); // turned over left to right

const P = [];
for (let i = -120; i <= 120; i++)
  for (let j = -120; j <= 120; j++) {
    const r = Math.hypot(i, j) / 120;
    if (r <= 1) P.push([r, Math.atan2(j, i) * deg]);
  }
const area = P.filter(([r, a]) => lid(r, a)).length;
/** share of the lid that lies over the solid floor when a figure is turned by `t` degrees above the hole */
const sticksOut = (figure, t) => P.filter(([r, a]) => figure(r, a - t) && !lid(r, a)).length / area;
const pc = (x) => (100 * x).toFixed(1) + ' %';

const all = Array.from({length: 720}, (_, i) => i / 2);
const fits = all.filter((t) => sticksOut(lid, t) < 0.002);
console.log('top up, fits at', fits.map((t) => (t || 360) + '°').join(', '), '-> order', fits.length);
console.log('top up at 45°: this much misses the hole:', pc(sticksOut(lid, 45)));
const up = all.map((t) => [sticksOut(flipped, t), t]).sort((a, b) => a[0] - b[0]);
console.log('upside down, best of all angles still misses:', pc(up[0][0]), 'at', up[0][1] + '°');
console.log('upside down at 0, 90, 180, 270:', [0, 90, 180, 270].map((t) => pc(sticksOut(flipped, t))).join(', '));
// folding over a line at angle f sends angle a to 2f - a: the same thing as flipping, then turning by 2f
console.log('fold lines that match, out of every half degree:', all.filter((t) => sticksOut(flipped, t) < 0.002).length);
for (const f of [0, 45, 90, 135]) console.log(`  fold line at ${f}°: ${pc(sticksOut(flipped, 2 * f))} does not match`);

// the screen: a 16 by 9 rectangle
const W = 16, H = 9, S = [];
for (let x = -W / 2 + 0.1; x < W / 2; x += 0.2) for (let y = -H / 2 + 0.1; y < H / 2; y += 0.2) S.push([x, y]);
const same = (t) => S.every(([x, y]) => {
  const c = Math.cos(t / deg), s = Math.sin(t / deg);
  return Math.abs(x * c - y * s) < W / 2 && Math.abs(x * s + y * c) < H / 2;
});
const screen = Array.from({length: 360}, (_, i) => i + 1).filter(same);
console.log('16:9 screen fits at', screen.map((t) => t + '°').join(', '), '-> order', screen.length);

const ok = fits.join() === '0,90,180,270' && up[0][0] > 0.15 && sticksOut(lid, 45) > 0.15 && screen.join() === '180,360';
console.log(ok ? '✓ every claim holds' : '✗ something in the film is not true');
process.exit(ok ? 0 : 1);
