# dizzy-monkey: final 4K film

"Why Won't the Lid Fit Its Own Hole?" (Class 6, rotational symmetry)

| | |
|---|---|
| Length | 155.0 s (2 min 35 s), 9300 frames |
| Size | 232,815,618 bytes (233 MB), about 12.0 Mbit/s |
| Picture | 3840x2160, 60 frames a second, h264, yuv420p (bt709, limited range) |
| Quality | crf 21, jpeg quality 90, scale 2 |
| Sound | AAC stereo 48 kHz, the finished mix copied without encoding it again |

## Put the pieces together

    cat dizzy-monkey.mp4.* > dizzy-monkey.mp4
    sha256sum -c dizzy-monkey.sha256

## Checks

| Check | Result |
|---|---|
| Format (ffprobe) | 3840x2160, 60/1, h264, yuv420p, aac |
| Number of frames | 9300 = 155.0 x 60 |
| Frame times | every step is exactly 1/60 s, none missing |
| One full decode, picture and sound | no errors |
| Black frames in the whole film | none (darkest frame has an average brightness of 165 of 255) |
| The 38 joins between parts | no black, missing or repeated frame, no unexpected jump |
| Sound | the AAC data is identical to the mix |
| Faststart | yes, the index is before the picture data |
| 8 frames looked at (5, 24, 41, 55, 67, 83, 107, 133 s) | complete and sharp |
| Pieces joined again | same sha256 as the whole film |

Not checked: nobody listened to the sound or watched the film from start to end at normal speed.

## Render

- 32 minutes for the final render on 4 processor cores: 39 silent parts of 4 seconds (the last one 3 seconds), two processes side by side (concurrency 4 and 2). Joined without encoding again. No part failed.
- Speed test on 48 frames: concurrency 2, 3 and 4 took 15.2, 14.2 and 13.9 s; at concurrency 4, swangle took 14.1 s and angle-egl 13.9 s, no gain, so the default was kept.
- The kit's settings alone gave full-range video (yuvj420p), not the yuv420p that was asked for. The first render was stopped after a few parts and started again with one more Remotion option, `colorSpace: 'bt709'`. In a frame compared, the average colours agree within 1 of 255.
- Nothing in the film was changed.

The poster is the film at 2.5 s.
