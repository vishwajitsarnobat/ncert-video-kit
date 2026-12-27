# Art notes: yak-socks

Everything was looked at, cut-out by cut-out, on plain bright backgrounds: no missing hands, no halo, nothing cropped. All pictures are in `public/art`, their sizes are in `data/art.json`. Nothing painted has any writing on it; all flags are plain colours.

## People (webp, transparent)

Positions are in the picture's own pixels, x from the left, y from the top. "Feet" is the point between the two feet, on the ground line.

| File | What it shows | Size | Feet | Hands |
|---|---|---|---|---|
| proud | Norbu, front, finger up, other hand on his hip | 721 × 1320 | 389, 1305 | fingertip 79, 306; hip 585, 815 |
| lever | Norbu turned right, arm stretched to the right, fist closed | 986 × 1314 | 394, 1299 | fist 921, 502 (empty: draw the lever's handle through it); other hand 69, 800 |
| hide | Norbu, front, both hands over his eyes | 710 × 1320 | 354, 1305 | 274, 322 and 449, 322 |
| count | Norbu, front, counting on his fingers | 566 × 1316 | 290, 1301 | open hand 160, 593; pointing hand 343, 617 |
| closer | Norbu turned right, bending forward, hands on his knees | 659 × 1232 | 259, 1217 | 214, 877 and 403, 858 |
| cheer | Norbu, front, both arms up | 1030 × 1313 | 514, 1298 | 100, 290 and 930, 290 |
| stare | Norbu, front, frozen, arms a little away from his sides | 698 × 1312 | 348, 1297 | 74, 867 and 626, 867 |
| grownups | three grown-ups arm in arm behind a snowy wooden railing (one picture) | 1314 × 1270 | rail feet at y 1255, x 21 to 1293 | snowy rail top at y 692 |

**Real sizes.** The sheet drew the grown-ups too small. At the same distance from the camera, if Norbu is drawn at scale k, draw `grownups` at **1.4 × k**. They belong at the far edge of the lake, so there they are smaller again.

## Faces

Use `faces.tsx` in this folder: these numbers were tested with it (the drawn faces were rendered on every one of these heads and looked at). It has one addition: `mouthOnly: true` for `hide`, where the hands cover the eyes and the nose. All painted faces are blank skin, Norbu's with a soft pink blush on the cheeks. x, y = centre of the face on the eye line, r = half its width, turn and tilt in degrees. The last three heads all belong to the picture `grownups`.

```ts
export const HEADS: Record<string, Head> = {
  proud: {x: 388, y: 312, r: 134, nose: 52, lips: 88, skin: '#eaa671', build: 'child'},
  lever: {x: 505, y: 312, r: 122, nose: 52, lips: 86, turn: 22, skin: '#eaa671', build: 'child'},
  hide: {x: 356, y: 318, r: 134, nose: 52, lips: 95, skin: '#eaa671', build: 'child', mouthOnly: true},
  count: {x: 290, y: 314, r: 134, nose: 52, lips: 88, skin: '#eaa671', build: 'child'},
  closer: {x: 446, y: 342, r: 116, nose: 50, lips: 80, turn: 20, tilt: 8, skin: '#eaa671', build: 'child'},
  cheer: {x: 514, y: 312, r: 134, nose: 52, lips: 88, skin: '#eaa671', build: 'child'},
  stare: {x: 349, y: 312, r: 134, nose: 52, lips: 88, skin: '#eaa671', build: 'child'},
  grandmother: {x: 368, y: 268, r: 66, nose: 35, lips: 60, turn: 16, skin: '#c98a5e', build: 'grandmother'},
  man: {x: 671, y: 172, r: 77, nose: 38, lips: 66, skin: '#eaa671', build: 'man'},
  woman: {x: 975, y: 244, r: 67, nose: 35, lips: 58, turn: -6, tilt: 4, skin: '#eaa671', build: 'woman'},
};
```

- `cheer` was tested with `laugh` and `happy`, `stare` with `shock` and `happy`, `hide` with `worry` and `shock`, the others with `happy2` and `happy`.
- On `lever` and `closer` keep `lx` to the right, the way he faces.

## Places (jpg, 2432 × 1368, each with a soft `_blur` copy)

Positions as `<Wide id=...>` shows them on the 1920 × 1080 screen.

| File | What it shows | Where things are |
|---|---|---|
| lakeday | the frozen lake by day, pavilion at the right, flags at both sides | ice from y 780 down, free x 520 to 1560; put the yaks' feet at y 900 to 1040; flag poles at x 400 and 1430, pavilion from x 1520 |
| pavilion | inside the wooden pavilion | raised platform: its top is y 880 to 985, front edge y 990, x 0 to 1660; plain wall for the machine x 640 to 1250, y 280 to 710; closed double door x 1550 to 1840, y 400 to 920; window x 310 to 560 |
| golden | very wide lake at golden hour, reflections in the ice | ice from y 750 down, free from edge to edge |
| bank | low view: ice in front, a long high soft bank of snow behind | snow y 590 to 850, ice from y 860 down |

To avoid or hide:
- The door in `pavilion` is painted shut and stands on the lower floor beside the platform. For the spiders draw an open door exactly over it (x 1550 to 1840, y 400 to 920) or cut to a close view of a drawn door.
- `lakeday` has an open pavilion with steps, `pavilion` is a closed room. Do not cut straight from the painted pavilion's railing to the room; go through a close-up of the machine or of Norbu.
- `bank` is the place for the crash: the yaks go in behind the front edge of the snow. Draw a snow heap in front of them, in the colours of the painting (white, with pale blue and pink shade).
- `golden` has no pavilion and no people: keep Norbu out of it, or add him on a drawn platform at the edge.

## Drawn in code (not bought)

Three yaks, socks, sock machine with its dial, spiders, snowman, scarves, blankets, cloth banner, rings and hoof lights, snow heaps.

## Sound

- `work/music.bin` (mp3, 96 s for a film of 96 s) is the music. It begins softly after about one second, is quieter in the ice waltz at about 1:06 to 1:12, and ends on time.
- `mix` needs `work/voice.npy`, `work/music.bin` and `data/timing.json`; `listen` and any new `time` run also use `work/voice/`. Pictures need nothing from `work/`.
- `sounds.json` is empty: the sound effects are still to be placed.
