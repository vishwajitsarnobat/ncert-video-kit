# fur-coat: final 4K film

"Why Is My Sandwich Wearing a Fur Coat?" (Class 5, food spoilage)

| | |
|---|---|
| Length | 120.000 s (2:00), 7200 frames |
| Size | 211,909,871 bytes (212 MB), in 3 pieces |
| Picture | 3840x2160, 60 frames a second, h264 High, yuv420p, bt709 |
| Sound | AAC, 48 kHz stereo, copied from the finished mix |
| Quality | crf 21, jpeg quality 90, scale 2 (the kit's own settings) |
| Poster | the frame at 5.4 s, 1280x720 |

## Put the film together

    cat fur-coat.mp4.* > fur-coat.mp4
    sha256sum -c fur-coat.sha256

## Checks

| Check | Result |
|---|---|
| Format (ffprobe) | 3840x2160, 60/1, h264, yuv420p, aac |
| Number of frames | 7200 = round(120.0 x 60) |
| Frame times | evenly spaced from the first frame to the last |
| Full decode, stopping at any error | no errors, 7200 frames |
| Black frames | none in the whole film |
| The 29 joins | no black, missing or repeated frames, movement goes on evenly |
| Sound | the AAC data is identical to the finished mix |
| Faststart | yes, the index is at the front of the file |
| 8 frames looked at (3.3, 15.5, 26, 41, 52, 74, 101, 119.9 s) | complete and sharp |

Nobody has listened to the sound in this step: it is the approved mix, unchanged.

## Render

33 min 47 s for 30 parts of 4 seconds, on 4 processor cores without a graphics card. No part failed.

- Chrome drew with `swangle`: about 8 % faster than the default. 60 frames compared with the default came out identical.
- One setting was added to the kit's own: `colorSpace: 'bt709'`. Without it the kit's settings give full-range yuvj420p instead of yuv420p. The colours were compared with a lossless frame and match it as well as the default does.
- Nothing in the film was changed.
