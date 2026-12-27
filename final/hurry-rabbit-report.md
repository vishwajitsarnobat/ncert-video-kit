# hurry-rabbit: final 4K film

- Length: 127.0 s (2 min 7 s), 7620 frames at 60 frames a second
- Size: 214,104,548 bytes (214 MB), about 13.5 Mbit/s
- Picture: 3840x2160, h264, yuv420p, crf 21, jpeg quality 90, scale 2
- Sound: AAC 48 kHz stereo, copied from mix.m4a without encoding it again

## Put the pieces together

    cat hurry-rabbit.mp4.* > hurry-rabbit.mp4
    sha256sum -c hurry-rabbit.sha256

## Checks

| Check | Result |
|---|---|
| Format (ffprobe) | 3840x2160, 60/1, h264, yuv420p, aac |
| Number of frames | 7620 = 127.0 x 60 |
| Frame times | evenly spaced from first to last, no gaps |
| Full decode | whole film, in four stretches side by side, no errors |
| Black frames | none |
| 31 joins between parts | no jump, black or missing frame |
| Sound | identical to mix.m4a (same checksum), 127.0 s |
| Faststart | yes |
| 8 frames looked at (7, 20, 33, 52, 66, 84, 105, 124 s) | complete and sharp |

Not checked: the film was not watched or listened to by a person in this step.

## Render

- 20 minutes on 4 processor cores, without a graphics card: 32 silent parts of 4 seconds, joined without encoding again.
- One browser drew about 1.25 frames a second with 2, 3 or 4 tabs. The swangle and angle-egl options changed neither speed nor picture. Four browsers with one tab each drew about 6.3 a second, so that was used.
- One setting was added to the kit's own: colorSpace bt709. Without it the file comes out as yuvj420p (full range) instead of yuv420p. The colours were compared with the kit's normal output and look the same (43.8 dB on a test frame).
- Nothing in the film was changed.
