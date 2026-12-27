// node films/stork-cones/count-check.mjs : draws the film ten times a second (without a browser) and counts hats, cones, keys and storks in the drawing itself.
import fs from 'node:fs'; import path from 'node:path'; import {spawnSync} from 'node:child_process'; import {fileURLToPath} from 'node:url'; import {build} from 'esbuild';
const DIR = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(DIR, '../..'), out = path.join(DIR, 'work/count.cjs');
fs.mkdirSync(path.join(DIR, 'work'), {recursive: true});
await build({bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic', outfile: out, logLevel: 'error', nodePaths: [path.join(ROOT, 'node_modules')], alias: {'@kit': path.join(ROOT, 'src/kit/index.ts'), '@film': DIR},
  stdin: {resolveDir: ROOT, loader: 'tsx', contents: `
import React from 'react'; import {renderToStaticMarkup as R} from 'react-dom/server'; import {START} from './src/Film'; import {SCENES} from '@film/scenes'; import {wd, L, LE} from '@kit'; import timing from '@film/data/timing.json';
const bad = []; let tests = 0; const no = (t, m) => { if (bad.length < 40) bad.push(t.toFixed(2) + ' s: ' + m); };
/** what is drawn at t: h = hats, c = real cones, p = painted pictures on boards and walls (the small one on each key is taken away) */
const look = (t) => {
  let k = 0; START.forEach((s, j) => { if (t >= s) k = j; }); const C = SCENES[k].C, html = R(<svg><C t={t} /></svg>);
  const all = (n) => [...html.matchAll(new RegExp(' data-' + n + '="([^"]*)"', 'g'))].map((m) => m[1]);
  const h = {mango: 0, coconut: 0, choco: 0, plain: 0}, c = {mango: 0, coconut: 0, choco: 0}, p = {mango: 0, coconut: 0, choco: 0}, key = all('key').map(Number);
  for (const f of all('hat')) h[f]++; for (const q of all('cone')) { const [a, f, n] = q.split(':'); (a === 'c' ? c : p)[f] += +n; }
  p.mango -= key.length;
  return {line: k, h, c, p, key: key.join(' '), flag: all('flag').join(' '), num: all('num').join(' '), storks: all('bablu').length, portrait: all('portrait').length, words: all('end').length};
};
const s3 = (o) => [o.mango, o.coconut, o.choco].join(' '), sum = (o) => Object.values(o).reduce((a, b) => a + b);
const is = (t, what, got, want) => { tests++; if (String(got) !== String(want)) no(t, what + ' is ' + got + ', the brief says ' + want); };
const at = (t, want) => { const g = look(t); for (const [k, v] of Object.entries(want)) is(t, k, typeof g[k] === 'object' ? s3(g[k]) : g[k], v); };
// ---- line by line, the table in brief.md ----
at(wd(0, 'mango'), {h: '40 0 0'}); at(wd(0, 'twice') + .5, {h: '40 0 0', c: '4 0 0'});
is(wd(1, 'Scoop'), 'the hats that come in', look(wd(1, 'Scoop')).h.plain, 75);
at(wd(2, 'mango'), {h: look(wd(2, 'mango')).h.mango <= 40 ? s3(look(wd(2, 'mango')).h) : '40 0 0'}); at(wd(2, 'Twenty-five') - .15, {h: '40 0 0'}); at(wd(2, 'Ten') - .15, {h: '40 25 0'}); at(LE(2) - .12, {h: '40 25 10'});
at(wd(3, 'forty') + .02, {p: '12 0 0'}); at(wd(3, 'cook') + .3, {p: '40 0 0'});
at(LE(4) - .12, {p: '5 2.5 1'}); // the fifth mango picture is the one left over on the cook's hat
at(LE(5) - .12, {p: '4 2.5 1'}); at(LE(6) - .12, {p: '4 2.5 1', c: '4 2.5 1'}); at(wd(7, 'Nobody'), {h: '40 25 10', c: '4 2.5 1'}); at(wd(7, 'Seven') + .5, {h: '40 25 10', c: '4 2.5 1'});
at(wd(8, 'ten') + .1, {p: '4 2.5 1', key: '10'}); at(wd(8, 'worth'), {key: '10'});
at(wd(9, 'Four') - .055, {c: '10 0 0'}); at(wd(9, 'forty') + .15, {c: '40 0 0', p: '4 0 0', flag: '40'}); at(wd(9, 'Five') + .15, {c: '0 5 0', p: '0 2.5 0'}); at(wd(9, 'twenty-five') + .25, {c: '0 25 0', p: '0 2.5 0', flag: '25'});
at(wd(10, 'A', 2) - .3, {h: '40 25 10', c: '40 25 10'}); at(wd(10, 'pictograph') + .2, {p: '4 2.5 1', key: '10'});
at(wd(11, 'ten') + .4, {c: '10 0 0', key: '10'}); at(wd(11, 'ten', 2) + .4, {c: '10 0 0', key: '10'});
at(wd(12, 'four') + .4, {h: '6 2 0', p: '3 1 0', key: '2'}); at(wd(12, 'corner'), {p: '3 1 0', key: '2'});
at(wd(13, 'cones'), {h: '6 2 0', c: '30 10 0'}); at(wd(13, 'Drip') + .3, {h: '6 2 0', c: '30 10 0'});
at(wd(14, 'two'), {p: '3 1 0', key: '2'}); at(wd(14, 'eight') + .3, {h: '6 2 0', c: '6 2 0', num: '8'}); at(LE(14) - .12, {p: '7 3.5 1', key: '10 2'});
at(LE(15), {p: '3 1 0', c: '6 2 0', key: '2'}); at(wd(16, 'half') + .4, {p: '3 0.5 0', key: '20'}); at(LE(16) + 1, {p: '3 0.5 0', key: '20', c: '0 0 0'});
at(wd(17, 'Half') - .2, {p: '3 0.5 0', c: '60 0 0', flag: '60'}); at(wd(17, 'ten') + .35, {c: '60 10 0', flag: '60 10'}); at(wd(17, 'If') - .3, {h: '60 10 0', num: '70'}); at(wd(17, 'used'), {key: '10'});
at(wd(18, 'But'), {p: '4 2.5 1', portrait: 1, key: '10'}); at(wd(19, 'first'), {p: '4 2.5 1', portrait: 1, key: '10'}); at(wd(19, 'cousins') + 1.3, {storks: 10}); at(timing.length - 4.6, {storks: 10, words: 1, c: '10 0 0'}); at(timing.length - .05, {storks: 10, words: 1});
// ---- each number arrives on its word, not before ----
for (const [l, w, k, v] of [[9, 'forty', 'flag', '40'], [9, 'twenty-five', 'flag', '25'], [14, 'eight', 'num', '8'], [17, 'sixty', 'flag', '60'], [17, 'ten', 'flag', '60 10'], [17, 'Seventy', 'num', '70']]) { const a = wd(l, w), g = (t) => look(t)[k]; tests++; if (g(a - .2) === v || g(a + .15) !== v) no(a, v + ' does not arrive on "' + w + '" of line ' + l); }
// ---- all the time ----
let frames = 0; const HATS = {0: [0, 40, 80], 1: [40, 75], 2: [75], 7: [75], 10: [0, 75], 12: [8], 13: [0, 8], 14: [0, 8], 17: [0, 70]}, KEYS = {5: '10', 6: '10', 8: '10', 10: '10', 11: '10', 12: '2', 15: '2', 16: '20', 18: '10', 19: '10'};
for (let f = 0; f < timing.length * 10; f++) { const t = f / 10, g = look(t), l = g.line; frames++;
  if (!(HATS[l] || [0]).includes(sum(g.h))) no(t, sum(g.h) + ' hats in line ' + l); if (g.key && KEYS[l] && g.key !== KEYS[l]) no(t, 'the key says ' + g.key + ' in line ' + l);
  if (l < 9 && (g.flag || g.num)) no(t, 'a number of people is on the screen before line 9'); if (l === 16 && (g.flag || g.num || sum(g.c))) no(t, 'the answer can be seen during the question'); if (g.storks > 10) no(t, g.storks + ' storks'); }
console.log(JSON.stringify({frames, tests, bad}));`}});
const r = spawnSync(process.execPath, [out], {encoding: 'utf8', maxBuffer: 1e8, env: {...process.env, NODE_ENV: 'production'}});
if (r.status) { console.log(r.stderr.slice(-1500)); process.exit(1); }
const {frames, tests, bad} = JSON.parse(r.stdout.trim().split('\n').at(-1));
bad.forEach((b) => console.log('✗ ' + b)); if (bad.length) process.exit(1);
console.log(`✓ hats, cones, keys and storks agree with the brief: ${frames} drawings counted, ${tests} counts and arrivals checked on their words`);
