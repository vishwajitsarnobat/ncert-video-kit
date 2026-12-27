# Art notes: bin-dinner

Everything was looked at, cut-out by cut-out, on plain bright backgrounds: no missing hands, no halo, nothing cropped. All pictures are in `public/art`, their sizes are in `data/art.json`. Nothing painted has any writing on it.

## People (webp, transparent)

Positions are in the picture's own pixels, x from the left, y from the top. "Feet" is the point between the two feet, on the ground line. Kavya wears thin pale-yellow gloves in every pose.

| File | What it shows | Size | Feet | Hands |
|---|---|---|---|---|
| kavyatray | Kavya, front, proud, flat palm up at shoulder height, other arm behind her back | 704 × 1260 | 467, 1245 | palm 101, 385 (empty: draw the silver tray resting on it) |
| kavyaduck | Kavya ducking, knees bent, open hands beside her head | 657 × 1162 | 327, 1147 | 173, 142 and 489, 142 |
| kavyaask | Kavya turned right, blank notebook and pencil | 503 × 1242 | 200, 1227 | pencil tip 321, 582; notebook 413, 587 |
| kavyapoint | Kavya, front, both arms straight out, pointing left and right | 1174 × 1260 | 586, 1245 | fingertips 17, 401 and 1159, 404 |
| kavyajoy | Kavya delighted, hands clasped under her chin, one leg kicked back | 496 × 1248 | 323, 1233 (one standing foot) | 346, 395 |
| kavyathink | Kavya, finger on her chin, head leaning left | 407 × 1264 | 219, 1249 | fingertip 201, 323 |
| chefshock | the chef horrified, both open hands out to the sides | 1020 × 1334 | 509, 1319 | 104, 491 and 926, 491 |
| cheflaugh | the chef laughing, head turned left, hands on his stomach | 642 × 1301 | 309, 1286 | 202, 761 and 361, 761 |

**Real sizes.** The sheet drew the chef too small. If Kavya is drawn at scale k, draw the chef at **1.43 × k**: he is then a grown man next to a nine-year-old. On a 1920-wide frame keep the chef's scale at or below about 0.7, or he gets soft in the 4K film; for close-ups use the upper half of him.

**The chef's hat** (for the banana peel, the giant rose and the helmet): chefshock x 385 to 635, top y 14, brim y 255 to 285, middle 510. cheflaugh x 118 to 368, top y 14, brim y 262 to 290, middle 243. The hat cannot come off: it is part of the picture. The peel sits on top and slides down in front of it; the helmet has to be drawn big enough to cover the whole hat.

**The trolley** hides Kavya from about y 700 down, so that she can stand behind it. In `kavyajoy` keep the trolley or a table in front of the kicked-back foot if the shot is long.

## Faces

Use `faces.tsx` in this folder: these numbers were tested with it (the drawn faces were rendered on every one of these heads and looked at). It has one addition for the chef: `own: true` leaves out the drawn nose and shows a mouth only when it is open, below the moustache, because his nose and moustache are painted. All other faces are completely blank skin. x, y = centre of the face on the eye line, r = half its width, turn and tilt in degrees.

```ts
export const HEADS: Record<string, Head> = {
  kavyatray: {x: 470, y: 242, r: 112, nose: 46, lips: 75, skin: '#d28a58', build: 'child'},
  kavyaduck: {x: 328, y: 248, r: 112, nose: 46, lips: 75, skin: '#d28a58', build: 'child'},
  kavyaask: {x: 303, y: 258, r: 100, nose: 46, lips: 74, turn: 22, tilt: 3, skin: '#d28a58', build: 'child'},
  kavyapoint: {x: 588, y: 242, r: 112, nose: 46, lips: 75, skin: '#d28a58', build: 'child'},
  kavyajoy: {x: 256, y: 240, r: 106, nose: 42, lips: 68, turn: 14, tilt: -4, skin: '#d28a58', build: 'child'},
  kavyathink: {x: 200, y: 240, r: 112, nose: 42, lips: 66, tilt: -8, skin: '#d28a58', build: 'child'},
  chefshock: {x: 510, y: 332, r: 104, nose: 40, lips: 108, skin: '#d08a5c', build: 'man', own: true},
  cheflaugh: {x: 243, y: 335, r: 104, nose: 40, lips: 108, turn: -20, skin: '#d08a5c', build: 'man', own: true},
};
```

- `chefshock` was tested with `shock` and `happy`, `cheflaugh` with `laugh` and `happy`, `kavyaduck` with `shock` and `happy`, the others with `happy2` and `happy`.
- `kavyathink`: her finger touches the chin just under the mouth. Use closed-mouth moods (`calm`, `happy2`, `sly`), because an open mouth runs into the finger.
- On `kavyaask` keep `lx` to the right, the way she faces.

## Places (jpg, 2432 × 1368, each with a soft `_blur` copy)

Positions as `<Wide id=...>` shows them on the 1920 × 1080 screen.

| File | What it shows | Where things are |
|---|---|---|
| terrace | the restaurant by day, three white arches, glass flower house behind | floor from y 865 down, stand things at y 920 to 1040, x 440 to 1480; brass lamps at x 325 and 1593, y 180 to 400; painted tables and chairs at x 0 to 420 and 1500 to 1920 |
| evening | exactly the same view at sunset, lamps and string lights on | the same positions, so a slow cross-fade from `terrace` to `evening` works |
| roses | rose garden, long cut-open soil bed in front | hedge y 800 to 860, soil y 860 to 1050, grass below; lawn x 480 to 1440, y 700 to 800; roses at the sides up to y 420 |
| recycling | bright recycling hall with a long belt | belt surface y 810 to 875, things ride at about y 845; edge rail y 880 to 930; plain side panels y 940 to 1080 |

To avoid or hide:
- The word "recycling" fits on one side panel of the belt, x 720 to 1210, y 950 to 1070, between the painted rivets. The panels stand still while the belt moves.
- `roses` shows only a strip of soil 190 px high. For the look under the ground (worms, layers, a root) draw a deep cut of soil in code and let the camera sink into it from this strip.
- The bins and the trolley are drawn; the lamp the bottle hits can be the painted one: draw a second lamp exactly over it so that it can swing.
- The painted roses at the sides cannot grow. Draw the growing ones in front.

## Drawn in code (not bought)

Both bins, all waste, trolley, bowl, tray, silver covers, flies, menu, worms and beetles, roses that grow, bicycle, helmet, clock.

## Sound

- `work/music.bin` (mp3, 133 s for a film of 132 s) is the music. It starts at once, its loudness is even, and it ends with a short fade in the last second.
- `mix` needs `work/voice.npy`, `work/music.bin` and `data/timing.json`; `listen` and any new `time` run also use `work/voice/`. Pictures need nothing from `work/`.
- `sounds.json` is empty: the sound effects are still to be placed.
