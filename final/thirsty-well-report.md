# thirsty-well: final 4K film

"It Rained All Night. Why Is the Well Dry?" (Class 5, chapter 5-eeev1-01, groundwater)

| | |
|---|---|
| Length | 174.0 s (2 min 54 s), 10440 frames |
| Size | 296,114,162 bytes (296 MB), 13.6 Mbit/s |
| Picture | 3840x2160, 60 frames a second, h264 High, yuv420p, bt709 |
| Sound | AAC, 48 kHz stereo, copied unchanged from the film's mix |
| Settings | crf 21, jpeg quality 90, scale 2, faststart |

## Put the film together

```
cat thirsty-well.mp4.* > thirsty-well.mp4
sha256sum -c thirsty-well.sha256
```

## Checks

| Check | Result |
|---|---|
| Format (ffprobe) | as in the table above |
| Number of frames | 10440 = 174.0 x 60, evenly spaced, no gaps |
| Full decode, stopping at any error | no errors, 10440 frames decoded |
| Black frames | none in the whole film |
| 43 joins between the parts | no jump, repeated or missing frame found in the measured frame differences |
| Sound | the AAC stream is identical to the mix (same MD5) and as long as the picture |
| Faststart | the index is at the front of the file |
| 8 frames looked at (6, 25, 47, 67, 95, 114, 143, 172 s), and one crop at full size | complete and sharp |

The sound was not listened to and the film was not watched in real time from start to end.

## Render

44 parts of 4 seconds (the last one 2 seconds), joined without encoding again. The render took 50 min 38 s on 4 processor cores, with no failed parts.

- Speed tests: concurrency 2, 3 and 4 were equally fast (about 4 frames a second). The `swangle` and `angle-egl` options gave identical pictures at the same speed, so the default was kept. Two processes with concurrency 2 each were about 10% faster together, and were used.
- One setting was added to the kit's own: `colorSpace: 'bt709'`. Without it this machine writes full-range `yuvj420p` instead of the `yuv420p` that was asked for. A test frame made both ways differed only slightly (43 dB PSNR).

Nothing in the film itself was changed.
