# empty-bottle: final 4K film

- Length: 174.0 s (2 min 54 s), 10440 frames
- Size: 357,667,403 bytes (358 MB), in 4 pieces of up to 90 MB
- Picture: 3840x2160, 60 frames a second, h264 High, 4:2:0, crf 21, jpeg quality 90, scale 2
- Sound: AAC stereo, 48 kHz, copied unchanged from the mix
- Faststart: on

Put the pieces together and check them, inside this folder:

    cat empty-bottle.mp4.* > empty-bottle.mp4
    sha256sum -c empty-bottle.sha256

## Checks

| Check | Result |
| --- | --- |
| Size, frame rate, codecs (ffprobe) | 3840x2160, 60/1, h264, aac: OK |
| Pixel format | `yuvj420p`, which is yuv420p with full-range colour (see below) |
| Frames | 10440 found, 10440 expected: OK |
| Time between frames | the same for every frame, no gaps: OK |
| Full decode, picture and sound | no errors |
| Black frames | none |
| Joins between parts | all 43 compared with the frames around them: no jump, no missing frame |
| Sound against the mix | identical |
| 8 frames over the whole film, looked at reduced in size | complete and sharp |

Not checked: the film was not watched or listened to in real time.

## Pixel format

The kit's settings ask for yuv420p. Because the frames are made as JPEG, the renderer marks the film as full range, and ffprobe calls that `yuvj420p`. The samples are the same 8-bit 4:2:0. It was left as the kit makes it, since changing it means encoding the film again. A player that ignores the full-range mark would show slightly stronger contrast.

## Render

- 44 silent parts of 4 s, joined without encoding again
- 38 minutes on 4 processor cores, with 4 browsers of one tab each; no part had to be repeated
- One browser took about 0.29 s a frame with 2, 3 or 4 tabs, and `swangle` and `angle-egl` were no faster. Four browsers took about 0.20 s a frame. The test clips from all five one-browser settings were identical.
