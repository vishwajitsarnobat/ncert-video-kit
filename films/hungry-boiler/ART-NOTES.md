# Art notes: hungry-boiler

Everything painted is in `public/art`; sizes are in pixels. All positions below are pixels of the picture itself, from its top left corner. "Feet" is the middle point between the shoes, on the ground.

## People (blank faces: draw them with PaintedFace)

| File and size | What it shows | Feet | Hands and useful points |
|---|---|---|---|
| hathold.webp · 658 x 1338 | Captain, hat on, both hands at the hat's edge | 326, 1322 | hands 197, 141 and 455, 141; edge of the peak y 158 |
| watch.webp · 556 x 1332 | Captain, hat on, looks at her gold wristwatch | 245, 1312 | watch 362, 443; pointing finger 335, 425 |
| blush.webp · 408 x 1246 | Captain, no hat, palms on her cheeks, knees together | 199, 1232 | hands lie on the face edges at x 130 and 277 |
| point.webp · 674 x 1355 | Captain, no hat, points high up to the right | 211, 1318 | fingertip 658, 15 |
| captlaugh.webp · 745 x 1287 | Captain, no hat, hand on her stomach, other arm out | 257, 1262 | open hand 675, 350 |
| label.webp · 738 x 1261 | Ira holds a big BLANK paper label | 203, 1235 | label: about x 366 to 724, y 218 to 466, leaning about 8° anticlockwise; string hole 407, 363 |
| worry.webp · 568 x 1271 | Ira, hand behind her head, brass spanner in the other | 306, 1245 | spanner jaw 361, 792 |
| lean.webp · 692 x 1205 | Ira leans forward to the right | 266, 1190 (front foot) | both forearms rest at about y 535, x 480 to 670; back foot is off the ground |
| cheer.webp · 820 x 1286 | Ira, both arms up, scarf flying to the right | 392, 1262 | hands 73, 65 and 741, 65 |
| guests.webp · 1180 x 1268 | Three passengers in ONE picture: gentleman, lady, gentleman with turban | 662, 1245 | first gentleman's fingertip 35, 228 |
| hat.webp · 564 x 376 | The captain's hat alone, from the front, for "takes off" | none | middle of the peak 282, 340 |

Sizes against each other: everybody is on one scale, so use one scale for all of them. The captain stands about 1310 px tall with her hat, Ira about 1235.

**The hat on a bare head:** draw `hat` 250 px wide in the captain's pixels, its left edge at head x − 125 and its top at head y − 182. That is its size in `hathold`.

### Faces

| Face | Centre x, y | Width | Tilt | Looks |
|---|---|---|---|---|
| hathold | 330, 196 | 132 | 0° | to the front |
| watch | 266, 194 | 132 | 6° | right 28° |
| blush | 203, 160 | 128 | 0° | to the front |
| point | 223, 202 | 126 | 0° | right 28° |
| captlaugh | 242, 147 | 128 | 0° | right 28° |
| label | 229, 153 | 128 | 3° | right 28° |
| worry | 274, 165 | 130 | -3° | left 28° |
| lean | 465, 165 | 128 | 4° | right 28° |
| cheer | 406, 205 | 132 | 0° | to the front |
| guests:gentleman | 342, 155 | 124 | 0° | to the front |
| guests:lady | 609, 206 | 126 | 0° | to the front |
| guests:turban | 924, 200 | 144 | 0° | left 12° |

Ready to paste (made for the `PaintedFace` of leaf-tailor, and tried on every head with a smile and a laugh):

```ts
export const HEADS: Record<string, Head> = {
  hathold: {x: 330, y: 196, r: 66, nose: 32, lips: 53, skin: '#cd8558', build: 'woman'},
  watch: {x: 266, y: 194, r: 66, nose: 32, lips: 53, turn: 28, tilt: 6, skin: '#cd8558', build: 'woman'},
  blush: {x: 203, y: 160, r: 64, nose: 32, lips: 54, skin: '#cd8558', build: 'woman'},
  point: {x: 223, y: 202, r: 63, nose: 31, lips: 52, turn: 28, tilt: 0, skin: '#cd8558', build: 'woman'},
  captlaugh: {x: 242, y: 147, r: 64, nose: 31, lips: 52, turn: 28, tilt: 0, skin: '#cd8558', build: 'woman'},
  label: {x: 229, y: 153, r: 64, nose: 31, lips: 52, turn: 28, tilt: 3, skin: '#cd8558', build: 'woman'},
  worry: {x: 274, y: 165, r: 65, nose: 32, lips: 53, turn: -28, tilt: -3, skin: '#cd8558', build: 'woman'},
  lean: {x: 465, y: 165, r: 64, nose: 31, lips: 52, turn: 28, tilt: 4, skin: '#cd8558', build: 'woman'},
  cheer: {x: 406, y: 205, r: 66, nose: 32, lips: 53, skin: '#cd8558', build: 'woman'},
  'guests:gentleman': {x: 342, y: 155, r: 62, nose: 32, lips: 58, skin: '#c47e52', build: 'man'},
  'guests:lady': {x: 609, y: 206, r: 63, nose: 31, lips: 52, skin: '#c98358', build: 'woman'},
  'guests:turban': {x: 924, y: 200, r: 72, nose: 36, lips: 58, turn: -12, skin: '#c47f53', build: 'man'},
};
```

`guests:…` are the three heads inside `guests.webp`: draw three PaintedFaces over the one picture, each with its own `seed`.

## Places

All are 2432 x 1368, and each has a soft copy `<name>_blur.jpg` for a far layer. Positions are on the 1920 x 1080 screen, as `<Wide>` shows them.

| File and size | What it shows | Where things are |
|---|---|---|
| deck.jpg · 2432 x 1368 | Upper deck: saloon door at the left, white and gold railing, river | wooden floor from y 865 down; top of the railing y 625; free floor x 450 to 1850 |
| river.jpg · 2432 x 1368 | Wide river with palaces | water from about y 770 down, free from edge to edge; free sky x 600 to 1250 |
| engine.jpg · 2432 x 1368 | Engine room | floor from y 865 down; free wall for Bholu x 700 to 1230; the coal chute's mouth is at 340, 330 and opens down to the right |
| landing.jpg · 2432 x 1368 | Lantern festival at golden sunset | water from y 800 down; steps x 300 to 1620; the sun's glow at 960, 560 |

## Take care

- `blush` has red cheeks painted in, across the whole face. That is right for "turns pink", so use it from that word on. Before it, use another pose. With it, PaintedFace needs no extra blush.
- The hat has a plain round gold badge and no writing. Keep it plain.
- The jackets have a small blank gold name bar. Leave it blank.
- `lean` has no rail painted. In front of `deck` her arms must rest on something: put the railing or a drawn rail at her forearms, and let it hide her back foot.
- `label` is where "Ready in: millions of years" goes. Turn the text by the same 8°, and keep it off her fingers (top edge x 480 to 560, and the string hole).
- The two older gentlemen were painted with moustaches and closed eyes; these have been painted out, so they are now clean-shaven. In a very large close-up the turban's left edge at the forehead (about 860, 165) is slightly soft.
- The pictures have a thin dark brown outline. Give things drawn in code the same.
- The engine room has a small riveted metal box with a pipe at the left (x 200 to 380, y 640 to 900). It is scenery, not Bholu.

## Drawn in code, not painted

Bholu, the ship from outside, bell, anchor, snail, seagull, piano, forest, wind, pyjamas, spoons, coal in a nightcap, coal sack, flags.

## Sound

The music is bought: 167.5 s for a film of 169.0 s, stereo, MP3 inside. It is nearly silent for its first 2.2 s, from 1:07.6 to 1:09.9 (just after the line where the ship stops) and for its last 2.2 s. It lives in the work folder as `music.bin` and must come with the voice files; `mix` reads it from there.
