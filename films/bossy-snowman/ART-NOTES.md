# Art notes for the animator: Who Stole the Snowman's Shade?

Everything painted is in `public/art` and listed in `data/art.json`. All pixel positions below are in each picture's own pixels, from its top left corner.

## Ready-made code

- `faces.tsx`: `PaintedFace` for blank faces. Two builds were added: `rosy` (Ila; her cheeks are already painted, so no blush is drawn) and `youngman` (dark brows).
- `faces.tsx` also has `LensEyes`, for the judge only (see below).
- `heads.ts`: `HEADS` and `LENSES`, measured and tried out on every picture, calm and laughing. Use as `<PaintedFace t={t} head={HEADS.tired} mood="worry" />` inside the same `<g>` as the picture, in picture pixels.
- `text.tsx`: the film's writing. Never the kit's own text.

## People

`feet` = where the soles meet the ground: the y of the ground, and the x half way between the feet (or under the seat).

| File (.webp) | Size | What it shows | Face: centre, half width, turn, tilt | Feet x, y | Hands |
|---|---|---|---|---|---|
| tired | 646x1083 | Ila sitting on a crate, drooping, looks right | 388,262 · 100 · 22° · 8° | 305, 1070 | hang empty near 400,720 and 470,690 |
| alarm | 865x1207 | Ila standing, leaning back, points right | 337,222 · 104 · 17° · 0 | 425, 1194 | pointing fingertip 852,218; open hand 86,373 |
| hips | 551x1246 | Ila standing, hands on hips | 302,240 · 102 · 20° · 0 | 298, 1233 | on hips |
| think | 567x1063 | Ila sitting on the crate, chin on fist | 393,246 · 102 · 20° · 0 | 305, 1050 | fist touches the chin on the right |
| point | 823x1104 | Ila sitting on the crate, points left along the ground | 450,242 · 103 · -21° · 0 | 440, 1091 | fingertip 12,548 |
| hide | 527x1245 | Ila standing, glass with straw behind her back | 183,234 · 102 · -21° · 0 | 182, 1232 | glass and straw fill x 361-517, y 311-592 |
| laugh | 671x1246 | Ila laughing, hand on stomach | 249,222 · 100 · -14° · 3° | 242, 1233 | open hand 606,429 |
| judge | 708x1392 | Judge upright, empty fist out to the right | lenses 273,160 and 354,158 · 27 · tilt 0 | 311, 1379 | fist 647,421: run the ladder's rail through it, behind the fingers |
| judgebend | 704x1220 | Judge bending far down, painted teaspoon | lenses 143,213 and 207,183 · 25 · tilt -25° | 450, 1207 | hand 108,692; bowl of the spoon 37,811 |
| judgecup | 663x1372 | Judge offering both open hands to the left | lenses 350,168 and 427,164 · 27 · tilt 0 | 429, 1359 | palms 78,536 and 261,572 |
| guesta | 498x1262 | Visitor in a yellow coat, on a stool, front view | 249,188 · 82 · 0 · 0 | 250, 1249 | on knees |
| guestb | 692x1292 | Bearded visitor in a coral jacket, ice lolly half way up, looks left | 381,162 · 88 · -22° · 0 | 342, 1279 | lolly 217,291 |
| guestc | 596x1224 | Grandmother in a blue shawl, looks left | 334,182 · 85 · -22° · 0 | 245, 1211 | in her lap |
| guestd | 473x1096 | Boy in a striped jumper, looks left | 166,192 · 92 · -20° · 0 | 193, 1083 (the stool's front legs; his shoes hang above the ground) | on knees |

**Sizes next to each other.** The sheet drew the children too tall. With the adults at scale 1, draw Ila at about 0.80 and `guestd` at about 0.85.

**The judge is not blank.** His brows, nose, moustache, mouth and forehead lines are painted. Do not use `PaintedFace` on him: draw only the eyes, `<LensEyes t={t} {...LENSES.judge} />`. `wide` 1.25 is amazed, 0.6 is squinting; `lx`, `ly` move the look. His mouth cannot move, which suits a stern judge; act with lean, dip and eyes.

**`guestb`** has a painted beard with a bare patch for the mouth. The measured lips fall inside the patch. Keep him to calm, happy, laugh or a small worry; a wide open shock may touch the beard.

**`tired`, `think`, `point`** include the crate. On the sledge-cart, stand the crate on the cart's deck. In `point` one boot is lifted, on purpose.

Mirroring a person is fine: nothing on them has writing.

## Places

Each is 2640 to 2720 wide, 16:9, `.jpg`, and has an out-of-focus twin `<name>_blur.jpg`. Positions here are on the 1920x1080 screen as `Wide` shows it at rest.

| File | What it shows | Ground |
|---|---|---|
| meadow | The meadow at midday, peaks behind | Lawn starts at y 760 and is empty from x 400 to 1520; poles at x 100, 360, 1565, 1830 |
| evening | The same view in gold light from the right | Same positions as `meadow`, so the two can be cross-faded |
| stalls | The fair, close up, for the crowd | Stalls stand on y 835; empty lawn below that |
| grass | The meadow from low down | Lawn starts at y 670; big flowers at the bottom, left of x 620 and right of x 1230 |

- The camera looks south: east is on the left, west on the right.
- `meadow` and `grass` carry no long painted shadows; they were taken out because they pointed the evening way. They can serve morning and noon.
- `evening` has painted pole shadows pointing left. That is right for a Sun in the west (right). Never use it for a morning and never mirror it.
- For the sunrise in line 13 use `meadow` with a warm light drawn over it.
- The awning of the far left stall is coral in `meadow` and orange in `evening`. Only its edge is on screen; keep the camera off it during a cross-fade.
- No picture shows the Sun, a tower, a sign or a snowman: those are yours to draw.

## Drawn in code (not bought)

Mister Thanda, his hat and sign, the clock tower, shadow, Sun and its path, cart, ladder, cup, pumpkin, drops, compass posts, banner, puddles.

- The cup rests on the judge's two palms in `judgecup`. His hands are side by side, not holding handles, so draw the cup in front of the far palm and behind the thumb of the near one, or simply large and overlapping both.
- "Forty people staring": repeat the four visitors in rows, smaller and `_blur` behind, with different `seed` values and small changes of size.

## Files in work/ that are needed

`work/` is not in git, so these must be passed on separately:

- `work/voice.npy`: the voice, for `mix`
- `work/music.bin`: the music, 125 s, for `mix`
- `work/voice/`: the single lines, only if `time` must be run again

`data/timing.json` is outside `work/` and is needed by everything. `listen` works on the result of `mix`. `check` needs nothing from `work/`. The picture sheets in `work/sheets` are needed only to cut again: `people.png` and `places.png` there are the repaired ones, `original/` holds them as they were bought. Do not buy or cut again.
