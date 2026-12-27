# goat-bill, final 4K film

- Length: 167.0 s (2 min 47 s), 10020 frames
- Size: 287,504,090 bytes (288 MB), in 4 pieces
- Picture: 3840x2160, 60 frames a second, h264, yuv420p (crf 21, jpeg quality 90, scale 2)
- Sound: AAC stereo, 48 kHz, copied from the film's mix without encoding it again
- Made on 27 December 2026

## Put the pieces together

    cat goat-bill.mp4.* > goat-bill.mp4
    sha256sum -c goat-bill.sha256

## Checks

| Check | Result |
|---|---|
| Format (ffprobe) | 3840x2160, 60/1, h264, yuv420p, aac |
| Number of frames | 10020, exactly 167.0 x 60 |
| Frame times | every step is exactly 1/60 s, none missing |
| One full decode, picture and sound | 10020 frames, no errors |
| Black frames in the whole film | none (darkest frame has an average brightness of 159 of 255) |
| The 41 joins between parts | no black frame and no jump; 3 looked at for repeated frames, none found |
| Sound | the AAC data is identical to the mix |
| Faststart | yes, the index is at the start of the file |
| 8 frames looked at (3, 17, 36, 55, 73, 104, 130, 158 s) | complete and sharp |
| Pieces joined again | same sha256 as the whole film |

The film was not listened to by ear.

## Render

- 53 minutes on 4 processor cores, in 42 silent parts of 4 seconds (the last one 3 seconds), joined without encoding again. No part failed.
- Speed test on 2 seconds of film: concurrency 2, 3 and 4 took 30.5, 29.4 and 29.6 s; swangle 30.1 s and angle-egl 31.5 s. All five files were identical. Concurrency 3 with the normal graphics setting was used, and later a second renderer with concurrency 2 beside it.
- One setting was added to the kit's own: colour space bt709. Without it the kit's settings give full-range yuvj420p instead of yuv420p. A test frame was compared with a lossless still: the average colours agree within 0.2 of 255.
