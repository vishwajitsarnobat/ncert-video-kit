# three-hats: final 4K film

- Length: 173.0 s (2 min 53 s), 10380 frames
- Size: 356,378,795 bytes (356 MB), about 16.5 Mbit/s
- Picture: 3840x2160, 60 frames a second, h264 High, 8-bit 4:2:0, crf 21, jpeg quality 90, scale 2
- Sound: AAC 48 kHz, copied unchanged from the film's mix.m4a
- Made in 44 silent parts, joined without encoding again, faststart

## Put the pieces together

    cat three-hats.mp4.* > three-hats.mp4
    sha256sum -c three-hats.sha256

## Checks

| Check | Result |
| --- | --- |
| ffprobe | 3840x2160, 60/1, h264, aac |
| Pixel format | ffprobe says `yuvj420p`, not `yuv420p`: see the note |
| Frames | 10380 = 173.0 x 60, evenly spaced |
| Sound | 173.0 s, checksum equal to mix.m4a |
| Full decode, picture and sound | no errors |
| Black or missing frames | none; brightness of every frame measured |
| The 43 joins | no repeated frame; one large change, at 148.0 s, is the film's own shot change: an unbroken render across it gives the same pictures |
| 8 frames looked at (6, 30, 48, 83, 104, 119, 142, 168 s) | complete and sharp |

Note on the pixel format: `yuvj420p` is yuv420p with full-range brightness. The kit's own settings
(jpeg frames, no colour space given) produce it, and the file is marked correctly as full range.
It was left so, because changing it needs other settings or a second encoding.
The film was not listened to by a person in this step.

## Time

Rendering took about 52 minutes on 4 cores (concurrency 4, about 70 s for each 4 s of film).
Concurrency 2 and 3 were slower; the GL options swangle and angle-egl were no faster.
No part failed to render. A mistake in the frame-counting script made the first part render twice; it was corrected.

`poster.jpg` is the film at 59.5 s.
