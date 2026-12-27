# longest-dosa: final 4K film

- Length: 175.0 s (10500 frames)
- Size: 261,872,982 bytes (262 MB), in pieces of 90 MB
- Picture: 3840x2160, 60 frames a second, h264, yuv420p, crf 21, jpeg quality 90, scale 2
- Sound: AAC, 48 kHz, copied from the film's mix without encoding it again

Put the pieces together and check them, inside the `final` folder:

    cat longest-dosa.mp4.?? > longest-dosa.mp4
    sha256sum -c longest-dosa.sha256

## Checks

| Check | Result |
|---|---|
| Size, rate, codecs (ffprobe) | 3840x2160, 60/1, h264, yuv420p, aac |
| Number of frames | 10500 packets, 10500 decoded, expected 175.0 x 60 = 10500 |
| Frame times | every step is 1/60 s, no gap and no double |
| Full decode of picture and sound | no errors |
| Black frames | none (darkest frame has a mean brightness of 139 of 255) |
| The 43 joins | brightness and movement measured at all of them: no black or missing frame; 16 also looked at |
| Sound | identical to the mix (same MD5), 175.0 s |
| Fast start | yes, the index is at the front of the file |
| 8 frames looked at (5, 34, 45, 61.5, 88, 107, 134, 165 s) | complete and sharp; part of one also looked at in full size |

Not checked: nobody listened to the sound or watched the film from start to end in this step.

## Render

- 44 silent parts of 4 seconds (the last is 3 seconds), joined without encoding again
- Time: 43 minutes on 4 processor cores for the final render, no failed parts
- One second of film took 23, 20 and 20 s with 2, 3 and 4 browser tabs, 22 s with swangle and 19 s with angle-egl, all with identical pictures. Used: standard graphics, two parts at a time with 3 tabs each.
- One setting was added to the kit's own: `colorSpace: 'bt709'`. Without it the kit's settings give full-range yuvj420p, not the yuv420p that was asked for. This was noticed after about 12 minutes of rendering, and the render was started again from the beginning. Colours at three points were compared with a still taken straight from the browser: within 2 of 255.
- `poster.jpg` is the frame at 2.0 s.
