// node films/leaning-slide/angle-check.mjs : draws the film ten times a second (without a browser) and reads the angles, lengths, numbers and words from the drawing itself.
import path from 'node:path'; import fs from 'node:fs'; import {spawnSync} from 'node:child_process'; import {fileURLToPath} from 'node:url'; import {build} from 'esbuild';
const DIR = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(DIR, '../..'), out = path.join(DIR, 'work/angle.cjs');
fs.mkdirSync(path.join(DIR, 'work'), {recursive: true});
await build({bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic', outfile: out, logLevel: 'error', nodePaths: [path.join(ROOT, 'node_modules')], alias: {'@kit': path.join(ROOT, 'src/kit/index.ts'), '@film': DIR},
  stdin: {resolveDir: ROOT, loader: 'tsx', contents: `
import React from 'react'; import {renderToStaticMarkup as R} from 'react-dom/server'; import {START} from './src/Film'; import {SCENES} from '@film/scenes'; import {TH, PIECES, LEN, FAN} from '@film/angle'; import {wd, L, LE} from '@kit'; import timing from '@film/data/timing.json';
const bad = []; let frames = 0, facts = 0; const no = (t, m) => { if (bad.length < 40) bad.push(t.toFixed(2) + ' s: ' + m); }, ok = (t, c, m) => { facts++; if (!c) no(t, m); }, near = (a, b, e = 0.02) => Math.abs(a - b) < e;
const at = (t) => { let k = 0; START.forEach((s, j) => { if (t >= s) k = j; }); const C = SCENES[k].C, h = R(<svg><C t={t} /></svg>); const all = (n) => [...h.matchAll(new RegExp('data-' + n + '="([^"]*)"', 'g'))].map((m) => m[1]);
  return {k, h, slide: all('slide').map(Number), len: all('len').map(Number), fan: [...h.matchAll(/data-fan="([^"]*)" data-r="([^"]*)"/g)].map((m) => [+m[1], +m[2]]), dial: all('dial'), flag: all('flag'), pro: all('protractor').map(Number), slices: all('slices').map(Number), arms: all('arms').map(Number), num: all('num'), melon: all('melon').map(Number), tag: all('tag'), lens: all('lens').map(Number), end: all('end')}; };
// 1. the slide itself against the brief: [line, word, nth, angle, length in metres]
for (const [l, w, n, a, m] of [[0,'slide',1,120,12],[0,'buffalo',1,120,12],[2,'short',1,30,3],[2,'angle',1,30,3],[3,'Thirty',1,30,3],[4,'long',1,30,6],[4,'Sixty',1,60,6],[5,'drops',1,60,6],[6,'long',1,30,12],[7,'Ninety',1,90,12],[7,'Stop',1,90,12],[7,'twenty',1,120,12],[7,'obtuse',1,120,12],[8,'word',1,120,12],[9,'Again',1,120,12],[12,'thirty',1,30,12],[13,'Slowly',1,30,12],[16,'Ninety',1,90,12],[16,'twenty',1,120,12],[17,'Again',1,120,12]]) {
  const t = wd(l, w, n) + 0.03; ok(t, near(TH(t), a, 0.6) && LEN(t) === m * 100, 'line ' + l + ' "' + w + '": the slide has ' + TH(t).toFixed(1) + ' degrees and ' + LEN(t) / 100 + ' m, the brief says ' + a + ' and ' + m); }
// 2. pieces are added only while the wheel stands still, and turning never changes the length
for (let t = 0.02; t < timing.length; t += 1 / 60) { const cut = START.some((s) => Math.abs(s - t) < 0.05) || Math.abs(t - START[1] - 1) < 0.05; if (cut) continue; const p = PIECES(t).join(), q = PIECES(t - 1 / 60).join(); if (p !== q) ok(t, near(TH(t), TH(t - 1 / 60), 1e-6), 'a piece moves while the wheel turns'); }
// 3. every drawing
const small = {}; let glass = 0;
for (let f = 0; f < timing.length * 10; f++) { const t = f / 10, d = at(t); frames++;
  for (const s of d.slide) ok(t, near(s, TH(t)), 'the slide is drawn at ' + s + ' but should be at ' + TH(t)); for (const l of d.len) ok(t, l === LEN(t), 'the slide is drawn ' + l + ' long');
  for (const [a, r] of d.fan) { ok(t, d.k === 10 || d.k === 11 ? a === 30 && r === 118 : d.k === 14 || d.k === 15 ? a === 40 && (r === 84 || r === 168) : r === FAN && (near(a, TH(t)) || a === 360 || (d.k === 3 && a <= 360) || (d.k === 2 && a <= 30.01)), 'the fan shows ' + a + ' degrees with radius ' + r); }
  for (const q of d.dial) ok(t, q === Math.round(TH(t)) + '°', 'the round board says ' + q + ' at ' + TH(t).toFixed(1) + ' degrees'); ok(t, d.flag.length <= 1, 'two flags at once');
  for (const w of d.flag) { const a = TH(t); ok(t, w === (a < 90 ? 'acute angle' : a === 90 ? 'right angle' : 'obtuse angle'), 'the flag says ' + w + ' at ' + a.toFixed(1) + ' degrees'); }
  for (const r of d.pro) small[d.k] = r; ok(t, d.num.every((n) => n === (d.k < 13 ? '30°' : '40°')), 'a wrong number: ' + d.num);
  if (d.tag.length) ok(t, d.tag[0] === (t < wd(15, 'forty') ? '?' : '40°') || Math.abs(t - wd(15, 'forty')) < 0.2, 'the tag says ' + d.tag[0]); if (d.lens.length) { glass++; ok(t, d.lens[0] === 2 && d.melon.length > 1 && near(Math.max(...d.melon) / Math.min(...d.melon), 2), 'the glass does not show the sides twice as long'); }
  if (t > wd(7, 'twenty') && t < L(7) + 0.01) ok(t, false, 'the wheel is early'); }
ok(0, small[3] === small[12] && small[3] > 0, 'the protractor of line 12 (' + small[12] + ') is not the one of line 3 (' + small[3] + ')');
// 4. the full turn has 360 slices; the arms on the paper grow, the angle does not
const full = at(wd(3, 'slices') + 0.25); ok(0, full.slices[0] === 360, 'the full turn has ' + full.slices[0] + ' slices'); const a = at(wd(10, 'she') - 0.05), b = at(L(11)); ok(0, a.arms[0] > 0 && b.arms[0] > a.arms[0] && a.fan[0][0] === b.fan[0][0], 'the paper: ' + a.arms + ' then ' + b.arms);
// 5. words and numbers arrive with the narrator, not before
for (const [l, w, n, key, v] of [[3,'Thirty',1,'dial','30°'],[4,'Sixty',1,'dial','60°'],[6,'acute',1,'flag','acute angle'],[7,'right',1,'flag','right angle'],[7,'twenty',1,'dial','120°'],[7,'obtuse',1,'flag','obtuse angle'],[10,'Thirty',1,'num','30°'],[14,'forty',1,'num','40°'],[15,'forty',1,'tag','40°'],[16,'Ninety',1,'dial','90°'],[16,'twenty',1,'dial','120°']]) { const t = wd(l, w, n); ok(t, !at(t - 0.3)[key].includes(v), v + ' comes before "' + w + '" in line ' + l); ok(t, at(t + 0.12)[key].includes(v), v + ' is missing on "' + w + '" in line ' + l); }
// 6. the last words
let first = 1e9; for (let t = L(17); t < timing.length; t += 0.05) if (at(t).end[0] === 'Longer arms, same angle.') { first = t; break; } ok(first, timing.length - first >= 4.9, 'the last words stand only ' + (timing.length - first).toFixed(1) + ' s');
console.log(JSON.stringify({frames, facts, glass, arms: [a.arms[0], b.arms[0]], pro: small, last: +(timing.length - first).toFixed(1), bad}));`}});
const r = spawnSync(process.execPath, [out], {encoding: 'utf8', maxBuffer: 1e8, env: {...process.env, NODE_ENV: 'production'}});
if (r.status) { console.log(r.stderr.slice(-1500)); process.exit(1); }
const {frames, facts, arms, pro, last, bad} = JSON.parse(r.stdout.trim().split('\n').at(-1));
bad.forEach((b) => console.log('✗ ' + b)); if (bad.length) process.exit(1);
console.log(`✓ ${frames} drawings read, ${facts} facts right: slide, golden fan, round board and flags always show the same angle; protractor ${Object.values(pro)[0]} wide every time on the slide; arms on the paper ${arms[0]} then ${arms[1]}, always 30°; last words stay ${last} s`);
