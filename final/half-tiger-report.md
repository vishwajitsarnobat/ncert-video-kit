# half-tiger: final 4K film

"Where Is the Other Half of the Tiger?" (Class 4, mirror halves and the line of symmetry)

| | |
|---|---|
| Length | 126.0 s (2 min 6 s), 7560 frames |
| Size | 187,299,490 bytes (187.3 MB), about 11.9 Mbit/s |
| Picture | 3840x2160, 60 fps, h264 High, yuv420p, bt709 |
| Sound | AAC stereo 48 kHz, copied unchanged from the film's mix |
| Settings | crf 21, jpeg quality 90, scale 2 |

## Put the pieces together

    cat half-tiger.mp4.* > half-tiger.mp4
    sha256sum -c half-tiger.sha256

## Checks

| Check | Result |
|---|---|
| ffprobe: 3840x2160, 60/1, h264, yuv420p, aac | passed |
| Frames: 126.0 x 60 = 7560 | 7560 in the file, 7560 decoded, all evenly spaced |
| Full decode of picture and sound | no errors |
| Black frames | none |
| Frozen stretches of half a second or more | none |
| The 31 joins between parts | no missing or repeated frames. At 116.0 s the picture jumps exactly on a join: this is a change of pose in the film, and the same frames rendered in one piece show the same jump |
| Sound identical to the mix | yes, same checksum |
| Faststart | yes, the index is before the picture data |
| 8 frames looked at (9, 21.5, 30, 43, 60, 75, 99.5, 119 s) | complete and sharp |
| Pieces joined again | same checksum as the whole film |

Not checked: nobody listened to the sound or watched the film from start to end at normal speed.

## Render

- 29 minutes for the final render: 32 silent parts of 4 seconds, two processes side by side with concurrency 3 each, on 4 processor cores. Joined without encoding again. No part failed.
- Speed test on one part: concurrency 2, 3 and 4 took 55.1, 53.9 and 54.3 s; swangle and angle-egl both took 54.2 s, with identical pictures in the frames compared. The default was kept.
- One setting was added to the kit's own: `colorSpace: 'bt709'`. Without it the kit's settings give full-range yuvj420p, not the yuv420p that was asked for. A first render without it was stopped after 13 parts and started again. In two frames compared, the average colours were the same with and without it.
- The film itself was not changed.
