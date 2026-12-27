# camel-swap: final 4K film

"What If Two Camels Swapped Deserts?" (Class 6 Science)

- **Length:** 175.0 s (2 min 55 s), 10500 frames
- **Size:** 296,471,435 bytes (296 MB), about 13.6 Mbit/s, in 4 pieces
- **Picture:** 3840x2160, 60 frames a second, h264 High, crf 21, jpeg quality 90, scale 2
- **Sound:** AAC stereo, 48 kHz, copied from the film's own mix without encoding again

## Put it together

    cat camel-swap.mp4.* > camel-swap.mp4
    sha256sum -c camel-swap.sha256

## Checks

| Check | Result |
|---|---|
| Size, rate, codec (ffprobe) | 3840x2160, 60/1, h264, aac: as wanted |
| Pixel format (ffprobe) | **`yuvj420p`, not `yuv420p`**: see below |
| Number of frames | 10500 = 175.0 x 60, evenly spaced, no gaps |
| Full decode of the picture | all 10500 frames, no errors |
| Black frames | none |
| The 43 joins | no missing or black frames; the one large change (104 s) is a cut in the film itself |
| Sound | identical to the mix, 175.0 s, starts at 0 |
| Faststart | yes, the index is at the front |
| 8 frames over the film, by eye | complete and sharp |

Not checked: nobody listened to the sound or watched the film in real time.

## Pixel format

The render asked for `yuv420p`, as the kit does. With jpeg frames the renderer writes 8-bit 4:2:0 in full colour range, and ffprobe names that `yuvj420p`. It is marked correctly in the file. A plain `yuv420p` label needs another encode or a colour setting that the kit does not use, so it was left as it is.

## Render

- 44 silent parts of 4 seconds, joined without encoding again
- 43 min 37 s on 4 processor cores: two renders side by side, concurrency 2 each
- One render alone gave about 3.6 frames a second with concurrency 2, 3 or 4; two side by side gave 4.5
- `swangle` and `angle-egl` were no faster; the test pictures were identical in every setting
- No part failed or was repeated
