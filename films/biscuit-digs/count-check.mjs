// node films/biscuit-digs/count-check.mjs : proves the numbers of the lesson. First the plan itself, then the drawing, ten times a second (without a browser).
import fs from 'node:fs'; import path from 'node:path'; import {spawnSync} from 'node:child_process'; import {fileURLToPath} from 'node:url'; import {build} from 'esbuild';
const DIR = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(DIR, '../..'), out = path.join(DIR, 'work/count.cjs');
fs.mkdirSync(path.join(DIR, 'work'), {recursive: true});
await build({bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic', outfile: out, logLevel: 'error', nodePaths: [path.join(ROOT, 'node_modules')], alias: {'@kit': path.join(ROOT, 'src/kit/index.ts'), '@film': DIR},
  stdin: {resolveDir: ROOT, loader: 'tsx', contents: `
import React from 'react'; import {renderToStaticMarkup as R} from 'react-dom/server'; import {START} from './src/Film'; import {SCENES} from '@film/scenes'; import {RED, BLUE, MID, FREE, CHAIR, HOLES, HOLE_A, ROPE, dist} from '@film/plan'; import {wd, L, LE} from '@kit'; import timing from '@film/data/timing.json';
const bad = []; const no = (t, m) => { if (bad.length < 40) bad.push((typeof t === 'number' ? t.toFixed(2) + ' s: ' : t + ': ') + m); };
const eq = (what, a, b) => { if (Math.abs(a - b) > 0.006) no('plan', what + ' is ' + a.toFixed(3) + ', it should be ' + b); };
eq('rope', ROPE, 5); eq('posts apart', dist(RED, BLUE), 8); eq('middle to red', dist(MID, RED), 4); eq('middle to blue', dist(MID, BLUE), 4);
for (const [n, p] of [['free crossing', FREE], ['chair', CHAIR]]) { eq(n + ' to red', dist(p, RED), 5); eq(n + ' to blue', dist(p, BLUE), 5); }
if (HOLES.length !== 12) no('plan', HOLES.length + ' holes'); HOLES.forEach((h, i) => { eq('hole ' + i + ' to red', dist(h, RED), 5); if (dist(h, BLUE) < 7.1) no('plan', 'hole ' + i + ' is too near to blue'); if (dist(h, CHAIR) < 2) no('plan', 'hole ' + i + ' is too near to the chair'); });
const far = HOLES.map((h) => dist(h, BLUE)); eq('nearest hole to blue', Math.min(...far), 7.17); eq('farthest hole from blue', Math.max(...far), 12.95);
const near = Math.min(...HOLES.map((h) => dist(h, CHAIR)));
const words = (h) => { const w = []; let deep = 0, hide = 0; for (const x of h.matchAll(/<(\\/?)([\\w-]+)([^>]*?)(\\/?)>|([^<]+)/g)) { if (x[5]) { if (!hide) w.push(x[5]); continue; } if (x[1]) { deep--; if (deep < hide) hide = 0; continue; } const d = x[3].match(/data-word="([^"]*)"/); if (!x[4]) { deep++; if (d && !hide) { w.push(d[1]); hide = deep; } } } return w; };
const at = (t) => { let k = 0; START.forEach((s, j) => { if (t >= s) k = j; }); const C = SCENES[k].C; const h = R(<svg><C t={t} /></svg>); return {k, h, w: words(h).map((q) => q.trim()).filter(Boolean).join('|').replace('e|q|u|i|d|i|s|t|a|n|t', 'equidistant').split('|').filter(Boolean)}; };
// what may be written, line by line, and nothing else
const allowed = {1: ['5 m', '5 m'], 4: ['5 m'], 5: ['centre', 'centre', 'radius', '5 m'], 7: ['8 m', '4 m', '4 m', '5 m'], 8: ['5 m'], 10: ['5 m', '5 m', 'equidistant'], 15: ['5 cm', '5 cm'], 16: ['5 cm', '5 cm', 'arc']};
let frames = 0, maps = 0; const lens = new Set(), open14 = new Set(), open16 = new Set(), seen = {};
for (let f = 0; f < timing.length * 10; f++) { const t = f / 10, {k, h, w} = at(t); frames++;
  const left = [...(allowed[k] || [])]; for (const q of w) { const i = left.indexOf(q); if (i < 0) no(t, '"' + q + '" is written in line ' + k); else left.splice(i, 1); const s = k + ' ' + q; seen[s] = (seen[s] || 0) + 0.1; }
  if (w.includes('8 m') && w.includes('4 m')) no(t, '8 m and 4 m together');
  const holes = [...new Set([...h.matchAll(/data-hole="([^"]*)"/g)].map((m) => m[1]))]; if (holes.length) { maps++; const mid = holes.includes('0.000 0.000'), free = holes.includes('0.000 -3.000'), n = holes.length - mid - free; if (n !== 12) no(t, n + ' holes from above'); if (mid !== (k > 6 && k !== 3)) no(t, 'the hole in the middle is ' + (mid ? 'there too early' : 'missing')); if (free !== (k > 11)) no(t, 'the hole at the crossing is ' + (free ? 'there too early' : 'missing')); }
  for (const m of h.matchAll(/data-metres="([^"]*)"/g)) if (k !== 10) { lens.add(m[1]); if (Math.abs(m[1] - 5) > 0.01) no(t, 'a rope is ' + m[1] + ' m long'); }
  const o = h.match(/data-opening="([^"]*)"/); if (o) { if (k === 14 && t > wd(14, 'rope') + 0.1) open14.add(o[1]); if (k === 16 && t > wd(16, 'centimetres')) open16.add(o[1]); }
}
if (open14.size !== 1) no('compass', 'the opening changes in line 14: ' + [...open14]); if (open16.size !== 1 || !open16.has('500.00')) no('compass', 'the opening in line 16 is ' + [...open16]);
// each word arrives with its spoken word
const count = (t, v) => at(t).w.filter((x) => x === v).length;
for (const [l, w, n, v, lag] of [[4, 'Five', 1, '5 m', .3], [5, 'centre', 1, 'centre', .3], [5, 'radius', 1, 'radius', .3], [5, 'Every', 1, '5 m', .3], [7, 'eight', 1, '8 m', .4], [7, 'four', 1, '4 m', .3], [7, 'five', 1, '5 m', .3], [8, 'rope', 2, '5 m', .3], [10, 'red', 1, '5 m', .3], [10, 'five', 2, '5 m', .3], [10, 'Equidistant', 1, 'equidistant', .4], [15, 'five', 1, '5 cm', .5], [16, 'arc', 1, 'arc', .3]]) { const a = wd(l, w, n); if (count(a + lag, v) < 1) no(a, '"' + v + '" is not there on "' + w + '" of line ' + l); if (count(a - .9, v) >= (v === '5 m' && l === 10 && n === 2 ? 2 : 1)) no(a, '"' + v + '" is there too early'); }
console.log(JSON.stringify({frames, maps, bad, lens: [...lens], near, seen}));`}});
const r = spawnSync(process.execPath, [out], {encoding: 'utf8', maxBuffer: 1e8, env: {...process.env, NODE_ENV: 'production'}}); fs.rmSync(out, {force: true});
if (r.status) { console.log(r.stderr.slice(-1500)); process.exit(1); }
const {frames, maps, bad, lens, near, seen} = JSON.parse(r.stdout.trim().split('\n').at(-1));
Object.entries(seen).forEach(([k, s]) => console.log(`  line ${k}: drawn for ${s.toFixed(1)} s`));
bad.forEach((b) => console.log('✗ ' + b)); if (bad.length) process.exit(1);
console.log(`✓ twelve holes 5 m from red, nearest one ${near.toFixed(2)} m from the chair; both crossings 5 m from both posts; ropes ${lens.join(', ')} m; compass opening constant; ${frames} drawings read, ${maps} of them from above`);
