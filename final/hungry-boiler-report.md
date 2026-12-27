# hungry-boiler: final 4K film

"Why Did This Ship Eat Its Own Piano?" (Class 6, chapter 6-fecu1-11)

- Length: 172.000 s (2 min 52 s), 10,320 frames
- Size: 311,119,882 bytes (311 MB), about 14.5 Mbit/s
- Picture: 3840x2160, 60 frames a second, h264, yuv420p, crf 21, jpeg quality 90, scale 2
- Sound: AAC, 48 kHz, copied unchanged from the film's mix.m4a

## Put the pieces together

    cat hungry-boiler.mp4.* > hungry-boiler.mp4
    sha256sum -c hungry-boiler.sha256

## Checks

| Check | Result |
|---|---|
| ffprobe: 3840x2160, 60/1, h264, yuv420p, aac | as asked |
| Number of frames = round(172.0 x 60) | 10,320 of 10,320 |
| Time between frames | even all through, no gap at any join |
| Full decode of picture and sound | no errors |
| Black frames | none |
| Brightness and movement at the 42 joins | no jump and no repeated frame |
| Sound compared with mix.m4a | identical (same MD5) |
| Faststart (index before the data) | yes |
| 8 frames looked at (3, 24, 50, 58, 78, 100, 135, 165 s) | complete and sharp |

The film was not listened to by ear, and not watched at full speed.

## Render

- 43 silent parts of 4 seconds (the last one too), two renders side by side with 2 browser tabs each, 4 processor cores, no graphics card
- Time: 51 minutes for the final render. The parts were joined without encoding again.
- Concurrency 2, 3 and 4 and the swangle and angle-egl modes were timed: all within about 10 percent, so the default mode was used.

## One setting to know about

With the kit's settings alone, the renderer writes full-range colour (yuvj420p). To get the yuv420p that was asked for, `colorSpace: 'bt709'` was added for this render. Size, frame rate and quality are unchanged. On a test frame the average colour differed by about half a step out of 255. The film's own files were not changed.
