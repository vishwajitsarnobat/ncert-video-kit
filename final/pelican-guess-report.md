# pelican-guess: final 4K film

"The Pelican Who Knew Only One Number" (Class 6 Mathematics)

- **Length:** 159.0 s (2 min 39 s), 9540 frames
- **Size:** 260,759,084 bytes (261 MB), about 13.1 Mbit/s, in 3 pieces
- **Picture:** 3840x2160, 60 frames a second, h264 High, yuv420p (bt709, limited range), crf 21, jpeg quality 90, scale 2
- **Sound:** AAC stereo, 48 kHz, copied from the film's own mix without encoding again

## Put it together

    cat pelican-guess.mp4.* > pelican-guess.mp4
    sha256sum -c pelican-guess.sha256

## Checks

| Check | Result |
|---|---|
| Format (ffprobe) | 3840x2160, 60/1, h264, yuv420p, aac |
| Number of frames | 9540 = 159.0 x 60, evenly spaced, no gaps |
| Full decode, picture and sound | all 9540 frames, no errors |
| Black frames | none |
| The 39 joins | no missing or black frames, no jump in the picture |
| Sound | identical to the mix, 159.0 s, starts at 0 |
| Faststart | yes, the index is at the front |
| 8 frames over the film, by eye | complete and sharp |

Not checked: nobody listened to the sound or watched the film in real time.

## Render

- 40 silent parts (39 of 4 seconds, one of 3), joined without encoding again
- 31 min 30 s on 4 processor cores: two renders side by side, concurrency 2 each. No part failed.
- Test speeds: one render alone 4.3, 4.6 and 4.7 frames a second with concurrency 2, 3 and 4; two side by side 5.1
- `swangle`, `angle` and `angle-egl` were no faster. The headless Chrome shell was about a quarter faster than full Chrome, with the same pictures (no visible difference in lossless stills), so it was used.
- The film was rendered twice. The kit's settings alone gave full-range video (yuvj420p), not the yuv420p that was asked for. The final render adds one Remotion option, `colorSpace: 'bt709'`. In a frame compared, the average colours agree within 1 of 255.
- Nothing in the film was changed.
