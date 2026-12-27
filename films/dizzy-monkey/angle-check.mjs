// node films/dizzy-monkey/angle-check.mjs : draws the film without a browser and checks every number and word on screen against the brief:
// it must arrive on its spoken word, be spelled as in the brief, and the lid, the arrow and the 16 by 9 screen must stand at that angle.
import fs from 'node:fs'; import path from 'node:path'; import {spawnSync} from 'node:child_process'; import {fileURLToPath} from 'node:url'; import {build} from 'esbuild';
const DIR = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(DIR, '../..'), out = path.join(DIR, 'work/angles.cjs');
fs.mkdirSync(path.join(DIR, 'work'), {recursive: true});
await build({bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic', outfile: out, logLevel: 'error', nodePaths: [path.join(ROOT, 'node_modules')], alias: {'@kit': path.join(ROOT, 'src/kit/index.ts'), '@film': DIR},
  stdin: {resolveDir: ROOT, loader: 'tsx', contents: `
import React from 'react'; import {renderToStaticMarkup as R} from 'react-dom/server'; import {START} from './src/Film'; import {SCENES} from '@film/scenes'; import {wd, L, LE} from '@kit'; import timing from '@film/data/timing.json';
const bad = []; let done = 0; const ok = (c, t, m) => { done++; if (!c) bad.push(t.toFixed(2) + ' s: ' + m); };
const draw = (t) => { let k = 0; START.forEach((s, j) => { if (t >= s) k = j; }); const C = SCENES[k].C; return R(<svg><C t={t} /></svg>); };
/** everything the drawing says about itself: the words, data-lit (the lit tile), data-lid (which side, which angle), data-turn (arrow), data-sheet, data-ring */
const all = (h, n) => n === 'word' ? [...h.matchAll(/<text[^>]*>([^<]*)<.text>/g)].map((m) => m[1]) : [...h.matchAll(new RegExp('data-' + n + '="([^"]*)"', 'g'))].map((m) => m[1]);
const say = (t, w, m) => ok(all(draw(t), 'word').includes(w), t, '"' + w + '" is not on the screen ' + (m || ''));
const not = (t, w, m) => ok(!all(draw(t), 'word').includes(w), t, '"' + w + '" is on the screen too early or too late ' + (m || ''));
const lit = (t, w) => { const l = all(draw(t), 'lit'); ok(l.join() === w, t, 'lit tiles: ' + l.join() + ', should be ' + w); };
const lid = (t, side, a) => { const l = all(draw(t), 'lid').map((x) => x.split(' ')).filter((x) => x[0] === side && Math.abs(((+x[1] - a) % 360 + 540) % 360 - 180) < 1); ok(l.length > 0, t, 'no ' + side + ' lid at ' + a + ' degrees: ' + all(draw(t), 'lid').join(' | ')); };
const ring = (t, n) => { const r = all(draw(t), 'ring'); ok(r[0] === String(n), t, 'the swim ring says ' + r[0] + ', should be ' + n); };
const sheet = (t, a) => { const r = all(draw(t), 'sheet').map(Number); ok(Math.abs(r[0] - a) < 1.5, t, 'the screen stands at ' + r[0] + ', should be ' + a); };
const W = (l, w, n = 1) => wd(l, w, n), e = 0.35;
// line 3: a quarter turn
lid(W(3,'A')-.2, 'yellow', 0); lit(W(3,'Ninety')+e, '90'); lid(W(3,'Clunk!')+.02, 'yellow', 90); lit(W(3,'Clunk!')+e, '90');
// line 4: 180, 270, 360 on the three clunks
[[1,180,'180'],[2,270,'270'],[3,360,'0']].forEach(([n, a, l]) => { const c = W(4,'Clunk!',n); lid(c, 'yellow', a); lit(c+.25, l); });
for (const x of ['0°','90°','180°','270°']) say(W(4,'Half'), x); not(W(4,'Clunk!',3)-.1, '360°'); say(W(4,'Clunk!',3)+e, '360°');
// line 5: the words, the smallest angle, the count, the order
not(W(5,'rotational')-.3, 'rotational symmetry'); say(W(5,'symmetry.')+.1, 'rotational symmetry'); lit(W(5,'ninety')+.1, '90');
[W(5,'four'), W(5,'times'), W(5,'in'), W(5,'turn',2)].forEach((t, i) => { ring(t-.03, i); ring(t+.03, i+1); const q = all(draw(t+.02), 'turn').map(Number); ok(q.some((x) => Math.abs(x - 90*(i+1)) < 2), t, 'the arrow is at ' + q); });
not(W(5,'order')-.15, 'order'); say(W(5,'order')+e, 'order'); ring(LE(5)-.1, 4); say(LE(5)-.1, '360°');
// line 6: 45 degrees, and it does not fit
not(W(6,'forty-five')-.2, '45°'); say(W(6,'forty-five')+e, '45°'); lid(W(6,'forty-five')+.2, 'yellow', 45);
// lines 7, 8, 11: turned over once in the air, then blue side up, and it stands at 90, 180, 270 on the three No
lid(W(7,'Splat!')-.02, 'blue', 0+.02*160); [[1,90],[2,180],[3,270]].forEach(([n, a]) => { const t = W(8,'No.',n); lid(t, 'blue', a); lit(t+.12, String(a)); });
for (const [l, w] of [[8,'looks'],[11,'upside'],[11,'turn'],[11,'bend.']]) ok(all(draw(W(l,w)), 'lid').every((x) => x.startsWith('blue')), W(l,w), 'a yellow lid while it is upside down');
// line 12: the question on the ribbon, gone after "no line of symmetry"
not(W(12,'both')-.2, 'line of symmetry?'); say(W(12,'This'), 'line of symmetry?'); say(W(12,'No.',2), 'line of symmetry?');
// line 13: flipped, yellow, home
ok(all(draw(W(13,'Clunk!')+.05), 'lid').some((x) => x.startsWith('yellow')), W(13,'Clunk!'), 'the lid is not yellow side up');
// lines 14, 15: no answer during the question; quarter no, half yes, full yes, order 2
for (let t = L(14) + 1.5; t < L(15) - .35; t += .25) ok(all(draw(t), 'ring').length === 0 && !all(draw(t), 'word').length, t, 'something is written during the question');
sheet(W(15,'No!')+.4, 90); ring(W(15,'No!'), 0); sheet(W(15,'Yes.'), 180); ring(W(15,'Yes.')+.02, 1); sheet(W(15,'Yes.',2), 360); ring(W(15,'Yes.',2)+.02, 2); say(W(15,'order')+.1, 'order'); ring(W(15,'two.'), 2);
{ const h = draw(W(15,'No!')), m = h.match(/data-sheet="[^"]*" data-w="(\\d+)" data-h="(\\d+)"/); ok(m && Math.abs(m[1]/m[2] - 16/9) < .002, W(15,'No!'), 'the screen is not 16 by 9'); }
// line 17: half a turn, and it stays there
for (const t of [W(17,'The'), W(17,'monkey.'), timing.length-.1]) { const r = all(draw(t), 'screen').map(Number); ok(Math.abs(r[0]-180) < .5, t, 'the picture stands at ' + r[0]); }
// no other words, ever
const fine = new Set(['0°','45°','90°','180°','270°','360°','rotational symmetry','order','1','2','3','4','line of symmetry?']); let frames = 0;
for (let t = 0; t < timing.length; t += .1) { frames++; for (const w of all(draw(t), 'word')) if (!fine.has(w)) ok(false, t, 'a word that is not in the brief: ' + w); }
console.log(JSON.stringify({done, frames, bad}));`}});
const r = spawnSync(process.execPath, [out], {encoding: 'utf8', maxBuffer: 1e8, env: {...process.env, NODE_ENV: 'production'}}); fs.rmSync(out, {force: true});
if (r.status) { console.log(r.stderr.slice(-1500)); process.exit(1); }
const {done, frames, bad} = JSON.parse(r.stdout.trim().split('\n').at(-1));
bad.forEach((b) => console.log('✗ ' + b)); if (bad.length) process.exit(1);
console.log(`✓ ${done} numbers, angles and words are right at their moment; ${frames} drawings hold no other word`);
