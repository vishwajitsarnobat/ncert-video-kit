# yak-socks: final 4K film

"How Many Socks Do Three Yaks Need?" (Class 2, equal groups)

| | |
|---|---|
| Length | 96.0 s (1 min 36 s), 5760 frames |
| Size | 196,837,516 bytes (about 197 MB) |
| Picture | 3840x2160, 60 frames a second, h264, yuv420p (bt709, limited range) |
| Quality | crf 21, jpeg quality 90, scale 2 |
| Sound | AAC 48 kHz, the finished mix copied without encoding it again |

## Put the film together

    cat yak-socks.mp4.* > yak-socks.mp4
    sha256sum -c yak-socks.sha256

## Checks

| Check | Result |
|---|---|
| Format (ffprobe) | 3840x2160, 60/1, h264, yuv420p, aac: as wanted |
| Number of frames | 5760 = 96.0 x 60 |
| Frame times | every step is exactly one frame, no gaps |
| Full decode | all 5760 frames, no errors |
| Black frames | none in the whole film |
| 23 joins | no black, missing or frozen frames |
| Sound | identical to the mix, same length as the picture |
| Fast start | yes, the index is at the front of the file |
| Looked at | 8 frames spread over the film: complete and sharp |
| Pieces | joined again, they give the same sha256 |

Not checked: nobody listened to the sound or watched the film from start to end in this step.

## Render

- 24 silent parts of 4 seconds, four browsers side by side with one tab each: 23 min 49 s. Joined without encoding again.
- One browser with 2, 3 or 4 tabs, and the swangle and angle-egl options, were all equally fast and slower than four browsers.
- The film was rendered twice. The kit's settings alone gave full-range video (yuvj420p) although yuv420p is asked for. The final render adds one Remotion option, `colorSpace: 'bt709'`, which gives real yuv420p. A sample frame matched the browser's own picture to within about 2 of 255 levels.
- Nothing in the film was changed.
