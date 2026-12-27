// Draws the film without rendering it and reads what is really on the screen: each number must be right at its spoken word.
// Run: node films/pelican-guess/screen-check.mjs
import assert from 'node:assert';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import {build} from 'esbuild';

const dir = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(dir, '../..');
const out = await build({
  stdin: {resolveDir: root, loader: 'tsx', contents: `import React from 'react';import {renderToStaticMarkup as R} from 'react-dom/server';import {START} from './src/Film';import {SCENES} from '@film/scenes';import {L,LE,wd} from '@kit';import timing from '@film/data/timing.json';
    export const at=(t)=>{let i=0;START.forEach((s,k)=>{if(t>=s)i=k});const C=SCENES[i].C;return R(<svg><C t={t}/></svg>)};export {L,LE,wd,START};export const length=timing.length;`},
  bundle: true, write: false, platform: 'node', format: 'cjs', jsx: 'automatic', logLevel: 'error',
  alias: {'@kit': path.join(root, 'src/kit/index.ts'), '@film': dir}, nodePaths: [path.join(root, 'node_modules')],
});
const mod = {exports: {}};
new Function('module', 'exports', 'require', out.outputFiles[0].text)(mod, mod.exports, createRequire(path.join(root, 'package.json')));
const {at, L, LE, wd, START, length} = mod.exports;

const all = (h, k) => [...h.matchAll(new RegExp(`data-${k}="([^"]*)"`, 'g'))].map((m) => m[1]);
const see = (t) => { const h = at(t), one = (k) => all(h, k)[0]; return {top: one('top'), low: one('low'), seat: one('seat'), slate: one('slate'), beak: one('beak'), counter: one('counter'), boats: all(h, 'boat'), buoys: all(h, 'd'), signs: all(h, 'sign')}; };
const four = (n) => String(n).padStart(4, '0');
const turn = (s) => { const low = [...s].sort().join(''), top = [...low].reverse().join(''); return {top, low, seat: four(top - low)}; };
let n = 0;
const is = (t, want, what) => { const got = see(t); for (const [k, v] of Object.entries(want)) { n++; assert.deepEqual(got[k], v, `${what}, at ${t.toFixed(2)} s: ${k} shows ${got[k]}, it should be ${v}`); } };

// Potli's one number, digit by digit, each on its word
const beak = (line, words) => words.forEach(([w, k], i) => { const q = see(wd(line, w, k) + 0.13).beak ?? ''; n++; assert.ok('6174'.startsWith(q) && q.length > i, `line ${line}, the beak at "${w}" shows ${q}`); });
beak(0, [['Six', 1], ['one', 2], ['seven', 1], ['four', 1]]);
for (const l of [1, 3, 16]) beak(l, [['Six', 1], ['one', 1], ['seven', 1], ['four', 1]]);
is(wd(17, 'faster') + 0.6, {beak: '6174'}, 'line 17, the giant beak');

// the machine: the seats, both rails and the answer
const T = 0.03;
is(wd(3, 'five') + T, {seat: '8935', slate: undefined}, 'the first four digits');
is(wd(3, 'thousand') + 0.3, {slate: '9000'}, "Sahil's guess");
const round = (from, when, what) => { is(when, {top: turn(from).top, low: turn(from).low, seat: turn(from).seat}, what); return turn(from).seat; };
is(wd(4, 'three') + T, {top: '9853', low: undefined}, 'biggest');
is(wd(4, 'nine', 2) + T, {top: '9853', low: '3589'}, 'smallest');
let s = round('8935', wd(4, 'four') + T, 'first turn');
assert.equal(s, '6264');
s = round(s, wd(5, 'six') + T, 'second turn');
assert.equal(s, '4176');
s = round(s, wd(5, 'four', 2) + T, 'third turn');
assert.equal(s, '6174');
s = round(s, wd(5, 'four', 3) + T, 'fourth turn');
assert.equal(s, '6174');
is(wd(6, 'thousand') + 0.3, {top: '7641', low: '1467', seat: '6174', slate: '9000'}, 'the guess is wrong');
is(wd(8, 'five') + T, {seat: '1135'}, "Pihu's four digits");
is(wd(8, 'hundred') + 0.4, {slate: '100', seat: '1135'}, "Pihu's guess");
is(wd(9, 'seven') + T, {top: '5311', low: '1135'}, "Pihu's first turn");
is(wd(9, 'six') + T, {seat: '4176'}, "Pihu's first answer");
s = '4176';
s = round(s, wd(9, 'four', 2) + T, "Pihu's second turn");
assert.equal(s, '6174');

// inside the machine
is(wd(11, "Potli's") + 0.5, {buoys: [...'6174']}, 'his own number');
is(wd(11, 'four', 3) + T, {buoys: [...'76411467', ...'6174'], signs: ['-', '=']}, 'it makes itself');
is(LE(11) - 0.25, {buoys: [...'6174']}, 'it rides back to the start');

// four sevens leave nothing
is(wd(12, 'nothing') - 0.4, {top: '7777', low: '7777'}, 'four sevens');
is(wd(12, 'Hic') - 0.3, {top: '7777', low: '7777', seat: '0000'}, 'nothing left');

// the boats: the slowest needs seven turns, every other sails home in fewer
const chain = ['5200']; while (chain.at(-1) !== '6174') chain.push(turn(chain.at(-1)).seat);
assert.equal(chain.length - 1, 7);
const seen = [];
for (let t = L(13); t < wd(13, 'or') - 0.12; t += 0.05) { const rest = see(t).boats; for (const w of ['2026', '2111', '5355', '4321', '2246', '2358']) rest.splice(rest.indexOf(w), 1); const b = rest[0]; if (b && seen.at(-1) !== b) seen.push(b); }
assert.deepEqual(seen, chain, 'the leading boat'); n++;
is(wd(13, 'zero') + 0.1, {top: '2111', low: '1112', seat: '0999'}, 'the zero keeps its seat');
const tail = see(LE(13) - 0.25); assert.ok(tail.buoys.filter((d) => d === '0').length >= 1, 'the zero is still there'); n++;

// your turn: only the question, and never a hint
for (let t = wd(15, 'nine') + T; t < START[16] - 0.01; t += 0.1) is(t, {seat: '3579', top: undefined, low: undefined, beak: undefined, slate: undefined}, 'the question gives nothing away');
is(wd(16, 'four') + 0.2, {top: '9753', low: '3579', seat: '6174'}, 'the answer');

// the sorry: he counts to 6174 balls and not one more
is(wd(18, 'Boing') + 0.3, {counter: '1'}, 'one ball'); is(wd(18, 'Boing', 2) + 0.3, {counter: '2'}, 'two balls');
for (let t = wd(18, 'seventy-four'); t < wd(18, 'balls') - 0.25; t += 0.1) is(t, {counter: '6174'}, 'all the balls');
let last = 0; for (let t = L(18); t < wd(18, 'balls') - 0.25; t += 0.05) { const c = +see(t).counter; assert.ok(c >= last && c <= 6174); last = c; } n++;

// a number that is wrong anywhere: whatever the whole film shows must be on this list
const ok = new Set(['8935', '9853', '3589', '6264', '6642', '2466', '4176', '7641', '1467', '6174', '1135', '5311', '7777', '0000', '3579', '9753', '2111', '1112', '0999']);
for (let t = 0; t < length; t += 0.1) { const q = see(t); for (const k of ['top', 'low', 'seat']) if (q[k]) { assert.ok(ok.has(q[k]), `${q[k]} at ${t.toFixed(1)} s`); n++; } if (q.top && q.low) assert.equal(q.low, turn(q.top).low); if (q.beak) assert.ok('6174'.startsWith(q.beak)); }
console.log(`${n} numbers read from the screen, every one right at its word.`);
