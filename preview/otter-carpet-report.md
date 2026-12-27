# otter-carpet: preview report

Class 6 Mathematics, Patterns in Mathematics, `6-fegp1-01`. Idea: adding the odd numbers in order always makes a square number.

## The film
- Length 2:36 (156.0 s), 1280 x 720, 30 frames a second, h264, yuv420p, faststart, AAC sound, 41.8 MB.
- No money was spent in this stage. `data/spend.json` is unchanged.

## Checks

| Check | Result |
|---|---|
| `check otter-carpet` | passes, 1670 moments. One hint: the picture `floor_blur` is used for only 1 second |
| Types check for this film | no errors |
| `FILMS=otter-carpet npm test` | 19 of 19 pass |
| `count-check.mjs` (new, in the film's folder) | passes: patches in every layer, otters, tags, flags and sums are right in 2801 drawings, compared with the table in the brief |
| `mix` | done. The kit measures the voice 8.7 to 18.2 dB above the rest on every line; music plays until 155 s and the last second fades out |
| Finished file | ffprobe as above, 4680 frames, decoded once without errors, no black frames, no jump at the eleven joins |
| Brightness | average 185 of 255, darkest checked frame 157 |
| `listen` | not run, as agreed |

What was looked at: one frame per second of the whole film; 5 to 8 per second for 0 to 91 s and for the scene with the children at 110 to 122 s; 4 to 5 per second for the rest. Every pose of both children close up. A full-size still of every text.

## Every text on screen

| Line | Text | Written on |
|---|---|---|
| 1, 5 | Carpet Airport | hanging wooden board; with an ice cream splat in line 5 |
| 2 | 1, then 1 + 3 = 4 | flip board |
| 3 | 4 + 3 = 7 | flip board |
| 4, 6 | 4 + 5 = 9 | flip board |
| 6 | 1 + 3 + 5 = 9 | flip board |
| 7 | 1 + 3 + 5 + 7 = 16 | flip board |
| 8 | 1 + 3 + 5 + 7 + 9 = 25 | flip board |
| 6 to 12 | 1, 3, 5, 7, 9, 11 | brass tags, each tied to its layer |
| 10 | 1, 4, 9, 16, 25 | flags on the five carpets |
| 10 | square numbers | cloth banner |
| 11 | ? | flip board, and the empty corner patch |
| 12 | 1 + 3 + 5 + 7 + 9 + 11 = 36 | flip board |
| 13 to 15 | 36, then 35 | brass tag at the front fringe |
| end | the five sums: 1 + 3 = 4, 1 + 3 + 5 = 9, ... = 16, ... = 25, ... = 36 | flip board, each row with a small coloured square; all rows stay together for about 4.6 s |

There are also small drawn "z" shapes over the sleeping otters.

## Fixed in the review
- Several actions landed on the wrong repeat of a word; they now land on the right one. The stamp hits the ticket on "the" and the nose just after "ticket".
- The board showed a wrong sum for a moment (1 + 3 + 5 + 7 = 9) before the new total was said. The total now goes blank first.
- Splashes looked like a glove; they are now a crown of water.
- Dizzy otters looked hurt; now they have spiral eyes and laugh.
- The two eyes above the water (first "Again!") could not be seen; now they can.
- Rohan's feet were cut off while the carpet shakes; the shot is wider.
- Leela's hand touched a number tag, a gull stood at Rohan's hand, and one flag was too close to its neighbour; all moved.
- Ice cream cones fell in front of the board's letters; now behind.
- The banner "square numbers" was covered too soon; it now comes earlier.
- "z" shapes covered otters' faces; moved into the sky.
- Added a small crab that steals the dropped ice cream and later wears it as a hat.

## Changed settings
- `film.json`: the ending is 8 s instead of 5 s, so that the last card can be read; the music is a little quieter under lines 2, 8 and 15.
- `data/timing.json`: only the total length (153 to 156 s) and the mark that the sound exists. Word times are unchanged.
- The airport board is brown wood, not white as in the brief: it is the board from the film's own text file.

## For a teacher to confirm
- The brief says that the chapter PDF has not been read in full and that page numbers are open. Somebody must open it and check them.
- "No square, no sky" is the carpet's own rule in the story. Real carpets need not be square.
- Does the picture in line 9 (two sides, one more patch on each) explain clearly enough why every layer needs two more?

## Could not be judged
- The sound was measured, not heard: voice, jokes, accent, loudness of the effects and the music need a listener.
- The motion was judged from still frames, not by watching the film play.
