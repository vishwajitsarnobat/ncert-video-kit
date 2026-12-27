// node films/bin-dinner/count-check.mjs : proves the few numbers in this film.
// The lesson has no sums. What is counted: three, two, one (twice), and the clock before "opens at six".
import fs from 'node:fs';
const dir = new URL('.', import.meta.url), read = (f) => fs.readFileSync(new URL(f, dir), 'utf8');
const cast = read('cast.tsx'), scenes = read('scenes.tsx'), words = JSON.parse(read('data/timing.json')).words;
const ok = (yes, what) => { console.log((yes ? 'ok   ' : 'WRONG ') + what); if (!yes) process.exitCode = 1; };
const at = (line, w) => words.find(([l, x]) => l === line && x.toLowerCase().replace(/[^a-z]/g, '') === w)?.[2];
// a hand is a list of angles, one for each finger that is up
for (const [name, n] of [['ONE', 1], ['TWO', 2], ['THREE', 3]]) {
  const m = cast.match(new RegExp(`\\b${name} = \\[([^\\]]*)\\]`));
  ok(m && m[1].split(',').length === n, `the hand ${name} holds up ${n} finger${n > 1 ? 's' : ''}`);
}
for (const line of [8, 9]) {
  const [a, b, c] = ['three', 'two', 'one'].map((w) => at(line, w));
  ok(a < b && b < c, `line ${line}: three at ${a.toFixed(2)} s, two at ${b.toFixed(2)} s, one at ${c.toFixed(2)} s`);
  ok(scenes.includes(line === 8 ? "W = [wd(8, 'Three'), wd(8, 'two'), wd(8, 'one')]" : "W = [wd(9, 'Three'), wd(9, 'two'), wd(9, 'one')]"), `line ${line}: the fingers change on those words`);
}
ok((scenes.match(/, f, th: 999\}/g) || []).length === 4, 'the thumb is folded in while they count, so nobody counts four');
ok(/w\[0\] - 0\.08 \? null : t < w\[1\] - 0\.08 \? THREE : t < w\[2\] - 0\.08 \? TWO : ONE/.test(scenes), 'the order of the hands is 3, 2, 1');
const hours = [...scenes.matchAll(/<Clock [^>]*? h=\{([\d.]+)\}/g)].map((m) => +m[1]);
ok(hours.length === 2 && hours[0] === 5 && hours[1] > hours[0] && hours[1] < 6, `the clock shows ${hours.join(' and then ')}: always before six`);
// the key word must stay whole long enough for a child to read it twice
const lines = JSON.parse(read('data/timing.json')).lines, roll = scenes.match(/rec = wd\(11, 'called'\) - ([\d.]+);/), paint = scenes.match(/pr\(t, rec, rec \+ ([\d.]+), lin\)/);
const whole = lines[12].a - 0.32 - (at(11, 'called') - +roll[1] + +paint[1]);
ok(whole >= 2.5, `the whole word "recycling" stays for ${whole.toFixed(2)} s before the scene changes`);
