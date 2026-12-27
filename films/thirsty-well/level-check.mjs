// node films/thirsty-well/level-check.mjs : draws the film without a browser and checks what the lesson depends on:
// the dents add up 1, 2, 3, 4; the water in the well stands level with the water in the ground; it is below the bottom of the well at every "Clonk".
import fs from 'node:fs'; import path from 'node:path'; import {spawnSync} from 'node:child_process'; import {fileURLToPath} from 'node:url'; import {build} from 'esbuild';
const DIR = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(DIR, '../..'), out = path.join(DIR, 'work/level.cjs');
fs.mkdirSync(path.join(DIR, 'work'), {recursive: true});
await build({bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic', outfile: out, logLevel: 'error', nodePaths: [path.join(ROOT, 'node_modules')], alias: {'@kit': path.join(ROOT, 'src/kit/index.ts'), '@film': DIR},
  stdin: {resolveDir: ROOT, loader: 'tsx', contents: `
import React from 'react'; import {renderToStaticMarkup as R} from 'react-dom/server'; import {START} from './src/Film'; import {SCENES} from '@film/scenes'; import {BOT} from '@film/cast'; import {wd, L, LE} from '@kit'; import T from '@film/data/timing.json';
const bad = [], say = (t, m) => bad.push(t.toFixed(2) + ' s: ' + m), clonk = [1, 4, 9, 15].map((l) => wd(l, 'Clonk')); let n = 0;
const nums = (h, k) => [...h.matchAll(new RegExp(k + '="(\\\\d+)"', 'g'))].map((m) => +m[1]);
for (let t = 0; t < T.length; t += 0.1) {
  let k = 0; START.forEach((s, j) => { if (t >= s) k = j; }); const C = SCENES[k].C, h = R(<svg><C t={t} /></svg>); n++;
  const want = clonk.filter((c) => t >= c).length, near = clonk.some((c) => Math.abs(t - c) < 0.05);
  if (!near) for (const d of nums(h, 'data-dents')) if (d !== want) say(t, d + ' dents, there should be ' + want);
  const lev = nums(h, 'data-lev'), ins = nums(h, 'data-inside');
  // the one exception: in line 8 the new well is still filling
  if (ins.length && !(k === 8) && ins.some((x) => !lev.includes(x))) say(t, 'the well and the ground do not stand level');
  if (k === 8 && t > LE(8) + 0.2 && Math.abs(ins[0] - lev[0]) > 1) say(t, 'the new well has not filled to the level');
  if ([5, 11, 13, 15].includes(k) && lev.length && Math.max(...lev) < BOT) say(t, 'water in a well that should be dry');
  if (k === 9 && t > wd(9, 'bottom') + 0.4 && lev[0] <= BOT) say(t, 'the level is not below the bottom');
}
const end = R(<svg>{React.createElement(SCENES[16].C, {t: wd(16, 'one') - 0.4})}</svg>); if (nums(end, 'data-lev')[0] > BOT - 100) say(wd(16, 'one'), 'the well has not filled in the rainy season');
console.log(JSON.stringify({n, bad}));`}});
const r = spawnSync(process.execPath, [out], {encoding: 'utf8', maxBuffer: 1e8, env: {...process.env, NODE_ENV: 'production'}});
if (r.status) { console.log(r.stderr.slice(-1500)); process.exit(1); }
const {n, bad} = JSON.parse(r.stdout.trim().split('\n').at(-1));
bad.slice(0, 40).forEach((b) => console.log('✗ ' + b)); if (bad.length) process.exit(1);
console.log(`✓ ${n} drawings: four dents, one at each Clonk; well and ground always level; dry at every Clonk, full after the rainy season`);
