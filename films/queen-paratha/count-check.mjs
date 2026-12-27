// node films/queen-paratha/count-check.mjs : measures every piece of paratha, then draws the film (without a browser) and
// counts the pieces, queens, plates and words in the drawing itself, at the words where the lesson speaks of them.
import fs from 'node:fs'; import path from 'node:path'; import {spawnSync} from 'node:child_process'; import {fileURLToPath} from 'node:url'; import {build} from 'esbuild';
const DIR = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(DIR, '../..'), out = path.join(DIR, 'work/count.cjs');
fs.mkdirSync(path.join(DIR, 'work'), {recursive: true});
await build({bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic', outfile: out, logLevel: 'error', nodePaths: [path.join(ROOT, 'node_modules')], alias: {'@kit': path.join(ROOT, 'src/kit/index.ts'), '@film': DIR},
  stdin: {resolveDir: ROOT, loader: 'tsx', contents: `
import React from 'react'; import {renderToStaticMarkup as R} from 'react-dom/server'; import {START} from './src/Film'; import {SCENES} from '@film/scenes'; import * as G from '@film/geo'; import {wd, L, LE} from '@kit'; import timing from '@film/data/timing.json';
const bad = [], no = (m) => { if (bad.length < 40) bad.push(m); }, near = (a, b, m, e = 0.02) => { if (Math.abs(a - b) > e) no(m + ': ' + a.toFixed(2) + ', it should be ' + b); };
// ---- the pieces, by arithmetic (in hundredths of the whole paratha) ----
const q = G.share; near(q(G.CARPET), 98.13, 'the carpet'); near(q(G.CRUMB), 1.87, 'the crumb'); near(q(G.BIGGER), 56.36, 'line 5, bigger'); near(q(G.SMALLER), 43.64, 'line 5, smaller');
for (const n of ['LEFT', 'RIGHT', 'TOP', 'BOTTOM']) near(q(G[n]), 50, 'the half ' + n, 1e-6); G.QUARTERS.forEach((p, i) => near(q(p), 25, 'quarter ' + i, 1e-6));
const wild = G.WILD.map(q); near(wild.reduce((a, b) => a + b), 100, 'the four wild pieces together', 1e-6); wild.forEach((a, i) => { if (Math.abs(a - 25) < 2 || Math.abs(a - 50) < 2) no('wild piece ' + i + ' looks fair: ' + a); wild.forEach((b, j) => { if (i < j && Math.abs(a - b) < 5) no('wild pieces ' + i + ' and ' + j + ' are nearly the same size'); }); });
// ---- the drawing ----
const all = (h, re) => [...h.matchAll(re)].map((m) => m[1]), count = (a) => Object.entries(a.reduce((o, x) => ({...o, [x]: (o[x] || 0) + 1}), {})).sort(([x], [y]) => x < y ? -1 : 1).map(([x, n]) => n + ' ' + x).join(', ');
const draw = (t) => { let k = 0; START.forEach((s, j) => { if (t >= s) k = j; }); const C = SCENES[k].C, h = R(<svg><C t={t} /></svg>); return {pieces: count(all(h, /data-piece="([^"]*)"/g)), words: count(all(h, /data-word="([^"]*)"/g)), queens: all(h, /data-face="((?:queen|twin|cousin|jade)[a-z]*)"/g).length, boys: all(h, /data-face="(worried|wait|fold|delighted|wonder)"/g).length, plates: h.split('data-plate').length - 1, forks: h.split('data-fork').length - 1}; };
const W = G.WILD.map((p) => q(p).toFixed(1)), four = count(W);
// [from, to, what must be drawn all that time]
const rows = [
  [wd(0,'paratha')+.3, LE(0), {pieces: '1 100.0', words: '', queens: 2, boys: 1}], [wd(0,'hungry')+.4, wd(0,'And'), {forks: 2}],
  [wd(2,'Half')+.1, wd(2,'One')-.2, {pieces: '1 1.9, 1 98.1', words: '1 HALF?'}], [wd(2,'One'), wd(2,'One',2)-.12, {pieces: '1 98.1'}], [wd(2,'One',2), LE(2), {pieces: '1 1.9'}],
  [wd(4,'Yes')-.1, wd(4,'Equal',2)-.3, {pieces: '1 1.9, 1 98.1', words: ''}], [wd(4,'Equal',2)-.2, LE(4), {plates: 2}],
  [wd(5,'paratha'), wd(5,'Snip')+.5, {pieces: '1 100.0'}], [wd(5,'Half')+.1, wd(5,'So')-.2, {pieces: '1 43.6, 1 56.4', words: '1 HALF?'}], [wd(5,'puts'), LE(5), {pieces: '1 43.6, 1 56.4', words: ''}],
  [L(6), wd(6,'fold')-.1, {pieces: '1 100.0'}], [wd(6,'it'), wd(6,'But')-.2, {pieces: '2 50.0'}],
  [wd(7,'Two'), wd(7,'half')-.4, {pieces: '2 50.0', words: ''}], [wd(7,'half')+.06, wd(7,'whole')-.05, {pieces: '2 50.0', words: '2 half'}], [wd(7,'whole')+.05, wd(7,'Whoosh')-.2, {pieces: '1 100.0', words: '2 half'}], [wd(7,'Whoosh')+.2, LE(7), {pieces: '2 50.0', queens: 2, boys: 1}],
  [wd(8,'Two'), wd(8,'Also')-.2, {queens: 2}], [wd(8,'Also'), LE(8), {queens: 4, boys: 1, pieces: '1 100.0'}], [wd(8,'four')+.1, LE(8), {forks: 4}],
  [wd(9,'Snip'), wd(9,'snip',3)+.1, {pieces: '1 100.0', words: ''}], [wd(9,'half')+.05, wd(9,'half',2)-.05, {pieces: four, words: '1 HALF?'}], [wd(9,'half',2)+.05, wd(9,'half',3)-.05, {pieces: four, words: '2 HALF?'}], [wd(9,'half',3)+.05, wd(9,'half',4)-.05, {pieces: four, words: '3 HALF?'}], [wd(9,'half',4)+.05, wd(9,'Glug')-.3, {pieces: four, words: '4 HALF?'}],
  [wd(10,'paratha'), wd(10,'Fold')-.1, {pieces: '1 100.0'}], [wd(10,'it',2), wd(10,'half')+.15, {pieces: '2 50.0'}], [wd(10,'Fold',2)+.1, wd(10,'And'), {pieces: '2 25.0'}], [wd(10,'Four'), LE(10), {pieces: '4 25.0'}], [wd(10,'quarter')+.1, LE(10), {words: '4 quarter'}],
  [wd(11,'queens'), wd(11,'Nobody')-.1, {plates: 4, pieces: '4 25.0', words: '4 quarter'}], [wd(11,'Nobody'), LE(11), {queens: 4, plates: 4, pieces: '4 25.0', boys: 1}],
  [wd(12,'so'), LE(13) * 0 + wd(13,'Half')-.2, {plates: 2, pieces: '2 25.0', words: '2 quarter'}], [wd(13,'Half')+.12, wd(13,'Mithu')-.1, {pieces: '1 50.0', words: '1 HALF?, 2 quarter'}], [wd(13,'Mithu')+.1, wd(13,'Everybody')-.2, {pieces: '1 50.0', words: '1 HALF, 2 quarter'}], [wd(13,'Everybody'), LE(13)+.4, {queens: 4, plates: 4, pieces: '1 50.0', words: ''}],
  [L(14), wd(14,'do')-.15, {words: '1 2 quarters = half', pieces: '2 25.0, 1 50.0'}], [wd(14,'do'), wd(14,'Check')-.2, {pieces: '1 43.6, 1 56.4', words: ''}], [wd(14,'Check'), wd(14,'And'), {pieces: '2 50.0'}], [wd(14,'if'), LE(14), {pieces: '1 100.0', words: ''}], [timing.length-4.5, timing.length-.05, {words: '1 2 quarters = half', pieces: '2 25.0, 1 50.0'}],
];
let looks = 0, facts = 0;
for (const [a, b, want] of rows) { if (b <= a) no('an empty row at ' + a); for (let i = 0; i <= 6; i++) { const t = a + ((b - a) * i) / 6, got = draw(t); looks++; for (const k in want) { facts++; if (got[k] !== want[k]) no(t.toFixed(2) + ' s: ' + k + ' are "' + got[k] + '", it should be "' + want[k] + '"'); } } }
// no other writing at any moment, ten times a second
const allowed = ['HALF?', 'HALF', 'half', 'quarter', '2 quarters = half'];
for (let t = 0; t < timing.length; t += .1) for (const w of draw(t).words.split(', ').filter(Boolean)) { looks++; if (!allowed.includes(w.replace(/^\\d+ /, ''))) no(t.toFixed(2) + ' s: the word ' + w); }
console.log(JSON.stringify({looks, facts, rows: rows.length, bad}));`}});
const r = spawnSync(process.execPath, [out], {encoding: 'utf8', maxBuffer: 1e8, env: {...process.env, NODE_ENV: 'production'}}); fs.rmSync(out, {force: true});
if (r.status) { console.log(r.stderr.slice(-1500)); process.exit(1); }
const {looks, facts, rows, bad} = JSON.parse(r.stdout.trim().split('\n').at(-1));
bad.forEach((b) => console.log('✗ ' + b)); if (bad.length) process.exit(1);
console.log(`✓ halves 50 + 50, quarters 4 × 25, wrong pieces clearly wrong; ${rows} moments of the lesson, ${facts} counts in the drawing, all right`);
