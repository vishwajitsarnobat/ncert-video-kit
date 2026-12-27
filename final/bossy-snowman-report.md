# bossy-snowman: final 4K film

"Who Stole the Snowman's Shade?" (Class 4, chapter 4-deev1-10)

| | |
|---|---|
| Length | 2 min 8 s (128.0 s, 7680 frames) |
| Size | 199,012,385 bytes (199 MB), about 12.4 Mbit/s |
| Picture | 3840x2160, 60 frames a second, h264 High, 8-bit 4:2:0 |
| Sound | AAC, 48 kHz, copied unchanged from `mix.m4a` |
| Settings | the kit's own: crf 21, jpeg quality 90, scale 2 |
| Render time | 37 min 55 s on 4 cores, 32 parts of 4 s, no part failed |

## Put the film together

    cat final/bossy-snowman.mp4.* > bossy-snowman.mp4
    sha256sum -c final/bossy-snowman.sha256

## Checks

| Check | Result |
|---|---|
| Size, frame rate, codecs | 3840x2160, 60/1, h264, aac: correct |
| Pixel format | `yuvj420p`, not the literal `yuv420p`: see below |
| Frames | 7680, expected 128.0 x 60 = 7680 |
| Frame times | evenly spaced over the whole film, no gap or repeat |
| Full decode | 7680 frames, no errors |
| Black frames | none |
| The 31 joins | frame-to-frame change measured around each: no freeze or jump at a join |
| Sound | identical to `mix.m4a` (same checksum), 128.0 s |
| Faststart | yes |
| 8 frames over the film, looked at reduced in size | complete and sharp |

Not checked: nobody watched the film from start to end or listened to it after joining.

## Pixel format

ffprobe names the format `yuvj420p`. It is the same 8-bit 4:2:0 layout as `yuv420p`,
marked as full range. The kit's settings ask for `yuv420p`, but because its frames are
JPEG pictures the encoder writes the full-range form. It was left as it is: changing it
needs a second encoding or settings other than the kit's.
