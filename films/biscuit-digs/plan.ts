// The plan of the beach, in metres, exactly as in brief.md: x to the right, y towards the sea.
import {mix} from '@kit';
export type XY = [number, number];
export const ROPE = 5;
export const RED: XY = [-4, 0], BLUE: XY = [4, 0], MID: XY = [0, 0], FREE: XY = [0, -3], CHAIR: XY = [0, 3];
export const DEG = Math.PI / 180;
/** the point of a circle of rope-length around a post, at a degrees (0 = right, 90 = towards the sea) */
export const on = (post: XY, a: number, r = ROPE): XY => [post[0] + r * Math.cos(a * DEG), post[1] + r * Math.sin(a * DEG)];
export const HOLE_A = [...Array(12)].map((_, k) => 62 + (k * 236) / 11);
export const HOLES: XY[] = HOLE_A.map((a) => on(RED, a));
export const dist = (p: XY, q: XY) => Math.hypot(p[0] - q[0], p[1] - q[1]);
/** where the chair is on each circle */
export const CHAIR_RED = Math.atan2(3, 4) / DEG, CHAIR_BLUE = 180 - CHAIR_RED;
export const between = (p: XY, q: XY, k: number): XY => [mix(p[0], q[0], k), mix(p[1], q[1], k)];
