# leaf-tailor: final 4K film

- Title: Who Sewed This Leaf?
- Length: 119.0 s (7140 frames)
- Size: 214,975,546 bytes (215 MB), in pieces of 90 MB
- Picture: 3840x2160, 60 frames a second, h264, yuv420p, crf 21, jpeg quality 90, scale 2
- Sound: AAC, 48 kHz, copied from the film's mix without encoding it again

Put the pieces together and check them, inside the `final` folder:

    cat leaf-tailor.mp4.?? > leaf-tailor.mp4
    sha256sum -c leaf-tailor.sha256

## Checks

| Check | Result |
|---|---|
| Size, rate, codecs (ffprobe) | 3840x2160, 60/1, h264, yuv420p, aac |
| Number of frames | 7140 packets, 7140 decoded, expected 119.0 x 60 = 7140 |
| Frame times | every step is exactly 1/60 s, no gap and no double |
| Full decode of picture and sound | no errors |
| Black frames | none (darkest frame has a mean brightness of 114 of 255) |
| The 29 joins | no black, missing or repeated frame; movement goes on evenly. The join at 8.0 s falls inside a fast movement of the film and was also looked at frame by frame |
| Sound | identical to the mix (same MD5), 119.0 s |
| Fast start | yes, the index is at the front of the file |
| 8 frames looked at (3, 14, 24, 31, 49, 61, 80, 97 s) | complete; a part of the frame at 113 s was also looked at in full size: sharp |
| Pieces put together again | same sha256 as the whole film |

Not checked: nobody listened to the sound or watched the film from start to end in this step.

## Render

- 30 silent parts of 4 seconds (the last is 3 seconds), joined without encoding again
- Time: about 35 minutes on 4 processor cores, no failed parts
- 2, 3 and 4 browser tabs took 85, 77 and 72 s for one part. On 40 frames, standard graphics took 16.4 s, swangle 15.4 s, angle-egl 14.8 s. All gave the same file, byte for byte. Used: angle-egl, 3 tabs, two parts at a time.
- The film was rendered twice. The first time (another 35 minutes) the kit's settings alone gave full-range yuvj420p, not the yuv420p that was asked for. For the second, one setting was added: `colorSpace: 'bt709'`. The two were compared on one frame: they look the same (mean difference about 2 of 255).
