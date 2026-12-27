# bin-dinner: final 4K render

"What Do You Feed a Dustbin?" (Class 3, 3-ceev1-12)

- **Length:** 2 min 14 s (134.000 s), 8040 frames
- **Size:** 250,844,421 bytes (251 MB), in 3 pieces of up to 90 MiB
- **Picture:** 3840x2160, 60 frames a second, h264, yuv420p, crf 21, jpeg quality 90, scale 2
- **Sound:** the film's own mix (aac, 48 kHz), copied without encoding again
- **Render time:** about 43 minutes on 4 processor cores, concurrency 4, in 34 silent parts of 4 seconds, joined without encoding again

## Put the pieces together

    cat bin-dinner.mp4.* > bin-dinner.mp4
    sha256sum -c bin-dinner.sha256

## Checks

| Check | Result |
|---|---|
| Format (ffprobe) | 3840x2160, 60/1, h264, yuv420p, aac |
| Frames | 8040, exactly length x 60; every frame evenly spaced |
| Full decode, picture and sound | no errors |
| Black frames | none (average brightness of a frame never below 95 of 255) |
| The 33 joins | no jump, black or repeated frame: change across each join is in line with the frames beside it |
| Sound | identical to the film's mix, 134.000 s |
| Faststart | yes |
| 8 frames looked at (6, 30, 48, 66, 89, 98, 112, 128 s) | complete and sharp |
| Pieces joined again | same sha256 as the whole film |

Not checked: nobody listened to the sound or watched the film from start to end after this render.

## Worth knowing

The kit's settings alone give full-range video (yuvj420p). To get true yuv420p, the render also used Remotion's `colorSpace: 'bt709'`. On a test frame the colours were about 2 levels in 255 darker than the source, too little to see. Nothing in the film was changed.

The poster is the moment at 81.5 s.
