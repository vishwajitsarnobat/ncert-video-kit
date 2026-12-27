// node films/hurry-rabbit/count-check.mjs : draws the film without a browser and counts suns, squares, rows, minutes and labels in the drawing itself, each at its spoken word.
import fs from 'node:fs'; import path from 'node:path'; import {spawnSync} from 'node:child_process'; import {fileURLToPath} from 'node:url'; import {build} from 'esbuild';
const DIR = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(DIR, '../..'), out = path.join(DIR, 'work/count.cjs');
fs.mkdirSync(path.join(DIR, 'work'), {recursive: true});
await build({bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic', outfile: out, logLevel: 'error', nodePaths: [path.join(ROOT, 'node_modules')], alias: {'@kit': path.join(ROOT, 'src/kit/index.ts'), '@film': DIR},
  stdin: {resolveDir: ROOT, loader: 'tsx', contents: `
import React from 'react'; import {renderToStaticMarkup as R} from 'react-dom/server'; import {START} from './src/Film'; import {SCENES} from '@film/scenes'; import {bathMinutes, eatMinutes, sunrises, hops, weekDays, monthRows} from '@film/numbers'; import {wd, L, LE} from '@kit'; import timing from '@film/data/timing.json';
const bad = []; let checks = 0; const eq = (t, what, got, want) => { checks++; if (got !== want) bad.push(t.toFixed(2) + ' s: ' + what + ' is ' + got + ', the brief says ' + want); };
const html = (t) => { let k = 0; START.forEach((s, j) => { if (t >= s) k = j; }); const C = SCENES[k].C; return R(<svg><C t={t} /></svg>); };
/** the squares that are coloured (one list for each calendar in the picture), the suns over the seed, and all writing */
const look = (t) => { const h = html(t), sq = [...h.matchAll(/data-square="(\\d+)" data-on="(\\d)"/g)].map((m) => [+m[1], +m[2]]), pages = []; for (const q of sq) { if (q[0] === 1) pages.push([]); pages.at(-1).push(q); }
  const words = [...h.matchAll(/data-word="([^"]*)"(.*?)<\\/g>/g)].filter((m) => m[2].includes('<text')).map((m) => m[1]), plain = [...h.matchAll(/<text[^>]*>([^<]+)<\\/text>/g)].map((m) => m[1]);
  return {on: pages.map((p) => p.filter((q) => q[1]).length), days: pages.map((p) => p.length), order: pages.every((p) => p.filter((q) => q[1]).every((q, i) => q[0] === i + 1)), suns: (h.match(/data-sun=/g) || []).length, words, plain}; };
// line 2: ten minutes, ten small marks of the long hand
eq(wd(2,'Splish'), 'the bath clock', Math.round(bathMinutes(wd(2,'Splish'))), 0); eq(L(3), 'the bath clock', Math.round(bathMinutes(wd(2,'Ready'))), 10);
// line 4: one sun for each number, on its word
['One','two','three','four','five'].forEach((w, i) => { const a = wd(4, w); eq(a - .3, 'suns before "' + w + '"', look(a - .3).suns, i); eq(a + .08, 'suns on "' + w + '"', look(a + .08).suns, i + 1); eq(a + .08, 'sunrises', sunrises(a + .08), i + 1); });
// line 7: one square is one day, seven days are one week
eq(wd(7,'day'), 'squares on "day"', look(wd(7,'day')).on[0], 1); eq(wd(7,'week'), 'squares on "week"', look(wd(7,'week')).on[0], 7);
// line 8: three rows of seven hops
[['One',1,'weeks',1,7],['Two',1,'weeks',2,14],['Three',2,'weeks',3,21]].forEach(([w, n, , , v]) => { const end = v === 7 ? wd(8,'One') + .15 : v === 14 ? wd(8,'weeks',2) + .35 : wd(8,'weeks',3) + .45; eq(end, 'hops after row ' + v / 7, hops(end), v); });
for (const [t, v] of [[wd(8,'One') + .16, 7], [wd(8,'weeks',2) + .33, 14], [wd(8,'Pull') - .34, 21]]) eq(t, 'coloured squares', look(t).on[0], v);
for (let t = wd(8,'Hop'), last = -1; t < wd(8,'Pull') - .3; t += 1/60) { const n = hops(t); if (n < last || n > last + 1 && last >= 0) bad.push(t.toFixed(2) + ' s: he jumps over a square'); last = n; }
// line 9: a month is about four rows, 28 of 30 squares; then three pages
eq(wd(9,'weeks'), 'rows of the month', monthRows(wd(9,'weeks')), 4); { const p = look(wd(9,'weeks')); eq(wd(9,'weeks'), 'coloured squares', p.on[0], 28); eq(wd(9,'weeks'), 'days on the page', p.days[0], 30); }
eq(wd(9,'Jaldi') - .15, 'pages on the wall', look(wd(9,'Jaldi') - .15).on.length, 3); eq(wd(14,'months') + .1, 'pages over the carrot', look(wd(14,'months') + .1).on.length, 3);
// line 14: three minutes on the clock
eq(wd(14,'Three',2) - .1, 'the eating clock', Math.round(eatMinutes(wd(14,'Three',2) - .1)), 0); eq(wd(14,'Then'), 'the eating clock', Math.round(eatMinutes(wd(14,'Then') - .15)), 3);
// squares are always filled from 1 on, without a gap
for (let t = L(7); t < LE(9); t += .1) { checks++; const p = look(t); if (!p.order) bad.push(t.toFixed(2) + ' s: the coloured squares have a gap'); }
// every piece of writing arrives with its word, not before
const all = (t) => { const p = look(t); return ' ' + [...p.words, ...p.plain].join(' ') + ' '; };
for (const [l, w, n, v, by] of [[1,'Jaldi',1,'Jaldi',.5],[1,'hurry',1,'hurry',.5],[2,'minutes',1,'minutes',.3],[2,'ten',1,'10 minutes',.5],[3,'hours',1,'hours',.3],[4,'days',1,'days',.3],[7,'day',1,'1 day',.4],[7,'days',1,'days',.4],[7,'week',1,'week',.4],[8,'weeks',1,'weeks',.3],[8,'One',1,'1 week',.4],[8,'Two',1,'2 weeks',.4],[8,'Three',2,'3 weeks',.4],[9,'months',1,'months',.3],[9,'month',1,'month',.4],[9,'about',1,'about 4 weeks',.4],[11,'months',1,'months?',.5],[14,'minutes',1,'3 minutes',.4],[14,'years',1,'years',.2]]) { const a = wd(l, w, n), lead = v === '1 day' || v === 'week' ? .8 : .4, num = (t) => all(t).split(' ' + v + ' ').length - 1; checks++; if (num(a - lead) > (l === 8 && w === 'One' ? 1 : 0)) bad.push((a - lead).toFixed(2) + ' s: "' + v + '" is there before its word'); if (num(a + by) <= num(a - lead)) bad.push((a + by).toFixed(2) + ' s: "' + v + '" is missing on "' + w + '" of line ' + l); }
// the last card stands long enough
const end = timing.length - .05, full = all(end); for (const w of ['minutes','hours','days','weeks','months','7','=']) { checks++; if (!full.includes(' ' + w + ' ')) bad.push('the last card has no "' + w + '"'); }
let from = end; while (['minutes','hours','months','week'].every((w) => all(from).includes(' ' + w + ' '))) from -= .05; const hold = timing.length - from; checks++; if (hold < 4.5) bad.push('the last card stands only ' + hold.toFixed(1) + ' s');
console.log(JSON.stringify({checks, bad, hold}));`}});
const r = spawnSync(process.execPath, [out], {encoding: 'utf8', maxBuffer: 1e8, env: {...process.env, NODE_ENV: 'production'}});
if (r.status) { console.log(r.stderr.slice(-1500)); process.exit(1); }
const {checks, bad, hold} = JSON.parse(r.stdout.trim().split('\n').at(-1));
bad.forEach((b) => console.log('✗ ' + b)); if (bad.length) process.exit(1);
console.log(`✓ ${checks} counts: 10 minutes, 5 suns, 7 days, 21 hops in 3 rows, 28 squares in 4 rows, 3 pages, 3 minutes, and every word on time; the last card stands ${hold.toFixed(1)} s`);
