# Queen paratha: Class 3, 3-cemm1-08, "Is It Really Half?"

Preview: `queen-paratha-preview.mp4`, 1280x720, 30 frames per second, with sound. Length **2:09** (129 s).

## Checks

| Check | Result |
|---|---|
| Kit check of the film | passed: 1392 moments, no crash, no broken number |
| Types | no errors in this film |
| Kit tests for this film | 19 of 19 passed |
| Count check of this film (`count-check.mjs`) | passed: halves 50 + 50, quarters 4 x 25, wrong pieces clearly unequal; 40 moments and 525 counts right |
| Sound mix | voice 8.6 to 13.1 dB above the rest (the kit asks for more than 8), loudest point 0.80, music plays to 128 s and fades out |
| Preview file | 44.2 MB, h264, yuv420p, fast start; 3870 frames, decoded once without errors, no black frames at the joins; average brightness 194 of 255 |
| Speech recognition of the mix (`listen`) | **not run**: the speech model cannot be reached here |

Looked at: the whole film at 4 frames per second; the shots where people change pose or hands hold things at 5 to 8 frames per second; close-ups of the painted faces in their different moods; every text below as a full-size still. After the last small fixes the whole film was rendered again and looked at once more at 1 frame per second. One 13-second part (1:05 to 1:18) was then rendered again for the flag fix below and checked with stills.

## Every text on screen

| About | Text | Where |
|--:|---|---|
| 0:21 | HALF? | flag stuck in the huge piece |
| 0:38 | HALF? | flag stuck in the second try |
| 0:59 | half, half | one on each part of the paratha |
| 1:15 | HALF? four times | a flag in each of the four wild pieces |
| 1:28 | quarter, four times | one on each part; again on the four plates at 1:31 |
| 1:38 | quarter, quarter | on the plates while one queen gives hers away |
| 1:47 | HALF?, then HALF | the flag on the two joined quarters; the question mark falls off when Mithu is right |
| 1:53 and 2:04 | 2 quarters = half | banner on the boat, with two small quarters and one half drawn below; it stays to the end, more than 4.5 seconds |

## Fixed in the review

- Two of the wild cuts crossed inside the paratha, so the four pieces added up to more than one whole. The count check found it; now they make exactly one paratha.
- The four chewing queens were too small for the joke, so the camera now passes close along them, with crumbs on every munch.
- The parrot covered a flag, a flag sat too near the edge, and one label sat too near a cut: all moved. The fourth flag stood beside its piece; it is now stuck in it.
- Faces: Imran's turned pose, puffed cheeks, and cropped heads in two shots.
- Boat passengers now sit inside the hull; the fountains droop properly; the confetti mostly stays off faces.
- The tiny crumb lost itself in its own glow; the glow is now softer.

## For a teacher to confirm

- "Equal means the same size" is our own plain wording, for flat pieces of the same paratha. The chapter does not define the word.
- Folding shows equal parts for a flat thing with matching sides. Equal parts can also have different shapes; the film does not go there.

## What could not be judged

- Nobody has listened to it. Loudness was measured, but the voice, the timing of the jokes against their sounds and the feel of the music need a pair of ears.
- The kit's speech recogniser could not run here, so the joined voice track was put together again from the finished voice lines with the kit's own code. Its length and line times match the saved ones.
- Whether children laugh.

## Good to know

- The dark screen with two blinking eyes at about 2:03 is the last joke ("Snip"), not a missing picture.
- If the picture sheets are ever cut again, run `recolour.py` in the film's folder afterwards: it makes the second pair of queens' colours.
- Nothing was bought for this work. The script is unchanged.
