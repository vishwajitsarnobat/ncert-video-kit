# fourteen-ducks: final 4K film

- Title: How Do You Count Ducks That Won't Stand Still?
- Length: 77.0 s (4620 frames)
- Size: 132,161,302 bytes (132 MB), in pieces of 90 MB
- Picture: 3840x2160, 60 frames a second, h264, yuv420p, crf 21, jpeg quality 90, scale 2
- Sound: AAC, 48 kHz, copied from the film's mix without encoding it again

Put the pieces together and check them, inside the `final` folder:

    cat fourteen-ducks.mp4.?? > fourteen-ducks.mp4
    sha256sum -c fourteen-ducks.sha256

## Checks

| Check | Result |
|---|---|
| Size, rate, codecs (ffprobe) | 3840x2160, 60/1, h264, yuv420p, aac |
| Number of frames | 4620 packets, 4620 decoded, expected 77.0 x 60 = 4620 |
| Frame times | every step is exactly 1/60 s, no gap and no double |
| Full decode of picture and sound | no errors |
| Black frames | none (darkest frame has a mean brightness of 170 of 255) |
| The 19 joins | no jump in brightness, movement goes on evenly |
| Sound | identical to the mix (same MD5), 77.0 s |
| Fast start | yes, the index is at the front of the file |
| 8 frames looked at (4, 13.5, 27.5, 36.5, 45.8, 56.8, 62, 74.5 s) | complete; one also looked at in full size: sharp |

Not checked: nobody listened to the sound or watched the film from start to end in this step.

## Render

- 20 silent parts of 4 seconds (the last is 1 second), joined without encoding again
- Time: about 18 minutes on 4 processor cores, no failed parts
- 2, 3 and 4 browser tabs took 59, 55 and 58 s for one part; swangle 55 s, angle-egl 66 s; all gave the same file, byte for byte. Used: 3 tabs, standard graphics, two parts at a time.
- One setting was added to the kit's own: `colorSpace: 'bt709'`. Without it the kit's settings give full-range yuvj420p, not the yuv420p that was asked for. The two were compared on one frame: they look the same (mean difference about 2 of 255).
