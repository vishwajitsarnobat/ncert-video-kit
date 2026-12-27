// node films/yak-socks/count-check.mjs : draws the film ten times a second (without a browser) and counts the socks, feet, lights, legs and numbers in the drawing itself.
import fs from 'node:fs'; import path from 'node:path'; import {spawnSync} from 'node:child_process'; import {fileURLToPath} from 'node:url'; import {build} from 'esbuild';
const DIR = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(DIR, '../..'), out = path.join(DIR, 'work/count.cjs');
fs.mkdirSync(path.join(DIR, 'work'), {recursive: true});
await build({bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic', outfile: out, logLevel: 'error', nodePaths: [path.join(ROOT, 'node_modules')], alias: {'@kit': path.join(ROOT, 'src/kit/index.ts'), '@film': DIR},
  stdin: {resolveDir: ROOT, loader: 'tsx', contents: `
import React from 'react'; import {renderToStaticMarkup as R} from 'react-dom/server'; import {START} from './src/Film'; import {SCENES} from '@film/scenes'; import {wd, L, LE} from '@kit'; import timing from '@film/data/timing.json';
const bad = [], sum = {checks: 0, pictures: 0}; const no = (t, m) => { if (bad.length < 40) bad.push(t.toFixed(2) + ' s: ' + m); };
/** everything that is counted. Reflections in the ice, the small yaks behind the window and the pictures on the last card are left out. */
const look = (t) => { let k = 0; START.forEach((s, j) => { if (t >= s) k = j; }); const C = SCENES[k].C, html = R(<svg><C t={t} /></svg>); sum.pictures++;
  const o = {dial: null, socks: 0, wish: 0, yaks: [], hoof: 0, horn: 0, cloth: [], balloons: [], top: [], bot: [], slate: [], spiders: []}, st = []; let hide = 0, yak = 0, spider = 0;
  for (const x of html.matchAll(/<(\\/?)([\\w-]+)([^>]*?)(\\/?)>/g)) {
    if (x[1]) { st.pop(); if (st.length < hide) hide = 0; if (st.length < yak) yak = 0; if (st.length < spider) spider = 0; continue; }
    const d = (n) => x[3].match(new RegExp(' data-' + n + '="([^"]*)"'))?.[1]; if (!x[4]) st.push(1);
    if (!hide && !x[4] && (d('mirror') !== undefined || d('peek') !== undefined || d('sock') === 'card')) { hide = st.length; continue; } if (hide) continue;
    if (d('dial') !== undefined) o.dial = d('dial'); if (d('sock') !== undefined) { o.socks++; if (yak) o.yaks.at(-1).socks++; } if (d('wish') !== undefined) o.wish++;
    if (d('yak') !== undefined) { o.yaks.push({who: d('yak'), feet: 0, hoof: 0, horn: 0, socks: 0, wish: 0}); yak = st.length; }
    if (d('foot') !== undefined) o.yaks.at(-1).feet++; if (d('light') === 'hoof') { o.hoof++; if (yak) o.yaks.at(-1).hoof++; } if (d('light') === 'horn') { o.horn++; if (yak) o.yaks.at(-1).horn++; }
    if (d('cloth') !== undefined) o.cloth.push(d('cloth')); if (d('balloon') !== undefined) o.balloons.push(d('balloon')); if (d('top') !== undefined) o.top.push(d('top')); if (d('bot') !== undefined) o.bot.push(d('bot')); if (d('slate') !== undefined) o.slate.push(d('slate'));
    if (d('spider') !== undefined) { o.spiders.push({legs: 0, boots: 0}); spider = st.length; } if (d('leg') !== undefined) o.spiders.at(-1).legs++; if (d('boot') !== undefined) o.spiders.at(-1).boots++;
  } return o; };
const at = (t, what, f, want) => { sum.checks++; const g = String(f(look(t))); if (g !== String(want)) no(t, what + ' is "' + g + '", the brief says "' + want + '"'); };
/** a thing appears on its word: not yet there just before, there just after */
const on = (t, what, f, want) => { sum.checks++; const a = String(f(look(t - 0.16))), b = String(f(look(t + 0.14))); if (a === String(want) || b !== String(want)) no(t, what + ' goes from "' + a + '" to "' + b + '", it should become "' + want + '" on its word'); };
const dial = (o) => o.dial, socks = (o) => o.socks, top = (o) => o.top.join(' '), bot = (o) => o.bot.join(' '), bal = (o) => o.balloons.join(' '), slate = (o) => o.slate.join(' ');
// the dial of the machine
on(wd(2,'three',2), 'the dial', dial, 3); on(wd(4,'Seven',2), 'the dial', dial, 7); on(wd(7,'Twelve'), 'the dial', dial, 12); at(wd(10,'you') + 0.4, 'the dial', dial, 18); on(wd(11,'Start') + 0.1, 'the dial', dial, 'spin'); at(LE(11) + 0.8, 'the dial', dial, 'spin');
// the socks themselves
at(wd(2,'three',2) + 0.5, 'the number of socks', socks, 3); at(wd(3,'Not'), 'the number of socks', socks, 3); at(wd(4,'None') + 0.2, 'the number of socks', socks, 7); at(wd(4,'None') + 0.2, 'socks on each yak', (o) => o.yaks.map((y) => y.who + y.socks).sort().join(' '), 'coal0 gola3 snow4');
at(wd(5,'Stop') + 0.2, 'the number of socks in the air', socks, 7); at(wd(7,'Not') - 0.3, 'the socks on the line', socks, 12);
for (let t = L(8); t < LE(8); t += 0.5) at(t, 'the socks of the dance', (o) => o.yaks.map((y) => y.socks).join(' '), '4 4 4');
for (let t = L(9); t < L(10) - 0.4; t += 0.5) at(t, 'the socks on the feet', (o) => o.yaks.map((y) => y.socks).join(' '), '4 4 4');
at(wd(9,'six') + 0.8, 'the wished-for socks', (o) => o.wish, 6); at(L(10) - 0.5, 'the wished-for socks', (o) => o.wish, 6);
at(wd(10,'Six') + 0.12, 'socks worn', (o) => o.yaks.map((y) => y.socks).join(' '), '6 4 4'); at(wd(10,'Twelve') + 0.12, 'socks worn', (o) => o.yaks.map((y) => y.socks).join(' '), '6 6 4'); at(wd(10,'Eighteen') + 0.12, 'socks worn', (o) => o.yaks.map((y) => y.socks).join(' '), '6 6 6');
// the slate
on(wd(4,'Three'), 'the slate', slate, '3'); on(wd(4,'and'), 'the slate', slate, '3 +'); on(wd(4,'four',2), 'the slate', slate, '3 + 4'); on(wd(4,'is'), 'the slate', slate, '3 + 4 ='); on(wd(4,'seven'), 'the slate', slate, '3 + 4 = 7');
// blankets
[2, 3, 4].forEach((n, i) => at(wd(5,'four',n) + 0.15, 'the blankets', (o) => o.cloth.join(' '), Array(i + 1).fill(4).join(' '))); at(wd(6,'Twelve') + 0.3, 'the blankets', (o) => o.cloth.join(' '), '4 4 4'); at(wd(9,'socks',2) + 0.5, 'the blankets', (o) => o.cloth.join(' '), '6 6 6'); at(wd(10,'Eighteen') + 0.2, 'the blankets', (o) => o.cloth.join(' '), '6 6 6');
// lights under the feet
at(wd(5,'four') + 0.6, 'the lights', (o) => o.hoof, 4); at(wd(5,'Three') + 0.6, 'the lights', (o) => o.yaks.map((y) => y.hoof).join(' '), '4 4 4'); at(wd(6,'Twelve') + 0.3, 'the lights', (o) => o.yaks.map((y) => y.hoof).join(' '), '4 4 4'); at(wd(9,'socks',3), 'the lights', (o) => o.yaks.map((y) => y.hoof + y.horn).join(' '), '6 6 6');
// balloons and banner
on(wd(6,'Four',2), 'the balloons', bal, '4'); on(wd(6,'Eight'), 'the balloons', bal, '4 8'); on(wd(6,'Twelve'), 'the balloons', bal, '4 8 12'); on(wd(10,'Six'), 'the balloons', bal, '6'); on(wd(10,'Twelve'), 'the balloons', bal, '6 12'); on(wd(10,'Eighteen'), 'the balloons', bal, '6 12 18');
at(wd(6,'three') + 0.5, 'the banner', top, '4 + 4 + 4'); on(wd(6,'twelve',2), 'the banner', top, '4 + 4 + 4 = 12'); on(wd(6,'Three',3), 'the banner', bot, '3'); on(wd(6,'twelve',3), 'the banner', bot, '3 × 4 = 12');
// all through the film: a yak has four feet, a spider has eight legs, and no number that the brief does not know
const seen = new Set();
for (let t = 0; t < timing.length; t += 0.1) { const o = look(t); if (o.yaks.some((y) => y.feet !== 4)) no(t, 'a yak with ' + o.yaks.map((y) => y.feet) + ' feet'); if (o.spiders.some((s) => s.legs !== 8 || s.boots > 8)) no(t, 'a spider with ' + JSON.stringify(o.spiders)); if (o.yaks.some((y) => y.socks > 6)) no(t, 'a yak with more than six socks'); [o.dial, ...o.balloons, ...o.cloth].forEach((n) => n && seen.add(n)); }
for (const n of seen) if (!['blank', 'spin', '3', '4', '6', '7', '8', '12', '18'].includes(n)) no(0, 'the number ' + n + ' is not in the brief');
at(wd(11,'Oh') - 0.2, 'the spiders', (o) => o.spiders.map((s) => s.legs + ':' + s.boots).join(' '), '8:8 8:8'); at(timing.length - 0.2, 'the spiders on the card', (o) => o.spiders.map((s) => s.legs + ':' + s.boots).join(' '), '8:8 8:8');
console.log(JSON.stringify({...sum, seen: [...seen], bad}));`}});
const r = spawnSync(process.execPath, [out], {encoding: 'utf8', maxBuffer: 1e8, env: {...process.env, NODE_ENV: 'production'}}); fs.rmSync(out, {force: true});
if (r.status) { console.log(r.stderr.slice(-1500)); process.exit(1); }
const {checks, pictures, seen, bad} = JSON.parse(r.stdout.trim().split('\n').at(-1));
bad.forEach((b) => console.log('✗ ' + b)); if (bad.length) process.exit(1);
console.log(`✓ ${checks} numbers and counts right on their words, ${pictures} drawings counted; on dial, balloons and blankets only: ${seen.join(', ')}`);
