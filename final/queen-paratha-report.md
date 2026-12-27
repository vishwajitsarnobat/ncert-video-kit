# queen-paratha: final 4K film

"Is It Really Half?" (Class 3 Mathematics, 3-cemm1-08)

- Length: 129.000 s, 7740 frames at 60 frames a second
- Size: 242,706,739 bytes (243 MB)
- Picture: 3840x2160, h264, yuv420p, crf 21, JPEG quality 90, scale 2
- Sound: AAC stereo 48 kHz, copied unchanged from the approved mix
- Render time: 35 min 35 s on 4 CPU cores, 33 silent parts of 4 s, two at a time with 2 browser tabs each; no part had to be repeated

## Put the pieces together

    cat queen-paratha.mp4.0* > queen-paratha.mp4
    sha256sum -c queen-paratha.sha256

## Checks

| Check | Result |
|---|---|
| ffprobe | 3840x2160, 60/1, h264, yuv420p, aac |
| Frames | 7740 = round(129 x 60); even spacing, no gap |
| Full decode, picture and sound | no errors, 7740 frames decoded |
| 32 joins | no black, missing or jumping frame |
| Dark frames | 5 flat dark blue frames at 123.4 s (7402 to 7406): the film's own closing joke; a separate still of frame 7406 shows the same |
| Sound | checksum equal to the approved mix |
| Faststart | index is before the picture data |
| 8 frames looked at (4, 20, 30, 45, 62, 82, 100, 122 s) | complete and sharp |

The sound was compared by checksum, not listened to.

## Note

The kit's settings alone give full-range video (yuvj420p). To get real yuv420p, Remotion's `colorSpace: 'bt709'` option was added. Colours were compared with a lossless still: the average differs by less than 0.2 of 255.
The poster is the frame at 122 s.
