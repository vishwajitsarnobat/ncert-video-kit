// Proves the numbers of this film: node films/panda-lift/count-check.mjs
// 20 times a second it draws every scene and compares the brass wheel with the guests really drawn in the lift,
// checks the wheel against the table in brief.md, and checks that every flag comes on its spoken word and that the sums are right.
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {build} from 'esbuild';

const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.join(HERE, '../..'), out = path.join(HERE, 'work/check/count.cjs');
fs.mkdirSync(path.dirname(out), {recursive: true});
await build({
  stdin: {resolveDir: ROOT, loader: 'tsx', contents: `import React from 'react';import {renderToStaticMarkup as R} from 'react-dom/server';import {START} from './src/Film';import {SCENES} from '@film/scenes';import timing from '@film/data/timing.json';
    export {START, timing};export const draw=(i,t)=>{const C=SCENES[i].C;return R(<svg><C t={t}/></svg>)};`},
  bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic', outfile: out, logLevel: 'error',
  alias: {'@kit': path.join(ROOT, 'src/kit/index.ts'), '@film': HERE}, nodePaths: [path.join(ROOT, 'node_modules')],
});
process.env.NODE_ENV = 'production';
const {START, timing, draw} = createRequire(import.meta.url)(out);
const wd = (l, w, n = 1) => timing.words.filter((q) => q[0] === l && q[1].toLowerCase().replace(/[^a-z']/g, '') === w.toLowerCase())[n - 1][2];
const bad = new Set(), seen = {}, wheel = {}, words = {}, last = {}, starts = {};
const say = (t, m) => bad.add(`${t.toFixed(2)} s: ${m}`);
let looks = 0;
for (let f = 0; f < timing.length * 20; f++) {
  const t = f / 20; let i = 0; START.forEach((s, k) => { if (t >= s) i = k; });
  const parts = draw(i, t).split(/(?=<clipPath id="ph\d">)/);
  parts.forEach((h, k) => {
    const guests = [...h.matchAll(/data-in="(\w+)"/g)].map((m) => m[1]), n = h.match(/data-wheel="([^"]+)"/)?.[1];
    if (n === undefined) return; // no lift in this picture
    looks++;
    if (new Set(guests).size !== guests.length) say(t, 'a guest is drawn twice');
    if (n === '?') { if (i !== 9 && !(i === 10 && t < wd(10, 'Two') + 0.35)) say(t, 'the wheel is hidden in line ' + i); }
    else if (+n !== guests.length) say(t, `the wheel says ${n}, but ${guests.length} guests are in (${guests})`);
    if (!k) { (wheel[i] ??= []); if (wheel[i].at(-1) !== n) wheel[i].push(n); }
  });
  for (const m of parts[0].matchAll(/data-word="([^"]+)"/g)) { const id = i + ':' + m[1]; (words[id] ??= [t, t])[1] = t; }
  for (const id of new Set([...parts[0].matchAll(/data-word="([^"]+)"/g)].map((m) => i + ':' + m[1]))) { if (!(last[id] >= f - 1)) (starts[id] ??= []).push(t); last[id] = f; }
  const now = [...parts[0].matchAll(/data-word="([^"]+)"/g)].map((m) => m[1]).join(' ');
  if (i !== 11 && now) (seen[i] ??= new Set()).add(now);
}
// the wheel at the end of every line, from the table in brief.md
const TABLE = ['0', '0', '3', '5', '6', '6', '7', '7', '5', '?', '2', '2', '0'];
TABLE.forEach((n, i) => { if (wheel[i]?.at(-1) !== n) bad.add(`line ${i}: the wheel ends at ${wheel[i]?.at(-1)}, the brief says ${n}`); });
// every sum, and the moment each flag comes up
const SUMS = {3: '3 + 2 = 5', 4: '5 + 1 = 6', 6: '6 + 1 = 7', 8: '7 − 2 = 5', 10: '5 − 3 = 2'};
for (const [i, s] of Object.entries(SUMS)) {
  const [a, o, b, , c] = s.split(' '); if ((o === '+' ? +a + +b : +a - +b) !== +c) bad.add('wrong sum: ' + s);
  if (![...(seen[i] ?? [])].includes(s)) bad.add(`line ${i}: "${s}" is never complete on screen (${[...(seen[i] ?? [])].join(' | ')})`);
}
const ON = {'3:3': wd(3, 'Three'), '3:+': wd(3, 'and'), '3:2': wd(3, 'two', 2), '3:=': wd(3, 'make'), '3:5': wd(3, 'five'), '4:5': wd(4, 'Five'), '4:1': wd(4, 'one', 3), '4:6': wd(4, 'six'), '6:6': wd(6, 'Six'), '6:1': wd(6, 'one', 3), '6:7': wd(6, 'seven'),
  '8:7': wd(8, 'Seven'), '8:−': wd(8, 'take'), '8:2': wd(8, 'two', 2), '8:5': wd(8, 'Five'), '9:5': wd(9, 'Five'), '9:− 3': wd(9, 'three', 2), '9:= ?': wd(9, 'How'), '10:= 2': wd(10, 'Two'), '11:+': wd(11, 'Add'), '11:−': wd(11, 'Take')};
for (const [id, a] of Object.entries(ON)) { const w = words[id]; if (!w) bad.add(`${id} never comes`); else if (!starts[id].some((s) => s >= a - 0.001 && s <= a + 0.2)) bad.add(`${id} comes at ${starts[id]}, the word is at ${a}`); }
if (words['9:= 2']) bad.add('the answer is shown before line 10');
console.log(`${looks} lifts looked at`); Object.entries(wheel).forEach(([i, w]) => console.log(`line ${i}: wheel ${w.join(' > ')}`));
Object.entries(words).forEach(([k, [a, b]]) => console.log(`  ${k.padEnd(8)} ${a.toFixed(2)} - ${b.toFixed(2)} s`));
fs.rmSync(out, {force: true});
if (bad.size) { console.log('NOT RIGHT:\n' + [...bad].slice(0, 30).join('\n')); process.exit(1); }
console.log('Every number is right at its word.');
