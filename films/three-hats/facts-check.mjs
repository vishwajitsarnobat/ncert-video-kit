// Proves that every word and number on screen is right at its spoken word.  Run from the repository: node films/three-hats/facts-check.mjs
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {build} from 'esbuild';

const dir = path.dirname(fileURLToPath(import.meta.url)), root = path.join(dir, '../..'), out = path.join(dir, 'work/facts.cjs');
fs.mkdirSync(path.dirname(out), {recursive: true});
await build({
  stdin: {resolveDir: root, loader: 'tsx', contents: `
    import React from 'react'; import {renderToStaticMarkup as R} from 'react-dom/server'; import {SCENES} from '@film/scenes'; import {wd, LE} from '@kit';
    const at = (i, t) => { const C = SCENES[i].C; return R(<svg><C t={t} /></svg>); };
    const words = (h) => [...h.matchAll(/data-w="([^"]+)"/g)].map((m) => m[1]).join(' '), all = (h, k) => [...h.matchAll(new RegExp('data-' + k + '="([^"]+)"', 'g'))].map((m) => m[1]);
    let bad = 0, n = 0; const is = (what, got, want) => { n++; const ok = String(got) === String(want); if (!ok) bad++; console.log((ok ? '✓ ' : '✗ ') + what + ': ' + got + (ok ? '' : '   (should be ' + want + ')')); };
    // the lift counts forty floors
    is('floor at the start', all(at(1, wd(1, 'This')), 'floor')[0], 1); is('floor at "lift"', all(at(1, wd(1, 'lift') + 0.12), 'floor')[0], 40);
    // the board says each word as the narrator does
    is('board before "Nobody"', words(at(4, wd(4, 'Nobody') - 0.3)), ''); is('board after "cake"', words(at(4, wd(4, 'cake') + 0.1)), 'No cake'); is('board after "six"', words(at(4, wd(4, 'six') + 0.1)), 'No cake before 6');
    is('clock at five', all(at(5, wd(5, 'Five')), 'clock').join(), '5:00');
    is('second plank before "Geese"', words(at(7, wd(7, 'Geese') - 0.2)), 'No cake before 6'); { // two planks: the red one is drawn first (it slides in behind), the top board after it
      const q = words(at(7, wd(7, 'anything') + 0.1)); is('second plank after "anything"', q.replace('No cake before 6', '').trim(), 'Geese can do anything'); is('first plank is still there', q.includes('No cake before 6'), true); }
    ['Honk', 'Honk', 'Honk'].forEach((w, i) => is('floors after honk ' + (i + 1), all(at(8, wd(8, w, i + 1) + 0.5), 'floor')[0], 3 + i));
    // the three names, each on its word, then all three
    const names = (t) => ['Legislature', 'Executive', 'Judiciary'].filter((q) => at(12, t).includes(q)).join(' ');
    is('before the first name', names(wd(12, 'legislature') - 0.2), ''); is('at legislature', names(wd(12, 'legislature') + 0.1), 'Legislature'); is('at executive', names(wd(12, 'executive') + 0.1), 'Executive'); is('at judiciary', names(wd(12, 'judiciary') + 0.1), 'Judiciary'); is('at three organs', names(wd(12, 'three') + 0.2), 'Legislature Executive Judiciary');
    is('banner at "balances"', all(at(13, wd(13, 'balances')), 'say').join(), 'Checks and balances'); is('banner before "called"', all(at(13, wd(13, 'called') - 0.4), 'say').join(), '');
    is('board after the bad rule goes', words(at(14, wd(14, 'goes') + 0.15)), 'No cake before 6');
    is('clock at one minute to six', all(at(18, wd(18, 'One')), 'clock').join(), '5:59'); is('clock at the end', all(at(18, LE(18)), 'clock').join(), '5:59');
    is('three hats at "Yellow, blue or purple"', all(at(16, wd(16, 'purple') + 0.4), 'hat').sort().join(), 'blue,purple,yellow');
    is('three hats at the end', all(at(18, LE(18)), 'hat').sort().join(), 'blue,purple,yellow');
    process.exitCode = bad ? 1 : 0; console.log(bad ? bad + ' wrong' : n + ' facts right');`},
  bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic', outfile: out, logLevel: 'error',
  alias: {'@kit': path.join(root, 'src/kit/index.ts'), '@film': dir}, nodePaths: [path.join(root, 'node_modules')],
});
// after the hats are shared out (line 11), the yellow hat belongs to a team, never to one child
const src = fs.readFileSync(path.join(dir, 'scenes.tsx'), 'utf8'), alone = /<Kid[^>]*hat=("|\{')yellow/.test(src) || /<Kid[^>]*'yellow'/.test(src);
console.log(alone ? '✗ a single child wears yellow' : '✓ no single child ever wears the yellow hat');
const r = spawnSync(process.execPath, [out], {stdio: 'inherit', env: {...process.env, NODE_ENV: 'production'}});
process.exit(r.status || (alone ? 1 : 0));
