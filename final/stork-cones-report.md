# stork-cones: final 4K film

"Forty People, Four Ice Creams. What Went Wrong?" (Class 6, 6-fegp1-04, pictographs)

- Length: 155.000 s (2 min 35 s), 9300 frames
- Size: 306,732,745 bytes (307 MB), about 15.8 Mbit/s, in 4 pieces
- Picture: 3840x2160, 60 frames a second, h264 High, crf 21, jpeg quality 90, scale 2
- Sound: AAC stereo, 48 kHz, copied from the film's mix without encoding it again

## Put the pieces together

    cat stork-cones.mp4.* > stork-cones.mp4
    sha256sum -c stork-cones.sha256

## Checks

| Check | Result |
|---|---|
| Size, rate, codecs (ffprobe) | 3840x2160, 60/1, h264, aac: right |
| Pixel format (ffprobe) | `yuvj420p`, not the literal `yuv420p`: see below |
| Frames | 9300 = 155 x 60: exact, all evenly spaced |
| Full decode, picture and sound | no errors |
| Black frames | none (average brightness never below 161 of 255) |
| The 38 joins | no missing frame, freeze or jump: the change across each join is in line with the frames beside it |
| Sound | same checksum as the mix, 155.000 s |
| Faststart | yes, the index is before the data |
| 8 frames looked at, reduced (5.6, 21, 35.5, 49.3, 65, 93, 122.5, 147 s) | complete and sharp |
| Pieces joined again | same sha256 as the whole film |

Not checked: nobody watched the film from start to end or listened to it after joining.

## Pixel format

The render was given the kit's own settings, which ask for `yuv420p`. With jpeg frames the renderer keeps the full
brightness range, and ffprobe names that `yuvj420p`: the same 8-bit 4:2:0 layout, marked as full range in the file.
It was left as it is, because a plain `yuv420p` needs a second encoding or a colour setting the kit does not use.

## Render

- 39 silent parts (4 seconds each, the last one 3 seconds), joined without encoding again
- Time: 39 min 4 s on 4 processor cores, two renders side by side (concurrency 3 and 2); no part failed
- Speed test on 48 frames: concurrency 2, 3 and 4 took 16.1, 14.7 and 15.9 s. `swangle` and `angle-egl` (concurrency 4)
  took 16.1 and 15.6 s. All five test files were identical, so the normal setting was used.

The poster is the moment at 101.6 s.
