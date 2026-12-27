// node films/goat-bill/count-check.mjs : draws the film ten times a second (without a browser) and counts the butter packets in the drawing itself.
import fs from 'node:fs'; import path from 'node:path'; import {spawnSync} from 'node:child_process'; import {fileURLToPath} from 'node:url'; import {build} from 'esbuild';
const DIR = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(DIR, '../..'), out = path.join(DIR, 'work/count.cjs');
fs.mkdirSync(path.join(DIR, 'work'), {recursive: true});
await build({bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic', outfile: out, logLevel: 'error', nodePaths: [path.join(ROOT, 'node_modules')], alias: {'@kit': path.join(ROOT, 'src/kit/index.ts'), '@film': DIR},
  stdin: {resolveDir: ROOT, loader: 'tsx', contents: `
import React from 'react'; import {renderToStaticMarkup as R} from 'react-dom/server'; import {SHOTS} from '@film/scenes'; import {wd, L, LE} from '@kit'; import timing from '@film/data/timing.json';
const bad = []; const no = (t, m) => { if (bad.length < 40) bad.push(t.toFixed(2) + ' s: ' + m); };
/** what one shot shows: packets in each tray, pretend packets, and every word */
const look = (t) => { let k = 0; SHOTS.forEach((s, j) => { if (t >= s.a) k = j; }); const C = SHOTS[k].C, html = R(<svg><C t={t} /></svg>).replace(/<(mask|clipPath|defs)[^]*?<\\/\\1>/g, '');
  const trays = {}, words = []; for (const m of html.matchAll(/data-pk="([^"]*)"/g)) trays[m[1]] = (trays[m[1]] || 0) + 1;
  const st = []; let hide = 0, wait = ''; for (const x of html.matchAll(/<(\\/?)([\\w-]+)([^>]*?)(\\/?)>|([^<]+)/g)) { if (x[5]) { if (!hide) words.push(x[5]); continue; } if (x[1]) { st.pop(); if (st.length < hide) hide = 0; continue; } const w = x[3].match(/data-word="([^"]*)"/); if (!x[4]) { st.push(1); if (w && !hide) { wait = w[1]; hide = st.length; } if (hide && wait && x[2] === 'text') { words.push(wait); wait = ''; } } }
  return {shot: k, trays, ghosts: (html.match(/data-ghost="1"/g) || []).length, words, html}; };
const EXPLORE = ${process.argv[2] === 'list'};
if (EXPLORE) { let was = ''; const rows = []; for (let t = 0; t < timing.length; t += .1) { const q = look(t), s = JSON.stringify([q.shot, q.trays, q.ghosts, q.words.join('|')]); if (s !== was) rows.push(t.toFixed(1) + ' ' + s); was = s; } console.log(rows.join('\\n')); process.exit(0); }
let frames = 0, trays = 0;
for (let f = 0; f < timing.length * 10; f++) { const t = f / 10, q = look(t); frames++;
  for (const [k, n] of Object.entries(q.trays)) { trays++; const want = k === 'four' ? 76 : 90; if (n !== want) no(t, n + ' packets in the tray "' + k + '", it should be ' + want); }
  for (const w of q.words) { const e = w.replace(/−/g, '-').replace(/×/g, '*').match(/([\\d *+-]+)= ?(\\d+)$/); if (e && e[1].trim() && Function('return ' + e[1])() !== +e[2]) no(t, 'wrong sum: ' + w); } }
const parts = (t) => look(t).html.split('data-part="').slice(1).map((h) => (h.match(/data-pk=/g) || []).length).join(' ');
const is = (t, got, want, what) => { if (String(got) !== String(want)) no(t, what + ': ' + got + ', it should be ' + want); };
is(LE(5), look(wd(5,'hundred')).ghosts, 10, 'pretend packets when twenty rows are shown'); is(wd(7,'pretend'), look(wd(7,'pretend')).ghosts, 10, 'pretend packets that Noor points at'); is(wd(14,'twenties'), look(wd(14,'twenties')).ghosts, 4, 'pretend packets, one for each of four rows'); is(wd(14,'Seventy-six'), look(wd(14,'Seventy-six')+.5).ghosts, 0, 'pretend packets left at seventy-six');
is(wd(8,'fifty',1), parts(wd(8,'fifty',1)+.3), '50 40', 'the two parts after ten rows'); is(wd(9,'forty'), parts(wd(9,'forty')+.3), '50 40', 'the two parts at forty'); is(wd(10,'side',2), parts(wd(10,'side',2)+.5), '45 45', 'the two halves side by side');
is(wd(8,'fifty-eight'), look(wd(8,'fifty-eight')).words.includes('58'), true, 'the 58 of the hiccup is up');
// a number is there soon after its word, and not before it
const has = (t, v) => look(t).words.filter((x) => x === v).length;
const list = [[2,'eighteen',1,'18',1.4],[2,'five',1,'5',.3],[2,'five',2,'5',.2],[2,'Hic',1,'18',.3],[3,'ten',1,'10',.2],[3,'eight',1,'8',.2],[3,'fifty',1,'50',.2],[3,'eight',2,'8',.2],[3,'Fifty-eight',1,'= 58',.4],[3,'fifty-eight',2,'58',.6],[5,'twenty',1,'20 rows',.4],[5,'hundred',1,'100',.2],[5,'flame',1,'100',.5],[7,'ten',1,'10',.2],[7,'ten',2,'− 10',.2],[7,'Ninety',1,'= 90',.2],[8,'ten',1,'10 rows',.4],[8,'fifty',1,'50',.2],[8,'eight',2,'8 rows of 5',.6],[9,'forty',1,'40',.2],[9,'Fifty',1,'50',.2],[9,'forty',2,'+ 40',.2],[9,'ninety',1,'= 90',.2],[9,'thirty-two',1,'32',.2],[10,'rows',1,'9 rows',.4],[10,'packets',1,'10 in a row',.3],[10,'tens',1,'9 × 10',.5],[10,'Ninety',1,'90',.2],[11,'answer',1,'90',.4],[11,'once',1,'90',.3],[12,'ninety',1,'90',.4],[13,'nineteen',1,'4 × 19',.4],[14,'twenty',1,'20 in a row',.5],[14,'eighty',1,'80',.2],[14,'one',1,'− 4',.2],[14,'Seventy-six',1,'= 76',.2],[15,'Ninety',1,'90',.3],[16,'Hic',1,'90',.3]];
for (const [l, w, n, v, late] of list) { const a = wd(l, w, n); if (!has(a + late, v)) no(a, 'the number ' + v + ' is missing at "' + w + '" of line ' + l); if (has(a + late, v) <= has(a - .6, v) && !(l === 5 && w === 'hundred')) no(a, v + ' is there too early, before "' + w + '" of line ' + l); }
console.log(JSON.stringify({frames, trays, n: list.length, bad}));
`}});
const r = spawnSync(process.execPath, [out], {encoding: 'utf8', maxBuffer: 1e8, env: {...process.env, NODE_ENV: 'production'}}); fs.rmSync(out, {force: true});
if (r.status) { console.log(r.stderr.slice(-1500)); process.exit(1); }
if (process.argv[2] === 'list') { console.log(r.stdout); process.exit(0); }
const {frames, trays, n, bad} = JSON.parse(r.stdout.trim().split('\n').at(-1));
bad.forEach((b) => console.log('✗ ' + b)); if (bad.length) process.exit(1);
console.log(`✓ ${frames} drawings, ${trays} trays counted: 90 packets in Farah's tray (76 in the four rows of nineteen) every time; pretend packets 10 and 4; ${n + 1} numbers on their words`);
