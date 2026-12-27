# puppet-floor: final 4K film

- Title: Same Rope, So Where Did the Room Go?
- Length: 168.0 s (10080 frames)
- Size: 331,593,849 bytes (332 MB), in pieces of 90 MB
- Picture: 3840x2160, 60 frames a second, h264, yuv420p, crf 21, jpeg quality 90, scale 2
- Sound: AAC, 48 kHz, copied from the film's mix without encoding it again

Put the pieces together and check them, inside the `final` folder:

    cat puppet-floor.mp4.?? > puppet-floor.mp4
    sha256sum -c puppet-floor.sha256

## Checks

| Check | Result |
|---|---|
| Size, rate, codecs (ffprobe) | 3840x2160, 60/1, h264, yuv420p, aac |
| Number of frames | 10080 packets, 10080 decoded, expected 168.0 x 60 = 10080 |
| Frame times | every step is 1/60 s, no gap and no double |
| Full decode of picture and sound | no errors |
| Black frames | none (darkest frame has a mean brightness of 96 of 255) |
| The 41 joins | movement goes on evenly, no jump at any join |
| Sound | identical to the mix (same MD5), 168.0 s |
| Fast start | yes, the index is at the front of the file |
| 8 frames looked at (6, 30, 56, 72, 90, 108, 125, 158 s) | complete; one also looked at in full size: sharp |

Not checked: nobody listened to the sound or watched the film from start to end in this step.

## Render

- 42 silent parts of 4 seconds, joined without encoding again
- Time: 30 minutes on 4 processor cores, no failed parts
- 2, 3 and 4 browser tabs took 28.5, 27.8 and 28.0 s for 120 frames; swangle, angle-egl and swiftshader 27.5 s; all gave the same file, byte for byte. Three parts at a time with one tab each was faster (5.7 instead of 4.3 frames a second), so that was used, with standard graphics.
- One setting was added to the kit's own: `colorSpace: 'bt709'`. Without it the kit's settings give full-range yuvj420p, not the yuv420p that was asked for. The film was first rendered without it (another 29 minutes) and then again with it. One frame of both was compared: no visible difference (PSNR 38 dB).
