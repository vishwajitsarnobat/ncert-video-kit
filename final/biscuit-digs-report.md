# biscuit-digs: final 4K film

- Length: 153.000 s (2 min 33 s), 9180 frames
- Size: 191,416,377 bytes (191 MB), about 10 Mbit/s
- Picture: 3840x2160, 60 frames a second, h264, crf 21, jpeg quality 90, scale 2
- Sound: AAC, 48 kHz stereo, copied from the film's mix without encoding it again

## Put the pieces together

    cat biscuit-digs.mp4.* > biscuit-digs.mp4
    sha256sum -c biscuit-digs.sha256

## Checks

| Check | Result |
| --- | --- |
| Size, rate, codecs (ffprobe) | 3840x2160, 60/1, h264, aac: right |
| Pixel format | 8-bit 4:2:0, reported as `yuvj420p` (see the note) |
| Frames | 9180 = 153 x 60: exact |
| Frame times | all 9180 evenly spaced, no gap or double |
| Sound | same checksum as the mix, 153.000 s |
| Faststart | yes, the index is before the data |
| Full decode | no errors |
| Black frames | none in the whole film |
| 38 joins between parts | no missing frames and no jump: the largest mean change is about 0.6 of 255 |
| 8 frames looked at (3, 24, 41, 57, 73, 95, 118, 151 s) | complete and sharp |
| Pieces joined again | same sha256 as the whole film |

Not checked: nobody has watched or listened to the film from start to end in this step.

Note on the pixel format: the kit's settings ask for `yuv420p`, and the render was given exactly that. With jpeg frames and
no colour space set, the renderer keeps the full brightness range, and ffprobe shows this as `yuvj420p`. It is the same 4:2:0 layout,
marked as full range in the file. It was left as it is, to keep the kit's settings and the approved colours.

## Render

- 39 silent parts (4 seconds each, the last one 1 second), joined without encoding again
- Time: 27 min 36 s on 4 processor cores
- Speed test on 60 frames: concurrency 2, 3 and 4 gave 3.80, 3.72 and 3.67 frames a second. The `swangle` and `angle-egl`
  options gave the same speed and identical pictures, so the normal setting was used.
- Two renders side by side (concurrency 3 and 2) used the processor fully: about 5.5 frames a second
