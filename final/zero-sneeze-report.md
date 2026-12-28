# zero-sneeze: final 4K film

"Is Work That Earns Zero Worth Zero?" (Class 6, non-economic activities)

| | |
|---|---|
| Length | 156.0 s (2 min 36 s), 9360 frames |
| Size | 307,952,059 bytes (308 MB), about 15.8 Mbit/s |
| Picture | 3840x2160, 60 frames a second, h264, yuv420p (bt709, limited range) |
| Quality | crf 21, jpeg quality 90, scale 2 |
| Sound | AAC 48 kHz, the finished mix copied without encoding it again |

## Put the pieces together

    cat zero-sneeze.mp4.* > zero-sneeze.mp4
    sha256sum -c zero-sneeze.sha256

## Checks

| Check | Result |
|---|---|
| Format (ffprobe) | 3840x2160, 60/1, h264, yuv420p, aac |
| Number of frames | 9360 in the file and 9360 decoded = 156.0 x 60 |
| Frame times | every step is exactly 1/60 s, none missing |
| One full decode, picture and sound | no errors |
| Black frames in the whole film | none (darkest frame has an average brightness of 71 of 255) |
| The 38 joins between parts | no black, missing or frozen frame, no unexpected jump |
| Sound | the AAC data is identical to the mix, same length as the picture |
| Fast start | yes, the index is before the picture data |
| 9 frames looked at (6, 30, 49, 73, 90, 107, 124, 140, 149 s) | complete and sharp |
| Pieces joined again | same sha256 as the whole film |

Not checked: nobody listened to the sound or watched the film from start to end at normal speed.

## Render

- 31 minutes for the final render on 4 processor cores: 39 silent parts of 4 seconds, three browsers side by side with one tab each. Joined without encoding again. No part failed.
- Speed test on 60 frames: one browser with 2, 3 or 4 tabs took 18.1, 18.6 and 17.8 s; swangle 18.0 s and angle-egl 18.8 s. Three browsers needed 12.4 s for the same work. All test files were identical.
- The film was rendered twice (the first time took 32 minutes). The kit's settings alone gave full-range video (yuvj420p), not the yuv420p that was asked for. The final render adds one Remotion option, `colorSpace: 'bt709'`. In a sample frame the average colours agree with the browser's own picture to within 2 of 255 levels.
- Nothing in the film was changed.

`poster.jpg` is the film at 70 s.
