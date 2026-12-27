# Art notes: goat-bill

Everything was looked at, cut-out by cut-out, on plain bright backgrounds. All pictures are in `public/art`, their sizes are in `data/art.json`. Nothing painted has any writing on it.

## People (webp, transparent)

Positions are in the picture's own pixels, x from the left, y from the top. "Feet" is the point between the two feet, on the ground line.

| File | What it shows | Size | Feet | Hands |
|---|---|---|---|---|
| farahflame | Farah the pilot, front, one fist raised as if round a handle | 585 × 1375 | 371, 1360 | fist 105, 150 (empty: draw the flame handle or its cord through it); other hand 546, 796 |
| farahwave | Farah, front, big goodbye wave | 659 × 1380 | 449, 1365 | waving palm 100, 100; other hand resting at 425, 612 |
| farahhips | Farah, front, both hands on hips | 604 × 1376 | 340, 1361 | hips 189, 645 and 420, 645 |
| jaisure | Jai, front, finger up, other hand on hip | 584 × 1229 | 304, 1214 | fingertip 95, 135; hip 425, 605 |
| jaishock | Jai, head slightly to the right, both hands up and open | 772 × 1243 | 395, 1228 | 75, 380 and 700, 340 |
| jailaugh | Jai bending with laughter, head leaning left, hands on stomach | 474 × 1204 | 212, 1189 | 220, 571 |
| noorpoint | Noor turned right, pointing right at waist height | 736 × 1285 | 272, 1270 | fingertip 720, 509 |
| noorwrite | Noor turned right, looking down, pencil in hand, other hand flat | 631 × 1266 | 209, 1251 | pencil tip 454, 631; flat hand 583, 578 |
| noorlaugh | Noor laughing, front, hand on chest | 568 × 1289 | 237, 1274 | chest 205, 450; other hand 505, 725 |
| tenzinslide | Tenzin turned left, both palms pushing to the left | 795 × 1272 | 523, 1257 | palms 62, 465 and 232, 505 |
| tenzinarms | Tenzin, front, arms folded | 396 × 1311 | 197, 1296 | folded at y 540 |

**Real sizes.** The sheet drew the children too tall next to Farah. Draw one picture pixel at these scales, relative to Farah = 1: Jai 0.94, Noor 0.92, Tenzin 0.94. That makes them 84 %, 86 % and 90 % of her height.

**Farah in the basket.** Cut her at y 690 (the bottom of her waistcoat) or higher with the basket's front edge, drawn in code. In `farahwave` put the basket's edge at y 625 and the lower hand rests on it.

**Behind the table.** Stand Jai, Noor and Tenzin behind the table and let its back edge hide them from about y 720 down. In `noorwrite` the paper has to lie at y 630, so there draw a small desk, a clipboard or the bill on the raised edge of the tray under the pencil, in front of the picture.

## Faces

`faces.tsx` in this folder is the version these numbers were tested with (the drawn faces were rendered on every one of these heads and looked at). Every painted face is completely blank skin. x, y = centre of the face on the eye line, r = half its width, turn and tilt in degrees.

```ts
export const HEADS: Record<string, Head> = {
  farahflame: {x: 338, y: 182, r: 73, nose: 40, lips: 66, skin: '#cf8357', build: 'woman'},
  farahwave: {x: 412, y: 187, r: 73, nose: 40, lips: 66, skin: '#cf8357', build: 'woman'},
  farahhips: {x: 302, y: 182, r: 73, nose: 40, lips: 66, skin: '#cf8357', build: 'woman'},
  jaisure: {x: 305, y: 192, r: 84, nose: 42, lips: 68, skin: '#cf8651', build: 'child'},
  jaishock: {x: 381, y: 197, r: 84, nose: 42, lips: 68, turn: 12, tilt: -3, skin: '#d18a55', build: 'child'},
  jailaugh: {x: 143, y: 215, r: 84, nose: 42, lips: 66, turn: -10, tilt: -12, skin: '#d18a55', build: 'child'},
  noorpoint: {x: 286, y: 190, r: 76, nose: 42, lips: 66, turn: 25, skin: '#d9945f', build: 'child'},
  noorwrite: {x: 302, y: 202, r: 76, nose: 42, lips: 66, turn: 25, tilt: 8, skin: '#d9945f', build: 'child'},
  noorlaugh: {x: 215, y: 196, r: 86, nose: 43, lips: 70, skin: '#d9945f', build: 'child'},
  tenzinslide: {x: 402, y: 205, r: 78, nose: 43, lips: 67, turn: -25, skin: '#f5c08a', build: 'child'},
  tenzinarms: {x: 210, y: 203, r: 86, nose: 43, lips: 70, skin: '#f5c08a', build: 'child'},
};
```

- `jailaugh` and `noorlaugh` were made for the mood `laugh`, `jaishock` for `shock`; `happy2` and `happy` were also seen on all of them and look right.
- On the turned heads (noorpoint, noorwrite, tenzinslide) keep `lx` towards the way the head faces, or the far eye looks squeezed.
- Three faces (jaishock, jailaugh, noorlaugh) arrived with a painted mouth. It has been painted over with skin; nothing shows.

## Places (jpg, 2432 × 1368, each with a soft `_blur` copy)

Positions as `<Wide id=...>` shows them on the 1920 × 1080 screen.

| File | What it shows | Where things are |
|---|---|---|
| dairy | tiled hall, arched windows, milk shelves | back edge of the empty wooden table at y 992, its top fills the rest of the frame below; plain wall x 490 to 1430, y 240 to 770 |
| meadow | take-off meadow, dairy building at the left | grass from y 890 down, stand things at y 960 to 1040, x 620 to 1650; building x 0 to 360; tiny painted balloons at x 1710 to 1920, y 450 to 700 |
| roofs | town roofs from above, big sky | roofs below y 850; free sky above y 420, clouds at both sides |
| lake | mountain lake from very high up, soft morning light | free sky above y 540, water x 370 to 1540, y 900 to 1080 |

To avoid or hide:
- In `dairy` the table is a thin strip seen from the front. The tray seen from above needs its own drawn table top; keep `dairy_blur` behind it. The goat-bitten picture frame fits on the plain wall.
- In `meadow` the tiny painted balloons stand still. Cover one with a drawn moving balloon, or crop the right edge.
- `roofs` has no washing line: draw the line, the poles and the clothes. The front roof at x 1240 to 1520, y 900 and the terrace at x 1480 to 1900, y 960 are good places for the poles.

## Drawn in code (not bought)

Goat, tray and packets, balloon with basket, flame and dial, rope, socks, eagle, Moon, thoughts, bills, washing.

## Sound

- `work/music.bin` (mp3, 160 s) is the music. Its first 3.95 s were silent and were cut off, so it starts at once; `mix` stretches it by about 3 % to the film's 164 s. It ends on a short, quick fade in its last 3 seconds. `work/music-full.bin` is the uncut original and is not needed.
- `mix` needs `work/voice.npy`, `work/music.bin` and `data/timing.json`; `listen` and any new `time` run also use `work/voice/`. Pictures need nothing from `work/`.
- `sounds.json` is empty: the sound effects are still to be placed.
