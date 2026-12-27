# yak-socks: report

Class 2, chapter 2-bejm1-08, "How Many Socks Do Three Yaks Need?"
Preview: 96.0 s (1 min 36 s), 1280 x 720, 30 fps, 2880 frames, 42.5 MB, h264 yuv420p with AAC sound, faststart.

Status: finished, except that the `listen` step was not run here (it will be run on your side).

## Checks

| Check | Result |
|---|---|
| `check yak-socks` | pass, 1044 moments. One hint: the pictures "hide" (2 s) and "bank_blur" (1 s) are used little |
| Types | no errors in this film |
| `FILMS=yak-socks npm test` | 19 of 19 pass |
| `count-check.mjs` (new, in the film's folder) | pass: 77 numbers and counts right at their words, 1056 drawings counted; four feet on every yak and eight legs on every spider all through |
| `mix` | done: voice 8.5 to 10.2 dB above music and sounds. The kit aims for 8.7 dB and accepts 8; the lowest line is at 8.5. Music plays until 95 s and fades out |
| `listen` | not run here: its speech model cannot be downloaded in this session |
| Substitute sound check | a much weaker offline recogniser found 191 of 208 script words in the voice alone and 156 of 208 in the finished mix. This does not replace `listen`. Weakest: lines 2, 4, 5, 7 and 11 |
| Video file | read with ffprobe, decoded once without errors, no black frames, frames on both sides of every join looked at |
| Brightness | average 166 (at least 150 wanted) |
| Pictures looked at | whole film at 8 frames per second before the last corrections, then the final film at 1 frame per second, close-ups of all Norbu poses and of the three grown-ups, a still of every text |

No money was spent: voice, pictures and music are the ones already bought.

## Every text on screen

- On the machine: SOCKS; on its dial: 3, 7, 12, 18, then spinning stripes with no number
- Shouts: CRASH! (twice), SPLAT!, POP!, PUFF!
- Ribbon: Gola
- Slate: 3 + 4 = 7 (with a small yak under the 3 and four small feet under the 4)
- Yak blankets: 4, 4, 4, later 6, 6, 6
- Banner: 4 + 4 + 4 = 12 and 3 × 4 = 12
- Balloons: 4, 8, 12, later 6, 12, 18
- Last card: REMEMBER / Equal groups: 4, 4, 4 / 3 groups of 4 make 12 / 3 × 4 = 12

All rows of the last card can be read together for about 4.9 s, and the spiders stay clear of the writing.

## Fixed in the review

- Norbu's face, the snowman and the SOCKS sign were sliced by the frame edge in several shots: new framing
- Socks flew across the SOCKS sign, and balloons touched the socks on the horns: moved
- SPLAT!, POP! and PUFF! were too short to read: they stay longer
- Stitched numbers looked ragged: redrawn as solid patches with a neat seam
- The yaks behind the window hid each other: rearranged so that all three can be seen
- The spiders were too small to count: closer shot, eight legs and eight lit feet each
- Smaller snow balls, a door that matches the painting, closed eyes for the sleeping machine
- Sound effects turned down in the lines where they sat on top of words
- Eight frames missing at the joins between render parts: put back
- Last card: rows arrive sooner, spiders smaller and to the side

## For a teacher to confirm

- "Three and four is seven" is Norbu's wrong idea (he adds yaks and feet). Is it clear to a Class 2 child that this is the mistake?
- 3 × 4 is read as "three groups of four", with the number of groups first, as in the script
- The answer for the two spiders is never said or shown; the film ends on that open question

## Could not be judged here

- The sound itself: nobody has listened to it. Please check the balance, the timing of the effects on the jokes, and how the voice says "Norbu", "Gola" and "Wheee"
- Whether children really laugh
