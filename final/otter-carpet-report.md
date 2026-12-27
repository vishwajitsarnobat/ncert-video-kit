# otter-carpet: final 4K film

- Length: 156.000 s (2 min 36 s), 9360 frames
- Size: 321,152,151 bytes (321 MB), about 16.5 Mbit/s, in 4 pieces
- Picture: 3840x2160, 60 frames a second, h264 High, yuv420p, crf 21, jpeg quality 90, scale 2
- Sound: AAC, 48 kHz stereo, copied from the film's mix without encoding again
- Render: 39 min 19 s on 4 processor cores, 39 silent parts of 4 seconds, concurrency 3, no errors or retries

Put the film together and check it:

    cat otter-carpet.mp4.0* > otter-carpet.mp4
    sha256sum -c otter-carpet.sha256

## Checks

| Check | Result |
|---|---|
| ffprobe: 3840x2160, 60/1, h264, yuv420p, aac | as wanted |
| Number of frames = round(156 x 60) = 9360 | 9360 packets, 9360 decoded |
| Time between frames, whole film | even, no gaps |
| One full decode, picture and sound | no errors |
| Black frames | none (darkest frame has a mean brightness of 131 of 255) |
| The 38 joins, change of picture measured | no missing or broken frames; the one that stood out (56.0 s) was looked at and is the film's own camera shake |
| Sound compared with the mix | identical, bit for bit |
| 8 frames looked at (5, 24, 47, 70, 88, 104, 121, 150 s) and one at full size | complete and sharp |
| Pieces joined again | same sha256 as the whole film |

Not checked: the film was not listened to or watched in real time.

## One setting added

The kit's settings alone gave yuvj420p (full range) in a test. The render therefore also used Remotion's
`colorSpace: 'bt709'`, which gives true yuv420p. On a test frame compared with a lossless still, the average
colour differed by less than 0.1 of 255 levels. Speed tests: concurrency 2, 3 and 4 took 35.1, 31.8 and 33.6 s
for 120 frames; swangle and angle-egl (at concurrency 4) were not faster than 3 with the default.
