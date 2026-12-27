# sleeping-champion: final 4K film

- **Length:** 174.0 s (2 min 54 s), 10,440 frames
- **Size:** 259,227,906 bytes (259 MB), in 3 pieces of at most 90 MiB
- **Picture:** 3840x2160, 60 frames a second, h264 High, crf 21, JPEG quality 90, scale 2 (the kit's own settings)
- **Sound:** the AAC of `mix.m4a`, copied without encoding again
- **SHA-256:** `c06a63357337af6ff0c44eded49990aece68c53937ec4b04cef83fd4edf961e1`

## Put the pieces together

```
cat sleeping-champion.mp4.* > sleeping-champion.mp4
sha256sum -c sleeping-champion.sha256
```

## Checks

| Check | Result |
|---|---|
| ffprobe: 3840x2160, 60/1, h264, aac | as wanted |
| Pixel format | `yuvj420p`, see the note below |
| Number of frames | 10,440 = 174 x 60 |
| Time between frames | 1/60 s everywhere, none missing or doubled |
| Full decode, picture and sound | no errors |
| Black frames | none (average brightness of the darkest frame: 161 of 255) |
| The 43 joins between parts | no black frame and no unusual jump |
| Sound | byte for byte the same AAC data as `mix.m4a` |
| Faststart | yes, `moov` is before `mdat` |
| 8 frames looked at (5, 26, 47, 66, 92, 113, 137, 156 s) | complete and sharp |
| Pieces joined again | same SHA-256 as the whole film |

Not checked: nobody has listened to or watched the whole film from start to end in this step.

## Note on the pixel format

ffprobe shows `yuvj420p` and not `yuv420p`. It is the same 8-bit 4:2:0 layout, marked as full range (`color_range=pc`). The kit's settings give this, because the frames are JPEG pictures. It was left as it is: changing only the mark would give wrong contrast, and a real change would mean encoding the film again.

## Rendering

- 39 minutes on 4 CPU cores, in 44 silent parts of 4 seconds, joined without encoding again
- Chrome with `angle-egl`; a 90-frame test gave the same file, byte for byte, with every option and concurrency tried
- One worker at concurrency 3, and a second at concurrency 1 for the later parts
- Nothing in the film was changed

The poster is the frame at 83.8 s.
