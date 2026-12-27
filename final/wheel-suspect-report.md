# wheel-suspect: final 4K film

"Who Is Turning the Giant Wheel?", Class 5, chapter 5-eeev1-07

- Length: 172.0 s (2 min 52 s), 10320 frames
- Size: 358,286,860 bytes (358 MB), about 16.7 Mbit/s
- Picture: 3840x2160, 60 frames a second, h264 High, 4:2:0, crf 21, jpeg quality 90, scale 2
- Sound: AAC LC, 48 kHz stereo, copied unchanged from the film's mix
- Render time: about 44 minutes on 4 processor cores

## Put the film together

    cd final
    cat wheel-suspect.mp4.?? > wheel-suspect.mp4
    sha256sum -c wheel-suspect.sha256

## How it was rendered

43 silent parts of 4 seconds with the kit's own quality settings, three browsers side by side with concurrency 2 each. Joined without encoding again, faststart on. In a test of 60 frames, concurrency 2, 3 and 4 and the `swangle` and `angle-egl` options gave byte-identical files at nearly the same speed; several browsers side by side were faster. No part had to be repeated.

## Checks

| Check | Result |
| --- | --- |
| Size, frame rate, codecs | 3840x2160, 60/1, h264, aac: as wanted |
| Pixel format | 4:2:0, 8 bit, full colour range: ffprobe prints `yuvj420p`, see below |
| Number of frames | 10320 = 172.0 x 60 |
| Times of frames | even, no gap and no double |
| Full decode | no errors, picture and sound |
| Black frames | none in the whole film |
| Frozen pictures (0.3 s or longer) | none |
| 42 joins | the step over each join fits the movement before and after it; nothing missing or black |
| Sound | identical to the mix, same length as the picture |
| Faststart | index is at the front of the file |
| 8 frames looked at (5, 25, 51, 75, 90, 108, 142, 164 s) | complete and sharp |

## Worth knowing

- The settings ask for `yuv420p`, and the picture is 4:2:0. Because the kit renders from jpeg frames, the file is marked as full range, and ffprobe calls that `yuvj420p` (colour matrix bt470bg). It was left as the kit makes it, because changing it would mean encoding again.
- The sound was checked by comparing data and decoding, not by listening.
