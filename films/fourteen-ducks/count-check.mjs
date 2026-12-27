// node films/fourteen-ducks/count-check.mjs : draws the film ten times a second (without a browser) and counts the ducklings in the drawing itself.
import fs from 'node:fs'; import path from 'node:path'; import {spawnSync} from 'node:child_process'; import {fileURLToPath} from 'node:url'; import {build} from 'esbuild';
const DIR = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(DIR, '../..'), out = path.join(DIR, 'work/count.cjs');
fs.mkdirSync(path.join(DIR, 'work'), {recursive: true});
await build({bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic', outfile: out, logLevel: 'error', nodePaths: [path.join(ROOT, 'node_modules')], alias: {'@kit': path.join(ROOT, 'src/kit/index.ts'), '@film': DIR},
  stdin: {resolveDir: ROOT, loader: 'tsx', contents: `
import React from 'react'; import {renderToStaticMarkup as R} from 'react-dom/server'; import {START} from './src/Film'; import {SCENES} from '@film/scenes'; import {count, shotAt, platform, lake, LANDS} from '@film/roll'; import {wd, L, LE} from '@kit'; import timing from '@film/data/timing.json';
const bad = []; const no = (t, m) => { if (bad.length < 40) bad.push(t.toFixed(2) + ' s: ' + m); };
const mul = (a, b) => [a[0]*b[0]+a[2]*b[1], a[1]*b[0]+a[3]*b[1], a[0]*b[2]+a[2]*b[3], a[1]*b[2]+a[3]*b[3], a[0]*b[4]+a[2]*b[5]+a[4], a[1]*b[4]+a[3]*b[5]+a[5]];
const parse = (s) => { let m = [1,0,0,1,0,0]; for (const [, f, v] of s.matchAll(/(\\w+)\\(([^)]*)\\)/g)) { const n = v.split(/[ ,]+/).map(Number), r = (n[0]||0)*Math.PI/180, c = Math.cos(r), q = Math.sin(r);
  if (f === 'translate') m = mul(m, [1,0,0,1,n[0],n[1]||0]); else if (f === 'scale') m = mul(m, [n[0],0,0,n[1]??n[0],0,0]); else if (f === 'skewX') m = mul(m, [1,0,Math.tan(r),1,0,0]);
  else if (f === 'rotate') { const [x, y] = [n[1]||0, n[2]||0]; m = mul(mul(mul(m, [1,0,0,1,x,y]), [c,q,-q,c,0,0]), [1,0,0,1,-x,-y]); } } return m; };
/** every duckling in the drawing, with the box of its head and body on the screen; and every word (our text kit draws a word letter by letter, inside a group that carries the whole word) */
const look = (html) => { const st = [[1,0,0,1,0,0]], ducks = [], words = []; let hide = 0;
  for (const x of html.matchAll(/<(\\/?)([\\w-]+)([^>]*?)(\\/?)>|([^<]+)/g)) { if (x[5]) { if (!hide) words.push(x[5]); continue; } if (x[1]) { st.pop(); if (st.length < hide) hide = 0; continue; }
    const tr = x[3].match(/ transform="([^"]*)"/), m = tr ? mul(st.at(-1), parse(tr[1])) : st.at(-1), d = x[3].match(/data-duck="(\\d+)"/);
    if (d) { const z = /asleep/.test(x[3]), c = (z ? [[-58,-62],[58,-62],[-58,4],[58,4]] : [[-44,-118],[44,-118],[-44,0],[44,0]]).map(([a, b]) => [m[0]*a+m[2]*b+m[4], m[1]*a+m[3]*b+m[5]]); ducks.push({i: +d[1], z, x0: Math.min(...c.map((q) => q[0])), x1: Math.max(...c.map((q) => q[0])), y0: Math.min(...c.map((q) => q[1])), y1: Math.max(...c.map((q) => q[1]))}); }
    const w = x[3].match(/data-word="([^"]*)"/); if (!x[4]) { st.push(m); if (w && !hide) { words.push(w[1]); hide = st.length; } } } return {ducks, words}; };
const same = (t, want) => { const c = count(t), got = [c.loose, c.red, c.blue, c.hat, c.cushion, c.beside, c.nani].join(' '); if (got !== want) no(t, 'the roll is ' + got + ', the brief says ' + want + ' (loose red blue hat cushions beside nani)'); };
// the brief's table, at every moment it covers: [from, to, loose red blue hat cushions beside nani]
const table = [[0, wd(4,'in')+.4, '13 0 0 1 0 0 0'], [wd(4,'down'), wd(4,'eight')-.01, '6 7 0 1 0 0 0'], [wd(4,'eight'), wd(4,'nine')-.01, '5 8 0 1 0 0 0'], [wd(4,'nine'), wd(4,'ten')-.01, '4 9 0 1 0 0 0'], [wd(4,'ten'), wd(6,'one')-.01, '3 10 0 1 0 0 0'], [wd(6,'one'), wd(6,'two')-.01, '2 10 1 1 0 0 0'], [wd(6,'two'), wd(6,'three')-.01, '1 10 2 1 0 0 0'], [wd(6,'three'), wd(9,'go'), '0 10 3 1 0 0 0'], [wd(9,'sleepy'), wd(10,'will'), '0 10 4 0 0 0 0'], [wd(10,'ten'), wd(10,'hat')+2.4, '0 0 0 0 10 3 1'], [wd(10,'hat')+2.5, timing.length, '0 10 4 0 0 0 0']];
// while children count, everybody is whole, on the screen and not behind somebody else
const counting = [[L(1), L(2) - .35], [wd(3,'five'), LE(4)], [wd(5,'full',2)+.4, L(6)], [wd(6,'three',2), LE(6)], [L(7), wd(7,'is',2)-.15], [L(9)-.3, wd(9,'toot')-.2], [wd(9,'toot')-.1, wd(10,'will')+.15], [wd(10,'ten')+.05, wd(10,'who')-.05], [wd(10,'hat')+2.6, timing.length]];
const drawn = {platform: 14, ride: 0, tea: 1, home: 14, lake: 14, end: 14}; let frames = 0; const closest = {d: 9, t: 0};
for (let t = 0; t < timing.length; t += 1/30) { const c = count(t), sum = Object.values(c).reduce((a, b) => a + b); if (sum !== 14) no(t, sum + ' ducks on the roll'); for (const [a, b, w] of table) if (t >= a && t <= b) same(t, w); }
for (let f = 0; f < timing.length * 10; f++) { const t = f / 10; let k = 0; START.forEach((s, j) => { if (t >= s) k = j; }); const C = SCENES[k].C, {ducks, words} = look(R(<svg><C t={t} /></svg>)), shot = shotAt(t); frames++;
  if (new Set(ducks.map((d) => d.i)).size !== ducks.length) no(t, 'a duck is drawn twice'); if (ducks.length !== drawn[shot]) no(t, ducks.length + ' ducks drawn on the ' + shot + ', it should be ' + drawn[shot]);
  const s = ducks.find((d) => d.i === 13); if (t < L(9) && shot !== 'ride' && !s?.z) no(t, 'the sleeper is not asleep on the hat');
  if (shot === 'tea' && s && (s.x0 < 20 || s.x1 > 1900 || s.y0 < 20 || s.y1 > 1060)) no(t, 'the sleeper is cut off');
  if (counting.some(([a, b]) => t >= a && t <= b)) { for (const d of ducks) if (d.x0 < 0 || d.x1 > 1920 || d.y0 < 0 || d.y1 > 1080) no(t, 'duck ' + d.i + ' is cut off: ' + [d.x0, d.x1, d.y0, d.y1].map(Math.round));
    const still = ducks.filter((d) => !(shot === 'platform' && platform(d.i, t, [0, 0]).p > 0 && platform(d.i, t, [0, 0]).k !== 'red'));
    for (const a of still) for (const b of still) if (a.i < b.i) { const w = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), h = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0), q = w > 0 && h > 0 ? (w * h) / Math.min((a.x1-a.x0)*(a.y1-a.y0), (b.x1-b.x0)*(b.y1-b.y0)) : 0; if (q > .3 && !(t > wd(1,'wait') && t < wd(1,'wait') + 1)) no(t, 'duck ' + a.i + ' and duck ' + b.i + ' cover each other: ' + q.toFixed(2)); } }
}
// each number arrives on its word, not before
const at = (t) => { let k = 0; START.forEach((s, j) => { if (t >= s) k = j; }); const C = SCENES[k].C; return look(R(<svg><C t={t} /></svg>)).words; };
for (const [l, w, n, v] of [[1,'one',1,'1'],[1,'two',1,'2'],[1,'three',1,'3'],[1,'four',1,'4'],[3,'five',1,'5'],[3,'ten',1,'10'],[4,'down',1,'7'],[4,'three',1,'3'],[4,'eight',1,'8'],[4,'nine',1,'9'],[4,'ten',1,'10'],[4,'seven',2,'7'],[4,'three',2,'3'],[4,'ten',2,'10'],[6,'one',1,'1'],[6,'two',1,'2'],[6,'three',1,'3'],[6,'thirteen',1,'13'],[7,'fourteen',1,'14'],[9,'four',1,'4'],[9,'fourteen',1,'14'],[10,'ten',1,'10']]) { const a = wd(l, w, n), num = (t) => at(t).filter((x) => x === v).length; if (num(a + .12) <= num(a - .06)) no(a, 'the number ' + v + ' does not arrive on "' + w + '" of line ' + l); }
console.log(JSON.stringify({frames, bad}));`}});
const r = spawnSync(process.execPath, [out], {encoding: 'utf8', maxBuffer: 1e8, env: {...process.env, NODE_ENV: 'production'}}); fs.rmSync(out, {force: true});
if (r.status) { console.log(r.stderr.slice(-1500)); process.exit(1); }
const {frames, bad} = JSON.parse(r.stdout.trim().split('\n').at(-1));
bad.forEach((b) => console.log('✗ ' + b)); if (bad.length) process.exit(1);
console.log(`✓ fourteen ducklings, none doubled, none missing: ${frames} drawings counted, the roll checked 30 times a second, 22 numbers on their words`);
