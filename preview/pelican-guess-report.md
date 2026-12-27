# The Pelican Who Knew Only One Number (pelican-guess, Class 6, 6-fegp1-03)

Preview: 1280 x 720, 30 frames a second, with sound, 2:39 (under 2:40), 41.7 MB.

## Checks and their results

| Check | Result |
|---|---|
| `node kit/film.mjs check pelican-guess` | passes: 1721 moments drawn, no crash, no broken number |
| Types | no error in this film |
| `FILMS=pelican-guess npm test` | 19 of 19 pass |
| `number-check.mjs` | passes: all 10,000 starts from 0000 to 9999 worked out |
| `screen-check.mjs` (new) | passes: 1283 numbers read back from the drawn film (both rails, the seats, the slates, the beak, the boats, the ball counter), each compared with the right answer at its spoken word. It also proves that line 15 shows only 3, 5, 7, 9 and gives nothing away |
| `mix` | done: the voice is 8.4 to 17.4 dB above everything else, the music plays until 158 s of 159 s |
| Preview file | h264, yuv420p, faststart; 4770 frames, 159.0 s, decoded once from start to end without errors, no black frame, joins looked at |
| Looked at by eye | one frame per second of the whole film; 8 per second for the parts where people change pose; large views of the faces; each text at the moment it is fully shown |
| `listen` | not run: its speech model cannot be reached here |

## Every text on screen

| Text | Where | First shown at |
|---|---|---|
| 6174 | inside Potli's beak | 0:06, 0:17, 0:33, 2:11, 2:20 |
| Biggest, Smallest | enamel signs on the machine, with brass - and = buttons | 0:19 onwards |
| ? | slate | 0:23 |
| PLOP! | beside the drop of foam | 0:26 |
| 8 9 3 5 | painted buoys in the seats | 0:29 |
| 9000 | Sahil's slate | 0:31 (stays until it falls at 0:54) |
| 9853, 3589, 6264 | rails and seats | 0:38 to 0:43 |
| 6642, 2466, 4176 | rails and seats | 0:44 to 0:46 |
| 7641, 1467, 6174 (twice) | rails and seats | 0:47 to 0:51 |
| SPLOOSH! | on the foam | 0:59 and 1:16 |
| 1 1 3 5 | buoys | 1:05 |
| 100 | Pihu's slate | 1:06 |
| 5311, 1135, 4176, then 7641, 1467, 6174 | rails and seats | 1:10 to 1:13 |
| 8935 and 1135, then 6174 | buoys rolling into one funnel | 1:18 to 1:20 |
| 6174, 7641, 1467, 6174, with - and = | the loop inside the machine | 1:27 to 1:34 |
| 7777, 7777, 0000 | rails and seats | 1:36 to 1:40 |
| HIC! | beside the machine | 1:41 |
| 6 1 7 4; 5200, 5175, 5994, 5355, 1998, 8082, 8532, 6174 | the island; the sail of the boat that needs seven turns | 1:43 to 1:49 |
| 2026, 2111, 5355, 4321, 2246, 2358 | the sails of the other boats, each in the ring for the turns it still needs | 1:43 |
| Magic Number of Kaprekar | ribbon carried by two gulls | 1:46 |
| 2111, 1112, 0999 | rails and seats; the zero gets a safety belt | 1:49 |
| 6 1 7 4 | the lit window on the roof | 1:52 |
| 3 5 7 9 | seats, the viewer's turn | 2:02 |
| 9753, 3579, 6174 | rails and seats | 2:10 |
| 0000, 0001, 0002 ... 6174 | the ball counter | 2:21 to 2:25 |
| REMEMBER / Pick four digits, not all the same / Biggest take away smallest / Again and again: 6174 | last card, all rows together for about 5 seconds | 2:33 to the end |

## What the review fixed

- Slates, signs and digits that were cut by the frame edge, or hidden behind a child, foam, dust, a glow or Potli's beak.
- Two numbers that appeared before the narrator said them, and Pihu's first answer (4176), which was never complete for a moment.
- The sums on the panel are hidden by a striped shutter whenever people or foam stand in front of them.
- Outlines that made the numbers on the sails too heavy.
- Pihu's eyes at the edge of her cheek in two poses; confetti across her face.
- Potli's head cut off on top of the mountain of balls; flags over his face; a gull and a fish half in the picture.
- Pihu now looks at Potli (not away from him) in the two scenes where they turn round.
- Both "Pffft!" sounds are made in code: at 0:12, and right after "sit down" at 2:31.
- `film.json`: the ending is 7.5 seconds instead of 3.5, so that the last card can be read. Script, brief and money record are unchanged.

## For a teacher to confirm

- The page numbers in the NCERT book. The brief still says that they are to be added; the name "Magic Number of Kaprekar" comes from the kit's own syllabus list.
- That writing the zero in front (0999 as a four-digit row) is how the class does it.
- The boats show some numbers that the narrator does not say. They are right, but they are extra.

## What could not be judged

- Nobody has heard the sound here. The levels were measured, but the jokes' timing by ear, the two "Pffft!" sounds and the clearness of each word need a listener.
- The film was reviewed as still frames, not watched at full speed.
