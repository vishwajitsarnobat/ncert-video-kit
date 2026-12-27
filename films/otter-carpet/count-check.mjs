// node films/otter-carpet/count-check.mjs : draws the film ten times a second (without a browser) and counts patches, otters, tags, flags and sums in the drawing itself.
import fs from 'node:fs'; import path from 'node:path'; import {spawnSync} from 'node:child_process'; import {fileURLToPath} from 'node:url'; import {build} from 'esbuild';
const DIR = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(DIR, '../..'), out = path.join(DIR, 'work/count.cjs');
fs.mkdirSync(path.join(DIR, 'work'), {recursive: true});
await build({bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic', outfile: out, logLevel: 'error', nodePaths: [path.join(ROOT, 'node_modules')], alias: {'@kit': path.join(ROOT, 'src/kit/index.ts'), '@film': DIR},
  stdin: {resolveDir: ROOT, loader: 'tsx', contents: `
import React from 'react'; import {renderToStaticMarkup as R} from 'react-dom/server'; import {START} from './src/Film'; import {SCENES} from '@film/scenes'; import {wd, L, LE} from '@kit'; import timing from '@film/data/timing.json';
const bad = []; const no = (t, m) => { if (bad.length < 40) bad.push(t.toFixed(2) + ' s: ' + m); };
const look = (t) => { let k = 0; START.forEach((s, j) => { if (t >= s) k = j; }); const C = SCENES[k].C, h = R(<svg><C t={t} /></svg>), all = (re) => [...h.matchAll(re)].map((x) => x[1]);
  const layers = [0, 0, 0, 0, 0, 0]; all(/data-patch="(\\d)"/g).forEach((l) => layers[l]++);
  return {k, layers, patches: layers.reduce((a, b) => a + b), otters: all(/data-otter="(\\w+)"/g), tags: all(/data-tag="(\\d+)"/g), flags: all(/data-flag="(\\d+)"/g), board: all(/data-flap="([^"]*)"/g).filter(Boolean).join('')}; };
const ODD = [1, 3, 5, 7, 9, 11], full = (n) => ODD.map((o, i) => (i < n ? o : 0)).join(' '), four5 = '1 3 5 0 0 0';
let seen = 0;
/** from, to, patches of every layer, otters in the picture (null = not counted) */
const holds = (a, b, layers, otters, more = {}) => { for (let t = a; t <= b; t += .1) { const s = look(t); seen++;
  if (layers && s.layers.join(' ') !== layers) no(t, 'patches by layer ' + s.layers.join(' ') + ', it should be ' + layers);
  if (otters != null && s.otters.length !== otters) no(t, s.otters.length + ' otters, it should be ' + otters);
  if (otters > 1 && s.otters.filter((o) => o === 'tiny').length !== (more.tiny ?? 1)) no(t, 'the smallest otter is there ' + s.otters.filter((o) => o === 'tiny').length + ' times');
  if (more.tags && s.tags.join(' ') !== more.tags) no(t, 'tags ' + s.tags.join(' ') + ', it should be ' + more.tags);
  if (more.flags && s.flags.join(' ') !== more.flags) no(t, 'flags ' + s.flags.join(' ') + ', it should be ' + more.flags); } };
// the brief's table, line by line
holds(0.1, L(1) - .5, four5.replace('5', '3'), null); // 3, 3, 1: gold 1, coral 3, blue 3
holds(3.6, L(1) - .5, null, 7);
holds(wd(2, 'One', 2), wd(2, 'Up') + .05, full(1), 1);
holds(wd(2, 'Four'), wd(2, 'Up', 2), full(2), 4);
holds(L(3), wd(3, 'Four') - .3, full(2), 4);
holds(wd(3, 'seven'), wd(3, 'Splash') - .3, '1 3 3 0 0 0', 7);
holds(LE(3), LE(3) + .1, null, 7);
holds(L(4), wd(4, 'add') - .75, full(2), 4, {tiny: 0}); // the smallest comes with the five
holds(wd(4, 'five'), LE(4), four5, 9);
holds(L(5), wd(5, 'Nine') - .2, four5, 9);
holds(wd(5, 'Nine') - .1, LE(5), four5, 9);
holds(L(6), wd(6, 'Up') + .15, four5, 9);
holds(wd(6, 'Three') + .1, wd(6, 'Up'), full(3), 9, {tags: '1 3 5'});
holds(L(7), wd(7, 'So') - .3, full(3), 10);
holds(wd(7, 'corner'), L(8) - .4, full(4), 16);
holds(wd(7, 'Seven') + .1, L(8) - .4, full(4), 16, {tags: '1 3 5 7'});
holds(wd(8, 'corner') + .02, L(9) - .4, full(5), 25);
holds(wd(8, 'Nine') + .1, L(9) - .4, full(5), 25, {tags: '1 3 5 7 9'});
holds(L(9), wd(9, 'Because') - .15, '0 3 5 5 0 0', 13, {tags: '3 5'});
holds(wd(9, 'here'), wd(9, 'there') - .5, '0 3 5 6 0 0', 14);
holds(wd(9, 'there'), LE(9), '0 3 5 7 0 0', 15);
holds(wd(10, 'order') + .3, wd(10, 'That') - .2, full(5), 25, {tags: '1 3 5 7 9'});
holds(wd(10, 'twenty-five') + .3, LE(10) - .1, '5 12 15 14 9 0', 55, {tiny: 4, flags: '1 4 9 16 25'}); // five carpets: 1 + 4 + 9 + 16 + 25 = 55
holds(L(11), L(12) - .4, full(5), 26, {tags: '1 3 5 7 9'}); // 25, and the smallest waits beside them
holds(wd(12, 'corner'), L(13) - .4, full(6), 36);
holds(wd(12, 'Eleven') + .1, L(13) - .4, full(6), 36, {tags: '1 3 5 7 9 11'});
holds(L(13), LE(13) + .3, full(6), 36);
holds(wd(13, 'Thirty-six'), LE(13) + .3, full(6), 36, {tags: '36'});
holds(wd(14, 'thinks'), wd(14, 'She') - .25, full(6), 36, {tags: '36'});
holds(L(15) - .3, wd(15, 'But') - .35, full(6), 36); // 35 on the carpet and hers beside it
holds(wd(15, 'Thirty-five'), wd(15, 'But') - .35, full(6), 36, {tags: '35'});
holds(wd(15, 'smiling') + .7, wd(15, 'Splash') - .1, null, 36);
holds(148.3, 149.1, null, 36);
// every number arrives on its word, not before
const adds = [[2, 'Four', 1, '1+3=', '1+3=4'], [3, 'seven', 1, '4+3', '4+3=7'], [6, 'Three', 1, '1+3+5', '1+3+5=9'], [7, 'Seven', 1, '1+3+5=9', '1+3+5+7='], [7, 'Sixteen', 1, '1+3+5+7=', '1+3+5+7=16'], [8, 'Nine', 1, '1+3+5+7=16', '1+3+5+7+9='], [8, 'Twenty-five', 1, '1+3+5+7+9=', '1+3+5+7+9=25'], [12, 'Thirty-six', 1, '', '1+3+5+7+9+11=36'], [11, 'next', 1, '', '?']];
for (const [l, w, n, was, now] of adds) { const a = wd(l, w, n), p = look(a - .15).board, q = look(a + .35).board; seen += 2; if (p === now) no(a, 'the board already says ' + now + ' before "' + w + '"'); if (q !== now) no(a, 'the board says ' + q + ' after "' + w + '", it should be ' + now); if (was && p !== was && p !== was + '=' && p + '=' !== was) no(a, 'before "' + w + '" the board says ' + p + ', it should be ' + was); }
if (look(wd(4, 'line') + .6).board !== '4+5=9') no(wd(4, 'line'), 'the board says ' + look(wd(4, 'line') + .6).board);
['one', 'four', 'nine', 'sixteen', 'twenty-five'].forEach((w, i) => { const a = wd(10, w, i ? 1 : 2), v = String((i + 1) ** 2); seen += 2; if (look(a - .12).flags.includes(v)) no(a, 'flag ' + v + ' too early'); if (!look(a + .1).flags.includes(v)) no(a, 'flag ' + v + ' too late'); });
// no sum on a board is ever wrong
for (let t = 0; t < timing.length; t += .1) { const b = look(t).board, m = b.match(/^([\\d+]+)=(\\d+)$/); seen++; if (m && m[1].split('+').reduce((a, c) => a + +c, 0) !== +m[2]) no(t, 'the board says ' + b); }
console.log(JSON.stringify({seen, bad}));`}});
const r = spawnSync(process.execPath, [out], {encoding: 'utf8', maxBuffer: 1e8, env: {...process.env, NODE_ENV: 'production'}}); fs.rmSync(out, {force: true});
if (r.status) { console.log(r.stderr.slice(-1500)); process.exit(1); }
const {seen, bad} = JSON.parse(r.stdout.trim().split('\n').at(-1));
bad.forEach((b) => console.log('✗ ' + b)); if (bad.length) process.exit(1);
console.log(`✓ patches, layers, otters, tags, flags and sums are right: ${seen} drawings counted`);
