// node films/puppet-floor/count-check.mjs : draws the film ten times a second (without a browser) and counts squares, puppets and rope in the drawing itself.
import fs from 'node:fs'; import path from 'node:path'; import {spawnSync} from 'node:child_process'; import {fileURLToPath} from 'node:url'; import {build} from 'esbuild';
const DIR = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(DIR, '../..'), out = path.join(DIR, 'work/count.cjs');
fs.mkdirSync(path.join(DIR, 'work'), {recursive: true});
await build({bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic', outfile: out, logLevel: 'error', nodePaths: [path.join(ROOT, 'node_modules')], alias: {'@kit': path.join(ROOT, 'src/kit/index.ts'), '@film': DIR},
  stdin: {resolveDir: ROOT, loader: 'tsx', contents: `
import React from 'react'; import {renderToStaticMarkup as R} from 'react-dom/server'; import {START} from './src/Film'; import {SCENES} from '@film/scenes'; import {wd, L, LE} from '@kit'; import {U, V, MOVES, stageAt, lengthOf, unroll, curl} from '@film/stage'; import timing from '@film/data/timing.json';
const bad = [], no = (t, m) => { if (bad.length < 40) bad.push(t.toFixed(2) + ' s: ' + m); };
const n = (h, r) => (h.match(r) || []).length, near = (a, b) => Math.abs(a - b) < 0.06 * U / 10;
const draw = (t) => { let k = 0; START.forEach((s, j) => { if (t >= s) k = j; }); const C = SCENES[k].C; return {k, h: R(<svg><C t={t} /></svg>)}; };
const texts = (h) => [...h.matchAll(/<text[^>]*>([^<]+)<\\/text>/g)].map((x) => x[1]);
let frames = 0, steady = 0; const seen = {}, saw = (t, x) => { if (!(x in seen)) seen[x] = +t.toFixed(1); };
// numbers of the brief's table: shape -> puppets
const table = {'11,1': 11, '10,2': 20, '9,3': 27, '8,4': 32, '7,5': 35, '6,6': 36, '5,7': 35};
for (let f = 0; f < timing.length * 10; f++) {
  const t = f / 10, {k, h} = draw(t), words = texts(h); frames++;
  words.forEach((w) => saw(t, w));
  // every rope of 24 m or 20 m is exactly that long, in the scale of its own squares
  for (const r of h.matchAll(/data-rope="([\\d.]+)"/g)) { const x = +r[1]; if (k >= 8 && k <= 12 && h.includes('data-stage=') && !near(x, 24 * U)) no(t, 'the rope of the stage is ' + x / U + ' m'); if ((k === 14 || k === 15) && Math.abs(x - 20 * V) > 1) no(t, 'the 20 m rope is ' + x / V + ' m'); if (k === 13 && Math.abs(x - 24 * 44) > 1) no(t, 'one of the six ropes is ' + x / 44 + ' m'); }
  const m = h.match(/data-stage="([\\d.]+),([\\d.]+)" data-steady="(\\d)"/);
  if (m) { const [w, hh] = [+m[1], +m[2]], on = n(h, /data-p="stand"/g), d = h.match(/data-drum="(\\d+)"/);
    if (!near(w + hh, 12)) no(t, 'sides do not add up to 12');
    if (d && +d[1] !== on) no(t, 'the drum says ' + d[1] + ', but ' + on + ' puppets stand');
    if (on > Math.ceil(w) * Math.ceil(hh)) no(t, 'more puppets than squares');
    if (m[3] === '1' && stageAt(t).k >= 0) { steady++; const want = table[w + ',' + hh] - (stageAt(t).k === 4 && t < MOVES[4].king ? 1 : 0); if (on !== want) no(t, w + ' by ' + hh + ' holds ' + on + ', the brief says ' + want); if (n(h, /data-tile="108"/g) !== w * hh) no(t, 'wrong number of squares'); if (words.includes('24 m') && !(words.includes(w + ' m') && words.includes(hh + ' m')) && t > stageAt(t).k) no(t, 'the flags do not say ' + w + ' and ' + hh); } }
  if (k === 14) { if (/data-drum=/.test(h)) no(t, 'the answer is given away'); }
}
const at = (t) => draw(t);
{ const t = LE(4) - 0.3, h = at(t).h, c = n(h, /data-king/g); if (c !== 1) no(t, 'one king expected'); }
{ const t = wd(5, 'ball'), h = at(t).h; if (n(h, /data-arm=/g) !== 72) no(t, 'the ball has ' + n(h, /data-arm=/g) + ' arms'); }
{ const t = LE(13) - 0.1, h = at(t).h, six = [...h.matchAll(/data-six="(\\d+),(\\d+)"/g)].map((x) => [+x[1], +x[2]]); if (six.map((x) => x.join('x')).join() !== '11x1,10x2,9x3,8x4,7x5,6x6') no(t, 'the six shapes'); if (n(h, /data-tile="44"/g) !== 11+20+27+32+35+36) no(t, 'the squares of the six'); for (const x of six) if (!texts(h).includes(String(x[0] * x[1]))) no(t, 'no number for ' + x); }
{ const t = LE(15) - 0.05, h = at(t).h; if (n(h, /data-p="y0"/g) !== 16 || n(h, /data-p="y1"/g) !== 25) no(t, 'your turn: ' + n(h, /data-p="y0"/g) + ' and ' + n(h, /data-p="y1"/g)); const d = [...h.matchAll(/data-drum="(\\d+)"/g)].map((x) => x[1]).join(); if (d !== '16,25') no(t, 'the drums say ' + d); }
{ const t = LE(17), h = at(t).h; if (n(h, /data-p="stand"/g) !== 11 || n(h, /data-king/g) !== 1) no(t, 'the queue: ' + n(h, /data-p="stand"/g)); }
for (let u = 0; u <= 1.001; u += 0.05) for (const [w, hh] of [[11,1],[10,2],[9,3],[8,4],[7,5],[6,6]]) if (Math.abs(lengthOf(unroll(w, hh, u, 1)) - 24) > 0.001) no(u, 'a rope stretches while it unrolls');
// numbers are there on their words, and not before
for (const [l, w, k, v] of [[1,'twenty-four',1,'24 m'],[2,'one',2,'1 m'],[3,'eleven',1,'11 m'],[3,'one',1,'1 m'],[8,'two',1,'2 m'],[8,'twenty',1,'20'],[9,'three',1,'3 m'],[9,'Twenty-seven',1,'27'],[9,'four',1,'4 m'],[9,'Thirty-two',1,'32'],[10,'five',1,'5 m'],[10,'Thirty-five',1,'35'],[11,'king',1,'36'],[12,'seven',1,'7 m'],[12,'Thirty-five',1,'35'],[14,'twenty',1,'20 m'],[15,'Twenty-five',1,'25'],[15,'sixteen',1,'16']]) { const a = wd(l, w, k); if (!texts(at(a + 0.42).h).includes(v)) no(a, v + ' is not there on "' + w + '"'); if (a - 1.1 > L(l) && !(l === 12) && texts(at(a - 1.1).h).includes(v)) no(a, v + ' is there before "' + w + '"'); }
console.log(JSON.stringify({frames, steady, seen, bad}));`}});
const r = spawnSync(process.execPath, [out], {encoding: 'utf8', maxBuffer: 1e8, env: {...process.env, NODE_ENV: 'production'}}); fs.rmSync(out, {force: true});
if (r.status) { console.log(r.stderr.slice(-1500)); process.exit(1); }
const {frames, steady, seen, bad} = JSON.parse(r.stdout.trim().split('\n').at(-1));
if (process.argv.includes('--words')) console.log(Object.entries(seen).map(([w, t]) => `${t} s  ${w}`).join('\n'));
bad.forEach((b) => console.log('✗ ' + b)); if (bad.length) process.exit(1);
console.log(`✓ ${frames} drawings counted, ${steady} of them with a finished stage: squares, puppets, drums, flags and rope lengths all agree with the brief`);
