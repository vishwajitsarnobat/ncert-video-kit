# Why Does the Snail's Boat Keep Sinking? (snail-boat, Class 4, 4-deev1-07)

**Finished.** One 720p preview with narration, music and sound effects. Length 2:06 (limit 2:15).

## Checks

| Check | Result |
|---|---|
| `check snail-boat` | passed: 1354 moments, no crashes, no broken numbers |
| Types check, this film's files | no errors |
| `FILMS=snail-boat npm test` | 19 of 19 passed |
| `mix` | done; the voice is 8.2 to 12.0 dB above music and sounds in every line; the music fades out over the last second and a half |
| `listen` | not run (its speech model cannot be reached here) |
| File | 1280x720, 30 fps, h264, yuv420p, aac sound, faststart, 126.0 s, 3780 frames, under 45 MB |
| Decoding | whole file decoded once, no errors |
| Black, missing or flashed frames | none. Every frame was compared with its neighbours; only the camera shakes on the splashes and thuds stood out, and a sample of those was looked at |
| Pictures looked at | one frame a second of the whole film; 8 a second where people act or hands hold things (6 a second from 0:18 to 0:23); large close-ups of the faces; a large still of every text. After the last camera fix, the three changed parts were looked at in stills and at 8 a second where people act |

## Every text on screen

| Text | Where | When |
|---|---|---|
| ZOOM | side of the foil boat | 0:06, 0:52, 1:15 to 1:22, 1:28 |
| Captain Zoom | ribbon | 0:09 |
| START | cloth banner between lily stems | 0:14, 1:15 |
| ZOOM | pebble | 0:26, 0:39, 0:45 |
| ZOOM | foil ball | 0:44 |
| same weight | card on the brass balance | 0:54 |
| Will it float? | hanging wooden board | 1:37 |
| FINISH | cloth banner | 1:43 |
| ZOOM | pumpkin | 1:48 |
| REMEMBER | last card | 1:57 |
| Heavy or light is not the whole story | last card | 1:58 |
| A tight ball of foil sinks | last card | 1:58 |
| The same foil, made hollow, floats | last card | 1:59 |
| A hollow shape pushes away more water | last card | 1:59 |

All four rows of the last card stay together for about 6 seconds.

## Fixed in the review

- A picture layer that sometimes failed to draw left the water out of single frames. The cause is removed.
- Splashes looked like glass spikes and hid faces and names. They are now round fingers of water, behind the boat, pumpkin and bowl.
- A big leaf covered the captain's hat and touched his name ribbon. It now comes in after the ribbon and tips its water beside the hat.
- START and FINISH touched the stripes of their banners. The letters are now centred.
- The water line cut through ZOOM when the frog sat in the boat. The boat now sits deeper, so the name is whole.
- The uncle's and the captain's heads were cut by the frame in some shots. The camera now follows whatever sinks.
- Meher's foil could not be seen while she squeezed it. It is now between her hands, getting smaller.
- The hollow cup hung half out of the picture before its turn. It now comes down on "wide".
- The posts of the jetty ended in open water. They now reach the ground.
- People at the pond showed a sliver in front of the marble edge. They are now cut off exactly behind it.
- The last card stays longer: the film's ending went from 4 to 8 seconds in `film.json`, and the length in `data/timing.json` from 122 to 126 seconds. No word time changed.

## For a teacher to confirm

- A whole ripe pumpkin floats. The chapter lists pumpkin as something to test and gives no answer.
- A steel bowl floats when it is empty and set down gently and level.
- "Pushes away more water, so the water pushes back harder" is not in the chapter. It comes from a general source on buoyancy, named in the film's brief.
- The drawing with the blue water drops (0:58 to 1:08) is a sketch: one drop for the ball, three for the cup. The true ratio for aluminium is up to about 2.7. The picture does not say "not to scale".

## Could not be judged here

- The sound was measured, not heard: jokes, stress on words, and how well each effect sits on its moment need a listener.
- Whether children laugh.
- The uncle keeps the same folded-arms pose in most shots, because only two poses of him were drawn.
