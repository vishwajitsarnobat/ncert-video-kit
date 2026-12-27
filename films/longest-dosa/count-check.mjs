// node films/longest-dosa/count-check.mjs : draws the film without a browser and checks every number, cut and guest in the drawing itself.
import fs from 'node:fs'; import path from 'node:path'; import {spawnSync} from 'node:child_process'; import {fileURLToPath} from 'node:url'; import {build} from 'esbuild';
const DIR = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(DIR, '../..'), out = path.join(DIR, 'work/count.cjs');
fs.mkdirSync(path.join(DIR, 'work'), {recursive: true});
await build({bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic', outfile: out, logLevel: 'error', nodePaths: [path.join(ROOT, 'node_modules')], alias: {'@kit': path.join(ROOT, 'src/kit/index.ts'), '@film': DIR},
  stdin: {resolveDir: ROOT, loader: 'tsx', contents: `
import React from 'react'; import {renderToStaticMarkup as R} from 'react-dom/server'; import {START} from './src/Film'; import {SCENES} from '@film/scenes'; import {wd, L, LE} from '@kit'; import timing from '@film/data/timing.json';
const bad = [], no = (t, m) => bad.length < 40 && bad.push(t.toFixed(2) + ' s: ' + m); let done = 0;
const ok = (c, t, m) => { done++; if (!c) no(t, m); };
/** what is drawn at t: the words, every dosa with its parts, the guests, the measured lengths in cm */
const look = (t) => { let k = 0; START.forEach((s, j) => { if (t >= s) k = j; }); const C = SCENES[k].C, h = R(<svg><C t={t} /></svg>), words = [...h.matchAll(/<text[^>]*>([^<]+)</g)].map((m) => m[1].trim()).filter(Boolean);
  const dosas = h.split('data-dosa="').slice(1).map((q) => ({n: parseInt(q), w: +q.match(/data-long="([^"]+)"/)[1], parts: (q.match(/data-part=/g) || []).length, hot: (q.match(/data-part="hot"/g) || []).length}));
  return {words, dosas, guests: (h.match(/data-guest=/g) || []).length, cm: [...h.matchAll(/data-measure="([^"]+)"/g)].map((m) => +m[1])}; };
// 1. every number and word arrives on its spoken word: not there a little before, there just after
for (const [l, w, n, v] of [[1,'two',1,'2 m'],[3,'card',1,'1'],[4,'five',1,'5'],[4,'Forty',1,'40 cm'],[5,'Nine',1,'9'],[5,'five',1,'5'],[5,'nine',2,'9'],[6,'One-ninth',1,'9'],[6,'twenty-two',1,'22 cm'],[7,'hundred',1,'100'],[8,'Two',1,'2 cm'],[10,'denominator',1,'denominator'],[12,'fractional',1,'fractional unit'],[12,'numerator',1,'numerator'],[12,'how',1,'2'],[12,'many',1,'3'],[13,'two',1,'2'],[13,'One-half',1,'2'],[14,'two-fifths',1,'5'],[14,'two-sevenths',1,'7'],[16,'one',3,'100']]) {
  const a = wd(l, w, n), num = (t) => look(t).words.filter((x) => x === v).length; if (!(l === 1 || l === 3)) ok(num(a + .3) > num(a - .3), a, '"' + v + '" does not arrive on "' + w + '" of line ' + l); ok(num(a + .3) > 0, a, '"' + v + '" is not there after "' + w + '"'); }
// 2. the cuts: at these moments there is a dosa with exactly so many parts; every dosa of 2 m is equally long
const cut = (t, n, parts = n, hot) => { const d = look(t).dosas.filter((q) => q.n === n && q.parts > 0), sum = d.reduce((a, q) => a + q.parts, 0); ok(sum === parts, t, sum + ' parts drawn of a dosa cut into ' + n + ', it should be ' + parts); ok(d.every((q) => q.w === d[0].w), t, 'two dosas of different length'); if (hot !== undefined) ok(d.reduce((a, q) => a + q.hot, 0) === hot, t, 'not ' + hot + ' parts lit'); };
cut(wd(4,'parts'), 5); cut(wd(4,'gets') + .1, 5); cut(wd(6,'parts') + .1, 9); cut(wd(8,'hundred') + .05, 100); cut(wd(10,'It') + .3, 5); cut(wd(10,'equal') + .3, 9); cut(wd(10,'whole') + .4, 100); cut(wd(12,'parts'), 5);
for (const n of [5, 9, 100]) cut(wd(11,'smaller') + .2, n, n, 1);
[['counts', 1], ['how', 2], ['many', 3]].forEach(([w, n]) => { const t = wd(12, w) + .2; cut(t, 5, 5, n); ok(look(t).words.includes(String(n)), t, 'the numerator is not ' + n); });
cut(wd(13,'One-half') - .1, 2); for (const t of [wd(15,'parts') + .1, wd(15,'fewer')]) { cut(t, 5, 5, 2); cut(t, 7, 7, 2); const d = look(t).dosas; ok(new Set(d.map((q) => q.w)).size === 1, t, 'the two dosas are not equally long'); }
{ const t = timing.length - 1; cut(t, 5, 5, 1); cut(t, 9, 9, 1); ok(new Set(look(t).dosas.map((q) => q.w)).size === 1, t, 'the last two dosas are not equally long'); }
for (const t of [L(1) + 9.2, wd(5,'Nine'), wd(7,'plate'), wd(6,'Chop') - .2]) for (const q of look(t).dosas) ok(q.w === 1500, t, 'a dosa is not 2 m long');
// no answer on the screen while children think
for (let t = wd(14,'Who'); t < L(15) - .33; t += .2) { const d = look(t).dosas; ok(d.length === 2 && d.every((q) => q.n === 1 && !q.hot && q.w === d[0].w), t, 'the answer shows too early'); }
// 3. lengths against the brass ruler, in cm
for (const [t, cm] of [[wd(4,'centimetres') + .4, 40], [wd(6,'centimetres') + .2, 200 / 9], [wd(13,'dosa') + .3, 100]]) ok(look(t).cm.length === 1 && Math.abs(look(t).cm[0] - cm) < .01, t, 'the measured piece is ' + look(t).cm + ' cm, not ' + cm);
// 4. ninety-nine guests
for (const t of [wd(7,'plate') + .2, wd(8,'hundred'), wd(8,'gets'), wd(8,'breathe'), wd(17,'drums') - .1, wd(17,'party')]) { const n = look(t).guests; ok(n === 99, t, n + ' guests'); }
// 5. every word on every frame is one the brief allows
const all = new Set('0|1 m|2 m|1|2|3|4|5|6|7|9|100|Cloud Café|Bunty|40 cm|22 cm|2 cm|denominator|numerator|fractional unit|More equal parts,|smaller parts'.split('|')); let frames = 0; const seen = new Set();
for (let t = 0; t < timing.length; t += .2) { frames++; for (const w of look(t).words) { seen.add(w); if (!all.has(w)) no(t, 'unexpected words: ' + w); } }
console.log(JSON.stringify({done, frames, bad, unused: [...all].filter((w) => !seen.has(w))}));`}});
const r = spawnSync(process.execPath, [out], {encoding: 'utf8', maxBuffer: 1e8, env: {...process.env, NODE_ENV: 'production'}}); fs.rmSync(out, {force: true});
if (r.status) { console.log(r.stderr.slice(-1500)); process.exit(1); }
const {done, frames, bad, unused} = JSON.parse(r.stdout.trim().split('\n').at(-1));
bad.forEach((b) => console.log('✗ ' + b)); if (unused.length) console.log('? never shown: ' + unused.join(', ')); if (bad.length) process.exit(1);
console.log(`✓ ${done} checks of cuts, lengths, guests and numbers on their words; the writing read in ${frames} drawings`);
