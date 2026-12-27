// Works out again every number in the film. Run: node films/pelican-guess/number-check.mjs
import assert from 'node:assert';

const four = (n) => String(n).padStart(4, '0');
/** one turn of the Shuffler: [biggest, smallest, answer], every zero kept in its seat */
export const turn = (s) => {
  const up = [...s].sort();
  const big = [...up].reverse().join('');
  return [big, up.join(''), four(big - up.join(''))];
};
/** all turns until 6174 (or 0000) */
export const run = (s) => {
  const out = [];
  while (s !== '6174' && s !== '0000') {
    out.push(turn(s));
    s = out.at(-1)[2];
  }
  return out;
};
const show = (s) => [s, ...run(s).map((t) => t[2])].join(' > ');

assert.deepEqual(turn('8935'), ['9853', '3589', '6264']);
assert.deepEqual(turn('6264'), ['6642', '2466', '4176']);
assert.deepEqual(turn('4176'), ['7641', '1467', '6174']);
assert.deepEqual(turn('6174'), ['7641', '1467', '6174']);
assert.deepEqual(turn('1135'), ['5311', '1135', '4176']);
assert.deepEqual(turn('7777'), ['7777', '7777', '0000']);
assert.deepEqual(turn('3579'), ['9753', '3579', '6174']);

const turns = {};
let same = 0;
const stuck = [];
for (let n = 0; n < 10000; n++) {
  const s = four(n);
  if (turn(s)[2] === s) stuck.push(s);
  if (/^(.)\1{3}$/.test(s)) {
    same++;
    assert.equal(turn(s)[2], '0000');
    continue;
  }
  const r = run(s);
  if (r.length) assert.equal(r.at(-1)[2], '6174');
  (turns[r.length] ??= []).push(s);
}
assert.equal(same, 10);
assert.deepEqual(stuck, ['0000', '6174']); // the only two numbers that make themselves
assert.equal(Math.max(...Object.keys(turns)), 7);

console.log('Starts by number of turns:', Object.fromEntries(Object.entries(turns).map(([k, v]) => [k, v.length])));
console.log('For line 13:');
['2111', '2026', '1000', '5200', '9998', '4321', '1005', '1112'].forEach((s) => console.log(' ', run(s).length, 'turns:', show(s)));
console.log('First starts with 7 turns:', turns[7].slice(0, 5).map(show).join(' | '));
console.log('Every number in the film is right.');
