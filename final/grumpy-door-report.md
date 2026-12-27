# grumpy-door: final 4K film

"What Does This Grumpy Door Want?" (Class 5, angles as turns)

| | |
|---|---|
| Length | 165.0 s (2 min 45 s), 9900 frames |
| Size | 229,417,331 bytes (about 229 MB) |
| Picture | 3840x2160, 60 frames a second, h264, yuv420p (bt709, limited range) |
| Quality | crf 21, jpeg quality 90, scale 2 |
| Sound | AAC 48 kHz, the finished mix copied without encoding it again |

## Put the film together

    cat grumpy-door.mp4.* > grumpy-door.mp4
    sha256sum -c grumpy-door.sha256

## Checks

| Check | Result |
|---|---|
| Format (ffprobe) | 3840x2160, 60/1, h264, yuv420p, aac: as wanted |
| Number of frames | 9900 = 165.0 x 60 |
| Frame times | every step is exactly one frame, no gaps |
| Full decode | all 9900 frames and the sound, no errors |
| Black frames | none in the whole film |
| Frozen pictures | none of 1 second or longer |
| 41 joins | six frames around each compared: no black, missing or jumping frames |
| Sound | identical to the mix, same length as the picture |
| Fast start | yes, the index is at the front of the file |
| Looked at | 8 frames spread over the film: complete and sharp |
| Pieces | joined again, they give the same sha256 |

Not checked: nobody listened to the sound or watched the film from start to end in this step.

## Render

- 42 silent parts (41 of 4 seconds, one of 1 second): 45 min 11 s on 4 processor cores. Joined without encoding again.
- One part took 69, 63 and 62 s with concurrency 2, 3 and 4. The swangle and angle-egl options were no faster (65 and 64 s), so Chrome's defaults were kept. Two processes with 2 tabs each, used from part 7 on, ran at the same speed as one with 4.
- The kit's settings alone gave full-range video (yuvj420p) although yuv420p is asked for. The render adds one Remotion option, `colorSpace: 'bt709'`, which gives real yuv420p. Colours in a sample frame stayed within about 3 of 255 levels.
- Nothing in the film was changed.
- The poster is the frame at 22.2 s.
