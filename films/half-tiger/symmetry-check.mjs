// node films/half-tiger/symmetry-check.mjs : draws the film (without a browser) and proves the numbers, mirrors, copies and folds in brief.md.
import fs from 'node:fs'; import path from 'node:path'; import {spawnSync} from 'node:child_process'; import {fileURLToPath} from 'node:url'; import {build} from 'esbuild';
const DIR = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(DIR, '../..'), out = path.join(DIR, 'work/check.cjs');
fs.mkdirSync(path.join(DIR, 'work'), {recursive: true});
await build({bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic', outfile: out, logLevel: 'error', nodePaths: [path.join(ROOT, 'node_modules')], alias: {'@kit': path.join(ROOT, 'src/kit/index.ts'), '@film': DIR},
  stdin: {resolveDir: ROOT, loader: 'tsx', contents: `
import React from 'react'; import {renderToStaticMarkup as R} from 'react-dom/server'; import {START} from './src/Film'; import {SCENES} from '@film/scenes'; import {turnOver, tri} from '@film/cast'; import {wd, L, LE} from '@kit';
let n = 0; const bad = [], ok = (c, m) => { n++; if (!c) bad.push(m); };
const at = (t) => { let k = 0; START.forEach((s, j) => { if (t >= s) k = j; }); const C = SCENES[k].C; return R(<svg><C t={t} /></svg>); };
const words = (t) => [...at(t).matchAll(/<text[^>]*>([^<]*)<\\/text>/g)].map((m) => m[1]);
const count = (t, w) => words(t).filter((x) => x === w).length;
// the mirror: a point at x is shown at 2m - x, so its picture is moved by 2m and turned over
const mirror = (t) => { const q = at(t).match(/translate\\((-?[\\d.e-]+) (-?[\\d.e-]+)\\) scale\\(-1 1\\)/g)?.filter((s) => !s.startsWith('translate(0 0)')); return q?.length ? parseFloat(q[0].slice(10)) / 2 : null; };
const m = (t, want, what) => { const g = mirror(t); ok(g !== null ? Math.abs(g - want) < .02 : want === 0, what + ': the mirror stands at ' + g + ', not at ' + want); };
m(wd(5, 'noses'), 3, 'torn edge'); m(wd(5, 'eye', 2), -4, 'on the eye'); m(wd(5, 'nose'), -4, 'no nose');
let was = -4; for (let t = wd(6, 'mirror') + .1; t < L(7) - .55; t += .1) { const g = mirror(t); ok(g > was && g < 0, 'the mirror goes backwards or arrives early at ' + t.toFixed(1)); was = g; }
ok(was > -.25, 'the mirror has not nearly arrived when the pause ends: ' + was);
// the slid copy is moved 13 steps and never turned
ok(at(wd(3, 'noses')).includes('translate(13 0) rotate(0 -3 9)') || /translate\\(13 0\\) rotate\\(-?0 -3 9\\)/.test(at(wd(3, 'noses'))), 'the slid copy is not 13 steps across');
// steps: tiles 1 and 2 and the words, each on its word
for (const [w, k, after, one, two, txt] of [['two', 1, .2, 1, 0, 0], ['steps', 1, .32, 1, 1, 1], ['partner', 1, .75, 2, 2, 2]]) { const t = wd(9, w, k) + after; ok(count(t, '1') === one && count(t, '2') === two && count(t, '2 steps') === txt, 'line 9 "' + w + '": ' + words(t).join(' | ')); }
ok(count(wd(9, 'two') - .1, '1') === 0, 'a tile is there too early'); ok(count(wd(9, 'partner') - .1, '2 steps') === 1, 'the partner is measured too early');
ok(/translate\\(-0.5 -9.5\\)/.test(at(wd(9, 'side'))) && /translate\\(1.5 -9.5\\)/.test(at(wd(9, 'side'))), 'the tiles are not one step wide from the line');
// words on their moments
ok(count(wd(8, 'symmetry') + .4, 'line of symmetry') === 1 && count(L(8) + .1, 'line of symmetry') === 0, 'the tape'); ok(count(LE(11), 'line of symmetry?') > 0 && count(wd(11, 'corner'), 'line of symmetry?') === 0, 'the ribbon'); ok(count(wd(12, 'No') + .3, 'line of symmetry?') === 0, 'the ribbon stays after "No!"');
// the flag, 6 by 4: the folded corners as in the brief, both outside the flag; the two halves are equal
const [x, y] = turnOver(6, 0, -1), [p, q] = turnOver(0, 4, -1); ok(x.toFixed(2) === '2.31' && y.toFixed(2) === '5.54' && y > 4, 'corner (6, 0) lands at ' + [x, y]); ok(p.toFixed(2) === '3.69' && q.toFixed(2) === '-1.54' && q < 0, 'corner (0, 4) lands at ' + [p, q]);
ok(at(wd(12, 'corners')).includes(tri([[0, 0], [6, 0], [6, 4]], -1)), 'the fold on the screen is not the exact reflection');
console.log(JSON.stringify({n, bad}));`}});
const r = spawnSync(process.execPath, [out], {encoding: 'utf8', maxBuffer: 1e8, env: {...process.env, NODE_ENV: 'production'}}); fs.rmSync(out, {force: true});
if (r.status) { console.log(r.stderr.slice(-1500)); process.exit(1); }
const {n, bad} = JSON.parse(r.stdout.trim().split('\n').at(-1));
bad.forEach((b) => console.log('✗ ' + b)); if (bad.length) process.exit(1);
console.log(`✓ ${n} checks: mirrors, slid copy, steps, words and the flag's fold agree with brief.md`);
