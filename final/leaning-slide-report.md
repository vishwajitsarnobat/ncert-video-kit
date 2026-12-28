# leaning-slide: final 4K film

"Who Built the Slide That Leans Backwards?" · Class 6 Mathematics, Measuring Angles

| | |
|---|---|
| Length | 153.0 s (2 min 33 s), 9180 frames |
| Size | 240,026,240 bytes (240 MB), in 3 pieces |
| Picture | 3840x2160, 60 frames a second, h264, yuv420p (bt709), crf 21, jpeg quality 90, scale 2 |
| Sound | AAC, 48 kHz stereo, copied from the film's mix without encoding it again |

## Put the pieces together

    cat leaning-slide.mp4.* > leaning-slide.mp4
    sha256sum -c leaning-slide.sha256

## Checks

| Check | Result |
|---|---|
| Format (ffprobe) | 3840x2160, 60/1, h264, yuv420p, aac |
| Number of frames | 9180 = 153.0 x 60; no gap or repeat in the time stamps |
| Full decode, picture and sound | all 9180 frames, no errors |
| Black frames | none in the whole film |
| The 38 joins | no jump, black or missing frame at any join |
| Sound | identical to the mix (checksum of the AAC data) |
| Fast start | yes, the index is at the front of the file |
| 8 frames looked at (9, 27.5, 49.2, 66, 80.5, 96, 118, 146.5 s) | complete and sharp |
| Pieces joined again | same checksum as the whole film |

Checked by measurement and by looking at still frames. Nobody has watched or listened to this file from start to end.

## Render

39 silent parts (38 of 4 seconds, 1 of 1 second), 3 browser tabs at once on 4 processor cores: about 37 minutes. 2, 3 and 4 tabs and other Chrome graphics options were timed: the test pictures were identical and nothing was faster than 3 tabs.

## Unusual

- The film was rendered twice, each time about 37 minutes. The kit's settings alone give full-range video (yuvj420p), not the yuv420p that was asked for. The final render adds one Remotion option, `colorSpace: 'bt709'`. In one frame compared with a lossless still, colours differ by about 2 to 3 levels of 255 on average and the picture is about 2 levels darker, which the eye does not notice.
- Nothing in the film itself was changed.
