// Proves the numbers and sides on screen:  node films/camel-swap/hump-check.mjs
// Toofan always has one hump, Momo always two; Rajasthan is always left, Ladakh always right; Momo's humps only get smaller in line 12.
import fs from 'node:fs';
const at = (f) => fs.readFileSync(new URL(f, import.meta.url), 'utf8');
const camel = at('./camel.tsx'), scenes = at('./scenes.tsx'), cast = at('./cast.tsx'), T = JSON.parse(at('./data/timing.json'));
const bad = [], ok = (test, what) => { if (!test) bad.push(what); console.log(`${test ? '✓' : '✗'} ${what}`); };
const word = (line, w, n = 1) => T.words.filter(([l, q]) => l === line && q.toLowerCase().replace(/[^a-z]/g, '') === w)[n - 1]?.[2];
const list = camel.match(/HUMPX = \{toofan: \[(.*?)\], momo: \[(.*?)\]\}/);
ok(list[1].split(',').length === 1, 'Toofan is drawn with 1 hump');
ok(list[2].split(',').length === 2, 'Momo is drawn with 2 humps');
for (const [kind, n] of [['toofan', 1], ['momo', 2]]) {
  const tags = [...(scenes + cast).matchAll(/<Camel [^\n]*?\/>/g)].map((m) => m[0]).filter((q) => q.includes(`kind="${kind}"`)), own = tags.map((q) => q.match(/humps=\{\[(.*?)\]\}/)?.[1]).filter(Boolean);
  ok(own.every((q) => q.replace(/\(.*?\)/g, '').split(',').length === n), `${kind}: ${tags.length} drawings, ${own.length} set the size of ${n} hump(s) each`);
}
ok(/\{\[-98, 80\]\.map\(\(q, i\) => <LunchHump/.test(scenes), 'line 12 "Momo has two": 2 lunch boxes');
ok((scenes.match(/<LunchHump/g) || []).length === 2, 'line 12 "Toofan has one lunch box": 1 lunch box in his shot');
const splits = [...scenes.matchAll(/<Split[\s\S]*?left=\{[\s\S]*?id="(\w+)"[\s\S]*?right=\{[\s\S]*?id="(\w+)"/g)];
ok(splits.length >= 5 && splits.every((m) => m[1] === 'dunes' && m[2] === 'ladakh'), `${splits.length} split screens: Rajasthan left, Ladakh right`);
ok(word(1, 'one', 2) > word(1, 'feet') && /hump = wd\(1, 'one', 2\)/.test(scenes), `the hump glows at "one hump" (${word(1, 'one', 2)} s), not at "One week earlier"`);
ok(/const h = 1 - 0\.4 \* pr\(t, shr/.test(scenes), 'her humps go from 1 down to 0.6 at "shrink" and never vanish');
ok(/const FX = 430, DX = 1410/.test(scenes), 'line 14: 2 trees, the flat one on the left, the cone on the right');
const end = T.lines[16].b + 0.75, seen = T.length - (end + 1.1);
ok(seen >= 4.5, `the last card can be read for ${seen.toFixed(1)} s`);
if (bad.length) process.exit(1);
