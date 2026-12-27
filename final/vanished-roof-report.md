# vanished-roof: final 4K film

"Who Took the Treehouse Roof?" (Class 6, properties of materials)

- Length: 175.0 seconds (2 min 55 s), 10,500 frames
- Size: 231,010,782 bytes (231 MB), in 3 pieces of at most 90 MB
- Picture: 3840x2160, 60 frames a second, h264, yuv420p (bt709, video range)
- Settings: crf 21, jpeg quality 90, scale 2
- Sound: the film's own mix, AAC 48 kHz, copied without encoding it again

## Put it together

    cat vanished-roof.mp4.* > vanished-roof.mp4
    sha256sum -c vanished-roof.sha256

## Checks

| Check | Result |
| --- | --- |
| Format (ffprobe) | 3840x2160, 60/1, h264, yuv420p, aac |
| Number of frames | 10,500 = 175.0 x 60, evenly spaced, none missing or double |
| Full decode, picture and sound | no errors |
| Black frames | none in the whole film |
| 43 joins between the parts | no black frame, no repeated frame, no jump |
| Sound | identical to the film's mix, same length as the picture |
| Faststart | yes |
| 8 frames over the film, looked at in reduced size | complete and sharp |

Not checked: nobody watched the film from start to end or listened to it.

## Rendering

58 minutes on 4 processor cores without a graphics card: 44 parts of up to 4 seconds, two at a time, joined without encoding again. No part failed.

## Worth knowing

With the kit's settings alone, the file comes out as yuvj420p (full range). To get the yuv420p that was asked for, the colour space bt709 was set as well. One frame compared both ways differed by about 1 step in 255 on average. The film itself was not changed.
