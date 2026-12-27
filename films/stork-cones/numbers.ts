// Every number and every count in the film comes from here, so the pictures and the words cannot disagree.
// count-check.mjs works them out again from the drawings.
export type Flavour = 'mango' | 'coconut' | 'choco';
export type RowData = {f: Flavour | 'bablu'; n: number};
/** how many pictures stand in each row, and what one picture is worth */
export const MORNING: RowData[] = [{f: 'mango', n: 4}, {f: 'coconut', n: 2.5}, {f: 'choco', n: 1}];
export const NOON: RowData[] = [{f: 'mango', n: 3}, {f: 'coconut', n: 1}];
export const EVENING: RowData[] = [{f: 'mango', n: 3}, {f: 'coconut', n: 0.5}];
export const KEY = {morning: 10, noon: 2, evening: 20};
export const total = (rows: RowData[], key: number) => rows.reduce((p, r) => p + r.n * key, 0);
export const people = (rows: RowData[], key: number): Flavour[] => rows.flatMap((r) => Array(r.n * key).fill(r.f));
/** the 75 people of the morning ferry, the 8 of the small boat, the 70 of the evening ferry: one flavour for each hat */
export const FERRY = people(MORNING, KEY.morning), BOAT = people(NOON, KEY.noon), DUSK = people(EVENING, KEY.evening);
/** the wrong forty: ten for each of the four pictures at noon */
export const TOWER = people(NOON, KEY.morning);
/** a row of n pictures as whole ones and a half */
export const pics = (n: number) => [...Array(Math.ceil(n))].map((_, i) => (n - i >= 1 ? 1 : 0.5));
