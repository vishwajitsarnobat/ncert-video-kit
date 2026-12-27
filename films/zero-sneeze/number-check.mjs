// node films/zero-sneeze/number-check.mjs : draws the film without a browser and reads the numbers and words out of the drawing itself.
import fs from 'node:fs'; import path from 'node:path'; import {spawnSync} from 'node:child_process'; import {fileURLToPath} from 'node:url'; import {build} from 'esbuild';
const DIR = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(DIR, '../..'), out = path.join(DIR, 'work/number.cjs');
fs.mkdirSync(path.join(DIR, 'work'), {recursive: true});
await build({bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic', outfile: out, logLevel: 'error', nodePaths: [path.join(ROOT, 'node_modules')], alias: {'@kit': path.join(ROOT, 'src/kit/index.ts'), '@film': DIR},
  stdin: {resolveDir: ROOT, loader: 'tsx', contents: `
import React from 'react'; import {renderToStaticMarkup as R} from 'react-dom/server'; import {START} from './src/Film'; import {SCENES} from '@film/scenes'; import {wd, L, LE} from '@kit'; import timing from '@film/data/timing.json';
const bad = [], log = []; const no = (t, m) => bad.push(t.toFixed(2) + ' s: ' + m);
const html = (t) => { let k = 0; START.forEach((s, j) => { if (t >= s) k = j; }); const C = SCENES[k].C; return R(<svg><C t={t} /></svg>); };
/** every text that is drawn. Shadows and halos repeat a text, so a text counts once per place */
const texts = (t) => [...html(t).matchAll(/<text[^>]*>([^<]*)<\\/text>/g)].map((m) => m[1]).filter(Boolean);
const has = (t, q) => texts(t).includes(q), n = (t, q) => texts(t).filter((x) => x === q).length;
// 1. each number or word is there just after its spoken word, and was not there just before
const on = [[1, 'Soup', 1, '₹80', .3, -.45], [1, 'Ding', 1, '80', .1, -.3], [2, 'Ding', 1, '80', .1, -.3], [2, 'Ding', 1, '₹80', .3, -.4], [2, 'Ding', 2, '50', .1, -.3], [2, 'economic', 1, 'economic', .4, -.2], [3, 'Zero', 1, '0', .8, 0], [3, 'Zero', 2, '0', .1, -.75],
  [4, 'non-economic', 1, 'non-economic', .5, -.2], [8, 'zero', 1, '0', .1, -.3], [11, 'Zero', 1, '0', .1, -.3], [13, 'earns', 1, 'earns', .2, -.3], [13, 'worth', 1, 'worth', .1, -1.7], [14, 'economic', 1, 'economic', .5, -.2], [14, 'non-economic', 1, 'non-economic', .5, -.3], [16, 'nothing', 1, '0', .1, -.3], [18, 'Zero', 1, '0', .1, -.3], [18, 'Zero', 1, 'Earns zero.', .9, 0], [18, 'Zero', 1, 'Worth a lot.', .9, 0]];
for (const [l, w, k, q, a, b] of on) { const t = wd(l, w, k); if (!has(t + a, q)) no(t + a, '"' + q + '" is missing on "' + w + '" of line ' + l + ': ' + texts(t + a)); if (has(t + b, q)) no(t + b, '"' + q + '" is there before "' + w + '" of line ' + l); }
if (texts(wd(0, 'Zero') + .1).join() !== '0' || texts(wd(0, 'Zero') - .5).length < 4) no(wd(0, 'Zero'), 'the spinning numbers do not stop at 0');
// 2. counts: tags with a zero (shoe 1, slipper 1, then three cans and his own forehead), rails, cards
for (const [t, q, c, m] of [[wd(3, 'Zero') + .9, '0', 1, 'one tag on the shoe'], [wd(3, 'Zero', 2) + .02, '0', 1, 'one tag on the slipper'], [LE(3) + .5, '0', 4, 'three tags on the cans and one on his forehead'], [wd(2, 'activity'), '₹80', 1, 'the soup card'], [wd(2, 'activity'), '₹50', 1, 'the bicycle card'], [LE(4) - 3.2, 'economic', 1, 'the upper rail'], [LE(4) - 3.2, 'non-economic', 1, 'the lower rail'], [LE(14) - .5, 'economic', 1, 'the left rail'], [LE(14) - .5, 'non-economic', 1, 'the right rail'], [timing.length - .1, '0', 1, 'the stitched zero']]) { const g = n(t, q); if (g % c || g < c || g > 3 * c) no(t, m + ': "' + q + '" is drawn ' + g + ' times'); }
// 3. his window is empty when his numbers stop; no words at all while the question is open
for (let t = wd(12, 'stop'); t < LE(12); t += .1) if (texts(t).length) no(t, 'the window is not empty: ' + texts(t));
for (let t = L(15); t < L(16) - .4; t += .1) if (texts(t).length) no(t, 'there is writing during the question: ' + texts(t));
// 3b. the open palm comes in on "Hold", its first coin lands on "hand", and six coins lie in it before the hand goes to the heart
const palm = (t) => html(t).includes('M-122 -44L-262'), lie = (t) => html(t).split('M-37 0V11C').length - 1, hold = wd(15, 'Hold'), hnd = wd(15, 'hand', 1);
if (palm(hold - .25) || !palm(hold + .1)) no(hold, 'the open palm does not come in on "Hold"');
if (lie(hnd - .1) !== 0 || lie(hnd + .1) !== 1) no(hnd, 'the first coin does not land on "hand"');
if (lie(wd(15, 'Hand', 2) - .1) !== 6 || lie(LE(15) + .5) !== 6) no(wd(15, 'Hand', 2), 'there are not six coins in the palm');
// 4. nothing else is ever written
const ok = new Set(['0', '80', '50', '₹80', '₹50', 'economic', 'non-economic', 'earns', 'worth', 'Earns zero.', 'Worth a lot.']); let frames = 0;
for (let t = 0; t < timing.length; t += .1) { frames++; const spin = (t < wd(0, 'Zero') && t > L(0)) || (t > wd(12, 'numbers') - .3 && t < wd(12, 'stop')); for (const q of texts(t)) if (!ok.has(q) && !(spin && /^[0-9]$/.test(q))) no(t, 'unexpected writing: ' + q); }
// 5. both rows of the last card stay for at least 4.5 seconds
let a = timing.length; while (a > 0 && has(a - .02, 'Earns zero.') && has(a - .02, 'Worth a lot.')) a -= .02; const held = timing.length - a - .3; if (held < 4.4) no(a, 'the last card is held for only ' + held.toFixed(2) + ' s');
console.log(JSON.stringify({frames, bad: bad.slice(0, 40), held, on: on.length}));`}});
const r = spawnSync(process.execPath, [out], {encoding: 'utf8', maxBuffer: 1e8, env: {...process.env, NODE_ENV: 'production'}}); fs.rmSync(out, {force: true});
if (r.status) { console.log(r.stderr.slice(-1500)); process.exit(1); }
const {frames, bad, held, on} = JSON.parse(r.stdout.trim().split('\n').at(-1));
bad.forEach((b) => console.log('✗ ' + b)); if (bad.length) process.exit(1);
console.log(`✓ ${on} numbers and words arrive on their spoken word, the tags and rails are counted, ${frames} drawings hold no other writing, the last card stays whole for ${held.toFixed(1)} s`);
