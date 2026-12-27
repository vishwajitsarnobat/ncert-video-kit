# panda-lift: final 4K film

"How Many Can Fit in the Lift?" (Class 1, adding and taking away with small numbers)

| | |
|---|---|
| Length | 93.0 s (1 min 33 s), 5580 frames |
| Size | 192,602,595 bytes (about 193 MB), in pieces of 90 MB |
| Picture | 3840x2160, 60 frames a second, h264, yuv420p (bt709) |
| Quality | crf 21, jpeg quality 90, scale 2 |
| Sound | AAC stereo 48 kHz, the finished mix copied without encoding it again |

## Put the pieces together

Inside the `final` folder:

    cat panda-lift.mp4.* > panda-lift.mp4
    sha256sum -c panda-lift.sha256

## Checks

| Check | Result |
|---|---|
| Format (ffprobe) | 3840x2160, 60/1, h264, yuv420p, aac |
| Number of frames | 5580 = 93.0 x 60, all 5580 decoded |
| Frame times | every step is exactly 1/60 s |
| One full decode, picture and sound | no errors |
| Black frames | none (darkest frame has an average brightness of 151 of 255) |
| The 23 joins | no black or missing frame, movement goes on evenly; the 8 frames around each join are all different, so none is repeated |
| Sound | identical to the mix (same MD5) |
| Faststart | yes, the index is before the picture data |
| 8 frames looked at (2, 11, 23.5, 34, 47, 55, 66, 87 s) | complete; a part of the frame at 49.5 s was looked at in full size: sharp |
| Pieces joined again | same sha256 as the whole film |

Not checked: nobody listened to the sound or watched the film from start to end in this step.

## Render

- 26 minutes on 4 processor cores: 24 silent parts of 4 seconds (the last is 1 second), three processes with concurrency 2, joined without encoding again. No part failed.
- Speed test on 80 frames: concurrency 2, 3 and 4 took 21.7, 20.8 and 20.9 s; swangle 21.5 s, angle-egl 21.9 s. All files were identical, so the default graphics setting was kept.
- The film was rendered twice (the first time took 25 minutes). The kit's settings alone give full-range yuvj420p, not the yuv420p that was asked for. The final render adds one setting, `colorSpace: 'bt709'`. One frame compared between the two differs by about 2.6 of 255 levels on average.
- Nothing in the film was changed.
