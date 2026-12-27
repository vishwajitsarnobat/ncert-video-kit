// Proves the sky, the clock and the sizes of this film against brief.md:  node films/bossy-snowman/sun-check.mjs
import fs from 'node:fs';
import {createRequire} from 'node:module';
const here = new URL('./', import.meta.url), esbuild = createRequire(new URL('../../package.json', import.meta.url))('esbuild');
const js = esbuild.transformSync(fs.readFileSync(new URL('sky.ts', here), 'utf8'), {loader: 'ts', format: 'esm'}).code;
const {sunAt, tipAt, handsAt, shadeAt, TX, TT, TB, TH} = await import('data:text/javascript;base64,' + Buffer.from(js).toString('base64'));
let bad = 0;
const ok = (yes, what) => { console.log((yes ? '✓ ' : '✗ ') + what); if (!yes) bad++; };
const hours = [...Array(101)].map((_, i) => 6.7 + (i * 10.6) / 100), long = (h) => Math.hypot(tipAt(h)[0] - TX, tipAt(h)[1] - TB);

ok(hours.every((h) => { const [a, b] = sunAt(h), [c, d] = tipAt(h); return Math.abs((TX - a) * (d - TT) - (c - TX) * (TT - b)) < 1e-3; }), 'Sun, tower top and shadow tip are on one straight line, all day');
ok(hours.every((h) => (h < 11.95 ? sunAt(h)[0] < TX && tipAt(h)[0] > TX : h > 12.05 ? sunAt(h)[0] > TX && tipAt(h)[0] < TX : true)), 'morning: Sun east (left), shadow west (right); after noon the other way round');
ok(hours.every((h) => tipAt(h)[1] > TB), 'the shadow always falls towards us, on the grass (the camera looks south)');
ok(hours.slice(1).every((h, i) => (h < 12 ? long(h) < long(hours[i]) : hours[i] >= 12 ? long(h) > long(hours[i]) : true)), 'the shadow shrinks until noon and grows after it');
ok(long(8) > 3 * long(12) && long(17) > 3 * long(12), `long at eight and five, short at noon (${[8, 9, 12, 17].map((h) => `${h} h: ${(long(h) / TH).toFixed(1)}`).join(', ')} tower heights; a sketch, not to scale)`);
ok(sunAt(9)[1] > sunAt(12)[1] && sunAt(17)[1] > sunAt(9)[1], 'the Sun is highest at noon and low at five');
ok(String([handsAt(9), handsAt(12), handsAt(17)]) === '270,0,0,0,150,0', 'the clock shows 9, 12 and 5');
ok(shadeAt(13, 540, 925) === 0, 'at one, the place east of the tower is still sunny (line 10)');
ok(shadeAt(17, 540, 862) === 1 && shadeAt(17, 1380, 880) === 0, 'at five the shade is east of the tower, and the west side is sunny (lines 9 to 12)');
ok(shadeAt(17.2, 1484, 890) === 0 && shadeAt(8, 1476, 874) === 1, 'the last sign: sunny at sunset, in the shade next morning (line 13)');

const src = fs.readFileSync(new URL('scenes.tsx', here), 'utf8'), size = [...src.matchAll(/^const S(\d+):[\s\S]*?^};/gm)].flatMap((m) => {
  const one = m[0]; // every size written in the scene, in order
  return [[+m[1], [...one.matchAll(/(?:\bk = |(?<!Dim )\bk=\{)([\d.]+)|\bk = kf\(t, (\[\[.*?\]\])/g)].flatMap((q) => (q[1] ? [+q[1]] : [...q[2].matchAll(/, ([\d.]+)\]/g)].map((z) => +z[1])))]];
}).filter(([, k]) => k.length);
let last = 9, down = true;
for (const [, k] of size) { if (Math.max(...k) > last + 1e-9) down = false; last = Math.min(last, ...k); }
ok(down, 'Mister Thanda only gets smaller: ' + size.map(([n, k]) => `${n}: ${[...new Set(k)].join('→')}`).join(', '));
if (bad) { console.log(`\n${bad} wrong`); process.exit(1); }
