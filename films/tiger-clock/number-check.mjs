// node films/tiger-clock/number-check.mjs : draws the film ten times a second (without a browser) and checks every minute, mark, wheel and appearance in the drawing itself.
import fs from 'node:fs'; import path from 'node:path'; import {spawnSync} from 'node:child_process'; import {fileURLToPath} from 'node:url'; import {build} from 'esbuild';
const DIR = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(DIR, '../..'), out = path.join(DIR, 'work/number.cjs');
fs.mkdirSync(path.join(DIR, 'work'), {recursive: true});
await build({bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic', outfile: out, logLevel: 'error', nodePaths: [path.join(ROOT, 'node_modules')], alias: {'@kit': path.join(ROOT, 'src/kit/index.ts'), '@film': DIR},
  stdin: {resolveDir: ROOT, loader: 'tsx', contents: `
import React from 'react'; import {renderToStaticMarkup as R} from 'react-dom/server'; import {START} from './src/Film'; import {SCENES} from '@film/scenes'; import {wd, LE} from '@kit'; import timing from '@film/data/timing.json';
const bad = []; const no = (t, m) => { if (bad.length < 40) bad.push(t.toFixed(2) + ' s: ' + m); };
const line = (t) => { let k = 0; START.forEach((s, j) => { if (t >= s) k = j; }); return k; };
const draw = (t) => { const C = SCENES[line(t)].C; return R(<svg><C t={t} /></svg>); };
const all = (h, re) => [...h.matchAll(re)].map((m) => m.slice(1));
// the goat's number at each moment of the story; the tiger is always 6
const goats = (t) => t < wd(10,'changes') ? [8] : t < wd(10,'nine') + .3 ? [8, 9] : t < wd(11,'seven') - .3 ? [9] : t < wd(11,'seven') + .75 ? [9, 7] : t < wd(12,'eleven') - .4 ? [7] : t < wd(12,'eleven') + .75 ? [7, 11] : [11];
let frames = 0, marks = 0, seen = 0;
for (let f = 0; f < timing.length * 10; f++) { const t = f / 10, i = line(t), h = draw(t), G = goats(t), other = i === 14 || i === 15; frames++;
  const mins = all(h, /data-min="([^"]*)"/g).map((q) => q[0]), m = mins.length ? +mins.at(-1) : null;
  // plates: 6 and the goat's number, or 4 and 10
  for (const [p] of all(h, /data-plate="([^"]*)"/g)) if (!(other ? [4, 10] : [6, ...G]).includes(+p)) no(t, 'a plate says ' + p);
  // marks: at true multiples only, at their true place, none left out
  const mk = all(h, /data-mark="(\\w+) (\\d+)" transform="translate\\(([\\d.]+)/g); marks += mk.length;
  for (const [who, n, x] of mk) { if (+x !== 262 + n * 23) no(t, who + ' mark ' + n + ' stands in the wrong place'); if (who === 'tiger' ? n % 6 : !G.some((g) => n % g === 0)) no(t, 'the ' + who + ' has a mark at ' + n); }
  const max = Math.max(0, ...mk.map((q) => +q[1])); if (mk.length) { const g = mk.some((q) => q[0] === 'goat') ? G.find((g) => mk.every((q) => q[0] === 'tiger' || q[1] % g === 0)) : G.at(-1), want = [...Array(max + 1).keys()].filter((q) => q).reduce((s, q) => s + (q % 6 === 0) + (q % g === 0), 0); if (mk.length !== want) no(t, mk.length + ' marks up to ' + max + ', there should be ' + want); }
  // whoever is out on the balcony is there at a multiple of their own number (the curtain call after the show is not an appearance)
  if (!other && m !== null && !(i === 13 && t > wd(13,'The') - .2)) for (const [who, o] of all(h, /data-out="(\\w+)" data-o="([\\d.]+)"/g)) if (+o > .29) { seen++; if (m === 0 || (who === 'tiger' ? m % 6 : !G.some((g) => m % g === 0))) no(t, 'the ' + who + ' is out at minute ' + m); }
  // both together only at 24 (with 8), 18 (with 9), 42 (with 7) and 66 (with 11)
  const outs = new Set(all(h, /data-out="(\\w+)" data-o="([\\d.]+)"/g).filter((q) => +q[1] > .5).map((q) => q[0])); if (outs.size === 2 && !G.some((g) => ({8: 24, 9: 18, 7: 42, 11: 66})[g] === m)) no(t, 'they meet at ' + m);
  // wheels have as many teeth as the number on them
  for (const w of h.split('data-wheel="').slice(1)) { const n = parseInt(w), teeth = all(w, /data-tooth="(\\d+)"/g).length; if (teeth !== n) no(t, 'the wheel of ' + n + ' has ' + teeth + ' teeth'); }
  if (i === 14 && />20</.test(h)) no(t, 'the answer is given away');
}
const words = (t) => { const h = draw(t); return [...all(h, />([^<>]+)</g).map((q) => q[0])]; };
const list = [[1,'sixty',1,'60',.3],[2,'comes',1,'6'],[2,'comes',2,'8'],[3,'eight',1,'6 × 8',.2,1],[3,'forty-eight',1,'= 48',.2,1],[4,'Six',1,'6'],[4,'Eight',1,'8'],[4,'Twelve',1,'12'],[4,'Sixteen',1,'16'],[4,'Eighteen',1,'18'],[7,'Six',2,'6'],[7,'twelve',1,'12'],[7,'eighteen',1,'18'],[7,'twenty-four',1,'24'],[7,'Eight',2,'8'],[7,'sixteen',1,'16'],[7,'twenty-four',2,'24'],[8,'common',1,'common multiple'],[8,'Forty-eight',1,'48',.3],[8,'just',1,'24',.3],[9,'share',1,'2',.3],[9,'before',1,'6 × 8 = 48',.3],[10,'nine',1,'9',.3],[10,'three',1,'3',.3],[10,'eighteen',1,'18',.4],[11,'seven',1,'7',.4],[11,'co-prime',1,'co-prime',.3],[11,'Forty-two',1,'42',.3],[12,'eleven',1,'11',.4],[12,'co-prime',1,'co-prime',.3],[12,'sixty-six',1,'66',.3],[15,'twenty',1,'20',.3],[16,'sixty-six',1,'66',.4]];
for (const [l, w, n, v, plus = .25] of list) { const a = wd(l, w, n); if (!words(a + plus).includes(v)) no(a, v + ' is not there when line ' + l + ' says "' + w + '"'); }
if (!words(LE(16) + 1).includes('Share a factor, meet early.')) no(LE(16), 'no last card');
// the sums themselves
const first = (a, b) => { let k = a; while (k % b) k += a; return k; }; for (const [a, b, c] of [[6,8,24],[6,9,18],[6,7,42],[6,11,66],[4,10,20]]) if (first(a, b) !== c) no(0, a + ' and ' + b);
console.log(JSON.stringify({frames, marks, seen, words: list.length, bad}));`}});
const r = spawnSync(process.execPath, [out], {encoding: 'utf8', maxBuffer: 1e8, env: {...process.env, NODE_ENV: 'production'}}); fs.rmSync(out, {force: true});
if (r.status) { console.log(r.stderr.slice(-1500)); process.exit(1); }
const q = JSON.parse(r.stdout.trim().split('\n').at(-1));
q.bad.forEach((b) => console.log('✗ ' + b)); if (q.bad.length) process.exit(1);
console.log(`✓ ${q.frames} drawings: ${q.marks} marks at true multiples, ${q.seen} appearances at the right minute, ${q.words} numbers and words there when they are spoken`);
