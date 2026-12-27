// node films/grumpy-door/angle-check.mjs : draws the film ten times a second (without a browser) and reads every turn, lit part and word out of the drawing itself.
import fs from 'node:fs'; import path from 'node:path'; import {spawnSync} from 'node:child_process'; import {fileURLToPath} from 'node:url'; import {build} from 'esbuild';
const DIR = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(DIR, '../..'), out = path.join(DIR, 'work/angles.cjs');
fs.mkdirSync(path.join(DIR, 'work'), {recursive: true});
await build({bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic', outfile: out, logLevel: 'error', nodePaths: [path.join(ROOT, 'node_modules')], alias: {'@kit': path.join(ROOT, 'src/kit/index.ts'), '@film': DIR},
  stdin: {resolveDir: ROOT, loader: 'tsx', contents: `
import React from 'react'; import {renderToStaticMarkup as R} from 'react-dom/server'; import {START} from './src/Film'; import {SCENES} from '@film/scenes'; import {LONG, SHORT, longAt, shortAt, openAt, tied} from '@film/turns'; import {wd, L, LE} from '@kit'; import timing from '@film/data/timing.json';
const bad = [], no = (t, m) => { if (bad.length < 40) bad.push(t.toFixed(2) + ' s: ' + m); }, near = (a, b, e = 0.0006) => Math.abs(a - b) <= e;
/* the brief's table: from, to, long hand, short hand, door */
const table = [[0, wd(3,'turns')-.1, 0, 0, 0], [wd(3,'and'), wd(3,'turns',2), 1/8, 0, 0], [wd(3,'far',2), wd(10,'comes')-.2, 1/8, 4/8, 0], [wd(10,'one-eighth'), wd(11,'opens')-.15, 1/8, 1/8, 0], [wd(11,'by')+.6, wd(12,'Open')+.2, 1/8, 1/8, 1/8], [wd(12,'quarter')+.35, L(13), 1/4, 1/4, 1/4], [wd(13,'wider')+.4, timing.length, 3/8, 3/8, 3/8]];
if (LONG !== 4 * SHORT) no(0, 'the long hand is not 4 times the short one');
if (!near(LONG / 8, SHORT / 2, 1e-9)) no(0, 'the two tips do not go equally far');
const at = (t) => { let k = 0; START.forEach((s, j) => { if (t >= s) k = j; }); const C = SCENES[k].C; return R(<svg><C t={t} /></svg>); };
const words = (h) => new Set([...h.matchAll(/data-word="([^"]*)"/g)].map((m) => m[1]));
let frames = 0, hands = 0, papers = 0; const seen = new Set();
for (let t = 0; t < timing.length; t += 1/30) for (const [a, b, l, s, d] of table) if (t >= a && t <= b) { if (!near(longAt(t), l)) no(t, 'long hand at ' + longAt(t)); if (!near(shortAt(t), s)) no(t, 'short hand at ' + shortAt(t)); if (!near(openAt(t), d)) no(t, 'door at ' + openAt(t)); }
for (let f = 0; f < timing.length * 10; f++) { const t = f / 10, h = at(t); frames++; words(h).forEach((w) => seen.add(w));
  const row = table.find(([a, b]) => t >= a && t <= b), twitch = t < wd(3,'Dev') ? 10 : 0.2;
  for (const m of h.matchAll(/<g [^>]*data-hand="(\\w+)"[^>]*>/g)) { const turn = +m[0].match(/data-turn="([-\\d.]+)"/)[1], rot = +m[0].match(/rotate\\(([-\\d.e]+)\\)/)[1]; hands++;
    if (m[1] !== 'arm' && Math.abs(rot - turn * 360) > twitch) no(t, m[1] + ' is drawn at ' + rot + ' degrees and should be at ' + turn * 360);
    if (row && m[1] === 'long' && !near(turn, row[2])) no(t, 'long hand drawn at ' + turn); if (row && m[1] === 'short' && !near(turn, row[3])) no(t, 'short hand drawn at ' + turn); }
  for (const m of h.matchAll(/data-(?:plan|wedge|open)="([-\\d.]+)"/g)) if (row && t < wd(12,'Open') && !near(+m[1], row[4]) && !(t > wd(2,'Then') && t < L(3))) no(t, 'door drawn at ' + m[1]);
  for (const m of h.matchAll(/data-paper="([-\\d.]+)"/g)) { papers++; if (+m[1] < 0 || +m[1] > 8) no(t, 'paper with ' + m[1] + ' parts lit'); } }
/* the paper circles, once all their parts are lit */
const paper = (t) => [...at(t).matchAll(/data-paper="([-\\d.]+)"/g)].map((m) => +m[1]).join(' ');
for (const [t, w, what] of [[wd(8,'equal')+1.3, '1 8', 'eight equal parts'], [wd(8,'one-eighth')+.4, '1 0', 'one part'], [wd(9,'one-eighth')+.3, '1', 'long: one-eighth'], [wd(9,'half')+.1, '4', 'short: four-eighths'], [wd(10,'one-eighth')+.05, '1', 'both: one-eighth'], [LE(15)-.1, '1 2', 'crane one, teaspoon two']]) { const g = paper(t).split(' ').map(Number); if (!w.split(' ').every((n) => n === '0' || g.some((x) => near(x, +n, .02)))) no(t, what + ': the papers show ' + g.join(' ')); }
/* crane and teaspoon */
const hand = (t, n) => +at(t).match(new RegExp('data-hand="' + n + '" data-turn="([-\\\\d.]+)"'))[1];
for (const t of [wd(14,'Who'), LE(14)+1, LE(15)]) { if (!near(hand(t, 'crane'), 1/8)) no(t, 'the crane is at ' + hand(t, 'crane')); if (!near(hand(t, 'spoon'), 1/4)) no(t, 'the teaspoon is at ' + hand(t, 'spoon')); }
/* the arms, and the door in the round window beside them */
if (!near(hand(wd(12,'right'), 'arm'), 1/4)) no(wd(12,'right'), 'the arms are not a quarter turn apart');
/* every word comes on its word, not before, and stays long enough to be read twice */
for (const [l, w, n, v, stay] of [[8,'one-eighth',1,'1/8',1.2], [9,'one-eighth',1,'1/8',.9], [11,'acute',1,'Acute angle',1.1], [12,'right',1,'Right angle',2], [13,'obtuse',1,'Obtuse angle',1]]) { const a = wd(l, w, n); if (words(at(a - .3)).has(v)) no(a, v + ' is there too early'); for (let t = a + .1; t < a + stay; t += .1) if (!words(at(t)).has(v)) { no(t, v + ' is missing'); break; } }
for (const w of seen) if (!['1/8', 'Acute angle', 'Right angle', 'Obtuse angle'].includes(w)) no(0, 'a word the brief does not have: ' + w);
if (tied(wd(4,'broom')) || !tied(wd(4,'Now')) || !tied(wd(10,'up')) || tied(wd(11,'opens'))) no(0, 'the broom is on at the wrong time');
console.log(JSON.stringify({frames, hands, papers, seen: [...seen], bad}));`}});
const r = spawnSync(process.execPath, [out], {encoding: 'utf8', maxBuffer: 1e8, env: {...process.env, NODE_ENV: 'production'}}); fs.rmSync(out, {force: true});
if (r.status) { console.log(r.stderr.slice(-1500)); process.exit(1); }
const {frames, hands, papers, seen, bad} = JSON.parse(r.stdout.trim().split('\n').at(-1));
bad.forEach((b) => console.log('✗ ' + b)); if (bad.length) process.exit(1);
console.log(`✓ hands, door, crane and teaspoon follow the brief's table: ${frames} drawings, ${hands} hands and ${papers} paper circles read; on screen: ${seen.join(', ')}`);
