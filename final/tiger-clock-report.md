# tiger-clock: final 4K film

"When Will the Goat Meet the Tiger?" (Class 6, common multiples and common factors)

| | |
|---|---|
| Length | 175.0 s (2 min 55 s), 10500 frames |
| Size | 266,491,544 bytes (266 MB), about 12.2 Mbit/s |
| Picture | 3840x2160, 60 frames a second, h264 High, yuv420p, bt709 |
| Quality | crf 21, jpeg quality 90, scale 2 |
| Sound | AAC stereo 48 kHz, the finished mix copied without encoding it again |

## Put the pieces together

    cat tiger-clock.mp4.* > tiger-clock.mp4
    sha256sum -c tiger-clock.sha256

## Checks

| Check | Result |
|---|---|
| Format (ffprobe) | 3840x2160, 60/1, h264, yuv420p, aac |
| Number of frames | 10500 in the file and 10500 decoded = 175.0 x 60 |
| Frame times | every step is exactly 1/60 s, none missing |
| One full decode, picture and sound | no errors |
| Black frames in the whole film | none (darkest frame has an average brightness of 130 of 255) |
| The 43 joins between parts | no black or missing frame, no unexpected jump |
| Sound | the AAC data is identical to the mix |
| Faststart | yes, the index is before the picture data |
| 8 frames looked at (3, 22.5, 45, 65, 87.5, 107.5, 140, 166 s) | complete and sharp |
| Pieces joined again | same sha256 as the whole film |

Not checked: nobody listened to the sound or watched the film from start to end at normal speed.

## Render

- 43 minutes for the final render on 4 processor cores: 44 silent parts of 4 seconds (the last one 3 seconds), two processes side by side with concurrency 2 each. Joined without encoding again. No part failed.
- Speed test on 72 frames: concurrency 2, 3 and 4 took 23.9, 21.7 and 22.5 s; swangle 21.8 s and angle-egl 22.5 s. All five files were identical. Two processes side by side were faster than one.
- The film was rendered twice. The kit's settings alone gave full-range video (yuvj420p), not the yuv420p that was asked for. The final render adds one Remotion option, `colorSpace: 'bt709'`. In a frame compared, the average colours agree within 1 of 255.
- Nothing in the film was changed.
